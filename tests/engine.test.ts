import { describe, expect, it } from 'vitest';
import * as E from '../src/state/engine';
import { XP, REVIEW_INTERVALS, STREAK, CERTIFICATES, WEEKLY_MIXED_PASS, HEART_REGEN_MS } from '../src/state/config';
import { courseRequirements, longestActiveRun, perfectWeekProgress } from '../src/state/certificates';
import { placement, SKILL_AREAS, type AreaScore, type SkillArea } from '../src/data/diagnostic';
import { getCourse, courseLessons } from '../src/data/curriculum';
import { getProject } from '../src/data/projects';
import { masteryScore, classifyError } from '../src/state/mastery';
import { lessonStatus, levelInfo, recommendations, reviewQueue, unitStatus } from '../src/state/selectors';
import { getLesson, getUnit } from '../src/data/curriculum';
import { dayKey, addDays } from '../src/utils/date';

const DAY = 86_400_000;
// Fixed "now": midday, so adding whole days never crosses a date boundary unexpectedly.
const T0 = new Date(2026, 10, 10, 12, 0, 0).getTime();
const fresh = () => ({ ...E.createInitialState(T0), onboarded: true });
/** A placement result that only recommends a starting lesson. */
const startAt = (lessonId: string) => ({ takenAt: new Date(T0).toISOString(), correct: 0, total: 0, byArea: {}, recommendedLessonId: lessonId });
const lesson = (id: string, mistakes = 0, now = T0) => (s: ReturnType<typeof fresh>) => E.completeLesson(s, { lessonId: id, correct: 5 - mistakes, answered: 5, mistakes, seconds: 120 }, now);

describe('XP ledger', () => {
  it('pays a first completion once, with the perfect bonus', () => {
    const r = lesson('f-intro')(fresh());
    expect(r.summary.xpLines.map((l) => l.xp)).toEqual(expect.arrayContaining([XP.lessonFirst, XP.perfectBonus]));
    expect(r.state.xp).toBe(r.summary.totalXp);
    expect(r.summary.firstCompletion).toBe(true);
  });
  it('a replay earns XP once per day, then nothing — no farming', () => {
    let s = lesson('f-intro')(fresh()).state;
    const before = s.xp;
    const r1 = lesson('f-intro', 1)(s);
    s = r1.state;
    expect(r1.summary.xpLines.find((l) => l.label === 'Lesson replay')?.xp).toBe(XP.lessonReplay);
    const afterFirstReplay = s.xp;
    expect(afterFirstReplay).toBeGreaterThan(before);
    const r2 = lesson('f-intro', 1)(s);
    expect(r2.state.xp).toBe(afterFirstReplay);
    expect(r2.summary.totalXp).toBe(0);
    // Next day the replay pays again.
    const r3 = lesson('f-intro', 1, T0 + DAY)(r2.state);
    expect(r3.state.xp).toBeGreaterThan(afterFirstReplay);
  });
  it('advanced lessons pay the "difficult" rate', () => {
    const r = lesson('a-thermo', 1)(fresh());
    expect(r.summary.xpLines[0].xp).toBe(XP.lessonFirstHard);
  });
  it('every XP grant is logged with a unique id, and the log sums to the total', () => {
    let s = fresh();
    s = lesson('f-intro')(s).state;
    s = lesson('f-quantities', 2)(s).state;
    s = E.completePractice(s, { correct: 4, answered: 6, seconds: 60 }, T0).state;
    const ids = s.xpLog.map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(s.xpLog.reduce((a, x) => a + x.amount, 0)).toBe(s.xp);
  });
  it('practice XP is reduced after the daily number of full sessions', () => {
    let s = fresh();
    const gains: number[] = [];
    for (let i = 0; i < XP.practiceFullSessionsPerDay + 2; i++) {
      const r = E.completePractice(s, { correct: 5, answered: 6, seconds: 30 }, T0);
      gains.push(r.summary.xpLines.filter((l) => l.label.startsWith('Practice') || l.label.includes('correct') || l.label.startsWith('Extra')).reduce((a, l) => a + l.xp, 0));
      s = r.state;
    }
    expect(gains[0]).toBe(XP.practiceBase + 5);
    expect(gains[gains.length - 1]).toBe(XP.practiceMinimal);
  });
  it('solver XP is capped per day', () => {
    let s = fresh();
    let total = 0;
    for (let i = 0; i < 12; i++) {
      const r = E.recordSolved(s, { templateId: 'kin-v', correct: true }, T0);
      total += r.xp;
      s = r.state;
    }
    expect(total).toBe(XP.solverDailyCap);
    expect(s.solver.solved).toBe(12);
  });
});

describe('hearts', () => {
  it('a wrong lesson answer costs a heart; practice and unit answers do not; never negative', () => {
    let s = fresh();
    const wrong = (mode: 'lesson' | 'practice' | 'unit') => (s = E.recordAnswer(s, { questionId: 'f-intro-q1', lessonId: 'f-intro', correct: false, mode }, T0).state);
    wrong('practice');
    wrong('unit');
    expect(s.hearts.current).toBe(5);
    for (let i = 0; i < 8; i++) wrong('lesson');
    expect(s.hearts.current).toBe(0);
  });
  it('regenerates one heart per interval and practice restores one', () => {
    let s = fresh();
    for (let i = 0; i < 3; i++) s = E.recordAnswer(s, { questionId: 'f-intro-q1', lessonId: 'f-intro', correct: false, mode: 'lesson' }, T0).state;
    expect(s.hearts.current).toBe(2);
    s = E.tick(s, T0 + 4 * 3_600_000 + 60_000).state;
    expect(s.hearts.current).toBe(3);
    const r = E.completePractice(s, { correct: 1, answered: 1, seconds: 10 }, T0 + 4 * 3_600_000 + 120_000);
    expect(r.heartRestored).toBe(true);
    expect(r.state.hearts.current).toBe(4);
    s = E.tick(r.state, T0 + 10 * DAY).state;
    expect(s.hearts.current).toBe(5);
  });
});

describe('plan perks (v8)', () => {
  it('Plus and Pro: wrong answers never cost hearts; Free: they do', () => {
    let free = fresh();
    free = E.recordAnswer(free, { questionId: 'f-intro-q1', lessonId: 'f-intro', correct: false, mode: 'lesson' }, T0).state;
    expect(free.hearts.current).toBe(4);
    let paid = { ...fresh(), planPerks: { plan: 'pro' as const, unlimitedHearts: true, streakFreezes: 5, checkedAt: T0 } };
    for (let i = 0; i < 8; i++) paid = E.recordAnswer(paid, { questionId: 'f-intro-q1', lessonId: 'f-intro', correct: false, mode: 'lesson' }, T0).state;
    expect(paid.hearts.current).toBe(5);
    expect(E.maxFreezes(paid)).toBe(5);
    expect(E.maxFreezes(fresh())).toBe(2);
  });
  it('a streak freeze can be bought for XP without lowering total XP', () => {
    const s = { ...fresh(), xp: 450, streakFreezes: 0 };
    const a = E.buyStreakFreeze(s);
    expect(a.ok).toBe(true);
    expect(a.state.streakFreezes).toBe(1);
    expect(a.state.xp).toBe(450);
    expect(E.spendableXp(a.state)).toBe(250);
    const b = E.buyStreakFreeze(a.state);
    expect(b.ok).toBe(true);
    expect(E.buyStreakFreeze(b.state)).toMatchObject({ ok: false, why: 'full' });
    expect(E.buyStreakFreeze({ ...fresh(), xp: 50 })).toMatchObject({ ok: false, why: 'xp' });
  });
});

describe('streak', () => {
  it('extends on consecutive days and resets after a gap', () => {
    let s = lesson('f-intro')(fresh()).state;
    expect(s.streak.current).toBe(1);
    s = lesson('f-quantities', 0, T0 + DAY)(E.tick(s, T0 + DAY).state).state;
    expect(s.streak.current).toBe(2);
    s = E.tick(s, T0 + 4 * DAY).state;
    expect(s.streak.current).toBe(0);
    expect(s.streak.longest).toBe(2);
  });
  it('opening the app or exploring a simulation does not count as activity', () => {
    let s = fresh();
    s = E.tick(s, T0).state;
    s = E.exploreSimulation(s, 'projectile', T0).state;
    expect(s.streak.current).toBe(0);
    expect(s.streak.lastActiveDate).toBeNull();
  });
  it('earns a freeze at 7 days and uses it to cover one missed day', () => {
    let s = fresh();
    // v5: streak days come from completing a full lesson.
    // A new curriculum lesson each day (a finished lesson is review and never earns the day).
    const ids = courseLessons(getCourse('foundations')!).map((l) => l.id);
    let k = 0;
    const lesson = (st: typeof s, now: number) => E.completeLesson(st, { lessonId: ids[k++], correct: 5, answered: 5, mistakes: 0, seconds: 300 }, now).state;
    for (let d = 0; d < STREAK.freezeEveryDays; d++) {
      const now = T0 + d * DAY;
      s = lesson(E.tick(s, now).state, now);
    }
    expect(s.streak.current).toBe(7);
    expect(s.streakFreezes).toBe(1);
    // Miss day 7 entirely, come back on day 8.
    const back = T0 + 8 * DAY;
    s = E.tick(s, back).state;
    expect(s.streak.current).toBe(7);
    expect(s.streakFreezes).toBe(0);
    expect(s.freezeUsedDates).toContain(addDays(dayKey(new Date(T0)), 7));
    s = lesson(s, back);
    expect(s.streak.current).toBe(8);
    // A second gap with no freeze left breaks the streak.
    s = E.tick(s, back + 3 * DAY).state;
    expect(s.streak.current).toBe(0);
  });
});

describe('v5 daily lesson rhythm', () => {
  it('one full lesson meets the daily goal and earns the streak day; practice alone does not', () => {
    let s = fresh();
    s = E.completePractice(s, { correct: 3, answered: 3, seconds: 60 }, T0).state;
    expect(s.streak.current).toBe(0);
    expect(s.activity[dayKey(new Date(T0))]?.goalMet).toBeFalsy();
    const r = E.completeLesson(s, { lessonId: 'f-intro', correct: 5, answered: 5, mistakes: 0, seconds: 300 }, T0);
    expect(r.state.streak.current).toBe(1);
    expect(r.state.activity[dayKey(new Date(T0))].goalMet).toBe(true);
    expect(r.summary.xpLines.some((l) => l.label === 'Daily lesson bonus')).toBe(true);
    // A second lesson the same day: no second goal bonus, no second streak day.
    const again = E.completeLesson(r.state, { lessonId: 'f-observe', correct: 5, answered: 5, mistakes: 0, seconds: 300 }, T0 + 1000);
    expect(again.state.streak.current).toBe(1);
    expect(again.summary.xpLines.some((l) => l.label === 'Daily lesson bonus')).toBe(false);
  });

  it('v6: one curriculum lesson a day — the reserved one counts, a second or a review does not', () => {
    let s = fresh();
    s = E.reserveDailyLesson(s, 'f-intro', T0);
    s = E.reserveDailyLesson(s, 'f-observe', T0); // a second reservation on the device is ignored
    expect(s.daily!.lessonId).toBe('f-intro');
    const done = E.completeLesson(s, { lessonId: 'f-intro', correct: 5, answered: 5, mistakes: 0, seconds: 300 }, T0);
    expect(done.summary.dailyLesson).toBe(true);
    expect(done.state.daily!.completedAt).toBeTruthy();
    const other = E.completeLesson(done.state, { lessonId: 'f-observe', correct: 5, answered: 5, mistakes: 0, seconds: 300 }, T0 + 1000);
    expect(other.summary.dailyLesson).toBe(false);
    const review = E.completeLesson(done.state, { lessonId: 'f-intro', correct: 5, answered: 5, mistakes: 0, seconds: 300 }, T0 + 2000);
    expect(review.summary.dailyLesson).toBe(false);
    // Next learning day: a fresh reservation.
    expect(E.reserveDailyLesson(done.state, 'f-observe', T0 + DAY).daily!.lessonId).toBe('f-observe');
  });

  it('v6: a time-zone edit keeps today’s reservation until its own day ends', () => {
    let s = { ...fresh(), settings: { ...fresh().settings, timezone: 'Asia/Tashkent' } };
    s = E.reserveDailyLesson(s, 'f-intro', T0);
    s = { ...s, settings: { ...s.settings, timezone: 'Pacific/Kiritimati' } };
    expect(E.countsAsToday(s, 'f-observe', T0 + 1000)).toBe(false);
  });
});

describe('daily quests and monthly challenge', () => {
  it('creates three quests for the day and regenerates them on a new date', () => {
    const s = fresh();
    expect(s.quests.items).toHaveLength(3);
    expect(s.quests.date).toBe(dayKey(new Date(T0)));
    expect(s.quests.items[0].kind).toBe('lesson');
    const next = E.tick(s, T0 + DAY).state;
    expect(next.quests.date).toBe(dayKey(new Date(T0 + DAY)));
    expect(next.quests.items.every((q) => q.progress === 0)).toBe(true);
  });
  it('quest progress updates automatically and the reward is paid exactly once', () => {
    let s = fresh();
    const r = lesson('f-intro')(s);
    s = r.state;
    const q = s.quests.items.find((x) => x.kind === 'lesson')!;
    expect(q.done).toBe(true);
    expect(s.xpLog.filter((x) => x.id === `quest:${s.quests.date}:lesson`)).toHaveLength(1);
    expect(r.summary.xpLines.some((l) => l.label === 'Quest rewards')).toBe(true);
    const again = lesson('f-quantities')(s).state;
    expect(again.xpLog.filter((x) => x.id === `quest:${s.quests.date}:lesson`)).toHaveLength(1);
    expect(again.questsCompleted).toBeGreaterThanOrEqual(1);
  });
  it('monthly challenge counts activities and pays once', () => {
    let s = fresh();
    s = { ...s, monthly: { ...s.monthly, kind: 'experiments', target: 2, progress: 0, done: false } };
    const run = (id: string) => (s = E.completeExperiment(s, { simId: id, correct: 3, total: 4, trials: [], seconds: 60, hypothesisCorrect: true }, T0).state);
    run('newton');
    expect(s.monthly.progress).toBe(1);
    run('ohm');
    expect(s.monthly.done).toBe(true);
    const paid = s.xpLog.filter((x) => x.source === 'monthly');
    expect(paid).toHaveLength(1);
    run('friction');
    expect(s.xpLog.filter((x) => x.source === 'monthly')).toHaveLength(1);
  });
});

describe('unlocking, units and placement', () => {
  it('lessons unlock in order within a course', () => {
    let s = fresh();
    expect(lessonStatus(s, 'f-intro')).toBe('available');
    expect(lessonStatus(s, 'f-observe')).toBe('locked');
    s = lesson('f-intro', 1)(s).state;
    expect(lessonStatus(s, 'f-intro')).toBe('completed');
    expect(lessonStatus(s, 'f-observe')).toBe('available');
    expect(lessonStatus(lesson('f-observe')(s).state, 'f-observe')).toBe('mastered');
  });
  it('unit review unlocks after all lessons; challenge after the review; challenge needs 80%', () => {
    let s = fresh();
    const unit = getUnit('foundations-u1')!.unit;
    expect(unitStatus(s, unit).review).toBe('locked');
    for (const l of unit.lessons) s = lesson(l.id)(s).state;
    expect(unitStatus(s, unit).review).toBe('available');
    expect(unitStatus(s, unit).challenge).toBe('locked');
    const base = { unitId: unit.id, seconds: 60, lessonIds: unit.lessons.map((l) => l.id) };
    const rev = E.completeUnitActivity(s, { ...base, kind: 'review', correct: 3, answered: 4 }, T0);
    s = rev.state;
    expect(rev.summary.xpLines[0].xp).toBe(XP.unitReview);
    expect(unitStatus(s, unit).challenge).toBe('available');
    const fail = E.completeUnitActivity(s, { ...base, kind: 'challenge', correct: 3, answered: 6 }, T0);
    expect(fail.summary.passed).toBe(false);
    expect(fail.summary.totalXp).toBe(0);
    expect(unitStatus(fail.state, unit).challenge).toBe('available');
    const pass = E.completeUnitActivity(fail.state, { ...base, kind: 'challenge', correct: 5, answered: 6 }, T0);
    expect(pass.summary.passed).toBe(true);
    expect(unitStatus(pass.state, unit).challenge).toBe('done');
    // Repeating the review the same day pays the small repeat reward once.
    const rep1 = E.completeUnitActivity(pass.state, { ...base, kind: 'review', correct: 4, answered: 4 }, T0);
    const rep2 = E.completeUnitActivity(rep1.state, { ...base, kind: 'review', correct: 4, answered: 4 }, T0);
    expect(rep1.summary.totalXp).toBeGreaterThan(0);
    expect(rep2.summary.totalXp).toBe(0);
  });
  it('placement unlocks only the recommended lesson and locks nothing', () => {
    const s = E.applyPlacement(fresh(), startAt('m-newton'));
    expect(lessonStatus(s, 'm-newton')).toBe('available');
    // The course's first lesson stays open: placement never locks anything.
    expect(lessonStatus(s, courseLessons(getCourse('mechanics')!)[0].id)).toBe('available');
    expect(lessonStatus(s, 'm-friction')).toBe('locked');
    expect(s.currentCourseId).toBe('mechanics');
  });
});

describe('experiments', () => {
  it('exploring is not completing; completion pays once then a daily repeat', () => {
    let s = E.exploreSimulation(fresh(), 'newton', T0).state;
    expect(s.simsExplored.newton).toBeTruthy();
    expect(s.experiments.newton).toBeUndefined();
    expect(s.labRecent[0]).toBe('newton');
    const input = { simId: 'newton', correct: 4, total: 5, trials: [{ values: { mass: 5 } }], seconds: 300, hypothesisCorrect: true };
    const r1 = E.completeExperiment(s, input, T0);
    expect(r1.summary.xpLines[0].xp).toBe(XP.experimentFirst);
    const r2 = E.completeExperiment(r1.state, input, T0);
    expect(r2.summary.xpLines[0].xp).toBe(XP.experimentRepeat);
    const r3 = E.completeExperiment(r2.state, input, T0);
    expect(r3.summary.totalXp).toBe(0);
    expect(r3.state.experiments.newton.completions).toBe(3);
    expect(r3.state.experiments.newton.bestScore).toBeCloseTo(0.8);
  });
});

describe('mistakes, review schedule and mastery', () => {
  it('records the response, class and attempts; resolves when corrected in practice', () => {
    let s = fresh();
    const base = { questionId: 'f-si-q2', lessonId: 'f-si', qtype: 'numeric' as const };
    s = E.recordAnswer(s, { ...base, correct: false, mode: 'lesson', response: '259.2 m/s', correctResponse: '20 m/s', errorClass: 'unit' }, T0).state;
    s = E.recordAnswer(s, { ...base, correct: false, mode: 'lesson', response: '2 m/s', correctResponse: '20 m/s', errorClass: 'unit' }, T0 + 1000).state;
    const m = s.mistakes['f-si-q2'];
    expect(m).toMatchObject({ count: 2, resolved: false, lastResponse: '2 m/s', correctResponse: '20 m/s', errorClass: 'unit', courseId: 'foundations', qtype: 'numeric' });
    // A correct answer inside the lesson run (the "second chance") does not clear it…
    s = E.recordAnswer(s, { ...base, correct: true, mode: 'lesson' }, T0).state;
    expect(s.mistakes['f-si-q2'].resolved).toBe(false);
    // …a correct answer in practice does.
    s = E.recordAnswer(s, { ...base, correct: true, mode: 'practice' }, T0).state;
    expect(s.mistakes['f-si-q2'].resolved).toBe(true);
    expect(s.mistakesResolved).toBe(1);
  });
  it('classifies numeric errors only when the evidence supports it', () => {
    const q = getLesson('f-si')!.lesson.questions.find((x) => x.id === 'f-si-q2')!; // answer 20 m/s
    expect(classifyError(q, 'f-si', -20)).toBe('sign');
    expect(classifyError(q, 'f-si', 2000)).toBe('unit');
    expect(classifyError(q, 'f-si', 72)).toBe('unit'); // forgot the 3.6 conversion
    expect(classifyError(q, 'f-si', 20.9)).toBe('calculation');
    expect(classifyError(q, 'f-si', 137)).toBe('unclassified');
    const graph = getLesson('m-graphs')!.lesson.questions[0];
    expect(classifyError(graph, 'm-graphs')).toBe('graph');
  });
  it('schedules reviews at growing intervals and brings weak topics back tomorrow', () => {
    const today = dayKey(new Date(T0));
    let s = lesson('f-intro')(fresh()).state;
    expect(s.reviews['f-intro']).toMatchObject({ stage: 0, due: addDays(today, REVIEW_INTERVALS[0]) });
    const when = T0 + DAY;
    const answers = (correct: boolean) => Array.from({ length: 4 }, (_, i) => ({ questionId: `f-intro-q${i + 1}`, lessonId: 'f-intro', correct }));
    expect(reviewQueue(s, dayKey(new Date(when))).due).toHaveLength(1);
    s = E.completePractice(s, { correct: 4, answered: 4, seconds: 30, mode: 'review', answers: answers(true) }, when).state;
    expect(s.reviews['f-intro']).toMatchObject({ stage: 1, due: addDays(dayKey(new Date(when)), REVIEW_INTERVALS[1]) });
    expect(s.counters.reviewsDone).toBe(1);
    const later = when + 3 * DAY;
    s = E.completePractice(s, { correct: 1, answered: 4, seconds: 30, mode: 'review', answers: answers(false) }, later).state;
    expect(s.reviews['f-intro']).toMatchObject({ stage: 0, due: addDays(dayKey(new Date(later)), 1) });
  });
  it('mastery needs volume: one correct answer is not mastery', () => {
    let s = fresh();
    s = E.recordAnswer(s, { questionId: 'f-intro-q1', lessonId: 'f-intro', correct: true, mode: 'lesson' }, T0).state;
    expect(masteryScore(s, 'f-intro', dayKey(new Date(T0)))).toBeLessThan(20);
    for (let i = 0; i < 9; i++) s = E.recordAnswer(s, { questionId: 'f-intro-q1', lessonId: 'f-intro', correct: true, mode: 'practice' }, T0).state;
    const noReview = masteryScore(s, 'f-intro', dayKey(new Date(T0)));
    expect(noReview).toBe(75); // full accuracy + recency, no review stage yet
    s = { ...s, reviews: { 'f-intro': { stage: REVIEW_INTERVALS.length - 1, due: addDays(dayKey(new Date(T0)), 10) } } };
    expect(masteryScore(s, 'f-intro', dayKey(new Date(T0)))).toBe(100);
    s = { ...s, reviews: { 'f-intro': { stage: REVIEW_INTERVALS.length - 1, due: addDays(dayKey(new Date(T0)), -2) } } };
    expect(masteryScore(s, 'f-intro', dayKey(new Date(T0)))).toBe(90);
  });
  it('recommendations never list the same lesson twice', () => {
    // The placement gap (f-si) is also the next lesson in the course.
    let s = lesson('f-quantities')(lesson('f-intro')(fresh()).state).state;
    s = E.applyPlacement(s, { ...startAt('f-intro'), review: ['f-si'] });
    const to = recommendations(s, 8).map((r) => r.to);
    expect(to).toContain('/lesson/f-si');
    expect(new Set(to).size).toBe(to.length);
  });
  it('recommendations come from real performance', () => {
    let s = fresh();
    expect(recommendations(s).map((r) => r.kind)).toEqual(['next']);
    s = lesson('m-displacement', 3)(E.applyPlacement(s, startAt('m-displacement'))).state;
    for (const id of ['m-disp-q1', 'm-disp-q2', 'm-disp-q3']) s = E.recordAnswer(s, { questionId: id, lessonId: 'm-displacement', correct: false, mode: 'lesson' }, T0).state;
    const kinds = recommendations(s, 6).map((r) => r.kind);
    expect(kinds).toEqual(expect.arrayContaining(['mistakes', 'explain', 'review', 'next']));
  });
});

describe('levels', () => {
  it('levels are monotonic and consistent', () => {
    expect(levelInfo(0).level).toBe(1);
    expect(levelInfo(99).level).toBe(1);
    expect(levelInfo(100).level).toBe(2);
    expect(levelInfo(250).level).toBe(3);
    const l = levelInfo(300);
    expect(l.pct).toBeGreaterThan(0);
    expect(l.pct).toBeLessThan(1);
  });
});

describe('migration from v1', () => {
  const v1 = {
    version: 1,
    onboarded: true,
    profile: { username: 'Ada', avatarGlyph: 'Ω', avatarColor: '#2563eb', joinedAt: '2026-10-01' },
    settings: { theme: 'dark', dailyGoal: 30, sound: false, reducedMotion: true, autoHints: true },
    xp: 68,
    weeklyXp: 68,
    weekId: '2026-11-09',
    league: 1,
    leagueHistory: [{ weekId: '2026-11-02', league: 0, rank: 2, result: 'promoted' }],
    streak: { current: 4, longest: 9, lastActiveDate: '2026-11-09' },
    hearts: { current: 3, lastRegenAt: T0 - 60_000 },
    lessons: {
      'f-intro': { completions: 1, bestAccuracy: 1, correct: 5, answered: 5, lastCompletedAt: '2026-11-09T10:00:00.000Z' },
      'f-quantities': { completions: 1, bestAccuracy: 0.71, correct: 5, answered: 7 },
      'f-si': { completions: 0, bestAccuracy: 0, correct: 1, answered: 2, resume: { stepIndex: 6, correct: 1, answered: 2, mistakes: 1, requeue: ['f-si-q1'] } },
    },
    mistakes: { 'f-si-q1': { questionId: 'f-si-q1', lessonId: 'f-si', count: 1, lastAt: '2026-11-09T10:05:00.000Z', resolved: false } },
    activity: { '2026-11-09': { xp: 68, lessons: 2, seconds: 600, correct: 11, answered: 14, goalMet: true } },
    achievements: { 'first-lesson': '2026-11-09T10:00:00.000Z', perfect: '2026-11-09T10:00:00.000Z', 'sim-explorer': '2026-11-09T11:00:00.000Z' },
    simsExplored: { projectile: 'x', newton: 'x', 'free-fall': 'x', friction: 'x', pendulum: 'x', ohm: 'x' },
    currentCourseId: 'foundations',
    practiceSessions: 1,
    perfectLessons: 1,
    mistakesResolved: 2,
  };
  it('keeps everything a v1 student had', () => {
    const { state: s, from, migrated } = E.migrate(JSON.parse(JSON.stringify(v1)), T0);
    expect(from).toBe(1);
    expect(migrated).toBe(true);
    expect(s.version).toBe(E.SCHEMA_VERSION);
    expect(s).toMatchObject({ xp: 68, weeklyXp: 68, league: 1, practiceSessions: 1, perfectLessons: 1, mistakesResolved: 2, onboarded: true });
    expect(s.profile).toMatchObject(v1.profile);
    expect(s.settings).toMatchObject({ theme: 'dark', sound: false, reducedMotion: true, autoHints: true, language: 'en' });
    expect(s.streak).toEqual(v1.streak);
    expect(s.hearts.current).toBe(3);
    expect(s.achievements).toEqual(v1.achievements);
    expect(Object.keys(s.simsExplored)).toHaveLength(6);
    expect(s.activity['2026-11-09'].xp).toBe(68);
    expect(s.leagueHistory).toHaveLength(1);
    expect(lessonStatus(s, 'f-intro')).toBe('mastered');
    expect(lessonStatus(s, 'f-quantities')).toBe('completed');
    expect(lessonStatus(s, 'f-si')).toBe('in-progress');
    expect(lessonStatus(s, 'f-measurement')).toBe('locked');
  });
  it('adapts what changed: goal scale, resume position, new structures', () => {
    const s = E.migrate(JSON.parse(JSON.stringify(v1)), T0).state;
    expect(s.settings.dailyGoal).toBe(60); // 30 XP "Serious" → 60 XP "Serious"
    expect(s.lessons['f-si'].resume?.stepIndex).toBe(7); // v2 lessons gained an overview step
    expect(s.mistakes['f-si-q1']).toMatchObject({ courseId: 'foundations', qtype: 'fill', firstAt: '2026-11-09T10:05:00.000Z' });
    expect(Object.keys(s.reviews).sort()).toEqual(['f-intro', 'f-quantities']);
    expect(s.quests.items).toHaveLength(3);
    expect(s.xpLog).toEqual([]);
    expect(s.experiments).toEqual({});
  });
  it('is idempotent: migrating v2 data changes nothing', () => {
    const once = E.migrate(JSON.parse(JSON.stringify(v1)), T0).state;
    const twice = E.migrate(JSON.parse(JSON.stringify(once)), T0);
    expect(twice.migrated).toBe(false);
    expect(twice.state).toEqual(once);
  });
  it('repairs damaged fields instead of discarding the profile', () => {
    const broken = { ...v1, xp: 'lots', hearts: { current: -4 }, lessons: { 'f-intro': 'oops', 'f-si': { completions: 2, answered: 3, correct: 99 } }, streak: null, quests: 7, league: 99 };
    const s = E.migrate(broken, T0).state;
    expect(s.xp).toBe(0);
    expect(s.hearts.current).toBe(0);
    expect(s.lessons['f-intro']).toBeUndefined();
    expect(s.lessons['f-si']).toMatchObject({ completions: 2, answered: 3, correct: 3 });
    expect(s.streak.current).toBe(0);
    expect(s.quests.items).toHaveLength(3);
    expect(s.league).toBe(8);
    expect(s.profile.username).toBe('Ada');
  });
  it('rejects something that is not progress data at all', () => {
    expect(() => E.migrate('hello', T0)).toThrow();
    expect(() => E.migrate(null, T0)).toThrow();
    expect(() => E.migrate([1, 2], T0)).toThrow();
  });
});

// ───────────────────────── v3 ─────────────────────────

/** XP from one named line of a session summary (other lines, such as the daily-goal bonus, may also appear). */
const lineXp = (r: { summary: { xpLines: { label: string; xp: number }[] } }, label: string) => r.summary.xpLines.filter((l) => l.label === label).reduce((a, l) => a + l.xp, 0);
const days = (start: string, n: number) => Array.from({ length: n }, (_, i) => addDays(start, i));
const TODAY = dayKey(new Date(T0)); // 2026-11-10

describe('v3: learning days and streak certificates', () => {
  it('migration rebuilds learning days from the activity log and leaves out frozen days', () => {
    const v2 = { ...JSON.parse(JSON.stringify(E.createInitialState(T0))), version: 2, onboarded: true };
    delete v2.activeDays;
    v2.activity = {
      '2026-11-05': { xp: 30, lessons: 1, seconds: 300, correct: 5, answered: 5 },
      '2026-11-06': { xp: 0, lessons: 0, seconds: 0, correct: 0, answered: 0 },
      '2026-11-07': { xp: 12, lessons: 0, seconds: 100, correct: 4, answered: 5 },
      '2026-11-08': { xp: 20, lessons: 1, seconds: 200, correct: 3, answered: 4 },
    };
    v2.freezeUsedDates = ['2026-11-06', '2026-11-08'];
    const { state, from } = E.migrate(v2, T0);
    expect(from).toBe(2);
    expect(state.version).toBe(E.SCHEMA_VERSION);
    // 11-06 had no learning; 11-08 was covered by a freeze, so it is left out even though it has activity.
    expect(state.activeDays).toEqual(['2026-11-05', '2026-11-07']);
    expect(state.certificates).toEqual({});
  });
  it('the 10-day certificate needs 10 real learning days in a row, and is issued once', () => {
    let s = { ...fresh(), activeDays: days('2026-10-31', 9) }; // 31 Oct – 8 Nov: 9 days, then a gap on 9 Nov
    s = lesson('f-intro')(s).state;
    expect(longestActiveRun(s)).toBe(9);
    expect(s.certificates['streak-10']).toBeUndefined();
    s = { ...fresh(), activeDays: days('2026-11-01', 9) }; // 1–9 Nov, then today
    const r = lesson('f-intro')(s);
    expect(r.state.activeDays.at(-1)).toBe(TODAY);
    const cert = r.state.certificates['streak-10'];
    expect(cert).toBeTruthy();
    expect(cert.serial).toMatch(/^PL-2026-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/);
    expect(r.toasts.some((t) => t.kind === 'certificate')).toBe(true);
    // Learning again later never re-issues it or changes its serial.
    const again = lesson('f-quantities', 0, T0 + DAY)(r.state);
    expect(again.state.certificates['streak-10']).toEqual(cert);
    expect(again.toasts.some((t) => t.kind === 'certificate' && t.body === 'Consistency Starter')).toBe(false);
  });
  it('a day protected by a streak freeze keeps the streak counter but breaks the certificate run', () => {
    const frozen = '2026-11-05';
    let s = { ...fresh(), activeDays: days('2026-11-01', 9).filter((d) => d !== frozen), freezeUsedDates: [frozen], streak: { current: 9, longest: 9, lastActiveDate: '2026-11-09' } };
    s = lesson('f-intro')(s).state;
    expect(s.streak.current).toBe(10);
    expect(longestActiveRun(s)).toBe(5);
    expect(s.certificates['streak-10']).toBeUndefined();
  });
  it('perfect week: seven days with enough answers and 90% accuracy over the whole week', () => {
    const week = days('2026-11-03', 7);
    const activity = Object.fromEntries(week.map((d, i) => [d, { xp: 20, lessons: 1, seconds: 300, correct: i === 0 ? 8 : 10, answered: 10 }]));
    // One 80% day is made up for by the rest of the week: 68/70 = 97%.
    expect(perfectWeekProgress({ ...fresh(), activeDays: week, activity })).toBe(7);
    // Too few answers on one day breaks the run.
    const thin = { ...activity, [week[3]]: { ...activity[week[3]], correct: 4, answered: 4 } };
    expect(perfectWeekProgress({ ...fresh(), activeDays: week, activity: thin })).toBeLessThan(7);
    // 80% across the week is not enough.
    const weak = Object.fromEntries(week.map((d) => [d, { xp: 20, lessons: 1, seconds: 300, correct: 8, answered: 10 }]));
    expect(perfectWeekProgress({ ...fresh(), activeDays: week, activity: weak })).toBe(0);
  });
});

describe('v3: course final assessment and course certificates', () => {
  const course = getCourse('foundations')!;
  const allDone = () => {
    const s = fresh();
    const lessons = Object.fromEntries(courseLessons(course).map((l) => [l.id, { completions: 1, bestAccuracy: 1, correct: 5, answered: 5 }]));
    const units = Object.fromEntries(course.units.map((u) => [u.id, { reviewDone: true, challengeDone: true }]));
    return { ...s, lessons: { ...s.lessons, ...lessons }, units: { ...s.units, ...units } } as ReturnType<typeof fresh>;
  };
  it('the final unlocks only when every lesson is done', () => {
    expect(courseRequirements(fresh(), 'foundations').ready).toBe(false);
    expect(courseRequirements(allDone(), 'foundations').ready).toBe(true);
  });
  it(`below ${CERTIFICATES.passScore * 100}% does not pass; passing pays once and issues the certificate`, () => {
    const n = CERTIFICATES.finalQuestions;
    const fail = E.completeCourseFinal(allDone(), { courseId: 'foundations', correct: Math.ceil(n * CERTIFICATES.passScore) - 1, answered: n, seconds: 600 }, T0);
    expect(fail.summary.passed).toBe(false);
    expect(fail.summary.totalXp).toBe(0);
    expect(fail.state.certificates['course-foundations']).toBeUndefined();
    expect(fail.state.courseFinals.foundations.attempts).toBe(1);
    const pass = E.completeCourseFinal(fail.state, { courseId: 'foundations', correct: Math.ceil(n * CERTIFICATES.passScore), answered: n, seconds: 600 }, T0);
    expect(pass.summary.passed).toBe(true);
    expect(lineXp(pass, 'Final assessment passed')).toBe(XP.courseFinal);
    expect(pass.state.certificates['course-foundations']?.score).toBeCloseTo(0.8, 5);
    const again = E.completeCourseFinal(pass.state, { courseId: 'foundations', correct: n, answered: n, seconds: 600 }, T0);
    expect(lineXp(again, 'Final assessment passed')).toBe(0);
    expect(lineXp(again, 'Repeat')).toBe(XP.courseFinalRepeat);
    expect(again.state.certificates['course-foundations']).toEqual(pass.state.certificates['course-foundations']);
  });
  it('a passed final without every unit challenge does not issue the certificate', () => {
    const s = allDone();
    const missing = { ...s, units: { ...s.units, [course.units[0].id]: { reviewDone: true, challengeDone: false } } };
    const r = E.completeCourseFinal(missing, { courseId: 'foundations', correct: 15, answered: 15, seconds: 600 }, T0);
    expect(r.summary.passed).toBe(true);
    expect(r.state.certificates['course-foundations']).toBeUndefined();
  });
});

describe('v3: challenges, battles and projects', () => {
  it('the daily challenge pays once a day', () => {
    const r1 = E.completeDailyChallenge(fresh(), { correct: 4, answered: 5, seconds: 120 }, T0);
    expect(r1.summary.totalXp).toBeGreaterThanOrEqual(XP.dailyChallenge);
    expect(r1.state.dailyChallengesDone).toBe(1);
    const r2 = E.completeDailyChallenge(r1.state, { correct: 5, answered: 5, seconds: 120 }, T0);
    expect(r2.summary.xpLines.find((l) => l.label === 'Daily challenge')).toBeUndefined();
    expect(r2.state.dailyChallengesDone).toBe(1);
    const r3 = E.completeDailyChallenge(r2.state, { correct: 5, answered: 5, seconds: 120 }, T0 + DAY);
    expect(r3.state.dailyChallengesDone).toBe(2);
  });
  it('the weekly mixed challenge needs the pass mark and pays once a week', () => {
    const fail = E.completeWeeklyMixed(fresh(), { correct: 6, answered: 10, seconds: 300 }, T0);
    expect(6 / 10 < WEEKLY_MIXED_PASS).toBe(true);
    expect(fail.summary.passed).toBe(false);
    expect(fail.state.weekly.items.find((w) => w.kind === 'mixed')?.done ?? false).toBe(false);
    const pass = E.completeWeeklyMixed(fail.state, { correct: 8, answered: 10, seconds: 300 }, T0);
    expect(pass.summary.passed).toBe(true);
    const mixedXp = (r: typeof pass) => r.summary.xpLines.filter((l) => l.label === 'Mixed challenge passed').reduce((a, l) => a + l.xp, 0);
    expect(mixedXp(pass)).toBe(XP.weeklyMixed);
    expect(mixedXp(E.completeWeeklyMixed(pass.state, { correct: 9, answered: 10, seconds: 300 }, T0))).toBe(0);
  });
  it('battles pay XP for the first few a day only, so they cannot be farmed', () => {
    let s = fresh();
    let paid = 0;
    for (let i = 0; i < XP.battleRewardsPerDay + 3; i++) {
      const r = E.recordBattle(s, { won: true, correct: 4, answered: 5, seconds: 60 }, T0);
      paid += r.summary.xpLines.filter((l) => l.label === 'Battle won').length;
      s = r.state;
    }
    expect(paid).toBe(XP.battleRewardsPerDay);
    expect(s.battles).toEqual({ played: XP.battleRewardsPerDay + 3, won: XP.battleRewardsPerDay + 3 });
    // A battle with no correct answer earns nothing.
    expect(E.recordBattle(fresh(), { won: false, correct: 0, answered: 5, seconds: 60 }, T0).summary.totalXp).toBe(0);
  });
  it('a project completes only with every lab and design task done and the assessment passed', () => {
    const p = getProject('pj-launcher')!;
    const perfect = { projectId: p.id, correct: p.assessment.length, total: p.assessment.length, seconds: 300 };
    // A perfect assessment alone does not complete the project.
    const early = E.completeProject(fresh(), perfect, T0);
    expect(early.summary.passed).toBe(false);
    expect(early.state.projects[p.id].completedAt).toBeUndefined();
    let s = fresh();
    for (const st of p.steps) {
      if (st.kind === 'lab') s = { ...s, experiments: { ...s.experiments, [st.simId]: { completions: 1, bestScore: 1, lastCompletedAt: '2026-11-09', trials: 3, hypothesisCorrect: true } as never } };
      if (st.kind === 'task') s = E.recordProjectTask(s, p.id, st.question.id);
    }
    expect(E.recordProjectTask(s, p.id, p.steps.find((x) => x.kind === 'task')!.kind === 'task' ? (p.steps.find((x) => x.kind === 'task') as { question: { id: string } }).question.id : '')).toBe(s);
    expect(E.projectReadiness(s, p.id).ready).toBe(true);
    const low = E.completeProject(s, { ...perfect, correct: 1 }, T0);
    expect(low.summary.passed).toBe(false);
    const done = E.completeProject(low.state, perfect, T0);
    expect(done.summary.passed).toBe(true);
    expect(lineXp(done, 'Project complete')).toBe(XP.project);
    expect(done.state.projects[p.id].completedAt).toBeTruthy();
    expect(lineXp(E.completeProject(done.state, perfect, T0), 'Project complete')).toBe(0);
    expect(E.projectsCompleted(done.state)).toBe(1);
  });
  it('placement opens lessons but never marks them complete, and keeps completed ones', () => {
    const all = Object.fromEntries(SKILL_AREAS.map((k) => [k, 3])) as Record<SkillArea, AreaScore>;
    let s = lesson('f-intro')(fresh()).state;
    s = E.applyPlacement(s, placement(all, [], T0));
    expect(s.diagnostic?.level).toBe(4);
    expect(lessonStatus(s, 'm-energy')).not.toBe('locked');
    expect(Object.values(s.lessons).filter((l) => l.completions > 0)).toHaveLength(1);
    expect(s.lessons['f-intro'].completions).toBe(1);
  });
});

describe('v6 hearts with a test clock', () => {
  const R = HEART_REGEN_MS; // v8: 4 hours
  const at = (current: number, lastRegenAt: number) => ({ current, lastRegenAt });
  it('one second before a refill, exactly at it, several missed intervals, and a full balance', () => {
    expect(E.settleHearts(at(2, 0), R - 1000)).toEqual(at(2, 0));
    expect(E.settleHearts(at(2, 0), R)).toEqual(at(3, R));
    expect(E.settleHearts(at(1, 0), 3 * R + 5000)).toEqual(at(4, 3 * R));
    // Reopening after a long absence: capped at the maximum, interval restarted.
    expect(E.settleHearts(at(0, 0), 50 * R)).toEqual(at(5, 50 * R));
    expect(E.settleHearts(at(5, 0), 9 * R)).toEqual(at(5, 0));
  });
  it('a clock moved backwards gains nothing', () => {
    expect(E.settleHearts(at(2, 10 * R), 5 * R)).toEqual(at(2, 5 * R));
  });
  it('a wrong answer deducts once and counts refills already due first', () => {
    let s = { ...fresh(), hearts: at(2, T0) };
    s = E.recordAnswer(s, { questionId: 'f-intro-q1', lessonId: 'f-intro', correct: false, mode: 'lesson', qtype: 'mcq' }, T0 + R + 1).state;
    // 2 + 1 refill − 1 wrong answer.
    expect(s.hearts.current).toBe(2);
    expect(s.hearts.lastRegenAt).toBe(T0 + R);
  });
  it('practice restores one heart once, even when completed twice or at a refill boundary', () => {
    let s = { ...fresh(), hearts: at(3, T0) };
    const r1 = E.completePractice(s, { sessionId: 'p1', correct: 3, answered: 3, seconds: 60 }, T0 + R);
    // At the boundary: +1 refill and +1 practice.
    expect(r1.state.hearts.current).toBe(5);
    const r2 = E.completePractice(r1.state, { sessionId: 'p1', correct: 3, answered: 3, seconds: 60 }, T0 + R + 10);
    expect(r2.state).toBe(r1.state);
    s = { ...fresh(), hearts: at(0, T0) };
    const z = E.completePractice(s, { sessionId: 'p2', correct: 1, answered: 1, seconds: 30 }, T0 + 1000);
    expect(z.state.hearts.current).toBe(1);
    expect(z.heartRestored).toBe(true);
  });
});

describe('v6 project task reveal', () => {
  it('records an attempt (right or wrong) once, and keeps it across a reload', () => {
    let s = fresh();
    s = E.recordProjectAttempt(s, 'pj-clock', 'pj-clock-t1');
    s = E.recordProjectAttempt(s, 'pj-clock', 'pj-clock-t1');
    expect(s.projects['pj-clock'].attempted).toEqual(['pj-clock-t1']);
    expect(E.migrate(JSON.parse(JSON.stringify(s))).state.projects['pj-clock'].attempted).toEqual(['pj-clock-t1']);
    // The Moon task, whose wording contains 0.993 m, waits for that attempt.
    const step = getProject('pj-clock')!.steps.find((x) => x.kind === 'task' && x.question.prompt.includes('0.993'));
    expect(step && step.kind === 'task' && step.revealAfter).toBe('pj-clock-t1');
  });
});

describe('v6 consistent summaries', () => {
  it('one topic tried at 75% is "needs review", never also "strongest"', async () => {
    const { strongestTopics, weakestTopics } = await import('../src/state/selectors');
    let s = fresh();
    for (const ok of [true, true, true, false]) s = E.recordAnswer(s, { questionId: 'f-intro-q1', lessonId: 'f-intro', correct: ok, mode: 'practice' }, T0).state;
    const strong = strongestTopics(s).map((x) => x.lessonId);
    const weak = weakestTopics(s).map((x) => x.lessonId);
    expect(strong.filter((id) => weak.includes(id))).toEqual([]);
  });
  it('the daily challenge card counts the questions the challenge really has', async () => {
    const { buildDailyChallenge } = await import('../src/lesson/practice');
    expect(buildDailyChallenge(fresh(), '2026-11-23').length).toBe(4);
  });
});

describe('v7 completion XP reconciles with the balance', () => {
  it('headline = sum of the breakdown = XP actually added, including bonus and quests', () => {
    let s = fresh();
    let checked = 0;
    // Complete a run of distinct lessons on successive days so quests and the daily bonus fire.
    const ids = ['f-intro', 'f-measure', 'f-si-units', 'f-uncertainty'].filter((id) => E.migrate(s).state && id);
    for (let d = 0; d < ids.length; d++) {
      const now = T0 + d * 86_400_000;
      const before = s.xp;
      const r = E.completeLesson(s, { lessonId: ids[d], correct: 5, answered: 5, mistakes: 0, seconds: 300 }, now);
      const lines = r.summary.xpLines.reduce((a, l) => a + l.xp, 0);
      expect(r.summary.totalXp, `day ${d} headline vs lines`).toBe(lines);
      expect(r.state.xp - before, `day ${d} balance vs headline: ${JSON.stringify(r.summary.xpLines)}`).toBe(r.summary.totalXp);
      s = r.state;
      checked++;
    }
    expect(checked).toBeGreaterThan(0);
  });
  it('completing the same lesson again the same day never pays the same rewards twice', () => {
    const r1 = E.completeLesson(fresh(), { lessonId: 'f-intro', correct: 5, answered: 5, mistakes: 0, seconds: 300 }, T0);
    const r2 = E.completeLesson(r1.state, { lessonId: 'f-intro', correct: 5, answered: 5, mistakes: 0, seconds: 300 }, T0 + 60_000);
    expect(r2.state.xp - r1.state.xp).toBe(r2.summary.totalXp);
    expect(r2.summary.xpLines.some((l) => l.label === 'Daily lesson bonus')).toBe(false);
    expect(r2.summary.totalXp).toBeLessThan(r1.summary.totalXp);
  });
});
