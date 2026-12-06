import type { Question } from '../../../types';
import type { QPack } from '../../../i18n/content/pack';

/**
 * v8 question banks: hand-written questions that bring every lesson to at least 25, at least one of
 * them practical (a real measurement or apparatus situation). Each entry carries its English text and
 * its Uzbek translation side by side, so a question can never exist in one language only.
 * Field names follow the content pack (p prompt, o options, e explanation, h hint, m mistake,
 * s steps, sen sentence, pairs, items, lines).
 */
type Text = QPack;
type Common = { en: Text; uz: Text; d?: 1 | 2 | 3; practical?: boolean };
export type BankEntry =
  | (Common & { t: 'mcq'; a: number })
  | (Common & { t: 'tf'; a: boolean })
  | (Common & { t: 'num'; a: number; u: string; tol?: number })
  | (Common & { t: 'fill'; a: number; u?: string; tol?: number })
  | (Common & { t: 'match' })
  | (Common & { t: 'order' })
  | (Common & { t: 'spot'; a: number });

export interface LessonBank {
  lessonId: string;
  questions: Question[];
  uz: Record<string, QPack>;
}

/** Builds one question from a bank entry (shared by the lesson banks and the v9 unit challenges). */
export function bankQuestion(id: string, x: BankEntry): Question {
  const en = x.en;
  const base = { id, prompt: en.p ?? '', explanation: en.e ?? '', hint: en.h ?? '', ...(en.m ? { mistake: en.m } : {}), ...(x.d ? { difficulty: x.d } : {}), ...(x.practical ? { practical: true } : {}) };
  switch (x.t) {
    case 'mcq':
      return { ...base, type: 'mcq', options: en.o ?? [], answer: x.a };
    case 'tf':
      return { ...base, type: 'truefalse', answer: x.a };
    case 'num':
      return { ...base, type: 'numeric', answer: x.a, unit: x.u, steps: en.s ?? [], ...(x.tol !== undefined ? { tolerance: x.tol } : {}) };
    case 'fill':
      return { ...base, type: 'fill', sentence: en.sen ?? '', answer: x.a, ...(x.u ? { unit: x.u } : {}), ...(x.tol !== undefined ? { tolerance: x.tol } : {}) };
    case 'match':
      return { ...base, type: 'match', pairs: (en.pairs ?? []).map(([left, right]) => ({ left, right })) };
    case 'order':
      return { ...base, type: 'order', items: en.items ?? [] };
    case 'spot':
      return { ...base, type: 'spot', lines: en.lines ?? [], answer: x.a };
  }
}

export function bank(lessonId: string, entries: BankEntry[]): LessonBank {
  const questions: Question[] = [];
  const uz: Record<string, QPack> = {};
  entries.forEach((x, i) => {
    const id = `${lessonId}-v8-${String(i + 1).padStart(2, '0')}`;
    questions.push(bankQuestion(id, x));
    uz[id] = x.uz;
  });
  return { lessonId, questions, uz };
}
