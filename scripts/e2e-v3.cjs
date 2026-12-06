/*
 * End-to-end checks for the v3 features, driven through the real UI of the dev build:
 * certificates (preview, PDF, image, print, name), daily and weekly challenges, the battle against
 * Piko, an engineering project, the tutor's offline study helper, retaking the placement test,
 * course finals and Uzbek course content.
 *   npm run dev   then   node scripts/e2e-v3.cjs [baseUrl] [screenshotDir]
 * The dev server must run WITHOUT VITE_TUTOR_ENDPOINT, so the tutor falls back to the study helper.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const { playSession, answerLabQuestions, passOpening } = require('./e2e-helpers.cjs');

const BASE = process.argv[2] || 'http://localhost:5173';
const OUT = process.argv[3] || null;
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const checks = [];
const errors = [];
const check = (name, ok, detail = '') => {
  checks.push({ name, ok });
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};
const shot = async (page, name, full = false) => OUT && page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full });
const state = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('phylingo:v1')));

// A v1 save from a student who learned on the 12 days before today (9/10 answers right each day).
function seed() {
  const days = {};
  for (let i = 1; i <= 12; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    days[k] = { xp: 30, lessons: 1, seconds: 600, correct: 9, answered: 10 };
  }
  const last = Object.keys(days).sort().at(-1);
  return {
    version: 1,
    onboarded: true,
    profile: { username: 'Ada', avatarGlyph: 'Ω', avatarColor: '#2563eb', joinedAt: '2026-10-01' },
    settings: { theme: 'light', dailyGoal: 20, sound: false, reducedMotion: true, autoHints: false },
    xp: 400,
    weeklyXp: 40,
    weekId: '2026-11-02',
    league: 1,
    leagueHistory: [],
    streak: { current: 12, longest: 12, lastActiveDate: last },
    hearts: { current: 5, lastRegenAt: Date.now() },
    lessons: Object.fromEntries(['f-intro', 'f-quantities', 'f-si', 'f-measurement', 'f-vectors'].map((id) => [id, { completions: 1, bestAccuracy: 1, correct: 5, answered: 5 }])),
    mistakes: {},
    activity: days,
    achievements: {},
    simsExplored: {},
    currentCourseId: 'foundations',
    practiceSessions: 0,
    perfectLessons: 0,
    mistakesResolved: 0,
  };
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  await ctx.addInitScript(() => { try { localStorage.setItem('phylingo:test-daily-limit', '99'); } catch {} }); // many lessons in one sitting (dev builds only)
  await ctx.addInitScript((d) => {
    if (!localStorage.getItem('phylingo:v1')) localStorage.setItem('phylingo:v1', JSON.stringify(d));
    window.__printed = 0;
    window.print = () => window.__printed++;
  }, seed());
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && !/favicon|fonts\.g/.test(m.text()) && errors.push(`console: ${m.text().slice(0, 200)} @ ${page.url()}`));

  // ── Certificates ──
  console.log('\nCertificates');
  await page.goto(`${BASE}/certificates`);
  await page.waitForSelector('[data-cert="streak-10"]');
  let s = await state(page);
  check('upgrading the save rebuilt 12 learning days and issued the 10-day certificate once', s.version === 4 && s.activeDays.length === 12 && !!s.certificates['streak-10'] && Object.keys(s.certificates).filter((k) => k === 'streak-10').length === 1);
  check('the 30-day certificate stays locked and says what it needs', (await page.getAttribute('[data-cert="streak-30"]', 'data-earned')) === 'false' && /30/.test(await page.textContent('[data-cert="streak-30"]')));
  check('the page states that certificates are not accredited', (await page.getByText(/not accredited/).count()) > 0);
  await page.getByLabel('Name on certificates').fill('Ada Lovelace');
  await page.getByLabel('Name on certificates').blur();
  await shot(page, 'v3-certificates', true);
  await page.goto(`${BASE}/certificates/streak-10`);
  await page.waitForSelector('canvas[data-ready="true"]', { timeout: 10000 });
  const label = await page.getAttribute('canvas.cert-canvas', 'aria-label');
  check('certificate preview shows the chosen name, the serial and the date', label.includes('Ada Lovelace') && label.includes(s.certificates['streak-10'].serial));
  await shot(page, 'v3-certificate');
  const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download PDF' }).click()]);
  const pdfBytes = fs.readFileSync(await pdf.path());
  check('PDF download is a complete PDF file', pdfBytes.slice(0, 8).toString() === '%PDF-1.4' && pdfBytes.toString('latin1').trimEnd().endsWith('%%EOF') && pdfBytes.length > 50_000, `${pdf.suggestedFilename()} ${pdfBytes.length} bytes`);
  const [png] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download image' }).click()]);
  const pngBytes = fs.readFileSync(await png.path());
  check('image download is a PNG', pngBytes.slice(1, 4).toString() === 'PNG');
  await page.getByRole('button', { name: 'Print' }).click();
  check('print opens the browser print dialog', (await page.evaluate(() => window.__printed)) === 1);
  await page.goto(`${BASE}/certificates/streak-30`);
  check('a locked certificate cannot be opened', await page.getByText('This certificate is still locked').waitFor({ timeout: 5000 }).then(() => true, () => false));

  // ── Daily and weekly challenges ──
  console.log('\nChallenges');
  await page.goto(`${BASE}/challenge/daily`);
  await playSession(page);
  s = await state(page);
  const xpAfterDaily = s.xp;
  check('the daily challenge completes and pays XP', s.dailyChallenge.done && s.dailyChallengesDone === 1 && s.xpLog.some((x) => x.id.startsWith('daily-challenge:')));
  await page.goto(`${BASE}/challenge/daily`);
  await playSession(page);
  s = await state(page);
  check('repeating the daily challenge pays nothing more', s.dailyChallengesDone === 1 && s.xpLog.filter((x) => x.id.startsWith('daily-challenge:')).length === 1 && s.xp >= xpAfterDaily);
  await page.goto(`${BASE}/challenge/weekly`);
  await playSession(page);
  s = await state(page);
  check('passing the weekly mixed challenge completes that weekly challenge', s.weekly.items.find((w) => w.kind === 'mixed')?.done === true);
  await page.goto(`${BASE}/compete`);
  await page.waitForSelector('[data-daily="done"]');
  check('Compete shows the daily challenge as done, the battle and the weekly list', (await page.locator('[data-battle-card]').count()) === 1 && (await page.locator('[data-weekly-kind]').count()) === s.weekly.items.length);
  await shot(page, 'v3-compete', true);

  // ── Battle ──
  console.log('\nBattle');
  await page.goto(`${BASE}/battle`);
  await page.getByRole('heading', { name: 'Challenge Piko' }).waitFor();
  check('the battle says Piko is a computer opponent', (await page.getByText(/computer opponent/i).count()) > 0);
  await page.locator('[data-untimed]').click();
  await page.getByRole('button', { name: /Start battle/ }).click();
  for (let i = 0; i < 5; i++) {
    await page.waitForSelector('[data-battle]');
    const right = Number(await page.getAttribute('[data-battle]', 'data-correct'));
    await page.locator('[data-battle] .choice').nth(right).click();
    await page.getByRole('button', { name: /Next question|See the result/ }).click();
  }
  await page.getByRole('heading', { name: /You won!|A draw|Piko won this one/ }).waitFor();
  s = await state(page);
  check('a battle is recorded and pays XP', s.battles.played === 1 && s.xpLog.some((x) => x.source === 'battle'), JSON.stringify(s.battles));
  await shot(page, 'v3-battle-result');

  // ── Project ──
  console.log('\nProjects');
  await page.goto(`${BASE}/create/pj-launcher`);
  await page.waitForSelector('[data-step]');
  check('the assessment is locked before the lab work and design tasks', (await page.getByText('Finish the laboratory work and every design task to unlock the assessment.').count()) === 1);
  const tasks = await page.locator('.project-step .lab-question').count();
  const solved = await answerLabQuestions(page);
  await page.waitForTimeout(300);
  s = await state(page);
  check('solved design tasks are recorded', (s.projects['pj-launcher']?.tasks.length ?? 0) === tasks && solved === tasks && tasks >= 3, `${tasks} tasks`);
  check('the assessment stays locked until the laboratory work is done too', (await page.getByText(/Laboratory: 0 of/).count()) === 1);
  await shot(page, 'v3-project', true);

  // ── Tutor without a server ──
  console.log('\nTutor');
  await page.goto(`${BASE}/tutor`);
  await page.waitForSelector('[data-tutor-status="not-configured"]');
  check('without a tutor server the page says the AI tutor is not set up', (await page.locator('[data-tutor-notice]').count()) === 1);
  await page.fill('#tutor-text', 'What is friction?');
  await page.keyboard.press('Enter');
  await page.waitForSelector('[data-helper]');
  const helper = await page.textContent('[data-helper]');
  check('the study helper answers from course material and is labelled as not AI', /not AI/.test(helper) && /Friction/.test(helper));

  // ── Course finals and placement ──
  console.log('\nFinals and placement');
  await page.goto(`${BASE}/course/mechanics/final`);
  check('a course final is locked until every lesson is done', await page.getByText('The final assessment is locked').waitFor({ timeout: 5000 }).then(() => true, () => false));
  await page.goto(`${BASE}/placement`);
  await page.getByRole('button', { name: /Start the assessment/ }).click();
  for (let i = 0; i < 12; i++) {
    await page.waitForSelector('[data-placement]');
    await page.getByRole('button', { name: 'I don’t know' }).click();
  }
  await page.waitForSelector('.skill-row');
  await page.getByRole('button', { name: /Use this learning path/ }).click();
  await page.waitForTimeout(400);
  s = await state(page);
  check('retaking the placement updates the level and keeps completed lessons', s.diagnostic.level === 1 && s.lessons['f-vectors'].completions === 1);

  // ── Uzbek content ──
  console.log('\nUzbek');
  await page.goto(`${BASE}/settings`);
  await page.getByRole('button', { name: 'Oʻzbekcha' }).click();
  await page.goto(`${BASE}/lesson/x-thrust`);
  await passOpening(page);
  await passOpening(page);
  await page.waitForSelector('.lesson-body');
  const intro = await page.textContent('.lesson-body');
  check('a v3 lesson opens in Uzbek', /Raketa harakati va tortish kuchi/.test(intro), intro.slice(0, 80));
  await shot(page, 'v3-uz-lesson');
  await page.goto(`${BASE}/formulas/x-thrust--1`);
  await page.waitForSelector('h1');
  check('the formula library example is in Uzbek', (await page.getByText(/Tortish kuchi 7.6 × 10⁶ N boʻlgan/).count()) === 1);
  await page.goto(`${BASE}/certificates/streak-10`);
  await page.waitForSelector('canvas[data-ready="true"]');
  const uzLabel = await page.getAttribute('canvas.cert-canvas', 'aria-label');
  check('the certificate is drawn in Uzbek with a readable date', /Yutuq sertifikati/.test(uzLabel) && /-yil \d+-[a-z]+/.test(uzLabel), uzLabel.slice(0, 120));
  await shot(page, 'v3-uz-certificate');

  check('no console or page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  const passed = checks.filter((c) => c.ok).length;
  console.log(`\n${passed}/${checks.length} checks passed`);
  await browser.close();
  process.exit(passed === checks.length ? 0 : 1);
})().catch((e) => {
  console.error('E2E aborted:', e.message);
  console.error('errors so far:', errors);
  process.exit(1);
});
