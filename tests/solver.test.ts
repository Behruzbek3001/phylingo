import { describe, expect, it } from 'vitest';
import { PROBLEM_TEMPLATES } from '../src/data/problems';
import { evaluateFormula, sameUnit, splitAnswer } from '../src/lesson/expr';
import { mulberry32 } from '../src/utils/random';

const varsOf = (p: ReturnType<(typeof PROBLEM_TEMPLATES)[number]['generate']>) => Object.fromEntries([['g', 9.8], ...p.knowns.map((k) => [k.sym, k.value ?? NaN])]);

describe('formula evaluator', () => {
  it('reads the notation used in problems', () => {
    expect(evaluateFormula('a = F / m', { F: 12, m: 3 })).toBe(4);
    expect(evaluateFormula('v = √(u² + 2·a·s)', { u: 3, a: 2, s: 4 })).toBeCloseTo(5);
    expect(evaluateFormula('v = m₁u₁ / (m₁ + m₂)', { 'm₁': 2, 'u₁': 3, 'm₂': 1 })).toBe(2);
    expect(evaluateFormula('a = (F_push − f) / m', { F_push: 10, f: 4, m: 2 })).toBe(3);
    expect(evaluateFormula('KE = ½ × 2 × 3²', {})).toBe(9);
    expect(evaluateFormula('x = F / ', { F: 1 })).toBeNull();
    expect(evaluateFormula('x = alert(1)', {})).toBeNull();
  });
  it('splits a typed unit from the number', () => {
    expect(splitAnswer('4 m/s²')).toEqual({ number: '4', unit: 'm/s²' });
    expect(splitAnswer('4,5')).toEqual({ number: '4,5', unit: '' });
    expect(splitAnswer('3.2×10^-19 J')).toEqual({ number: '3.2×10^-19', unit: 'J' });
    expect(sameUnit('m/s^2', 'm/s²')).toBe(true);
    expect(sameUnit('mN', 'MN')).toBe(false);
  });
});

describe('Problem Solver templates', () => {
  it('every template’s own formula reproduces its stated answer', () => {
    for (const tpl of PROBLEM_TEMPLATES) {
      for (let seed = 1; seed <= 25; seed++) {
        const p = tpl.generate(mulberry32(seed));
        const solved = p.rearrangeOptions?.[0] ?? p.formulaOptions[0];
        const v = evaluateFormula(solved, varsOf(p));
        expect(v, `${tpl.id} seed ${seed}: ${solved}`).not.toBeNull();
        expect(Math.abs(v! - p.answer), `${tpl.id} seed ${seed}: ${solved} gives ${v}, answer ${p.answer}`).toBeLessThanOrEqual(Math.abs(p.answer) * 1e-6 + 1e-9);
      }
    }
  });
});
