import { describe, expect, it } from 'vitest';
import { migrate, SCHEMA_VERSION } from '../src/state/engine';
import { lessonStatus } from '../src/state/selectors';
import { availableUnderV3, migrateCurriculumV4, V3_ORDER } from '../src/data/curriculumMigration';
import { ALL_LESSONS } from '../src/data/curriculum';

const T0 = Date.parse('2026-11-17T09:00:00Z');
const done = { completions: 1, bestAccuracy: 0.8, correct: 4, answered: 5 };

/** A saved v3 profile, as v3 wrote it. */
function v3Profile(completed: string[], extra: Record<string, unknown> = {}) {
  return {
    version: 3,
    onboarded: true,
    profile: { username: 'Dilnoza', avatarGlyph: 'λ', avatarColor: '#7c3aed', joinedAt: '2026-09-01' },
    settings: { theme: 'light', dailyGoal: 40, sound: true, reducedMotion: false, autoHints: false, language: 'uz' },
    xp: 1234,
    weeklyXp: 120,
    weekId: '2026-11-16',
    lessons: Object.fromEntries(completed.map((id) => [id, done])),
    unlocked: [],
    mistakes: { 'm-acc-q2': { questionId: 'm-acc-q2', lessonId: 'm-acceleration', count: 2, lastAt: '2026-11-10T10:00:00Z', resolved: false } },
    achievements: { 'first-lesson': '2026-09-02T10:00:00Z' },
    certificates: { 'streak-10': { id: 'streak-10', serial: 'PL-ABC', issuedAt: '2026-10-01T10:00:00Z' } },
    experiments: { newton: { completions: 1, bestScore: 1, lastAt: '2026-10-02', lastScore: 1, lastTrials: [] } },
    activeDays: ['2026-11-10'],
    ...extra,
  };
}

describe('v3 → v4 migration', () => {
  it('keeps progress, XP, achievements, certificates, mistakes, lab records and settings', () => {
    const raw = v3Profile(['f-intro', 'f-quantities', 'f-si', 'm-displacement', 'x-thrust']);
    const { state, from, migrated } = migrate(raw, T0);
    expect(from).toBe(3);
    expect(migrated).toBe(true);
    expect(SCHEMA_VERSION).toBe(4);
    expect(state.xp).toBe(1234);
    expect(state.lessons['f-si']).toMatchObject(done);
    expect(state.achievements['first-lesson']).toBeTruthy();
    expect(state.certificates['streak-10'].serial).toBe('PL-ABC');
    expect(state.mistakes['m-acc-q2'].count).toBe(2);
    expect(state.experiments.newton.completions).toBe(1);
    expect(state.settings.language).toBe('uz');
    // New audio settings get defaults without touching the rest.
    expect(state.settings).toMatchObject({ dailyGoal: 40, soundVolume: 0.7, narration: true });
    for (const id of ['f-intro', 'f-quantities', 'f-si', 'm-displacement', 'x-thrust']) expect(['completed', 'mastered']).toContain(lessonStatus(state, id));
  });

  it('every lesson that was open in v3 is still open in v4', () => {
    // Mid-way through several courses under the old order.
    const raw = v3Profile(['f-intro', 'f-quantities', 'f-si', 'f-measurement', 'x-thrust', 'w-properties', 'w-frequency', 'a-gravitation']);
    const before = availableUnderV3({ lessons: raw.lessons as never, unlocked: [] });
    // In v3, f-vectors, x-deltav, w-sound and a-circular were the next lessons.
    expect(before).toEqual(expect.arrayContaining(['f-vectors', 'x-deltav', 'w-sound', 'a-circular']));
    const { state } = migrate(raw, T0);
    for (const id of before) expect(lessonStatus(state, id), id).not.toBe('locked');
    // Without the migration some of them would be locked behind new lessons.
    const plain = { ...state, unlocked: [] };
    expect(before.filter((id) => lessonStatus(plain, id) === 'locked').length).toBeGreaterThan(0);
  });

  it('new lessons follow the normal rule: the one after a completed lesson opens, later ones stay locked', () => {
    const { state } = migrate(v3Profile(['f-intro']), T0);
    expect(lessonStatus(state, 'f-observe')).toBe('available'); // new #2, right after f-intro
    expect(lessonStatus(state, 'f-hypothesis')).toBe('locked');
  });

  it('is safe to run more than once and never pays XP', () => {
    const raw = v3Profile(['m-displacement', 'm-velocity', 'm-acceleration']);
    const once = migrate(raw, T0).state;
    const twice = migrate(once, T0).state;
    expect(twice.unlocked.sort()).toEqual(once.unlocked.sort());
    expect(twice.xp).toBe(1234);
    expect(twice.xpLog.length).toBe(once.xpLog.length);
    expect(migrateCurriculumV4(once)).toBe(once);
  });

  it('a profile already on v4 is not changed by the curriculum migration', () => {
    const { state } = migrate({ ...v3Profile(['f-intro']), version: 4, unlocked: [] }, T0);
    expect(state.unlocked).toEqual([]);
  });

  it('the old order covers all 63 v3 lessons, all still present', () => {
    const ids = Object.values(V3_ORDER).flat();
    expect(ids).toHaveLength(63);
    const now = new Set(ALL_LESSONS.map((r) => r.lesson.id));
    expect(ids.filter((id) => !now.has(id))).toEqual([]);
  });
});
