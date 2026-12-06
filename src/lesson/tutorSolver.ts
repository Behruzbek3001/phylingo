/**
 * PhyLingo's deterministic physics solver for the tutor (v6, rebuilt in v9). It answers school
 * physics with no AI and no API key: a constrained parser reads symbols, numbers and units (keeping
 * each value attached to its unit), converts to SI, checks dimensions, picks one of the curriculum
 * equations in solverLibrary.ts, rearranges it, and explains in English or Uzbek. It also recognises
 * a formula or a law on its own ("F = k · x", "Ohm’s law") and explains what it says and what each
 * symbol means. When something is missing it asks ONE focused question and keeps what it knows for
 * the next turn. It never guesses silently: an assumed unit or constant is stated.
 */
import { CONST, EQUATIONS, KEYS, SI, TARGET_WORDS, display, type Dim, type Equation, type Qty, type SymSpec } from './solverLibrary';

export { EQUATIONS } from './solverLibrary';
export type SolverLang = 'en' | 'uz';
export type SolverMode = 'explain' | 'solve' | 'hint' | 'diagnose' | 'practice' | 'plan';

export interface SolverState {
  /** Known values, by the symbol of `equation` (or by the student's symbol before one is chosen). */
  known: Record<string, Qty>;
  target?: string;
  equation?: string;
}

export type SolverResult =
  | { kind: 'answer'; lines: string[]; steps: string[]; value: number; unit: string; state: SolverState }
  | { kind: 'hint'; lines: string[]; state: SolverState }
  | { kind: 'ask'; lines: string[]; state: SolverState }
  | { kind: 'explain'; lines: string[]; state: SolverState }
  | { kind: 'check'; lines: string[]; state?: SolverState }
  | { kind: 'greeting'; lines: string[] }
  | { kind: 'none' };

// ───────────────────────── units ─────────────────────────

/** [pattern, dimension, factor to SI, label]. Longer and more specific units first. */
const UNITS: [RegExp, Dim, number, string][] = [
  [/^(kg·m\/s|kg m\/s|kg\*m\/s|kg m s⁻¹|N·s|N s|Ns)(?![A-Za-z])/, 'momentum', 1, 'kg·m/s'],
  [/^(m\/s²|m\/s\^2|m\/s2|m s⁻²|m·s⁻²|m\/s\/s)/, 'acceleration', 1, 'm/s²'],
  [/^(cm\/s²|cm\/s\^2)/, 'acceleration', 0.01, 'cm/s²'],
  [/^(N\/kg)/, 'acceleration', 1, 'N/kg'],
  [/^(kN\/m)/, 'stiffness', 1e3, 'kN/m'],
  [/^(N\/cm)/, 'stiffness', 100, 'N/cm'],
  [/^(N\/m|N m⁻¹)(?![²³A-Za-z])/, 'stiffness', 1, 'N/m'],
  [/^(V\/m|N\/C)/, 'efield', 1, 'V/m'],
  [/^(kV\/m)/, 'efield', 1e3, 'kV/m'],
  [/^(N·m|N m|Nm)(?![A-Za-z⁻²])/, 'torque', 1, 'N m'],
  [/^(kg\/m³|kg\/m\^3|kg\/m3|kg m⁻³)/, 'density', 1, 'kg/m³'],
  [/^(g\/cm³|g\/cm\^3|g\/cm3|g\/ml|g\/mL)/, 'density', 1000, 'g/cm³'],
  [/^(J\/\(kg ?[·]?(?:K|°C)\)|J\/kg ?°C|J\/kg ?K|J\/\(kg·K\)|J kg⁻¹ K⁻¹|J\/kg\/K)/, 'shc', 1, 'J/(kg K)'],
  [/^(kJ\/kg)/, 'latent', 1e3, 'kJ/kg'],
  [/^(MJ\/kg)/, 'latent', 1e6, 'MJ/kg'],
  [/^(J\/kg)(?![ ·]?[K°(])/, 'latent', 1, 'J/kg'],
  [/^(Ω ?m|Ω·m|ohm m)(?![A-Za-z])/, 'resistivity', 1, 'Ω m'],
  [/^(km\/h|kmh|km\/soat|kph)/, 'speed', 1 / 3.6, 'km/h'],
  [/^(km\/s)/, 'speed', 1e3, 'km/s'],
  [/^(m\/s|m s⁻¹|m·s⁻¹)/, 'speed', 1, 'm/s'],
  [/^(cm\/s)/, 'speed', 0.01, 'cm/s'],
  [/^(kWh|kW h)/, 'energy', 3.6e6, 'kWh'],
  [/^(MeV)\b/, 'energy', 1.602e-13, 'MeV'],
  [/^(keV)\b/, 'energy', 1.602e-16, 'keV'],
  [/^(eV)\b/, 'energy', 1.602e-19, 'eV'],
  [/^(MJ)\b/, 'energy', 1e6, 'MJ'],
  [/^(kJ)\b/, 'energy', 1e3, 'kJ'],
  [/^(mJ)\b/, 'energy', 1e-3, 'mJ'],
  [/^(J)\b/, 'energy', 1, 'J'],
  [/^(MW)\b/, 'power', 1e6, 'MW'],
  [/^(kW)\b/, 'power', 1e3, 'kW'],
  [/^(mW)\b/, 'power', 1e-3, 'mW'],
  [/^(W)\b/, 'power', 1, 'W'],
  [/^(MPa)\b/, 'pressure', 1e6, 'MPa'],
  [/^(kPa)\b/, 'pressure', 1e3, 'kPa'],
  [/^(Pa)\b/, 'pressure', 1, 'Pa'],
  [/^(atm)\b/, 'pressure', 101325, 'atm'],
  [/^(MN)\b/, 'force', 1e6, 'MN'],
  [/^(kN)\b/, 'force', 1e3, 'kN'],
  [/^(mN)\b/, 'force', 1e-3, 'mN'],
  [/^(N)\b/, 'force', 1, 'N'],
  [/^(kV)\b/, 'voltage', 1e3, 'kV'],
  [/^(mV)\b/, 'voltage', 1e-3, 'mV'],
  [/^(V)\b/, 'voltage', 1, 'V'],
  [/^(mA)\b/, 'current', 1e-3, 'mA'],
  [/^(µA|uA)\b/, 'current', 1e-6, 'µA'],
  [/^(A)\b/, 'current', 1, 'A'],
  [/^(MΩ|Mohm)/, 'resistance', 1e6, 'MΩ'],
  [/^(kΩ|kohm|kOhm)/, 'resistance', 1e3, 'kΩ'],
  [/^(Ω|ohms?|Ohm)/, 'resistance', 1, 'Ω'],
  [/^(GHz)\b/, 'frequency', 1e9, 'GHz'],
  [/^(MHz)\b/, 'frequency', 1e6, 'MHz'],
  [/^(kHz)\b/, 'frequency', 1e3, 'kHz'],
  [/^(Hz)\b/, 'frequency', 1, 'Hz'],
  [/^(mC)\b/, 'charge', 1e-3, 'mC'],
  [/^(µC|uC)\b/, 'charge', 1e-6, 'µC'],
  [/^(nC)\b/, 'charge', 1e-9, 'nC'],
  [/^(C)\b/, 'charge', 1, 'C'],
  [/^(mF)\b/, 'capacitance', 1e-3, 'mF'],
  [/^(µF|uF)\b/, 'capacitance', 1e-6, 'µF'],
  [/^(nF)\b/, 'capacitance', 1e-9, 'nF'],
  [/^(pF)\b/, 'capacitance', 1e-12, 'pF'],
  [/^(F)\b/, 'capacitance', 1, 'F'],
  [/^(mT)\b/, 'bfield', 1e-3, 'mT'],
  [/^(µT|uT)\b/, 'bfield', 1e-6, 'µT'],
  [/^(T)\b/, 'bfield', 1, 'T'],
  [/^(m²|m\^2|m2)(?![A-Za-z0-9])/, 'area', 1, 'm²'],
  [/^(cm²|cm\^2|cm2)(?![A-Za-z0-9])/, 'area', 1e-4, 'cm²'],
  [/^(mm²|mm\^2|mm2)(?![A-Za-z0-9])/, 'area', 1e-6, 'mm²'],
  [/^(m³|m\^3|m3)(?![A-Za-z0-9])/, 'volume', 1, 'm³'],
  [/^(cm³|cm\^3|cm3|ml|mL)(?![A-Za-z0-9])/, 'volume', 1e-6, 'cm³'],
  [/^(L|litres?|liters?|l)(?![A-Za-z0-9])/, 'volume', 1e-3, 'L'],
  [/^(mol)\b/, 'amount', 1, 'mol'],
  [/^(°C|℃|degC)/, 'temperature', 1, '°C'],
  [/^(K)\b/, 'temperature', 1, 'K'],
  [/^(°|deg|degrees?)(?![A-Za-z])/, 'angle', 1, '°'],
  [/^(kg)\b/, 'mass', 1, 'kg'],
  [/^(mg)\b/, 'mass', 1e-6, 'mg'],
  [/^(g)\b/, 'mass', 1e-3, 'g'],
  [/^(tonnes?)\b/, 'mass', 1e3, 'tonne'],
  [/^(km)\b/, 'length', 1e3, 'km'],
  [/^(cm)\b/, 'length', 1e-2, 'cm'],
  [/^(mm)\b/, 'length', 1e-3, 'mm'],
  [/^(µm|um)\b/, 'length', 1e-6, 'µm'],
  [/^(nm)\b/, 'length', 1e-9, 'nm'],
  [/^(m)\b/, 'length', 1, 'm'],
  [/^(ms)\b/, 'time', 1e-3, 'ms'],
  [/^(µs|us)\b/, 'time', 1e-6, 'µs'],
  [/^(min|minutes?|daqiqa|minut)\b/, 'time', 60, 'min'],
  [/^(h|hours?|hrs?|soat)\b/, 'time', 3600, 'h'],
  [/^(days?|kun)\b/, 'time', 86400, 'days'],
  [/^(years?|yrs?|yil)\b/, 'time', 3.156e7, 'years'],
  [/^(s|sec|seconds?|sek|sekund)\b/, 'time', 1, 's'],
];

// ───────────────────────── text ─────────────────────────

const TX = {
  en: {
    finding: (what: string) => `You’re finding the ${what}.`,
    assuming: (what: string, q: string) => `Assuming the ${what} is ${q}`,
    rearrange: (form: string, sym: string) => `Rearrange ${form} for ${sym}.`,
    converted: (from: string, to: string) => `Convert ${from} to ${to}.`,
    taking: (what: string) => `Taking ${what}.`,
    needOne: (target: string, missing: string, sym: string) => `To find the ${target} I also need the ${missing} (${sym}). What is it?`,
    whichTarget: 'Which quantity do you want to find?',
    wrongDim: (sym: string, given: string, gotDim: string, wantDim: string, si: string) => `You gave ${sym} = ${given}, but that is a unit of ${gotDim}, not ${wantDim}. Please check it — did you mean ${si}?`,
    hint: (form: string, method: string) => `Next step: use ${form} — ${method}. Keep the units with each number. What do you get?`,
    greet: 'Hello! I can explain formulas and solve school physics calculations step by step, even when the AI tutor is offline. Try: “F = k · x”, “k = 200 N/m, x = 5 cm, find F” or “a car travels 100 m in 20 s, find its speed”.',
    isLaw: (name: string, form: string) => `${name}: ${form}.`,
    symbols: 'In it:',
    giveMe: (n: number, ex: string) => `Give me ${n === 1 ? 'the other value' : `any ${n} of these values`} (with units) and I’ll calculate the remaining one step by step — for example: “${ex}”.`,
    findWord: 'find',
    knowns: 'Knowns',
    find: 'Find',
    formula: 'Formula',
    substitute: 'Substitute',
    result: 'Result',
    root: ' (then the square root)',
    checkNeedWork: 'Paste your working (each line with an “=”), and I’ll find the first step that goes wrong.',
    allGood: 'I checked each line: the arithmetic is right.',
    firstWrong: (n: number, expr: string, got: string, want: string) => `Line ${n}: ${expr} gives ${want}, not ${got}. Everything before it is right; start again from this line.`,
    noSolution: 'With these numbers the formula has no real answer. Please check the values and their signs.',
  },
  uz: {
    finding: (what: string) => `Siz ${what}ni topyapsiz.`,
    assuming: (what: string, q: string) => `${cap(what)} ${q} deb olsak`,
    rearrange: (form: string, sym: string) => `${form} ni ${sym} ga nisbatan ifodalang.`,
    converted: (from: string, to: string) => `${from} ni ${to} ga oʻtkazing.`,
    taking: (what: string) => `${what} deb olamiz.`,
    needOne: (target: string, missing: string, sym: string) => `${cap(target)}ni topish uchun ${missing} (${sym}) ham kerak. U qanchaga teng?`,
    whichTarget: 'Qaysi kattalikni topmoqchisiz?',
    wrongDim: (sym: string, given: string, gotDim: string, wantDim: string, si: string) => `Siz ${sym} = ${given} deb yozdingiz, lekin bu ${wantDim} emas, ${gotDim} birligi. Iltimos, tekshiring — ${si} demoqchimidingiz?`,
    hint: (form: string, method: string) => `Keyingi qadam: ${form} dan foydalaning — ${method}. Har bir son bilan birligini saqlang. Nima chiqdi?`,
    greet: 'Salom! Men formulalarni tushuntira olaman va maktab fizikasi hisoblarini, hatto AI ustoz ishlamayotganda ham, bosqichma-bosqich yechaman. Masalan: «F = k · x», «k = 200 N/m, x = 5 cm, F ni toping» yoki «mashina 20 s da 100 m yuradi, tezligini toping».',
    isLaw: (name: string, form: string) => `${name}: ${form}.`,
    symbols: 'Unda:',
    giveMe: (n: number, ex: string) => `${n === 1 ? 'Qolgan qiymatni' : `Shulardan istalgan ${n} tasining qiymatini`} (birligi bilan) yozing, men qolganini bosqichma-bosqich hisoblayman — masalan: «${ex}».`,
    findWord: 'ni toping',
    knowns: 'Berilgan',
    find: 'Topish kerak',
    formula: 'Formula',
    substitute: 'Qiymatlarni qoʻyish',
    result: 'Natija',
    root: ' (soʻng kvadrat ildiz)',
    checkNeedWork: 'Yechimingizni yuboring (har bir qatorda «=» boʻlsin), men birinchi xato qadamni topaman.',
    allGood: 'Har bir qatorni tekshirdim: hisob toʻgʻri.',
    firstWrong: (n: number, expr: string, got: string, want: string) => `${n}-qator: ${expr} ${got} emas, ${want} ga teng. Undan oldingi hammasi toʻgʻri; shu qatordan qayta boshlang.`,
    noSolution: 'Bu sonlar bilan formulaning haqiqiy yechimi yoʻq. Iltimos, qiymatlar va ularning ishoralarini tekshiring.',
  },
};
const DIM_WORD: Record<SolverLang, Partial<Record<Dim, string>>> = {
  en: { speed: 'speed', acceleration: 'acceleration', length: 'length', time: 'time', mass: 'mass', force: 'force', energy: 'energy', power: 'power', momentum: 'momentum', voltage: 'voltage', current: 'current', resistance: 'resistance', frequency: 'frequency', stiffness: 'stiffness', pressure: 'pressure', area: 'area', volume: 'volume', density: 'density', charge: 'charge', capacitance: 'capacitance', temperature: 'temperature', torque: 'moment', angle: 'angle' },
  uz: { speed: 'tezlik', acceleration: 'tezlanish', length: 'uzunlik', time: 'vaqt', mass: 'massa', force: 'kuch', energy: 'energiya', power: 'quvvat', momentum: 'impuls', voltage: 'kuchlanish', current: 'tok kuchi', resistance: 'qarshilik', frequency: 'chastota', stiffness: 'bikrlik', pressure: 'bosim', area: 'yuza', volume: 'hajm', density: 'zichlik', charge: 'zaryad', capacitance: 'sigʻim', temperature: 'harorat', torque: 'kuch momenti', angle: 'burchak' },
};
function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ───────────────────────── parsing ─────────────────────────

const NUM = /^[-+−]?\d+(?:[.,]\d+)?(?:\s*[eE]\s*[-+−]?\d+|\s*[×x·*]\s*10\s*\^?\s*[-−]?\d+|\s*×\s*10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?/;
const SUP: Record<string, string> = { '⁻': '-', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };

function toNumber(raw: string): number | null {
  let s = raw.replace(/\s+/g, '').replace(/[−]/g, '-').replace(',', '.');
  s = s.replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, (_m, e: string) => `10^${[...e].map((c) => SUP[c]).join('')}`);
  s = s.replace(/[×x·*]10\^?(-?\d+)$/i, 'e$1');
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export interface ParsedQty {
  value: number;
  dim: Dim | null;
  unit: string | null;
  given: string;
  /** The number as written, before conversion. */
  raw: number;
}

/** "6 kg", "500 g", "2 m/s²", "2" → a quantity (SI) and its dimension (null unit when none was written). */
export function parseQuantity(text: string): ParsedQty | null {
  const t = text.trim();
  const m = NUM.exec(t);
  if (!m) return null;
  const value = toNumber(m[0]);
  if (value === null) return null;
  const rest = t.slice(m[0].length).trim();
  for (const [re, dim, f, label] of UNITS) {
    const u = re.exec(rest);
    if (u) return { value: value * f, dim, unit: label, given: `${fmtNum(value)} ${label}`, raw: value };
  }
  return { value, dim: null, unit: null, given: fmtNum(value), raw: value };
}

interface Parsed {
  values: { sym: string; q: ParsedQty }[];
  loose: ParsedQty[];
  /** A formula written in the message, e.g. "F=kx". */
  formulas: string[];
  target?: { sym?: string; keys?: string[] };
  working: string[];
}

const SYM_RE = /(Δ?[A-Za-zλρθτωεη][A-Za-z]{0,2}(?:[0-9₀-₉½]|_[A-Za-z0-9]+)?)/;
const ASK_WORDS = /\b(find|what is|what's|calculate|work out|determine|solve for|how (?:far|fast|long|high|much|deep|many)|top|toping|topish|topamiz|hisobla|hisoblang|aniqla|aniqlang|qancha|nimaga teng)\b/i;

function parse(input: string): Parsed {
  const text = input.replace(/[–]/g, '-').replace(/μ/g, 'µ').replace(/∆/g, 'Δ').replace(/\s+/g, ' ').trim();
  const out: Parsed = { values: [], loose: [], formulas: [], working: [] };
  out.working = input.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  // "sym = …" assignments; each runs until the next "sym =" or a separator.
  const re = new RegExp(`(?:^|[\\s,;(:])${SYM_RE.source}\\s*=\\s*`, 'g');
  const marks: { sym: string; start: number; end: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) marks.push({ sym: m[1], start: m.index, end: re.lastIndex });
  const spans: [number, number][] = [];
  marks.forEach((mk, i) => {
    const stop = i + 1 < marks.length ? marks[i + 1].start : text.length;
    const raw = text.slice(mk.end, stop).split(/[,;]|\b(?:and|va|find|top\w*|hisobla\w*)\b/i)[0].trim();
    if (/^\?/.test(raw)) {
      out.target = { sym: mk.sym };
      return;
    }
    let q = /^[-+−]?\d/.test(raw) ? parseQuantity(raw) : null;
    // "T = 2π√(L/g)" is a formula, not the value 2.
    if (q && !q.unit && /[A-Za-zπ√(λρθ]/.test(raw.replace(NUM, ''))) q = null;
    if (q) {
      out.values.push({ sym: mk.sym, q });
      spans.push([mk.end, mk.end + raw.length]);
    } else if (/[A-Za-zλρθτΔ]/.test(raw) && !/\d\s*[A-Za-z]{1,3}\s*$/.test(raw)) out.formulas.push(`${mk.sym}=${raw}`);
  });
  // A formula written anywhere ("v² = u² + 2as", "what is F = kx?"), checked against the library.
  for (const seg of text.split(/[,;\n?]|\b(?:and|va)\b/)) {
    if (!seg.includes('=')) continue;
    const words = seg.trim().split(' ');
    for (let i = 0; i < Math.min(words.length, 5); i++) {
      const cand = words.slice(i).join(' ');
      if (FORM_NORMS.has(normFormula(cand))) {
        out.formulas.push(cand);
        break;
      }
    }
  }
  // Numbers with units but no symbol ("a 6 kg box"): kept loose, matched by dimension later.
  const nre = /[-+−]?\d+(?:[.,]\d+)?/g;
  while ((m = nre.exec(text))) {
    const at = m.index;
    if (spans.some(([a, b]) => at >= a && at < b) || marks.some((mk) => at >= mk.start && at < mk.end)) continue;
    if (at > 0 && /[A-Za-zλρθτ₀-₉_^]/.test(text[at - 1])) continue;
    const q = parseQuantity(text.slice(at));
    if (q && q.dim) {
      out.loose.push(q);
      nre.lastIndex = at + m[0].length;
    }
  }
  // The target: "find X", "X = ?", "X ni toping", or a word ("the force").
  if (!out.target) {
    const after = ASK_WORDS.exec(text);
    if (after) {
      const tail = text.slice(after.index);
      const head = text.slice(Math.max(0, after.index - 30), after.index);
      const sym = new RegExp(`\\b(?:find|calculate|determine|solve for|what is|what's)\\s+(?:the\\s+)?${SYM_RE.source}(?=$|[\\s.,?!;])`, 'i').exec(tail)?.[1];
      // "find a" is the acceleration when it ends the request; "find a car's speed" is an article.
      const article = sym === 'a' && !/\b(?:find|calculate|determine|solve for|what is|what's)\s+a\s*([.?!,;]|$)/i.test(tail);
      if (sym && !/^(the|its|it|his|her|their|how)$/i.test(sym) && !article && sym.length <= 3) out.target = { sym };
      else {
        const uzSym = new RegExp(`(?<![A-Za-zʻ'’])${SYM_RE.source}(?![A-Za-z])\\s*(?:ni|ning)?\\s*(?:top|hisobla|aniqla)`, 'i').exec(text)?.[1];
        if (uzSym && uzSym.length <= 3 && /^[A-Za-zλρθτΔ]/.test(uzSym) && !/^(va|ni|uni)$/i.test(uzSym)) out.target = { sym: uzSym };
        else {
          // The quantity word nearest the question word ("…choʻzilishi 0.05 m, kuchni toping").
          let best: { d: number; keys: string[] } | undefined;
          for (const [w, keys] of TARGET_WORDS) {
            const t = new RegExp(w.source, 'i').exec(tail.slice(after[0].length));
            const hs = [...head.matchAll(new RegExp(w.source, 'gi'))].pop();
            const d = Math.min(t ? t.index : Infinity, hs ? head.length - (hs.index! + hs[0].length) : Infinity);
            if (d < (best?.d ?? Infinity)) best = { d, keys };
          }
          if (best) out.target = { keys: best.keys };
        }
      }
    }
  }
  if (!out.target) for (const [w, keys] of TARGET_WORDS) if (new RegExp(`(?:${w.source})\\s*(?:ni|ini|sini)?\\s*(?:top|hisobla)`, 'i').test(text)) {
    out.target = { keys };
    break;
  }
  // "What force is needed?": the question sentence names the quantity.
  const question = /[^.!?]*\?/.exec(text)?.[0];
  if (!out.target && question && /\b(what|which|how|qanday|qancha|nima)\b/i.test(question)) for (const [w, keys] of TARGET_WORDS) if (w.test(question)) {
    out.target = { keys };
    break;
  }
  return out;
}

// ───────────────────────── formulas ─────────────────────────

const SUB_DIGIT: Record<string, string> = { '₀': '0', '₁': '1', '₂': '2', '₃': '3' };
/** A formula reduced to a comparable string: "F = k · x" and "F=kx" both give "F=kx". */
export function normFormula(s: string): string {
  return s
    .replace(/[₀₁₂₃]/g, (d) => SUB_DIGIT[d])
    .replace(/\blambda\b/g, 'λ').replace(/\brho\b/g, 'ρ').replace(/\btheta/g, 'θ').replace(/\btau\b/g, 'τ').replace(/sqrt/g, '√')
    .replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\b1\/2\s*/g, '½').replace(/\b0\.5\s*/g, '½').replace(/T1\/2/g, 'T½')
    .replace(/[−–]/g, '-').replace(/∆/g, 'Δ')
    .replace(/[\s·*×()]/g, '')
    .trim();
}
const FORM_INDEX: { norm: string; eq: Equation }[] = EQUATIONS.flatMap((eq) =>
  [eq.form, ...(eq.alt ?? []), ...Object.values(eq.forms)].flatMap((f) => {
    const n = normFormula(f);
    const [l, r] = n.split('=');
    return [{ norm: n, eq }, ...(l && r ? [{ norm: `${r}=${l}`, eq }] : [])];
  }),
);
const FORM_NORMS = new Set(FORM_INDEX.map((x) => x.norm));
function formulaEquation(formulas: string[]): Equation | undefined {
  for (const f of formulas) {
    const n = normFormula(f);
    const hit = FORM_INDEX.find((x) => x.norm === n);
    if (hit) return hit.eq;
  }
  return undefined;
}
function lawEquation(text: string): Equation | undefined {
  return EQUATIONS.find((e) => e.words?.test(text));
}

// ───────────────────────── solving ─────────────────────────

/** Rounds to three significant figures and trims zeros: 12 → "12", 0.5000 → "0.5", 1234.5 → "1230". */
export function fmtNum(n: number): string {
  if (n === 0) return '0';
  const r = Number(n.toPrecision(3));
  return Math.abs(r) >= 1e6 || Math.abs(r) < 1e-3 ? r.toExponential(2).replace(/e\+?(-?)(\d+)/, ' × 10^$1$2') : String(r);
}

export { display } from './solverLibrary';
const nameOf = (eq: Equation, sym: string, lang: SolverLang) => KEYS[eq.syms[sym]?.key]?.[lang] ?? sym;
const unitOf = (spec: SymSpec) => SI[spec.dim];

/** Finds the symbol of `eq` that a student's symbol means. */
function matchSym(eq: Equation, raw: string): string | undefined {
  const norm = raw.replace(/[₀₁₂]/g, (d) => SUB_DIGIT[d]);
  for (const [s, spec] of Object.entries(eq.syms)) if (s === norm || display(s) === raw || spec.alias?.includes(raw) || spec.alias?.includes(norm)) return s;
  return undefined;
}
const fits = (spec: SymSpec, q: ParsedQty) => !q.dim || spec.dim === 'none' || q.dim === spec.dim;

function toQty(q: ParsedQty, spec: SymSpec, notes: string[], W: (typeof TX)['en']): Qty {
  if (spec.dim === 'none') return { value: q.unit ? q.raw : q.value, given: q.given, unitGiven: true };
  if (q.unit === '°C' && spec.abs) {
    const k = q.raw + 273;
    notes.push(W.converted(q.given, `${fmtNum(k)} K`));
    return { value: k, given: q.given, unitGiven: true };
  }
  if (q.unit && q.unit !== unitOf(spec) && q.unit !== '°C' && !(q.unit === 'N/kg' && spec.dim === 'acceleration')) notes.push(W.converted(q.given, `${fmtNum(q.value)} ${unitOf(spec)}`));
  return { value: q.value, given: q.unit ? q.given : `${q.given} ${unitOf(spec)}`.trim(), unitGiven: !!q.unit };
}

interface Fit {
  eq: Equation;
  known: Record<string, Qty>;
  target?: string;
  /** Rank of the target word that matched (0 = the most direct meaning). */
  rank: number;
  used: number;
  unused: number;
  missing: string[];
  notes: string[];
  conflict?: { sym: string; q: ParsedQty; spec: SymSpec };
}

function fitEquation(eq: Equation, p: Parsed, prevKnown: Record<string, Qty>, W: (typeof TX)['en'], target?: { sym?: string; keys?: string[] }): Fit {
  const known: Record<string, Qty> = { ...prevKnown };
  const notes: string[] = [];
  let used = Object.keys(prevKnown).length;
  let unused = 0;
  let conflict: Fit['conflict'];
  let tgt: string | undefined;
  let rank = 0;
  if (target?.sym) tgt = matchSym(eq, target.sym);
  else if (target?.keys) {
    for (let i = 0; i < target.keys.length && !tgt; i++) {
      const s = Object.keys(eq.syms).find((x) => eq.syms[x].key === target.keys![i]);
      if (s) [tgt, rank] = [s, i];
    }
  }
  for (const { sym, q } of p.values) {
    const s = matchSym(eq, sym);
    if (!s || s === tgt) {
      unused++;
      continue;
    }
    if (!fits(eq.syms[s], q)) {
      conflict = conflict ?? { sym, q, spec: eq.syms[s] };
      unused++;
      continue;
    }
    known[s] = toQty(q, eq.syms[s], notes, W);
    used++;
  }
  // Word problems name the starting value first ("from 10 m/s to 30 m/s", "p₁ … p₂").
  const order = Object.keys(eq.syms).sort((a, b) => FIRST(eq.syms[a].key) - FIRST(eq.syms[b].key));
  for (const q of p.loose) {
    const s = order.find((x) => x !== tgt && !known[x] && eq.syms[x].dim === q.dim);
    if (!s) {
      unused++;
      continue;
    }
    known[s] = toQty(q, eq.syms[s], notes, W);
    used++;
  }
  const missing = Object.keys(eq.syms).filter((s) => s !== tgt && !known[s] && !eq.defaults?.[s]);
  return { eq, known, target: tgt, rank, used, unused, missing, notes, conflict };
}

const FIRST = (key: string) => (/^(initial-|p1$|v1$|mass1$|charge1$|n1$|angle1$|v-primary|n-primary)/.test(key) ? 0 : /^(final-|p2$|v2$|mass2$|charge2$|n2$|angle2$|v-secondary|n-secondary)/.test(key) ? 2 : 1);
let preferred: string | undefined;
const score = (f: Fit) => f.used * 10 - f.unused * 4 - f.missing.length * 3 - f.rank * 2 + (f.eq.id === preferred ? 5 : 0);

/**
 * One turn of the solver. `prev` carries what the student already gave (values and target) from a
 * question the solver asked, so a reply such as "a = 2 m/s²" completes the problem.
 */
export function solveTurn(input: string, mode: SolverMode, lang: SolverLang, prev?: SolverState): SolverResult {
  const W = TX[lang];
  const text = input.trim();
  if (/^(hi|hello|hey|salom|assalomu alaykum|assalom)\b[\s!.,]*$/i.test(text)) return { kind: 'greeting', lines: [W.greet] };
  const p = parse(text);
  if (mode === 'diagnose') return checkWorking(p.working, lang);
  preferred = prev?.equation;

  const written = formulaEquation(p.formulas);
  const law = written ?? (p.values.length + p.loose.length === 0 ? lawEquation(text) : undefined);
  // A formula or a law on its own: explain it.
  if (law && p.values.length + p.loose.length === 0 && !(prev?.equation === law.id && prev.target)) return explain(law, lang);

  // A short reply (one value, no new target, no formula) continues the last problem.
  const followUp = !!prev?.equation && !p.target && !written && p.values.length + p.loose.length === 1;
  const pool = followUp ? EQUATIONS.filter((e) => e.id === prev!.equation) : written ? [written] : EQUATIONS;
  const target = p.target ?? (followUp || (prev && !p.values.length && !p.loose.length) ? (prev?.target ? { sym: prev.target } : undefined) : undefined);
  if (!p.values.length && !p.loose.length && !followUp && !(prev && p.target)) return { kind: 'none' };
  const prevKnown = (e: Equation) => (followUp || (prev && !p.values.length && !p.loose.length) ? Object.fromEntries(Object.entries(prev!.known).filter(([s]) => e.syms[s])) : {});

  const fits_ = pool.map((e) => fitEquation(e, p, prevKnown(e), W, target));
  // A unit that fits no equation where its symbol appears: say so.
  for (const { sym, q } of p.values) {
    const named = fits_.filter((f) => matchSym(f.eq, sym));
    if (named.length && named.every((f) => f.conflict?.sym === sym)) {
      const c = named[0].conflict!;
      const want = c.spec.dim;
      return { kind: 'ask', lines: [W.wrongDim(sym, q.given, DIM_WORD[lang][q.dim!] ?? q.dim!, DIM_WORD[lang][want] ?? want, `${fmtNum(q.raw)} ${SI[want]}`)], state: { known: {} } };
    }
  }

  let candidates = fits_.filter((f) => (target ? !!f.target : true) && (f.used > 0 || written));
  if (target?.keys) {
    // Prefer the most direct meaning of the target word that uses the given data.
    const best = Math.min(...candidates.map((f) => f.rank));
    candidates = candidates.filter((f) => f.rank === best);
  }
  if (!target) {
    // No target named: an equation where exactly one symbol is unknown and every value is used.
    const one = candidates.filter((f) => f.missing.length === 1 && f.unused === 0 && f.used >= 2);
    const top = one.length ? Math.max(...one.map(score)) : 0;
    const bestOnes = one.filter((f) => score(f) === top);
    if (bestOnes.length === 1) {
      const f = bestOnes[0];
      f.target = f.missing[0];
      f.missing = [];
      return finish(f, mode, lang);
    }
    return candidates.length ? { kind: 'ask', lines: [W.whichTarget], state: { known: {} } } : { kind: 'none' };
  }
  if (!candidates.length) return { kind: 'ask', lines: [W.whichTarget], state: { known: {} } };
  const ready = candidates.filter((f) => !f.missing.length);
  if (ready.length) return finish(ready.sort((a, b) => score(b) - score(a))[0], mode, lang);
  // Ask for exactly one missing quantity and keep the rest.
  const best = [...candidates].sort((a, b) => a.missing.length - b.missing.length || score(b) - score(a))[0];
  const miss = best.missing[0];
  return {
    kind: 'ask',
    lines: [W.needOne(nameOf(best.eq, best.target!, lang), nameOf(best.eq, miss, lang), display(miss))],
    state: { known: best.known, target: best.target, equation: best.eq.id },
  };
}

/** Explains a formula: what it says and what each symbol means. */
function explain(eq: Equation, lang: SolverLang): SolverResult {
  const W = TX[lang];
  const syms = Object.keys(eq.syms).filter((s) => !eq.defaults?.[s]);
  const list = Object.keys(eq.syms)
    .map((s) => {
      const u = unitOf(eq.syms[s]);
      const c = eq.defaults?.[s];
      return `${display(s)} — ${KEYS[eq.syms[s].key][lang]}${c ? ` = ${c.given}` : u ? ` (${u})` : ''}`;
    })
    .join('; ');
  const sample: Partial<Record<Dim, string>> = { force: '10 N', mass: '2 kg', acceleration: '3 m/s²', speed: '4 m/s', length: '0.5 m', time: '5 s', stiffness: '200 N/m', energy: '100 J', power: '60 W', voltage: '12 V', current: '2 A', resistance: '6 Ω', frequency: '50 Hz', pressure: '2000 Pa', area: '0.5 m²', volume: '0.002 m³', density: '1000 kg/m³', charge: '0.5 C', capacitance: '100 µF', temperature: '300 K', momentum: '6 kg·m/s', torque: '20 N m', angle: '30°', none: '1.5', shc: '4200 J/(kg K)', latent: '334000 J/kg', bfield: '0.2 T', efield: '500 V/m', amount: '2 mol', resistivity: '1.7 × 10⁻⁸ Ω m' };
  const goal = eq.main;
  const ex = `${syms.filter((s) => s !== goal).map((s) => `${display(s)} = ${sample[eq.syms[s].dim] ?? '2'}`).join(', ')}, ${lang === 'en' ? `find ${display(goal)}` : `${display(goal)} ${W.findWord}`}`;
  return {
    kind: 'explain',
    lines: [W.isLaw(eq.name[lang], eq.form), eq.about[lang], `${W.symbols} ${list}.`, W.giveMe(syms.length - 1, ex)],
    state: { known: {}, equation: eq.id },
  };
}

/** Substitutes values into an expression: "x = F / k" → "(10 N) / (200 N/m)". */
function substitute(expr: string, eq: Equation, vals: Record<string, string>) {
  const names = Object.keys(eq.syms).sort((a, b) => display(b).length - display(a).length);
  const re = new RegExp(`(?<![A-Za-zλρθτΔ₀-₉])(${names.map((n) => display(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![A-Za-z₀-₉½])`, 'g');
  const byDisplay = Object.fromEntries(names.map((n) => [display(n), n]));
  return expr.replace(re, (d) => vals[byDisplay[d]] ?? d);
}

function finish(f: Fit, mode: SolverMode, lang: SolverLang): SolverResult {
  const W = TX[lang];
  const { eq } = f;
  const want = f.target!;
  const all: Record<string, Qty> = { ...(eq.defaults ?? {}), ...f.known };
  const vals: Record<string, number> = Object.fromEntries(Object.entries(all).map(([s, q]) => [s, q.value]));
  const value = eq.solve[want]?.(vals);
  const state: SolverState = { known: f.known, target: want, equation: eq.id };
  if (value === undefined || !Number.isFinite(value)) return { kind: 'ask', lines: [W.noSolution], state };
  const spec = eq.syms[want];
  const otherNone = Object.keys(eq.syms).find((s) => s !== want && eq.syms[s].dim === 'none' && f.known[s] && /[A-Za-z]/.test(f.known[s].given));
  const unit = spec.dim === 'none' && otherNone ? f.known[otherNone].given.replace(/^[-\d.,\s×^]+/, '') : unitOf(spec);
  const isMain = want === eq.main;
  const form = eq.forms[want] ?? eq.form;
  const method = isMain ? (eq.method?.[lang] ?? (lang === 'en' ? `use ${eq.form}` : `${eq.form} dan foydalaning`)) : W.rearrange(eq.form, display(want)).replace(/\.$/, '');

  if (mode === 'hint') return { kind: 'hint', lines: [W.hint(eq.form, method)], state };

  const q = (s: string) => (eq.syms[s].dim === 'none' ? (/[A-Za-z]/.test(all[s].given) ? all[s].given : fmtNum(all[s].value)) : eq.syms[s].dim === 'angle' ? `${fmtNum(all[s].value)}°` : `${fmtNum(all[s].value)} ${unitOf(eq.syms[s])}`);
  const factorsPositive = isMain && /^[^=]+=\s*½?[A-Za-zλρΔ]+²?$/.test(eq.form.replace(/\s/g, ''));
  let sub: string;
  if (factorsPositive) {
    // "F = ma = (6 kg)(2 m/s²) = 12 N"
    const rhs = eq.form.split('=')[1].replace(/\s/g, '');
    const half = rhs.startsWith('½');
    const syms = Object.keys(eq.syms).filter((s) => s !== want).sort((a, b) => rhs.indexOf(display(a)) - rhs.indexOf(display(b)));
    sub = `${eq.form} = ${half ? '½' : ''}${syms.map((s) => `(${q(s)})${rhs.includes(`${display(s)}²`) ? '²' : ''}`).join('')}`;
  } else {
    const vals2 = Object.fromEntries(Object.keys(eq.syms).filter((s) => s !== want).map((s) => [s, `(${q(s)})`]));
    const [lhs, rhs] = form.split(' = ');
    sub = `${lhs} = ${rhs} = ${substitute(rhs, eq, vals2)}`;
  }
  const result = `${fmtNum(value)}${spec.dim === 'angle' ? '°' : unit ? ` ${unit}` : ''}`;
  sub = `${sub} = ${result}`;

  const first = [W.finding(nameOf(eq, want, lang))];
  const assumed = Object.keys(f.known).filter((s) => s !== want && !f.known[s].unitGiven && eq.syms[s].dim !== 'none');
  if (assumed.length) first.push(`${assumed.map((s) => W.assuming(nameOf(eq, s, lang), `${fmtNum(f.known[s].value)} ${unitOf(eq.syms[s])}`)).join('; ')}, ${method.charAt(0).toLowerCase()}${method.slice(1)}.`);
  else first.push(`${cap(method)}.`);
  const consts = Object.keys(eq.defaults ?? {}).filter((s) => s !== want && !f.known[s]);
  const lines = [first.join(' '), ...f.notes, ...consts.map((s) => W.taking(`${display(s)} = ${eq.defaults![s].given}`)), `${sub}.`];
  if (eq.note && isMain) lines.push(eq.note[lang]);
  const steps = [
    `${W.knowns}: ${Object.keys(eq.syms).filter((s) => s !== want).map((s) => `${display(s)} = ${all[s].given}`).join(', ')}`,
    `${W.find}: ${display(want)} (${nameOf(eq, want, lang)})`,
    `${W.formula}: ${eq.form}${isMain ? '' : ` → ${form}`}`,
    `${W.substitute}: ${sub}`,
    `${W.result}: ${display(want)} = ${result}`,
  ];
  return { kind: 'answer', lines, steps, value, unit: spec.dim === 'angle' ? '°' : unit, state: { known: { ...f.known, [want]: { value, given: result, unitGiven: true } }, equation: eq.id } };
}

/** The supported formulas, shown to the student. */
export const SOLVER_SCOPE = EQUATIONS.map((e) => e.form);
void CONST;

/** Check my mistake: the first line whose arithmetic is wrong. */
function checkWorking(lines: string[], lang: SolverLang): SolverResult {
  const W = TX[lang];
  if (!lines.length) return { kind: 'check', lines: [W.checkNeedWork] };
  if (!lines.some((l) => /\d/.test(l) && l.includes('='))) return { kind: 'check', lines: [W.checkNeedWork] };
  for (let i = 0; i < lines.length; i++) {
    const parts = lines[i].split('=').map((x) => x.trim());
    for (let j = 1; j + 1 < parts.length + 1; j++) {
      const expr = parts[j - 1];
      const next = parts[j];
      if (!next) continue;
      const a = evalArithmetic(expr);
      const b = evalArithmetic(next);
      if (a === null || b === null) continue;
      if (Math.abs(a - b) > Math.max(1e-9, Math.abs(a) * 0.01)) return { kind: 'check', lines: [W.firstWrong(i + 1, expr.replace(/\s*[A-Za-zΩ/²]+$/, ''), fmtNum(b), fmtNum(a))] };
    }
  }
  return { kind: 'check', lines: [W.allGood] };
}

/** Pure arithmetic with numbers (units ignored): "6 × 2", "(6)(2)", "12 N" → number, or null. */
export function evalArithmetic(raw: string): number | null {
  const s = raw
    .replace(/[A-Za-zΩµμλ°]+(\/[A-Za-z]+)?[²³]?/g, ' ')
    .replace(/[−]/g, '-')
    .replace(/[×·x*]/g, '*')
    .replace(/÷/g, '/')
    .replace(/\)\s*\(/g, ')*(')
    .replace(/(\d),(\d)/g, '$1.$2')
    .trim();
  if (!s || !/\d/.test(s) || /[^\d.+\-*/()\s]/.test(s)) return null;
  // Tiny recursive-descent evaluator (no eval).
  let i = 0;
  const str = s.replace(/\s+/g, '');
  const num = (): number | null => {
    if (str[i] === '(') {
      i++;
      const v = add();
      if (str[i] !== ')') return null;
      i++;
      return v;
    }
    const m = /^[-+]?\d+(\.\d+)?/.exec(str.slice(i));
    if (!m) return null;
    i += m[0].length;
    return Number(m[0]);
  };
  const mul = (): number | null => {
    let v = num();
    while (v !== null && (str[i] === '*' || str[i] === '/')) {
      const op = str[i++];
      const r = num();
      if (r === null) return null;
      v = op === '*' ? v * r : v / r;
    }
    return v;
  };
  const add = (): number | null => {
    let v = mul();
    while (v !== null && (str[i] === '+' || str[i] === '-')) {
      const op = str[i++];
      const r = mul();
      if (r === null) return null;
      v = op === '+' ? v + r : v - r;
    }
    return v;
  };
  const v = add();
  return v !== null && i === str.length ? v : null;
}
