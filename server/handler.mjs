/**
 * A web-standard (Request → Response) handler for the tutor, so the same code runs in the bundled
 * Node server and on serverless platforms that accept fetch-style handlers.
 *
 *   GET  /health      → { ok, provider, model, configured }
 *   POST /tutor       → { text, mode, model, category?, truncated }
 *   OPTIONS           → CORS preflight
 *
 * Environment (all server-side; nothing here is ever sent to the browser except model/provider names):
 *   ANTHROPIC_API_KEY         provider key (required for answers)
 *   TUTOR_PROVIDER            'anthropic' (default; the only provider implemented)
 *   TUTOR_MODEL               model id (default claude-opus-5-5)
 *   TUTOR_EFFORT              low | medium | high (default medium)
 *   TUTOR_ALLOWED_ORIGINS     comma-separated origins allowed to call the API
 *   TUTOR_RATE_LIMIT          requests per client per window (default 30)
 *   TUTOR_RATE_WINDOW_MS      window length (default 10 minutes)
 *   TUTOR_DAILY_LIMIT         requests per server instance per day (default 2000)
 */
import { createAnthropicProvider, ProviderError } from './providers/anthropic.mjs';
import { ValidationError, buildMessages, parseDiagnosis, systemPrompt, validateRequest } from './tutor-core.mjs';

const MAX_BODY = 32 * 1024;
const DEFAULT_ORIGINS = ['http://localhost:5173', 'http://localhost:4173', 'http://127.0.0.1:5173', 'http://127.0.0.1:4173'];

const PROVIDERS = { anthropic: createAnthropicProvider };

/**
 * @param {Record<string, string | undefined>} env
 * @param {{ provider?: ReturnType<typeof createAnthropicProvider>, now?: () => number }} [deps]
 */
export function createTutorHandler(env = process.env, deps = {}) {
  const providerName = env.TUTOR_PROVIDER || 'anthropic';
  const make = PROVIDERS[providerName];
  if (!deps.provider && !make) throw new Error(`Unknown TUTOR_PROVIDER "${providerName}". Available: ${Object.keys(PROVIDERS).join(', ')}`);
  const provider = deps.provider ?? make(env);
  const now = deps.now ?? Date.now;
  const origins = new Set((env.TUTOR_ALLOWED_ORIGINS ? env.TUTOR_ALLOWED_ORIGINS.split(',') : DEFAULT_ORIGINS).map((o) => o.trim()).filter(Boolean));
  const limit = Number(env.TUTOR_RATE_LIMIT) || 30;
  const windowMs = Number(env.TUTOR_RATE_WINDOW_MS) || 10 * 60_000;
  const dailyLimit = Number(env.TUTOR_DAILY_LIMIT) || 2000;

  // In-memory limits: per server instance. Put a shared store (Redis, KV) behind these for multi-instance deployments.
  const hits = new Map();
  let day = '';
  let dayCount = 0;

  const cors = (origin) =>
    origin && origins.has(origin)
      ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '600', Vary: 'Origin' }
      : { Vary: 'Origin' };
  const json = (status, body, origin, extra = {}) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...cors(origin), ...extra } });
  const fail = (status, code, message, origin, extra) => json(status, { error: { code, message } }, origin, extra);

  function rateLimited(key) {
    const t = now();
    const today = new Date(t).toISOString().slice(0, 10);
    if (today !== day) {
      day = today;
      dayCount = 0;
    }
    if (dayCount >= dailyLimit) return Math.ceil((Date.parse(today) + 86_400_000 - t) / 1000);
    const recent = (hits.get(key) ?? []).filter((x) => t - x < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return Math.ceil((recent[0] + windowMs - t) / 1000);
    }
    recent.push(t);
    hits.set(key, recent);
    dayCount++;
    if (hits.size > 10_000) for (const [k, v] of hits) if (!v.some((x) => t - x < windowMs)) hits.delete(k);
    return 0;
  }

  /**
   * @param {Request} request
   * @param {{ clientId?: string }} [info] a client identifier (the IP) for rate limiting
   */
  return async function handle(request, info = {}) {
    const origin = request.headers.get('origin');
    const path = new URL(request.url).pathname.replace(/\/+$/, '') || '/';
    if (origin && !origins.has(origin)) return fail(403, 'origin-not-allowed', 'This site is not allowed to use the tutor.', null);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });

    if (request.method === 'GET' && (path.endsWith('/health') || path === '/')) {
      return json(200, { ok: true, provider: provider.name, model: provider.model, configured: provider.configured }, origin);
    }
    if (request.method !== 'POST') return fail(405, 'method-not-allowed', 'Use POST.', origin, { Allow: 'GET, POST, OPTIONS' });
    if (!origin && env.TUTOR_ALLOW_NO_ORIGIN !== '1') return fail(403, 'origin-required', 'Requests must come from an allowed web page.', null);
    if (!provider.configured) return fail(503, 'not-configured', 'The tutor has no API key configured on the server.', origin);

    const wait = rateLimited(info.clientId || 'anonymous');
    if (wait) return fail(429, 'rate-limited', 'Too many questions in a short time. Try again shortly.', origin, { 'Retry-After': String(wait) });

    let body;
    try {
      const raw = await request.text();
      if (raw.length > MAX_BODY) return fail(413, 'too-large', 'The request is too large.', origin);
      body = JSON.parse(raw);
    } catch {
      return fail(400, 'bad-request', 'The request body must be JSON.', origin);
    }

    try {
      const req = validateRequest(body);
      const out = await provider.complete({ system: systemPrompt(req), messages: buildMessages(req) });
      const diag = req.mode === 'diagnose' ? parseDiagnosis(out.text) : { category: undefined, text: out.text };
      return json(200, { text: diag.text, mode: req.mode, model: out.model, truncated: out.truncated, ...(req.mode === 'diagnose' ? { category: diag.category } : {}) }, origin);
    } catch (err) {
      if (err instanceof ValidationError) return fail(400, err.code, err.message, origin);
      if (err instanceof ProviderError) return fail(err.status, err.code, err.message, origin, err.retryAfter ? { 'Retry-After': String(err.retryAfter) } : undefined);
      console.error('[tutor] unexpected error', err);
      return fail(500, 'server-error', 'Unexpected tutor server error.', origin);
    }
  };
}
