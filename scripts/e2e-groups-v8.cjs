/*
 * v8 group chats: three friends chat together in real browser sessions against the real server code
 * (fake Redis); someone outside the group cannot open it.
 *   npx vite --port 5179   then   node scripts/e2e-groups-v8.cjs [baseUrl] [screenshotDir]
 */
const { chromium } = require('playwright');
const crypto = require('crypto');
const path = require('path');
const { pathToFileURL } = require('url');
const { playSession } = require('./e2e-helpers.cjs');

const BASE = process.argv[2] || 'http://localhost:5173';
const OUT = process.argv[3] || null;
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};
const shot = async (page, name) => OUT && page.screenshot({ path: `${OUT}/groups-${name}.png`, fullPage: true });

(async () => {
  const lb = await import(pathToFileURL(path.join(__dirname, '../lib/leaderboard.mjs')).href);
  const { fakeRedis } = await import(pathToFileURL(path.join(__dirname, 'fake-redis.mjs')).href);
  const redis = fakeRedis('e2e-social-token');
  const secret = crypto.createHash('sha256').update(`phylingo-session:${redis.token}`).digest('hex');
  // The daily limit ships switched off until billing works; switch it on here to test it.
  const env = { VITE_GOOGLE_CLIENT_ID: 'e2e-client' };
  // The server clock can be moved forward to test the next learning day.
  let shift = 0;
  const serverNow = () => Date.now() + shift;
  const api = (method, route, uid, body) =>
    lb.handle(new Request(`https://x/api?route=${route}`, { method, headers: { 'Content-Type': 'application/json', ...(uid ? { Authorization: `Bearer ${lb.signSession(secret, uid, serverNow())}` } : {}) }, body: body ? JSON.stringify(body) : undefined }), env, { redis, now: serverNow }).then((r) => r.json());

  // Someone already owns "Curie": Alice will collide with it.
  await api('POST', 'profile', 'p-marie', { username: 'Curie', avatarId: 'piko-happy' });

  const browser = await chromium.launch();
  const errors = [];
  const progress = (name, extra = {}) => JSON.stringify({ ...extra, version: 4, onboarded: true, profile: { username: name, avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-10-01' }, settings: { theme: 'light', language: 'en', timezone: 'Asia/Tashkent', narrationMode: 'off' }, xp: 0, lessons: {}, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'foundations' });
  const student = async (key, uid, name, { unlimited = true, extra = {} } = {}) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
    await ctx.addInitScript((n) => { try { localStorage.setItem('phylingo:test-daily-limit', n); } catch {} }, unlimited ? '99' : '1');
    await ctx.route('**/api/**', async (route) => {
      const req = route.request();
      const res = await lb.handle(new Request(req.url(), { method: req.method(), headers: req.headers(), body: req.postData() || undefined }), env, { redis, now: serverNow });
      const buf = Buffer.from(await res.arrayBuffer());
      await route.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body: buf });
    });
    const seed = {
      'phylingo:session': JSON.stringify({ provider: 'google', sub: key, name, signedInAt: new Date().toISOString(), epoch: 2 }),
      [`phylingo:v1:acct:google:${key}`]: progress(name, extra),
      [`phylingo:live:google:${key}`]: JSON.stringify({ token: lb.signSession(secret, uid, Date.now()), expiresAt: Date.now() + 86_400_000 }),
    };
    await ctx.addInitScript((s) => {
      try {
        for (const [k, v] of Object.entries(s)) if (!localStorage.getItem(k)) localStorage.setItem(k, v);
      } catch {
        /* about:blank has no storage */
      }
    }, seed);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`${name} pageerror: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && !/favicon|fonts\.g|accounts\.google|status of 4\d\d/.test(m.text()) && errors.push(`${name} console: ${m.text().slice(0, 160)}`));
    return { ctx, page, uid };
  };

  // Three friends with profiles; Dave is not their friend.
  for (const [uid, name] of [['p-alice', 'Alice'], ['p-bob', 'Bob'], ['p-carol', 'Carol'], ['p-dave', 'Dave']]) await api('POST', 'profile', uid, { username: name, avatarId: 'piko-happy' });
  for (const who of ['p-bob', 'p-carol']) {
    await api('POST', 'friends/request', who, { username: 'alice' });
    await api('POST', 'friends/request', 'p-alice', { username: who === 'p-bob' ? 'bob' : 'carol' });
  }
  console.log('\nGroup chat (v8)');
  const alice = await student('g-alice', 'p-alice', 'Alice');
  const A = alice.page;
  await A.goto(BASE + '/friends');
  await A.locator('[data-group-new]').click();
  await A.fill('[data-group-form] input', 'Physics squad');
  await A.locator('[data-group-form] .chip', { hasText: 'Bob' }).click();
  check('a group needs at least two friends', await A.locator('[data-group-create]').isDisabled());
  await A.locator('[data-group-form] .chip', { hasText: 'Carol' }).click();
  await A.locator('[data-group-create]').click();
  await A.waitForURL(/\/friends\/group\//);
  const gid = A.url().split('/').pop();
  await A.locator('.chat-header', { hasText: '3 members' }).waitFor({ timeout: 10_000 }).catch(() => {});
  check('creating the group opens its chat with all three members', /3 members/.test(await A.locator('.chat-header').innerText()), await A.locator('.chat-header').innerText());
  await A.fill('#group-input', 'Hi both! Shall we revise momentum?');
  await A.keyboard.press('Enter');
  await A.locator('.chat-msg.own', { hasText: 'momentum' }).waitFor();
  const bob = await student('g-bob', 'p-bob', 'Bob');
  const B = bob.page;
  await B.goto(BASE + '/friends');
  await B.locator(`[data-group-link="${gid}"]`).waitFor();
  check('Bob sees the group with an unread count', /Physics squad/.test(await B.locator(`[data-group-link="${gid}"]`).innerText()) && /1/.test(await B.locator(`[data-group-link="${gid}"] .badge`).innerText()));
  await B.locator(`[data-group-link="${gid}"]`).click();
  await B.locator('.chat-msg.theirs', { hasText: 'momentum' }).waitFor();
  check('Bob reads Alice’s message, labelled with her name', /Alice/.test(await B.locator('.chat-msg.theirs').first().innerText()));
  await B.fill('#group-input', 'Yes! p = mv');
  await B.keyboard.press('Enter');
  const carol = await student('g-carol', 'p-carol', 'Carol');
  const C = carol.page;
  await C.goto(BASE + '/friends/group/' + gid);
  await C.locator('.chat-msg.theirs', { hasText: 'p = mv' }).waitFor({ timeout: 10_000 });
  check('Carol sees both messages from the other two', (await C.locator('.chat-msg.theirs').count()) === 2);
  await C.fill('#group-input', 'Count me in');
  await C.keyboard.press('Enter');
  await A.locator('.chat-msg.theirs', { hasText: 'Count me in' }).waitFor({ timeout: 10_000 });
  check('Alice receives Carol’s reply without reloading', true);
  if (OUT) await shot(A, 'group-chat');
  console.log('\nOther students’ profiles (v8)');
  await A.locator('[data-profile-link="Bob"]').first().click();
  await A.locator('[data-user-profile]').waitFor();
  await A.locator('[data-user-follow]').waitFor({ timeout: 10_000 });
  check('tapping a member’s name opens their profile', /Bob/.test(await A.locator('[data-user-profile] h1').innerText()) && /@Bob/.test(await A.locator('[data-user-profile]').innerText()));
  await A.locator('[data-user-follow]').click();
  await A.locator('[data-user-follow]', { hasText: 'Following' }).waitFor({ timeout: 10_000 }).catch(() => {});
  check('Follow on someone’s profile works and updates their follower count', /Following/.test(await A.locator('[data-user-follow]').innerText()) && /1\s*follower/.test(await A.locator('[data-user-counts]').innerText()), await A.locator('[data-user-counts]').innerText());
  if (OUT) await shot(A, 'user-profile');
  const dave = await student('g-dave', 'p-dave', 'Dave');
  await dave.page.goto(BASE + '/friends/group/' + gid);
  await dave.page.getByText('This group is not available.').waitFor({ timeout: 10_000 }).catch(() => {});
  check('someone outside the group cannot open it', (await dave.page.getByText('This group is not available.').count()) === 1);
  await browser.close();
  check('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
  process.exit(failed ? 1 : 0);
})();
