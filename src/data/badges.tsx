import type { ProgressState } from '../types';
import { useT } from '../i18n';

/**
 * v8 badges, shown next to a student's name. Founder (and Team) are granted by the server only;
 * every other badge is earned by playing and its rule is shown to everyone.
 */
export interface BadgeDef {
  id: string;
  name: string;
  rule: string;
  icon: string;
  color: string;
  granted?: boolean;
}

export const BADGES: BadgeDef[] = [
  { id: 'founder', name: 'Founder', rule: 'Created PhyLingo.', icon: '👑', color: '#b45309', granted: true },
  { id: 'team', name: 'PhyLingo team', rule: 'Works on PhyLingo.', icon: '🛠️', color: '#0f766e', granted: true },
  { id: 'first-lesson', name: 'First step', rule: 'Finish your first lesson.', icon: '🚀', color: '#2563eb' },
  { id: 'lessons-25', name: 'Steady learner', rule: 'Finish 25 lessons.', icon: '📘', color: '#4f46e5' },
  { id: 'lessons-100', name: 'Centurion', rule: 'Finish 100 lessons.', icon: '🏛️', color: '#7c3aed' },
  { id: 'streak-7', name: 'Week of fire', rule: 'Reach a 7-day streak.', icon: '🔥', color: '#ea580c' },
  { id: 'streak-30', name: 'Month of fire', rule: 'Reach a 30-day streak.', icon: '☄️', color: '#dc2626' },
  { id: 'streak-100', name: 'Unstoppable', rule: 'Reach a 100-day streak.', icon: '🌋', color: '#9f1239' },
  { id: 'perfect-10', name: 'Sharpshooter', rule: 'Finish 10 lessons with no mistakes.', icon: '🎯', color: '#0891b2' },
  { id: 'lab-10', name: 'Lab explorer', rule: 'Explore 10 laboratory experiments.', icon: '🧪', color: '#16a34a' },
  { id: 'course-master', name: 'Course master', rule: 'Earn a course certificate.', icon: '🎓', color: '#ca8a04' },
  { id: 'xp-5000', name: 'Physicist', rule: 'Earn 5000 XP.', icon: '⚛️', color: '#0369a1' },
];
export const badgeDef = (id: string) => BADGES.find((b) => b.id === id);

/** Badges earned by playing (never Founder or Team). */
export function earnedBadges(s: ProgressState): string[] {
  const done = Object.values(s.lessons).filter((l) => (l.completions ?? 0) > 0).length;
  const streak = Math.max(s.streak.longest ?? 0, s.streak.current ?? 0);
  const out: string[] = [];
  if (done >= 1) out.push('first-lesson');
  if (done >= 25) out.push('lessons-25');
  if (done >= 100) out.push('lessons-100');
  if (streak >= 7) out.push('streak-7');
  if (streak >= 30) out.push('streak-30');
  if (streak >= 100) out.push('streak-100');
  if ((s.perfectLessons ?? 0) >= 10) out.push('perfect-10');
  if (Object.keys(s.simsExplored ?? {}).length >= 10) out.push('lab-10');
  if (Object.keys(s.certificates ?? {}).some((k) => k.startsWith('course-'))) out.push('course-master');
  if ((s.xp ?? 0) >= 5000) out.push('xp-5000');
  return out;
}

/** A row of badge chips. `compact` shows only the icons (beside a name in a list). */
export function BadgeRow({ ids, compact = false }: { ids: string[] | undefined; compact?: boolean }) {
  const t = useT();
  const defs = [...new Set(ids ?? [])].map(badgeDef).filter((b): b is BadgeDef => !!b);
  if (!defs.length) return null;
  return (
    <span className={`badge-row ${compact ? 'compact' : ''}`} data-badges={defs.map((b) => b.id).join(' ')}>
      {defs.map((b) => (
        <span key={b.id} className={`user-badge ${b.granted ? 'granted' : ''}`} style={{ ['--badge' as string]: b.color }} title={`${t(b.name)}: ${t(b.rule)}`}>
          <span aria-hidden="true">{b.icon}</span>
          {compact ? <span className="sr-only">{t(b.name)}</span> : <span>{t(b.name)}</span>}
        </span>
      ))}
    </span>
  );
}
