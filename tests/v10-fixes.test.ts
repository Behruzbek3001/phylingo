import { describe, expect, it } from 'vitest';
import * as E from '../src/state/engine';
import { classifyError, needsConversion } from '../src/state/mastery';
import { lessonStatus } from '../src/state/selectors';
import { courseLessons, getCourse, getLesson } from '../src/data/curriculum';
import { splitSentences } from '../src/services/narration';
import { resumeProgress, lessonStepCount } from '../src/lesson/buildSteps';
import { CORE_LAB } from '../src/data/labCoverage';
import type { Question } from '../src/types';

const T0 = new Date(2026, 10, 10, 12, 0, 0).getTime();
const fresh = () => ({ ...E.createInitialState(T0), onboarded: true });
const numeric = (prompt: string, answer: number, unit = 'kg/m³'): Question => ({ id: 'x', type: 'numeric', prompt, answer, unit, steps: [], explanation: 'x', hint: 'x' }) as unknown as Question;

describe('v10 reported problems', () => {
  it('Piko reads a whole sentence with decimals and says "per cubic metre"', () => {
    const s = splitSentences('ρ = m / V = 2.5 / 0.000250 = 10000 kg/m³. So it sinks.', 'en').map((x) => x.text);
    expect(s).toHaveLength(2);
    expect(s[0]).toMatch(/^ρ equals m divided by V equals 2\.5 divided by 0\.000250/);
    expect(s[0]).toContain('kilograms per cubic metre');
    expect(splitSentences('Zichlik 1000 kg/m³.', 'uz')[0].text).toContain('kilogramm taqsim kub metr');
  });

  it('a power-of-ten slip with SI data is a calculation slip, not a units slip', () => {
    const si = numeric('A 5.4 kg block has volume 0.002 m³. What is its density?', 2700);
    expect(classifyError(si, 'f-density', 270)).toBe('calculation');
    const converted = numeric('A 540 g block has volume 200 cm³. What is its density in kg/m³?', 2700);
    expect(classifyError(converted, 'f-density', 2.7)).toBe('unit');
    expect(needsConversion('A car travels 72 km/h')).toBe(true);
    expect(needsConversion('A 2 kg mass falls 5 m in 1 s')).toBe(false);
  });

  it('never shows a locked lesson between lessons the student has reached', () => {
    const ls = courseLessons(getCourse('foundations')!);
    const s = fresh();
    s.lessons[ls[1].id] = { ...(s.lessons[ls[1].id] ?? {}), resume: { stepIndex: 3, correct: 0, answered: 0, mistakes: 0, requeue: [] } } as never;
    s.lessons[ls[3].id] = { ...(s.lessons[ls[3].id] ?? {}), resume: { stepIndex: 3, correct: 0, answered: 0, mistakes: 0, requeue: [] } } as never;
    expect(lessonStatus(s, ls[2].id)).toBe('available');
    expect(lessonStatus(s, ls[5].id)).toBe('locked');
  });

  it('counts "Second chance" steps in saved progress, so it never says done early', () => {
    const lesson = getLesson('f-measurement')!.lesson;
    const base = lessonStepCount(lesson);
    const p = resumeProgress(lesson, { stepIndex: base, requeue: ['a', 'b'] });
    expect(p.total).toBe(base + 2);
    expect(p.done).toBeLessThan(p.total);
    expect(resumeProgress(lesson, { stepIndex: 10, requeue: [], total: 40 }).total).toBe(40);
  });

  it('Numbers in Physics links to measurement labs, not the electric charges lab', () => {
    for (const id of ['f-sigfigs', 'f-notation', 'f-prefixes']) expect(CORE_LAB[id].lab).not.toBe('charges');
  });
});

describe('v11 lab rounding', () => {
  it('reports a mean with its uncertainty the way the lesson teaches', async () => {
    const { reportWithUncertainty } = await import('../src/sims/v7');
    expect(reportWithUncertainty(1.3933, 0.045).text).toEqual({ mean: '1.39', u: '0.05' });
    expect(reportWithUncertainty(2.3127, 0.004).text).toEqual({ mean: '2.313', u: '0.004' });
    expect(reportWithUncertainty(12.46, 0.3).text).toEqual({ mean: '12.5', u: '0.3' });
  });
});
