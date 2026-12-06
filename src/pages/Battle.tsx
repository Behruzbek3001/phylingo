import { PLANS } from '../services/plans';
import { BattlePiko } from '../components/PikoContexts';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Check, ChevronRight, ListChecks, RotateCcw, Timer, User, X } from 'lucide-react';
import type { BattleRecord, Question } from '../types';
import { COURSES } from '../data/curriculum';
import { actions, progressStore, useProgress } from '../state/store';
import { XP } from '../state/config';
import type { LessonSummary } from '../state/engine';
import { battlePoolSize, buildBattle } from '../lesson/practice';
import { Piko } from '../components/Piko';
import { mulberry32 } from '../utils/random';
import { sounds } from '../utils/sound';
import { useT } from '../i18n';
import { MathText } from '../components/MathText';
import { usePlan } from '../services/plans';

export const BATTLE_SECONDS = 20;
export const POINTS = { correct: 10, maxSpeedBonus: 5 };
/** How often Piko answers correctly at each level. Shown to nobody as a percentage. */
export const BATTLE_LEVELS = [
  { id: 'easy', label: 'Relaxed', accuracy: 0.55 },
  { id: 'medium', label: 'Balanced', accuracy: 0.7 },
  { id: 'hard', label: 'Challenging', accuracy: 0.85 },
] as const;
type LevelId = (typeof BATTLE_LEVELS)[number]['id'];

/** Speed bonus: 0–5 points, by the share of the 20 seconds still left when answering. */
export const speedBonus = (secondsLeft: number) => Math.max(0, Math.min(POINTS.maxSpeedBonus, Math.round((POINTS.maxSpeedBonus * secondsLeft) / BATTLE_SECONDS)));

interface Round {
  question: Question;
  lessonId: string;
  /** Decided when the battle starts, before the learner answers, and never changed. */
  piko: { choice: number; correct: boolean; secondsLeft: number };
}
interface Answer {
  choice: number;
  correct: boolean;
  points: number;
  pikoPoints: number;
  secondsLeft: number;
}

const optionsOf = (q: Question, t: (k: string) => string): string[] => (q.type === 'truefalse' ? [t('True'), t('False')] : q.type === 'mcq' || q.type === 'formula' ? q.options : []);
const correctIndex = (q: Question) => (q.type === 'truefalse' ? (q.answer ? 0 : 1) : q.type === 'mcq' || q.type === 'formula' ? q.answer : -1);

/**
 * A battle against Piko, a computer opponent. Piko's answer to each question is fixed when the
 * battle starts (by the chosen level), so it never depends on what the learner picks.
 */
export function Battle() {
  const t = useT();
  const s = useProgress();
  const plan = usePlan();
  const [topic, setTopic] = useState<string>('mixed');
  const [level, setLevel] = useState<LevelId>('medium');
  const [length, setLength] = useState<5 | 10>(5);
  const [timed, setTimed] = useState(true);
  const [rounds, setRounds] = useState<Round[] | null>(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [left, setLeft] = useState(BATTLE_SECONDS);
  const [result, setResult] = useState<{ summary: LessonSummary; outcome: BattleRecord['result']; seconds: number } | null>(null);
  const [review, setReview] = useState(false);
  const started = useRef(0);
  const answered = answers.length > i;
  const score = useMemo(() => answers.reduce((a, x) => ({ me: a.me + x.points, piko: a.piko + x.pikoPoints }), { me: 0, piko: 0 }), [answers]);

  const topics = useMemo(() => [{ id: 'mixed', label: 'Mixed topics' }, ...COURSES.map((c) => ({ id: c.id, label: c.short }))], []);
  const available = useMemo(() => battlePoolSize(s, topic), [s, topic]);
  const enough = available >= length;

  const start = () => {
    const seed = Date.now() % 2147483647;
    const picks = buildBattle(progressStore.get(), topic, seed, length);
    const rand = mulberry32(seed ^ 0x5f3759df);
    const accuracy = BATTLE_LEVELS.find((l) => l.id === level)!.accuracy;
    started.current = Date.now();
    setRounds(
      picks.map((p) => {
        const right = correctIndex(p.question);
        const n = optionsOf(p.question, t).length;
        const correct = rand() < accuracy;
        const wrong = [...Array(n).keys()].filter((k) => k !== right);
        const choice = correct ? right : wrong[Math.floor(rand() * wrong.length)];
        // Piko "answers" somewhere between 3 and 17 seconds into the question.
        const secondsLeft = Math.round(3 + rand() * 14);
        return { ...p, piko: { choice, correct, secondsLeft } };
      }),
    );
    setI(0);
    setAnswers([]);
    setLeft(BATTLE_SECONDS);
    setResult(null);
    setReview(false);
    sounds.battleStart?.();
  };

  const round = rounds?.[i];
  const answer = (choice: number) => {
    if (!round || answered) return;
    const ok = choice === correctIndex(round.question);
    (ok ? sounds.correct : sounds.wrong)();
    const points = ok ? POINTS.correct + (timed ? speedBonus(left) : 0) : 0;
    const pikoPoints = round.piko.correct ? POINTS.correct + (timed ? speedBonus(round.piko.secondsLeft) : 0) : 0;
    setAnswers((a) => [...a, { choice, correct: ok, points, pikoPoints, secondsLeft: left }]);
    actions.recordAnswer({ questionId: round.question.id, lessonId: round.lessonId, correct: ok, mode: 'practice', qtype: round.question.type });
  };

  // Countdown (timed mode only); running out of time scores nothing.
  useEffect(() => {
    if (!timed || !round || answered || result) return;
    if (left <= 0) {
      answer(-1);
      return;
    }
    const id = setTimeout(() => setLeft((v) => v - 1), 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, round, answered, result, timed]);

  const next = () => {
    if (!rounds) return;
    if (i + 1 < rounds.length) {
      setI(i + 1);
      setLeft(BATTLE_SECONDS);
      return;
    }
    const outcome: BattleRecord['result'] = score.me > score.piko ? 'won' : score.me < score.piko ? 'lost' : 'draw';
    const correct = answers.filter((a) => a.correct).length;
    const seconds = (Date.now() - started.current) / 1000;
    const summary = actions.recordBattle({
      won: outcome === 'won',
      correct,
      answered: rounds.length,
      seconds,
      answers: rounds.map((r, k) => ({ questionId: r.question.id, lessonId: r.lessonId, correct: !!answers[k]?.correct })),
      record: { topic, level, length: rounds.length, timed, me: score.me, piko: score.piko, correct, total: rounds.length, result: outcome },
    });
    (outcome === 'won' ? sounds.battleWin : outcome === 'lost' ? sounds.battleLose : sounds.complete)?.();
    setResult({ summary, outcome, seconds });
  };

  // ── Setup ──
  if (!rounds) {
    return (
      <div className="page page-narrow" style={{ maxWidth: 680 }}>
        <div className="page-header">
          <div>
            <h1>{t('Challenge Piko')}</h1>
            <p className="muted">{t('Answer physics questions and see who scores more.')}</p>
            <BattlePiko />
          </div>
          <span className="badge" data-opponent="computer">
            <Bot size={13} /> {t('Playing against Piko · Computer opponent')}
          </span>
        </div>
        <div className="card stack">
          <div>
            <span className="label">{t('Choose a topic')}</span>
            <div className="chip-row" role="radiogroup" aria-label={t('Choose a topic')}>
              {topics.map((x) => (
                <button key={x.id} role="radio" aria-checked={topic === x.id} className={`chip ${topic === x.id ? 'active' : ''}`} onClick={() => setTopic(x.id)} data-topic={x.id}>
                  {t(x.label)}
                </button>
              ))}
            </div>
          </div>
          <div className="battle-options">
            <div>
              <span className="label">{t('Piko difficulty')}</span>
              <div className="segmented" role="radiogroup" aria-label={t('Piko difficulty')}>
                {BATTLE_LEVELS.map((l) => (
                  <button key={l.id} role="radio" aria-checked={level === l.id} className={level === l.id ? 'active' : ''} onClick={() => setLevel(l.id)}>
                    {t(l.label)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="label">{t('Battle length')}</span>
              <div className="segmented" role="radiogroup" aria-label={t('Battle length')}>
                {([5, 10] as const).map((n) => (
                  <button key={n} role="radio" aria-checked={length === n} className={length === n ? 'active' : ''} onClick={() => setLength(n)}>
                    {t('{n} questions', { n })}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="label">{t('Timer')}</span>
              <div className="segmented" role="radiogroup" aria-label={t('Timer')}>
                <button role="radio" aria-checked={timed} className={timed ? 'active' : ''} onClick={() => setTimed(true)}>
                  {t('{n} seconds', { n: BATTLE_SECONDS })}
                </button>
                <button role="radio" aria-checked={!timed} className={!timed ? 'active' : ''} onClick={() => setTimed(false)} data-untimed>
                  {t('Untimed practice')}
                </button>
              </div>
            </div>
          </div>
          <div className="viz-note small">
            <strong>{t('Scoring')}</strong>
            <ul className="battle-rules">
              <li>{t('Correct answer: {n} points', { n: POINTS.correct })}</li>
              {timed && <li>{t('Speed bonus: up to {n} points for answering quickly', { n: POINTS.maxSpeedBonus })}</li>}
              <li>{t('Wrong or unanswered: 0 points')}</li>
              <li>{t('Piko answers the same questions under the same rules.')}</li>
            </ul>
          </div>
          {!enough && (
            <p className="small" role="alert" data-too-few>
              {available === 0 ? t('There are no questions you can use from this topic yet. Open its first lesson, or choose Mixed topics.') : t('This topic has only {n} questions you can use so far. Choose 5 questions, another topic, or finish more lessons.', { n: available })}
            </p>
          )}
          <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
            <span className="small muted">
              {t('Played {n} · won {w}', { n: s.battles.played, w: s.battles.won })} · {t('XP for the first {n} battles a day', { n: XP.battleRewardsPerDay })}
            </span>
            <button className="btn btn-primary btn-lg" onClick={start} disabled={!enough}>
              {t('Start battle')} <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <BattleStats log={s.battleLog} detailed={plan.allows('battleHistory')} trends={plan.allows('battleTrends')} />
      </div>
    );
  }

  // ── Results ──
  if (result) {
    const correct = answers.filter((a) => a.correct).length;
    return (
      <div className="page page-narrow" style={{ maxWidth: 640 }}>
        <div className="card stack" style={{ alignItems: 'center', textAlign: 'center' }} data-battle-result={result.outcome}>
          <Piko mood={result.outcome === 'won' ? 'happy' : result.outcome === 'draw' ? 'thinking' : 'celebrating'} size={110} />
          <h1>{result.outcome === 'won' ? t('You won!') : result.outcome === 'draw' ? t('A draw') : t('Piko won this one')}</h1>
          <div className="battle-score" aria-label={t('Final score')}>
            <span>
              <User size={18} /> {score.me}
            </span>
            <span className="faint">:</span>
            <span>
              {score.piko} <Bot size={18} />
            </span>
          </div>
          <p className="small muted">
            {t('{c} of {n} correct', { c: correct, n: rounds.length })} · {t('{n} seconds', { n: Math.round(result.seconds) })}
          </p>
          <div className="card xp-breakdown" style={{ width: '100%' }}>
            {result.summary.xpLines.map((l) => (
              <div key={l.label} className="row" style={{ justifyContent: 'space-between' }}>
                <span>{t(l.label, l.vars)}</span>
                <strong style={{ color: l.xp ? 'var(--xp)' : 'var(--text-3)' }}>+{l.xp} XP</strong>
              </div>
            ))}
          </div>
          <div className="completion-actions">
            <button className="btn btn-secondary" onClick={() => setReview(!review)} aria-expanded={review}>
              <ListChecks size={17} /> {t('Review answers')}
            </button>
            <button className="btn btn-primary" onClick={start} disabled={!enough}>
              <RotateCcw size={17} /> {t('Play again')}
            </button>
            <Link className="btn btn-ghost" to="/compete">
              {t('Back to Compete')}
            </Link>
          </div>
        </div>
        {review && (
          <div className="stack-sm" style={{ marginTop: 16 }} data-battle-review>
            {rounds.map((r, k) => {
              const a = answers[k];
              const opts = optionsOf(r.question, t);
              const right = correctIndex(r.question);
              return (
                <div key={r.question.id} className={`card card-tight battle-review ${a?.correct ? 'ok' : 'missed'}`}>
                  <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                    <span className="small faint">{t('Question {n}', { n: k + 1 })}</span>
                    <span className="small">
                      {t('You')} {a?.points ?? 0} · Piko {a?.pikoPoints ?? 0}
                    </span>
                  </div>
                  <p style={{ fontWeight: 650 }}>
                    <MathText text={r.question.prompt} />
                  </p>
                  <p className="small">
                    {a?.correct ? <Check size={14} color="var(--success)" /> : <X size={14} color="var(--danger)" />} {t('Your answer')}: {a && a.choice >= 0 ? <MathText text={opts[a.choice]} /> : t('No answer')}
                  </p>
                  {!a?.correct && (
                    <p className="small">
                      <strong>{t('Correct answer')}:</strong> <MathText text={opts[right]} />
                    </p>
                  )}
                  {!a?.correct && (
                    <p className="small muted">
                      <MathText text={r.question.explanation} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (!round) {
    return (
      <div className="page page-narrow" style={{ maxWidth: 560 }}>
        <div className="card empty-piko">
          <Piko mood="confused" />
          <p>{t('There are no questions you can use from this topic yet. Open its first lesson, or choose Mixed topics.')}</p>
          <button className="btn btn-primary" onClick={() => setRounds(null)}>
            {t('Back')}
          </button>
        </div>
      </div>
    );
  }

  // ── A question ──
  const opts = optionsOf(round.question, t);
  const right = correctIndex(round.question);
  const a = answers[i];
  return (
    <div className="page page-narrow" style={{ maxWidth: 680 }}>
      <div className="battle-bar">
        <span className="battle-side">
          <User size={18} /> {t('You')} <strong data-score-me>{score.me}</strong>
        </span>
        <span className="battle-mid">
          <span className="small faint">{t('Question {n} of {total}', { n: i + 1, total: rounds.length })}</span>
          {timed && (
            <span className={`battle-timer ${left <= 5 && !answered ? 'low' : ''}`} role="timer" aria-label={t('{n} seconds left', { n: left })}>
              <Timer size={16} /> {answered ? '—' : left}
            </span>
          )}
        </span>
        <span className="battle-side">
          <strong data-score-piko>{score.piko}</strong> Piko <Piko mood={answered ? (round.piko.correct ? 'happy' : 'confused') : 'thinking'} size={40} />
        </span>
      </div>
      <div className="card stack" data-battle={round.question.id} data-correct={import.meta.env.DEV ? right : undefined}>
        <p className="small muted">{t('You vs Piko')}</p>
        <h2 className="question-prompt">
          <MathText text={round.question.prompt} />
        </h2>
        <div className="choices" role="radiogroup">
          {opts.map((o, k) => {
            const state = !answered ? '' : k === right ? 'correct' : k === a?.choice ? 'wrong' : 'dim';
            return (
              <button key={o} role="radio" aria-checked={a?.choice === k} disabled={answered} className={`choice ${state}`} onClick={() => answer(k)}>
                <span className="choice-key">{k + 1}</span>
                <span style={{ flex: 1 }}>
                  <MathText text={o} />
                </span>
                {answered && k === round.piko.choice && (
                  <span className="badge" title={t('Piko’s answer')}>
                    <Bot size={12} /> Piko
                  </span>
                )}
                {answered && k === right && <Check size={18} />}
                {answered && k === a?.choice && k !== right && <X size={18} />}
              </button>
            );
          })}
        </div>
        {answered && a && (
          <div className="stack-sm" role="status">
            <p className="small">
              <strong>{a.correct ? t('Correct!') : a.choice === -1 ? t('Out of time') : t('Not quite')}</strong> · {t('You +{a} · Piko +{b}', { a: a.points, b: a.pikoPoints })}
            </p>
            <p className="small muted">
              <MathText text={round.question.explanation} />
            </p>
            <button className="btn btn-primary" style={{ alignSelf: 'flex-end' }} onClick={next} autoFocus>
              {i + 1 < rounds.length ? t('Next question') : t('See the result')} <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const TOPIC_NAME = (id: string) => (id === 'mixed' ? 'Mixed topics' : (COURSES.find((c) => c.id === id)?.short ?? id));

/** Battle statistics: basic for everyone, history and topic trends when the plan includes them. */
function BattleStats({ log, detailed, trends }: { log: BattleRecord[]; detailed: boolean; trends: boolean }) {
  const t = useT();
  if (!log.length) return null;
  const byTopic = new Map<string, { c: number; n: number; won: number; played: number }>();
  for (const b of log) {
    const x = byTopic.get(b.topic) ?? { c: 0, n: 0, won: 0, played: 0 };
    x.c += b.correct;
    x.n += b.total;
    x.played++;
    if (b.result === 'won') x.won++;
    byTopic.set(b.topic, x);
  }
  return (
    <div className="card stack-sm" style={{ marginTop: 16 }} data-battle-stats>
      <h3>{t('Your battles')}</h3>
      {detailed ? (
        <ol className="battle-history">
          {[...log]
            .reverse()
            .slice(0, 10)
            .map((b) => (
              <li key={b.at} className="row small" style={{ justifyContent: 'space-between', gap: 8 }}>
                <span>{t(TOPIC_NAME(b.topic))}</span>
                <span className="muted">
                  {b.me} : {b.piko}
                </span>
                <span className={`badge ${b.result === 'won' ? 'success' : b.result === 'lost' ? 'danger' : ''}`}>{b.result === 'won' ? t('Won') : b.result === 'lost' ? t('Lost') : t('Draw')}</span>
              </li>
            ))}
        </ol>
      ) : (
        <p className="small muted">{t('Detailed battle history is part of {plan}.', { plan: t(PLANS.plus.name) })}</p>
      )}
      {trends ? (
        <div className="stack-sm">
          <span className="label">{t('Accuracy by topic')}</span>
          {[...byTopic.entries()].map(([id, x]) => (
            <div key={id} className="skill-row">
              <span>{t(TOPIC_NAME(id))}</span>
              <span className="skill-bar" aria-hidden="true">
                <span style={{ width: `${(x.c / Math.max(1, x.n)) * 100}%`, background: 'var(--primary)' }} />
              </span>
              <strong>{Math.round((x.c / Math.max(1, x.n)) * 100)}%</strong>
            </div>
          ))}
        </div>
      ) : (
        <p className="small muted">{t('Topic trends are part of {plan}.', { plan: t(PLANS.pro.name) })}</p>
      )}
    </div>
  );
}
