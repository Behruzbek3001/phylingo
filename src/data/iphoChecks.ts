import { evaluateFormula } from '../lesson/expr';
import { seeded } from '../lab/benchPhysics';

/**
 * v7 automatic grading for IPhO parts whose official solution gives a checkable final result.
 * Only the final answer is checked; the official marking scheme also gives points for steps, so a
 * part is either "final answer correct" (its points) or not. Parts without a checkable final result
 * are not graded here and are never self-marked: the student compares with the official scheme.
 *
 * Sources: the official IPhO 2016 solutions and marking schemes (ipho-new.org archive, download 671).
 */
export type IphoCheck =
  | {
      kind: 'number';
      /** Official value in `unit`. */
      value: number;
      /** Base unit without prefix ('' for a pure number). */
      unit: string;
      /** Relative tolerance (from the significant figures the scheme asks for). */
      tol: number;
      /** The official answer as shown after a deliberate reveal. */
      official: string;
    }
  | {
      kind: 'expr';
      /** Reference expression in the variables below. */
      expr: string;
      /** Each variable with its sampling range; aliases share the first name's value. */
      vars: { names: string[]; min: number; max: number }[];
      /** Accept any constant multiple (for "find an expression up to a constant", e.g. dimensional analysis). */
      proportional?: boolean;
      official: string;
      /** What to type, e.g. "v = …, using V, e, m_p and c". */
      format: string;
    };

export const IPHO_CHECKS: Record<string, Record<string, IphoCheck>> = {
  'ipho2016-t3': {
    'A.1': {
      kind: 'expr',
      expr: 'c*√(1 - (m*c^2/(m*c^2 + V*e))^2)',
      vars: [
        { names: ['m_p', 'mₚ', 'mp', 'm'], min: 1, max: 3 },
        { names: ['c'], min: 1, max: 3 },
        { names: ['V'], min: 0.5, max: 4 },
        { names: ['e'], min: 0.5, max: 2 },
      ],
      official: 'v = c · √(1 − (mₚc² / (mₚc² + Ve))²)',
      format: 'v = …  using V, e, m_p and c (write √(…) or sqrt(…))',
    },
    'A.2': { kind: 'number', value: 3.63e-11, unit: '', tol: 0.015, official: 'Δ ≈ ½ (mₑc² / (mₑc² + Ve))² = 3.63 · 10⁻¹¹' },
    'A.3': { kind: 'number', value: 5.5, unit: 'T', tol: 0.01, official: 'B = 2πE / (e c L) = 5.50 T' },
    'A.4': {
      kind: 'expr',
      expr: 'a^2*q^2/(c^3*ε)',
      vars: [
        { names: ['a'], min: 0.5, max: 3 },
        { names: ['q'], min: 0.5, max: 3 },
        { names: ['c'], min: 0.5, max: 3 },
        { names: ['ε₀', 'ε0', 'eps0', 'epsilon0', 'ε'], min: 0.5, max: 3 },
      ],
      proportional: true,
      official: 'P_rad ∝ a² q² / (c³ ε₀)',
      format: 'P = …  using a, q, c and ε₀ (a constant factor is allowed)',
    },
    'A.5': { kind: 'number', value: 5130, unit: 'W', tol: 0.02, official: 'P_tot = 2 · 2808 · 1.15 · 10¹¹ · P_rad = 5.13 kW' },
    'A.6': { kind: 'number', value: 218e-9, unit: 's', tol: 0.015, official: 'T = (d / (V e)) · √(2 e mₚ V + (e V / c)²) = 218 ns' },
    'B.1': {
      kind: 'expr',
      expr: '(p/c)*√((c*t/l)^2 - 1)',
      vars: [
        { names: ['p'], min: 0.5, max: 3 },
        { names: ['c'], min: 2, max: 3 },
        { names: ['t'], min: 2, max: 4 },
        { names: ['l'], min: 1, max: 1.5 },
      ],
      official: 'm = (p / c) · √(t²c² / l² − 1)',
      format: 'm = …  using p, t, l and c',
    },
    'B.2': { kind: 'number', value: 1.28, unit: 'm', tol: 0.02, official: 'l = 1.28 m' },
  },
};

const PREFIX: Record<string, number> = { p: 1e-12, n: 1e-9, µ: 1e-6, μ: 1e-6, u: 1e-6, m: 1e-3, '': 1, k: 1e3, M: 1e6, G: 1e9, T: 1e12 };

/** Reads "3.63e-11", "3.63·10^-11", "3,63 × 10⁻¹¹", "5.5 T", "218 ns", "5.13 kW". Returns the value in base units and the base unit. */
export function readNumber(input: string, baseUnit: string): { value: number; unit: string } | null {
  let s = input.trim().replace(/,/g, '.').replace(/[−–]/g, '-').replace(/\s+/g, ' ');
  s = s.replace(/^[^=]*=\s*/, '');
  const sup: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => '^' + [...m].map((c) => sup[c]).join(''));
  const m = /^(-?\d+(?:\.\d+)?)(?:\s*(?:e|E)\s*(-?\d+)|\s*[·×*x]\s*10\s*\^?\s*\(?(-?\d+)\)?)?\s*(.*)$/.exec(s);
  if (!m) return null;
  let value = Number(m[1]) * 10 ** Number(m[2] ?? m[3] ?? 0);
  const unitText = m[4].trim();
  if (!baseUnit) return unitText ? null : { value, unit: '' };
  if (!unitText) return { value, unit: baseUnit }; // a bare number is read in the asked unit
  if (!unitText.endsWith(baseUnit)) return null;
  const prefix = unitText.slice(0, unitText.length - baseUnit.length);
  if (!(prefix in PREFIX)) return null;
  value *= PREFIX[prefix];
  return { value, unit: baseUnit };
}

/** Prepares a typed expression: "sqrt(" → "√(", drops "v =" on the left, π as a number. */
function prepare(input: string) {
  return input
    .replace(/^[^=]*=/, '')
    .replace(/sqrt\s*\(/gi, '√(')
    .replace(/\bpi\b|π/g, '(3.141592653589793)');
}

export type GradeResult = { status: 'correct' | 'wrong' | 'unreadable'; note?: string };

export function gradeIpho(check: IphoCheck, input: string): GradeResult {
  if (!input.trim()) return { status: 'unreadable' };
  if (check.kind === 'number') {
    const got = readNumber(input, check.unit);
    if (!got) return { status: 'unreadable', note: check.unit ? 'Write a number with the unit the part asks for, for example 4.2 m or 3.0 ns.' : 'Write a number, for example 1.2e-5 or 1.2·10^-5.' };
    return { status: Math.abs(got.value - check.value) <= check.tol * Math.abs(check.value) ? 'correct' : 'wrong' };
  }
  const expr = prepare(input);
  const r = seeded(4242);
  const ratios: number[] = [];
  for (let k = 0; k < 6; k++) {
    const vars: Record<string, number> = {};
    for (const v of check.vars) {
      const x = v.min + (v.max - v.min) * r();
      for (const n of v.names) vars[n] = x;
    }
    const want = evaluateFormula(check.expr, vars);
    const got = evaluateFormula(expr, vars);
    if (got === null || !Number.isFinite(got)) return { status: 'unreadable', note: `Use only the allowed symbols: ${check.format}.` };
    if (want === null || want === 0) continue;
    ratios.push(got / want);
  }
  if (!ratios.length) return { status: 'unreadable' };
  if (check.proportional) {
    const ok = ratios.every((q) => Math.abs(q - ratios[0]) <= 1e-6 * Math.abs(ratios[0])) && ratios[0] > 0;
    return { status: ok ? 'correct' : 'wrong' };
  }
  return { status: ratios.every((q) => Math.abs(q - 1) <= 1e-6) ? 'correct' : 'wrong' };
}

/** Booklet pages (1-based, in the official IPhO 2016 exam booklet) for each paper: problem pages, then general pages. */
export const IPHO_PAGES: Record<string, { problem: number[]; general: number[] }> = {
  'ipho2016-e1': { problem: [8, 9, 10, 11, 12, 13, 14, 15, 16], general: [4, 5, 6, 7] },
  'ipho2016-e2': { problem: [17, 18, 19, 20, 21], general: [4, 5, 6, 7] },
  'ipho2016-t1': { problem: [25, 26, 27, 28, 29], general: [22, 23, 24] },
  'ipho2016-t2': { problem: [30, 31, 32, 33], general: [22, 23, 24] },
  'ipho2016-t3': { problem: [34, 35, 36, 37, 38, 39, 40], general: [22, 23, 24] },
};
/** Papers whose official solution and marking scheme are in the archive (ZIP linked after an attempt). */
export const IPHO_HAS_SCHEME = new Set(['ipho2016-t2', 'ipho2016-t3']);

export const IPHO_BOOKLET_2016 = 'https://science.olympiad.ch/fileadmin/user_upload/Archiv/Public/Reports_Intl_Olympiads_in_Switzerland/Final_Report_IPhO_2016/Exams-IPhO-2016-International-Physics-Olympiad.pdf';
