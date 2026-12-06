import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JS modules shared with the Vercel function
import { handle, acceptEvents, cleanName, cleanGlyph, cleanColor, playerId, signSession, verifySession, rankScore, xpFromScore, certificateId, LIMITS } from '../lib/leaderboard.mjs';
// @ts-expect-error plain JS module
import { periodOf, periodById, previousPeriod, TZ_OFFSET_MS } from '../lib/periods.mjs';
// @ts-expect-error plain JS module
import { applyBillingEvent, effectivePlan, verifySignature } from '../lib/plans.mjs';
// @ts-expect-error plain JS helper
import { fakeRedis } from '../scripts/fake-redis.mjs';
import { createHmac } from 'node:crypto';
import { periodOf as appPeriodOf, countdown } from '../src/utils/periods';

const CLIENT = 'test-client.apps.googleusercontent.com';
const NOW = Date.parse('2026-11-19T07:00:00Z'); // Thursday 12:00 in Tashkent
/** A fake Google: any "jwt.for.<sub>" credential is valid for CLIENT. */
const google = (async (url: string) => {
  const token = decodeURIComponent(String(url).split('id_token=')[1] ?? '');
  const m = /^jwt\.for\.(\w+)$/.exec(token);
  if (!m) return new Response('{"error":"invalid_token"}', { status: 400 });
  return new Response(JSON.stringify({ iss: 'https://accounts.google.com', aud: m[1] === 'otherapp' ? 'someone-else' : CLIENT, sub: m[1], exp: String(Date.now() / 1000 + 10 ** 9), email: `${m[1]}@example.com` }));
}) as unknown as typeof fetch;

type Body = Record<string, any>;
function api(env: Record<string, string> = {}) {
  const redis = fakeRedis();
  const clock = { t: NOW };
  const fullEnv = { VITE_GOOGLE_CLIENT_ID: CLIENT, ...env };
  const call = async (method: string, route: string, body?: unknown, token?: string, headers: Record<string, string> = {}) => {
    const res = await handle(
      new Request(`https://phylingo.test/api?route=${route}`, { method, headers: { 'Content-Type': 'application/json', ...headers, ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) }),
      fullEnv,
      { redis, fetch: google, now: () => clock.t },
    );
    return { status: res.status, body: (await res.json()) as Body };
  };
  const signIn = async (sub: string) => (await call('POST', 'session', { credential: `jwt.for.${sub}` })).body.token as string;
  let n = 0;
  /** XP events as the app logs them, stamped "now". */
  const ev = (amount: number, source = 'lesson', id = `e${++n}`) => ({ id, amount, source, at: new Date(clock.t).toISOString() });
  const post = (token: string, events: unknown[], name = 'Player') => call('POST', 'xp', { events, name, glyph: 'Ω', color: '#2563eb' }, token);
  const board = async (type = 'week', token?: string, period?: string) => (await call('GET', `leaderboard&type=${type}${period ? `&period=${period}` : ''}`, undefined, token)).body;
  return { call, signIn, redis, clock, ev, post, board };
}
const rows = (b: Body) => b.entries.map((e: Body) => [e.rank, e.name, e.xp]);

describe('leaderboard periods (Asia/Tashkent, UTC+5)', () => {
  it('weeks start on Monday 00:00 Tashkent time', () => {
    const monday = Date.parse('2026-11-15T19:00:00Z'); // 16 Nov 00:00 in Tashkent
    expect(periodOf('week', monday)).toEqual({ type: 'week', id: '2026-11-16', start: monday, end: monday + 7 * 86_400_000 });
    expect(periodOf('week', monday - 1).id).toBe('2026-11-09');
    expect(periodOf('week', NOW).id).toBe('2026-11-16');
  });
  it('months and years turn over at local midnight', () => {
    const dec1 = Date.parse('2026-11-30T19:00:00Z');
    expect(periodOf('month', dec1 - 1).id).toBe('2026-11');
    expect(periodOf('month', dec1)).toMatchObject({ id: '2026-12', start: dec1, end: Date.parse('2026-12-31T19:00:00Z') });
    expect(periodOf('year', Date.parse('2026-12-31T18:59:59Z')).id).toBe('2026');
    expect(periodOf('year', Date.parse('2026-12-31T19:00:00Z')).id).toBe('2027');
    expect(periodOf('month', Date.parse('2027-02-10T00:00:00Z')).end - periodOf('month', Date.parse('2027-02-10T00:00:00Z')).start).toBe(28 * 86_400_000);
  });
  it('ids round-trip and malformed ids are refused', () => {
    expect(periodById('week', '2026-11-16')?.start).toBe(Date.parse('2026-11-15T19:00:00Z'));
    expect(periodById('week', '2026-11-17')).toBeNull(); // not a Monday
    expect(periodById('month', '2026-13')).toBeNull();
    expect(periodById('year', '26')).toBeNull();
    expect(previousPeriod('month', NOW).id).toBe('2026-10');
  });
  it('the app computes the same periods and a countdown to the real boundary', () => {
    for (const t of [NOW, Date.parse('2026-11-15T19:00:00Z'), Date.parse('2026-12-31T19:00:00Z') - 1, Date.parse('2027-03-01T05:00:00Z')]) {
      for (const type of ['week', 'month', 'year'] as const) expect(appPeriodOf(type, t)).toEqual(periodOf(type, t));
    }
    expect(TZ_OFFSET_MS).toBe(5 * 3_600_000);
    const p = periodOf('week', NOW);
    expect(countdown(p.end, NOW)).toEqual({ days: 3, hours: 12, minutes: 0 });
  });
});

describe('leaderboard rules', () => {
  it('display data is cleaned', () => {
    expect(cleanName('  Ada   <b>Lovelace</b>\u0007 ')).toBe('Ada bLovelace/b');
    expect(cleanName('x')).toBe('Learner');
    expect(cleanName('a'.repeat(40))).toHaveLength(LIMITS.nameMax);
    expect(cleanGlyph('<script>')).toBe('λ');
    expect(cleanColor('red; background:url(x)')).toBe('#0f766e');
  });
  it('only known, recent, reasonably sized and not-yet-counted events are accepted', () => {
    const at = new Date(NOW).toISOString();
    const r = acceptEvents(
      [
        { id: 'a', amount: 20, source: 'lesson', at },
        { id: 'a', amount: 20, source: 'lesson', at }, // repeated in the same request
        { id: 'b', amount: 20, source: 'lesson', at }, // counted before
        { id: 'c', amount: 20, source: 'hack', at },
        { id: 'd', amount: 5000, source: 'lesson', at },
        { id: 'e', amount: 20, source: 'lesson', at: new Date(NOW - 3 * 86_400_000).toISOString() },
        { id: 'f', amount: 15, source: 'battle', at },
      ],
      { seen: new Set(['b']), bucket: null, today: 0, now: NOW },
    );
    expect(r.accepted.map((e: Body) => e.id)).toEqual(['a', 'f']);
    expect(r.total).toBe(35);
    expect(Object.fromEntries(r.rejected.map((x: Body) => [x.id, x.why]))).toEqual({ a: 'duplicate', b: 'already-counted', c: 'unknown-source', d: 'bad-amount', e: 'too-old' });
  });
  it('XP cannot arrive faster than the bucket allows, nor beyond the daily cap', () => {
    const at = new Date(NOW).toISOString();
    const many = Array.from({ length: 20 }, (_, i) => ({ id: `x${i}`, amount: 20, source: 'lesson', at }));
    const r = acceptEvents(many, { seen: new Set(), bucket: null, today: 0, now: NOW });
    expect(r.total).toBe(LIMITS.burst);
    // After an hour the bucket has refilled by 600 but is capped at the burst size.
    const later = acceptEvents(many.map((e) => ({ ...e, id: e.id + 'b', at: new Date(NOW + 3_600_000).toISOString() })), { seen: new Set(), bucket: r.bucket, today: 300, now: NOW + 3_600_000 });
    expect(later.total).toBe(LIMITS.burst);
    const capped = acceptEvents([{ id: 'z', amount: 50, source: 'lesson', at }], { seen: new Set(), bucket: null, today: LIMITS.dailyCap - 10, now: NOW });
    expect(capped.rejected[0].why).toBe('daily-cap');
  });
  it('rank scores order by XP, then by who reached it first', () => {
    expect(xpFromScore(rankScore(1234, 3_600_000))).toBe(1234);
    expect(rankScore(100, 1000)).toBeGreaterThan(rankScore(100, 5000));
    expect(rankScore(101, 1e10)).toBeGreaterThan(rankScore(100, 0));
    expect(Number.isSafeInteger(rankScore(80_000_000, 0))).toBe(true);
  });
  it('sessions are signed, expire, and cannot be forged', () => {
    const t = signSession('secret', 'u1', NOW);
    expect(verifySession('secret', t, NOW)?.uid).toBe('u1');
    expect(verifySession('other', t, NOW)).toBeNull();
    expect(verifySession('secret', t, NOW + (LIMITS.sessionDays + 1) * 86_400_000)).toBeNull();
    const forged = Buffer.from(JSON.stringify({ uid: 'admin', exp: NOW * 2 })).toString('base64url') + '.' + t.split('.')[1];
    expect(verifySession('secret', forged, NOW)).toBeNull();
    expect(playerId('123')).toMatch(/^[0-9a-f]{32}$/);
  });
});

describe('leaderboard API', () => {
  it('health reports storage, Google and billing', async () => {
    expect((await api().call('GET', 'health')).body).toEqual({ ok: true, storage: true, google: true, billing: false });
    const none = await handle(new Request('https://x/api/health'), {}, { redis: null });
    expect(await none.json()).toEqual({ ok: true, storage: false, google: false, billing: false });
    expect((await handle(new Request('https://x/api/leaderboard'), {}, { redis: null })).status).toBe(503);
  });
  it('only a Google sign-in for this app can post XP', async () => {
    const a = api();
    expect((await a.call('POST', 'session', { credential: 'jwt.for.otherapp' })).status).toBe(401);
    expect((await a.call('POST', 'xp', { events: [a.ev(20)] })).status).toBe(401);
    expect((await a.post('not.a-token', [a.ev(20)])).status).toBe(401);
  });
  it('period XP is the sum of accepted events, the same in week, month and year, with nothing personal stored', async () => {
    const a = api();
    const ali = await a.signIn('alice');
    const bek = await a.signIn('bob');
    const r = await a.post(ali, [a.ev(20), a.ev(5, 'perfect'), a.ev(15, 'experiment')], 'Ali');
    expect(r.body).toMatchObject({ added: 40, totals: { week: 40, month: 40, year: 40 } });
    await a.post(bek, [a.ev(20)], 'Bek');
    for (const type of ['week', 'month', 'year']) expect(rows(await a.board(type, bek))).toEqual([[1, 'Ali', 40], [2, 'Bek', 20]]);
    const b = await a.board('week', bek);
    expect(b).toMatchObject({ type: 'week', period: '2026-11-16', timeZone: 'Asia/Tashkent', total: 2, me: { rank: 2, xp: 20 } });
    expect(b.entries[1].you).toBe(true);
    expect(b.entries[0].uid).toBeUndefined();
    const stored = JSON.stringify([...a.redis.hashes.entries(), ...a.redis.kv.entries()]);
    expect(stored).not.toMatch(/example\.com|alice|bob/);
  });
  it('a retry or refresh never counts the same event twice', async () => {
    const a = api();
    const t = await a.signIn('carol');
    const events = [a.ev(20), a.ev(20)];
    await a.post(t, events, 'Carol');
    a.clock.t += 30_000;
    const again = await a.post(t, events, 'Carol');
    expect(again.body.added).toBe(0);
    expect(again.body.rejected.map((x: Body) => x.why)).toEqual(['already-counted', 'already-counted']);
    expect(rows(await a.board())).toEqual([[1, 'Carol', 40]]);
  });
  it('equal XP: whoever reached it first ranks higher', async () => {
    const a = api();
    const late = await a.signIn('zed');
    const early = await a.signIn('amy');
    await a.post(early, [a.ev(30)], 'Early');
    a.clock.t += 600_000;
    await a.post(late, [a.ev(30)], 'Late');
    expect(rows(await a.board())).toEqual([[1, 'Early', 30], [2, 'Late', 30]]);
    // Overtaking later still works: more XP always ranks higher.
    a.clock.t += 600_000;
    await a.post(late, [a.ev(5, 'perfect')], 'Late');
    expect(rows(await a.board())).toEqual([[1, 'Late', 35], [2, 'Early', 30]]);
  });
  it('at the end of a week the standings are archived, top three get certificates once, and month and year keep counting', async () => {
    const a = api();
    const names = ['Ana', 'Ben', 'Cy', 'Di'];
    const tokens = await Promise.all(names.map((n) => a.signIn(n.toLowerCase())));
    for (const [i, t] of tokens.entries()) await a.post(t, [a.ev(10 * (4 - i))], names[i]);
    a.clock.t = Date.parse('2026-11-22T19:00:00Z') + 60_000; // Monday 23 Nov, 00:01 Tashkent
    const week = await a.board('week', tokens[0]);
    expect(week.period).toBe('2026-11-23');
    expect(week.entries).toEqual([]);
    expect(rows(await a.board('month'))).toEqual([[1, 'Ana', 40], [2, 'Ben', 30], [3, 'Cy', 20], [4, 'Di', 10]]);
    const old = await a.board('week', tokens[0], '2026-11-16');
    expect(old).toMatchObject({ final: true, period: '2026-11-16' });
    expect(rows(old)).toEqual([[1, 'Ana', 40], [2, 'Ben', 30], [3, 'Cy', 20], [4, 'Di', 10]]);
    const arch = (await a.call('GET', 'archive&type=week')).body;
    expect(arch.periods[0].top.map((e: Body) => e.name)).toEqual(['Ana', 'Ben', 'Cy']);
    // Closing again (cron, another request) changes nothing.
    expect((await a.call('GET', 'finalize')).body.finalized).toEqual([]);
    const mine = (await a.call('GET', 'my-certificates', undefined, tokens[1])).body.certificates;
    expect(mine).toHaveLength(1);
    expect(mine[0]).toMatchObject({ type: 'week', period: '2026-11-16', rank: 2, xp: 30, name: 'Ben' });
    expect((await a.call('GET', 'my-certificates', undefined, tokens[3])).body.certificates).toEqual([]);
    const check = (await a.call('GET', `certificate&id=${mine[0].id}`)).body.certificate;
    expect(check).toMatchObject({ rank: 2, name: 'Ben', period: '2026-11-16' });
    expect(check.uid).toBeUndefined();
    expect((await a.call('GET', 'certificate&id=PLB-NOPE-1-XXXX')).status).toBe(404);
  });
  it('fewer than three learners: only they get certificates; nobody is invented', async () => {
    const a = api();
    const t = await a.signIn('solo');
    await a.post(t, [a.ev(20)], 'Solo');
    a.clock.t = Date.parse('2026-11-30T19:00:00Z') + 1000; // 1 December in Tashkent: week and month both end
    await a.board('week');
    const certs = (await a.call('GET', 'my-certificates', undefined, t)).body.certificates;
    expect(certs.map((c: Body) => `${c.type}:${c.period}:${c.rank}`).sort()).toEqual(['month:2026-11:1', 'week:2026-11-16:1']);
    const ids = [...a.redis.kv.keys()].filter((k: string) => k.startsWith('lb2:cert:'));
    expect(ids).toHaveLength(2);
    expect(certificateId('week', '2026-11-16', 1, 'u')).toBe(certificateId('week', '2026-11-16', 1, 'u'));
  });
  it('leaving removes the learner from the current boards', async () => {
    const a = api();
    const t = await a.signIn('dan');
    await a.post(t, [a.ev(20)], 'Dan');
    expect((await a.call('DELETE', 'xp', undefined, t)).body).toEqual({ left: true });
    for (const type of ['week', 'month', 'year']) expect((await a.board(type)).entries).toEqual([]);
    expect(JSON.stringify([...a.redis.hashes.keys()])).not.toContain('player:');
    // Joining again in the same period restores the hidden total; nothing is counted twice.
    a.clock.t += 60_000;
    await a.post(t, [], 'Dan');
    expect(rows(await a.board())).toEqual([[1, 'Dan', 20]]);
  });
  it('old apps that post weekly totals are told to update; bad input and unknown routes are refused', async () => {
    const a = api();
    const t = await a.signIn('erin');
    expect((await a.call('POST', 'score', { week: '2026-11-16', xp: 500 }, t)).status).toBe(410);
    expect((await a.call('POST', 'xp', '{not json', t)).status).toBe(400);
    expect((await a.call('GET', 'nothing-here')).status).toBe(404);
    expect((await a.call('GET', 'leaderboard&type=week&period=2099-01-05')).status).toBe(400);
  });
});

describe('plans and billing', () => {
  const sign = (secret: string, raw: string) => 'sha256=' + createHmac('sha256', secret).update(raw).digest('hex');
  const env = { BILLING_PROVIDER: 'test', BILLING_WEBHOOK_SECRET: 'whsec' };
  it('without a payment provider everyone is on Free and checkout is unavailable', async () => {
    const a = api();
    const t = await a.signIn('fay');
    expect((await a.call('GET', 'entitlement', undefined, t)).body).toMatchObject({ plan: 'free', billing: false });
    expect((await a.call('POST', 'checkout', {}, t)).status).toBe(503);
    expect((await a.call('POST', 'billing/webhook', '{}')).status).toBe(503);
    const plans = (await a.call('GET', 'plans')).body;
    expect(plans).toMatchObject({ billing: false, prices: null });
    expect(plans.plans.free.aiRequestsPerDay).toBe(3);
    expect(plans.plans.pro.aiRequestsPerDay).toBe(100);
  });
  it('the app cannot grant itself a plan: only signed provider events change it', async () => {
    const a = api(env);
    const t = await a.signIn('gus');
    const uid = playerId('gus');
    expect((await a.call('GET', 'entitlement&plan=pro', undefined, t)).body.plan).toBe('free');
    const ev = (id: string, type: string, created: number, data: Body = {}) => JSON.stringify({ id, type, created, data: { player: uid, plan: 'pro', periodEnd: NOW + 30 * 86_400_000, ...data } });
    const raw = ev('evt1', 'subscription.activated', NOW - 1000);
    expect((await a.call('POST', 'billing/webhook', raw, undefined, { 'x-phylingo-signature': 'sha256=forged' })).status).toBe(401);
    expect((await a.call('POST', 'billing/webhook', raw, undefined, { 'x-phylingo-signature': sign('whsec', raw) })).body).toMatchObject({ applied: true, plan: 'pro' });
    expect((await a.call('GET', 'entitlement', undefined, t)).body).toMatchObject({ plan: 'pro', status: 'active' });
    // A retried delivery is ignored.
    expect((await a.call('POST', 'billing/webhook', raw, undefined, { 'x-phylingo-signature': sign('whsec', raw) })).body.duplicate).toBe(true);
    // An older event arriving late does not undo a newer one.
    const stale = ev('evt0', 'subscription.expired', NOW - 5000);
    expect((await a.call('POST', 'billing/webhook', stale, undefined, { 'x-phylingo-signature': sign('whsec', stale) })).body).toMatchObject({ applied: false, why: 'stale', plan: 'pro' });
    // Cancelling keeps access until the paid period ends, then it is Free again.
    const cancel = ev('evt2', 'subscription.canceled', NOW);
    await a.call('POST', 'billing/webhook', cancel, undefined, { 'x-phylingo-signature': sign('whsec', cancel) });
    expect((await a.call('GET', 'entitlement', undefined, t)).body.plan).toBe('pro');
    a.clock.t = NOW + 31 * 86_400_000;
    const again = await a.signIn('gus'); // the old session has expired too
    expect((await a.call('GET', 'entitlement', undefined, again)).body).toMatchObject({ plan: 'free', status: 'canceled' });
  });
  it('subscription states', () => {
    const active = applyBillingEvent(null, { id: 'e', type: 'subscription.activated', created: 1, data: { plan: 'plus', periodEnd: 1000 } }).record;
    expect(effectivePlan(active, 500)).toBe('plus');
    expect(effectivePlan(applyBillingEvent(active, { id: 'f', type: 'payment.failed', created: 2, data: {} }).record, 500)).toBe('plus');
    expect(effectivePlan(applyBillingEvent(active, { id: 'g', type: 'subscription.expired', created: 3, data: {} }).record, 500)).toBe('free');
    const renewed = applyBillingEvent(active, { id: 'h', type: 'subscription.renewed', created: 4, data: { periodEnd: 5000 } }).record;
    expect(effectivePlan(renewed, 4000)).toBe('plus');
    expect(effectivePlan({ plan: 'pro', status: 'active', periodEnd: 10 }, 20)).toBe('free');
    expect(effectivePlan({ plan: 'gold', status: 'active', periodEnd: 1e15 }, 20)).toBe('free');
    expect(verifySignature('s', 'x', 'sha256=' + createHmac('sha256', 's').update('x').digest('hex'))).toBe(true);
    expect(verifySignature('', 'x', 'sha256=')).toBe(false);
  });
});
