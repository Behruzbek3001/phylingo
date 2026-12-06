import type { Lesson, ProgressState, Question, Unit } from '../types';
import { getLesson, getQuestion, questionStage } from '../data/curriculum';
import { shuffle } from '../utils/random';
import type { Step } from './LessonPlayer';

/**
 * Lesson flow: A. learn (overview → explanation → formulas → worked example → visual),
 * B. problems (interactive question → calculation → quiz), C. the lesson's mini-lab when it has one,
 * D. recap and what comes next.
 */
export function buildLessonSteps(lesson: Lesson): Step[] {
  const ref = getLesson(lesson.id);
  const questions = lesson.questions.map((question, i) => ({ question, i, stage: questionStage(lesson, i) }));
  const ordered = [
    ...questions.filter((q) => q.stage === 'try'),
    ...questions.filter((q) => q.stage === 'calculate'),
    ...questions.filter((q) => q.stage === 'quiz'),
  ];
  return [
    { kind: 'intro' as const, lesson, courseTitle: ref?.course.title ?? '', unitTitle: ref?.unit.title ?? '' },
    ...lesson.concepts.map((card, n) => ({ kind: 'concept' as const, card, n: n + 1, of: lesson.concepts.length })),
    { kind: 'formula' as const, formulas: lesson.formulas },
    ...(lesson.worked ? [{ kind: 'worked' as const, worked: lesson.worked }] : []),
    { kind: 'visual' as const, visual: lesson.visual },
    ...ordered.map((q) => ({ kind: 'question' as const, question: q.question, lessonId: lesson.id, stage: q.stage })),
    ...(lesson.miniLab ? [{ kind: 'minilab' as const, lab: lesson.miniLab, lessonId: lesson.id }] : []),
    { kind: 'review' as const, lesson },
  ];
}

const TYPED = new Set(['numeric', 'fill']);

/** v10: questions per level, roughly — a level is a three-to-four-minute sitting. */
export const LEVEL_SIZE = 5;

/**
 * v10: a lesson is played in short levels, like Duolingo. The questions, in lesson order (try it,
 * calculate, knowledge check), are split into near-equal groups of about five. Returns the question
 * indices of each level.
 */
export function lessonLevels(lesson: Lesson): number[][] {
  const order = lesson.questions.map((_, i) => ({ i, stage: questionStage(lesson, i) }));
  const ordered = [...order.filter((q) => q.stage === 'try'), ...order.filter((q) => q.stage === 'calculate'), ...order.filter((q) => q.stage === 'quiz')].map((q) => q.i);
  const n = Math.max(1, Math.min(6, Math.round(ordered.length / LEVEL_SIZE)));
  // Typed answers (calculations, fill-ins) come at the end of a level; quick tap answers first.
  const typed = (i: number) => (TYPED.has(lesson.questions[i].type) ? 1 : 0);
  const tidy = (level: number[]) => [...level].sort((a, b) => typed(a) - typed(b));
  if (n === 1) return [ordered];
  // v10: the tap-to-answer questions (build the formula, match units, pick the graph, tap the arrow)
  // are spread over the levels so that every level has some.
  const taps = ordered.filter((i, k) => k > 0 && lesson.questions[i].id.includes('-tap-'));
  const rest0 = ordered.filter((i) => !taps.includes(i));
  // Level 1 also carries the teaching cards, so it asks about half as many questions.
  const first = Math.max(2, Math.round(rest0.length / n / 2));
  const rest = rest0.slice(first);
  const out: number[][] = [rest0.slice(0, first)];
  for (let k = 0; k < n - 1; k++) out.push(rest.slice(Math.round((k * rest.length) / (n - 1)), Math.round(((k + 1) * rest.length) / (n - 1))));
  // One per level, starting with level 2 (level 1 already has its opening question and teaching).
  // They come early in their level (after level 1's opening question); typed answers stay last.
  taps.forEach((i, k) => {
    const level = (1 + k) % n;
    out[level].splice(level === 0 ? 1 : 0, 0, i);
  });
  // Level 1 keeps its opening "try it" question first, unless that is itself a typed answer.
  return out.map((level, k) => (k === 0 && !typed(level[0]) ? [level[0], ...tidy(level.slice(1))] : tidy(level)));
}
export const levelCount = (lesson: Lesson) => lessonLevels(lesson).length;

/**
 * v10: the steps of one level. Level 1 teaches (overview, ideas, formulas, worked example, picture)
 * and asks its first questions; the middle levels are questions only; the last level ends with the
 * lesson's mini-lab and the recap. With one level this is the whole lesson.
 */
export function buildLevelSteps(lesson: Lesson, level: number): Step[] {
  const levels = lessonLevels(lesson);
  if (levels.length === 1) return buildLessonSteps(lesson);
  const k = Math.min(Math.max(level, 1), levels.length) - 1;
  const all = buildLessonSteps(lesson);
  const learn = all.filter((x) => x.kind === 'intro' || x.kind === 'concept' || x.kind === 'formula' || x.kind === 'worked' || x.kind === 'visual');
  const end = all.filter((x) => x.kind === 'minilab' || x.kind === 'review');
  const qs = levels[k].map((i) => all.find((x) => x.kind === 'question' && x.question.id === lesson.questions[i].id)!).filter(Boolean);
  return [...(k === 0 ? learn : []), ...qs, ...(k === levels.length - 1 ? end : [])];
}

/** v10: about how long one level takes, in minutes (same pacing as the lesson estimate). */
export function levelMinutes(lesson: Lesson, level: number): number {
  const steps = buildLevelSteps(lesson, level);
  const q = steps.filter((x) => x.kind === 'question').length;
  const cards = steps.length - q;
  return Math.max(2, Math.round((cards * 40 + q * 50) / 60));
}

/** How many steps a lesson has (before any missed question is repeated), for honest progress figures. */
export const lessonStepCount = (lesson: Lesson) => 4 + lesson.concepts.length + (lesson.worked ? 1 : 0) + lesson.questions.length + (lesson.miniLab ? 1 : 0);

/** v10: steps done and total for a saved place, counting "Second chance" steps that were added. */
export function resumeProgress(lesson: Lesson, resume: { stepIndex: number; requeue: string[]; total?: number }) {
  const total = Math.max(resume.total ?? lessonStepCount(lesson) + resume.requeue.length, 1);
  const done = Math.min(resume.stepIndex, total - 1);
  return { done, total, pct: done / total };
}

/**
 * v10: where a student is in a lesson played in levels: the level to play next, how many there are,
 * and the share of the whole lesson done (finished levels plus the saved place in the current one).
 */
export function lessonLevelProgress(lesson: Lesson, lp: { completions: number; levelsDone?: number; resume?: { stepIndex: number; requeue: string[]; total?: number; level?: number } } | undefined) {
  const levels = levelCount(lesson);
  if (!lp) return { level: 1, levels, pct: 0 };
  if (lp.completions > 0) return { level: levels, levels, pct: 1 };
  const done = Math.min(lp.levelsDone ?? 0, levels);
  const r = lp.resume;
  if (r && !r.level) return { level: done + 1, levels, pct: resumeProgress(lesson, r).pct };
  const level = r?.level ?? Math.min(done + 1, levels);
  const inLevel = r ? resumeProgress(lesson, r).pct : 0;
  return { level, levels, pct: Math.min(1, (level - 1 + inLevel) / levels) };
}

const asStep = (question: Question, lessonId: string, stage: 'review' | 'challenge'): Step => ({ kind: 'question', question, lessonId, stage });

/** Unit review: two questions from every lesson in the unit, favouring ones the student got wrong. */
export function buildUnitReview(unit: Unit, s: ProgressState): Step[] {
  const steps: Step[] = [];
  for (const lesson of unit.lessons) {
    const ranked = shuffle(lesson.questions).sort((a, b) => Number(!!s.mistakes[b.id] && !s.mistakes[b.id].resolved) - Number(!!s.mistakes[a.id] && !s.mistakes[a.id].resolved));
    for (const q of ranked.slice(0, 2)) steps.push(asStep(q, lesson.id, 'review'));
  }
  return shuffle(steps).slice(0, 8);
}

/**
 * Unit challenge: v9 — only the unit's own challenge questions, never one from a lesson, so the
 * challenge is a fresh test of the whole unit. They mix calculations, practical (measurement and
 * apparatus) problems, method ordering and error spotting. One attempt each.
 */
export function buildUnitChallenge(unit: Unit): Step[] {
  const all = shuffle(unit.challenge ?? []);
  // The method questions (ordering, error spotting) and at least one practical stay in.
  const must: Question[] = all.filter((q) => q.type === 'order' || q.type === 'spot').slice(0, 2);
  const practical = all.find((q) => q.practical && !must.includes(q));
  const rest = all.filter((q) => !must.includes(q) && q !== practical);
  const picked = shuffle([...must, ...(practical ? [practical] : []), ...rest].slice(0, 10));
  return picked.map((q) => asStep(q, getQuestion(q.id)?.lessonId ?? unit.lessons[0].id, 'challenge'));
}
