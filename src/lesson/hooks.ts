import type { Lesson } from '../types';

/**
 * The one intriguing question shown for a lesson on Home. Lessons written for v5 have their own
 * `hook`; for the others the lesson's opening "try it" question is used when it is a short question,
 * otherwise its tagline.
 */
export function lessonHook(lesson: Lesson): string {
  if (lesson.hook) return lesson.hook;
  const q = lesson.questions[0];
  if (q && q.prompt.trim().endsWith('?') && q.prompt.length <= 140) return q.prompt;
  return lesson.tagline;
}

/** What to come back for: the lesson's own teaser, or the next lesson's hook. */
export function lessonTeaser(lesson: Lesson, next?: Lesson): string | undefined {
  return lesson.teaser ?? (next ? lessonHook(next) : undefined);
}
