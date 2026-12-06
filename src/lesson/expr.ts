/**
 * A small evaluator for the formulas PhyLingo writes in its problems, such as `a = (F_push − f) / m`,
 * `v = √(u² + 2·a·s)` or `v = m₁u₁ / (m₁ + m₂)`. It knows + − × · / ^ ², ½, √(…), brackets and
 * implicit multiplication between symbols. It never uses eval. Returns null for anything it cannot read.
 */
export function evaluateFormula(formula: string, vars: Record<string, number>): number | null {
  const rhs = formula.includes('=') ? formula.slice(formula.lastIndexOf('=') + 1) : formula;
  const tokens = tokenize(rhs, Object.keys(vars));
  if (!tokens) return null;
  let i = 0;
  const peek = () => tokens[i];
  const take = () => tokens[i++];

  // expr := term (('+' | '-') term)*
  const expr = (): number | null => {
    let v = term();
    while (v !== null && (peek()?.op === '+' || peek()?.op === '-')) {
      const op = take().op;
      const r = term();
      if (r === null) return null;
      v = op === '+' ? v + r : v - r;
    }
    return v;
  };
  // term := unary (('*' | '/' | implicit) unary)*
  const term = (): number | null => {
    let v = unary();
    for (;;) {
      if (v === null) return null;
      const t = peek();
      if (t?.op === '*' || t?.op === '/') {
        take();
        const r = unary();
        if (r === null) return null;
        v = t.op === '*' ? v * r : v / r;
      } else if (t && (t.num !== undefined || t.name !== undefined || t.op === '(' || t.op === 'sqrt')) {
        const r = unary();
        if (r === null) return null;
        v = v * r;
      } else return v;
    }
  };
  // unary := '-' unary | power
  const unary = (): number | null => {
    if (peek()?.op === '-') {
      take();
      const v = unary();
      return v === null ? null : -v;
    }
    return power();
  };
  // power := atom ('^' unary)?
  const power = (): number | null => {
    const base = atom();
    if (base === null) return null;
    if (peek()?.op === '^') {
      take();
      const e = unary();
      return e === null ? null : Math.pow(base, e);
    }
    return base;
  };
  const atom = (): number | null => {
    const t = take();
    if (!t) return null;
    if (t.num !== undefined) return t.num;
    if (t.name !== undefined) return vars[t.name] ?? null;
    if (t.op === '(' || t.op === 'sqrt') {
      const v = expr();
      if (take()?.op !== ')') return null;
      return v === null ? null : t.op === 'sqrt' ? Math.sqrt(v) : v;
    }
    return null;
  };

  const v = expr();
  return v !== null && i === tokens.length && Number.isFinite(v) ? v : null;
}

interface Token {
  num?: number;
  name?: string;
  op?: string;
}

function tokenize(src: string, names: string[]): Token[] | null {
  const s = src.replace(/[·×]/g, '*').replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/½/g, '(1/2)');
  const byLength = [...names].sort((a, b) => b.length - a.length);
  const out: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (s.startsWith('√(', i)) {
      out.push({ op: 'sqrt' });
      i += 2;
      continue;
    }
    if ('+-*/^()'.includes(c)) {
      out.push({ op: c });
      i++;
      continue;
    }
    const num = /^\d+(\.\d+)?/.exec(s.slice(i));
    if (num) {
      out.push({ num: Number(num[0]) });
      i += num[0].length;
      continue;
    }
    const name = byLength.find((n) => s.startsWith(n, i));
    if (name) {
      out.push({ name });
      i += name.length;
      continue;
    }
    // An unknown single symbol, such as g when it is not listed: let the caller supply it.
    const sym = /^\p{L}[₀-₉]*/u.exec(s.slice(i));
    if (!sym) return null;
    out.push({ name: sym[0] });
    i += sym[0].length;
  }
  return out;
}

/** Splits an answer such as "4 m/s²" or "4,5" into its number and the unit typed after it (if any). */
export function splitAnswer(input: string): { number: string; unit: string } {
  const m = /^\s*([-+−]?[\d.,\s]*\d(?:[eE][-+]?\d+)?(?:\s*[×x·*]\s*10\s*\^?\s*[-−]?\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?)\s*(.*)$/.exec(input);
  if (!m) return { number: input, unit: '' };
  return { number: m[1].trim(), unit: m[2].trim() };
}

/** Units compared loosely: spaces, the multiplication dot and caret exponents do not matter. */
export const sameUnit = (a: string, b: string) => {
  const n = (u: string) => u.replace(/\s+/g, '').replace(/[·*]/g, '').replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\^-1/g, '⁻¹');
  return n(a) === n(b);
};
