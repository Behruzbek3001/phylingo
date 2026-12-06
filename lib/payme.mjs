/**
 * v9: Payme (Paycom) — payment by Humo, Uzcard and Visa/Mastercard issued in Uzbekistan.
 *
 * How it works
 *   1. The student presses Choose. POST /api/checkout creates an order (student, plan, amount) and
 *      answers with a Payme checkout link: https://checkout.paycom.uz/<base64 of
 *      "m=<merchant id>;ac.order_id=<order>;a=<amount in tiyin>;c=<return url>;l=<language>">
 *      (checkout.test.paycom.uz while PAYME_TEST=1).
 *   2. The student pays on Payme's page; PhyLingo never sees the card.
 *   3. Payme calls POST /api/payme (JSON-RPC 2.0, Merchant API) to check the order, create the
 *      transaction and perform it. On PerformTransaction the plan is switched on for 30 days
 *      (paying again extends it). A payment Payme cancels after it was performed takes those days
 *      back. Payme payments are one month at a time: nothing renews automatically.
 *
 * Settings (Vercel → Environment Variables, never in the code)
 *   PAYME_MERCHANT_ID   the cashbox (kassa) id from the Payme business cabinet
 *   PAYME_KEY           the cashbox key (the test key while testing); Payme sends it as
 *                       Authorization: Basic base64("Paycom:<key>")
 *   PAYME_PRICE_PLUS    monthly price of Orbit · Explorer in so'm, e.g. 59000
 *   PAYME_PRICE_PRO     monthly price of Pulsar · Scholar in so'm, e.g. 99000
 *   PAYME_TEST          "1" to use Payme's test checkout (checkout.test.paycom.uz)
 * In the cabinet the cashbox's endpoint is https://<site>/api/payme and its account field is "order_id".
 */
import { timingSafeEqual } from 'node:crypto';

export const paymeConfigured = (env) => !!(env.PAYME_MERCHANT_ID && env.PAYME_KEY && Number(env.PAYME_PRICE_PLUS) > 0 && Number(env.PAYME_PRICE_PRO) > 0);
const PERIOD_MS = 30 * 86_400_000;
/** Payme cancels a transaction that was created but not performed within 12 hours. */
export const PAYME_TIMEOUT_MS = 43_200_000;

const K = {
  order: (id) => `payme:order:${id}`,
  tx: (id) => `payme:tx:${id}`,
  byTime: 'payme:tx-by-time',
  ent: (uid) => `ent:${uid}`,
};

const msg = (en, ru, uz) => ({ en, ru, uz });
const ERR = {
  auth: [-32504, msg('Not authorised.', 'Недостаточно привилегий для выполнения метода.', 'Ruxsat yoʻq.')],
  parse: [-32700, msg('Could not read the request.', 'Ошибка разбора JSON.', 'Soʻrovni oʻqib boʻlmadi.')],
  request: [-32600, msg('Invalid request.', 'Неверный запрос.', 'Notoʻgʻri soʻrov.')],
  method: [-32601, msg('Unknown method.', 'Метод не найден.', 'Nomaʼlum metod.')],
  system: [-32400, msg('System error.', 'Системная ошибка.', 'Tizim xatosi.')],
  amount: [-31001, msg('Wrong amount.', 'Неверная сумма.', 'Notoʻgʻri summa.')],
  notFound: [-31003, msg('Transaction not found.', 'Транзакция не найдена.', 'Tranzaksiya topilmadi.')],
  cannotCancel: [-31007, msg('The order is complete and cannot be cancelled.', 'Заказ выполнен. Невозможно отменить транзакцию.', 'Buyurtma bajarilgan, bekor qilib boʻlmaydi.')],
  cannotPerform: [-31008, msg('This transaction cannot be performed.', 'Невозможно выполнить операцию.', 'Bu amalni bajarib boʻlmaydi.')],
  order: [-31050, msg('Order not found.', 'Заказ не найден.', 'Buyurtma topilmadi.')],
  busy: [-31051, msg('This order is already being paid or is paid.', 'Заказ уже оплачивается или оплачен.', 'Bu buyurtma allaqachon toʻlanmoqda yoki toʻlangan.')],
};

const rpc = (id, result) => new Response(JSON.stringify({ jsonrpc: '2.0', id, result }), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
const rpcErr = (id, [code, message], data) => new Response(JSON.stringify({ jsonrpc: '2.0', id, error: { code, message, ...(data ? { data } : {}) } }), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

/** Payme authenticates with Basic "Paycom:<key>". */
export function paymeAuthorised(env, header) {
  const m = /^Basic\s+([A-Za-z0-9+/=]+)$/.exec(header || '');
  if (!m) return false;
  const want = Buffer.from(`Paycom:${String(env.PAYME_KEY).trim()}`);
  const got = Buffer.from(Buffer.from(m[1], 'base64').toString('utf8'));
  return got.length === want.length && timingSafeEqual(got, want);
}

export const paymePriceSum = (env, plan) => Math.round(Number(plan === 'plus' ? env.PAYME_PRICE_PLUS : plan === 'pro' ? env.PAYME_PRICE_PRO : 0));
/** "59 000 so'm" */
export const formatSum = (sum) => `${String(sum).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} soʻm`;
export const paymePrices = (env) => (paymeConfigured(env) ? { plus: { monthly: formatSum(paymePriceSum(env, 'plus')) }, pro: { monthly: formatSum(paymePriceSum(env, 'pro')) } } : null);

/** Creates an order for a student and returns Payme's checkout link. */
export async function paymeCheckout(env, redis, uid, plan, origin, lang, now) {
  const amount = paymePriceSum(env, plan) * 100; // tiyin
  const id = `${now}${Math.floor(Math.random() * 900 + 100)}`;
  await redis.pipeline([['SET', K.order(id), JSON.stringify({ id, uid, plan, amount, state: 'new', createdAt: now })], ['EXPIRE', K.order(id), String(400 * 86_400)]]);
  const back = `${origin}/plans?checkout=payme`;
  const params = `m=${env.PAYME_MERCHANT_ID.trim()};ac.order_id=${id};a=${amount};c=${back};l=${lang === 'uz' ? 'uz' : lang === 'ru' ? 'ru' : 'en'}`;
  const host = env.PAYME_TEST === '1' ? 'https://checkout.test.paycom.uz' : 'https://checkout.paycom.uz';
  return { url: `${host}/${Buffer.from(params).toString('base64')}`, order: id };
}

const readJson = async (redis, key) => {
  const [raw] = await redis.pipeline([['GET', key]]);
  return raw ? JSON.parse(raw) : null;
};
const save = (key, v) => ['SET', key, JSON.stringify(v)];

/** The order named in params.account, and whether Payme may pay it now. */
async function checkOrder(redis, params) {
  const orderId = String(params?.account?.order_id ?? '');
  const order = /^\d{6,24}$/.test(orderId) ? await readJson(redis, K.order(orderId)) : null;
  if (!order) return { error: ERR.order, data: 'order_id' };
  if (Number(params.amount) !== order.amount) return { error: ERR.amount };
  return { order };
}

const txResult = (t) => ({ create_time: t.create_time, perform_time: t.perform_time, cancel_time: t.cancel_time, transaction: t.transaction, state: t.state, reason: t.reason });

/** Switches the plan on (or extends it) for 30 days; returns what to restore if the payment is cancelled. */
async function grant(redis, order, now) {
  const cur = await readJson(redis, K.ent(order.uid));
  const stillPaid = cur && cur.status === 'active' && Number(cur.periodEnd) > now;
  const from = stillPaid && cur.plan === order.plan ? Number(cur.periodEnd) : now;
  const record = { plan: order.plan, status: 'active', periodEnd: from + PERIOD_MS, updatedAt: now, provider: 'payme', lastEvent: `payme:${order.id}` };
  await redis.pipeline([save(K.ent(order.uid), record)]);
  return cur;
}

/**
 * POST /api/payme — the Payme Merchant API (JSON-RPC 2.0). Always HTTP 200; errors in the body.
 */
export async function handlePayme(request, env, redis, now) {
  let body;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return rpcErr(null, ERR.parse);
  }
  const id = body?.id ?? null;
  if (!paymeAuthorised(env, request.headers.get('authorization'))) return rpcErr(id, ERR.auth);
  if (!body || typeof body.method !== 'string' || typeof body.params !== 'object') return rpcErr(id, ERR.request);
  if (!redis) return rpcErr(id, ERR.system);
  const p = body.params;
  try {
    switch (body.method) {
      case 'CheckPerformTransaction': {
        const c = await checkOrder(redis, p);
        if (c.error) return rpcErr(id, c.error, c.data);
        if (c.order.state !== 'new') return rpcErr(id, ERR.busy, 'order_id');
        return rpc(id, { allow: true });
      }
      case 'CreateTransaction': {
        const existing = await readJson(redis, K.tx(String(p.id)));
        if (existing) {
          if (existing.state !== 1) return rpcErr(id, ERR.cannotPerform);
          if (now - existing.time > PAYME_TIMEOUT_MS) {
            await cancelTx(redis, existing, 4, now);
            return rpcErr(id, ERR.cannotPerform);
          }
          return rpc(id, { create_time: existing.create_time, transaction: existing.transaction, state: existing.state });
        }
        const c = await checkOrder(redis, p);
        if (c.error) return rpcErr(id, c.error, c.data);
        // One order, one transaction: another active one means it is already being paid.
        if (c.order.state !== 'new') return rpcErr(id, ERR.busy, 'order_id');
        if (now - Number(p.time) > PAYME_TIMEOUT_MS) return rpcErr(id, ERR.cannotPerform);
        const t = { id: String(p.id), time: Number(p.time), amount: Number(p.amount), account: p.account, order: c.order.id, create_time: now, perform_time: 0, cancel_time: 0, transaction: c.order.id, state: 1, reason: null };
        await redis.pipeline([save(K.tx(t.id), t), save(K.order(c.order.id), { ...c.order, state: 'paying', tx: t.id }), ['ZADD', K.byTime, String(t.time), t.id]]);
        return rpc(id, { create_time: t.create_time, transaction: t.transaction, state: t.state });
      }
      case 'PerformTransaction': {
        const t = await readJson(redis, K.tx(String(p.id)));
        if (!t) return rpcErr(id, ERR.notFound);
        if (t.state === 2) return rpc(id, { transaction: t.transaction, perform_time: t.perform_time, state: 2 });
        if (t.state !== 1) return rpcErr(id, ERR.cannotPerform);
        if (now - t.time > PAYME_TIMEOUT_MS) {
          await cancelTx(redis, t, 4, now);
          return rpcErr(id, ERR.cannotPerform);
        }
        const order = await readJson(redis, K.order(t.order));
        const before = await grant(redis, order, now);
        const done = { ...t, state: 2, perform_time: now };
        await redis.pipeline([save(K.tx(t.id), done), save(K.order(order.id), { ...order, state: 'paid', paidAt: now, before })]);
        return rpc(id, { transaction: done.transaction, perform_time: done.perform_time, state: 2 });
      }
      case 'CancelTransaction': {
        const t = await readJson(redis, K.tx(String(p.id)));
        if (!t) return rpcErr(id, ERR.notFound);
        if (t.state < 0) return rpc(id, { transaction: t.transaction, cancel_time: t.cancel_time, state: t.state });
        const done = await cancelTx(redis, t, Number(p.reason) || null, now);
        return rpc(id, { transaction: done.transaction, cancel_time: done.cancel_time, state: done.state });
      }
      case 'CheckTransaction': {
        const t = await readJson(redis, K.tx(String(p.id)));
        if (!t) return rpcErr(id, ERR.notFound);
        return rpc(id, txResult(t));
      }
      case 'GetStatement': {
        const [ids] = await redis.pipeline([['ZRANGEBYSCORE', K.byTime, String(Number(p.from) || 0), String(Number(p.to) || now)]]);
        const rows = ids?.length ? await redis.pipeline(ids.map((x) => ['GET', K.tx(x)])) : [];
        const transactions = rows.filter(Boolean).map((r) => {
          const t = JSON.parse(r);
          return { id: t.id, time: t.time, amount: t.amount, account: t.account, ...txResult(t), receivers: null };
        });
        return rpc(id, { transactions });
      }
      case 'ChangePassword':
        // The key lives in Vercel's settings; it cannot be changed from Payme's side.
        return rpcErr(id, ERR.auth);
      default:
        return rpcErr(id, ERR.method);
    }
  } catch {
    return rpcErr(id, ERR.system);
  }
}

/** Cancels a transaction: state 1 → -1 (the order can be paid again), state 2 → -2 (the days are taken back). */
async function cancelTx(redis, t, reason, now) {
  const order = await readJson(redis, K.order(t.order));
  const performed = t.state === 2;
  const done = { ...t, state: performed ? -2 : -1, cancel_time: now, reason };
  const cmds = [save(K.tx(t.id), done)];
  if (order) {
    cmds.push(save(K.order(order.id), { ...order, state: performed ? 'refunded' : 'new', tx: null }));
    if (performed) {
      const cur = await readJson(redis, K.ent(order.uid));
      // Restore what the student had before, unless a later payment has changed it since.
      if (cur?.lastEvent === `payme:${order.id}`) {
        const prev = order.before;
        const restored = prev && prev.status === 'active' && Number(prev.periodEnd) > now ? prev : { plan: 'free', status: 'expired', periodEnd: now, updatedAt: now, provider: 'payme' };
        cmds.push(save(K.ent(order.uid), { ...restored, updatedAt: now }));
      } else if (cur && cur.status === 'active') {
        cmds.push(save(K.ent(order.uid), { ...cur, periodEnd: Math.max(now, Number(cur.periodEnd) - PERIOD_MS), updatedAt: now }));
      }
    }
  }
  await redis.pipeline(cmds);
  return done;
}

/** For the admin Payments card: which Payme settings are set (never their values). */
export function paymeCheck(env) {
  const vars = [
    { name: 'PAYME_MERCHANT_ID', status: !env.PAYME_MERCHANT_ID ? 'missing' : /^[a-f0-9]{24}$/i.test(env.PAYME_MERCHANT_ID.trim()) ? 'ok' : 'does not look like a Payme cashbox id (24 letters and digits)' },
    { name: 'PAYME_KEY', status: env.PAYME_KEY ? 'ok' : 'missing' },
    { name: 'PAYME_PRICE_PLUS', status: Number(env.PAYME_PRICE_PLUS) > 0 ? 'ok' : env.PAYME_PRICE_PLUS ? 'must be a number of soʻm, e.g. 59000' : 'missing' },
    { name: 'PAYME_PRICE_PRO', status: Number(env.PAYME_PRICE_PRO) > 0 ? 'ok' : env.PAYME_PRICE_PRO ? 'must be a number of soʻm, e.g. 99000' : 'missing' },
  ];
  return {
    configured: paymeConfigured(env),
    mode: env.PAYME_TEST === '1' ? 'test' : 'live',
    vars,
    prices: paymePrices(env),
    endpoint: `${(env.PUBLIC_ORIGIN || 'https://phylingo.vercel.app').replace(/\/$/, '')}/api/payme`,
  };
}
