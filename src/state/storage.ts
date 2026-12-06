import type { ProgressState } from '../types';
import { migrate, SCHEMA_VERSION } from './engine';

/**
 * Persistence boundary. The app only talks to this interface, so swapping localStorage
 * for an authenticated cloud API later means writing one new class.
 */
export interface LoadResult {
  state: ProgressState | null;
  /** Set when older data was upgraded, e.g. 1 → 2. */
  migratedFrom?: number;
  /** Set when saved data existed but could not be read; a copy was kept under this key. */
  corruptCopyKey?: string;
}

export interface ProgressRepository {
  load(): LoadResult;
  /** Returns false when the state could not be written (storage full or blocked). */
  save(state: ProgressState): boolean;
  clear(): void;
}

/**
 * The guest profile keeps the original v1 key so existing students keep their progress.
 * The data inside carries its own `version` field and is upgraded on load.
 */
export const STORAGE_KEY = 'phylingo:v1';
export const BACKUP_PREFIX = 'phylingo:backup:';
export const CORRUPT_PREFIX = 'phylingo:corrupt:';

/** Signed-in accounts get their own profile on this device. */
export const accountKey = (accountId: string) => `${STORAGE_KEY}:acct:${accountId}`;

export class LocalStorageRepository implements ProgressRepository {
  constructor(private key = STORAGE_KEY) {}

  load(): LoadResult {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(this.key);
    } catch {
      return { state: null };
    }
    if (!raw) return { state: null };
    try {
      const parsed = JSON.parse(raw);
      const report = migrate(parsed);
      if (report.migrated) {
        // Keep the untouched original before the first write in the new format.
        const backupKey = `${BACKUP_PREFIX}v${report.from}:${this.key}`;
        if (!localStorage.getItem(backupKey)) localStorage.setItem(backupKey, raw);
      }
      return { state: report.state, migratedFrom: report.migrated ? report.from : undefined };
    } catch {
      // Never silently discard data we could not read: park it for manual recovery.
      const corruptCopyKey = `${CORRUPT_PREFIX}${Date.now()}`;
      try {
        localStorage.setItem(corruptCopyKey, raw);
      } catch {
        /* storage full — nothing more we can do */
      }
      return { state: null, corruptCopyKey };
    }
  }

  save(state: ProgressState): boolean {
    try {
      localStorage.setItem(this.key, JSON.stringify({ ...state, version: SCHEMA_VERSION }));
      return true;
    } catch {
      // Storage is full or blocked (e.g. private browsing). The caller tells the student.
      return false;
    }
  }

  clear(): void {
    try {
      localStorage.removeItem(this.key);
    } catch {
      /* ignore */
    }
  }
}

/** Lists recovery copies (pre-migration backups and unreadable saves) so Settings can offer them for download. */
export function listRecoveryCopies(): { key: string; kind: 'backup' | 'corrupt'; size: number }[] {
  const out: { key: string; kind: 'backup' | 'corrupt'; size: number }[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)!;
      if (key.startsWith(BACKUP_PREFIX)) out.push({ key, kind: 'backup', size: localStorage.getItem(key)?.length ?? 0 });
      else if (key.startsWith(CORRUPT_PREFIX)) out.push({ key, kind: 'corrupt', size: localStorage.getItem(key)?.length ?? 0 });
    }
  } catch {
    /* ignore */
  }
  return out;
}
