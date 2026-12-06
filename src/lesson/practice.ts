import type { Course, ProgressState, Question } from '../types';
import { ALL_LESSONS, courseLessons, getLesson, getQuestion, questionDifficulty } from '../data/curriculum';
import { CERTIFICATES } from '../state/config';
import { hashString, mulberry32 } from '../utils/random';
import { lessonStatus, isDone, openMistakes, reviewQueue } from '../state/selectors';
import { masteryScore } from '../state/mastery';
import { shuffle } from '../utils/random';
import type { Step } from './LessonPlayer';

export type PracticeMode = 'quick' | 'mistakes' | 'lesson' | 'calc' | 'review' | 'auto';

/** v10: mistakes are practised in small batches, like Duolingo, never all at once. */
export const MISTAKE_BATCH = 5;

/**
 * v10: the one "Start review" button picks for the student: lessons due for review first, then a
 * small batch of open mistakes, then a mix weighted to weak topics.
 */
export function resolveAutoMode(s: ProgressState): Exclude<PracticeMode, 'auto' | 'lesson'> {
  if (reviewQueue(s).due.length) return 'review';
  if (openMistakes(s).length) return 'mistakes';
  return 'quick';
}

export const PRACTICE_MODES: Record<PracticeMode, { title: string; description: string }> = {
  quick: { title: 'Smart practice', description: 'A mix from lessons you have finished, weighted towards your weaker topics.' },
  mistakes: { title: 'Mistakes review', description: 'Retry the questions you got wrong. Answer correctly to clear them.' },
  calc: { title: 'Calculation drill', description: 'Numerical problems only — sharpen your formula skills.' },
  review: { title: 'Scheduled review', description: 'Topics that are due today under your spaced-repetition schedule.' },
  auto: { title: 'Review', description: 'Picked for you: what is due, then your mistakes, then weak topics.' },
  lesson: { title: 'Topic practice', description: 'Every question from a single lesson, shuffled.' },
};

interface Pick {
  question: Question;
  lessonId: string;
}

function weightedSample(items: { item: Pick; w: number }[], n: number): Pick[] {
  const pool = [...items];
  const out: Pick[] = [];
  while (out.length < n && pool.length) {
    const total = pool.reduce((a, p) => a + p.w, 0);
    let r = Math.random() * total;
    const idx = pool.findIndex((p) => (r -= p.w) <= 0);
    out.push(pool.splice(idx === -1 ? pool.length - 1 : idx, 1)[0].item);
  }
  return out;
}

/** Builds a practice session from the student's own history. Empty if nothing is eligible yet. */
export function buildPractice(s: ProgressState, mode: PracticeMode, lessonId?: string, size = 6): Step[] {
  if (mode === 'auto') mode = resolveAutoMode(s);
  let picks: Pick[] = [];
  const finished = ALL_LESSONS.filter((r) => isDone(lessonStatus(s, r.lesson.id)));

  if (mode === 'mistakes') {
    // The oldest mistakes first, five at a time.
    picks = [...openMistakes(s)]
      .sort((a, b) => String(a.firstAt ?? '').localeCompare(String(b.firstAt ?? '')))
      .slice(0, MISTAKE_BATCH)
      .map((m) => ({ question: getQuestion(m.questionId)?.question as Question, lessonId: m.lessonId }))
      .filter((p) => p.question);
  } else if (mode === 'lesson' && lessonId) {
    const ref = getLesson(lessonId);
    if (ref) {
      // Easier questions first, so a struggling student rebuilds confidence before the calculation.
      picks = shuffle(ref.lesson.questions)
        .sort((a, b) => questionDifficulty(a, lessonId) - questionDifficulty(b, lessonId))
        .map((question) => ({ question, lessonId }));
    }
  } else if (mode === 'review') {
    // Up to three questions from each due lesson, most overdue first.
    const due = reviewQueue(s).due.slice(0, 4);
    for (const item of due) {
      const ref = getLesson(item.lessonId);
      if (!ref) continue;
      const ranked = shuffle(ref.lesson.questions).sort((a, b) => Number(!!s.mistakes[b.id] && !s.mistakes[b.id].resolved) - Number(!!s.mistakes[a.id] && !s.mistakes[a.id].resolved));
      for (const q of ranked.slice(0, due.length > 2 ? 2 : 3)) picks.push({ question: q, lessonId: item.lessonId });
    }
    // Interleave the topics instead of asking them in blocks: mixed retrieval is remembered better.
    picks = shuffle(picks);
  } else {
    const items = finished.flatMap((r) => {
      const mastery = masteryScore(s, r.lesson.id) / 100;
      return r.lesson.questions
        .filter((q) => mode !== 'calc' || q.type === 'numeric' || q.type === 'fill')
        .map((question) => {
          const m = s.mistakes[question.id];
          // Adaptive weighting: low-mastery topics and unresolved mistakes come up more often.
          // The student's difficulty preference tilts the mix; it never removes a question type.
          const d = questionDifficulty(question, r.lesson.id);
          const tilt = s.profile.difficulty === 'gentle' ? (d === 1 ? 1.6 : d === 3 ? 0.6 : 1) : s.profile.difficulty === 'challenging' ? (d === 3 ? 1.6 : d === 1 ? 0.6 : 1) : 1;
          const w = (1 + 2 * (1 - mastery) + (m && !m.resolved ? 3 : 0)) * tilt;
          return { item: { question, lessonId: r.lesson.id }, w };
        });
    });
    picks = weightedSample(items, size);
  }
  return picks.map((p) => ({ kind: 'question' as const, question: p.question, lessonId: p.lessonId, stage: 'practice' as const }));
}

// ───────────────────────── v3 sessions ─────────────────────────

const asSteps = (picks: Pick[], stage: 'practice' | 'challenge'): Step[] => picks.map((p) => ({ kind: 'question' as const, question: p.question, lessonId: p.lessonId, stage }));

/** Lessons the student can reasonably be asked about: finished ones, or the opening lessons for a newcomer. */
function knownLessons(s: ProgressState) {
  const finished = ALL_LESSONS.filter((r) => isDone(lessonStatus(s, r.lesson.id)));
  return finished.length >= 2 ? finished : ALL_LESSONS.filter((r) => r.course.id === 'foundations').slice(0, 3);
}

/**
 * The daily challenge: one concept question, one calculation, one graph or visual question and one
 * applied "method" question. It is fixed for the day (the date seeds the choice), so everyone who
 * has reached the same lessons gets the same four.
 */
export function buildDailyChallenge(s: ProgressState, date: string): Step[] {
  const rand = mulberry32(hashString(`daily:${date}`));
  const pool = knownLessons(s).flatMap((r) => r.lesson.questions.map((question) => ({ question, lessonId: r.lesson.id })));
  const all = ALL_LESSONS.flatMap((r) => r.lesson.questions.map((question) => ({ question, lessonId: r.lesson.id })));
  const kinds: ((q: Question) => boolean)[] = [
    (q) => q.type === 'mcq' || q.type === 'truefalse',
    (q) => q.type === 'numeric' || q.type === 'fill',
    (q) => q.type === 'graph' || q.type === 'match',
    (q) => q.type === 'formula' || q.type === 'order' || q.type === 'spot' || q.type === 'mcq',
  ];
  const picks: Pick[] = [];
  for (const test of kinds) {
    const fresh = (list: Pick[]) => shuffle(list.filter((p) => test(p.question) && !picks.some((x) => x.question.id === p.question.id)), rand);
    const choice = fresh(pool)[0] ?? fresh(all)[0];
    if (choice) picks.push(choice);
  }
  return asSteps(picks, 'challenge');
}

/** The weekly mixed challenge: ten questions drawn evenly from at least three courses. */
export function buildWeeklyMixed(s: ProgressState, week: string): Step[] {
  const rand = mulberry32(hashString(`mixed:${week}`));
  const known = knownLessons(s);
  const byCourse = new Map<string, Pick[]>();
  const add = (list: typeof ALL_LESSONS) => {
    for (const r of list) {
      const arr = byCourse.get(r.course.id) ?? [];
      for (const question of r.lesson.questions) arr.push({ question, lessonId: r.lesson.id });
      byCourse.set(r.course.id, arr);
    }
  };
  add(known);
  // A student who has only met one or two courses still gets a mixed set: the opening lesson of others is added.
  for (const r of ALL_LESSONS) if (byCourse.size < 3 && r.indexInCourse === 0 && !byCourse.has(r.course.id)) add([r]);
  const queues = [...byCourse.values()].map((list) => shuffle(list, rand));
  const picks: Pick[] = [];
  for (let i = 0; picks.length < 10 && queues.some((q) => q.length); i++) {
    const next = queues[i % queues.length].shift();
    if (next) picks.push(next);
  }
  return asSteps(shuffle(picks, rand), 'challenge');
}

/** A course's final assessment: questions from every unit, weighted towards calculations and method. */
export function buildCourseFinal(course: Course, attempt: number): Step[] {
  const rand = mulberry32(hashString(`final:${course.id}:${attempt}`));
  const weight = (q: Question) => (q.type === 'numeric' ? 3 : q.type === 'graph' || q.type === 'fill' || q.type === 'formula' ? 2 : 1);
  const lessons = courseLessons(course);
  const perLesson = Math.max(1, Math.ceil(CERTIFICATES.finalQuestions / lessons.length));
  const picks: Pick[] = [];
  for (const lesson of lessons) {
    const ranked = shuffle(lesson.questions, rand).sort((a, b) => weight(b) - weight(a));
    for (const question of ranked.slice(0, perLesson)) picks.push({ question, lessonId: lesson.id });
  }
  const chosen = shuffle(picks, rand).slice(0, CERTIFICATES.finalQuestions);
  const extras = shuffle(course.units.flatMap((u) => u.challenge ?? []), rand)
    .slice(0, 2)
    .map((question) => ({ question, lessonId: getQuestion(question.id)?.lessonId ?? lessons[0].id }));
  return asSteps([...chosen.slice(0, CERTIFICATES.finalQuestions - extras.length), ...extras], 'challenge');
}

/** Quick-fire questions for a battle: only types that can be answered with one tap. */
/** Lessons a battle may draw from: finished ones for mixed topics, any lesson the learner can open for one course. */
function battleLessons(s: ProgressState, courseId: string | 'mixed') {
  if (courseId === 'mixed') return knownLessons(s);
  return ALL_LESSONS.filter((r) => r.course.id === courseId && lessonStatus(s, r.lesson.id) !== 'locked');
}
const quick = (q: Question) => q.type === 'mcq' || q.type === 'truefalse' || q.type === 'formula';

/** How many quick questions a battle on this topic can use. */
export const battlePoolSize = (s: ProgressState, courseId: string | 'mixed') => battleLessons(s, courseId).reduce((a, r) => a + r.lesson.questions.filter(quick).length, 0);

export function buildBattle(s: ProgressState, courseId: string | 'mixed', seed: number, length = 5): { question: Question; lessonId: string }[] {
  const rand = mulberry32(seed);
  const pool = battleLessons(s, courseId).flatMap((r) => r.lesson.questions.filter(quick).map((question) => ({ question, lessonId: r.lesson.id })));
  return shuffle(pool, rand).slice(0, length);
}
