import type { ProgressState } from '../types';
import { labPassed } from '../state/selectors';
import { getCourse, courseLessons } from './curriculum';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** Returns [current, target] so we can show progress towards locked achievements. */
  progress: (s: ProgressState) => [number, number];
}

const completedCount = (s: ProgressState) => Object.values(s.lessons).filter((l) => l.completions > 0).length;

const courseDone = (courseId: string) => (s: ProgressState): [number, number] => {
  const course = getCourse(courseId)!;
  const lessons = courseLessons(course);
  return [lessons.filter((l) => (s.lessons[l.id]?.completions ?? 0) > 0).length, lessons.length];
};

const labDone = (s: ProgressState) => Object.values(s.experiments).filter(labPassed).length;
const activeDays = (s: ProgressState) => Object.values(s.activity).filter((d) => d.xp > 0).length;
const goalDays = (s: ProgressState) => Object.values(s.activity).filter((d) => d.goalMet).length;

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-lesson', title: 'First Steps', description: 'Complete your first lesson.', icon: 'Footprints', progress: (s) => [Math.min(completedCount(s), 1), 1] },
  { id: 'beginner', title: 'Physics Beginner', description: 'Complete 5 lessons.', icon: 'Sprout', progress: (s) => [Math.min(completedCount(s), 5), 5] },
  { id: 'curious', title: 'Curious Mind', description: 'Complete 15 lessons.', icon: 'Lightbulb', progress: (s) => [Math.min(completedCount(s), 15), 15] },
  { id: 'perfect', title: 'Perfect Score', description: 'Finish a lesson without a single mistake.', icon: 'Target', progress: (s) => [Math.min(s.perfectLessons, 1), 1] },
  { id: 'perfect-5', title: 'Flawless Five', description: 'Finish 5 lessons with perfect scores.', icon: 'Gem', progress: (s) => [Math.min(s.perfectLessons, 5), 5] },
  { id: 'streak-3', title: 'Warming Up', description: 'Reach a 3-day streak.', icon: 'Flame', progress: (s) => [Math.min(s.streak.longest, 3), 3] },
  { id: 'streak-7', title: '7-Day Streak', description: 'Learn 7 days in a row.', icon: 'Flame', progress: (s) => [Math.min(s.streak.longest, 7), 7] },
  { id: 'streak-30', title: 'Unstoppable', description: 'Keep a 30-day streak.', icon: 'Medal', progress: (s) => [Math.min(s.streak.longest, 30), 30] },
  { id: 'xp-500', title: 'Energy Store', description: 'Earn 500 XP in total.', icon: 'BatteryCharging', progress: (s) => [Math.min(s.xp, 500), 500] },
  { id: 'foundations', title: 'Foundations Laid', description: 'Complete Foundations of Physics.', icon: 'Ruler', progress: courseDone('foundations') },
  { id: 'mechanics', title: 'Mechanics Master', description: 'Complete every Mechanics lesson.', icon: 'Rocket', progress: courseDone('mechanics') },
  { id: 'statics', title: 'Balance Keeper', description: 'Complete the Statics course.', icon: 'Scale', progress: courseDone('statics') },
  { id: 'waves', title: 'Wave Rider', description: 'Complete Waves and Sound.', icon: 'Waves', progress: courseDone('waves') },
  { id: 'electricity', title: 'Circuit Builder', description: 'Complete the Electricity course.', icon: 'Zap', progress: courseDone('electricity') },
  { id: 'advanced', title: 'Beyond Newton', description: 'Complete Advanced Physics.', icon: 'Atom', progress: courseDone('advanced') },
  { id: 'sim-explorer', title: 'Simulation Explorer', description: 'Try 6 different laboratory simulations hands-on.', icon: 'FlaskConical', progress: (s) => [Math.min(Object.keys(s.simsExplored).length, 6), 6] },
  { id: 'practice-5', title: 'Practice Makes Perfect', description: 'Complete 5 practice sessions.', icon: 'Dumbbell', progress: (s) => [Math.min(s.practiceSessions, 5), 5] },
  { id: 'error-corrector', title: 'Error Corrector', description: 'Fix 10 past mistakes in practice.', icon: 'Wrench', progress: (s) => [Math.min(s.mistakesResolved, 10), 10] },
  { id: 'goal-5', title: 'Goal Getter', description: 'Hit your daily goal on 5 different days.', icon: 'CalendarCheck', progress: (s) => [Math.min(goalDays(s), 5), 5] },
  { id: 'first-experiment', title: 'First Experiment', description: 'Complete a full laboratory experiment.', icon: 'Microscope', progress: (s) => [Math.min(labDone(s), 1), 1] },
  { id: 'lab-researcher', title: 'Lab Researcher', description: 'Complete 6 different experiments.', icon: 'Microscope', progress: (s) => [Math.min(labDone(s), 6), 6] },
  { id: 'space-explorer', title: 'Space Explorer', description: 'Complete the Orbital Mechanics experiment.', icon: 'Orbit', progress: (s) => [labPassed(s.experiments.orbit) ? 1 : 0, 1] },
  { id: 'formula-explorer', title: 'Formula Explorer', description: 'Open 15 different formulas in the Formula Library.', icon: 'Sigma', progress: (s) => [Math.min(s.formulasViewed.length, 15), 15] },
  { id: 'graph-interpreter', title: 'Graph Interpreter', description: 'Answer 10 graph questions correctly.', icon: 'ChartLine', progress: (s) => [Math.min(s.counters.graphCorrect, 10), 10] },
  { id: 'consistent-scientist', title: 'Consistent Scientist', description: 'Learn on 14 different days.', icon: 'CalendarCheck', progress: (s) => [Math.min(activeDays(s), 14), 14] },
  { id: 'quest-10', title: 'Quest Seeker', description: 'Complete 10 daily quests.', icon: 'ScrollText', progress: (s) => [Math.min(s.questsCompleted, 10), 10] },
  { id: 'problem-solver', title: 'Problem Solver', description: 'Solve 10 problems in the Problem Solver.', icon: 'Calculator', progress: (s) => [Math.min(s.solver.solved, 10), 10] },
  { id: 'unit-champion', title: 'Unit Champion', description: 'Pass 3 unit challenges.', icon: 'Swords', progress: (s) => [Math.min(Object.values(s.units).filter((u) => u.challengeDone).length, 3), 3] },
  // v4: the practice league is gone; learners who were promoted there keep this achievement.
  { id: 'promoted', title: 'Moving Up', description: 'Learn in 4 different weeks.', icon: 'TrendingUp', progress: (s) => [Math.min(4, s.leagueHistory.some((h) => h.result === 'promoted') ? 4 : learningWeeks(s.activeDays)), 4] },
];

export const isUnlocked = (a: Achievement, s: ProgressState) => {
  const [cur, target] = a.progress(s);
  return cur >= target;
};

/** Distinct Monday-to-Sunday weeks among the days on which real learning happened. */
function learningWeeks(days: string[]) {
  const weeks = new Set<string>();
  for (const d of days) {
    const t = Date.parse(d + 'T12:00:00Z');
    if (!Number.isFinite(t)) continue;
    const day = (new Date(t).getUTCDay() + 6) % 7;
    weeks.add(new Date(t - day * 86_400_000).toISOString().slice(0, 10));
  }
  return weeks.size;
}
