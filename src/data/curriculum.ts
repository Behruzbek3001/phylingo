import type { Course, Lesson, Question, QuestionStage, Unit } from '../types';
import { foundations } from './courses/foundations';
import { mechanics } from './courses/mechanics';
import { statics } from './courses/statics';
import { waves } from './courses/waves';
import { electricity } from './courses/electricity';
import { advanced } from './courses/advanced';
import { advancedSpaceNuclear, advancedThermal, staticsFluids, wavesOscillationsLight } from './courses/extra';
import { aerospace } from './courses/aerospace';
import { foundationsNumbers, mechanicsTwoD, wavesOptics } from './courses/extra3a';
import { advancedFrontiers, electricityFields } from './courses/extra3b';
import { LESSON_EXTRAS, UNIT_CHALLENGE_EXTRAS } from './lessonExtras';
import { STRUCTURE } from './structure';
import { V4_CHALLENGES, V4_LESSONS } from './courses/v4';
import { V8_BANKS, NEW_V8_LESSONS, V8_CHALLENGES } from './courses/v8';
import { V9_CHALLENGES } from './courses/v9';
import { tapQuestions } from './tapQuestions';

/** v8: hand-written question banks that bring lessons to 25+ questions, keyed by lesson. */
const V8_BY_LESSON = new Map<string, Question[]>();
for (const b of V8_BANKS) V8_BY_LESSON.set(b.lessonId, [...(V8_BY_LESSON.get(b.lessonId) ?? []), ...b.questions]);

// v4: courses are assembled from the 200-lesson map in structure.ts. Lesson objects come from the
// v1–v3 course files (ids unchanged) and from courses/v4. A lesson whose id is in the map but has no
// content yet is skipped, and a unit with no lessons is dropped; tests require all 200.
const SOURCE_COURSES: Course[] = [foundations, mechanics, statics, waves, electricity, advanced, aerospace];
const SOURCE_UNITS: Unit[] = [...SOURCE_COURSES.flatMap((c) => c.units), foundationsNumbers, mechanicsTwoD, staticsFluids, wavesOscillationsLight, wavesOptics, electricityFields, advancedThermal, advancedSpaceNuclear, advancedFrontiers];
const LESSON_POOL = new Map<string, Lesson>();
for (const u of SOURCE_UNITS) for (const l of u.lessons) LESSON_POOL.set(l.id, l);
for (const l of V4_LESSONS) LESSON_POOL.set(l.id, l);
for (const n of NEW_V8_LESSONS) LESSON_POOL.set(n.lesson.id, n.lesson);

export const COURSES: Course[] = STRUCTURE.map((spec) => {
  const meta = SOURCE_COURSES.find((c) => c.id === spec.id)!;
  return {
    ...meta,
    title: spec.title,
    description: spec.description,
    units: spec.units
      .map((u) => ({ id: u.id, title: u.title, description: u.description, lessons: u.lessons.map((id) => LESSON_POOL.get(id)).filter((l): l is Lesson => !!l) }))
      .filter((u) => u.lessons.length > 0),
  };
});

/** Default difficulty band of a course: 1 beginner, 2 intermediate, 3 advanced, 4 challenge. */
const COURSE_LEVEL: Record<string, 1 | 2 | 3 | 4> = { foundations: 1, mechanics: 2, statics: 2, waves: 2, electricity: 2, advanced: 3, aerospace: 3 };
export const LEVEL_NAMES = ['Beginner', 'Intermediate', 'Advanced', 'Challenge'] as const;

/** Which lesson a challenge-only question belongs to, for mistake tracking and topic mastery. */
export const CHALLENGE_LESSON: Record<string, string> = {
  'ch-f1-order': 'f-intro', 'ch-f2-spot': 'f-si', 'ch-m1-order': 'm-acceleration', 'ch-m1-spot': 'm-acceleration', 'ch-m2-spot': 'm-newton',
  'ch-m3-order': 'm-energy', 'ch-s1-order': 's-equilibrium', 'ch-s2-spot': 's-com', 'ch-s3-spot': 's-pressure', 'ch-w1-spot': 'w-frequency',
  'ch-w2-order': 'w-sound', 'ch-w3-spot': 'w-refraction', 'ch-e1-order': 'e-current', 'ch-e2-spot': 'e-circuits', 'ch-a1-spot': 'a-gravitation',
  'ch-a2-order': 'a-thermo', 'ch-a3-spot': 'a-modern', 'ch-a4-spot': 'a-gas', 'ch-a5-order': 'a-nuclear',
  'ch-f3-spot': 'f-notation', 'ch-m4-order': 'm-projectile', 'ch-w4-spot': 'w-lenses', 'ch-e3-spot': 'e-capacitors', 'ch-a6-order': 'a-engines',
  'ch-x1-spot': 'x-deltav', 'ch-x2-order': 'x-escape', 'ch-x3-spot': 'x-lift',
};

export interface LessonRef {
  lesson: Lesson;
  unit: Unit;
  course: Course;
  /** Index within its course (0-based, across units). */
  indexInCourse: number;
  /** Global order across the whole curriculum. */
  globalIndex: number;
}

export interface UnitRef {
  unit: Unit;
  course: Course;
  index: number;
}

const lessonIndex = new Map<string, LessonRef>();
const unitIndex = new Map<string, UnitRef>();
const questionIndex = new Map<string, { question: Question; lessonId: string }>();
export const ALL_LESSONS: LessonRef[] = [];

/** Bold **terms** in the concept cards double as the lesson's key vocabulary. */
export function keyTerms(lesson: Lesson): string[] {
  const seen = new Set<string>();
  for (const c of lesson.concepts) for (const m of c.body.matchAll(/\*\*([^*]+)\*\*/g)) seen.add(m[1].replace(/[.,:;]$/, ''));
  return [...seen].slice(0, 8);
}

/**
 * Every unit-challenge question is anchored to a lesson, and goes to whichever unit holds that
 * lesson now (units were regrouped in v4).
 */
for (const c of [...V4_CHALLENGES, ...V8_CHALLENGES, ...V9_CHALLENGES]) CHALLENGE_LESSON[c.question.id] = c.lessonId;
const CHALLENGE_POOL: Question[] = [...Object.values(UNIT_CHALLENGE_EXTRAS).flat(), ...V4_CHALLENGES.map((c) => c.question), ...V8_CHALLENGES.map((c) => c.question), ...V9_CHALLENGES.map((c) => c.question)];

{
  let g = 0;
  for (const course of COURSES) {
    let i = 0;
    course.units.forEach((unit, ui) => {
      const ids = new Set(unit.lessons.map((l) => l.id));
      unit.challenge = CHALLENGE_POOL.filter((q) => ids.has(CHALLENGE_LESSON[q.id]));
      unitIndex.set(unit.id, { unit, course, index: ui });
      for (const lesson of unit.lessons) {
        const bank = V8_BY_LESSON.get(lesson.id);
        if (bank && !lesson.questions.some((q) => q.id === bank[0].id)) lesson.questions.push(...bank);
        // v10: tap-to-answer questions made from the lesson's own formulas (build the formula, match the units).
        if (!lesson.questions.some((q) => q.id.includes('-tap-'))) lesson.questions.push(...tapQuestions(lesson));
        const extra = LESSON_EXTRAS[lesson.id];
        // v1/v2 lessons keep these in lessonExtras.ts; v3 lessons carry them inline.
        lesson.objectives = lesson.objectives ?? extra?.objectives ?? [];
        lesson.realWorld = lesson.realWorld ?? extra?.realWorld;
        lesson.level = lesson.level ?? COURSE_LEVEL[course.id] ?? 2;
        // Rough reading + answering time: ~40 s per teaching step, ~50 s per question.
        lesson.minutes = Math.max(4, Math.round(((lesson.concepts.length + 3) * 40 + lesson.questions.length * 50) / 60));
        lesson.definitions = keyTerms(lesson).map((term) => ({ term, meaning: '' }));
        const ref = { lesson, unit, course, indexInCourse: i++, globalIndex: g++ };
        lessonIndex.set(lesson.id, ref);
        ALL_LESSONS.push(ref);
        for (const q of lesson.questions) questionIndex.set(q.id, { question: q, lessonId: lesson.id });
      }
      for (const q of unit.challenge) questionIndex.set(q.id, { question: q, lessonId: CHALLENGE_LESSON[q.id] });
    });
  }
}

export const getLesson = (id: string) => lessonIndex.get(id);
export const getUnit = (id: string) => unitIndex.get(id);
export const getQuestion = (id: string) => questionIndex.get(id);
export const getCourse = (id: string) => COURSES.find((c) => c.id === id);
export const courseLessons = (course: Course) => course.units.flatMap((u) => u.lessons);

/** Previous lesson within the same course (lessons unlock sequentially inside a course). */
export function previousLessonInCourse(id: string): Lesson | undefined {
  const ref = lessonIndex.get(id);
  if (!ref || ref.indexInCourse === 0) return undefined;
  return courseLessons(ref.course)[ref.indexInCourse - 1];
}

/** Labels each question with its role in the lesson flow. */
export function questionStage(lesson: Lesson, index: number): QuestionStage {
  if (index === 0) return 'try';
  const firstCalc = lesson.questions.findIndex((q, i) => i > 0 && (q.type === 'numeric' || q.type === 'fill'));
  return index === firstCalc ? 'calculate' : 'quiz';
}

/** Difficulty 1–3: explicit value, else derived from the question's form and its course. */
export function questionDifficulty(q: Question, lessonId: string): 1 | 2 | 3 {
  if (q.difficulty) return q.difficulty;
  const hard = lessonIndex.get(lessonId)?.course.id === 'advanced';
  const base = q.type === 'numeric' || q.type === 'spot' ? 2 : q.type === 'truefalse' || q.type === 'match' ? 1 : q.type === 'order' || q.type === 'graph' ? 2 : 1;
  return Math.min(3, base + (hard ? 1 : 0)) as 1 | 2 | 3;
}

export const TOTAL_LESSONS = ALL_LESSONS.length;
export const ALL_UNITS: UnitRef[] = [...unitIndex.values()];
