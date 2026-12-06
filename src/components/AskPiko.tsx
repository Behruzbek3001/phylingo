import { createPortal } from 'react-dom';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BookOpen, ChevronRight, Lightbulb, ListChecks, MessageCircleQuestion, Search, Sparkles, X } from 'lucide-react';
import type { Question } from '../types';
import { getLesson } from '../data/curriculum';
import { getExperiment } from '../lab/experiments';
import { correctAnswerText } from '../lesson/grading';
import { ERROR_CLASS_ADVICE, ERROR_CLASS_LABEL } from '../lesson/labels';
import { keywords } from '../services/studyHelper';
import { TutorError, askTutor, tutorConfigured, type TutorMode } from '../services/tutor';
import { useProgress } from '../state/store';
import { useT, type TFn } from '../i18n';
import { MathExpr, MathText } from './MathText';
import { Piko } from './Piko';

/** What Piko can see: the lesson, the question on screen, the learner's last answer, or the experiment. */
export interface AskPikoContext {
  lessonId?: string;
  question?: Question;
  /** The learner's checked answer to `question`, if they have checked one. */
  attempt?: { correct: boolean; response: string; errorClass?: string };
  experimentId?: string;
  /** In the laboratory: whether the guided run is finished (the worked analysis opens then). */
  experimentDone?: boolean;
  /** A Problem Solver problem. */
  problem?: { title: string; statement: string; hints: string[]; steps: string[]; answer: string; lessonId?: string };
}

type Action = 'simple' | 'hint' | 'example' | 'mistake' | 'solution';
const ACTIONS: { id: Action; label: string; icon: ReactNode }[] = [
  { id: 'simple', label: 'Explain this simply', icon: <Sparkles size={16} /> },
  { id: 'hint', label: 'Give me a hint', icon: <Lightbulb size={16} /> },
  { id: 'example', label: 'Show another example', icon: <BookOpen size={16} /> },
  { id: 'mistake', label: 'Help me understand my mistake', icon: <Search size={16} /> },
  { id: 'solution', label: 'Show the full solution', icon: <ListChecks size={16} /> },
];
const MODE: Record<Action, TutorMode> = { simple: 'explain', hint: 'hint', example: 'practice', mistake: 'diagnose', solution: 'solve' };

interface Answer {
  action: Action;
  level: number;
  /** Where the help came from, said plainly. */
  source: 'ai' | 'course' | 'course-fallback';
  model?: string;
  body: ReactNode;
}

/**
 * "Ask Piko": contextual help inside lessons, laboratory experiments and the Problem Solver.
 * With a tutor server configured, Piko's AI answers using only the content on screen. Without one, or
 * if it fails, the help comes from PhyLingo's own reviewed material for this lesson or experiment, and
 * the panel says so. Nothing is invented.
 */
export function AskPiko({ context, onRevealSolution, compact }: { context: AskPikoContext; onRevealSolution?: () => void; compact?: boolean }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className={`btn btn-secondary ${compact ? 'btn-sm' : ''} ask-piko-btn`} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={t('Ask Piko')}>
        <MessageCircleQuestion size={16} /> <span className="label-text">{t('Ask Piko')}</span>
      </button>
      {open && <PikoPanel context={context} onRevealSolution={onRevealSolution} onClose={() => setOpen(false)} />}
    </>
  );
}

function PikoPanel({ context, onRevealSolution, onClose }: { context: AskPikoContext; onRevealSolution?: () => void; onClose: () => void }) {
  const t = useT();
  const s = useProgress();
  const lang = s.settings.language;
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmSolution, setConfirmSolution] = useState(false);
  const hintLevel = useRef(0);
  const ref = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);

  // Escape closes; focus moves into the panel and back afterwards.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>('button')?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      abort.current?.abort();
      previous?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lesson = getLesson(context.lessonId ?? context.problem?.lessonId ?? '')?.lesson;
  const exp = context.experimentId ? getExperiment(context.experimentId) : undefined;
  const q = context.question;
  const solutionLocked = !!exp && !context.experimentDone;
  const needsConfirm = !!q && !context.attempt && !!onRevealSolution;

  async function run(action: Action) {
    if (action === 'solution' && needsConfirm && !confirmSolution) {
      setAnswer(null);
      setConfirmSolution(true);
      return;
    }
    setConfirmSolution(false);
    const level = action === 'hint' ? Math.min(3, hintLevel.current + 1) : 1;
    if (action === 'hint') hintLevel.current = level;
    const course = courseHelp(action, level, context, t);
    // The AI is asked only when it can add something; locked solutions stay locked.
    if (tutorConfigured() && !(action === 'solution' && solutionLocked) && !(action === 'mistake' && q && !context.attempt)) {
      setBusy(true);
      abort.current?.abort();
      abort.current = new AbortController();
      try {
        const reply = await askTutor({ mode: MODE[action], language: lang, message: tutorMessage(action, context, t), hintLevel: action === 'hint' ? (level as 1 | 2 | 3) : action === 'solution' ? 4 : undefined }, { signal: abort.current.signal, timeoutMs: 60_000 });
        setAnswer({ action, level, source: 'ai', model: reply.model, body: <Paragraphs text={reply.text} /> });
      } catch (e) {
        if (e instanceof TutorError && e.code === 'aborted') return;
        setAnswer({ action, level, source: 'course-fallback', body: course });
      } finally {
        setBusy(false);
      }
    } else setAnswer({ action, level, source: 'course', body: course });
  }

  return createPortal(
    <div className="piko-drawer-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="piko-drawer" role="dialog" aria-modal="true" aria-label={t('Ask Piko')} ref={ref}>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
          <div className="row" style={{ gap: 10 }}>
            <Piko mood={busy ? 'thinking' : 'happy'} size={52} />
            <div>
              <h2 style={{ margin: 0 }}>{t('Ask Piko')}</h2>
              <p className="small muted" style={{ margin: 0 }}>
                {lesson ? t(lesson.title) : exp ? t(exp.title) : context.problem ? t(context.problem.title) : ''}
              </p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label={t('Close')}>
            <X size={20} />
          </button>
        </div>

        <div className="piko-actions">
          {ACTIONS.map((a) => (
            <button key={a.id} className={`btn btn-ghost btn-sm piko-action ${answer?.action === a.id ? 'active' : ''}`} onClick={() => void run(a.id)} disabled={busy}>
              {a.icon} {t(a.label)}
            </button>
          ))}
        </div>

        {confirmSolution && (
          <div className="card card-tight piko-answer" role="alert">
            <p>{t('Seeing the full solution now means this question will not count towards your score. It will come back at the end of the lesson so you can try it on your own.')}</p>
            <div className="row-wrap">
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  onRevealSolution?.();
                  setConfirmSolution(true);
                  setAnswer({ action: 'solution', level: 1, source: 'course', body: courseHelp('solution', 1, context, t) });
                  setConfirmSolution(false);
                }}
              >
                {t('Show the solution')}
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => (setConfirmSolution(false), void run('hint'))}>
                {t('Give me a hint instead')}
              </button>
            </div>
          </div>
        )}

        {busy && <p className="small muted">{t('Piko is thinking…')}</p>}
        {answer && !busy && (
          <div className="card card-tight piko-answer" aria-live="polite">
            {answer.action === 'hint' && <span className="badge info" style={{ marginBottom: 6 }}>{t('Hint {n} of 3', { n: answer.level })}</span>}
            {answer.body}
            {answer.action === 'hint' && answer.level < 3 && (
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 8 }} onClick={() => void run('hint')}>
                {t('Next hint')} <ChevronRight size={14} />
              </button>
            )}
            <p className="tiny faint" style={{ marginTop: 10 }}>
              {answer.source === 'ai'
                ? t('Answered by Piko’s AI tutor. It saw only this question, nothing about you. Check important steps yourself.')
                : answer.source === 'course-fallback'
                  ? t('Piko’s AI tutor could not answer just now, so this help comes from the lesson itself.')
                  : t('This help comes from PhyLingo’s own lessons and worked examples.')}
            </p>
          </div>
        )}
        {!answer && !busy && !confirmSolution && <p className="small muted">{t('Choose what you need. Your work on the page stays as it is.')}</p>}
      </aside>
    </div>,
    document.body,
  );
}

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} style={{ whiteSpace: 'pre-line' }}>
            <MathText text={p} />
          </p>
        ))}
    </>
  );
}

/** The text sent to the AI tutor: the content on screen only, never anything about the learner. */
function tutorMessage(action: Action, c: AskPikoContext, t: TFn): string {
  const lesson = getLesson(c.lessonId ?? c.problem?.lessonId ?? '')?.lesson;
  const exp = c.experimentId ? getExperiment(c.experimentId) : undefined;
  const parts: string[] = [];
  if (lesson) parts.push(`Lesson: ${t(lesson.title)}`);
  if (exp) parts.push(`Laboratory experiment: ${t(exp.title)}. Objective: ${t(exp.objective)}`);
  if (c.problem) parts.push(`Problem: ${c.problem.statement}`);
  if (c.question) {
    parts.push(`Question: ${c.question.prompt}`);
    if (c.question.type === 'mcq') parts.push(`Options: ${c.question.options.join(' | ')}`);
  }
  if (action === 'mistake' && c.attempt) parts.push(`My answer: ${c.attempt.response}. The correct answer: ${c.question ? correctAnswerText(c.question) : ''}`);
  const ask = { simple: 'Explain the idea behind this simply.', hint: 'Give me a hint without the answer.', example: 'Show me another example like this, worked through.', mistake: 'Help me understand my mistake.', solution: 'Show the full solution step by step.' }[action];
  return `${ask}\n\n${parts.join('\n')}`.slice(0, 1900);
}

/** Help built from PhyLingo's own reviewed material. */
function courseHelp(action: Action, level: number, c: AskPikoContext, t: TFn): ReactNode {
  const lesson = getLesson(c.lessonId ?? c.problem?.lessonId ?? '')?.lesson;
  const exp = c.experimentId ? getExperiment(c.experimentId) : undefined;
  const q = c.question;
  const P = ({ children }: { children: string }) => (
    <p>
      <MathText text={children} />
    </p>
  );

  if (exp) {
    const related = exp.relatedLessons.map((id) => getLesson(id)?.lesson).find((l) => l?.worked);
    switch (action) {
      case 'simple':
        return (
          <>
            {exp.intro.map((p) => (
              <P key={p}>{p}</P>
            ))}
          </>
        );
      case 'hint':
        return level === 1 ? (
          <>
            <P>{exp.instructions.change}</P>
            <P>{exp.instructions.observe}</P>
          </>
        ) : level === 2 ? (
          <FormulaList formulas={exp.formulas.map((f) => ({ expr: f.expr, note: f.meaning }))} />
        ) : (
          <P>{exp.instructions.compare}</P>
        );
      case 'example':
        return related?.worked ? <Worked title={related.worked.title} steps={related.worked.steps} /> : <P>{exp.uses}</P>;
      case 'mistake':
        return c.attempt ? (
          <>
            <p>
              <strong>{t('Your prediction')}: </strong>
              <MathText text={c.attempt.response} />
            </p>
            <P>{exp.hypothesis.explanation}</P>
            <p className="small muted">{t('Compare this with your data table. If they disagree, trust the data and check that you changed only one variable.')}</p>
          </>
        ) : (
          <P>{t('Make a prediction first. Then Piko can compare it with what the physics says.')}</P>
        );
      case 'solution':
        return c.experimentDone ? (
          <>
            <P>{exp.hypothesis.explanation}</P>
            <P>{exp.conclusion.explanation}</P>
          </>
        ) : (
          <P>{t('The full worked analysis opens when you finish the guided experiment. Until then, ask for a hint.')}</P>
        );
    }
  }

  if (c.problem) {
    const p = c.problem;
    switch (action) {
      case 'simple':
        return lesson ? <Concept lessonId={lesson.id} text={p.statement} /> : <P>{p.statement}</P>;
      case 'hint':
        return <P>{p.hints[Math.min(level, p.hints.length) - 1] ?? p.steps[Math.min(level, p.steps.length) - 1] ?? p.statement}</P>;
      case 'example':
        return lesson?.worked ? <Worked title={lesson.worked.title} steps={lesson.worked.steps} /> : <P>{t('Open the related lesson for a worked example.')}</P>;
      case 'mistake':
        return c.attempt ? (
          <Mistake attempt={c.attempt} correct={p.answer} />
        ) : (
          <P>{t('Check an answer first. Then Piko can compare it with the correct one and point out what went wrong.')}</P>
        );
      case 'solution':
        return <Worked title={t('Full solution')} steps={[...p.steps, `${t('Answer')}: ${p.answer}`]} />;
    }
  }

  if (!lesson) return <P>{t('Piko has no material for this page yet.')}</P>;
  switch (action) {
    case 'simple':
      return <Concept lessonId={lesson.id} text={q?.prompt ?? ''} />;
    case 'hint': {
      const f = lesson.formulas[0];
      // A formula helps with a calculation; for a question about ideas, point to the matching concept instead.
      const calculation = !!q && (q.type === 'numeric' || /\d/.test(q.prompt));
      if (level === 1 && q?.hint) return <P>{q.hint}</P>;
      if (level <= 2 && q && !calculation) return <Concept lessonId={lesson.id} text={q.prompt} />;
      if (level <= 2 && f) return <FormulaList formulas={[{ expr: f.expr, note: f.note ?? f.name }]} />;
      if (q && !calculation) {
        // Last hint for an idea question: the lesson summary point closest to it.
        const words = keywords(q.prompt);
        const point = [...lesson.review].sort((a, b) => words.filter((w) => b.toLowerCase().includes(w)).length - words.filter((w) => a.toLowerCase().includes(w)).length)[0];
        return (
          <>
            <p className="small muted">{t('One of the key points of this lesson:')}</p>
            <P>{point}</P>
          </>
        );
      }
      return lesson.worked ? (
        <>
          <p className="small muted">{t('This is how the lesson’s worked example starts:')}</p>
          <P>{lesson.worked.steps[0]}</P>
        </>
      ) : (
        <P>{q?.hint ?? lesson.review[0]}</P>
      );
    }
    case 'example': {
      if (lesson.worked) return <Worked title={lesson.worked.title} steps={lesson.worked.steps} />;
      const other = lesson.questions.find((x) => x.id !== q?.id && x.type === 'numeric') ?? lesson.questions.find((x) => x.id !== q?.id);
      return other ? (
        <>
          <P>{other.prompt}</P>
          <p>
            <strong>{t('Answer')}: </strong>
            <MathText text={correctAnswerText(other)} />
          </p>
          <P>{other.explanation}</P>
        </>
      ) : (
        <P>{lesson.review[0]}</P>
      );
    }
    case 'mistake':
      if (!q || !c.attempt) return <P>{t('Check an answer first. Then Piko can compare it with the correct one and point out what went wrong.')}</P>;
      if (c.attempt.correct)
        return (
          <>
            <P>{t('Your answer was correct. Here is why it works:')}</P>
            <P>{q.explanation}</P>
          </>
        );
      return (
        <>
          <Mistake attempt={c.attempt} correct={correctAnswerText(q)} />
          <P>{q.explanation}</P>
        </>
      );
    case 'solution':
      if (!q) return lesson.worked ? <Worked title={lesson.worked.title} steps={lesson.worked.steps} /> : <P>{lesson.review.join(' ')}</P>;
      return (
        <>
          <p>
            <strong>{t('Answer')}: </strong>
            <MathText text={correctAnswerText(q)} />
          </p>
          <P>{q.explanation}</P>
        </>
      );
  }
}

function Concept({ lessonId, text }: { lessonId: string; text: string }) {
  const lesson = getLesson(lessonId)!.lesson;
  // The concept card that shares the most words with the question on screen.
  const words = keywords(text);
  const score = (s: string) => words.filter((w) => s.toLowerCase().includes(w.slice(0, Math.max(4, w.length - 2)))).length;
  const best = [...lesson.concepts].sort((a, b) => score(b.heading + ' ' + b.body) - score(a.heading + ' ' + a.body))[0];
  if (!best) return null;
  return (
    <>
      <h3 style={{ marginTop: 0 }}>{best.heading}</h3>
      <p>
        <MathText text={best.body} />
      </p>
    </>
  );
}

function FormulaList({ formulas }: { formulas: { expr: string; note: string }[] }) {
  const t = useT();
  return (
    <>
      <p className="small muted">{t('This formula connects the quantities in the question:')}</p>
      {formulas.map((f) => (
        <div key={f.expr} className="formula-chip" style={{ marginBottom: 6 }}>
          <MathExpr expr={f.expr} />
          <div className="small muted">
            <MathText text={f.note} />
          </div>
        </div>
      ))}
    </>
  );
}

function Worked({ title, steps }: { title: string; steps: string[] }) {
  return (
    <>
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      <ol className="worked-steps">
        {steps.map((s, i) => (
          <li key={i}>
            <MathText text={s} />
          </li>
        ))}
      </ol>
    </>
  );
}

function Mistake({ attempt, correct }: { attempt: NonNullable<AskPikoContext['attempt']>; correct: string }) {
  const t = useT();
  const cls = attempt.errorClass as keyof typeof ERROR_CLASS_LABEL | undefined;
  return (
    <>
      <p>
        <strong>{t('Your answer')}: </strong>
        <MathText text={attempt.response} />
        <br />
        <strong>{t('Correct answer')}: </strong>
        <MathText text={correct} />
      </p>
      {cls && ERROR_CLASS_LABEL[cls] && (
        <p className="small">
          <strong>{t(ERROR_CLASS_LABEL[cls])}: </strong>
          {t(ERROR_CLASS_ADVICE[cls])}
        </p>
      )}
    </>
  );
}
