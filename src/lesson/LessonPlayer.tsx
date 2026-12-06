import { getLesson } from '../data/curriculum';
import { track } from '../services/analytics';
import { TopicPhoto } from '../components/TopicPhoto';
import { savedPrediction } from './LessonOpening';
import { TryExperiment } from '../lab/TryExperiment';
import { ReportFlag } from '../components/ReportDialog';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Piko } from '../components/Piko';
import { LEVEL_NAMES, keyTerms } from '../data/curriculum';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Lightbulb, X, CircleCheck, CircleX, ChevronLeft, ChevronRight, Infinity as InfinityIcon, Clock, Target, Globe, FlaskConical, RotateCcw, Volume2, VolumeX, Image as ImageIcon } from 'lucide-react';
import type { ConceptCard, Formula, Lesson, LessonResume, Question, QuestionStage } from '../types';
import { QuestionView } from './QuestionView';
import { correctAnswerText, emptyResponse, grade, isComplete, parseNumber, responseText, type Response } from './grading';
import { RichText } from '../components/RichText';
import { ProgressBar } from '../components/ProgressBar';
import { Modal } from '../components/Modal';
import { Visual } from '../visuals';
import { actions, useProgress } from '../state/store';
import { sounds } from '../utils/sound';
import { classifyError } from '../state/mastery';
import type { SessionAnswer } from '../state/engine';
import { SIM_FOR_LESSON } from '../state/selectors';
import { getExperiment } from '../lab/experiments';
import { AskPiko } from '../components/AskPiko';
import { heartsInfo } from '../state/selectors';
import { useT, type TFn } from '../i18n';
import { ERROR_CLASS_ADVICE, ERROR_CLASS_LABEL } from './labels';
import { MathText, MathExpr } from '../components/MathText';
import { NarrateButton } from '../components/NarrateButton';
import { formulaSpeech, isMuted, setMuted, speakable, useGuidedSpeech } from '../services/narration';
import { useLang } from '../i18n';
import { MiniLabView } from './MiniLabView';
import { PikoCaption, PikoSpeaker } from '../components/PikoCaption';
import type { MiniLab } from '../types';
import { clearSession, idsOf, saveSession, type SavedSession } from './sessionResume';

export type Step =
  | { kind: 'intro'; lesson: Lesson; courseTitle: string; unitTitle: string }
  | { kind: 'concept'; card: ConceptCard; n: number; of: number }
  | { kind: 'formula'; formulas: Formula[] }
  | { kind: 'worked'; worked: { title: string; steps: string[] } }
  | { kind: 'visual'; visual: Lesson['visual'] }
  | { kind: 'question'; question: Question; lessonId: string; stage: QuestionStage | 'practice' | 'review' | 'challenge'; retry?: boolean }
  | { kind: 'minilab'; lab: MiniLab; lessonId: string }
  | { kind: 'review'; lesson: Lesson };

export interface SessionResult {
  correct: number;
  answered: number;
  mistakes: number;
  seconds: number;
  answers: SessionAnswer[];
}

interface Props {
  steps: Step[];
  /** 'lesson' costs hearts and re-queues missed questions; 'practice' and 'unit' do neither. */
  mode: 'lesson' | 'practice' | 'unit';
  title: string;
  lessonId?: string;
  resume?: LessonResume;
  /** v10: the level being played, shown in the header and saved with the place. */
  level?: { n: number; of: number };
  /** Lessons only: show the lesson's opening (picture, Piko, prediction) again. */
  onReplayOpening?: () => void;
  /** v9: challenges keep their place on this device (key, and the saved place to continue from). */
  session?: { key: string; saved?: SavedSession | null };
  exitTo: string;
  onFinish: (r: SessionResult) => void;
}

const STAGE_LABEL: Record<string, string> = { try: 'Try it', calculate: 'Calculate', quiz: 'Knowledge check', practice: 'Practice', review: 'Unit review', challenge: 'Unit challenge' };

export function LessonPlayer({ steps: initialSteps, mode, title, lessonId, resume, level, exitTo, onFinish, onReplayOpening, session }: Props) {
  const savedSession = session?.saved ?? null;
  const navigate = useNavigate();
  const progress = useProgress();
  const t = useT();

  // Rebuild any re-queued questions from a saved resume point.
  const [steps, setSteps] = useState<Step[]>(() => {
    if (!resume?.requeue.length) return initialSteps;
    const extra = resume.requeue
      .map((id) => initialSteps.find((s) => s.kind === 'question' && s.question.id === id))
      .filter(Boolean)
      .map((s) => ({ ...(s as Extract<Step, { kind: 'question' }>), retry: true }));
    return insertBeforeReview(initialSteps, extra);
  });
  const [index, setIndex] = useState(Math.min(resume?.stepIndex ?? savedSession?.stepIndex ?? 0, steps.length - 1));
  // v8: students can go back through earlier stages. `furthest` is the step they reached; anything
  // before it is shown read-only (their own answer and feedback, or the correct answer for steps
  // answered in an earlier sitting) and is never graded again.
  const [furthest, setFurthest] = useState(Math.min(resume?.stepIndex ?? savedSession?.furthest ?? 0, steps.length - 1));
  const records = useRef<Record<number, { response: Response; correct: boolean }>>(savedSession?.records ?? {});
  const reviewing = index < furthest;
  const [response, setResponse] = useState<Response | null>(null);
  const [checked, setChecked] = useState<null | boolean>(null);
  const [showHint, setShowHint] = useState(false);
  const [stats, setStats] = useState(savedSession?.stats ?? { correct: resume?.correct ?? 0, answered: resume?.answered ?? 0, mistakes: resume?.mistakes ?? 0 });
  const [requeued, setRequeued] = useState<string[]>(resume?.requeue ?? []);
  // v5: the first miss on a lesson question gives a clue and an immediate second try.
  const [miss, setMiss] = useState<{ stage: 'clue' | 'final' | 'recovered'; text: string } | null>(null);
  // A mini-lab step can be left only once all of its steps are done.
  const [labDone, setLabDone] = useState(false);
  // Questions whose full solution the learner opened before answering: they do not count towards the score.
  const [assisted, setAssisted] = useState<string[]>([]);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const [outOfHearts, setOutOfHearts] = useState(false);
  const startedAt = useRef(Date.now() - (savedSession?.seconds ?? resume?.seconds ?? 0) * 1000);
  const lang = useLang();
  const guided = progress.settings.narrationMode === 'guided';
  const [muted, setMutedState] = useState(isMuted());
  // Guided mode: Piko reads the opening question, explains a first miss with its clue, gives the
  // answer after the final miss, and sums up the mini-lab. Each line once; text stays on screen.
  const cur = steps[Math.min(index, steps.length - 1)];
  const guidedLine: [string | null, string[]] =
    cur.kind === 'intro'
      ? [`intro:${index}:${lang}`, [cur.lesson.hook ?? t(cur.lesson.tagline)]]
      : cur.kind === 'question' && miss?.stage === 'clue' && checked === false
        ? [`clue:${index}:${lang}`, [miss.text]]
        : cur.kind === 'question' && checked === false && (miss?.stage === 'final' || cur.retry || mode !== 'lesson')
          ? [`answer:${index}:${lang}`, [cur.question.explanation]]
          : cur.kind === 'minilab' && labDone
            ? [`lab:${index}`, [cur.lab.conclusion]]
            : [null, []];
  useGuidedSpeech(muted ? null : guidedLine[0], guidedLine[1], lang);
  // Guided mode, standard questions: after about 45 s without an answer, offer a hint once.
  const [offerHint, setOfferHint] = useState(false);
  useEffect(() => {
    setOfferHint(false);
    if (!guided || cur.kind !== 'question' || checked !== null) return;
    const id = setTimeout(() => setOfferHint(true), 45_000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, guided, checked, response]);
  useGuidedSpeech(offerHint && !showHint && !muted ? `hintoffer:${index}` : null, [t('Want a hint?')], lang);
  const answers = useRef<SessionAnswer[]>(savedSession?.answers ?? []);
  const step = steps[Math.min(index, steps.length - 1)];

  // Fresh response whenever we arrive on a question.
  useEffect(() => {
    const rec = records.current[index];
    // v9: an answered step always comes back answered (also the step the student went back from),
    // so Continue and Enter work; it is never graded twice.
    if (rec) {
      setResponse(rec.response);
      setChecked(rec.correct);
      setMiss(null);
      setLabDone(true);
      setShowHint(false);
      return;
    }
    setResponse(step.kind === 'question' ? emptyResponse(step.question) : null);
    setChecked(null);
    setMiss(null);
    setLabDone(index < furthest);
    setShowHint(step.kind === 'question' && progress.settings.autoHints);
    // Only reset when moving to a new step — re-queuing a missed question appends to `steps`
    // and must not wipe the feedback currently on screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // v9: after Back or Next the focus must not stay on the Back button, or Enter would press Back
  // again. Move it to the main footer button (Next / Continue), or release it so Enter checks.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const active = document.activeElement as HTMLElement | null;
      if (!active || !active.closest('.lesson-footer')) return;
      const primary = document.querySelector<HTMLElement>('.lesson-footer .footer-btn:not([disabled])');
      if (primary) primary.focus();
      else active.blur();
    });
    return () => cancelAnimationFrame(id);
  }, [index]);

  const elapsedSeconds = () => Math.min((Date.now() - startedAt.current) / 1000, steps.length * 120);

  const saveResume = useCallback(
    (nextIndex: number, s = stats, rq = requeued) => {
      if (mode === 'lesson' && lessonId) actions.saveResume(lessonId, { stepIndex: nextIndex, ...s, requeue: rq, total: steps.length, seconds: Math.round(elapsedSeconds()), ...(level ? { level: level.n } : {}) });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, lessonId, stats, requeued, steps.length],
  );

  // v9: challenges save their place after every change, so leaving and coming back continues here.
  const sessionIds = useRef(idsOf(initialSteps));
  useEffect(() => {
    if (!session) return;
    const recs = { ...records.current };
    if (step.kind === 'question' && checked !== null && response && !(checked === false && miss?.stage === 'clue')) recs[index] = { response, correct: checked };
    saveSession(session.key, { ...sessionIds.current, stepIndex: index, furthest: Math.max(furthest, index), stats, answers: answers.current, records: recs, seconds: Math.round(elapsedSeconds()), savedAt: Date.now() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, furthest, stats, checked]);

  const canCheck = step.kind === 'question' && response !== null && isComplete(step.question, response);

  // Each answer is graded once: a double tap, Enter plus a click, or re-rendering feedback never
  // grades (or costs a heart) twice.
  const graded = useRef(new Set<string>());
  // The button under the student's finger changes from Check to Try again / Continue: taps within
  // half a second of checking are the same burst of tapping, not a new decision.
  const checkedAt = useRef(0);
  const tooSoon = () => Date.now() - checkedAt.current < 500;
  const check = () => {
    if (step.kind !== 'question' || !response || !canCheck || checked !== null) return;
    const gradeKey = `${index}:${miss?.stage === 'clue' ? 'second' : 'first'}`;
    if (graded.current.has(gradeKey)) return;
    graded.current.add(gradeKey);
    checkedAt.current = Date.now();
    const q = step.question;
    const ok = grade(q, response);
    setChecked(ok);
    (ok ? sounds.correct : sounds.wrong)();
    const helped = assisted.includes(q.id);
    if (helped) {
      // Seen the solution first: no score, no heart lost, no mastery evidence; it comes back once to try unaided.
      setStats({ ...stats, answered: stats.answered + 1 });
      if (mode === 'lesson' && !step.retry && !requeued.includes(q.id)) {
        setRequeued([...requeued, q.id]);
        setSteps((cur) => insertBeforeReview(cur, [{ ...step, retry: true }]));
      }
      return;
    }
    // Second try straight after a clue: the miss is already recorded, so only the outcome is shown.
    if (miss?.stage === 'clue') {
      if (ok) {
        setStats({ ...stats, correct: stats.correct + 1 });
        setMiss({ stage: 'recovered', text: miss.text });
      } else {
        setMiss({ stage: 'final', text: miss.text });
        if (mode === 'lesson' && !step.retry && !requeued.includes(q.id)) {
          setRequeued([...requeued, q.id]);
          setSteps((cur) => insertBeforeReview(cur, [{ ...step, retry: true }]));
        }
      }
      return;
    }
    const nextStats = { correct: stats.correct + (ok ? 1 : 0), answered: stats.answered + 1, mistakes: stats.mistakes + (ok || step.retry ? 0 : 1) };
    setStats(nextStats);
    answers.current.push({ questionId: q.id, lessonId: step.lessonId, correct: ok });
    actions.recordAnswer({
      questionId: q.id,
      lessonId: step.lessonId,
      correct: ok,
      mode,
      qtype: q.type,
      response: ok ? undefined : responseText(q, response),
      correctResponse: ok ? undefined : correctAnswerText(q),
      errorClass: ok ? undefined : classifyError(q, step.lessonId, response.type === 'text' ? parseNumber(response.value) : null),
    });
    // A first miss in a lesson: a specific clue and one more try now (never the answer yet).
    if (!ok && mode === 'lesson' && !step.retry) {
      setMiss({ stage: 'clue', text: clueFor(q, response) });
      return;
    }
  };

  /** Back to the same question for the second try. */
  const tryAgain = () => {
    if (step.kind !== 'question' || tooSoon()) return;
    setResponse(emptyResponse(step.question));
    setChecked(null);
  };
  /** Gives up the second try: the full answer now, and the question once more at the end. */
  const showAnswer = () => {
    if (step.kind !== 'question' || !miss || tooSoon()) return;
    setMiss({ stage: 'final', text: miss.text });
    setChecked(false);
    if (!requeued.includes(step.question.id)) {
      setRequeued([...requeued, step.question.id]);
      setSteps((cur) => insertBeforeReview(cur, [{ ...step, retry: true }]));
    }
  };

  /** Keeps what the student answered on this step, so going back shows it unchanged. */
  const remember = () => {
    if (step.kind === 'question' && checked !== null && response && !(checked === false && miss?.stage === 'clue')) records.current[index] = { response, correct: checked };
  };
  const goBack = () => {
    if (index === 0 || tooSoon()) return;
    remember();
    setFurthest((f) => Math.max(f, index));
    sounds.tap();
    setIndex(index - 1);
  };

  const advance = () => {
    if (tooSoon()) return;
    if (reviewing) {
      // Reviewing an earlier stage: just move forward, nothing is graded or saved again.
      sounds.tap();
      setIndex(index + 1);
      return;
    }
    remember();
    if (mode === 'lesson' && checked === false && heartsInfo(progress).current <= 0) {
      saveResume(index + 1);
      setOutOfHearts(true);
      return;
    }
    const next = index + 1;
    if (next >= steps.length) {
      if (session) clearSession(session.key);
      onFinish({ ...stats, seconds: elapsedSeconds(), answers: answers.current });
      return;
    }
    sounds.tap();
    setFurthest((f) => Math.max(f, next));
    setIndex(next);
    saveResume(next);
  };

  // Enter = check / continue.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || confirmQuit || outOfHearts) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'BUTTON' || tag === 'A') return;
      e.preventDefault();
      if (reviewing) advance();
      else if (step.kind === 'question' && checked === null) check();
      else if (miss?.stage === 'clue' && checked === false) tryAgain();
      else advance();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const quit = () => {
    if (mode === 'lesson') saveResume(index);
    if (mode === 'lesson' && lessonId) track('level_quit', `${lessonId}:${level?.n ?? 0}`);
    actions.addStudyTime(elapsedSeconds());
    navigate(exitTo);
  };

  // v10: the bar never moves backwards. A "Second chance" step lengthens the lesson, so the share
  // done could shrink; the bar holds its furthest point instead.
  const barMax = useRef(0);
  const pct = Math.max(barMax.current, index / steps.length);
  barMax.current = pct;
  const classified = step.kind === 'question' && checked === false ? progress.mistakes[step.question.id]?.errorClass : undefined;

  return (
    <div className="lesson-shell">
      <header className="lesson-top">
        <button className="icon-btn" onClick={() => (index === 0 && stats.answered === 0 ? quit() : setConfirmQuit(true))} aria-label={t('Quit')}>
          <X size={22} />
        </button>
        <ProgressBar value={pct} size="lg" label={level ? `${title} · ${t('Level {n} of {of}', { n: level.n, of: level.of })}` : title} />
        {level && (
          <span className="level-chip" data-level={level.n}>
            {t('Level {n}/{of}', { n: level.n, of: level.of })}
          </span>
        )}
        {(step.kind === 'question' ? step.lessonId : lessonId) && (
          <AskPiko
            compact
            context={{
              lessonId: step.kind === 'question' ? step.lessonId : lessonId,
              question: step.kind === 'question' ? step.question : undefined,
              attempt: step.kind === 'question' && checked !== null && response ? { correct: checked, response: responseText(step.question, response), errorClass: classified } : undefined,
            }}
            onRevealSolution={step.kind === 'question' && checked === null ? () => setAssisted((a) => (a.includes(step.question.id) ? a : [...a, step.question.id])) : undefined}
          />
        )}
        {guided && (
          <button
            className="icon-btn"
            onClick={() => {
              setMuted(!muted);
              setMutedState(!muted);
            }}
            aria-label={muted ? t('Unmute Piko') : t('Mute Piko')}
            aria-pressed={muted}
          >
            {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        )}
        <div className="lesson-hearts" aria-label={mode !== 'lesson' ? t('No hearts are lost here') : heartsInfo(progress).unlimited ? t('Unlimited hearts') : t('{n} hearts', { n: heartsInfo(progress).current })}>
          <Heart size={22} fill="currentColor" />
          {mode === 'lesson' && !heartsInfo(progress).unlimited ? Math.max(0, heartsInfo(progress).current) : <InfinityIcon size={18} />}
        </div>
      </header>

      <main className={`lesson-body ${reviewing ? 'reviewing' : ''}`} key={index} data-reviewing={reviewing}>
        {reviewing && <ReviewNote step={step} answered={!!records.current[index]} t={t} />}
        {step.kind === 'minilab' ? (
          <MiniLabView key={index} lab={step.lab} onDone={() => setLabDone(true)} speakerId={`lab:${index}`} />
        ) : (
          <div inert={reviewing && step.kind === 'question'} className="step-wrap">
            <StepView step={step} response={response} setResponse={setResponse} checked={checked} showHint={showHint} lessonId={lessonId} t={t} introId={`intro:${index}:${lang}`} lang={lang} onReplayOpening={onReplayOpening} />
          </div>
        )}
      </main>

      <footer className={`lesson-footer ${checked === true ? 'is-correct' : checked === false ? 'is-wrong' : ''}`}>
        <div className="lesson-footer-inner">
          {step.kind === 'question' && checked === false && miss?.stage === 'clue' ? (
            <div className="feedback" role="status" data-feedback="clue">
              <div className="feedback-title">
                <CircleX size={26} />
                <span>{t('Not quite — have another go')}</span>
              </div>
              <PikoCaption id={`clue:${index}:${lang}`} lines={[miss.text]} />
            </div>
          ) : step.kind === 'question' && checked !== null ? (
            <Feedback question={step.question} correct={checked} errorClass={classified} t={t} secondTry={miss?.stage === 'recovered'} speakerId={`answer:${index}:${lang}`} />
          ) : (
            <div className="footer-meta">
              {step.kind === 'question' ? (
                !showHint && (
                  <>
                  {offerHint && <PikoSpeaker id={`hintoffer:${index}`} compact size={40} mood="thinking" pose="chin" text={t('Want a hint?')} />}
                  <button className={`btn btn-ghost btn-sm ${offerHint ? 'hint-offer' : ''}`} onClick={() => setShowHint(true)}>
                    <Lightbulb size={16} /> {offerHint ? t('Want a hint?') : t('Hint')}
                  </button>
                  </>
                )
              ) : (
                <span className="small faint">{stepCaption(step, t)}</span>
              )}
            </div>
          )}
          {index > 0 && !(step.kind === 'question' && checked === false && miss?.stage === 'clue') && (
            <button className="btn btn-ghost footer-back" onClick={goBack} data-lesson-back aria-label={t('Back to the previous stage')}>
              <ChevronLeft size={18} /> <span>{t('Back')}</span>
            </button>
          )}
          {reviewing ? (
            <button className="btn btn-primary btn-lg footer-btn" onClick={advance} autoFocus data-lesson-next>
              {t('Next')} <ChevronRight size={18} />
            </button>
          ) : step.kind === 'question' && checked === null ? (
            <button className="btn btn-primary btn-lg footer-btn" disabled={!canCheck} onClick={check}>
              {t('Check')}
            </button>
          ) : step.kind === 'question' && checked === false && miss?.stage === 'clue' ? (
            <div className="footer-pair">
              <button className="btn btn-ghost" onClick={showAnswer}>
                {t('Show the answer')}
              </button>
              <button className="btn btn-primary btn-lg footer-btn" onClick={tryAgain} autoFocus>
                <RotateCcw size={18} /> {t('Try again')}
              </button>
            </div>
          ) : (
            <button className={`btn btn-lg footer-btn ${checked === false ? 'btn-danger' : checked ? 'btn-success' : 'btn-primary'}`} onClick={advance} autoFocus disabled={step.kind === 'minilab' && !labDone}>
              {index + 1 >= steps.length ? t('Finish') : step.kind === 'intro' ? t('Start') : t('Continue')} <ChevronRight size={18} />
            </button>
          )}
        </div>
      </footer>

      {confirmQuit && (
        <Modal onClose={() => setConfirmQuit(false)} label={t('Leave this session?')}>
          <div className="stack" style={{ textAlign: 'center' }}>
            <h2>{t('Leave this session?')}</h2>
            <p className="muted">{mode === 'lesson' || session ? t('Your place is saved — you can pick up exactly where you left off.') : t('Progress in this session will be lost. Answers already given still count towards your statistics.')}</p>
            <button className="btn btn-primary" onClick={() => setConfirmQuit(false)}>
              {t('Keep learning')}
            </button>
            <button className="btn btn-ghost" onClick={quit} style={{ color: 'var(--danger)' }}>
              {t('Quit')}
            </button>
          </div>
        </Modal>
      )}
      {outOfHearts && (
        <Modal onClose={quit} label={t('You ran out of hearts')}>
          <div className="stack" style={{ textAlign: 'center' }}>
            <Heart size={56} color="var(--heart)" style={{ margin: '0 auto' }} />
            <h2>{t('You ran out of hearts')}</h2>
            <p className="muted">{t('Mistakes are how physicists learn. Your place in this lesson is saved. Complete a practice session to earn a heart, or wait — one heart comes back every 4 hours.')}</p>
            <button className="btn btn-primary" onClick={() => navigate('/practice/session?mode=mistakes')}>
              {t('Review my mistakes (+1 heart)')}
            </button>
            <button className="btn btn-ghost" onClick={quit}>
              {t('Back to learning path')}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/** Shown on an earlier stage: what the student is looking at, and the answer for steps from an earlier sitting. */
function ReviewNote({ step, answered, t }: { step: Step; answered: boolean; t: TFn }) {
  return (
    <div className="review-note" role="note" data-review-note>
      <strong>{t('Looking back')}</strong>
      <span className="small">
        {step.kind === 'question'
          ? answered
            ? t('This is how you answered. It is not graded again.')
            : t('You answered this in an earlier sitting. Here is the correct answer.')
          : t('You can read this again. Press Next to go forward.')}
      </span>
      {step.kind === 'question' && !answered && (
        <span className="small">
          <strong>{t('Answer')}:</strong> {correctAnswerText(step.question)} · {step.question.explanation}
        </span>
      )}
    </div>
  );
}

function insertBeforeReview(steps: Step[], extra: Step[]): Step[] {
  const r = steps.findIndex((s) => s.kind === 'review');
  if (r === -1) return [...steps, ...extra];
  return [...steps.slice(0, r), ...extra, ...steps.slice(r)];
}

function stepCaption(step: Step, t: TFn) {
  switch (step.kind) {
    case 'intro':
      return t('Lesson overview');
    case 'concept':
      return t('Concept {n} of {of}', { n: step.n, of: step.of });
    case 'formula':
      return t('Key formulas');
    case 'visual':
      return t('Explore the model');
    case 'review':
      return t('Lesson review');
    case 'minilab':
      return t('Finish every step of the mini-lab to continue');
    default:
      return '';
  }
}

function StepView({ step, response, setResponse, checked, showHint, lessonId, t, introId, lang, onReplayOpening }: { step: Step; response: Response | null; setResponse: (r: Response) => void; checked: boolean | null; showHint: boolean; lessonId?: string; t: TFn; introId: string; lang: string; onReplayOpening?: () => void }) {
  switch (step.kind) {
    case 'intro':
      return (
        <div className="step">
          <div className="row-wrap" style={{ gap: 8 }}>
            <span className="badge primary">{t(step.courseTitle)}</span>
            <span className="badge">{t(step.unitTitle)}</span>
            <span className="badge">
              <Clock size={12} /> {t('about {n} min', { n: step.lesson.minutes ?? 6 })}
            </span>
            <span className={`badge level-${step.lesson.level ?? 2}`}>{t(LEVEL_NAMES[(step.lesson.level ?? 2) - 1])}</span>
          </div>
          <div className="lesson-hero">
            <div style={{ minWidth: 0 }}>
              <h1>{t(step.lesson.title)}</h1>
              {step.lesson.hook ? (
                <p className="lesson-hook">
                  <MathText text={step.lesson.hook} />
                </p>
              ) : (
                <p className="concept-body" style={{ fontSize: '1.08rem' }}>
                  {t(step.lesson.tagline)}
                </p>
              )}
              <NarrateButton id={introId} showAvailability parts={[t(step.lesson.title), step.lesson.hook ?? t(step.lesson.tagline), ...(step.lesson.objectives ?? []), step.lesson.realWorld ?? ''].map(speakable)} />
            </div>
            <Piko mood="learning" size={96} />
          </div>
          {onReplayOpening ? (
            <div className="opening-replay" data-opening-replay>
              {savedPrediction(step.lesson.id) && (
                <span className="hint-box" style={{ flex: '1 1 260px', margin: 0 }}>
                  <Lightbulb size={16} /> {t('Your prediction: {p}', { p: savedPrediction(step.lesson.id) })}
                </span>
              )}
              <button type="button" className="btn btn-ghost btn-sm" onClick={onReplayOpening}>
                <ImageIcon size={16} /> {t('Watch the opening again')}
              </button>
            </div>
          ) : (
            <TopicPhoto courseId={getLesson(step.lesson.id)?.course.id} unitId={getLesson(step.lesson.id)?.unit.id} />
          )}
          {!!step.lesson.objectives?.length && (
            <div className="card">
              <div className="eyebrow row" style={{ gap: 6, marginBottom: 8 }}>
                <Target size={14} /> {t('After this lesson you will be able to')}
              </div>
              <ul className="objective-list">
                {step.lesson.objectives.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          )}
          <TryExperiment lessonId={step.lesson.id} />
          {step.lesson.realWorld && (
            <div className="hint-box" style={{ background: 'var(--info-soft)' }}>
              <Globe size={18} style={{ color: 'var(--info)' }} />
              <span>
                <strong>{t('In the real world')}: </strong>
                {step.lesson.realWorld}
              </span>
            </div>
          )}
          {keyTerms(step.lesson).length > 0 && (
            <div>
              <div className="eyebrow" style={{ marginBottom: 8 }}>
                {t('Key terms you will meet')}
              </div>
              <div className="row-wrap" style={{ gap: 6 }}>
                {keyTerms(step.lesson).map((term) => (
                  <span key={term} className="badge">
                    {term}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    case 'concept':
      return (
        <div className="step step-concept">
          <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <span className="badge primary">{t('Concept {n} of {of}', { n: step.n, of: step.of })}</span>
            <NarrateButton id={`${lessonId}:concept:${step.n}`} parts={[speakable(step.card.heading), speakable(step.card.body)]} />
          </div>
          <h1>{step.card.heading}</h1>
          <p className="concept-body">
            <RichText text={step.card.body} />
          </p>
        </div>
      );
    case 'formula':
      return (
        <div className="step">
          <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <span className="badge primary">{t('Key formulas')}</span>
            <NarrateButton id={`${lessonId}:formulas`} parts={step.formulas.flatMap((f) => [speakable(f.name), formulaSpeech(f.expr, f.vars, lang === 'uz' ? 'uz' : 'en'), f.note ? speakable(f.note) : ''])} />
          </div>
          <h1>{t('The maths behind it')}</h1>
          <div className="stack">
            {step.formulas.map((f) => (
              <FormulaCard key={f.name} f={f} />
            ))}
          </div>
        </div>
      );
    case 'worked':
      return (
        <div className="step">
          <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <span className="badge primary">{t('Worked example')}</span>
            <NarrateButton id={`${lessonId}:worked`} parts={[speakable(step.worked.title), ...step.worked.steps.map(speakable)]} />
          </div>
          <h1>{step.worked.title}</h1>
          <p className="muted">{t('Follow each line before you try one yourself.')}</p>
          <ol className="worked-steps">
            {step.worked.steps.map((line) => (
              <li key={line}><MathText text={line} /></li>
            ))}
          </ol>
        </div>
      );
    case 'visual':
      return (
        <div className="step step-wide">
          <span className="badge primary">{t('See it')}</span>
          <h1>{t('Explore the model')}</h1>
          <p className="muted">{step.visual.caption}</p>
          <div className="card visual-card">
            <Visual kind={step.visual.kind} params={step.visual.params} />
          </div>
        </div>
      );
    case 'question': {
      const q = step.question;
      return (
        <div className={`step ${q.type === 'graph' || q.type === 'match' ? 'step-wide' : ''}`}>
          <div className="row-wrap" style={{ gap: 8 }}>
            <span className={`badge ${step.retry ? 'xp' : 'info'}`}>{step.retry ? t('Second chance') : q.predict ? t('Predict') : t(STAGE_LABEL[step.stage])}</span>
            <span className="badge">{t(QUESTION_TYPE_LABEL[q.type])}</span>
            {q.practical && (
              <span className="badge practical" data-practical>
                {t('Practical')}
              </span>
            )}
            <span style={{ marginLeft: 'auto' }}>
              <ReportFlag type="question" item={{ kind: 'question', id: q.id, label: `${step.lessonId ?? ''} · ${q.id}`, text: q.prompt }} label={t('Report this question')} />
            </span>
          </div>
          {q.visual && (
            <div className="question-visual" data-question-visual={q.visual.kind}>
              <Visual kind={q.visual.kind} params={q.visual.params} />
            </div>
          )}
          <h2 className="question-prompt"><MathText text={q.prompt} /></h2>
          {response && <QuestionView q={q} response={response} onChange={setResponse} checked={checked !== null} />}
          {showHint && checked === null && (
            <div className="hint-box">
              <Lightbulb size={18} />
              <span><MathText text={q.hint} /></span>
            </div>
          )}
        </div>
      );
    }
    case 'review': {
      const sim = lessonId ? SIM_FOR_LESSON[lessonId] : undefined;
      return (
        <div className="step">
          <span className="badge success">{t('Lesson review')}</span>
          <h1>{t('What you learned')}</h1>
          <ul className="review-list">
            {step.lesson.review.map((r) => (
              <li key={r}>
                <CircleCheck size={20} />
                <span><MathText text={r} /></span>
              </li>
            ))}
          </ul>
          <div className="formula-recap">
            {step.lesson.formulas.map((f) => (
              <div key={f.name} className="formula-chip">
                <MathExpr expr={f.expr} />
              </div>
            ))}
          </div>
          {step.lesson.teaser && (
            <div className="card lesson-teaser">
              <div className="eyebrow">{t('Come back tomorrow')}</div>
              <p style={{ margin: 0 }}>
                <MathText text={step.lesson.teaser} />
              </p>
            </div>
          )}
          {sim && (
            <Link to={`/lab/${sim}`} state={{ fromLesson: lessonId }} className="rec-item" style={{ margin: 0, border: '1px solid var(--border)' }}>
              <span className="rec-icon rec-simulation">
                <FlaskConical size={18} />
              </span>
              <span style={{ flex: 1 }}>
                <strong style={{ display: 'block' }}>{t('Try it in the Laboratory')}: {t(getExperiment(sim)?.title ?? '')}</strong>
                <span className="small muted">{t('Your place in this lesson is saved, so you can come back to it.')}</span>
              </span>
            </Link>
          )}
        </div>
      );
    }
  }
}

export function FormulaCard({ f }: { f: Formula }) {
  const t = useT();
  return (
    <div className="card formula-card">
      <div className="eyebrow">{f.name}</div>
      <div className="formula-expr"><MathExpr expr={f.expr} meanings={Object.fromEntries(f.vars.map((v) => [v.sym, v.meaning]))} /></div>
      <table className="var-table">
        <thead>
          <tr>
            <th scope="col" className="tiny faint">{t('Symbol')}</th>
            <th scope="col" className="tiny faint">{t('What it means')}</th>
            <th scope="col" className="tiny faint">{t('Unit')}</th>
          </tr>
        </thead>
        <tbody>
          {f.vars.map((v) => (
            <tr key={v.sym}>
              <td className="var-sym"><MathExpr expr={v.sym} /></td>
              <td><MathText text={v.meaning} /></td>
              <td className="faint var-unit">{v.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {f.note && (
        <p className="small muted formula-note">
          <strong>{t('When it applies')}:</strong> <MathText text={f.note} />
        </p>
      )}
    </div>
  );
}

export const QUESTION_TYPE_LABEL: Record<Question['type'], string> = {
  mcq: 'Multiple choice',
  formula: 'Choose the formula',
  graph: 'Read the graph',
  truefalse: 'True or false',
  fill: 'Fill in the value',
  numeric: 'Calculation',
  match: 'Match',
  order: 'Order the steps',
  spot: 'Find the mistake',
  tiles: 'Build the equation',
  pickgraph: 'Pick the graph',
  arrow: 'Tap the arrow',
};

/**
 * The clue after a first miss: feedback written for this exact wrong answer when there is one
 * (e.g. +40 m for −40 m), otherwise the question's common-mistake note, otherwise its hint.
 * It never gives the answer away.
 */
function clueFor(q: Question, r: Response): string {
  // Feedback written for the option the student picked (e.g. +150 m when north is positive).
  if ('optionFeedback' in q && q.optionFeedback && r.type === 'choice' && r.index !== null && q.optionFeedback[r.index]) return q.optionFeedback[r.index]!;
  if (q.type === 'numeric' && q.diagnoses && r.type === 'text') {
    const n = parseNumber(r.value);
    const d = n === null ? undefined : q.diagnoses.find((x) => Math.abs(n - x.answer) <= Math.max(1e-9, Math.abs(x.answer) * (q.tolerance ?? 0.02)));
    if (d) return d.text;
  }
  return q.hint || q.mistake || '';
}

function Feedback({ question, correct, errorClass, t, secondTry, speakerId }: { question: Question; correct: boolean; errorClass?: string; t: TFn; secondTry?: boolean; speakerId: string }) {
  return (
    <div className="feedback" role="status">
      <div className="feedback-title">
        {correct ? <CircleCheck size={26} /> : <CircleX size={26} />}
        <span>{correct ? (secondTry ? t('Right on the second try!') : t(pickPraise(question.id))) : t('Not quite')}</span>
        {!correct && errorClass && errorClass !== 'unclassified' && <span className="badge danger">{t(ERROR_CLASS_LABEL[errorClass as keyof typeof ERROR_CLASS_LABEL])}</span>}
      </div>
      {/* Piko speaks the explanation (Guided plays the same speaker id), or acknowledges a corrected retry. */}
      <PikoSpeaker
        id={speakerId}
        compact
        size={48}
        mood={correct ? 'happy' : 'thinking'}
        pose={correct ? (secondTry ? 'nod' : 'none') : 'chin'}
        text={correct && secondTry ? t('You corrected it — that is exactly the step that was missing.') : undefined}
        lines={[question.explanation]}
      />
      {/* The specific mistake comes first; general advice for the error type only when there is none. */}
      {!correct && question.mistake && (
        <p className="feedback-mistake">
          <MathText text={question.mistake} />
        </p>
      )}
      {!correct && !question.mistake && errorClass && errorClass !== 'unclassified' && <p className="feedback-encourage">{t(ERROR_CLASS_ADVICE[errorClass as keyof typeof ERROR_CLASS_ADVICE])}</p>}
      {!correct && (
        <p className="feedback-answer">
          <strong>{t('Correct answer')}:</strong>{' '}
          {question.type === 'numeric' || question.type === 'fill' ? (
            <MathExpr expr={correctAnswerText(question)} className="math-inline" />
          ) : question.type === 'truefalse' ? (
            <span>{t(correctAnswerText(question))}</span>
          ) : (
            <span><MathText text={correctAnswerText(question)} /></span>
          )}
        </p>
      )}
      <p className="feedback-why">
        <strong>{t('Why')}: </strong>
        <MathText text={question.explanation} />
      </p>
      {question.type === 'numeric' && (
        <ol className="solution-steps">
          {question.steps.map((s) => (
            <li key={s}><MathText text={s} /></li>
          ))}
        </ol>
      )}
    </div>
  );
}

const PRAISE = ['Correct!', 'Nicely done!', 'Exactly right!', 'Great thinking!', 'Spot on!'];
function pickPraise(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0;
  return PRAISE[Math.abs(h) % PRAISE.length];
}
