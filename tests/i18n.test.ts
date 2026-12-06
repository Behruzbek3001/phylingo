import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UZ } from '../src/i18n/uz';
// @ts-expect-error plain JS helper shared with the CLI script
import { keys as staticKeys } from '../scripts/i18n-keys.mjs';
import { COURSES } from '../src/data/curriculum';
import { EXPERIMENTS } from '../src/lab/experiments';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { FORMULA_CATEGORIES } from '../src/data/formulas';
import { PROBLEM_TEMPLATES } from '../src/data/problems';
import { PRACTICE_MODES } from '../src/lesson/practice';
import { ERROR_CLASS_ADVICE, ERROR_CLASS_LABEL } from '../src/lesson/labels';
import { START_LEVELS } from '../src/data/diagnostic';
import { WEEKDAY_SHORT } from '../src/utils/date';
import { LEVEL_NAMES } from '../src/data/curriculum';
import { PLACEMENT_LEVELS, SKILL_LABEL } from '../src/data/diagnostic';
import { DIFFICULTIES, LEARNING_GOALS } from '../src/pages/Onboarding';
import { CERTIFICATE_DEFS } from '../src/state/certificates';
import { STAGES } from '../src/state/config';
import { WEEKLY_TEXT } from '../src/components/ChallengeCards';
import { TUTOR_MODES } from '../src/pages/Tutor';
import { BATTLE_LEVELS } from '../src/pages/Battle';
import { STAGE_LABELS } from '../src/state/selectors';

/** Strings that come from data rather than from a literal t('…') call. */
function dataKeys(): string[] {
  const k: string[] = [];
  for (const c of COURSES) {
    k.push(c.title, c.short, c.description);
    for (const u of c.units) {
      k.push(u.title, u.description);
      for (const l of u.lessons) k.push(l.title, l.tagline);
    }
  }
  for (const e of EXPERIMENTS) {
    k.push(e.title, e.category, e.vary.label, e.tagline, e.objective);
    if (e.trialRule) k.push(e.trialRule.message);
    for (const c of e.columns) k.push(c.label);
  }
  for (const a of ACHIEVEMENTS) k.push(a.title, a.description);
  for (const m of Object.values(PRACTICE_MODES)) k.push(m.title, m.description);
  k.push(...Object.values(ERROR_CLASS_LABEL), ...Object.values(ERROR_CLASS_ADVICE), ...FORMULA_CATEGORIES, ...WEEKDAY_SHORT);
  for (const p of PROBLEM_TEMPLATES) k.push(p.title, p.topic);
  for (const l of START_LEVELS) k.push(l.label, l.note);
  // v3
  k.push(...LEVEL_NAMES, ...Object.values(SKILL_LABEL));
  for (const l of PLACEMENT_LEVELS) k.push(l.label, l.note);
  for (const g of LEARNING_GOALS) k.push(g.label);
  for (const d of DIFFICULTIES) k.push(d.label, d.note);
  for (const c of CERTIFICATE_DEFS) k.push(c.title, c.statement, c.requirement);
  for (const st of STAGES) k.push(st.title, st.note);
  for (const w of Object.values(WEEKLY_TEXT)) k.push(w.title);
  for (const m of TUTOR_MODES) k.push(m.label, m.placeholder, m.blurb);
  for (const l of BATTLE_LEVELS) k.push(l.label);
  k.push('Mixed topics', ...Object.values(STAGE_LABELS));
  return k;
}

/** XP-line labels and toast texts written in the engine: they reach the screen through t(label). */
function engineKeys(): string[] {
  const out: string[] = [];
  for (const f of ['src/state/engine.ts', 'src/state/store.ts']) {
    const src = readFileSync(f, 'utf8');
    for (const m of src.matchAll(/\b(?:label|title|body):\s*'((?:[^'\\]|\\.)*)'/g)) out.push(m[1].replace(/\\'/g, "'"));
    // grant(tr, id, xp, source, ref, 'Label', vars?, 'Repeat label')
    for (const m of src.matchAll(/grant\(tr,[^\n]*/g)) for (const lit of m[0].matchAll(/'([A-Z][^']*)'/g)) out.push(lit[1]);
  }
  return out.filter((k) => /[a-z]{2}/.test(k) && !k.startsWith('{'));
}

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe('Uzbek translation', () => {
  it('covers every interface string used in the code', () => {
    const missing = [...(staticKeys as Set<string>)].filter((k) => !(k in UZ));
    expect(missing, `Missing Uzbek translations:\n${missing.join('\n')}`).toEqual([]);
  });
  it('covers every data-driven title and label', () => {
    const missing = [...new Set(dataKeys())].filter((k) => !(k in UZ));
    expect(missing, `Missing Uzbek translations:\n${missing.join('\n')}`).toEqual([]);
  });
  it('covers every XP label and notification the engine writes', () => {
    const keys = [...new Set(engineKeys())];
    expect(keys.length).toBeGreaterThan(30);
    const missing = keys.filter((k) => !(k in UZ));
    expect(missing, `Missing Uzbek translations:\n${missing.join('\n')}`).toEqual([]);
  });
  it('keeps every {placeholder} intact', () => {
    const broken = Object.entries(UZ).filter(([en, uz]) => placeholders(en).join() !== [...new Set(placeholders(uz))].sort().join() && placeholders(en).join() !== placeholders(uz).join());
    expect(broken.map(([en]) => en)).toEqual([]);
  });
  it('never translates formulas or SI symbols away', () => {
    for (const [en, uz] of Object.entries(UZ)) {
      for (const sym of ['F = ma', 'T²/r³', 'pV', 'XP', '½kx²', 'KE', 'PE']) if (en.includes(sym)) expect(uz, en).toContain(sym);
    }
  });
});
