/*
 * The screenshot regressions in a real browser: streak and hearts panels fully on screen, the
 * lesson-complete title on its own row, header controls inside the header — at 320 px, 375 px,
 * tablet and desktop, at 80% and 200% zoom, in English and Uzbek.
 *   npm run dev   then   node scripts/e2e-layout.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const { answerCurrent } = require('./e2e-helpers.cjs');
const BASE = process.argv[2] || 'http://localhost:5173';
const OUT = process.argv[3] || null;
const seed = (lang) => ({ version: 1, onboarded: true, profile: { username: 'Ada', avatarGlyph: 'Ω', avatarColor: '#2563eb', joinedAt: '2026-10-01' }, settings: { theme: 'light', dailyGoal: 20, sound: false, reducedMotion: true, autoHints: false, language: lang }, xp: 0, weeklyXp: 0, weekId: '2026-11-02', league: 1, leagueHistory: [], streak: { current: 3, longest: 3, lastActiveDate: null }, hearts: { current: 3, lastRegenAt: Date.now() }, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'foundations', practiceSessions: 0, perfectLessons: 0, mistakesResolved: 0 });
// [label, css width, css height, zoom]: zoom is emulated as a smaller CSS viewport with a higher pixel ratio.
const SIZES = [['320', 320, 640, 1], ['375', 375, 740, 1], ['tablet', 820, 1100, 1], ['desktop', 1280, 800, 1], ['zoom80', 1600, 1000, 0.8], ['zoom200', 640, 400, 2]];
const fails = [];
(async () => {
  const b = await chromium.launch();
  for (const lang of ['en', 'uz']) for (const [label, w, h, z] of SIZES) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: z === 0.8 ? 1 : z });
    await ctx.addInitScript((d) => { if (!localStorage.getItem('phylingo:v1')) localStorage.setItem('phylingo:v1', JSON.stringify(d)); }, seed(lang));
    const p = await ctx.newPage();
    await p.goto(BASE + '/');
    await p.waitForSelector('.stat-pill.streak', { timeout: 15000 });
    await p.waitForTimeout(300);
    // Every header control is fully inside the header.
    const outside = await p.evaluate(() => [...document.querySelectorAll('.topnav button, .topnav a')].filter((e) => e.offsetParent).filter((e) => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 0.5 || r.left < -0.5; }).map((e) => e.getAttribute('aria-label') || e.textContent.trim()));
    if (outside.length) fails.push(`${lang} ${label}: header controls cut off: ${outside.join(', ')}`);
    for (const kind of ['streak', 'hearts']) {
      await p.locator(`.stat-pill.${kind}`).first().click();
      const m = p.locator('.modal');
      await m.waitFor();
      await p.waitForTimeout(350);
      const box = await m.boundingBox();
      const close = await p.locator('.modal-close').boundingBox();
      const inView = box.y >= 0 && box.x >= 0 && box.x + box.width <= w + 1 && box.y < h && close && close.y >= 0 && close.y + close.height <= h && close.width >= 44;
      if (!inView) fails.push(`${lang} ${label} ${kind}: ${JSON.stringify(box)} close ${JSON.stringify(close)}`);
      if (OUT) await p.screenshot({ path: `${OUT}/dlg-${kind}-${label}-${lang}.png` });
      await p.keyboard.press('Escape');
      await m.waitFor({ state: 'detached' });
    }
    // Finish "What is physics?" so the completion screen offers the long-named next lesson.
    if (['320', '375', 'desktop', 'zoom200'].includes(label)) {
      await p.goto(BASE + '/lesson/f-intro');
      await p.locator('[data-opening-start]').click(); // v7: every lesson opens with its picture and prediction
      await p.waitForSelector('.lesson-shell');
      await p.waitForFunction(() => window.__phylingo);
      // Questions are answered in English (the answer hooks match English prompts); for Uzbek the
      // language is switched on the last step and the saved place is resumed after a reload.
      if (lang === 'uz') await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('phylingo:v1')); s.settings.language = 'en'; localStorage.setItem('phylingo:v1', JSON.stringify(s)); });
      if (lang === 'uz') await p.reload(), await p.locator('[data-opening-start]').click(), await p.waitForSelector('.lesson-shell'), await p.waitForFunction(() => window.__phylingo);
      for (let i = 0; i < 80 && !(await p.locator('.completion').count()); i++) {
        const btn = p.locator('.footer-btn');
        if (!(await btn.count())) { await p.waitForTimeout(200); continue; }
        const label = (await btn.textContent()).trim();
        if (lang === 'uz' && /Finish/.test(label)) {
          await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('phylingo:v1')); s.settings.language = 'uz'; localStorage.setItem('phylingo:v1', JSON.stringify(s)); });
          await p.reload();
          await p.locator('[data-opening-start]').click(); // the opening offers "Resume at step n of m"
          await p.waitForSelector('.footer-btn');
          await p.locator('.footer-btn').click();
          break;
        }
        if ((await p.locator('.question-prompt').count()) && !(await p.locator('.feedback').count())) { await answerCurrent(p, true); continue; }
        await btn.click();
        await p.waitForTimeout(60);
      }
      await p.waitForSelector('.completion-next-title', { timeout: 8000 }).catch(() => fails.push(`${lang} ${label}: no next-lesson title`));
      await p.waitForTimeout(400);
      const t = await p.locator('.completion-next-title').boundingBox();
      const btns = await p.locator('.completion-actions .btn').evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { y: r.y, h: r.height, x: r.x, w: r.width, clipped: e.scrollWidth > e.clientWidth + 1 }; }));
      if (t && btns.some((bb) => bb.y < t.y + t.height)) fails.push(`${lang} ${label}: title overlaps a button`);
      if (btns.some((bb) => bb.clipped || bb.x + bb.w > w + 1)) fails.push(`${lang} ${label}: button text clipped ${JSON.stringify(btns)}`);
      const sideways = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      if (sideways) fails.push(`${lang} ${label}: page scrolls sideways on completion`);
      if (OUT) await p.screenshot({ path: `${OUT}/complete-${label}-${lang}.png`, fullPage: true });
    }
    await ctx.close();
  }
  console.log(fails.length ? 'FAILS\n' + fails.join('\n') : 'all layout checks passed');
  await b.close();
  process.exit(0);
})().catch((e) => { console.log('ERR', e.message); process.exit(1); });
