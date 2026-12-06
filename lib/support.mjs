/**
 * Help Center content, Suggestions, Reports and the staff dashboard (v6), on the same Redis store.
 *
 *  Students: support/report, support/suggestion, support/mine (their own tickets: status and the
 *  replies staff chose to send — never internal notes), support/help (published articles).
 *  Staff:    admin/* — every route checks the caller's role on the server. Roles come from the
 *  ADMIN_PLAYER_IDS / MODERATOR_PLAYER_IDS environment variables (the initial admin is configured
 *  there explicitly) and from roles an admin grants. The public support e-mail grants nothing.
 *    moderator: tickets (triage, assign, notes, status, replies) and diagnostics
 *    admin:     everything a moderator can, plus Help content, roles and the audit log
 *  Every privileged change is written to the audit log with actor, time and reason.
 *
 * Private conversations are NOT readable here: a message report carries only the reported message
 * and its identifiers.
 */
import { analyticsDays } from './analytics.mjs';
import { billingCheck } from './plans.mjs';
import { randomBytes } from 'node:crypto';

const K = {
  ticket: (ref) => `s6:ticket:${ref}`,
  queue: (kind) => `s6:tickets:${kind}`,
  mine: (uid) => `s6:mytickets:${uid}`,
  rate: (uid, day) => `s6:ticketrate:${uid}:${day}`,
  roles: 's6:roles',
  audit: 's6:audit',
  help: 's6:help',
  events: (uid) => `s6:events:${uid}`,
  goal: (uid) => `s5:goal:${uid}`,
  friends: (uid) => `s5:friends:${uid}`,
  prof: (uid) => `s5:prof:${uid}`,
  profiles: 's6:profiles',
  completions: 's6:completions',
};

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fail = (status, code, message, extra = {}) => json(status, { error: { code, message, ...extra } });
async function body(request) {
  const raw = await request.text();
  if (raw.length > 30_000) throw Object.assign(new Error('The request is too large.'), { code: 'bad-body' });
  try {
    return JSON.parse(raw || '{}');
  } catch {
    throw Object.assign(new Error('The request must be JSON.'), { code: 'bad-body' });
  }
}
const clean = (v, max) => (typeof v === 'string' ? v.normalize('NFC').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max) : '');

export const REPORT_TYPES = ['physics', 'broken', 'translation', 'narration', 'tutor', 'question', 'user', 'message'];
export const SUGGESTION_CATEGORIES = ['lessons', 'avatars', 'labs', 'accessibility', 'other'];
export const STATUSES = ['new', 'triaged', 'in-progress', 'resolved', 'declined'];
/** Safety first: reports about people and messages, then wrong physics, then the rest. */
const URGENCY = { user: 3, message: 3, physics: 2, broken: 2, tutor: 1, narration: 1, translation: 1, question: 1, suggestion: 0 };

/** Readable names for staff ids ("Dilnoza (@dilnoza_staff)"), from their public profiles. */
async function staffNames(redis, uids) {
  const ids = [...new Set(uids.filter(Boolean))];
  if (!ids.length) return {};
  const rows = await redis.pipeline(ids.map((u) => ['HMGET', K.prof(u), 'username', 'displayName']));
  const out = {};
  ids.forEach((u, i) => {
    const [username, displayName] = rows[i] ?? [];
    out[u] = displayName && username ? `${displayName} (@${username})` : username ? `@${username}` : displayName || u;
  });
  return out;
}

const newRef = (kind) => `${kind === 'report' ? 'R' : 'S'}-${randomBytes(4).toString('hex').toUpperCase()}`;

/** Server-side event log for diagnostics (lesson reservations, completions, friend-streak days). */
export async function logEvent(redis, uid, ev, now = Date.now()) {
  const e = { id: randomBytes(5).toString('hex'), at: now, ...ev };
  await redis.pipeline([['LPUSH', K.events(uid), JSON.stringify(e)], ['LTRIM', K.events(uid), '0', '199']]);
  return e;
}

export async function roleOf(redis, env, uid) {
  if (!uid) return null;
  const list = (v) => String(v || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (list(env.ADMIN_PLAYER_IDS).includes(uid)) return 'admin';
  const [stored] = await redis.pipeline([['HMGET', K.roles, uid]]);
  const r = stored?.[0];
  if (r === 'admin' || r === 'moderator') return r;
  if (list(env.MODERATOR_PLAYER_IDS).includes(uid)) return 'moderator';
  return null;
}

async function audit(redis, actor, action, target, reason) {
  await redis.pipeline([['LPUSH', K.audit, JSON.stringify({ at: Date.now(), actor, action, target, reason })], ['LTRIM', K.audit, '0', '999']]);
}

const studentView = (t) => ({ ref: t.ref, kind: t.kind, type: t.type, category: t.category, title: t.title, status: t.status, createdAt: t.createdAt, updates: t.updates ?? [] });

async function create(redis, uid, t, now) {
  const day = new Date(now).toISOString().slice(0, 10);
  const [n] = await redis.pipeline([['INCR', K.rate(uid, day)], ['EXPIRE', K.rate(uid, day), '172800']]);
  if (Number(n) > 20) return fail(429, 'too-many', 'You have sent a lot of reports today. Try again tomorrow.');
  const ref = newRef(t.kind);
  const ticket = { ...t, ref, uid, status: 'new', createdAt: now, urgency: URGENCY[t.kind === 'suggestion' ? 'suggestion' : t.type] ?? 1, updates: [], notes: [], assignee: null };
  await redis.pipeline([
    ['SET', K.ticket(ref), JSON.stringify(ticket)],
    ['ZADD', K.queue(t.kind), String(now), ref],
    ['LPUSH', K.mine(uid), ref],
    ['LTRIM', K.mine(uid), '0', '99'],
  ]);
  return json(200, { ticket: studentView(ticket) });
}

/** A ticket for staff, with readable names for the assignee and note authors. */
async function withNames(redis, t) {
  const names = await staffNames(redis, [t.assignee, ...t.notes.map((n) => n.by)]);
  return { ...t, assigneeName: t.assignee ? names[t.assignee] : null, notes: t.notes.map((n) => ({ ...n, byName: names[n.by] ?? n.by })) };
}

async function loadTicket(redis, ref) {
  if (typeof ref !== 'string' || !/^[RS]-[0-9A-F]{8}$/.test(ref)) return null;
  const [raw] = await redis.pipeline([['GET', K.ticket(ref)]]);
  return raw ? JSON.parse(raw) : null;
}

/**
 * @param {{ redis: any, now: number, env: Record<string,string>, url: URL, auth: () => ({uid: string}|null), chatMessage: (me: string, other: string, id: string) => Promise<object|null> }} ctx
 */
export async function handleSupportRoute(route, request, ctx) {
  if (!/^(support\/(report|suggestion|mine|help)|admin\/(me|overview|tickets|ticket|help|roles|audit|diagnostics|billing|analytics|users|user\/block))$/.test(route)) return null;
  const { redis, now, env, url } = ctx;
  try {
    if (route === 'support/help' && request.method === 'GET') {
      const [raw] = await redis.pipeline([['GET', K.help]]);
      return json(200, { articles: raw ? JSON.parse(raw) : null });
    }
    const auth = ctx.auth();
    if (!auth) return fail(401, 'signed-out', 'Sign in to use this.');
    const me = auth.uid;

    // ── students ──
    if (route === 'support/report' && request.method === 'POST') {
      const b = await body(request);
      const type = REPORT_TYPES.includes(b.type) ? b.type : null;
      if (!type) return fail(400, 'bad-request', 'Choose what kind of problem this is.');
      const details = clean(b.details, 2000);
      const item = b.item && typeof b.item === 'object' ? b.item : {};
      let snapshot = { kind: clean(item.kind, 40), id: clean(item.id, 80), label: clean(item.label, 300), text: clean(item.text, 1500) };
      if (type === 'message') {
        // Only the reported message, checked to be in a conversation the reporter is part of.
        const msg = await ctx.chatMessage(me, clean(item.with, 64), clean(item.id, 64));
        if (!msg) return fail(404, 'no-message', 'That message could not be found in your conversations.');
        snapshot = { kind: 'message', id: msg.id, label: 'Chat message', text: msg.text, from: msg.from, at: msg.at };
      }
      if (type === 'user' && !snapshot.id) return fail(400, 'bad-request', 'Say which student you are reporting.');
      return await create(redis, me, { kind: 'report', type, title: clean(b.title, 120) || type, details, item: snapshot, lang: b.lang === 'uz' ? 'uz' : 'en' }, now);
    }
    if (route === 'support/suggestion' && request.method === 'POST') {
      const b = await body(request);
      const category = SUGGESTION_CATEGORIES.includes(b.category) ? b.category : 'other';
      const title = clean(b.title, 120);
      const details = clean(b.details, 2000);
      if (title.length < 3) return fail(400, 'bad-request', 'Give your idea a short title.');
      return await create(redis, me, { kind: 'suggestion', category, title, details, lang: b.lang === 'uz' ? 'uz' : 'en' }, now);
    }
    if (route === 'support/mine' && request.method === 'GET') {
      const [refs] = await redis.pipeline([['LRANGE', K.mine(me), '0', '49']]);
      const raws = refs?.length ? await redis.pipeline(refs.map((r) => ['GET', K.ticket(r)])) : [];
      return json(200, { tickets: raws.filter(Boolean).map((r) => studentView(JSON.parse(r))) });
    }

    // ── staff: role checked here, on the server, for every operation ──
    const role = await roleOf(redis, env, me);
    if (route === 'admin/me' && request.method === 'GET') return json(200, { role, uid: me });
    if (!role) return fail(403, 'forbidden', 'This needs a staff account.');
    const adminOnly = () => (role === 'admin' ? null : fail(403, 'forbidden', 'Only administrators can do this.'));
    const needReason = (b) => (clean(b.reason, 300).length >= 3 ? null : fail(400, 'reason-required', 'Give a short reason; it is written to the audit log.'));

    if (route === 'admin/users' && request.method === 'GET') return json(200, await listUsers(redis, env, url, now));
    if (route === 'admin/user/block' && request.method === 'POST') {
      const no = adminOnly();
      if (no) return no;
      const b = await body(request);
      const uid = String(b.uid || '');
      if (!/^[a-z0-9-]{3,64}$/i.test(uid)) return fail(400, 'bad-request', 'Give a player id.');
      if (uid === me) return fail(400, 'self', 'You cannot block your own account.');
      if (b.block) {
        const r = needReason(b);
        if (r) return r;
        if ((await roleOf(redis, env, uid)) === 'admin') return fail(403, 'forbidden', 'Administrators cannot be blocked here; remove the admin role first.');
        await redis.pipeline([['SADD', 's9:blocked', uid], ['HSET', 's9:blockinfo', uid, JSON.stringify({ reason: clean(b.reason, 300), by: me, at: now })]]);
        await audit(redis, me, 'user.block', uid, clean(b.reason, 300));
      } else {
        await redis.pipeline([['SREM', 's9:blocked', uid], ['HDEL', 's9:blockinfo', uid]]);
        await audit(redis, me, 'user.unblock', uid, clean(b.reason, 300) || null);
      }
      return json(200, { uid, blocked: !!b.block });
    }
    if (route === 'admin/analytics' && request.method === 'GET') return json(200, { days: await analyticsDays(redis, now, Number(url.searchParams.get('days')) || 14) });
    if (route === 'admin/billing' && request.method === 'GET') {
      const no = adminOnly();
      if (no) return no;
      return json(200, await billingCheck(env, ctx.fetch ?? fetch));
    }
    if (route === 'admin/overview' && request.method === 'GET') {
      const from = Number(url.searchParams.get('from')) || now - 30 * 86_400_000;
      const to = Number(url.searchParams.get('to')) || now;
      const [reports, suggestions, profiles, newProfiles, completions] = await redis.pipeline([
        ['ZRANGEBYSCORE', K.queue('report'), String(from), String(to)],
        ['ZRANGEBYSCORE', K.queue('suggestion'), String(from), String(to)],
        ['ZCARD', K.profiles],
        ['ZRANGEBYSCORE', K.profiles, String(from), String(to)],
        ['ZRANGEBYSCORE', K.completions, String(from), String(to)],
      ]);
      const tickets = [...(reports ?? []), ...(suggestions ?? [])];
      const raws = tickets.length ? await redis.pipeline(tickets.map((r) => ['GET', K.ticket(r)])) : [];
      const byStatus = {};
      const byKind = { report: {}, suggestion: {} };
      for (const r of raws.filter(Boolean)) {
        const t = JSON.parse(r);
        byStatus[t.status] = (byStatus[t.status] ?? 0) + 1;
        const k = t.kind === 'suggestion' ? 'suggestion' : 'report';
        byKind[k][t.status] = (byKind[k][t.status] ?? 0) + 1;
      }
      return json(200, { from, to, generatedAt: now, students: profiles ?? 0, newStudents: (newProfiles ?? []).length, dailyLessonsCompleted: (completions ?? []).length, reports: (reports ?? []).length, suggestions: (suggestions ?? []).length, byStatus, byKind });
    }
    if (route === 'admin/tickets' && request.method === 'GET') {
      const kind = url.searchParams.get('kind') === 'suggestion' ? 'suggestion' : 'report';
      const status = url.searchParams.get('status');
      const [refs] = await redis.pipeline([['ZREVRANGE', K.queue(kind), '0', '199']]);
      const raws = refs?.length ? await redis.pipeline(refs.map((r) => ['GET', K.ticket(r)])) : [];
      let list = raws.filter(Boolean).map((r) => JSON.parse(r));
      if (status && STATUSES.includes(status)) list = list.filter((t) => t.status === status);
      const open = (t) => (t.status === 'resolved' || t.status === 'declined' ? 0 : 1);
      // Open before closed, then urgency, then oldest first (waiting longest).
      list.sort((a, b) => open(b) - open(a) || b.urgency - a.urgency || a.createdAt - b.createdAt);
      const names = await staffNames(redis, list.map((t) => t.assignee));
      return json(200, { tickets: list.map((t) => ({ ref: t.ref, kind: t.kind, type: t.type, category: t.category, title: t.title, status: t.status, urgency: t.urgency, createdAt: t.createdAt, assignee: t.assignee, assigneeName: t.assignee ? names[t.assignee] : null })) });
    }
    if (route === 'admin/ticket' && request.method === 'GET') {
      const t = await loadTicket(redis, url.searchParams.get('ref'));
      return t ? json(200, { ticket: await withNames(redis, t) }) : fail(404, 'not-found', 'No such ticket.');
    }
    if (route === 'admin/ticket' && request.method === 'POST') {
      const b = await body(request);
      const t = await loadTicket(redis, b.ref);
      if (!t) return fail(404, 'not-found', 'No such ticket.');
      if (b.action === 'assign') t.assignee = b.to === 'me' ? me : null;
      else if (b.action === 'note') {
        const text = clean(b.text, 2000);
        if (!text) return fail(400, 'bad-request', 'Write the note.');
        t.notes.push({ at: now, by: me, text });
      } else if (b.action === 'status') {
        if (!STATUSES.includes(b.status)) return fail(400, 'bad-request', 'Unknown status.');
        const r = needReason(b);
        if (r) return r;
        t.status = b.status;
      } else if (b.action === 'reply') {
        const text = clean(b.text, 2000);
        if (!text) return fail(400, 'bad-request', 'Write the reply.');
        t.updates.push({ at: now, text });
      } else return fail(400, 'bad-request', 'Unknown action.');
      await redis.pipeline([['SET', K.ticket(t.ref), JSON.stringify(t)]]);
      await audit(redis, me, `ticket.${b.action}`, t.ref, clean(b.reason, 300) || null);
      return json(200, { ticket: await withNames(redis, t) });
    }
    if (route === 'admin/diagnostics' && request.method === 'GET') {
      const uid = url.searchParams.get('uid') || '';
      if (!/^[a-z0-9-]{3,64}$/i.test(uid)) return fail(400, 'bad-request', 'Give a player id.');
      // v7: the lookup can carry the ticket it is for and a time range (e.g. around the report).
      const from = Number(url.searchParams.get('from')) || 0;
      const to = Number(url.searchParams.get('to')) || Infinity;
      const ticket = clean(url.searchParams.get('ticket'), 20);
      const [events, goals, friends] = await redis.pipeline([['LRANGE', K.events(uid), '0', '199'], ['SMEMBERS', K.goal(uid)], ['SMEMBERS', K.friends(uid)]]);
      const reason = clean(url.searchParams.get('reason'), 300);
      await audit(redis, me, 'diagnostics.view', uid, [ticket && `ticket ${ticket}`, reason].filter(Boolean).join(' · ') || null);
      const all = (events ?? []).map((e) => JSON.parse(e));
      return json(200, {
        uid,
        ticket: ticket || null,
        from: from || null,
        to: Number.isFinite(to) ? to : null,
        totalEvents: all.length,
        events: all.filter((e) => e.at >= from && e.at <= to),
        friendStreakDays: (goals ?? []).sort(),
        friends: (friends ?? []).length,
        note: 'Hearts are kept on the student’s device, so the server has no heart events; ask the student for the time and the heart count shown.',
      });
    }
    if (route === 'admin/help') {
      const deny = adminOnly();
      if (deny) return deny;
      if (request.method === 'POST') {
        const b = await body(request);
        const r = needReason(b);
        if (r) return r;
        // v7: each language is stored only when it was edited; the other keeps its built-in text.
        const lang = (x) => (x && clean(x.q, 200) && clean(x.a, 4000) ? { q: clean(x.q, 200), a: clean(x.a, 4000) } : undefined);
        const articles = Array.isArray(b.articles)
          ? b.articles
              .slice(0, 100)
              .map((a) => ({ id: clean(a.id, 40), en: lang(a.en), uz: lang(a.uz), link: clean(a.link, 100) }))
              .filter((a) => a.id && (a.en || a.uz))
          : null;
        if (!articles) return fail(400, 'bad-request', 'Send the articles.');
        await redis.pipeline([['SET', K.help, JSON.stringify(articles)]]);
        await audit(redis, me, 'help.update', `${articles.length} articles`, clean(b.reason, 300));
        return json(200, { articles });
      }
      const [raw] = await redis.pipeline([['GET', K.help]]);
      return json(200, { articles: raw ? JSON.parse(raw) : null });
    }
    if (route === 'admin/roles') {
      const deny = adminOnly();
      if (deny) return deny;
      if (request.method === 'POST') {
        const b = await body(request);
        const r = needReason(b);
        if (r) return r;
        const uid = clean(b.uid, 64);
        if (!/^[a-z0-9-]{3,64}$/i.test(uid)) return fail(400, 'bad-request', 'Give a player id.');
        if (b.role === 'none') await redis.pipeline([['HDEL', K.roles, uid]]);
        else if (b.role === 'moderator' || b.role === 'admin') await redis.pipeline([['HSET', K.roles, uid, b.role]]);
        else return fail(400, 'bad-request', 'Unknown role.');
        await audit(redis, me, `role.${b.role}`, uid, clean(b.reason, 300));
        return json(200, { uid, role: b.role });
      }
      const [flat] = await redis.pipeline([['HGETALL', K.roles]]);
      const roles = {};
      for (let i = 0; i + 1 < (flat ?? []).length; i += 2) roles[flat[i]] = flat[i + 1];
      return json(200, { roles });
    }
    if (route === 'admin/audit' && request.method === 'GET') {
      const deny = adminOnly();
      if (deny) return deny;
      const [rows] = await redis.pipeline([['LRANGE', K.audit, '0', '199']]);
      return json(200, { entries: (rows ?? []).map((r) => JSON.parse(r)) });
    }
    return fail(404, 'not-found', 'Unknown address.');
  } catch (e) {
    if (e?.code === 'bad-body') return fail(400, 'bad-request', e.message);
    throw e;
  }
}

/**
 * v9: every student with an account, newest first (or matching a search), with when they joined,
 * when they were last active and whether they are blocked. Staff only.
 */
async function listUsers(redis, env, url, now) {
  const q = clean(url.searchParams.get('q'), 60).toLowerCase().replace(/^@/, '');
  const page = Math.max(0, Number(url.searchParams.get('page')) || 0);
  const size = 50;
  const filter = url.searchParams.get('filter'); // 'blocked' | 'active' (last 24 h) | null
  const [all, blockedIds, info] = await redis.pipeline([['ZREVRANGE', 's6:profiles', '0', '-1', 'WITHSCORES'], ['SMEMBERS', 's9:blocked'], ['HGETALL', 's9:blockinfo']]);
  const joined = [];
  for (let i = 0; i < (all ?? []).length; i += 2) joined.push({ uid: all[i], joinedAt: Number(all[i + 1]) });
  const blocked = new Set(blockedIds ?? []);
  const why = {};
  if (Array.isArray(info)) for (let i = 0; i < info.length; i += 2) why[info[i]] = JSON.parse(info[i + 1]);
  else for (const [k, v] of Object.entries(info ?? {})) why[k] = JSON.parse(v);
  let list = joined;
  if (filter === 'blocked') list = list.filter((u) => blocked.has(u.uid));
  // Names are needed for searching; without a search only the current page is read.
  const needNames = !!q;
  const seenRows = list.length ? await redis.pipeline(list.map((u) => ['ZSCORE', 's9:seen', u.uid])) : [];
  list = list.map((u, i) => ({ ...u, lastSeen: seenRows[i] ? Number(seenRows[i]) : null }));
  if (filter === 'active') list = list.filter((u) => u.lastSeen && now - u.lastSeen < 86_400_000).sort((a, b) => b.lastSeen - a.lastSeen);
  const nameRows = async (us) => (us.length ? await redis.pipeline(us.map((u) => ['HMGET', K.prof(u.uid), 'username', 'displayName'])) : []);
  if (needNames) {
    const rows = await nameRows(list);
    list = list.map((u, i) => ({ ...u, username: rows[i]?.[0] ?? null, displayName: rows[i]?.[1] ?? null })).filter((u) => u.uid.toLowerCase().includes(q) || (u.username ?? '').toLowerCase().includes(q) || (u.displayName ?? '').toLowerCase().includes(q));
  }
  const total = list.length;
  let pageRows = list.slice(page * size, page * size + size);
  if (!needNames) {
    const rows = await nameRows(pageRows);
    pageRows = pageRows.map((u, i) => ({ ...u, username: rows[i]?.[0] ?? null, displayName: rows[i]?.[1] ?? null }));
  }
  const users = [];
  for (const u of pageRows) users.push({ ...u, blocked: blocked.has(u.uid), block: why[u.uid] ?? null, role: await roleOf(redis, env, u.uid) });
  const activeNow = joined.length ? (await redis.pipeline([['ZCOUNT', 's9:seen', String(now - 15 * 60_000), '+inf']]))[0] : 0;
  return { users, total, page, size, blockedCount: blocked.size, activeLast15min: Number(activeNow) || 0 };
}
