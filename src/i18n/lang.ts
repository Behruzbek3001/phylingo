import type { Language } from '../types';

/**
 * Language core. It has no dependency on React or on the store, so data modules
 * (problem generators, experiment analysis) can use it too.
 */
export type TVars = Record<string, string | number>;
export type TFn = (key: string, vars?: TVars) => string;

let current: Language = 'en';

/**
 * Interface dictionaries by language. English needs none (the English text is the key). Other
 * languages are loaded on demand together with their course content (see content/apply.ts), so
 * English-only visitors never download them.
 */
const dictionaries: Partial<Record<Language, Record<string, string>>> = {};
export function registerDictionary(lang: Language, dict: Record<string, string>) {
  dictionaries[lang] = dict;
}
export const getLang = (): Language => current;
export function setLang(lang: Language) {
  current = lang;
}

type Dev = { __i18nMissing?: Set<string> };

/**
 * Gettext-style translation: the English source string is the key. Uzbek strings live in ./uz/*.
 *   {name}            → variable
 *   [[one|other]]     → English plural, by the nearest {variable} before it (or vars.n); Uzbek does not need them
 * A string with no Uzbek entry falls back to English and, in development, is recorded in
 * globalThis.__i18nMissing so untranslated text is easy to find.
 */
export function translate(lang: Language, key: string, vars?: TVars): string {
  let s = key;
  const dict = lang === 'en' ? undefined : dictionaries[lang];
  if (dict) {
    const hit = dict[key];
    if (hit !== undefined) s = hit;
    else if (import.meta.env?.DEV && key) ((globalThis as Dev).__i18nMissing ??= new Set()).add(key);
  }
  if (s.includes('[[')) {
    let last: unknown = vars?.n;
    s = s.replace(/\{(\w+)\}|\[\[([^|\]]*)\|([^\]]*)\]\]/g, (m, name: string | undefined, one: string, other: string) => {
      if (name !== undefined) {
        if (vars && name in vars) last = vars[name];
        return m;
      }
      return Number(last) === 1 ? one : other;
    });
  }
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
  return s;
}

/** Translate in the current language, outside React. */
export const tr: TFn = (key, vars) => translate(current, key, vars);

/** Every template the T tag has produced in this session — used by the translation coverage test. */
export const dynamicKeys = new Set<string>();

/**
 * Tagged template for text that is generated with numbers in it (solver problems, questions built
 * from a student's lab data):   T`A car accelerates at ${a} m/s² for ${t} s.`
 * The key is the template with {0}, {1}… in place of the values, so the Uzbek sentence can put
 * the values wherever its grammar needs them.
 */
export function T(strings: TemplateStringsArray, ...values: (string | number)[]): string {
  let key = strings[0];
  for (let i = 0; i < values.length; i++) key += `{${i}}` + strings[i + 1];
  dynamicKeys.add(key);
  let out = key;
  const dict = current === 'en' ? undefined : dictionaries[current];
  if (dict) {
    const hit = dict[key];
    if (hit !== undefined) out = hit;
    else if (import.meta.env?.DEV) ((globalThis as Dev).__i18nMissing ??= new Set()).add(key);
  }
  return out.replace(/\{(\d+)\}/g, (_, i: string) => String(values[Number(i)]));
}

/**
 * True when a string contains real words and therefore must have a translation. Pure numbers,
 * formulas, symbols and SI units ("12.5 m/s", "F = m·a", "Pa (N/m²)") do not.
 */
const NOT_WORDS = new Set(
  'sin cos tan log exp max min mol rad rpm kWh GPE EPE rms Isp sec cot atm bar ppm deg avg net tot ext int rel abs out esc orb dry wet ref inc obs eff sat rev LEO GEO ISS GPS LED USB MRI CERN NASA DNA CO₂ H₂O TIR SHM EMF emf RMS mgh arctan arcsin arccos const Isp esc Lmax'.split(' '),
);
export function needsTranslation(s: string): boolean {
  // A word is a letter followed by at least two lower-case letters: "kPa", "MHz", "BIL" are symbols.
  const words = s.match(/[A-Za-z][a-z]{2,}/g);
  return !!words && words.some((w) => !NOT_WORDS.has(w));
}
