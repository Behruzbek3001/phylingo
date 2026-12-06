import type { ExperimentTrial, Question } from '../types';
import type { Column } from './types';
import { T, tr } from '../i18n/lang';

const sig = (v: number, n = 3) => (v === 0 ? '0' : Number(v.toPrecision(n)).toString());

/** Column names are shown in quotes inside sentences, so no language has to inflect them. */
const name = (col: Column) => tr(col.label);

/** "Which of your trials had the largest/smallest …?" — skipped when the top two are tied. */
export function qExtreme(id: string, trials: ExperimentTrial[], col: Column, which: 'largest' | 'smallest', why: string): Question | null {
  const rows = trials.slice(0, 6).map((t, i) => ({ i, v: t.values[col.key] }));
  if (rows.length < 2) return null;
  const sorted = [...rows].sort((a, b) => (which === 'largest' ? b.v - a.v : a.v - b.v));
  if (Math.abs(sorted[0].v - sorted[1].v) < 1e-9 * Math.max(1, Math.abs(sorted[0].v))) return null;
  return {
    id,
    type: 'mcq',
    prompt: which === 'largest' ? T`Look at your data table. Which trial has the largest “${name(col)}”?` : T`Look at your data table. Which trial has the smallest “${name(col)}”?`,
    options: rows.map((r) => T`Trial ${r.i + 1} (${sig(r.v)} ${col.unit})`),
    answer: sorted[0].i,
    explanation: why,
    hint: T`Compare the “${name(col)}” column row by row.`,
  };
}

/**
 * "From trial A to trial B, x changed by a factor of k. By what factor did y change?"
 * Uses the pair of trials whose x values differ the most. The answer is computed from the student's data.
 */
export function qFactor(id: string, trials: ExperimentTrial[], x: Column, y: Column, law: string): Question | null {
  let best: { a: number; b: number; ratio: number } | null = null;
  for (let a = 0; a < trials.length; a++) {
    for (let b = 0; b < trials.length; b++) {
      const xa = trials[a].values[x.key];
      const xb = trials[b].values[x.key];
      const ya = trials[a].values[y.key];
      const yb = trials[b].values[y.key];
      if (a === b || !(xa > 0) || !(xb > xa) || !(ya > 0) || !(yb > 0)) continue;
      const ratio = xb / xa;
      if (!best || ratio > best.ratio) best = { a, b, ratio };
    }
  }
  if (!best || best.ratio < 1.15) return null;
  const ya = trials[best.a].values[y.key];
  const yb = trials[best.b].values[y.key];
  const xa = trials[best.a].values[x.key];
  const xb = trials[best.b].values[x.key];
  const A = best.a + 1;
  const B = best.b + 1;
  return {
    id,
    type: 'numeric',
    prompt: T`Compare trial ${A} and trial ${B}. “${name(x)}” went from ${sig(xa)} to ${sig(xb)} ${x.unit} (× ${sig(best.ratio)}). By what factor did “${name(y)}” change? (Divide the trial ${B} value by the trial ${A} value.)`,
    answer: yb / ya,
    unit: '×',
    tolerance: 0.04,
    steps: [T`“${name(y)}” in trial ${B}: ${sig(yb, 4)} ${y.unit}`, T`“${name(y)}” in trial ${A}: ${sig(ya, 4)} ${y.unit}`, T`Factor = ${sig(yb, 4)} / ${sig(ya, 4)} = ${sig(yb / ya)}`],
    explanation: law,
    hint: T`Divide the later value by the earlier value. A factor below 1 means it decreased.`,
  };
}

/** A calculation on one row of the student's data. */
export function qCompute(id: string, prompt: string, answer: number, unit: string, steps: string[], explanation: string, tolerance = 0.03): Question {
  return { id, type: 'numeric', prompt, answer, unit, tolerance, steps, explanation, hint: T`Use the values from the row named in the question.` };
}

export const compact = (qs: (Question | null)[]) => qs.filter((q): q is Question => q !== null);
export { sig };
