import type { DiagnosticResult, Question } from '../types';
import { COURSES, courseLessons, getLesson } from './curriculum';

/**
 * Placement assessment. It is adaptive: every student answers one core question in each of six
 * skill areas, then a harder question where the core one was right, or an easier one where it was
 * wrong — 12 questions in all. It never costs hearts and locks nothing.
 */
export type SkillArea = 'concepts' | 'math' | 'formulas' | 'units' | 'graphs' | 'solving';
export const SKILL_AREAS: SkillArea[] = ['concepts', 'math', 'formulas', 'units', 'graphs', 'solving'];
export const SKILL_LABEL: Record<SkillArea, string> = {
  concepts: 'Physics concepts',
  math: 'Mathematical foundations',
  formulas: 'Applying formulas',
  units: 'Units and conversions',
  graphs: 'Reading motion graphs',
  solving: 'Problem solving',
};

export interface PlacementItem {
  area: SkillArea;
  tier: 'core' | 'easier' | 'harder';
  /** The first option is the correct one; the screen shuffles them. */
  question: Question;
}

const mcq = (id: string, prompt: string, options: string[], explanation: string): Question => ({ id, type: 'mcq', prompt, options, answer: 0, explanation, hint: '' });

export const PLACEMENT_BANK: PlacementItem[] = [
  { area: 'concepts', tier: 'core', question: mcq('pl-con-1', 'A book rests on a table. What can you say about the forces acting on it?', ['They are balanced: the resultant force is zero', 'Only gravity acts on it', 'No forces act on it', 'The upward force is larger than its weight'], 'The book is not accelerating, so the table’s upward push exactly balances the book’s weight.') },
  { area: 'concepts', tier: 'easier', question: mcq('pl-con-0', 'Which of these is a complete physical measurement?', ['12.5 m/s', '12.5', 'metres per second', 'fast'], 'A measurement needs both a number and a unit.') },
  { area: 'concepts', tier: 'harder', question: mcq('pl-con-2', 'A ball is thrown straight up. At the very top of its flight, its acceleration is…', ['9.8 m/s² downwards', 'Zero', '9.8 m/s² upwards', 'Different for heavy and light balls'], 'Gravity acts on the ball all the time. Its velocity is zero for an instant at the top, but its acceleration is still 9.8 m/s² downwards.') },

  { area: 'math', tier: 'core', question: mcq('pl-math-1', 'Solve for x:  3x + 4 = 19', ['x = 5', 'x = 7.67', 'x = 15', 'x = 45'], 'Subtract 4 from both sides to get 3x = 15, then divide by 3.') },
  { area: 'math', tier: 'easier', question: mcq('pl-math-0', 'What is 20% of 150?', ['30', '3', '75', '130'], '20% means 20 hundredths: 0.20 × 150 = 30.') },
  { area: 'math', tier: 'harder', question: mcq('pl-math-2', 'A quantity y is given by y = k / x². If x is doubled, y becomes…', ['One quarter as large', 'Half as large', 'Twice as large', 'Four times larger'], 'x² becomes four times larger, and y is divided by it, so y falls to one quarter.') },

  { area: 'formulas', tier: 'core', question: mcq('pl-form-1', 'A resultant force of 20 N acts on a 4 kg mass. What is its acceleration?', ['5 m/s²', '80 m/s²', '0.2 m/s²', '24 m/s²'], 'a = F / m = 20 / 4 = 5 m/s².') },
  { area: 'formulas', tier: 'easier', question: mcq('pl-form-0', 'A runner covers 100 m in 20 s. What is the average speed?', ['5 m/s', '2000 m/s', '0.2 m/s', '120 m/s'], 'Speed = distance ÷ time = 100 / 20 = 5 m/s.') },
  { area: 'formulas', tier: 'harder', question: mcq('pl-form-2', 'A 2 kg ball moves at 3 m/s. What is its kinetic energy?', ['9 J', '6 J', '18 J', '3 J'], 'KE = ½mv² = ½ × 2 × 3² = 9 J.') },

  { area: 'units', tier: 'core', question: mcq('pl-unit-1', 'How many metres are there in 3.2 km?', ['3200 m', '320 m', '0.0032 m', '32 000 m'], 'Kilo means 1000, so 3.2 km = 3.2 × 1000 = 3200 m.') },
  { area: 'units', tier: 'easier', question: mcq('pl-unit-0', 'Which unit is used to measure mass?', ['kilogram', 'newton', 'metre', 'second'], 'The kilogram is the SI unit of mass. The newton measures force.') },
  { area: 'units', tier: 'harder', question: mcq('pl-unit-2', 'A car travels at 72 km/h. What is this speed in m/s?', ['20 m/s', '259.2 m/s', '7.2 m/s', '1200 m/s'], '72 km/h = 72 000 m in 3600 s = 20 m/s. Divide km/h by 3.6.') },

  {
    area: 'graphs',
    tier: 'core',
    question: { id: 'pl-graph-1', type: 'graph', prompt: 'This graph shows the distance travelled by a cyclist. What is the cyclist’s speed?', graph: { xLabel: 'time (s)', yLabel: 'distance (m)', series: [{ points: [[0, 0], [8, 40]] }], xMax: 8, yMax: 40 }, options: ['5 m/s', '320 m/s', '0.2 m/s', '40 m/s'], answer: 0, explanation: 'Speed is the slope of a distance–time graph: 40 m ÷ 8 s = 5 m/s.', hint: '' },
  },
  { area: 'graphs', tier: 'easier', question: mcq('pl-graph-0', 'On a distance–time graph, a horizontal line means the object is…', ['Not moving', 'Moving at constant speed', 'Speeding up', 'Slowing down'], 'The distance is not changing as time passes, so the object is at rest.') },
  {
    area: 'graphs',
    tier: 'harder',
    question: { id: 'pl-graph-2', type: 'graph', prompt: 'This graph shows the velocity of a car starting from rest. How far does it travel in the 6 s shown?', graph: { xLabel: 'time (s)', yLabel: 'velocity (m/s)', series: [{ points: [[0, 0], [6, 12]] }], xMax: 6, yMax: 12 }, options: ['36 m', '72 m', '2 m', '12 m'], answer: 0, explanation: 'Distance is the area under a velocity–time graph: a triangle of ½ × 6 × 12 = 36 m.', hint: '' },
  },

  { area: 'solving', tier: 'core', question: mcq('pl-solve-1', 'A car speeds up from 10 m/s to 30 m/s in 5 s. What is its acceleration?', ['4 m/s²', '6 m/s²', '20 m/s²', '100 m/s²'], 'a = (v − u) / t = (30 − 10) / 5 = 4 m/s².') },
  { area: 'solving', tier: 'easier', question: mcq('pl-solve-0', 'A cyclist rides at a steady 6 m/s for 30 s. How far does the cyclist travel?', ['180 m', '5 m', '36 m', '0.2 m'], 'Distance = speed × time = 6 × 30 = 180 m.') },
  { area: 'solving', tier: 'harder', question: mcq('pl-solve-2', 'A stone is dropped from rest and falls for 2 s (take g = 10 m/s²). How far does it fall?', ['20 m', '40 m', '10 m', '5 m'], 's = ½gt² = ½ × 10 × 2² = 20 m.') },
];

export const placementItem = (area: SkillArea, tier: PlacementItem['tier']) => PLACEMENT_BANK.find((p) => p.area === area && p.tier === tier)!;

/** The follow-up question for an area, chosen from how the core question went. */
export const followUp = (area: SkillArea, coreCorrect: boolean) => placementItem(area, coreCorrect ? 'harder' : 'easier');

/** 3 = core and harder right, 2 = core only, 1 = easier only, 0 = neither. */
export type AreaScore = 0 | 1 | 2 | 3;
export const areaScore = (coreCorrect: boolean, followCorrect: boolean): AreaScore => (coreCorrect ? (followCorrect ? 3 : 2) : followCorrect ? 1 : 0);

export const PLACEMENT_LEVELS = [
  { id: 1, label: 'Foundation', note: 'Start from the beginning: quantities, units and measurement.', lessonId: 'f-intro' },
  { id: 2, label: 'Elementary', note: 'You know the basics. Start with motion.', lessonId: 'm-displacement' },
  { id: 3, label: 'Intermediate', note: 'You handle motion and formulas well. Start with forces.', lessonId: 'm-newton' },
  { id: 4, label: 'Advanced', note: 'Strong across the board. Every course is open to you.', lessonId: 's-equilibrium' },
] as const;

/** A lesson that repairs each weak skill area. */
const REPAIR: Record<SkillArea, string[]> = {
  concepts: ['f-intro', 'm-newton'],
  math: ['f-notation'],
  formulas: ['m-acceleration'],
  units: ['f-si', 'f-dimensions'],
  graphs: ['m-graphs'],
  solving: ['m-acceleration'],
};

const lessonsBefore = (lessonId: string): string[] => {
  const ref = getLesson(lessonId);
  if (!ref) return [];
  return courseLessons(ref.course)
    .slice(0, ref.indexInCourse + 1)
    .map((l) => l.id);
};
const firstLessons = (courseIds: string[]) => COURSES.filter((c) => courseIds.includes(c.id)).map((c) => c.units[0].lessons[0].id);

/**
 * Turns the answers into a starting point. Lessons before the starting point are unlocked rather
 * than marked complete: the student may skip them, and may still go back and do them.
 */
export function placement(areas: Record<SkillArea, AreaScore>, interests: string[] = [], now = Date.now()): DiagnosticResult {
  const total = SKILL_AREAS.reduce((a, k) => a + areas[k], 0);
  const level = total >= 15 ? 4 : total >= 11 ? 3 : total >= 6 ? 2 : 1;
  const start = PLACEMENT_LEVELS[level - 1].lessonId;

  const unlocked = new Set<string>(lessonsBefore(start));
  if (level >= 2) for (const id of lessonsBefore('f-vectors')) unlocked.add(id);
  if (level >= 3) for (const id of [...lessonsBefore('m-graphs'), ...firstLessons(['statics', 'waves', 'electricity'])]) unlocked.add(id);
  if (level >= 4) for (const id of [...lessonsBefore('m-energy'), ...firstLessons(COURSES.map((c) => c.id))]) unlocked.add(id);
  // An interest opens the door to that course; it does not skip anything inside it.
  if (level >= 3) for (const id of firstLessons(interests)) unlocked.add(id);

  const weak = SKILL_AREAS.filter((k) => areas[k] <= 1);
  const review = [...new Set(weak.flatMap((k) => REPAIR[k]))].slice(0, 4);
  let correct = 0;
  for (const k of SKILL_AREAS) correct += areas[k] === 3 ? 2 : areas[k] === 0 ? 0 : 1;

  return {
    takenAt: new Date(now).toISOString(),
    correct,
    total: SKILL_AREAS.length * 2,
    byArea: Object.fromEntries(SKILL_AREAS.map((k) => [k, areas[k] >= 2])),
    areas,
    level,
    recommendedLessonId: start,
    unlocked: [...unlocked],
    review,
  };
}

/** Self-assessment options. Used when the student skips the placement assessment. */
export const START_LEVELS = [
  { id: 'beginner', label: 'Complete beginner', note: 'Start with units, measurement and vectors.', lessonId: 'f-intro', level: 1 },
  { id: 'some', label: 'I know some basics', note: 'Start with motion and forces.', lessonId: 'm-displacement', level: 2 },
  { id: 'intermediate', label: 'Intermediate', note: 'Start with Newton’s laws, with the earlier lessons open.', lessonId: 'm-newton', level: 3 },
  { id: 'advanced', label: 'Advanced', note: 'Every course is open. Choose freely.', lessonId: 's-equilibrium', level: 4 },
] as const;

/** Placement from self-assessment alone: the same unlocking rules, with no area detail. */
export function placementFromSelfAssessment(level: 1 | 2 | 3 | 4, interests: string[] = [], now = Date.now()): DiagnosticResult {
  const score = ([0, 1, 2, 3] as AreaScore[])[level - 1];
  const areas = Object.fromEntries(SKILL_AREAS.map((k) => [k, score])) as Record<SkillArea, AreaScore>;
  const r = placement(areas, interests, now);
  return { ...r, selfAssessed: true, correct: 0, total: 0, review: [] };
}
