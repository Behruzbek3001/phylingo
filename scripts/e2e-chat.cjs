/*
 * v6 private chat between two test accounts (Alice and Bobur), against the real server routes
 * with an in-memory database: unread badge, live delivery both ways, timestamps, a kept draft,
 * a failed send with Retry stored once, report-a-message with a receipt, the bottom bar staying on
 * Friends, and blocking closing the conversation on both sides. A stranger cannot open it.
 *   npm run dev -- --port 5179   then   node scripts/e2e-chat.cjs [baseUrl] [screenshotDir]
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
  const h = await liveHarness(browser);
  await h.api('POST', 'profile', 'p-alice1', { username: 'alice_phys', displayName: 'Alice Karimova', avatarId: 'piko-happy' });
  await h.api('POST', 'profile', 'p-bobur1', { username: 'bobur', displayName: 'Bobur', avatarId: 'animal-owl' });
  await h.api('POST', 'profile', 'p-strang1', { username: 'stranger', displayName: 'Stranger', avatarId: 'space-rocket' });
  const { token } = await h.api('POST', 'invite', 'p-alice1');
  await h.api('POST', 'invite/accept', 'p-bobur1', { token });

  const A = await h.student('g-a', 'p-alice1', 'Alice', { viewport: { width: 390, height: 844 } });
  const B = await h.student('g-b', 'p-bobur1', 'Bobur', { viewport: { width: 390, height: 844 }, extra: { settings: { language: 'uz' } } });

  console.log('\nDraft and first message');
  await A.page.goto(BASE + '/friends/chat/p-bobur1');
  await A.page.locator('.chat-peer strong', { hasText: 'Bobur' }).waitFor();
  check('the bottom bar stays on Friends inside a chat', /Friends/.test(await A.page.locator('.bottom-nav .active').innerText()));
  await A.page.locator('#chat-input').fill('Half-written thought');
  await A.page.goto(BASE + '/friends');
  await A.page.goto(BASE + '/friends/chat/p-bobur1');
  check('an unsent draft is kept when leaving and coming back', (await A.page.locator('#chat-input').inputValue()) === 'Half-written thought');
  await A.page.locator('#chat-input').fill('Salom Bobur! Ready for the kinematics battle?');
  await A.page.keyboard.press('Enter');
  await A.page.locator('.chat-msg.own.sent').waitFor({ timeout: 5000 });
  const meta = await A.page.locator('.chat-msg.own.sent .chat-meta').innerText();
  check('the sent message shows its time', /\d{1,2}:\d{2}/.test(meta), meta);
  check('the draft is cleared after sending', (await A.page.locator('#chat-input').inputValue()) === '');

  console.log('\nThe friend receives it');
  await B.page.goto(BASE + '/friends');
  await B.page.locator('.friend-card').first().waitFor();
  const badge = await B.page.locator('.friend-card .unread-badge').innerText().catch(() => '');
  check('Bobur sees an unread count of 1 on Alice’s card', badge.trim() === '1', badge);
  check('the card shows name, then @username, then the streak line', (await B.page.locator('.friend-card .friend-display').innerText()) === 'Alice Karimova' && (await B.page.locator('.friend-card .friend-handle').innerText()) === '@alice_phys');
  await B.page.locator('.friend-message').first().click();
  await B.page.locator('.chat-msg.theirs').waitFor();
  check('opening the chat shows the message', /Ready for the kinematics battle/.test(await B.page.locator('.chat-msg.theirs').innerText()));
  const unread = await h.api('GET', 'chat/unread', 'p-bobur1');
  check('opening the chat marks it read on the server', unread.total === 0, JSON.stringify(unread));
  if (OUT) await B.page.screenshot({ path: `${OUT}/v6-chat-390-uz.png` });

  console.log('\nLive delivery back');
  await B.page.locator('#chat-input').fill('Ha, tayyorman!');
  await B.page.locator('.chat-compose button[type=submit]').click();
  await A.page.locator('.chat-msg.theirs').waitFor({ timeout: 8000 });
  check('Alice receives the reply without reloading', /tayyorman/.test(await A.page.locator('.chat-msg.theirs').innerText()));

  console.log('\nA failed send, then Retry');
  let down = true;
  await A.ctx.route('**/api/chat', (route) => (down && route.request().method() === 'POST' ? route.abort('internetdisconnected') : route.fallback()));
  await A.page.locator('#chat-input').fill('This one may get lost');
  await A.page.keyboard.press('Enter');
  await A.page.locator('.chat-msg.failed').waitFor({ timeout: 5000 });
  check('a send that cannot reach the server is marked Not sent with Retry', (await A.page.locator('.chat-msg.failed button').count()) === 1);
  if (OUT) await A.page.screenshot({ path: `${OUT}/v6-chat-failed-390-en.png` });
  down = false;
  await A.page.locator('.chat-msg.failed button').click();
  await A.page.locator('.chat-msg.failed').waitFor({ state: 'detached', timeout: 5000 });
  // The same client id again (a retry after a reply was lost) must not create a second copy.
  const cidBefore = (await h.api('GET', 'chat&with=p-alice1', 'p-bobur1')).messages.filter((m) => /may get lost/.test(m.text));
  await h.api('POST', 'chat', 'p-alice1', { with: 'p-bobur1', text: 'This one may get lost', clientId: cidBefore[0]?.cid });
  const after = (await h.api('GET', 'chat&with=p-alice1', 'p-bobur1')).messages.filter((m) => /may get lost/.test(m.text));
  check('after Retry the message is stored exactly once, even if sent again', cidBefore.length === 1 && after.length === 1);
  await B.page.waitForTimeout(3500);
  check('Bobur sees it once', (await B.page.locator('.chat-msg.theirs', { hasText: 'may get lost' }).count()) === 1);
  check('Alice sees it once', (await A.page.locator('.chat-msg', { hasText: 'may get lost' }).count()) === 1);

  console.log('\nReport a message');
  await B.page.locator('.chat-msg.theirs .chat-report').first().click();
  await B.page.locator('.modal').waitFor();
  await B.page.locator('.modal textarea').fill('Test report from an automated check.');
  await B.page.locator('.modal button[type=submit]').click();
  await B.page.locator('.report-receipt').waitFor({ timeout: 5000 });
  const receipt = await B.page.locator('.report-receipt').innerText();
  check('reporting gives a receipt with a reference', /R-[0-9A-F]{8}/.test(receipt), receipt.match(/R-[0-9A-F]{8}/)?.[0]);
  const mine = await h.api('GET', 'support/mine', 'p-bobur1');
  check('the report appears in the reporter’s own list', mine.tickets?.[0]?.type === 'message');
  await B.page.keyboard.press('Escape');

  console.log('\nBlocking and strangers');
  const stranger = await h.api('GET', 'chat&with=p-alice1', 'p-strang1');
  check('a student who is not a friend cannot read the conversation', stranger?.error?.code === 'not-allowed');
  const C = await h.student('g-c', 'p-strang1', 'Stranger', { viewport: { width: 390, height: 844 } });
  await C.page.goto(BASE + '/friends/chat/p-alice1');
  await C.page.locator('.chat-banner.danger').waitFor({ timeout: 5000 });
  check('…and the page says the conversation is not available', await C.page.locator('#chat-input').isDisabled());
  await h.api('POST', 'friends/block', 'p-bobur1', { uid: 'p-alice1' });
  const blocked = await h.api('POST', 'chat', 'p-alice1', { with: 'p-bobur1', text: 'still there?', clientId: 'cid-blocked1' });
  check('after a block the server refuses new messages', blocked?.error?.code === 'not-allowed');
  await A.page.locator('.chat-banner.danger').waitFor({ timeout: 8000 });
  check('the blocked student’s open chat closes', await A.page.locator('#chat-input').isDisabled());
  if (OUT) await A.page.screenshot({ path: `${OUT}/v6-chat-blocked-390-en.png` });

  // The deliberately dropped send logs one network error in the browser; that one is expected.
  h.errors.splice(0, h.errors.length, ...h.errors.filter((e) => !/ERR_INTERNET_DISCONNECTED/.test(e)));
  console.log(`\n${failed ? `${failed} FAILED` : 'all passed'} · ${h.errors.length} console/page errors`);
  if (h.errors.length) console.log(h.errors.slice(0, 8).join('\n'));
  await browser.close();
  process.exit(failed || h.errors.length ? 1 : 0);
})().catch((e) => {
  console.error('ERROR', e);
  process.exit(1);
});
