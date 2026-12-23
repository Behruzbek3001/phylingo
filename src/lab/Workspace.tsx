import {notebookColumns} from '../physics/liveLabs'
import {useLang} from '../i18n'
import {Guide,Credits,photo} from '../sims/Guide'
import { LabPiko } from '../components/PikoContexts';
import { labPassed } from '../state/selectors';
import { LAB_PASS } from '../state/config';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { BookOpen, Check, ChevronLeft, ChevronRight, CircleCheck, CircleX, ClipboardList, Clock, FlaskConical, Lightbulb, Lock, Plus, RotateCcw, Target, Trash2, Zap } from 'lucide-react';
import type { ExperimentTrial, Question } from '../types';
import { getExperiment } from './experiments';
import type { ExperimentDef } from './types';
import { SIM_COMPONENTS } from './registry';
import { LabQuestion } from './LabQuestion';
import type { Snapshot } from '../sims/shared';
import { Chart } from '../components/Chart';
import { getLesson } from '../data/curriculum';
import { actions, progressStore, useProgress } from '../state/store';
import type { LessonSummary } from '../state/engine';
import { XP } from '../state/config';
import { tNow, useT, type TFn } from '../i18n';
import { usePlan } from '../services/plans';
import { labUnlocked, tierPlanName } from './access';
import { formatDuration } from '../utils/date';
import { MathText, MathExpr } from '../components/MathText';
import { sounds } from '../utils/sound';
import { AskPiko } from '../components/AskPiko';

type Stage = 'intro' | 'hypothesis' | 'experiment' | 'analysis' | 'conclusion' | 'assessment' | 'results';
const STAGES: { id: Stage; label: string }[] = [
  { id: 'intro', label: 'Objective' },
  { id: 'hypothesis', label: 'Prediction' },
  { id: 'experiment', label: 'Experiment' },
  { id: 'analysis', label: 'Analysis' },
  { id: 'conclusion', label: 'Comparison' },
  { id: 'assessment', label: 'Assessment' },
  { id: 'results', label: 'Completion' },
];
const MAX_TRIALS = 12;

const distinct = (trials: ExperimentTrial[], key: string) => new Set(trials.map((x) => +x.values[key].toFixed(4))).size;

export function Workspace() {
  const { simId = '' } = useParams();
  const def = getExperiment(simId);
  const plan = usePlan();
  if (!def) return <Navigate to="/lab" replace />;
  // v7: Plus and Pro extension studies follow the server's entitlement.
  if (def.tier && !plan.loaded) return <div className="page"><p className="muted">{tNow('Checking your plan…')}</p></div>;
  if (def.tier && !labUnlocked(def, plan.plan)) return <LockedStudy def={def} />;
  return <WorkspaceInner key={def.id} def={def} />;
}

function LockedStudy({ def }: { def: ExperimentDef }) {
  const t = useT();
  return (
    <div className="page" style={{ maxWidth: 620 }} data-lab-locked={def.id}>
      <div className="card stack">
        <div className="eyebrow row" style={{ gap: 6 }}>
          <Lock size={14} /> {def.tier === 'pro' ? t('Pro extension') : t('Plus extension')}
        </div>
        <h1>{t(def.title)}</h1>
        <p>{t(def.objective)}</p>
        <p className="small muted">{t('This extension study is part of {plan}. The core lab for these lessons stays open to everyone.', { plan: t(tierPlanName(def.tier!)) })}</p>
        <div className="row-wrap">
          <Link className="btn btn-primary" to="/plans">
            {t('See plans')}
          </Link>
          <Link className="btn btn-ghost" to="/lab">
            {t('Back to the Laboratory')}
          </Link>
        </div>
      </div>
    </div>
  );
}

function WorkspaceInner({ def }: { def: ExperimentDef }) {
  const t = useT();
  const progress = useProgress();
  const record = progress.experiments[def.id];
  const Sim = SIM_COMPONENTS[def.id];
  const reference = photo(def);
  const bridge = useRef<(() => Snapshot) | null>(null);
  const [mode, setMode] = useState<'guided' | 'free'>('guided');
  const [stage, setStage] = useState<Stage>('intro');
  const [prediction, setPrediction] = useState<number | null>(null);
  const [trials, setTrials] = useState<ExperimentTrial[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [analysisQs, setAnalysisQs] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [note, setNote] = useState('');
  const [result, setResult] = useState<{ summary: LessonSummary; seconds: number; correct: number; total: number } | null>(null);
  const startedAt = useRef(Date.now());
  const interacted = useRef(false);
  const top = useRef<HTMLDivElement>(null);
  // Arrived from the end of a lesson: offer a way back (the lesson keeps its place, so it resumes there).
  const fromLessonId = (useLocation().state as { fromLesson?: string } | null)?.fromLesson;
  const fromLesson = fromLessonId ? getLesson(fromLessonId) : undefined;

  // Opening an experiment adds it to "recently opened"; time spent counts as study time.
  useEffect(() => {
    const s = progressStore.get();
    progressStore.set({ ...s, labRecent: [def.id, ...s.labRecent.filter((x) => x !== def.id)].slice(0, 6) });
    const start = Date.now();
    return () => actions.addStudyTime(Math.min((Date.now() - start) / 1000, 20 * 60));
  }, [def.id]);

  const go = (s: Stage) => {
    setStage(s);
    setMessage(null);
    top.current?.scrollIntoView({ block: 'start' });
  };
  const markExplored = () => {
    if (interacted.current) return;
    interacted.current = true;
    actions.exploreSimulation(def.id);
  };

  const recordTrial = () => {
    sounds.measure();
    const snap = bridge.current?.();
    if (!snap) return;
    if (typeof snap === 'string') return setMessage(t(snap));
    if (def.trialRule && !def.trialRule.test(snap)) return setMessage(t(def.trialRule.message));
    if (trials.length >= MAX_TRIALS) return setMessage(t('The table is full. Delete a trial to record another.'));
    setTrials([...trials, { values: snap }]);
    setMessage(null);
  };

  const nDistinct = distinct(trials, def.vary.key);
  const enoughData = trials.length >= def.minTrials && nDistinct >= def.minTrials;
  const conclusionQ: Question = useMemo(() => ({ id: `lab-${def.id}-conclusion`, type: 'mcq', ...def.conclusion, hint: '' }), [def]);
  const hypothesisQ: Question = useMemo(() => ({ id: `lab-${def.id}-hypothesis`, type: 'mcq', ...def.hypothesis, hint: '' }), [def]);
  const answered = (qs: Question[]) => qs.every((q) => q.id in answers);
  const setAnswer = (id: string, ok: boolean) => setAnswers((a) => ({ ...a, [id]: ok }));

  const toAnalysis = () => {
    // The analysis questions are built from the data recorded so far.
    setAnalysisQs(def.analysis(trials));
    setAnswers((a) => Object.fromEntries(Object.entries(a).filter(([k]) => !k.startsWith(`lab-${def.id}-a`))));
    go('analysis');
  };

  const finish = () => {
    const graded = [...analysisQs, conclusionQ, ...def.assessment];
    const correct = graded.filter((q) => answers[q.id]).length;
    const seconds = Math.min((Date.now() - startedAt.current) / 1000, 30 * 60);
    const summary = actions.completeExperiment({ simId: def.id, correct, total: graded.length, trials, seconds, hypothesisCorrect: prediction === def.hypothesis.answer });
    setResult({ summary, seconds, correct, total: graded.length });
    go('results');
  };

  const restart = () => {
    setStage('intro');
    setPrediction(null);
    setTrials([]);
    setAnswers({});
    setAnalysisQs([]);
    setNote('');
    setResult(null);
    setMessage(null);
    startedAt.current = Date.now();
  };

  const stageIndex = STAGES.findIndex((s) => s.id === stage);
  const xCol = def.columns.find((c) => c.key === def.vary.key)!;
  const yCol = def.columns.find((c) => c.key === def.measure.key)!;
  const plotPoints = trials.filter((x) => x.values[yCol.key] >= 0).map((x) => [x.values[xCol.key], x.values[yCol.key]] as [number, number]);

  // `compact` keeps only the two variables under investigation, for the narrow analysis sidebar.
  const columns=notebookColumns(def.id,def.columns,trials,useLang()==='uz');
  const dataTable = (editable: boolean, compact = false) => (
    <div className="card">
      <div className="card-header">
        <h3 className="row" style={{ gap: 8 }}>
          <ClipboardList size={18} /> {t('Data table')}
        </h3>
        <span className="small faint">{t('{n} of {max} trials', { n: trials.length, max: MAX_TRIALS })}</span>
      </div>
      {trials.length ? (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>{t('Trial')}</th>
                {columns.filter((c) => !compact || c.key === def.vary.key || c.key === def.measure.key).map((c) => (
                  <th key={c.key}>
                    {t(c.label)}
                    {c.unit && <span className="faint"> ({c.unit})</span>}
                  </th>
                ))}
                {editable && <th />}
              </tr>
            </thead>
            <tbody>
              {trials.map((tr, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  {columns.filter((c) => !compact || c.key === def.vary.key || c.key === def.measure.key).map((c) => (
                    <td key={c.key} className={c.key === def.vary.key || c.key === def.measure.key ? 'key-col' : ''}>
                      {tr.values[c.key]==null ? "—" : c.format ? c.format(tr.values[c.key]) : tr.values[c.key].toFixed(c.digits ?? 2)}
                    </td>
                  ))}
                  {editable && (
                    <td>
                      <button className="icon-btn sm" onClick={() => setTrials(trials.filter((_, j) => j !== i))} aria-label={t('Delete trial {n}', { n: i + 1 })}>
                        <Trash2 size={14} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="small muted">{t('No trials yet. Set up the simulation, then press “Record trial”. Every row is a real measurement from the model.')}</p>
      )}
    </div>
  );

  return (
    <div className="page" ref={top}>
      <div className="row-wrap" style={{ marginBottom: 8, marginLeft: -10, gap: 4 }}>
        <Link to="/lab" className="btn btn-ghost btn-sm">
          <ChevronLeft size={16} /> {t('Laboratory')}
        </Link>
        {fromLesson && (
          <Link to={`/lesson/${fromLesson.lesson.id}`} className="btn btn-secondary btn-sm">
            <BookOpen size={15} /> {t('Back to the lesson: {title}', { title: t(fromLesson.lesson.title) })}
          </Link>
        )}
      </div>

      {/* ── Header ── */}
      <div className="card lab-header" style={{ ['--sim' as string]: def.color }}>
        {mode === 'guided' && stage === 'intro' && (
          <details className="lab-reference">
            <summary aria-label={reference.caption}>
              <img src={reference.src} alt={reference.caption} style={def.id === 'hooke' ? {objectFit:'contain'} : undefined} />
            </summary>
            <span className="small muted"><a href={reference.link} target="_blank" rel="noreferrer">{reference.caption}</a> · {reference.author} · {Number(reference.license) ? 'CC BY-SA ' : ''}{reference.license}</span>
          </details>
        )}
        <div style={{ flex: 1, minWidth: 240 }}>
          <div className="row-wrap" style={{ gap: 6, marginBottom: 6 }}>
            <span className="badge" style={{ background: `color-mix(in srgb, ${def.color} 14%, transparent)`, color: def.color }}>
              {t(def.category)}
            </span>
            <span className="badge">{t(['', 'Introductory', 'Intermediate', 'Advanced'][def.difficulty])}</span>
            <span className="badge">
              <Clock size={12} /> {t('about {n} min', { n: def.minutes })}
            </span>
            {labPassed(record) ? (
              <span className="badge success">
                <Check size={12} /> {t('Completed · best {n}%', { n: Math.round(record!.bestScore * 100) })}
              </span>
            ) : record?.completions ? (
              <span className="badge warning" data-lab-tried>
                {t('Tried · best {n}% · {p}% to complete', { n: Math.round(record.bestScore * 100), p: Math.round(LAB_PASS * 100) })}
              </span>
            ) : progress.simsExplored[def.id] ? (
              <span className="badge info">{t('Explored')}</span>
            ) : (
              <span className="badge xp">{t('+{n} XP for completing', { n: XP.experimentFirst })}</span>
            )}
          </div>
          <h1>{t(def.title)}</h1>
          <p className="muted row" style={{ gap: 8, alignItems: 'flex-start', marginTop: 6 }}>
            <Target size={18} style={{ flex: 'none', marginTop: 2 }} />
            <span>
              <strong>{t('Objective')}: </strong>
              {t(def.objective)}
            </span>
          </p>
        </div>
        <div className="stack-sm" style={{ alignItems: 'flex-end' }}>
          <div className="segmented" role="tablist" aria-label={t('Mode')}>
            <button role="tab" aria-selected={mode === 'guided'} className={mode === 'guided' ? 'active' : ''} onClick={() => setMode('guided')}>
              <ClipboardList size={15} /> {t('Guided experiment')}
            </button>
            <button role="tab" aria-selected={mode === 'free'} className={mode === 'free' ? 'active' : ''} onClick={() => setMode('free')}>
              <FlaskConical size={15} /> {t('Free exploration')}
            </button>
          </div>
          <AskPiko
            compact
            context={{
              experimentId: def.id,
              experimentDone: stage === 'results' || (record?.completions ?? 0) > 0,
              attempt: prediction !== null ? { correct: prediction === def.hypothesis.answer, response: def.hypothesis.options[prediction] } : undefined,
            }}
          />
          {mode === 'guided' && stage !== 'intro' && (
            <button className="btn btn-ghost btn-sm" onClick={restart}>
              <RotateCcw size={14} /> {t('Restart experiment')}
            </button>
          )}
        </div>
      </div>

      {mode === 'guided' && (
        <ol className="stage-bar" aria-label={t('Experiment stages')}>
          {STAGES.map((s, i) => (
            <li key={s.id} className={i < stageIndex ? 'done' : i === stageIndex ? 'current' : ''} aria-current={i === stageIndex ? 'step' : undefined}>
              <span className="stage-dot">{i < stageIndex ? <Check size={12} strokeWidth={3} /> : i + 1}</span>
              <span className="stage-label">{t(s.label)}</span>
            </li>
          ))}
        </ol>
      )}

      {/* ── Free exploration ── */}
      {mode === 'free' && (
        <div className="stack" style={{ gap: 16 }}>
          <div onPointerDownCapture={markExplored} onKeyDownCapture={markExplored}>
            <Guide def={def} />
            <Sim bridge={bridge} trials={trials} />
            <Credits />
          </div>
          <div className="row-wrap" style={{ alignItems: 'center' }}>
            <button className="btn btn-secondary" onClick={recordTrial}>
              <Plus size={16} /> {t('Record trial')}
            </button>
            {message && <span className="small" style={{ color: 'var(--danger)' }}>{message}</span>}
            <span className="small faint">{t('Free exploration does not count as completing the experiment.')}</span>
          </div>
          {trials.length > 0 && dataTable(true)}
          <Reference def={def} t={t} />
        </div>
      )}

      {/* ── Guided experiment ── */}
      {mode === 'guided' && stage === 'intro' && (
        <div className="grid-main">
          <div className="card stack">
            <h2>{t('The phenomenon')}</h2>
            {def.intro.map((p) => (
              <p key={p} className="concept-body" style={{ fontSize: '1rem' }}>
                <MathText text={p} />
              </p>
            ))}
            <div className="viz-note">
              <strong>{t('What you will investigate')}: </strong>
              {t(def.objective)}
            </div>
            <div className="card card-tight stack-sm">
              <strong>{t('Where is this used?')}</strong>
              <p className="small muted" style={{ margin: 0 }}>
                {def.uses}
              </p>
            </div>
            <button className="btn btn-primary btn-lg" style={{ alignSelf: 'flex-start' }} onClick={() => go('hypothesis')}>
              {t('Make a prediction')} <ChevronRight size={18} />
            </button>
          </div>
          <FormulaPanel def={def} t={t} />
        </div>
      )}

      {mode === 'guided' && stage === 'hypothesis' && (
        <div className="stack page-narrow" style={{ margin: '0 auto', maxWidth: 760 }}>
          <div>
            <h2>{t('Your hypothesis')}</h2>
            <p className="muted">{t('Commit to a prediction before you experiment. It is not marked — being wrong here is how discoveries start.')}</p>
          </div>
          <LabPiko id={`lab:${def.id}:predict`} stage="before" text={t(def.hypothesis.prompt)} />
          <div style={prediction !== null ? { pointerEvents: 'none' } : undefined}>
            <LabQuestion q={hypothesisQ} graded={false} onResult={(_, r) => setPrediction(r.type === 'choice' ? r.index : null)} />
          </div>
          <button className="btn btn-primary btn-lg" style={{ alignSelf: 'flex-start' }} disabled={prediction === null} onClick={() => go('experiment')}>
            {t('Set up the experiment')} <ChevronRight size={18} />
          </button>
        </div>
      )}

      {mode === 'guided' && stage === 'experiment' && (
        <div className="stack" style={{ gap: 16 }}>
          <div className="card instructions">
            {(['change', 'observe', 'record'] as const).map((k) => (
              <div key={k}>
                <div className="eyebrow">{t({ change: 'What to change', observe: 'What to observe', record: 'What to record' }[k])}</div>
                <p className="small">{def.instructions[k]}</p>
              </div>
            ))}
          </div>
          <div onPointerDownCapture={markExplored} onKeyDownCapture={markExplored}>
            <Guide def={def} guided />
            <Sim bridge={bridge} trials={trials} guided />
            <Credits />
          </div>
          <p className="small muted record-when" data-record-rule>
            <strong>{t('When to record')}:</strong> {t('press Record once the run has finished and the readings have stopped changing. Change your variable between trials so each row is a new measurement.')}
            {def.trialRule && <> {t(def.trialRule.message)}</>}
          </p>
          <div className="card record-bar">
            <button className="btn btn-primary" onClick={recordTrial}>
              <Plus size={18} /> {t('Record trial')}
            </button>
            <div style={{ flex: 1, minWidth: 200 }}>
              {message ? (
                <span className="small" style={{ color: 'var(--danger)' }} role="alert">
                  {message}
                </span>
              ) : (
                <span className="small muted">
                  {enoughData
                    ? t('You have enough data. Record more trials or continue to the analysis.')
                    : t('Record at least {n} trials with {n} different values of {x}. So far: {k}.', { n: def.minTrials, x: t(def.vary.label), k: nDistinct })}
                </span>
              )}
            </div>
            <button className="btn btn-success" disabled={!enoughData} onClick={toAnalysis}>
              {t('Analyse the data')} <ChevronRight size={18} />
            </button>
          </div>
          {dataTable(true)}
        </div>
      )}

      {mode === 'guided' && stage === 'analysis' && (
        <div className="grid-main">
          <div className="stack">
            <div>
              <h2>{t('Analysis')}</h2>
              <p className="muted">{def.instructions.compare}</p>
            </div>
            <LabPiko id={`lab:${def.id}:result`} stage="after" text={t('Look at your measured values first: what does your table show?')} />
            {analysisQs.map((q, i) => (
              <LabQuestion key={q.id} q={q} n={i + 1} onResult={(ok) => setAnswer(q.id, ok)} />
            ))}
            <div className="row-wrap">
              <button className="btn btn-secondary" onClick={() => go('experiment')}>
                <ChevronLeft size={16} /> {t('Collect more data')}
              </button>
              <button className="btn btn-primary" disabled={!answered(analysisQs)} onClick={() => go('conclusion')}>
                {t('Draw a conclusion')} <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <aside className="stack sticky-col">
            <div className="card card-tight">
              <Chart series={[{ points: plotPoints, dots: true, label: t('your trials') }]} xLabel={`${t(xCol.label)}${xCol.unit ? ` (${xCol.unit})` : ''}`} yLabel={`${t(yCol.label)}${yCol.unit ? ` (${yCol.unit})` : ''}`} width={340} height={250} yMin={0} legend />
            </div>
            {dataTable(false, true)}
          </aside>
        </div>
      )}

      {mode === 'guided' && stage === 'conclusion' && (
        <div className="stack" style={{ margin: '0 auto', maxWidth: 760 }}>
          <div>
            <h2>{t('Conclusion')}</h2>
            <p className="muted">{def.instructions.conclude}</p>
          </div>
          {prediction !== null && (
            <div className="card card-tight stack-sm">
              <strong>{t('Your prediction and your data')}</strong>
              <p className="small" style={{ margin: 0 }}>
                {t('You predicted')}: “{def.hypothesis.options[prediction]}”
              </p>
              <p className="small muted" style={{ margin: 0 }}>
                {t('Look back at your table and graph, then choose the conclusion your measurements support. You will see how it compares with your prediction at the end.')}
              </p>
            </div>
          )}
          <LabQuestion q={conclusionQ} onResult={(ok) => setAnswer(conclusionQ.id, ok)} />
          <div className="card stack-sm">
            <label className="label" htmlFor="lab-note">
              {t('In your own words: what did you discover? (optional)')}
            </label>
            <textarea id="lab-note" className="input" rows={3} maxLength={400} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('For example: “When I doubled … the … halved, so …”')} />
          </div>
          <button className="btn btn-primary btn-lg" style={{ alignSelf: 'flex-start' }} disabled={!(conclusionQ.id in answers)} onClick={() => go('assessment')}>
            {t('Final check')} <ChevronRight size={18} />
          </button>
        </div>
      )}

      {mode === 'guided' && stage === 'assessment' && (
        <div className="stack" style={{ margin: '0 auto', maxWidth: 760 }}>
          <div>
            <h2>{t('Assessment')}</h2>
            <p className="muted">{t('Two short questions to check that the idea carries over to new situations.')}</p>
          </div>
          {def.assessment.map((q, i) => (
            <LabQuestion key={q.id} q={q} n={i + 1} onResult={(ok) => setAnswer(q.id, ok)} />
          ))}
          <button className="btn btn-success btn-lg" style={{ alignSelf: 'flex-start' }} disabled={!answered(def.assessment)} onClick={finish}>
            {t('Finish experiment')} <ChevronRight size={18} />
          </button>
        </div>
      )}

      {mode === 'guided' && stage === 'results' && result && (
        <div className="grid-main">
          <div className="stack">
            <div className="card stack">
              <div className="row" style={{ gap: 14 }}>
                <span className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success-strong)', width: 54, height: 54 }}>
                  <CircleCheck size={28} />
                </span>
                <div>
                  <h2>{t('Experiment complete')}</h2>
                  <p className="muted">{t(def.title)}</p>
                </div>
              </div>
              <div className="readouts">
                <div className="readout">
                  <span className="readout-label">{t('Accuracy')}</span>
                  <span className="readout-value">
                    {result.correct}/{result.total} · {Math.round((result.correct / result.total) * 100)}%
                  </span>
                </div>
                <div className="readout">
                  <span className="readout-label">{t('Stages completed')}</span>
                  <span className="readout-value">{STAGES.length}/{STAGES.length}</span>
                </div>
                <div className="readout">
                  <span className="readout-label">{t('Measurements recorded')}</span>
                  <span className="readout-value">{trials.length}</span>
                </div>
                <div className="readout">
                  <span className="readout-label">{t('Time')}</span>
                  <span className="readout-value">{formatDuration(result.seconds)}</span>
                </div>
                <div className="readout">
                  <span className="readout-label">{t('XP earned')}</span>
                  <span className="readout-value" style={{ color: 'var(--xp)' }}>
                    <Zap size={14} fill="currentColor" /> +{result.summary.totalXp}
                  </span>
                </div>
              </div>
              <div className="xp-breakdown">
                {result.summary.xpLines.map((l) => (
                  <div key={l.label} className="row small" style={{ justifyContent: 'space-between' }}>
                    <span>{t(l.label, l.vars)}</span>
                    <strong style={{ color: l.xp ? 'var(--xp)' : 'var(--text-3)' }}>+{l.xp} XP</strong>
                  </div>
                ))}
              </div>
              <div className={`viz-note ${prediction === def.hypothesis.answer ? '' : 'warn'}`}>
                <strong>{t('Your hypothesis')}: </strong>“{def.hypothesis.options[prediction ?? 0]}” —{' '}
                {prediction === def.hypothesis.answer ? t('your measurements support it.') : t('your measurements did not support it. That is a real result: you now know something you did not before.')}
                <div style={{ marginTop: 6 }}><MathText text={def.hypothesis.explanation} /></div>
              </div>
              {note.trim() && (
                <div>
                  <div className="eyebrow">{t('Your conclusion')}</div>
                  <p>“{note.trim()}”</p>
                </div>
              )}
            </div>

            <Mistakes qs={[...analysisQs, conclusionQ, ...def.assessment].filter((q) => !answers[q.id])} t={t} />
            {dataTable(false)}

            <div className="row-wrap">
              <button className="btn btn-secondary" onClick={restart}>
                <RotateCcw size={16} /> {t('Repeat the experiment')}
              </button>
              <Link to="/lab" className="btn btn-primary">
                {t('Back to the Laboratory')}
              </Link>
            </div>
          </div>
          <aside className="stack sticky-col">
            <div className="card card-tight">
              <Chart series={[{ points: plotPoints, dots: true, label: t('your trials') }]} xLabel={`${t(xCol.label)}${xCol.unit ? ` (${xCol.unit})` : ''}`} yLabel={`${t(yCol.label)}${yCol.unit ? ` (${yCol.unit})` : ''}`} width={340} height={250} yMin={0} legend />
            </div>
            <Related def={def} t={t} />
          </aside>
        </div>
      )}

      {mode === 'guided' && stage !== 'intro' && stage !== 'results' && stage !== 'experiment' && (
        <details className="card" style={{ marginTop: 20 }}>
          <summary style={{ cursor: 'pointer', fontWeight: 700 }}>{t('Formulas and assumptions')}</summary>
          <div style={{ marginTop: 12 }}>
            <FormulaPanel def={def} t={t} bare />
          </div>
        </details>
      )}
      {mode === 'guided' && stage === 'experiment' && (
        <div style={{ marginTop: 16 }}>
          <Reference def={def} t={t} />
        </div>
      )}
    </div>
  );
}

function FormulaPanel({ def, t, bare }: { def: ExperimentDef; t: TFn; bare?: boolean }) {
  const body = (
    <>
      <div className="stack-sm">
        {def.formulas.map((f) => (
          <div key={f.expr} className="formula-line">
            <MathExpr expr={f.expr} className="formula-inline" />
            <span className="small faint"><MathText text={f.meaning} /></span>
          </div>
        ))}
      </div>
      <div className="eyebrow" style={{ margin: '14px 0 6px' }}>
        {t('Assumptions and limits of the model')}
      </div>
      <ul className="try-list">
        {def.assumptions.map((a) => (
          <li key={a} className="small">
            <MathText text={a} />
          </li>
        ))}
      </ul>
    </>
  );
  if (bare) return body;
  return (
    <aside className="card">
      <h3 style={{ marginBottom: 10 }}>{t('Formulas')}</h3>
      {body}
    </aside>
  );
}

function Related({ def, t }: { def: ExperimentDef; t: TFn }) {
  return (
    <div className="card">
      <h3 style={{ marginBottom: 10 }}>{t('Related lessons')}</h3>
      <div className="stack-sm">
        {def.relatedLessons.map((id) => {
          const ref = getLesson(id);
          if (!ref) return null;
          return (
            <Link key={id} to={`/lesson/${id}`} className="rec-item">
              <span className="rec-icon" style={{ background: `color-mix(in srgb, ${ref.course.color} 15%, transparent)`, color: ref.course.color }}>
                <BookOpen size={18} />
              </span>
              <span style={{ flex: 1 }}>
                <span style={{ fontWeight: 700, display: 'block' }}>{t(ref.lesson.title)}</span>
                <span className="small muted">{t(ref.course.title)}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function Reference({ def, t }: { def: ExperimentDef; t: TFn }) {
  return (
    <div className="grid-2">
      <FormulaPanel def={def} t={t} />
      <div className="stack">
        <div className="card">
          <h3 className="row" style={{ gap: 8, marginBottom: 10 }}>
            <Lightbulb size={18} color="var(--xp)" /> {t('Try this')}
          </h3>
          <ol className="try-list">
            {def.tryThis.map((x) => (
              <li key={x}><MathText text={x} /></li>
            ))}
          </ol>
        </div>
        <Related def={def} t={t} />
      </div>
    </div>
  );
}

function Mistakes({ qs, t }: { qs: Question[]; t: TFn }) {
  if (!qs.length) return null;
  return (
    <div className="card">
      <h3 className="row" style={{ gap: 8, marginBottom: 10 }}>
        <CircleX size={18} color="var(--danger)" /> {t('Questions to revisit')}
      </h3>
      <div className="stack-sm">
        {qs.map((q) => (
          <div key={q.id} className="mistake-item">
            <RotateCcw size={14} />
            <div>
              <div className="small" style={{ fontWeight: 600 }}>
                <MathText text={q.prompt} />
              </div>
              <div className="small muted"><MathText text={q.explanation} /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
