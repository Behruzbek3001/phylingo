import { CircleCheck, Flame, Target } from 'lucide-react';
import { actions, useProgress } from '../state/store';
import { todayActivity } from '../state/selectors';
import { streakLessonDoneToday } from '../state/daily';
import { GOAL_MINUTES } from '../state/config';
import { useT } from '../i18n';

/**
 * v7: the two daily numbers, never mixed up.
 *   Streak requirement — one finished curriculum lesson a day (the same on every plan). Only this
 *   keeps the streak.
 *   Study target (optional) — the XP the learner chose in onboarding (about 5 / 10 / 15 / 20
 *   minutes). Nice to reach, never required.
 */
export function useDailyTargets() {
  const s = useProgress();
  const today = todayActivity(s);
  const lessonDone = streakLessonDoneToday(s);
  const target = s.settings.dailyGoal;
  return { lessonDone, xp: today.xp, target, targetMet: today.xp >= target };
}

/** A compact two-line summary (Profile). */
export function DailyTargetsSummary() {
  const t = useT();
  const d = useDailyTargets();
  return (
    <div className="daily-targets" data-daily-targets>
      <span className={`badge ${d.lessonDone ? 'success' : 'primary'}`}>
        {d.lessonDone ? <CircleCheck size={13} /> : <Flame size={13} />} {t('Streak requirement: at least one lesson a day')}
      </span>
      <span className="badge">
        <Target size={13} /> {t('Study target (optional): {xp} of {target} XP today', { xp: d.xp, target: d.target })}
      </span>
    </div>
  );
}

/** Settings: explains both and lets the learner change the optional study target. */
export function DailyTargetsSettings() {
  const t = useT();
  const s = useProgress();
  return (
    <section className="card stack" id="daily-targets" data-settings="daily-targets">
      <h3>{t('Daily targets')}</h3>
      <p className="small">
        <strong>{t('Streak requirement')}:</strong> {t('one finished curriculum lesson a day, on every plan. Only this keeps your streak.')}
      </p>
      <div className="stack-sm">
        <span className="small">
          <strong>{t('Study target (optional)')}:</strong> {t('extra practice you would like to reach each day, counted in XP. Missing it never breaks your streak.')}
        </span>
        <div className="goal-grid" role="radiogroup" aria-label={t('Study target (optional)')}>
          {GOAL_MINUTES.map((g) => (
            <button key={g.xp} role="radio" aria-checked={s.settings.dailyGoal === g.xp} className={`goal-option ${s.settings.dailyGoal === g.xp ? 'active' : ''}`} onClick={() => actions.updateSettings({ dailyGoal: g.xp })}>
              <strong>{t('{n} minutes', { n: g.minutes })}</strong>
              <span className="tiny faint">{t('About {xp} XP a day', { xp: g.xp })}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
