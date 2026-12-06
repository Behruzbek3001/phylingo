/**
 * Live leaderboards between real PhyLingo learners: weekly, monthly and yearly.
 *
 *   GET    /api/health                                → { ok, storage, google, billing }
 *   POST   /api/session  { credential }               → { token, expiresAt }   (Google ID token in, our session out)
 *   GET    /api/leaderboard?type=week|month|year      → the current standings (or ?period=<id> for a finished one)
 *   POST   /api/xp       { events, name, glyph, color } (Bearer) → { accepted, periods }
 *   DELETE /api/xp                                     (Bearer) leave the leaderboards
 *   GET    /api/archive?type=week|month|year          → finished periods and their top three
 *   GET    /api/my-certificates                        (Bearer) → leaderboard certificates of this learner
 *   GET    /api/certificate?id=PLB-…                   → public check of one leaderboard certificate
 *   GET    /api/finalize                               → closes ended periods (also done lazily; Vercel cron calls it daily)
 *   GET    /api/plans, GET /api/entitlement, POST /api/billing/webhook → see lib/plans.mjs
 *
 * Who can appear: only learners who signed in with Google; the server checks the Google ID token
 * itself. What is stored: a one-way pseudonymous id, the display name and avatar the learner chose
 * in PhyLingo, and XP events. Never the e-mail address or the Google name.
 *
 * Period XP is the sum of XP *events* the server accepted during that period (server time). Each
 * event has an id, so a refresh or a retry never counts twice, and lifetime XP never leaks into a
 * period. Learning happens in the learner's browser, so the server cannot see the work itself: it
 * accepts only known reward types, caps the size of each event, and limits how fast XP can arrive.
 *
 * Ties: the learner who reached the total first ranks higher, then the stable player id.
 *
 * Environment: KV_REST_API_URL + KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL + _TOKEN);
 * VITE_GOOGLE_CLIENT_ID; optional LEADERBOARD_SECRET for signing sessions.
 */
import { addLeagueXp, leagueView } from './leagues.mjs';
import { handleProgressRoute } from './progress.mjs';
import { handleAnalyticsRoute } from './analytics.mjs';
import { EARNED_BADGES, grantsFor } from './grants.mjs';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { PERIOD_TYPES, TIME_ZONE, TZ_OFFSET_MS, periodById, periodOf } from './periods.mjs';
import { billingConfigured, handlePlansRoute } from './plans.mjs';
import { handleSocialRoute, chatMessageFor } from './social.mjs';
import { handleAccountRoute } from './accounts.mjs';
import { handleSupportRoute } from './support.mjs';
import { handleVoiceRoute } from './voice.mjs';

export const LIMITS = {
  top: 50,
  nameMax: 24,
  sessionDays: 30,
  bodyBytes: 16_384,
  /** Events per request. */
  maxEvents: 60,
  /** The largest single reward the app gives is 60 XP (course final, monthly challenge). */
  maxEventXp: 100,
  /** Events older than this are not counted (first sync after joining, or a device that was offline). */
  maxEventAgeMs: 48 * 3_600_000,
  /** How fast XP may arrive: a bucket of `burst` XP that refills at `perMinute`. */
  burst: 300,
  perMinute: 10,
  /** No learner can earn more than this in one Tashkent day. */
  dailyCap: 2500,
  archiveKeep: 60,
};

/** Reward types the app gives (src/state/engine.ts). Anything else is refused. */
export const SOURCES = new Set([
  'lesson', 'lesson-replay', 'perfect', 'practice', 'unit-review', 'unit-challenge', 'experiment', 'daily-challenge',
  'weekly', 'course-final', 'project', 'battle', 'explore', 'solver', 'quest', 'monthly', 'daily-goal',
]);

export const GLYPHS = ['λ', 'Ω', 'π', 'Δ', 'μ', 'Σ', 'φ', 'θ', 'ψ', 'ε', 'ρ', 'ω'];

/** Composite rank score: XP first, then who reached it earlier. Exact in a double while XP < 9e7. */
const SCALE = 1e8;
export const rankScore = (xp, msIntoPeriod) => xp * SCALE + (SCALE - 1 - Math.min(SCALE - 1, Math.floor(msIntoPeriod / 1000)));
export const xpFromScore = (score) => Math.floor(Number(score) / SCALE);

// ───────────────────────── small helpers ─────────────────────────

const json = (status, body, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra } });
const fail = (status, code, message) => json(status, { error: { code, message } });

const b64url = (buf) => Buffer.from(buf).toString('base64url');
const sha256 = (s) => createHash('sha256').update(s).digest('hex');

/** The display name the student chose, cleaned for public display. */
export function cleanName(v) {
  const s = typeof v === 'string' ? v.normalize('NFC').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, LIMITS.nameMax) : '';
  return s.length >= 2 ? s : 'Learner';
}
export const cleanGlyph = (v) => (GLYPHS.includes(v) ? v : 'λ');
export const cleanColor = (v) => (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : '#0f766e');

/**
 * Which of the submitted events can be counted. Pure: `seen` says which ids were already counted,
 * `bucket` is the rate state { level, at }, `today` the XP already accepted today (Tashkent day).
 */
export function acceptEvents(events, { seen, bucket, today, now }) {
  const level0 = bucket ? Math.min(LIMITS.burst, bucket.level + ((now - bucket.at) / 60_000) * LIMITS.perMinute) : LIMITS.burst;
  let level = level0;
  let day = today;
  const accepted = [];
  const rejected = [];
  const ids = new Set();
  for (const e of Array.isArray(events) ? events.slice(0, LIMITS.maxEvents) : []) {
    const id = typeof e?.id === 'string' ? e.id.slice(0, 100) : '';
    const amount = Math.floor(Number(e?.amount));
    const at = Date.parse(e?.at);
    let why = '';
    if (!id || ids.has(id)) why = 'duplicate';
    else if (seen.has(id)) why = 'already-counted';
    else if (!SOURCES.has(e?.source)) why = 'unknown-source';
    else if (!(amount > 0) || amount > LIMITS.maxEventXp) why = 'bad-amount';
    else if (!Number.isFinite(at) || at > now + 5 * 60_000 || now - at > LIMITS.maxEventAgeMs) why = 'too-old';
    else if (amount > level) why = 'too-fast';
    else if (day + amount > LIMITS.dailyCap) why = 'daily-cap';
    ids.add(id);
    if (why) {
      rejected.push({ id, why });
      continue;
    }
    level -= amount;
    day += amount;
    accepted.push({ id, amount, source: e.source });
  }
  return { accepted, rejected, bucket: { level, at: now }, total: accepted.reduce((a, e) => a + e.amount, 0) };
}

// ───────────────────────── sessions ─────────────────────────

/** A pseudonymous player id: stable for one Google account, and does not reveal it. */
export const playerId = (googleSub) => sha256(`phylingo-player:google:${googleSub}`).slice(0, 32);

/** v8: bumping this signs everyone out once (older tokens stop working); stored progress is untouched. */
export const SESSION_VERSION = 2;

export function signSession(secret, uid, now) {
  const payload = b64url(JSON.stringify({ uid, v: SESSION_VERSION, exp: now + LIMITS.sessionDays * 86_400_000 }));
  const sig = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySession(secret, token, now) {
  if (!secret || typeof token !== 'string' || token.length > 400) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const want = Buffer.from(createHmac('sha256', secret).update(payload).digest('base64url'));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    const p = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return typeof p.uid === 'string' && typeof p.exp === 'number' && p.exp > now && p.v === SESSION_VERSION ? p : null;
  } catch {
    return null;
  }
}

export const sessionSecret = (env, redis) => env.LEADERBOARD_SECRET || (redis ? sha256(`phylingo-session:${redis.token}`) : '');
export const bearer = (request) => (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');

/**
 * Checks a Google ID token with Google and returns its account id (`sub`). Google's tokeninfo
 * endpoint verifies the signature; we then check it was issued to this app and has not expired.
 */
export async function verifyGoogleToken(credential, clientId, fetchImpl, now) {
  if (typeof credential !== 'string' || credential.length > 4096 || credential.split('.').length !== 3) return null;
  const res = await fetchImpl(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
  if (!res.ok) return null;
  const t = await res.json();
  const okIssuer = t.iss === 'accounts.google.com' || t.iss === 'https://accounts.google.com';
  if (!okIssuer || t.aud !== clientId || typeof t.sub !== 'string' || Number(t.exp) * 1000 <= now) return null;
  return t.sub;
}

// ───────────────────────── storage (Upstash Redis REST API) ─────────────────────────

/** A tiny client for the Upstash REST pipeline endpoint: one HTTP request per batch of commands. */
export function redisFrom(env, fetchImpl) {
  const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return {
    token,
    async pipeline(commands) {
      const res = await fetchImpl(`${url.replace(/\/+$/, '')}/pipeline`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(commands),
      });
      if (!res.ok) throw new Error(`storage error ${res.status}`);
      const out = await res.json();
      return out.map((r) => {
        if (r.error) throw new Error(`storage error: ${r.error}`);
        return r.result;
      });
    },
  };
}

const K = {
  player: (uid) => `player:${uid}`,
  xp: (type, id) => `lb2:xp:${type}:${id}`,
  rank: (type, id) => `lb2:rank:${type}:${id}`,
  seen: (uid) => `lb2:seen:${uid}`,
  bucket: (uid) => `lb2:bucket:${uid}`,
  day: (uid, day) => `lb2:day:${uid}:${day}`,
  lock: (uid) => `lb2:lock:${uid}`,
  open: (type) => `lb2:open:${type}`,
  final: (type, id) => `lb2:final:${type}:${id}`,
  archive: (type, id) => `lb2:archive:${type}:${id}`,
  archiveList: (type) => `lb2:archives:${type}`,
  cert: (id) => `lb2:cert:${id}`,
  playerCerts: (uid) => `lb2:pcerts:${uid}`,
};
/** Live boards are kept a while after they close; their final standings are archived for good. */
const TTL = { week: 120 * 86_400, month: 400 * 86_400, year: 800 * 86_400, seen: 400 * 86_400, player: 400 * 86_400 };

// ───────────────────────── the handler ─────────────────────────

/**
 * Handles one request. `deps` lets tests supply fetch, the clock and the store.
 * @param {Request} request
 */
export async function handle(request, env = process.env, deps = {}) {
  const now = deps.now?.() ?? Date.now();
  const fetchImpl = deps.fetch ?? fetch;
  const redis = deps.redis !== undefined ? deps.redis : redisFrom(env, fetchImpl);
  const clientId = env.VITE_GOOGLE_CLIENT_ID || env.GOOGLE_CLIENT_ID || '';
  const secret = sessionSecret(env, redis);

  const url = new URL(request.url);
  // vercel.json rewrites /api/<route> to /api?route=<route>; accept either form.
  const route = (url.searchParams.get('route') || url.pathname.replace(/^\/api\/?/, '')).replace(/\/+$/, '');

  try {
    if (route === 'health' && request.method === 'GET') return json(200, { ok: true, storage: !!redis, google: !!clientId, billing: billingConfigured(env) });

    // v9: a blocked account can use nothing that needs sign-in; every signed-in request also notes
    // when the student was last active (at most once every 5 minutes, to keep database use low).
    const signedIn = redis && bearer(request) ? verifySession(secret, bearer(request), now) : null;
    // A blocked student can still read help and write to support (to appeal).
    if (signedIn?.uid && route !== 'payme' && route !== 'stripe/webhook' && !route.startsWith('support/')) {
      const [blocked, fresh] = await redis.pipeline([['SISMEMBER', BLOCKED, signedIn.uid], ['SET', `s9:seenlock:${signedIn.uid}`, '1', 'NX', 'EX', '300']]);
      if (Number(blocked)) return json(403, { error: { code: 'banned', message: 'This account has been suspended. Contact PhyLingo support if you think this is a mistake.' } });
      if (fresh === 'OK') await redis.pipeline([['ZADD', SEEN, String(now), signedIn.uid]]);
    }

    // Piko's voice works with or without a database (the database only adds a cache and a daily guard).
    const voice = await handleVoiceRoute(route, request, url, { env, redis, fetch: fetchImpl, now });
    if (voice) return voice;

    const plans = await handlePlansRoute(route, request, env, { redis, now, fetch: fetchImpl, auth: () => verifySession(secret, bearer(request), now) });
    if (plans) return plans;

    const account = await handleAccountRoute(route, request, { redis, now, sign: (uid) => signSession(secret, uid, now), verify: (req) => verifySession(secret, bearer(req), now)?.uid ?? null });
    if (account) return account;

    // v11: anonymous usage counts (accepted, and ignored, even without a database).
    const analytics = await handleAnalyticsRoute(route, request, { redis, now });
    if (analytics) return analytics;

    if (!redis) return fail(503, 'not-configured', 'The live leaderboards have no database connected yet.');

    const support = await handleSupportRoute(route, request, { redis, now, env, url, fetch: fetchImpl, auth: () => verifySession(secret, bearer(request), now), chatMessage: (me, other, id) => chatMessageFor(redis, me, other, id) });
    if (support) return support;

    const social = await handleSocialRoute(route, request, { redis, now, url, env, auth: () => verifySession(secret, bearer(request), now) });
    if (social) return social;

    const progress = await handleProgressRoute(route, request, { redis, now, auth: () => verifySession(secret, bearer(request), now) });
    if (progress) return progress;

    if (route === 'leaderboard' && request.method === 'GET') return await leaderboard(url, request, redis, secret, now);
    if (route === 'league' && request.method === 'GET') {
      const auth = verifySession(secret, bearer(request), now);
      if (!auth?.uid) return fail(401, 'sign-in', 'Sign in to join a weekly league.');
      return json(200, await leagueView(redis, auth.uid, now));
    }
    if (route === 'archive' && request.method === 'GET') return await archive(url, redis, now);
    if (route === 'certificate' && request.method === 'GET') return await publicCertificate(url, redis);
    if (route === 'finalize' && request.method === 'GET') return json(200, { finalized: await finalizeEnded(redis, now) });

    if (route === 'session' && request.method === 'POST') {
      if (!clientId) return fail(503, 'not-configured', 'Google sign-in is not configured on the server.');
      const body = await readBody(request);
      const sub = await verifyGoogleToken(body?.credential, clientId, fetchImpl, now);
      if (!sub) return fail(401, 'invalid-credential', 'Google could not confirm this sign-in. Sign in again.');
      const uid = playerId(sub);
      return json(200, { token: signSession(secret, uid, now), expiresAt: now + LIMITS.sessionDays * 86_400_000 });
    }

    if (route === 'my-certificates' && request.method === 'GET') {
      const auth = verifySession(secret, bearer(request), now);
      if (!auth) return fail(401, 'signed-out', 'Sign in with Google again to see your certificates.');
      return await myCertificates(auth.uid, redis, now);
    }

    if ((route === 'xp' || route === 'score') && (request.method === 'POST' || request.method === 'DELETE')) {
      const auth = verifySession(secret, bearer(request), now);
      if (!auth) return fail(401, 'signed-out', 'Sign in with Google again to take part.');
      if (request.method === 'DELETE') return await leave(auth.uid, redis, now);
      if (route === 'score') return fail(410, 'upgrade-required', 'Update PhyLingo to keep appearing on the leaderboard.');
      return await postXp(await readBody(request), auth.uid, redis, now);
    }

    return fail(404, 'not-found', 'Unknown address.');
  } catch (e) {
    if (e?.code === 'bad-body') return fail(400, 'bad-request', e.message);
    console.error('[leaderboard]', e);
    return fail(502, 'storage-error', 'The live leaderboards are not available right now.');
  }
}

async function readBody(request) {
  const raw = await request.text();
  if (raw.length > LIMITS.bodyBytes) throw Object.assign(new Error('The request is too large.'), { code: 'bad-body' });
  try {
    return JSON.parse(raw || '{}');
  } catch {
    throw Object.assign(new Error('The request must be JSON.'), { code: 'bad-body' });
  }
}

/** The Tashkent calendar day of an instant, for the daily cap. */
const dayId = (now) => new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 10);

async function postXp(body, uid, redis, now) {
  // One request per learner at a time, so the checks below see a consistent state.
  const [locked] = await redis.pipeline([['SET', K.lock(uid), '1', 'NX', 'PX', '8000']]);
  if (locked !== 'OK') return fail(429, 'busy', 'Your XP is already being saved. Try again in a moment.');
  try {
    await finalizeEnded(redis, now);
    const events = Array.isArray(body?.events) ? body.events.slice(0, LIMITS.maxEvents) : [];
    const ids = events.map((e) => (typeof e?.id === 'string' ? e.id.slice(0, 100) : ''));
    const today = dayId(now);
    const periods = PERIOD_TYPES.map((t) => periodOf(t, now));
    const reads = await redis.pipeline([
      ['GET', K.bucket(uid)],
      ['GET', K.day(uid, today)],
      ...ids.map((id) => ['SISMEMBER', K.seen(uid), id || '-']),
      ...periods.flatMap((p) => [['ZSCORE', K.xp(p.type, p.id), uid], ['ZSCORE', K.rank(p.type, p.id), uid]]),
    ]);
    const bucket = reads[0] ? JSON.parse(reads[0]) : null;
    const seen = new Set(ids.filter((_, i) => Number(reads[2 + i]) === 1));
    const result = acceptEvents(events, { seen, bucket, today: Number(reads[1]) || 0, now });
    // A learner who left and joined again: their period XP was kept (hidden), so put them back on the boards.
    const base = 2 + ids.length;
    const hidden = periods.map((p, i) => ({ p, xp: Number(reads[base + 2 * i]) || 0, ranked: reads[base + 2 * i + 1] != null })).filter((x) => x.xp > 0 && !x.ranked);

    const writes = [
      ['HSET', K.player(uid), 'name', cleanName(body?.name), 'glyph', cleanGlyph(body?.glyph), 'color', cleanColor(body?.color)],
      ['EXPIRE', K.player(uid), String(TTL.player)],
    ];
    // Ids of accepted and permanently refused events are remembered, so they are never sent for counting again.
    const settled = [...result.accepted.map((e) => e.id), ...result.rejected.filter((r) => r.why !== 'too-fast' && r.why !== 'daily-cap' && r.id).map((r) => r.id)];
    if (settled.length) writes.push(['SADD', K.seen(uid), ...settled], ['EXPIRE', K.seen(uid), String(TTL.seen)]);
    writes.push(['SET', K.bucket(uid), JSON.stringify(result.bucket), 'EX', '86400']);
    if (result.total > 0) {
      writes.push(['INCRBY', K.day(uid, today), String(result.total)], ['EXPIRE', K.day(uid, today), '172800']);
      for (const p of periods) writes.push(['ZINCRBY', K.xp(p.type, p.id), String(result.total), uid], ['EXPIRE', K.xp(p.type, p.id), String(TTL[p.type])], ['SADD', K.open(p.type), p.id]);
    }
    const out = await redis.pipeline(writes);
    const totals = {};
    if (result.total > 0) {
      // ZINCRBY results, in period order, give the new totals; the rank score records when each was reached.
      const incr = out.filter((_, i) => writes[i][0] === 'ZINCRBY');
      const rankWrites = [];
      periods.forEach((p, i) => {
        const xp = Math.round(Number(incr[i]));
        totals[p.type] = xp;
        rankWrites.push(['ZADD', K.rank(p.type, p.id), 'GT', String(rankScore(xp, now - p.start)), uid], ['EXPIRE', K.rank(p.type, p.id), String(TTL[p.type])]);
      });
      await redis.pipeline(rankWrites);
      // v10: the same XP counts in the learner's weekly league group.
      await addLeagueXp(redis, uid, result.total, now);
    } else if (hidden.length) {
      await redis.pipeline(hidden.map(({ p, xp }) => ['ZADD', K.rank(p.type, p.id), 'GT', String(rankScore(Math.round(xp), now - p.start)), uid]));
    }
    return json(200, { accepted: result.accepted.map((e) => e.id), rejected: result.rejected, added: result.total, totals });
  } finally {
    await redis.pipeline([['DEL', K.lock(uid)]]);
  }
}

/**
 * Leaving hides the learner: their name and avatar are deleted and they are taken off every current
 * board (so they get no certificate). Their period XP total stays stored under the pseudonymous id,
 * unseen, so joining again in the same period restores their place.
 */
async function leave(uid, redis, now) {
  const cmds = [['DEL', K.player(uid)]];
  for (const t of PERIOD_TYPES) {
    const p = periodOf(t, now);
    cmds.push(['ZREM', K.rank(t, p.id), uid]);
  }
  await redis.pipeline(cmds);
  return json(200, { left: true });
}

/** Top entries of a rank set, with profiles. Players who left (no profile) are skipped. */
/** v9: blocked accounts (a set of player ids) and when each student was last active (a sorted set). */
export const BLOCKED = 's9:blocked';
export const SEEN = 's9:seen';

async function standings(redis, type, id, uid, limit = LIMITS.top) {
  const [flat, total, myRank, myScore, blockedIds] = await redis.pipeline([
    ['ZREVRANGE', K.rank(type, id), '0', String(limit - 1), 'WITHSCORES'],
    ['ZCARD', K.rank(type, id)],
    ['ZREVRANK', K.rank(type, id), uid ?? '-'],
    ['ZSCORE', K.rank(type, id), uid ?? '-'],
    ['SMEMBERS', BLOCKED],
  ]);
  const hidden = new Set(blockedIds ?? []);
  const ids = [];
  for (let i = 0; i < (flat ?? []).length; i += 2) if (!hidden.has(flat[i])) ids.push({ uid: flat[i], xp: xpFromScore(flat[i + 1]) });
  const profiles = ids.length ? await redis.pipeline(ids.map((x) => ['HMGET', K.player(x.uid), 'name', 'glyph', 'color'])) : [];
  // v8: the student's current avatar (chosen or uploaded) and username from their PhyLingo profile.
  const social = ids.length ? await redis.pipeline(ids.map((x) => ['HMGET', `s5:prof:${x.uid}`, 'avatarId', 'avatarVer', 'username', 'badges'])) : [];
  const entries = [];
  ids.forEach((x, i) => {
    const [name, glyph, color] = profiles[i] ?? [];
    if (!name || x.xp <= 0) return;
    const [avatarId, avatarVer, username, earned] = social[i] ?? [];
    const avatar = avatarId === 'upload' && avatarVer ? { url: `/api/avatar?u=${x.uid}&v=${avatarVer}` } : avatarId ? { id: avatarId } : null;
    const g = grantsFor(x.uid);
    const badges = [...g.badges, ...(g.onlyGranted ? [] : String(earned ?? '').split(',').filter((b) => EARNED_BADGES.has(b)))];
    entries.push({ rank: entries.length + 1, uid: x.uid, name: username || name, username: username || null, glyph: glyph || 'λ', color: color || '#0f766e', xp: x.xp, avatar, badges });
  });
  const me = uid && myRank !== null && myRank !== undefined ? { rank: Number(myRank) + 1, xp: xpFromScore(myScore) } : null;
  return { entries, total: Number(total) || 0, me };
}

const typeOf = (url) => (PERIOD_TYPES.includes(url.searchParams.get('type')) ? url.searchParams.get('type') : 'week');
const publicEntry = (e, uid) => ({ rank: e.rank, name: e.name, glyph: e.glyph, color: e.color, avatar: e.avatar ?? null, badges: e.badges ?? [], username: e.username ?? null, xp: e.xp, you: !!uid && e.uid === uid });

async function leaderboard(url, request, redis, secret, now) {
  const type = typeOf(url);
  const auth = verifySession(secret, bearer(request), now);
  await finalizeEnded(redis, now);
  const asked = url.searchParams.get('period');
  const current = periodOf(type, now);
  if (asked && asked !== current.id) {
    const p = periodById(type, asked);
    if (!p || p.end > now) return fail(400, 'bad-period', 'That period is not available.');
    const [raw] = await redis.pipeline([['GET', K.archive(type, p.id)]]);
    if (!raw) return fail(404, 'no-archive', 'No standings were saved for that period.');
    const a = JSON.parse(raw);
    return json(200, { type, period: p.id, start: p.start, end: p.end, timeZone: TIME_ZONE, final: true, total: a.total, entries: a.entries.map((e) => publicEntry(e, auth?.uid)), me: null });
  }
  const s = await standings(redis, type, current.id, auth?.uid);
  return json(200, {
    type,
    period: current.id,
    // Kept for apps from before v4, which only knew weekly boards.
    week: type === 'week' ? current.id : undefined,
    start: current.start,
    end: current.end,
    timeZone: TIME_ZONE,
    final: false,
    total: s.total,
    entries: s.entries.map((e) => publicEntry(e, auth?.uid)),
    me: s.me,
    updatedAt: new Date(now).toISOString(),
  });
}

// ───────────────────────── closing periods, archives and certificates ─────────────────────────

/** A certificate id that is the same however many times a period is closed. */
export const certificateId = (type, id, rank, uid) => `PLB-${type[0].toUpperCase()}${id.replace(/-/g, '')}-${rank}-${sha256(`${type}:${id}:${rank}:${uid}`).slice(0, 8).toUpperCase()}`;

/**
 * Closes every period that has ended and is not closed yet: saves the final standings and issues
 * certificates to the top three learners with XP in that period. Safe to run any number of times.
 */
export async function finalizeEnded(redis, now) {
  const opens = await redis.pipeline(PERIOD_TYPES.map((t) => ['SMEMBERS', K.open(t)]));
  const done = [];
  for (const [i, type] of PERIOD_TYPES.entries()) {
    for (const id of opens[i] ?? []) {
      const p = periodById(type, id);
      if (!p || p.end > now) continue;
      const [claimed] = await redis.pipeline([['SET', K.final(type, id), String(now), 'NX']]);
      if (claimed === 'OK') {
        await finalizePeriod(redis, p, now);
        done.push(`${type}:${id}`);
      }
      await redis.pipeline([['SREM', K.open(type), id]]);
    }
  }
  return done;
}

async function finalizePeriod(redis, p, now) {
  const s = await standings(redis, p.type, p.id, null, 10);
  const issuedAt = new Date(now).toISOString();
  const certs = s.entries
    .filter((e) => e.rank <= 3 && e.xp > 0)
    .map((e) => ({ id: certificateId(p.type, p.id, e.rank, e.uid), uid: e.uid, type: p.type, period: p.id, start: p.start, end: p.end, timeZone: TIME_ZONE, rank: e.rank, xp: e.xp, name: e.name, glyph: e.glyph, color: e.color, issuedAt }));
  const archive = { type: p.type, period: p.id, start: p.start, end: p.end, timeZone: TIME_ZONE, total: s.total, closedAt: issuedAt, entries: s.entries, certificates: certs.map((c) => c.id) };
  const cmds = [
    ['SET', K.archive(p.type, p.id), JSON.stringify(archive)],
    ['LPUSH', K.archiveList(p.type), p.id],
    ['LTRIM', K.archiveList(p.type), '0', String(LIMITS.archiveKeep - 1)],
  ];
  for (const c of certs) cmds.push(['SET', K.cert(c.id), JSON.stringify(c), 'NX'], ['SADD', K.playerCerts(c.uid), c.id]);
  await redis.pipeline(cmds);
}

async function archive(url, redis, now) {
  const type = typeOf(url);
  await finalizeEnded(redis, now);
  const [ids] = await redis.pipeline([['LRANGE', K.archiveList(type), '0', '11']]);
  const raws = ids?.length ? await redis.pipeline(ids.map((id) => ['GET', K.archive(type, id)])) : [];
  const periods = raws
    .filter(Boolean)
    .map((r) => JSON.parse(r))
    .map((a) => ({ period: a.period, start: a.start, end: a.end, total: a.total, top: a.entries.slice(0, 3).map((e) => publicEntry(e, null)) }));
  return json(200, { type, timeZone: TIME_ZONE, periods });
}

const publicCert = (c) => ({ id: c.id, type: c.type, period: c.period, start: c.start, end: c.end, timeZone: c.timeZone, rank: c.rank, xp: c.xp, name: c.name, glyph: c.glyph, color: c.color, issuedAt: c.issuedAt });

async function myCertificates(uid, redis, now) {
  await finalizeEnded(redis, now);
  const [ids] = await redis.pipeline([['SMEMBERS', K.playerCerts(uid)]]);
  const raws = ids?.length ? await redis.pipeline(ids.map((id) => ['GET', K.cert(id)])) : [];
  const certs = raws.filter(Boolean).map((r) => publicCert(JSON.parse(r)));
  certs.sort((a, b) => b.end - a.end || a.rank - b.rank);
  return json(200, { certificates: certs });
}

async function publicCertificate(url, redis) {
  const id = url.searchParams.get('id') || '';
  if (!/^PLB-[A-Z0-9-]{6,40}$/.test(id)) return fail(400, 'bad-id', 'That is not a certificate number.');
  const [raw] = await redis.pipeline([['GET', K.cert(id)]]);
  if (!raw) return fail(404, 'not-found', 'No leaderboard certificate has this number.');
  return json(200, { certificate: publicCert(JSON.parse(raw)) });
}
