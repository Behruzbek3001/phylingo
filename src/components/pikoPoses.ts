import { useState } from 'react';
import type { PikoMood, PikoPose } from './Piko';

/**
 * v7: which Piko appears where. Each context has a small rotation of suitable variants. One is
 * chosen when the screen opens and stays the same for as long as it is shown (re-renders and a
 * line being spoken never change it). The next visit to the same context starts from the next
 * variant, so returning can reveal a different Piko. Remembered per device; harmless if storage
 * is unavailable (then the rotation restarts).
 */
export interface PikoLook {
  mood: PikoMood;
  pose: PikoPose;
}
export type PikoContext =
  | 'welcome'
  | 'home'
  | 'concept'
  | 'formula'
  | 'lab'
  | 'labResult'
  | 'hint'
  | 'retrySuccess'
  | 'friends'
  | 'battle'
  | 'olympiad'
  | 'progress'
  | 'completion'
  | 'milestone'
  | 'empty';

export const PIKO_LOOKS: Record<PikoContext, PikoLook[]> = {
  welcome: [{ mood: 'happy', pose: 'wave' }],
  home: [
    { mood: 'excited', pose: 'map' },
    { mood: 'encouraging', pose: 'point' },
    { mood: 'happy', pose: 'wave' },
  ],
  concept: [
    { mood: 'encouraging', pose: 'point' },
    { mood: 'idle', pose: 'point' },
    { mood: 'learning', pose: 'chin' },
  ],
  formula: [
    { mood: 'learning', pose: 'notebook' },
    { mood: 'encouraging', pose: 'point' },
  ],
  lab: [
    { mood: 'excited', pose: 'goggles' },
    { mood: 'encouraging', pose: 'tool' },
    { mood: 'thinking', pose: 'lean' },
  ],
  labResult: [
    { mood: 'happy', pose: 'point' },
    { mood: 'excited', pose: 'goggles' },
  ],
  hint: [
    { mood: 'thinking', pose: 'chin' },
    { mood: 'encouraging', pose: 'chin' },
  ],
  retrySuccess: [
    { mood: 'happy', pose: 'nod' },
    { mood: 'encouraging', pose: 'nod' },
  ],
  friends: [
    { mood: 'happy', pose: 'flags' },
    { mood: 'encouraging', pose: 'wave' },
  ],
  battle: [
    { mood: 'excited', pose: 'stopwatch' },
    { mood: 'encouraging', pose: 'stopwatch' },
  ],
  olympiad: [
    { mood: 'learning', pose: 'notebook' },
    { mood: 'thinking', pose: 'notebook' },
  ],
  progress: [
    { mood: 'learning', pose: 'notebook' },
    { mood: 'encouraging', pose: 'point' },
  ],
  // Ordinary completions: modest. The big celebration is kept for real milestones.
  completion: [
    { mood: 'happy', pose: 'nod' },
    { mood: 'happy', pose: 'cheer' },
    { mood: 'encouraging', pose: 'flag' },
  ],
  milestone: [{ mood: 'celebrating', pose: 'cheer' }],
  empty: [
    { mood: 'thinking', pose: 'chin' },
    { mood: 'encouraging', pose: 'point' },
  ],
};

const KEY = (c: PikoContext) => `phylingo:piko-look:${c}`;

/** Chooses the next variant for a context and remembers it (pure enough to test). */
export function nextLook(context: PikoContext, read: (k: string) => string | null, write: (k: string, v: string) => void): PikoLook {
  const list = PIKO_LOOKS[context];
  const last = Number(read(KEY(context)));
  const i = Number.isInteger(last) && last >= 0 ? (last + 1) % list.length : 0;
  write(KEY(context), String(i));
  return list[i];
}

const store = {
  read: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  write: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* rotation restarts next time */
    }
  },
};

/** The Piko for this screen: chosen once on mount, the next one on the next visit. */
export function usePikoLook(context: PikoContext): PikoLook {
  const [look] = useState(() => nextLook(context, store.read, store.write));
  return look;
}
