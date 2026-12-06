import { describe, expect, it } from 'vitest';
import { NEW_V8_LESSONS, V8_BANKS } from '../src/data/courses/v8';
import { TAP_UZ } from '../src/data/tapQuestions';
import { CORE_LAB } from '../src/data/labCoverage';
import { lessonOpening } from '../src/data/openings';
import { getLesson, ALL_LESSONS } from '../src/data/curriculum';

describe('v8 question banks', () => {
  it('bring every banked lesson to at least 25 questions, one practical, and at least 15 minutes', () => {
    for (const b of V8_BANKS) {
      const l = getLesson(b.lessonId)!.lesson;
      expect(l.questions.length, b.lessonId).toBeGreaterThanOrEqual(25);
      expect(l.questions.some((q) => q.practical), `${b.lessonId} practical`).toBe(true);
      expect(l.minutes, `${b.lessonId} minutes`).toBeGreaterThanOrEqual(15);
      expect(new Set(l.questions.map((q) => q.id)).size).toBe(l.questions.length);
    }
  });

  it('every banked question is well formed', () => {
    for (const b of V8_BANKS)
      for (const q of b.questions) {
        expect(q.prompt.length, q.id).toBeGreaterThan(5);
        expect(q.explanation.length, q.id).toBeGreaterThan(10);
        expect(q.hint.length, q.id).toBeGreaterThan(3);
        if (q.type === 'mcq') expect(q.answer, q.id).toBeLessThan(q.options.length);
        if (q.type === 'mcq') expect(new Set(q.options).size, q.id).toBe(q.options.length);
        if (q.type === 'spot') expect(q.answer, q.id).toBeLessThan(q.lines.length);
        if (q.type === 'numeric') {
          expect(q.steps.length, q.id).toBeGreaterThan(0);
          // The worked steps must end on the stored answer (catches a typed answer that disagrees with the working).
          const nums = (q.steps[q.steps.length - 1].replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/\s*×\s*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_m, e: string) => 'e' + [...e].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c) < 0 ? '-' : String('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))).join('')).match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/g) ?? []).map(Number);
          const tol = Math.max(q.tolerance ?? 0.02, 0.02);
          expect(nums.some((n) => Math.abs(n - q.answer) <= tol * Math.abs(q.answer) + 1e-12), `${q.id}: last step ${q.steps[q.steps.length - 1]} vs ${q.answer}`).toBe(true);
        }
        if (q.type === 'fill') expect(q.sentence, q.id).toContain('___');
        if (q.type === 'order') expect(q.items.length, q.id).toBeGreaterThanOrEqual(3);
        if (q.type === 'match') expect(q.pairs.length, q.id).toBeGreaterThanOrEqual(3);
      }
  });

  it('every banked question has a complete Uzbek version with the same shape', () => {
    for (const b of V8_BANKS)
      for (const q of b.questions) {
        const uz = b.uz[q.id];
        expect(uz?.p, q.id).toBeTruthy();
        expect(uz.p).not.toBe(q.prompt);
        expect(uz.e, q.id).toBeTruthy();
        expect(uz.h, q.id).toBeTruthy();
        if (q.mistake) expect(uz.m, `${q.id} mistake`).toBeTruthy();
        if (q.type === 'mcq') expect(uz.o?.length, q.id).toBe(q.options.length);
        if (q.type === 'numeric') expect(uz.s?.length, q.id).toBe(q.steps.length);
        if (q.type === 'fill') expect(uz.sen, q.id).toContain('___');
        if (q.type === 'order') expect(uz.items?.length, q.id).toBe(q.items.length);
        if (q.type === 'match') expect(uz.pairs?.length, q.id).toBe(q.pairs.length);
        if (q.type === 'spot') expect(uz.lines?.length, q.id).toBe(q.lines.length);
      }
  });

  it('reports progress towards 25 questions in every lesson', () => {
    const done = ALL_LESSONS.filter((r) => r.lesson.questions.length >= 25).length;
    expect(done).toBeGreaterThanOrEqual(V8_BANKS.length);
  });

  it('new v8 lessons are complete: 25+ questions with a practical one, 15+ minutes, a core lab, an opening and Uzbek', () => {
    for (const n of NEW_V8_LESSONS) {
      const ref = getLesson(n.lesson.id)!;
      expect(ref.unit.id, n.lesson.id).toBe(n.unitId);
      const l = ref.lesson;
      expect(l.questions.length).toBeGreaterThanOrEqual(25);
      expect(l.questions.some((q) => q.practical)).toBe(true);
      expect(l.minutes).toBeGreaterThanOrEqual(15);
      expect(CORE_LAB[l.id], `${l.id} lab`).toBeTruthy();
      expect(lessonOpening(l.id), `${l.id} opening`).toBeTruthy();
      expect(n.uz.c.length).toBe(l.concepts.length);
      expect(n.uz.f.length).toBe(l.formulas.length);
      // v10: generated and hand-written tap questions carry their Uzbek text in their own banks.
      const uzq = { ...n.uz.q, ...TAP_UZ[l.id], ...Object.assign({}, ...V8_BANKS.filter((b) => b.lessonId === l.id).map((b) => b.uz)) };
      for (const q of l.questions) expect(uzq[q.id]?.p, q.id).toBeTruthy();
    }
  });
});
