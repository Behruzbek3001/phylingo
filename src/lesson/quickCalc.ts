/**
 * Worked explanations for common one-step calculations, written by PhyLingo (not AI). The study
 * helper uses them when a question gives every quantity a formula needs, with units — for example
 * "F = ma for 2 kg and 3 m/s²" — so a student gets the reasoning even when live AI is unavailable.
 */
export interface QuickCalc {
  formula: string;
  steps: string[];
  why: string;
  answer: string;
}

type Q = { value: number; unit: string };
const NUM = String.raw`(-?\d+(?:[.,]\d+)?)`;
/** Units recognised in a question, most specific first. */
const UNITS: [string, RegExp][] = [
  ['m/s²', /^(m\/s²|m\/s\^2|m s⁻²|ms⁻²)/],
  ['m/s', /^(m\/s|ms⁻¹)/],
  ['kg/m³', /^(kg\/m³|kg\/m\^3)/],
  ['kg', /^kg\b/],
  ['m³', /^(m³|m\^3)/],
  ['m', /^m\b/],
  ['s', /^s\b/],
  ['N', /^N\b/],
  ['J', /^J\b/],
  ['W', /^W\b/],
  ['A', /^A\b/],
  ['Ω', /^(Ω|ohms?\b)/],
  ['V', /^V\b/],
];

export function quantities(text: string): Q[] {
  const out: Q[] = [];
  const re = new RegExp(`${NUM}\\s*`, 'g');
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const rest = text.slice(re.lastIndex);
    const u = UNITS.find(([, r]) => r.test(rest));
    if (u) out.push({ value: Number(m[1].replace(',', '.')), unit: u[0] });
  }
  return out;
}

const fmt = (n: number) => String(Math.round(n * 1000) / 1000);
const pick = (qs: Q[], unit: string) => qs.filter((q) => q.unit === unit);

interface Rule {
  /** Words that must appear (any of them) or a formula written out. */
  match: RegExp;
  needs: string[];
  build: (v: number[]) => QuickCalc;
}

const RULES: Rule[] = [
  {
    match: /f\s*=\s*m\s*·?\s*a|\bforce\b|newton'?s second|kuch/i,
    needs: ['kg', 'm/s²'],
    build: ([m, a]) => ({
      formula: 'F = m·a',
      steps: ['F = m·a', `F = ${fmt(m)} kg × ${fmt(a)} m/s²`, `F = ${fmt(m * a)} kg·m/s² = ${fmt(m * a)} N`],
      why: `A newton is exactly the force that gives 1 kg an acceleration of 1 m/s² (1 N = 1 kg·m/s²). The resultant force is proportional to both the mass and the acceleration, so ${fmt(m)} kg accelerating at ${fmt(a)} m/s² needs ${fmt(m)} × ${fmt(a)} = ${fmt(m * a)} N.`,
      answer: `${fmt(m * a)} N`,
    }),
  },
  {
    match: /momentum|p\s*=\s*m\s*·?\s*v|impuls/i,
    needs: ['kg', 'm/s'],
    build: ([m, v]) => ({
      formula: 'p = m·v',
      steps: ['p = m·v', `p = ${fmt(m)} kg × ${fmt(v)} m/s`, `p = ${fmt(m * v)} kg·m/s`],
      why: 'Momentum is mass times velocity: a heavier or faster object carries more momentum, in proportion to each.',
      answer: `${fmt(m * v)} kg·m/s`,
    }),
  },
  {
    match: /kinetic|KE|E_k|kinetik/i,
    needs: ['kg', 'm/s'],
    build: ([m, v]) => ({
      formula: 'KE = ½mv²',
      steps: ['KE = ½mv²', `KE = 0.5 × ${fmt(m)} kg × (${fmt(v)} m/s)²`, `KE = ${fmt(0.5 * m * v * v)} J`],
      why: 'Kinetic energy grows with the square of the speed: doubling the speed gives four times the energy. 1 J = 1 kg·m²/s².',
      answer: `${fmt(0.5 * m * v * v)} J`,
    }),
  },
  {
    match: /speed|velocity|v\s*=\s*d\s*\/\s*t|tezlik/i,
    needs: ['m', 's'],
    build: ([d, t]) => ({
      formula: 'v = d / t',
      steps: ['v = d / t', `v = ${fmt(d)} m ÷ ${fmt(t)} s`, `v = ${fmt(d / t)} m/s`],
      why: 'Average speed is the distance covered in each second: divide the distance by the time it took.',
      answer: `${fmt(d / t)} m/s`,
    }),
  },
  {
    match: /density|ρ|zichlik/i,
    needs: ['kg', 'm³'],
    build: ([m, V]) => ({
      formula: 'ρ = m / V',
      steps: ['ρ = m / V', `ρ = ${fmt(m)} kg ÷ ${fmt(V)} m³`, `ρ = ${fmt(m / V)} kg/m³`],
      why: 'Density is the mass in each cubic metre.',
      answer: `${fmt(m / V)} kg/m³`,
    }),
  },
  {
    match: /ohm|voltage|V\s*=\s*I\s*·?\s*R|kuchlanish/i,
    needs: ['A', 'Ω'],
    build: ([I, R]) => ({
      formula: 'V = I·R',
      steps: ['V = I·R', `V = ${fmt(I)} A × ${fmt(R)} Ω`, `V = ${fmt(I * R)} V`],
      why: 'Ohm’s law: the voltage across a resistor is the current times the resistance. 1 V = 1 A × 1 Ω.',
      answer: `${fmt(I * R)} V`,
    }),
  },
  {
    match: /power|P\s*=\s*W\s*\/\s*t|quvvat/i,
    needs: ['J', 's'],
    build: ([W, t]) => ({
      formula: 'P = W / t',
      steps: ['P = W / t', `P = ${fmt(W)} J ÷ ${fmt(t)} s`, `P = ${fmt(W / t)} W`],
      why: 'Power is the energy transferred each second; 1 W = 1 J/s.',
      answer: `${fmt(W / t)} W`,
    }),
  },
];

/** A worked explanation when the text names a calculation and gives exactly one value for each input. */
export function quickCalculation(text: string): QuickCalc | null {
  const qs = quantities(text);
  for (const r of RULES) {
    if (!r.match.test(text)) continue;
    const vals = r.needs.map((u) => pick(qs, u));
    if (vals.every((v) => v.length === 1)) return r.build(vals.map((v) => v[0].value));
  }
  return null;
}
