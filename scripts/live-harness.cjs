/*
 * Shared set-up for browser tests that need the real server code: an in-memory database, the API
 * answered in-process (lib/leaderboard.mjs + lib/social.mjs), and signed-in test students.
 */
const crypto = require('crypto');
const path = require('path');
const { pathToFileURL } = require('url');

async function liveHarness(browser, { env: extraEnv = {} } = {}) {
  const lb = await import(pathToFileURL(path.join(__dirname, '../lib/leaderboard.mjs')).href);
  const { fakeRedis } = await import(pathToFileURL(path.join(__dirname, 'fake-redis.mjs')).href);
  const redis = fakeRedis('harness-token');
  const secret = crypto.createHash('sha256').update(`phylingo-session:${redis.token}`).digest('hex');
  const env = { VITE_GOOGLE_CLIENT_ID: 'e2e-client', ...extraEnv };
  const clock = { shift: 0 };
  const now = () => Date.now() + clock.shift;
  const api = (method, route, uid, body) =>
    lb
      .handle(new Request(`https://x/api?route=${route}`, { method, headers: { 'Content-Type': 'application/json', ...(uid ? { Authorization: `Bearer ${lb.signSession(secret, uid, now())}` } : {}) }, body: body ? JSON.stringify(body) : undefined }), env, { redis, now })
      .then((r) => r.json());
  const errors = [];
  const progress = (name, extra = {}) => JSON.stringify({ ...extra, version: 4, onboarded: true, profile: { username: name, avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-10-01', ...(extra.profile || {}) }, settings: { theme: 'light', language: 'en', timezone: 'Asia/Tashkent', narrationMode: 'off', ...(extra.settings || {}) }, xp: 0, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'foundations' });
  /** A signed-in student in their own browser context. */
  const student = async (key, uid, name, { viewport = { width: 1280, height: 900 }, extra = {}, unlimited = true } = {}) => {
    const ctx = await browser.newContext({ viewport, permissions: ['clipboard-read', 'clipboard-write'] });
    await ctx.addInitScript((n) => { try { localStorage.setItem('phylingo:test-daily-limit', n); } catch {} }, unlimited ? '99' : '1');
    await ctx.route('**/api/**', async (route) => {
      const req = route.request();
      const res = await lb.handle(new Request(req.url(), { method: req.method(), headers: req.headers(), body: req.postData() || undefined }), env, { redis, now });
      await route.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body: Buffer.from(await res.arrayBuffer()) });
    });
    const seed = {
      'phylingo:session': JSON.stringify({ provider: 'google', sub: key, name, signedInAt: new Date().toISOString(), epoch: 2 }),
      [`phylingo:v1:acct:google:${key}`]: progress(name, extra),
      [`phylingo:live:google:${key}`]: JSON.stringify({ token: lb.signSession(secret, uid, Date.now()), expiresAt: Date.now() + 86_400_000 }),
    };
    await ctx.addInitScript((s) => {
      try {
        for (const [k, v] of Object.entries(s)) if (!localStorage.getItem(k)) localStorage.setItem(k, v);
      } catch {}
    }, seed);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`${name} pageerror: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && !/favicon|fonts\.g|accounts\.google|status of 4\d\d/.test(m.text()) && errors.push(`${name} console: ${m.text().slice(0, 160)}`));
    return { ctx, page, uid };
  };
  return { lb, redis, api, student, errors, clock };
}
module.exports = { liveHarness };
