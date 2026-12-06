/**
 * v8: PhyLingo accounts with an email address or a username and a password, alongside Google and
 * Apple. Passwords are never stored: only a scrypt hash with a random salt. A successful sign-up or
 * sign-in returns the same signed session token Google accounts get, so friends, chat, reports and
 * plans work the same way.
 *
 *   POST /api/auth/signup  { login, password }  → { token, expiresAt, uid, login }
 *   POST /api/auth/login   { login, password }  → { token, expiresAt, uid, login }
 *
 * `login` is an email address or a username (3–24 letters, digits, _ or .), case-insensitive.
 * Eight failed sign-ins for one login within 15 minutes lock it for the rest of that window.
 */
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fail = (status, code, message) => json(status, { error: { code, message } });
const K = {
  login: (l) => `s8:login:${l}`,
  fails: (l) => `s8:loginfail:${l}`,
};
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;
const USERNAME = /^[a-z][a-z0-9_.]{2,23}$/i;
export const SESSION_DAYS = 30;

/** The normalised login, or null with the reason. */
export function normaliseLogin(raw) {
  if (typeof raw !== 'string') return { login: null, why: 'login-required' };
  const l = raw.trim().toLowerCase();
  if (l.includes('@')) return EMAIL.test(l) ? { login: l, kind: 'email' } : { login: null, why: 'bad-email' };
  return USERNAME.test(l) && !l.includes('..') ? { login: l, kind: 'username' } : { login: null, why: 'bad-username' };
}
export const passwordProblem = (p) => (typeof p !== 'string' ? 'password-required' : p.length < 8 ? 'password-too-short' : p.length > 128 ? 'password-too-long' : !/[a-z]/i.test(p) || !/\d/.test(p) ? 'password-weak' : null);

const hash = (password, salt) => scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 }).toString('hex');

async function body(request) {
  try {
    return JSON.parse((await request.text()) || '{}');
  } catch {
    return {};
  }
}

const MESSAGES = {
  'login-required': 'Enter your email address or username.',
  'bad-email': 'That email address does not look right.',
  'bad-username': 'A username has 3 to 24 letters, digits, _ or . and starts with a letter.',
  'password-required': 'Enter a password.',
  'password-too-short': 'Use at least 8 characters.',
  'password-too-long': 'Use at most 128 characters.',
  'password-weak': 'Use at least one letter and one number.',
};

/**
 * @param {{ redis: any, now: number, sign: (uid: string) => string }} ctx
 */
export async function handleAccountRoute(route, request, ctx) {
  if (route !== 'auth/signup' && route !== 'auth/login' && route !== 'auth/password') return null;
  if (request.method !== 'POST') return fail(405, 'method', 'Use POST.');
  const { redis, now } = ctx;
  if (!redis) return fail(503, 'not-configured', 'Accounts need PhyLingo’s online service, which is not connected here.');
  const b = await body(request);
  const { login, why } = normaliseLogin(b.login);
  if (!login) return fail(400, why, MESSAGES[why]);
  const done = (uid, acct) => json(200, { token: ctx.sign(uid), expiresAt: now + SESSION_DAYS * 86_400_000, uid, login, ...(acct ? { acct } : {}) });

  // v8: a signed-in Google or Apple student adds an email/username and password to the SAME account.
  if (route === 'auth/password') {
    const uid = ctx.verify ? ctx.verify(request) : null;
    if (!uid) return fail(401, 'signed-out', 'Sign in first, then add a password.');
    const p = passwordProblem(b.password);
    if (p) return fail(400, p, MESSAGES[p]);
    const acct = b.acct && typeof b.acct.provider === 'string' && typeof b.acct.sub === 'string' && b.acct.sub.length < 200 && ['google', 'apple'].includes(b.acct.provider) ? { provider: b.acct.provider, sub: b.acct.sub } : null;
    const salt = randomBytes(16).toString('hex');
    const record = { uid, salt, hash: hash(b.password, salt), created: now, ...(acct ? { acct } : {}) };
    const [r] = await redis.pipeline([['SET', K.login(login), JSON.stringify(record), 'NX']]);
    if (r !== 'OK') return fail(409, 'login-taken', 'An account with this email or username already exists. Sign in instead.');
    return json(200, { ok: true, login });
  }

  if (route === 'auth/signup') {
    const p = passwordProblem(b.password);
    if (p) return fail(400, p, MESSAGES[p]);
    const salt = randomBytes(16).toString('hex');
    const uid = randomBytes(16).toString('hex');
    const record = { uid, salt, hash: hash(b.password, salt), created: now };
    const [r] = await redis.pipeline([['SET', K.login(login), JSON.stringify(record), 'NX']]);
    if (r !== 'OK') return fail(409, 'login-taken', 'An account with this email or username already exists. Sign in instead.');
    return done(uid);
  }

  // auth/login
  const [fails] = await redis.pipeline([['GET', K.fails(login)]]);
  if (Number(fails) >= 8) return fail(429, 'too-many-attempts', 'Too many wrong passwords. Wait 15 minutes and try again.');
  const [raw] = await redis.pipeline([['GET', K.login(login)]]);
  const rec = raw ? JSON.parse(raw) : null;
  // The same work and the same answer whether or not the login exists.
  const want = Buffer.from(rec ? rec.hash : hash(String(b.password ?? ''), 'no-such-login'), 'hex');
  const got = Buffer.from(hash(String(b.password ?? ''), rec ? rec.salt : 'no-such-login'), 'hex');
  const ok = !!rec && want.length === got.length && timingSafeEqual(want, got);
  if (!ok) {
    await redis.pipeline([['INCR', K.fails(login)], ['EXPIRE', K.fails(login), '900']]);
    return fail(401, 'wrong-login', 'That email/username and password do not match.');
  }
  await redis.pipeline([['DEL', K.fails(login)]]);
  // A password added to a Google/Apple account signs in to that same account (same progress).
  return done(rec.uid, rec.acct);
}
