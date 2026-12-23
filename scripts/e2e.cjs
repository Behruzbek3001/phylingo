/*
 * End-to-end test of the main student journeys, driven through the real UI.
 * Needs the dev server (npm run dev) and Playwright:  node scripts/e2e.cjs [baseUrl] [screenshotDir]
 * The dev build exposes correct answers through a small hook / data attributes so the script can answer.
 */
const { chromium } = require('playwright');
const { answerCurrent, playSession, answerLabQuestions, passOpening } = require('./e2e-helpers.cjs');
const fs = require('fs');
const BASE = process.argv[2] || 'http://localhost:5173';
const OUT = process.argv[3] || null;
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const errors = [];
const checks = [];
const check = (name, ok, detail = '') => {
  checks.push({ name, ok });
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};
const shot = async (page, name, full = false) => OUT && page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full });
const state = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('phylingo:v1')));
const watch = (page, tag) => {
  page.on('pageerror', (e) => errors.push(`${tag} pageerror: ${e.message}`));
  page.on('console', async (m) => {
    if (m.type() !== 'error' || /favicon|fonts\.g/.test(m.text())) return;
    // React passes the details (key, component stack) as extra arguments; include them.
    const args = /%s/.test(m.text()) ? await Promise.all(m.args().slice(1).map((a) => a.jsonValue().catch(() => ''))) : [];
    errors.push(`${tag} console: ${m.text().slice(0, 120)} ${args.map((a) => String(a).slice(0, 300)).join(' | ')} @ ${page.url()}`);
  });
};

const setSlider = (page, label, value) => page.getByLabel(label, { exact: true }).fill(String(value));

/** How to produce one recorded trial for each experiment. */
const DRIVERS = {
  projectile: { values: [30, 45, 60], run: async (p, v) => { await setSlider(p, 'Launch angle θ', v); await p.getByRole('button', { name: 'Launch' }).click(); await p.getByRole('button', { name: 'Launch' }).waitFor({ state: 'visible' }); await p.waitForFunction(() => !document.querySelector('.sim-stage .btn-primary').disabled, null, { timeout: 15000 }); } },
  'free-fall': { values: [20, 40, 80], run: async (p, v) => { await setSlider(p, 'Drop height', v); await p.getByRole('button', { name: 'Drop' }).click(); await p.waitForFunction(() => !document.querySelector('.sim-stage .btn-primary').disabled, null, { timeout: 20000 }); } },
  newton: { values: [2, 5, 10], run: async (p, v) => { await p.getByRole('button', { name: 'Reset' }).click(); await setSlider(p, 'Mass m', v); await p.getByRole('button', { name: 'Start', exact: true }).click(); await p.waitForTimeout(1400); } },
  friction: { values: [5, 10, 20], run: async (p, v) => setSlider(p, 'Mass m', v) },
  energy: { values: [2, 5, 8], run: async (p, v) => { await setSlider(p, 'Starting height h₀', v); await p.getByRole('button', { name: 'Release', exact: true }).click(); await p.waitForTimeout(600 + v * 420); } },
  collisions: { values: [0, 0.5, 1], run: async (p, v) => { await setSlider(p, 'Restitution e', v); await p.getByRole('button', { name: 'Run collision' }).click(); await p.getByText('After the collision').waitFor({ timeout: 15000 }); } },
  pendulum: { values: [0.5, 1, 2], run: async (p, v) => { await setSlider(p, 'Length L', v); await p.waitForFunction(() => ![...document.querySelectorAll('.readout-value')].some((e) => e.textContent.includes('measuring')), null, { timeout: 20000 }); } },
  interference: { values: [0, 90, 180], run: async (p, v) => setSlider(p, 'Phase difference', v) },
  ohm: { values: [2, 6, 12], run: async (p, v) => setSlider(p, 'Supply voltage V', v) },
  refraction: { values: [20, 40, 60], run: async (p, v) => setSlider(p, 'Angle of incidence θ₁', v) },
  circular: { values: [2, 4, 8], run: async (p, v) => setSlider(p, 'Speed v', v) },
  orbit: { values: [1, 1.2, 1.46], run: async (p, v) => { await setSlider(p, 'Launch speed', v); await p.getByRole('button', { name: 'Launch', exact: true }).click(); await p.waitForTimeout(500); } },
};

// The 18 experiments added in v4 have their own drivers.
Object.assign(DRIVERS, require('./e2e-lab-v4.cjs').DRIVERS_V4);

async function runExperiment(page, id) {
  await page.goto(`${BASE}/lab/${id}`);
  await page.getByRole('button', { name: /Make a prediction/ }).click();
  await page.locator('.lab-question .choice').first().click();
  await page.getByRole('button', { name: 'Save prediction' }).click();
  await page.getByRole('button', { name: /Set up the experiment/ }).click();
  await page.waitForSelector('.sim-grid');
  // Trying to analyse before collecting data must not be possible.
  if (!(await page.getByRole('button', { name: /Analyse the data/ }).isDisabled())) throw new Error(`${id}: analysis available without data`);
  const d = DRIVERS[id];
  for (const v of d.values) {
    await d.run(page, v);
    // Simulated time can run slower than real time on a slow machine, so retry until the measurement is ready.
    const alert = page.locator('.record-bar [role=alert]');
    for (let attempt = 0; ; attempt++) {
      await page.getByRole('button', { name: 'Record trial' }).click();
      if (!(await alert.count())) break;
      if (attempt > 30) throw new Error(`${id}: could not record (${await alert.textContent()})`);
      await page.waitForTimeout(500);
    }
  }
  const rows = await page.locator('.data-table tbody tr').count();
  if (rows !== 3) throw new Error(`${id}: expected 3 trials, got ${rows}`);
  if (id === 'newton') await shot(page, 'lab-experiment-newton', true);
  await page.getByRole('button', { name: /Analyse the data/ }).click();
  const nAnalysis = await answerLabQuestions(page, id === 'newton');
  if (id === 'newton') await shot(page, 'lab-analysis-newton', true);
  await page.getByRole('button', { name: /Draw a conclusion/ }).click();
  await answerLabQuestions(page);
  await page.locator('#lab-note').fill('When I changed one variable and kept the rest fixed, the measured quantity followed the formula.');
  await page.getByRole('button', { name: /Final check/ }).click();
  await answerLabQuestions(page);
  await page.getByRole('button', { name: /Finish experiment/ }).click();
  await page.getByRole('heading', { name: 'Experiment complete' }).waitFor();
  if (id === 'newton') await shot(page, 'lab-results-newton', true);
  return nAnalysis;
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  await ctx.addInitScript(() => { try { localStorage.setItem('phylingo:test-daily-limit', '99'); } catch {} }); // many lessons in one sitting (dev builds only)
  const page = await ctx.newPage();
  watch(page, 'desktop');

  // ── Onboarding with the placement check ──
  console.log('\nOnboarding');
  await page.goto(BASE);
  await shot(page, '01-welcome');
  // v4 onboarding with Piko: name → goal → experience → daily time → placement check → summary.
  await page.getByRole('button', { name: /Let’s start/ }).click();
  await page.getByLabel('Your name').fill('Ada');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: /Aerospace and space/ }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: /some basics/ }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: /^10 minutes/ }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: /placement check/ }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  // Adaptive placement: 6 areas × (core question + a harder or easier follow-up). Miss the units core
  // question ("I don't know"), answer everything else correctly.
  const asked = [];
  for (let i = 0; i < 12; i++) {
    await page.waitForSelector('[data-placement]');
    const id = await page.locator('[data-placement]').getAttribute('data-placement');
    const ans = await page.locator('[data-placement]').getAttribute('data-answer');
    asked.push(id);
    if (id === 'pl-unit-1') await page.getByRole('button', { name: 'I don’t know' }).click();
    else {
      const btns = page.locator('.choices .choice');
      for (let k = 0; k < (await btns.count()); k++) if ((await btns.nth(k).innerText()).includes(ans)) { await btns.nth(k).click(); break; }
      await page.getByRole('button', { name: /^(Next|See my learning path)/ }).click();
    }
  }
  check('placement adapts: a missed core question is followed by the easier one, a right one by the harder one', asked.includes('pl-unit-0') && !asked.includes('pl-unit-2') && asked.includes('pl-math-2') && !asked.includes('pl-math-0'), asked.join(' '));
  await page.waitForSelector('.skill-row');
  await shot(page, '02-placement-result', true);
  let s = await state(page);
  check('placement result is not saved until the student chooses a path', !s || !s.onboarded);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByText('Your first lesson is ready!').waitFor();
  check('nothing is saved before the final step', !(await state(page)) || !(await state(page)).onboarded);
  await page.getByRole('button', { name: 'Start learning' }).click();
  await passOpening(page);
  await page.waitForSelector('.lesson-body');
  s = await state(page);
  check('onboarding saved profile, goal, interests, daily goal and placement', s.version === 4 && s.profile.username === 'Ada' && s.settings.dailyGoal === 40 && s.profile.goals.length === 1 && s.profile.interests.includes('aerospace') && s.diagnostic.areas.units === 1, JSON.stringify({ goal: s.settings.dailyGoal, areas: s.diagnostic && s.diagnostic.areas }));
  check('the recommended first lesson opens straight away', page.url().endsWith(`/lesson/${s.diagnostic.recommendedLessonId}`), page.url());
  check('three daily quests exist', s.quests.items.length === 3);
  await page.goto(BASE);
  await page.waitForSelector('.today-card');
  await shot(page, '03-dashboard-new', true);

  // ── Lessons ──
  console.log('\nLessons');
  await page.goto(`${BASE}/lesson/f-intro`);
  await passOpening(page);
  await passOpening(page);
  await page.waitForSelector('.lesson-body');
  check('lesson opens with an overview: objectives and real-world hook', (await page.getByText('After this lesson you will be able to').count()) === 1 && (await page.getByText('In the real world').count()) === 1);
  await shot(page, '04-lesson-intro');
  await playSession(page);
  await page.waitForTimeout(900);
  await shot(page, '05-lesson-complete');
  s = await state(page);
  check('perfect first lesson: 20 + 5 XP plus quest rewards, logged once each', s.xp >= 25 && s.xpLog.filter((x) => x.id === 'lesson-first:f-intro').length === 1 && s.perfectLessons === 1, `xp=${s.xp}`);
  check('lesson quest completed automatically', s.quests.items.find((q) => q.kind === 'lesson').done === true);
  check('first review scheduled for tomorrow', !!s.reviews['f-intro'] && s.reviews['f-intro'].stage === 0);

  await page.goto(`${BASE}/lesson/x-escape`);
  await passOpening(page);
  check('a locked lesson cannot be started', await page.getByText('This lesson is locked').waitFor({ timeout: 5000 }).then(() => true, () => false));

  // The first unit had four lessons in v4 (six in v8); finish the middle two, then miss two answers in the fourth.
  for (const id of ['f-observe', 'f-hypothesis']) {
    await page.goto(`${BASE}/lesson/${id}`);
    await passOpening(page);
    await playSession(page);
  }
  const heartsStart = (await state(page)).hearts.current;
  await page.goto(`${BASE}/lesson/f-quantities`);
  await passOpening(page);
  await playSession(page, { wrongOn: [1, 3] });
  s = await state(page);
  check('wrong answers cost hearts and are recorded with the response and an error class', s.hearts.current === heartsStart - 2 && Object.values(s.mistakes).length === 2 && Object.values(s.mistakes).every((m) => m.lastResponse && m.correctResponse && m.errorClass), JSON.stringify(Object.values(s.mistakes).map((m) => m.errorClass)));
  // v8: the first unit gained two lessons (Models in Physics; Laws, Theories and Evidence).
  for (const id of ['f-models', 'f-laws']) {
    await page.goto(`${BASE}/lesson/${id}`);
    await passOpening(page);
    await playSession(page);
  }
  s = await state(page);
  check('finishing the last lesson of a unit offers the unit review', (await page.getByRole('link', { name: 'Start unit review' }).count()) === 1);

  // Replay must not farm XP.
  const xpBefore = s.xp;
  await page.goto(`${BASE}/lesson/f-intro`);
  await passOpening(page);
  await playSession(page);
  const xpAfter1 = (await state(page)).xp;
  await page.goto(`${BASE}/lesson/f-intro`);
  await passOpening(page);
  await playSession(page);
  const xpAfter2 = (await state(page)).xp;
  check('replaying a lesson pays once per day, then nothing', xpAfter1 > xpBefore && xpAfter2 === xpAfter1, `${xpBefore} → ${xpAfter1} → ${xpAfter2}`);

  // Resume after reload.
  await page.goto(`${BASE}/lesson/f-si`);
  await passOpening(page);
  await passOpening(page);
  await page.waitForSelector('.lesson-body');
  for (let i = 0; i < 3; i++) await page.locator('.footer-btn').click();
  await page.reload();
  await passOpening(page);
  await page.waitForSelector('.lesson-body');
  check('a lesson resumes where it was left after a reload', (await page.locator('.step .badge').first().textContent()).includes('Concept 3'));

  // ── Unit review and challenge ──
  console.log('\nUnit review and challenge');
  await page.goto(`${BASE}/unit/foundations-u1/challenge`);
  check('unit challenge is locked until the review is done', await page.getByText('The unit challenge is locked').waitFor({ timeout: 5000 }).then(() => true, () => false));
  await page.goto(`${BASE}/unit/foundations-u1/review`);
  await playSession(page);
  await page.goto(`${BASE}/unit/foundations-u1/challenge`);
  const heartsBefore = (await state(page)).hearts.current;
  const challengeTypes = await playSession(page, { wrongOn: [0] });
  s = await state(page);
  check('unit challenge includes a step-ordering or error-spotting question', challengeTypes.has('order') || challengeTypes.has('spot'), [...challengeTypes].join(','));
  check('unit challenge passed at ≥ 80% without costing hearts', s.units['foundations-u1'].challengeDone === true && s.hearts.current === heartsBefore, `best=${s.units['foundations-u1'].challengeBest}`);
  await shot(page, '06-challenge-complete');

  // ── Practice ──
  console.log('\nPractice');
  await page.goto(`${BASE}/practice`);
  await shot(page, '07-practice', true);
  const openBefore = Object.values(s.mistakes).filter((m) => !m.resolved).length;
  await page.goto(`${BASE}/practice/session?mode=mistakes`);
  await playSession(page);
  s = await state(page);
  check('mistakes review clears every open mistake and restores a heart', Object.values(s.mistakes).filter((m) => !m.resolved).length === 0 && openBefore > 0 && s.mistakesResolved >= openBefore && s.hearts.current > heartsBefore, `open before=${openBefore}, hearts ${heartsBefore} → ${s.hearts.current}`);
  await page.goto(`${BASE}/practice/session?mode=review`);
  check('scheduled review shows an honest empty state when nothing is due', await page.getByText('Nothing is due for review').waitFor({ timeout: 5000 }).then(() => true, () => false));
  await page.goto(`${BASE}/practice/session?mode=quick`);
  await playSession(page);

  // ── Laboratory ──
  console.log('\nLaboratory');
  await page.goto(`${BASE}/lab`);
  await page.getByLabel('Search experiments').fill('snell');
  check('laboratory search finds an experiment by formula text', (await page.locator('.sim-card').count()) === 1 && (await page.locator('.sim-card h3').textContent()) === 'Refraction of Light');
  await page.getByLabel('Search experiments').fill('zzzz');
  check('laboratory search shows an empty state', (await page.getByText('No experiments match these filters.').count()) === 1);
  await page.goto(`${BASE}/lab/newton`);
  await page.waitForSelector('.lab-header');
  s = await state(page);
  check('opening an experiment does not complete it', !s.experiments.newton && s.labRecent[0] === 'newton');
  for (const id of Object.keys(DRIVERS)) {
    try {
      const n = await runExperiment(page, id);
      const st = await state(page);
      check(`experiment "${id}": prediction → 3 recorded trials → ${n} analysis questions → conclusion → assessment → results`, st.experiments[id].completions === 1 && st.experiments[id].lastTrials.length === 3);
    } catch (e) {
      check(`experiment "${id}"`, false, e.message.split('\n')[0]);
      await shot(page, `FAIL-lab-${id}`, true);
    }
  }
  s = await state(page);
  check('experiment XP paid once each; all 30 completed', Object.keys(s.experiments).length === 30 && s.xpLog.filter((x) => x.id.startsWith('experiment-first:')).length === 30);
  check('newton experiment scored below 100% after one deliberate wrong answer', !!s.experiments.newton && s.experiments.newton.bestScore < 1);
  await page.goto(`${BASE}/simulations/ohm`);
  await page.waitForSelector('.lab-header');
  check('v1 address /simulations/ohm redirects to the laboratory', page.url().endsWith('/lab/ohm'));

  // ── Formula library, problem solver, search ──
  console.log('\nTools');
  await page.goto(`${BASE}/formulas`);
  await page.waitForSelector('.formula-row');
  const totalFormulas = await page.locator('.formula-row').count();
  await page.getByLabel('Search formulas').fill('kinetic');
  const found = await page.locator('.formula-row').count();
  check('formula search narrows the list', found > 0 && found < totalFormulas, `${found} of ${totalFormulas}`);
  await page.locator('.formula-row').first().click();
  await page.getByRole('button', { name: 'Add to favourites' }).click();
  check('formula detail shows validity and a worked example', (await page.getByText('When it is valid').count()) === 1 && (await page.locator('.worked .solution-steps li').count()) >= 2);
  await shot(page, '08-formula-detail', true);
  s = await state(page);
  check('favourite and recently-viewed formulas are stored', s.formulaFavorites.length === 1 && s.formulaRecent.length === 1);

  await page.goto(`${BASE}/solver`);
  await page.waitForSelector('.problem-card');
  const solveGuided = async () => {
    const card = page.locator('.problem-card');
    const answer = await card.getAttribute('data-answer');
    const unit = await card.getAttribute('data-unit');
    const knowns = (await card.getAttribute('data-knowns')).split('|');
    for (let guard = 0; guard < 14; guard++) {
      if (await page.getByText(/Solved/).count()) break;
      const opts = page.locator('[data-correct]');
      if (await opts.count()) {
        const correct = await opts.getAttribute('data-correct');
        const b = opts.locator('.choice');
        for (let i = 0; i < (await b.count()); i++) if ((await b.nth(i).locator('span').last().textContent()).trim() === correct) { await b.nth(i).click(); break; }
      } else if (await page.locator('.chip[aria-pressed]').count()) {
        for (const k of knowns) await page.locator('.chip[aria-pressed]', { hasText: k }).first().click();
        await page.getByRole('button', { name: 'Check' }).click();
      } else {
        await page.getByLabel('Your answer').fill(answer);
        await page.getByRole('button', { name: 'Check' }).click();
      }
      await page.waitForTimeout(80);
    }
    return unit;
  };
  await solveGuided();
  await shot(page, '09-solver-guided', true);
  check('guided problem solved step by step', (await page.getByText(/Solved/).count()) === 1 && (await state(page)).solver.solved === 1);
  await page.getByRole('tab', { name: 'Independent' }).click();
  check('worked solution is locked before the first attempt', await page.getByRole('button', { name: 'Show the worked solution' }).isDisabled());
  const card = page.locator('.problem-card');
  await page.getByLabel('Your answer').fill(await card.getAttribute('data-answer'));
  const wrongUnit = (await page.locator('select[aria-label="Unit of the answer"] option').allTextContents()).find(async () => true);
  const unitRight = await card.getAttribute('data-unit');
  const units = (await page.locator('select[aria-label="Unit of the answer"] option').allTextContents()).filter((u) => u !== 'unit…');
  await page.getByLabel('Unit of the answer').selectOption({ label: units.find((u) => u !== unitRight) });
  await page.getByRole('button', { name: 'Check' }).click();
  check('independent mode validates the unit separately from the number', (await page.getByText(/The number is correct\. .+ is measured in/).count()) === 1, String(!!wrongUnit));
  await page.getByLabel('Unit of the answer').selectOption({ label: unitRight });
  await page.getByRole('button', { name: 'Check' }).click();
  check('independent problem solved with number and unit', (await state(page)).solver.solved === 2);

  await page.goto(BASE);
  await page.waitForSelector('.today-card');
  await page.keyboard.press('Control+k');
  await page.waitForSelector('.search-modal');
  await page.locator('.search-modal input').fill('orbit');
  await page.waitForSelector('.search-result');
  const kinds = await page.locator('.search-result .badge').allTextContents();
  check('global search returns lessons, formulas and experiments', ['Lessons', 'Formulas', 'Laboratory'].every((k) => kinds.includes(k)), [...new Set(kinds)].join(', '));
  await shot(page, '10-search');
  const top = (await page.locator('.search-result').first().innerText()).split('\n')[0].trim();
  const topIsUnit = /Unit ·/.test(await page.locator('.search-result').first().innerText());
  await page.keyboard.press('Enter');
  await page.waitForTimeout(600);
  // A lesson, formula or experiment opens its page; a unit opens its course with that unit expanded.
  const openedUnit = topIsUnit && (await page.locator('section.path-unit', { has: page.locator('h3', { hasText: top }) }).locator('.unit-toggle[aria-expanded="true"]').count()) === 1;
  check('Enter opens the top search result', /\/(lab|lesson|formulas)\//.test(page.url()) || openedUnit, `${top} → ${page.url()}`);
  await page.goto(BASE);
  await page.waitForSelector('.today-card');
  await page.keyboard.press('Control+k');
  await page.waitForSelector('.search-modal');
  await page.locator('.search-modal input').fill('qqqqzzzz');
  check('search shows a clear empty state', (await page.getByText(/Nothing found for/).count()) === 1);
  await page.keyboard.press('Escape');

  // ── Dashboard, progress, profile, compete ──
  console.log('\nOverview pages');
  await page.goto(BASE);
  await page.waitForTimeout(300);
  await shot(page, '11-dashboard-active', true);
  for (const [name, path] of [['progress', '/progress'], ['profile', '/profile'], ['compete', '/compete'], ['lab', '/lab'], ['account', '/account']]) {
    await page.goto(BASE + path);
    await page.waitForTimeout(300);
    await shot(page, `12-${name}`, true);
  }
  await page.goto(BASE + '/compete');
  // The dev server has no API, so the live league must say it is unavailable rather than show fake players.
  check('the live league says plainly when it is not available', await page.locator('[data-live="unavailable"]').waitFor({ timeout: 10000 }).then(() => true, () => false));
  check('the generated practice league is gone: no invented rivals are shown', (await page.locator('[data-view="practice"]').count()) === 0 && (await page.getByText(/They are not real people/).count()) === 0);
  await page.goto(BASE + '/account');
  check('account page explains that sign-in is not configured instead of showing a dead button', (await page.locator('.provider-unavailable').count()) === 2 && (await page.locator('.provider-unavailable button:disabled').count()) === 2);

  // ── Settings: language, theme, export / reset / import ──
  console.log('\nSettings');
  await page.goto(BASE + '/settings');
  await page.getByRole('button', { name: 'Oʻzbekcha' }).click();
  // The Uzbek dictionary loads on demand with the Uzbek content, so allow it a moment to arrive.
  await page.waitForFunction(() => /Doʻstlar/.test(document.querySelector('.nav-links')?.textContent || ''), null, { timeout: 5000 }).catch(() => {});
  const navUz = await page.locator('.nav-links').textContent();
  check('switching to Uzbek translates the navigation', /Bosh sahifa/.test(navUz) && /Mashq/.test(navUz) && /Doʻstlar/.test(navUz) && /Profil/.test(navUz), navUz.trim());
  await shot(page, '13-settings-uz', true);
  await page.goto(BASE);
  await page.waitForTimeout(300);
  await shot(page, '14-dashboard-uz', true);
  await page.goto(BASE + '/lab/newton');
  await page.waitForSelector('h1'); // the workspace is loaded on demand
  await shot(page, '15-lab-uz', true);
  await page.goto(BASE + '/settings');
  await page.getByRole('button', { name: 'English' }).click();
  await page.getByRole('button', { name: /Dark/ }).click();
  check('dark theme applies', (await page.evaluate(() => document.documentElement.dataset.theme)) === 'dark');
  await page.goto(BASE);
  await page.waitForTimeout(300);
  await shot(page, '16-dashboard-dark', true);
  await page.goto(BASE + '/lab/orbit');
  await page.getByRole('tab', { name: /Free exploration/ }).click();
  await page.getByRole('button', { name: 'Launch', exact: true }).click();
  await page.waitForTimeout(2500);
  await shot(page, '17-orbit-dark', true);
  await page.goto(BASE + '/settings');
  await page.getByRole('button', { name: /Light/ }).click();
  const before = await state(page);
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export progress' }).click()]);
  const exportPath = await download.path();
  const exported = JSON.parse(fs.readFileSync(exportPath, 'utf8'));
  check('export contains the full profile', exported.version === 4 && exported.xp === before.xp && Object.keys(exported.experiments).length === 30);
  await page.getByRole('button', { name: 'Reset all progress' }).click();
  await page.getByRole('button', { name: 'Yes, reset everything' }).click();
  const wiped = await state(page);
  check('reset clears progress but keeps name and settings', wiped.xp === 0 && Object.keys(wiped.lessons).length === 0 && wiped.profile.username === 'Ada' && wiped.settings.dailyGoal === 40);
  await page.locator('input[type=file]').setInputFiles(exportPath);
  await page.getByText('Progress imported').waitFor();
  const restored = await state(page);
  check('import restores everything', restored.xp === before.xp && Object.keys(restored.experiments).length === 30 && restored.units['foundations-u1'].challengeDone === true);
  fs.writeFileSync(exportPath + '.bad.json', '{"hello": "world"}');
  await page.locator('input[type=file]').setInputFiles(exportPath + '.bad.json');
  await page.getByText('could not be read as PhyLingo progress').waitFor();
  check('a foreign file is rejected without changing anything', (await state(page)).xp === before.xp);

  // ── Mobile and tablet ──
  console.log('\nResponsive');
  for (const [label, width, height] of [['mobile', 390, 844], ['tablet', 820, 1180]]) {
    const m = await browser.newContext({ viewport: { width, height }, storageState: await ctx.storageState() });
  await m.addInitScript(() => { try { localStorage.setItem('phylingo:test-daily-limit', '99'); } catch {} }); // many lessons in one sitting (dev builds only)
    const mp = await m.newPage();
    watch(mp, label);
    const overflow = [];
    for (const path of ['/', '/lab', '/lab/projectile', '/lab/orbit', '/practice', '/compete', '/progress', '/profile', '/settings', '/account', '/formulas', '/formulas/m-newton--0', '/solver', '/lesson/f-vectors']) {
      await mp.goto(BASE + path);
      await mp.waitForTimeout(350);
      const w = await mp.evaluate(() => document.documentElement.scrollWidth);
      if (w > width) overflow.push(`${path} (${w}px)`);
      if (['/', '/lab', '/lab/projectile', '/practice', '/progress', '/solver'].includes(path)) await shot(mp, `20-${label}${path.replace(/\//g, '_') || '_home'}`, true);
    }
    check(`${label} (${width}px): no page scrolls sideways`, overflow.length === 0, overflow.join(', '));
    if (label === 'mobile') {
      await mp.goto(BASE);
      check('mobile navigation links directly to Labs', (await mp.locator('.bottom-nav a').count()) === 6 && await mp.locator('.bottom-nav a[href="/lab"]').isVisible() && (await mp.locator('.bottom-nav').isVisible()) && !(await mp.locator('.nav-links').isVisible()), (await mp.locator('.bottom-nav a').allInnerTexts()).join(' · '));
      await mp.goto(BASE + '/lab/friction');
      await mp.getByRole('tab', { name: /Free exploration/ }).click();
      await mp.getByLabel('Applied push F').fill('80');
      await mp.waitForTimeout(500);
      await shot(mp, '21-mobile-sim', true);
      check('simulation controls work on mobile', (await mp.getByText('Sliding — kinetic friction').count()) === 1);
    }
    await m.close();
  }

  // ── Keyboard ──
  console.log('\nAccessibility');
  await page.goto(BASE + '/lesson/m-displacement');
  await passOpening(page);
  await passOpening(page);
  await page.waitForSelector('.lesson-body');
  for (let i = 0; i < 14 && !(await page.locator('.question-prompt').count()); i++) { await page.keyboard.press('Enter'); await page.waitForTimeout(80); }
  check('Enter advances through a lesson to the first question', (await page.locator('.question-prompt').count()) === 1);
  await page.keyboard.press('1');
  await page.keyboard.press('Enter');
  check('number keys select an answer and Enter checks it', (await page.locator('.feedback').count()) === 1);
  await page.goto(BASE);
  await page.waitForSelector('.today-card');
  await page.keyboard.press('Tab');
  check('first Tab stop is a skip-to-content link', (await page.evaluate(() => document.activeElement.className)) === 'skip-link');
  const unlabeled = await page.evaluate(() => [...document.querySelectorAll('button, a, input, select')].filter((e) => !(e.textContent || '').trim() && !e.getAttribute('aria-label') && !e.getAttribute('title') && e.type !== 'hidden' && e.type !== 'file').length);
  check('every control on the dashboard has an accessible name', unlabeled === 0, `${unlabeled} unlabeled`);

  // ── Migration of real v1 data ──
  console.log('\nMigration');
  const v1 = { version: 1, onboarded: true, profile: { username: 'Old Student', avatarGlyph: 'Ω', avatarColor: '#2563eb', joinedAt: '2026-10-01' }, settings: { theme: 'light', dailyGoal: 20, sound: true, reducedMotion: false, autoHints: false }, xp: 135, weeklyXp: 40, weekId: '2026-11-02', league: 1, leagueHistory: [], streak: { current: 3, longest: 6, lastActiveDate: '2026-11-01' }, hearts: { current: 4, lastRegenAt: Date.now() }, lessons: { 'f-intro': { completions: 2, bestAccuracy: 1, correct: 10, answered: 10 }, 'f-quantities': { completions: 1, bestAccuracy: 0.8, correct: 4, answered: 5 }, 'f-si': { completions: 0, bestAccuracy: 0, correct: 0, answered: 0, resume: { stepIndex: 2, correct: 0, answered: 0, mistakes: 0, requeue: [] } } }, mistakes: { 'f-quant-q2': { questionId: 'f-quant-q2', lessonId: 'f-quantities', count: 1, lastAt: '2026-11-01T10:00:00.000Z', resolved: false } }, activity: { '2026-11-01': { xp: 40, lessons: 2, seconds: 500, correct: 14, answered: 15 } }, achievements: { 'first-lesson': '2026-10-30T10:00:00.000Z' }, simsExplored: { projectile: '2026-11-01T10:00:00.000Z' }, currentCourseId: 'foundations', practiceSessions: 2, perfectLessons: 2, mistakesResolved: 0 };
  const old = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await old.addInitScript(() => { try { localStorage.setItem('phylingo:test-daily-limit', '99'); } catch {} }); // many lessons in one sitting (dev builds only)
  await old.addInitScript((data) => { if (!localStorage.getItem('phylingo:v1')) localStorage.setItem('phylingo:v1', JSON.stringify(data)); }, v1);
  const op = await old.newPage();
  watch(op, 'migration');
  await op.goto(BASE);
  await op.waitForSelector('.today-card');
  await op.getByText('Your progress was upgraded').waitFor({ timeout: 5000 });
  const mig = await op.evaluate(() => ({ s: JSON.parse(localStorage.getItem('phylingo:v1')), backup: Object.keys(localStorage).filter((k) => k.startsWith('phylingo:backup:')) }));
  check('v1 progress survives the upgrade (XP, lessons, mistakes, achievements, profile)', mig.s.version === 4 && mig.s.xp === 135 && mig.s.lessons['f-intro'].completions === 2 && mig.s.achievements['first-lesson'] && mig.s.profile.username === 'Old Student' && !!mig.s.mistakes['f-quant-q2']);
  check('the original v1 data is kept as a backup', mig.backup.length === 1 && JSON.parse(await op.evaluate((k) => localStorage.getItem(k), mig.backup[0])).version === 1);
  check('v1 daily goal is rescaled (20 → 40 XP) and an in-progress lesson is still resumable', mig.s.settings.dailyGoal === 40 && mig.s.lessons['f-si'].resume.stepIndex === 3);
  check('the continue card resumes the v1 in-progress lesson', (await op.locator('.today-card').textContent()).includes('SI Units'));
  await shot(op, '30-migrated-dashboard', true);
  // Corrupt data: kept, not silently wiped.
  const bad = await browser.newContext();
  await bad.addInitScript(() => { try { localStorage.setItem('phylingo:test-daily-limit', '99'); } catch {} }); // many lessons in one sitting (dev builds only)
  await bad.addInitScript(() => { if (!localStorage.getItem('phylingo:v1')) localStorage.setItem('phylingo:v1', '{"xp": 500, "lessons": {'); });
  const bp = await bad.newPage();
  await bp.goto(BASE);
  await bp.waitForSelector('.onboarding');
  const kept = await bp.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('phylingo:corrupt:')).map((k) => localStorage.getItem(k)));
  check('unreadable saved data is parked for recovery instead of being discarded', kept.length === 1 && kept[0].includes('"xp": 500'));
  await old.close();
  await bad.close();

  s = await state(page);
  console.log(`\nFinal profile: ${s.xp} XP · level data ok · ${Object.values(s.lessons).filter((l) => l.completions).length} lessons · ${Object.keys(s.experiments).length} experiments · ${Object.keys(s.achievements).length} achievements · quests ${s.quests.items.map((q) => `${q.kind}:${q.progress}/${q.target}`).join(' ')}`);
  console.log(`XP ledger sums to total: ${s.xpLog.reduce((a, x) => a + x.amount, 0) === s.xp}`);
  const failed = checks.filter((c) => !c.ok);
  console.log(`\n${checks.length - failed.length}/${checks.length} checks passed · ${errors.length} console/page errors`);
  if (errors.length) console.log([...new Set(errors)].slice(0, 15).join('\n'));
  await browser.close();
  process.exit(failed.length || errors.length ? 1 : 0);
})().catch((e) => {
  console.error('E2E aborted:', e.message.split('\n').slice(0, 6).join('\n'));
  console.log('errors so far:', errors.slice(0, 10));
  process.exit(2);
});
