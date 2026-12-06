import { Link } from 'react-router-dom';
import { CalendarCheck, Check, ChevronRight, ScrollText } from 'lucide-react';
import { useProgress } from '../state/store';
import { thisWeekDays, recommendations, todayActivity } from '../state/selectors';
import { ACHIEVEMENTS } from '../data/achievements';
import { Ring } from './Ring';
import { Icon } from './Icon';
import { WEEKDAY_SHORT, parseDayKey } from '../utils/date';
import { useT } from '../i18n';
import type { MonthlyKind, QuestKind } from '../types';
import { XP } from '../state/config';

export const QUEST_TEXT: Record<QuestKind, { title: string; icon: string; to: string }> = {
  lesson: { title: 'Complete a lesson', icon: 'BookOpen', to: '/' },
  correct: { title: 'Answer {n} questions correctly', icon: 'Target', to: '/practice' },
  experiment: { title: 'Complete a laboratory experiment', icon: 'FlaskConical', to: '/lab' },
  practice: { title: 'Finish a practice session', icon: 'Dumbbell', to: '/practice' },
  perfect: { title: 'Finish a lesson or practice with no mistakes', icon: 'Gem', to: '/' },
  mistakes: { title: 'Fix {n} past mistakes', icon: 'RotateCcw', to: '/practice/session?mode=mistakes' },
  solver: { title: 'Solve {n} problems in the Problem Solver', icon: 'Calculator', to: '/solver' },
  review: { title: 'Complete a scheduled review', icon: 'CalendarClock', to: '/practice/session?mode=review' },
};

export const MONTHLY_TEXT: Record<MonthlyKind, string> = {
  lessons: 'Complete {n} lessons this month to earn {xp} XP.',
  experiments: 'Complete {n} laboratory experiments this month to earn {xp} XP.',
  reviews: 'Complete {n} practice or review sessions this month to earn {xp} XP.',
};
const MONTHLY_UNIT: Record<MonthlyKind, string> = { lessons: '{done} / {n} lessons', experiments: '{done} / {n} experiments', reviews: '{done} / {n} sessions' };

export function DailyGoalCard() {
  const s = useProgress();
  const t = useT();
  const today = todayActivity(s);
  const goal = s.settings.dailyGoal;
  const week = thisWeekDays(s);
  const max = Math.max(goal, ...week.map((d) => d.xp));
  const left = Math.max(0, goal - today.xp);
  return (
    <div className="card">
      <div className="card-header">
        <h3>{t('Study target (optional)')}</h3>
        <Link to="/settings" className="card-link">
          {t('Edit')}
        </Link>
      </div>
      <div className="row" style={{ gap: 18 }}>
        <Ring value={today.xp / goal}>
          <strong style={{ fontSize: '1.15rem' }}>{Math.min(today.xp, 999)}</strong>
          <span className="tiny faint">/ {goal} XP</span>
        </Ring>
        <div className="stack-sm" style={{ flex: 1 }}>
          <strong>{left === 0 ? t('Goal complete!') : t('{n} XP to go', { n: left })}</strong>
          <span className="small muted">{left === 0 ? t('Bonus XP earned. Anything extra is a head start.') : t('A new lesson earns 20–35 XP.')}</span>
        </div>
      </div>
      <div className="week-bars" role="img" aria-label={t('XP earned on each of the last 7 days')}>
        {week.map((d) => {
          const dow = (parseDayKey(d.key).getDay() + 6) % 7;
          return (
            <div key={d.key} className="week-bar">
              <div className="week-bar-track">
                <div style={{ height: `${(d.xp / max) * 100}%`, background: d.xp >= goal ? 'var(--xp)' : 'var(--primary)' }} title={`${d.xp} XP`} />
                <div className="goal-line" style={{ bottom: `${(goal / max) * 100}%` }} />
              </div>
              <span className="tiny faint">{t(WEEKDAY_SHORT[dow])[0]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function QuestsCard() {
  const s = useProgress();
  const t = useT();
  const done = s.quests.items.filter((q) => q.done).length;
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="row" style={{ gap: 8 }}>
          <ScrollText size={18} /> {t('Daily quests')}
        </h3>
        <span className="small faint">{t('{done} of {total} · resets at midnight', { done, total: s.quests.items.length })}</span>
      </div>
      <div className="stack">
        {s.quests.items.map((q) => {
          const meta = QUEST_TEXT[q.kind];
          return (
            <Link key={q.kind} to={meta.to} className={`quest ${q.done ? 'done' : ''}`}>
              <span className="rec-icon">{q.done ? <Check size={18} strokeWidth={3} /> : <Icon name={meta.icon} size={18} />}</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                  <span className="small" style={{ fontWeight: 700 }}>
                    {t(meta.title, { n: q.target })}
                  </span>
                  <span className="badge xp">+{q.reward} XP</span>
                </span>
                <span className="row" style={{ gap: 8, marginTop: 5 }}>
                  <span className="progress xp" style={{ flex: 1, height: 6 }}>
                    <span style={{ display: 'block', height: '100%', borderRadius: 'inherit', background: 'var(--xp)', width: `${(q.progress / q.target) * 100}%` }} />
                  </span>
                  <span className="tiny faint">
                    {q.progress}/{q.target}
                  </span>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function MonthlyCard() {
  const s = useProgress();
  const t = useT();
  const m = s.monthly;
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="row" style={{ gap: 8 }}>
          <CalendarCheck size={18} /> {t('Monthly challenge')}
        </h3>
        {m.done ? <span className="badge success">{t('Completed')}</span> : <span className="badge xp">+{XP.monthlyChallenge} XP</span>}
      </div>
      <p className="small" style={{ fontWeight: 600 }}>
        {t(MONTHLY_TEXT[m.kind], { n: m.target, xp: XP.monthlyChallenge })}
      </p>
      <div className="row" style={{ gap: 10, marginTop: 8 }}>
        <div className="progress" style={{ flex: 1 }} role="progressbar" aria-valuemin={0} aria-valuemax={m.target} aria-valuenow={m.progress}>
          <div style={{ width: `${(m.progress / m.target) * 100}%` }} />
        </div>
        <span className="small faint">{t(MONTHLY_UNIT[m.kind], { done: m.progress, n: m.target })}</span>
      </div>
    </div>
  );
}

export function RecommendationsCard({ max = 4 }: { max?: number }) {
  const s = useProgress();
  const t = useT();
  const recs = recommendations(s, max);
  if (!recs.length) return null;
  return (
    <div className="card">
      <div className="card-header">
        <h3>{t('Recommended for you')}</h3>
      </div>
      <div className="stack-sm">
        {recs.map((r) => (
          <Link key={r.to + r.title} to={r.to} className="rec-item">
            <span className={`rec-icon rec-${r.kind}`}>
              <Icon name={r.icon} size={18} />
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ fontWeight: 700, display: 'block' }}>{t(r.title, { ...r.vars, topic: t(String(r.vars?.topic ?? '')) })}</span>
              <span className="small muted">{t(r.reason, { ...r.vars, course: t(String(r.vars?.course ?? '')) })}</span>
            </span>
            <ChevronRight size={16} className="faint" />
          </Link>
        ))}
      </div>
      <p className="tiny faint" style={{ marginTop: 10 }}>
        {t('Based on your own answers, mistakes and review dates.')}
      </p>
    </div>
  );
}

export function NextAchievementsCard() {
  const s = useProgress();
  const t = useT();
  const next = ACHIEVEMENTS.filter((a) => !s.achievements[a.id])
    .map((a) => ({ a, p: a.progress(s) }))
    .sort((x, y) => y.p[0] / y.p[1] - x.p[0] / x.p[1])
    .slice(0, 3);
  return (
    <div className="card">
      <div className="card-header">
        <h3>{t('Close to unlocking')}</h3>
        <Link to="/profile#achievements" className="card-link">
          {t('View all')}
        </Link>
      </div>
      <div className="stack">
        {next.map(({ a, p }) => (
          <div key={a.id} className="row" title={t(a.description)}>
            <span className="stat-icon" style={{ background: 'var(--mastered-soft)', color: 'var(--mastered)', width: 38, height: 38 }}>
              <Icon name={a.icon} size={18} />
            </span>
            <div style={{ flex: 1 }}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700 }} className="small">
                  {t(a.title)}
                </span>
                <span className="tiny faint">
                  {p[0]}/{p[1]}
                </span>
              </div>
              <div className="progress xp" style={{ height: 6, marginTop: 4 }}>
                <div style={{ width: `${(p[0] / p[1]) * 100}%` }} />
              </div>
            </div>
          </div>
        ))}
        {!next.length && <p className="small muted">{t('You have unlocked every achievement. Incredible!')}</p>}
      </div>
    </div>
  );
}
