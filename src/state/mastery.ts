import type { ErrorClass, ProgressState, Question } from '../types';
import { MASTERY, REVIEW_INTERVALS } from './config';
import { dayKey, daysBetween } from '../utils/date';

export type MasteryLevel = 'new' | 'learning' | 'developing' | 'proficient' | 'mastered';

/**
 * Transparent topic-mastery score (0–100) for one lesson:
 *   40% overall accuracy on its questions
 * + 35% accuracy over the most recent answers (newest weighted most)
 * + 25% spaced-review stage reached
 * scaled down until at least 8 answers exist, and by 10% while a review is overdue.
 */
export function masteryScore(s: ProgressState, lessonId: string, today = dayKey()): number {
  const lp = s.lessons[lessonId];
  if (!lp || lp.answered === 0) return 0;
  const accuracy = lp.correct / lp.answered;
  const recentList = lp.recent ?? [];
  let recent = accuracy;
  if (recentList.length) {
    let w = 0;
    let sum = 0;
    recentList.forEach((v, i) => {
      const weight = i + 1; // newer answers sit later in the list
      w += weight;
      sum += v * weight;
    });
    recent = sum / w;
  }
  const review = s.reviews[lessonId];
  const stage = review ? review.stage / (REVIEW_INTERVALS.length - 1) : 0;
  let score = MASTERY.accuracyWeight * accuracy + MASTERY.recentWeight * recent + MASTERY.reviewWeight * stage;
  score *= Math.min(1, lp.answered / MASTERY.fullConfidenceAnswers);
  if (review && daysBetween(review.due, today) > 0) score *= MASTERY.overduePenalty;
  return Math.round(score * 100);
}

export function masteryLevel(score: number, answered: number): MasteryLevel {
  if (answered === 0) return 'new';
  if (score >= MASTERY.levels.mastered) return 'mastered';
  if (score >= MASTERY.levels.proficient) return 'proficient';
  if (score >= MASTERY.levels.developing) return 'developing';
  return 'learning';
}

/**
 * Classifies a wrong answer only as far as the evidence allows. Numeric answers are compared
 * with the correct value; other types fall back to the question type. Anything that cannot be
 * told apart stays 'unclassified' rather than guessing.
 */
/** Does the text give a quantity in a non-SI or prefixed unit that has to be converted first? */
export function needsConversion(text: string): boolean {
  return /\d\s*(?:km|cm|mm|μm|nm|g(?!\w)|mg|t(?!\w)|cm³|cm²|mm²|ml|mL|L(?!\w)|min|h(?!\w)|hours?|minutes?|days?|km\/h|mA|μA|kA|kV|mV|kW|MW|GW|kJ|MJ|kWh|eV|keV|MeV|kPa|MPa|bar|atm|°C|ms|μs|ns|MHz|kHz|GHz|μC|nC|μF|nF|pF|kΩ|MΩ|kN|tonnes?|grams?|litres?)(?![A-Za-z])/.test(text);
}

export function classifyError(q: Question, lessonId: string, numericResponse?: number | null): ErrorClass {
  if (q.errorClass) return q.errorClass;
  switch (q.type) {
    case 'graph':
    case 'pickgraph':
      return 'graph';
    case 'tiles':
      return 'formula';
    case 'arrow':
      return 'vector';
    case 'formula':
      return 'formula';
    case 'order':
      return 'algebra';
    case 'spot':
      return 'substitution';
    case 'numeric':
    case 'fill': {
      if (numericResponse == null || !Number.isFinite(numericResponse) || q.answer === 0) return 'unclassified';
      const ratio = numericResponse / q.answer;
      if (Math.abs(ratio + 1) < 0.02) return 'sign';
      const abs = Math.abs(ratio);
      // Off by a power of ten, or by a common conversion factor. That is a units slip only when the
      // question actually gives a quantity that needs converting (km, g, cm³, mA, minutes…);
      // with everything already in SI units it is an arithmetic slip.
      const convert = needsConversion(`${q.prompt} ${q.unit ?? ''}`);
      const log = Math.log10(abs);
      if (Math.abs(log) > 0.9 && Math.abs(log - Math.round(log)) < 0.02) return convert ? 'unit' : 'calculation';
      for (const f of [3.6, 60, 3600]) if (Math.abs(abs - f) < f * 0.02 || Math.abs(abs - 1 / f) < 0.02 / f) return convert ? 'unit' : 'calculation';
      if (Math.abs(abs - 1) < 0.1) return 'calculation';
      return 'unclassified';
    }
    default:
      return lessonId === 'f-vectors' || lessonId === 's-forces' ? 'vector' : 'conceptual';
  }
}
