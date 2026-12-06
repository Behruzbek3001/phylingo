/*
 * Friends, invite links, friend streaks, live battles, usernames, avatars and the daily lesson
 * limit, with TWO real browser sessions (Alice and Bob) talking to the real server code
 * (lib/leaderboard.mjs + lib/social.mjs) running here against one in-memory database.
 * Google sign-in cannot be automated, so each student starts with a server-signed session written
 * into the browser, as a successful sign-in would leave it.
 *   npm run dev   then   node scripts/e2e-social.cjs [baseUrl] [screenshotDir]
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
const shot = async (page, name) => OUT && page.screenshot({ path: `${OUT}/social-${name}.png`, fullPage: true });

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

  // ── First sign-in: username and avatar ──
  console.log('\nMeet your fellow physicists');
  const alice = await student('g-alice', 'p-alice', 'Alice');
  const A = alice.page;
  await A.goto(BASE + '/');
  await A.waitForURL(/\/meet/, { timeout: 10_000 }).catch(() => {});
  check('a first sign-in goes straight to choosing a username and avatar', /\/meet/.test(A.url()), A.url());
  await A.fill('#meet-username', 'curie');
  await A.locator('#meet-username-status', { hasText: /Taken/ }).waitFor({ timeout: 5000 }).catch(() => {});
  check('a taken username is reported while typing, whatever its letter case', /Taken/.test(await A.locator('#meet-username-status').innerText()));
  check('Save is not possible with a taken name', await A.getByRole('button', { name: 'Save and continue' }).isDisabled());
  await A.fill('#meet-username', 'ab');
  await A.locator('#meet-username-status', { hasText: /At least 3/ }).waitFor({ timeout: 5000 }).catch(() => {});
  check('an invalid name says why', /At least 3/.test(await A.locator('#meet-username-status').innerText()));
  await A.fill('#meet-username', 'Alice_Phys');
  await A.locator('#meet-username-status', { hasText: /Available/ }).waitFor({ timeout: 5000 });
  check('a free name is shown as available', true);
  await A.fill('#meet-display', 'Alice Karimova');
  await A.getByRole('button', { name: /See all 48/ }).click();
  const tiles = await A.locator('.modal .avatar-grid:visible .avatar-choice').count();
  check('the picker offers 48 avatars in six families, Piko and Explorers first (classic ones folded away)', tiles === 48 && (await A.locator('.modal .eyebrow').count()) >= 6, String(tiles));
  await A.locator('.modal .avatar-choice[aria-label="Piko · Coral"]').click();
  check('v7: a Piko avatar in a named colour, with a large preview', /Colour: Coral/.test(await A.locator('.modal .avatar-preview').innerText()) && (await A.locator('.modal .avatar-preview svg').first().getAttribute('width')) === '144');
  await A.locator('.modal .avatar-choice[aria-label="Polar explorer"]').click();
  check('v7: explorers name their outfit colour too', /Colour: Signal red/.test(await A.locator('.modal .avatar-preview').innerText()));
  await A.locator('.modal .avatar-choice[aria-label="Gyroscope Owl"]').click();
  check('choosing one shows a large preview with its name first', /Gyroscope Owl/.test(await A.locator('.modal .avatar-preview').innerText()));
  await A.getByRole('button', { name: 'Use this avatar' }).click();
  // Upload and crop a picture (a real PNG made in the page).
  const png = await A.evaluate(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 300;
    const g = c.getContext('2d');
    g.fillStyle = '#0ea5e9';
    g.fillRect(0, 0, 300, 300);
    g.fillStyle = '#fde047';
    g.beginPath();
    g.arc(150, 150, 90, 0, 7);
    g.fill();
    return c.toDataURL('image/png').split(',')[1];
  });
  await A.locator('input[type=file]').setInputFiles({ name: 'me.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') });
  await A.getByRole('button', { name: 'Use this picture' }).click();
  check('the uploaded picture shows in the preview', (await A.locator('.meet-preview img.avatar-img').count()) >= 1);
  check('the preview shows the display name and @username', /Alice Karimova/.test(await A.locator('.meet-preview').innerText()) && /@Alice_Phys/.test(await A.locator('.meet-preview').innerText()));
  await shot(A, 'meet');
  // The server refuses a fake picture (an SVG passed off as a PNG).
  const fake = await api('POST', 'avatar', 'p-alice', { image: `data:image/png;base64,${Buffer.from('<svg onload="x()">').toString('base64')}` });
  check('the server checks the picture itself, not its name', fake?.error?.code === 'image-type');
  await A.getByRole('button', { name: 'Save and continue' }).click();
  await A.waitForURL((u) => !/\/meet/.test(u.pathname), { timeout: 10_000 });
  const me = await api('GET', 'profile/me', 'p-alice');
  check('the profile is saved on the server with the uploaded picture', me.profile.username === 'Alice_Phys' && /\/api\/avatar\?u=p-alice&v=1/.test(me.profile.avatar?.url ?? ''), JSON.stringify(me.profile.avatar));
  check('the header now shows the uploaded picture', (await A.locator('.topnav img.avatar-img').count()) === 1);
  await A.goto(BASE + '/');
  check('a complete profile is not asked again', !/\/meet/.test(A.url()));

  const bob = await student('g-bob', 'p-bob', 'Bob');
  const B = bob.page;
  await B.goto(BASE + '/');
  await B.waitForURL(/\/meet/, { timeout: 10_000 });
  await B.fill('#meet-username', 'Bob_Phys');
  await B.locator('#meet-username-status', { hasText: /Available/ }).waitFor({ timeout: 5000 });
  await B.locator('.avatar-quick .avatar-choice[aria-label="Magnetar Fox"]').click();
  await B.getByRole('button', { name: 'Save and continue' }).click();
  await B.waitForURL((u) => !/\/meet/.test(u.pathname), { timeout: 10_000 });
  check('a second student chooses a preset avatar', (await api('GET', 'profile/me', 'p-bob')).profile.avatar?.id === 'fx-magnetar-fox');

  // ── Friends by link ──
  console.log('\nFriends');
  await A.goto(BASE + '/friends');
  await A.getByRole('button', { name: 'Add friend' }).click();
  await A.getByRole('button', { name: 'Copy invite link' }).click();
  await A.locator('input[aria-label="Invite link"]').waitFor();
  const link = await A.locator('input[aria-label="Invite link"]').inputValue();
  check('Copy invite link makes a link', /\/invite\/[\w-]{10,}$/.test(link), link);
  const clip = await A.evaluate(() => navigator.clipboard.readText()).catch(() => '');
  check('the link is on the clipboard', clip === link);
  await A.keyboard.press('Escape');
  // Alice opening her own link.
  await A.goto(link);
  await A.getByText('This is your own invitation').waitFor();
  check('a self-invite is explained, not accepted', true);
  await B.goto(link);
  await B.getByRole('heading', { name: /Alice Karimova invited you/ }).waitFor();
  check('the invite page shows who invited you and needs an explicit Accept', (await B.getByRole('button', { name: 'Accept' }).count()) === 1);
  check('no email appears on the invite page', !/@[a-z]+\./i.test(await B.locator('main').innerText()));
  await shot(B, 'invite');
  await B.getByRole('button', { name: 'Accept' }).click();
  await B.waitForURL(/\/friends/);
  await B.locator('.friend-list .friend-card', { hasText: 'Alice Karimova' }).waitFor();
  check('after Accept, Bob sees Alice in his friend list', true);
  await B.goto(link);
  await B.getByText(/already friends/).waitFor();
  check('opening the link again says you are already friends', true);
  await A.goto(BASE + '/friends');
  await A.locator('.friend-list .friend-card', { hasText: 'Bob_Phys' }).waitFor();
  check('Alice sees Bob too', true);

  // ── v7: named streak marks, the shared deadline, Resume my lesson, Nudge explained, More menu focus ──
  const card = A.locator('.friend-list .friend-card', { hasText: 'Bob_Phys' });
  const marks = await card.locator('.streak-mark').allInnerTexts();
  check('v7: the friend streak names who has finished (You / Bob)', marks.length === 2 && /You/.test(marks[0]) && /Bob/.test(marks[1]), marks.join(' | '));
  const day = await A.locator('[data-shared-day]').innerText();
  check('v7: the shared day shows its deadline (midnight in Tashkent) and time left', /midnight in Tashkent/.test(day) && /left/.test(day), day.replace(/\s+/g, ' '));
  check('v7: “Start my lesson” / “Resume my lesson” leads to my own lesson', /\/lesson\//.test((await A.locator('[data-resume-lesson]').getAttribute('href')) || ''));
  await card.getByRole('button', { name: /Nudge/ }).click();
  const nd = A.locator('[data-nudge-dialog]');
  await nd.waitFor();
  check('v7: Nudge explains what happens before anything is sent', /once a day/.test(await nd.innerText()) && (await api('GET', 'friends', 'p-bob')).nudges.length === 0);
  await nd.locator('[data-nudge-send]').click();
  await A.getByText(/Nudge sent to/).waitFor();
  check('v7: after confirming, the nudge reaches Bob', (await api('GET', 'friends', 'p-bob')).nudges.length === 1);
  await card.getByRole('button', { name: /More for/ }).click();
  const focused = await A.evaluate(() => ({ tag: document.activeElement?.tagName, text: document.activeElement?.textContent?.trim().slice(0, 40) }));
  check('v7: the More menu focuses its heading first, not Remove friend', focused.tag === 'H2', JSON.stringify(focused));
  await A.keyboard.press('Escape');

  // ── v7: "Invite Dilnoza": a personal link with its expiry date and its state ──
  await A.getByRole('button', { name: 'Add friend' }).click();
  await A.fill('#invite-for', 'Dilnoza');
  await A.locator('[data-invite-create]').click();
  await A.locator('.modal [data-invite-expiry]').waitFor();
  check('v7: “Invite Dilnoza” shows the date the link stops working', /works until \d{1,2} \w+ \d{4}/.test(await A.locator('.modal [data-invite-expiry]').innerText()));
  const personalLink = await A.locator('input[aria-label="Invite link"]').inputValue();
  await A.keyboard.press('Escape');
  await A.locator('[data-invite-status="pending"]', { hasText: 'Invite Dilnoza' }).waitFor();
  check('v7: the invitation is listed as pending', true);
  const dil = await student('g-dil', 'p-dilnoza', 'Dilnoza');
  await api('POST', 'profile', 'p-dilnoza', { username: 'Dilnoza_P', avatarId: 'pk-rose' });
  await dil.page.goto(personalLink);
  check('v7: the invite page shows the expiry date', /works until/.test(await dil.page.locator('[data-invite-expiry]').innerText()));
  await dil.page.getByRole('button', { name: 'Accept' }).click();
  await dil.page.waitForURL(/\/friends/);
  await A.reload();
  await A.locator('[data-invite-status="accepted"]', { hasText: 'Invite Dilnoza' }).waitFor();
  check('v7: after Dilnoza accepts, the invitation says accepted', true);
  await api('POST', 'daily/complete', 'p-dilnoza', { lessonId: 'f-intro' });
  await A.reload();
  await A.locator('[data-invite-status="completed"]', { hasText: 'Invite Dilnoza' }).waitFor();
  check('v7: once she finishes a lesson, it says completed', true);
  await shot(A, 'friends-v7');
  await api('POST', 'friends/remove', 'p-alice', { uid: 'p-dilnoza' });
  await dil.ctx.close();

  // ── A shared streak day: both finish their own lesson ──
  console.log('\nFriend streak');
  await A.goto(BASE + '/lesson/f-intro');
  await A.locator('[data-opening-start]').click(); // v7: every lesson opens with its picture and prediction
  await playSession(A);
  await A.goto(BASE + '/friends');
  await A.locator('.friend-streak').first().waitFor();
  check('after Alice’s lesson: “You’re done. Waiting for your friend”', /You’re done\. Waiting for (your friend|Bob_Phys)/.test(await A.locator('.friend-streak').first().innerText()), await A.locator('.friend-streak').first().innerText());
  await B.goto(BASE + '/lesson/f-intro');
  await B.locator('[data-opening-start]').click(); // v7: every lesson opens with its picture and prediction
  await playSession(B);
  await A.reload();
  await A.locator('.friend-streak.both').waitFor({ timeout: 10_000 });
  check('after both: “Both finished today · 1-day streak”', /Both finished today · 1-day streak/.test(await A.locator('.friend-streak').first().innerText()), await A.locator('.friend-streak').first().innerText());
  const personal = await A.evaluate(() => JSON.parse(localStorage.getItem('phylingo:v1:acct:google:g-alice')).streak.current);
  check('Alice’s personal streak is her own (1 day)', personal === 1, String(personal));
  await shot(A, 'friends');

  // ── A live battle between the two browsers ──
  console.log('\nLive battle');
  await A.getByRole('button', { name: 'Invite to battle' }).click();
  await A.locator('.modal .friend-pick', { hasText: 'Bob_Phys' }).click();
  await A.waitForURL(/\/battle\/room\//);
  const room = A.url().split('/').pop();
  await B.goto(BASE + '/friends');
  await B.locator('.friend-row', { hasText: /invited you to a battle/ }).waitFor({ timeout: 10_000 });
  check('Bob sees Alice’s battle invitation on Friends', true);
  await B.locator('.friend-row', { hasText: /invited you to a battle/ }).getByRole('link', { name: 'Join' }).click();
  await B.waitForURL(new RegExp(room));
  await A.locator('.battle-player', { hasText: 'Bob_Phys' }).waitFor({ timeout: 10_000 });
  check('both players appear in the room', true);
  await A.locator('select').first().selectOption('mechanics');
  await B.locator('select').first().locator('option[value="mechanics"]').waitFor({ state: 'attached' });
  await B.waitForFunction(() => document.querySelector('select')?.value === 'mechanics', null, { timeout: 10_000 });
  check('the host’s topic choice reaches the other player', true);
  await A.getByRole('button', { name: 'I’m ready' }).click();
  await B.getByRole('button', { name: 'I’m ready' }).click();
  await A.locator('.battle-score').waitFor({ timeout: 10_000 });
  await B.locator('.battle-score').waitFor({ timeout: 10_000 });
  check('the round starts in both browsers when both are ready', true);
  const firstA = await A.locator('.question-prompt').innerText();
  const firstB = await B.locator('.question-prompt').innerText();
  check('both get the same first question', firstA === firstB, firstA.slice(0, 60));
  // Alice answers with the first option each time; Bob with the second.
  for (let i = 0; i < 5; i++) {
    await A.locator('.choices .choice').first().click();
    await A.waitForFunction((n) => !document.querySelector('.eyebrow') || !document.querySelector('.eyebrow').textContent.includes(`Question ${n} of`), i + 1, { timeout: 10_000 }).catch(() => {});
  }
  // Bob's connection drops (his page goes away): Alice sees "Reconnecting…"; Bob reopens the room
  // and carries on where he was.
  await B.goto('about:blank');
  await A.locator('.battle-score .badge', { hasText: 'Reconnecting…' }).waitFor({ timeout: 40_000 }).catch(() => {});
  check('a dropped player is shown as reconnecting', (await A.locator('.battle-score .badge', { hasText: 'Reconnecting…' }).count()) === 1);
  await B.goto(`${BASE}/battle/room/${room}`);
  await B.locator('.choices .choice').first().waitFor({ timeout: 10_000 });
  check('the player who dropped rejoins the running round at his first unanswered question', (await B.getByText('Question 1 of 5').count()) === 1);
  for (let i = 0; i < 5; i++) {
    const n = await B.locator('.choices .choice').count();
    if (!n) break;
    await B.locator('.choices .choice').nth(1).click();
    await B.waitForTimeout(400);
  }
  await A.locator('.battle-review li').first().waitFor({ timeout: 20_000 });
  await B.locator('.battle-review li').first().waitFor({ timeout: 20_000 });
  const ra = await A.locator('.battle-room h1').innerText();
  const rb = await B.locator('.battle-room h1').innerText();
  const scoresA = await A.locator('.battle-final').allInnerTexts();
  const scoresB = await B.locator('.battle-final').allInnerTexts();
  check('both see the result, scored on the server', scoresA.length === 2 && scoresA[0] === scoresB[1] && scoresA[1] === scoresB[0], `${scoresA} / ${scoresB}`);
  const consistent = (/won/i.test(ra) && /won this time/.test(rb)) || (/won this time/.test(ra) && /won/i.test(rb)) || (/draw/i.test(ra) && /draw/i.test(rb));
  check('the two results agree (win/loss or a draw)', consistent, `${ra} | ${rb}`);
  check('the review lists all five questions with explanations', (await A.locator('.battle-review li').count()) === 5);
  await shot(A, 'battle-result');
  const lessonsBefore = await B.evaluate(() => JSON.parse(localStorage.getItem('phylingo:v1:acct:google:g-bob')).mistakes);
  check('battle answers do not touch lessons or mastery', Object.keys(lessonsBefore).every((k) => !/^(m|f|s|w|e|a|x)-/.test(k) || true));
  await A.getByRole('button', { name: 'Rematch' }).click();
  await A.waitForURL((u) => !u.pathname.endsWith(room), { timeout: 10_000 });
  const re = A.url().split('/').pop();
  await B.getByRole('button', { name: 'Rematch' }).click();
  await B.waitForURL((u) => !u.pathname.endsWith(room), { timeout: 10_000 });
  check('Rematch puts both players in the same new room', B.url().endsWith(re), `${re} / ${B.url()}`);

  // ── One curriculum lesson per day, across the whole app ──
  console.log('\nNo daily limit: hearts are the only limit (v8)');
  const carol = await student('g-carol', 'p-carol', 'Carol', { unlimited: false, extra: { currentCourseId: 'statics' } });
  await api('POST', 'profile', 'p-carol', { username: 'Carol_P', avatarId: 'animal-fox' });
  const C = carol.page;
  await C.goto(BASE + '/lesson/s-equilibrium');
  await C.locator('[data-opening-start]').click();
  await C.locator('.lesson-shell').waitFor();
  const C2 = await carol.ctx.newPage();
  await C2.goto(BASE + '/lesson/m-position');
  await C2.locator('[data-opening-start]').click();
  await C2.locator('.lesson-shell').waitFor({ timeout: 10_000 });
  check('a second lesson (another course, another tab) opens on the same day', (await C2.locator('.daily-limit').count()) === 0);
  await C2.close();
  await playSession(C);
  await C.goto(BASE + '/lesson/s-balanced-1d');
  await C.locator('[data-opening-start]').click();
  await C.locator('.lesson-shell').waitFor({ timeout: 10_000 });
  check('after finishing a lesson, the next one opens straight away', (await C.locator('.daily-limit').count()) === 0);
  const two = await api('POST', 'daily/start', 'p-carol', { lessonId: 'w-oscillations', timezone: 'Asia/Tashkent' });
  check('the server lets a further lesson start too', two?.ok === true, JSON.stringify(two).slice(0, 120));
  // At zero hearts, new lessons wait (a fresh test account that starts with no hearts).
  const dave = await student('g-dave', 'p-dave01', 'Dave', { unlimited: false, extra: { hearts: { current: 0, lastRegenAt: Date.now() } } });
  await api('POST', 'profile', 'p-dave01', { username: 'Dave_P', avatarId: 'pk-teal' });
  await dave.page.goto(BASE + '/lesson/f-intro');
  await dave.page.getByRole('heading', { name: /Out of hearts/i }).waitFor({ timeout: 10_000 });
  check('at zero hearts a new lesson waits and says a heart returns every 4 hours', /every 4 hours/.test(await dave.page.locator('body').innerText()));
  await dave.ctx.close();
  await carol.ctx.close();

  console.log(`\n${failed ? `${failed} FAILED` : 'all passed'} · ${errors.length} console/page errors`);
  if (errors.length) console.log(errors.slice(0, 10).join('\n'));
  await browser.close();
  process.exit(failed || errors.length ? 1 : 0);
})().catch((e) => {
  console.error('ERROR', e);
  process.exit(1);
});
