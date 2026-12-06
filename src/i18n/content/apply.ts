import type { Language, Question } from '../../types';
import { ALL_LESSONS, ALL_UNITS } from '../../data/curriculum';
import { EXPERIMENTS } from '../../lab/experiments';
import { FORMULA_EXTRAS, rebuildFormulas } from '../../data/formulas';
import { PLACEMENT_BANK } from '../../data/diagnostic';
import { PROJECTS, extractProject, injectProject } from '../../data/projects';
import { registerDictionary, setLang } from '../lang';
import { extractExperiment, extractLesson, extractQuestion, injectExperiment, injectLesson, injectQuestion, type ContentPack } from './pack';

/**
 * Switches the language of all learning content.
 *
 * Content objects (lessons, questions, experiments…) are plain data shared by the whole app, so the
 * switch rewrites their text fields in place: every screen then shows the new language without
 * having to know about translation. Ids, numbers, formulas, units and answer keys are never touched.
 * The English originals are captured once, before the first switch, and restored for 'en'.
 */
const looseQuestions = (): Question[] => [...ALL_UNITS.flatMap((u) => u.unit.challenge ?? []), ...PLACEMENT_BANK.map((p) => p.question)];

let english: ContentPack | null = null;

export function englishPack(): ContentPack {
  if (english) return english;
  english = {
    lessons: Object.fromEntries(ALL_LESSONS.map((r) => [r.lesson.id, extractLesson(r.lesson)])),
    questions: Object.fromEntries(looseQuestions().map((q) => [q.id, extractQuestion(q)])),
    experiments: Object.fromEntries(EXPERIMENTS.map((e) => [e.id, extractExperiment(e)])),
    formulas: Object.fromEntries(Object.entries(FORMULA_EXTRAS).map(([id, x]) => [id, { m: x.meaning, v: x.valid, ...(x.example ? { ex: [...x.example] } : {}) }])),
    projects: Object.fromEntries(PROJECTS.map((p) => [p.id, extractProject(p)])),
  };
  return english;
}

// Each language's course content and interface dictionary load together, as one on-demand chunk.
const loaders: Partial<Record<Language, () => Promise<ContentPack>>> = {
  uz: () =>
    Promise.all([import('./uz'), import('../uz')]).then(([content, ui]) => {
      registerDictionary('uz', ui.UZ);
      return content.UZ_CONTENT;
    }),
};
const loaded: Partial<Record<Language, ContentPack>> = {};
let applied: Language = 'en';

export const contentLanguage = () => applied;

/** Applies an already-loaded pack (or English when `pack` is undefined). */
export function applyPack(lang: Language, pack?: ContentPack) {
  const en = englishPack();
  for (const { lesson } of ALL_LESSONS) injectLesson(lesson, pack?.lessons[lesson.id], en.lessons[lesson.id]);
  for (const q of looseQuestions()) injectQuestion(q, pack?.questions[q.id], en.questions[q.id]);
  for (const e of EXPERIMENTS) injectExperiment(e, pack?.experiments[e.id], en.experiments[e.id]);
  for (const [id, x] of Object.entries(FORMULA_EXTRAS)) {
    const k = pack?.formulas[id];
    const src = en.formulas[id];
    x.meaning = k?.m || src.m;
    x.valid = k?.v || src.v;
    if (src.ex) x.example = src.ex.map((line, i) => k?.ex?.[i] || line);
  }
  for (const p of PROJECTS) injectProject(p, pack?.projects[p.id], en.projects[p.id]);
  applied = lang;
  setLang(lang);
  rebuildFormulas();
}

/** Loads (once) and applies the content of a language. The Uzbek pack is a separate chunk. */
export async function loadContentLanguage(lang: Language): Promise<void> {
  if (lang === 'en') return applyPack('en');
  const pack = (loaded[lang] ??= await loaders[lang]!());
  applyPack(lang, pack);
}
