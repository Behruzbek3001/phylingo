import { OlympiadCoach } from '../components/PikoContexts';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BookMarked, Check, CircleCheck, Clock, Eye, FlaskConical, GraduationCap, Lightbulb, ListChecks, NotebookPen, Timer, Trash2, X } from 'lucide-react';
import { useT, type TFn } from '../i18n';
import { actions, useProgress } from '../state/store';
import { OLYMPIAD, OLY_STAGES, OLY_TOPICS, PENDULUM_DATA, getOlyProblem, partPoints, problemPoints, type OlyPart, type OlyProblem } from '../data/olympiad';
import { getLesson } from '../data/curriculum';
import { MathExpr, MathText } from '../components/MathText';
import { Modal } from '../components/Modal';
import { Chart } from '../components/Chart';
import { parseNumber } from '../lesson/grading';
import type { ProgressState } from '../types';
import { olyEarned } from '../state/certificates';
import { IphoArchive, IphoCatalogue } from './Ipho';

export const earned = olyEarned;
const prereqDone = (s: ProgressState, p: OlyProblem) => p.prerequisites.every((id) => (s.lessons[id]?.completions ?? 0) > 0);

export function OlympiadHome() {
  const t = useT();
  const s = useProgress();
  const navigate = useNavigate();
  const [topic, setTopic] = useState<string>('all');
  const [stage, setStage] = useState<number>(0);
  const [kind, setKind] = useState<string>('all');
  const [timedOpen, setTimedOpen] = useState(false);
  const list = OLYMPIAD.filter((p) => (topic === 'all' || p.topic === topic) && (!stage || p.stage === stage) && (kind === 'all' || p.kind === kind));
  const timed = s.olympiad.timed;
  return (
    <div className="page olympiad">
      <div className="page-header">
        <div>
          <h1 className="row" style={{ gap: 10 }}>
            <GraduationCap size={28} /> {t('Olympiad Prep')}
          </h1>
          <p className="muted">{t('Start with real International Physics Olympiad papers, then build up with problems written for PhyLingo.')}</p>
        </div>
      </div>
      {timed && <TimedBanner />}

      <IphoCatalogue />
      <IphoArchive />

      <h2 className="section-title" style={{ marginTop: 28 }}>{t('Build up to IPhO')}</h2>
      <p className="small muted">{t('Original problems written for PhyLingo in the style of the International Physics Olympiad (IPhO). They are not official IPhO past-paper questions. Take your time: hints appear only when you ask.')}</p>

      <ol className="oly-path" aria-label={t('Path')}>
        {OLY_STAGES.map((st) => {
          const ps = OLYMPIAD.filter((p) => p.stage === st.id);
          const got = ps.reduce((a, p) => a + earned(s, p), 0);
          const total = ps.reduce((a, p) => a + problemPoints(p), 0);
          return (
            <li key={st.id}>
              <button className={`oly-stage ${stage === st.id ? 'on' : ''}`} onClick={() => setStage(stage === st.id ? 0 : st.id)} aria-pressed={stage === st.id}>
                <span className="oly-stage-n">{st.id}</span>
                <span>
                  <strong>{t(st.label)}</strong>
                  <span className="tiny muted" style={{ display: 'block' }}>{t(st.note)}</span>
                  <span className="tiny">{t('{a} of {b} marks', { a: got, b: total })}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="row-wrap oly-filters">
        <select className="input" value={topic} onChange={(e) => setTopic(e.target.value)} aria-label={t('Topic')}>
          <option value="all">{t('All topics')}</option>
          {OLY_TOPICS.map((x) => (
            <option key={x.id} value={x.id}>{t(x.label)}</option>
          ))}
        </select>
        <select className="input" value={kind} onChange={(e) => setKind(e.target.value)} aria-label={t('Kind')}>
          <option value="all">{t('Theory and experimental')}</option>
          <option value="theory">{t('Theory')}</option>
          <option value="experimental">{t('Experimental')}</option>
        </select>
        {!timed && (
          <button className="btn btn-secondary" onClick={() => setTimedOpen(true)}>
            <Timer size={16} /> {t('Start a timed set')}
          </button>
        )}
      </div>

      <div className="oly-list">
        {list.map((p) => {
          const got = earned(s, p);
          const total = problemPoints(p);
          const ready = prereqDone(s, p);
          return (
            <Link key={p.id} to={`/practice/olympiad/${p.id}`} className="card oly-card" data-oly={p.id}>
              <div className="row-wrap" style={{ gap: 6 }}>
                <span className="badge">{t(OLY_TOPICS.find((x) => x.id === p.topic)!.label)}</span>
                <span className="badge primary">{t(OLY_STAGES[p.stage - 1].label)}</span>
                {p.kind === 'experimental' && (
                  <span className="badge info">
                    <FlaskConical size={12} /> {t('Experimental')}
                  </span>
                )}
              </div>
              <h3>{t(p.title)}</h3>
              <div className="small muted row" style={{ gap: 10 }}>
                <span className="row" style={{ gap: 4 }}><Clock size={14} /> {t('about {n} min', { n: p.minutes })}</span>
                <span>{t('{a} of {b} marks', { a: got, b: total })}</span>
              </div>
              {!ready && <div className="tiny muted">{t('Study first: {list}', { list: p.prerequisites.filter((id) => !(s.lessons[id]?.completions)).map((id) => t(getLesson(id)?.lesson.title ?? id)).join(', ') })}</div>}
            </Link>
          );
        })}
        {list.length === 0 && <p className="muted">{t('No problems match these filters.')}</p>}
      </div>

      <Notebook />

      {timedOpen && (
        <Modal onClose={() => setTimedOpen(false)} label={t('Start a timed set')}>
          <div className="stack">
            <h2>{t('Start a timed set')}</h2>
            <p className="small muted">{t('Three problems from one stage, against the clock. You can still stop at any time; untimed practice is the default.')}</p>
            {OLY_STAGES.map((st) =>
              [30, 60, 90].map((min) => (
                <button
                  key={`${st.id}-${min}`}
                  className="btn btn-secondary"
                  onClick={() => {
                    const pool = OLYMPIAD.filter((p) => p.stage === st.id && p.kind === 'theory');
                    const ids = [...pool].sort(() => Math.random() - 0.5).slice(0, 3).map((p) => p.id);
                    actions.setTimedSet({ ids, endsAt: Date.now() + min * 60_000, minutes: min });
                    setTimedOpen(false);
                    navigate(`/practice/olympiad/${ids[0]}`);
                  }}
                >
                  {t(st.label)} · {t('{n} minutes', { n: min })}
                </button>
              )),
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}

function TimedBanner() {
  const t = useT();
  const s = useProgress();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const timed = s.olympiad.timed;
  if (!timed) return null;
  const left = Math.max(0, Math.round((timed.endsAt - now) / 1000));
  return (
    <div className={`card oly-timed ${left === 0 ? 'over' : ''}`} role="status">
      <Timer size={18} />
      <span style={{ flex: 1 }}>
        {left > 0 ? t('Timed set: {m}:{s} left', { m: Math.floor(left / 60), s: String(left % 60).padStart(2, '0') }) : t('Time is up. Review your answers against the marking schemes.')}
      </span>
      {timed.ids.map((id, i) => (
        <Link key={id} className="btn btn-ghost btn-sm" to={`/practice/olympiad/${id}`}>
          {i + 1}
        </Link>
      ))}
      <button className="btn btn-secondary btn-sm" onClick={() => actions.setTimedSet(null)}>
        {t('End set')}
      </button>
    </div>
  );
}

function Notebook() {
  const t = useT();
  const s = useProgress();
  const notes = [...s.olympiad.notebook].reverse();
  return (
    <section className="card stack-sm" aria-labelledby="notebook">
      <h2 id="notebook" className="row" style={{ gap: 8, margin: 0 }}>
        <NotebookPen size={20} /> {t('Mistake notebook')}
      </h2>
      {notes.length === 0 ? (
        <p className="small muted">{t('When a part goes wrong, write down what you missed. Your notes collect here.')}</p>
      ) : (
        <ul className="stack-sm" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {notes.map((n) => {
            const p = getOlyProblem(n.problemId);
            return (
              <li key={n.id} className="notebook-entry">
                <Link to={`/practice/olympiad/${n.problemId}`} className="small" style={{ fontWeight: 700 }}>
                  {t(p?.title ?? n.problemId)} ({n.partId})
                </Link>
                <p className="small" style={{ margin: '2px 0' }}>{n.note}</p>
                <button className="btn btn-ghost btn-sm" onClick={() => actions.removeNote(n.id)} aria-label={t('Delete note')}>
                  <Trash2 size={14} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export function OlympiadProblem() {
  const { problemId = '' } = useParams();
  const t = useT();
  const s = useProgress();
  const p = getOlyProblem(problemId);
  if (!p) return <div className="page"><p>{t('This problem does not exist.')}</p><Link to="/practice/olympiad">{t('Back to Olympiad Prep')}</Link></div>;
  const got = earned(s, p);
  return (
    <div className="page olympiad" style={{ maxWidth: 880 }}>
      {s.olympiad.timed && <TimedBanner />}
      <Link to="/practice/olympiad" className="small">← {t('Olympiad Prep')}</Link>
      <h1 style={{ marginTop: 8 }}>{t(p.title)}</h1>
      <div className="row-wrap" style={{ gap: 6 }}>
        <span className="badge">{t(OLY_TOPICS.find((x) => x.id === p.topic)!.label)}</span>
        <span className="badge primary">{t(OLY_STAGES[p.stage - 1].label)}</span>
        <span className="badge">{p.kind === 'experimental' ? t('Experimental') : t('Theory')}</span>
        <span className="badge">{t('IPhO-style (original problem)')}</span>
        <span className="badge mastered">{t('{a} of {b} marks', { a: got, b: problemPoints(p) })}</span>
      </div>
      <div className="small muted" style={{ marginTop: 8 }}>
        {t('Prerequisites')}:{' '}
        {p.prerequisites.map((id, i) => (
          <span key={id}>
            {i > 0 && ', '}
            <Link to={`/lesson/${id}`}>{t(getLesson(id)?.lesson.title ?? id)}</Link>
            {(s.lessons[id]?.completions ?? 0) > 0 && ' ✓'}
          </span>
        ))}
      </div>

      <section className="card stack" style={{ marginTop: 16 }}>
        <p className="oly-statement"><MathText text={t(p.statement)} /></p>
        {p.diagram && <OlyDiagram kind={p.diagram} />}
        <table className="var-table">
          <tbody>
            {p.variables.map((v) => (
              <tr key={v.sym}>
                <td className="var-sym"><MathExpr expr={v.sym} /></td>
                <td><MathText text={t(v.meaning)} /></td>
                <td className="muted small">{v.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {p.data && <DataTable data={p.data} t={t} />}
      </section>
      {p.id === 'oly-pendulum-lab' && <PendulumGraphTool />}

      {p.parts.map((part) => (
        <PartCard key={part.id} problem={p} part={part} />
      ))}
    </div>
  );
}

function DataTable({ data, t }: { data: NonNullable<OlyProblem['data']>; t: TFn }) {
  return (
    <div className="table-scroll">
      <table className="data-table">
        <caption className="small muted">{t(data.caption)}</caption>
        <thead>
          <tr>{data.columns.map((c) => <th key={c} scope="col"><MathText text={c} /></th>)}</tr>
        </thead>
        <tbody>
          {data.rows.map((r, i) => (
            <tr key={i}>{r.map((v, j) => <td key={j}>{typeof v === 'number' ? v.toFixed(j === 0 ? 3 : 2) : v}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** For the pendulum experiment: plot the data three ways, fit a line, and look at the residuals. */
function PendulumGraphTool() {
  const t = useT();
  const [mode, setMode] = useState<'t2-l' | 't-sqrtl' | 't-l'>('t2-l');
  const pts = useMemo(() => {
    const T = PENDULUM_DATA.map((r) => (r[1] + r[2] + r[3]) / 30);
    const L = PENDULUM_DATA.map((r) => r[0]);
    const x = mode === 't-sqrtl' ? L.map(Math.sqrt) : L;
    const y = mode === 't2-l' ? T.map((v) => v * v) : T;
    const n = x.length;
    const mx = x.reduce((a, b) => a + b) / n;
    const my = y.reduce((a, b) => a + b) / n;
    const m = x.reduce((a, b, i) => a + (b - mx) * (y[i] - my), 0) / x.reduce((a, b) => a + (b - mx) ** 2, 0);
    const c = my - m * mx;
    return { x, y, m, c, res: y.map((v, i) => v - (m * x[i] + c)) };
  }, [mode]);
  const labels = { 't2-l': ['L (m)', 'T² (s²)'], 't-sqrtl': ['√L (m^½)', 'T (s)'], 't-l': ['L (m)', 'T (s)'] }[mode];
  const xMax = Math.max(...pts.x) * 1.1;
  return (
    <section className="card stack-sm" aria-label={t('Graph tool')}>
      <h2 className="section-title" style={{ margin: 0 }}>{t('Graph tool')}</h2>
      <div className="row-wrap" role="radiogroup" aria-label={t('What to plot')}>
        {(['t2-l', 't-sqrtl', 't-l'] as const).map((m) => (
          <button key={m} role="radio" aria-checked={mode === m} className={`btn btn-sm ${mode === m ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode(m)}>
            {m === 't2-l' ? t('T² against L') : m === 't-sqrtl' ? t('T against √L') : t('T against L')}
          </button>
        ))}
      </div>
      <Chart
        xLabel={labels[0]}
        yLabel={labels[1]}
        xMax={xMax}
        yMin={0}
        series={[
          { label: t('Data'), points: pts.x.map((x, i) => [x, pts.y[i]] as [number, number]), dots: true },
          { label: t('Best-fit line'), points: [[0, pts.c], [xMax, pts.m * xMax + pts.c]], dashed: true },
        ]}
        legend
      />
      <p className="small">
        {t('Gradient {m}, intercept {c}', { m: pts.m.toFixed(3), c: pts.c.toFixed(4) })}
      </p>
      <div className="small muted">{t('Residuals (data − line)')}</div>
      <Chart xLabel={labels[0]} yLabel={t('residual')} xMax={xMax} height={130} series={[{ points: pts.x.map((x, i) => [x, pts.res[i]] as [number, number]), dots: true }, { points: [[0, 0], [xMax, 0]], dashed: true }]} />
      <p className="tiny muted">{t('A straight line describes the data well when the residuals scatter randomly about zero. A curved pattern means the model is missing something.')}</p>
    </section>
  );
}

function PartCard({ problem, part }: { problem: OlyProblem; part: OlyPart }) {
  const t = useT();
  const s = useProgress();
  const a = s.olympiad.attempts[problem.id]?.parts[part.id] ?? { tries: [], correct: false, hints: 0, revealed: false, self: [] };
  const [input, setInput] = useState('');
  const [choice, setChoice] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<null | boolean>(null);
  const [confirm, setConfirm] = useState(false);
  const [note, setNote] = useState('');
  const [work, setWork] = useState(a.work ?? '');
  const save = (patch: Parameters<typeof actions.olympiadPart>[2]) => actions.olympiadPart(problem.id, part.id, patch);

  const check = () => {
    let ok = false;
    let tried = '';
    if (part.answer) {
      const n = parseNumber(input);
      if (n === null) return;
      tried = input.trim();
      const want = part.answer.value;
      ok = Math.abs(n - want) <= Math.abs(want) * part.answer.tolerance + 1e-12;
    } else if (part.choice) {
      if (choice === null) return;
      tried = String(choice);
      ok = choice === part.choice.answer;
    }
    setFeedback(ok);
    save({ tries: [...a.tries, tried].slice(-20), correct: ok });
  };
  const derivation = !part.answer && !part.choice;
  // A derivation's marking scheme would give the derivation away: it stays closed until the
  // student deliberately compares their own working with it (or opens the worked solution).
  const showMarks = derivation ? !!a.compared || a.revealed : a.correct || a.revealed || a.tries.length > 0;
  return (
    <section className="card stack oly-part" aria-labelledby={`part-${part.id}`}>
      <h2 id={`part-${part.id}`} className="oly-part-title">
        <span className="oly-part-id">({part.id})</span> <MathText text={t(part.prompt)} />
        <span className="small muted"> · {t('{n} marks', { n: partPoints(part) })}</span>
      </h2>

      {part.answer && (
        <div className="row-wrap" style={{ alignItems: 'center' }}>
          <label className="sr-only" htmlFor={`ans-${part.id}`}>{t('Your answer')}</label>
          <input id={`ans-${part.id}`} className="input number-input" inputMode="decimal" value={input} onChange={(e) => (setInput(e.target.value), setFeedback(null))} placeholder={t('Your answer')} onKeyDown={(e) => e.key === 'Enter' && check()} />
          {part.answer.unit && <span className="math">{part.answer.unit}</span>}
          <button className="btn btn-primary" onClick={check} disabled={parseNumber(input) === null}>{t('Check')}</button>
        </div>
      )}
      {part.choice && (
        <div className="choices" role="radiogroup">
          {part.choice.options.map((o, i) => (
            <button key={i} role="radio" aria-checked={choice === i} className={`choice ${choice === i ? 'selected' : ''}`} onClick={() => (setChoice(i), setFeedback(null))}>
              <span className="choice-key">{i + 1}</span>
              <span><MathText text={t(o)} /></span>
            </button>
          ))}
          <button className="btn btn-primary" onClick={check} disabled={choice === null}>{t('Check')}</button>
        </div>
      )}
      {!part.answer && !part.choice && (
        <div className="stack-sm">
          <label className="small" htmlFor={`work-${part.id}`}>{t('Your working (saved on this device)')}</label>
          <textarea id={`work-${part.id}`} className="input" rows={4} value={work} onChange={(e) => setWork(e.target.value)} onBlur={() => save({ work })} />
          <p className="tiny muted">{t('This part is a derivation: PhyLingo cannot mark it automatically. When you have finished, compare your reasoning with the marking scheme.')}</p>
          {!a.compared && !a.revealed && (
            <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} disabled={work.trim().length < 10} onClick={() => save({ work, compared: true })}>
              <ListChecks size={16} /> {t('Compare my derivation with the marking scheme')}
            </button>
          )}
          {!a.compared && !a.revealed && work.trim().length < 10 && <p className="tiny muted">{t('Write your derivation first. The scheme opens only when you choose to compare.')}</p>}
        </div>
      )}
      {feedback !== null && (
        <p className={`small oly-feedback ${feedback ? 'ok' : 'no'}`} role="status">
          {feedback ? <><CircleCheck size={16} /> {t('Correct.')}</> : <><X size={16} /> {t('Not yet. Check your working, or take a hint.')}</>}
        </p>
      )}
      {a.correct && feedback === null && <p className="small oly-feedback ok"><Check size={16} /> {t('Answered correctly before.')}</p>}

      {/* Progressive hints: only when the student asks. */}
      {/* Piko, as a quiet coach, gives a hint only when the student asks for one. */}
      {a.hints > 0 && <OlympiadCoach id={`oly:${problem.id}:${part.id}:${a.hints}`} hint={t(part.hints[a.hints - 1])} earlier={part.hints.slice(0, a.hints - 1).map((h) => t(h))} />}
      <div className="row-wrap">
        {a.hints < part.hints.length && (
          <button className="btn btn-secondary btn-sm" onClick={() => save({ hints: a.hints + 1 })}>
            <Lightbulb size={16} /> {a.hints === 0 ? t('Show a hint') : t('Next hint ({n} of {total})', { n: a.hints + 1, total: part.hints.length })}
          </button>
        )}
        {!a.revealed && (
          <button className="btn btn-ghost btn-sm" onClick={() => setConfirm(true)}>
            <Eye size={16} /> {t('Show the worked solution')}
          </button>
        )}
      </div>
      {a.revealed && (
        <div className="oly-solution">
          <div className="eyebrow">{t('Worked solution')}</div>
          <ol className="solution-steps">
            {part.solution.map((line, i) => (
              <li key={i}><MathText text={t(line)} /></li>
            ))}
          </ol>
        </div>
      )}

      {showMarks && (
        <details className="oly-marks" open={a.revealed || (derivation && !!a.compared)}>
          <summary>{t('Marking scheme — tick what your work shows')}</summary>
          <ul>
            {part.marks.map((m, i) => (
              <li key={i}>
                <label className="row" style={{ gap: 8, alignItems: 'flex-start' }}>
                  <input type="checkbox" checked={a.self.includes(i)} onChange={(e) => save({ self: e.target.checked ? [...a.self, i] : a.self.filter((x) => x !== i) })} />
                  <span className="small"><MathText text={t(m.criterion)} /> <span className="muted">({t(m.points === 1 ? '{n} mark' : '{n} marks', { n: m.points })})</span></span>
                </label>
              </li>
            ))}
          </ul>
          <p className="tiny muted">{t('Partial credit: each criterion is worth its marks on its own, as in a real olympiad marking scheme.')}</p>
        </details>
      )}

      <details className="oly-note">
        <summary className="small"><BookMarked size={14} /> {t('Add to my mistake notebook')}</summary>
        <div className="row" style={{ gap: 8, marginTop: 6 }}>
          <input className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('What did you miss, and what will you check next time?')} aria-label={t('Note')} />
          <button className="btn btn-secondary btn-sm" disabled={!note.trim()} onClick={() => (actions.addNote(problem.id, part.id, note.trim()), setNote(''))}>
            {t('Save')}
          </button>
        </div>
      </details>

      {confirm && (
        <Modal onClose={() => setConfirm(false)} label={t('Show the worked solution?')}>
          <div className="stack">
            <h2>{t('Show the worked solution?')}</h2>
            <p className="muted">{t('Olympiad problems reward long thinking. Once you look, mark yourself honestly against the scheme — the automatic mark for this part no longer counts.')}</p>
            <button className="btn btn-primary" onClick={() => (save({ revealed: true }), setConfirm(false))}>{t('Show it')}</button>
            <button className="btn btn-ghost" onClick={() => setConfirm(false)}>{t('Keep thinking')}</button>
          </div>
        </Modal>
      )}
    </section>
  );
}

/** Small explanatory diagrams for the problems. */
function OlyDiagram({ kind }: { kind: NonNullable<OlyProblem['diagram']> }) {
  const stroke = 'var(--text)';
  const accent = 'var(--primary)';
  const common = { width: '100%', style: { maxWidth: 360, display: 'block', margin: '0 auto' }, role: 'img' as const };
  switch (kind) {
    case 'incline':
      return (
        <svg viewBox="0 0 240 130" {...common} aria-label="A block on a ramp inclined at 30 degrees">
          <path d="M20 115 H220 L20 30 Z" fill="var(--surface-2)" stroke={stroke} />
          <rect x="88" y="44" width="30" height="20" fill={accent} transform="rotate(-23 103 54)" />
          <path d="M180 115 a40 40 0 0 0 -6 -20" fill="none" stroke={stroke} />
          <text x="160" y="108" fontSize="11" fill={stroke}>θ</text>
        </svg>
      );
    case 'atwood':
      return (
        <svg viewBox="0 0 200 150" {...common} aria-label="Two masses hanging over a pulley">
          <circle cx="100" cy="30" r="18" fill="var(--surface-2)" stroke={stroke} />
          <path d="M82 30 V100 M118 30 V80" stroke={stroke} />
          <rect x="70" y="100" width="24" height="28" fill={accent} />
          <rect x="108" y="80" width="20" height="22" fill="var(--chart-2)" />
          <text x="66" y="142" fontSize="11" fill={stroke}>m₁</text>
          <text x="108" y="116" fontSize="11" fill={stroke}>m₂</text>
          <text x="122" y="20" fontSize="11" fill={stroke}>M, R</text>
        </svg>
      );
    case 'hoop':
      return (
        <svg viewBox="0 0 200 170" {...common} aria-label="A bead on a hoop spinning about its vertical diameter">
          <path d="M100 8 V162" stroke={stroke} strokeDasharray="4 3" />
          <ellipse cx="100" cy="85" rx="60" ry="70" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="152" cy="118" r="6" fill={accent} />
          <path d="M100 85 L152 118" stroke={stroke} strokeDasharray="2 2" />
          <text x="108" y="132" fontSize="11" fill={stroke}>θ</text>
          <path d="M78 14 q22 -10 44 0" fill="none" stroke={accent} markerEnd="url(#oly-arr)" />
          <text x="128" y="14" fontSize="11" fill={stroke}>ω</text>
        </svg>
      );
    case 'rails':
      return (
        <svg viewBox="0 0 260 120" {...common} aria-label="A rod sliding on rails in a magnetic field">
          <path d="M20 25 H240 M20 95 H240" stroke={stroke} strokeWidth="2" />
          <path d="M20 25 V45 M20 75 V95" stroke={stroke} strokeWidth="2" />
          <rect x="12" y="45" width="16" height="30" fill="none" stroke={stroke} />
          <text x="32" y="64" fontSize="11" fill={stroke}>R</text>
          <rect x="150" y="20" width="8" height="80" fill={accent} />
          <path d="M162 60 H200" stroke={accent} strokeWidth="2" />
          <text x="204" y="64" fontSize="11" fill={stroke}>v</text>
          {[60, 100, 210].map((x) => [40, 80].map((y) => <text key={`${x}-${y}`} x={x} y={y} fontSize="12" fill="var(--text-3)">⊙</text>))}
          <text x="226" y="114" fontSize="11" fill={stroke}>B</text>
        </svg>
      );
    case 'pendulum':
      return (
        <svg viewBox="0 0 200 150" {...common} aria-label="A simple pendulum of length L">
          <path d="M40 12 H160" stroke={stroke} strokeWidth="3" />
          <path d="M100 12 L132 112" stroke={stroke} />
          <circle cx="132" cy="118" r="9" fill={accent} />
          <path d="M100 12 V126" stroke={stroke} strokeDasharray="3 3" opacity="0.5" />
          <text x="122" y="64" fontSize="11" fill={stroke}>L</text>
        </svg>
      );
    case 'charges':
      return (
        <svg viewBox="0 0 260 70" {...common} aria-label="Two positive charges 0.30 metres apart">
          <path d="M20 40 H240" stroke={stroke} />
          <circle cx="40" cy="40" r="9" fill="var(--chart-1)" />
          <circle cx="220" cy="40" r="14" fill="var(--chart-1)" />
          <text x="34" y="44" fontSize="11" fill="#fff">+</text>
          <text x="214" y="45" fontSize="13" fill="#fff">+</text>
          <text x="30" y="66" fontSize="11" fill={stroke}>q₁</text>
          <text x="212" y="66" fontSize="11" fill={stroke}>q₂</text>
          <text x="112" y="30" fontSize="11" fill={stroke}>0.30 m</text>
        </svg>
      );
    case 'two-slits':
      return (
        <svg viewBox="0 0 260 120" {...common} aria-label="Double slit with a glass sheet over one slit">
          <path d="M80 10 V50 M80 56 V64 M80 70 V110" stroke={stroke} strokeWidth="3" />
          <rect x="84" y="46" width="8" height="14" fill="var(--chart-2)" opacity="0.7" />
          <path d="M20 60 H78" stroke={accent} />
          <path d="M240 10 V110" stroke={stroke} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="236" y={20 + i * 20} width="8" height="8" fill={accent} opacity={1 - Math.abs(i - 2) * 0.25} />
          ))}
        </svg>
      );
  }
}
