/*
 * Guided runs of the 18 laboratory experiments added in v4, driven through the real UI.
 * Used by scripts/e2e.cjs, and runnable on its own against the dev server:
 *   node scripts/e2e-lab-v4.cjs [baseUrl] [id ...]
 */
const { answerLabQuestions } = require('./e2e-helpers.cjs');

const setSlider = (page, label, value) => page.getByLabel(label, { exact: true }).fill(String(value));
const runAndWait = async (page, name, timeout = 40000) => {
  await page.getByRole('button', { name, exact: true }).click();
  await page.waitForFunction(() => !document.querySelector('.sim-stage .btn-primary').disabled, null, { timeout });
};

/** How to produce one recorded trial for each v4 experiment. */
const DRIVERS_V4 = {
  speed: { values: [2, 4, 8], run: async (p, v) => { await setSlider(p, 'Distance between the gates d', v); await runAndWait(p, 'Run the car'); } },
  acceleration: { values: [1, 2, 3], run: async (p, v) => { await setSlider(p, 'Acceleration a', v); await runAndWait(p, 'Run'); } },
  hooke: { values: [100, 200, 300], run: async (p, v) => setSlider(p, 'Hanging mass', v) },
  power: { values: [4, 6, 8], run: async (p, v) => { await setSlider(p, 'Time taken (winch speed setting)', v); await runAndWait(p, 'Lift the crate'); } },
  moments: { values: [4, 6, 8], run: async (p, v) => { await setSlider(p, 'Right weight W₂', v); await setSlider(p, 'Right distance d₂', +(2.4 / v).toFixed(2)); } },
  stability: { values: [30, 40, 60], run: async (p, v) => { await setSlider(p, 'Width of the base b', v); await setSlider(p, 'Tilt of the platform', 70); } },
  'mass-spring': {
    values: [200, 400, 800],
    run: async (p, v) => {
      await p.getByRole('button', { name: '×4', exact: true }).click();
      await setSlider(p, 'Mass m', v);
      await runAndWait(p, 'Release and time 10 oscillations', 60000);
    },
  },
  waves: { values: [4, 6, 8], run: async (p, v) => { await setSlider(p, 'Frequency of the vibrating bar f', v); await p.getByRole('button', { name: 'Freeze with the strobe' }).click(); } },
  circuits: { values: [1, 2, 4], run: async (p, v) => setSlider(p, 'Number of identical resistors', v) },
  charges: { values: [5, 10, 20], run: async (p, v) => setSlider(p, 'Distance between the centres r', v) },
  'wire-force': { values: [1, 2, 4], run: async (p, v) => setSlider(p, 'Current I', v) },
  reflection: { values: [20, 40, 60], run: async (p, v) => setSlider(p, 'Angle of incidence i', v) },
  pressure: { values: [10, 20, 40], run: async (p, v) => setSlider(p, 'Depth of the probe h', v) },
  'double-slit': { values: [1, 2, 3], run: async (p, v) => setSlider(p, 'Slits to screen D', v) },
  'specific-heat': { values: [50, 100, 200], run: async (p, v) => { await setSlider(p, 'Mass of the sample', v); await runAndWait(p, 'Transfer the sample and stir'); } },
  'gas-laws': { values: [25, 50, 60], run: async (p, v) => setSlider(p, 'Volume of air V', v) },
  induction: { values: [0.2, 0.4, 0.8], run: async (p, v) => { await setSlider(p, 'Speed of the magnet v', v); await runAndWait(p, 'Push the magnet through'); } },
  capacitor: { values: [2, 4, 8], run: async (p, v) => setSlider(p, 'Separation of the plates d', v) },
};

/** One complete guided run: prediction, three trials, analysis, conclusion, assessment, results. */
async function runGuided(page, base, id, driver) {
  await page.goto(`${base}/lab/${id}`);
  await page.getByRole('button', { name: /Make a prediction/ }).click();
  await page.locator('.lab-question .choice').first().click();
  await page.getByRole('button', { name: 'Save prediction' }).click();
  await page.getByRole('button', { name: /Set up the experiment/ }).click();
  await page.waitForSelector('.sim-grid');
  if (!(await page.getByRole('button', { name: /Analyse the data/ }).isDisabled())) throw new Error(`${id}: analysis available without data`);
  for (const v of driver.values) {
    await driver.run(page, v);
    const alert = page.locator('.record-bar [role=alert]');
    for (let attempt = 0; ; attempt++) {
      await page.getByRole('button', { name: 'Record trial' }).click();
      if (!(await alert.count())) break;
      if (attempt > 30) throw new Error(`${id}: could not record (${await alert.textContent()})`);
      await page.waitForTimeout(500);
    }
  }
  const rows = await page.locator('.data-table tbody tr').count();
  if (rows !== driver.values.length) throw new Error(`${id}: expected ${driver.values.length} trials, got ${rows}`);
  await page.getByRole('button', { name: /Analyse the data/ }).click();
  const nAnalysis = await answerLabQuestions(page);
  await page.getByRole('button', { name: /Draw a conclusion/ }).click();
  await answerLabQuestions(page);
  await page.locator('#lab-note').fill('When I changed one variable and kept the rest fixed, the measured quantity followed the formula.');
  await page.getByRole('button', { name: /Final check/ }).click();
  await answerLabQuestions(page);
  await page.getByRole('button', { name: /Finish experiment/ }).click();
  await page.getByRole('heading', { name: 'Experiment complete' }).waitFor();
  return nAnalysis;
}

module.exports = { DRIVERS_V4, runGuided };

if (require.main === module) {
  const { chromium } = require('playwright');
  const base = process.argv[2] || 'http://localhost:5173';
  const only = process.argv.slice(3);
  (async () => {
    const browser = await chromium.launch();
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => { try { localStorage.setItem('phylingo:test-daily-limit', '99'); } catch {} }); // many lessons in one sitting (dev builds only)
    await ctx.addInitScript(() => {
      if (localStorage.getItem('phylingo:v1')) return;
      localStorage.setItem(
        'phylingo:v1',
        JSON.stringify({ version: 1, onboarded: true, profile: { username: 'Lab tester', avatarGlyph: 'Ω', avatarColor: '#2563eb', joinedAt: '2026-10-01' }, settings: { theme: 'light', dailyGoal: 20, sound: false, reducedMotion: true, autoHints: false }, xp: 0, weeklyXp: 0, weekId: '2026-11-16', league: 1, leagueHistory: [], streak: { current: 0, longest: 0, lastActiveDate: null }, hearts: { current: 5, lastRegenAt: Date.now() }, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'mechanics', practiceSessions: 0, perfectLessons: 0, mistakesResolved: 0 }),
      );
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && !/favicon|fonts\.g/.test(m.text()) && errors.push(m.text().slice(0, 200)));
    let failed = 0;
    for (const id of only.length ? only : Object.keys(DRIVERS_V4)) {
      try {
        const n = await runGuided(page, base, id, DRIVERS_V4[id]);
        console.log(`  ok  ${id}: completed, ${n} analysis questions`);
      } catch (e) {
        failed++;
        console.log(`FAIL  ${id}: ${e.message.split('\n')[0]}`);
      }
    }
    const done = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('phylingo:v1')).experiments ?? {}).length);
    console.log(`experiments with stored results: ${done}`);
    console.log('errors:', errors);
    await browser.close();
    process.exit(failed || errors.length ? 1 : 0);
  })();
}
