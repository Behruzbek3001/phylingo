import { ONE_LESSON_A_DAY } from './config';
/**
 * The daily curriculum lesson (v6). Every student, on every plan, gets ONE curriculum lesson per
 * learning day (midnight to midnight in the student's saved time zone):
 *
 *  - Starting a lesson the student has never finished RESERVES it as today's lesson. They can quit,
 *    refresh, run out of hearts and resume it; only that lesson can proceed today.
 *  - Finishing the reserved lesson is today's completion: daily goal, personal streak, friend streak,
 *    XP and notifications all come from that one event.
 *  - A lesson started on an earlier day and left unfinished can be resumed later; if today has no
 *    reservation yet, resuming (or finishing) it makes it today's lesson. Saved work is never lost.
 *  - Lessons already finished are review: always open, but they never count as today's lesson.
 *  - Changing course, upgrading, search, recommendations or a pasted link cannot start a second one.
 *
 * For a signed-in student the server holds the reservation (services/daily.ts, lib/social.mjs), so
 * two tabs or two devices agree. Guests keep the same rule in their device profile.
 */
import type { ProgressState } from '../types';
import { nextZonedMidnight, zonedDayKey } from '../utils/date';

export interface DailyLesson {
  /** The learning day (YYYY-MM-DD in the student's time zone). */
  day: string;
  /** Today's reserved lesson, if one has been started. */
  lessonId: string | null;
  /** Today's lesson is finished. */
  done: boolean;
  /** When the next learning day starts (local midnight in the learning time zone). */
  nextDayAt: number;
}

/**
 * Development builds only: the browser tests set `phylingo:test-daily-limit` (e.g. "99") to work
 * through many lessons in one sitting. Production builds ignore it.
 */
export function unlimitedForTests(): boolean {
  if (!import.meta.env?.DEV) return false;
  try {
    return Number(localStorage.getItem('phylingo:test-daily-limit')) > 1;
  } catch {
    return false;
  }
}

/** The learning day the last reservation belongs to, judged in the time zone it was made in. */
const reservedToday = (s: ProgressState, now: number) => !!s.daily && zonedDayKey(now, s.daily.tz) === s.daily.day;

/** v8: today's streak requirement is met (the day's first curriculum lesson is finished), with or without the daily limit. */
export function streakLessonDoneToday(s: ProgressState, now = Date.now()): boolean {
  return reservedToday(s, now) && !!s.daily!.completedAt;
}

export function dailyLesson(s: ProgressState, now = Date.now()): DailyLesson {
  const tz = s.settings.timezone;
  // A time-zone edit never creates an extra learning day: while the reservation's own day is still
  // running in the zone it was made in, it stays today's reservation.
  const current = reservedToday(s, now);
  // v8: with no daily limit, a finished lesson never closes the day: Home goes straight to the next one.
  const doneToday = current && !!s.daily!.completedAt;
  return {
    day: current ? s.daily!.day : zonedDayKey(now, tz),
    lessonId: current && !(doneToday && !ONE_LESSON_A_DAY) ? s.daily!.lessonId : null,
    done: ONE_LESSON_A_DAY ? doneToday : false,
    nextDayAt: current ? Math.max(nextZonedMidnight(now, s.daily!.tz), nextZonedMidnight(now, tz)) : nextZonedMidnight(now, tz),
  };
}

const finished = (s: ProgressState, id: string) => (s.lessons[id]?.completions ?? 0) > 0;

export type LessonGate =
  /** Already finished: review, never counts. */
  | { kind: 'review' }
  /** Today's reserved lesson (start, resume or finish it). */
  | { kind: 'today' }
  /** No lesson reserved yet: opening this one reserves it. */
  | { kind: 'reserve' }
  /** Another lesson is today's (reserved or done): this one waits for the next learning day. */
  | { kind: 'blocked'; today: DailyLesson };

/** What opening this lesson means today. */
export function lessonGate(s: ProgressState, lessonId: string, now = Date.now()): LessonGate {
  if (finished(s, lessonId)) return { kind: 'review' };
  const today = dailyLesson(s, now);
  // v8: without the daily limit every unlocked lesson can be started (hearts are the only limit).
  if (!ONE_LESSON_A_DAY) return today.lessonId === lessonId ? { kind: 'today' } : { kind: 'reserve' };
  if (unlimitedForTests()) return today.lessonId === lessonId ? { kind: 'today' } : { kind: 'reserve' };
  if (today.lessonId === lessonId) return { kind: 'today' };
  if (today.lessonId) return { kind: 'blocked', today };
  return { kind: 'reserve' };
}

/**
 * v7: ONE answer to "when can I open this lesson?", used by Home, the course map and the lesson
 * page so they always agree.
 *   done      finished before: review any time
 *   today     today's reserved lesson (resume or start)
 *   open      can be started now (it would become today's lesson)
 *   tomorrow  next in line, but today's lesson slot is used: opens at `unlockAt` (local time)
 *   locked    an earlier lesson must be finished first
 */
export type LessonAvailability = { kind: 'done' } | { kind: 'today' } | { kind: 'open' } | { kind: 'tomorrow'; unlockAt: number } | { kind: 'locked' };
export function lessonAvailability(s: ProgressState, lessonId: string, prerequisitesMet: boolean, now = Date.now()): LessonAvailability {
  const g = lessonGate(s, lessonId, now);
  if (g.kind === 'review') return { kind: 'done' };
  if (g.kind === 'today') return { kind: 'today' };
  if (!prerequisitesMet) return { kind: 'locked' };
  if (g.kind === 'blocked') return { kind: 'tomorrow', unlockAt: g.today.nextDayAt };
  return { kind: 'open' };
}
