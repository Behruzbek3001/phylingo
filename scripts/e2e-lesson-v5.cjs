/*
 * The v5 benchmark lesson (Distance and Displacement) played through in English and in Uzbek:
 * opening question, number-line card, worked example with typeset formulas, a wrong answer (+40 m)
 * with its specific clue and a second try, the draggable mini-lab, the recap with tomorrow's
 * question, and the daily goal on Home.
 *   npm run dev   then   node scripts/e2e-lesson-v5.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const { answerCurrent } = require('./e2e-helpers.cjs');

const BASE = process.argv[2] || 'http://localhost:5173';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};

const TEXT = {
  en: { hook: /15 metres east/, clue: /The size, 40 m, is right/, second: /Right on the second try/, teaser: /travel 100 metres/, sub: 'final', goal: /1 of 1 lesson/ },
  uz: { hook: /15 metr sharqda/, clue: /Kattaligi — 40 m — toʻgʻri/, second: /Ikkinchi urinishda toʻgʻri/, teaser: /100 metr yurib/, sub: 'oxirgi', goal: /1 tadan 1 dars/ },
};

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  for (const lang of ['en', 'uz']) {
    const L = TEXT[lang];
    console.log(`\nDisplacement lesson (${lang})`);
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    await ctx.addInitScript((lang) => {
      if (localStorage.getItem('phylingo:v1')) return;
      localStorage.setItem('phylingo:v1', JSON.stringify({ version: 4, onboarded: true, profile: { username: 'Ada', avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-10-01' }, settings: { theme: 'light', language: lang, narrationMode: 'off', timezone: 'Asia/Tashkent' }, xp: 0, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'mechanics', unlocked: ['m-displacement'] }));
    }, lang);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`${lang}: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && !/favicon|fonts\.g|\/api\//.test(m.text()) && errors.push(`${lang} console: ${m.text().slice(0, 140)}`));
    await page.goto(BASE + '/lesson/m-displacement');
    await page.locator('[data-opening-start]').click(); // v7: every lesson opens with its picture and prediction
    await page.waitForSelector('.lesson-hook');
    check('opens with the mystery question', L.hook.test(await page.locator('.lesson-hook').innerText()));
    const next = async () => {
      await page.locator('.footer-btn').click();
      await page.waitForTimeout(520);
    };
    let sawWorked = false;
    let sawNumberLine = false;
    let sawCalc = false;
    for (let guard = 0; guard < 60; guard++) {
      if (await page.locator('.completion').count()) break;
      if (await page.locator('.worked-steps').count()) {
        sawWorked = true;
        const html = await page.locator('.worked-steps').innerHTML();
        const txt = await page.locator('.worked-steps').innerText();
        check('worked example: italic x with an upright word subscript, both minus signs, no underscores', html.includes(`<i class="mv">x</i><sub class="math-sub-word">${L.sub}</sub>`) && (txt.match(/−/g) || []).length >= 2 && !txt.includes('_'));
        if (OUT) await page.screenshot({ path: `${OUT}/v5-lesson-worked-${lang}.png`, fullPage: true });
      }
      if (await page.locator('.step-concept').filter({ hasText: /x = 0/ }).count()) sawNumberLine = true;
      const prompt = (await page.locator('.question-prompt').count()) ? await page.locator('.question-prompt').innerText() : '';
      // The calculation: +40 m first (the classic sign slip), then −40 m.
      if (/x = 15 m/.test(prompt) && /−25/.test(prompt) && !sawCalc) {
        sawCalc = true;
        await page.locator('.number-input').fill('40');
        await next();
        await page.locator('[data-feedback="clue"]').waitFor();
        const clue = await page.locator('[data-feedback="clue"]').innerText();
        check('+40 m gets the specific clue: right size, check the direction', L.clue.test(clue), clue.split('\n').slice(-1)[0]);
        check('the clue does not give the answer away', !/−40/.test(clue));
        if (OUT) await page.screenshot({ path: `${OUT}/v5-lesson-clue-${lang}.png` });
        await next(); // Try again
        await page.locator('.number-input').fill('-40');
        await next();
        await page.locator('.feedback').waitFor();
        const fb = await page.locator('.feedback').innerText();
        check('the second try is accepted and the worked solution is shown', L.second.test(fb) && (await page.locator('.solution-steps li').count()) === 3);
        if (OUT) await page.screenshot({ path: `${OUT}/v5-lesson-solution-${lang}.png` });
        await next();
        continue;
      }
      if (await page.locator('.step-minilab').count()) {
        const lab = page.locator('.step-minilab');
        check('Continue is locked until the mini-lab is done', await page.locator('.footer-btn').isDisabled());
        await lab.locator('.choice').first().click(); // West (negative)
        await lab.getByRole('button').filter({ hasText: /Next|Keyingi/ }).click();
        await lab.locator('.minilab-task .btn-primary').first().click(); // Reveal
        const readout = await page.locator('.dm-readout').innerText();
        check('revealing shows the arrow and Δx = −40 m from the markers', /−40 m/.test(readout) && (await page.locator('.dm-arrow').count()) === 1, readout);
        check('the prediction is compared with what is observed', (await lab.locator('.minilab-check.ok').count()) === 1);
        await lab.getByRole('button').filter({ hasText: /Next|Keyingi/ }).click();
        await lab.locator('.minilab-task .btn-secondary').click(); // Swap
        check('swapping the markers flips the sign', /\+40 m/.test(await page.locator('.dm-readout').innerText()));
        await lab.locator('.choice').first().click();
        await lab.getByRole('button').filter({ hasText: /Next|Keyingi/ }).click();
        // Drag F onto S with the keyboard (the markers are sliders): F is at −25 + ... move it to S.
        const f = page.getByRole('slider').nth(1);
        const s = Number(await page.getByRole('slider').nth(0).getAttribute('aria-valuenow'));
        for (let i = 0; i < 30 && Number(await f.getAttribute('aria-valuenow')) !== s; i++) {
          await f.focus();
          await page.keyboard.press(Number(await f.getAttribute('aria-valuenow')) < s ? 'ArrowRight' : 'ArrowLeft');
        }
        check('Δx can be made zero by moving a marker', /Δx = 0|= 0 m/.test(await page.locator('.dm-readout').innerText()));
        await lab.locator('.minilab-task .btn-primary').last().click(); // Finish
        await page.locator('.minilab-conclusion').waitFor();
        check('finishing the mini-lab shows what was found and unlocks Continue', !(await page.locator('.footer-btn').isDisabled()));
        if (OUT) await page.screenshot({ path: `${OUT}/v5-lesson-minilab-${lang}.png`, fullPage: true });
        await next();
        continue;
      }
      if (await page.locator('.lesson-teaser').count()) {
        check('the recap ends with a reason to come back tomorrow', L.teaser.test(await page.locator('.lesson-teaser').innerText()));
      }
      if (prompt && !(await page.locator('.feedback').count())) {
        // Any other question: answered correctly through the dev answer hooks (works in both languages).
        await page.waitForFunction(() => window.__phylingo);
        await answerCurrent(page, true);
        await next();
        continue;
      }
      await next();
      await page.waitForTimeout(60);
    }
    check('the lesson has the number-line card and a worked example', sawNumberLine && sawWorked);
    await page.locator('.completion').waitFor({ timeout: 10_000 });
    check('the lesson completes', true);
    await page.goto(BASE + '/');
    await page.locator('.today-card').waitFor();
    const today = await page.locator('.today-stats').innerText();
    check('Home shows the daily goal met (one full lesson)', L.goal.test(today), today.replace(/\n/g, ' '));
    if (OUT) await page.screenshot({ path: `${OUT}/v5-home-after-${lang}.png`, fullPage: true });
    await ctx.close();
  }
  console.log(`\n${failed ? `${failed} FAILED` : 'all passed'} · ${errors.length} console/page errors`);
  if (errors.length) console.log(errors.slice(0, 8).join('\n'));
  await browser.close();
  process.exit(failed || errors.length ? 1 : 0);
})().catch((e) => {
  console.error('ERROR', e);
  process.exit(1);
});
