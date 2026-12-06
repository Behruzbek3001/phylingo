/** Every tunable game value lives here so balancing never requires touching logic. */
export const MAX_HEARTS = 5;
/** v8: one heart comes back every 4 hours. */
export const HEART_REGEN_MS = 4 * 60 * 60 * 1000;
/** v8: no daily lesson limit — learn as many lessons as your hearts allow. */
export const ONE_LESSON_A_DAY = false;
/** v11: an experiment counts as completed once its analysis scores at least this (best attempt). */
export const LAB_PASS = 0.5;

export const XP = {
  lessonFirst: 20,
  /** v10: finishing a level of a lesson (the last level pays the lesson XP instead). */
  level: 10,
  lessonFirstHard: 30,
  /** A replay earns XP at most once per lesson per day. */
  lessonReplay: 5,
  perfectBonus: 5,
  dailyGoalBonus: 5,
  simFirstExplore: 5,
  unitReview: 35,
  unitChallenge: 40,
  unitRepeat: 5,
  experimentFirst: 25,
  experimentRepeat: 5,
  practiceBase: 5,
  practicePerCorrect: 1,
  /** After this many practice sessions in one day, sessions earn only practiceMinimal. */
  practiceFullSessionsPerDay: 4,
  practiceMinimal: 1,
  solverPerProblem: 2,
  solverDailyCap: 10,
  monthlyChallenge: 60,
  dailyChallenge: 15,
  courseFinal: 60,
  courseFinalRepeat: 5,
  project: 50,
  battleWin: 8,
  battlePlayed: 3,
  /** Battles earn XP at most this many times a day. */
  battleRewardsPerDay: 3,
  weeklyMixed: 10,
};

/** Courses whose lessons count as "difficult" for XP. */
export const HARD_COURSES = ['advanced'];

export const CHALLENGE_PASS_ACCURACY = 0.8;

/** Days until the next review at each stage. A good review moves one stage up; a poor one moves one down. */
export const REVIEW_INTERVALS = [1, 3, 7, 14, 30];
export const REVIEW_PASS_ACCURACY = 0.8;

export const STREAK = {
  /** A freeze is earned each time the streak reaches a multiple of this many days. */
  freezeEveryDays: 7,
  maxFreezes: 2,
  /** v8: a streak freeze can be bought for this much XP (spent XP never lowers levels or leaderboards). */
  freezeCostXp: 200,
};

/** Topic mastery (0–100): weights of each signal. See state/mastery.ts. */
export const MASTERY = {
  accuracyWeight: 0.4,
  recentWeight: 0.35,
  reviewWeight: 0.25,
  /** Answers needed before a topic can reach its full score. */
  fullConfidenceAnswers: 8,
  overduePenalty: 0.9,
  levels: { developing: 40, proficient: 70, mastered: 85 },
};

export const LEVEL_XP = (level: number) => 25 * (level - 1) * (level + 2);

export const QUEST_DEFS = {
  lesson: { target: 1, reward: 15 },
  correct: { target: 10, reward: 10 },
  experiment: { target: 1, reward: 20 },
  practice: { target: 1, reward: 10 },
  perfect: { target: 1, reward: 15 },
  mistakes: { target: 2, reward: 10 },
  solver: { target: 3, reward: 10 },
  review: { target: 1, reward: 15 },
} as const;

export const MONTHLY_DEFS = {
  lessons: { target: 12 },
  experiments: { target: 5 },
  reviews: { target: 10 },
} as const;

/** v1 daily goals were tuned for 10-XP lessons; v2 lessons earn 20, so goals scale with them. */
export const GOAL_MIGRATION: Record<number, number> = { 10: 20, 20: 40, 30: 60, 50: 100 };

/** Weekly challenges: three a week, the mixed challenge plus two picked from the others. */
export const WEEKLY_DEFS = {
  mixed: { target: 1, reward: 40 },
  correct: { target: 40, reward: 30 },
  experiments: { target: 3, reward: 30 },
  lessons: { target: 4, reward: 30 },
  accuracy: { target: 3, reward: 30 },
} as const;
/** A session counts towards the weekly accuracy challenge at this accuracy, with at least this many answers. */
export const WEEKLY_ACCURACY = { accuracy: 0.9, minAnswers: 5 };
export const WEEKLY_MIXED_PASS = 0.7;

/** Certificates and the assessments behind them. Change the pass mark here. */
export const CERTIFICATES = {
  passScore: 0.8,
  finalQuestions: 15,
  streakDays: [10, 30, 50, 100, 180, 365],
  problemsSolved: 100,
  experimentsCompleted: 10,
  projectsCompleted: 3,
  perfectWeek: { days: 7, accuracy: 0.9, minAnswersPerDay: 5 },
};

/** Minutes of study a day → XP goal. Shown together so the goal means something to a new student. */
export const GOAL_MINUTES: { minutes: number; xp: number }[] = [
  { minutes: 5, xp: 20 },
  { minutes: 10, xp: 40 },
  { minutes: 15, xp: 60 },
  { minutes: 20, xp: 80 },
];

/** Long-term learner stages. Requirements are checked against real progress (see selectors.learningStage). */
export const STAGES = [
  { id: 'foundation', title: 'Foundation Student', note: 'Learning the basic ideas.', lessons: 0, courses: 0, experiments: 0, solved: 0, challenges: 0, projects: 0, certificates: 0 },
  { id: 'explorer', title: 'Physics Explorer', note: 'Exploring different fields of physics.', lessons: 8, courses: 3, experiments: 2, solved: 0, challenges: 0, projects: 0, certificates: 0 },
  { id: 'solver', title: 'Problem Solver', note: 'Building real problem-solving skill.', lessons: 20, courses: 4, experiments: 4, solved: 25, challenges: 3, projects: 0, certificates: 0 },
  { id: 'engineer', title: 'Young Engineer', note: 'Applying physics to engineering problems.', lessons: 35, courses: 5, experiments: 6, solved: 40, challenges: 6, projects: 1, certificates: 0 },
  { id: 'researcher', title: 'Physics Researcher', note: 'Working across advanced and applied topics.', lessons: 55, courses: 7, experiments: 10, solved: 60, challenges: 12, projects: 3, certificates: 2 },
] as const;
