import { describe, expect, it } from 'vitest';
import { handle, sessionSecret, signSession } from '../lib/leaderboard.mjs';
import { createHmac } from 'node:crypto';
import { normaliseLogin, passwordProblem } from '../lib/accounts.mjs';
import { fakeRedis } from '../scripts/fake-redis.mjs';

const NOW = Date.parse('2026-11-24T10:00:00Z');
function setup() {
  const redis = fakeRedis('acct-token');
  const call = async (route: string, body: unknown, token?: string) => {
    const res = await handle(new Request(`https://phylingo.test/api?route=${route}`, { method: route.startsWith('auth/') ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: route.startsWith('auth/') ? JSON.stringify(body) : undefined }), {}, { redis, now: () => NOW });
    return { status: res.status, body: await res.json() };
  };
  return { redis, call };
}

describe('email/username + password accounts (v8)', () => {
  it('validates logins and passwords', () => {
    expect(normaliseLogin(' Ada@Example.COM ').login).toBe('ada@example.com');
    expect(normaliseLogin('ada_phys').login).toBe('ada_phys');
    expect(normaliseLogin('1ada').why).toBe('bad-username');
    expect(normaliseLogin('ada@x').why).toBe('bad-email');
    expect(passwordProblem('short1')).toBe('password-too-short');
    expect(passwordProblem('onlyletters')).toBe('password-weak');
    expect(passwordProblem('physics2026')).toBeNull();
  });
  it('signs up once, signs in with the right password only, and the session works across the API', async () => {
    const s = setup();
    const up = await s.call('auth/signup', { login: 'Ada@Example.com', password: 'physics2026' });
    expect(up.status).toBe(200);
    expect(up.body.uid).toMatch(/^[0-9a-f]{32}$/);
    expect((await s.call('auth/signup', { login: 'ada@example.com', password: 'another2026' })).status).toBe(409);
    expect((await s.call('auth/login', { login: 'ADA@example.com', password: 'wrong2026x' })).status).toBe(401);
    const inn = await s.call('auth/login', { login: 'ada@example.com', password: 'physics2026' });
    expect(inn.body.uid).toBe(up.body.uid);
    // The token is a normal PhyLingo session.
    expect((await s.call('profile/me', null, inn.body.token)).status).toBe(200);
    // The password is never stored.
    const raw = s.redis.dump ? JSON.stringify(s.redis.dump()) : '';
    expect(raw).not.toContain('physics2026');
    expect((await s.call('auth/login', { login: 'nobody', password: 'physics2026' })).status).toBe(401);
  });
  it('locks a login after eight wrong passwords', async () => {
    const s = setup();
    await s.call('auth/signup', { login: 'bob_phys', password: 'physics2026' });
    for (let i = 0; i < 8; i++) await s.call('auth/login', { login: 'bob_phys', password: `nope${i}xyz9` });
    expect((await s.call('auth/login', { login: 'bob_phys', password: 'physics2026' })).status).toBe(429);
  });

  it('v8 sign-out round: old session tokens stop working; a Google account adds a password that opens the same account', async () => {
    const s = setup();
    const secret = sessionSecret({}, s.redis);
    // A token from before the round (no version) is refused.
    const payload = Buffer.from(JSON.stringify({ uid: 'g'.repeat(32), exp: NOW + 86_400_000 })).toString('base64url');
    const old = `${payload}.${createHmac('sha256', secret).update(payload).digest('base64url')}`;
    expect((await s.call('profile/me', null, old)).status).toBe(401);
    // A current session (as Google sign-in issues) can add a password to the same uid.
    const google = signSession(secret, 'g'.repeat(32), NOW);
    expect((await s.call('auth/password', { login: 'ada_phys', password: 'physics2026', acct: { provider: 'google', sub: '1234' } })).status).toBe(401);
    expect((await s.call('auth/password', { login: 'ada_phys', password: 'physics2026', acct: { provider: 'google', sub: '1234' } }, google)).status).toBe(200);
    const inn = await s.call('auth/login', { login: 'ada_phys', password: 'physics2026' });
    expect(inn.body.uid).toBe('g'.repeat(32));
    expect(inn.body.acct).toEqual({ provider: 'google', sub: '1234' });
    // The login cannot be taken twice.
    expect((await s.call('auth/password', { login: 'ada_phys', password: 'other2026x' }, google)).status).toBe(409);
  });

  it('v8 grants: the founder gets unlimited hearts and the Founder badge; nobody can claim Founder themselves', async () => {
    const s = setup();
    const secret = sessionSecret({}, s.redis);
    const founder = signSession(secret, 'e65410c2058ed077dd8c1e132b4977bc', NOW);
    const other = signSession(secret, 'a'.repeat(32), NOW);
    const ent = await s.call('entitlement', null, founder);
    expect(ent.body.grants).toEqual({ badges: ['founder'], unlimitedHearts: true, onlyGranted: true });
    expect((await s.call('entitlement', null, other)).body.grants).toEqual({ badges: [], unlimitedHearts: false });
    // Earned badges are stored; a self-claimed Founder badge is dropped.
    const post = async (token: string, body: unknown) => handle(new Request('https://phylingo.test/api?route=profile', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body) }), {}, { redis: s.redis, now: () => NOW });
    await post(other, { badges: ['founder', 'streak-7', 'made-up'] });
    expect((await s.call('profile/me', null, other)).body.profile.badges).toEqual(['streak-7']);
    await post(founder, { badges: ['first-lesson'] });
    // The founder shows only Founder, never earned badges.
    expect((await s.call('profile/me', null, founder)).body.profile.badges).toEqual(['founder']);
  });
});
