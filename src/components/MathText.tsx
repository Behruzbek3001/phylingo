import { Fragment, type ReactNode } from 'react';

/**
 * PhyLingo writes formulas in plain text (`Δx = x_final − x_initial`, `a = F_net / m`, `x^2`,
 * `KE = ½mv²`). This module typesets them the way a physics textbook does:
 *
 *   • variables are italic (x, v, m, θ); labels in subscripts are small and upright (x_final, F_net);
 *   • numbers, units (m, m/s², kg), operators, Δ and function names (sin, ln) are upright;
 *   • hyphens used as minus signs become a true minus (−);
 *   • every formula gets a spoken version for screen readers and Piko's narration.
 *
 * Notation understood:
 *   symbol_sub      → subscript (letters/digits), e.g. x_final, v_0, μ_k
 *   symbol_{a b}    → subscript with spaces; `_{\text{final}}` is accepted too
 *   symbol^2, ^-1   → superscript (digits with an optional sign), ^{…} for anything else
 * Unicode sub/superscripts already in the text (v², R₁) are kept as they are.
 *
 * In running text (explanations, prompts, hints) the formulas are found automatically: a stretch
 * around `=`, `≈`, `≤`, `≥`, `<`, `>` made of symbols, numbers and units, or a single symbol with a
 * subscript, superscript or Δ. Ordinary words stay in the text font.
 */

const LETTERS = 'A-Za-zα-ωΑ-Ωµ';
const RUN = new RegExp(`^[${LETTERS}]+`);
const WORDISH = new RegExp(`^[${LETTERS}ʻʼ’']+`);
// Subscript labels may be Uzbek words with an okina (x_boshlangʻich).
const SUBSCRIPT = /^_(\{[^}]*\}|[A-Za-z0-9α-ω][A-Za-z0-9α-ωʻʼ’]*)/;
const SUPERSCRIPT = /^\^(\{[^}]*\}|[-−]?[0-9]+)/;
const NUMBER = /^\d+(?:[.,]\d+)*/;
const UNIT_RUN = /^(?:[A-Za-zΩμµ°%]+|[/·⋅]|[²³¹⁰⁴-⁹⁻]+|\^[-−]?\d)+/;
const RELATION = '=≈≤≥<>∝≠';
const OPERATORS = '+-−×÷·⋅/()[]½√²³¹⁰⁴⁵⁶⁷⁸⁹⁻₀₁₂₃₄₅₆₇₈₉|';

/** Short words that are prose, never a product of variables. English and Uzbek. */
const STOP = new Set([
  'to', 'in', 'of', 'the', 'and', 'so', 'is', 'at', 'on', 'or', 'by', 'if', 'for', 'per', 'are', 'its', 'it', 'be', 'as', 'an', 'we',
  'up', 'not', 'but', 'was', 'has', 'can', 'you', 'all', 'one', 'two', 'why', 'how', 'any', 'use', 'get', 'now', 'out', 'off', 'yes', 'no',
  'car', 'box', 'air', 'sun', 'ice', 'sea', 'bus', 'cup', 'toy', 'top', 'end', 'its', 'new', 'old', 'big', 'day', 'way', 'see', 'set',
  'va', 'bu', 'da', 'ga', 'ni', 'ham', 'deb', 'esa', 'bir', 'har', 'shu', 'dan', 'yoʻq', 'ha', 'ya',
  'son', 'kun', 'yil', 'suv', 'yer', 'tez', 'eng', 'bor', 'kam', 'koʻp', 'uch', 'oy', 'men', 'siz', 'biz', 'qor', 'muz', 'tok',
]);
/** Upright multi-letter names: functions and standard abbreviations. */
const UPRIGHT_NAMES = new Set(['sin', 'cos', 'tan', 'ln', 'log', 'exp', 'max', 'min', 'lim', 'KE', 'PE', 'GPE', 'EPE', 'EMF', 'emf', 'AC', 'DC', 'SI', 'SHM', 'MA', 'MY', 'kWh']);
/** Capital Greek letters used as operators are upright (Δx, ΣF); π is a constant. */
const UPRIGHT_LETTERS = new Set(['Δ', 'Σ', 'Π', 'π', 'Ω', '∇']);
/** Single letters that are words when followed by another word ("a ball", "u bilan"). */
const ARTICLES = new Set(['a', 'A', 'I', 'u', 'o']);

const stripBraces = (s: string) => (s.startsWith('{') ? s.slice(1, -1) : s);
const cleanLatex = (s: string) =>
  s
    .replace(/\\(?:text|mathrm|textrm)\{([^}]*)\}/g, '$1')
    .replace(/\\Delta\s?/g, 'Δ')
    .replace(/\\Sigma\s?/g, 'Σ')
    .replace(/\\(?:cdot)\s?/g, '·')
    .replace(/\\times\s?/g, '×')
    .replace(/\\theta/g, 'θ')
    .replace(/\\lambda/g, 'λ')
    .replace(/\\mu/g, 'μ')
    .replace(/\\rho/g, 'ρ')
    .replace(/\\omega/g, 'ω')
    .replace(/\\pi/g, 'π');

/** Is this letter run an ordinary word (upright) rather than one or more variables (italic)? */
function isWord(run: string, after: string) {
  if (run.length === 1) return ARTICLES.has(run) && new RegExp(`^\\s+[${LETTERS}ʻ]{2,}`).test(after) && !/^\s+(?:sin|cos|tan|ln)\b/.test(after);
  if (UPRIGHT_NAMES.has(run)) return true;
  if (STOP.has(run.toLowerCase())) return true;
  return run.length >= 4 || /^[A-Z][a-z]{2,}$/.test(run);
}

function renderSub(raw: string, key: string): ReactNode {
  const s = cleanLatex(stripBraces(raw));
  // Labels (final, net, max, two-letter labels like "in") are upright; one-letter indices are italic.
  if (/^[0-9]+$/.test(s)) return <sub key={key}>{s}</sub>;
  if (/^[A-Za-zα-ω]$/.test(s)) return <sub key={key}><i className="mv">{s}</i></sub>;
  return <sub key={key} className="math-sub-word">{s}</sub>;
}

function renderSup(raw: string, key: string): ReactNode {
  const s = stripBraces(raw).replace(/-/g, '−');
  return <sup key={key}>{/^[−]?[0-9]+$/.test(s) ? s : typeset(s, `${key}s`)}</sup>;
}

/**
 * Typesets a formula. `unitAfterNumber` lets letters that follow a number be read as a unit
 * (`25 m`, `9.8 m/s²`), which keeps them upright.
 */
function typeset(src: string, keyPrefix: string): ReactNode[] {
  const s = cleanLatex(src);
  const out: ReactNode[] = [];
  let k = 0;
  let i = 0;
  let afterNumber = false;
  const key = () => `${keyPrefix}${k++}`;
  while (i < s.length) {
    const rest = s.slice(i);
    const c = s[i];
    if (/\s/.test(c)) {
      out.push(c);
      i++;
      continue;
    }
    const num = NUMBER.exec(rest);
    if (num) {
      out.push(num[0]);
      i += num[0].length;
      afterNumber = true;
      continue;
    }
    if (afterNumber && /[A-Za-zΩμµ°%]/.test(c)) {
      const unit = UNIT_RUN.exec(rest)![0];
      // A unit stops before a word that follows it ("40 m in the …"): only take the first word.
      const first = /^[A-Za-zΩμµ°%]+/.exec(unit)![0];
      const take = isWord(first, s.slice(i + first.length)) && first.length > 3 ? '' : unit;
      if (take) {
        out.push(
          <span key={key()} className="math-unit">
            {take.replace(/\^(-?\d)/g, (_m, p: string) => p).replace(/-/g, '−')}
          </span>,
        );
        i += take.length;
        afterNumber = false;
        continue;
      }
    }
    afterNumber = false;
    if (UPRIGHT_LETTERS.has(c)) {
      out.push(c);
      i++;
      continue;
    }
    const run = RUN.exec(rest);
    if (run) {
      let word = run[0];
      // A Uzbek word with an apostrophe-letter (boʻladi) is still one word.
      const wordish = WORDISH.exec(rest)![0];
      if (wordish.length > word.length) word = wordish;
      const after = s.slice(i + word.length);
      if (isWord(word, after)) out.push(word);
      else out.push(<i key={key()} className="mv">{word}</i>);
      i += word.length;
      const sub = SUBSCRIPT.exec(s.slice(i));
      if (sub) {
        out.push(renderSub(sub[1], key()));
        i += sub[0].length;
      }
      const sup = SUPERSCRIPT.exec(s.slice(i));
      if (sup) {
        out.push(renderSup(sup[1], key()));
        i += sup[0].length;
      }
      continue;
    }
    const sup = SUPERSCRIPT.exec(rest);
    if (sup) {
      out.push(renderSup(sup[1], key()));
      i += sup[0].length;
      continue;
    }
    if (c === '-') {
      // A hyphen between two letters is a hyphen (x-axis); anywhere else in a formula it is a minus.
      const prev = s[i - 1] ?? '';
      const next = s[i + 1] ?? '';
      out.push(/[A-Za-z]/.test(prev) && /[A-Za-z]/.test(next) ? '-' : '−');
      i++;
      continue;
    }
    out.push(c);
    i++;
  }
  // Merge neighbouring strings so the DOM stays small.
  const merged: ReactNode[] = [];
  for (const n of out) {
    if (typeof n === 'string' && typeof merged[merged.length - 1] === 'string') merged[merged.length - 1] += n;
    else merged.push(n);
  }
  return merged;
}

interface Token {
  kind: 'space' | 'num' | 'rel' | 'op' | 'sym' | 'unit' | 'word' | 'stop';
  start: number;
  end: number;
  /** A symbol written with Δ, a subscript or a superscript (x_final, Δt, m^2). */
  marked?: boolean;
}

/** Splits running text into tokens and decides which ones can be part of a formula. */
function tokenize(text: string): Token[] {
  const toks: Token[] = [];
  let i = 0;
  let lastNonSpace: Token | undefined;
  while (i < text.length) {
    const rest = text.slice(i);
    const c = text[i];
    const push = (t: Token) => {
      toks.push(t);
      if (t.kind !== 'space') lastNonSpace = t;
      i = t.end;
    };
    if (/\s/.test(c)) {
      push({ kind: 'space', start: i, end: i + 1 });
      continue;
    }
    const num = NUMBER.exec(rest);
    if (num) {
      push({ kind: 'num', start: i, end: i + num[0].length });
      continue;
    }
    if (RELATION.includes(c)) {
      push({ kind: 'rel', start: i, end: i + 1 });
      continue;
    }
    if (UPRIGHT_LETTERS.has(c) && c !== 'π' && c !== 'Ω' && RUN.test(text.slice(i + 1))) {
      // Δx, Δt, ΣF: the operator and its variable are one symbol.
      const run = WORDISH.exec(text.slice(i + 1))![0];
      // Δt, Δv_x: up to two letters; Δvaqt ("change in time"): the whole word.
      let end = i + 1 + (run.length >= 4 ? run.length : Math.min(run.length, 2));
      const sub = SUBSCRIPT.exec(text.slice(end));
      if (sub) end += sub[0].length;
      push({ kind: 'sym', start: i, end, marked: true });
      continue;
    }
    const wordish = WORDISH.exec(rest);
    if (wordish) {
      let end = i + wordish[0].length;
      const word = wordish[0];
      const afterNum = lastNonSpace?.kind === 'num' && (toks[toks.length - 1]?.kind === 'num' || toks[toks.length - 1]?.kind === 'space');
      if (afterNum && /^[A-Za-zΩμµ°]{1,3}$/.test(word)) {
        const unit = UNIT_RUN.exec(rest)![0];
        push({ kind: 'unit', start: i, end: i + unit.length });
        continue;
      }
      const sub = SUBSCRIPT.exec(text.slice(end));
      if (sub) end += sub[0].length;
      const sup = SUPERSCRIPT.exec(text.slice(end));
      if (sup) end += sup[0].length;
      const marked = !!sub || !!sup;
      if (UPRIGHT_NAMES.has(word)) {
        push({ kind: 'sym', start: i, end });
        continue;
      }
      if (!marked && isWord(word, text.slice(end))) {
        push({ kind: STOP.has(word.toLowerCase()) || ARTICLES.has(word) ? 'stop' : 'word', start: i, end });
        continue;
      }
      // Only short runs can be products of variables (mv, mgh, qE); a marked word (C_Lmax) is fine.
      push({ kind: word.length <= 3 || marked ? 'sym' : 'word', start: i, end, marked });
      continue;
    }
    if (OPERATORS.includes(c)) {
      push({ kind: 'op', start: i, end: i + 1 });
      continue;
    }
    push({ kind: 'word', start: i, end: i + 1 });
  }
  return toks;
}

const MATHY = new Set<Token['kind']>(['num', 'rel', 'op', 'sym', 'unit']);

/** Finds the stretches of running text that are formulas. */
function findFormulas(text: string): Array<[number, number]> {
  const toks = tokenize(text);
  const spans: Array<[number, number]> = [];
  const mathy = (t: Token | undefined) => !!t && (MATHY.has(t.kind) || t.kind === 'space');
  for (let r = 0; r < toks.length; r++) {
    if (toks[r].kind !== 'rel') continue;
    // Expand left and right over formula tokens, never across an unmatched bracket.
    let a = r;
    for (let depth = 0; a > 0 && mathy(toks[a - 1]); a--) {
      const ch = text[toks[a - 1].start];
      if (ch === ')' || ch === ']') depth++;
      else if (ch === '(' || ch === '[') {
        if (depth === 0) break;
        depth--;
      }
    }
    // "Magnification = f_objective / f_eyepiece": a named quantity at the start of a sentence (or
    // after a bracket) may stand on the left. In mid-sentence the formula starts at the relation.
    if (!toks.slice(a, r).some((t) => t.kind === 'sym' || t.kind === 'num')) {
      a = r;
      let w = r - 1;
      while (w >= 0 && toks[w].kind === 'space') w--;
      if (w >= 0 && toks[w].kind === 'word' && /^[A-Za-zʻ’']+$/.test(text.slice(toks[w].start, toks[w].end))) {
        const before = text.slice(0, toks[w].start);
        if (/(^|[.:;(\n]\s*)$/.test(before)) a = w;
      }
    }
    let b = r;
    for (let depth = 0; b < toks.length - 1 && mathy(toks[b + 1]); b++) {
      const ch = text[toks[b + 1].start];
      if (ch === '(' || ch === '[') depth++;
      else if (ch === ')' || ch === ']') {
        if (depth === 0) break;
        depth--;
      }
    }
    // A sentence full stop or comma ends a formula: "… = −40 m. The sign …".
    for (let j = r + 1; j <= b; j++) {
      const ch = text.slice(toks[j].start, toks[j].end);
      if (toks[j].kind === 'op' && ch === '/' && toks[j + 1]?.kind === 'space' && toks[j - 1]?.kind === 'space') continue;
      if (/^[.,;:]$/.test(ch)) {
        b = j - 1;
        break;
      }
    }
    // The left side needs a symbol or number; the right side needs something after the relation.
    if (!toks.slice(r + 1, b + 1).some((t) => t.kind !== 'space' && t.kind !== 'rel')) continue;
    spans.push(trim(text, toks, a, b));
  }
  // Lone marked symbols: x_final, Δt, F_net, m^2 in a sentence.
  for (const t of toks) if (t.kind === 'sym' && t.marked) spans.push([t.start, t.end]);
  spans.sort((p, q) => p[0] - q[0]);
  const merged: Array<[number, number]> = [];
  for (const sp of spans) {
    const last = merged[merged.length - 1];
    if (last && sp[0] <= last[1]) last[1] = Math.max(last[1], sp[1]);
    else merged.push([...sp]);
  }
  return merged;
}

/** Trims spaces and unbalanced brackets from the ends of a formula stretch. */
function trim(text: string, toks: Token[], a: number, b: number): [number, number] {
  while (a < b && (toks[a].kind === 'space' || /^[)\]]$/.test(text.slice(toks[a].start, toks[a].end)))) a++;
  let start = toks[a].start;
  let end = toks[b].end;
  const open: number[] = [];
  for (let i = start; i < end; i++) {
    if (text[i] === '(' || text[i] === '[') open.push(i);
    else if ((text[i] === ')' || text[i] === ']') && open.length) open.pop();
  }
  if (open.length) end = open[0];
  while (end > start && /[\s(\[+−×÷·/=≈<>≤≥-]/.test(text[end - 1])) end--;
  while (start < end && /\s/.test(text[start])) start++;
  return [start, end];
}

/** Renders running text with any formulas in it typeset. */
export function renderMathInline(text: string, keyPrefix = 'm'): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const [a, b] of findFormulas(text)) {
    if (a > last) out.push(text.slice(last, a));
    const f = text.slice(a, b);
    out.push(
      <span key={`${keyPrefix}${k}`} className={`math math-inline${f.length <= 28 ? ' math-nowrap' : ''}`} role="math" aria-label={mathToSpeech(f)}>
        <span aria-hidden="true">{typeset(f, `${keyPrefix}${k}-`)}</span>
      </span>,
    );
    k++;
    last = b;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export const hasMathNotation = (text: string) => findFormulas(text).length > 0;

type SpeechLang = 'en' | 'uz';
const SUB_WORDS: Record<SpeechLang, Record<string, string>> = {
  en: { net: 'net', final: 'final', initial: 'initial', max: 'maximum', min: 'minimum', esc: 'escape', total: 'total', in: 'in', out: 'out' },
  uz: { net: 'natijaviy', final: 'oxirgi', initial: 'boshlangʻich', max: 'maksimal', min: 'minimal', esc: 'qochish', total: 'umumiy', in: 'kirish', out: 'chiqish', oxirgi: 'oxirgi', boshlangʻich: 'boshlangʻich' },
};

/** Unit words per language: units are read as words after a number ("9.8 metres per second squared"). */
const UNIT_WORDS: Record<SpeechLang, Array<[RegExp, string]>> = {
  en: [
    [/m\/s²|m\/s\^2|m s⁻²/, 'metres per second squared'], [/m\/s/, 'metres per second'], [/km\/h/, 'kilometres per hour'],
    [/kg/, 'kilograms'], [/km/, 'kilometres'], [/cm/, 'centimetres'], [/mm/, 'millimetres'], [/Hz/, 'hertz'], [/Pa/, 'pascals'],
    [/°C/, 'degrees Celsius'], [/Ω/, 'ohms'], [/m²|m\^2/, 'square metres'], [/m³|m\^3/, 'cubic metres'], [/N·m|N m/, 'newton metres'],
    [/eV/, 'electronvolts'], [/m/, 'metres'], [/s/, 'seconds'], [/N/, 'newtons'], [/J/, 'joules'], [/W/, 'watts'], [/V/, 'volts'],
    [/A/, 'amperes'], [/K/, 'kelvin'], [/C/, 'coulombs'], [/T/, 'tesla'], [/g/, 'grams'],
  ],
  uz: [
    [/m\/s²|m\/s\^2|m s⁻²/, 'metr taqsim sekund kvadrat'], [/m\/s/, 'metr taqsim sekund'], [/km\/h/, 'kilometr taqsim soat'],
    [/kg/, 'kilogramm'], [/km/, 'kilometr'], [/cm/, 'santimetr'], [/mm/, 'millimetr'], [/Hz/, 'gers'], [/Pa/, 'paskal'],
    [/°C/, 'gradus Selsiy'], [/Ω/, 'om'], [/m²|m\^2/, 'kvadrat metr'], [/m³|m\^3/, 'kub metr'], [/N·m|N m/, 'nyuton metr'],
    [/eV/, 'elektronvolt'], [/m/, 'metr'], [/s/, 'sekund'], [/N/, 'nyuton'], [/J/, 'joul'], [/W/, 'vatt'], [/V/, 'volt'],
    [/A/, 'amper'], [/K/, 'kelvin'], [/C/, 'kulon'], [/T/, 'tesla'], [/g/, 'gramm'],
  ],
};
const UNIT_RE = /(\d)\s*(m\/s²|m\/s\^2|m s⁻²|m\/s|km\/h|kg|km|cm|mm|Hz|Pa|°C|Ω|m²|m\^2|m³|m\^3|N·m|eV|m|s|N|J|W|V|A|K|C|T|g)(?![A-Za-zʻʼ’])/g;

/** Denominators of compound units ("kg/m³"), read in the singular after "per" (or "taqsim"). */
const PER_WORDS: Record<SpeechLang, Record<string, string>> = {
  en: { 'm³': 'cubic metre', 'm^3': 'cubic metre', 'cm³': 'cubic centimetre', 'm²': 'square metre', 'm^2': 'square metre', m: 'metre', s: 'second', 's²': 'second squared', kg: 'kilogram', g: 'gram', K: 'kelvin', '°C': 'degree Celsius', h: 'hour', mol: 'mole', A: 'ampere', C: 'coulomb' },
  uz: { 'm³': 'kub metr', 'm^3': 'kub metr', 'cm³': 'kub santimetr', 'm²': 'kvadrat metr', 'm^2': 'kvadrat metr', m: 'metr', s: 'sekund', 's²': 'sekund kvadrat', kg: 'kilogramm', g: 'gramm', K: 'kelvin', '°C': 'gradus Selsiy', h: 'soat', mol: 'mol', A: 'amper', C: 'kulon' },
};
const PER_RE = /(\d)\s*(kg|g|N|J|W|C|V|Pa|m|cm³|m³)\/(m³|m\^3|cm³|m²|m\^2|s²|kg|mol|°C|m|s|g|K|h|A|C)(?![A-Za-zʻʼ’²³])/g;
const NUMERATOR_WORDS: Record<SpeechLang, Record<string, string>> = {
  en: { kg: 'kilograms', g: 'grams', N: 'newtons', J: 'joules', W: 'watts', C: 'coulombs', V: 'volts', Pa: 'pascals', m: 'metres', 'cm³': 'cubic centimetres', 'm³': 'cubic metres' },
  uz: { kg: 'kilogramm', g: 'gramm', N: 'nyuton', J: 'joul', W: 'vatt', C: 'kulon', V: 'volt', Pa: 'paskal', m: 'metr', 'cm³': 'kub santimetr', 'm³': 'kub metr' },
};

export function speakUnits(s: string, lang: SpeechLang = 'en') {
  const per = lang === 'uz' ? 'taqsim' : 'per';
  return s
    .replace(PER_RE, (m, d: string, a: string, b: string) => {
      // Speeds and accelerations keep their own wording below.
      if (a === 'm' && (b === 's' || b === 's²')) return m;
      return `${d} ${NUMERATOR_WORDS[lang][a]} ${per} ${PER_WORDS[lang][b]}`;
    })
    .replace(UNIT_RE, (_m, d: string, u: string) => {
    for (const [re, w] of UNIT_WORDS[lang]) if (new RegExp(`^(?:${re.source})$`).test(u)) return `${d} ${w}`;
    return `${d} ${u}`;
  });
}

/** Operator and symbol words per language. */
const OP: Record<SpeechLang, Record<string, string>> = {
  en: { sq: ' squared', cube: ' cubed', pow: ' to the power ', root: ' the square root of ', half: ' one half times ', delta: 'change in ', sum: 'sum of ', le: ' is at most ', ge: ' is at least ', approx: ' is approximately ', ne: ' is not equal to ', eq: ' equals ', minus: ' minus ', plus: ' plus ', times: ' times ', div: ' divided by ', pi: ' pi ' },
  uz: { sq: ' kvadrat', cube: ' kub', pow: ' darajasi ', root: ' kvadrat ildiz ', half: ' yarim karra ', delta: 'oʻzgarish ', sum: 'yigʻindisi ', le: ' koʻpi bilan ', ge: ' kamida ', approx: ' taxminan teng ', ne: ' teng emas ', eq: ' teng ', minus: ' minus ', plus: ' plyus ', times: ' karra ', div: ' boʻlingan ', pi: ' pi ' },
};

/** Plain-language reading of a formula, e.g. "x final" instead of "x underscore final", in English or Uzbek. */
export function mathToSpeech(expr: string, meanings: Record<string, string> = {}, lang: SpeechLang = 'en'): string {
  const w = OP[lang];
  let s = cleanLatex(expr);
  // Whole symbols that have a meaning in the variable table are read by their meaning. They are
  // swapped for placeholders first so the words in a meaning are not read as operators.
  const said: string[] = [];
  const syms = Object.keys(meanings).sort((a, b) => b.length - a.length);
  for (const sym of syms) {
    if (!sym.trim() || /,/.test(sym)) continue;
    const esc = sym.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const words = meanings[sym].replace(/\s*\([^)]*\)/g, '').trim();
    s = s.replace(new RegExp(`(^|[^A-Za-z0-9_])${esc}(?![A-Za-z0-9_])`, 'g'), (_m, pre: string) => `${pre} \u0000${said.push(words) - 1}\u0000 `);
  }
  s = speakUnits(s, lang)
    .replace(/([A-Za-zΔΣθμρωληφτεαβγ]+)_(\{[^}]*\}|[A-Za-z0-9][A-Za-z0-9ʻʼ’]*)/g, (_m, a: string, b: string) => `${a} ${SUB_WORDS[lang][stripBraces(b)] ?? stripBraces(b)}`)
    .replace(/\^2|²/g, w.sq)
    .replace(/\^3|³/g, w.cube)
    .replace(/\^(\{[^}]*\}|[-−]?[0-9]+)/g, (_m, p: string) => `${w.pow}${stripBraces(p).replace(/[-−]/, w.minus.trim() + ' ')}`)
    .replace(/√\(/g, `${w.root}(`)
    .replace(/√/g, w.root)
    .replace(/½/g, w.half)
    .replace(/Δ\s?/g, w.delta)
    .replace(/Σ\s?/g, w.sum)
    .replace(/≤/g, w.le)
    .replace(/≥/g, w.ge)
    .replace(/≈/g, w.approx)
    .replace(/≠/g, w.ne)
    .replace(/=/g, w.eq)
    .replace(/(^|[\s(=])[−-](?=\s?[\d(A-Za-z])/g, `$1${w.minus}`)
    .replace(/[−-]/g, w.minus)
    .replace(/\+/g, w.plus)
    .replace(/[×·]/g, w.times)
    .replace(/[/÷]/g, w.div)
    .replace(/π/g, w.pi)
    .replace(/[()]/g, ' ')
    .replace(/[₀₁₂₃₄]/g, (c) => ' ' + '01234'['₀₁₂₃₄'.indexOf(c)])
    .replace(/\u0000(\d+)\u0000/g, (_m, i: string) => said[Number(i)])
    .replace(/\s+/g, ' ')
    .trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * v7: prose that may contain inline math, made ready to be heard in the given language. Words stay
 * as written; only formulas, operators, units and markup are turned into words. "Δx = 40 m" becomes
 * "change in x equals 40 metres" in English and "oʻzgarish x teng 40 metr" in Uzbek.
 */
export function proseToSpeech(text: string, lang: SpeechLang = 'en'): string {
  const w = OP[lang];
  return speakUnits(text.replace(/\*\*/g, ''), lang)
    .replace(/([A-Za-zΔθμρωλ]+)_\{?([A-Za-z0-9ʻʼ’]+)\}?/g, (_m, a: string, b: string) => `${a} ${SUB_WORDS[lang][b] ?? b}`)
    .replace(/²/g, w.sq)
    .replace(/³/g, w.cube)
    .replace(/\^(-?\d+)/g, `${w.pow}$1`)
    .replace(/Δ\s?/g, w.delta)
    .replace(/\s=\s/g, w.eq)
    .replace(/\s[−–]\s/g, w.minus)
    .replace(/(\d)\s?[−–]\s?(?=\d)/g, `$1${w.minus}`)
    .replace(/\s[×·]\s/g, w.times)
    .replace(/\s\/\s/g, w.div)
    .replace(/√/g, w.root)
    .replace(/\s+/g, ' ')
    .trim();
}

/** A whole formula or symbol, typeset with a spoken label. */
export function MathExpr({ expr, className = '', meanings }: { expr: string; className?: string; meanings?: Record<string, string> }) {
  return (
    <span className={`math ${className}`} role="math" aria-label={mathToSpeech(expr, meanings)}>
      <span aria-hidden="true">{typeset(expr, 'f')}</span>
    </span>
  );
}

/** Text that may contain **key terms** and formulas. */
export function MathText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? (
          <strong key={i} className="hl">
            {renderMathInline(p.slice(2, -2), `b${i}-`)}
          </strong>
        ) : (
          <Fragment key={i}>{renderMathInline(p, `t${i}-`)}</Fragment>
        ),
      )}
    </>
  );
}

/** For tests: the formula stretches found in a piece of running text. */
export const _findFormulas = (text: string) => findFormulas(text).map(([a, b]) => text.slice(a, b));
