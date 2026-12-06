import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Flame, Heart, Target, Zap } from 'lucide-react';
import { Piko } from '../components/Piko';
import { usePikoLook, type PikoLook } from '../components/pikoPoses';

/** Streak lengths that count as a genuine milestone. */
const MILESTONES = [7, 14, 30, 50, 100, 150, 200, 365];
import type { LessonSummary } from '../state/engine';
import { formatDuration } from '../utils/date';
import { sounds } from '../utils/sound';
import { useT } from '../i18n';

function useCountUp(target: number, ms = 900, run = true) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      setV(Math.round(target * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms, run]);
  return v;
}

const reducedMotion = () =>
  typeof window !== 'undefined' && (document.documentElement.dataset.motion === 'reduced' || !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

/** v10: the streak flame counts up from yesterday's number to today's, with a pop. */
function StreakFlame({ streak }: { streak: number }) {
  const t = useT();
  const [n, setN] = useState(Math.max(0, streak - 1));
  useEffect(() => {
    const id = setTimeout(() => setN(streak), 450);
    return () => clearTimeout(id);
  }, [streak]);
  return (
    <div className="streak-flame" data-streak={streak} role="status" aria-label={t('{n}-day streak!', { n: streak })}>
      <Flame size={44} fill="currentColor" className={n === streak ? 'lit' : ''} />
      <span className="streak-flame-n" key={n}>{n}</span>
      <span className="streak-flame-label">{t(streak === 1 ? '{n} day' : '{n} days', { n: streak })}</span>
    </div>
  );
}

const CONFETTI = ['#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#8b5cf6', '#14b8a6'];

interface Props {
  title: string;
  subtitle: string;
  summary: LessonSummary;
  seconds: number;
  heartRestored?: boolean;
  /** False when a threshold was missed (unit challenge). */
  passed?: boolean;
  note?: string;
  primary: { label: string; to: string };
  /** A follow-on action. With `title`, the title gets its own wrapping row above the buttons (long lesson names). */
  secondary?: { label: string; to: string; eyebrow?: string; title?: string };
  children?: ReactNode;
  /** v10: levels finished in this lesson, shown as a row of dots. */
  levelDots?: { done: number; of: number };
}

export function CompletionScreen({ title, subtitle, summary, seconds, heartRestored, passed = true, note, primary, secondary, children, levelDots }: Props) {
  const t = useT();
  // v10: a full-screen celebration first (tap to skip), then the numbers count up.
  const [phase, setPhase] = useState<'party' | 'stats'>(() => (passed && !reducedMotion() ? 'party' : 'stats'));
  useEffect(() => {
    if (phase !== 'party') return;
    const id = setTimeout(() => setPhase('stats'), 2000);
    return () => clearTimeout(id);
  }, [phase]);
  const xp = useCountUp(summary.totalXp, 900, phase === 'stats');
  // v7: ordinary completions get a modest Piko (nod, small cheer, raised flag, in rotation); the big
  // celebration is kept for a genuine milestone.
  const milestone = passed && !!summary.streakExtended && MILESTONES.includes(summary.streak);
  const ordinary = usePikoLook('completion');
  const look: PikoLook = !passed ? { mood: 'encouraging', pose: 'none' } : milestone ? { mood: 'celebrating', pose: 'cheer' } : ordinary;
  useEffect(() => {
    if (passed) sounds.complete();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passed]);
  useEffect(() => {
    // The XP chime follows the celebration, as the numbers appear.
    const id = phase === 'stats' && summary.totalXp > 0 ? setTimeout(() => sounds.xp(), 300) : undefined;
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);
  if (phase === 'party') {
    return (
      <div className="celebrate" onClick={() => setPhase('stats')} role="status" data-celebrate>
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => (
            <span key={i} style={{ ['--i' as string]: i, ['--x' as string]: `${(i * 37) % 100}%`, ['--c' as string]: CONFETTI[i % CONFETTI.length], ['--d' as string]: `${(i % 7) * 0.08}s` }} />
          ))}
        </div>
        <div className="celebrate-burst" aria-hidden="true" />
        <Piko mood="celebrating" pose="cheer" size={150} />
        <h1 className="celebrate-title">{title}</h1>
        {summary.totalXp > 0 && <p className="celebrate-xp">+{summary.totalXp} XP</p>}
        <span className="small muted">{t('Tap to continue')}</span>
      </div>
    );
  }
  return (
    <div className="completion">
      <div className="completion-inner">
        <div className={`completion-burst ${milestone ? '' : 'muted-burst'}`} aria-hidden="true" data-milestone={milestone}>
          <Piko mood={look.mood} pose={look.pose} size={108} />
          {milestone && Array.from({ length: 10 }, (_, i) => <span key={i} style={{ ['--i' as string]: i }} />)}
        </div>
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
        {levelDots && (
          <div className="level-dots" role="img" aria-label={t('Level {n} of {of}', { n: levelDots.done, of: levelDots.of })}>
            {Array.from({ length: levelDots.of }, (_, i) => (
              <span key={i} className={i < levelDots.done ? 'done' : ''} />
            ))}
          </div>
        )}
        {note && <p className="viz-note">{note}</p>}

        <div className="completion-stats">
          <div className="completion-stat xp">
            <div className="eyebrow">{t('Total XP')}</div>
            <div className="completion-value">
              <Zap size={22} fill="currentColor" /> +{xp}
            </div>
          </div>
          <div className="completion-stat acc">
            <div className="eyebrow">{summary.perfect ? t('Perfect') : t('Accuracy')}</div>
            <div className="completion-value">
              <Target size={22} /> {Math.round(summary.accuracy * 100)}%
            </div>
          </div>
          <div className="completion-stat time">
            <div className="eyebrow">{t('Time')}</div>
            <div className="completion-value">
              <Clock size={22} /> {formatDuration(seconds)}
            </div>
          </div>
        </div>

        {summary.xpLines.length > 0 && (
          <div className="card xp-breakdown">
            {summary.xpLines.map((l) => (
              <div key={l.label} className="row" style={{ justifyContent: 'space-between' }}>
                <span>{t(l.label, l.vars)}</span>
                <strong style={{ color: l.xp ? 'var(--xp)' : 'var(--text-3)' }}>+{l.xp} XP</strong>
              </div>
            ))}
          </div>
        )}
        {children}

        <div className="stack-sm" style={{ alignItems: 'center' }}>
          {summary.streakExtended && <StreakFlame streak={summary.streak} />}
          {heartRestored && (
            <span className="badge" style={{ background: 'var(--heart-soft)', color: 'var(--heart)', fontSize: '0.85rem', padding: '6px 12px' }}>
              <Heart size={16} fill="currentColor" /> {t('+1 heart restored')}
            </span>
          )}
        </div>

        {secondary?.title && (
          <div className="completion-next">
            {secondary.eyebrow && <div className="eyebrow">{secondary.eyebrow}</div>}
            <div className="completion-next-title">{secondary.title}</div>
          </div>
        )}
        <div className="completion-actions">
          {secondary && (
            <Link to={secondary.to} className="btn btn-secondary btn-lg">
              {secondary.label}
            </Link>
          )}
          <Link to={primary.to} className="btn btn-primary btn-lg" autoFocus>
            {primary.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
