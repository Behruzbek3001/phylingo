import type { Lesson, Question } from '../types';
import type { QPack } from '../i18n/content/pack';
import { needsTranslation } from '../i18n/lang';

/**
 * v10: tap-to-answer questions made from each lesson's own formulas, so every lesson has quick,
 * Duolingo-style items besides typed calculations:
 *   - build the lesson's formula from tiles (with two distractor tiles)
 *   - match each quantity's symbol with its SI unit
 * Only formulas and units are used, which are never translated, so the Uzbek version is exact.
 */

/** Uzbek text of the generated questions, by lesson and question id (read by the Uzbek content chunk). */
export const TAP_UZ: Record<string, Record<string, QPack>> = {};

const DISTRACTORS = ['×', '/', '+', '−', '²', '½', '2'];

/** Splits a formula into tiles at spaces, with brackets as their own tiles. */
export function formulaTiles(expr: string): string[] {
  return expr
    .trim()
    .split(/\s+/)
    .flatMap((tok) => {
      const out: string[] = [];
      let t = tok;
      while (t.length > 1 && t.startsWith('(')) {
        out.push('(');
        t = t.slice(1);
      }
      const close: string[] = [];
      while (t.length > 1 && t.endsWith(')') && !t.includes('(')) {
        close.push(')');
        t = t.slice(0, -1);
      }
      return [...out, t, ...close];
    })
    .filter(Boolean);
}

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

/** The first formula of the lesson that makes a good tiles question (one equals sign, 3-9 tiles, no words). */
function tilesFormula(lesson: Lesson): string[] | null {
  for (const f of lesson.formulas) {
    const expr = f.expr;
    if (needsTranslation(expr) || /[,…≈<>]|\s{2,}/.test(expr)) continue;
    if ((expr.match(/[=∝]/g) ?? []).length !== 1) continue;
    const tiles = formulaTiles(expr);
    if (tiles.length < 3 || tiles.length > 9 || tiles.some((x) => x.length > 10)) continue;
    return tiles;
  }
  return null;
}

/** Symbol and SI unit pairs from the lesson's formulas, with distinct symbols and units (3 or 4). */
function unitPairs(lesson: Lesson): [string, string][] {
  const out: [string, string][] = [];
  for (const f of lesson.formulas)
    for (const v of f.vars) {
      const sym = v.sym.trim();
      const unit = v.unit.trim();
      if (!sym || !unit || /[,…—]|^-$|^1$/.test(unit + sym) || needsTranslation(unit) || needsTranslation(sym) || /\s/.test(sym)) continue;
      if (out.some(([s, u]) => s === sym || u === unit)) continue;
      out.push([sym, unit]);
    }
  return out.length >= 3 ? out.slice(0, 4) : [];
}

/** The generated questions of one lesson (also records their Uzbek text in TAP_UZ). */
export function tapQuestions(lesson: Lesson): Question[] {
  const qs: Question[] = [];
  const uz: Record<string, QPack> = {};
  const tiles = tilesFormula(lesson);
  if (tiles) {
    const extra = DISTRACTORS.filter((d) => !tiles.includes(d));
    const k = hash(lesson.id) % Math.max(1, extra.length - 1);
    const id = `${lesson.id}-tap-tiles`;
    const expr = tiles.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
    qs.push({ id, type: 'tiles', tiles, extra: extra.slice(k, k + 2), prompt: 'Tap the tiles to build this lesson’s formula.', explanation: `The formula is ${expr}. Reading it aloud, symbol by symbol, helps you remember it.`, hint: `It starts with ${tiles[0]} ${tiles[1]}`, difficulty: 1 });
    uz[id] = { p: 'Plitkalarni bosib, ushbu darsning formulasini tuzing.', e: `Formula: ${expr}. Uni belgima-belgi ovoz chiqarib oʻqish eslab qolishga yordam beradi.`, h: `U ${tiles[0]} ${tiles[1]} bilan boshlanadi` };
  }
  const pairs = unitPairs(lesson);
  if (pairs.length) {
    const id = `${lesson.id}-tap-units`;
    const list = pairs.map(([s, u]) => `${s} → ${u}`).join(', ');
    qs.push({ id, type: 'match', pairs: pairs.map(([left, right]) => ({ left, right })), prompt: 'Match each quantity with its SI unit.', explanation: `Each symbol with its unit: ${list}. Writing the unit after every value catches many mistakes.`, hint: 'Think of how each quantity is measured.', difficulty: 1 });
    uz[id] = { p: 'Har bir kattalikni SI birligi bilan moslang.', e: `Har bir belgi va uning birligi: ${list}. Har bir qiymatdan keyin birlikni yozish koʻp xatolarning oldini oladi.`, h: 'Har bir kattalik qanday oʻlchanishini oʻylang.', pairs: pairs.map(([s, u]) => [s, u]) };
  }
  if (qs.length) TAP_UZ[lesson.id] = uz;
  return qs;
}
