import { afterAll, describe, expect, it } from 'vitest';
import { applyPack, englishPack } from '../src/i18n/content/apply';
import { registerDictionary } from '../src/i18n/lang';
import { UZ } from '../src/i18n/uz';

// In the app the dictionary arrives with the Uzbek content chunk; here it is registered directly.
registerDictionary('uz', UZ);
import { comparePacks } from '../src/i18n/content/check';
import { packStrings } from '../src/i18n/content/pack';
import { UZ_CONTENT } from '../src/i18n/content/uz';
import { ALL_LESSONS } from '../src/data/curriculum';
import { EXPERIMENTS } from '../src/lab/experiments';
import { FORMULAS } from '../src/data/formulas';
import { PROJECTS } from '../src/data/projects';

/** Words that are legitimately spelled the same in English and Uzbek. */
const SAME = new Set(['Beta', 'Gamma', 'Generator', 'Kilo = 1000.', 'Parallel', 'Proton', 'Radiator', 'kelvin (K)', 'kilo (k)', 'mega (M)', 'milli (m)', 'moment = F × d', 'nano (n)', 'radius']);
const SECTIONS = ['lessons', 'questions', 'experiments', 'formulas', 'projects'] as const;

describe('Uzbek learning content', () => {
  const en = englishPack();
  afterAll(() => applyPack('en'));

  for (const section of SECTIONS) {
    it(`translates every item in "${section}"`, () => {
      const missing = Object.keys(en[section]).filter((id) => !(id in UZ_CONTENT[section]));
      expect(missing, `No Uzbek version of: ${missing.join(', ')}`).toEqual([]);
      const unknown = Object.keys(UZ_CONTENT[section]).filter((id) => !(id in en[section]));
      expect(unknown, `Uzbek text for ids that do not exist: ${unknown.join(', ')}`).toEqual([]);
    });

    it(`"${section}": same structure, same numbers, nothing left in English`, () => {
      const problems = Object.keys(en[section]).flatMap((id) =>
        comparePacks(en[section][id], (UZ_CONTENT[section] as Record<string, unknown>)[id], SAME).map((p) => `${id} ${p.path}: ${p.issue}\n   EN ${p.en}\n   UZ ${p.tr}`),
      );
      expect(problems, problems.slice(0, 12).join('\n')).toEqual([]);
    });
  }

  it('switching language rewrites the content and switching back restores it exactly', () => {
    const lesson = ALL_LESSONS[0].lesson;
    const before = JSON.stringify([ALL_LESSONS.map((r) => r.lesson), EXPERIMENTS.map((e) => ({ ...e, analysis: undefined, trialRule: undefined })), PROJECTS, FORMULAS]);
    applyPack('uz', UZ_CONTENT);
    expect(lesson.concepts[0].heading).toBe(UZ_CONTENT.lessons[lesson.id].c[0][0]);
    expect(lesson.questions[0].prompt).toBe(UZ_CONTENT.lessons[lesson.id].q[lesson.questions[0].id].p);
    expect(EXPERIMENTS[0].intro[0]).toBe(UZ_CONTENT.experiments[EXPERIMENTS[0].id].intro[0]);
    expect(FORMULAS.find((f) => f.id === 'm-newton:0')?.meaning).toBe(UZ_CONTENT.formulas['m-newton:0'].m);
    // Things that must never be translated: ids, formulas, units, answers.
    expect(lesson.id).toBe('f-intro');
    expect(lesson.formulas[0].expr).toBe('v = d / t');
    applyPack('en');
    const after = JSON.stringify([ALL_LESSONS.map((r) => r.lesson), EXPERIMENTS.map((e) => ({ ...e, analysis: undefined, trialRule: undefined })), PROJECTS, FORMULAS]);
    expect(after).toBe(before);
  });

  it('after switching to Uzbek no lesson, experiment or project string is still English', () => {
    applyPack('uz', UZ_CONTENT);
    const english = /\b(the|and|with|what|which|that|this|from|your|you|are|of|for|when|does|will|have|has|into|than|because|there|their|should|would|about|each|every|between|after|before)\b/;
    const skip = new Set(['id', 'expr', 'unit', 'sym', 'kind', 'icon', 'color', 'type', 'title', 'tagline', 'category', 'simId', 'lessonId', 'key', 'label', 'term', 'objective', 'message']); // these go through the interface dictionary instead
    const walk = (v: unknown, path: string, out: string[]) => {
      if (typeof v === 'string') {
        if (english.test(v)) out.push(`${path}: ${v}`);
      } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`, out));
      else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!skip.has(k) && typeof x !== 'function') walk(x, `${path}.${k}`, out);
    };
    const found: string[] = [];
    ALL_LESSONS.forEach((r) => walk(r.lesson, r.lesson.id, found));
    EXPERIMENTS.forEach((e) => walk(e, e.id, found));
    PROJECTS.forEach((p) => walk({ ...p, title: undefined, tagline: undefined }, p.id, found));
    applyPack('en');
    expect(found, found.slice(0, 10).join('\n')).toEqual([]);
  });

  it('every translated string is counted', () => {
    const n = SECTIONS.reduce((a, s) => a + packStrings(UZ_CONTENT[s]).length, 0);
    expect(n).toBeGreaterThan(4000);
  });
});
