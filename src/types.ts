// ───────────────────────── Curriculum ─────────────────────────

export type VisualKind =
  | 'scientific-method'
  | 'quantity-anatomy'
  | 'prefix-scale'
  | 'precision-target'
  | 'vector-add'
  | 'displacement-path'
  | 'motion-graph'
  | 'free-body'
  | 'collision'
  | 'energy-ramp'
  | 'lever'
  | 'center-of-mass'
  | 'wave'
  | 'sound-wave'
  | 'charges'
  | 'circuit'
  | 'orbit'
  | 'gas-particles'
  | 'magnetic-field'
  | 'photoelectric'
  | 'pressure'
  | 'spring'
  | 'refraction'
  | 'superposition'
  | 'gas-law'
  | 'heat-transfer'
  | 'kepler'
  | 'decay'
  | 'rocket'
  | 'bernoulli'
  | 'aero'
  | 'lens'
  | 'standing-wave'
  | 'trajectory'
  | 'capacitor'
  | 'heat-engine'
  | 'time-dilation'
  | 'spacecraft'
  | 'pendulum'
  | 'diffraction'
  | 'double-slit'
  | 'iv-curve'
  | 'wire-force'
  | 'generator'
  | 'heating-curve'
  | 'radiation'
  | 'buoyancy'
  | 'energy-levels'
  | 'binding-energy'
  | 'climb'
  | 'turn'
  | 'airspeed'
  | 'gravity-altitude'
  | 'ellipse-orbit'
  | 'beam-supports';

export interface ConceptCard {
  heading: string;
  /** Short paragraph. Wrap key terms in **double asterisks** to highlight them. */
  body: string;
}

export interface FormulaVar {
  sym: string;
  meaning: string;
  unit: string;
}

export interface Formula {
  name: string;
  expr: string;
  vars: FormulaVar[];
  note?: string;
}

export interface GraphSpec {
  xLabel: string;
  yLabel: string;
  series: { label?: string; points: [number, number][] }[];
  xMax?: number;
  yMax?: number;
  yMin?: number;
}

interface QuestionBase {
  id: string;
  prompt: string;
  /** v7: an exact diagram the question is about (shown above the prompt). */
  visual?: { kind: VisualKind; params?: Record<string, number | string>; caption?: string };
  /** Why the correct answer is correct. Always shown after answering. */
  explanation: string;
  /** Shown on request before answering. */
  hint: string;
  /** Extra guidance shown when the student answers incorrectly (common misconception). */
  mistake?: string;
  /** 1 = recall, 2 = apply, 3 = multi-step. Derived from the lesson when omitted. */
  difficulty?: 1 | 2 | 3;
  /** Overrides the automatic error classification for wrong answers. */
  errorClass?: ErrorClass;
  /** Marks a "what will happen?" question asked before the student sees the result. */
  predict?: boolean;
  /** v8: a practical question — a real measurement, instrument or apparatus situation. */
  practical?: boolean;
}

export type ErrorClass =
  | 'conceptual'
  | 'formula'
  | 'algebra'
  | 'calculation'
  | 'unit'
  | 'sign'
  | 'graph'
  | 'substitution'
  | 'vector'
  | 'unclassified';

export interface McqQuestion extends QuestionBase {
  type: 'mcq' | 'formula';
  options: string[];
  answer: number;
  /** v6: feedback for picking a particular wrong option (null where the hint is enough). */
  optionFeedback?: (string | null)[];
}

export interface TrueFalseQuestion extends QuestionBase {
  type: 'truefalse';
  answer: boolean;
}

export interface FillQuestion extends QuestionBase {
  type: 'fill';
  /** Sentence containing ___ where the value goes. */
  sentence: string;
  answer: number;
  unit?: string;
  tolerance?: number;
}

export interface NumericQuestion extends QuestionBase {
  type: 'numeric';
  answer: number;
  unit: string;
  /** Relative tolerance, default 0.02 (2%). */
  tolerance?: number;
  steps: string[];
  /** v5: feedback for specific wrong answers, e.g. +40 m when the answer is −40 m. */
  diagnoses?: { answer: number; text: string }[];
}

export interface MatchQuestion extends QuestionBase {
  type: 'match';
  pairs: { left: string; right: string }[];
}

export interface GraphQuestion extends QuestionBase {
  type: 'graph';
  graph: GraphSpec;
  options: string[];
  answer: number;
}

/** Put the steps of a method or derivation into the correct order. `items` is the correct order. */
export interface OrderQuestion extends QuestionBase {
  type: 'order';
  items: string[];
}

/** Error detection: one line of a worked solution contains a mistake. */
export interface SpotQuestion extends QuestionBase {
  type: 'spot';
  lines: string[];
  answer: number;
}

/** v10: build an equation from tiles. `tiles` is the correct sequence; `extra` are distractor tiles. */
export interface TilesQuestion extends QuestionBase {
  type: 'tiles';
  tiles: string[];
  extra: string[];
}

/** v10: pick the graph that shows a relationship (2-4 small graphs to tap). */
export interface PickGraphQuestion extends QuestionBase {
  type: 'pickgraph';
  graphs: GraphSpec[];
  answer: number;
}

/** v10: a simple diagram (an object, the surface it is on); tap the arrow that shows the asked-for force. */
export interface ArrowScene {
  object: 'block' | 'ball' | 'car' | 'charge' | 'plane';
  /** 'floor' (horizontal ground), 'incline' (a slope at `slope` degrees), 'string' (hanging), 'none'. */
  surface: 'floor' | 'incline' | 'string' | 'none';
  slope?: number;
  /** Direction the object moves, degrees (0 = right, 90 = up), shown as a dashed arrow. */
  motion?: number;
  /** A short label drawn on the object, e.g. "+". */
  mark?: string;
}
export interface ArrowQuestion extends QuestionBase {
  type: 'arrow';
  scene: ArrowScene;
  /** Arrow directions in degrees (0 = right, 90 = up, counter-clockwise). */
  arrows: number[];
  answer: number;
}

export type Question =
  | TilesQuestion
  | PickGraphQuestion
  | ArrowQuestion
  | OrderQuestion
  | SpotQuestion
  | McqQuestion
  | TrueFalseQuestion
  | FillQuestion
  | NumericQuestion
  | MatchQuestion
  | GraphQuestion;

export type QuestionStage = 'try' | 'calculate' | 'quiz';

export interface Lesson {
  id: string;
  title: string;
  tagline: string;
  concepts: ConceptCard[];
  formulas: Formula[];
  visual: { kind: VisualKind; caption: string; params?: Record<string, number | string> };
  /** The first question is the interactive "try it", the numeric one is the calculation, the rest form the quiz. */
  questions: Question[];
  review: string[];
  /** Filled in from data/lessonExtras.ts. */
  objectives?: string[];
  realWorld?: string;
  definitions?: { term: string; meaning: string }[];
  minutes?: number;
  /** A fully worked example shown before the student calculates on their own. */
  worked?: { title: string; steps: string[] };
  /** Beginner, intermediate, advanced or challenge. Derived from the course and unit when omitted. */
  level?: 1 | 2 | 3 | 4;
  /** v5: the opening mystery or question shown on Home and at the start of the lesson. */
  hook?: string;
  /** v5: a question to come back for, shown at the end of the lesson and when the day's lessons are done. */
  teaser?: string;
  /** v5: the lesson's own mini-lab: predict, change a variable or measure, observe, connect. */
  miniLab?: MiniLab;
}

/**
 * A short lab inside a lesson. `kind` picks the interactive component (lesson/minilabs); the steps
 * are this lesson's own task, so one component can serve several lessons with different data.
 */
export interface MiniLab {
  kind: 'displacement-markers';
  title: string;
  task: string;
  /** Starting setup for the component (positions, values). */
  setup: Record<string, number>;
  steps: { id: string; prompt: string; options?: string[]; answer?: number }[];
  conclusion: string;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  /** Extra questions used only in the unit challenge. */
  challenge?: Question[];
}

export interface Course {
  id: string;
  title: string;
  short: string;
  description: string;
  color: string;
  icon: string;
  units: Unit[];
}

// ───────────────────────── Progress state ─────────────────────────

export type ThemePref = 'light' | 'dark' | 'system';
export type Language = 'en' | 'uz';

export interface Settings {
  theme: ThemePref;
  dailyGoal: number;
  sound: boolean;
  reducedMotion: boolean;
  autoHints: boolean;
  language: Language;
  /** v4 audio: effect volume 0–1, narration on/off, its volume 0–1 and speed 0.5–1.5. */
  soundVolume: number;
  narration: boolean;
  narrationVolume: number;
  narrationRate: number;
  /** v5: the learning day starts at midnight in this IANA time zone (suggested from the device). */
  timezone: string;
  /** v5: Piko's voice. Off, tap a button to listen, or Guided (Piko speaks when it helps). */
  narrationMode: 'off' | 'tap' | 'guided';
  /** v5: an optional daily reminder time ("18:30"), or null for none. */
  reminderTime: string | null;
}

export interface Profile {
  username: string;
  avatarGlyph: string;
  avatarColor: string;
  joinedAt: string;
  /** A free-text personal learning goal shown on the profile. */
  goalNote?: string;
  /** The name printed on certificates. Falls back to the username. */
  fullName?: string;
  /** v5: the name friends see next to the public @username (editable; the username is for finding friends). */
  displayName?: string;
  /** v5: a preset avatar id (see data/avatars.ts), or "upload" when the student uploaded a picture. */
  avatarId?: string;
  /** v5: the address of an uploaded avatar picture on the server. */
  avatarUrl?: string;
  /** Onboarding answers (v3). They shape recommendations; none of them locks anything. */
  goals?: string[];
  experience?: string;
  interests?: string[];
  /** Preferred difficulty of practice: easier questions first, a balance, or harder ones first. */
  difficulty?: 'gentle' | 'balanced' | 'challenging';
  /** v12: how the learner heard about PhyLingo (asked once at sign-up; counted anonymously). */
  heardFrom?: string;
}

export interface LessonResume {
  stepIndex: number;
  correct: number;
  answered: number;
  mistakes: number;
  requeue: string[];
  /** v10: the level being played (1-based). Missing on places saved before levels: the whole lesson. */
  level?: number;
  /** v10: steps in the lesson when saved, including any "Second chance" steps added. */
  total?: number;
  /** v10: time already spent in earlier sittings, so the finish screen shows the whole lesson. */
  seconds?: number;
}

export interface LessonProgress {
  completions: number;
  bestAccuracy: number;
  lastCompletedAt?: string;
  correct: number;
  answered: number;
  resume?: LessonResume;
  /** v10: levels of this lesson finished (lessons are played in short levels). */
  levelsDone?: number;
  /** Most recent answers on this lesson's questions, oldest first (1 = correct). Max 12. */
  recent?: number[];
}

export interface MistakeRecord {
  questionId: string;
  lessonId: string;
  courseId?: string;
  qtype?: Question['type'];
  /** Number of incorrect attempts. */
  count: number;
  firstAt?: string;
  lastAt: string;
  resolved: boolean;
  resolvedAt?: string;
  /** v11: answered correctly later in the same lesson (second chance). Still reviewed in practice, but not a current mistake. */
  recoveredAt?: string;
  /** What the student answered last time, and the correct answer, as display text. */
  lastResponse?: string;
  correctResponse?: string;
  errorClass?: ErrorClass;
}

export interface DayActivity {
  xp: number;
  lessons: number;
  seconds: number;
  correct: number;
  answered: number;
  goalMet?: boolean;
  experiments?: number;
  practice?: number;
}

/** Spaced-repetition schedule for one lesson. */
export interface ReviewSchedule {
  /** Index into REVIEW_INTERVALS. */
  stage: number;
  due: string;
  lastReviewed?: string;
}

export interface XpTransaction {
  /** Unique per rewarded activity, e.g. "lesson-first:m-newton" or "quest:2026-11-10:correct". */
  id: string;
  at: string;
  amount: number;
  source: string;
  ref?: string;
}

export type QuestKind = 'lesson' | 'correct' | 'experiment' | 'practice' | 'perfect' | 'mistakes' | 'solver' | 'review';

export interface DailyQuest {
  kind: QuestKind;
  target: number;
  progress: number;
  reward: number;
  done: boolean;
}

export type MonthlyKind = 'lessons' | 'experiments' | 'reviews';

export interface MonthlyChallenge {
  month: string;
  kind: MonthlyKind;
  target: number;
  progress: number;
  done: boolean;
}

export interface ExperimentTrial {
  values: Record<string, number>;
}

export interface ExperimentRecord {
  completions: number;
  bestScore: number;
  lastAt: string;
  lastScore: number;
  lastTrials: ExperimentTrial[];
  hypothesisCorrect?: boolean;
}

export interface UnitProgress {
  reviewDone?: boolean;
  reviewBest?: number;
  challengeDone?: boolean;
  challengeBest?: number;
}

export interface DiagnosticResult {
  takenAt: string;
  correct: number;
  total: number;
  byArea: Record<string, boolean>;
  recommendedLessonId: string;
  /** v3: 0–3 per skill area (see data/diagnostic.ts). */
  areas?: Record<string, 0 | 1 | 2 | 3>;
  /** v3: estimated level, 1 (foundation) to 4 (advanced). */
  level?: 1 | 2 | 3 | 4;
  /** Lessons opened by this placement so the student may skip ahead. */
  unlocked?: string[];
  /** Lessons recommended to repair weak areas. */
  review?: string[];
  /** True when the level came from self-assessment, not from the test. */
  selfAssessed?: boolean;
}

export interface CertificateRecord {
  id: string;
  /** Generated on this device. It identifies the record; it is not an online verification code. */
  serial: string;
  issuedAt: string;
  /** Extra facts printed on the certificate, e.g. the final-assessment score. */
  score?: number;
}

export type WeeklyKind = 'correct' | 'experiments' | 'lessons' | 'mixed' | 'accuracy';

export interface WeeklyChallenge {
  kind: WeeklyKind;
  target: number;
  progress: number;
  reward: number;
  done: boolean;
}

export interface ProjectProgress {
  /** Ids of design tasks answered correctly. */
  tasks: string[];
  /** v6: ids of design tasks with at least one saved attempt (right or wrong). */
  attempted?: string[];
  assessmentBest: number;
  completedAt?: string;
}

export interface ProgressState {
  version: 4;
  onboarded: boolean;
  /** v7: Home has been opened at least once (Piko waves only the first time). */
  homeVisited?: boolean;
  profile: Profile;
  settings: Settings;
  xp: number;
  weeklyXp: number;
  weekId: string;
  league: number;
  leagueHistory: { weekId: string; league: number; rank: number; result: 'promoted' | 'demoted' | 'stayed' }[];
  streak: { current: number; longest: number; lastActiveDate: string | null };
  streakFreezes: number;
  freezeUsedDates: string[];
  /** v10: treasure chests on the path that have been opened (ids like "chest:<unitId>"). */
  chests?: string[];
  hearts: { current: number; lastRegenAt: number };
  /** v8: perks of the plan the server last reported (Plus/Pro: unlimited hearts, more streak freezes). */
  /** v8: XP spent in the shop (streak freezes). Total XP, levels and leaderboards are unaffected. */
  xpSpent?: number;
  planPerks?: { plan: 'free' | 'plus' | 'pro'; unlimitedHearts: boolean; streakFreezes: number; checkedAt: number; badges?: string[]; onlyGranted?: boolean };
  lessons: Record<string, LessonProgress>;
  units: Record<string, UnitProgress>;
  /** Lessons unlocked by placement, in addition to the normal sequential rule. */
  unlocked: string[];
  mistakes: Record<string, MistakeRecord>;
  reviews: Record<string, ReviewSchedule>;
  activity: Record<string, DayActivity>;
  achievements: Record<string, string>;
  simsExplored: Record<string, string>;
  experiments: Record<string, ExperimentRecord>;
  labRecent: string[];
  xpLog: XpTransaction[];
  quests: { date: string; items: DailyQuest[] };
  questsCompleted: number;
  monthly: MonthlyChallenge;
  monthlyHistory: { month: string; kind: MonthlyKind; done: boolean }[];
  formulaFavorites: string[];
  formulaRecent: string[];
  formulasViewed: string[];
  solver: { solved: number; attempts: number };
  counters: { graphCorrect: number; reviewsDone: number };
  diagnostic?: DiagnosticResult;
  currentCourseId: string;
  practiceSessions: number;
  perfectLessons: number;
  mistakesResolved: number;
  // ── v3 ──
  /** Calendar dates (local time) on which real learning happened. Freeze days are never in here. */
  activeDays: string[];
  certificates: Record<string, CertificateRecord>;
  courseFinals: Record<string, { best: number; attempts: number; passedAt?: string }>;
  weekly: { weekId: string; items: WeeklyChallenge[] };
  weeklyCompleted: number;
  dailyChallenge: { date: string; done: boolean; correct: number; total: number };
  dailyChallengesDone: number;
  projects: Record<string, ProjectProgress>;
  battles: { played: number; won: number };
  /** v4: recent battles against Piko, newest last (max 50). */
  battleLog: BattleRecord[];
  /** v5: new lessons started on each learning day (in settings.timezone), for the plan's daily limit. */
  newLessons: Record<string, string[]>;
  /** v5: Olympiad Prep attempts and the mistake notebook. */
  olympiad: OlympiadProgress;
  /**
   * v6: today's curriculum lesson. `day` is the learning day in `tz` (the time zone when it was
   * reserved), so editing the time zone never creates an extra day.
   */
  /** v6: practice sessions already rewarded (ids), so a duplicated completion pays once. */
  practiceDone: string[];
  daily: { day: string; tz: string; lessonId: string; reservedAt: string; completedAt?: string; source: 'device' | 'server' } | null;
}

export interface OlyPartAttempt {
  /** Answers tried, oldest first (numbers as typed, or a choice index). */
  tries: string[];
  correct: boolean;
  hints: number;
  revealed: boolean;
  /** The student's own working, for parts marked against the scheme. */
  work?: string;
  /** Indices of the marking-scheme criteria the student says they met. */
  self: number[];
  /** v6: the student chose to compare their derivation with the marking scheme (it stays closed until then). */
  compared?: boolean;
  /** v6 (IPhO past papers): points the student gave themselves after checking the official scheme. */
  selfPoints?: number;
  /** v6 (IPhO past papers): the student's final answer for the part, as written. */
  final?: string;
}
export interface OlympiadProgress {
  attempts: Record<string, { parts: Record<string, OlyPartAttempt>; updatedAt: string }>;
  notebook: { id: string; problemId: string; partId: string; note: string; at: string }[];
  /** A timed set in progress, if any. */
  timed: { ids: string[]; endsAt: number; minutes: number } | null;
}

export interface BattleRecord {
  at: string;
  topic: string;
  level: string;
  length: number;
  timed: boolean;
  me: number;
  piko: number;
  correct: number;
  total: number;
  result: 'won' | 'lost' | 'draw';
}

export type LessonStatus = 'locked' | 'available' | 'in-progress' | 'completed' | 'mastered';

export interface Toast {
  id: string;
  kind: 'achievement' | 'xp' | 'info' | 'league' | 'quest' | 'certificate';
  title: string;
  body?: string;
  icon?: string;
  /** Translation variables for title/body. */
  vars?: Record<string, string | number>;
}
