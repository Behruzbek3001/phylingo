import { NEW_V8_LESSONS } from '../src/data/courses/v8';
import { describe, expect, it } from 'vitest';
import { LAB_SAMPLES } from './lab-samples';
import { ALL_LESSONS, ALL_UNITS, COURSES, getQuestion } from '../src/data/curriculum';
import { COURSE_TOTALS, STRUCTURE } from '../src/data/structure';
import { V3_ORDER, V3_TO_V4 } from '../src/data/curriculumMigration';
import { FORMULAS } from '../src/data/formulas';
import { PROBLEM_TEMPLATES } from '../src/data/problems';
import { EXPERIMENTS } from '../src/lab/experiments';
import { SIM_COMPONENTS } from '../src/lab/registry';
import { CORE_LAB, NO_CORE_LAB } from '../src/data/labCoverage';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { PLACEMENT_BANK, SKILL_AREAS, areaScore, followUp, placement, placementFromSelfAssessment, type AreaScore, type SkillArea } from '../src/data/diagnostic';
import { PROJECTS, projectQuestions } from '../src/data/projects';
import { CERTIFICATE_DEFS } from '../src/state/certificates';
import { CERTIFICATES } from '../src/state/config';
import { SIM_FOR_LESSON } from '../src/state/selectors';
import { createInitialState } from '../src/state/engine';
import { emptyResponse, formatAnswer, grade, isComplete, parseNumber, responseText } from '../src/lesson/grading';
import { buildLessonSteps, buildUnitChallenge, buildUnitReview } from '../src/lesson/buildSteps';
import { mulberry32 } from '../src/utils/random';
import type { Question } from '../src/types';

/** The 32 lesson ids shipped in v1. Their ids must never change (v4 reorders lessons; see curriculumMigration.ts). */
const V1_LESSONS = {
  foundations: ['f-intro', 'f-quantities', 'f-si', 'f-measurement', 'f-vectors'],
  mechanics: ['m-displacement', 'm-velocity', 'm-acceleration', 'm-graphs', 'm-newton', 'm-friction', 'm-momentum', 'm-energy'],
  statics: ['s-forces', 's-moments', 's-equilibrium', 's-com', 's-stability'],
  waves: ['w-properties', 'w-frequency', 'w-sound', 'w-speed'],
  electricity: ['e-charge', 'e-current', 'e-resistance', 'e-ohm', 'e-circuits'],
  advanced: ['a-gravitation', 'a-circular', 'a-thermo', 'a-em', 'a-modern'],
};

describe('curriculum', () => {
  it('keeps every lesson id from v1, v2 and v3', () => {
    const ids = new Set(ALL_LESSONS.map((r) => r.lesson.id));
    for (const id of Object.values(V3_ORDER).flat()) expect(ids.has(id), id).toBe(true);
    for (const id of Object.values(V1_LESSONS).flat()) expect(ids.has(id), id).toBe(true);
    // The v3 → v4 map places each of the 63 lessons exactly where the map says.
    for (const [id, at] of Object.entries(V3_TO_V4)) {
      const ref = ALL_LESSONS.find((r) => r.lesson.id === id)!;
      expect(ref.course.id, id).toBe(at.course);
      // v8 lessons added since then shift the later numbers by how many came before.
      const added = ALL_LESSONS.filter((r) => NEW_V8_LESSONS.some((n) => n.lesson.id === r.lesson.id) && r.globalIndex < ref.globalIndex).length;
      expect(ref.globalIndex + 1 - added, id).toBe(at.n);
    }
  });
  it('has 7 courses and 200 lessons in the sizes the map promises, with unique ids everywhere', () => {
    expect(COURSES).toHaveLength(7);
    expect(COURSES.map((c) => c.id)).toEqual(['foundations', 'mechanics', 'statics', 'waves', 'electricity', 'advanced', 'aerospace']);
    expect(Object.fromEntries(COURSES.map((c) => [c.id, c.units.reduce((a, u) => a + u.lessons.length, 0)]))).toEqual(COURSE_TOTALS);
    expect(ALL_LESSONS).toHaveLength(Object.values(COURSE_TOTALS).reduce((a, b) => a + b, 0));
    // Every lesson named in the map exists (none skipped for missing content).
    expect(STRUCTURE.flatMap((c) => c.units.flatMap((u) => u.lessons)).filter((id) => !ALL_LESSONS.some((r) => r.lesson.id === id))).toEqual([]);
    const lessonIds = ALL_LESSONS.map((r) => r.lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    expect(new Set(ALL_UNITS.map((u) => u.unit.id)).size).toBe(ALL_UNITS.length);
    const qIds = [...ALL_LESSONS.flatMap((r) => r.lesson.questions), ...ALL_UNITS.flatMap((u) => u.unit.challenge ?? [])].map((q) => q.id);
    expect(new Set(qIds).size).toBe(qIds.length);
  });
  it('new lessons are complete: a worked example, one formula with its validity, at least five checks', () => {
    const old = new Set(Object.values(V3_ORDER).flat());
    for (const { lesson } of ALL_LESSONS.filter((r) => !old.has(r.lesson.id))) {
      expect(lesson.worked?.steps.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.formulas.length, lesson.id).toBeGreaterThanOrEqual(1);
      expect(lesson.formulas[0].note?.length ?? 0, lesson.id).toBeGreaterThan(10);
      expect(lesson.questions.length, lesson.id).toBeGreaterThanOrEqual(5);
      expect(lesson.visual.caption.length, lesson.id).toBeGreaterThan(20);
      // Every lesson calculates something, except where the map's topic is purely conceptual.
      const calc = lesson.questions.some((q) => q.type === 'numeric' || q.type === 'fill');
      expect(calc || lesson.questions.some((q) => q.type === 'order' || q.type === 'spot' || q.type === 'match' || q.type === 'graph'), lesson.id).toBe(true);
    }
  });
  it('every lesson is complete: concepts, formulas, objectives, a real-world hook, questions, review', () => {
    for (const { lesson } of ALL_LESSONS) {
      expect(lesson.concepts.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.formulas.length, lesson.id).toBeGreaterThanOrEqual(1);
      expect(lesson.objectives?.length, lesson.id).toBeGreaterThanOrEqual(2);
      expect(lesson.realWorld, lesson.id).toBeTruthy();
      expect(lesson.questions.length, lesson.id).toBeGreaterThanOrEqual(5);
      expect(lesson.review.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.minutes, lesson.id).toBeGreaterThanOrEqual(4);
      for (const f of lesson.formulas) expect(f.vars.length, `${lesson.id} ${f.name}`).toBeGreaterThanOrEqual(1);
      expect([1, 2, 3, 4], lesson.id).toContain(lesson.level);
    }
  });
  it('v3 lessons carry a worked example with at least three steps', () => {
    const v1 = new Set(Object.values(V1_LESSONS).flat());
    const v3 = ALL_LESSONS.filter((r) => r.lesson.worked);
    expect(v3.length).toBeGreaterThanOrEqual(22);
    // v5 rewrote the displacement lesson as the quality benchmark: a v1 lesson with a worked example.
    const upgraded = new Set(['m-displacement']);
    for (const { lesson } of v3) {
      expect(v1.has(lesson.id) && !upgraded.has(lesson.id), lesson.id).toBe(false);
      expect(lesson.worked!.title.length, lesson.id).toBeGreaterThan(5);
      expect(lesson.worked!.steps.length, lesson.id).toBeGreaterThanOrEqual(3);
    }
  });
  it('every question is well-formed, answerable and has an explanation and a hint', () => {
    const all: Question[] = [...ALL_LESSONS.flatMap((r) => r.lesson.questions), ...ALL_UNITS.flatMap((u) => u.unit.challenge ?? [])];
    for (const q of all) {
      expect(q.explanation.length, q.id).toBeGreaterThan(20);
      expect(q.hint.length, q.id).toBeGreaterThan(5);
      expect(getQuestion(q.id)?.lessonId, q.id).toBeTruthy();
      if (q.type === 'mcq' || q.type === 'formula' || q.type === 'graph') {
        expect(q.options.length, q.id).toBeGreaterThanOrEqual(3);
        expect(q.answer, q.id).toBeLessThan(q.options.length);
        expect(new Set(q.options).size, q.id).toBe(q.options.length);
      }
      if (q.type === 'spot') expect(q.answer, q.id).toBeLessThan(q.lines.length);
      if (q.type === 'order') expect(q.items.length, q.id).toBeGreaterThanOrEqual(3);
      if (q.type === 'match') expect(new Set(q.pairs.map((p) => p.right)).size, q.id).toBe(q.pairs.length);
      if (q.type === 'numeric') expect(q.steps.length, q.id).toBeGreaterThanOrEqual(2);
      if (q.type === 'fill') expect(q.sentence, q.id).toContain('___');
      if (q.type === 'graph') expect(q.graph.series[0].points.length, q.id).toBeGreaterThanOrEqual(2);
    }
  });
  it('every unit has challenge questions and builds a review and a challenge', () => {
    const s = createInitialState();
    for (const { unit } of ALL_UNITS) {
      expect(unit.challenge?.length, unit.id).toBeGreaterThanOrEqual(1);
      const review = buildUnitReview(unit, s);
      expect(review.length, unit.id).toBeGreaterThanOrEqual(Math.min(8, unit.lessons.length * 2));
      const challenge = buildUnitChallenge(unit);
      expect(challenge.length, unit.id).toBeGreaterThanOrEqual(6);
      expect(challenge.some((st) => st.kind === 'question' && (st.question.type === 'order' || st.question.type === 'spot')), unit.id).toBe(true);
    }
  });
  it('v9: unit challenges use only new questions, never lesson questions, and include practical ones', () => {
    const lessonIds = new Set(ALL_LESSONS.flatMap((r) => r.lesson.questions.map((q) => q.id)));
    for (const { unit } of ALL_UNITS) {
      expect(unit.challenge!.length, unit.id).toBeGreaterThanOrEqual(8);
      expect(unit.challenge!.filter((q) => q.practical).length, `${unit.id} practical`).toBeGreaterThanOrEqual(2);
      for (let run = 0; run < 5; run++) {
        const steps = buildUnitChallenge(unit);
        for (const st of steps) if (st.kind === 'question') expect(lessonIds.has(st.question.id), `${unit.id}: ${st.question.id} is a lesson question`).toBe(false);
        expect(steps.some((st) => st.kind === 'question' && st.question.practical), `${unit.id} has a practical question`).toBe(true);
      }
    }
  });
  it('lesson flow: overview, concepts, formulas, visual, questions, review', () => {
    const lesson = ALL_LESSONS[0].lesson;
    const kinds = buildLessonSteps(lesson).map((s) => s.kind);
    // v8: lessons carry 25+ questions; the flow is unchanged.
    expect(lesson.questions.length).toBeGreaterThanOrEqual(25);
    expect(kinds).toEqual(['intro', 'concept', 'concept', 'concept', 'formula', 'visual', ...lesson.questions.map(() => 'question'), 'review']);
  });
});

describe('grading', () => {
  it('parses the number formats students type', () => {
    expect(parseNumber('2,500')).toBe(2500);
    expect(parseNumber('2,5')).toBe(2.5);
    expect(parseNumber(' −40 ')).toBe(-40);
    expect(parseNumber('3e8')).toBe(3e8);
    expect(parseNumber('3 × 10^8')).toBe(3e8);
    expect(parseNumber('1.6x10⁻¹⁹')).toBeCloseTo(1.6e-19, 25);
    expect(parseNumber('10^3')).toBe(1000);
    expect(parseNumber('.5')).toBe(0.5);
    expect(parseNumber('abc')).toBeNull();
    expect(parseNumber('')).toBeNull();
    expect(parseNumber('1.2.3')).toBeNull();
  });
  it('applies tolerance, respects sign, and formats large values', () => {
    const q = getQuestion('m-disp-q2')!.question; // −40 m
    const r = (value: string) => ({ type: 'text' as const, value });
    expect(grade(q, r('-40'))).toBe(true);
    expect(grade(q, r('−40.5'))).toBe(true);
    expect(grade(q, r('40'))).toBe(false);
    expect(grade(q, r('-45'))).toBe(false);
    expect(formatAnswer(1e13)).toBe('1 × 10¹³');
    expect(formatAnswer(3.315e-19)).toBe('3.31 × 10⁻¹⁹');
  });
  it('the correct response grades as correct for every question, and an empty one is incomplete', () => {
    const all: Question[] = [...ALL_LESSONS.flatMap((r) => r.lesson.questions), ...ALL_UNITS.flatMap((u) => u.unit.challenge ?? [])];
    for (const q of all) {
      expect(isComplete(q, emptyResponse(q)), q.id).toBe(false);
      const right =
        q.type === 'mcq' || q.type === 'formula' || q.type === 'graph' || q.type === 'spot' || q.type === 'pickgraph' || q.type === 'arrow'
          ? { type: 'choice' as const, index: q.answer }
          : q.type === 'tiles'
            ? { type: 'order' as const, order: q.tiles.map((_, i) => i) }
          : q.type === 'truefalse'
            ? { type: 'bool' as const, value: q.answer }
            : q.type === 'match'
              ? { type: 'match' as const, pairs: Object.fromEntries(q.pairs.map((_, i) => [i, i])) }
              : q.type === 'order'
                ? { type: 'order' as const, order: q.items.map((_, i) => i) }
                : { type: 'text' as const, value: String(q.answer) };
      expect(grade(q, right), q.id).toBe(true);
      expect(responseText(q, right).length, q.id).toBeGreaterThan(0);
    }
  });
  it('step ordering and error spotting reject wrong answers', () => {
    const order = getQuestion('ch-m1-order')!.question;
    expect(grade(order, { type: 'order', order: [1, 0, 2, 3] })).toBe(false);
    const spot = getQuestion('ch-m2-spot')!.question;
    expect(grade(spot, { type: 'choice', index: 0 })).toBe(false);
    expect(grade(spot, { type: 'choice', index: 1 })).toBe(true);
  });
});

describe('formula library', () => {
  it('has no duplicate ids and every record is complete', () => {
    expect(FORMULAS.length).toBeGreaterThanOrEqual(60);
    expect(new Set(FORMULAS.map((f) => f.id)).size).toBe(FORMULAS.length);
    for (const f of FORMULAS) {
      expect(f.meaning.length, f.id).toBeGreaterThan(15);
      expect(f.valid.length, f.id).toBeGreaterThan(5);
      expect(f.example.steps.length, f.id).toBeGreaterThanOrEqual(2);
      expect(f.vars.length, f.id).toBeGreaterThanOrEqual(1);
    }
  });
});

describe('laboratory', () => {
  it('every experiment has a simulation, a full workflow and valid lesson links', () => {
    expect(EXPERIMENTS).toHaveLength(36);
    for (const e of EXPERIMENTS) {
      expect(SIM_COMPONENTS[e.id], e.id).toBeTruthy();
      expect(e.hypothesis.options.length, e.id).toBe(4);
      expect(e.conclusion.options.length, e.id).toBe(4);
      expect(e.assessment.length, e.id).toBeGreaterThanOrEqual(2);
      expect(e.assumptions.length, e.id).toBeGreaterThanOrEqual(2);
      expect(e.columns.some((c) => c.key === e.vary.key), e.id).toBe(true);
      expect(e.columns.some((c) => c.key === e.measure.key), e.id).toBe(true);
      for (const id of e.relatedLessons) expect(ALL_LESSONS.some((r) => r.lesson.id === id), `${e.id} → ${id}`).toBe(true);
    }
    for (const sim of Object.values(SIM_FOR_LESSON)) expect(EXPERIMENTS.some((e) => e.id === sim), sim).toBe(true);
    // Every lesson an experiment names leads back to the laboratory at its end.
    for (const e of EXPERIMENTS) for (const id of e.relatedLessons) expect(SIM_FOR_LESSON[id], `${id} has no experiment link`).toBeDefined();
    for (const id of Object.keys(SIM_FOR_LESSON)) expect(ALL_LESSONS.some((r) => r.lesson.id === id), `SIM_FOR_LESSON key ${id}`).toBe(true);
  });
  it('builds analysis questions from recorded data, with answers that follow from that data', () => {
    const newton = EXPERIMENTS.find((e) => e.id === 'newton')!;
    const row = (mass: number) => ({ values: { force: 20, mass, friction: 0, net: 20, acceleration: 20 / mass, time: 2, velocity: 40 / mass, distance: 40 / mass } });
    const qs = newton.analysis([row(2), row(5), row(10)]);
    expect(qs.length).toBeGreaterThanOrEqual(3);
    const factor = qs.find((q) => q.id === 'lab-newton-a1')!;
    expect(factor.type).toBe('numeric');
    // mass ×5 (2 → 10 kg) at constant force → acceleration ×0.2
    expect(factor.type === 'numeric' && factor.answer).toBeCloseTo(0.2, 6);
    const compute = qs.find((q) => q.id === 'lab-newton-a2')!;
    expect(compute.type === 'numeric' && compute.answer).toBeCloseTo(10, 6);
    const extreme = qs.find((q) => q.id === 'lab-newton-a3')!;
    expect(extreme.type === 'mcq' && extreme.answer).toBe(0); // the lightest cart, trial 1
  });
  it('v7: every lesson has a core lab or a stated reason; extensions name their tier and lessons', () => {
    for (const { lesson } of ALL_LESSONS) {
      const core = CORE_LAB[lesson.id];
      expect(!!core !== !!NO_CORE_LAB[lesson.id], lesson.id).toBe(true);
      if (core) {
        const e = EXPERIMENTS.find((x) => x.id === core.lab);
        expect(e, `${lesson.id} → ${core.lab}`).toBeDefined();
        expect(e!.tier, `${lesson.id}: a core lab is never behind a plan`).toBeUndefined();
      }
    }
    expect(Object.keys(CORE_LAB).length).toBeGreaterThanOrEqual(185);
    expect(CORE_LAB['e-charge']).toEqual({ lab: 'balloons', fit: 'direct' });
    const ext = EXPERIMENTS.filter((e) => e.tier);
    expect(ext.map((e) => `${e.id}:${e.tier}`).sort()).toEqual(['charge-sensor:plus', 'coulomb-exponent:pro']);
    for (const e of ext) for (const id of e.extensionOf ?? []) expect(ALL_LESSONS.some((r) => r.lesson.id === id), id).toBe(true);
  });
  it('v7: the balloon lab is graded from the student’s own run', () => {
    const e = EXPERIMENTS.find((x) => x.id === 'balloons')!;
    const rows = LAB_SAMPLES.balloons.map((values) => ({ values }));
    const qs = e.analysis(rows);
    const push = qs.find((q) => q.id === 'lab-balloons-a2')!;
    expect(push.type === 'numeric' && push.answer).toBeCloseTo(rows[0].values.force, 2);
    const fd2 = qs.find((q) => q.id === 'lab-balloons-a3')!;
    // charge ×4 (20 → 80 nC) → F d² ×16
    expect(fd2.type === 'numeric' && fd2.answer).toBeCloseTo(16, 0);
  });
  it('analysis builders cope with any plausible data set', () => {
    const sample = LAB_SAMPLES;
    for (const e of EXPERIMENTS) {
      if (e.id === 'newton') continue;
      const qs = e.analysis(sample[e.id].map((values) => ({ values })));
      expect(qs.length, e.id).toBeGreaterThanOrEqual(2);
      for (const q of qs) {
        if (q.type === 'numeric') expect(Number.isFinite(q.answer), q.id).toBe(true);
        expect(q.prompt, q.id).not.toMatch(/NaN|undefined|Infinity/);
      }
    }
  });
});

describe('problem solver', () => {
  it('every template generates consistent, finite problems for many seeds', () => {
    expect(PROBLEM_TEMPLATES.length).toBeGreaterThanOrEqual(15);
    for (const tpl of PROBLEM_TEMPLATES) {
      expect(ALL_LESSONS.some((r) => r.lesson.id === tpl.lessonId), tpl.id).toBe(true);
      for (let seed = 1; seed <= 25; seed++) {
        const p = tpl.generate(mulberry32(seed * 7919));
        expect(Number.isFinite(p.answer) && p.answer > 0, `${tpl.id}#${seed}`).toBe(true);
        expect(p.text, tpl.id).not.toMatch(/NaN|undefined/);
        expect(new Set(p.formulaOptions).size, tpl.id).toBe(p.formulaOptions.length);
        expect(new Set(p.unitOptions).size, tpl.id).toBe(p.unitOptions.length);
        if (p.rearrangeOptions) expect(new Set(p.rearrangeOptions).size, tpl.id).toBe(p.rearrangeOptions.length);
        expect(p.knowns.every((k) => typeof k.value === 'number'), tpl.id).toBe(true);
      }
    }
  });
  it('spot-checks answers against independent arithmetic', () => {
    const find = (id: string) => PROBLEM_TEMPLATES.find((t) => t.id === id)!;
    for (let seed = 1; seed <= 10; seed++) {
      const p = find('kin-v').generate(mulberry32(seed));
      const [u, a, t] = p.knowns.map((k) => k.value!);
      expect(p.answer).toBeCloseTo(u + a * t, 9);
      const m = find('momentum').generate(mulberry32(seed));
      const [m1, u1, m2] = m.knowns.map((k) => k.value!);
      expect(m.answer * (m1 + m2)).toBeCloseTo(m1 * u1, 9); // momentum conserved
      const o = find('ohm').generate(mulberry32(seed));
      expect(o.answer * o.knowns[1].value!).toBeCloseTo(o.knowns[0].value!, 9); // I·R = V
    }
  });
});

describe('achievements and placement', () => {
  it('achievement ids are unique and progress is well-formed for a new profile', () => {
    expect(new Set(ACHIEVEMENTS.map((a) => a.id)).size).toBe(ACHIEVEMENTS.length);
    const s = createInitialState();
    for (const a of ACHIEVEMENTS) {
      const [cur, target] = a.progress(s);
      expect(cur, a.id).toBe(0);
      expect(target, a.id).toBeGreaterThan(0);
    }
  });
  it('placement bank: every area has a core, an easier and a harder question, correct answer first', () => {
    expect(PLACEMENT_BANK).toHaveLength(18);
    for (const area of SKILL_AREAS) for (const tier of ['core', 'easier', 'harder'] as const) expect(PLACEMENT_BANK.some((p) => p.area === area && p.tier === tier), `${area} ${tier}`).toBe(true);
    for (const { question: q } of PLACEMENT_BANK) {
      if (q.type === 'mcq' || q.type === 'graph') {
        expect(q.answer, q.id).toBe(0);
        expect(new Set(q.options).size, q.id).toBe(4);
      }
    }
    expect(followUp('math', true).tier).toBe('harder');
    expect(followUp('math', false).tier).toBe('easier');
    expect([areaScore(true, true), areaScore(true, false), areaScore(false, true), areaScore(false, false)]).toEqual([3, 2, 1, 0]);
  });
  it('placement: level, start point and unlocked lessons follow the scores; nothing is marked complete', () => {
    const all = (n: AreaScore) => Object.fromEntries(SKILL_AREAS.map((k) => [k, n])) as Record<SkillArea, AreaScore>;
    const low = placement(all(0));
    expect(low.level).toBe(1);
    expect(low.recommendedLessonId).toBe('f-intro');
    expect(low.review!.length).toBeGreaterThan(0);
    const top = placement(all(3), ['aerospace']);
    expect(top.level).toBe(4);
    expect(top.recommendedLessonId).toBe('s-equilibrium');
    expect(top.unlocked).toContain('m-energy');
    expect(top.unlocked).toContain(COURSES.find((c) => c.id === 'aerospace')!.units[0].lessons[0].id);
    expect(top.review).toEqual([]);
    // A weak area is sent to the lesson that repairs it.
    const weakUnits = placement({ ...all(3), units: 0 });
    expect(weakUnits.review).toEqual(['f-si', 'f-dimensions']);
    // Interests open a course only from Intermediate up.
    expect(placement(all(1), ['aerospace']).unlocked).not.toContain(COURSES.find((c) => c.id === 'aerospace')!.units[0].lessons[0].id);
    expect(placementFromSelfAssessment(1).recommendedLessonId).toBe('f-intro');
    expect(placementFromSelfAssessment(4).level).toBe(4);
  });
});

describe('projects and certificates', () => {
  it('every project links to real lessons, experiments and questions and has an assessment', () => {
    expect(PROJECTS).toHaveLength(6);
    const ids = new Set<string>();
    for (const p of PROJECTS) {
      expect(p.brief.length, p.id).toBeGreaterThanOrEqual(1);
      expect(p.objectives.length, p.id).toBeGreaterThanOrEqual(2);
      expect(p.assessment.length, p.id).toBeGreaterThanOrEqual(4);
      for (const st of p.steps) {
        if (st.kind === 'read') expect(ALL_LESSONS.some((r) => r.lesson.id === st.lessonId), `${p.id} ${st.lessonId}`).toBe(true);
        if (st.kind === 'lab') expect(EXPERIMENTS.some((e) => e.id === st.simId), `${p.id} ${st.simId}`).toBe(true);
      }
      expect(p.steps.filter((x) => x.kind === 'task').length, p.id).toBeGreaterThanOrEqual(3);
      for (const q of projectQuestions(p)) {
        expect(ids.has(q.id), q.id).toBe(false);
        ids.add(q.id);
        expect(q.explanation.length, q.id).toBeGreaterThan(20);
      }
    }
  });
  it('certificates: unique ids, the six streak lengths, a course certificate per course, nothing earned at the start', () => {
    expect(new Set(CERTIFICATE_DEFS.map((c) => c.id)).size).toBe(CERTIFICATE_DEFS.length);
    expect(CERTIFICATE_DEFS.filter((c) => c.group === 'consistency').map((c) => c.vars?.n)).toEqual([...CERTIFICATES.streakDays]);
    for (const c of COURSES) expect(CERTIFICATE_DEFS.some((d) => d.courseId === c.id), c.id).toBe(true);
    const s = createInitialState();
    for (const d of CERTIFICATE_DEFS) {
      const [cur, target] = d.progress(s, '2026-11-13');
      expect(cur, d.id).toBe(0);
      expect(target, d.id).toBeGreaterThan(0);
      // Never claim accreditation.
      expect(`${d.title} ${d.statement} ${d.requirement}`, d.id).not.toMatch(/accredit|government|university|diploma|degree/i);
    }
  });
});

describe('number parsing regression', () => {
  it('plain numbers starting with 10 are not mistaken for powers of ten', () => {
    expect(parseNumber('100')).toBe(100);
    expect(parseNumber('1029')).toBe(1029);
    expect(parseNumber('10')).toBe(10);
    expect(parseNumber('105.5')).toBe(105.5);
    expect(parseNumber('10^2')).toBe(100);
    expect(parseNumber('10⁻³')).toBeCloseTo(0.001, 12);
    expect(parseNumber('3x10^8')).toBe(3e8);
    expect(parseNumber('3×10⁸')).toBe(3e8);
    expect(parseNumber('2*10^-3')).toBeCloseTo(0.002, 12);
  });
});
