import { describe, expect, it } from 'vitest';
import { V9_CHALLENGES } from '../src/data/courses/v9';
import { getLesson } from '../src/data/curriculum';

/** The numbers in the last worked step, with "3.6 × 10⁶" and "90 000" read as numbers. */
const lastNumbers = (step: string) =>
  (step
    .replace(/(\d) (?=\d{3}\b)/g, '$1')
    .replace(/−/g, '-')
    .replace(/\s*×\s*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_m, e: string) => 'e' + [...e].map((c) => ('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c) < 0 ? '-' : String('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)))).join(''))
    .match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/g) ?? []
  ).map(Number);

describe('v9 unit-challenge questions', () => {
  it('have unique ids and are anchored to a real lesson', () => {
    const ids = V9_CHALLENGES.map((c) => c.question.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of V9_CHALLENGES) expect(getLesson(c.lessonId), `${c.question.id} → ${c.lessonId}`).toBeTruthy();
  });

  it('are well formed, and each worked answer ends on the stored answer', () => {
    for (const { question: q } of V9_CHALLENGES) {
      expect(q.prompt.length, q.id).toBeGreaterThan(20);
      if (q.type === 'numeric') {
        const last = q.steps[q.steps.length - 1];
        const tol = Math.max(q.tolerance ?? 0.02, 0.02);
        expect(lastNumbers(last).some((n) => Math.abs(n - q.answer) <= tol * Math.abs(q.answer) + 1e-12), `${q.id}: last step "${last}" vs ${q.answer}`).toBe(true);
      }
      if (q.type === 'mcq') expect(q.answer, q.id).toBeLessThan(q.options.length);
      if (q.type === 'spot') expect(q.answer, q.id).toBeLessThan(q.lines.length);
    }
  });

  it('have a full Uzbek version with the same shape and no placeholder text', () => {
    for (const { question: q, uz } of V9_CHALLENGES) {
      const strings = [uz.p, uz.e, uz.h, ...(uz.s ?? []), ...(uz.o ?? []), ...(uz.lines ?? []), ...(uz.items ?? []), ...(uz.pairs ?? []).flat()];
      for (const s of strings) expect((s ?? '').trim().length, `${q.id}: "${s}"`).toBeGreaterThan(2);
      expect(uz.p, q.id).not.toBe(q.prompt);
      if (q.type === 'mcq') expect(uz.o?.length, q.id).toBe(q.options.length);
      if (q.type === 'numeric') expect(uz.s?.length, q.id).toBe(q.steps.length);
      if (q.type === 'spot') expect(uz.lines?.length, q.id).toBe(q.lines.length);
      if (q.type === 'order') expect(uz.items?.length, q.id).toBe(q.items.length);
      if (q.type === 'match') expect(uz.pairs?.length, q.id).toBe(q.pairs.length);
    }
  });
});
