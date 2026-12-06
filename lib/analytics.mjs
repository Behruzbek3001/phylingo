/**
 * v11: privacy-friendly usage counts, kept on PhyLingo's own server. Only daily totals are stored —
 * no user id, no IP address, no cookie, nothing that identifies a person — so staff can see where
 * learners stop (which screens are used, which levels are started, finished or quit).
 *
 *   POST /api/event          { events: [{ e, k }] }  → { ok }      (anyone; at most 20 events a request)
 *   GET  /api/admin/analytics?days=14  (staff)       → { days: [{ day, counts: { "e|k": n } }] }
 */
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

export const EVENTS = new Set(['view', 'level_start', 'level_done', 'level_quit', 'lesson_done', 'practice_start', 'practice_done', 'signup']);
const KEY_RE = /^[a-z0-9/:_-]{0,60}$/i;
const TZ_OFFSET_MS = 5 * 3_600_000;
const dayOf = (ms) => new Date(ms + TZ_OFFSET_MS).toISOString().slice(0, 10);
const K = (day) => `an:${day}`;
const TTL = String(120 * 86_400);

export async function handleAnalyticsRoute(route, request, { redis, now }) {
  if (route !== 'event' || request.method !== 'POST') return null;
  let body;
  try {
    body = JSON.parse((await request.text()) || '{}');
  } catch {
    return json(400, { error: { code: 'bad-body', message: 'The request must be JSON.' } });
  }
  const events = (Array.isArray(body?.events) ? body.events : []).slice(0, 20).filter((x) => x && EVENTS.has(x.e) && KEY_RE.test(String(x.k ?? '')));
  if (events.length && redis) {
    const day = K(dayOf(now));
    await redis.pipeline([...events.map((x) => ['HINCRBY', day, `${x.e}|${x.k ?? ''}`, '1']), ['EXPIRE', day, TTL]]);
  }
  return json(200, { ok: true, counted: events.length });
}

/** The last `days` days of counts, newest first (for the staff dashboard). */
export async function analyticsDays(redis, now, days = 14) {
  const list = Array.from({ length: Math.min(60, Math.max(1, days)) }, (_, i) => dayOf(now - i * 86_400_000));
  const raw = await redis.pipeline(list.map((d) => ['HGETALL', K(d)]));
  return list.map((day, i) => {
    const r = raw[i];
    const counts = {};
    if (Array.isArray(r)) for (let j = 0; j < r.length; j += 2) counts[r[j]] = Number(r[j + 1]) || 0;
    else if (r && typeof r === 'object') for (const [k, v] of Object.entries(r)) counts[k] = Number(v) || 0;
    return { day, counts };
  });
}
