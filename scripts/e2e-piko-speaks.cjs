/*
 * v7: Piko visibly speaks. Runs without spending anything:
 *   - the server voice (/api/voice) is answered with a WAV of tone bursts separated by silence, so
 *     the mouth must open on sound and close in the silences (Web Audio loudness);
 *   - the device voice is a stub speech engine with real start / word-boundary / end events.
 * Checks: the face shows before the first word, the mouth moves only while audible and closes on
 * pauses, stop, end and error; stop mid-sentence and replay; moving to the next step; a hidden tab
 * (no resume on return); voice Off; language switch; a late response never plays an old line;
 * missing Uzbek voice shows the same message in the lesson and in Settings; reduced motion shows a
 * still portrait with a speaking indicator; Uzbek speech uses Uzbek unit words.
 *   npx vite --port 5179   then   node scripts/e2e-piko-speaks.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'http://localhost:5179';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** 0.3 s tone, 0.35 s silence, 0.3 s tone: a "spoken" sentence with a pause inside. */
function burstWav(rate = 16000) {
  const segs = [[0.3, true], [0.35, false], [0.3, true], [0.1, false]];
  const n = Math.round(segs.reduce((a, [s]) => a + s, 0) * rate);
  const b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28);
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  let i = 0;
  for (const [sec, on] of segs) for (let k = 0; k < Math.round(sec * rate); k++, i++) b.writeInt16LE(on ? Math.round(12000 * Math.sin((2 * Math.PI * 220 * i) / rate)) : 0, 44 + i * 2);
  return b;
}

/** A speech engine with real event timing: start after 120 ms, a boundary per word every 140 ms, end after the last word. */
const SYNTH_STUB = (voiceLangs) => {
  const voices = voiceLangs.map((l, i) => ({ voiceURI: 'stub-' + l, name: 'Stub ' + l, lang: l === 'uz' ? 'uz-UZ' : 'en-GB', localService: true, default: i === 0 }));
  let timers = [];
  let current = null;
  window.__said = [];
  const synth = {
    speaking: false,
    pending: false,
    paused: false,
    getVoices: () => voices,
    speak(u) {
      current = u;
      window.__said.push(u.text);
      const words = u.text.split(/\s+/).filter(Boolean);
      timers.push(setTimeout(() => { this.speaking = true; u.onstart && u.onstart({}); }, 120));
      words.forEach((w, k) => timers.push(setTimeout(() => u.onboundary && u.onboundary({ name: 'word', charIndex: 0 }), 140 + k * 140)));
      timers.push(setTimeout(() => { this.speaking = false; current = null; u.onend && u.onend({}); }, 200 + words.length * 140));
    },
    cancel() {
      timers.forEach(clearTimeout);
      timers = [];
      if (current && current.onerror) current.onerror({ error: 'interrupted' });
      current = null;
      this.speaking = false;
    },
    pause() {},
    resume() {},
    addEventListener() {},
    removeEventListener() {},
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
};

(async () => {
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const errors = [];
  const open = async ({ lang = 'en', mode = 'tap', server = false, voices = ['en', 'uz'], reduced = false, lesson = 'm-position' }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
    const requests = [];
    await ctx.route('**/api/voice/health', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ languages: server ? ['en'] : [] }) }));
    await ctx.route(/\/api\/voice\?/, async (r) => {
      requests.push(decodeURIComponent(new URL(r.request().url()).searchParams.get('text') || ''));
      await sleep(250); // the audio takes a moment to arrive: Piko waits silently
      return r.fulfill({ status: 200, contentType: 'audio/wav', body: burstWav() });
    });
    await ctx.addInitScript(SYNTH_STUB, voices);
    await ctx.addInitScript(([l, m]) => {
      try {
        localStorage.setItem('phylingo:test-daily-limit', '99');
        if (localStorage.getItem('phylingo:v1')) return;
        localStorage.setItem('phylingo:v1', JSON.stringify({ version: 4, onboarded: true, profile: { username: 'Ada', avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-10-01' }, settings: { theme: 'light', language: l, narrationMode: m, narration: m !== 'off', timezone: 'Asia/Tashkent' }, xp: 0, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'mechanics' }));
      } catch {}
    }, [lang, mode]);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`${BASE}/lesson/${lesson}`);
    await page.locator('[data-opening-start]').click(); // v7: every lesson opens with its picture and prediction
    await page.locator('[data-piko-speaker]').first().waitFor();
    return { ctx, page, requests };
  };
  /** Samples the speaker's phase and mouth every 25 ms. */
  const record = (page, sel = '[data-piko-speaker]') =>
    page.evaluate((sel) => {
      window.__log = [];
      window.__rec = setInterval(() => {
        const el = document.querySelector(sel);
        window.__log.push(el ? `${el.dataset.phase}:${el.dataset.mouth}` : 'none');
      }, 25);
    }, sel);
  const stopRecord = (page) => page.evaluate(() => (clearInterval(window.__rec), window.__log));

  console.log('\nDevice voice (stub with word events)');
  {
    const { ctx, page } = await open({});
    const speaker = page.locator('[data-piko-speaker]').first();
    check('Piko’s face is on screen before anything is said', (await speaker.locator('svg.piko').count()) === 1 && (await speaker.getAttribute('data-phase')) === 'idle');
    await record(page);
    await speaker.getByRole('button', { name: /Listen/ }).click();
    await sleep(2600);
    const log = await stopRecord(page);
    const firstSpeak = log.findIndex((x) => x.startsWith('speaking'));
    const opened = log.filter((x) => /^speaking:[123]/.test(x)).length;
    const closedGap = log.filter((x) => /^gap:0$/.test(x)).length;
    check('the face is shown, mouth closed, before the first audible word', firstSpeak > 0 && log.slice(0, firstSpeak).every((x) => /:0$/.test(x)), log.slice(0, 6).join(' '));
    check('the mouth moves while the line is audible', opened >= 5, `${opened} open samples`);
    check('the mouth closes in the pause between sentences', closedGap >= 2 || log.some((x) => x === 'gap:0'), `${closedGap} gap samples`);
    if (OUT) await page.screenshot({ path: `${OUT}/v7-piko-speaking-390-en.png` });

    // Stop mid-sentence, then replay.
    await speaker.getByRole('button', { name: /Listen/ }).click().catch(() => {});
    await sleep(500);
    const mid = await speaker.getAttribute('data-phase');
    await speaker.getByRole('button', { name: /Stop/ }).click();
    await sleep(60);
    check('Stop mid-sentence: silent at once, mouth closed', mid !== 'idle' && (await speaker.getAttribute('data-phase')) === 'idle' && (await speaker.getAttribute('data-mouth')) === '0', `was ${mid}`);
    await speaker.getByRole('button', { name: /Listen/ }).click();
    await sleep(400);
    check('Replay starts the line again', ['speaking', 'loading', 'gap'].includes(await speaker.getAttribute('data-phase')));

    // Move to the next step while speaking.
    await page.locator('.footer-btn').click();
    await sleep(150);
    const stats = await page.evaluate(() => window.__narration?.());
    check('moving to the next step stops Piko', stats?.phase === 'idle' && !stats.owner, JSON.stringify(stats && { phase: stats.phase, owner: stats.owner }));

    // Hidden tab, and no resume on return.
    await page.goto(`${BASE}/lesson/m-position`);
    await page.locator('[data-opening-start]').click(); // v7: every lesson opens with its picture and prediction
    await page.locator('[data-piko-speaker]').first().waitFor();
    await page.locator('[data-piko-speaker]').first().getByRole('button', { name: /Listen/ }).click();
    await sleep(300);
    await page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await sleep(60);
    const hidden = await page.evaluate(() => window.__narration().phase);
    await page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await sleep(500);
    check('hiding the tab stops Piko, and returning does not resume', hidden === 'idle' && (await page.evaluate(() => window.__narration().phase)) === 'idle');

    // A late event for an old line never plays it.
    await page.evaluate(() => (window.__said = []));
    await page.locator('[data-piko-speaker]').first().getByRole('button', { name: /Listen/ }).click();
    await sleep(60); // before the stub's onstart
    await page.locator('[data-piko-speaker]').first().getByRole('button', { name: /Stop/ }).click();
    await sleep(600);
    check('a line stopped before it started never starts later', (await page.evaluate(() => window.__narration().phase)) === 'idle');
    await ctx.close();
  }

  console.log('\nServer voice (audio loudness drives the mouth)');
  {
    const { ctx, page, requests } = await open({ server: true });
    const speaker = page.locator('[data-piko-speaker]').first();
    await record(page);
    await speaker.getByRole('button', { name: /Listen/ }).click();
    await sleep(2200);
    const log = await stopRecord(page);
    const loadingFirst = log.findIndex((x) => x.startsWith('loading'));
    const speakingIdx = log.findIndex((x) => x.startsWith('speaking'));
    check('while audio loads Piko waits silently (mouth closed)', loadingFirst >= 0 && log.filter((x) => x.startsWith('loading')).every((x) => x.endsWith(':0')));
    const during = log.slice(speakingIdx).filter((x) => x.startsWith('speaking'));
    check('the mouth opens on sound and closes on the silence inside the audio', during.some((x) => /:[123]$/.test(x)) && during.some((x) => /:0$/.test(x)), `${during.filter((x) => /:[123]$/.test(x)).length} open / ${during.filter((x) => /:0$/.test(x)).length} closed`);
    check('the server was asked for sentences, not the whole card at once', requests.length >= 1 && requests.every((r) => r.length < 400));
    await ctx.close();
  }

  console.log('\nGuided mode, language switch, voice Off');
  {
    const { ctx, page } = await open({ mode: 'guided' });
    await sleep(1200);
    const g = await page.evaluate(() => window.__narration());
    check('Guided: the opening line plays on the visible speaker', g.owner && g.owner.startsWith('intro:') && (await page.locator(`[data-piko-speaker="${g.owner}"]`).count()) === 1, g.owner);
    // Switch language from the app (Settings → Language is a store update): use the dev hook.
    await page.evaluate(() => window.__settings({ language: 'uz' }));
    await sleep(100);
    const afterLang = await page.evaluate(() => window.__narration().phase);
    check('switching language stops Piko', afterLang === 'idle', afterLang);
    await page.evaluate(() => window.__settings({ language: 'en', narrationMode: 'tap' }));
    await page.locator('[data-piko-speaker]').first().getByRole('button', { name: /Listen/ }).click();
    await sleep(300);
    await page.evaluate(() => window.__settings({ narrationMode: 'off' }));
    await sleep(80);
    check('turning voice Off stops Piko', (await page.evaluate(() => window.__narration().phase)) === 'idle');
    await ctx.close();
  }

  console.log('\nUzbek: unit words, and a device with no Uzbek voice');
  {
    const { ctx, page } = await open({ lang: 'uz' });
    await page.locator('[data-piko-speaker]').first().getByRole('button', { name: /tinglash|Tinglash|Listen/ }).click();
    await sleep(2500);
    const said = (await page.evaluate(() => window.__said)).join(' ');
    check('Uzbek speech never uses English math or unit words', !/\b(metres|equals|seconds|minus one)\b/.test(said), said.slice(0, 140));
    await ctx.close();
  }
  {
    const { ctx, page } = await open({ lang: 'uz', voices: ['en'] });
    const speaker = page.locator('[data-piko-speaker]').first();
    await sleep(500);
    const msgLesson = (await speaker.locator('[data-voice="unavailable"]').innerText().catch(() => '')).trim();
    check('no Uzbek voice: the lesson says so, and the text stays readable', msgLesson.length > 20 && (await page.locator('.lesson-hero h1').innerText()).length > 3, msgLesson);
    if (OUT) await page.screenshot({ path: `${OUT}/v7-piko-no-uz-voice-390.png` });
    await page.goto(`${BASE}/settings#voice`);
    await page.locator('[data-settings="voice"]').waitFor();
    const msgSettings = await page.locator('[data-settings="voice"]').innerText();
    check('Settings shows the same message', msgSettings.includes(msgLesson), msgLesson);
    await ctx.close();
  }

  console.log('\nReduced motion');
  {
    const { ctx, page } = await open({ reduced: true });
    const speaker = page.locator('[data-piko-speaker]').first();
    await speaker.getByRole('button', { name: /Listen/ }).click();
    await sleep(700);
    const svgMouth = await speaker.locator('svg.piko').getAttribute('data-mouth');
    check('reduced motion: a still portrait (no moving mouth) with a speaking indicator', svgMouth === '' && (await speaker.locator('.piko-speaking-dot').count()) === 1 && /Piko is speaking/.test(await speaker.innerText()));
    if (OUT) await page.screenshot({ path: `${OUT}/v7-piko-reduced-390.png` });
    await ctx.close();
  }

  console.log(`\n${failed ? `${failed} FAILED` : 'all passed'} · ${errors.length} page errors`);
  if (errors.length) console.log(errors.slice(0, 6).join('\n'));
  await browser.close();
  process.exit(failed || errors.length ? 1 : 0);
})().catch((e) => {
  console.error('ERROR', e);
  process.exit(1);
});
