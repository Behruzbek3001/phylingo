import type { ProgressState } from '../types';
import { labPassed } from './selectors';
import { COURSES, courseLessons, getCourse } from '../data/curriculum';
import { PROJECTS } from '../data/projects';
import { addDays, dayKey } from '../utils/date';
import { hashString } from '../utils/random';
import { CERTIFICATES } from './config';
import { OLYMPIAD, partPoints, problemPoints } from '../data/olympiad';

/**
 * Certificates are earned from stored facts only: dated activity, completed lessons, passed
 * assessments. Nothing here can be unlocked by opening a page.
 */
export type CertGroup = 'mastery' | 'experimental' | 'applied' | 'olympiad' | 'consistency';

export interface CertificateDef {
  id: string;
  /** v5: grouped by what the student demonstrated; each group has its own certificate design. */
  group: CertGroup;
  title: string;
  /** What the certificate says the student did. {n} is the number of days where relevant. */
  statement: string;
  /** The requirement, shown while the certificate is locked. */
  requirement: string;
  vars?: Record<string, string | number>;
  icon: string;
  /** [current, target] for the progress bar. */
  progress: (s: ProgressState, today: string) => [number, number];
  courseId?: string;
}

// ───────────────────────── streaks of real learning days ─────────────────────────

/** Lengths of every run of consecutive calendar days in a sorted list of dates. */
export function activeRuns(days: string[]): { start: string; end: string; length: number }[] {
  const sorted = [...new Set(days)].sort();
  const runs: { start: string; end: string; length: number }[] = [];
  for (const d of sorted) {
    const last = runs[runs.length - 1];
    if (last && addDays(last.end, 1) === d) {
      last.end = d;
      last.length++;
    } else runs.push({ start: d, end: d, length: 1 });
  }
  return runs;
}

/**
 * The longest run of consecutive days on which the student actually learned. A streak freeze
 * keeps the streak counter alive, but a frozen day is not a learning day, so it ends a run here.
 */
export const longestActiveRun = (s: ProgressState) => activeRuns(s.activeDays).reduce((a, r) => Math.max(a, r.length), 0);

/** The run that includes today or yesterday (0 if the last learning day is older). */
export function currentActiveRun(s: ProgressState, today = dayKey()): number {
  const runs = activeRuns(s.activeDays);
  const last = runs[runs.length - 1];
  return last && (last.end === today || last.end === addDays(today, -1)) ? last.length : 0;
}

/** Best run of `days` consecutive learning days whose combined accuracy reached the mark. Returns days achieved (0–days). */
export function perfectWeekProgress(s: ProgressState): number {
  const { days, accuracy, minAnswersPerDay } = CERTIFICATES.perfectWeek;
  let best = 0;
  for (const run of activeRuns(s.activeDays)) {
    const dates = Array.from({ length: run.length }, (_, i) => addDays(run.start, i));
    for (let i = 0; i < dates.length; i++) {
      // Grow a window of consecutive days from day i. Each day needs enough answers; the accuracy
      // rule applies to the window as a whole, so one weaker day can be made up for later.
      let correct = 0;
      let answered = 0;
      for (let j = i, n = 1; j < dates.length && n <= days; j++, n++) {
        const d = s.activity[dates[j]];
        if (!d || d.answered < minAnswersPerDay) break;
        correct += d.correct;
        answered += d.answered;
        if (correct / answered >= accuracy) best = Math.max(best, n);
      }
    }
  }
  return best;
}

// ───────────────────────── course certificates ─────────────────────────

export function courseRequirements(s: ProgressState, courseId: string) {
  const course = getCourse(courseId);
  if (!course) return { lessons: [0, 0], challenges: [0, 0], final: 0, passed: false, ready: false, done: false };
  const lessons = courseLessons(course);
  const lessonsDone = lessons.filter((l) => (s.lessons[l.id]?.completions ?? 0) > 0).length;
  const challengesDone = course.units.filter((u) => s.units[u.id]?.challengeDone).length;
  const final = s.courseFinals[courseId];
  const passed = !!final?.passedAt;
  const ready = lessonsDone === lessons.length;
  return {
    lessons: [lessonsDone, lessons.length] as [number, number],
    challenges: [challengesDone, course.units.length] as [number, number],
    final: final?.best ?? 0,
    passed,
    /** Every lesson done: the final assessment may be taken. */
    ready,
    done: ready && challengesDone === course.units.length && passed,
  };
}

const courseProgressPair = (courseId: string) => (s: ProgressState): [number, number] => {
  const r = courseRequirements(s, courseId);
  const total = r.lessons[1] + r.challenges[1] + 1;
  return [r.lessons[0] + r.challenges[0] + (r.passed ? 1 : 0), total];
};

const COURSE_CERT: Record<string, { title: string; icon: string }> = {
  foundations: { title: 'Physics Foundations', icon: 'Ruler' },
  mechanics: { title: 'Master of Mechanics', icon: 'Rocket' },
  statics: { title: 'Statics and Structures', icon: 'Scale' },
  waves: { title: 'Waves, Sound and Light', icon: 'Waves' },
  electricity: { title: 'Electricity and Magnetism', icon: 'Zap' },
  advanced: { title: 'Advanced Physics', icon: 'Atom' },
  aerospace: { title: 'Aerospace Explorer', icon: 'Plane' },
};

const STREAK_TITLES: Record<number, string> = { 10: 'Consistency Starter', 30: 'Dedicated Learner', 50: 'Physics Enthusiast', 100: 'Century Learner', 180: 'Dedicated Scholar', 365: 'Year of Learning' };

const projectsDone = (s: ProgressState) => PROJECTS.filter((p) => s.projects[p.id]?.completedAt).length;
const labsDone = (s: ProgressState) => Object.values(s.experiments).filter(labPassed).length;

export const CERTIFICATE_DEFS: CertificateDef[] = [
  ...CERTIFICATES.streakDays.map<CertificateDef>((n) => ({
    id: `streak-${n}`,
    group: 'consistency',
    title: STREAK_TITLES[n],
    statement: 'for learning physics on {n} consecutive days',
    requirement: 'Learn on {n} consecutive days. Days covered by a streak freeze do not count.',
    vars: { n },
    icon: 'Flame',
    progress: (s) => [Math.min(longestActiveRun(s), n), n],
  })),
  ...COURSES.map<CertificateDef>((c) => ({
    id: `course-${c.id}`,
    group: 'mastery',
    title: COURSE_CERT[c.id]?.title ?? c.title,
    statement: 'for completing the course “{course}” and passing its final assessment',
    requirement: 'Complete every lesson and unit challenge of “{course}”, then pass the final assessment with {p}% or more.',
    vars: { course: c.title, p: Math.round(CERTIFICATES.passScore * 100) },
    icon: COURSE_CERT[c.id]?.icon ?? c.icon,
    progress: courseProgressPair(c.id),
    courseId: c.id,
  })),
  {
    id: 'problem-solver',
    group: 'applied',
    title: 'Problem Solver',
    statement: 'for solving {n} physics problems correctly',
    requirement: 'Solve {n} problems correctly in the Problem Solver.',
    vars: { n: CERTIFICATES.problemsSolved },
    icon: 'Calculator',
    progress: (s) => [Math.min(s.solver.solved, CERTIFICATES.problemsSolved), CERTIFICATES.problemsSolved],
  },
  {
    id: 'simulation-explorer',
    group: 'experimental',
    title: 'Simulation Explorer',
    statement: 'for completing {n} laboratory experiments',
    requirement: 'Complete {n} different laboratory experiments, from hypothesis to assessment.',
    vars: { n: CERTIFICATES.experimentsCompleted },
    icon: 'FlaskConical',
    progress: (s) => [Math.min(labsDone(s), CERTIFICATES.experimentsCompleted), CERTIFICATES.experimentsCompleted],
  },
  {
    id: 'perfect-week',
    group: 'applied',
    title: 'Perfect Week',
    statement: 'for {n} consecutive learning days with at least {p}% accuracy',
    requirement: 'Learn on {n} consecutive days, answering at least {m} questions a day, with {p}% accuracy or better over the whole week.',
    vars: { n: CERTIFICATES.perfectWeek.days, p: Math.round(CERTIFICATES.perfectWeek.accuracy * 100), m: CERTIFICATES.perfectWeek.minAnswersPerDay },
    icon: 'CalendarCheck',
    progress: (s) => [perfectWeekProgress(s), CERTIFICATES.perfectWeek.days],
  },
  {
    id: 'young-engineer',
    group: 'experimental',
    title: 'Young Engineer',
    statement: 'for completing {n} engineering projects',
    requirement: 'Complete {n} engineering projects, including their final assessments.',
    vars: { n: CERTIFICATES.projectsCompleted },
    icon: 'Wrench',
    progress: (s) => [Math.min(projectsDone(s), CERTIFICATES.projectsCompleted), CERTIFICATES.projectsCompleted],
  },
  // ── Olympiad Prep (v5): PhyLingo achievements for specific demonstrated skills ──
  {
    id: 'oly-foundations',
    group: 'olympiad',
    title: 'Olympiad Foundations',
    statement: 'for earning at least {p}% of the marks on every Foundations problem in PhyLingo Olympiad Prep',
    requirement: 'Earn at least {p}% of the marks on each of the {n} Foundations problems.',
    vars: { p: 70, n: OLYMPIAD.filter((p) => p.stage === 1).length },
    icon: 'GraduationCap',
    progress: (s) => {
      const ps = OLYMPIAD.filter((p) => p.stage === 1);
      return [ps.filter((p) => olyEarned(s, p) >= 0.7 * problemPoints(p)).length, ps.length];
    },
  },
  {
    id: 'oly-experimentalist',
    group: 'olympiad',
    title: 'Olympiad Experimentalist',
    statement: 'for analysing real pendulum data: choosing the graph, estimating g with its uncertainty and finding a systematic timing error',
    requirement: 'Earn at least {m} of the {t} marks on the pendulum experiment, including the residual analysis.',
    vars: { m: 12, t: 15 },
    icon: 'FlaskConical',
    progress: (s) => {
      const p = OLYMPIAD.find((x) => x.id === 'oly-pendulum-lab')!;
      return [Math.min(olyEarned(s, p), 12), 12];
    },
  },
  {
    id: 'oly-challenger',
    group: 'olympiad',
    title: 'IPhO-style Challenger',
    statement: 'for earning at least {p}% of the marks on {n} IPhO-style challenge problems',
    requirement: 'Earn at least {p}% of the marks on {n} different IPhO-style challenges.',
    vars: { p: 60, n: 3 },
    icon: 'Trophy',
    progress: (s) => [Math.min(OLYMPIAD.filter((p) => p.stage === 3 && olyEarned(s, p) >= 0.6 * problemPoints(p)).length, 3), 3],
  },
];

/**
 * Marks earned on an Olympiad problem: a part checked correct without looking at the solution earns
 * its full marks; otherwise the criteria the student ticked against the marking scheme count.
 */
export function olyEarned(s: ProgressState, p: (typeof OLYMPIAD)[number]): number {
  const a = s.olympiad?.attempts[p.id]?.parts ?? {};
  return p.parts.reduce((sum, part) => {
    const x = a[part.id];
    if (!x) return sum;
    if ((part.answer || part.choice) && x.correct && !x.revealed && x.self.length === 0) return sum + partPoints(part);
    return sum + x.self.reduce((m, i) => m + (part.marks[i]?.points ?? 0), 0);
  }, 0);
}

export const getCertificate = (id: string) => CERTIFICATE_DEFS.find((c) => c.id === id);

export function isEarned(def: CertificateDef, s: ProgressState, today = dayKey()): boolean {
  if (def.courseId) return courseRequirements(s, def.courseId).done;
  const [cur, target] = def.progress(s, today);
  return cur >= target;
}

/** A record number made on this device from facts about the award. Not an online verification code. */
export function certificateSerial(s: ProgressState, id: string, issuedAt: string): string {
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let h = hashString(`${s.profile.joinedAt}|${id}|${issuedAt}|${s.xp}|${s.xpLog.length}`) >>> 0;
  let out = '';
  for (let i = 0; i < 8; i++) {
    out += alphabet[h % alphabet.length];
    // Keep h an unsigned 32-bit number: a negative value would index outside the alphabet.
    h = (Math.floor(h / alphabet.length) ^ hashString(out + id)) >>> 0;
  }
  return `PL-${issuedAt.slice(0, 4)}-${out.slice(0, 4)}-${out.slice(4)}`;
}
