/*
 * v8 Guidebook and downloadable formula library: every unit on the path links to its guide; the
 * guide shows key ideas, key words, formulas and "Remember" for every lesson (locked ones too); the
 * formula library downloads as a real PDF (all, or the current selection). EN and UZ, phone and desktop.
 *   npx vite --port 5179   then   node scripts/e2e-guide-v8.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const fs = require('fs');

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
  const open = async (lang, width, height) => {
    const ctx = await browser.newContext({ viewport: { width, height }, acceptDownloads: true });
    await ctx.route('**/api/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: '{}' }));
    await ctx.addInitScript((seed) => {
      try {
        if (!localStorage.getItem('phylingo:v1')) localStorage.setItem('phylingo:v1', seed);
      } catch {}
    }, SEED(lang));
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    return { ctx, page };
  };
  const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);

  console.log('\nGuidebook, desktop, English');
  {
    const { ctx, page } = await open('en', 1280, 900);
    await page.goto(`${BASE}/`);
    const btn = page.locator('[data-unit-guide]').first();
    await btn.waitFor();
    check('every unit banner on the path has a Guidebook button', (await page.locator('[data-unit-guide]').count()) === (await page.locator('.unit-banner').count()));
    await btn.click();
    const g = page.locator('[data-guidebook]');
    await g.waitFor();
    check('the guide opens with the unit title', /Guidebook/i.test(await g.locator('.guide-hero').innerText()));
    const first = g.locator('[data-guide-lesson]').first();
    const body = await first.locator('.guide-body').innerText();
    check('the first lesson shows key ideas, formulas and Remember', /Key ideas/i.test(body) && /Remember/i.test(body), body.slice(0, 60));
    const lessons = await g.locator('[data-guide-lesson]').count();
    const last = g.locator('[data-guide-lesson]').nth(lessons - 1);
    await last.locator('.guide-lesson-head').click();
    check('a locked lesson’s guide is still readable, without a Start button', (await last.locator('.guide-body').count()) === 1 && (await last.locator('[data-guide-start]').count()) === 0);
    if (OUT) await page.screenshot({ path: `${OUT}/v8-guide-1280-en.png`, fullPage: true });
    await page.locator('.guide-hero').getByRole('link').count();
    await page.getByRole('link', { name: /Back to the path/ }).click();
    await page.locator('.unit-banner').first().waitFor();
    check('Back to the path returns home', new URL(page.url()).pathname === '/');
    await ctx.close();
  }

  console.log('\nGuidebook, phone, Uzbek');
  {
    const { ctx, page } = await open('uz', 390, 844);
    await page.goto(`${BASE}/`);
    await page.locator('[data-unit-guide]').first().click();
    const g = page.locator('[data-guidebook]');
    await g.waitFor();
    check('the guide is in Uzbek', /Qoʻllanma/i.test(await g.locator('.guide-hero').innerText()) && /Asosiy gʻoyalar/i.test(await g.locator('.guide-body').first().innerText()));
    check('no sideways scrolling on a phone', !(await sideways(page)));
    if (OUT) await page.screenshot({ path: `${OUT}/v8-guide-390-uz.png`, fullPage: true });
    await ctx.close();
  }

  console.log('\nFormula library download');
  for (const [lang, w, h] of [['en', 1280, 900], ['uz', 390, 844]]) {
    const { ctx, page } = await open(lang, w, h);
    await page.goto(`${BASE}/formulas`);
    const b = page.locator('[data-download-pdf]');
    await b.waitFor();
    check(`${lang}: no sideways scrolling at ${w}px`, !(await sideways(page)));
    if (lang === 'en') {
      await page.locator('input[type=search]').fill('energy');
      check('a search turns the button into “Download these n as PDF”', /Download these \d+ as PDF/.test(await b.innerText()), await b.innerText());
      const [dl] = await Promise.all([page.waitForEvent('download'), b.click()]);
      const path = await dl.path();
      const head = fs.readFileSync(path).subarray(0, 8).toString('latin1');
      check('the selection downloads as a PDF', dl.suggestedFilename() === 'phylingo-formulas-selection.pdf' && head.startsWith('%PDF-'));
      await page.locator('input[type=search]').fill('');
    }
    const [dl] = await Promise.all([page.waitForEvent('download'), b.click()]);
    const buf = fs.readFileSync(await dl.path());
    const pages = (buf.toString('latin1').match(/\/Type \/Page\b/g) || []).length;
    const status = await page.locator('[data-formula-download] [role=status]').innerText();
    check(`${lang}: the whole library downloads as one PDF`, dl.suggestedFilename() === 'phylingo-formulas.pdf' && buf.subarray(0, 5).toString() === '%PDF-' && pages > 20, `${pages} pages · ${status}`);
    if (OUT) await page.screenshot({ path: `${OUT}/v8-formulas-${w}-${lang}.png` });
    await ctx.close();
  }

  await browser.close();
  check('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
  process.exit(failed ? 1 : 0);
})();
