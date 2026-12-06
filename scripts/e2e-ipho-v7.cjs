/*
 * v7 IPhO: the official paper beside the workspace, automatic checking of final answers, solutions
 * only after a deliberate action, no self-marking, and the 1967–2026 archive inventory. EN and UZ,
 * desktop and phone.
 *   npx vite --port 5179   then   node scripts/e2e-ipho-v7.cjs [baseUrl] [screenshotDir]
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
  const open = async (lang, width, height) => {
    const ctx = await browser.newContext({ viewport: { width, height } });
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

  console.log('\nT3 Large Hadron Collider, desktop, English');
  {
    const { ctx, page } = await open('en', 1366, 900);
    await page.goto(`${BASE}/practice/olympiad/ipho/ipho2016-t3`);
    await page.locator('[data-paper-viewer]').waitFor();
    const imgs = await page.locator('[data-paper-viewer] img').count();
    check('the official paper (7 pages) is shown beside the workspace', imgs === 7);
    const [viewer, work] = await Promise.all([page.locator('[data-paper-viewer]').boundingBox(), page.locator('.ipho-work').boundingBox()]);
    check('…side by side on a wide screen', viewer && work && viewer.x < work.x && Math.abs(viewer.y - work.y) < 40, `${Math.round(viewer?.x)} / ${Math.round(work?.x)}`);
    check('no self-marking box anywhere', (await page.locator('text=Points after checking').count()) === 0 && (await page.locator('input[type=number]').count()) === 0);
    const a3 = page.locator('[data-part="A.3"]');
    check('the official answer is hidden before an attempt', (await a3.locator('[data-reveal], [data-official]').count()) === 0);
    await a3.locator('input.input').fill('0.0901 T');
    await a3.locator('[data-check-part]').click();
    await a3.locator('[data-verdict]').waitFor();
    check('a wrong final answer (the classical result) is marked wrong', (await a3.getAttribute('data-result')) === 'wrong');
    await a3.locator('input.input').fill('5.50 T');
    await a3.locator('[data-check-part]').click();
    await page.waitForTimeout(200);
    check('the official value with its unit is marked correct', (await a3.getAttribute('data-result')) === 'correct');
    check('…and the official answer still needs a deliberate click', (await a3.locator('[data-official]').count()) === 0 && (await a3.locator('[data-reveal]').count()) === 1);
    await a3.locator('[data-reveal]').click();
    check('Show the official final answer reveals it', /5\.50 T/.test(await a3.locator('[data-official]').innerText()));
    const a1 = page.locator('[data-part="A.1"]');
    await a1.locator('input.input').fill('c*sqrt(1-(m_p c^2/(m_p c^2+V e))^2)');
    await a1.locator('[data-check-part]').click();
    await page.waitForTimeout(200);
    check('an equivalent expression is accepted', (await a1.getAttribute('data-result')) === 'correct');
    const score = await page.locator('[data-ipho-score]').innerText();
    check('the score counts only checked final answers', /1\.7 of 7\.5 points/.test(score), score);
    const a6 = page.locator('[data-part="A.6"]');
    await a6.locator('input.input').fill('218 kg');
    await a6.locator('[data-check-part]').click();
    check('an answer in the wrong unit is not graded and says why', (await a6.locator('[role=alert]').count()) === 1 && (await a6.getAttribute('data-result')) === 'none');
    if (OUT) await page.screenshot({ path: `${OUT}/v7-ipho-t3-1366.png` });
    await ctx.close();
  }

  console.log('\nPhone, Uzbek');
  {
    const { ctx, page } = await open('uz', 390, 844);
    await page.goto(`${BASE}/practice/olympiad/ipho/ipho2016-t1`);
    await page.locator('[data-paper-viewer]').waitFor();
    check('T1 has no official solution: it says so instead of inventing one (Uzbek)', /baholash sxemasini oʻylab topmaydi/.test(await page.locator('[data-ipho-noscheme]').innerText()));
    const sideways = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    check('no sideways scrolling on a phone', !sideways);
    await page.getByRole('button', { name: 'Koʻrsatmalar va maʼlumotlar' }).click();
    check('instructions and data pages on request', (await page.locator('[data-paper-viewer] img').count()) === 3);
    if (OUT) await page.screenshot({ path: `${OUT}/v7-ipho-t1-390-uz.png` });
    await page.goto(`${BASE}/practice/olympiad`);
    await page.locator('[data-ipho-archive]').waitFor();
    const years = await page.locator('[data-archive-year]').count();
    check('the archive lists all 60 years from 1967 to 2026', years === 60, String(years));
    check('2016 is in PhyLingo; 1973 says no IPhO was held', (await page.locator('[data-archive-year="2016"][data-status="in-app"]').count()) === 1 && (await page.locator('[data-archive-year="1973"][data-status="not-held"]').count()) === 1);
    check('linked PDFs say they are Japanese translations', /Yaponcha/.test(await page.locator('[data-archive-year="2019"]').innerText()));
    if (OUT) await page.screenshot({ path: `${OUT}/v7-ipho-archive-390-uz.png`, fullPage: true });
    await ctx.close();
  }

  await browser.close();
  check('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
  process.exit(failed ? 1 : 0);
})();
