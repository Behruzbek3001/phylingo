import { useEffect, useMemo, useRef, useState } from 'react';
import { ReportFlag } from '../components/ReportDialog';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Calculator, ChevronRight, CircleAlert, Eye, Lightbulb, ListChecks, Map as MapIcon, MessagesSquare, PencilRuler, RotateCcw, Send, Sigma, Sparkles, Square, Stethoscope, Trash2 } from 'lucide-react';
import type { ErrorClass } from '../types';
import { useProgress } from '../state/store';
import { currentMistakes, errorBreakdown, recommendations } from '../state/selectors';
import { getLesson, getQuestion } from '../data/curriculum';
import { ERROR_CLASS_ADVICE, ERROR_CLASS_LABEL } from '../lesson/labels';
import { MESSAGE_LIMIT, TutorError, askTutor, buildTutorContext, checkTutor, tutorConfigured, type TutorHealth, type TutorMode, type TutorTurn } from '../services/tutor';
import { studyHelper, type HelperResult } from '../services/studyHelper';
import { Piko } from '../components/Piko';
import { Icon } from '../components/Icon';
import { useT, type TFn } from '../i18n';
import { MathExpr, MathText, renderMathInline } from '../components/MathText';
import { quickCalculation } from '../lesson/quickCalc';
import { solveTurn, SOLVER_SCOPE, type SolverResult, type SolverState } from '../lesson/tutorSolver';

export const TUTOR_MODES: { id: TutorMode; label: string; icon: typeof Sparkles; placeholder: string; blurb: string }[] = [
  { id: 'explain', label: 'Explain a concept', icon: Lightbulb, placeholder: 'For example: Why does a heavier object not fall faster?', blurb: 'A clear explanation with an example, the key formula and a common misconception.' },
  { id: 'solve', label: 'Solve step by step', icon: Calculator, placeholder: 'Paste a problem, for example: A car accelerates from 5 m/s at 2 m/s² for 4 s. Find its final velocity.', blurb: 'Knowns, unknown, formula, substitution, calculation, units and a reasonableness check.' },
  { id: 'hint', label: 'Hints only', icon: ListChecks, placeholder: 'Paste the problem you are stuck on. You will get one hint at a time.', blurb: 'Three hints, each a little stronger, then the full solution only if you ask for it.' },
  { id: 'diagnose', label: 'Check my mistake', icon: Stethoscope, placeholder: 'Paste the problem and your working or answer.', blurb: 'Finds the first mistake, names its type and shows the corrected step.' },
  { id: 'practice', label: 'Practice problems', icon: PencilRuler, placeholder: 'A topic (optional). Leave it general to practise your weak topics.', blurb: 'Three new problems at your level, with answers at the end to check yourself.' },
  { id: 'plan', label: 'What to study next', icon: MapIcon, placeholder: 'Anything to add? For example: I have a test on forces on Friday.', blurb: 'A short study plan based on your progress in PhyLingo.' },
];

type Entry =
  | { id: number; role: 'user'; mode: TutorMode; text: string; hintLevel?: number }
  | { id: number; role: 'assistant'; mode: TutorMode; text: string; model: string; truncated: boolean; category?: string | null; hintLevel?: number }
  | { id: number; role: 'helper'; mode: TutorMode; result: HelperResult }
  | { id: number; role: 'solver'; mode: TutorMode; result: Exclude<SolverResult, { kind: 'none' }> }
  | { id: number; role: 'error'; mode: TutorMode; code: TutorError['code']; message: string; retry?: () => void };

type DistOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type NewEntry = DistOmit<Entry, 'id'>;
type Status = 'checking' | 'ready' | 'no-key' | 'unreachable' | 'not-configured';

/** Paragraphs, "- " bullets, "1." steps and **bold** from the tutor's plain-text answer. */
function Formatted({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  const inline = (s: string, k: string) => s.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith('**') && p.endsWith('**') ? <strong key={k + i}>{renderMathInline(p.slice(2, -2), k + i)}</strong> : <span key={k + i}>{renderMathInline(p, k + i)}</span>));
  return (
    <>
      {blocks.map((b, i) => {
        const lines = b.split('\n');
        if (lines.every((l) => /^\s*[-•*]\s+/.test(l))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\s*[-•*]\s+/, ''), `${i}-${j}`)}</li>)}</ul>;
        if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) return <ol key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\s*\d+[.)]\s+/, ''), `${i}-${j}`)}</li>)}</ol>;
        return <p key={i}>{lines.map((l, j) => <span key={j}>{j > 0 && <br />}{inline(l, `${i}-${j}`)}</span>)}</p>;
      })}
    </>
  );
}

function errorText(t: TFn, code: TutorError['code']): string {
  switch (code) {
    case 'offline':
      return t('You are offline. The AI tutor needs an internet connection; the study helper below still works.');
    case 'timeout':
      return t('The tutor took too long to answer. Try again, or ask a shorter question.');
    case 'rate-limited':
      return t('The tutor is getting many questions right now. Wait a moment and try again.');
    case 'daily-limit':
      return t('You have used today’s AI explanations. Piko’s study helper still answers, and AI is back tomorrow. See Plans for more.');
    case 'refused':
      return t('The tutor could not answer this question. Try rephrasing it as a physics question.');
    case 'bad-request':
      return t('The question could not be sent. Make it shorter and try again.');
    case 'origin-not-allowed':
      return t('AI explanations are temporarily unavailable.');
    case 'not-configured':
      return t('AI explanations are temporarily unavailable.');
    default:
      return t('Piko could not be reached. Check your connection and try again.');
  }
}

const TOPIC_LESSON: Record<string, string> = { forces: 'm-newton', momentum: 'm-momentum', energy: 'm-energy', motion: 'm-velocity', circuits: 'e-ohm', waves: 'w-speed' };

/** An answer from PhyLingo's deterministic solver (not AI). */
function SolverCard({ result, mode }: { result: Exclude<SolverResult, { kind: 'none' }>; mode: TutorMode }) {
  const t = useT();
  return (
    <div className="tutor-msg assistant stack-sm" data-solver={result.kind}>
      <span className="row" style={{ gap: 6, justifyContent: 'space-between' }}>
        <span className="badge">{t('PhyLingo solver · not AI')}</span>
        {result.kind !== 'greeting' && <ReportFlag type="tutor" item={{ kind: 'solver-answer', id: result.kind, label: t('PhyLingo solver · not AI'), text: result.lines.join('\n') }} label={t('Report this answer')} />}
      </span>
      {result.lines.map((l, i) => (
        <p key={i} className="tutor-solver-line">
          <MathText text={l} />
        </p>
      ))}
      {result.kind === 'answer' && (
        <details open={mode === 'solve'}>
          <summary className="small">{t('Step by step')}</summary>
          <ol className="solution-steps">
            {result.steps.map((st) => (
              <li key={st}><MathText text={st} /></li>
            ))}
          </ol>
        </details>
      )}
      {result.kind === 'answer' && (
        <p className="small">
          <Link to="/solver">{t('Practise similar problems in the Problem Solver')}</Link>
        </p>
      )}
      {result.kind === 'greeting' && <p className="tiny muted">{t('I know {n} formulas without AI, including: {list}', { n: SOLVER_SCOPE.length, list: SOLVER_SCOPE.slice(0, 12).join(' · ') })}</p>}
    </div>
  );
}
void TOPIC_LESSON;

function HelperCard({ result, mode }: { result: HelperResult; mode: TutorMode }) {
  const t = useT();
  const s = useProgress();
  const calc = quickCalculation(result.query);
  const empty = !calc && !result.lessons.length && !result.formulas.length && !result.problems.length;
  const recs = mode === 'plan' || mode === 'practice' ? recommendations(s, 4) : [];
  const breakdown = mode === 'diagnose' ? errorBreakdown(s).filter((e) => e.cls !== 'unclassified').slice(0, 3) : [];
  return (
    <div className="tutor-msg assistant stack-sm" data-helper>
      <span className="badge">{t('Study helper · not AI')}</span>
      {result.answer && (
        <div className="card card-tight stack-sm" data-helper-answer style={{ background: 'var(--surface)' }}>
          <strong className="small">{t('Answer from PhyLingo’s course')}</strong>
          <p className="small" style={{ margin: 0 }}><MathText text={result.answer.text} /></p>
          <Link className="tiny" to={`/lesson/${result.answer.lessonId}`}>{t('From the lesson: {title}', { title: t(result.answer.title) })}</Link>
        </div>
      )}
      {mode === 'hint' && result.lessons[0] && (
        <p className="small" data-concept-hint>
          <strong>{t('One hint')}:</strong> <MathText text={result.lessons[0].excerpt.split(/(?<=\.)\s/)[0]} /> {t('Your attempt stays above; ask again for the next hint.')}
        </p>
      )}
      {calc && (
        <div className="card card-tight stack-sm" data-quickcalc style={{ background: 'var(--surface)' }}>
          <strong className="small">{t('Worked explanation from PhyLingo’s course')}</strong>
          <ol className="solution-steps">
            {calc.steps.map((st) => (
              <li key={st}><MathText text={st} /></li>
            ))}
          </ol>
          <p className="small" style={{ margin: 0 }}><MathText text={t(calc.why)} /></p>
        </div>
      )}
      {mode === 'diagnose' && (
        <div className="stack-sm">
          <p className="small">{t('Without the AI tutor I cannot read your working, but these checks catch most mistakes:')}</p>
          {(breakdown.length ? breakdown.map((b) => b.cls) : (['unit', 'formula', 'sign'] as ErrorClass[])).map((c) => (
            <p key={c} className="small">
              <strong>{t(ERROR_CLASS_LABEL[c])}:</strong> {t(ERROR_CLASS_ADVICE[c])}
            </p>
          ))}
          {breakdown.length > 0 && <p className="tiny muted">{t('These are the mistake types that appear most in your own answers.')}</p>}
        </div>
      )}
      {recs.length > 0 && (
        <div className="stack-sm">
          <p className="small">{mode === 'plan' ? t('Based on your progress, this is what I suggest next:') : t('Practice built from your progress:')}</p>
          {recs.map((r) => (
            <Link key={r.to + r.title} to={r.to} className="popover-item" style={{ background: 'var(--surface)' }}>
              <Icon name={r.icon} size={17} />
              <span>
                <strong>{t(r.title, r.vars)}</strong>
                <span className="tiny muted" style={{ display: 'block' }}>
                  {t(r.reason, r.vars)}
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
      {result.lessons.map((l) => (
        <div key={l.id} className="card card-tight stack-sm" style={{ background: 'var(--surface)' }}>
          <Link to={`/lesson/${l.id}`} className="row" style={{ gap: 6, fontWeight: 700 }}>
            <BookOpen size={16} /> {t(l.title)}
          </Link>
          <div className="small">
            <strong>{l.heading}</strong> — {l.excerpt}
            {l.excerpt.length >= 420 ? '…' : ''}
          </div>
        </div>
      ))}
      {result.formulas.map((f) => (
        <Link key={f.slug} to={`/formulas/${f.slug}`} className="card card-tight" style={{ background: 'var(--surface)', display: 'block' }}>
          <div className="row" style={{ gap: 6, fontWeight: 700 }}>
            <Sigma size={16} /> {f.name}
          </div>
          <div className="formula-inline small" style={{ margin: '4px 0', display: 'block' }}><MathExpr expr={f.expr} /></div>
          <div className="tiny muted"><MathText text={f.meaning} /></div>
        </Link>
      ))}
      {(mode === 'solve' || mode === 'hint') && (
        <p className="small">
          {result.problems.length ? t('Work through a similar problem step by step in the Problem Solver:') : t('The Problem Solver walks you through numerical problems one step at a time.')}{' '}
          {result.problems.map((p) => (
            <Link key={p.id} className="chip sm" to={`/solver?topic=${encodeURIComponent(p.topic)}`} style={{ marginRight: 6 }}>
              {t(p.title)}
            </Link>
          ))}
          {!result.problems.length && (
            <Link className="chip sm" to="/solver">
              {t('Problem Solver')}
            </Link>
          )}
        </p>
      )}
      {empty && mode !== 'plan' && mode !== 'diagnose' && mode !== 'practice' && <p className="small">{t('I could not find lessons or formulas matching those words. Try naming the topic, for example “friction” or “projectile”.')}</p>}
    </div>
  );
}

export function Tutor() {
  const t = useT();
  const s = useProgress();
  const [params] = useSearchParams();
  const lessonParam = params.get('lesson') ?? undefined;
  const [mode, setMode] = useState<TutorMode>(() => (TUTOR_MODES.some((m) => m.id === params.get('mode')) ? (params.get('mode') as TutorMode) : 'explain'));
  const [text, setText] = useState(() => {
    const q = params.get('q') && getQuestion(params.get('q')!)?.question;
    return q ? q.prompt : '';
  });
  const [entries, setEntries] = useState<Entry[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>(tutorConfigured() ? 'checking' : 'not-configured');
  const [health, setHealth] = useState<TutorHealth | null>(null);
  const [share, setShare] = useState(true);
  const [showContext, setShowContext] = useState(false);
  const [hint, setHint] = useState<{ problem: string; level: number } | null>(null);
  const abort = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const lang = s.settings.language === 'uz' ? 'uz' : 'en';

  const refreshStatus = () => {
    if (!tutorConfigured()) {
      setStatus('not-configured');
      return;
    }
    setStatus('checking');
    void checkTutor().then((h) => {
      setHealth(h);
      setStatus(!h.ok ? 'unreachable' : h.configured ? 'ready' : 'no-key');
    });
  };
  useEffect(() => {
    refreshStatus();
    return () => abort.current?.abort();
  }, []);
  useEffect(() => {
    endRef.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
  }, [entries.length, busy]);

  const context = useMemo(() => buildTutorContext(s, lessonParam), [s, lessonParam]);
  const mistakes = useMemo(
    () =>
      currentMistakes(s)
        .sort((a, b) => (b.lastAt > a.lastAt ? 1 : -1))
        .slice(0, 4)
        .flatMap((m) => {
          const q = getQuestion(m.questionId)?.question;
          return q ? [{ id: m.questionId, prompt: q.prompt, lesson: getLesson(m.lessonId)?.lesson.title ?? '' }] : [];
        }),
    [s],
  );
  const ai = status === 'ready';
  const modeInfo = TUTOR_MODES.find((m) => m.id === mode)!;
  const push = (e: NewEntry) => setEntries((xs) => [...xs, { ...e, id: nextId.current++ } as Entry]);
  // What the solver already knows from this conversation (for a follow-up such as "a = 2 m/s²").
  const solverState = useRef<SolverState | undefined>(undefined);

  /** Earlier turns of the same mode, so follow-up questions have context. */
  const history = (forMode: TutorMode): TutorTurn[] =>
    entries.filter((e): e is Extract<Entry, { role: 'user' | 'assistant' }> => (e.role === 'user' || e.role === 'assistant') && e.mode === forMode).slice(-6).map((e) => ({ role: e.role, content: e.text }));

  async function send(message: string, opts: { mode?: TutorMode; hintLevel?: 1 | 2 | 3 | 4; echo?: string } = {}) {
    const m = opts.mode ?? mode;
    const msg = message.trim() || (m === 'plan' || m === 'practice' ? t('Please suggest something based on my progress.') : '');
    if (!msg || busy) return;
    push({ role: 'user', mode: m, text: opts.echo ?? msg, hintLevel: opts.hintLevel });
    setText('');
    // Calculations are answered by PhyLingo's own solver first: exact, instant, and never counted
    // against the AI allowance (AI outages make no difference to them).
    if (m !== 'plan' && m !== 'practice') {
      const r = solveTurn(msg, m, lang, solverState.current);
      if (r.kind !== 'none') {
        solverState.current = 'state' in r ? r.state : undefined;
        push({ role: 'solver', mode: m, result: r });
        return;
      }
    }
    if (!ai) {
      push({ role: 'helper', mode: m, result: studyHelper(msg) });
      return;
    }
    setBusy(true);
    abort.current = new AbortController();
    try {
      const reply = await askTutor({ mode: m, language: lang, message: msg, hintLevel: opts.hintLevel, history: m === 'hint' ? hintHistory(opts.hintLevel ?? 1) : history(m), context: share ? context : undefined }, { signal: abort.current.signal });
      push({ role: 'assistant', mode: m, text: reply.text, model: reply.model, truncated: reply.truncated, category: reply.category, hintLevel: opts.hintLevel });
    } catch (e) {
      const err = e instanceof TutorError ? e : new TutorError('server', String(e));
      if (err.code !== 'aborted') {
        push({ role: 'error', mode: m, code: err.code, message: errorText(t, err.code), retry: err.retryable ? () => send(message, opts) : undefined });
        if (err.code === 'not-configured') setStatus('no-key');
        // Give an answer from the course material anyway.
        push({ role: 'helper', mode: m, result: studyHelper(msg) });
      }
    } finally {
      setBusy(false);
      abort.current = null;
    }
  }

  /** Hints so far for the current problem, so each new hint builds on the previous ones. */
  const hintHistory = (level: number): TutorTurn[] => {
    if (!hint || level <= 1) return [];
    const turns: TutorTurn[] = [];
    for (const e of entries) if (e.role === 'assistant' && e.mode === 'hint' && e.hintLevel && e.hintLevel < level) turns.push({ role: 'user', content: hint.problem }, { role: 'assistant', content: e.text });
    return turns.slice(-6);
  };

  const submit = () => {
    if (mode === 'hint') {
      const problem = text.trim();
      if (!problem) return;
      setHint({ problem, level: 1 });
      void send(problem, { mode: 'hint', hintLevel: 1 });
    } else void send(text);
  };
  const nextHint = (level: 2 | 3 | 4) => {
    if (!hint) return;
    setHint({ ...hint, level });
    void send(hint.problem, { mode: 'hint', hintLevel: level, echo: level === 4 ? t('Show me the full solution.') : t('Next hint, please.') });
  };

  const lastHintLevel = [...entries].reverse().find((e) => e.mode === 'hint' && (e.role === 'assistant' || e.role === 'helper'));
  const hintStep = lastHintLevel && lastHintLevel.role === 'assistant' ? (lastHintLevel.hintLevel ?? 1) : 0;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{status === 'checking' ? t('Piko Tutor') : ai ? t('Piko AI Tutor') : t('Piko Study Helper')}</h1>
          <p className="muted">{t('Ask about any physics idea or problem.')}</p>
        </div>
        <span className={`badge tutor-status ${ai ? 'on' : ''}`} role="status" data-tutor-status={status}>
          <span className="dot" />
          {status === 'checking' ? t('Connecting…') : ai ? t('AI on') : t('Study helper')}
        </span>
      </div>

      {!ai && status !== 'checking' && (
        <p className="small muted row tutor-notice" data-tutor-notice>
          <CircleAlert size={15} style={{ flex: 'none' }} />
          <span>{t('AI explanations are temporarily unavailable. Piko answers from PhyLingo’s lessons and formulas.')}</span>
          {status === 'unreachable' && (
            <button className="btn btn-ghost btn-sm" onClick={refreshStatus}>
              <RotateCcw size={15} /> {t('Check again')}
            </button>
          )}
        </p>
      )}

      <div className="tutor-layout">
        <div className="stack">
          <div className="chip-row" role="radiogroup" aria-label={t('What do you need?')}>
            {TUTOR_MODES.map((m) => (
              <button key={m.id} role="radio" aria-checked={mode === m.id} className={`chip ${mode === m.id ? 'active' : ''}`} onClick={() => setMode(m.id)} data-mode={m.id}>
                <m.icon size={15} /> {t(m.label)}
              </button>
            ))}
          </div>
          <p className="small muted">{t(modeInfo.blurb)}</p>

          <div className="card tutor-thread" aria-live="polite">
            {entries.length === 0 && (
              <div className="empty-piko" style={{ padding: '24px 8px' }}>
                <Piko mood="learning" size={88} />
                <p>{t('Hi! I am Piko. What are you working on?')}</p>
              </div>
            )}
            {entries.map((e) =>
              e.role === 'user' ? (
                <div key={e.id} className="tutor-msg user">
                  {e.text}
                </div>
              ) : e.role === 'assistant' ? (
                <div key={e.id} className="tutor-msg assistant" data-tutor-reply={e.mode}>
                  {e.mode === 'diagnose' && e.category && (
                    <span className={`badge ${e.category === 'none' ? 'success' : 'danger'}`} style={{ marginBottom: 6 }}>
                      {e.category === 'none' ? t('Your answer looks right') : t(ERROR_CLASS_LABEL[e.category as ErrorClass] ?? e.category)}
                    </span>
                  )}
                  {e.mode === 'hint' && e.hintLevel && <span className="badge info" style={{ marginBottom: 6 }}>{e.hintLevel < 4 ? t('Hint {n} of 3', { n: e.hintLevel }) : t('Full solution')}</span>}
                  <Formatted text={e.text} />
                  {e.truncated && <p className="tiny muted">{t('(The answer was cut short. Ask the tutor to continue.)')}</p>}
                  <span className="tutor-source row" style={{ gap: 6, justifyContent: 'space-between' }}>
                    {t('AI answer — check important results against your lesson.')}
                    <ReportFlag type="tutor" item={{ kind: 'tutor-answer', id: String(e.id), label: t('AI tutor answer'), text: e.text.slice(0, 1400) }} label={t('Report this answer')} />
                  </span>
                </div>
              ) : e.role === 'helper' ? (
                <HelperCard key={e.id} result={e.result} mode={e.mode} />
              ) : e.role === 'solver' ? (
                <SolverCard key={e.id} result={e.result} mode={e.mode} />
              ) : (
                <div key={e.id} className="tutor-msg error row" style={{ gap: 8, alignItems: 'flex-start' }} role="alert">
                  <CircleAlert size={18} style={{ flex: 'none', marginTop: 2 }} />
                  <div className="stack-sm">
                    <span>{e.message}</span>
                    {e.retry && (
                      <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} onClick={e.retry} disabled={busy}>
                        <RotateCcw size={15} /> {t('Try again')}
                      </button>
                    )}
                  </div>
                </div>
              ),
            )}
            {busy && (
              <div className="tutor-msg assistant row" style={{ gap: 10 }}>
                <span className="typing-dots" aria-label={t('The tutor is writing')}>
                  <span />
                  <span />
                  <span />
                </span>
                <button className="btn btn-ghost btn-sm" onClick={() => abort.current?.abort()}>
                  <Square size={13} /> {t('Stop')}
                </button>
              </div>
            )}
            {mode === 'hint' && hint && hintStep > 0 && hintStep < 4 && !busy && (
              <div className="row-wrap" style={{ gap: 8 }}>
                {hintStep < 3 && (
                  <button className="btn btn-secondary btn-sm" onClick={() => nextHint((hintStep + 1) as 2 | 3)} data-next-hint>
                    <Lightbulb size={15} /> {t('Next hint ({n} of 3)', { n: hintStep + 1 })}
                  </button>
                )}
                <button className="btn btn-ghost btn-sm" onClick={() => nextHint(4)}>
                  {t('Show the full solution')}
                </button>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="tutor-input"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <label htmlFor="tutor-text" className="sr-only">
              {t('Your question')}
            </label>
            <textarea
              id="tutor-text"
              className="input"
              value={text}
              maxLength={MESSAGE_LIMIT}
              placeholder={t(modeInfo.placeholder)}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  submit();
                }
              }}
            />
            <button className="btn btn-primary" type="submit" disabled={busy || (!text.trim() && mode !== 'plan' && mode !== 'practice')} aria-label={t('Send')}>
              <Send size={18} />
            </button>
          </form>
          <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
            <span className="tiny faint">
              {text.length}/{MESSAGE_LIMIT} · {t('Enter to send, Shift+Enter for a new line')}
            </span>
            {entries.length > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={() => (setEntries([]), setHint(null))}>
                <Trash2 size={15} /> {t('Clear conversation')}
              </button>
            )}
          </div>
        </div>

        <aside className="stack">
          {mistakes.length > 0 && (
            <div className="card stack-sm">
              <h3 className="row" style={{ gap: 6 }}>
                <Stethoscope size={17} /> {t('Your recent mistakes')}
              </h3>
              <p className="tiny muted">{t('Pick one to ask why your answer was wrong.')}</p>
              {mistakes.map((m) => (
                <button
                  key={m.id}
                  className="popover-item"
                  style={{ textAlign: 'left', width: '100%' }}
                  onClick={() => {
                    setMode('diagnose');
                    setText(`${m.prompt}\n\n${t('My answer was: ')}`);
                    document.getElementById('tutor-text')?.focus();
                  }}
                >
                  <span className="small">
                    <strong>{t(m.lesson)}</strong>
                    <span className="tiny muted" style={{ display: 'block' }}>
                      {m.prompt.length > 90 ? m.prompt.slice(0, 90) + '…' : m.prompt}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
          <div className="card stack-sm">
            <h3 className="row" style={{ gap: 6 }}>
              <Eye size={17} /> {t('What the tutor sees')}
            </h3>
            <label className="row small" style={{ gap: 8 }}>
              <input type="checkbox" checked={share} onChange={(e) => setShare(e.target.checked)} /> {t('Share my learning progress with Piko')}
            </label>
            <p className="tiny muted">{t('Piko sees your question and this conversation. If you allow it, also the summary below. Never your name or e-mail.')}</p>
            <button className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => setShowContext(!showContext)} aria-expanded={showContext}>
              {showContext ? t('Hide summary') : t('Show summary')} <ChevronRight size={14} style={{ transform: showContext ? 'rotate(90deg)' : undefined }} />
            </button>
            {showContext && (
              <dl className="small stack-sm tutor-context" data-tutor-context>
                <div>
                  <dt className="tiny muted">{t('Level')}</dt>
                  <dd>{context.level}</dd>
                </div>
                {context.course && (
                  <div>
                    <dt className="tiny muted">{t('Course')}</dt>
                    <dd>{t(context.course)}</dd>
                  </div>
                )}
                {context.lesson && (
                  <div>
                    <dt className="tiny muted">{t('Current lesson')}</dt>
                    <dd>{t(context.lesson)}</dd>
                  </div>
                )}
                <div>
                  <dt className="tiny muted">{t('Weak topics')}</dt>
                  <dd>{context.weakTopics?.length ? context.weakTopics.map((w) => t(w)).join(', ') : t('None yet')}</dd>
                </div>
                <div>
                  <dt className="tiny muted">{t('Recent mistakes')}</dt>
                  <dd>{context.recentMistakes?.length ?? 0}</dd>
                </div>
              </dl>
            )}
          </div>
          <div className="card stack-sm">
            <h3 className="row" style={{ gap: 6 }}>
              <MessagesSquare size={17} /> {t('About the tutor')}
            </h3>
            <p className="tiny muted">
              {ai
                ? t('Answers are written by an AI model ({model}). AI can make mistakes, so check important results against your lessons.', { model: health?.model ?? '—' })
                : t('The study helper finds matching lessons, formulas and practice in PhyLingo’s course. It is not AI.')}{' '}
              {t('I know {n} formulas without AI, including: {list}', { n: SOLVER_SCOPE.length, list: SOLVER_SCOPE.slice(0, 12).join(' · ') })}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
