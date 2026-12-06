/*
 * v10: a lesson played in short levels. Level 1 (opening, teaching cards, a few questions) ends on a
 * level-complete screen with +10 XP and the streak; "Continue: level 2" plays the next level; the
 * path shows "Level 3 of N" with +XP; the last level completes the lesson.
 *   npm run dev   then   node scripts/e2e-levels-v10.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const { playSession } = require('./e2e-helpers.cjs');

const BASE = process.argv[2] || 'http://localhost:5173';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => {
    if (localStorage.getItem('phylingo:v1')) return;
    localStorage.setItem('phylingo:v1', JSON.stringify({ version: 4, onboarded: true, profile: { username: 'Ada', joinedAt: '2026-10-01' }, settings: { theme: 'light', language: 'en', narrationMode: 'off', timezone: 'Asia/Tashkent' }, xp: 0, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'foundations', unlocked: [] }));
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const levels = await (async () => {
    await page.goto(BASE + '/');
    await page.waitForFunction(() => !!window.__phylingo);
    return page.evaluate(() => null);
  })();
  void levels;

  await page.goto(BASE + '/lesson/f-intro');
  await playSession(page);
  const title = (await page.locator('.completion h1').textContent()).trim();
  check('level 1 ends on a level-complete screen', /Level 1 complete|Perfect level/.test(title), title);
  check('shows the level dots', (await page.locator('.level-dots span').count()) >= 4);
  check('pays level XP', /\+10 XP/.test(await page.locator('.xp-breakdown').innerText()));
  const store1 = await page.evaluate(() => JSON.parse(localStorage.getItem('phylingo:v1')));
  check('level 1 counts for the streak', store1.streak?.current === 1, JSON.stringify(store1.streak));
  if (OUT) await page.screenshot({ path: `${OUT}/v10-level-complete.png` });

  await page.locator('.completion-actions a', { hasText: 'Continue: level 2' }).click();
  await page.waitForSelector('.level-chip');
  check('level 2 header shows the level', /Level 2\//.test(await page.locator('.level-chip').textContent()));
  check('level 2 skips the opening and teaching cards', !(await page.locator('[data-opening-start]').count()) && (await page.locator('.question-prompt').count()) > 0);
  if (OUT) await page.screenshot({ path: `${OUT}/v10-level-2.png` });
  await playSession(page);
  check('level 2 complete', /Level 2 complete|Perfect level/.test(await page.locator('.completion h1').textContent()));

  // The path popup offers level 3 with its XP.
  await page.goto(BASE + '/');
  await page.waitForSelector('.path-nodes');
  await page.locator('.path-nodes .node-in-progress').first().click();
  const pop = await page.locator('.node-pop').innerText();
  check('path popup shows "Level 3 of N" and +XP', /Level 3 of \d/.test(pop) && /\+10 XP/.test(pop), pop.replace(/\s+/g, ' ').slice(0, 120));
  if (OUT) await page.screenshot({ path: `${OUT}/v10-path-popup.png` });

  // Play the remaining levels: the last one completes the lesson.
  for (let k = 3; k <= 8; k++) {
    await page.goto(BASE + '/lesson/f-intro');
    await playSession(page);
    const h = (await page.locator('.completion h1').textContent()).trim();
    if (/Lesson complete|Perfect lesson/.test(h)) {
      check(`last level (${k}) completes the lesson`, true, h);
      break;
    }
  }
  const store = await page.evaluate(() => JSON.parse(localStorage.getItem('phylingo:v1')));
  check('lesson recorded as completed once', store.lessons['f-intro']?.completions === 1);
  check('no page errors', errors.length === 0, errors.join(' | '));
  await browser.close();
  console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
  process.exit(failed ? 1 : 0);
})();
