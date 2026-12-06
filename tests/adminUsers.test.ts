import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JS modules shared with the Vercel function
import { handle, signSession, playerId } from '../lib/leaderboard.mjs';
// @ts-expect-error plain JS helper
import { fakeRedis } from '../scripts/fake-redis.mjs';

const NOW = Date.parse('2026-11-30T09:00:00Z');
type Body = Record<string, any>;

function setup() {
  const redis = fakeRedis('admin-users');
  const clock = { t: NOW };
  const secret = require('node:crypto').createHash('sha256').update(`phylingo-session:${redis.token}`).digest('hex');
  const env = { ADMIN_PLAYER_IDS: playerId('owner') };
  const call = async (who: string | null, method: string, route: string, body?: unknown) => {
    const res = await handle(new Request(`https://x/api?route=${route}`, { method, headers: { 'Content-Type': 'application/json', ...(who ? { Authorization: `Bearer ${signSession(secret, playerId(who), clock.t)}` } : {}) }, body: body ? JSON.stringify(body) : undefined }), env, { redis, now: () => clock.t });
    return { status: res.status, body: (await res.json()) as Body };
  };
  return { call, clock };
}

describe('v9 admin: students list and blocking', () => {
  it('lists students newest first with last activity, and searches by name', async () => {
    const s = setup();
    for (const [i, n] of ['ali', 'bobur', 'dilnoza'].entries()) {
      s.clock.t = NOW + i * 1000;
      await s.call(n, 'POST', 'profile', { username: n[0].toUpperCase() + n.slice(1) + 'x', avatarId: 'piko-happy' });
    }
    expect((await s.call('ali', 'GET', 'admin/users')).status).toBe(403);
    const all = await s.call('owner', 'GET', 'admin/users');
    expect(all.body.users.map((u: Body) => u.username)).toEqual(['Dilnozax', 'Boburx', 'Alix']);
    expect(all.body.users[0].lastSeen).toBe(NOW + 2000);
    expect(all.body.total).toBe(3);
    const found = await s.call('owner', 'GET', 'admin/users&q=bob');
    expect(found.body.users.map((u: Body) => u.username)).toEqual(['Boburx']);
  });

  it('blocks a student: they can use nothing signed-in and disappear from public pages; unblocking restores them', async () => {
    const s = setup();
    await s.call('ali', 'POST', 'profile', { username: 'Alix', avatarId: 'piko-happy' });
    await s.call('owner', 'POST', 'profile', { username: 'Ownerx', avatarId: 'piko-happy' });
    const uid = playerId('ali');
    expect((await s.call('owner', 'POST', 'admin/user/block', { uid, block: true })).body.error.code).toBe('reason-required');
    expect((await s.call('owner', 'POST', 'admin/user/block', { uid: playerId('owner'), block: true, reason: 'test' })).status).toBe(400);
    expect((await s.call('owner', 'POST', 'admin/user/block', { uid, block: true, reason: 'Spam in chats' })).body.blocked).toBe(true);
    const r = await s.call('ali', 'GET', 'friends');
    expect(r.status).toBe(403);
    expect(r.body.error.code).toBe('banned');
    // …but can still write to support to appeal.
    expect((await s.call('ali', 'GET', 'support/mine')).status).toBe(200);
    expect((await s.call('owner', 'GET', 'profile/public&u=alix')).status).toBe(404);
    const list = await s.call('owner', 'GET', 'admin/users&filter=blocked');
    expect(list.body.users).toHaveLength(1);
    expect(list.body.users[0].block.reason).toBe('Spam in chats');
    const audit = await s.call('owner', 'GET', 'admin/audit');
    expect(JSON.stringify(audit.body)).toContain('user.block');
    await s.call('owner', 'POST', 'admin/user/block', { uid, block: false, reason: 'Appeal accepted' });
    expect((await s.call('ali', 'GET', 'friends')).status).toBe(200);
  });
});
