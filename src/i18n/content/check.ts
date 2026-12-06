import { needsTranslation } from '../lang';
import { packStrings } from './pack';

/** Numbers that appear in a string, normalised, as a sorted list. */
function numbers(s: string): string[] {
  const sup: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4' };
  const flat = s.replace(/[⁰¹²³⁴-⁹₀-₄]/g, (c) => sup[c] ?? c).replace(/(\d)[\s  ](?=\d{3}(\D|$))/g, '$1');
  return (flat.match(/\d+(?:\.\d+)?/g) ?? []).sort();
}

const STOPWORDS = /\b(the|and|with|what|which|that|this|from|your|you|are|is|of|for|when|does|will|have|has|into|than|then|because|there|their|they|should|would|about|each|every|between|after|before)\b/i;

export interface Problem {
  path: string;
  issue: string;
  en: string;
  tr: string;
}

/**
 * Compares a translated pack with the English one, string by string:
 *  - every English string that contains words must have a translation that differs from it
 *  - lists must have the same length
 *  - the translation must contain exactly the same numbers (a mistyped value changes the physics)
 *  - formatting markers (**bold**, ___ blanks) must survive
 *  - no obviously English sentence may remain
 * `same` lists strings that are legitimately identical in both languages (proper names).
 */
export function comparePacks(en: unknown, tr: unknown, same: Set<string> = new Set()): Problem[] {
  const out: Problem[] = [];
  const e = new Map(packStrings(en).map((x) => [x.path, x.text]));
  const t = new Map(packStrings(tr).map((x) => [x.path, x.text]));
  for (const [path, text] of e) {
    const got = t.get(path) ?? '';
    if (!needsTranslation(text)) {
      if (got && numbers(got).join() !== numbers(text).join()) out.push({ path, issue: 'numbers differ', en: text, tr: got });
      continue;
    }
    if (!got) {
      out.push({ path, issue: 'missing', en: text, tr: got });
      continue;
    }
    if (got === text && !same.has(text)) out.push({ path, issue: 'not translated', en: text, tr: got });
    if (numbers(got).join() !== numbers(text).join()) out.push({ path, issue: 'numbers differ', en: text, tr: got });
    if ((text.match(/\*\*/g) ?? []).length !== (got.match(/\*\*/g) ?? []).length) out.push({ path, issue: 'bold markers differ', en: text, tr: got });
    if (text.includes('___') !== got.includes('___')) out.push({ path, issue: 'blank marker lost', en: text, tr: got });
    if (STOPWORDS.test(got) && !same.has(text)) out.push({ path, issue: 'looks like English', en: text, tr: got });
  }
  for (const path of t.keys()) if (!e.has(path)) out.push({ path, issue: 'extra entry (no English counterpart)', en: '', tr: t.get(path) ?? '' });
  return out;
}
