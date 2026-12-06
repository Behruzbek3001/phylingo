import type { Question } from '../../../types';
import type { QPack } from '../../../i18n/content/pack';
import { bankQuestion, type BankEntry } from '../v8/bank';

/**
 * v9: unit-challenge questions. None of them appears in any lesson: a unit challenge tests the
 * whole unit with new problems, and every unit has practical ones (a real measurement, instrument
 * or apparatus). Each is anchored to the lesson it draws on (`l`), for mistake tracking.
 */
export type ChallengeEntry = BankEntry & { l: string };
export interface UnitChallenge {
  lessonId: string;
  question: Question;
  uz: QPack;
}

export function challengeSet(unitId: string, entries: ChallengeEntry[]): UnitChallenge[] {
  return entries.map((x, i) => ({ lessonId: x.l, question: bankQuestion(`ch9-${unitId}-${String(i + 1).padStart(2, '0')}`, x), uz: x.uz }));
}
