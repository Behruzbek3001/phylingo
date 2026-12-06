import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Heart, Snowflake, Zap } from 'lucide-react';
import { Infinity as InfinityIcon } from 'lucide-react';
import { actions, useProgress } from '../state/store';
import { heartsInfo, lastNDays, streakInfo } from '../state/selectors';
import { maxFreezes, spendableXp } from '../state/engine';
import { Modal } from './Modal';
import { useNow } from '../utils/hooks';
import { WEEKDAY_SHORT, parseDayKey } from '../utils/date';
import { useT } from '../i18n';
import { STREAK } from '../state/config';
import { dailyLesson } from '../state/daily';
import { resetTime } from '../utils/date';

export function StatsBar() {
  const s = useProgress();
  const t = useT();
  const now = useNow(15_000);
  const [open, setOpen] = useState<'streak' | 'hearts' | null>(null);
  const streak = streakInfo(s);
  const hearts = heartsInfo(s, now);
  return (
    <>
      <button className={`stat-pill streak ${streak.activeToday ? '' : 'cold'}`} onClick={() => setOpen('streak')} aria-label={t('{n}-day streak', { n: streak.current })}>
        <Flame size={20} fill={streak.activeToday ? 'currentColor' : 'none'} /> {streak.current}
      </button>
      <Link className="stat-pill xp" to="/progress" aria-label={t('{n} total XP', { n: s.xp })}>
        <Zap size={20} fill="currentColor" /> {s.xp}
      </Link>
      <button className="stat-pill hearts" onClick={() => setOpen('hearts')} aria-label={hearts.unlimited ? t('Unlimited hearts') : t('{n} hearts', { n: hearts.current })}>
        <Heart size={20} fill="currentColor" /> {hearts.unlimited ? <InfinityIcon size={18} aria-label={t('Unlimited')} /> : hearts.current}
      </button>
      {open === 'streak' && <StreakModal onClose={() => setOpen(null)} />}
      {open === 'hearts' && <HeartsModal onClose={() => setOpen(null)} msToNext={hearts.msToNext} />}
    </>
  );
}

function StreakModal({ onClose }: { onClose: () => void }) {
  const s = useProgress();
  const t = useT();
  const streak = streakInfo(s);
  const week = lastNDays(s, 7);
  return (
    <Modal onClose={onClose} label={t('Streak')}>
      <div className="stack" style={{ textAlign: 'center' }}>
        <Flame size={56} color="var(--streak)" fill={streak.activeToday ? 'var(--streak)' : 'none'} style={{ margin: '0 auto' }} />
        <h2>{t('{n}-day streak', { n: streak.current })}</h2>
        <p className="muted">
          {streak.activeToday ? t('You learned today: your streak is safe. Keep going, or come back tomorrow before {time}.', { time: resetTime(dailyLesson(s).nextDayAt) }) : streak.atRisk ? t('Finish today’s curriculum lesson to keep your streak. It resets at {time}.', { time: resetTime(dailyLesson(s).nextDayAt) }) : t('Finish today’s curriculum lesson to start a streak.')}
          <br />
          <span className="small faint">{t('Practice, labs and battles are always open but do not add streak days.')}</span>
        </p>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          {week.map((d) => {
            const active = d.xp > 0;
            const frozen = s.freezeUsedDates.includes(d.key);
            const dow = (parseDayKey(d.key).getDay() + 6) % 7;
            return (
              <div key={d.key} className="stack-sm" style={{ alignItems: 'center', gap: 4 }}>
                <span className="tiny faint">{t(WEEKDAY_SHORT[dow])}</span>
                <span style={{ width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center', background: active ? 'var(--streak)' : frozen ? 'var(--info-soft)' : 'var(--surface-2)', color: active ? '#fff' : frozen ? 'var(--info)' : 'var(--text-3)' }}>
                  {frozen && !active ? <Snowflake size={16} /> : <Flame size={16} />}
                </span>
              </div>
            );
          })}
        </div>
        <div className="viz-note" style={{ textAlign: 'left' }}>
          <strong>
            <Snowflake size={14} style={{ verticalAlign: -2 }} /> {t('Streak freezes: {n} of {max}', { n: streak.freezes, max: maxFreezes(s) })}
          </strong>
          <div className="small">{t('You earn one every {n} days of streak. A freeze is used automatically if you miss a day.', { n: STREAK.freezeEveryDays })}</div>
          <BuyFreeze />
        </div>
        <p className="small faint">{t('Longest streak: {n} days. Opening the app does not count — only completed learning does.', { n: s.streak.longest })}</p>
        <button className="btn btn-primary" onClick={onClose}>
          {t('Got it')}
        </button>
      </div>
    </Modal>
  );
}

function HeartsModal({ onClose, msToNext }: { onClose: () => void; msToNext: number }) {
  const s = useProgress();
  const t = useT();
  const h = heartsInfo(s);
  const mins = Math.ceil(msToNext / 60_000);
  return (
    <Modal onClose={onClose} label={t('Hearts')}>
      <div className="stack" style={{ textAlign: 'center' }}>
        <div className="row" style={{ justifyContent: 'center', gap: 6 }}>
          {Array.from({ length: h.max }, (_, i) => (
            <Heart key={i} size={32} color="var(--heart)" fill={i < h.current ? 'var(--heart)' : 'none'} />
          ))}
        </div>
        <h2>{h.unlimited ? t('Unlimited hearts') : h.full ? t('Hearts full') : t('{n} of {max} hearts', { n: h.current, max: h.max })}</h2>
        <p className="muted">
          {h.unlimited
            ? t('Your plan includes unlimited hearts: mistakes never stop a lesson.')
            : t('You have up to {max} hearts. A wrong answer in a lesson costs one — only once per answer. One heart comes back every {h} hours, and finishing a practice session gives one back straight away.', { max: h.max, h: 4 })}
        </p>
        {!h.full && (
          <p style={{ fontWeight: 700, margin: 0 }} data-next-heart>
            {t('Next heart at {time} (in {n} min).', { time: resetTime(Date.now() + msToNext), n: mins })}
          </p>
        )}
        <p className="small faint">{t('Practice, reviews, unit challenges and experiments never cost hearts, and practice stays open at zero hearts. Your place in a lesson is always kept.')}</p>
        {!h.full && (
          <Link to="/practice" className="btn btn-primary" onClick={onClose}>
            {t('Practice to earn a heart')}
          </Link>
        )}
        <button className="btn btn-ghost" onClick={onClose}>
          {t('Close')}
        </button>
      </div>
    </Modal>
  );
}

/** v8: a streak freeze for XP (Duolingo-style shop item, paid in XP instead of gems). */
function BuyFreeze() {
  const s = useProgress();
  const t = useT();
  const [msg, setMsg] = useState('');
  const full = s.streakFreezes >= maxFreezes(s);
  const can = spendableXp(s) >= STREAK.freezeCostXp;
  return (
    <div className="row-wrap" style={{ gap: 8, marginTop: 8, alignItems: 'center' }} data-buy-freeze>
      <button
        className="btn btn-secondary btn-sm"
        disabled={full || !can}
        onClick={() => {
          const r = actions.buyStreakFreeze();
          setMsg(r.ok ? t('Streak freeze added.') : '');
        }}
      >
        <Snowflake size={14} /> {t('Buy a freeze for {n} XP', { n: STREAK.freezeCostXp })}
      </button>
      <span className="tiny muted">
        {full ? t('You hold the most your plan allows.') : t('Spendable XP: {n}', { n: spendableXp(s) })}
      </span>
      {msg && <span className="tiny" role="status">{msg}</span>}
    </div>
  );
}
