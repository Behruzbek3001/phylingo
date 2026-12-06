/*
 * Piko's voice in a real browser, without spending anything: /api/voice is answered here with a
 * short silent WAV, as the server would answer with ElevenLabs audio. Checks the three modes, mute,
 * stopping on screen change, missing credentials, and that no student data is sent to the voice.
 *   npm run dev   then   node scripts/e2e-voice.cjs [baseUrl]
 */
const { chromium } = require('playwright');
const { answerCurrent, passOpening } = require('./e2e-helpers.cjs');

const BASE = process.argv[2] || 'http://localhost:5173';
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};

/** 1.5 s of silence as a WAV file. */
function silentWav(seconds = 1.5, rate = 8000) {
  const n = Math.round(seconds * rate);
  const b = Buffer.alloc(44 + n);
  b.write('RIFF', 0);
  b.writeUInt32LE(36 + n, 4);
  b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate, 28);
  b.writeUInt16LE(1, 32);
  b.writeUInt16LE(8, 34);
  b.write('data', 36);
  b.writeUInt32LE(n, 40);
  b.fill(128, 44);
  return b;
}

(async () => {
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const errors = [];
  const open = async ({ mode, voice }) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const requests = [];
    await ctx.route('**/api/voice/health', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ languages: voice ? ['en'] : [] }) }));
    await ctx.route(/\/api\/voice\?/, (r) => {
      requests.push(decodeURIComponent(new URL(r.request().url()).searchParams.get('text') || ''));
      return voice ? r.fulfill({ status: 200, contentType: 'audio/wav', body: silentWav() }) : r.fulfill({ status: 503, contentType: 'application/json', body: '{"error":{"code":"voice-off"}}' });
    });
    await ctx.addInitScript((m) => {
      try {
        localStorage.setItem('phylingo:test-daily-limit', '99');
        if (localStorage.getItem('phylingo:v1')) return;
        localStorage.setItem('phylingo:v1', JSON.stringify({ version: 4, onboarded: true, profile: { username: 'Zebuniso Secret', avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-10-01' }, settings: { theme: 'light', language: 'en', narrationMode: m, narration: m !== 'off', timezone: 'Asia/Tashkent' }, xp: 0, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'mechanics', unlocked: ['m-displacement'] }));
      } catch {
        /* about:blank */
      }
    }, mode);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    return { ctx, page, requests };
  };

  console.log('\nGuided mode with Piko’s voice');
  {
    const { ctx, page, requests } = await open({ mode: 'guided', voice: true });
    await page.goto(BASE + '/lesson/m-displacement');
    await passOpening(page);
    await passOpening(page);
    await page.waitForSelector('.lesson-shell');
    // The title, then the opening question (each line is a separate clip).
    await page.waitForFunction(() => true, null, { timeout: 100 });
    for (let i = 0; i < 20 && !requests.some((t) => /15 metres east/.test(t)); i++) await page.waitForTimeout(250);
    check('Guided: Piko reads the title and the opening question by itself, through the server voice', requests.some((t) => /15 metres east/.test(t)), requests.join(' | ').slice(0, 140));
    check('only authored lesson text is sent: never the student’s name', requests.every((t) => !/Zebuniso|Secret/.test(t)));
    const before = requests.length;
    await page.getByRole('button', { name: 'Mute Piko' }).click();
    await page.locator('.footer-btn').click();
        await page.waitForTimeout(520);
    await page.waitForTimeout(1200);
    check('Mute stops Piko at once and nothing more is spoken', requests.length === before && (await page.getByRole('button', { name: 'Unmute Piko' }).count()) === 1);
    await page.getByRole('button', { name: 'Unmute Piko' }).click();
    // Go to the displacement question and answer +40 m: the clue is spoken, not the answer.
    for (let i = 0; i < 20 && !(await page.locator('.question-prompt', { hasText: 'x = 15' }).count()); i++) {
      if (await page.locator('.question-prompt').count()) {
        const c = page.locator('.choices .choice');
        if (await c.count()) await c.first().click();
        else if (await page.locator('.number-input').count()) await page.locator('.number-input').fill('1');
        else break;
        await page.locator('.footer-btn').click();
        await page.waitForTimeout(520);
        if (await page.getByRole('button', { name: 'Try again' }).count()) await page.getByRole('button', { name: 'Show the answer' }).click();
      }
      await page.locator('.footer-btn').click();
        await page.waitForTimeout(520);
      await page.waitForTimeout(120);
    }
    const n0 = requests.length;
    await page.locator('.number-input').fill('40');
    await page.locator('.footer-btn').click();
        await page.waitForTimeout(520);
    for (let i = 0; i < 20 && !requests.slice(n0).some((t) => /40 (m|metres), is right/.test(t)); i++) await page.waitForTimeout(250);
    const spoken = requests.slice(n0).join(' | ');
    check('after +40 m, Piko speaks the specific clue (right size, check the direction)', /size, 40 (m|metres), is right/.test(spoken), spoken.slice(0, 120));
    check('the clue gives a retry before any answer', (await page.getByRole('button', { name: 'Try again' }).count()) === 1 && !/−40 m/.test(await page.locator('[data-feedback="clue"]').innerText()));
    const n1 = requests.length;
    await page.goto(BASE + '/practice');
    await page.waitForTimeout(1200);
    const playing = await page.evaluate(() => [...document.querySelectorAll('audio')].some((a) => !a.paused));
    check('changing screen stops Piko immediately', requests.length === n1 && !playing);
    await ctx.close();
  }

  console.log('\nWrong answer narration (the café question)');
  for (const lang of ['en', 'uz']) {
    const { ctx, page, requests } = await open({ mode: 'guided', voice: true });
    await page.addInitScript((l) => {
      try {
        const s = JSON.parse(localStorage.getItem('phylingo:v1'));
        s.settings.language = l;
        localStorage.setItem('phylingo:v1', JSON.stringify(s));
      } catch {}
    }, lang);
    await page.goto(BASE + '/lesson/m-position');
    await passOpening(page);
    await passOpening(page);
    await page.waitForSelector('.lesson-shell');
    for (let i = 0; i < 25 && !(await page.locator('.question-prompt', { hasText: /150/ }).count()); i++) {
      if ((await page.locator('.question-prompt').count()) && !(await page.locator('.feedback').count())) {
        await page.waitForFunction(() => window.__phylingo);
        await answerCurrent(page, true);
      }
      await page.locator('.footer-btn').click();
        await page.waitForTimeout(520);
      await page.waitForTimeout(150);
    }
    await page.waitForTimeout(1500);
    const before = requests.length;
    const statsBefore = await page.evaluate(() => window.__narration().spoken);
    await page.locator('.choices .choice', { hasText: /\+150 m$/ }).first().click();
    // Tap Check several times quickly (the first tap grades; the rest must do nothing).
    for (let k = 0; k < 4; k++) await page.locator('.footer-btn').click({ force: true }).catch(() => {});
    await page.locator('.feedback [data-piko-speaker]').waitFor();
    // v7 speaks a line sentence by sentence (with a pause after each), so wait until Piko is quiet.
    const quiet = async () => {
      for (let i = 0; i < 60; i++) {
        await page.waitForTimeout(250);
        if ((await page.evaluate(() => window.__narration?.().phase ?? 'idle')) === 'idle') break;
      }
    };
    for (let i = 0; i < 20 && requests.length === before; i++) await page.waitForTimeout(200);
    await quiet();
    // English has Piko's server voice in this test; Uzbek has none configured, so the device voice
    // (or text only) is used and nothing goes to the server.
    const said = (lang === 'en' ? requests.slice(before) : await page.evaluate(() => window.__narration().last)).join(' ');
    const expected = lang === 'en' ? /^Let’s check the direction\. North is positive\. Which sign tells us the café is south of the library\?$/ : /^Keling, yoʻnalishni tekshiramiz\. Shimol — musbat\./;
    check(`${lang}: one wrong answer speaks exactly the clue, once`, expected.test(said), said);
    check(`${lang}: nothing else is spoken (no labels, keys or page text)`, (await page.evaluate(() => window.__narration().spoken)) - statsBefore === 1);
    const caption = await page.locator('.feedback .piko-bubble-text').first().innerText();
    check(`${lang}: the clue is shown in Piko’s caption bubble`, expected.test(caption.trim()) || said.startsWith(caption.trim()), caption);
    const hearts = await page.evaluate(() => JSON.parse(localStorage.getItem('phylingo:v1')).hearts.current);
    check(`${lang}: repeated taps cost one heart, not several`, hearts === 4, String(hearts));
    // Replay is deliberate and speaks it again.
    const n0 = await page.evaluate(() => window.__narration().spoken);
    const r0 = requests.length;
    await page.locator('.feedback [data-piko-speaker]').getByRole('button').first().click();
    for (let i = 0; i < 10 && lang === 'en' && requests.length === r0; i++) await page.waitForTimeout(200);
    await quiet();
    const n1 = await page.evaluate(() => window.__narration());
    check(`${lang}: Replay speaks the same line again on request`, n1.spoken === n0 + 1 && n1.last.join(' ') === (lang === 'en' ? requests.slice(r0).join(' ') || said : said) && (lang !== 'en' || requests.length > r0));
    if (lang === 'uz') check('uz: Uzbek is never sent to the English server voice', requests.length === before);
    // Leaving the screen stops Piko; a late clip for the old card never plays.
    const r1 = requests.length;
    await page.goto(BASE + '/practice');
    await page.waitForTimeout(1500);
    const playing = await page.evaluate(() => [...document.querySelectorAll('audio')].some((a) => !a.paused));
    const deviceSpeaking = await page.evaluate(() => 'speechSynthesis' in window && speechSynthesis.speaking);
    check(`${lang}: navigating away stops speech, nothing stale plays`, !playing && !deviceSpeaking && requests.length === r1);
    await ctx.close();
  }

  console.log('\nTap to listen');
  {
    const { ctx, page, requests } = await open({ mode: 'tap', voice: true });
    await page.goto(BASE + '/lesson/m-displacement');
    await passOpening(page);
    await passOpening(page);
    await page.waitForSelector('.lesson-shell');
    await page.waitForTimeout(1500);
    check('Tap to listen: nothing plays by itself', requests.length === 0);
    await page.getByRole('button', { name: 'Listen' }).first().click();
    await page.waitForTimeout(800);
    check('the Listen button plays Piko’s voice', requests.length > 0);
    await ctx.close();
  }

  console.log('\nOff, and missing credentials');
  {
    const { ctx, page, requests } = await open({ mode: 'off', voice: true });
    await page.goto(BASE + '/lesson/m-displacement');
    await passOpening(page);
    await passOpening(page);
    await page.waitForSelector('.lesson-shell');
    check('Off: no Listen buttons and no audio', (await page.getByRole('button', { name: 'Listen' }).count()) === 0 && requests.length === 0);
    await ctx.close();
  }
  {
    const { ctx, page, requests } = await open({ mode: 'guided', voice: false });
    await page.goto(BASE + '/settings#voice');
    await page.locator('#voice').waitFor();
    const note = await page.locator('#voice').innerText();
    check('without ElevenLabs credentials Settings says so', /not available for this language yet|No voice is available|not available in this language on this device/.test(note), note.split('\n').pop());
    await page.goto(BASE + '/lesson/m-displacement');
    await passOpening(page);
    await passOpening(page);
    await page.waitForSelector('.lesson-shell');
    await page.waitForTimeout(1200);
    check('…the server voice is never requested, and the lesson works as text', requests.length === 0 && (await page.locator('.lesson-hook').count()) === 1);
    await ctx.close();
  }

  console.log(`\n${failed ? `${failed} FAILED` : 'all passed'} · ${errors.length} page errors`);
  if (errors.length) console.log(errors.slice(0, 5).join('\n'));
  await browser.close();
  process.exit(failed || errors.length ? 1 : 0);
})().catch((e) => {
  console.error('ERROR', e);
  process.exit(1);
});
