import { describe, expect, it } from 'vitest';
import { solveTurn, parseQuantity, evalArithmetic } from '../src/lesson/tutorSolver';

describe('tutor solver (no AI)', () => {
  it('F=ma m=6kg, a=2 → states the SI assumption and returns 12 N', () => {
    const r = solveTurn('F=ma m=6kg, a=2', 'solve', 'en');
    expect(r.kind).toBe('answer');
    if (r.kind !== 'answer') return;
    expect(r.lines).toEqual([
      'You’re finding the force. Assuming the acceleration is 2 m/s², multiply mass by acceleration.',
      'F = ma = (6 kg)(2 m/s²) = 12 N.',
      'The force points in the direction of the acceleration.',
    ]);
    expect(r.steps[0]).toMatch(/Knowns: m = 6 kg, a = 2 m\/s²/);
  });
  it('m=500 g, a=2 m/s², find F → converts to 0.5 kg and returns 1 N', () => {
    const r = solveTurn('m=500 g, a=2 m/s², find F', 'solve', 'en');
    expect(r.kind === 'answer' && r.value).toBe(1);
    if (r.kind === 'answer') expect(r.lines.join(' ')).toMatch(/Convert 500 g to 0\.5 kg/);
  });
  it('F=12 N, m=6 kg, find a → rearranges and returns 2 m/s²', () => {
    const r = solveTurn('F=12 N, m=6 kg, find a', 'solve', 'en');
    expect(r.kind === 'answer' && `${r.value} ${r.unit}`).toBe('2 m/s²');
    if (r.kind === 'answer') expect(r.lines[0]).toMatch(/Rearrange F = ma for a/);
  });
  it('m=6 kg, kuchni top → asks for the acceleration in Uzbek, then accepts the follow-up', () => {
    const r = solveTurn('m=6 kg, kuchni top', 'solve', 'uz');
    expect(r.kind).toBe('ask');
    if (r.kind !== 'ask') return;
    expect(r.lines[0]).toMatch(/tezlanish \(a\) ham kerak/);
    const r2 = solveTurn('a = 2 m/s²', 'solve', 'uz', r.state);
    expect(r2.kind === 'answer' && r2.value).toBe(12);
    // A bare quantity works as the follow-up too.
    expect(solveTurn('2 m/s²', 'solve', 'uz', r.state).kind).toBe('answer');
  });
  it('m=6 kg, a=2 m/s → recognises m/s as a speed unit and asks to check', () => {
    const r = solveTurn('m=6 kg, a=2 m/s', 'solve', 'en');
    expect(r.kind).toBe('ask');
    if (r.kind === 'ask') expect(r.lines[0]).toMatch(/unit of speed, not acceleration/);
  });
  it('Hints only gives the next step without the final number', () => {
    const r = solveTurn('F=ma m=6kg, a=2', 'hint', 'en');
    expect(r.kind).toBe('hint');
    if (r.kind === 'hint') expect(r.lines.join(' ')).not.toMatch(/12/);
  });
  it('Check my mistake finds the first wrong line', () => {
    const r = solveTurn('F = ma\nF = 6 × 2 = 8 N', 'diagnose', 'en');
    expect(r.kind === 'check' && r.lines[0]).toMatch(/Line 2: 6 × 2 gives 12, not 8/);
  });
  it('greets, and handles other curriculum equations', () => {
    expect(solveTurn('hello', 'solve', 'en').kind).toBe('greeting');
    expect(solveTurn('salom', 'solve', 'uz').kind).toBe('greeting');
    const v = solveTurn('a car travels 100 m in 20 s, find its speed', 'solve', 'en');
    expect(v.kind === 'answer' && `${v.value} ${v.unit}`).toBe('5 m/s');
    const ohm = solveTurn('I = 2 A, R = 6 Ω, find V', 'solve', 'en');
    expect(ohm.kind === 'answer' && ohm.value).toBe(12);
    const ke = solveTurn('m = 2 kg, v = 3 m/s, find KE', 'solve', 'en');
    expect(ke.kind === 'answer' && ke.value).toBe(9);
    const pe = solveTurn('m = 2 kg, h = 10 m, find PE', 'solve', 'en');
    expect(pe.kind === 'answer' && Math.round(pe.value)).toBe(196);
  });
  it('parses spacing, commas and Unicode exponents', () => {
    expect(parseQuantity('2,5 m/s²')!.value).toBe(2.5);
    expect(parseQuantity('3 × 10⁸ m/s')!.value).toBe(3e8);
    expect(parseQuantity('72 km/h')!.value).toBe(20);
    expect(evalArithmetic('(6 kg)(2 m/s²)')).toBe(12);
  });
  it('says nothing for text it cannot handle', () => {
    expect(solveTurn('Why is the sky blue?', 'explain', 'en').kind).toBe('none');
  });
});

describe('tutor solver conversation', () => {
  it('a new problem after an answer starts fresh; "find a" means acceleration', () => {
    const first = solveTurn('m=500 g, a=2 m/s², find F', 'solve', 'en');
    const r = solveTurn('F=12 N, m=6 kg, find a', 'solve', 'en', 'state' in first ? first.state : undefined);
    expect(r.kind === 'answer' && `${r.value} ${r.unit}`).toBe('2 m/s²');
    expect(solveTurn('find a car’s speed if it goes 100 m in 20 s', 'solve', 'en').kind).toBe('answer');
  });
});

describe('v9 solver: formulas and data without an API key', () => {
  const ans = (q: string, lang: 'en' | 'uz' = 'en') => {
    const r = solveTurn(q, 'solve', lang);
    return r.kind === 'answer' ? `${Number(r.value.toPrecision(3))} ${r.unit}`.trim() : r.kind;
  };
  it('a formula on its own is recognised and explained (the screenshot case: F = k · x is Hooke’s law, not F = ma)', () => {
    for (const q of ['F = k · x', 'F=kx', 'F = k*x']) {
      const r = solveTurn(q, 'solve', 'en');
      expect(r.kind, q).toBe('explain');
      expect(r.kind !== 'none' && r.lines.join(' '), q).toMatch(/Hooke’s law: F = kx/);
      expect(r.kind !== 'none' && r.lines.join(' ')).not.toMatch(/mass/);
    }
    const uz = solveTurn('F = k · x', 'solve', 'uz');
    expect(uz.kind !== 'none' && uz.lines[0]).toBe('Guk qonuni: F = kx.');
    expect(solveTurn('T = 2π√(L/g)', 'solve', 'en').kind).toBe('explain');
    expect(solveTurn('v² = u² + 2as', 'solve', 'en').kind).toBe('explain');
    expect(solveTurn('What is Ohm’s law?', 'solve', 'en').kind).toBe('explain');
  });
  it('after explaining a formula, the values that follow are solved with it', () => {
    const e = solveTurn('F = k · x', 'solve', 'en');
    const r = solveTurn('k = 200 N/m, x = 0.05 m', 'solve', 'en', 'state' in e ? e.state : undefined);
    expect(r.kind === 'answer' && `${r.value} ${r.unit}`).toBe('10 N');
  });
  it('solves across the course from symbols or from words, converting units', () => {
    expect(ans('k = 200 N/m, x = 5 cm, find F')).toBe('10 N');
    expect(ans('F = 10 N, k = 200 N/m, find x')).toBe('0.05 m');
    expect(ans('A spring with spring constant 400 N/m is stretched 3 cm. What force is needed?')).toBe('12 N');
    expect(ans('A car accelerates from 10 m/s to 30 m/s in 8 s. Find the acceleration.')).toBe('2.5 m/s²');
    expect(ans('u = 0, a = 2 m/s², s = 100 m, find v')).toBe('20 m/s');
    expect(ans('s = 100 m, u = 0, a = 2 m/s², find t')).toBe('10 s');
    expect(ans('F = 500 N, A = 0.25 m², find p')).toBe('2000 Pa');
    expect(ans('find the density of a 54 g key with volume 20 cm³')).toBe('2700 kg/m³');
    expect(ans('A 0.050 kg bung moves at 4.0 m/s in a circle of radius 0.50 m. Find the force.')).toBe('1.6 N');
    expect(ans('n1 = 1, θ1 = 40°, n2 = 1.5, find θ2')).toBe('25.4 °');
    expect(ans('m = 2 kg, c = 4200 J/(kg K), ΔT = 60 °C, find Q')).toBe('504000 J');
    expect(ans('p = 100 kPa, V = 0.050 m³, T = 27 °C, find n')).toBe('2.01 mol');
    expect(ans('p1 = 100 kPa, V1 = 60 cm³, V2 = 40 cm³, find p2')).toBe('150000 Pa');
    expect(ans('N0 = 80 g, t = 15 days, Th = 5 days, find N')).toBe('10 g');
    expect(ans('C = 470 µF, V = 12 V, find E')).toBe('0.0338 J');
    expect(ans('F = 40 N, d = 0.25 m, find the moment')).toBe('10 N m');
    expect(ans('m = 2 kg, find the weight')).toBe('19.6 N');
  });
  it('understands Uzbek questions', () => {
    expect(ans('k = 200 N/m, x = 5 cm, F ni toping', 'uz')).toBe('10 N');
    expect(ans('prujina bikrligi 200 N/m, choʻzilishi 0.05 m, kuchni toping', 'uz')).toBe('10 N');
  });
});
