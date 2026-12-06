import { getQuestion } from '../data/curriculum';
import type { SessionAnswer } from '../state/engine';
import type { Response } from './grading';
import type { Step } from './LessonPlayer';

/**
 * v9: a saved place in a challenge session (daily or weekly). Leaving and coming back the same day
 * continues at the same question with the same score; finishing clears it. Kept on this device only.
 */
export interface SavedSession {
  /** The question ids of the session, in order: the session is rebuilt from these. */
  ids: string[];
  lessonIds: string[];
  stepIndex: number;
  furthest: number;
  stats: { correct: number; answered: number; mistakes: number };
  answers: SessionAnswer[];
  records: Record<number, { response: Response; correct: boolean }>;
  seconds: number;
  savedAt: number;
}

const PREFIX = 'phylingo:session:';
const storageKey = (key: string) => PREFIX + key;

export function loadSession(key: string): SavedSession | null {
  try {
    const raw = localStorage.getItem(storageKey(key));
    if (!raw) return null;
    const s = JSON.parse(raw) as SavedSession;
    if (!Array.isArray(s.ids) || !s.ids.length || typeof s.stepIndex !== 'number') return null;
    return s;
  } catch {
    return null;
  }
}

export function saveSession(key: string, s: SavedSession) {
  try {
    // Only one saved session of each kind: yesterday's daily challenge is dropped.
    const kind = key.split(':')[0];
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && k.startsWith(`${PREFIX}${kind}:`) && k !== storageKey(key)) localStorage.removeItem(k);
    }
    localStorage.setItem(storageKey(key), JSON.stringify(s));
  } catch {
    /* storage blocked: the session simply is not resumable */
  }
}

export function clearSession(key: string) {
  try {
    localStorage.removeItem(storageKey(key));
  } catch {
    /* ignore */
  }
}

/** Rebuilds the challenge steps of a saved session; null if any question no longer exists. */
export function stepsFromSaved(s: SavedSession): Step[] | null {
  const steps: Step[] = [];
  for (let i = 0; i < s.ids.length; i++) {
    const found = getQuestion(s.ids[i]);
    if (!found) return null;
    steps.push({ kind: 'question', question: found.question, lessonId: s.lessonIds[i] ?? found.lessonId, stage: 'challenge' });
  }
  return steps;
}

export const idsOf = (steps: Step[]) => ({
  ids: steps.map((s) => (s.kind === 'question' ? s.question.id : `#${s.kind}`)),
  lessonIds: steps.map((s) => (s.kind === 'question' ? s.lessonId : '')),
});
