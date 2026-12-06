const { passOpening } = require('./e2e-helpers.cjs');
/*
 * Tutor page end to end, in both modes. Needs four terminals in the project folder:
 *   1. npm run dev                          port 5173, no tutor configured → study helper
 *   2. npm run mock:model                   stand-in for the model API on port 8799
 *   3. cd server  then  npm run start:mock  the real tutor server on 8787, using server/.env.mock
 *   4. npm run dev:tutor                    port 5174, wired to the tutor server (.env.tutor)
 * then: npm run test:tutor   (or node scripts/e2e-tutor.cjs [screenshotDir])
 * This checks the page, the server and the request it sends; it says nothing about real model answers.
 */
const { chromium } = require('playwright');
const S = process.argv[2] || null;
const seed = { version: 1, onboarded: true, profile: { username: 'Test', avatarGlyph: 'Ω', avatarColor: '#2563eb', joinedAt: '2026-10-01' }, settings: { theme: 'light', dailyGoal: 20, sound: false, reducedMotion: true, autoHints: false }, xp: 135, weeklyXp: 40, weekId: '2026-11-02', league: 1, leagueHistory: [], streak: { current: 3, longest: 6, lastActiveDate: '2026-11-01' }, hearts: { current: 4, lastRegenAt: Date.now() }, lessons: { 'f-intro': { completions: 2, bestAccuracy: 1, correct: 10, answered: 10 }, 'f-quantities': { completions: 1, bestAccuracy: 0.6, correct: 3, answered: 5 } }, mistakes: { 'f-quant-q2': { questionId: 'f-quant-q2', lessonId: 'f-quantities', count: 2, lastAt: '2026-11-01T10:00:00.000Z', resolved: false } }, activity: { '2026-11-01': { xp: 40, lessons: 2, seconds: 500, correct: 13, answered: 15 } }, achievements: {}, simsExplored: {}, currentCourseId: 'foundations', practiceSessions: 0, perfectLessons: 0, mistakesResolved: 0 };
let fails = 0;
const check = (name, ok) => { console.log(ok ? 'PASS' : 'FAIL', name); if (!ok) fails++; };
/** Fails early, naming the missing terminal, if one of the four servers is not running. */
async function preflight() {
  const need = [
    ['http://localhost:5173/', 'terminal 1: npm run dev'],
    ['http://127.0.0.1:8799/', 'terminal 2: npm run mock:model', 'POST'],
    ['http://localhost:8787/health', 'terminal 3: cd server, then npm run start:mock'],
    ['http://localhost:5174/', 'terminal 4: npm run dev:tutor'],
  ];
  const missing = [];
  for (const [url, how, method] of need) {
    try {
      await fetch(url, method ? { method, body: JSON.stringify({ system: '', messages: [{ content: '' }] }) } : {});
    } catch {
      missing.push(`  ${url} is not answering. Start it with: ${how}`);
    }
  }
  if (missing.length) {
    console.error('Cannot run the tutor test yet:\n' + missing.join('\n'));
    process.exit(2);
  }
}

(async () => {
  await preflight();
  const browser = await chromium.launch();
  for (const [port, label] of [[5173, 'fallback'], [5174, 'ai']]) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.addInitScript(() => { try { localStorage.setItem('phylingo:test-daily-limit', '99'); } catch {} });
    await page.addInitScript((d) => { if (!localStorage.getItem('phylingo:v1')) localStorage.setItem('phylingo:v1', JSON.stringify(d)); }, seed);
    await page.goto(`http://localhost:${port}/tutor`);
    await page.waitForSelector('[data-tutor-status]:not([data-tutor-status="checking"])');
    const status = await page.getAttribute('[data-tutor-status]', 'data-tutor-status');
    check(`${label}: status`, label === 'ai' ? status === 'ready' : status === 'not-configured');
    await page.fill('#tutor-text', 'What is friction and why does it oppose motion?');
    await page.keyboard.press('Enter');
    if (label === 'fallback') {
      await page.waitForSelector('[data-helper]');
      const txt = await page.textContent('[data-helper]');
      check('fallback: labelled not AI', /not AI/.test(txt));
      check('fallback: found friction material', /riction/.test(txt));
      if (S) await page.screenshot({ path: `${S}/tutor-fallback.png` });
      await page.click('[data-mode="plan"]');
      await page.click('button[aria-label="Send"]');
      await page.waitForFunction(() => document.querySelectorAll('[data-helper]').length === 2);
      check('fallback: plan uses progress', /Fix your mistakes|Practise|Re-read|Next up/.test(await page.locator('[data-helper]').nth(1).textContent()));
    } else {
      await page.waitForSelector('[data-tutor-reply="explain"]');
      const txt = await page.textContent('[data-tutor-reply="explain"]');
      check('ai: shows answer', /Inertia/.test(txt) && /AI answer/.test(txt));
      check('ai: bullet list rendered', (await page.locator('[data-tutor-reply="explain"] li').count()) === 2);
      // hints
      await page.click('[data-mode="hint"]');
      await page.fill('#tutor-text', 'A car accelerates from 5 m/s at 2 m/s² for 4 s. Find v.');
      await page.keyboard.press('Enter');
      await page.waitForSelector('[data-next-hint]');
      check('ai: hint 1 shown', /Hint 1 of 3/.test(await page.locator('[data-tutor-reply="hint"]').last().textContent()));
      await page.click('[data-next-hint]');
      await page.waitForFunction(() => document.querySelectorAll('[data-tutor-reply="hint"]').length === 2);
      check('ai: hint 2 shown', /v = u \+ at/.test(await page.locator('[data-tutor-reply="hint"]').last().textContent()));
      // diagnose via recent mistake
      await page.click('[data-mode="diagnose"]');
      await page.fill('#tutor-text', 'v = 36 km/h for 2 s. I said a = 18 m/s².');
      await page.keyboard.press('Enter');
      await page.waitForSelector('[data-tutor-reply="diagnose"]');
      check('ai: diagnosis category badge', /Units/.test(await page.textContent('[data-tutor-reply="diagnose"]')));
      await page.getByRole('button', { name: /Show summary/ }).click();
      check('ai: context panel visible', /Weak topics/.test(await page.textContent('[data-tutor-context]')));
      if (S) await page.screenshot({ path: `${S}/tutor-ai.png`, fullPage: true });
      // server down → error + fallback
      await page.route('http://localhost:8787/tutor', (r) => r.abort());
      await page.click('[data-mode="explain"]');
      await page.fill('#tutor-text', 'Explain momentum');
      await page.keyboard.press('Enter');
      await page.waitForSelector('[role="alert"]', { timeout: 15000 });
      check('ai: network error shown with retry', /could not be reached/i.test(await page.textContent('[role="alert"]')) && (await page.locator('[role="alert"] button').count()) === 1);
      check('ai: helper fallback after error', (await page.locator('[data-helper]').count()) >= 1);
      // Uzbek
      await page.unroute('http://localhost:8787/tutor');
      await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('phylingo:v1')); s.settings.language = 'uz'; localStorage.setItem('phylingo:v1', JSON.stringify(s)); });
      await page.reload();
      await page.waitForSelector('[data-tutor-status="ready"]');
      await page.fill('#tutor-text', 'Inersiya nima?');
      await page.keyboard.press('Enter');
      await page.waitForSelector('[data-tutor-reply="explain"]');
      check('ai: uzbek reply', /Inersiya/.test(await page.textContent('[data-tutor-reply="explain"]')));
      if (S) await page.screenshot({ path: `${S}/tutor-uz.png` });

      // Ask Piko inside a lesson: the AI sees the question on screen and nothing about the learner.
      await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('phylingo:v1')); s.settings.language = 'en'; s.unlocked = [...(s.unlocked || []), 'm-newton']; localStorage.setItem('phylingo:v1', JSON.stringify(s)); });
      const bodies = [];
      page.on('request', (r) => r.url().endsWith('/tutor') && r.method() === 'POST' && bodies.push(r.postData() || ''));
      await page.goto(`http://localhost:${port}/lesson/m-newton`);
      await passOpening(page);
      await passOpening(page);
      await page.waitForSelector('.lesson-body');
      for (let i = 0; i < 12 && !(await page.locator('.lesson-footer button', { hasText: 'Check' }).count()); i++) await page.locator('.lesson-footer .footer-btn').click();
      await page.getByRole('button', { name: 'Ask Piko' }).click();
      await page.getByRole('button', { name: 'Explain this simply' }).click();
      await page.locator('.piko-answer').waitFor({ timeout: 20000 });
      check('ask piko: the AI answer is labelled as AI', /Answered by Piko’s AI tutor/.test(await page.locator('.piko-answer').innerText()));
      const sent = bodies.length ? JSON.parse(bodies[bodies.length - 1]) : {};
      check('ask piko: only the question is sent, not the learner', sent.mode === 'explain' && !sent.context && !bodies[bodies.length - 1].includes(seed.profile.username) && /Passengers/.test(sent.message || ''));
      await page.route('http://localhost:8787/tutor', (r) => r.abort());
      await page.getByRole('button', { name: 'Show another example' }).click();
      await page.waitForFunction(() => /could not answer just now/.test(document.querySelector('.piko-answer')?.textContent || ''), null, { timeout: 15000 }).catch(() => {});
      check('ask piko: if the AI fails, the help comes from the lesson and says so', /could not answer just now/.test(await page.locator('.piko-answer').innerText()));
    }
    check(`${label}: no console errors`, errors.filter((e) => !/ERR_FAILED/.test(e)).length === 0);
    // The two blocked requests of the simulated outage are expected.
    if (errors.some((e) => !/ERR_FAILED/.test(e))) console.log(errors.slice(0, 5));
  }
  await browser.close();
  process.exit(fails ? 1 : 0);
})();
