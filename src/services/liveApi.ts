import { noteServerTime } from '../utils/clock';
/**
 * Live leaderboards (weekly, monthly, yearly) between real learners, browser side. The server is
 * lib/leaderboard.mjs, deployed as /api on Vercel. It is reachable only on the deployed site:
 * not in `npm run dev`, not from PhyLingo.html.
 *
 * To appear on the boards a learner signs in with Google; the server checks that sign-in once and
 * returns a session token, kept here per account. What is sent: the display name, avatar symbol
 * and colour, and XP events (id, amount, reward type, time) from the app's own XP log.
 */
import { accountId, getSession } from './auth';

export interface LiveEntry {
  rank: number;
  name: string;
  glyph: string;
  color: string;
  xp: number;
  you?: boolean;
  /** v8: the student's current avatar and badges. */
  avatar?: { id?: string; url?: string } | null;
  badges?: string[];
  /** v8: PhyLingo username, for opening the student's profile. */
  username?: string | null;
}
export type BoardType = 'week' | 'month' | 'year';
export interface LiveBoard {
  type: BoardType;
  period: string;
  start: number;
  end: number;
  timeZone: string;
  final: boolean;
  total: number;
  entries: LiveEntry[];
  me: { rank: number; xp: number } | null;
  updatedAt?: string;
}
export interface ArchivedPeriod {
  period: string;
  start: number;
  end: number;
  total: number;
  top: LiveEntry[];
}
export interface LeaderboardCertificate {
  id: string;
  type: BoardType;
  period: string;
  start: number;
  end: number;
  timeZone: string;
  rank: 1 | 2 | 3;
  xp: number;
  name: string;
  glyph: string;
  color: string;
  issuedAt: string;
}
export type LiveStatus = 'ready' | 'unavailable';

const API = '/api';
const tokenKey = (acct: string) => `phylingo:live:${acct}`;
const optOutKey = (acct: string) => `phylingo:live-optout:${acct}`;

function store(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* storage blocked: the live league simply stays off */
  }
}
function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** The live-league token of the signed-in account, if it has a valid one. */
export function liveToken(): string | null {
  const s = getSession();
  if (!s) return null;
  try {
    const t = JSON.parse(read(tokenKey(accountId(s))) || 'null') as {
      token: string;
      expiresAt: number;
    } | null;
    return t && t.expiresAt > Date.now() + 60_000 ? t.token : null;
  } catch {
    return null;
  }
}
export const liveOptedOut = () => {
  const s = getSession();
  return !!s && read(optOutKey(accountId(s))) === '1';
};
export function setLiveOptOut(out: boolean) {
  const s = getSession();
  if (s) store(optOutKey(accountId(s)), out ? '1' : null);
}

const withTimeout = (ms: number) => AbortSignal.timeout(ms);

/** Is the API reachable here and does it have a database? Never throws. */
export async function checkLive(): Promise<LiveStatus> {
  if (typeof location === 'undefined' || !location.protocol.startsWith('http')) return 'unavailable';
  try {
    const sentAt = Date.now();
    const res = await fetch(`${API}/health`, {
      signal: withTimeout(6000),
      cache: 'no-store',
    });
    noteServerTime(res.headers.get('date'), sentAt, Date.now());
    if (!res.ok || !(res.headers.get('content-type') || '').includes('json')) return 'unavailable';
    const j = (await res.json()) as { storage?: boolean };
    return j.storage ? 'ready' : 'unavailable';
  } catch {
    return 'unavailable';
  }
}

/**
 * Exchanges a fresh Google sign-in for a live-league session. Called right after Google sign-in;
 * failing is not an error for the rest of the app (the student can still use everything else).
 */
export async function exchangeGoogleCredential(credential: string, account: { provider: 'google' | 'apple' | 'password'; sub: string }): Promise<boolean> {
  try {
    const res = await fetch(`${API}/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential }),
      signal: withTimeout(8000),
    });
    if (!res.ok) return false;
    const j = (await res.json()) as { token?: string; expiresAt?: number };
    if (!j.token || !j.expiresAt) return false;
    store(tokenKey(accountId(account)), JSON.stringify({ token: j.token, expiresAt: j.expiresAt }));
    store(optOutKey(accountId(account)), null);
    return true;
  } catch {
    return false;
  }
}

export async function call<T>(method: string, route: string, body?: unknown, auth = true): Promise<T> {
  const token = auth ? liveToken() : null;
  const sentAt = Date.now();
  const res = await fetch(`${API}/${route}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: withTimeout(10_000),
    cache: 'no-store',
  });
  noteServerTime(res.headers.get('date'), sentAt, Date.now());
  const j = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && getSession()) store(tokenKey(accountId(getSession()!)), null);
    // v9: a blocked account; the app shows a notice instead of features quietly failing.
    if (res.status === 403 && j?.error?.code === 'banned') window.dispatchEvent(new Event('phylingo:suspended'));
    throw Object.assign(new Error(j?.error?.message || `Error ${res.status}`), {
      status: res.status,
      code: j?.error?.code,
      body: j?.error,
    });
  }
  return j as T;
}

export const fetchBoard = (type: BoardType, period?: string) => call<LiveBoard>('GET', `leaderboard?type=${type}${period ? `&period=${encodeURIComponent(period)}` : ''}`);
export const fetchArchive = (type: BoardType) => call<{ periods: ArchivedPeriod[] }>('GET', `archive?type=${type}`);
export const fetchMyCertificates = () => call<{ certificates: LeaderboardCertificate[] }>('GET', 'my-certificates');
export const verifyLeaderboardCertificate = (id: string) => call<{ certificate: LeaderboardCertificate }>('GET', `certificate?id=${encodeURIComponent(id)}`, undefined, false);

export interface XpEvent {
  id: string;
  amount: number;
  source: string;
  at: string;
}
export interface XpInput {
  events: XpEvent[];
  name: string;
  glyph: string;
  color: string;
}
export interface XpResult {
  accepted: string[];
  rejected: { id: string; why: string }[];
  added: number;
}
export const postXp = (input: XpInput) => call<XpResult>('POST', 'xp', input);
export const leaveLeague = () => call<{ left: boolean }>('DELETE', 'xp');

/** v8: keeps the session token of an email/username account, like the Google exchange does. */
export function storeLiveToken(account: { provider: 'google' | 'apple' | 'password'; sub: string }, token: string, expiresAt: number) {
  store(tokenKey(accountId(account)), JSON.stringify({ token, expiresAt }));
  store(optOutKey(accountId(account)), null);
}
