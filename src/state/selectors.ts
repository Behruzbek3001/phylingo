import { CORE_LAB } from '../data/labCoverage';
import type { Course, ErrorClass, Lesson, LessonStatus, ProgressState, Unit } from '../types';
import { ALL_LESSONS, COURSES, courseLessons, getCourse, getLesson, previousLessonInCourse } from '../data/curriculum';
import { settleHearts } from './engine';
import { trustedNow } from '../utils/clock';
import { HEART_REGEN_MS, LAB_PASS, LEVEL_XP, MASTERY, MAX_HEARTS, REVIEW_INTERVALS, STAGES } from './config';
import { masteryLevel, masteryScore, type MasteryLevel } from './mastery';
import { addDays, dayKey, daysBetween, parseDayKey } from '../utils/date';

// ───────────────────────── lessons, units, courses ─────────────────────────

export function lessonStatus(s: ProgressState, lessonId: string): LessonStatus {
  const lp = s.lessons[lessonId];
  if (lp && lp.completions > 0) {
    // Mastery needs a higher bar than completion: a flawless run, sustained repetition, or a high mastery score.
    return lp.bestAccuracy >= 1 || lp.completions >= 3 || masteryScore(s, lessonId) >= MASTERY.levels.mastered ? 'mastered' : 'completed';
  }
  if (lp?.resume || (lp?.levelsDone ?? 0) > 0) return 'in-progress';
  const prev = previousLessonInCourse(lessonId);
  if (!prev || (s.lessons[prev.id]?.completions ?? 0) > 0 || s.unlocked.includes(lessonId)) return 'available';
  // v10: once the student has started or finished a later lesson in the course, every lesson
  // before it is open too, so the path never shows a locked lesson between two they have reached.
  if (reachedLater(s, lessonId)) return 'available';
  return 'locked';
}

function reachedLater(s: ProgressState, lessonId: string): boolean {
  const ref = getLesson(lessonId);
  if (!ref) return false;
  const later = courseLessons(ref.course).slice(ref.indexInCourse + 1);
  return later.some((l) => {
    const lp = s.lessons[l.id];
    return !!lp?.resume || (lp?.completions ?? 0) > 0 || (lp?.levelsDone ?? 0) > 0;
  });
}

export const isDone = (st: LessonStatus) => st === 'completed' || st === 'mastered';

export type UnitActivityStatus = 'locked' | 'available' | 'done';

export function unitStatus(s: ProgressState, unit: Unit) {
  const done = unit.lessons.filter((l) => isDone(lessonStatus(s, l.id))).length;
  const allDone = done === unit.lessons.length;
  const up = s.units[unit.id] ?? {};
  const review: UnitActivityStatus = up.reviewDone ? 'done' : allDone ? 'available' : 'locked';
  const challenge: UnitActivityStatus = up.challengeDone ? 'done' : up.reviewDone ? 'available' : 'locked';
  const mastered = allDone && unit.lessons.every((l) => lessonStatus(s, l.id) === 'mastered') && !!up.challengeDone;
  return { done, total: unit.lessons.length, allDone, review, challenge, mastered, reviewBest: up.reviewBest, challengeBest: up.challengeBest };
}

export function courseProgress(s: ProgressState, course: Course) {
  const lessons = courseLessons(course);
  const done = lessons.filter((l) => isDone(lessonStatus(s, l.id))).length;
  return { done, total: lessons.length, pct: lessons.length ? done / lessons.length : 0 };
}

export function overallProgress(s: ProgressState) {
  const done = ALL_LESSONS.filter((r) => isDone(lessonStatus(s, r.lesson.id))).length;
  return { done, total: ALL_LESSONS.length, pct: done / ALL_LESSONS.length };
}

export function unitsCompleted(s: ProgressState) {
  const units = COURSES.flatMap((c) => c.units);
  return { done: units.filter((u) => unitStatus(s, u).allDone).length, total: units.length };
}

export const coursesCompleted = (s: ProgressState) => COURSES.filter((c) => courseProgress(s, c).pct === 1);

/** The lesson the Continue button should open: resume first, then the next open lesson. */
export function nextLesson(s: ProgressState, courseId = s.currentCourseId): Lesson | undefined {
  const course = getCourse(courseId) ?? COURSES[0];
  const lessons = courseLessons(course);
  return (
    lessons.find((l) => lessonStatus(s, l.id) === 'in-progress') ??
    lessons.find((l) => lessonStatus(s, l.id) === 'available') ??
    COURSES.flatMap(courseLessons).find((l) => ['in-progress', 'available'].includes(lessonStatus(s, l.id)))
  );
}

// ───────────────────────── level, streak, hearts ─────────────────────────

export function levelInfo(xp: number) {
  let level = 1;
  while (LEVEL_XP(level + 1) <= xp) level++;
  const floor = LEVEL_XP(level);
  const next = LEVEL_XP(level + 1);
  return { level, floor, next, into: xp - floor, span: next - floor, pct: (xp - floor) / (next - floor) };
}

export function todayActivity(s: ProgressState) {
  return s.activity[dayKey()] ?? { xp: 0, lessons: 0, seconds: 0, correct: 0, answered: 0 };
}

export function streakInfo(s: ProgressState) {
  const t = dayKey();
  const activeToday = s.streak.lastActiveDate === t;
  const alive = activeToday || s.streak.lastActiveDate === addDays(t, -1);
  return { current: alive ? s.streak.current : 0, activeToday, atRisk: alive && !activeToday && s.streak.current > 0, freezes: s.streakFreezes };
}

/** Hearts as they are NOW (refills already due included), and the time to the next one. */
export function heartsInfo(s: ProgressState, now = trustedNow()) {
  // v8: Plus and Pro never run out of hearts.
  if (s.planPerks?.unlimitedHearts) return { current: MAX_HEARTS, max: MAX_HEARTS, full: true, msToNext: 0, unlimited: true };
  const h = settleHearts(s.hearts, now);
  const full = h.current >= MAX_HEARTS;
  const msToNext = full ? 0 : Math.max(1000, HEART_REGEN_MS - (now - h.lastRegenAt));
  return { current: h.current, max: MAX_HEARTS, full, msToNext, unlimited: false };
}

// ───────────────────────── accuracy, time, topics ─────────────────────────

/** v7: scored answers so far (accuracy is meaningless before the first one). */
export const scoredAnswers = (s: ProgressState) => Object.values(s.lessons).reduce((a, lp) => a + lp.answered, 0);

export function overallAccuracy(s: ProgressState) {
  let c = 0;
  let a = 0;
  for (const lp of Object.values(s.lessons)) {
    c += lp.correct;
    a += lp.answered;
  }
  return a ? c / a : 0;
}

export const totalStudySeconds = (s: ProgressState) => Object.values(s.activity).reduce((a, d) => a + d.seconds, 0);
/** v11: a finished run with an analysis score of at least LAB_PASS. A lower score is only "tried". */
export const labPassed = (e: { completions: number; bestScore: number } | undefined) => !!e && e.completions > 0 && e.bestScore >= LAB_PASS;
export const experimentsCompleted = (s: ProgressState) => Object.values(s.experiments).filter(labPassed).length;

export interface TopicStat {
  lessonId: string;
  title: string;
  courseId: string;
  courseTitle: string;
  color: string;
  accuracy: number;
  answered: number;
  openMistakes: number;
  mastery: number;
  level: MasteryLevel;
  due?: string;
}

export function topicStats(s: ProgressState): TopicStat[] {
  const open = openMistakesByLesson(s);
  return ALL_LESSONS.filter((r) => (s.lessons[r.lesson.id]?.answered ?? 0) > 0).map((r) => {
    const lp = s.lessons[r.lesson.id];
    const mastery = masteryScore(s, r.lesson.id);
    return {
      lessonId: r.lesson.id,
      title: r.lesson.title,
      courseId: r.course.id,
      courseTitle: r.course.short,
      color: r.course.color,
      accuracy: lp.correct / lp.answered,
      answered: lp.answered,
      openMistakes: open[r.lesson.id] ?? 0,
      mastery,
      level: masteryLevel(mastery, lp.answered),
      due: s.reviews[r.lesson.id]?.due,
    };
  });
}

/**
 * Strong and weak never overlap: a strength needs 80% accuracy and no open mistakes, which is
 * exactly what keeps a topic out of weakestTopics. (Before v6, a student who had tried only one
 * topic could see it listed as both their strongest topic and one that needs review.)
 */
export function strongestTopics(s: ProgressState, n = 3) {
  return topicStats(s)
    .filter((t) => t.answered >= 3 && t.accuracy >= 0.8 && t.openMistakes === 0)
    .sort((a, b) => b.mastery - a.mastery || b.accuracy - a.accuracy)
    .slice(0, n);
}

export function weakestTopics(s: ProgressState, n = 3) {
  return topicStats(s)
    .filter((t) => t.openMistakes > 0 || t.accuracy < 0.8)
    .sort((a, b) => b.openMistakes - a.openMistakes || a.accuracy - b.accuracy)
    .slice(0, n);
}

/** v11: open mistakes that were not already put right on their second chance. */
export const currentMistakes = (s: ProgressState) => openMistakes(s).filter((m) => !m.recoveredAt || m.lastAt > m.recoveredAt);

export function openMistakes(s: ProgressState) {
  return Object.values(s.mistakes).filter((m) => !m.resolved && getLesson(m.lessonId));
}

function openMistakesByLesson(s: ProgressState) {
  const out: Record<string, number> = {};
  for (const m of openMistakes(s)) out[m.lessonId] = (out[m.lessonId] ?? 0) + 1;
  return out;
}

export function errorBreakdown(s: ProgressState): { cls: ErrorClass; count: number }[] {
  const out: Partial<Record<ErrorClass, number>> = {};
  for (const m of Object.values(s.mistakes)) out[m.errorClass ?? 'unclassified'] = (out[m.errorClass ?? 'unclassified'] ?? 0) + m.count;
  return (Object.entries(out) as [ErrorClass, number][]).map(([cls, count]) => ({ cls, count })).sort((a, b) => b.count - a.count);
}

// ───────────────────────── spaced review ─────────────────────────

export interface ReviewItem {
  lessonId: string;
  title: string;
  color: string;
  courseTitle: string;
  due: string;
  /** Negative = overdue by that many days, 0 = due today, positive = days until due. */
  inDays: number;
  stage: number;
  /** 0–1: how likely the topic is to have faded. See forgettingRisk. */
  risk: number;
}

/**
 * How likely a completed topic is to have been forgotten, from the student's own history:
 *   50% how far past its review date it is, relative to the interval it was given
 *   30% how the most recent answers went
 *   20% overall accuracy on the topic
 * Due topics are reviewed in this order, so the shakiest and most overdue come first.
 */
export function forgettingRisk(s: ProgressState, lessonId: string, today = dayKey()): number {
  const r = s.reviews[lessonId];
  const lp = s.lessons[lessonId];
  if (!r || !lp) return 0;
  const interval = REVIEW_INTERVALS[Math.min(r.stage, REVIEW_INTERVALS.length - 1)];
  const overdue = Math.max(0, daysBetween(r.due, today));
  const lateness = Math.min(1, overdue / Math.max(1, interval));
  const accuracy = lp.answered ? lp.correct / lp.answered : 0.5;
  const recentList = lp.recent ?? [];
  const recent = recentList.length ? recentList.slice(-6).reduce((a, v) => a + v, 0) / Math.min(6, recentList.length) : accuracy;
  return Math.round((0.5 * lateness + 0.3 * (1 - recent) + 0.2 * (1 - accuracy)) * 100) / 100;
}

export function reviewQueue(s: ProgressState, today = dayKey()) {
  const items: ReviewItem[] = [];
  for (const [lessonId, r] of Object.entries(s.reviews)) {
    const ref = getLesson(lessonId);
    if (!ref || (s.lessons[lessonId]?.completions ?? 0) === 0) continue;
    items.push({ lessonId, title: ref.lesson.title, color: ref.course.color, courseTitle: ref.course.short, due: r.due, inDays: daysBetween(today, r.due), stage: r.stage, risk: forgettingRisk(s, lessonId, today) });
  }
  items.sort((a, b) => a.inDays - b.inDays);
  const byRisk = (a: ReviewItem, b: ReviewItem) => b.risk - a.risk || a.inDays - b.inDays;
  return {
    overdue: items.filter((i) => i.inDays < 0),
    dueToday: items.filter((i) => i.inDays === 0),
    upcoming: items.filter((i) => i.inDays > 0).slice(0, 6),
    due: items.filter((i) => i.inDays <= 0).sort(byRisk),
  };
}

export function recentlyMastered(s: ProgressState, n = 4) {
  return topicStats(s)
    .filter((t) => t.level === 'mastered')
    .sort((a, b) => (s.lessons[b.lessonId]?.lastCompletedAt ?? '').localeCompare(s.lessons[a.lessonId]?.lastCompletedAt ?? ''))
    .slice(0, n);
}

// ───────────────────────── recommendations ─────────────────────────

export interface Recommendation {
  kind: 'review' | 'mistakes' | 'next' | 'simulation' | 'due' | 'explain';
  /** Translation key with {vars}. */
  title: string;
  reason: string;
  vars?: Record<string, string | number>;
  to: string;
  icon: string;
}

/** Laboratory experiment that best supports each lesson. Also used by lesson and formula pages. */
export const SIM_FOR_LESSON: Record<string, string> = Object.fromEntries(Object.entries(CORE_LAB).map(([id, x]) => [id, x.lab]));

/**
 * Personalised suggestions, built only from this student's stored performance:
 * overdue reviews → unresolved mistakes → weak topics (explanation, practice, experiment) → next lesson.
 */
export function recommendations(s: ProgressState, max = 4): Recommendation[] {
  const recs: Recommendation[] = [];
  const q = reviewQueue(s);
  if (q.due.length) {
    recs.push({ kind: 'due', title: 'Review {n} due topics', reason: 'Spaced review keeps what you learned from fading.', vars: { n: q.due.length }, to: '/practice/session?mode=review', icon: 'CalendarClock' });
  }
  const open = openMistakes(s);
  if (open.length >= 2) {
    recs.push({ kind: 'mistakes', title: 'Fix your mistakes', reason: '{n} questions you got wrong are waiting for a second try.', vars: { n: open.length }, to: '/practice/session?mode=mistakes', icon: 'RotateCcw' });
  }
  for (const t of weakestTopics(s, 2)) {
    // Repeated mistakes on a topic: go back to the explanation first.
    if (t.openMistakes >= 2) {
      recs.push({ kind: 'explain', title: 'Re-read: {topic}', reason: '{n} unresolved mistakes — the explanation is worth a second look.', vars: { topic: t.title, n: t.openMistakes }, to: `/lesson/${t.lessonId}`, icon: 'BookOpen' });
    }
    recs.push({
      kind: 'review',
      title: 'Practise: {topic}',
      reason: t.openMistakes ? '{n} unresolved mistakes · {acc}% accuracy' : 'Accuracy is {acc}% — a quick practice will lock it in.',
      vars: { topic: t.title, n: t.openMistakes, acc: Math.round(t.accuracy * 100) },
      to: `/practice/session?mode=lesson&lesson=${t.lessonId}`,
      icon: 'Target',
    });
    const sim = SIM_FOR_LESSON[t.lessonId];
    if (sim && !recs.some((r) => r.to === `/lab/${sim}`)) {
      recs.push({ kind: 'simulation', title: 'Experiment: see {topic} in action', reason: 'Changing the variables yourself often makes it click.', vars: { topic: t.title }, to: `/lab/${sim}`, icon: 'FlaskConical' });
    }
  }
  // Lessons the placement assessment flagged as gaps, until they are done.
  for (const id of s.diagnostic?.review ?? []) {
    const ref = getLesson(id);
    if (!ref || (s.lessons[id]?.completions ?? 0) > 0 || recs.some((r) => r.to === `/lesson/${id}`)) continue;
    recs.push({ kind: 'explain', title: '{topic}', reason: 'Your placement assessment showed a gap here.', vars: { topic: ref.lesson.title }, to: `/lesson/${id}`, icon: 'Compass' });
    break;
  }
  const nxt = nextLesson(s);
  // The next lesson may already be listed (for example as a placement gap): never list it twice.
  if (nxt && !recs.some((r) => r.to === `/lesson/${nxt.id}`)) {
    const ref = getLesson(nxt.id)!;
    recs.push({ kind: 'next', title: '{topic}', reason: 'Next up in {course}', vars: { topic: nxt.title, course: ref.course.title }, to: `/lesson/${nxt.id}`, icon: 'ArrowRight' });
  }
  return recs.slice(0, max);
}

// ───────────────────────── activity analytics ─────────────────────────

export function lastNDays(s: ProgressState, n: number) {
  const out: { key: string; xp: number; seconds: number; lessons: number; goalMet: boolean; correct: number; answered: number; experiments: number }[] = [];
  const t = dayKey();
  for (let i = n - 1; i >= 0; i--) {
    const key = addDays(t, -i);
    const d = s.activity[key];
    out.push({ key, xp: d?.xp ?? 0, seconds: d?.seconds ?? 0, lessons: d?.lessons ?? 0, goalMet: !!d?.goalMet, correct: d?.correct ?? 0, answered: d?.answered ?? 0, experiments: d?.experiments ?? 0 });
  }
  return out;
}

/** v11: this calendar week, Monday to Sunday (like the month calendar). Days still to come are marked. */
export function thisWeekDays(s: ProgressState) {
  const t = dayKey();
  const mondayOffset = (parseDayKey(t).getDay() + 6) % 7;
  const monday = addDays(t, -mondayOffset);
  return Array.from({ length: 7 }, (_, i) => {
    const key = addDays(monday, i);
    const d = s.activity[key];
    return { key, future: i > mondayOffset, xp: d?.xp ?? 0, seconds: d?.seconds ?? 0, lessons: d?.lessons ?? 0, goalMet: !!d?.goalMet, correct: d?.correct ?? 0, answered: d?.answered ?? 0, experiments: d?.experiments ?? 0 };
  });
}

/** Calendar cells for a month (Monday-first), with leading blanks. */
export function monthCalendar(s: ProgressState, monthOffset = 0) {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const daysIn = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7;
  const cells: ({ key: string; day: number; xp: number; goalMet: boolean; frozen: boolean; future: boolean } | null)[] = Array(lead).fill(null);
  const today = dayKey();
  let lessons = 0;
  let experiments = 0;
  let xp = 0;
  let active = 0;
  for (let d = 1; d <= daysIn; d++) {
    const key = dayKey(new Date(first.getFullYear(), first.getMonth(), d));
    const a = s.activity[key];
    cells.push({ key, day: d, xp: a?.xp ?? 0, goalMet: !!a?.goalMet, frozen: s.freezeUsedDates.includes(key), future: key > today });
    lessons += a?.lessons ?? 0;
    experiments += a?.experiments ?? 0;
    xp += a?.xp ?? 0;
    if (a && a.xp > 0) active++;
  }
  const elapsed = monthOffset < 0 ? daysIn : Math.min(daysIn, now.getDate());
  return { cells, label: first, lessons, experiments, xp, active, consistency: elapsed ? active / elapsed : 0 };
}

/** Accuracy per week for the last n weeks (oldest first). Weeks without answers are null. */
export function weeklyAccuracy(s: ProgressState, n = 8) {
  const out: { label: string; accuracy: number | null; answered: number }[] = [];
  const t = dayKey();
  const dow = (parseDayKey(t).getDay() + 6) % 7;
  const thisMonday = addDays(t, -dow);
  for (let w = n - 1; w >= 0; w--) {
    const start = addDays(thisMonday, -7 * w);
    let c = 0;
    let a = 0;
    for (let d = 0; d < 7; d++) {
      const day = s.activity[addDays(start, d)];
      c += day?.correct ?? 0;
      a += day?.answered ?? 0;
    }
    out.push({ label: start.slice(5), accuracy: a ? c / a : null, answered: a });
  }
  return out;
}

/** Things worth the student's attention right now — all derived from stored state. */
export function notifications(s: ProgressState) {
  const items: { key: string; text: string; vars?: Record<string, string | number>; to: string; icon: string }[] = [];
  const st = streakInfo(s);
  if (st.atRisk) items.push({ key: 'streak', text: 'Your {n}-day streak ends tonight unless you learn today.', vars: { n: st.current }, to: '/', icon: 'Flame' });
  const q = reviewQueue(s);
  if (q.due.length) items.push({ key: 'due', text: '{n} topics are due for review.', vars: { n: q.due.length }, to: '/practice', icon: 'CalendarClock' });
  const questsLeft = s.quests.items.filter((x) => !x.done).length;
  if (questsLeft) items.push({ key: 'quests', text: '{n} daily quests still open.', vars: { n: questsLeft }, to: '/', icon: 'ScrollText' });
  const h = heartsInfo(s);
  if (h.current === 0) items.push({ key: 'hearts', text: 'You are out of hearts — practice restores one.', to: '/practice', icon: 'Heart' });
  const open = openMistakes(s).length;
  if (open >= 3) items.push({ key: 'mistakes', text: '{n} mistakes are waiting to be fixed.', vars: { n: open }, to: '/practice/session?mode=mistakes', icon: 'RotateCcw' });
  return items;
}

export function recentLessons(s: ProgressState, n = 3) {
  return ALL_LESSONS.filter((r) => s.lessons[r.lesson.id]?.lastCompletedAt)
    .sort((a, b) => s.lessons[b.lesson.id].lastCompletedAt!.localeCompare(s.lessons[a.lesson.id].lastCompletedAt!))
    .slice(0, n);
}

// ───────────────────────── long-term stage ─────────────────────────

export interface StageInfo {
  index: number;
  title: string;
  note: string;
  /** Requirements of the next stage with the student's current numbers; empty at the top stage. */
  next: { label: string; have: number; need: number }[];
  nextTitle?: string;
}

/** What each long-term stage requirement counts. */
export const STAGE_LABELS = {
  lessons: 'Lessons completed',
  courses: 'Courses started',
  experiments: 'Experiments completed',
  solved: 'Problems solved',
  challenges: 'Unit challenges passed',
  projects: 'Projects completed',
  certificates: 'Learning certificates',
} as const;

/** Where the student stands on the long-term path, computed from stored progress only. */
export function learningStage(s: ProgressState): StageInfo {
  const have = {
    lessons: Object.values(s.lessons).filter((l) => l.completions > 0).length,
    courses: COURSES.filter((c) => c.units.some((u) => u.lessons.some((l) => (s.lessons[l.id]?.completions ?? 0) > 0))).length,
    experiments: experimentsCompleted(s),
    solved: s.solver.solved,
    challenges: Object.values(s.units).filter((u) => u.challengeDone).length,
    projects: Object.values(s.projects).filter((p) => p.completedAt).length,
    certificates: Object.keys(s.certificates).filter((id) => !id.startsWith('streak-')).length,
  };
  const LABELS = STAGE_LABELS;
  const keys = Object.keys(have) as (keyof typeof have)[];
  let index = 0;
  for (let i = 1; i < STAGES.length; i++) {
    if (keys.every((k) => have[k] >= STAGES[i][k])) index = i;
    else break;
  }
  const nextStage = STAGES[index + 1];
  return {
    index,
    title: STAGES[index].title,
    note: STAGES[index].note,
    nextTitle: nextStage?.title,
    next: nextStage ? keys.filter((k) => nextStage[k] > 0).map((k) => ({ label: LABELS[k], have: Math.min(have[k], nextStage[k]), need: nextStage[k] })) : [],
  };
}

/** Accuracy this week against last week, in percentage points (null until both weeks have answers). */
export function weeklyImprovement(s: ProgressState): { thisWeek: number | null; lastWeek: number | null; change: number | null } {
  const days = lastNDays(s, 14);
  const acc = (list: typeof days) => {
    const a = list.reduce((x, d) => x + d.answered, 0);
    return a >= 5 ? list.reduce((x, d) => x + d.correct, 0) / a : null;
  };
  const lastWeek = acc(days.slice(0, 7));
  const thisWeek = acc(days.slice(7));
  return { thisWeek, lastWeek, change: thisWeek !== null && lastWeek !== null ? Math.round((thisWeek - lastWeek) * 100) : null };
}
