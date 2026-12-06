/**
 * v11: progress saved on the server for signed-in learners, so it follows the account to another
 * phone or browser and survives clearing site data. Guests keep progress in their browser only.
 *
 *   GET /api/progress                          (Bearer) → { state, updatedAt } (state null if none yet)
 *   PUT /api/progress  { state, base }          (Bearer) → { updatedAt }
 *
 * `base` is the updatedAt the device last saw. If the server copy has moved on since (another
 * device saved), the write is refused with 409 so the device can merge instead of overwriting.
 */
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fail = (status, code, message) => json(status, { error: { code, message } });

/** Largest saved progress, in characters of JSON (Upstash values must stay well under 1 MB). */
export const MAX_PROGRESS = 800_000;
const KEY = (uid) => `pr:${uid}`;
const TTL = String(800 * 86_400);

export async function handleProgressRoute(route, request, { redis, now, auth }) {
  if (route !== 'progress') return null;
  const me = auth()?.uid;
  if (!me) return fail(401, 'sign-in', 'Sign in to save progress to your account.');
  if (request.method === 'GET') {
    const [raw] = await redis.pipeline([['GET', KEY(me)]]);
    if (!raw) return json(200, { state: null, updatedAt: 0 });
    const saved = JSON.parse(raw);
    return json(200, { state: saved.state, updatedAt: saved.updatedAt });
  }
  if (request.method === 'PUT') {
    let body;
    try {
      body = JSON.parse((await request.text()) || '{}');
    } catch {
      return fail(400, 'bad-body', 'The request must be JSON.');
    }
    const state = body?.state;
    if (!state || typeof state !== 'object' || typeof state.xp !== 'number' || typeof state.lessons !== 'object') return fail(400, 'bad-state', 'That is not PhyLingo progress.');
    const text = JSON.stringify(state);
    if (text.length > MAX_PROGRESS) return fail(413, 'too-large', 'Your progress is too large to save to the account.');
    const [raw] = await redis.pipeline([['GET', KEY(me)]]);
    const current = raw ? JSON.parse(raw).updatedAt : 0;
    if (current && Number(body.base) !== current) return json(409, { error: { code: 'conflict', message: 'Another device saved newer progress.' }, updatedAt: current });
    const updatedAt = Math.max(now, current + 1);
    await redis.pipeline([['SET', KEY(me), JSON.stringify({ updatedAt, state }), 'EX', TTL]]);
    return json(200, { updatedAt });
  }
  return fail(405, 'method', 'Use GET or PUT.');
}
