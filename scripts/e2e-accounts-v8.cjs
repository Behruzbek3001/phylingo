/*
 * v8 accounts: sign up with an email (or username) and a password, sign out, sign in again with the
 * same password, and a wrong password is refused. The API runs in-process with a fake Redis.
 *   npx vite --port 5179   then   node scripts/e2e-accounts-v8.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const BASE = process.argv[2] || 'http://localhost:5179';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};

(async () => {
  const lb = await import(pathToFileURL(path.join(__dirname, '../lib/leaderboard.mjs')).href);
  const { fakeRedis } = await import(pathToFileURL(path.join(__dirname, 'fake-redis.mjs')).href);
  const redis = fakeRedis('e2e-accounts');
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('**/api/**', async (route) => {
    const req = route.request();
    const res = await lb.handle(new Request(req.url(), { method: req.method(), headers: req.headers(), body: req.postData() || undefined }), {}, { redis });
    await route.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body: Buffer.from(await res.arrayBuffer()) });
  });
  await ctx.addInitScript(() => {
    try {
      if (!localStorage.getItem('phylingo:v1')) localStorage.setItem('phylingo:v1', JSON.stringify({ version: 4, onboarded: true, profile: { username: 'Guest', avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-10-01' }, settings: { theme: 'light', language: 'en', narrationMode: 'off' }, xp: 120, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'foundations' }));
    } catch {}
  });
  const errors = [];
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${BASE}/account`);
  await page.getByRole('tab', { name: 'Sign up' }).click();
  const form = page.locator('[data-password-form="signup"]');
  await form.waitFor();
  check('sign-up asks for an email or username, a password and the password again', (await form.locator('input').count()) >= 4);
  await form.getByLabel('Email or username').fill('test.student@example.com');
  await form.getByLabel('Password', { exact: true }).fill('physics2026');
  await form.getByLabel('Repeat the password').fill('physics2025');
  await form.locator('[data-password-submit]').click();
  check('different passwords are caught before sending', /two passwords are different/.test(await form.innerText()));
  await form.getByLabel('Repeat the password').fill('physics2026');
  if (OUT) await page.screenshot({ path: `${OUT}/v8-signup-390.png`, fullPage: true });
  await form.locator('[data-password-submit]').click();
  await page.waitForURL(/\/meet/, { timeout: 10_000 });
  check('a new account goes straight to choosing a username and avatar', true);
  await page.goto(`${BASE}/account`);
  await page.getByText('You are signed in.').waitFor({ timeout: 10_000 });
  check('after sign-up the account is signed in', /PhyLingo account/.test(await page.locator('main').innerText()));
  const xp = await page.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('phylingo:v1:acct:password:')))).xp);
  check('the first sign-up keeps the guest progress', xp === 120, String(xp));
  await page.getByRole('button', { name: /Sign out/ }).click();
  await page.waitForLoadState('load');
  await page.getByRole('tab', { name: 'Sign in' }).waitFor();
  const inForm = page.locator('[data-password-form="signin"]');
  await inForm.getByLabel('Email or username').fill('TEST.student@example.com');
  await inForm.getByLabel('Password', { exact: true }).fill('wrongpass1');
  await inForm.locator('[data-password-submit]').click();
  await inForm.getByText(/do not match/).waitFor();
  check('a wrong password is refused with a clear message', true);
  await inForm.getByLabel('Password', { exact: true }).fill('physics2026');
  await inForm.locator('[data-password-submit]').click();
  await page.waitForURL(/\/meet|\/account/, { timeout: 10_000 });
  await page.waitForTimeout(800);
  check('the same session is back', JSON.parse(await page.evaluate(() => localStorage.getItem('phylingo:session'))).provider === 'password');
  check('signing in again with the same password works (any letter case)', true);
  await browser.close();
  check('no page errors', errors.length === 0, errors.slice(0, 2).join(' | '));
  console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
  process.exit(failed ? 1 : 0);
})();
