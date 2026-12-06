import { MISTAKE_BATCH } from '../lesson/practice';
import type { ProgressState } from '../types';
import { openMistakes, SIM_FOR_LESSON } from '../state/selectors';
import { getExperiment } from '../lab/experiments';

/**
 * v7: what to offer after today's lesson, from the learner's own data. "Practise mistakes" only
 * when there are open mistakes; otherwise Smart practice. The lesson's own lab when it has one.
 */
export function afterLessonOffers(s: ProgressState, lessonId: string | null) {
  const mistakes = openMistakes(s).length;
  const sim = lessonId ? SIM_FOR_LESSON[lessonId] : undefined;
  const exp = sim ? getExperiment(sim) : undefined;
  return {
    practice: mistakes > 0 ? { to: '/practice/session?mode=mistakes', label: 'Fix {n} mistakes', n: Math.min(mistakes, MISTAKE_BATCH) } : { to: '/practice/session?mode=quick', label: 'Smart practice', n: 0 },
    lab: exp ? { to: `/lab/${exp.id}`, label: 'Try the related lab: {title}', title: exp.title } : { to: '/lab', label: 'Open laboratory', title: '' },
  };
}
