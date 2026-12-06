/**
 * v3 → v4 curriculum migration (63 → 200 lessons).
 *
 * Every v3 lesson keeps its id, so completion, accuracy, mistakes, reviews and certificates (all
 * keyed by lesson id) carry over untouched, and no XP is paid again. What changes is the order:
 * new lessons are inserted between old ones and some lessons move to the course the 200-lesson map
 * puts them in. Lessons unlock in order within a course, so without care a learner could find a
 * lesson they had open last week locked behind new ones. The migration therefore adds every lesson
 * that was open under the v3 order to `unlocked`. It only ever adds, so it is safe to run again.
 */
import type { ProgressState } from '../types';

/** The v3 lesson order of each course, exactly as shipped. */
export const V3_ORDER: Record<string, string[]> = {
  foundations: ['f-intro', 'f-quantities', 'f-si', 'f-measurement', 'f-vectors', 'f-notation', 'f-dimensions'],
  mechanics: ['m-displacement', 'm-velocity', 'm-acceleration', 'm-graphs', 'm-newton', 'm-friction', 'm-momentum', 'm-energy', 'm-projectile', 'm-rotation'],
  statics: ['s-forces', 's-moments', 's-equilibrium', 's-com', 's-stability', 's-pressure', 's-hooke'],
  waves: ['w-properties', 'w-frequency', 'w-sound', 'w-speed', 'w-shm', 'w-refraction', 'w-interference', 'w-mirrors', 'w-lenses', 'w-standing'],
  electricity: ['e-charge', 'e-current', 'e-resistance', 'e-ohm', 'e-circuits', 'e-field', 'e-capacitors', 'e-kirchhoff', 'e-induction'],
  advanced: ['a-gravitation', 'a-circular', 'a-thermo', 'a-em', 'a-modern', 'a-gas', 'a-heat', 'a-orbits', 'a-nuclear', 'a-engines', 'a-photoelectric', 'a-relativity'],
  aerospace: ['x-thrust', 'x-deltav', 'x-escape', 'x-spacecraft', 'x-fluids', 'x-lift', 'x-flight', 'x-stability'],
};

/**
 * Where each v3 lesson sits in the v4 map (course and number 1–200). Used by the migration report
 * and by tests; the lesson ids themselves never change.
 */
export const V3_TO_V4: Record<string, { course: string; n: number }> = {
  'f-intro': { course: 'foundations', n: 1 },
  'f-quantities': { course: 'foundations', n: 4 },
  'f-si': { course: 'foundations', n: 5 },
  'f-measurement': { course: 'foundations', n: 8 },
  'f-notation': { course: 'foundations', n: 11 },
  'f-dimensions': { course: 'foundations', n: 13 },
  'f-vectors': { course: 'foundations', n: 15 },
  'm-displacement': { course: 'mechanics', n: 22 },
  'm-velocity': { course: 'mechanics', n: 27 },
  'm-acceleration': { course: 'mechanics', n: 28 },
  'm-graphs': { course: 'mechanics', n: 30 },
  'm-projectile': { course: 'mechanics', n: 43 },
  's-forces': { course: 'mechanics', n: 45 },
  'm-newton': { course: 'mechanics', n: 47 },
  'm-friction': { course: 'mechanics', n: 53 },
  's-hooke': { course: 'mechanics', n: 57 },
  'm-energy': { course: 'mechanics', n: 58 },
  'm-momentum': { course: 'mechanics', n: 67 },
  'a-circular': { course: 'mechanics', n: 72 },
  'a-gravitation': { course: 'mechanics', n: 74 },
  's-equilibrium': { course: 'statics', n: 76 },
  's-moments': { course: 'statics', n: 80 },
  'm-rotation': { course: 'statics', n: 81 },
  's-com': { course: 'statics', n: 87 },
  's-stability': { course: 'statics', n: 88 },
  'w-shm': { course: 'waves', n: 96 },
  'w-properties': { course: 'waves', n: 97 },
  'w-frequency': { course: 'waves', n: 98 },
  'w-speed': { course: 'waves', n: 101 },
  'w-interference': { course: 'waves', n: 104 },
  'w-standing': { course: 'waves', n: 105 },
  'w-sound': { course: 'waves', n: 106 },
  'w-mirrors': { course: 'waves', n: 109 },
  'w-refraction': { course: 'waves', n: 111 },
  'w-lenses': { course: 'waves', n: 113 },
  'e-charge': { course: 'electricity', n: 116 },
  'e-field': { course: 'electricity', n: 121 },
  'e-capacitors': { course: 'electricity', n: 125 },
  'e-current': { course: 'electricity', n: 127 },
  'e-resistance': { course: 'electricity', n: 129 },
  'e-ohm': { course: 'electricity', n: 130 },
  'e-circuits': { course: 'electricity', n: 135 },
  'e-kirchhoff': { course: 'electricity', n: 139 },
  'a-em': { course: 'electricity', n: 142 },
  'e-induction': { course: 'electricity', n: 144 },
  'a-thermo': { course: 'advanced', n: 146 },
  'a-heat': { course: 'advanced', n: 148 },
  'a-gas': { course: 'advanced', n: 153 },
  'a-engines': { course: 'advanced', n: 155 },
  's-pressure': { course: 'advanced', n: 156 },
  'x-fluids': { course: 'advanced', n: 159 },
  'a-modern': { course: 'advanced', n: 163 },
  'a-photoelectric': { course: 'advanced', n: 164 },
  'a-nuclear': { course: 'advanced', n: 167 },
  'a-relativity': { course: 'advanced', n: 171 },
  'x-flight': { course: 'aerospace', n: 176 },
  'x-lift': { course: 'aerospace', n: 177 },
  'x-stability': { course: 'aerospace', n: 180 },
  'x-thrust': { course: 'aerospace', n: 185 },
  'x-deltav': { course: 'aerospace', n: 188 },
  'a-orbits': { course: 'aerospace', n: 191 },
  'x-escape': { course: 'aerospace', n: 196 },
  'x-spacecraft': { course: 'aerospace', n: 199 },
};

const done = (s: Pick<ProgressState, 'lessons'>, id: string) => (s.lessons[id]?.completions ?? 0) > 0;

/** Lessons a learner could open under the v3 order (v3's own unlocking rule). */
export function availableUnderV3(s: Pick<ProgressState, 'lessons' | 'unlocked'>): string[] {
  const open: string[] = [];
  for (const ids of Object.values(V3_ORDER)) {
    ids.forEach((id, i) => {
      if (i === 0 || done(s, id) || done(s, ids[i - 1]) || s.unlocked.includes(id) || s.lessons[id]?.resume) open.push(id);
    });
  }
  return open;
}

/** Keeps every lesson that was open in v3 open in v4. Only adds; running it twice changes nothing. */
export function migrateCurriculumV4<T extends Pick<ProgressState, 'lessons' | 'unlocked'>>(s: T): T {
  const keep = availableUnderV3(s).filter((id) => !done(s, id));
  const unlocked = [...new Set([...s.unlocked, ...keep])];
  return unlocked.length === s.unlocked.length ? s : { ...s, unlocked };
}
