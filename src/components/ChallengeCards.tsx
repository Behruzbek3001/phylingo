import { useMemo } from 'react';
import { buildDailyChallenge } from '../lesson/practice';
import { Link } from 'react-router-dom';
import { Award, Check, ChevronRight, FlaskConical, Layers, Swords, Target, Zap, BookOpen, CalendarCheck } from 'lucide-react';
import type { WeeklyKind } from '../types';
import { useProgress } from '../state/store';
import { XP } from '../state/config';
import { CERTIFICATE_DEFS } from '../state/certificates';
import { dayKey, timeUntilWeekEnd } from '../utils/date';
import { learningStage } from '../state/selectors';
import { Piko } from './Piko';
import { useT } from '../i18n';

export const WEEKLY_TEXT: Record<WeeklyKind, { title: string; icon: typeof Zap; to: string }> = {
  mixed: { title: 'Pass the weekly mixed challenge', icon: Layers, to: '/challenge/weekly' },
  correct: { title: 'Answer {n} [[question|questions]] correctly', icon: Target, to: '/practice' },
  experiments: { title: 'Complete {n} [[experiment|experiments]]', icon: FlaskConical, to: '/lab' },
  lessons: { title: 'Finish {n} [[lesson|lessons]]', icon: BookOpen, to: '/' },
  accuracy: { title: 'Score 90% or more in {n} [[session|sessions]]', icon: Check, to: '/practice' },
};

/** Today's challenge: the same questions all day; the count comes from the built challenge. */
export function DailyChallengeCard({ compact }: { compact?: boolean }) {
  const t = useT();
  const s = useProgress();
  const today = dayKey();
  const done = s.dailyChallenge.date === today && s.dailyChallenge.done;
  const count = useMemo(() => buildDailyChallenge(s, today).length, [s.lessons, today]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="card stack-sm" data-daily={done ? 'done' : 'open'}>
      <div className="row" style={{ gap: 12 }}>
        <Piko mood={done ? 'happy' : 'excited'} size={compact ? 52 : 64} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="eyebrow row" style={{ gap: 6 }}>
            <CalendarCheck size={13} /> {t('Daily challenge')}
          </div>
          {done ? (
            <>
              <strong>{t('Done for today!')}</strong>
              <p className="small muted">{t('You scored {c} of {n}. A new challenge arrives tomorrow.', { c: s.dailyChallenge.correct, n: s.dailyChallenge.total })}</p>
            </>
          ) : (
            <>
              <strong>{t('{n} [[question|questions]] picked for you today', { n: count })}</strong>
              <p className="small muted">{t('From lessons you have finished: a concept, a calculation, a graph and an applied question. +{n} XP.', { n: XP.dailyChallenge })}</p>
            </>
          )}
        </div>
      </div>
      {!done && (
        <Link className="btn btn-primary btn-sm" to="/challenge/daily" style={{ alignSelf: 'flex-end' }}>
          {t('Start')} <ChevronRight size={16} />
        </Link>
      )}
      {s.dailyChallengesDone > 0 && <span className="tiny faint">{t('Daily challenges completed: {n}', { n: s.dailyChallengesDone })}</span>}
    </div>
  );
}

/** This week's challenges; they reset on Monday. */
export function WeeklyChallengesCard() {
  const t = useT();
  const s = useProgress();
  return (
    <div className="card stack-sm" data-weekly>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h3>{t(s.weekly.items.length === 1 ? 'Weekly goal' : 'Weekly goals')}</h3>
        <span className="tiny muted">{t('Ends in {time}', { time: timeUntilWeekEnd() })}</span>
      </div>
      <div className="stack">
        {s.weekly.items.map((w) => {
          const meta = WEEKLY_TEXT[w.kind];
          const I = meta.icon;
          return (
            <Link key={w.kind} to={meta.to} className={`quest ${w.done ? 'done' : ''}`} data-weekly-kind={w.kind}>
              <span className="rec-icon">{w.done ? <Check size={18} strokeWidth={3} /> : <I size={18} />}</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                  <span className="small" style={{ fontWeight: 700 }}>
                    {t(meta.title, { n: w.target })}
                  </span>
                  <span className="badge xp">+{w.reward} XP</span>
                </span>
                <span className="row" style={{ gap: 8, marginTop: 5 }}>
                  <span className="progress xp" style={{ flex: 1, height: 6 }}>
                    <span style={{ display: 'block', height: '100%', borderRadius: 'inherit', background: 'var(--xp)', width: `${Math.min(1, w.progress / w.target) * 100}%` }} />
                  </span>
                  <span className="tiny faint">
                    {Math.min(w.progress, w.target)}/{w.target}
                  </span>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
      <span className="tiny faint">{t('Weekly goals completed: {n}', { n: s.weeklyCompleted })}</span>
    </div>
  );
}

export function BattleCard() {
  const t = useT();
  const s = useProgress();
  return (
    <Link to="/battle" className="card row" style={{ gap: 12, color: 'inherit' }} data-battle-card>
      <span className="stat-icon" style={{ color: 'var(--danger)', background: 'var(--danger-soft)' }}>
        <Swords size={22} />
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <strong style={{ display: 'block' }}>{t('Challenge Piko')}</strong>
        <span className="small muted">{t('Answer physics questions and see who scores more.')}</span>
        {s.battles.played > 0 && <span className="tiny faint" style={{ display: 'block' }}>{t('Played {n} · won {w}', { n: s.battles.played, w: s.battles.won })}</span>}
      </span>
      <ChevronRight size={18} />
    </Link>
  );
}

export function CertificatesCard() {
  const t = useT();
  const s = useProgress();
  const earned = CERTIFICATE_DEFS.filter((d) => s.certificates[d.id]).length;
  return (
    <Link to="/certificates" className="card row" style={{ gap: 12, color: 'inherit' }}>
      <span className="cert-seal" aria-hidden="true">
        <Award size={22} />
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <strong style={{ display: 'block' }}>{t('Certificates')}</strong>
        <span className="small muted">{t('{n} of {total} earned', { n: earned, total: CERTIFICATE_DEFS.length })}</span>
      </span>
      <ChevronRight size={18} />
    </Link>
  );
}

/** The long-term path: Foundation Student → … → Physics Researcher. */
export function StageCard() {
  const t = useT();
  const s = useProgress();
  const st = learningStage(s);
  return (
    <div className="card stack-sm" data-stage={st.index}>
      <div className="eyebrow">{t('Your learning stage')}</div>
      <div className="row" style={{ gap: 10 }}>
        <span className="badge primary">{t('Stage {n}', { n: st.index + 1 })}</span>
        <strong>{t(st.title)}</strong>
      </div>
      <p className="small muted">{t(st.note)}</p>
      {st.nextTitle && (
        <div className="stack-sm">
          <span className="tiny muted">{t('Next: {stage}', { stage: t(st.nextTitle) })}</span>
          {st.next.map((r) => (
            <div key={r.label} className="stack-sm" style={{ gap: 3 }}>
              <div className="row tiny" style={{ justifyContent: 'space-between' }}>
                <span>{t(r.label)}</span>
                <span className="muted">
                  {Math.min(r.have, r.need)}/{r.need}
                </span>
              </div>
              <div className="progress" style={{ height: 5 }}>
                <div style={{ width: `${Math.min(1, r.have / r.need) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
