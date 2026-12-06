import type { Question } from '../types';

export type Response =
  | { type: 'choice'; index: number | null }
  | { type: 'bool'; value: boolean | null }
  | { type: 'text'; value: string }
  | { type: 'match'; pairs: Record<number, number> }
  /** Indices of `items` in the order the student placed them. */
  | { type: 'order'; order: number[] };

export function emptyResponse(q: Question): Response {
  switch (q.type) {
    case 'mcq':
    case 'formula':
    case 'graph':
    case 'spot':
    case 'pickgraph':
    case 'arrow':
      return { type: 'choice', index: null };
    case 'order':
    case 'tiles':
      return { type: 'order', order: [] };
    case 'truefalse':
      return { type: 'bool', value: null };
    case 'fill':
    case 'numeric':
      return { type: 'text', value: '' };
    case 'match':
      return { type: 'match', pairs: {} };
  }
}

const SUPERSCRIPT: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };

/**
 * Parses what students actually type: "2,500", "2.5", "−40", "3e8", "3 × 10^8", "3x10⁸", "1.6E-19".
 */
export function parseNumber(input: string): number | null {
  let s = input.trim().replace(/[−–]/g, '-').replace(/\s+/g, '');
  if (!s) return null;
  // A run of superscript characters is an exponent: 10⁻¹⁹ → 10^-19.
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (run) => `^${[...run].map((c) => SUPERSCRIPT[c]).join('')}`);
  // Scientific notation needs an explicit caret, so that plain numbers such as 100 or 1029 stay plain numbers.
  s = s.replace(/[×x*·]10\^(-?\d+)/i, 'e$1');
  s = s.replace(/^10\^(-?\d+)$/, '1e$1');
  // Comma: thousands separator if followed by exactly 3 digits, else decimal comma.
  if (/,/.test(s) && !/\./.test(s)) s = /,\d{3}(?!\d)/.test(s) ? s.replace(/,/g, '') : s.replace(',', '.');
  else s = s.replace(/,/g, '');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function isComplete(q: Question, r: Response): boolean {
  switch (r.type) {
    case 'choice':
      return r.index !== null;
    case 'bool':
      return r.value !== null;
    case 'text':
      return parseNumber(r.value) !== null;
    case 'match':
      return q.type === 'match' && Object.keys(r.pairs).length === q.pairs.length;
    case 'order':
      return (q.type === 'order' && r.order.length === q.items.length) || (q.type === 'tiles' && r.order.length === q.tiles.length);
  }
}

/** v10: the tile bank of a tiles question: the correct tiles, then the distractors. */
export const tilePool = (q: { tiles: string[]; extra: string[] }) => [...q.tiles, ...q.extra];

export function grade(q: Question, r: Response): boolean {
  switch (q.type) {
    case 'mcq':
    case 'formula':
    case 'graph':
    case 'spot':
    case 'pickgraph':
    case 'arrow':
      return r.type === 'choice' && r.index === q.answer;
    case 'order':
      return r.type === 'order' && r.order.length === q.items.length && r.order.every((v, i) => v === i);
    case 'tiles': {
      // Tiles are compared by what they say, so two identical tiles are interchangeable.
      const pool = tilePool(q);
      return r.type === 'order' && r.order.length === q.tiles.length && r.order.every((v, i) => pool[v] === q.tiles[i]);
    }
    case 'truefalse':
      return r.type === 'bool' && r.value === q.answer;
    case 'fill':
    case 'numeric': {
      if (r.type !== 'text') return false;
      const n = parseNumber(r.value);
      if (n === null) return false;
      const tol = q.tolerance ?? 0.02;
      return q.answer === 0 ? Math.abs(n) < 1e-9 : Math.abs(n - q.answer) <= Math.abs(q.answer) * tol + 1e-12;
    }
    case 'match':
      return r.type === 'match' && q.pairs.every((_, i) => r.pairs[i] === i);
  }
}

/** Formats a number for display in feedback, using ×10ⁿ for very large/small values. */
export function formatAnswer(n: number): string {
  if (n !== 0 && (Math.abs(n) >= 1e6 || Math.abs(n) < 1e-3)) {
    const exp = Math.floor(Math.log10(Math.abs(n)));
    const mant = +(n / 10 ** exp).toFixed(2);
    const sup = String(exp).replace(/[-0-9]/g, (c) => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' })[c as '0']!);
    return `${mant} × 10${sup}`;
  }
  return `${+n.toFixed(4)}`;
}

export function correctAnswerText(q: Question): string {
  switch (q.type) {
    case 'mcq':
    case 'formula':
    case 'graph':
      return q.options[q.answer];
    case 'truefalse':
      return q.answer ? 'True' : 'False';
    case 'fill':
      return `${formatAnswer(q.answer)}${q.unit ? ` ${q.unit}` : ''}`;
    case 'numeric':
      return `${formatAnswer(q.answer)} ${q.unit}`;
    case 'match':
      return q.pairs.map((p) => `${p.left} → ${p.right}`).join(' · ');
    case 'order':
      return q.items.map((it, i) => `${i + 1}. ${it}`).join('  ');
    case 'spot':
      return `Line ${q.answer + 1}: ${q.lines[q.answer]}`;
    case 'tiles':
      return q.tiles.join(' ');
    case 'pickgraph':
      return `Graph ${q.answer + 1}`;
    case 'arrow':
      return `Arrow ${q.answer + 1}`;
  }
}

/** The student's answer as display text, stored with a mistake so it can be reviewed later. */
export function responseText(q: Question, r: Response): string {
  switch (r.type) {
    case 'choice':
      if (r.index === null) return '';
      if (q.type === 'pickgraph') return `Graph ${r.index + 1}`;
      if (q.type === 'arrow') return `Arrow ${r.index + 1}`;
      return q.type === 'spot' ? `Line ${r.index + 1}: ${q.lines[r.index]}` : 'options' in q ? q.options[r.index] : '';
    case 'bool':
      return r.value === null ? '' : r.value ? 'True' : 'False';
    case 'text':
      return `${r.value.trim()}${'unit' in q && q.unit ? ` ${q.unit}` : ''}`;
    case 'match':
      return q.type === 'match' ? q.pairs.map((p, i) => `${p.left} → ${r.pairs[i] !== undefined ? q.pairs[r.pairs[i]].right : '?'}`).join(' · ') : '';
    case 'order':
      if (q.type === 'tiles') return r.order.map((v) => tilePool(q)[v]).join(' ');
      return q.type === 'order' ? r.order.map((v, i) => `${i + 1}. ${q.items[v]}`).join('  ') : '';
  }
}
