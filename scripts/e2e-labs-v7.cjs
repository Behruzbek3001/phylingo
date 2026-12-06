/*
 * v7 lab audit, with Free, Plus and Pro test entitlements (set on the in-process test server):
 *   - Electric Charge shows "Try the experiment" (two balloons, open to all) and its Plus and Pro
 *     extension studies, locked or open according to the server's entitlement;
 *   - a direct link to a locked study shows the plan it belongs to, never the study;
 *   - the four new core labs run end to end, and their analysis answers come from the student's own
 *     recorded table (checked here against the table values);
 *   - Pro runs the force–distance study and gets n ≈ 2 from its own data.
 *   npx vite --port 5179   then   node scripts/e2e-labs-v7.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const { liveHarness } = require('./live-harness.cjs');
const { runGuided } = require('./e2e-lab-v4.cjs');

const BASE = process.argv[2] || 'http://localhost:5179';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};
const setSlider = (page, label, value) => page.getByLabel(label, { exact: true }).fill(String(value));

const DRIVERS = {
  balloons: { values: [1, 2, 4], run: (p, v) => setSlider(p, 'Rubs on hair for each balloon', v) },
  'ramp-timing': { values: [6, 12, 24], run: async (p, v) => { await setSlider(p, 'Ramp angle', v); await p.getByRole('button', { name: 'Time three runs' }).click(); } },
  'half-life': { values: [20, 40, 60], run: (p, v) => setSlider(p, 'Time passed', v) },
  rocket: { values: [1000, 2000, 4000], run: (p, v) => setSlider(p, 'Fuel mass', v) },
  'charge-sensor': { values: [2, 4, 8], run: (p, v) => setSlider(p, 'Number of rubs', v) },
  'coulomb-exponent': { values: [4, 8, 16], run: (p, v) => setSlider(p, 'Distance between centres', v) },
};

(async () => {
  const browser = await chromium.launch();
  const h = await liveHarness(browser);
  const ent = (uid, plan) => h.redis.pipeline([['SET', `ent:${uid}`, JSON.stringify({ plan, status: 'active', periodEnd: Date.now() + 30 * 86_400_000 })]]);
  for (const [uid, name] of [['p-free01', 'test_free'], ['p-plus01', 'test_plus'], ['p-pro001', 'test_pro']]) await h.api('POST', 'profile', uid, { username: name, avatarId: 'pk-teal' });
  await ent('p-plus01', 'plus');
  await ent('p-pro001', 'pro');

  const lessonCard = async (page) => {
    await page.goto(`${BASE}/lesson/e-charge`);
    await page.locator('[data-opening-start]').click();
    const card = page.locator('[data-try-experiment="e-charge"]');
    await card.waitFor();
    await page.waitForTimeout(600); // the plan arrives from the server
    return card;
  };

  console.log('\nFree');
  const F = await h.student('g-free', 'p-free01', 'Free', { viewport: { width: 390, height: 844 } });
  let card = await lessonCard(F.page);
  check('Electric Charge offers “Try the experiment” with the two-balloon core lab', (await card.locator('[data-try-core="balloons"]').count()) === 1 && /Try the experiment/.test(await card.innerText()));
  check('Free: both extension studies are shown locked with their plan', (await card.locator('[data-extension][data-locked="true"]').count()) === 2 && /Orbit · Explorer/.test(await card.innerText()) && /Pulsar · Scholar/.test(await card.innerText()));
  if (OUT) await F.page.screenshot({ path: `${OUT}/v7-try-experiment-free-390.png`, fullPage: true });
  await F.page.goto(`${BASE}/lab/charge-sensor`);
  await F.page.locator('[data-lab-locked="charge-sensor"]').waitFor();
  check('Free: a direct link to the Plus study shows the plan, not the study', (await F.page.locator('.sim-grid').count()) === 0);

  // Core labs, graded from the student's own run.
  for (const id of ['balloons', 'ramp-timing', 'half-life', 'rocket']) {
    try {
      const n = await runGuided(F.page, BASE, id, DRIVERS[id]);
      check(`core lab “${id}” runs end to end with ${n} analysis questions`, n >= 2);
    } catch (e) {
      check(`core lab “${id}” runs end to end`, false, e.message.split('\n')[0]);
    }
  }
  // Grading against the student's own table: redo the balloon analysis and compare with the table.
  await F.page.goto(`${BASE}/lab/balloons`);
  await F.page.getByRole('button', { name: /Make a prediction/ }).click();
  await F.page.locator('.lab-question .choice').first().click();
  await F.page.getByRole('button', { name: 'Save prediction' }).click();
  await F.page.getByRole('button', { name: /Set up the experiment/ }).click();
  for (const v of [3, 5, 7]) {
    await setSlider(F.page, 'Rubs on hair for each balloon', v);
    await F.page.getByRole('button', { name: 'Record trial' }).click();
  }
  const heads = await F.page.locator('.data-table thead th').allInnerTexts();
  const firstRow = await F.page.locator('.data-table tbody tr').first().locator('td').allInnerTexts();
  const angleIdx = heads.findIndex((x) => /Angle of each thread/.test(x));
  await F.page.getByRole('button', { name: /Analyse the data/ }).click();
  const q = F.page.locator('.lab-question[data-num]').first();
  await q.waitFor();
  const expected = await q.getAttribute('data-num');
  const angle = Number(firstRow[angleIdx]);
  const push = 0.004 * 9.81 * Math.tan((angle * Math.PI) / 180) * 1000;
  check('the balloon push question’s answer is computed from my own recorded angle', Math.abs(Number(expected) - push) / push < 0.01, `table angle ${angle}°, expected ${expected}, from table ${push.toFixed(3)}`);
  if (OUT) await F.page.screenshot({ path: `${OUT}/v7-balloons-analysis-390.png`, fullPage: true });

  console.log('\nPlus');
  const P = await h.student('g-plus', 'p-plus01', 'Plus');
  card = await lessonCard(P.page);
  check('Plus: the Plus study is open, the Pro study locked', (await card.locator('[data-extension="charge-sensor"][data-locked="false"]').count()) === 1 && (await card.locator('[data-extension="coulomb-exponent"][data-locked="true"]').count()) === 1);
  try {
    const n = await runGuided(P.page, BASE, 'charge-sensor', DRIVERS['charge-sensor']);
    check('Plus: the charge-sensor study runs end to end', n >= 2);
  } catch (e) {
    check('Plus: the charge-sensor study runs end to end', false, e.message.split('\n')[0]);
  }
  await P.page.goto(`${BASE}/lab/coulomb-exponent`);
  await P.page.locator('[data-lab-locked="coulomb-exponent"]').waitFor();
  check('Plus: the Pro study stays locked', true);

  console.log('\nPro');
  const R = await h.student('g-pro', 'p-pro001', 'Pro');
  card = await lessonCard(R.page);
  check('Pro: both extension studies are open', (await card.locator('[data-extension][data-locked="false"]').count()) === 2);
  await R.page.goto(`${BASE}/lab/coulomb-exponent`);
  await R.page.getByRole('button', { name: /Make a prediction/ }).click();
  await R.page.locator('.lab-question .choice').first().click();
  await R.page.getByRole('button', { name: 'Save prediction' }).click();
  await R.page.getByRole('button', { name: /Set up the experiment/ }).click();
  for (const v of [4, 8, 16]) {
    await setSlider(R.page, 'Distance between centres', v);
    await R.page.getByRole('button', { name: 'Record trial' }).click();
  }
  await R.page.getByRole('button', { name: /Analyse the data/ }).click();
  const nQ = R.page.locator('.lab-question[data-num]').first();
  await nQ.waitFor();
  const n = Number(await nQ.getAttribute('data-num'));
  check('Pro: the force–distance study gives n ≈ 2 from my own data', Math.abs(n - 2) < 0.06, `n = ${n.toFixed(3)}`);
  if (OUT) await R.page.screenshot({ path: `${OUT}/v7-coulomb-exponent-1280.png`, fullPage: true });

  console.log(`\n${failed ? `${failed} FAILED` : 'all passed'} · ${h.errors.length} console/page errors`);
  if (h.errors.length) console.log(h.errors.slice(0, 8).join('\n'));
  await browser.close();
  process.exit(failed || h.errors.length ? 1 : 0);
})().catch((e) => {
  console.error('ERROR', e);
  process.exit(1);
});
