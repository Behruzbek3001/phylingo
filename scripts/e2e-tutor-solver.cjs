/*
 * The tutor with AI disabled: PhyLingo's own solver answers calculations through the real Tutor
 * page, in English and Uzbek, including a follow-up turn and the scope it supports.
 *   npm run dev   then   node scripts/e2e-tutor-solver.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:5173';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  for (const lang of ['en', 'uz']) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    // No AI: any call to the tutor endpoint fails, as during an outage.
    await ctx.route('**/api/tutor**', (r) => r.abort());
    await ctx.addInitScript((lang) => {
      if (localStorage.getItem('phylingo:v1')) return;
      localStorage.setItem('phylingo:v1', JSON.stringify({ version: 4, onboarded: true, profile: { username: 'Ada', avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-10-01' }, settings: { theme: 'light', language: lang, narrationMode: 'off' }, xp: 0, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'mechanics' }));
    }, lang);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(BASE + '/tutor');
    await page.locator('[data-mode="solve"]').click();
    const ask = async (text) => {
      const n = await page.locator('[data-solver], [data-helper]').count();
      await page.locator('textarea').fill(text);
      await page.locator('button[type="submit"]').click();
      await page.waitForFunction((n) => document.querySelectorAll('[data-solver], [data-helper]').length > n, n);
      return page.locator('[data-solver], [data-helper]').last().innerText();
    };
    console.log(`\nTutor without AI (${lang})`);
    if (lang === 'en') {
      const a = await ask('F=ma m=6kg, a=2');
      check('F=ma m=6kg, a=2 → SI assumption stated and 12 N inline', /Assuming the acceleration is 2 m\/s²/.test(a) && /= 12 N/.test(a) && /direction of the acceleration/.test(a), a.split('\n').slice(1, 4).join(' | '));
      check('labelled as PhyLingo’s solver, not AI', /PhyLingo solver · not AI/.test(a));
      if (OUT) await page.screenshot({ path: `${OUT}/tutor-solver-en.png`, fullPage: true });
      check('m=500 g, a=2 m/s², find F → 0.5 kg and 1 N', /0\.5 kg/.test(await ask('m=500 g, a=2 m/s², find F')) && /= 1 N/.test(page ? await page.locator('[data-solver]').last().innerText() : ''));
      check('F=12 N, m=6 kg, find a → 2 m/s²', /= 2 m\/s²/.test(await ask('F=12 N, m=6 kg, find a')));
      check('m=6 kg, a=2 m/s → asks to check the acceleration unit', /unit of speed/.test(await ask('m=6 kg, a=2 m/s')));
      const hello = await ask('hello');
      check('a greeting gets a greeting, an example and the supported scope', /Hello/.test(hello) && /F = ma/.test(hello));
    } else {
      const q = await ask('m=6 kg, kuchni top');
      check('uz: asks for the acceleration in Uzbek', /tezlanish \(a\) ham kerak/.test(q), q.split('\n')[1]);
      const a = await ask('a = 2 m/s²');
      check('uz: the follow-up completes it: 12 N', /= 12 N/.test(a) && /Siz kuchni topyapsiz/.test(a));
      if (OUT) await page.screenshot({ path: `${OUT}/tutor-solver-uz.png`, fullPage: true });
    }
    await ctx.close();
  }
  console.log(`\n${failed ? `${failed} FAILED` : 'all passed'} · ${errors.length} page errors`);
  await browser.close();
  process.exit(failed || errors.length ? 1 : 0);
})().catch((e) => {
  console.error('ERROR', e);
  process.exit(1);
});
