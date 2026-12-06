import { describe, expect, it } from 'vitest';
import { quickCalculation, quantities } from '../src/lesson/quickCalc';

describe('worked explanations without AI', () => {
  it('explains why F = ma gives 6 N for 2 kg and 3 m/s²', () => {
    const r = quickCalculation('Why is the force 6 N in F = ma for 2 kg and 3 m/s²?')!;
    expect(r.formula).toBe('F = m·a');
    expect(r.answer).toBe('6 N');
    expect(r.steps).toEqual(['F = m·a', 'F = 2 kg × 3 m/s²', 'F = 6 kg·m/s² = 6 N']);
    expect(r.why).toMatch(/1 N = 1 kg·m\/s²/);
  });
  it('reads units, including m/s² written with a caret', () => {
    expect(quantities('2 kg at 3 m/s^2')).toEqual([{ value: 2, unit: 'kg' }, { value: 3, unit: 'm/s²' }]);
  });
  it('covers other one-step calculations and stays quiet when a value is missing or ambiguous', () => {
    expect(quickCalculation('momentum of a 0.5 kg ball at 4 m/s')!.answer).toBe('2 kg·m/s');
    expect(quickCalculation('average speed for 100 m in 20 s')!.answer).toBe('5 m/s');
    expect(quickCalculation('Ohm: 2 A through 6 Ω')!.answer).toBe('12 V');
    expect(quickCalculation('What force accelerates 2 kg?')).toBeNull();
    expect(quickCalculation('force on 2 kg and 3 kg at 1 m/s²')).toBeNull();
  });
});
