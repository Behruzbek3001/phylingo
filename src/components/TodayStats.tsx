import { CircleCheck, Flame } from 'lucide-react';
import { useDailyTargets } from './DailyTargets';
import { useProgress } from '../state/store';
import { streakInfo } from '../state/selectors';
import { useT } from '../i18n';

/**
 * v10: today's figures (streak requirement, optional study target, personal streak). They used to sit
 * on Home; Home is now the path, so they live on the profile.
 */
export function TodayStats() {
  const t = useT();
  const s = useProgress();
  const d = useDailyTargets();
  const streak = streakInfo(s);
  return (
    <dl className="today-stats" data-today-stats>
      <div className={d.lessonDone ? 'done' : ''}>
        <dt>{t('Streak requirement')}</dt>
        <dd>{d.lessonDone ? <><CircleCheck size={16} /> {t('1 of 1 level')}</> : t('0 of 1 level')}</dd>
      </div>
      <div className={d.targetMet ? 'done' : ''}>
        <dt>{t('Study target (optional)')}</dt>
        <dd>{t('{xp} of {target} XP', { xp: d.xp, target: d.target })}</dd>
      </div>
      <div>
        <dt>{t('Personal streak')}</dt>
        <dd>
          <Flame size={16} fill={streak.activeToday ? 'currentColor' : 'none'} /> {t(streak.current === 1 ? '{n} day' : '{n} days', { n: streak.current })}
        </dd>
      </div>
    </dl>
  );
}
