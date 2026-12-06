/*
 * v7 lesson openings: picture, Piko pointing at one detail, two sentences and a prediction; Start
 * enters the lesson, saved work offers "Resume at step n of m", the first step offers "Watch the
 * opening again" and shows the learner's own prediction. No credit strip on learner-facing
 * pictures; /credits lists every picture. EN and UZ, phone and desktop, reduced motion.
 *   npx vite --port 5179   then   node scripts/e2e-openings.cjs [baseUrl] [screenshotDir]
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

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const open = async ({ lang = 'en', width = 390, height = 844, reduced = false, mode = 'tap' }) => {
    const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
    await ctx.route('**/api/voice/health', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ languages: [] }) }));
    await ctx.addInitScript(([l, m]) => {
      try {
        localStorage.setItem('phylingo:test-daily-limit', '99');
        if (localStorage.getItem('phylingo:v1')) return;
        localStorage.setItem('phylingo:v1', JSON.stringify({ version: 4, onboarded: true, profile: { username: 'Ada', avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-10-01' }, settings: { theme: 'light', language: l, narrationMode: m, narration: m !== 'off', timezone: 'Asia/Tashkent' }, xp: 0, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, unlocked: ['s-rot-equilibrium'], currentCourseId: 'electricity' }));
      } catch {}
    }, [lang, mode]);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    return { ctx, page };
  };

  console.log('\nElectric Charge, phone, English');
  {
    const { ctx, page } = await open({});
    await page.goto(`${BASE}/lesson/e-charge`);
    const op = page.locator('[data-lesson-opening="e-charge"]');
    await op.waitFor();
    check('the opening comes first, before the lesson player', (await page.locator('.lesson-shell').count()) === 0);
    const img = op.locator('.lesson-opening-figure img');
    check('a large picture: the balloon lifting hair', /balloon/i.test(await img.getAttribute('alt')) && (await img.evaluate((e) => e.getBoundingClientRect().width)) >= 340);
    check('Piko stands in the picture with the pointing pose', (await op.locator('.lesson-opening-piko svg.piko[data-pose="point"]').count()) === 1);
    check('markers for each detail of Piko’s tour and a pointer line', (await op.locator('.lesson-opening-marker').count()) === 3 && (await op.locator('.lesson-opening-pointer line').count()) === 1);
    await page.waitForTimeout(800);
    const { tip, mark } = await page.evaluate(() => {
      const l = document.querySelector('.lesson-opening-pointer line');
      const m = document.querySelector('.lesson-opening-marker.current').getBoundingClientRect();
      const f = document.querySelector('.lesson-opening-figure').getBoundingClientRect();
      return { tip: { x: +l.getAttribute('x2'), y: +l.getAttribute('y2') }, mark: { x: m.x + m.width / 2 - f.x, y: m.y + m.height / 2 - f.y } };
    });
    check('the pointer line ends at the marker', Math.hypot(tip.x - mark.x, tip.y - mark.y) < 22, `${Math.round(Math.hypot(tip.x - mark.x, tip.y - mark.y))} px`);
    const first = await op.locator('[data-stop-line]').innerText();
    await op.locator('[data-tour-next]').click();
    await page.waitForTimeout(900);
    const second = await op.locator('[data-stop-line]').innerText();
    const moved = await op.locator('.lesson-opening-piko').getAttribute('data-stop');
    check('v8: Piko walks to the next detail and says a new line', moved === '1' && first !== second && /opposite charges/.test(second), `${first} → ${second}`);
    const bubble = await op.locator('.piko-bubble-text').innerText();
    check('two sentences about the picture in Piko’s bubble', /Rubbing this balloon/.test(bubble) && bubble.split(/(?<=\.)\s+/).length >= 2, bubble.slice(0, 80));
    check('one prediction question', /two balloons charged the same way/.test(await op.locator('.lesson-opening-question').innerText()));
    check('no credit strip on the opening', (await page.locator('.topic-photo-credit').count()) === 0 && !/CC BY|Wikimedia/.test(await op.innerText()));
    check('the start button says Start the lesson (nothing saved yet)', /Start the lesson/.test(await op.locator('[data-opening-start]').innerText()));
    if (OUT) await page.screenshot({ path: `${OUT}/v7-opening-390-en.png`, fullPage: true });

    await op.locator('input').fill('They push each other apart');
    await op.locator('[data-opening-start]').click();
    await page.locator('.lesson-shell').waitFor();
    check('Start enters the lesson at its first step', /Electric Charge/i.test(await page.locator('.lesson-shell h1').first().innerText()));
    const replay = page.locator('[data-opening-replay]');
    check('the first step shows my prediction and offers the opening again', /They push each other apart/.test(await replay.innerText()) && /Watch the opening again/.test(await replay.innerText()));
    await replay.getByRole('button', { name: /Watch the opening again/ }).click();
    await op.waitFor();
    check('replaying shows the opening again, with my prediction kept', (await op.locator('input').inputValue()) === 'They push each other apart');
    await op.locator('[data-opening-start]').click();
    await page.locator('.footer-btn').click(); // intro → first concept
    await page.locator('.footer-btn').click(); // → second step
    await sleep(200);
    await page.reload();
    await op.waitFor();
    const resumeLabel = await op.locator('[data-opening-start]').innerText();
    check('with saved work the button resumes at the saved step', /Resume at step 3 of \d+/.test(resumeLabel), resumeLabel);
    await op.locator('[data-opening-start]').click();
    await page.locator('.lesson-shell').waitFor();
    check('Resume returns to the saved step, not the start', (await page.locator('[data-opening-replay]').count()) === 0);
    const here = await page.locator('.lesson-body').innerText();
    await page.locator('[data-lesson-back]').click();
    await page.waitForTimeout(600);
    check('v8: Back goes to the previous stage, shown as “Looking back”', (await page.locator('[data-reviewing="true"]').count()) === 1 && (await page.locator('[data-review-note]').count()) === 1);
    await page.locator('[data-lesson-back]').click();
    await page.waitForTimeout(600);
    check('v8: …and further back to the first stage', (await page.locator('[data-opening-replay]').count()) === 1);
    await page.locator('[data-lesson-next]').click();
    await page.waitForTimeout(600);
    await page.locator('[data-lesson-next]').click();
    await page.waitForTimeout(600);
    check('v8: Next returns to where the student was, nothing re-graded', (await page.locator('[data-reviewing="true"]').count()) === 0 && (await page.locator('.lesson-body').innerText()) === here);
    await ctx.close();
  }

  console.log('\nRotational equilibrium, desktop, Uzbek');
  {
    const { ctx, page } = await open({ lang: 'uz', width: 1280, height: 860 });
    await page.goto(`${BASE}/lesson/s-rot-equilibrium`);
    const op = page.locator('[data-lesson-opening="s-rot-equilibrium"]');
    await op.waitFor();
    const q = await op.locator('.lesson-opening-question').innerText();
    check('the Uzbek prediction asks about doubling the distance to the load', /Tayanchdan yukgacha boʻlgan masofani ikki baravar oshirsak, kuch momenti qanday oʻzgaradi\?/.test(q), q);
    check('the explanation and the buttons are in Uzbek', /Millo viaduki/.test(await op.locator('.piko-bubble-text').innerText()) && /Darsni boshlash/.test(await op.locator('[data-opening-start]').innerText()));
    check('the picture fills the column on desktop', (await op.locator('.lesson-opening-figure img').evaluate((e) => e.getBoundingClientRect().width)) >= 600);
    if (OUT) await page.screenshot({ path: `${OUT}/v7-opening-1280-uz.png`, fullPage: true });
    await ctx.close();
  }

  console.log('\nReduced motion and credits');
  {
    const { ctx, page } = await open({ reduced: true });
    await page.goto(`${BASE}/lesson/e-charge`);
    await page.locator('[data-lesson-opening]').waitFor();
    check('reduced motion: the marker does not pulse', (await page.locator('.lesson-opening-marker.pulse').count()) === 0);
    await page.goto(`${BASE}/`);
    await page.locator('.topic-photo').first().waitFor();
    check('Home pictures carry no credit strip', (await page.locator('.topic-photo-credit').count()) === 0);
    await page.goto(`${BASE}/credits`);
    await page.locator('[data-credits]').waitFor();
    const items = await page.locator('[data-credit]').count();
    const text = await page.locator('[data-credits]').innerText();
    check('the credits page lists every picture with author and licence', items >= 13 && /Jacek Halicki/.test(text) && /CC BY-SA 4\.0/.test(text), `${items} pictures`);
    check('AI illustrations are labelled as such on the credits page', (text.match(/AI illustration: PhyLingo/g) || []).length === 2);
    await page.goto(`${BASE}/settings`);
    check('Settings links to the credits page', (await page.locator('a[href="/credits"]').count()) >= 1);
    await ctx.close();
  }

  await browser.close();
  check('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
  process.exit(failed ? 1 : 0);
})();
