/**
 * The built-in study helper: what the Tutor page offers when no AI tutor server is available.
 * It is NOT artificial intelligence. It searches PhyLingo's own lessons, formulas and Problem
 * Solver templates for the words in the question and returns the best-matching material, which is
 * always real, reviewed course content. The page labels it accordingly.
 */
import { ALL_LESSONS } from '../data/curriculum';
import { FORMULAS, formulaSlug } from '../data/formulas';
import { PROBLEM_TEMPLATES } from '../data/problems';

export interface HelperLesson {
  id: string;
  title: string;
  tagline: string;
  heading: string;
  excerpt: string;
}
export interface HelperFormula {
  slug: string;
  name: string;
  expr: string;
  meaning: string;
}
export interface HelperResult {
  query: string;
  /** v9: a direct answer — the course sentences that best answer the question, with their lesson. */
  answer?: { text: string; lessonId: string; title: string };
  lessons: HelperLesson[];
  formulas: HelperFormula[];
  problems: { id: string; title: string; topic: string }[];
}

// Small words that carry no topic, in both interface languages.
const STOP = new Set(
  'the and for with what why how does is are was were this that from into when then than which who whom your you can could would should will about there their have has had not but use using find calculate explain mean means meaning between work works help please show give tell need want '
    .concat('nima nega qanday qanaqa bilan uchun va bu shu edi emas yoki ham agar menga iltimos qilib qiling toping hisoblang tushuntiring')
    .split(/\s+/),
);

export function keywords(q: string): string[] {
  const words = q
    .toLowerCase()
    .normalize('NFKC')
    .split(/[^\p{L}\p{N}ʻ'’]+/u)
    .map((w) => w.replace(/^['’ʻ]+|['’ʻ]+$/g, ''))
    .filter((w) => w.length >= 3 && !STOP.has(w));
  return [...new Set(words)].slice(0, 12);
}

const stem = (w: string) => (w.length > 5 ? w.slice(0, w.length - 2) : w);

/** Rare words count for more than common ones ("friction" outweighs "motion"). */
function weights(words: string[]): Map<string, number> {
  const docs = ALL_LESSONS.map(({ lesson }) => `${lesson.title} ${lesson.tagline} ${lesson.concepts.map((c) => c.heading + ' ' + c.body).join(' ')}`.toLowerCase());
  const out = new Map<string, number>();
  for (const w of words) {
    const df = docs.filter((d) => d.includes(stem(w))).length;
    out.set(w, df ? Math.log((docs.length + 1) / df) : 0);
  }
  return out;
}

/** Weighted word hits, letting a word match the start of a longer one (force → forces). */
function hits(text: string, words: string[], w?: Map<string, number>): number {
  const t = text.toLowerCase();
  let n = 0;
  for (const word of words) if (t.includes(stem(word))) n += w?.get(word) ?? 1;
  return n;
}

const plain = (s: string) => s.replace(/\*\*/g, '').replace(/__+/g, '…');

export function studyHelper(query: string, max = 3): HelperResult {
  const words = keywords(query);
  const out: HelperResult = { query, lessons: [], formulas: [], problems: [] };
  if (!words.length) return out;
  out.answer = directAnswer(query);
  const w = weights(words);
  // Words that appear in no lesson cannot help; keep them only for formulas and problems.
  const top = Math.max(...words.map((x) => w.get(x) ?? 0));

  const lessons = ALL_LESSONS.map(({ lesson }) => {
    const title = hits(lesson.title, words, w) * 6;
    const tag = hits(lesson.tagline, words, w) * 3;
    let best = { score: 0, heading: lesson.concepts[0]?.heading ?? '', body: lesson.concepts[0]?.body ?? '' };
    for (const c of lesson.concepts) {
      const sc = hits(c.heading, words, w) * 3 + hits(c.body, words, w);
      if (sc > best.score) best = { score: sc, heading: c.heading, body: c.body };
    }
    return { lesson, score: title + tag + best.score, best };
  })
    .filter((x) => top > 0 && x.score >= top * 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, max);
  out.lessons = lessons.map(({ lesson, best }) => ({ id: lesson.id, title: lesson.title, tagline: lesson.tagline, heading: best.heading, excerpt: plain(best.body).slice(0, 420) }));

  out.formulas = FORMULAS.map((f) => ({ f, score: hits(f.name, words, w) * 4 + hits(f.meaning, words, w) * 2 + hits(f.vars.map((v) => v.meaning).join(' '), words, w) }))
    .filter((x) => top > 0 && x.score >= top * 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map(({ f }) => ({ slug: formulaSlug(f.id), name: f.name, expr: f.expr, meaning: plain(f.meaning) }));

  out.problems = PROBLEM_TEMPLATES.map((p) => ({ p, score: hits(`${p.title} ${p.topic}`, words, w) }))
    .filter((x) => top > 0 && x.score >= top * 0.99)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map(({ p }) => ({ id: p.id, title: p.title, topic: p.topic }));
  return out;
}

/**
 * v9: a direct answer to a question such as "What is inertia?" — the one or two sentences of the
 * course's concept cards that answer it best (a definition of the asked term scores highest). It is
 * search, not AI: the words come from reviewed lessons, in the student's language.
 */
export function directAnswer(query: string): HelperResult['answer'] {
  const words = keywords(query);
  if (!words.length) return undefined;
  const w = weights(words);
  const asked = /\b(what is|what are|what does|define|meaning of|nima|nimani anglatadi)\b/i.test(query);
  let best: { score: number; text: string; lessonId: string; title: string } | undefined;
  for (const { lesson } of ALL_LESSONS) {
    for (const c of lesson.concepts) {
      const sentences = c.body.split(/(?<=[.!?])\s+/);
      sentences.forEach((sentence, i) => {
        // Most of the question's words must be in the sentence (or its card's heading): "why is the sky
        // blue" is not answered by a sentence that only says "blue".
        const covered = words.filter((x) => `${sentence} ${c.heading}`.toLowerCase().includes(stem(x))).length;
        if (covered < Math.ceil(words.length * 0.6)) return;
        let sc = hits(sentence, words, w) + hits(c.heading, words, w) * 0.5;
        // A sentence that defines a word of the question ("**Inertia** is …") is the best answer.
        for (const m of sentence.matchAll(/\*\*([^*]+)\*\*/g)) if (words.some((x) => m[1].toLowerCase().startsWith(stem(x)))) sc += asked ? 6 : 3;
        if (sc > (best?.score ?? 0)) {
          const next = sentences[i + 1] && sentences[i + 1].length < 220 ? ` ${sentences[i + 1]}` : '';
          best = { score: sc, text: plain(sentence + next), lessonId: lesson.id, title: lesson.title };
        }
      });
    }
  }
  const top = Math.max(...words.map((x) => w.get(x) ?? 0));
  if (!best || best.score < Math.max(1.5, top * 1.5)) return undefined;
  return { text: best.text, lessonId: best.lessonId, title: best.title };
}
