import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JS modules shared with the Vercel function
import { handle } from '../lib/leaderboard.mjs';
// @ts-expect-error plain JS module
import { outcome, GROUP_SIZE, TIERS } from '../lib/leagues.mjs';
// @ts-expect-error plain JS helper
import { fakeRedis } from '../scripts/fake-redis.mjs';

const CLIENT = 'test-client.apps.googleusercontent.com';
const NOW = Date.parse('2026-11-19T07:00:00Z'); // Thursday 12:00 in Tashkent
const WEEK = 7 * 86_400_000;
const google = (async (url: string) => {
  const token = decodeURIComponent(String(url).split('id_token=')[1] ?? '');
  const m = /^jwt\.for\.(\w+)$/.exec(token);
  if (!m) return new Response('{"error":"invalid_token"}', { status: 400 });
  return new Response(JSON.stringify({ iss: 'https://accounts.google.com', aud: CLIENT, sub: m[1], exp: String(Date.now() / 1000 + 10 ** 9), email: `${m[1]}@example.com` }));
}) as unknown as typeof fetch;

function api() {
  const redis = fakeRedis();
  const clock = { t: NOW };
  const call = async (method: string, route: string, body?: unknown, token?: string) => {
    const res = await handle(new Request(`https://phylingo.test/api?route=${route}`, { method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) }), { VITE_GOOGLE_CLIENT_ID: CLIENT }, { redis, fetch: google, now: () => clock.t });
    return { status: res.status, body: (await res.json()) as Record<string, any> };
  };
  const signIn = async (sub: string) => (await call('POST', 'session', { credential: `jwt.for.${sub}` })).body.token as string;
  let n = 0;
  const earn = (token: string, amount: number, name: string) => call('POST', 'xp', { events: [{ id: `e${++n}`, amount, source: 'lesson', at: new Date(clock.t).toISOString() }], name, glyph: 'Ω', color: '#2563eb' }, token);
  return { call, signIn, clock, earn };
}

describe('v10 weekly leagues', () => {
  it('promotes the top 5 and demotes the bottom 3 of a full enough group', () => {
    expect(outcome(0, 20, 0)).toBe('promoted');
    expect(outcome(4, 20, 0)).toBe('promoted');
    expect(outcome(5, 20, 1)).toBe('stayed');
    expect(outcome(17, 20, 1)).toBe('demoted');
    expect(outcome(17, 20, 0)).toBe('stayed'); // nobody falls below the first tier
    expect(outcome(8, 9, 2)).toBe('stayed'); // small groups never demote
    expect(outcome(0, 3, TIERS.length - 1)).toBe('stayed');
  });

  it('puts learners who earn XP into a group, ranks it, and asks guests to sign in', async () => {
    const a = api();
    expect((await a.call('GET', 'league')).status).toBe(401);
    const ada = await a.signIn('ada');
    expect((await a.call('GET', 'league', undefined, ada)).body).toMatchObject({ joined: false, tierName: 'Bronze' });
    const bo = await a.signIn('bo');
    await a.earn(ada, 20, 'Ada');
    await a.earn(bo, 35, 'Bo');
    const v = (await a.call('GET', 'league', undefined, ada)).body;
    expect(v.joined).toBe(true);
    expect(v.entries.map((e: any) => [e.rank, e.name, e.xp, e.you])).toEqual([[1, 'Bo', 35, false], [2, 'Ada', 20, true]]);
    expect(v.entries[0].zone).toBe('promoted');
    expect(v).toMatchObject({ active: 2, open: false });
  });

  it('opens a new group when one is full, and settles promotion when the next week starts', async () => {
    const a = api();
    const tokens: string[] = [];
    for (let i = 0; i < GROUP_SIZE + 2; i++) {
      const tk = await a.signIn(`p${i}`);
      tokens.push(tk);
      await a.earn(tk, 10 + i, `P${i}`);
    }
    const first = (await a.call('GET', 'league', undefined, tokens[0])).body;
    const late = (await a.call('GET', 'league', undefined, tokens[GROUP_SIZE + 1])).body;
    expect(first.entries).toHaveLength(GROUP_SIZE);
    expect(late.entries).toHaveLength(2);
    // Next week: the top 5 of the full group are in Silver, the bottom 3 stay in Bronze (lowest tier).
    expect(first.open).toBe(true);
    a.clock.t = NOW + WEEK;
    const top = (await a.call('GET', 'league', undefined, tokens[GROUP_SIZE - 1])).body;
    expect(top.tierName).toBe('Silver');
    expect(top.last).toMatchObject({ result: 'promoted', rank: 1, from: 'Bronze', to: 'Silver' });
    const mid = (await a.call('GET', 'league', undefined, tokens[10])).body;
    expect(mid.tierName).toBe('Bronze');
    // Settling twice changes nothing.
    expect((await a.call('GET', 'league', undefined, tokens[GROUP_SIZE - 1])).body.tierName).toBe('Silver');
  });
});
