/**
 * PhyLingo v5 server routes for signed-in students, on the same Upstash Redis store as the live
 * leaderboards. Every write that two devices or two students could make at the same moment is a
 * single atomic command (SET NX, SADD), so there are no read-modify-write races:
 *
 *   profile/me, profile, username/check   public @username (case-insensitive, unique), display name,
 *                                         avatar, learning time zone, privacy and preferences
 *   avatar                                upload (PNG/JPEG/WebP, checked here), fetch, remove
 *   daily/start, daily/complete           the plan's daily limit on new lessons; the daily goal
 *   invite, invite/accept                 friend links (expire, can be revoked)
 *   friends, friends/request|respond|remove|block|nudge
 *   battle/*                              private two-player rooms, marked here from lib/battle-bank.json
 *
 * Nothing here receives an email address; students are identified by the pseudonymous player id
 * of the existing sign-in (lib/leaderboard.mjs).
 */
import { EARNED_BADGES, grantsFor } from './grants.mjs';
import { randomBytes } from 'node:crypto';
import { TZ_OFFSET_MS, periodOf } from './periods.mjs';
import { PLAN_CONFIG, planFor } from './plans.mjs';
import { logEvent } from './support.mjs';

// Imported (not read from disk) so the Vercel bundler always ships it with the function.
import BANK from './battle-bank.json' with { type: 'json' };
const BANK_BY_ID = new Map(BANK.questions.map((q) => [q.id, q]));

export const SOCIAL = {
  usernameMin: 3,
  usernameMax: 20,
  displayNameMax: 40,
  avatarMaxBytes: 150_000,
  inviteDays: 7,
  maxFriends: 200,
  battleQuestions: 5,
  battleSecondsPerQuestion: 30,
  /** A room nobody started is closed after this long. */
  roomWaitMs: 15 * 60_000,
  /** A player not heard from for this long is shown as reconnecting… */
  reconnectMs: 20_000,
  /** …and after this long has left the battle. */
  abandonMs: 90_000,
};
const RESERVED = new Set(['admin', 'administrator', 'phylingo', 'piko', 'support', 'help', 'moderator', 'system', 'root', 'null', 'undefined', 'official', 'staff', 'teacher']);

const K = {
  prof: (uid) => `s5:prof:${uid}`,
  uname: (lower) => `s5:uname:${lower}`,
  prefs: (uid) => `s5:prefs:${uid}`,
  avatar: (uid) => `s5:avatar:${uid}`,
  done: (uid) => `s5:done:${uid}`,
  slot: (uid, day, k) => `s5:slot:${uid}:${day}:${k}`,
  lastSlot: (uid) => `s6:lastslot:${uid}`,
  dayDone: (uid, day) => `s6:daydone:${uid}:${day}`,
  goal: (uid) => `s5:goal:${uid}`,
  friends: (uid) => `s5:friends:${uid}`,
  following: (uid) => `s8:following:${uid}`,
  followers: (uid) => `s8:followers:${uid}`,
  since: (a, b) => `s5:since:${[a, b].sort().join('|')}`,
  incoming: (uid) => `s5:in:${uid}`,
  outgoing: (uid) => `s5:out:${uid}`,
  blocked: (uid) => `s5:blocked:${uid}`,
  invite: (token) => `s5:inv:${token}`,
  invites: (uid) => `s5:invs:${uid}`,
  nudgeOnce: (from, to, day) => `s5:nudge:${from}:${to}:${day}`,
  nudges: (uid) => `s5:nudges:${uid}`,
  room: (id) => `s5:room:${id}`,
  roomCfg: (id) => `s5:rcfg:${id}`,
  roomGuest: (id) => `s5:rguest:${id}`,
  roomReady: (id, uid) => `s5:rready:${id}:${uid}`,
  roomStart: (id) => `s5:rstart:${id}`,
  roomQs: (id) => `s5:rqs:${id}`,
  roomAns: (id, uid, q) => `s5:rans:${id}:${uid}:${q}`,
  roomSeen: (id, uid) => `s5:rseen:${id}:${uid}`,
  roomNext: (id) => `s5:rnext:${id}`,
  battleInvites: (uid) => `s5:binv:${uid}`,
  chat: (pair) => `s6:chat:${pair}`,
  group: (id) => `s8:group:${id}`,
  groupMsgs: (id) => `s8:groupmsgs:${id}`,
  myGroups: (uid) => `s8:mygroups:${uid}`,
  groupUnread: (uid) => `s8:groupunread:${uid}`,
  chatId: (pair, cid) => `s6:chatid:${pair}:${cid}`,
  chatRate: (uid, minute) => `s6:chatrate:${uid}:${minute}`,
  unread: (uid) => `s6:unread:${uid}`,
  file: (id) => `s9:file:${id}`,
  gphoto: (id) => `s9:gphoto:${id}`,
  glink: (token) => `s9:glink:${token}`,
  gjoin: (id) => `s9:gjoin:${id}`,
};

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fail = (status, code, message, extra = {}) => json(status, { error: { code, message, ...extra } });

async function body(request, max = 400_000) {
  const raw = await request.text();
  if (raw.length > max) throw Object.assign(new Error('The request is too large.'), { code: 'bad-body' });
  try {
    return JSON.parse(raw || '{}');
  } catch {
    throw Object.assign(new Error('The request must be JSON.'), { code: 'bad-body' });
  }
}

// ───────────────────────── days ─────────────────────────

export function validTimeZone(tz) {
  if (typeof tz !== 'string' || !tz || tz.length > 64) return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}
function zoned(now, tz) {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const p = Object.fromEntries(f.formatToParts(new Date(now)).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, min: +p.minute, s: +p.second };
}
/** The student's learning day (YYYY-MM-DD) in their time zone. */
export function userDay(now, tz) {
  const p = zoned(now, validTimeZone(tz) ? tz : 'UTC');
  return `${p.y}-${String(p.m).padStart(2, '0')}-${String(p.d).padStart(2, '0')}`;
}
/** When the student's next learning day starts. */
export function nextUserMidnight(now, tz) {
  const zone = validTimeZone(tz) ? tz : 'UTC';
  const p = zoned(now, zone);
  const offset = Date.UTC(p.y, p.m - 1, p.d, p.h, p.min, p.s) - Math.floor(now / 1000) * 1000;
  let t = Date.UTC(p.y, p.m - 1, p.d + 1) - offset;
  const q = zoned(t, zone);
  if (q.h !== 0) t -= (q.h > 12 ? q.h - 24 : q.h) * 3_600_000;
  return t;
}
/**
 * Friend streaks use one shared day for every pair: the PhyLingo day (midnight in Tashkent, the same
 * boundary as the leaderboards), so both friends always agree which day a completion belongs to.
 */
export const sharedDay = (now) => new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 10);
const addDay = (day, n) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

// ───────────────────────── usernames and profiles ─────────────────────────

/** Checks a requested @username. Returns null when it is acceptable, else a reason code. */
export function usernameProblem(name) {
  if (typeof name !== 'string') return 'invalid';
  if (name.length < SOCIAL.usernameMin) return 'too-short';
  if (name.length > SOCIAL.usernameMax) return 'too-long';
  if (!/^[A-Za-z]/.test(name)) return 'start-letter';
  if (!/^[A-Za-z0-9_.]+$/.test(name)) return 'characters';
  if (/\.\.|\.$/.test(name)) return 'dots';
  if (RESERVED.has(name.toLowerCase())) return 'reserved';
  return null;
}
const cleanDisplayName = (v) =>
  typeof v === 'string' ? v.normalize('NFC').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, SOCIAL.displayNameMax) : '';
const AVATAR_ID = /^[a-z]+-[a-z0-9-]{1,24}$/;

async function readProfiles(redis, uids) {
  if (!uids.length) return [];
  const rows = await redis.pipeline(uids.map((u) => ['HMGET', K.prof(u), 'username', 'displayName', 'avatarId', 'avatarVer', 'discoverable', 'battleInvites', 'tz', 'badges']));
  return rows.map((r, i) => ({
    uid: uids[i],
    username: r?.[0] ?? null,
    displayName: r?.[1] || r?.[0] || null,
    avatar: r?.[2] === 'upload' && r?.[3] ? { url: `/api/avatar?u=${uids[i]}&v=${r[3]}` } : r?.[2] ? { id: r[2] } : null,
    discoverable: r?.[4] !== '0',
    battleInvites: r?.[5] !== '0',
    tz: r?.[6] || null,
    // v8: server-granted badges (Founder) first, then badges earned by playing.
    badges: ((g) => [...g.badges, ...(g.onlyGranted ? [] : String(r?.[7] ?? '').split(',').filter((b) => EARNED_BADGES.has(b)))])(grantsFor(uids[i])),
  }));
}
const publicProfile = (p) => ({ uid: p.uid, username: p.username, displayName: p.displayName, avatar: p.avatar, badges: p.badges ?? [] });

async function getMe(redis, uid) {
  const [p] = await readProfiles(redis, [uid]);
  const [prefs] = await redis.pipeline([['GET', K.prefs(uid)]]);
  return { ...p, complete: !!p.username && !!p.avatar, prefs: prefs ? JSON.parse(prefs) : null };
}

async function updateProfile(redis, uid, b, now) {
  const fields = [];
  const [cur] = await redis.pipeline([['HMGET', K.prof(uid), 'username']]);
  const current = cur?.[0] ?? null;
  if (b.username !== undefined && b.username !== current) {
    const problem = usernameProblem(b.username);
    if (problem) return fail(400, 'invalid-username', 'That username cannot be used.', { reason: problem });
    const lower = b.username.toLowerCase();
    // The claim is one atomic SET NX: of two students asking for the same name at once, one wins.
    const [claimed] = await redis.pipeline([['SET', K.uname(lower), uid, 'NX']]);
    if (claimed !== 'OK') {
      const [owner] = await redis.pipeline([['GET', K.uname(lower)]]);
      if (owner !== uid) return fail(409, 'username-taken', 'Someone already has that username.');
    }
    if (current && current.toLowerCase() !== lower) {
      const [owner] = await redis.pipeline([['GET', K.uname(current.toLowerCase())]]);
      if (owner === uid) await redis.pipeline([['DEL', K.uname(current.toLowerCase())]]);
    }
    fields.push('username', b.username);
    if (!current) await redis.pipeline([['ZADD', 's6:profiles', String(now), uid]]);
  }
  if (b.displayName !== undefined) fields.push('displayName', cleanDisplayName(b.displayName));
  // v8: earned badges only; Founder and Team come from the server's grants and are dropped here.
  if (Array.isArray(b.badges)) fields.push('badges', [...new Set(b.badges.filter((x) => typeof x === 'string' && EARNED_BADGES.has(x)))].slice(0, 20).join(','));
  if (b.avatarId !== undefined) {
    if (typeof b.avatarId !== 'string' || !AVATAR_ID.test(b.avatarId)) return fail(400, 'invalid-avatar', 'Choose one of the avatars.');
    fields.push('avatarId', b.avatarId);
  }
  if (b.timezone !== undefined) {
    if (!validTimeZone(b.timezone)) return fail(400, 'invalid-timezone', 'Unknown time zone.');
    fields.push('tz', b.timezone);
  }
  if (b.discoverable !== undefined) fields.push('discoverable', b.discoverable ? '1' : '0');
  if (b.battleInvites !== undefined) fields.push('battleInvites', b.battleInvites ? '1' : '0');
  const cmds = [];
  if (fields.length) cmds.push(['HSET', K.prof(uid), ...fields, 'updated', String(now)]);
  if (b.prefs !== undefined) {
    const raw = JSON.stringify(b.prefs ?? null);
    if (raw.length > 4000) return fail(400, 'too-large', 'Preferences are too large.');
    cmds.push(['SET', K.prefs(uid), raw]);
  }
  if (cmds.length) await redis.pipeline(cmds);
  return json(200, { profile: await getMe(redis, uid) });
}

// ───────────────────────── avatars ─────────────────────────

/** Recognises a PNG, JPEG or WebP picture by its first bytes. Anything else (SVG, HTML…) is refused. */
export function imageType(buf) {
  if (buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.length > 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

async function uploadAvatar(redis, uid, b) {
  const m = typeof b.image === 'string' ? /^data:([a-z/+.-]+);base64,([A-Za-z0-9+/=]+)$/.exec(b.image) : null;
  if (!m) return fail(400, 'invalid-image', 'Send the picture as a data URL.');
  const buf = Buffer.from(m[2], 'base64');
  if (buf.length > SOCIAL.avatarMaxBytes) return fail(413, 'image-too-large', 'The picture is too large. Choose one under 150 KB after cropping.');
  const type = imageType(buf);
  if (!type) return fail(415, 'image-type', 'Use a PNG, JPEG or WebP picture.');
  const [ver] = await redis.pipeline([['HINCRBY', K.prof(uid), 'avatarVer', '1']]);
  await redis.pipeline([
    ['SET', K.avatar(uid), JSON.stringify({ type, data: buf.toString('base64') })],
    ['HSET', K.prof(uid), 'avatarId', 'upload'],
  ]);
  return json(200, { avatar: { url: `/api/avatar?u=${uid}&v=${ver}` } });
}

async function serveAvatar(redis, uid) {
  if (!/^[a-z0-9-]{6,64}$/i.test(uid || '')) return fail(400, 'bad-request', 'Unknown picture.');
  const [raw] = await redis.pipeline([['GET', K.avatar(uid)]]);
  if (!raw) return fail(404, 'not-found', 'No picture.');
  const a = JSON.parse(raw);
  // The address carries a version, so a cached copy never goes stale.
  return new Response(Buffer.from(a.data, 'base64'), { status: 200, headers: { 'Content-Type': a.type, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

// ───────────────────────── daily lessons ─────────────────────────

/**
 * The daily curriculum lesson (v6): ONE per learning day for every student on every plan.
 * v8: the one-lesson-a-day rule is off by default; DAILY_LESSON_LIMITS=on switches it back on.
 *
 * Keys: `lastslot` holds the latest reservation {day, tz, lessonId}; its day is judged in the time
 * zone it was made in, so editing the time zone never opens an extra day. `slot:<day>` is claimed
 * with SET NX, so two tabs or two devices can never both start a lesson. `daydone:<day>` stores the
 * day's completion once; a retried completion returns that original result.
 */
const limitsOn = (env) => env?.DAILY_LESSON_LIMITS === 'on';
const LESSON_ID = /^[a-z0-9-]{2,60}$/;

async function currentSlot(redis, uid, now) {
  const [raw] = await redis.pipeline([['GET', K.lastSlot(uid)]]);
  const last = raw ? JSON.parse(raw) : null;
  return last && validTimeZone(last.tz) && userDay(now, last.tz) === last.day ? last : null;
}

/** Claims today's slot for `lessonId`, or returns the lesson that already holds it. */
async function claimSlot(redis, uid, lessonId, tz, now) {
  const cur = await currentSlot(redis, uid, now);
  if (cur) return cur;
  const day = userDay(now, tz);
  const [r] = await redis.pipeline([['SET', K.slot(uid, day, 1), lessonId, 'NX'], ['EXPIRE', K.slot(uid, day, 1), String(3 * 86_400)]]);
  const [holder] = r === 'OK' ? [lessonId] : await redis.pipeline([['GET', K.slot(uid, day, 1)]]);
  const slot = { day, tz, lessonId: holder, at: now };
  if (holder === lessonId) await redis.pipeline([['SET', K.lastSlot(uid), JSON.stringify(slot)]]);
  return slot;
}

const nextDay = (now, a, b) => Math.max(nextUserMidnight(now, a), nextUserMidnight(now, b));

async function dailyStart(redis, uid, b, now, env) {
  const lessonId = typeof b.lessonId === 'string' && LESSON_ID.test(b.lessonId) ? b.lessonId : null;
  if (!lessonId) return fail(400, 'bad-request', 'Unknown lesson.');
  const tz = validTimeZone(b.timezone) ? b.timezone : 'UTC';
  await redis.pipeline([['HSET', K.prof(uid), 'tz', tz]]);
  const [finished] = await redis.pipeline([['SISMEMBER', K.done(uid), lessonId]]);
  if (finished) return json(200, { ok: true, review: true, lessonId, nextDayAt: nextUserMidnight(now, tz) });
  if (!limitsOn(env)) return json(200, { ok: true, lessonId, day: userDay(now, tz), nextDayAt: nextUserMidnight(now, tz) });
  const slot = await claimSlot(redis, uid, lessonId, tz, now);
  const [done] = await redis.pipeline([['GET', K.dayDone(uid, slot.day)]]);
  const body = { day: slot.day, reserved: slot.lessonId, done: !!done, nextDayAt: nextDay(now, slot.tz, tz) };
  if (slot.lessonId === lessonId) {
    if (slot.at === now) await logEvent(redis, uid, { type: 'lesson.reserve', day: slot.day, lessonId, outcome: 'reserved' }, now);
    return json(200, { ok: true, lessonId, ...body });
  }
  await logEvent(redis, uid, { type: 'lesson.start', day: slot.day, lessonId, outcome: 'refused', reserved: slot.lessonId }, now);
  return fail(429, 'daily-lesson-reserved', 'Today’s curriculum lesson is already chosen.', body);
}

async function dailyComplete(redis, uid, b, now, env) {
  const lessonId = typeof b.lessonId === 'string' && LESSON_ID.test(b.lessonId) ? b.lessonId : null;
  if (!lessonId) return fail(400, 'bad-request', 'Unknown lesson.');
  const tz = validTimeZone(b.timezone) ? b.timezone : 'UTC';
  const [isNew] = await redis.pipeline([['SADD', K.done(uid), lessonId]]);
  // A lesson finished for the second time (review) never counts.
  if (isNew === 0 && !b.retry) {
    const cur = await currentSlot(redis, uid, now);
    if (cur && cur.lessonId === lessonId) {
      const [prev] = await redis.pipeline([['GET', K.dayDone(uid, cur.day)]]);
      if (prev) return json(200, { ...JSON.parse(prev), repeated: true });
    }
    return json(200, { counted: false, reason: 'review' });
  }
  // A lesson started on an earlier day and finished today becomes today's lesson if the day is free.
  const slot = limitsOn(env) ? await claimSlot(redis, uid, lessonId, tz, now) : { day: userDay(now, tz), tz, lessonId };
  if (slot.lessonId !== lessonId) return json(200, { counted: false, reason: 'another-lesson-today', reserved: slot.lessonId });
  const result = { counted: true, lessonId, day: slot.day, sharedDay: sharedDay(now), at: now };
  // Once per learning day: a retry, a refresh or a second device gets the original result back.
  const [first] = await redis.pipeline([['SET', K.dayDone(uid, slot.day), JSON.stringify(result), 'NX'], ['EXPIRE', K.dayDone(uid, slot.day), String(400 * 86_400)]]);
  if (first !== 'OK') {
    const [prev] = await redis.pipeline([['GET', K.dayDone(uid, slot.day)]]);
    return json(200, { ...JSON.parse(prev), repeated: true });
  }
  await redis.pipeline([['SADD', K.goal(uid), result.sharedDay], ['ZADD', 's6:completions', String(now), `${uid}:${slot.day}`]]);
  await logEvent(redis, uid, { type: 'lesson.complete', day: slot.day, lessonId, outcome: 'counted', friendStreakDay: result.sharedDay }, now);
  return json(200, result);
}

// ───────────────────────── friends ─────────────────────────

const newToken = () => randomBytes(12).toString('base64url');

/** A friend's name on an invite (shown only to the inviter): letters, digits, spaces, . ' - ; at most 40 characters. */
export function inviteName(raw) {
  if (typeof raw !== 'string') return '';
  return raw.normalize('NFC').replace(/[^\p{L}\p{N} .'’ʻ-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40);
}

async function createInvite(redis, uid, b, now) {
  const token = newToken();
  const exp = now + SOCIAL.inviteDays * 86_400_000;
  // v7: an invite can name the friend it is for ("Invite Bobur"). A named invite is personal and
  // works once; a link without a name works for anyone until it expires.
  const name = inviteName(b?.name);
  await redis.pipeline([
    ['SET', K.invite(token), JSON.stringify({ uid, exp, revoked: false, name, created: now, accepted: [] })],
    ['EXPIRE', K.invite(token), String(SOCIAL.inviteDays * 86_400 + 30 * 86_400)],
    ['LPUSH', K.invites(uid), token],
    ['LTRIM', K.invites(uid), '0', '19'],
  ]);
  return json(200, { token, expiresAt: exp, name });
}

async function readInvite(redis, token) {
  if (typeof token !== 'string' || !/^[A-Za-z0-9_-]{10,40}$/.test(token)) return null;
  const [raw] = await redis.pipeline([['GET', K.invite(token)]]);
  return raw ? JSON.parse(raw) : null;
}

async function inviteStatus(redis, token, me, now) {
  const inv = await readInvite(redis, token);
  if (!inv) return { status: 'not-found' };
  const [inviter] = await readProfiles(redis, [inv.uid]);
  const base = { inviter: publicProfile(inviter) };
  if (inv.revoked) return { ...base, status: 'revoked' };
  if (me && me === inv.uid) return { ...base, status: 'self' };
  if (inv.name && inv.accepted?.length) {
    const [isFriend] = me ? await redis.pipeline([['SISMEMBER', K.friends(me), inv.uid]]) : [0];
    return { ...base, status: isFriend ? 'already-friends' : 'used' };
  }
  if (inv.exp < now) return { ...base, status: 'expired' };
  if (me) {
    const [isFriend, blockedMe] = await redis.pipeline([['SISMEMBER', K.friends(me), inv.uid], ['SISMEMBER', K.blocked(inv.uid), me]]);
    if (isFriend) return { ...base, status: 'already-friends' };
    if (blockedMe) return { ...base, status: 'unavailable' };
  }
  return { ...base, status: 'valid', expiresAt: inv.exp };
}

async function befriend(redis, a, b, now) {
  const [countA] = await redis.pipeline([['SMEMBERS', K.friends(a)]]);
  if ((countA?.length ?? 0) >= SOCIAL.maxFriends) return false;
  await redis.pipeline([
    ['SADD', K.friends(a), b],
    ['SADD', K.friends(b), a],
    ['SET', K.since(a, b), sharedDay(now), 'NX'],
    ['SREM', K.incoming(a), b],
    ['SREM', K.outgoing(a), b],
    ['SREM', K.incoming(b), a],
    ['SREM', K.outgoing(b), a],
  ]);
  return true;
}

async function acceptInvite(redis, me, token, now) {
  const st = await inviteStatus(redis, token, me, now);
  if (st.status === 'already-friends') return json(200, { status: 'already-friends', friend: st.inviter });
  if (st.status !== 'valid') return fail(st.status === 'not-found' ? 404 : 410, `invite-${st.status}`, 'This invitation cannot be used.', { status: st.status });
  const inv = await readInvite(redis, token);
  if (!(await befriend(redis, me, inv.uid, now))) return fail(409, 'too-many-friends', 'Your friend list is full.');
  const accepted = [...(inv.accepted ?? []), { uid: me, at: now }].slice(-20);
  await redis.pipeline([['SET', K.invite(token), JSON.stringify({ ...inv, accepted })], ['EXPIRE', K.invite(token), String(30 * 86_400)]]);
  return json(200, { status: 'friends', friend: st.inviter });
}

/**
 * The inviter's own invitations with their state:
 *   pending    not used yet, still valid (shows its expiry date)
 *   accepted   the friend accepted; they have not finished a daily lesson since
 *   completed  the friend accepted and has finished at least one daily lesson since
 *   expired    passed its date without being used
 *   revoked    switched off by the inviter
 */
async function listInvites(redis, me, now) {
  const [tokens] = await redis.pipeline([['LRANGE', K.invites(me), '0', '19']]);
  const list = tokens ?? [];
  const raws = list.length ? await redis.pipeline(list.map((t) => ['GET', K.invite(t)])) : [];
  const rows = [];
  const friendIds = new Set();
  list.forEach((token, i) => {
    if (!raws[i]) return;
    const inv = JSON.parse(raws[i]);
    if (inv.uid !== me) return;
    const first = inv.accepted?.[0];
    if (first) friendIds.add(first.uid);
    rows.push({ token, inv, first });
  });
  const ids = [...friendIds];
  const [profiles, goals] = await Promise.all([readProfiles(redis, ids), ids.length ? redis.pipeline(ids.map((u) => ['SMEMBERS', K.goal(u)])) : []]);
  const byId = new Map(ids.map((u, i) => [u, { profile: profiles[i], days: goals[i] ?? [] }]));
  const invites = rows.map(({ token, inv, first }) => {
    let status = inv.revoked ? 'revoked' : first ? 'accepted' : inv.exp < now ? 'expired' : 'pending';
    let friend;
    if (first) {
      const f = byId.get(first.uid);
      friend = f?.profile ? publicProfile(f.profile) : undefined;
      if (f?.days.some((d) => d >= sharedDay(first.at))) status = 'completed';
    }
    return { token, name: inv.name || '', createdAt: inv.created ?? null, expiresAt: inv.exp, status, friend, acceptedAt: first?.at ?? null, uses: inv.accepted?.length ?? 0 };
  });
  return json(200, { invites });
}

async function revokeInvite(redis, me, token) {
  const inv = await readInvite(redis, token);
  if (!inv || inv.uid !== me) return fail(404, 'not-found', 'No such invitation.');
  await redis.pipeline([['SET', K.invite(token), JSON.stringify({ ...inv, revoked: true })]]);
  return json(200, { revoked: true });
}

/** The friend streak of a pair: shared days on which BOTH completed their daily goal, ending today or yesterday. */
export function pairStreak(myDays, theirDays, since, today) {
  const mine = new Set(myDays);
  const theirs = new Set(theirDays);
  const both = (d) => mine.has(d) && theirs.has(d) && (!since || d >= since);
  let d = both(today) ? today : addDay(today, -1);
  let days = 0;
  while (both(d)) {
    days++;
    d = addDay(d, -1);
  }
  return { days, meToday: mine.has(today), friendToday: theirs.has(today) };
}

async function listFriends(redis, me, now) {
  const [friendIds, incoming, outgoing, nudges, binv] = await redis.pipeline([
    ['SMEMBERS', K.friends(me)],
    ['SMEMBERS', K.incoming(me)],
    ['SMEMBERS', K.outgoing(me)],
    ['LRANGE', K.nudges(me), '0', '9'],
    ['LRANGE', K.battleInvites(me), '0', '9'],
  ]);
  const today = sharedDay(now);
  const ids = friendIds ?? [];
  const goals = await redis.pipeline([['SMEMBERS', K.goal(me)], ...ids.map((u) => ['SMEMBERS', K.goal(u)]), ...ids.map((u) => ['GET', K.since(me, u)])]);
  const profiles = await readProfiles(redis, ids);
  const friends = profiles.map((p, i) => ({ ...publicProfile(p), streak: pairStreak(goals[0] ?? [], goals[1 + i] ?? [], goals[1 + ids.length + i], today) }));
  const people = await readProfiles(redis, [...(incoming ?? []), ...(outgoing ?? [])]);
  const nIn = (incoming ?? []).length;
  // Battle invitations: only rooms still waiting for this student.
  const invites = (binv ?? []).map((r) => JSON.parse(r));
  const rooms = invites.length ? await redis.pipeline(invites.map((x) => ['GET', K.room(x.room)])) : [];
  const fromProfiles = await readProfiles(redis, invites.map((x) => x.from));
  const battleInvites = [];
  for (let i = 0; i < invites.length; i++) {
    const room = rooms[i] ? JSON.parse(rooms[i]) : null;
    if (!room || now - room.created > SOCIAL.roomWaitMs || battleInvites.some((b) => b.room === room.id)) continue;
    const [guest] = await redis.pipeline([['GET', K.roomGuest(room.id)]]);
    if (guest && guest !== me) continue;
    battleInvites.push({ room: room.id, from: publicProfile(fromProfiles[i]), at: invites[i].at });
  }
  return json(200, {
    friends,
    incoming: people.slice(0, nIn).map(publicProfile),
    outgoing: people.slice(nIn).map(publicProfile),
    nudges: (nudges ?? []).map((n) => JSON.parse(n)).filter((n) => n.day === today),
    battleInvites,
    today,
    nextDayAt: Date.parse(`${addDay(today, 1)}T00:00:00Z`) - TZ_OFFSET_MS,
  });
}

// ───────────────────────── v8: followers and following ─────────────────────────

/** Follow a student by username (one-way, like Duolingo). Private or blocking students look missing. */
async function follow(redis, me, b) {
  const name = typeof b.username === 'string' ? b.username.replace(/^@/, '').trim().toLowerCase() : '';
  const uid = typeof b.uid === 'string' ? b.uid : '';
  const [byName] = name ? await redis.pipeline([['GET', K.uname(name)]]) : [null];
  const target = byName || uid;
  if (!target || !/^[a-z0-9-]{3,64}$/i.test(target)) return fail(404, 'no-such-user', 'Nobody has that username.');
  if (target === me) return fail(400, 'self', 'You cannot follow yourself.');
  const [p] = await readProfiles(redis, [target]);
  const [blockedMe] = await redis.pipeline([['SISMEMBER', K.blocked(target), me]]);
  if (!p?.username || blockedMe || (!p.discoverable && name)) return fail(404, 'no-such-user', 'Nobody has that username.');
  await redis.pipeline([['SADD', K.following(me), target], ['SADD', K.followers(target), me]]);
  return json(200, { following: true, profile: publicProfile(p) });
}
async function unfollow(redis, me, b) {
  const target = typeof b.uid === 'string' ? b.uid : '';
  if (!/^[a-z0-9-]{3,64}$/i.test(target)) return fail(400, 'bad-request', 'Unknown student.');
  await redis.pipeline([['SREM', K.following(me), target], ['SREM', K.followers(target), me]]);
  return json(200, { following: false });
}
async function listFollows(redis, me) {
  const [following, followers] = await redis.pipeline([['SMEMBERS', K.following(me)], ['SMEMBERS', K.followers(me)]]);
  const fg = (following ?? []).slice(0, 500);
  const fr = (followers ?? []).slice(0, 500);
  const profiles = await readProfiles(redis, [...fg, ...fr]);
  const pub = profiles.map(publicProfile);
  const followingSet = new Set(fg);
  return json(200, {
    following: pub.slice(0, fg.length),
    followers: pub.slice(fg.length).map((x) => ({ ...x, followedBack: followingSet.has(x.uid) })),
    counts: { following: (following ?? []).length, followers: (followers ?? []).length },
  });
}

async function requestFriend(redis, me, b, now) {
  const name = typeof b.username === 'string' ? b.username.replace(/^@/, '').trim().toLowerCase() : '';
  if (!name) return fail(400, 'bad-request', 'Type a username.');
  const [target] = await redis.pipeline([['GET', K.uname(name)]]);
  if (!target) return fail(404, 'no-such-user', 'Nobody has that username.');
  if (target === me) return fail(400, 'self', 'That is your own username.');
  const [p] = await readProfiles(redis, [target]);
  const [isFriend, blockedMe, theyAsked] = await redis.pipeline([['SISMEMBER', K.friends(me), target], ['SISMEMBER', K.blocked(target), me], ['SISMEMBER', K.incoming(me), target]]);
  if (isFriend) return json(200, { status: 'already-friends', friend: publicProfile(p) });
  // A private or blocking student looks the same as a missing one: nothing is revealed.
  if (blockedMe || !p.discoverable) return fail(404, 'no-such-user', 'Nobody has that username.');
  if (theyAsked) {
    await befriend(redis, me, target, now);
    return json(200, { status: 'friends', friend: publicProfile(p) });
  }
  await redis.pipeline([['SADD', K.incoming(target), me], ['SADD', K.outgoing(me), target]]);
  return json(200, { status: 'requested', friend: publicProfile(p) });
}

async function respondFriend(redis, me, b, now) {
  const other = String(b.uid || '');
  const [asked] = await redis.pipeline([['SISMEMBER', K.incoming(me), other]]);
  if (!asked) return fail(404, 'not-found', 'No such request.');
  if (b.accept) {
    await befriend(redis, me, other, now);
    return json(200, { status: 'friends' });
  }
  await redis.pipeline([['SREM', K.incoming(me), other], ['SREM', K.outgoing(other), me]]);
  return json(200, { status: 'declined' });
}

async function removeFriend(redis, me, other, block) {
  if (!/^[a-z0-9-]{6,64}$/i.test(other)) return fail(400, 'bad-request', 'Unknown student.');
  const cmds = [
    ['SREM', K.friends(me), other],
    ['SREM', K.friends(other), me],
    ['SREM', K.incoming(me), other],
    ['SREM', K.outgoing(other), me],
    ['SREM', K.outgoing(me), other],
    ['SREM', K.incoming(other), me],
  ];
  if (block) cmds.push(['SADD', K.blocked(me), other]);
  await redis.pipeline(cmds);
  return json(200, { removed: true, blocked: !!block });
}

async function nudge(redis, me, b, now) {
  const other = String(b.uid || '');
  const [isFriend] = await redis.pipeline([['SISMEMBER', K.friends(me), other]]);
  if (!isFriend) return fail(404, 'not-found', 'Not a friend.');
  const day = sharedDay(now);
  // At most one nudge per friend per day.
  const [first] = await redis.pipeline([['SET', K.nudgeOnce(me, other, day), '1', 'NX'], ['EXPIRE', K.nudgeOnce(me, other, day), String(2 * 86_400)]]);
  if (first !== 'OK') return fail(429, 'nudged-today', 'You already nudged this friend today.');
  const [p] = await readProfiles(redis, [me]);
  await redis.pipeline([['LPUSH', K.nudges(other), JSON.stringify({ from: publicProfile(p), day, at: now })], ['LTRIM', K.nudges(other), '0', '19']]);
  return json(200, { nudged: true });
}

// ───────────────────────── private chat (v6) ─────────────────────────

const CHAT_MAX = 1000;
const pairKey = (a, b) => [a, b].sort().join('|');

/** Both students are friends and neither has blocked the other: the only way into a conversation. */
async function chatAllowed(redis, me, other) {
  if (!/^[a-z0-9-]{3,64}$/i.test(other || '') || other === me) return false;
  const [isFriend, iBlocked, theyBlocked] = await redis.pipeline([['SISMEMBER', K.friends(me), other], ['SISMEMBER', K.blocked(me), other], ['SISMEMBER', K.blocked(other), me]]);
  return !!isFriend && !iBlocked && !theyBlocked;
}

const cleanText = (v) => (typeof v === 'string' ? v.normalize('NFC').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').replace(/[ \t]+\n/g, '\n').trim() : '');

// ───────── v9: attachments, voice messages, replies and forwards ─────────
// A file (a picture, a voice message, a PDF…) of up to 300 KB is stored once under its own key and
// listed on the message; it is served only to people in a conversation it was sent or forwarded to.
export const FILE_MAX = 300_000;
const SEND_BODY_MAX = 460_000;
const FILE_TYPES = {
  'image/png': 'image', 'image/jpeg': 'image', 'image/webp': 'image', 'image/gif': 'image',
  'audio/webm': 'audio', 'audio/ogg': 'audio', 'audio/mp4': 'audio', 'audio/mpeg': 'audio', 'audio/wav': 'audio', 'audio/x-m4a': 'audio',
  'application/pdf': 'file', 'text/plain': 'file',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'file',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'file',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'file',
};
const FILE_ID = /^f[a-z0-9]{10,24}$/;

/** Reads `b.file` ({ data: data URL, name, duration }); returns null, an error response, or the file. */
function readAttachment(b) {
  const a = b.file;
  if (!a) return null;
  const m = typeof a.data === 'string' ? /^data:([a-z0-9/+.-]+)((?:;[a-z0-9-]+=[^;,]+)*);base64,([A-Za-z0-9+/=]+)$/i.exec(a.data) : null;
  if (!m) return { error: fail(400, 'invalid-file', 'Send the file as a data URL.') };
  const type = m[1].toLowerCase();
  const kind = FILE_TYPES[type];
  if (!kind) return { error: fail(415, 'file-type', 'This kind of file cannot be sent. Send a picture, a voice message, a PDF, a text or an Office document.') };
  const buf = Buffer.from(m[3], 'base64');
  if (!buf.length) return { error: fail(400, 'invalid-file', 'The file is empty.') };
  if (buf.length > FILE_MAX) return { error: fail(413, 'file-too-large', 'Files can be at most 300 KB.') };
  if (kind === 'image' && type !== 'image/gif' && !imageType(buf)) return { error: fail(415, 'file-type', 'This picture could not be read.') };
  if (type === 'image/gif' && buf.toString('ascii', 0, 4) !== 'GIF8') return { error: fail(415, 'file-type', 'This picture could not be read.') };
  const name = cleanText(a.name).replace(/[\\/]/g, '_').slice(0, 80) || (kind === 'audio' ? 'voice-message' : 'file');
  const duration = kind === 'audio' ? Math.max(0, Math.min(600, Math.round(Number(a.duration) || 0))) : undefined;
  return { type, kind, name, size: buf.length, data: buf.toString('base64'), ...(duration !== undefined ? { duration } : {}) };
}

async function storeFile(redis, scope, f, now) {
  const id = 'f' + now.toString(36) + randomBytes(5).toString('hex');
  await redis.pipeline([
    ['SET', K.file(id), JSON.stringify({ type: f.type, name: f.name, size: f.size, data: f.data, scopes: [scope] })],
    ['EXPIRE', K.file(id), String(400 * 86_400)],
  ]);
  return { id, name: f.name, type: f.type, kind: f.kind, size: f.size, ...(f.duration !== undefined ? { duration: f.duration } : {}) };
}

/** May this student read things sent to `scope` ("p:<pair>" or "g:<group id>")? */
async function inScope(redis, me, scope) {
  if (scope.startsWith('p:')) return scope.slice(2).split('|').includes(me);
  if (scope.startsWith('g:')) {
    const g = await readGroup(redis, scope.slice(2));
    return !!g && g.members.includes(me);
  }
  return false;
}

async function serveFile(redis, me, id) {
  if (!FILE_ID.test(id || '')) return fail(404, 'not-found', 'No such file.');
  const [raw] = await redis.pipeline([['GET', K.file(id)]]);
  if (!raw) return fail(404, 'not-found', 'This file is no longer available.');
  const f = JSON.parse(raw);
  for (const sc of f.scopes ?? []) if (await inScope(redis, me, sc)) return json(200, { file: { id, type: f.type, name: f.name, size: f.size, data: f.data } });
  return fail(403, 'not-allowed', 'This file is not available.');
}

/** The messages of a conversation the student can read: "chat" with a friend, or a "group". */
async function sourceMessages(redis, me, src) {
  if (src?.from === 'chat') {
    const other = String(src.with || '');
    if (!(await chatAllowed(redis, me, other))) return null;
    return { scope: `p:${pairKey(me, other)}`, list: await readChat(redis, pairKey(me, other), 500) };
  }
  if (src?.from === 'group') {
    const g = await readGroup(redis, String(src.id || ''));
    if (!g || !g.members.includes(me)) return null;
    const [rows] = await redis.pipeline([['LRANGE', K.groupMsgs(g.id), '-500', '-1']]);
    return { scope: `g:${g.id}`, list: (rows ?? []).map((r) => JSON.parse(r)) };
  }
  return null;
}

/**
 * Builds a new message for `scope` from a send request: its text, an attached file, the message it
 * replies to (looked up in the same conversation) or the message it forwards (from any conversation
 * the sender can read). Returns { msg } or { error }.
 */
async function composeMessage(redis, me, b, now, scope, list) {
  const cid = typeof b.clientId === 'string' && /^[\w-]{6,40}$/.test(b.clientId) ? b.clientId : null;
  if (!cid) return { error: fail(400, 'bad-request', 'Missing message id.') };
  let text = cleanText(b.text);
  if (text.length > CHAT_MAX) return { error: fail(413, 'too-long', `Messages are at most ${CHAT_MAX} characters.`) };
  const msg = { id: `${now.toString(36)}-${cid.slice(0, 6)}`, cid, from: me, text, at: now };
  if (b.forward) {
    const src = await sourceMessages(redis, me, b.forward);
    const orig = src?.list.find((m) => m.id === String(b.forward.msgId || ''));
    if (!orig || orig.sys) return { error: fail(404, 'not-found', 'That message cannot be forwarded.') };
    msg.text = orig.text;
    msg.fwd = { from: orig.fwd?.from ?? orig.from };
    if (orig.file) {
      const [raw] = await redis.pipeline([['GET', K.file(orig.file.id)]]);
      if (raw) {
        const f = JSON.parse(raw);
        if (!f.scopes.includes(scope)) await redis.pipeline([['SET', K.file(orig.file.id), JSON.stringify({ ...f, scopes: [...f.scopes, scope] })]]);
        msg.file = orig.file;
      }
    }
    text = msg.text;
  } else {
    const att = readAttachment(b);
    if (att?.error) return { error: att.error };
    if (att) msg.file = await storeFile(redis, scope, att, now);
  }
  if (!text && !msg.file) return { error: fail(400, 'empty', 'Type a message.') };
  if (b.replyTo) {
    const orig = list.find((m) => m.id === String(b.replyTo));
    if (orig) msg.replyTo = { id: orig.id, from: orig.from, text: (orig.text || '').slice(0, 140), ...(orig.file ? { kind: orig.file.kind, name: orig.file.name } : {}) };
  }
  return { msg };
}

async function chatSend(redis, me, b, now) {
  const other = String(b.with || '');
  if (!(await chatAllowed(redis, me, other))) return fail(403, 'not-allowed', 'You can only message friends who have not blocked you.');
  if (!cleanText(b.text) && !b.file && !b.forward) return fail(400, 'empty', 'Type a message.');
  const cid = typeof b.clientId === 'string' && /^[\w-]{6,40}$/.test(b.clientId) ? b.clientId : null;
  if (!cid) return fail(400, 'bad-request', 'Missing message id.');
  const pair = pairKey(me, other);
  // The same message sent again (a retry after a dropped connection) is stored once.
  const [first] = await redis.pipeline([['SET', K.chatId(pair, cid), '1', 'NX'], ['EXPIRE', K.chatId(pair, cid), String(30 * 86_400)]]);
  if (first !== 'OK') {
    const all = await readChat(redis, pair, 200);
    const msg = all.find((m) => m.cid === cid);
    return json(200, { message: msg ?? null, duplicate: true });
  }
  const [count] = await redis.pipeline([['INCR', K.chatRate(me, Math.floor(now / 60_000))], ['EXPIRE', K.chatRate(me, Math.floor(now / 60_000)), '120']]);
  if (Number(count) > 30) return fail(429, 'slow-down', 'You are sending messages very quickly. Wait a moment.');
  const built = await composeMessage(redis, me, b, now, `p:${pair}`, await readChat(redis, pair, 500));
  if (built.error) {
    await redis.pipeline([['DEL', K.chatId(pair, cid)]]);
    return built.error;
  }
  const msg = built.msg;
  await redis.pipeline([
    ['RPUSH', K.chat(pair), JSON.stringify(msg)],
    ['LTRIM', K.chat(pair), '-500', '-1'],
    ['HINCRBY', K.unread(other), me, '1'],
    ['EXPIRE', K.chat(pair), String(400 * 86_400)],
  ]);
  return json(200, { message: msg });
}

async function readChat(redis, pair, n) {
  const [rows] = await redis.pipeline([['LRANGE', K.chat(pair), String(-n), '-1']]);
  return (rows ?? []).map((r) => JSON.parse(r));
}

// ───────────────────────── public profiles (v8) ─────────────────────────
/** Another student's profile: avatar, name, badges, follower counts and this year's XP and rank. */
async function publicProfileView(redis, me, url, now) {
  let uid = url.searchParams.get('uid') || '';
  const name = (url.searchParams.get('u') || '').replace(/^@/, '').toLowerCase();
  if (!uid && name) [uid] = await redis.pipeline([['GET', K.uname(name)]]);
  if (!uid || !/^[a-z0-9-]{3,64}$/i.test(uid)) return fail(404, 'not-found', 'No student with that name.');
  const [p] = await readProfiles(redis, [uid]);
  if (!p.username) return fail(404, 'not-found', 'No student with that name.');
  const [blockedMe, isFriend, iFollow, followsMe, following, followers] = await redis.pipeline([
    ['SISMEMBER', K.blocked(uid), me],
    ['SISMEMBER', K.friends(me), uid],
    ['SISMEMBER', K.following(me), uid],
    ['SISMEMBER', K.following(uid), me],
    ['SCARD', K.following(uid)],
    ['SCARD', K.followers(uid)],
  ]);
  if (Number(blockedMe)) return fail(404, 'not-found', 'No student with that name.');
  const [suspended] = await redis.pipeline([['SISMEMBER', 's9:blocked', uid]]);
  if (Number(suspended)) return fail(404, 'not-found', 'No student with that name.');
  // Students who are not discoverable are shown only to their friends.
  if (!p.discoverable && !Number(isFriend) && uid !== me) return fail(404, 'not-found', 'No student with that name.');
  const year = periodOf('year', now);
  const yKey = `lb2:rank:year:${year.id}`;
  const [score, rank] = await redis.pipeline([['ZSCORE', yKey, uid], ['ZREVRANK', yKey, uid]]);
  return json(200, {
    profile: { ...publicProfile(p), tz: undefined },
    counts: { following: Number(following) || 0, followers: Number(followers) || 0 },
    year: { id: year.id, xp: score ? Math.floor(Number(score) / 1e8) : 0, rank: rank === null || rank === undefined ? null : Number(rank) + 1 },
    relation: { me: uid === me, friend: !!Number(isFriend), following: !!Number(iFollow), followsYou: !!Number(followsMe) },
  });
}

// ───────────────────────── group chats (v8, v9) ─────────────────────────
// A group is made by one student from their friends (2 or more others). Members read and write, add
// their own friends, rename the group and change its photo; anyone can leave; the group disappears
// when its last member leaves. v9: the owner can make an invite link; a student who opens it asks to
// join, and the owner accepts or declines. Changes appear in the conversation as notices.
const GROUP_MAX = 30;
const GROUP_ID = /^g[a-z0-9]{10,24}$/;
const LINK_TOKEN = /^[A-Za-z0-9_-]{16,40}$/;
async function readGroup(redis, id) {
  if (!GROUP_ID.test(id || '')) return null;
  const [raw] = await redis.pipeline([['GET', K.group(id)]]);
  return raw ? JSON.parse(raw) : null;
}
const saveGroup = (g) => ['SET', K.group(g.id), JSON.stringify(g)];
const groupPhoto = (g) => (g.photoVer ? `/api/group/photo?id=${g.id}&v=${g.photoVer}` : null);

/** A notice in the conversation ("Alice renamed the group"); shown in each reader's language. */
function sysMessage(g, by, now, sys) {
  const cid = `sys${now.toString(36)}${randomBytes(3).toString('hex')}`;
  return {
    cmds: [
      ['RPUSH', K.groupMsgs(g.id), JSON.stringify({ id: `${now.toString(36)}-${cid.slice(-6)}`, cid, from: by, text: '', at: now, sys })],
      ['LTRIM', K.groupMsgs(g.id), '-500', '-1'],
      ['EXPIRE', K.groupMsgs(g.id), String(400 * 86_400)],
    ],
  };
}
async function memberGroup(redis, me, id) {
  const g = await readGroup(redis, String(id || ''));
  return g && g.members.includes(me) ? g : null;
}
async function groupCreate(redis, me, b, now) {
  const name = cleanText(b.name).slice(0, 40);
  if (!name) return fail(400, 'no-name', 'Give the group a name.');
  const others = [...new Set((Array.isArray(b.members) ? b.members : []).map(String))].filter((u) => u !== me);
  if (others.length < 2) return fail(400, 'too-few', 'Choose at least two friends.');
  if (others.length > GROUP_MAX - 1) return fail(400, 'too-many', `A group has at most ${GROUP_MAX} students.`);
  for (const u of others) if (!(await chatAllowed(redis, me, u))) return fail(403, 'not-allowed', 'You can only add friends who have not blocked you.');
  const id = 'g' + now.toString(36) + Math.random().toString(36).slice(2, 8);
  const group = { id, name, owner: me, members: [me, ...others], createdAt: now };
  await redis.pipeline([['SET', K.group(id), JSON.stringify(group)], ...group.members.map((u) => ['SADD', K.myGroups(u), id])]);
  return json(200, { group });
}
async function groupList(redis, me) {
  const [ids] = await redis.pipeline([['SMEMBERS', K.myGroups(me)]]);
  const [unread] = await redis.pipeline([['HGETALL', K.groupUnread(me)]]);
  const counts = {};
  if (Array.isArray(unread)) for (let i = 0; i < unread.length; i += 2) counts[unread[i]] = Number(unread[i + 1]) || 0;
  else Object.assign(counts, unread ?? {});
  const groups = [];
  for (const id of ids ?? []) {
    const g = await readGroup(redis, id);
    if (!g || !g.members.includes(me)) continue;
    const members = (await readProfiles(redis, g.members)).map(publicProfile);
    groups.push({ id: g.id, name: g.name, owner: g.owner, members, photo: groupPhoto(g), unread: Number(counts[id]) || 0 });
  }
  return json(200, { groups });
}
async function joinRequests(redis, g) {
  const [flat] = await redis.pipeline([['HGETALL', K.gjoin(g.id)]]);
  const uids = [];
  if (Array.isArray(flat)) for (let i = 0; i < flat.length; i += 2) uids.push(flat[i]);
  else uids.push(...Object.keys(flat ?? {}));
  return uids.length ? (await readProfiles(redis, uids)).map(publicProfile) : [];
}
async function groupRead(redis, me, url) {
  const g = await memberGroup(redis, me, url.searchParams.get('id'));
  if (!g) return fail(403, 'not-allowed', 'This group is not available.');
  const [rows] = await redis.pipeline([['LRANGE', K.groupMsgs(g.id), '-200', '-1']]);
  const all = (rows ?? []).map((r) => JSON.parse(r));
  const afterId = url.searchParams.get('afterId');
  const from = afterId ? all.findIndex((m) => m.id === afterId) + 1 : 0;
  await redis.pipeline([['HDEL', K.groupUnread(me), g.id]]);
  const members = (await readProfiles(redis, g.members)).map(publicProfile);
  const owner = g.owner === me;
  return json(200, {
    group: { id: g.id, name: g.name, owner: g.owner, members, photo: groupPhoto(g), link: g.link ?? null, ...(owner ? { requests: await joinRequests(redis, g) } : {}) },
    messages: all.slice(from),
    now: Date.now(),
  });
}
async function groupSend(redis, me, b, now) {
  const g = await memberGroup(redis, me, b.id);
  if (!g) return fail(403, 'not-allowed', 'This group is not available.');
  if (!cleanText(b.text) && !b.file && !b.forward) return fail(400, 'empty', 'Type a message.');
  const cid = typeof b.clientId === 'string' && /^[\w-]{6,40}$/.test(b.clientId) ? b.clientId : null;
  if (!cid) return fail(400, 'bad-request', 'Missing message id.');
  const [first] = await redis.pipeline([['SET', K.chatId(g.id, cid), '1', 'NX'], ['EXPIRE', K.chatId(g.id, cid), String(30 * 86_400)]]);
  if (first !== 'OK') return json(200, { message: null, duplicate: true });
  const [count] = await redis.pipeline([['INCR', K.chatRate(me, Math.floor(now / 60_000))], ['EXPIRE', K.chatRate(me, Math.floor(now / 60_000)), '120']]);
  if (Number(count) > 30) return fail(429, 'slow-down', 'You are sending messages very quickly. Wait a moment.');
  const [rows] = await redis.pipeline([['LRANGE', K.groupMsgs(g.id), '-500', '-1']]);
  const built = await composeMessage(redis, me, b, now, `g:${g.id}`, (rows ?? []).map((r) => JSON.parse(r)));
  if (built.error) {
    await redis.pipeline([['DEL', K.chatId(g.id, cid)]]);
    return built.error;
  }
  const msg = built.msg;
  await redis.pipeline([
    ['RPUSH', K.groupMsgs(g.id), JSON.stringify(msg)],
    ['LTRIM', K.groupMsgs(g.id), '-500', '-1'],
    ['EXPIRE', K.groupMsgs(g.id), String(400 * 86_400)],
    ...g.members.filter((u) => u !== me).map((u) => ['HINCRBY', K.groupUnread(u), g.id, '1']),
  ]);
  return json(200, { message: msg });
}
async function groupLeave(redis, me, b, now) {
  const g = await memberGroup(redis, me, b.id);
  if (!g) return fail(403, 'not-allowed', 'This group is not available.');
  const members = g.members.filter((u) => u !== me);
  if (!members.length) {
    await redis.pipeline([['SREM', K.myGroups(me), g.id], ['HDEL', K.groupUnread(me), g.id], ['DEL', K.group(g.id)], ['DEL', K.gjoin(g.id)], ['DEL', K.gphoto(g.id)], ...(g.link ? [['DEL', K.glink(g.link)]] : [])]);
    return json(200, { left: true });
  }
  const next = { ...g, members, owner: g.owner === me ? members[0] : g.owner };
  await redis.pipeline([['SREM', K.myGroups(me), g.id], ['HDEL', K.groupUnread(me), g.id], saveGroup(next), ...sysMessage(next, me, now, { type: 'leave' }).cmds]);
  return json(200, { left: true });
}
async function groupRename(redis, me, b, now) {
  const g = await memberGroup(redis, me, b.id);
  if (!g) return fail(403, 'not-allowed', 'This group is not available.');
  const name = cleanText(b.name).slice(0, 40);
  if (!name) return fail(400, 'no-name', 'Give the group a name.');
  if (name === g.name) return json(200, { group: { id: g.id, name } });
  await redis.pipeline([saveGroup({ ...g, name }), ...sysMessage(g, me, now, { type: 'rename', name }).cmds]);
  return json(200, { group: { id: g.id, name } });
}
async function groupSetPhoto(redis, me, b, now) {
  const g = await memberGroup(redis, me, b.id);
  if (!g) return fail(403, 'not-allowed', 'This group is not available.');
  if (b.image === null) {
    await redis.pipeline([['DEL', K.gphoto(g.id)], saveGroup({ ...g, photoVer: 0 }), ...sysMessage(g, me, now, { type: 'photo-removed' }).cmds]);
    return json(200, { photo: null });
  }
  const m = typeof b.image === 'string' ? /^data:([a-z/+.-]+);base64,([A-Za-z0-9+/=]+)$/.exec(b.image) : null;
  if (!m) return fail(400, 'invalid-image', 'Send the picture as a data URL.');
  const buf = Buffer.from(m[2], 'base64');
  if (buf.length > SOCIAL.avatarMaxBytes) return fail(413, 'image-too-large', 'The picture is too large. Choose one under 150 KB after cropping.');
  const type = imageType(buf);
  if (!type) return fail(415, 'image-type', 'Use a PNG, JPEG or WebP picture.');
  const next = { ...g, photoVer: (g.photoVer || 0) + 1 };
  await redis.pipeline([['SET', K.gphoto(g.id), JSON.stringify({ type, data: buf.toString('base64') })], saveGroup(next), ...sysMessage(g, me, now, { type: 'photo' }).cmds]);
  return json(200, { photo: groupPhoto(next) });
}
async function serveGroupPhoto(redis, id) {
  if (!GROUP_ID.test(id || '')) return fail(404, 'not-found', 'No picture.');
  const [raw] = await redis.pipeline([['GET', K.gphoto(id)]]);
  if (!raw) return fail(404, 'not-found', 'No picture.');
  const a = JSON.parse(raw);
  return new Response(Buffer.from(a.data, 'base64'), { status: 200, headers: { 'Content-Type': a.type, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}
/** Adds students to a group: a member adds their own friends; the owner also accepts join requests. */
async function addMembers(redis, g, by, uids, now) {
  const fresh = uids.filter((u) => !g.members.includes(u));
  if (!fresh.length) return g;
  const next = { ...g, members: [...g.members, ...fresh] };
  await redis.pipeline([saveGroup(next), ...fresh.map((u) => ['SADD', K.myGroups(u), g.id]), ...fresh.map((u) => ['HDEL', K.gjoin(g.id), u]), ...sysMessage(next, by, now, { type: 'add', who: fresh }).cmds]);
  return next;
}
async function groupAdd(redis, me, b, now) {
  const g = await memberGroup(redis, me, b.id);
  if (!g) return fail(403, 'not-allowed', 'This group is not available.');
  const uids = [...new Set((Array.isArray(b.members) ? b.members : []).map(String))].filter((u) => u !== me && !g.members.includes(u));
  if (!uids.length) return fail(400, 'too-few', 'Choose at least one friend to add.');
  if (g.members.length + uids.length > GROUP_MAX) return fail(400, 'too-many', `A group has at most ${GROUP_MAX} students.`);
  for (const u of uids) if (!(await chatAllowed(redis, me, u))) return fail(403, 'not-allowed', 'You can only add friends who have not blocked you.');
  const next = await addMembers(redis, g, me, uids, now);
  return json(200, { members: next.members.length });
}
async function groupLink(redis, me, b, method) {
  const g = await memberGroup(redis, me, b.id);
  if (!g) return fail(403, 'not-allowed', 'This group is not available.');
  if (g.owner !== me) return fail(403, 'owner-only', 'Only the group owner can change the invite link.');
  if (method === 'DELETE') {
    await redis.pipeline([...(g.link ? [['DEL', K.glink(g.link)]] : []), saveGroup({ ...g, link: null })]);
    return json(200, { link: null });
  }
  const token = randomBytes(15).toString('base64url');
  await redis.pipeline([...(g.link ? [['DEL', K.glink(g.link)]] : []), ['SET', K.glink(token), g.id], saveGroup({ ...g, link: token })]);
  return json(200, { link: token });
}
async function groupByLink(redis, token) {
  if (!LINK_TOKEN.test(token || '')) return null;
  const [id] = await redis.pipeline([['GET', K.glink(token)]]);
  const g = id ? await readGroup(redis, id) : null;
  return g && g.link === token ? g : null;
}
async function groupPreview(redis, me, url) {
  const g = await groupByLink(redis, url.searchParams.get('token'));
  if (!g) return json(200, { status: 'invalid' });
  const [requested] = await redis.pipeline([['HGETALL', K.gjoin(g.id)]]);
  const pending = Array.isArray(requested) ? requested.includes(me) : !!requested?.[me];
  const status = g.members.includes(me) ? 'member' : pending ? 'requested' : g.members.length >= GROUP_MAX ? 'full' : 'open';
  const [owner] = await readProfiles(redis, [g.owner]);
  return json(200, { status, group: { id: g.id, name: g.name, photo: groupPhoto(g), size: g.members.length, owner: publicProfile(owner) } });
}
async function groupJoin(redis, me, b, now) {
  const g = await groupByLink(redis, String(b.token || ''));
  if (!g) return fail(404, 'invalid', 'This invite link is no longer valid.');
  if (g.members.includes(me)) return json(200, { status: 'member', id: g.id });
  const [blocked] = await redis.pipeline([['SISMEMBER', K.blocked(g.owner), me]]);
  if (Number(blocked)) return fail(403, 'not-allowed', 'You cannot join this group.');
  if (g.members.length >= GROUP_MAX) return fail(400, 'too-many', 'This group is full.');
  await redis.pipeline([['HSET', K.gjoin(g.id), me, String(now)]]);
  return json(200, { status: 'requested', id: g.id });
}
async function groupRespond(redis, me, b, now) {
  const g = await memberGroup(redis, me, b.id);
  if (!g) return fail(403, 'not-allowed', 'This group is not available.');
  if (g.owner !== me) return fail(403, 'owner-only', 'Only the group owner can accept requests.');
  const uid = String(b.uid || '');
  const [flat] = await redis.pipeline([['HGETALL', K.gjoin(g.id)]]);
  const asked = Array.isArray(flat) ? flat.includes(uid) : !!flat?.[uid];
  if (!asked) return fail(404, 'not-found', 'There is no request from this student.');
  if (!b.accept) {
    await redis.pipeline([['HDEL', K.gjoin(g.id), uid]]);
    return json(200, { status: 'declined' });
  }
  if (g.members.length >= GROUP_MAX) return fail(400, 'too-many', 'This group is full.');
  await addMembers(redis, g, me, [uid], now);
  return json(200, { status: 'accepted' });
}

/** One message from a conversation the student is part of (for a report), or null. */
export async function chatMessageFor(redis, me, other, id) {
  if (!/^[a-z0-9-]{3,64}$/i.test(other || '')) return null;
  const all = await readChat(redis, pairKey(me, other), 500);
  return all.find((m) => m.id === id) ?? null;
}

async function chatRead(redis, me, url) {
  const other = url.searchParams.get('with') || '';
  if (!(await chatAllowed(redis, me, other))) return fail(403, 'not-allowed', 'This conversation is not available.');
  const pair = pairKey(me, other);
  // Polling asks for messages after the last one it has (by id: timestamps can tie).
  const afterId = url.searchParams.get('afterId');
  const all = await readChat(redis, pair, 200);
  const from = afterId ? all.findIndex((m) => m.id === afterId) + 1 : 0;
  // Opening (or polling) the thread marks what this student received as read.
  await redis.pipeline([['HDEL', K.unread(me), other]]);
  const [p] = await readProfiles(redis, [other]);
  return json(200, { with: publicProfile(p), messages: all.slice(from), now: Date.now() });
}

async function chatUnread(redis, me) {
  const [flat] = await redis.pipeline([['HGETALL', K.unread(me)]]);
  const out = {};
  for (let i = 0; i + 1 < (flat ?? []).length; i += 2) if (Number(flat[i + 1]) > 0) out[flat[i]] = Number(flat[i + 1]);
  return json(200, { unread: out, total: Object.values(out).reduce((a, n) => a + n, 0) });
}

// ───────────────────────── battles ─────────────────────────

const TOPICS = new Set(['mixed', ...new Set(BANK.questions.map((q) => q.c))]);
const LEVEL_OF = { easy: [1], medium: [2], hard: [3, 4] };
const roomId = () => randomBytes(5).toString('base64url').replace(/[-_]/g, 'x').slice(0, 7).toUpperCase();

/** A seeded shuffle, so the question set of a room is the same however often it is computed. */
function seeded(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
export function pickBattleQuestions(topic, level, seed, n = SOCIAL.battleQuestions) {
  const levels = LEVEL_OF[level] ?? LEVEL_OF.medium;
  let pool = BANK.questions.filter((q) => (topic === 'mixed' || q.c === topic) && levels.includes(q.l));
  if (pool.length < n) pool = BANK.questions.filter((q) => topic === 'mixed' || q.c === topic);
  const rnd = seeded(seed);
  const a = [...pool];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n).map((q) => q.id);
}
export function markBattleAnswer(qid, answer) {
  const q = BANK_BY_ID.get(qid);
  if (!q) return false;
  return q.t === 'bool' ? answer === q.a : answer === q.a;
}

async function createRoom(redis, me, b, now) {
  const topic = TOPICS.has(b.topic) ? b.topic : 'mixed';
  const level = LEVEL_OF[b.level] ? b.level : 'medium';
  const id = roomId();
  const room = { id, host: me, created: now, rematchOf: typeof b.rematchOf === 'string' ? b.rematchOf : null };
  await redis.pipeline([
    ['SET', K.room(id), JSON.stringify(room)],
    ['EXPIRE', K.room(id), String(2 * 86_400)],
    ['SET', K.roomCfg(id), JSON.stringify({ topic, level })],
    ['SET', K.roomSeen(id, me), String(now)],
  ]);
  return json(200, { room: id });
}

async function loadRoom(redis, id) {
  if (typeof id !== 'string' || !/^[A-Z0-9x]{5,10}$/i.test(id)) return null;
  const [raw, cfg, guest, start, qs, next] = await redis.pipeline([
    ['GET', K.room(id)],
    ['GET', K.roomCfg(id)],
    ['GET', K.roomGuest(id)],
    ['GET', K.roomStart(id)],
    ['GET', K.roomQs(id)],
    ['GET', K.roomNext(id)],
  ]);
  if (!raw) return null;
  return { ...JSON.parse(raw), cfg: JSON.parse(cfg), guest, startedAt: start ? Number(start) : null, questions: qs ? JSON.parse(qs) : null, next };
}

/** The room as one player may see it. Correct answers are revealed per question only once both answered (or the round ended). */
async function roomState(redis, room, me, now, touch = true) {
  const players = [room.host, room.guest].filter(Boolean);
  if (touch && players.includes(me)) await redis.pipeline([['SET', K.roomSeen(room.id, me), String(now)]]);
  const seen = await redis.pipeline(players.map((u) => ['GET', K.roomSeen(room.id, u)]));
  const ready = await redis.pipeline(players.map((u) => ['GET', K.roomReady(room.id, u)]));
  const n = SOCIAL.battleQuestions;
  let startedAt = room.startedAt;
  let questions = room.questions;
  // Both ready: the first request to notice starts the round (SET NX, so only once).
  if (!startedAt && players.length === 2 && ready.every(Boolean)) {
    await redis.pipeline([['SET', K.roomStart(room.id), String(now), 'NX']]);
    const [s] = await redis.pipeline([['GET', K.roomStart(room.id)]]);
    startedAt = Number(s);
    const qs = pickBattleQuestions(room.cfg.topic, room.cfg.level, `${room.id}:${startedAt}`);
    await redis.pipeline([['SET', K.roomQs(room.id), JSON.stringify(qs), 'NX']]);
    const [q] = await redis.pipeline([['GET', K.roomQs(room.id)]]);
    questions = JSON.parse(q);
  }
  const answers = {};
  if (startedAt && questions) {
    const rows = await redis.pipeline(players.flatMap((u) => questions.map((_, i) => ['GET', K.roomAns(room.id, u, i)])));
    players.forEach((u, pi) => (answers[u] = questions.map((_, i) => (rows[pi * n + i] ? JSON.parse(rows[pi * n + i]) : null))));
  }
  const endsAt = startedAt ? startedAt + n * SOCIAL.battleSecondsPerQuestion * 1000 + 5000 : null;
  const allAnswered = startedAt && players.length === 2 && players.every((u) => answers[u]?.every(Boolean));
  const lastSeen = Object.fromEntries(players.map((u, i) => [u, Number(seen[i]) || room.created]));
  const left = players.find((u) => now - lastSeen[u] > SOCIAL.abandonMs);
  let status;
  if (!startedAt) status = now - room.created > SOCIAL.roomWaitMs ? 'expired' : players.length < 2 ? 'waiting' : 'lobby';
  else if (allAnswered || now >= endsAt) status = 'finished';
  else if (left) status = 'abandoned';
  else status = 'playing';
  const over = status === 'finished' || status === 'abandoned';
  const revealed = (i) => over || players.every((u) => answers[u]?.[i]);
  const profiles = await readProfiles(redis, players);
  const view = profiles.map((p, pi) => {
    const u = players[pi];
    const list = answers[u] ?? [];
    return {
      ...publicProfile(p),
      host: u === room.host,
      ready: !!ready[pi],
      connected: now - lastSeen[u] <= SOCIAL.reconnectMs,
      answered: list.filter(Boolean).length,
      score: list.reduce((a, x, i) => a + (x && revealed(i) && x.correct ? 1 : 0), 0),
    };
  });
  const mine = answers[me] ?? [];
  const result = over && players.length === 2 ? (view[0].score === view[1].score ? 'draw' : view.find((v) => v.uid === me)?.score > view.find((v) => v.uid !== me)?.score ? 'won' : 'lost') : null;
  return {
    id: room.id,
    status,
    topic: room.cfg.topic,
    level: room.cfg.level,
    me,
    players: view,
    startedAt,
    endsAt,
    // An unstarted room closes this long after it was made (shown as a countdown in the lobby).
    expiresAt: startedAt ? null : room.created + SOCIAL.roomWaitMs,
    secondsPerQuestion: SOCIAL.battleSecondsPerQuestion,
    questions: questions ?? [],
    my: mine.map((x, i) => (x ? { answer: x.answer, correct: revealed(i) ? x.correct : null } : null)),
    reveal: (questions ?? []).map((qid, i) => (revealed(i) ? (BANK_BY_ID.get(qid)?.a ?? null) : null)),
    leftBy: status === 'abandoned' ? left : null,
    result: status === 'abandoned' ? null : result,
    rematch: room.next,
  };
}

async function battleRoute(route, request, redis, me, url, now) {
  if (route === 'battle/room' && request.method === 'POST') return createRoom(redis, me, await body(request), now);
  const b = request.method === 'GET' ? Object.fromEntries(url.searchParams) : await body(request);
  const room = await loadRoom(redis, b.room ?? b.id);
  if (!room) return fail(404, 'no-room', 'This battle room does not exist or has closed.');
  const isPlayer = room.host === me || room.guest === me;
  if (route === 'battle/state' && request.method === 'GET') {
    if (!isPlayer) {
      const st = await roomState(redis, room, me, now, false);
      return json(200, { ...st, questions: [], reveal: [], my: [], spectator: true });
    }
    return json(200, await roomState(redis, room, me, now));
  }
  if (route === 'battle/join' && request.method === 'POST') {
    if (room.host === me) return json(200, await roomState(redis, room, me, now));
    if (room.startedAt || now - room.created > SOCIAL.roomWaitMs) return fail(410, 'room-closed', 'This battle has already started or has closed.');
    // Exactly one guest: the first SET NX wins; a second tap by the same guest is fine.
    await redis.pipeline([['SET', K.roomGuest(room.id), me, 'NX']]);
    const [guest] = await redis.pipeline([['GET', K.roomGuest(room.id)]]);
    if (guest !== me) return fail(409, 'room-full', 'Two players are already in this room.');
    return json(200, await roomState(redis, { ...room, guest }, me, now));
  }
  if (!isPlayer) return fail(403, 'not-in-room', 'Join the room first.');
  if (route === 'battle/config' && request.method === 'POST') {
    if (room.host !== me) return fail(403, 'host-only', 'Only the player who made the room chooses the topic.');
    if (room.startedAt) return fail(409, 'started', 'The battle has started.');
    const topic = TOPICS.has(b.topic) ? b.topic : room.cfg.topic;
    const level = LEVEL_OF[b.level] ? b.level : room.cfg.level;
    // A changed topic asks both players to confirm again.
    await redis.pipeline([['SET', K.roomCfg(room.id), JSON.stringify({ topic, level })], ['DEL', K.roomReady(room.id, room.host)], ...(room.guest ? [['DEL', K.roomReady(room.id, room.guest)]] : [])]);
    return json(200, await roomState(redis, { ...room, cfg: { topic, level } }, me, now));
  }
  if (route === 'battle/ready' && request.method === 'POST') {
    if (room.startedAt) return json(200, await roomState(redis, room, me, now));
    await redis.pipeline([b.ready === false ? ['DEL', K.roomReady(room.id, me)] : ['SET', K.roomReady(room.id, me), '1']]);
    return json(200, await roomState(redis, room, me, now));
  }
  if (route === 'battle/answer' && request.method === 'POST') {
    const st = await roomState(redis, room, me, now);
    if (st.status !== 'playing') return fail(409, 'not-playing', 'The round is not running.', { state: st });
    const i = Number(b.q);
    if (!Number.isInteger(i) || i < 0 || i >= st.questions.length) return fail(400, 'bad-request', 'Unknown question.');
    const answer = typeof b.answer === 'boolean' ? b.answer : Number.isInteger(b.answer) ? b.answer : null;
    if (answer === null) return fail(400, 'bad-request', 'Choose an answer.');
    const correct = markBattleAnswer(st.questions[i], answer);
    // First answer counts: a repeated tap or a retry after a dropped connection changes nothing.
    await redis.pipeline([['SET', K.roomAns(room.id, me, i), JSON.stringify({ answer, correct, at: now }), 'NX']]);
    return json(200, await roomState(redis, await loadRoom(redis, room.id), me, now));
  }
  if (route === 'battle/invite' && request.method === 'POST') {
    const friend = String(b.uid || '');
    const [isFriend] = await redis.pipeline([['SISMEMBER', K.friends(me), friend]]);
    if (!isFriend) return fail(404, 'not-found', 'Not a friend.');
    const [p] = await readProfiles(redis, [friend]);
    if (!p.battleInvites) return fail(403, 'invites-off', 'This friend is not taking battle invitations.');
    await redis.pipeline([['LPUSH', K.battleInvites(friend), JSON.stringify({ room: room.id, from: me, at: now })], ['LTRIM', K.battleInvites(friend), '0', '9']]);
    return json(200, { invited: true });
  }
  if (route === 'battle/rematch' && request.method === 'POST') {
    if (room.next) return json(200, { room: room.next });
    const res = await createRoom(redis, me, { topic: room.cfg.topic, level: room.cfg.level, rematchOf: room.id }, now);
    const { room: id } = await res.json();
    // Both players pressing Rematch at once end up in the same new room.
    await redis.pipeline([['SET', K.roomNext(room.id), id, 'NX']]);
    const [winner] = await redis.pipeline([['GET', K.roomNext(room.id)]]);
    const other = room.host === me ? room.guest : room.host;
    if (winner === id && other) await redis.pipeline([['LPUSH', K.battleInvites(other), JSON.stringify({ room: id, from: me, at: now })], ['LTRIM', K.battleInvites(other), '0', '9']]);
    return json(200, { room: winner });
  }
  return fail(404, 'not-found', 'Unknown address.');
}

// ───────────────────────── routing ─────────────────────────

/**
 * Handles a v5 route, or returns null when the route is not one of these.
 * @param {{ redis: any, now: number, auth: () => ({ uid: string } | null), url: URL }} ctx
 */
export async function handleSocialRoute(route, request, ctx) {
  const { redis, now, url } = ctx;
  const isOurs = /^(profile|profile\/me|profile\/public|username\/check|avatar|daily\/start|daily\/complete|invite|invites|invite\/accept|friends|friends\/(request|respond|remove|block|nudge)|battle\/(room|state|join|config|ready|answer|invite|rematch)|chat|chat\/unread|follow|unfollow|follows|groups|group|group\/send|group\/leave|chat\/file|group\/(rename|photo|add|link|preview|join|respond))$/.test(route);
  if (!isOurs) return null;
  try {
    if (route === 'avatar' && request.method === 'GET') return await serveAvatar(redis, url.searchParams.get('u'));
    if (route === 'group/photo' && request.method === 'GET') return await serveGroupPhoto(redis, url.searchParams.get('id'));
    const auth = ctx.auth();
    if (route === 'username/check' && request.method === 'GET') {
      const name = url.searchParams.get('name') ?? '';
      const problem = usernameProblem(name);
      if (problem) return json(200, { status: 'invalid', reason: problem });
      const [owner] = await redis.pipeline([['GET', K.uname(name.toLowerCase())]]);
      return json(200, { status: !owner ? 'available' : auth && owner === auth.uid ? 'yours' : 'taken' });
    }
    if (route === 'invite' && request.method === 'GET') return json(200, await inviteStatus(redis, url.searchParams.get('token'), auth?.uid, now));
    if (!auth) return fail(401, 'signed-out', 'Sign in to use this.');
    const me = auth.uid;
    if (route === 'profile/me' && request.method === 'GET') return json(200, { profile: await getMe(redis, me) });
    if (route === 'profile' && request.method === 'POST') return await updateProfile(redis, me, await body(request), now);
    if (route === 'avatar' && request.method === 'POST') return await uploadAvatar(redis, me, await body(request));
    if (route === 'avatar' && request.method === 'DELETE') {
      await redis.pipeline([['DEL', K.avatar(me)], ['HSET', K.prof(me), 'avatarId', 'fx-orbital-navigator-piko']]);
      return json(200, { profile: await getMe(redis, me) });
    }
    if (route === 'daily/start' && request.method === 'POST') return await dailyStart(redis, me, await body(request), now, ctx.env);
    if (route === 'daily/complete' && request.method === 'POST') return await dailyComplete(redis, me, await body(request), now, ctx.env);
    if (route === 'invite' && request.method === 'POST') return await createInvite(redis, me, await body(request), now);
    if (route === 'invites' && request.method === 'GET') return await listInvites(redis, me, now);
    if (route === 'invite' && request.method === 'DELETE') return await revokeInvite(redis, me, (await body(request)).token);
    if (route === 'invite/accept' && request.method === 'POST') return await acceptInvite(redis, me, (await body(request)).token, now);
    if (route === 'friends' && request.method === 'GET') return await listFriends(redis, me, now);
    if (route === 'friends/request' && request.method === 'POST') return await requestFriend(redis, me, await body(request), now);
    if (route === 'friends/respond' && request.method === 'POST') return await respondFriend(redis, me, await body(request), now);
    if (route === 'friends/remove' && request.method === 'POST') return await removeFriend(redis, me, String((await body(request)).uid || ''), false);
    if (route === 'friends/block' && request.method === 'POST') return await removeFriend(redis, me, String((await body(request)).uid || ''), true);
    if (route === 'friends/nudge' && request.method === 'POST') return await nudge(redis, me, await body(request), now);
    if (route === 'follow' && request.method === 'POST') return await follow(redis, me, await body(request));
    if (route === 'unfollow' && request.method === 'POST') return await unfollow(redis, me, await body(request));
    if (route === 'follows' && request.method === 'GET') return await listFollows(redis, me);
    if (route.startsWith('battle/')) return await battleRoute(route, request, redis, me, url, now);
    if (route === 'chat' && request.method === 'POST') return await chatSend(redis, me, await body(request, SEND_BODY_MAX), now);
    if (route === 'chat/file' && request.method === 'GET') return await serveFile(redis, me, url.searchParams.get('id'));
    if (route === 'chat' && request.method === 'GET') return await chatRead(redis, me, url);
    if (route === 'chat/unread' && request.method === 'GET') return await chatUnread(redis, me);
    if (route === 'profile/public' && request.method === 'GET') return await publicProfileView(redis, me, url, now);
    if (route === 'groups' && request.method === 'GET') return await groupList(redis, me);
    if (route === 'groups' && request.method === 'POST') return await groupCreate(redis, me, await body(request), now);
    if (route === 'group' && request.method === 'GET') return await groupRead(redis, me, url);
    if (route === 'group/send' && request.method === 'POST') return await groupSend(redis, me, await body(request, SEND_BODY_MAX), now);
    if (route === 'group/leave' && request.method === 'POST') return await groupLeave(redis, me, await body(request), now);
    if (route === 'group/rename' && request.method === 'POST') return await groupRename(redis, me, await body(request), now);
    if (route === 'group/photo' && request.method === 'POST') return await groupSetPhoto(redis, me, await body(request), now);
    if (route === 'group/add' && request.method === 'POST') return await groupAdd(redis, me, await body(request), now);
    if (route === 'group/link' && (request.method === 'POST' || request.method === 'DELETE')) return await groupLink(redis, me, await body(request), request.method);
    if (route === 'group/preview' && request.method === 'GET') return await groupPreview(redis, me, url);
    if (route === 'group/join' && request.method === 'POST') return await groupJoin(redis, me, await body(request), now);
    if (route === 'group/respond' && request.method === 'POST') return await groupRespond(redis, me, await body(request), now);
    return fail(404, 'not-found', 'Unknown address.');
  } catch (e) {
    if (e?.code === 'bad-body') return fail(400, 'bad-request', e.message);
    throw e;
  }
}
