/**
 * Sends the learner's new XP events to the live leaderboards (at most every 20 seconds while the
 * app is open). Only for a Google-signed-in learner with a leaderboard session who has not left.
 *
 * Every event has an id, so sending one twice is harmless: the server counts each id once. The
 * ids the server has settled are remembered here so they are not sent again.
 */
import { progressStore } from '../state/store';
import { accountId, getSession } from './auth';
import { liveOptedOut, liveToken, postXp, type XpEvent } from './liveApi';

/** Events older than this are not sent: the server would not count them. */
const MAX_AGE_MS = 47 * 3_600_000;
const sentKey = () => {
  const s = getSession();
  return s ? `phylingo:live-sent:${accountId(s)}` : null;
};
function readSent(): Set<string> {
  const k = sentKey();
  try {
    return new Set(k ? (JSON.parse(localStorage.getItem(k) || '[]') as string[]) : []);
  } catch {
    return new Set();
  }
}
function writeSent(ids: Set<string>) {
  const k = sentKey();
  try {
    if (k) localStorage.setItem(k, JSON.stringify([...ids].slice(-600)));
  } catch {
    /* storage blocked: the server still ignores repeats */
  }
}

/** XP events from the app's log that the server has not settled yet. */
export function pendingEvents(now = Date.now()): XpEvent[] {
  const sent = readSent();
  return progressStore
    .get()
    .xpLog.filter((x) => x.amount > 0 && !sent.has(x.id) && now - Date.parse(x.at) < MAX_AGE_MS)
    .slice(-60)
    .map((x) => ({ id: x.id, amount: x.amount, source: x.source, at: x.at }));
}

let lastProfile = '';
let timer: ReturnType<typeof setTimeout> | undefined;
let started = false;
let inFlight: Promise<void> | null = null;

/** Sends pending events (and a changed name or avatar). Resolves when done; never throws. */
export function syncLiveNow(force = false): Promise<void> {
  if (inFlight) return inFlight;
  inFlight = (async () => {
    if (!liveToken() || liveOptedOut()) return;
    const s = progressStore.get();
    const profile = { name: s.profile.username, glyph: s.profile.avatarGlyph, color: s.profile.avatarColor };
    const events = pendingEvents();
    const key = JSON.stringify(profile);
    if (!force && !events.length && key === lastProfile) return;
    try {
      const r = await postXp({ events, ...profile });
      const sent = readSent();
      for (const id of r.accepted) sent.add(id);
      // Refused for good (already counted, too old, not a reward): never send again. Rate-limited ones are retried.
      for (const x of r.rejected) if (x.why !== 'too-fast' && x.why !== 'daily-cap') sent.add(x.id);
      writeSent(sent);
      lastProfile = key;
    } catch {
      /* offline or the leaderboards are unavailable: the next change retries */
    }
  })().finally(() => {
    inFlight = null;
  });
  return inFlight;
}

export function startLiveSync() {
  if (started || typeof window === 'undefined' || !location.protocol.startsWith('http')) return;
  started = true;
  const schedule = () => {
    if (timer) return;
    timer = setTimeout(() => {
      timer = undefined;
      void syncLiveNow();
    }, 20_000);
  };
  progressStore.subscribe(schedule);
  setTimeout(() => void syncLiveNow(), 3000);
}
