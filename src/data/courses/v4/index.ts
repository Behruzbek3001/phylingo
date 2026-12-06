import type { Lesson, Question } from '../../../types';

/**
 * v4 lessons (137 new ones, numbers from the 200-lesson map). Each file holds the new lessons of
 * one part of a course; structure.ts decides where they appear.
 */
const modules = import.meta.glob<{ lessons: Lesson[]; challenges?: { lessonId: string; question: Question }[] }>('./*.ts', { eager: true });

export const V4_LESSONS: Lesson[] = [];
/** Unit-challenge method questions (order / spot), each anchored to the lesson it tests. */
export const V4_CHALLENGES: { lessonId: string; question: Question }[] = [];
for (const [path, m] of Object.entries(modules)) {
  if (path.endsWith('/index.ts')) continue;
  V4_LESSONS.push(...(m.lessons ?? []));
  V4_CHALLENGES.push(...(m.challenges ?? []));
}
