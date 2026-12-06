import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JS modules shared with the Vercel function
import { handle, signSession, playerId } from '../lib/leaderboard.mjs';
// @ts-expect-error plain JS module
import { PAYME_TIMEOUT_MS } from '../lib/payme.mjs';
// @ts-expect-error plain JS helper
import { fakeRedis } from '../scripts/fake-redis.mjs';

const NOW = Date.parse('2026-11-28T10:00:00Z');
const ENV = { PAYME_MERCHANT_ID: '5e730e8e0b852a417aa49ceb', PAYME_KEY: 'test-key-123', PAYME_PRICE_PLUS: '59000', PAYME_PRICE_PRO: '99000', PAYME_TEST: '1' };
type Body = Record<string, any>;

function setup() {
  const redis = fakeRedis('payme-token');
  const clock = { t: NOW };
  const secret = require('node:crypto').createHash('sha256').update(`phylingo-session:${redis.token}`).digest('hex');
  const app = async (who: string | null, method: string, route: string, body?: unknown) => {
    const res = await handle(new Request(`https://phylingo.test/api?route=${route}`, { method, headers: { 'Content-Type': 'application/json', ...(who ? { Authorization: `Bearer ${signSession(secret, playerId(who), clock.t)}` } : {}) }, body: body ? JSON.stringify(body) : undefined }), ENV, { redis, now: () => clock.t });
    return { status: res.status, body: (await res.json()) as Body };
  };
  let n = 0;
  const payme = async (method: string, params: Body, key = ENV.PAYME_KEY) => {
    const res = await handle(
      new Request('https://phylingo.test/api?route=payme', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Basic ${Buffer.from(`Paycom:${key}`).toString('base64')}` }, body: JSON.stringify({ jsonrpc: '2.0', id: ++n, method, params }) }),
      ENV,
      { redis, now: () => clock.t },
    );
    expect(res.status).toBe(200);
    return (await res.json()) as Body;
  };
  return { app, payme, clock };
}

const orderFrom = (url: string) => {
  const decoded = Buffer.from(url.slice(url.indexOf('.uz/') + 4), 'base64').toString();
  return Object.fromEntries(decoded.split(';').map((kv) => [kv.slice(0, kv.indexOf('=')), kv.slice(kv.indexOf('=') + 1)]));
};

describe('Payme (v9)', () => {
  it('shows so\'m prices and builds a Payme checkout link for the student', async () => {
    const s = setup();
    const plans = await s.app(null, 'GET', 'plans');
    expect(plans.body).toMatchObject({ billing: true, provider: 'payme', prices: { plus: { monthly: '59 000 soʻm' }, pro: { monthly: '99 000 soʻm' } } });
    expect((await s.app(null, 'POST', 'checkout', { plan: 'plus' })).status).toBe(401);
    const r = await s.app('ali', 'POST', 'checkout', { plan: 'plus', lang: 'uz' });
    expect(r.body.url).toMatch(/^https:\/\/checkout\.test\.paycom\.uz\//);
    const o = orderFrom(r.body.url);
    expect(o).toMatchObject({ m: ENV.PAYME_MERCHANT_ID, a: '5900000', l: 'uz', c: 'https://phylingo.test/plans?checkout=payme' });
    expect(o['ac.order_id']).toMatch(/^\d+$/);
  });

  it('pays: check, create, perform switches the plan on for 30 days; repeats are safe', async () => {
    const s = setup();
    const order = orderFrom((await s.app('ali', 'POST', 'checkout', { plan: 'plus' })).body.url)['ac.order_id'];
    const account = { order_id: order };
    expect((await s.payme('CheckPerformTransaction', { amount: 5900000, account }, 'wrong')).error.code).toBe(-32504);
    expect((await s.payme('CheckPerformTransaction', { amount: 100, account })).error.code).toBe(-31001);
    expect((await s.payme('CheckPerformTransaction', { amount: 5900000, account: { order_id: '999999' } })).error.code).toBe(-31050);
    expect((await s.payme('CheckPerformTransaction', { amount: 5900000, account })).result).toEqual({ allow: true });
    const created = await s.payme('CreateTransaction', { id: 'pm-1', time: NOW, amount: 5900000, account });
    expect(created.result).toMatchObject({ state: 1, transaction: order });
    // The same transaction again: the same answer. Another transaction for the same order: refused.
    expect((await s.payme('CreateTransaction', { id: 'pm-1', time: NOW, amount: 5900000, account })).result.state).toBe(1);
    expect((await s.payme('CreateTransaction', { id: 'pm-2', time: NOW, amount: 5900000, account })).error.code).toBe(-31051);
    s.clock.t += 5000;
    const done = await s.payme('PerformTransaction', { id: 'pm-1' });
    expect(done.result).toMatchObject({ state: 2, perform_time: NOW + 5000 });
    expect((await s.payme('PerformTransaction', { id: 'pm-1' })).result.perform_time).toBe(NOW + 5000);
    const ent = await s.app('ali', 'GET', 'entitlement');
    expect(ent.body.plan).toBe('plus');
    expect(ent.body.periodEnd).toBe(NOW + 5000 + 30 * 86_400_000);
    expect((await s.payme('CheckTransaction', { id: 'pm-1' })).result).toMatchObject({ state: 2, cancel_time: 0, reason: null });
    expect((await s.payme('GetStatement', { from: NOW - 1, to: NOW + 1 })).result.transactions).toHaveLength(1);
    expect((await s.payme('CheckPerformTransaction', { amount: 5900000, account })).error.code).toBe(-31051);
  });

  it('paying again extends the plan; a refund takes the days back', async () => {
    const s = setup();
    const pay = async (id: string) => {
      const order = orderFrom((await s.app('ali', 'POST', 'checkout', { plan: 'plus' })).body.url)['ac.order_id'];
      await s.payme('CreateTransaction', { id, time: s.clock.t, amount: 5900000, account: { order_id: order } });
      await s.payme('PerformTransaction', { id });
    };
    await pay('a1');
    s.clock.t += 1000;
    await pay('a2');
    expect((await s.app('ali', 'GET', 'entitlement')).body.periodEnd).toBe(NOW + 60 * 86_400_000);
    const cancelled = await s.payme('CancelTransaction', { id: 'a2', reason: 5 });
    expect(cancelled.result.state).toBe(-2);
    expect((await s.app('ali', 'GET', 'entitlement')).body).toMatchObject({ plan: 'plus', periodEnd: NOW + 30 * 86_400_000 });
    await s.payme('CancelTransaction', { id: 'a1', reason: 5 });
    expect((await s.app('ali', 'GET', 'entitlement')).body.plan).toBe('free');
  });

  it('a transaction left unperformed for 12 hours is cancelled, and the order can be paid again', async () => {
    const s = setup();
    const order = orderFrom((await s.app('ali', 'POST', 'checkout', { plan: 'pro' })).body.url)['ac.order_id'];
    const account = { order_id: order };
    await s.payme('CreateTransaction', { id: 'late', time: NOW, amount: 9900000, account });
    s.clock.t = NOW + PAYME_TIMEOUT_MS + 1;
    expect((await s.payme('PerformTransaction', { id: 'late' })).error.code).toBe(-31008);
    expect((await s.payme('CheckTransaction', { id: 'late' })).result).toMatchObject({ state: -1, reason: 4 });
    expect((await s.payme('CheckPerformTransaction', { amount: 9900000, account })).result.allow).toBe(true);
    expect((await s.payme('CancelTransaction', { id: 'missing', reason: 1 })).error.code).toBe(-31003);
    expect((await s.payme('Nope', {})).error.code).toBe(-32601);
  });
});
