import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JS modules shared with the Vercel function
import { handle } from '../lib/leaderboard.mjs';
// @ts-expect-error plain JS module
import { MAX_PROGRESS } from '../lib/progress.mjs';
// @ts-expect-error plain JS helper
import { fakeRedis } from '../scripts/fake-redis.mjs';

const CLIENT = 'test-client.apps.googleusercontent.com';
const google = (async (url: string) => {
  const token = decodeURIComponent(String(url).split('id_token=')[1] ?? '');
  const m = /^jwt\.for\.(\w+)$/.exec(token);
  if (!m) return new Response('{"error":"invalid_token"}', { status: 400 });
  return new Response(JSON.stringify({ iss: 'https://accounts.google.com', aud: CLIENT, sub: m[1], exp: String(Date.now() / 1000 + 10 ** 9), email: `${m[1]}@example.com` }));
}) as unknown as typeof fetch;

function api() {
  const redis = fakeRedis();
  const clock = { t: Date.parse('2026-12-05T10:00:00Z') };
  const call = async (method: string, route: string, body?: unknown, token?: string) => {
    const res = await handle(new Request(`https://phylingo.test/api?route=${route}`, { method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) }), { VITE_GOOGLE_CLIENT_ID: CLIENT }, { redis, fetch: google, now: () => clock.t });
    return { status: res.status, body: (await res.json()) as Record<string, any> };
  };
  const signIn = async (sub: string) => (await call('POST', 'session', { credential: `jwt.for.${sub}` })).body.token as string;
  return { call, signIn, clock };
}
const state = (xp: number) => ({ xp, lessons: { 'f-intro': { completions: 1 } }, streak: { current: 3 } });

describe('v11 progress saved to the account', () => {
  it('needs sign-in, saves, and returns the same progress on another device', async () => {
    const a = api();
    expect((await a.call('GET', 'progress')).status).toBe(401);
    const phone = await a.signIn('ada');
    expect((await a.call('GET', 'progress', undefined, phone)).body).toEqual({ state: null, updatedAt: 0 });
    const saved = await a.call('PUT', 'progress', { state: state(120), base: 0 }, phone);
    expect(saved.status).toBe(200);
    const laptop = await a.signIn('ada');
    const got = (await a.call('GET', 'progress', undefined, laptop)).body;
    expect(got.state.xp).toBe(120);
    expect(got.updatedAt).toBe(saved.body.updatedAt);
    // Another learner sees only their own.
    expect((await a.call('GET', 'progress', undefined, await a.signIn('bo'))).body.state).toBeNull();
  });

  it('refuses a save based on an old copy, so devices merge instead of overwriting', async () => {
    const a = api();
    const tk = await a.signIn('ada');
    const first = (await a.call('PUT', 'progress', { state: state(50), base: 0 }, tk)).body.updatedAt;
    a.clock.t += 1000;
    const second = (await a.call('PUT', 'progress', { state: state(80), base: first }, tk)).body.updatedAt;
    expect(second).toBeGreaterThan(first);
    const stale = await a.call('PUT', 'progress', { state: state(60), base: first }, tk);
    expect(stale.status).toBe(409);
    expect(stale.body.updatedAt).toBe(second);
    expect((await a.call('GET', 'progress', undefined, tk)).body.state.xp).toBe(80);
  });

  it('rejects anything that is not progress, or too large', async () => {
    const a = api();
    const tk = await a.signIn('ada');
    expect((await a.call('PUT', 'progress', { state: { hello: 1 }, base: 0 }, tk)).status).toBe(400);
    expect((await a.call('PUT', 'progress', { state: { ...state(1), pad: 'x'.repeat(MAX_PROGRESS) }, base: 0 }, tk)).status).toBe(413);
  });
});

describe('v11 anonymous usage counts', () => {
  it('counts known events per day without any user id, and only staff can read them', async () => {
    const a = api();
    const r = await a.call('POST', 'event', { events: [{ e: 'level_start', k: 'f-intro:1' }, { e: 'level_start', k: 'f-intro:1' }, { e: 'hack', k: 'x' }, { e: 'view', k: '<script>' }] });
    expect(r.body).toEqual({ ok: true, counted: 2 });
    const student = await a.signIn('ada');
    expect((await a.call('GET', 'admin/analytics', undefined, student)).status).toBe(403);
  });
});
