/*
 * v6 Help Center, Suggestions, Reports and the staff dashboard, with test accounts only:
 *   - Help search works in both languages
 *   - a student sends a report (from a lesson question) and a suggestion, gets two references,
 *     and sees both with their status under My reports
 *   - a staff member (ADMIN_PLAYER_IDS) triages each queue: assign, internal note, status with a
 *     reason, a visible reply; the student sees the reply but never the internal note
 *   - an ordinary account sees no dashboard and is refused by every admin route
 *   npm run dev -- --port 5179   then   node scripts/e2e-support.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const { liveHarness } = require('./live-harness.cjs');

const BASE = process.argv[2] || 'http://localhost:5179';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};

(async () => {
  const browser = await chromium.launch();
  const h = await liveHarness(browser, { env: { ADMIN_PLAYER_IDS: 'p-staff01' } });
  await h.api('POST', 'profile', 'p-student1', { username: 'test_student', displayName: 'Test Student', avatarId: 'fx-prism-manta' });
  await h.api('POST', 'profile', 'p-staff01', { username: 'test_staff', displayName: 'Test Staff', avatarId: 'fx-gyroscope-owl' });

  console.log('\nHelp Center');
  const S = await h.student('g-s', 'p-student1', 'Student', { viewport: { width: 390, height: 844 } });
  await S.page.goto(BASE + '/help');
  await S.page.locator('.help-search input').fill('jon');
  await S.page.waitForTimeout(200);
  check('searching the Uzbek word “jon” finds the hearts article', (await S.page.locator('details.faq').first().getAttribute('id')) === 'hearts');
  await S.page.locator('.help-search input').fill("do'st link");
  await S.page.waitForTimeout(200);
  check('apostrophe variants match (do\'st → doʻst)', (await S.page.locator('details.faq#friend-link').count()) === 1);
  check('no email link while the support address is unconfirmed', (await S.page.locator('a[href^="mailto:"]').count()) === 0);
  if (OUT) await S.page.screenshot({ path: `${OUT}/v6-help-390-en.png`, fullPage: true });

  console.log('\nA report from a lesson question');
  await S.page.goto(BASE + '/lesson/m-position');
  await S.page.locator('[data-opening-start]').click(); // v7: lesson opening first
  await S.page.locator('.question-prompt, .lesson-hook, .footer-btn').first().waitFor();
  for (let i = 0; i < 12 && !(await S.page.locator('.report-flag').count()); i++) {
    await S.page.locator('.footer-btn').click();
    await S.page.waitForTimeout(550);
  }
  await S.page.locator('.report-flag').first().click();
  await S.page.locator('.modal textarea').fill('Test: the second option looks the same as the first.');
  check('the report shows the question it is about', (await S.page.locator('.modal .report-quote').count()) === 1);
  check('app details are offered and ticked', await S.page.locator('.modal input[type=checkbox]').isChecked());
  await S.page.locator('.modal button[type=submit]').click();
  await S.page.locator('.report-receipt').waitFor();
  const rRef = (await S.page.locator('.report-receipt strong.mono').innerText()).trim();
  check('report receipt with a reference', /^R-[0-9A-F]{8}$/.test(rRef), rRef);
  await S.page.keyboard.press('Escape');

  console.log('\nA suggestion');
  await S.page.goto(BASE + '/help/suggest');
  await S.page.getByRole('button', { name: /Accessibility/ }).click();
  await S.page.locator('input.input').first().fill('Bigger buttons in labs');
  await S.page.locator('textarea').fill('Test suggestion from an automated check.');
  await S.page.getByRole('button', { name: /Send idea/ }).click();
  await S.page.locator('.report-receipt').waitFor();
  const sRef = (await S.page.locator('.report-receipt strong.mono').innerText()).trim();
  check('suggestion receipt with a reference', /^S-[0-9A-F]{8}$/.test(sRef), sRef);
  await S.page.goto(BASE + '/help/reports');
  await S.page.locator('.ticket').first().waitFor();
  check('My reports lists both with their status', (await S.page.locator(`.ticket[data-ref="${rRef}"] .badge`).innerText()) === 'Received' && (await S.page.locator(`.ticket[data-ref="${sRef}"]`).count()) === 1);

  console.log('\nOrdinary accounts are refused');
  await S.page.goto(BASE + '/admin');
  await S.page.locator('[data-admin="forbidden"]').waitFor();
  check('the dashboard says it is for staff and shows the student’s player id', /p-student1/.test(await S.page.locator('[data-admin="forbidden"]').innerText()));
  const denied = await Promise.all(['admin/overview', 'admin/tickets&kind=report', `admin/ticket&ref=${rRef}`, 'admin/audit', 'admin/roles'].map((r) => h.api('GET', r, 'p-student1')));
  check('every admin route refuses an ordinary account', denied.every((d) => d?.error?.code === 'forbidden'), denied.map((d) => d?.error?.code).join(','));
  const forge = await h.api('POST', 'admin/ticket', 'p-student1', { ref: rRef, action: 'status', status: 'resolved', reason: 'forged' });
  check('a privileged operation sent directly is refused', forge?.error?.code === 'forbidden');

  console.log('\nStaff triage');
  const A = await h.student('g-a', 'p-staff01', 'Staff', { viewport: { width: 1280, height: 900 } });
  await A.page.goto(BASE + '/admin');
  await A.page.locator('[data-admin="admin"]').waitFor();
  const tiles = await A.page.locator('.admin-tile').allInnerTexts();
  check('overview shows real counts', tiles.some((x) => /^1\s/.test(x) && /Reports/.test(x)) && tiles.some((x) => /^1\s/.test(x) && /Suggestions/.test(x)), tiles.join(' | ').replace(/\n/g, ' '));
  // v7: every number says what it counts, the time zone and when it was read.
  check('v7: each metric is defined', tiles.every((x) => x.split('\n').length >= 3) && tiles.some((x) => /Guests are not counted/.test(x)));
  const meta = await A.page.locator('[data-overview-meta]').innerText();
  check('v7: the overview names its time zone and update time', /\(.+\/.+|UTC\)/.test(meta) && /Updated/.test(meta), meta);
  await A.page.locator('[data-open-queue="report:new"]').click();
  await A.page.locator('[data-queue="report"][data-filter="new"]').waitFor();
  check('v7: a status total opens the queue with that filter', (await A.page.locator('.chip.active').innerText()).startsWith('Received'));
  await A.page.locator(`.ticket[data-ref="${rRef}"] .ticket-open`).click();
  await A.page.locator('.ticket-detail').waitFor();
  check('staff see the reported question and the attached app details', /second option/.test(await A.page.locator('.ticket-detail').innerText()) && /\[App state\]/.test(await A.page.locator('.ticket-detail').innerText()));
  await A.page.getByRole('button', { name: 'Assign to me' }).click();
  await A.page.locator('.ticket-detail dd[data-assignee]', { hasText: 'You' }).waitFor();
  check('v7: the assignee is readable (You), not an id', /assigned to you/.test(await A.page.locator(`.ticket[data-ref="${rRef}"] .ticket-open [data-assignee]`).innerText()));
  const internal = await A.page.locator('[data-internal-notes] legend').innerText();
  const pub = await A.page.locator('[data-student-replies] legend').innerText();
  check('v7: internal notes and student replies are clearly separate', /staff only/.test(internal) && /visible under their My reports/.test(pub));
  await A.page.getByPlaceholder('Add an internal note (staff only)').fill('INTERNAL: checked the options, duplicate fixed in v6.');
  await A.page.getByRole('button', { name: 'Save internal note' }).click();
  await A.page.locator('.admin-note', { hasText: 'INTERNAL' }).waitFor();
  check('v7: a note shows who wrote it in words', /you/.test(await A.page.locator('.admin-note').first().innerText()));
  await A.page.getByPlaceholder(/Reason, e.g./).fill('Options fixed');
  await A.page.locator('.admin-box').first().getByRole('button', { name: 'Mark resolved' }).click();
  await A.page.locator('textarea').fill('Thanks! The duplicate option has been replaced.');
  await A.page.getByRole('button', { name: 'Send reply to the student' }).click();
  await A.page.waitForTimeout(500);
  if (OUT) await A.page.screenshot({ path: `${OUT}/v7-admin-ticket-1280.png`, fullPage: true });
  // Filter with no matches vs an empty queue (the open ticket stays in view, so close it first).
  await A.page.locator(`.ticket[data-ref="${rRef}"] .ticket-open`).click();
  await A.page.locator('.chip', { hasText: /^Closed/ }).click();
  await A.page.locator('[data-queue-empty="filter"]').waitFor();
  check('v7: zero filter matches is told apart from an empty queue', /No reports match the filter “Closed”/.test(await A.page.locator('[data-queue-empty]').innerText()));
  await A.page.getByRole('button', { name: /^Show all/ }).click();
  // Diagnose carries the student, the ticket and a time range.
  await A.page.locator(`.ticket[data-ref="${rRef}"] .ticket-open`).click();
  await A.page.locator('[data-diagnose]').click();
  await A.page.locator('[data-diagnostics]').waitFor();
  const inputs = await A.page.locator('[data-diagnostics] input').evaluateAll((els) => els.map((e) => e.value));
  check('v7: Diagnose fills in the student, the ticket, the dates and a reason', inputs[0] === 'p-student1' && inputs[1] === rRef && /^\d{4}-\d\d-\d\d$/.test(inputs[2]) && /^\d{4}-\d\d-\d\d$/.test(inputs[3]) && inputs[4].includes(rRef), inputs.join(' | '));
  await A.page.getByRole('button', { name: 'Look up' }).click();
  await A.page.locator('[data-diag-result]').waitFor();
  check('v7: the result names the ticket and the range', new RegExp(rRef).test(await A.page.locator('[data-diag-result]').innerText()));

  await A.page.getByRole('button', { name: /^Suggestions$/ }).click();
  await A.page.locator(`.ticket[data-ref="${sRef}"] .ticket-open`).click();
  await A.page.getByPlaceholder(/Reason, e.g./).fill('Planned for labs');
  await A.page.locator('.admin-box').first().getByRole('button', { name: 'Mark being looked at' }).click();
  await A.page.waitForTimeout(400);

  console.log('\nHelp editor: one language at a time');
  await A.page.getByRole('button', { name: /^Help content$/ }).click();
  const art = A.page.locator('[data-help-article="hearts"]');
  await art.locator('summary').click();
  const uzBefore = await art.locator('[data-help-lang="uz"] textarea').inputValue();
  check('v7: all four inputs are labelled', (await art.getByLabel('English question').count()) === 1 && (await art.getByLabel('English answer').count()) === 1 && (await art.getByLabel('Uzbek question').count()) === 1 && (await art.getByLabel('Uzbek answer').count()) === 1);
  await art.getByLabel('English question').fill('How do hearts work in PhyLingo?');
  await art.getByRole('button', { name: /Preview both languages/ }).click();
  const prev = await art.locator('[data-help-preview]').innerText();
  check('v7: the preview shows both languages', /How do hearts work in PhyLingo\?/.test(prev) && prev.includes(uzBefore.split('\n')[0].slice(0, 20)));
  await A.page.locator('#help-reason').fill('Clearer question');
  await A.page.getByRole('button', { name: 'Publish Help content' }).click();
  await A.page.getByText(/Saved 1 article/).waitFor();
  const stored = (await h.api('GET', 'support/help', null)).articles;
  check('v7: only the edited language is saved; Uzbek keeps its built-in text', stored.length === 1 && stored[0].en?.q === 'How do hearts work in PhyLingo?' && !stored[0].uz, JSON.stringify(stored).slice(0, 160));

  console.log('\nRoles and the audit log');
  await A.page.getByRole('button', { name: /^Roles$/ }).click();
  await A.page.locator('[data-roles]').waitFor();
  check('v7: role actions are explicit buttons', (await A.page.getByRole('button', { name: 'Grant moderator role' }).count()) === 1 && (await A.page.getByRole('button', { name: 'Grant administrator role' }).count()) === 1);
  await A.page.getByLabel(/Reason for any change/).fill('Test moderator');
  await A.page.locator('#role-uid').fill('p-student1');
  await A.page.getByRole('button', { name: 'Grant moderator role' }).click();
  await A.page.locator('[data-role-row="p-student1"]').waitFor();
  check('v7: granting shows the person with their role and a Remove role button', /Moderator/.test(await A.page.locator('[data-role-row="p-student1"]').innerText()));
  await A.page.getByLabel(/Reason for any change/).fill('Test over');
  await A.page.locator('[data-role-row="p-student1"]').getByRole('button', { name: 'Remove role' }).click();
  await A.page.locator('[data-role-row="p-student1"]').waitFor({ state: 'detached' });
  check('v7: Remove role removes it', true);
  await A.page.getByRole('button', { name: /^Audit log$/ }).click();
  await A.page.locator('[data-audit-row]').first().waitFor();
  const audit = await A.page.locator('.audit-list').innerText();
  check('the audit log records actor, action and reason', /ticket\.status/.test(audit) && /Options fixed/.test(audit) && /p-staff01/.test(audit));
  await A.page.locator('[data-audit] select').first().selectOption('role');
  const roleRows = await A.page.locator('[data-audit-row]').allInnerTexts();
  check('v7: the audit log filters by action', roleRows.length === 2 && roleRows.every((r) => /role\./.test(r)), String(roleRows.length));
  await A.page.locator('[data-audit] input[type=search]').fill('Test over');
  check('v7: …and searches reasons', (await A.page.locator('[data-audit-row]').count()) === 1);
  await A.page.setViewportSize({ width: 375, height: 800 });
  await A.page.locator('[data-audit] input[type=search]').fill('');
  await A.page.locator('[data-audit] select').first().selectOption('all');
  const sideways = await A.page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  const rowH = await A.page.locator('[data-audit-row]').first().evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length);
  check('v7: on a phone the audit log stacks each entry (no sideways scroll)', !sideways && rowH === 2, `cols ${rowH}`);
  if (OUT) await A.page.screenshot({ path: `${OUT}/v7-admin-audit-375.png`, fullPage: true });
  await A.page.setViewportSize({ width: 1280, height: 900 });

  console.log('\nThe student sees the outcome, never the note');
  await S.page.goto(BASE + '/help/reports');
  await S.page.locator(`.ticket[data-ref="${rRef}"] .ticket-reply`).waitFor();
  const card = await S.page.locator(`.ticket[data-ref="${rRef}"]`).innerText();
  check('status and reply are visible to the student', /Resolved/.test(card) && /duplicate option has been replaced/.test(card));
  check('internal notes stay private', !/INTERNAL/.test(await S.page.content()));
  const mine = await h.api('GET', 'support/mine', 'p-student1');
  check('…also in the server response', !JSON.stringify(mine).includes('INTERNAL'));
  check('the suggestion shows its new status', /Being looked at/.test(await S.page.locator(`.ticket[data-ref="${sRef}"]`).innerText()));
  if (OUT) await S.page.screenshot({ path: `${OUT}/v6-my-reports-390-en.png`, fullPage: true });

  console.log(`\n${failed ? `${failed} FAILED` : 'all passed'} · ${h.errors.length} console/page errors`);
  if (h.errors.length) console.log(h.errors.slice(0, 8).join('\n'));
  await browser.close();
  process.exit(failed || h.errors.length ? 1 : 0);
})().catch((e) => {
  console.error('ERROR', e);
  process.exit(1);
});
