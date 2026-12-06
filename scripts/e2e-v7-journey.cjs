/*
 * v7 journey checks that need no second account:
 *   - signed out, My reports → Sign in → (signing in reloads /account?next=…) → back on My reports;
 *   - a hostile next= never leaves PhyLingo;
 *   - on a 360 px phone all seven courses are visible on Home without sideways scrolling.
 *   npx vite --port 5179   then   node scripts/e2e-v7-journey.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'http://localhost:5179';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};

const SEED = (lang) => JSON.stringify({ version: 4, onboarded: true, profile: { username: 'Ada', avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-10-01' }, settings: { theme: 'light', language: lang, narrationMode: 'off', timezone: 'Asia/Tashkent' }, xp: 0, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'foundations' });

(async () => {
  const browser = await chromium.launch();
  const errors = [];

  console.log('\nSign-in keeps the destination');
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route('**/api/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: '{"error":{"code":"offline"}}' }));
    await ctx.addInitScript((seed) => {
      try {
        if (!localStorage.getItem('phylingo:v1')) localStorage.setItem('phylingo:v1', seed);
      } catch {}
    }, SEED('en'));
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`${BASE}/help/reports`);
    const signIn = page.getByRole('link', { name: 'Sign in' }).last();
    await signIn.waitFor();
    check('My reports asks to sign in with a link that remembers My reports', /\/account\?next=%2Fhelp%2Freports$/.test(await signIn.getAttribute('href')));
    await signIn.click();
    await page.waitForURL(/\/account\?next=/);
    check('the account page says where it will return to', /go straight back to My reports/.test(await page.locator('[data-signin-next]').innerText()));
    if (OUT) await page.screenshot({ path: `${OUT}/v7-signin-next-390.png`, fullPage: true });
    // Signing in stores the session and reloads the same URL (what actions.signIn does).
    await page.evaluate(() => {
      localStorage.setItem('phylingo:session', JSON.stringify({ provider: 'google', sub: 'g-test', name: 'Test Student', signedInAt: new Date().toISOString(), epoch: 2 }));
      // A first sign-in keeps the guest's progress (actions.signIn copies it to the account).
      localStorage.setItem('phylingo:v1:acct:google:g-test', localStorage.getItem('phylingo:v1'));
      location.reload();
    });
    await page.waitForURL(/\/help\/reports$/, { timeout: 10_000 }).catch(() => {});
    check('after signing in the student lands on My reports', /\/help\/reports$/.test(page.url()), page.url());
    await page.goto(`${BASE}/account?next=${encodeURIComponent('//evil.example/x')}`);
    await page.waitForTimeout(400);
    check('a next= pointing at another site is ignored', new URL(page.url()).host === new URL(BASE).host && /\/account/.test(page.url()), page.url());
    await ctx.close();
  }

  console.log('\nAll seven courses on a phone');
  for (const lang of ['en', 'uz']) {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 780 } });
    await ctx.route('**/api/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: '{}' }));
    await ctx.addInitScript((seed) => {
      try {
        if (!localStorage.getItem('phylingo:v1')) localStorage.setItem('phylingo:v1', seed);
      } catch {}
    }, SEED(lang));
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`${BASE}/`);
    await page.locator('.course-tab').first().waitFor();
    const tabs = await page.locator('.course-tab').evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, w: r.width }; }));
    const sideways = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    check(`${lang}: all seven course buttons are on screen at 360 px`, tabs.length === 7 && tabs.every((t) => t.l >= 0 && t.r <= 360 && t.w > 100), JSON.stringify(tabs.map((t) => Math.round(t.r))));
    check(`${lang}: no sideways scrolling`, !sideways);
    if (OUT) await page.screenshot({ path: `${OUT}/v7-courses-360-${lang}.png` });
    await ctx.close();
  }

  await browser.close();
  check('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
  process.exit(failed ? 1 : 0);
})();
