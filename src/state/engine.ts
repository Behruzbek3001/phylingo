/**
 * Pure game logic. Every function takes a ProgressState and returns a new one plus
 * any user-facing events. No React, no storage — easy to test and to move server-side later.
 */
import type {
  BattleRecord,
  DailyQuest,
  DayActivity,
  DiagnosticResult,
  ErrorClass,
  ExperimentTrial,
  LessonResume,
  MonthlyChallenge,
  MonthlyKind,
  OlyPartAttempt,
  ProgressState,
  Question,
  QuestKind,
  Toast,
  WeeklyChallenge,
  WeeklyKind,
} from '../types';
import { CERTIFICATE_DEFS, certificateSerial, isEarned } from './certificates';
import { PROJECTS, getProject } from '../data/projects';
import { ACHIEVEMENTS, isUnlocked } from '../data/achievements';
import { ALL_LESSONS, getLesson } from '../data/curriculum';
import { LEAGUES } from '../data/leagues';
import { migrateCurriculumV4 } from '../data/curriculumMigration';
import { addDays, dayKey, daysBetween, deviceTimeZone, validTimeZone, weekId, zonedDayKey } from '../utils/date';
import { hashString, mulberry32, shuffle } from '../utils/random';
import {
  CHALLENGE_PASS_ACCURACY,
  GOAL_MIGRATION,
  HARD_COURSES,
  HEART_REGEN_MS,
  MAX_HEARTS,
  MONTHLY_DEFS,
  QUEST_DEFS,
  REVIEW_INTERVALS,
  REVIEW_PASS_ACCURACY,
  STREAK,
  WEEKLY_ACCURACY,
  WEEKLY_DEFS,
  WEEKLY_MIXED_PASS,
  CERTIFICATES,
  XP,
} from './config';

export { MAX_HEARTS, HEART_REGEN_MS, XP };

/** v4: 200-lesson curriculum (see data/curriculumMigration.ts), audio settings, battle history. */
export const SCHEMA_VERSION = 4;

type Toasts = Omit<Toast, 'id'>[];

export interface EngineResult {
  state: ProgressState;
  toasts: Toasts;
}

// ───────────────────────── creation & migration ─────────────────────────

const monthKey = (now: number) => dayKey(new Date(now)).slice(0, 7);

/** v12: a new device starts in Uzbek when its browser or phone language is Uzbek. */
function deviceLanguage(): 'en' | 'uz' {
  try {
    const langs = typeof navigator !== 'undefined' ? [...(navigator.languages ?? []), navigator.language] : [];
    return langs.some((l) => /^uz\b/i.test(l ?? '')) ? 'uz' : 'en';
  } catch {
    return 'en';
  }
}

export function createInitialState(now = Date.now()): ProgressState {
  const base: ProgressState = {
    version: 4,
    onboarded: false,
    profile: { username: 'Learner', avatarGlyph: 'λ', avatarColor: '#0f766e', joinedAt: dayKey(new Date(now)) },
    settings: { theme: 'system', dailyGoal: 40, sound: true, reducedMotion: false, autoHints: false, language: deviceLanguage(), soundVolume: 0.7, narration: true, narrationVolume: 1, narrationRate: 1, timezone: deviceTimeZone(), narrationMode: 'tap', reminderTime: null },
    xp: 0,
    weeklyXp: 0,
    weekId: weekId(new Date(now)),
    league: 0,
    leagueHistory: [],
    streak: { current: 0, longest: 0, lastActiveDate: null },
    streakFreezes: 0,
    freezeUsedDates: [],
    hearts: { current: MAX_HEARTS, lastRegenAt: now },
    lessons: {},
    units: {},
    unlocked: [],
    mistakes: {},
    reviews: {},
    activity: {},
    achievements: {},
    simsExplored: {},
    experiments: {},
    labRecent: [],
    xpLog: [],
    quests: { date: '', items: [] },
    questsCompleted: 0,
    monthly: { month: '', kind: 'lessons', target: MONTHLY_DEFS.lessons.target, progress: 0, done: false },
    monthlyHistory: [],
    formulaFavorites: [],
    formulaRecent: [],
    formulasViewed: [],
    solver: { solved: 0, attempts: 0 },
    counters: { graphCorrect: 0, reviewsDone: 0 },
    currentCourseId: 'foundations',
    practiceSessions: 0,
    perfectLessons: 0,
    mistakesResolved: 0,
    activeDays: [],
    certificates: {},
    courseFinals: {},
    weekly: { weekId: '', items: [] },
    weeklyCompleted: 0,
    dailyChallenge: { date: '', done: false, correct: 0, total: 0 },
    dailyChallengesDone: 0,
    projects: {},
    battles: { played: 0, won: 0 },
    battleLog: [],
    newLessons: {},
    olympiad: { attempts: {}, notebook: [], timed: null },
    daily: null,
    practiceDone: [],
  };
  return ensurePeriodic(base, now);
}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v: unknown, fallback: number, min = 0) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(min, v) : fallback);
const obj = <T,>(v: unknown, fallback: T): T => (isObj(v) ? (v as T) : fallback);
const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

export interface MigrationReport {
  state: ProgressState;
  /** Schema version the data was saved with (undefined for a brand-new profile). */
  from?: number;
  migrated: boolean;
}

/**
 * Validates and upgrades saved data of any earlier schema. Unknown or damaged fields fall back to
 * safe defaults one by one, so a single bad value never costs the student their whole profile.
 * Throws only when the input is not an object at all (the caller then keeps a copy for recovery).
 */
export function migrate(raw: unknown, now = Date.now()): MigrationReport {
  if (!isObj(raw)) throw new Error('Saved progress is not a valid object');
  const base = createInitialState(now);
  const r = raw as Partial<ProgressState> & { version?: number };
  const from = typeof r.version === 'number' ? r.version : 1;
  const settingsIn = obj<Partial<ProgressState['settings']>>(r.settings, {});
  let dailyGoal = num(settingsIn.dailyGoal, base.settings.dailyGoal, 5);
  if (from < 2) dailyGoal = GOAL_MIGRATION[dailyGoal] ?? dailyGoal;

  const streakIn = obj<Partial<ProgressState['streak']>>(r.streak, {});
  const heartsIn = obj<Partial<ProgressState['hearts']>>(r.hearts, {});
  const lessons: ProgressState['lessons'] = {};
  for (const [id, lp] of Object.entries(obj<Record<string, unknown>>(r.lessons, {}))) {
    if (!isObj(lp)) continue;
    const answered = num(lp.answered, 0);
    lessons[id] = {
      completions: num(lp.completions, 0),
      bestAccuracy: Math.min(1, num(lp.bestAccuracy, 0)),
      correct: Math.min(num(lp.correct, 0), answered),
      answered,
      lastCompletedAt: typeof lp.lastCompletedAt === 'string' ? lp.lastCompletedAt : undefined,
      // v2 lessons start with an overview step, so a saved v1 position moves along by one.
      resume: isObj(lp.resume) ? { ...(lp.resume as unknown as LessonResume), stepIndex: num((lp.resume as { stepIndex?: number }).stepIndex, 0) + (from < 2 ? 1 : 0) } : undefined,
      recent: arr<number>(lp.recent).slice(-12),
      levelsDone: lp.levelsDone === undefined ? undefined : Math.max(0, Math.floor(num(lp.levelsDone, 0))),
    };
  }
  const mistakes: ProgressState['mistakes'] = {};
  for (const [id, m] of Object.entries(obj<Record<string, unknown>>(r.mistakes, {}))) {
    if (!isObj(m) || typeof m.lessonId !== 'string') continue;
    const ref = getLesson(m.lessonId);
    const q = ref?.lesson.questions.find((x) => x.id === id);
    mistakes[id] = {
      questionId: id,
      lessonId: m.lessonId,
      courseId: typeof m.courseId === 'string' ? m.courseId : ref?.course.id,
      qtype: (m.qtype as Question['type']) ?? q?.type,
      count: num(m.count, 1, 1),
      firstAt: typeof m.firstAt === 'string' ? m.firstAt : typeof m.lastAt === 'string' ? m.lastAt : new Date(now).toISOString(),
      lastAt: typeof m.lastAt === 'string' ? m.lastAt : new Date(now).toISOString(),
      resolved: !!m.resolved,
      resolvedAt: typeof m.resolvedAt === 'string' ? m.resolvedAt : undefined,
      lastResponse: typeof m.lastResponse === 'string' ? m.lastResponse : undefined,
      correctResponse: typeof m.correctResponse === 'string' ? m.correctResponse : undefined,
      errorClass: (m.errorClass as ErrorClass) ?? 'unclassified',
    };
  }

  // v1 had no review schedule: start one for every lesson already completed, spread over a few days.
  const reviews = obj<ProgressState['reviews']>(r.reviews, {});
  if (from < 2) {
    const today = dayKey(new Date(now));
    Object.entries(lessons)
      .filter(([, lp]) => lp.completions > 0)
      .forEach(([id], i) => {
        if (!reviews[id]) reviews[id] = { stage: 0, due: addDays(today, 1 + (i % 3)) };
      });
  }

  // v3 tracks the dates of real learning explicitly. For older data, rebuild them from the activity
  // log: a day counts if a lesson, practice session or experiment was finished, or XP was earned
  // by answering questions. Days that were only covered by a streak freeze are left out.
  const activity = obj<ProgressState['activity']>(r.activity, {});
  const frozen = new Set(arr<string>(r.freezeUsedDates));
  const activeDays =
    from >= 3 && Array.isArray(r.activeDays)
      ? arr<string>(r.activeDays).filter((d) => typeof d === 'string')
      : Object.entries(activity)
          .filter(([d, a]) => isObj(a) && !frozen.has(d) && ((a.lessons ?? 0) > 0 || (a.practice ?? 0) > 0 || (a.experiments ?? 0) > 0 || ((a.xp ?? 0) > 0 && (a.answered ?? 0) > 0)))
          .map(([d]) => d);
  const profileIn = obj<Partial<ProgressState['profile']>>(r.profile, {});
  const finals: ProgressState['courseFinals'] = {};
  for (const [id, f] of Object.entries(obj<Record<string, unknown>>(r.courseFinals, {}))) {
    if (isObj(f)) finals[id] = { best: Math.min(1, num(f.best, 0)), attempts: num(f.attempts, 0), passedAt: typeof f.passedAt === 'string' ? f.passedAt : undefined };
  }
  const projects: ProgressState['projects'] = {};
  for (const [id, pr] of Object.entries(obj<Record<string, unknown>>(r.projects, {}))) {
    if (isObj(pr)) projects[id] = { tasks: arr<string>(pr.tasks), assessmentBest: Math.min(1, num(pr.assessmentBest, 0)), completedAt: typeof pr.completedAt === 'string' ? pr.completedAt : undefined, ...(Array.isArray(pr.attempted) ? { attempted: arr<string>(pr.attempted) } : {}) };
  }
  const certificates: ProgressState['certificates'] = {};
  for (const [id, c] of Object.entries(obj<Record<string, unknown>>(r.certificates, {}))) {
    if (isObj(c) && typeof c.serial === 'string' && typeof c.issuedAt === 'string') certificates[id] = { id, serial: c.serial, issuedAt: c.issuedAt, score: typeof c.score === 'number' ? c.score : undefined };
  }

  const state: ProgressState = {
    ...base,
    version: 4,
    onboarded: !!r.onboarded,
    homeVisited: !!(r as { homeVisited?: boolean }).homeVisited,
    profile: {
      ...base.profile,
      ...profileIn,
      goals: arr<string>(profileIn.goals),
      interests: arr<string>(profileIn.interests),
      difficulty: profileIn.difficulty === 'gentle' || profileIn.difficulty === 'challenging' ? profileIn.difficulty : 'balanced',
      // v5: only our own avatar address is ever shown as a picture.
      avatarUrl: typeof profileIn.avatarUrl === 'string' && /^\/api\/avatar\?u=[\w-]+&v=\d+$/.test(profileIn.avatarUrl) ? profileIn.avatarUrl : undefined,
      avatarId: typeof profileIn.avatarId === 'string' && /^[a-z]+-[a-z0-9-]{1,24}$|^upload$/.test(profileIn.avatarId) ? profileIn.avatarId : undefined,
      displayName: typeof profileIn.displayName === 'string' ? profileIn.displayName.slice(0, 40) : undefined,
    },
    settings: {
      ...base.settings,
      ...settingsIn,
      dailyGoal,
      language: settingsIn.language === 'uz' ? 'uz' : 'en',
      soundVolume: Math.min(1, num(settingsIn.soundVolume, base.settings.soundVolume, 0)),
      narration: settingsIn.narration !== false,
      narrationVolume: Math.min(1, num(settingsIn.narrationVolume, base.settings.narrationVolume, 0)),
      narrationRate: Math.min(2, num(settingsIn.narrationRate, base.settings.narrationRate, 0.5)),
      timezone: validTimeZone(settingsIn.timezone) ? settingsIn.timezone! : base.settings.timezone,
      narrationMode: settingsIn.narrationMode === 'off' || settingsIn.narrationMode === 'tap' || settingsIn.narrationMode === 'guided' ? settingsIn.narrationMode : settingsIn.narration === false ? 'off' : 'tap',
      reminderTime: typeof settingsIn.reminderTime === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(settingsIn.reminderTime) ? settingsIn.reminderTime : null,
    },
    xp: num(r.xp, 0),
    weeklyXp: num(r.weeklyXp, 0),
    weekId: typeof r.weekId === 'string' ? r.weekId : base.weekId,
    league: Math.min(LEAGUES.length - 1, Math.floor(num(r.league, 0))),
    leagueHistory: arr<ProgressState['leagueHistory'][number]>(r.leagueHistory).slice(-20),
    streak: {
      current: num(streakIn.current, 0),
      longest: Math.max(num(streakIn.longest, 0), num(streakIn.current, 0)),
      lastActiveDate: typeof streakIn.lastActiveDate === 'string' ? streakIn.lastActiveDate : null,
    },
    streakFreezes: Math.min(5, num(r.streakFreezes, 0)),
    freezeUsedDates: arr<string>(r.freezeUsedDates).slice(-30),
    chests: arr<string>(r.chests).filter((x) => typeof x === 'string').slice(-500),
    hearts: { current: Math.min(MAX_HEARTS, Math.floor(num(heartsIn.current, MAX_HEARTS))), lastRegenAt: num(heartsIn.lastRegenAt, now) },
    xpSpent: Math.max(0, num(r.xpSpent, 0)),
    planPerks: r.planPerks && typeof r.planPerks === 'object' && ['free', 'plus', 'pro'].includes((r.planPerks as { plan?: string }).plan ?? '') ? (r.planPerks as ProgressState['planPerks']) : undefined,
    lessons,
    units: obj(r.units, {}),
    unlocked: arr<string>(r.unlocked),
    mistakes,
    reviews,
    activity,
    achievements: obj(r.achievements, {}),
    simsExplored: obj(r.simsExplored, {}),
    experiments: obj(r.experiments, {}),
    labRecent: arr<string>(r.labRecent).slice(0, 6),
    xpLog: arr<ProgressState['xpLog'][number]>(r.xpLog).slice(-400),
    quests: isObj(r.quests) && Array.isArray((r.quests as { items?: unknown }).items) ? (r.quests as ProgressState['quests']) : base.quests,
    questsCompleted: num(r.questsCompleted, 0),
    monthly: isObj(r.monthly) ? (r.monthly as unknown as MonthlyChallenge) : base.monthly,
    monthlyHistory: arr<ProgressState['monthlyHistory'][number]>(r.monthlyHistory).slice(-24),
    formulaFavorites: arr<string>(r.formulaFavorites),
    formulaRecent: arr<string>(r.formulaRecent).slice(0, 8),
    formulasViewed: arr<string>(r.formulasViewed),
    solver: { solved: num(obj<{ solved?: number }>(r.solver, {}).solved, 0), attempts: num(obj<{ attempts?: number }>(r.solver, {}).attempts, 0) },
    counters: { graphCorrect: num(obj<{ graphCorrect?: number }>(r.counters, {}).graphCorrect, 0), reviewsDone: num(obj<{ reviewsDone?: number }>(r.counters, {}).reviewsDone, 0) },
    diagnostic: isObj(r.diagnostic) ? (r.diagnostic as unknown as DiagnosticResult) : undefined,
    currentCourseId: typeof r.currentCourseId === 'string' ? r.currentCourseId : base.currentCourseId,
    practiceSessions: num(r.practiceSessions, 0),
    perfectLessons: num(r.perfectLessons, 0),
    mistakesResolved: num(r.mistakesResolved, 0),
    activeDays: [...new Set(activeDays)].sort().slice(-1500),
    certificates,
    courseFinals: finals,
    weekly: isObj(r.weekly) && Array.isArray((r.weekly as { items?: unknown }).items) ? (r.weekly as ProgressState['weekly']) : base.weekly,
    weeklyCompleted: num(r.weeklyCompleted, 0),
    dailyChallenge: isObj(r.dailyChallenge) ? { date: String((r.dailyChallenge as { date?: unknown }).date ?? ''), done: !!(r.dailyChallenge as { done?: unknown }).done, correct: num((r.dailyChallenge as { correct?: unknown }).correct, 0), total: num((r.dailyChallenge as { total?: unknown }).total, 0) } : base.dailyChallenge,
    dailyChallengesDone: num(r.dailyChallengesDone, 0),
    projects,
    battles: { played: num(obj<{ played?: number }>(r.battles, {}).played, 0), won: num(obj<{ won?: number }>(r.battles, {}).won, 0) },
    battleLog: arr<ProgressState['battleLog'][number]>(r.battleLog).slice(-50),
    daily: (() => {
      const d = obj<Partial<NonNullable<ProgressState['daily']>>>(r.daily, {});
      if (typeof d.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d.day) && typeof d.lessonId === 'string' && validTimeZone(d.tz))
        return { day: d.day, tz: d.tz!, lessonId: d.lessonId, reservedAt: typeof d.reservedAt === 'string' ? d.reservedAt : new Date(now).toISOString(), completedAt: typeof d.completedAt === 'string' ? d.completedAt : undefined, source: d.source === 'server' ? 'server' : 'device' };
      // v5 profiles: a new lesson already started today becomes today's reservation.
      const tz = validTimeZone(settingsIn.timezone) ? settingsIn.timezone! : base.settings.timezone;
      const day = zonedDayKey(now, tz);
      const started = arr<string>(obj<Record<string, unknown>>(r.newLessons, {})[day]).filter((x) => typeof x === 'string');
      return started.length ? { day, tz, lessonId: started[0], reservedAt: new Date(now).toISOString(), source: 'device' as const } : null;
    })(),
    practiceDone: arr<string>(r.practiceDone).filter((x) => typeof x === 'string').slice(-50),
    olympiad: (() => {
      const o = obj<Partial<ProgressState['olympiad']>>(r.olympiad, {});
      return {
        attempts: obj<ProgressState['olympiad']['attempts']>(o.attempts, {}),
        notebook: arr<ProgressState['olympiad']['notebook'][number]>(o.notebook).slice(-300),
        timed: o.timed && typeof o.timed === 'object' && Array.isArray(o.timed.ids) ? o.timed : null,
      };
    })(),
    newLessons: Object.fromEntries(
      Object.entries(obj<Record<string, unknown>>(r.newLessons, {}))
        .filter(([k, v]) => /^\d{4}-\d{2}-\d{2}$/.test(k) && Array.isArray(v))
        .sort()
        .slice(-14)
        .map(([k, v]) => [k, (v as unknown[]).filter((x): x is string => typeof x === 'string')]),
    ),
  };
  // v3 → v4: lessons open under the old order stay open in the new one. Idempotent.
  const curriculum = from < 4 ? migrateCurriculumV4(state) : state;
  return { state: ensurePeriodic(curriculum, now), from, migrated: from !== SCHEMA_VERSION };
}

// ───────────────────────── helpers ─────────────────────────

const today = (now: number) => dayKey(new Date(now));
const emptyDay = (): DayActivity => ({ xp: 0, lessons: 0, seconds: 0, correct: 0, answered: 0 });

function updateDay(s: ProgressState, now: number, fn: (d: DayActivity) => DayActivity): ProgressState {
  const key = today(now);
  return { ...s, activity: { ...s.activity, [key]: fn(s.activity[key] ?? emptyDay()) } };
}

/** Adds XP everywhere it is tracked and awards the daily-goal bonus when the goal is first reached. */
function addXp(s: ProgressState, amount: number, now: number, _toasts: Toasts): ProgressState {
  const next = { ...s, xp: s.xp + amount, weeklyXp: s.weeklyXp + amount };
  return updateDay(next, now, (d) => ({ ...d, xp: d.xp + amount }));
}

/**
 * v5: the daily goal is the same on every plan: complete one full lesson. The first lesson finished
 * today meets it (once), pays the goal bonus and earns the day's streak credit.
 */
function meetDailyGoal(s: ProgressState, now: number, toasts: Toasts): ProgressState {
  if (s.activity[today(now)]?.goalMet) return s;
  const bonus = XP.dailyGoalBonus;
  let next = { ...s, xp: s.xp + bonus, weeklyXp: s.weeklyXp + bonus };
  next = updateDay(next, now, (d) => ({ ...d, xp: d.xp + bonus, goalMet: true }));
  next = logXp(next, `goal:${today(now)}`, bonus, 'daily-goal', undefined, now);
  toasts.push({ kind: 'xp', title: 'Today’s lesson is done!', body: '+{n} bonus XP. See you tomorrow!', vars: { n: bonus }, icon: 'Target' });
  return next;
}

function logXp(s: ProgressState, id: string, amount: number, source: string, ref: string | undefined, now: number): ProgressState {
  return { ...s, xpLog: [...s.xpLog, { id, at: new Date(now).toISOString(), amount, source, ref }].slice(-400) };
}

/**
 * Grants XP for one activity exactly once. `id` identifies the reward; a second call with the same id
 * (same lesson replayed on the same day, a quest already paid…) grants nothing.
 */
function award(s: ProgressState, id: string, amount: number, source: string, ref: string | undefined, now: number, toasts: Toasts): [ProgressState, number] {
  if (amount <= 0 || s.xpLog.some((x) => x.id === id)) return [s, 0];
  return [addXp(logXp(s, id, amount, source, ref, now), amount, now, toasts), amount];
}

/** Marks today as active and extends (or restarts) the streak. Only real learning activities call this. */
function touchStreak(s: ProgressState, now: number, toasts: Toasts): ProgressState {
  const t = today(now);
  const last = s.streak.lastActiveDate;
  if (last === t) return s;
  const current = last === addDays(t, -1) ? s.streak.current + 1 : 1;
  let freezes = s.streakFreezes;
  if (current > 0 && current % STREAK.freezeEveryDays === 0 && freezes < maxFreezes(s)) {
    freezes++;
    toasts.push({ kind: 'info', title: 'Streak freeze earned', body: 'It will protect your streak if you miss a day.', icon: 'Snowflake' });
  }
  const activeDays = s.activeDays.includes(t) ? s.activeDays : [...s.activeDays, t].slice(-1500);
  return { ...s, activeDays, streakFreezes: freezes, streak: { current, longest: Math.max(s.streak.longest, current), lastActiveDate: t } };
}

function checkAchievements(s: ProgressState, now: number, toasts: Toasts): ProgressState {
  let achievements = s.achievements;
  for (const a of ACHIEVEMENTS) {
    if (!achievements[a.id] && isUnlocked(a, s)) {
      achievements = { ...achievements, [a.id]: new Date(now).toISOString() };
      toasts.push({ kind: 'achievement', title: a.title, body: a.description, icon: a.icon });
    }
  }
  const next = achievements === s.achievements ? s : { ...s, achievements };
  return awardCertificates(next, now, toasts);
}

/** Issues every certificate whose requirement is now met. Each one is issued once and never revoked. */
function awardCertificates(s: ProgressState, now: number, toasts: Toasts): ProgressState {
  let certificates = s.certificates;
  const t = today(now);
  for (const def of CERTIFICATE_DEFS) {
    if (certificates[def.id] || !isEarned(def, s, t)) continue;
    const issuedAt = new Date(now).toISOString();
    const score = def.courseId ? s.courseFinals[def.courseId]?.best : undefined;
    certificates = { ...certificates, [def.id]: { id: def.id, serial: certificateSerial(s, def.id, issuedAt), issuedAt, score } };
    toasts.push({ kind: 'certificate', title: 'Certificate earned', body: def.title, icon: 'Award' });
  }
  return certificates === s.certificates ? s : { ...s, certificates };
}

// ───────────────────────── quests & monthly challenge ─────────────────────────

function generateQuests(s: ProgressState, date: string): DailyQuest[] {
  const lessonsLeft = ALL_LESSONS.some((r) => (s.lessons[r.lesson.id]?.completions ?? 0) === 0);
  const openMistakes = Object.values(s.mistakes).filter((m) => !m.resolved).length;
  const dueReviews = Object.values(s.reviews).filter((r) => r.due <= date).length;
  const anyCompleted = Object.values(s.lessons).some((l) => l.completions > 0);
  const first: QuestKind = lessonsLeft ? 'lesson' : 'practice';
  const pool: QuestKind[] = ['correct', 'experiment', 'solver'];
  if (lessonsLeft) pool.push('perfect');
  if (anyCompleted && first !== 'practice') pool.push('practice');
  if (openMistakes >= 2) pool.push('mistakes');
  if (dueReviews > 0) pool.push('review');
  const rand = mulberry32(hashString(`quests:${date}:${s.profile.joinedAt}`));
  const picks = shuffle(pool, rand).slice(0, 2);
  return [first, ...picks].map((kind) => ({ kind, target: QUEST_DEFS[kind].target, progress: 0, reward: QUEST_DEFS[kind].reward, done: false }));
}

function generateMonthly(month: string): MonthlyChallenge {
  const kinds: MonthlyKind[] = ['lessons', 'experiments', 'reviews'];
  const kind = kinds[hashString(`monthly:${month}`) % kinds.length];
  return { month, kind, target: MONTHLY_DEFS[kind].target, progress: 0, done: false };
}

/** Makes sure today's quests and this month's challenge exist. Old ones simply expire. */
function ensurePeriodic(s: ProgressState, now: number): ProgressState {
  let next = s;
  const date = today(now);
  if (next.quests.date !== date) next = { ...next, quests: { date, items: generateQuests(next, date) } };
  const wk = weekId(new Date(now));
  if (next.weekly.weekId !== wk) next = { ...next, weekly: { weekId: wk, items: generateWeekly(next, wk) } };
  if (next.dailyChallenge.date !== date) next = { ...next, dailyChallenge: { date, done: false, correct: 0, total: 0 } };
  const month = monthKey(now);
  if (next.monthly.month !== month) {
    const history = next.monthly.month ? [...next.monthlyHistory, { month: next.monthly.month, kind: next.monthly.kind, done: next.monthly.done }].slice(-24) : next.monthlyHistory;
    next = { ...next, monthly: generateMonthly(month), monthlyHistory: history };
  }
  return next;
}

function generateWeekly(s: ProgressState, week: string): WeeklyChallenge[] {
  const lessonsLeft = ALL_LESSONS.filter((r) => (s.lessons[r.lesson.id]?.completions ?? 0) === 0).length;
  const pool: WeeklyKind[] = ['correct', 'experiments', 'accuracy'];
  if (lessonsLeft >= WEEKLY_DEFS.lessons.target) pool.push('lessons');
  const picks = shuffle(pool, mulberry32(hashString(`weekly:${week}:${s.profile.joinedAt}`))).slice(0, 2);
  return (['mixed', ...picks] as WeeklyKind[]).map((kind) => ({ kind, target: WEEKLY_DEFS[kind].target, progress: 0, reward: WEEKLY_DEFS[kind].reward, done: false }));
}

/** Advances this week's challenges for a real activity, paying each reward exactly once. */
function progressWeekly(s: ProgressState, event: WeeklyKind, n: number, now: number, toasts: Toasts): ProgressState {
  let next = ensurePeriodic(s, now);
  const completed: WeeklyChallenge[] = [];
  const items = next.weekly.items.map((w) => {
    if (w.kind !== event || w.done) return w;
    const progress = Math.min(w.target, w.progress + n);
    const updated = { ...w, progress, done: progress >= w.target };
    if (updated.done) completed.push(updated);
    return updated;
  });
  next = { ...next, weekly: { ...next.weekly, items } };
  for (const w of completed) {
    [next] = award(next, `weekly:${next.weekly.weekId}:${w.kind}`, w.reward, 'weekly', w.kind, now, toasts);
    next = { ...next, weeklyCompleted: next.weeklyCompleted + 1 };
    toasts.push({ kind: 'quest', title: 'Weekly challenge complete!', body: '+{n} XP', vars: { n: w.reward }, icon: 'CalendarRange' });
  }
  return next;
}

/** A session with enough answers and high accuracy counts towards the weekly accuracy challenge. */
function weeklyAccuracy(s: ProgressState, correct: number, answered: number, now: number, toasts: Toasts): ProgressState {
  return answered >= WEEKLY_ACCURACY.minAnswers && correct / answered >= WEEKLY_ACCURACY.accuracy ? progressWeekly(s, 'accuracy', 1, now, toasts) : s;
}

const MONTHLY_EVENT: Partial<Record<QuestKind, MonthlyKind>> = { lesson: 'lessons', experiment: 'experiments', practice: 'reviews', review: 'reviews' };

/** Advances quests and the monthly challenge for a real activity, paying each reward exactly once. */
function progressQuests(s: ProgressState, event: QuestKind, n: number, now: number, toasts: Toasts): ProgressState {
  let next = ensurePeriodic(s, now);
  const completed: DailyQuest[] = [];
  const items = next.quests.items.map((q) => {
    if (q.kind !== event || q.done) return q;
    const progress = Math.min(q.target, q.progress + n);
    const done = progress >= q.target;
    const updated = { ...q, progress, done };
    if (done) completed.push(updated);
    return updated;
  });
  next = { ...next, quests: { ...next.quests, items } };
  for (const q of completed) {
    const [after] = award(next, `quest:${next.quests.date}:${q.kind}`, q.reward, 'quest', q.kind, now, toasts);
    next = { ...after, questsCompleted: after.questsCompleted + 1 };
    toasts.push({ kind: 'quest', title: 'Quest complete!', body: '+{n} XP', vars: { n: q.reward }, icon: 'ScrollText' });
  }
  const mk = MONTHLY_EVENT[event];
  if (mk && next.monthly.kind === mk && !next.monthly.done) {
    const progress = Math.min(next.monthly.target, next.monthly.progress + n);
    const done = progress >= next.monthly.target;
    next = { ...next, monthly: { ...next.monthly, progress, done } };
    if (done) {
      [next] = award(next, `monthly:${next.monthly.month}`, XP.monthlyChallenge, 'monthly', mk, now, toasts);
      toasts.push({ kind: 'quest', title: 'Monthly challenge complete!', body: '+{n} XP', vars: { n: XP.monthlyChallenge }, icon: 'CalendarCheck' });
    }
  }
  return next;
}

// ───────────────────────── time-based upkeep ─────────────────────────

/**
 * Hearts at a moment in time (v6). The profile stores ONE recoverable timestamp, `lastRegenAt`: the
 * moment the current refill interval started. Elapsed intervals are counted from it, so the balance
 * is right whenever it is read — after a minute or after a week away — without any countdown
 * running. A clock that jumped backwards gains nothing and restarts the interval.
 */
export function settleHearts(h: ProgressState['hearts'], now: number): ProgressState['hearts'] {
  const current = Math.max(0, Math.min(MAX_HEARTS, Math.floor(h.current)));
  if (current >= MAX_HEARTS) return { current: MAX_HEARTS, lastRegenAt: Math.min(h.lastRegenAt, now) };
  if (now < h.lastRegenAt) return { current, lastRegenAt: now };
  const gained = Math.floor((now - h.lastRegenAt) / HEART_REGEN_MS);
  if (gained <= 0) return { current, lastRegenAt: h.lastRegenAt };
  const next = Math.min(MAX_HEARTS, current + gained);
  return { current: next, lastRegenAt: next === MAX_HEARTS ? now : h.lastRegenAt + gained * HEART_REGEN_MS };
}

/** Regenerates hearts, settles streaks (using freezes) and league weeks, and rolls quests over. */
export function tick(s: ProgressState, now = Date.now()): EngineResult {
  const toasts: Toasts = [];
  let next = s;

  const settled = settleHearts(next.hearts, now);
  if (settled.current !== next.hearts.current || settled.lastRegenAt !== next.hearts.lastRegenAt) next = { ...next, hearts: settled };

  // A streak survives if the last active day was today or yesterday — or if freezes cover every missed day.
  const t = today(now);
  const last = next.streak.lastActiveDate;
  if (last && next.streak.current > 0 && last !== t && last !== addDays(t, -1)) {
    const missed = daysBetween(last, t) - 1;
    if (missed >= 1 && missed <= next.streakFreezes) {
      const used = Array.from({ length: missed }, (_, i) => addDays(last, i + 1));
      next = {
        ...next,
        streakFreezes: next.streakFreezes - missed,
        freezeUsedDates: [...next.freezeUsedDates, ...used].slice(-30),
        streak: { ...next.streak, lastActiveDate: addDays(t, -1) },
      };
      toasts.push({ kind: 'info', title: 'Streak freeze used', body: 'Your streak was protected while you were away.', icon: 'Snowflake' });
    } else {
      next = { ...next, streak: { ...next.streak, current: 0 } };
    }
  }

  const wk = weekId(new Date(now));
  if (next.weekId !== wk) {
    // v4: the practice league (generated rivals) is gone. Its saved league and history stay in the
    // data untouched; real rankings are on the live leaderboards.
    next = { ...next, weekId: wk, weeklyXp: 0 };
  }

  next = ensurePeriodic(next, now);
  next = checkAchievements(next, now, toasts);
  return { state: next, toasts };
}

/** v8: XP that can still be spent in the shop. */
export const spendableXp = (s: Pick<ProgressState, 'xp' | 'xpSpent'>) => Math.max(0, s.xp - (s.xpSpent ?? 0));

/** v8: buys one streak freeze for XP, if the learner can afford it and has room for one. */
export function buyStreakFreeze(s: ProgressState): { state: ProgressState; ok: boolean; why?: 'full' | 'xp' } {
  if (s.streakFreezes >= maxFreezes(s)) return { state: s, ok: false, why: 'full' };
  if (spendableXp(s) < STREAK.freezeCostXp) return { state: s, ok: false, why: 'xp' };
  return { state: { ...s, streakFreezes: s.streakFreezes + 1, xpSpent: (s.xpSpent ?? 0) + STREAK.freezeCostXp }, ok: true };
}

/** v8: how many streak freezes this learner can hold (more on Plus and Pro). */
export const maxFreezes = (s: Pick<ProgressState, 'planPerks'>) => s.planPerks?.streakFreezes ?? STREAK.maxFreezes;

// ───────────────────────── answers & hearts ─────────────────────────

export interface AnswerInput {
  questionId: string;
  lessonId: string;
  correct: boolean;
  /** 'lesson' answers cost a heart when wrong. Everything else is free of hearts. */
  mode: 'lesson' | 'practice' | 'unit';
  qtype?: Question['type'];
  response?: string;
  correctResponse?: string;
  errorClass?: ErrorClass;
}

export function recordAnswer(s: ProgressState, a: AnswerInput, now = Date.now()): EngineResult {
  const toasts: Toasts = [];
  const lp = s.lessons[a.lessonId] ?? { completions: 0, bestAccuracy: 0, correct: 0, answered: 0 };
  let next: ProgressState = {
    ...s,
    lessons: {
      ...s.lessons,
      [a.lessonId]: { ...lp, answered: lp.answered + 1, correct: lp.correct + (a.correct ? 1 : 0), recent: [...(lp.recent ?? []), a.correct ? 1 : 0].slice(-12) },
    },
  };
  next = updateDay(next, now, (d) => ({ ...d, answered: d.answered + 1, correct: d.correct + (a.correct ? 1 : 0) }));

  const existing = next.mistakes[a.questionId];
  const iso = new Date(now).toISOString();
  if (!a.correct) {
    next = {
      ...next,
      mistakes: {
        ...next.mistakes,
        [a.questionId]: {
          questionId: a.questionId,
          lessonId: a.lessonId,
          courseId: getLesson(a.lessonId)?.course.id,
          qtype: a.qtype,
          count: (existing?.count ?? 0) + 1,
          firstAt: existing?.firstAt ?? iso,
          lastAt: iso,
          resolved: false,
          lastResponse: a.response,
          correctResponse: a.correctResponse,
          errorClass: a.errorClass ?? existing?.errorClass ?? 'unclassified',
        },
      },
    };
    if (a.mode === 'lesson' && !next.planPerks?.unlimitedHearts) {
      // Refills already due count first; a full balance starts its refill interval now.
      const h = settleHearts(next.hearts, now);
      if (h.current > 0) next = { ...next, hearts: { current: h.current - 1, lastRegenAt: h.current === MAX_HEARTS ? now : h.lastRegenAt } };
      else next = { ...next, hearts: h };
    }
  } else {
    if (a.qtype === 'graph') next = { ...next, counters: { ...next.counters, graphCorrect: next.counters.graphCorrect + 1 } };
    // A past mistake counts as corrected once the question is answered correctly outside its original lesson run.
    // v11: put right on the second chance in the same lesson: remembered for spaced review, but no
    // longer listed as a current mistake (e.g. in the tutor).
    if (existing && !existing.resolved && a.mode === 'lesson') next = { ...next, mistakes: { ...next.mistakes, [a.questionId]: { ...existing, recoveredAt: iso } } };
    if (existing && !existing.resolved && a.mode !== 'lesson') {
      next = { ...next, mistakes: { ...next.mistakes, [a.questionId]: { ...existing, resolved: true, resolvedAt: iso } }, mistakesResolved: next.mistakesResolved + 1 };
      next = progressQuests(next, 'mistakes', 1, now, toasts);
    }
    next = progressQuests(next, 'correct', 1, now, toasts);
    next = progressWeekly(next, 'correct', 1, now, toasts);
  }
  next = checkAchievements(next, now, toasts);
  return { state: next, toasts };
}

export function saveResume(s: ProgressState, lessonId: string, resume: LessonResume | undefined): ProgressState {
  const lp = s.lessons[lessonId] ?? { completions: 0, bestAccuracy: 0, correct: 0, answered: 0 };
  return { ...s, lessons: { ...s.lessons, [lessonId]: { ...lp, resume } } };
}

// ───────────────────────── spaced repetition ─────────────────────────

/** Schedules or reschedules the next review of a lesson from how well a session went. */
function scheduleReview(s: ProgressState, lessonId: string, accuracy: number | null, now: number): ProgressState {
  const t = today(now);
  const cur = s.reviews[lessonId];
  let stage = cur?.stage ?? 0;
  if (accuracy !== null && cur) stage = accuracy >= REVIEW_PASS_ACCURACY ? Math.min(REVIEW_INTERVALS.length - 1, stage + 1) : Math.max(0, stage - 1);
  const interval = accuracy !== null && accuracy < REVIEW_PASS_ACCURACY ? 1 : REVIEW_INTERVALS[stage];
  return { ...s, reviews: { ...s.reviews, [lessonId]: { stage, due: addDays(t, interval), lastReviewed: accuracy !== null ? t : cur?.lastReviewed } } };
}

// ───────────────────────── completing activities ─────────────────────────

export interface SessionAnswer {
  questionId: string;
  lessonId: string;
  correct: boolean;
}

export interface XpLine {
  label: string;
  xp: number;
  vars?: Record<string, string | number>;
}

export interface LessonSummary {
  /** v6: this completion was the day's curriculum lesson. */
  dailyLesson?: boolean;
  /** v10: the level just finished and how many the lesson has (lessons played in levels). */
  level?: number;
  levels?: number;
  xpLines: XpLine[];
  totalXp: number;
  accuracy: number;
  perfect: boolean;
  firstCompletion: boolean;
  streak: number;
  streakExtended: boolean;
  passed?: boolean;
}

interface Tracker {
  state: ProgressState;
  xpLines: XpLine[];
  toasts: Toasts;
  goalWasMet: boolean;
  prevStreak: number;
  now: number;
}

function begin(s: ProgressState, now: number): Tracker {
  return { state: s, xpLines: [], toasts: [], goalWasMet: !!s.activity[today(now)]?.goalMet, prevStreak: s.streak.current, now };
}

function grant(tr: Tracker, id: string, amount: number, source: string, ref: string | undefined, label: string, vars?: XpLine['vars'], zeroLabel?: string) {
  const [state, got] = award(tr.state, id, amount, source, ref, tr.now, tr.toasts);
  tr.state = state;
  if (got > 0) tr.xpLines.push({ label, xp: got, vars });
  else if (zeroLabel) tr.xpLines.push({ label: zeroLabel, xp: 0 });
  return got;
}

function finish(tr: Tracker, accuracy: number, perfect: boolean, firstCompletion: boolean, passed?: boolean, opts: { streak?: boolean } = {}): EngineResult & { summary: LessonSummary } {
  if (!tr.goalWasMet && tr.state.activity[today(tr.now)]?.goalMet) tr.xpLines.push({ label: 'Daily lesson bonus', xp: XP.dailyGoalBonus });
  const questXp = tr.toasts.filter((t) => t.kind === 'quest').reduce((a, t) => a + Number(t.vars?.n ?? 0), 0);
  if (questXp > 0) tr.xpLines.push({ label: 'Quest rewards', xp: questXp });
  // Only a completed lesson earns streak credit; practice, labs and battles stay open but do not.
  if (opts.streak) tr.state = touchStreak(tr.state, tr.now, tr.toasts);
  tr.state = checkAchievements(tr.state, tr.now, tr.toasts);
  return {
    state: tr.state,
    // XP is itemised on the completion screen, so only surface non-XP events as toasts.
    toasts: tr.toasts.filter((t) => t.kind === 'achievement' || t.kind === 'info' || t.kind === 'certificate'),
    summary: {
      xpLines: tr.xpLines,
      totalXp: tr.xpLines.reduce((a, l) => a + l.xp, 0),
      accuracy,
      perfect,
      firstCompletion,
      streak: tr.state.streak.current,
      streakExtended: tr.state.streak.current > tr.prevStreak,
      passed,
    },
  };
}

/** v10: what a treasure chest on the path holds: 10-30 XP, the same for everyone (fixed by its id). */
export function chestReward(chestId: string): number {
  let h = 0;
  for (const c of chestId) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return 10 + (h % 5) * 5;
}

/** v10: opens a treasure chest once, when the lesson before it is finished. */
export function openChest(s: ProgressState, chestId: string, afterLessonId: string, now = Date.now()) {
  const tr = begin(s, now);
  const opened = s.chests ?? [];
  if (opened.includes(chestId) || (s.lessons[afterLessonId]?.completions ?? 0) === 0) return { ...finish(tr, 1, false, false), opened: false, xp: 0 };
  tr.state = { ...tr.state, chests: [...opened, chestId] };
  const xp = grant(tr, chestId, chestReward(chestId), 'chest', afterLessonId, 'Treasure chest');
  return { ...finish(tr, 1, false, false), opened: true, xp };
}

export interface LevelResultInput extends LessonResultInput {
  /** 1-based level just finished, and how many levels the lesson has. */
  level: number;
  levels: number;
}

/**
 * v10: lessons are played in short levels. Every level pays XP once and, while the lesson is new,
 * counts as today's learning (goal and streak), so a three-minute sitting keeps the habit going.
 * The last level completes the lesson with the full lesson rewards and review schedule.
 */
export function completeLevel(s: ProgressState, r: LevelResultInput, now = Date.now()) {
  if (r.level >= r.levels) {
    const res = completeLesson(s, r, now);
    const lp = res.state.lessons[r.lessonId];
    return { ...res, state: { ...res.state, lessons: { ...res.state.lessons, [r.lessonId]: { ...lp, levelsDone: r.levels } } }, summary: { ...res.summary, level: r.level, levels: r.levels } };
  }
  const tr = begin(s, now);
  const lp = s.lessons[r.lessonId] ?? { completions: 0, bestAccuracy: 0, correct: 0, answered: 0 };
  const isNew = lp.completions === 0;
  const perfect = r.mistakes === 0;
  const accuracy = r.answered ? r.correct / r.answered : 1;
  tr.state = {
    ...tr.state,
    lessons: { ...tr.state.lessons, [r.lessonId]: { ...lp, levelsDone: Math.max(lp.levelsDone ?? 0, r.level), resume: undefined } },
  };
  tr.state = updateDay(tr.state, now, (d) => ({ ...d, seconds: d.seconds + Math.round(r.seconds) }));
  grant(tr, `level:${r.lessonId}:${r.level}`, XP.level, 'level', r.lessonId, 'Level {n} complete', { n: r.level }, 'Replay — XP already earned');
  tr.state = weeklyAccuracy(tr.state, r.correct, r.answered, now, tr.toasts);
  if (isNew) tr.state = meetDailyGoal(tr.state, now, tr.toasts);
  const res = finish(tr, accuracy, perfect, false, undefined, { streak: isNew });
  return { ...res, summary: { ...res.summary, level: r.level, levels: r.levels } };
}

export interface LessonResultInput {
  lessonId: string;
  correct: number;
  answered: number;
  mistakes: number;
  seconds: number;
}

export function completeLesson(s: ProgressState, r: LessonResultInput, now = Date.now()) {
  const tr = begin(s, now);
  const lp = s.lessons[r.lessonId] ?? { completions: 0, bestAccuracy: 0, correct: 0, answered: 0 };
  const firstCompletion = lp.completions === 0;
  const perfect = r.mistakes === 0;
  const accuracy = r.answered ? r.correct / r.answered : 1;
  const hard = HARD_COURSES.includes(getLesson(r.lessonId)?.course.id ?? '');
  const day = today(now);

  tr.state = {
    ...tr.state,
    lessons: {
      ...tr.state.lessons,
      [r.lessonId]: { ...lp, completions: lp.completions + 1, bestAccuracy: Math.max(lp.bestAccuracy, perfect ? 1 : accuracy), lastCompletedAt: new Date(now).toISOString(), resume: undefined },
    },
    perfectLessons: s.perfectLessons + (perfect ? 1 : 0),
  };
  tr.state = updateDay(tr.state, now, (d) => ({ ...d, lessons: d.lessons + 1, seconds: d.seconds + Math.round(r.seconds) }));

  // A first completion pays once ever; a replay pays once per lesson per day.
  const base = firstCompletion
    ? grant(tr, `lesson-first:${r.lessonId}`, hard ? XP.lessonFirstHard : XP.lessonFirst, 'lesson', r.lessonId, 'Lesson complete')
    : grant(tr, `lesson-replay:${r.lessonId}:${day}`, XP.lessonReplay, 'lesson-replay', r.lessonId, 'Lesson replay', undefined, 'Replay — XP already earned today');
  if (perfect && base > 0) grant(tr, `lesson-perfect:${r.lessonId}:${day}`, XP.perfectBonus, 'perfect', r.lessonId, 'Perfect score');

  // First completion starts the review schedule; later runs count as a review.
  tr.state = scheduleReview(tr.state, r.lessonId, firstCompletion ? null : accuracy, now);
  tr.state = progressQuests(tr.state, 'lesson', 1, now, tr.toasts);
  if (perfect) tr.state = progressQuests(tr.state, 'perfect', 1, now, tr.toasts);
  if (firstCompletion) tr.state = progressWeekly(tr.state, 'lessons', 1, now, tr.toasts);
  tr.state = weeklyAccuracy(tr.state, r.correct, r.answered, now, tr.toasts);
  // v6: only today's curriculum lesson meets the daily goal and earns the streak day. Review of a
  // finished lesson, or a second lesson finished in another tab, never does.
  const counted = firstCompletion && countsAsToday(s, r.lessonId, now);
  if (counted) {
    tr.state = reserveDailyLesson(tr.state, r.lessonId, now, s.daily?.source ?? 'device');
    tr.state = { ...tr.state, daily: { ...tr.state.daily!, completedAt: new Date(now).toISOString() } };
    tr.state = meetDailyGoal(tr.state, now, tr.toasts);
  }
  const res = finish(tr, accuracy, perfect, firstCompletion, undefined, { streak: counted });
  return { ...res, summary: { ...res.summary, dailyLesson: counted } };
}

/** Is this the day's curriculum lesson? Today's reservation, or — with none yet — a lesson finished for the first time. */
export function countsAsToday(s: ProgressState, lessonId: string, now: number): boolean {
  const d = s.daily;
  const current = !!d && zonedDayKey(now, d.tz) === d.day;
  if (!current) return true;
  return d!.lessonId === lessonId && !d!.completedAt;
}

/** Reserves today's curriculum lesson (idempotent for the same lesson). */
export function reserveDailyLesson(s: ProgressState, lessonId: string, now = Date.now(), source: 'device' | 'server' = 'device'): ProgressState {
  const d = s.daily;
  if (d && zonedDayKey(now, d.tz) === d.day) {
    if (d.lessonId === lessonId) return source === 'server' && d.source !== 'server' ? { ...s, daily: { ...d, source } } : s;
    // Another device already holds today's lesson on the server: the server's answer wins.
    if (source !== 'server') return s;
  }
  const tz = s.settings.timezone;
  return { ...s, daily: { day: zonedDayKey(now, tz), tz, lessonId, reservedAt: new Date(now).toISOString(), source } };
}

/**
 * Records that a lesson the student has never finished was started today (in their learning time
 * zone), so it counts towards the plan's daily limit. Idempotent: a lesson counts once per day.
 */
export function claimNewLesson(s: ProgressState, lessonId: string, day: string): ProgressState {
  const list = s.newLessons[day] ?? [];
  if (list.includes(lessonId)) return s;
  const days = Object.entries({ ...s.newLessons, [day]: [...list, lessonId] }).sort().slice(-14);
  return { ...s, newLessons: Object.fromEntries(days) };
}

export interface PracticeResultInput {
  /** v6: identifies one session, so a duplicated completion pays (and restores a heart) only once. */
  sessionId?: string;
  correct: number;
  answered: number;
  seconds: number;
  mode?: string;
  answers?: SessionAnswer[];
}

export function completePractice(s0: ProgressState, r: PracticeResultInput, now = Date.now()) {
  // A duplicated completion (double submit, retry) changes nothing the second time.
  if (r.sessionId && s0.practiceDone.includes(r.sessionId)) {
    const tr0 = begin(s0, now);
    return { ...finish(tr0, r.answered ? r.correct / r.answered : 1, r.correct === r.answered, false), heartRestored: false, repeated: true };
  }
  // Settle refills due first, so a reward at a refill boundary is never lost or doubled.
  const s = { ...s0, hearts: settleHearts(s0.hearts, now), practiceDone: r.sessionId ? [...s0.practiceDone, r.sessionId].slice(-50) : s0.practiceDone };
  const tr = begin(s, now);
  const day = today(now);
  const sessionsToday = s.activity[day]?.practice ?? 0;
  const heartRestored = s.hearts.current < MAX_HEARTS;
  tr.state = {
    ...tr.state,
    practiceSessions: s.practiceSessions + 1,
    hearts: heartRestored ? { ...s.hearts, current: Math.max(0, s.hearts.current) + 1 } : s.hearts,
  };
  tr.state = updateDay(tr.state, now, (d) => ({ ...d, seconds: d.seconds + Math.round(r.seconds), practice: (d.practice ?? 0) + 1 }));

  const id = `practice:${day}:${sessionsToday + 1}`;
  if (sessionsToday < XP.practiceFullSessionsPerDay) {
    grant(tr, id, XP.practiceBase, 'practice', r.mode, 'Practice session');
    grant(tr, `${id}:correct`, r.correct * XP.practicePerCorrect, 'practice', r.mode, '{n} correct answers', { n: r.correct });
  } else {
    grant(tr, id, XP.practiceMinimal, 'practice', r.mode, 'Extra practice (reduced XP after {n} sessions today)', { n: XP.practiceFullSessionsPerDay });
  }

  // Update the review schedule of every lesson that got meaningful practice in this session.
  const byLesson: Record<string, { c: number; n: number }> = {};
  for (const a of r.answers ?? []) {
    const e = (byLesson[a.lessonId] ??= { c: 0, n: 0 });
    e.n++;
    if (a.correct) e.c++;
  }
  let reviewed = 0;
  for (const [lessonId, v] of Object.entries(byLesson)) {
    const completed = (tr.state.lessons[lessonId]?.completions ?? 0) > 0;
    const wasDue = !!tr.state.reviews[lessonId] && tr.state.reviews[lessonId].due <= day;
    if (!completed || (v.n < 2 && !wasDue)) continue;
    tr.state = scheduleReview(tr.state, lessonId, v.c / v.n, now);
    if (wasDue) reviewed++;
  }
  if (reviewed > 0) {
    tr.state = { ...tr.state, counters: { ...tr.state.counters, reviewsDone: tr.state.counters.reviewsDone + reviewed } };
    tr.state = progressQuests(tr.state, 'review', 1, now, tr.toasts);
  }
  tr.state = progressQuests(tr.state, 'practice', 1, now, tr.toasts);
  if (r.answered > 0 && r.correct === r.answered) tr.state = progressQuests(tr.state, 'perfect', 1, now, tr.toasts);
  tr.state = weeklyAccuracy(tr.state, r.correct, r.answered, now, tr.toasts);
  const res = finish(tr, r.answered ? r.correct / r.answered : 1, r.correct === r.answered, false);
  return { ...res, heartRestored };
}

export interface UnitResultInput {
  unitId: string;
  kind: 'review' | 'challenge';
  correct: number;
  answered: number;
  seconds: number;
  lessonIds: string[];
}

/** Unit review (always passes) and unit challenge (needs CHALLENGE_PASS_ACCURACY). */
export function completeUnitActivity(s: ProgressState, r: UnitResultInput, now = Date.now()) {
  const tr = begin(s, now);
  const day = today(now);
  const accuracy = r.answered ? r.correct / r.answered : 0;
  const cur = s.units[r.unitId] ?? {};
  const passed = r.kind === 'review' || accuracy >= CHALLENGE_PASS_ACCURACY;
  const first = r.kind === 'review' ? !cur.reviewDone : !cur.challengeDone;
  tr.state = {
    ...tr.state,
    units: {
      ...tr.state.units,
      [r.unitId]:
        r.kind === 'review'
          ? { ...cur, reviewDone: true, reviewBest: Math.max(cur.reviewBest ?? 0, accuracy) }
          : { ...cur, challengeDone: cur.challengeDone || passed, challengeBest: Math.max(cur.challengeBest ?? 0, accuracy) },
    },
  };
  tr.state = updateDay(tr.state, now, (d) => ({ ...d, seconds: d.seconds + Math.round(r.seconds) }));
  if (passed) {
    if (first) grant(tr, `unit-${r.kind}:${r.unitId}`, r.kind === 'review' ? XP.unitReview : XP.unitChallenge, `unit-${r.kind}`, r.unitId, r.kind === 'review' ? 'Unit review complete' : 'Unit challenge passed');
    else grant(tr, `unit-${r.kind}-repeat:${r.unitId}:${day}`, XP.unitRepeat, `unit-${r.kind}`, r.unitId, 'Repeat', undefined, 'Repeat — XP already earned today');
    if (accuracy === 1 && first) grant(tr, `unit-${r.kind}-perfect:${r.unitId}`, XP.perfectBonus, 'perfect', r.unitId, 'Perfect score');
  }
  for (const id of r.lessonIds) if ((tr.state.lessons[id]?.completions ?? 0) > 0) tr.state = scheduleReview(tr.state, id, accuracy, now);
  if (r.kind === 'review') tr.state = progressQuests(tr.state, 'practice', 1, now, tr.toasts);
  tr.state = weeklyAccuracy(tr.state, r.correct, r.answered, now, tr.toasts);
  return finish(tr, accuracy, accuracy === 1, first && passed, passed);
}

export interface ExperimentResultInput {
  simId: string;
  correct: number;
  total: number;
  trials: ExperimentTrial[];
  seconds: number;
  hypothesisCorrect: boolean;
}

/** Called only when the student has finished every stage of an experiment. */
export function completeExperiment(s: ProgressState, r: ExperimentResultInput, now = Date.now()) {
  const tr = begin(s, now);
  const day = today(now);
  const cur = s.experiments[r.simId];
  const score = r.total ? r.correct / r.total : 1;
  const first = !cur || cur.completions === 0;
  tr.state = {
    ...tr.state,
    experiments: {
      ...tr.state.experiments,
      [r.simId]: {
        completions: (cur?.completions ?? 0) + 1,
        bestScore: Math.max(cur?.bestScore ?? 0, score),
        lastScore: score,
        lastAt: new Date(now).toISOString(),
        lastTrials: r.trials.slice(0, 12),
        hypothesisCorrect: r.hypothesisCorrect,
      },
    },
  };
  tr.state = updateDay(tr.state, now, (d) => ({ ...d, seconds: d.seconds + Math.round(r.seconds), experiments: (d.experiments ?? 0) + 1 }));
  if (first) grant(tr, `experiment-first:${r.simId}`, XP.experimentFirst, 'experiment', r.simId, 'Experiment complete');
  else grant(tr, `experiment-repeat:${r.simId}:${day}`, XP.experimentRepeat, 'experiment', r.simId, 'Experiment repeated', undefined, 'Repeat — XP already earned today');
  if (score === 1 && first) grant(tr, `experiment-perfect:${r.simId}`, XP.perfectBonus, 'perfect', r.simId, 'Perfect analysis');
  tr.state = progressQuests(tr.state, 'experiment', 1, now, tr.toasts);
  if (first) tr.state = progressWeekly(tr.state, 'experiments', 1, now, tr.toasts);
  return finish(tr, score, score === 1, first);
}

/** First hands-on interaction with a simulation. This is exploration, not completion. */
export function exploreSimulation(s: ProgressState, simId: string, now = Date.now()): EngineResult {
  const toasts: Toasts = [];
  let next: ProgressState = { ...s, labRecent: [simId, ...s.labRecent.filter((x) => x !== simId)].slice(0, 6) };
  if (!s.simsExplored[simId]) {
    next = { ...next, simsExplored: { ...next.simsExplored, [simId]: new Date(now).toISOString() } };
    const [after, got] = award(next, `sim-explore:${simId}`, XP.simFirstExplore, 'explore', simId, now, toasts);
    next = after;
    if (got) toasts.unshift({ kind: 'xp', title: '+{n} XP', body: 'First hands-on look at this experiment.', vars: { n: got }, icon: 'FlaskConical' });
    next = checkAchievements(next, now, toasts);
  }
  return { state: next, toasts };
}

/** Problem Solver result. XP is capped per day so the solver rewards practice, not grinding. */
export function recordSolved(s: ProgressState, input: { templateId: string; correct: boolean }, now = Date.now()): EngineResult & { xp: number } {
  const toasts: Toasts = [];
  let next: ProgressState = { ...s, solver: { solved: s.solver.solved + (input.correct ? 1 : 0), attempts: s.solver.attempts + 1 } };
  let xp = 0;
  if (input.correct) {
    const day = today(now);
    const earnedToday = next.xpLog.filter((x) => x.source === 'solver' && x.id.startsWith(`solver:${day}`)).reduce((a, x) => a + x.amount, 0);
    if (earnedToday < XP.solverDailyCap) {
      [next, xp] = award(next, `solver:${day}:${next.solver.solved}`, XP.solverPerProblem, 'solver', input.templateId, now, toasts);
    }
    next = progressQuests(next, 'solver', 1, now, toasts);
    next = checkAchievements(next, now, toasts);
  }
  return { state: next, toasts, xp };
}

export function viewFormula(s: ProgressState, formulaId: string): ProgressState {
  return {
    ...s,
    formulaRecent: [formulaId, ...s.formulaRecent.filter((x) => x !== formulaId)].slice(0, 8),
    formulasViewed: s.formulasViewed.includes(formulaId) ? s.formulasViewed : [...s.formulasViewed, formulaId],
  };
}

export function toggleFavoriteFormula(s: ProgressState, formulaId: string): ProgressState {
  const has = s.formulaFavorites.includes(formulaId);
  return { ...s, formulaFavorites: has ? s.formulaFavorites.filter((x) => x !== formulaId) : [...s.formulaFavorites, formulaId] };
}

export function addStudyTime(s: ProgressState, seconds: number, now = Date.now()): ProgressState {
  if (seconds < 1) return s;
  return updateDay(s, now, (d) => ({ ...d, seconds: d.seconds + Math.round(seconds) }));
}

/**
 * Stores a placement result and opens the lessons it recommends skipping to. Nothing is marked as
 * completed and nothing is locked: the student may still do every earlier lesson.
 */
export function applyPlacement(s: ProgressState, result: DiagnosticResult): ProgressState {
  const ref = getLesson(result.recommendedLessonId);
  const unlocked = [...new Set([...s.unlocked, result.recommendedLessonId, ...(result.unlocked ?? [])])];
  return { ...s, diagnostic: result, currentCourseId: ref?.course.id ?? s.currentCourseId, unlocked };
}

// ───────────────────────── v3: challenges, finals, projects, battles ─────────────────────────

export interface SimpleResult {
  correct: number;
  answered: number;
  seconds: number;
  answers?: SessionAnswer[];
}

/** Feeds a session's answers into the review schedule of every lesson it touched. */
function reviewFromAnswers(s: ProgressState, answers: SessionAnswer[] | undefined, now: number): ProgressState {
  const byLesson: Record<string, { c: number; n: number }> = {};
  for (const a of answers ?? []) {
    const e = (byLesson[a.lessonId] ??= { c: 0, n: 0 });
    e.n++;
    if (a.correct) e.c++;
  }
  let next = s;
  for (const [lessonId, v] of Object.entries(byLesson)) {
    if ((next.lessons[lessonId]?.completions ?? 0) > 0 && v.n >= 2) next = scheduleReview(next, lessonId, v.c / v.n, now);
  }
  return next;
}

/** Today's four-question challenge. XP is paid once a day; repeating it is allowed but unpaid. */
export function completeDailyChallenge(s: ProgressState, r: SimpleResult, now = Date.now()) {
  const tr = begin(s, now);
  const day = today(now);
  const first = !(tr.state.dailyChallenge.date === day && tr.state.dailyChallenge.done);
  tr.state = {
    ...tr.state,
    dailyChallenge: { date: day, done: true, correct: Math.max(first ? 0 : tr.state.dailyChallenge.correct, r.correct), total: r.answered },
    dailyChallengesDone: tr.state.dailyChallengesDone + (first ? 1 : 0),
  };
  tr.state = updateDay(tr.state, now, (d) => ({ ...d, seconds: d.seconds + Math.round(r.seconds), practice: (d.practice ?? 0) + 1 }));
  grant(tr, `daily-challenge:${day}`, XP.dailyChallenge, 'daily-challenge', undefined, 'Daily challenge', undefined, 'Repeat — XP already earned today');
  tr.state = reviewFromAnswers(tr.state, r.answers, now);
  tr.state = weeklyAccuracy(tr.state, r.correct, r.answered, now, tr.toasts);
  const accuracy = r.answered ? r.correct / r.answered : 0;
  return finish(tr, accuracy, accuracy === 1, first);
}

/** The weekly mixed-topic challenge. Passing it completes one of the week's challenges. */
export function completeWeeklyMixed(s: ProgressState, r: SimpleResult, now = Date.now()) {
  const tr = begin(s, now);
  const accuracy = r.answered ? r.correct / r.answered : 0;
  const passed = accuracy >= WEEKLY_MIXED_PASS;
  tr.state = updateDay(tr.state, now, (d) => ({ ...d, seconds: d.seconds + Math.round(r.seconds), practice: (d.practice ?? 0) + 1 }));
  tr.state = ensurePeriodic(tr.state, now);
  if (passed) {
    grant(tr, `weekly-mixed:${tr.state.weekly.weekId}`, XP.weeklyMixed, 'weekly', 'mixed', 'Mixed challenge passed', undefined, 'Repeat — XP already earned this week');
    tr.state = progressWeekly(tr.state, 'mixed', 1, now, tr.toasts);
  }
  tr.state = reviewFromAnswers(tr.state, r.answers, now);
  tr.state = weeklyAccuracy(tr.state, r.correct, r.answered, now, tr.toasts);
  return finish(tr, accuracy, accuracy === 1, false, passed);
}

/** A course's final assessment. Passing it is one of the requirements for the course certificate. */
export function completeCourseFinal(s: ProgressState, r: SimpleResult & { courseId: string }, now = Date.now()) {
  const tr = begin(s, now);
  const day = today(now);
  const accuracy = r.answered ? r.correct / r.answered : 0;
  const passed = accuracy >= CERTIFICATES.passScore;
  const cur = s.courseFinals[r.courseId] ?? { best: 0, attempts: 0 };
  const first = passed && !cur.passedAt;
  tr.state = {
    ...tr.state,
    courseFinals: { ...tr.state.courseFinals, [r.courseId]: { best: Math.max(cur.best, accuracy), attempts: cur.attempts + 1, passedAt: cur.passedAt ?? (passed ? new Date(now).toISOString() : undefined) } },
  };
  tr.state = updateDay(tr.state, now, (d) => ({ ...d, seconds: d.seconds + Math.round(r.seconds) }));
  if (first) grant(tr, `course-final:${r.courseId}`, XP.courseFinal, 'course-final', r.courseId, 'Final assessment passed');
  else if (passed) grant(tr, `course-final-repeat:${r.courseId}:${day}`, XP.courseFinalRepeat, 'course-final', r.courseId, 'Repeat', undefined, 'Repeat — XP already earned today');
  tr.state = reviewFromAnswers(tr.state, r.answers, now);
  tr.state = weeklyAccuracy(tr.state, r.correct, r.answered, now, tr.toasts);
  return finish(tr, accuracy, accuracy === 1, first, passed);
}

/** Records a project design task answered correctly. Idempotent. */
export function recordProjectTask(s: ProgressState, projectId: string, taskId: string): ProgressState {
  const cur = s.projects[projectId] ?? { tasks: [], assessmentBest: 0 };
  if (cur.tasks.includes(taskId)) return s;
  return { ...s, projects: { ...s.projects, [projectId]: { ...cur, tasks: [...cur.tasks, taskId] } } };
}

/** v6: a design-task answer was submitted (right or wrong); later tasks may now show its result. */
export function recordProjectAttempt(s: ProgressState, projectId: string, taskId: string): ProgressState {
  const cur = s.projects[projectId] ?? { tasks: [], assessmentBest: 0 };
  if (cur.attempted?.includes(taskId)) return s;
  return { ...s, projects: { ...s.projects, [projectId]: { ...cur, attempted: [...(cur.attempted ?? []), taskId] } } };
}

/** What is still missing before a project's final assessment counts. */
export function projectReadiness(s: ProgressState, projectId: string) {
  const p = getProject(projectId);
  const cur = s.projects[projectId] ?? { tasks: [], assessmentBest: 0 };
  if (!p) return { labsDone: 0, labs: 0, tasksDone: 0, tasks: 0, ready: false };
  const labs = p.steps.filter((st) => st.kind === 'lab');
  const tasks = p.steps.filter((st) => st.kind === 'task');
  const labsDone = labs.filter((st) => st.kind === 'lab' && (s.experiments[st.simId]?.completions ?? 0) > 0).length;
  const tasksDone = tasks.filter((st) => st.kind === 'task' && cur.tasks.includes(st.question.id)).length;
  return { labsDone, labs: labs.length, tasksDone, tasks: tasks.length, ready: labsDone === labs.length && tasksDone === tasks.length };
}

/** The final assessment of a project. It only completes the project once every lab and design task is done. */
export function completeProject(s: ProgressState, r: { projectId: string; correct: number; total: number; seconds: number }, now = Date.now()) {
  const tr = begin(s, now);
  const cur = s.projects[r.projectId] ?? { tasks: [], assessmentBest: 0 };
  const score = r.total ? r.correct / r.total : 0;
  const passed = projectReadiness(s, r.projectId).ready && score >= CERTIFICATES.passScore;
  const first = passed && !cur.completedAt;
  tr.state = {
    ...tr.state,
    projects: { ...tr.state.projects, [r.projectId]: { ...cur, assessmentBest: Math.max(cur.assessmentBest, score), completedAt: cur.completedAt ?? (passed ? new Date(now).toISOString() : undefined) } },
  };
  tr.state = updateDay(tr.state, now, (d) => ({ ...d, seconds: d.seconds + Math.round(r.seconds) }));
  if (first) grant(tr, `project:${r.projectId}`, XP.project, 'project', r.projectId, 'Project complete');
  return finish(tr, score, score === 1, first, passed);
}

/** A timed five-question match against Piko, the built-in computer opponent. */
export function recordBattle(s: ProgressState, r: SimpleResult & { won: boolean; record?: Omit<BattleRecord, 'at'> }, now = Date.now()) {
  const tr = begin(s, now);
  const day = today(now);
  const battleLog = r.record ? [...s.battleLog, { ...r.record, at: new Date(now).toISOString() }].slice(-50) : s.battleLog;
  tr.state = { ...tr.state, battleLog, battles: { played: s.battles.played + 1, won: s.battles.won + (r.won ? 1 : 0) } };
  tr.state = updateDay(tr.state, now, (d) => ({ ...d, seconds: d.seconds + Math.round(r.seconds) }));
  const rewarded = tr.state.xpLog.filter((x) => x.source === 'battle' && x.id.startsWith(`battle:${day}:`)).length;
  if (rewarded < XP.battleRewardsPerDay && r.correct > 0) {
    grant(tr, `battle:${day}:${rewarded + 1}`, r.won ? XP.battleWin : XP.battlePlayed, 'battle', undefined, r.won ? 'Battle won' : 'Battle played');
  } else tr.xpLines.push({ label: 'No XP: daily battle rewards used up', xp: 0 });
  tr.state = reviewFromAnswers(tr.state, r.answers, now);
  const accuracy = r.answered ? r.correct / r.answered : 0;
  return finish(tr, accuracy, accuracy === 1, false, r.won);
}

/** Number of projects completed (used by stages and certificates). */
export const projectsCompleted = (s: ProgressState) => PROJECTS.filter((p) => s.projects[p.id]?.completedAt).length;

// ───────────────────────── Olympiad Prep (v5) ─────────────────────────

const EMPTY_ATTEMPT: OlyPartAttempt = { tries: [], correct: false, hints: 0, revealed: false, self: [] };

/** Saves one change to an Olympiad part attempt. Olympiad work never touches lessons, mastery or streaks. */
export function updateOlympiadPart(s: ProgressState, problemId: string, partId: string, patch: Partial<OlyPartAttempt>, now = Date.now()): ProgressState {
  const prob = s.olympiad.attempts[problemId] ?? { parts: {}, updatedAt: new Date(now).toISOString() };
  const cur = prob.parts[partId] ?? EMPTY_ATTEMPT;
  const next: OlyPartAttempt = { ...cur, ...patch, correct: cur.correct || !!patch.correct, hints: Math.max(cur.hints, patch.hints ?? 0), revealed: cur.revealed || !!patch.revealed, ...(cur.compared || patch.compared ? { compared: true } : {}) };
  return { ...s, olympiad: { ...s.olympiad, attempts: { ...s.olympiad.attempts, [problemId]: { parts: { ...prob.parts, [partId]: next }, updatedAt: new Date(now).toISOString() } } } };
}

export function addNotebookEntry(s: ProgressState, problemId: string, partId: string, note: string, now = Date.now()): ProgressState {
  const entry = { id: `nb-${now.toString(36)}`, problemId, partId, note: note.slice(0, 1000), at: new Date(now).toISOString() };
  return { ...s, olympiad: { ...s.olympiad, notebook: [...s.olympiad.notebook, entry].slice(-300) } };
}
export function removeNotebookEntry(s: ProgressState, id: string): ProgressState {
  return { ...s, olympiad: { ...s.olympiad, notebook: s.olympiad.notebook.filter((n) => n.id !== id) } };
}
export function setTimedSet(s: ProgressState, timed: ProgressState['olympiad']['timed']): ProgressState {
  return { ...s, olympiad: { ...s.olympiad, timed } };
}
