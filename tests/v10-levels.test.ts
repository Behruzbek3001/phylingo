import { describe, expect, it } from 'vitest';
import * as E from '../src/state/engine';
import { XP } from '../src/state/config';
import { ALL_LESSONS, getLesson } from '../src/data/curriculum';
import { buildLevelSteps, lessonLevelProgress, lessonLevels, levelMinutes } from '../src/lesson/buildSteps';
import { lessonStatus } from '../src/state/selectors';

const T0 = new Date(2026, 10, 10, 12, 0, 0).getTime();
const fresh = () => ({ ...E.createInitialState(T0), onboarded: true });

describe('v10 lessons in short levels', () => {
  it('splits every lesson into levels that use each question exactly once', () => {
    for (const { lesson } of ALL_LESSONS) {
      const levels = lessonLevels(lesson);
      const all = levels.flat().sort((a, b) => a - b);
      expect(all, lesson.id).toEqual(lesson.questions.map((_, i) => i));
      if (lesson.questions.length >= 25) {
        expect(levels.length, lesson.id).toBeGreaterThanOrEqual(4);
        for (const l of levels) expect(l.length, lesson.id).toBeLessThanOrEqual(7);
        for (let k = 1; k <= levels.length; k++) expect(levelMinutes(lesson, k), `${lesson.id} L${k}`).toBeLessThanOrEqual(8);
      }
    }
  });

  it('teaches in level 1 and ends with the recap in the last level', () => {
    const lesson = getLesson('f-measurement')!.lesson;
    const n = lessonLevels(lesson).length;
    expect(buildLevelSteps(lesson, 1)[0].kind).toBe('intro');
    expect(buildLevelSteps(lesson, 2).every((s) => s.kind === 'question')).toBe(true);
    expect(buildLevelSteps(lesson, n).at(-1)!.kind).toBe('review');
  });

  it('pays XP per level once, counts the first level for the streak, and the last level completes the lesson', () => {
    const lesson = getLesson('f-measurement')!.lesson;
    const n = lessonLevels(lesson).length;
    let s = fresh();
    const r1 = E.completeLevel(s, { lessonId: lesson.id, level: 1, levels: n, correct: 5, answered: 5, mistakes: 0, seconds: 180 }, T0);
    s = r1.state;
    expect(r1.summary.xpLines.find((l) => l.label === 'Level {n} complete')?.xp).toBe(XP.level);
    expect(s.streak.current).toBe(1);
    expect(s.lessons[lesson.id].levelsDone).toBe(1);
    expect(lessonStatus(s, lesson.id)).toBe('in-progress');
    expect(lessonLevelProgress(lesson, s.lessons[lesson.id]).level).toBe(2);
    // Replaying level 1 pays nothing more.
    const again = E.completeLevel(s, { lessonId: lesson.id, level: 1, levels: n, correct: 5, answered: 5, mistakes: 0, seconds: 180 }, T0);
    expect(again.summary.xpLines.find((l) => l.label === 'Level {n} complete')).toBeUndefined();
    for (let k = 2; k <= n; k++) s = E.completeLevel(s, { lessonId: lesson.id, level: k, levels: n, correct: 5, answered: 5, mistakes: 0, seconds: 180 }, T0).state;
    expect(s.lessons[lesson.id].completions).toBe(1);
    expect(lessonStatus(s, lesson.id)).not.toBe('in-progress');
    expect(lessonLevelProgress(lesson, s.lessons[lesson.id]).pct).toBe(1);
  });
});

describe('v10 treasure chests', () => {
  it('open once, only after the lesson before them, for a fixed 10-30 XP', () => {
    let s = fresh();
    const blocked = E.openChest(s, 'chest:u1', 'f-intro', T0);
    expect(blocked.opened).toBe(false);
    s = E.completeLesson(s, { lessonId: 'f-intro', correct: 5, answered: 5, mistakes: 0, seconds: 60 }, T0).state;
    const r = E.openChest(s, 'chest:u1', 'f-intro', T0);
    expect(r.opened).toBe(true);
    expect(r.xp).toBe(E.chestReward('chest:u1'));
    expect(r.xp).toBeGreaterThanOrEqual(10);
    expect(r.xp).toBeLessThanOrEqual(30);
    expect(r.state.xp).toBe(s.xp + r.xp);
    const again = E.openChest(r.state, 'chest:u1', 'f-intro', T0);
    expect(again.opened).toBe(false);
    expect(again.state.xp).toBe(r.state.xp);
  });
});

describe('v10 tap-to-answer questions', () => {
  it('splits formulas into tiles, grades tiles by their text, and puts typed answers last in every level', async () => {
    const { formulaTiles } = await import('../src/data/tapQuestions');
    const { grade, tilePool } = await import('../src/lesson/grading');
    expect(formulaTiles('a = (v − u) / t')).toEqual(['a', '=', '(', 'v', '−', 'u', ')', '/', 't']);
    const q = getLesson('f-intro')!.lesson.questions.find((x) => x.id === 'f-intro-tap-tiles')!;
    expect(q.type).toBe('tiles');
    if (q.type !== 'tiles') return;
    const pool = tilePool(q);
    expect(grade(q, { type: 'order', order: q.tiles.map((_, i) => i) })).toBe(true);
    expect(grade(q, { type: 'order', order: [...q.tiles.map((_, i) => i)].reverse() })).toBe(false);
    expect(pool.length).toBe(q.tiles.length + 2);
    for (const { lesson } of ALL_LESSONS)
      for (const level of lessonLevels(lesson)) {
        const types = level.map((i) => lesson.questions[i].type);
        const k = types.findIndex((t) => t === 'numeric' || t === 'fill');
        if (k >= 0) expect(types.slice(k).every((t) => t === 'numeric' || t === 'fill'), lesson.id).toBe(true);
      }
  });

  it('has hand-written graph and arrow questions in English and Uzbek', async () => {
    const { TAP_HAND_BANKS } = await import('../src/data/courses/v10/tap-hand');
    const qs = TAP_HAND_BANKS.flatMap((b) => b.questions);
    expect(qs.filter((q) => q.type === 'pickgraph').length).toBeGreaterThanOrEqual(8);
    expect(qs.filter((q) => q.type === 'arrow').length).toBeGreaterThanOrEqual(12);
    for (const b of TAP_HAND_BANKS) for (const q of b.questions) expect(b.uz[q.id]?.p, q.id).toBeTruthy();
  });
});
