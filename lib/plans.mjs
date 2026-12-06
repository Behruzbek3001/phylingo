/**
 * Free, Plus and Pro: plan configuration, entitlements and the billing integration point.
 *
 *   GET  /api/plans                 → plan limits, whether billing is set up, prices (only when configured)
 *   GET  /api/entitlement   (Bearer) → { plan, status, periodEnd } decided by the server, never by the app
 *   POST /api/checkout      (Bearer) → 503 until a payment provider is connected
 *   POST /api/billing/webhook        → subscription events from the payment provider (signed)
 *
 * No payment provider is connected yet. Until one is, every learner is on Free, checkout answers
 * "not configured", and the app says "Pricing is being prepared". Nothing here charges anyone.
 *
 * Connecting a provider (see docs/BILLING.md):
 *   BILLING_PROVIDER         a name, e.g. "payme", "click" or "stripe" (shown nowhere; enables billing)
 *   BILLING_WEBHOOK_SECRET   shared secret; each webhook must carry
 *                            x-phylingo-signature: sha256=<hex HMAC-SHA256 of the raw body>
 *   BILLING_CHECKOUT_URL     optional: where /api/checkout sends the learner (the provider's page)
 *   PLAN_PRICES              optional JSON shown on the Plans page, e.g.
 *                            {"plus":{"monthly":"…","yearly":"…"},"pro":{"monthly":"…"}}
 *
 * The webhook body is provider-neutral; a small adapter for the chosen provider translates into it:
 *   { "id": "evt_…", "type": "subscription.activated" | "subscription.renewed" | "subscription.canceled"
 *     | "subscription.expired" | "payment.failed", "created": <epoch ms>,
 *     "data": { "player": "<pseudonymous player id>", "plan": "plus" | "pro", "periodEnd": <epoch ms> } }
 * Duplicate deliveries are ignored (event id), and an event older than the last one applied for that
 * learner is ignored too (providers retry and deliver out of order). Learning progress is never touched.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';
import { grantsFor } from './grants.mjs';
import { handlePayme, paymeCheck, paymeCheckout, paymeConfigured, paymePrices } from './payme.mjs';
import PLAN_CONFIG from './plans.json' with { type: 'json' };

export { PLAN_CONFIG };
export const PLANS = PLAN_CONFIG.plans;
export const PLAN_IDS = PLAN_CONFIG.order;

/**
 * v8: Stripe. Card details (number, expiry date, CVC) are entered on Stripe's own checkout page;
 * Visa, Mastercard, UnionPay and Discover cards are accepted there. PhyLingo's server never sees a
 * card number. Configure in Vercel (never in the code):
 *   STRIPE_SECRET_KEY        sk_test_… (test mode first) or sk_live_…
 *   STRIPE_WEBHOOK_SECRET    whsec_… from the Stripe webhook endpoint pointing at /api/stripe/webhook
 *   STRIPE_PRICE_PLUS        price_… (monthly subscription price for Orbit · Explorer)
 *   STRIPE_PRICE_PRO         price_… (monthly subscription price for Pulsar · Scholar)
 */
export const stripeConfigured = (env) => !!(env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET && env.STRIPE_PRICE_PLUS && env.STRIPE_PRICE_PRO);
export const billingConfigured = (env) => paymeConfigured(env) || stripeConfigured(env) || !!(env.BILLING_PROVIDER && env.BILLING_WEBHOOK_SECRET);
/** Which provider the Plans page uses: Payme first (Humo, Uzcard), then Stripe. */
export const activeProvider = (env) => (paymeConfigured(env) ? 'payme' : stripeConfigured(env) ? 'stripe' : env.BILLING_PROVIDER ? 'other' : null);

/**
 * v9: why billing is or is not on, for administrators: each Stripe setting is reported as set or
 * missing and whether its format looks right (never its value). With a key, Stripe is asked whether
 * the key works and both prices exist, are active and recur monthly.
 */
export async function billingCheck(env, fetchImpl = fetch) {
  const shape = {
    STRIPE_SECRET_KEY: /^(sk|rk)_(test|live)_[A-Za-z0-9]+$/,
    STRIPE_WEBHOOK_SECRET: /^whsec_[A-Za-z0-9]+$/,
    STRIPE_PRICE_PLUS: /^price_[A-Za-z0-9]+$/,
    STRIPE_PRICE_PRO: /^price_[A-Za-z0-9]+$/,
  };
  const hint = (name, v) => {
    if (!v) return 'missing';
    if (shape[name].test(v.trim()) && v !== v.trim()) return 'has spaces or a line break around it';
    if (shape[name].test(v)) return 'ok';
    if (/^prod_/.test(v)) return 'is a product id (prod_…); use the price id (price_…) of that product';
    if (/^pk_/.test(v)) return 'is the publishable key (pk_…); use the secret key (sk_…)';
    if (/^we_/.test(v)) return 'is the webhook endpoint id (we_…); use its signing secret (whsec_…)';
    return 'does not look like a Stripe value';
  };
  const vars = Object.keys(shape).map((name) => ({ name, status: hint(name, env[name]) }));
  const out = { provider: activeProvider(env), payme: paymeCheck(env), configured: billingConfigured(env), mode: /_live_/.test(env.STRIPE_SECRET_KEY || '') ? 'live' : env.STRIPE_SECRET_KEY ? 'test' : null, vars, stripe: null };
  if (env.STRIPE_SECRET_KEY) {
    const prices = [];
    let key = 'ok';
    for (const plan of ['plus', 'pro']) {
      const id = stripePrice(env, plan);
      if (!id) continue;
      try {
        const res = await fetchImpl(`https://api.stripe.com/v1/prices/${encodeURIComponent(id.trim())}`, { headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY.trim()}` } });
        const p = await res.json().catch(() => ({}));
        if (res.status === 401) key = 'Stripe rejected the secret key';
        prices.push({ plan, status: res.ok ? (p.active === false ? 'price is archived' : p.recurring?.interval !== 'month' ? 'price is not a monthly subscription' : 'ok') : res.status === 404 ? 'no such price in this Stripe account and mode' : `Stripe answered ${res.status}`, ...(res.ok ? { amount: p.unit_amount, currency: p.currency } : {}) });
      } catch {
        key = 'Stripe could not be reached';
      }
    }
    // Opening a payment page needs "Checkout Sessions: Write". A session made here is never paid
    // and expires on its own after 24 hours.
    let checkout = 'not tried';
    if (key === 'ok' && prices.some((p) => p.status === 'ok') && env.STRIPE_PRICE_PLUS) {
      try {
        const origin = (env.PUBLIC_ORIGIN || 'https://phylingo.vercel.app').replace(/\/$/, '');
        const res = await fetchImpl('https://api.stripe.com/v1/checkout/sessions', {
          method: 'POST',
          headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY.trim()}`, 'Content-Type': 'application/x-www-form-urlencoded' },
          body: form({ mode: 'subscription', 'line_items[0][price]': env.STRIPE_PRICE_PLUS.trim(), 'line_items[0][quantity]': 1, success_url: `${origin}/plans`, cancel_url: `${origin}/plans`, 'metadata[check]': 'admin' }),
        });
        const d = await res.json().catch(() => ({}));
        checkout = res.ok ? 'ok' : checkoutProblem(res.status, d?.error?.message);
      } catch {
        checkout = 'Stripe could not be reached';
      }
    }
    out.stripe = { key, prices, checkout };
  }
  return out;
}

/** Stripe's reason a payment page could not open, in plain words (never echoing the key). */
export function checkoutProblem(status, message = '') {
  const m = String(message);
  if (status === 401) return 'Stripe rejected the secret key';
  if (status === 403 || /permission/i.test(m)) return 'the key is not allowed to open payment pages: in Stripe, give the restricted key "Checkout Sessions: Write"';
  if (/activate|cannot currently make live charges|account.*(not|in)active/i.test(m)) return 'the Stripe account is not activated for live payments yet: finish activation in the Stripe dashboard';
  if (/no such price/i.test(m)) return 'the price does not exist in this Stripe account and mode';
  if (/recurring/i.test(m)) return 'the price must be a recurring (monthly) price';
  return `Stripe answered ${status}: ${m.replace(/(sk|rk)_(live|test)_[A-Za-z0-9*]+/g, '[key]').slice(0, 160)}`;
}

const stripePrice = (env, plan) => (plan === 'plus' ? env.STRIPE_PRICE_PLUS : plan === 'pro' ? env.STRIPE_PRICE_PRO : null);
const form = (obj) => Object.entries(obj).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join('&');

async function stripe(env, fetchImpl, method, path, body) {
  const res = await fetchImpl(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, ...(body ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}) },
    body: body ? form(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data?.error?.message || 'Stripe request failed'), { status: res.status });
  return data;
}

/** Verifies a Stripe-Signature header (t=…,v1=…) over the raw body, within 5 minutes. */
export function verifyStripeSignature(secret, raw, header, now) {
  if (!secret || typeof header !== 'string') return false;
  const parts = Object.fromEntries(header.split(',').map((x) => x.split('=').map((y) => y.trim())).filter((x) => x.length === 2));
  const t = Number(parts.t);
  if (!parts.v1 || !Number.isFinite(t) || Math.abs(now / 1000 - t) > 300) return false;
  const want = Buffer.from(createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex'));
  const got = Buffer.from(parts.v1);
  return want.length === got.length && timingSafeEqual(want, got);
}

/** Translates a Stripe event into the neutral billing event, or null when it is not about a subscription. */
export function stripeToEvent(ev) {
  const o = ev?.data?.object ?? {};
  const meta = o.metadata ?? {};
  const created = (Number(ev?.created) || 0) * 1000;
  const periodEnd = (Number(o.current_period_end) || 0) * 1000;
  const base = { id: ev?.id, created, data: { player: meta.player, plan: meta.plan, periodEnd } };
  switch (ev?.type) {
    case 'customer.subscription.created':
    case 'customer.subscription.updated':
      if (o.status === 'active' || o.status === 'trialing') return { ...base, type: o.cancel_at_period_end ? 'subscription.canceled' : 'subscription.renewed' };
      if (o.status === 'past_due' || o.status === 'unpaid') return { ...base, type: 'payment.failed' };
      if (o.status === 'canceled' || o.status === 'incomplete_expired') return { ...base, type: 'subscription.expired' };
      return null;
    case 'customer.subscription.deleted':
      return { ...base, type: 'subscription.expired' };
    default:
      return null;
  }
}

const priceCache = { at: 0, value: null };
async function stripePrices(env, fetchImpl, now) {
  if (priceCache.value && now - priceCache.at < 3_600_000) return priceCache.value;
  const out = {};
  for (const plan of ['plus', 'pro']) {
    const p = await stripe(env, fetchImpl, 'GET', `prices/${encodeURIComponent(stripePrice(env, plan))}`);
    const amount = (Number(p.unit_amount) || 0) / 100;
    const text = new Intl.NumberFormat('en', { style: 'currency', currency: String(p.currency || 'usd').toUpperCase() }).format(amount);
    out[plan] = p.recurring?.interval === 'year' ? { yearly: text } : { monthly: text };
  }
  priceCache.at = now;
  priceCache.value = out;
  return out;
}

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fail = (status, code, message) => json(status, { error: { code, message } });

const entKey = (uid) => `ent:${uid}`;
const eventKey = (id) => `bill:event:${id}`;

/** The plan a stored subscription record gives right now. Anything unclear means Free. */
export function effectivePlan(record, now) {
  if (!record || !PLANS[record.plan] || record.plan === 'free') return 'free';
  const paidUntil = Number(record.periodEnd) || 0;
  // Cancelled or past-due subscriptions keep what was paid for until the end of the paid period.
  if (['active', 'canceled', 'past_due'].includes(record.status) && paidUntil > now) return record.plan;
  return 'free';
}

/** Applies one billing event to a stored record. Pure; returns { record, applied, why? }. */
export function applyBillingEvent(record, event) {
  const created = Number(event?.created);
  const d = event?.data ?? {};
  if (!Number.isFinite(created)) return { record, applied: false, why: 'bad-event' };
  if (record && Number(record.updatedAt) > created) return { record, applied: false, why: 'stale' };
  const base = record ?? { plan: 'free', status: 'none', periodEnd: 0 };
  const plan = PLANS[d.plan] && d.plan !== 'free' ? d.plan : base.plan;
  const periodEnd = Number(d.periodEnd) || base.periodEnd;
  const next = { ...base, updatedAt: created, lastEvent: event.id };
  switch (event.type) {
    case 'subscription.activated':
    case 'subscription.renewed':
      return { record: { ...next, plan, status: 'active', periodEnd }, applied: true };
    case 'subscription.canceled':
      return { record: { ...next, status: 'canceled', periodEnd }, applied: true };
    case 'payment.failed':
      return { record: { ...next, status: 'past_due' }, applied: true };
    case 'subscription.expired':
      return { record: { ...next, status: 'expired' }, applied: true };
    default:
      return { record, applied: false, why: 'unknown-type' };
  }
}

export function verifySignature(secret, raw, header) {
  if (!secret || typeof header !== 'string') return false;
  const want = Buffer.from('sha256=' + createHmac('sha256', secret).update(raw).digest('hex'));
  const got = Buffer.from(header.trim());
  return want.length === got.length && timingSafeEqual(want, got);
}

function prices(env) {
  if (!billingConfigured(env) || !env.PLAN_PRICES) return null;
  try {
    const p = JSON.parse(env.PLAN_PRICES);
    return p && typeof p === 'object' ? p : null;
  } catch {
    return null;
  }
}

/** Plan limits for a learner, as the server applies them (used by the tutor's AI allowance). */
export async function planFor(uid, redis, now) {
  if (!uid || !redis) return 'free';
  const [raw] = await redis.pipeline([['GET', entKey(uid)]]);
  return effectivePlan(raw ? JSON.parse(raw) : null, now);
}

/**
 * Handles the plan routes; returns null for any other route.
 * @param {{ redis: any, now: number, auth: () => ({ uid: string } | null) }} ctx
 */
export async function handlePlansRoute(route, request, env, ctx) {
  const { redis, now } = ctx;
  const fetchImpl = ctx.fetch ?? fetch;
  if (route === 'plans' && request.method === 'GET') {
    let shown = prices(env);
    const provider = activeProvider(env);
    if (provider === 'payme') shown = paymePrices(env);
    else if (provider === 'stripe') shown = await stripePrices(env, fetchImpl, now).catch(() => null);
    return json(200, { plans: PLANS, order: PLAN_IDS, comparison: PLAN_CONFIG.comparison, billing: billingConfigured(env), provider, prices: shown, gateWhenBillingInactive: PLAN_CONFIG.gateWhenBillingInactive });
  }
  if (route === 'entitlement' && request.method === 'GET') {
    const auth = ctx.auth();
    if (!auth) return json(200, { plan: 'free', status: 'none', billing: billingConfigured(env) });
    const grants = grantsFor(auth.uid, env);
    if (!redis) return json(200, { plan: 'free', status: 'none', billing: billingConfigured(env), grants });
    const [raw] = await redis.pipeline([['GET', entKey(auth.uid)]]);
    const rec = raw ? JSON.parse(raw) : null;
    return json(200, { plan: effectivePlan(rec, now), status: rec?.status ?? 'none', periodEnd: rec?.periodEnd ?? null, billing: billingConfigured(env), grants });
  }
  if (route === 'payme' && request.method === 'POST') {
    if (!paymeConfigured(env)) return json(200, { jsonrpc: '2.0', id: null, error: { code: -32400, message: { en: 'Payme is not configured.', ru: 'Payme не настроен.', uz: 'Payme sozlanmagan.' } } });
    return handlePayme(request, env, redis, now);
  }
  if (route === 'checkout' && request.method === 'POST' && paymeConfigured(env)) {
    const auth = ctx.auth();
    if (!auth) return fail(401, 'signed-out', 'Sign in to choose a plan.');
    if (!redis) return fail(503, 'not-configured', 'No database is connected.');
    let b = {};
    try {
      b = JSON.parse((await request.text()) || '{}');
    } catch {
      return fail(400, 'bad-request', 'The body must be JSON.');
    }
    const plan = b.plan === 'plus' || b.plan === 'pro' ? b.plan : null;
    if (!plan) return fail(400, 'bad-request', 'Choose Plus or Pro.');
    const origin = (env.PUBLIC_ORIGIN || new URL(request.url).origin).replace(/\/$/, '');
    const r = await paymeCheckout(env, redis, auth.uid, plan, origin, String(b.lang || 'en'), now);
    return json(200, { url: r.url, provider: 'payme' });
  }
  if (route === 'checkout' && request.method === 'POST' && stripeConfigured(env)) {
    const auth = ctx.auth();
    if (!auth) return fail(401, 'signed-out', 'Sign in to choose a plan.');
    let b = {};
    try {
      b = JSON.parse((await request.text()) || '{}');
    } catch {
      return fail(400, 'bad-request', 'The body must be JSON.');
    }
    const plan = b.plan === 'plus' || b.plan === 'pro' ? b.plan : null;
    if (!plan) return fail(400, 'bad-request', 'Choose Plus or Pro.');
    const origin = (env.PUBLIC_ORIGIN || new URL(request.url).origin).replace(/\/$/, '');
    try {
      const session = await stripe(env, fetchImpl, 'POST', 'checkout/sessions', {
        mode: 'subscription',
        'line_items[0][price]': stripePrice(env, plan),
        'line_items[0][quantity]': 1,
        'payment_method_types[0]': 'card',
        client_reference_id: auth.uid,
        'metadata[player]': auth.uid,
        'metadata[plan]': plan,
        'subscription_data[metadata][player]': auth.uid,
        'subscription_data[metadata][plan]': plan,
        success_url: `${origin}/plans?checkout=success`,
        cancel_url: `${origin}/plans?checkout=cancelled`,
      });
      return json(200, { url: session.url });
    } catch (e) {
      return fail(502, 'checkout-failed', checkoutProblem(e.status ?? 502, e.message));
    }
  }
  if (route === 'stripe/webhook' && request.method === 'POST') {
    if (!stripeConfigured(env)) return fail(503, 'billing-not-configured', 'Billing is not configured.');
    if (!redis) return fail(503, 'not-configured', 'No database is connected.');
    const raw = await request.text();
    if (raw.length > 262_144) return fail(413, 'too-large', 'Too large.');
    if (!verifyStripeSignature(env.STRIPE_WEBHOOK_SECRET, raw, request.headers.get('stripe-signature'), now)) return fail(401, 'bad-signature', 'Signature check failed.');
    let ev;
    try {
      ev = JSON.parse(raw);
    } catch {
      return fail(400, 'bad-request', 'The body must be JSON.');
    }
    const event = stripeToEvent(ev);
    if (!event) return json(200, { ok: true, ignored: ev?.type ?? 'unknown' });
    const uid = event.data.player;
    if (typeof event.id !== 'string' || typeof uid !== 'string' || !/^[0-9a-z-]{3,64}$/i.test(uid)) return fail(400, 'bad-event', 'Missing event id or player.');
    const [first] = await redis.pipeline([['SET', eventKey(event.id), String(now), 'NX', 'EX', String(90 * 86_400)]]);
    if (first !== 'OK') return json(200, { ok: true, duplicate: true });
    const [cur] = await redis.pipeline([['GET', entKey(uid)]]);
    const r = applyBillingEvent(cur ? JSON.parse(cur) : null, event);
    if (r.applied) await redis.pipeline([['SET', entKey(uid), JSON.stringify(r.record)]]);
    return json(200, { ok: true, applied: r.applied, plan: effectivePlan(r.record, now) });
  }
  if (route === 'checkout' && request.method === 'POST') {
    if (!billingConfigured(env) || !env.BILLING_CHECKOUT_URL) return fail(503, 'billing-not-configured', 'Paid plans are not available yet.');
    const auth = ctx.auth();
    if (!auth) return fail(401, 'signed-out', 'Sign in with Google to choose a plan.');
    // The provider adapter must pass `player` back in its webhook, so the subscription reaches the right learner.
    const u = new URL(env.BILLING_CHECKOUT_URL);
    u.searchParams.set('player', auth.uid);
    return json(200, { url: u.toString() });
  }
  if (route === 'billing/webhook' && request.method === 'POST') {
    if (!billingConfigured(env)) return fail(503, 'billing-not-configured', 'Billing is not configured.');
    if (!redis) return fail(503, 'not-configured', 'No database is connected.');
    const raw = await request.text();
    if (raw.length > 32_768) return fail(413, 'too-large', 'Too large.');
    if (!verifySignature(env.BILLING_WEBHOOK_SECRET, raw, request.headers.get('x-phylingo-signature'))) return fail(401, 'bad-signature', 'Signature check failed.');
    let event;
    try {
      event = JSON.parse(raw);
    } catch {
      return fail(400, 'bad-request', 'The body must be JSON.');
    }
    const uid = event?.data?.player;
    if (typeof event?.id !== 'string' || typeof uid !== 'string' || !/^[0-9a-f]{32}$/.test(uid)) return fail(400, 'bad-event', 'Missing event id or player.');
    const [first] = await redis.pipeline([['SET', eventKey(event.id), String(now), 'NX', 'EX', String(90 * 86_400)]]);
    if (first !== 'OK') return json(200, { ok: true, duplicate: true });
    const [cur] = await redis.pipeline([['GET', entKey(uid)]]);
    const r = applyBillingEvent(cur ? JSON.parse(cur) : null, event);
    if (r.applied) await redis.pipeline([['SET', entKey(uid), JSON.stringify(r.record)]]);
    return json(200, { ok: true, applied: r.applied, why: r.why, plan: effectivePlan(r.record, now) });
  }
  return null;
}
