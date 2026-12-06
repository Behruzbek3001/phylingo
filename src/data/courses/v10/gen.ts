import type { BankEntry } from '../v8/bank';

/**
 * v10 question-bank helpers. A calculation is written once as a template; each set of numbers
 * becomes its own question, and the answer and the final worked step are computed here, so the
 * stored answer always agrees with the working shown.
 */

/** Rounds to 3 significant figures for display: 12.0 → "12", 0.5 → "0.5", 1234 → "1230"; only very large or tiny values use powers of ten. */
export const fmt = (n: number) => {
  if (n === 0) return '0';
  const r = Number(n.toPrecision(3));
  if (Math.abs(r) >= 1e9 || Math.abs(r) < 1e-3) {
    const [m, e] = r.toExponential(2).split('e');
    const sup = String(Number(e)).replace(/-/g, '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
    return `${Number(m)} × 10${sup}`;
  }
  return String(r);
};

type V = Record<string, number>;
type Lang = { p: (v: V) => string; e: string; h: string };

export interface CalcTemplate {
  en: Lang;
  uz: Lang;
  /** Formula as written in the first step, e.g. "v = d / t". */
  form: string | { en: string; uz: string };
  /** The substitution, e.g. v => `${v.d} / ${v.t}`. */
  sub: (v: V) => string;
  /** The symbol on the left of the last step, e.g. "v". */
  lhs: string | { en: string; uz: string };
  ans: (v: V) => number;
  u: string;
  /** The unit as written in Uzbek, when it is a word (e.g. 'yil' for 'years'). */
  uU?: string;
  practical?: boolean;
  d?: 1 | 2 | 3;
  /** Steps before the formula line (e.g. a unit conversion), language-neutral or per language. */
  pre?: (v: V) => { en: string; uz: string }[];
}

/** One question per set of values. */
export function calc(t: CalcTemplate, sets: V[]): BankEntry[] {
  return sets.map((v) => {
    const a = Number(t.ans(v).toPrecision(3));
    const pre = t.pre?.(v) ?? [];
    const fe = typeof t.form === 'string' ? t.form : t.form.en;
    const fu = typeof t.form === 'string' ? t.form : t.form.uz;
    const tail = ` = ${t.sub(v)} = ${fmt(a)}${t.u ? ` ${t.u}` : ''}`;
    const le = (typeof t.lhs === 'string' ? t.lhs : t.lhs.en) + tail;
    const tailU = t.uU ? ` = ${t.sub(v)} = ${fmt(a)} ${t.uU}` : tail;
    const lu = (typeof t.lhs === 'string' ? t.lhs : t.lhs.uz) + tailU;
    return {
      t: 'num',
      a,
      u: t.u,
      d: t.d ?? 2,
      ...(t.practical ? { practical: true } : {}),
      en: { p: t.en.p(v), s: [...pre.map((x) => x.en), fe, le], e: t.en.e, h: t.en.h },
      uz: { p: t.uz.p(v), s: [...pre.map((x) => x.uz), fu, lu], e: t.uz.e, h: t.uz.h, ...(t.uU ? { u: t.uU } : {}) },
    } as BankEntry;
  });
}
