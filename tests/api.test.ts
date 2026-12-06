import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import http from 'node:http';

/**
 * The Vercel function api/index.js: /api/tutor* goes to the AI tutor, everything else to the live
 * league. The model API is a local stand-in, so no key or network is needed.
 */
let upstream: http.Server;
let api: { fetch: (r: Request) => Promise<Response> };
const ORIGIN = 'https://phylingo.vercel.app';
let lastBody: { model?: string; system?: string } = {};

beforeAll(async () => {
  upstream = http.createServer(async (req, res) => {
    let raw = '';
    for await (const c of req) raw += c;
    lastBody = JSON.parse(raw || '{}');
    if (raw.includes('PLEASE-FAIL')) {
      res.writeHead(400, { 'Content-Type': 'application/json' }).end(JSON.stringify({ type: 'error', error: { type: 'invalid_request_error', message: 'bad' } }));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' }).end(
      JSON.stringify({ id: 'msg', type: 'message', role: 'assistant', model: lastBody.model, content: [{ type: 'text', text: 'A newton is the force that accelerates 1 kg at 1 m/s².' }], stop_reason: 'end_turn', stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } }),
    );
  });
  await new Promise<void>((ok) => upstream.listen(0, ok));
  const port = (upstream.address() as { port: number }).port;
  Object.assign(process.env, { ANTHROPIC_API_KEY: 'test-key-not-real', TUTOR_BASE_URL: `http://127.0.0.1:${port}`, TUTOR_ALLOWED_ORIGINS: ORIGIN });
  delete process.env.KV_REST_API_URL;
  delete process.env.UPSTASH_REDIS_REST_URL;
  // @ts-expect-error plain JS module (the Vercel function)
  api = (await import('../api/index.js')).default;
});
afterAll(() => upstream.close());

const call = (route: string, init: RequestInit = {}) => api.fetch(new Request(`${ORIGIN}/api?route=${route}`, init));

describe('the Vercel API function', () => {
  it('routes tutor health to the tutor and reports it configured', async () => {
    const r = await call('tutor/health', { headers: { Origin: ORIGIN } });
    expect(await r.json()).toMatchObject({ ok: true, provider: 'anthropic', configured: true });
  });
  it('answers a tutor question through the model API', async () => {
    const r = await call('tutor', { method: 'POST', headers: { Origin: ORIGIN, 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'explain', language: 'en', message: 'What is a newton?' }) });
    expect(r.status).toBe(200);
    expect((await r.json()).text).toMatch(/newton/);
    expect(lastBody.system).toMatch(/PhyLingo physics tutor/);
  });
  it('refuses tutor requests from other sites', async () => {
    const r = await call('tutor', { method: 'POST', headers: { Origin: 'https://evil.example', 'Content-Type': 'application/json' }, body: '{}' });
    expect(r.status).toBe(403);
  });
  it('sends everything else to the live leaderboards', async () => {
    const r = await call('health');
    expect(await r.json()).toEqual({ ok: true, storage: false, google: expect.any(Boolean), billing: false });
  });
  it('applies the Free plan’s daily AI allowance, counting only answers the AI actually gave', async () => {
    const ask = (message: string) => call('tutor', { method: 'POST', headers: { Origin: ORIGIN, 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.9' }, body: JSON.stringify({ mode: 'explain', language: 'en', message }) });
    const failed = await ask('PLEASE-FAIL');
    expect(failed.status).not.toBe(200);
    const ok = [await ask('What is mass?'), await ask('What is weight?'), await ask('What is a joule?')];
    expect(ok.map((r) => r.status)).toEqual([200, 200, 200]);
    expect(ok.map((r) => r.headers.get('X-AI-Remaining'))).toEqual(['2', '1', '0']);
    const over = await ask('One more?');
    expect(over.status).toBe(429);
    expect((await over.json()).error).toMatchObject({ code: 'daily-limit', plan: 'free', limit: 3 });
  });
});
