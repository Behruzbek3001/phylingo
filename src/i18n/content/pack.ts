import type { Lesson, Question } from '../../types';
import type { ExperimentDef } from '../../lab/types';

/**
 * A "pack" is the translatable text of one piece of learning content, in the same shape as the
 * content itself but without anything that must not change (ids, numbers, formulas, units,
 * answer indices). The English pack is extracted from the source data; a language pack mirrors it.
 *
 * Empty or missing entries fall back to English, which is only acceptable for text with no words
 * in it ("12.5 m/s"). tests/i18n.test.ts enforces that.
 */
export interface QPack {
  /** prompt */
  p?: string;
  /** options (mcq, formula, graph) */
  o?: string[];
  /** explanation */
  e?: string;
  /** hint */
  h?: string;
  /** common-mistake note */
  m?: string;
  /** worked steps (numeric) */
  s?: string[];
  /** sentence with ___ (fill) */
  sen?: string;
  /** match pairs [left, right] */
  pairs?: [string, string][];
  /** order items */
  items?: string[];
  /** spot-the-error lines */
  lines?: string[];
  /** v10: axis labels of each graph in a pick-the-graph question */
  gs?: [string, string][];
  /** graph axis labels and series labels */
  gx?: string;
  gy?: string;
  gl?: string[];
  /** unit, only when it is a word */
  u?: string;
  /** v5: feedback for specific wrong answers (numeric) */
  dg?: string[];
  /** v6: feedback for specific wrong options (mcq); '' where there is none */
  of?: string[];
}

export interface LessonPack {
  /** concept cards: [heading, body] */
  c: [string, string][];
  /** formula cards: name, meaning of each variable, note */
  f: { n: string; v: string[]; note?: string }[];
  /** caption of the interactive model */
  cap: string;
  q: Record<string, QPack>;
  /** review points */
  r: string[];
  obj: string[];
  rw: string;
  /** worked example: title + steps */
  w?: { t: string; s: string[] };
  /** v5: opening question and the reason to come back */
  hk?: string;
  tz?: string;
  /** v5: the mini-lab's title, task, step prompts, options and conclusion */
  ml?: { t: string; task: string; s: string[]; o: string[][]; c: string };
}

export interface ExpPack {
  intro: string[];
  /** meaning of each formula */
  fm: string[];
  as: string[];
  /** change, observe, record, compare, conclude */
  ins: [string, string, string, string, string];
  hyp: QPack;
  con: QPack;
  q: Record<string, QPack>;
  tryThis: string[];
  /** where is this used? */
  uses?: string;
}

export interface FormulaPack {
  m: string;
  v: string;
  ex?: string[];
}

export interface ProjectPack {
  title: string;
  tagline: string;
  brief: string[];
  obj: string[];
  /** text of each step, in order */
  steps: string[];
  q: Record<string, QPack>;
}

export interface ContentPack {
  lessons: Record<string, LessonPack>;
  /** unit-challenge and placement questions, by question id */
  questions: Record<string, QPack>;
  experiments: Record<string, ExpPack>;
  formulas: Record<string, FormulaPack>;
  projects: Record<string, ProjectPack>;
}

// ───────────────────────── questions ─────────────────────────

const WORD_UNIT = /[A-Za-z]{4,}/;

export function extractQuestion(q: Question): QPack {
  const p: QPack = { p: q.prompt, e: q.explanation, h: q.hint };
  if (q.mistake) p.m = q.mistake;
  switch (q.type) {
    case 'mcq':
    case 'formula':
      p.o = [...q.options];
      if (q.optionFeedback) p.of = q.optionFeedback.map((x) => x ?? '');
      break;
    case 'graph':
      p.o = [...q.options];
      p.gx = q.graph.xLabel;
      p.gy = q.graph.yLabel;
      if (q.graph.series.some((s) => s.label)) p.gl = q.graph.series.map((s) => s.label ?? '');
      break;
    case 'fill':
      p.sen = q.sentence;
      if (q.unit && WORD_UNIT.test(q.unit)) p.u = q.unit;
      break;
    case 'numeric':
      p.s = [...q.steps];
      if (WORD_UNIT.test(q.unit)) p.u = q.unit;
      if (q.diagnoses?.length) p.dg = q.diagnoses.map((d) => d.text);
      break;
    case 'match':
      p.pairs = q.pairs.map((x) => [x.left, x.right]);
      break;
    case 'order':
      p.items = [...q.items];
      break;
    case 'spot':
      p.lines = [...q.lines];
      break;
    case 'pickgraph':
      p.gs = q.graphs.map((g) => [g.xLabel, g.yLabel]);
      break;
    case 'truefalse':
    case 'tiles':
    case 'arrow':
      break;
  }
  return p;
}

const or = (a: string | undefined, b: string | undefined) => (a ? a : (b ?? ''));
const orList = (a: string[] | undefined, b: string[]) => b.map((en, i) => or(a?.[i], en));

/** Writes `pack` into the question, using `en` wherever the pack has nothing. */
export function injectQuestion(q: Question, pack: QPack | undefined, en: QPack) {
  const k = pack ?? {};
  q.prompt = or(k.p, en.p);
  q.explanation = or(k.e, en.e);
  q.hint = or(k.h, en.h);
  if (en.m !== undefined) q.mistake = or(k.m, en.m);
  switch (q.type) {
    case 'mcq':
    case 'formula':
      q.options = orList(k.o, en.o ?? []);
      if (q.optionFeedback && en.of) q.optionFeedback = en.of.map((e, i) => (e ? or(k.of?.[i], e) : null));
      break;
    case 'graph':
      q.options = orList(k.o, en.o ?? []);
      q.graph.xLabel = or(k.gx, en.gx);
      q.graph.yLabel = or(k.gy, en.gy);
      if (en.gl) q.graph.series.forEach((s, i) => (s.label = or(k.gl?.[i], en.gl?.[i]) || undefined));
      break;
    case 'fill':
      q.sentence = or(k.sen, en.sen);
      if (en.u !== undefined) q.unit = or(k.u, en.u);
      break;
    case 'numeric':
      q.steps = orList(k.s, en.s ?? []);
      if (en.u !== undefined) q.unit = or(k.u, en.u);
      if (q.diagnoses && en.dg) q.diagnoses = q.diagnoses.map((d, i) => ({ ...d, text: or(k.dg?.[i], en.dg?.[i]) }));
      break;
    case 'match':
      q.pairs = (en.pairs ?? []).map(([l, r], i) => ({ left: or(k.pairs?.[i]?.[0], l), right: or(k.pairs?.[i]?.[1], r) }));
      break;
    case 'order':
      q.items = orList(k.items, en.items ?? []);
      break;
    case 'spot':
      q.lines = orList(k.lines, en.lines ?? []);
      break;
    case 'pickgraph':
      q.graphs.forEach((g, i) => {
        g.xLabel = or(k.gs?.[i]?.[0], en.gs?.[i]?.[0]);
        g.yLabel = or(k.gs?.[i]?.[1], en.gs?.[i]?.[1]);
      });
      break;
    case 'truefalse':
    case 'tiles':
    case 'arrow':
      break;
  }
}

// ───────────────────────── lessons ─────────────────────────

export function extractLesson(l: Lesson): LessonPack {
  const pack: LessonPack = {
    c: l.concepts.map((c) => [c.heading, c.body]),
    f: l.formulas.map((f) => ({ n: f.name, v: f.vars.map((v) => v.meaning), ...(f.note ? { note: f.note } : {}) })),
    cap: l.visual.caption,
    q: Object.fromEntries(l.questions.map((q) => [q.id, extractQuestion(q)])),
    r: [...l.review],
    obj: [...(l.objectives ?? [])],
    rw: l.realWorld ?? '',
  };
  if (l.worked) pack.w = { t: l.worked.title, s: [...l.worked.steps] };
  if (l.hook) pack.hk = l.hook;
  if (l.teaser) pack.tz = l.teaser;
  if (l.miniLab) pack.ml = { t: l.miniLab.title, task: l.miniLab.task, s: l.miniLab.steps.map((x) => x.prompt), o: l.miniLab.steps.map((x) => [...(x.options ?? [])]), c: l.miniLab.conclusion };
  return pack;
}

export function injectLesson(l: Lesson, pack: LessonPack | undefined, en: LessonPack) {
  l.concepts.forEach((c, i) => {
    c.heading = or(pack?.c?.[i]?.[0], en.c[i][0]);
    c.body = or(pack?.c?.[i]?.[1], en.c[i][1]);
  });
  l.formulas.forEach((f, i) => {
    f.name = or(pack?.f?.[i]?.n, en.f[i].n);
    f.vars.forEach((v, j) => (v.meaning = or(pack?.f?.[i]?.v?.[j], en.f[i].v[j])));
    if (en.f[i].note !== undefined) f.note = or(pack?.f?.[i]?.note, en.f[i].note);
  });
  l.visual.caption = or(pack?.cap, en.cap);
  for (const q of l.questions) injectQuestion(q, pack?.q?.[q.id], en.q[q.id]);
  l.review = orList(pack?.r, en.r);
  l.objectives = orList(pack?.obj, en.obj);
  if (en.rw) l.realWorld = or(pack?.rw, en.rw);
  if (l.worked && en.w) l.worked = { title: or(pack?.w?.t, en.w.t), steps: orList(pack?.w?.s, en.w.s) };
  if (en.hk) l.hook = or(pack?.hk, en.hk);
  if (en.tz) l.teaser = or(pack?.tz, en.tz);
  if (l.miniLab && en.ml) {
    const k = pack?.ml;
    l.miniLab = {
      ...l.miniLab,
      title: or(k?.t, en.ml.t),
      task: or(k?.task, en.ml.task),
      conclusion: or(k?.c, en.ml.c),
      steps: l.miniLab.steps.map((st, i) => ({ ...st, prompt: or(k?.s?.[i], en.ml!.s[i]), ...(st.options ? { options: orList(k?.o?.[i], en.ml!.o[i]) } : {}) })),
    };
  }
}

// ───────────────────────── experiments ─────────────────────────

const asQ = (x: { prompt: string; options: string[]; explanation: string }): QPack => ({ p: x.prompt, o: [...x.options], e: x.explanation });

export function extractExperiment(d: ExperimentDef): ExpPack {
  const i = d.instructions;
  return {
    intro: [...d.intro],
    fm: d.formulas.map((f) => f.meaning),
    as: [...d.assumptions],
    ins: [i.change, i.observe, i.record, i.compare, i.conclude],
    hyp: asQ(d.hypothesis),
    con: asQ(d.conclusion),
    q: Object.fromEntries(d.assessment.map((q) => [q.id, extractQuestion(q)])),
    tryThis: [...d.tryThis],
    uses: d.uses,
  };
}

export function injectExperiment(d: ExperimentDef, pack: ExpPack | undefined, en: ExpPack) {
  d.intro = orList(pack?.intro, en.intro);
  d.formulas.forEach((f, i) => (f.meaning = or(pack?.fm?.[i], en.fm[i])));
  d.assumptions = orList(pack?.as, en.as);
  const ins = orList(pack?.ins, en.ins);
  d.instructions = { change: ins[0], observe: ins[1], record: ins[2], compare: ins[3], conclude: ins[4] };
  for (const [key, enQ] of [['hypothesis', en.hyp], ['conclusion', en.con]] as const) {
    const k = key === 'hypothesis' ? pack?.hyp : pack?.con;
    d[key] = { ...d[key], prompt: or(k?.p, enQ.p), options: orList(k?.o, enQ.o ?? []), explanation: or(k?.e, enQ.e) };
  }
  for (const q of d.assessment) injectQuestion(q, pack?.q?.[q.id], en.q[q.id]);
  d.tryThis = orList(pack?.tryThis, en.tryThis);
  if (en.uses) d.uses = or(pack?.uses, en.uses);
}

/** Every string in a pack, with a path for error messages. */
export function packStrings(pack: unknown, path = ''): { path: string; text: string }[] {
  if (typeof pack === 'string') return [{ path, text: pack }];
  if (Array.isArray(pack)) return pack.flatMap((v, i) => packStrings(v, `${path}[${i}]`));
  if (pack && typeof pack === 'object') return Object.entries(pack).flatMap(([k, v]) => packStrings(v, path ? `${path}.${k}` : k));
  return [];
}
