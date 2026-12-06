/**
 * v11: keeps a signed-in learner's progress saved on the server, so it follows the account to other
 * devices and survives clearing the browser. Guests keep progress in the browser only.
 *
 *  - On start: the server copy is fetched. If this device has nothing new since it last synced, the
 *    server copy is taken. If both changed (two devices used offline), the copy with more XP is kept
 *    and the other is stored on this device as a backup (Settings can restore it).
 *  - After every change: the progress is saved to the server a few seconds later, and again when the
 *    page is hidden. A refused save (another device saved first) triggers the same merge.
 */
import { progressStore } from '../state/store';
import * as engine from '../state/engine';
import type { ProgressState } from '../types';
import { accountId, getSession } from './auth';
import { call, liveToken } from './liveApi';

interface Meta {
  /** updatedAt of the server copy this device last matched. */
  base: number;
  /** This device changed progress since then. */
  dirty: boolean;
}
const metaKey = () => {
  const s = getSession();
  return s ? `phylingo:sync:${accountId(s)}` : null;
};
const backupKey = () => {
  const s = getSession();
  return s ? `phylingo:sync-backup:${accountId(s)}` : null;
};
function readMeta(): Meta {
  try {
    const k = metaKey();
    const m = k ? JSON.parse(localStorage.getItem(k) || 'null') : null;
    return m && typeof m.base === 'number' ? m : { base: 0, dirty: true };
  } catch {
    return { base: 0, dirty: true };
  }
}
function writeMeta(m: Meta) {
  try {
    const k = metaKey();
    if (k) localStorage.setItem(k, JSON.stringify(m));
  } catch {
    /* sync still works for this session */
  }
}

export type SyncStatus = 'off' | 'syncing' | 'saved' | 'offline' | 'error';
let status: SyncStatus = 'off';
let lastSavedAt = 0;
const listeners = new Set<() => void>();
const setStatus = (s: SyncStatus) => {
  status = s;
  listeners.forEach((l) => l());
};
export const syncStatus = () => ({ status, lastSavedAt });
export const onSyncStatus = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

/** Whether this device has progress worth keeping (anything learned). */
const hasLearning = (s: ProgressState) => s.xp > 0 || Object.keys(s.lessons).length > 0;

let applying = false;
function adopt(state: unknown) {
  applying = true;
  try {
    progressStore.set(engine.tick(engine.migrate(state).state).state);
  } finally {
    applying = false;
  }
}

async function pull(): Promise<void> {
  const server = await call<{ state: ProgressState | null; updatedAt: number }>('GET', 'progress');
  const meta = readMeta();
  const local = progressStore.get();
  if (!server.state) return; // nothing on the server yet: the next push creates it
  if (server.updatedAt === meta.base) return; // already in step
  if (!meta.dirty || !hasLearning(local)) {
    adopt(server.state);
    writeMeta({ base: server.updatedAt, dirty: false });
    return;
  }
  // Both changed. Keep the copy with more XP; keep the other on this device as a backup.
  const keepServer = (server.state.xp ?? 0) > local.xp;
  try {
    const k = backupKey();
    if (k) localStorage.setItem(k, JSON.stringify({ savedAt: Date.now(), state: keepServer ? local : server.state }));
  } catch {
    /* no room for the backup: the kept copy is still saved */
  }
  if (keepServer) {
    adopt(server.state);
    writeMeta({ base: server.updatedAt, dirty: false });
  } else {
    writeMeta({ base: server.updatedAt, dirty: true });
  }
}

let pushing: Promise<void> | null = null;
async function push(): Promise<void> {
  const meta = readMeta();
  if (!meta.dirty) return;
  setStatus('syncing');
  try {
    const r = await call<{ updatedAt: number }>('PUT', 'progress', { state: progressStore.get(), base: meta.base });
    writeMeta({ base: r.updatedAt, dirty: false });
    lastSavedAt = Date.now();
    setStatus('saved');
  } catch (e) {
    const err = e as { status?: number };
    if (err.status === 409) {
      await pull();
      if (readMeta().dirty) return push();
      setStatus('saved');
      return;
    }
    setStatus(err.status ? 'error' : 'offline');
  }
}
function pushSoon(delay = 4000) {
  clearTimeout(timer);
  timer = setTimeout(() => {
    pushing = (pushing ?? Promise.resolve()).then(push).finally(() => (pushing = null));
  }, delay);
}
let timer: ReturnType<typeof setTimeout> | undefined;

/** Starts syncing for a signed-in learner (no-op for guests). */
let started = false;
export function startProgressSync() {
  if (started || !getSession() || !liveToken()) return;
  started = true;
  setStatus('syncing');
  progressStore.subscribe(() => {
    if (applying) return;
    const m = readMeta();
    if (!m.dirty) writeMeta({ ...m, dirty: true });
    pushSoon();
  });
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && pushSoon(0));
  window.addEventListener('online', () => void pull().then(() => pushSoon(0)).catch(() => {}));
  void pull()
    .then(() => {
      if (readMeta().dirty) pushSoon(0);
      else {
        lastSavedAt = Date.now();
        setStatus('saved');
      }
    })
    .catch((e) => setStatus((e as { status?: number }).status ? 'error' : 'offline'));
}

/** A copy kept on this device after a merge, if any. */
export function syncBackup(): { savedAt: number; state: ProgressState } | null {
  try {
    const k = backupKey();
    return k ? JSON.parse(localStorage.getItem(k) || 'null') : null;
  } catch {
    return null;
  }
}
export function restoreSyncBackup() {
  const b = syncBackup();
  if (!b) return;
  progressStore.set(engine.tick(engine.migrate(b.state).state).state);
  try {
    localStorage.removeItem(backupKey()!);
  } catch {}
}
