// The PhyLingo API on Vercel: one function for every /api/* route.
// vercel.json rewrites /api/<route> here as /api?route=<route>.
//   /api/tutor, /api/tutor/health   → the AI tutor (server/handler.mjs), with the plan's daily AI allowance
//   everything else                → live leaderboards and plans (lib/leaderboard.mjs, lib/plans.mjs)
import { createHash } from 'node:crypto';
import { bearer, handle as league, redisFrom, sessionSecret, verifySession } from '../lib/leaderboard.mjs';
import { PLANS, planFor } from '../lib/plans.mjs';
import { TZ_OFFSET_MS } from '../lib/periods.mjs';
import { createTutorHandler } from '../server/handler.mjs';

// Created once per function instance, so the tutor's per-student rate limits persist between requests.
let tutor;
// Used only when no database is connected: allowance counts per function instance.
const memoryCounts = new Map();

function routeOf(request) {
  const url = new URL(request.url);
  return (url.searchParams.get('route') || url.pathname.replace(/^\/api\/?/, '')).replace(/\/+$/, '');
}

/**
 * The daily AI allowance of the learner's plan (lib/plans.json). Only answers the AI actually gave
 * are counted: a failed or unconfigured request costs nothing. Signed-in learners are counted by
 * their pseudonymous player id, guests by a hash of their network address.
 */
export async function withAllowance(request, env, now, forward) {
  const redis = redisFrom(env, fetch);
  const uid = verifySession(sessionSecret(env, redis), bearer(request), now)?.uid;
  const plan = await planFor(uid, redis, now).catch(() => 'free');
  const limit = PLANS[plan]?.aiRequestsPerDay ?? PLANS.free.aiRequestsPerDay;
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  const who = uid ? `u:${uid}` : `ip:${createHash('sha256').update(`phylingo-ai:${ip}`).digest('hex').slice(0, 24)}`;
  const day = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 10);
  const key = `ai:${who}:${day}`;
  let used = 0;
  try {
    used = redis ? Number((await redis.pipeline([['GET', key]]))[0]) || 0 : (memoryCounts.get(key) ?? 0);
  } catch {
    used = memoryCounts.get(key) ?? 0;
  }
  if (used >= limit) {
    const origin = request.headers.get('origin');
    return new Response(JSON.stringify({ error: { code: 'daily-limit', message: 'You have used today’s AI explanations.', plan, limit } }), {
      status: 429,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...(origin ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}) },
    });
  }
  const res = await forward();
  if (res.status === 200) {
    try {
      if (redis) await redis.pipeline([['INCR', key], ['EXPIRE', key, '172800']]);
      else memoryCounts.set(key, used + 1);
    } catch {
      memoryCounts.set(key, used + 1);
    }
    const headers = new Headers(res.headers);
    headers.set('X-AI-Remaining', String(Math.max(0, limit - used - 1)));
    headers.set('X-AI-Plan', plan);
    return new Response(res.body, { status: res.status, headers });
  }
  return res;
}

export default {
  async fetch(request) {
    const route = routeOf(request);
    if (route === 'tutor' || route.startsWith('tutor/')) {
      tutor ??= createTutorHandler(process.env);
      // The tutor handler routes by path: give it /tutor or /tutor/health.
      const url = new URL(request.url);
      url.pathname = `/${route}`;
      url.search = '';
      const hasBody = request.method !== 'GET' && request.method !== 'HEAD';
      const forwarded = new Request(url, { method: request.method, headers: request.headers, body: hasBody ? await request.text() : undefined });
      const clientId = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
      if (route === 'tutor' && request.method === 'POST') return withAllowance(request, process.env, Date.now(), () => tutor(forwarded, { clientId }));
      return tutor(forwarded, { clientId });
    }
    return league(request, process.env);
  },
};
