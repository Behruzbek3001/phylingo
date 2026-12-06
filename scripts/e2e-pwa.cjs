/*
 * Offline check for the production build.
 *   npm run build && npm run preview      (in one terminal)
 *   node scripts/e2e-pwa.cjs [baseUrl]    (in another; default http://localhost:4173)
 */
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:4173';
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => { try { localStorage.setItem('phylingo:test-daily-limit', '99'); } catch {} }); // many lessons in one sitting (dev builds only)
  const page = await ctx.newPage();
  await page.goto(BASE + '/');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 });
  const info = await page.evaluate(async () => {
    const keys = (await caches.keys()).filter((k) => k !== 'phylingo-fonts');
    const cached = (await (await caches.open(keys[0])).keys()).map((r) => new URL(r.url).pathname);
    const listed = await (await fetch('./precache.json')).json();
    const manifest = await (await fetch(document.querySelector('link[rel=manifest]').href)).json();
    return { keys, cached, listed, manifest };
  });
  check('one versioned cache exists', info.keys.length === 1 && !info.keys[0].includes('__BUILD__'), info.keys.join(', '));
  check('every built file is precached', info.listed.length === info.cached.length, `${info.cached.length}/${info.listed.length}`);
  check('manifest is installable (name, standalone, 192 + 512 icons)', !!info.manifest.name && info.manifest.display === 'standalone' && ['192x192', '512x512'].every((s) => info.manifest.icons.some((i) => i.sizes === s)));

  await ctx.setOffline(true);
  await page.reload();
  await page.waitForSelector('h1', { timeout: 10000 }).catch(() => {});
  check('app starts with no network', (await page.locator('h1').count()) > 0);
  await page.goto(BASE + '/lab/projectile');
  await page.waitForSelector('h1', { timeout: 10000 }).catch(() => {});
  check('a deep link opens with no network', (await page.locator('h1').count()) > 0);
  const lazy = await page.evaluate(async ([files, base]) => {
    const out = [];
    for (const f of files.filter((x) => x.endsWith('.js'))) out.push(await fetch(new URL(f, base + '/').href).then((r) => r.ok).catch(() => false));
    return out;
  }, [info.listed, BASE]);
  check('every code chunk (lazy routes included) loads with no network', lazy.every(Boolean), `${lazy.filter(Boolean).length}/${lazy.length}`);
  await page.evaluate(() => localStorage.setItem('pwa-probe', '1'));
  await page.reload();
  check('local data survives an offline reload', (await page.evaluate(() => localStorage.getItem('pwa-probe'))) === '1');
  await browser.close();
  console.log(failed ? `\n${failed} check(s) failed` : '\nall offline checks passed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
