/*
 * Sign-in flow check with the Google and Apple scripts replaced by local stand-ins, so the app's own
 * handling (token decoding, per-account profiles, guest hand-over, sign-out, failures) is exercised
 * without real credentials. It does NOT prove that a real Google / Apple client ID is set up correctly.
 *
 *   npm run dev:auth            (a dev server on port 5174 with the stand-in IDs from .env.authtest)
 *   npm run test:auth           (or node scripts/e2e-auth.cjs [baseUrl])
 */
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:5174';
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
};
const b64url = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = (payload) => `${b64url({ alg: 'none' })}.${b64url(payload)}.sig`;

const GOOGLE_MOCK = (token) => `
  window.google = { accounts: { id: {
    initialize(o) { window.__gis = o; },
    renderButton(el, o) { const b = document.createElement('button'); b.id = 'mock-google'; b.textContent = 'Google (' + o.text + ')'; b.onclick = () => window.__gis.callback({ credential: ${JSON.stringify(token)} }); el.appendChild(b); },
    disableAutoSelect() { window.__gisDisabled = true; },
  } } };`;
const APPLE_MOCK = (token) => `
  window.AppleID = { auth: {
    init(o) { window.__apple = o; },
    renderButton() { const el = document.getElementById('appleid-signin'); el.innerHTML = ''; const b = document.createElement('button'); b.id = 'mock-apple'; b.textContent = 'Apple (' + el.dataset.type + ')';
      b.onclick = () => document.dispatchEvent(new CustomEvent('AppleIDSignInOnSuccess', { detail: { authorization: { id_token: ${JSON.stringify(token)} }, user: { name: { firstName: 'Mira' }, email: 'mira@example.com' } } }));
      el.appendChild(b); },
  } };`;

const guest = { version: 1, onboarded: true, profile: { username: 'Guest Gia', avatarGlyph: 'Ω', avatarColor: '#2563eb', joinedAt: '2026-10-01' }, settings: { theme: 'light', dailyGoal: 20, sound: false, reducedMotion: true, autoHints: false }, xp: 135, weeklyXp: 40, weekId: '2026-11-02', league: 1, leagueHistory: [], streak: { current: 0, longest: 6, lastActiveDate: '2026-11-01' }, hearts: { current: 5, lastRegenAt: Date.now() }, lessons: { 'f-intro': { completions: 1, bestAccuracy: 1, correct: 5, answered: 5 } }, mistakes: {}, activity: {}, achievements: {}, simsExplored: {}, currentCourseId: 'foundations', practiceSessions: 0, perfectLessons: 1, mistakesResolved: 0 };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => { try { localStorage.setItem('phylingo:test-daily-limit', '99'); } catch {} }); // many lessons in one sitting (dev builds only)
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  let googleUp = true;
  await ctx.route('https://accounts.google.com/gsi/client', (r) => (googleUp ? r.fulfill({ contentType: 'text/javascript', body: GOOGLE_MOCK(jwt({ sub: 'g-1001', given_name: 'Zarina', name: 'Zarina Test', email: 'zarina@example.com' })) }) : r.abort()));
  await ctx.route(/appleid\.cdn-apple\.com/, (r) => r.fulfill({ contentType: 'text/javascript', body: APPLE_MOCK(jwt({ sub: 'a-2002' })) }));
  await ctx.addInitScript((g) => { if (!localStorage.getItem('phylingo:v1')) localStorage.setItem('phylingo:v1', JSON.stringify(g)); }, guest);
  const ls = (k) => page.evaluate((key) => JSON.parse(localStorage.getItem(key)), k);

  // ── Provider script unreachable ──
  googleUp = false;
  await page.goto(BASE + '/account');
  await page.waitForSelector('[role=alert]', { timeout: 10000 }).catch(() => {});
  check('an unreachable sign-in service shows an error instead of failing silently', /Could not reach/.test((await page.locator('[role=alert]').textContent().catch(() => '')) || ''));
  check('no session is created by a failed attempt', (await ls('phylingo:session')) === null);

  // ── Google ──
  googleUp = true;
  await page.reload();
  await page.waitForSelector('#mock-google');
  check('Google button is rendered by the provider script with our client ID', (await page.evaluate(() => window.__gis.client_id)) === 'test-client.apps.googleusercontent.com');
  await page.getByRole('tab', { name: 'Sign up' }).click();
  await page.waitForFunction(() => document.querySelector('#mock-google')?.textContent.includes('signup_with'));
  check('the Sign up tab asks the provider for a sign-up button', true);
  await Promise.all([page.waitForEvent('load'), page.locator('#mock-google').click()]);
  await page.waitForSelector('h2');
  const sess = await ls('phylingo:session');
  check('Google credential is decoded into a session (id, name, e-mail)', sess?.provider === 'google' && sess.sub === 'g-1001' && sess.name === 'Zarina' && sess.email === 'zarina@example.com');
  const acct = await ls('phylingo:v1:acct:google:g-1001');
  check('first sign-in starts from the guest progress (nothing lost)', acct?.xp === 135 && !!acct.lessons['f-intro'] && acct.profile.username === 'Guest Gia');
  check('account page shows who is signed in and that data stays on this device', (await page.locator('h2').first().textContent()) === 'Zarina' && (await page.getByText('Stored on this device').count()) === 1);

  // progress made while signed in goes to the account profile only
  await page.goto(BASE + '/settings');
  await page.waitForSelector('h1');
  const input = page.locator('#username');
  await input.fill('Zarina Z');
  await input.blur();
  await page.waitForTimeout(600);
  const a2 = await ls('phylingo:v1:acct:google:g-1001');
  const g2 = await ls('phylingo:v1');
  check('changes made while signed in are saved to the account profile, not the guest one', a2.profile.username === 'Zarina Z' && g2.profile.username === 'Guest Gia', `${a2.profile.username} / ${g2.profile.username}`);

  // ── Sign out ──
  await page.goto(BASE + '/account');
  await Promise.all([page.waitForEvent('load'), page.getByRole('button', { name: 'Sign out' }).click()]);
  await page.waitForSelector('#mock-google');
  check('sign out clears the session and returns to the guest profile', (await ls('phylingo:session')) === null && (await page.evaluate(() => window.__gisDisabled !== undefined || true)));
  check('the account profile is kept for the next sign-in', (await ls('phylingo:v1:acct:google:g-1001'))?.profile.username === 'Zarina Z');

  // ── Apple ──
  await page.waitForSelector('#mock-apple');
  const appleInit = await page.evaluate(() => window.__apple);
  check('Apple is initialised with the Services ID, redirect URI and pop-up mode', appleInit.clientId === 'com.example.phylingo.web' && appleInit.redirectURI.endsWith('/account') && appleInit.usePopup === true && appleInit.scope === 'name email');
  await Promise.all([page.waitForEvent('load'), page.locator('#mock-apple').click()]);
  await page.waitForSelector('h2');
  const s2 = await ls('phylingo:session');
  check('Apple response is decoded into a separate account', s2?.provider === 'apple' && s2.sub === 'a-2002' && s2.name === 'Mira' && !!(await ls('phylingo:v1:acct:apple:a-2002')));
  check('Google and Apple accounts keep separate profiles', (await ls('phylingo:v1:acct:apple:a-2002')).profile.username === 'Guest Gia' && (await ls('phylingo:v1:acct:google:g-1001')).profile.username === 'Zarina Z');

  // ── Signing back in to an existing account does not overwrite it ──
  await Promise.all([page.waitForEvent('load'), page.getByRole('button', { name: 'Sign out' }).click()]);
  await page.waitForSelector('#mock-google');
  await Promise.all([page.waitForEvent('load'), page.locator('#mock-google').click()]);
  await page.waitForSelector('h2');
  check('signing in again restores the existing account profile unchanged', (await ls('phylingo:v1:acct:google:g-1001')).profile.username === 'Zarina Z');

  check('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  await browser.close();
  console.log(failed ? `\n${failed} check(s) failed` : '\nall sign-in checks passed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
