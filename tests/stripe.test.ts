import { describe, expect, it } from 'vitest';
import { createHmac } from 'node:crypto';
import { handle, signSession, playerId } from '../lib/leaderboard.mjs';
import { stripeToEvent, verifyStripeSignature } from '../lib/plans.mjs';
import { fakeRedis } from '../scripts/fake-redis.mjs';

const NOW = Date.parse('2026-11-24T10:00:00Z');
const ENV = { STRIPE_SECRET_KEY: 'sk_test_x', STRIPE_WEBHOOK_SECRET: 'whsec_test', STRIPE_PRICE_PLUS: 'price_plus', STRIPE_PRICE_PRO: 'price_pro' };
const sign = (raw: string, t = Math.floor(NOW / 1000)) => `t=${t},v1=${createHmac('sha256', ENV.STRIPE_WEBHOOK_SECRET).update(`${t}.${raw}`).digest('hex')}`;

function setup() {
  const redis = fakeRedis('stripe-token');
  const secret = require('node:crypto').createHash('sha256').update(`phylingo-session:${redis.token}`).digest('hex');
  const stripeCalls: { url: string; body?: string; auth?: string }[] = [];
  const fakeFetch = async (url: string, init: RequestInit = {}) => {
    stripeCalls.push({ url, body: init.body as string, auth: (init.headers as Record<string, string>)?.Authorization });
    if (url.includes('/checkout/sessions')) return new Response(JSON.stringify({ id: 'cs_1', url: 'https://checkout.stripe.com/c/pay/cs_1' }), { status: 200 });
    if (url.includes('/prices/')) return new Response(JSON.stringify({ unit_amount: url.includes('plus') ? 499 : 999, currency: 'usd', recurring: { interval: 'month' } }), { status: 200 });
    return new Response('{}', { status: 404 });
  };
  const call = async (who: string | null, method: string, route: string, body?: string, headers: Record<string, string> = {}) => {
    const res = await handle(
      new Request(`https://phylingo.test/api?route=${route}`, { method, headers: { 'Content-Type': 'application/json', ...headers, ...(who ? { Authorization: `Bearer ${signSession(secret, playerId(who), NOW)}` } : {}) }, body }),
      ENV,
      { redis, now: () => NOW, fetch: fakeFetch },
    );
    return { status: res.status, body: await res.json() };
  };
  return { redis, call, stripeCalls };
}

describe('Stripe billing (v8)', () => {
  it('signature: accepts Stripe’s scheme, rejects tampering and old timestamps', () => {
    const raw = '{"id":"evt_1"}';
    expect(verifyStripeSignature(ENV.STRIPE_WEBHOOK_SECRET, raw, sign(raw), NOW)).toBe(true);
    expect(verifyStripeSignature(ENV.STRIPE_WEBHOOK_SECRET, raw + ' ', sign(raw), NOW)).toBe(false);
    expect(verifyStripeSignature(ENV.STRIPE_WEBHOOK_SECRET, raw, sign(raw, Math.floor(NOW / 1000) - 600), NOW)).toBe(false);
  });
  it('maps subscription events to plans', () => {
    const sub = (type: string, status: string, extra = {}) => ({ id: 'evt', type, created: 1, data: { object: { status, current_period_end: 2, metadata: { player: 'p1', plan: 'pro' }, ...extra } } });
    expect(stripeToEvent(sub('customer.subscription.created', 'active'))?.type).toBe('subscription.renewed');
    expect(stripeToEvent(sub('customer.subscription.updated', 'active', { cancel_at_period_end: true }))?.type).toBe('subscription.canceled');
    expect(stripeToEvent(sub('customer.subscription.updated', 'past_due'))?.type).toBe('payment.failed');
    expect(stripeToEvent(sub('customer.subscription.deleted', 'canceled'))?.type).toBe('subscription.expired');
    expect(stripeToEvent({ id: 'x', type: 'invoice.paid', data: { object: {} } })).toBeNull();
  });
  it('checkout creates a Stripe session for the signed-in learner; card details never pass through PhyLingo', async () => {
    const s = setup();
    expect((await s.call(null, 'POST', 'checkout', '{"plan":"plus"}')).status).toBe(401);
    const r = await s.call('alice', 'POST', 'checkout', '{"plan":"plus"}');
    expect(r.body.url).toMatch(/^https:\/\/checkout\.stripe\.com\//);
    const c = s.stripeCalls.find((x) => x.url.endsWith('/checkout/sessions'))!;
    expect(c.auth).toBe('Bearer sk_test_x');
    expect(c.body).toContain('line_items%5B0%5D%5Bprice%5D=price_plus');
    expect(c.body).toContain(`client_reference_id=${playerId('alice')}`);
    expect(c.body).not.toMatch(/card%5Bnumber|cvc/i);
    expect((await s.call('alice', 'POST', 'checkout', '{"plan":"free"}')).status).toBe(400);
  });
  it('a signed webhook upgrades the learner; a forged one is refused; prices come from Stripe', async () => {
    const s = setup();
    const uid = playerId('bob');
    const raw = JSON.stringify({ id: 'evt_sub_1', type: 'customer.subscription.created', created: Math.floor(NOW / 1000), data: { object: { status: 'active', current_period_end: Math.floor(NOW / 1000) + 30 * 86400, metadata: { player: uid, plan: 'pro' } } } });
    expect((await s.call(null, 'POST', 'stripe/webhook', raw, { 'stripe-signature': 'v1=forged,t=1' })).status).toBe(401);
    expect((await s.call(null, 'POST', 'stripe/webhook', raw, { 'stripe-signature': sign(raw) })).body).toMatchObject({ applied: true, plan: 'pro' });
    expect((await s.call(null, 'POST', 'stripe/webhook', raw, { 'stripe-signature': sign(raw) })).body.duplicate).toBe(true);
    expect((await s.call('bob', 'GET', 'entitlement')).body.plan).toBe('pro');
    const plans = (await s.call(null, 'GET', 'plans')).body;
    expect(plans).toMatchObject({ billing: true, provider: 'stripe', prices: { plus: { monthly: '$4.99' }, pro: { monthly: '$9.99' } } });
  });
});

import { billingCheck } from '../lib/plans.mjs';
describe('v9 billing check for administrators', () => {
  const okFetch = (async (url: string) =>
    new Response(JSON.stringify({ active: true, unit_amount: url.includes('plus') ? 499 : 999, currency: 'usd', recurring: { interval: 'month' } }), { status: 200 })) as unknown as typeof fetch;
  it('says which setting is missing or wrong, without showing values', async () => {
    const r = await billingCheck({ STRIPE_SECRET_KEY: 'pk_test_abc', STRIPE_PRICE_PLUS: 'prod_123', STRIPE_PRICE_PRO: 'price_ok1 ', STRIPE_WEBHOOK_SECRET: '' }, okFetch);
    expect(r.configured).toBe(false);
    expect(Object.fromEntries(r.vars.map((v: { name: string; status: string }) => [v.name, v.status]))).toEqual({
      STRIPE_SECRET_KEY: 'is the publishable key (pk_…); use the secret key (sk_…)',
      STRIPE_WEBHOOK_SECRET: 'missing',
      STRIPE_PRICE_PLUS: 'is a product id (prod_…); use the price id (price_…) of that product',
      STRIPE_PRICE_PRO: 'has spaces or a line break around it',
    });
    expect(JSON.stringify(r)).not.toContain('pk_test_abc');
  });
  it('asks Stripe whether the key works and both prices exist', async () => {
    const r = await billingCheck(ENV, okFetch);
    expect(r).toMatchObject({ configured: true, mode: 'test', stripe: { key: 'ok', prices: [{ plan: 'plus', status: 'ok', amount: 499 }, { plan: 'pro', status: 'ok', amount: 999 }] } });
    const bad = await billingCheck(ENV, (async () => new Response('{"error":{}}', { status: 401 })) as unknown as typeof fetch);
    expect(bad.stripe.key).toBe('Stripe rejected the secret key');
  });
  it('is for administrators only', async () => {
    const redis = fakeRedis('t2');
    const secret = require('node:crypto').createHash('sha256').update(`phylingo-session:${redis.token}`).digest('hex');
    const env = { ...ENV, ADMIN_PLAYER_IDS: playerId('owner') };
    const get = (who: string) => handle(new Request('https://x/api?route=admin/billing', { headers: { Authorization: `Bearer ${signSession(secret, playerId(who), NOW)}` } }), env, { redis, now: () => NOW, fetch: okFetch });
    expect((await get('student')).status).toBe(403);
    const r = await get('owner');
    expect(r.status).toBe(200);
    expect((await r.json()).configured).toBe(true);
  });
});

import { checkoutProblem } from '../lib/plans.mjs';
describe('v9 checkout problems are explained', () => {
  it('names the missing restricted-key permission, without echoing the key', () => {
    const msg = "The provided key 'rk_live_*********abcd' does not have the required permissions for this endpoint on account 'acct_1'.";
    expect(checkoutProblem(403, msg)).toMatch(/Checkout Sessions: Write/);
    expect(checkoutProblem(400, 'Weird thing with rk_live_abc123')).not.toContain('rk_live_abc123');
    expect(checkoutProblem(400, 'Your account cannot currently make live charges.')).toMatch(/not activated/);
  });
  it('the Payments check tries to open a payment page', async () => {
    const f = (async (url: string) =>
      url.includes('checkout')
        ? new Response(JSON.stringify({ error: { message: 'The provided key does not have the required permissions' } }), { status: 403 })
        : new Response(JSON.stringify({ active: true, unit_amount: 500, currency: 'usd', recurring: { interval: 'month' } }), { status: 200 })) as unknown as typeof fetch;
    const r = await billingCheck(ENV, f);
    expect(r.stripe.checkout).toMatch(/Checkout Sessions: Write/);
  });
  it('a student sees why checkout failed', async () => {
    const redis = fakeRedis('t3');
    const secret = require('node:crypto').createHash('sha256').update(`phylingo-session:${redis.token}`).digest('hex');
    const f = (async () => new Response(JSON.stringify({ error: { message: 'The provided key does not have the required permissions' } }), { status: 403 })) as unknown as typeof fetch;
    const res = await handle(new Request('https://x/api?route=checkout', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${signSession(secret, playerId('kid'), NOW)}` }, body: '{"plan":"plus"}' }), ENV, { redis, now: () => NOW, fetch: f });
    expect(res.status).toBe(502);
    expect((await res.json()).error.message).toMatch(/Checkout Sessions: Write/);
  });
});
