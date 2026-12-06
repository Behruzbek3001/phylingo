/*
 * v9 chat and groups in real browser sessions against the real server code (fake Redis):
 * a picture, a voice message (fake microphone), a reply, a forward; group rename, photo, invite
 * link, a request to join and its acceptance.
 *   npx vite --port 5179   then   node scripts/e2e-chat-v9.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { liveHarness } = require('./live-harness.cjs');

const BASE = process.argv[2] || 'http://localhost:5179';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};
const shot = async (page, name) => OUT && page.screenshot({ path: `${OUT}/chat9-${name}.png` });
const PNG_B64 = 'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAF0lEQVR42mP8z8BQz0AEYBxVSF+FAAhKDveksOjmAAAAAElFTkSuQmCC';

(async () => {
  const browser = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const h = await liveHarness(browser);
  const ids = { alice: 'p-alice9', bob: 'p-bob9', carol: 'p-carol9', dave: 'p-dave9' };
  for (const [n, uid] of Object.entries(ids)) await h.api('POST', 'profile', uid, { username: n[0].toUpperCase() + n.slice(1), avatarId: 'piko-happy' });
  for (const n of ['bob', 'carol']) {
    const { token } = await h.api('POST', 'invite', ids.alice);
    await h.api('POST', 'invite/accept', ids[n], { token });
  }
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'chat9-'));
  const pngPath = path.join(tmp, 'graph.png');
  fs.writeFileSync(pngPath, Buffer.from(PNG_B64, 'base64'));
  const pdfPath = path.join(tmp, 'lab-report.pdf');
  fs.writeFileSync(pdfPath, '%PDF-1.4\n% tiny test file\n');

  const alice = await h.student('alice', ids.alice, 'Alice');
  const bob = await h.student('bob', ids.bob, 'Bob');
  const carol = await h.student('carol', ids.carol, 'Carol');

  // ── a picture, a PDF and a voice message ──
  await alice.page.goto(`${BASE}/friends/chat/${ids.bob}`);
  await alice.page.waitForSelector('[data-chat-attach]');
  await alice.page.setInputFiles('[data-chat-file-input]', pngPath);
  await alice.page.waitForSelector('[data-attached="image"]');
  await alice.page.fill('#chat-input', 'My force graph');
  await alice.page.click('[data-chat-send]');
  await alice.page.setInputFiles('[data-chat-file-input]', pdfPath);
  await alice.page.waitForSelector('[data-attached="file"]');
  await alice.page.click('[data-chat-send]');
  await alice.page.click('[data-chat-mic]');
  await alice.page.waitForSelector('[data-recording]');
  await alice.page.waitForTimeout(1600);
  await alice.page.click('[data-chat-stop]');
  await alice.page.waitForSelector('[data-attached="audio"]', { timeout: 5000 });
  await alice.page.click('[data-chat-send]');
  await alice.page.waitForTimeout(800);
  check('Alice sees her three sent messages', (await alice.page.locator('.chat-msg[data-state="sent"]').count()) === 3);

  await bob.page.goto(`${BASE}/friends/chat/${ids.alice}`);
  await bob.page.waitForSelector('[data-chat-file="image"] img', { timeout: 8000 });
  check('Bob sees the picture', (await bob.page.locator('[data-chat-file="image"] img').count()) === 1);
  check('Bob sees the PDF', (await bob.page.locator('[data-chat-file="file"]').getAttribute('download')) === 'lab-report.pdf');
  await bob.page.waitForSelector('[data-chat-file="audio"] audio');
  check('Bob sees the voice message', (await bob.page.locator('[data-chat-file="audio"] audio').count()) === 1);
  await shot(bob.page, 'bob-files');

  // ── reply ──
  await bob.page.locator('.chat-msg').first().locator('[data-msg-reply]').click();
  check('Replying bar shows', (await bob.page.locator('[data-replying]').count()) === 1);
  await bob.page.fill('#chat-input', 'Nice graph, the slope is k!');
  await bob.page.keyboard.press('Enter');
  await bob.page.waitForTimeout(800);
  check('Bob’s reply quotes Alice', (await bob.page.locator('.chat-msg.own [data-reply-quote]').textContent())?.includes('My force graph'));

  // ── forward the picture to Carol ──
  await alice.page.waitForTimeout(3500);
  await alice.page.locator('.chat-msg').first().locator('[data-msg-forward]').click();
  await alice.page.waitForSelector('[data-forward-dialog] .forward-item');
  await alice.page.locator('.forward-item', { hasText: 'Carol' }).locator('input').check();
  await alice.page.click('[data-forward-send]');
  await alice.page.waitForTimeout(1500);
  await carol.page.goto(`${BASE}/friends/chat/${ids.alice}`);
  await carol.page.waitForSelector('[data-forwarded]', { timeout: 8000 });
  check('Carol gets the forwarded picture', (await carol.page.locator('[data-chat-file="image"] img').count()) === 1);
  check('…labelled as forwarded', (await carol.page.locator('[data-forwarded]').textContent())?.includes('Alice'));
  await shot(carol.page, 'carol-forward');

  // ── group settings, link, request, accept ──
  const g = await h.api('POST', 'groups', ids.alice, { name: 'Lab partners', members: [ids.bob, ids.carol] });
  const gid = g.group.id;
  await alice.page.goto(`${BASE}/friends/group/${gid}`);
  await alice.page.click('[data-group-settings]');
  await alice.page.fill('[data-group-rename-input]', 'Physics Lab Partners');
  await alice.page.click('[data-group-rename]');
  await alice.page.waitForTimeout(700);
  await alice.page.setInputFiles('[data-group-photo-input]', pngPath);
  await alice.page.waitForTimeout(900);
  await alice.page.click('[data-group-make-link]');
  await alice.page.waitForSelector('[data-group-link]');
  const link = await alice.page.inputValue('[data-group-link]');
  check('An invite link is made', /\/join\/[A-Za-z0-9_-]{16,}/.test(link), link);
  await shot(alice.page, 'group-settings');

  const dave = await h.student('dave', ids.dave, 'Dave');
  await dave.page.goto(link.replace(/^https?:\/\/[^/]+/, BASE));
  await dave.page.waitForSelector('[data-join-request]');
  check('Dave sees the group name on the join page', (await dave.page.textContent('h1'))?.includes('Physics Lab Partners'));
  await dave.page.click('[data-join-request]');
  await dave.page.waitForSelector('[data-join-requested]');
  check('Dave’s request is sent', true);

  await alice.page.keyboard.press('Escape');
  await alice.page.waitForTimeout(3500);
  await alice.page.click('[data-group-settings]');
  await alice.page.waitForSelector('[data-group-requests]');
  await alice.page.click('[data-group-accept]');
  await alice.page.waitForTimeout(1200);
  await alice.page.keyboard.press('Escape');
  await dave.page.goto(`${BASE}/friends/group/${gid}`);
  await dave.page.waitForSelector('[data-sys]', { timeout: 8000 });
  const notices = await dave.page.locator('[data-sys]').allTextContents();
  check('Dave is in the group and sees the notices', notices.length >= 3, notices.join(' | '));
  check('The new name shows', (await dave.page.textContent('[data-group-name]')) === 'Physics Lab Partners');
  await shot(dave.page, 'dave-group');

  check('No page errors', !h.errors.length, h.errors.join('\n'));
  await browser.close();
  console.log(failed ? `${failed} check(s) failed` : 'all chat v9 checks passed');
  process.exit(failed ? 1 : 0);
})();
