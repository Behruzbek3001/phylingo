/*
 * The live leaderboards in a real browser. The dev server has no /api, so this test answers /api
 * requests with the real server code (lib/leaderboard.mjs) running here against an in-memory database.
 * Google sign-in cannot be automated, so signed-in learners are created by writing a session and a
 * server-signed leaderboard token into the browser, as a successful sign-in would.
 *   npm run dev   then   node scripts/e2e-live.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const crypto = require('crypto');
const path = require('path');
const { pathToFileURL } = require('url');

const BASE = process.argv[2] || 'http://localhost:5173';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};

(async () => {
  const lb = await import(pathToFileURL(path.join(__dirname, '../lib/leaderboard.mjs')).href);
  const { fakeRedis } = await import(pathToFileURL(path.join(__dirname, 'fake-redis.mjs')).href);
  const redis = fakeRedis('e2e-redis-token');
  const secret = crypto.createHash('sha256').update(`phylingo-session:${redis.token}`).digest('hex');
  const env = { VITE_GOOGLE_CLIENT_ID: 'e2e-client' };
  const now = Date.now();
  const iso = (t) => new Date(t).toISOString();
  const post = (uid, events, name, glyph, color, at = now) =>
    lb.handle(new Request('https://x/api?route=xp', { method: 'POST', headers: { Authorization: `Bearer ${lb.signSession(secret, uid, at)}` }, body: JSON.stringify({ events, name, glyph, color }) }), env, { redis, now: () => at });

  // Last week's winner, so there is a finished period with a certificate.
  const lastWeek = now - 7 * 86_400_000;
  await post('p-old', [{ id: 'old1', amount: 90, source: 'lesson', at: iso(lastWeek) }], 'Oydin', 'φ', '#16a34a', lastWeek);
  // Two learners already on this week's boards, posted through the real handler.
  await post('p-ali', [{ id: 'a1', amount: 100, source: 'lesson', at: iso(now) }, { id: 'a2', amount: 80, source: 'course-final', at: iso(now) }], 'Ali', 'Ω', '#2563eb');
  await post('p-bek', [{ id: 'b1', amount: 60, source: 'lesson', at: iso(now) }], 'Bek', 'π', '#ea580c');
  // v5: signed-in students without a username and avatar are asked for them first. The students in
  // this test already chose theirs, so they go straight to the leaderboard.
  const ensureProfile = (uid, username) =>
    lb.handle(new Request('https://x/api?route=profile', { method: 'POST', headers: { Authorization: `Bearer ${lb.signSession(secret, uid, now)}` }, body: JSON.stringify({ username, avatarId: 'piko-happy' }) }), env, { redis, now: () => now });
  for (const [uid, name] of [['p-zara', 'Zara'], ['p-yusuf', 'Yusuf'], ['p-nodira', 'Nodira'], ['p-guest', 'Guesty']]) await ensureProfile(uid, name);

  const browser = await chromium.launch();
  const errors = [];
  const ctxFor = async (seed) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => { try { localStorage.setItem('phylingo:test-daily-limit', '99'); } catch {} }); // many lessons in one sitting (dev builds only)
    await ctx.route('**/api/**', async (route) => {
      const req = route.request();
      const res = await lb.handle(new Request(req.url(), { method: req.method(), headers: req.headers(), body: req.postData() || undefined }), env, { redis });
      await route.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body: await res.text() });
    });
    await ctx.addInitScript((s) => {
      for (const [k, v] of Object.entries(s)) if (!localStorage.getItem(k)) localStorage.setItem(k, v);
    }, seed);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && !/favicon|fonts\.g|accounts\.google/.test(m.text()) && errors.push(`console: ${m.text().slice(0, 160)}`));
    return { ctx, page };
  };
  const progress = (name, xpLog = []) => JSON.stringify({ version: 3, onboarded: true, profile: { username: name, avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-10-01' }, settings: { theme: 'light', dailyGoal: 20 }, xp: 500, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'foundations', xpLog });
  const rowsOf = (page) => page.locator('[data-live="ready"] .board-row').allInnerTexts();

  // ── A guest watches ──
  console.log('\nGuest');
  {
    const { ctx, page } = await ctxFor({ 'phylingo:v1': progress('Guest Gia') });
    await page.goto(BASE + '/compete');
    await page.waitForSelector('[data-live="ready"] .board-row');
    const rows = await rowsOf(page);
    check('the weekly board shows real entries in order', rows.length === 2 && /Ali/.test(rows[0]) && /180 XP/.test(rows[0]) && /Bek/.test(rows[1]), rows.join(' | ').replace(/\n/g, ' '));
    check('there is no practice league any more', (await page.locator('[data-view="practice"]').count()) === 0 && (await page.getByText(/Practice league/i).count()) === 0);
    check('the period and its reset time are shown in Tashkent time', /Tashkent time/.test(await page.locator('.period-line').innerText()) && /Resets in/.test(await page.locator('.period-line').innerText()));
    check('a guest is told how to appear, and is not posted', (await page.getByText('Sign in with Google to appear on the leaderboard.').count()) === 1 && !rows.some((r) => /Gia/.test(r)));
    if (OUT) await page.screenshot({ path: `${OUT}/live-guest.png`, fullPage: true });
    await page.locator('[data-tab="month"]').click();
    await page.waitForSelector('[data-board="month"] .board-row');
    // Last week's learner is in this month (and year) unless the month or year changed in between.
    const sameMonth = new Date(lastWeek + 5 * 3_600_000).getUTCMonth() === new Date(now + 5 * 3_600_000).getUTCMonth();
    const month = await rowsOf(page);
    check('the monthly board counts the same XP', /Ali/.test(month[0]) && /180 XP/.test(month[0]) && month.length === (sameMonth ? 3 : 2), month.join(' | ').replace(/\n/g, ' '));
    await page.locator('[data-tab="year"]').click();
    await page.waitForSelector('[data-board="year"] .board-row');
    check('the yearly board too', /180 XP/.test((await rowsOf(page))[0]));
    await page.locator('[data-tab="week"]').click();
    await page.locator('[data-archive] summary').click();
    await page.waitForSelector('.archive-row');
    check('past winners show last week’s top learner', /Oydin/.test(await page.locator('.archive-row').first().innerText()));
    const logoOk = await page.evaluate(() => {
      const img = document.querySelector('header img.brand-mark');
      return !!img && img.complete && img.naturalWidth > 0;
    });
    check('the header logo is Piko and loads', logoOk);
    await ctx.close();
  }

  // ── A signed-in learner who joined: their XP events are sent and counted once ──
  console.log('\nSigned in');
  {
    const uid = 'p-zara';
    const log = [1, 2, 3].map((i) => ({ id: `z${i}`, at: iso(now - i * 60_000), amount: 40, source: 'lesson' }));
    const seed = {
      'phylingo:session': JSON.stringify({ provider: 'google', sub: 'g-zara', name: 'Zarina', signedInAt: new Date().toISOString(), epoch: 2 }),
      'phylingo:v1:acct:google:g-zara': progress('Zara', log),
      'phylingo:live:google:g-zara': JSON.stringify({ token: lb.signSession(secret, uid, now), expiresAt: now + 86_400_000 }),
    };
    const { ctx, page } = await ctxFor(seed);
    await page.goto(BASE + '/compete');
    await page.waitForSelector('.board-row.you');
    const rows = await rowsOf(page);
    check('opening Compete sends my XP events and ranks me', rows.length === 3 && /Zara/.test(rows[1]) && /120 XP/.test(rows[1]), rows.join(' | ').replace(/\n/g, ' '));
    if (OUT) await page.screenshot({ path: `${OUT}/live-joined.png`, fullPage: true });
    await page.reload();
    await page.waitForSelector('.board-row.you');
    check('reloading does not count the same events again', /120 XP/.test(await page.locator('.board-row.you').innerText()));
    await page.locator('.board-how summary').first().click();
    await page.getByRole('button', { name: 'Leave the leaderboard' }).click();
    await page.getByText('You left the leaderboard.', { exact: false }).waitFor();
    await page.waitForFunction(() => document.querySelectorAll('[data-live="ready"] .board-row').length === 2);
    check('leaving removes my entry from the board', !(await rowsOf(page)).some((r) => /Zara/.test(r)));
    await page.getByRole('button', { name: 'Join again' }).click();
    await page.waitForSelector('.board-row.you');
    check('joining again puts me back', (await page.locator('.board-row.you').count()) === 1);
    await page.goto(BASE + '/account');
    check('the account page says I am in the live league', (await page.getAttribute('[data-live-account]', 'data-live-account')) === 'joined');
    await ctx.close();
  }

  // ── Leaderboard certificate: issued by the server, checkable by anyone ──
  console.log('\nCertificates');
  {
    const certs = [...redis.kv.keys()].filter((k) => k.startsWith('lb2:cert:'));
    check('last week’s winner received exactly one weekly certificate', certs.length === 1, certs.join(','));
    const id = certs[0]?.slice('lb2:cert:'.length);
    const { ctx, page } = await ctxFor({ 'phylingo:v1': progress('Visitor') });
    await page.goto(BASE + `/certificates/lb/${id}`);
    await page.waitForSelector('canvas[data-ready="true"]', { timeout: 15000 });
    check('the certificate page checks it with the server and draws it', (await page.locator('[data-lb-cert="ok"]').count()) === 1 && /Checked with the PhyLingo server/.test(await page.locator('.page-header').innerText()));
    if (OUT) await page.screenshot({ path: `${OUT}/live-certificate.png`, fullPage: true });
    const before = errors.length;
    await page.goto(BASE + '/certificates/lb/PLB-W20990101-1-NOPE0000');
    await page.waitForSelector('[data-lb-cert="missing"]');
    // The browser logs the expected 404 of that lookup; it is not an app error.
    errors.splice(before, errors.length - before, ...errors.slice(before).filter((e) => !/404/.test(e)));
    check('an unknown number is reported as not found', true);
    await ctx.close();
  }

  // ── Signed in before the live league existed: no token yet ──
  console.log('\nSigned in without a leaderboard token');
  {
    const { ctx, page } = await ctxFor({
      'phylingo:session': JSON.stringify({ provider: 'google', sub: 'g-old', name: 'Old', signedInAt: new Date().toISOString(), epoch: 2 }),
      'phylingo:v1:acct:google:g-old': progress('Oldie'),
    });
    await page.goto(BASE + '/compete');
    await page.waitForSelector('[data-live="ready"] .board-row');
    check('Compete asks to confirm the Google account once to join', (await page.getByText(/Confirm your Google account once/).count()) === 1 && (await page.locator('.board-row.you').count()) === 0);
    await page.goto(BASE + '/account');
    check('the account page offers to join', (await page.getAttribute('[data-live-account]', 'data-live-account')) === 'not-joined');
    await ctx.close();
  }

  check('no console or page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  await browser.close();
  console.log(failed ? `\n${failed} check(s) failed` : '\nall live-leaderboard checks passed');
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error('E2E aborted:', e.message);
  process.exit(1);
});
