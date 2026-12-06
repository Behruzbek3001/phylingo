import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { tr } from '../i18n/lang';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Check, ChevronLeft, CircleCheck, CircleX, Lightbulb, RefreshCw, X } from 'lucide-react';
import { PROBLEM_TEMPLATES, type Problem, type Quantity } from '../data/problems';
import { parseNumber, formatAnswer } from '../lesson/grading';
import { mulberry32, shuffle } from '../utils/random';
import { actions, useProgress } from '../state/store';
import { XP } from '../state/config';
import { getLesson } from '../data/curriculum';
import { useT, type TFn } from '../i18n';
import { dayKey } from '../utils/date';
import { MathExpr, MathText } from '../components/MathText';
import { evaluateFormula, sameUnit, splitAnswer } from '../lesson/expr';
import { AskPiko } from '../components/AskPiko';
import { T } from '../i18n/lang';

type Mode = 'guided' | 'independent';
const TOLERANCE = 0.02;
/** Symbol and name of a quantity, in the current language. Also used as the option's identity. */
const q = (x: Quantity) => `${x.sym} — ${tr(x.label)}`;
const close = (n: number, answer: number) => Math.abs(n - answer) <= Math.abs(answer) * TOLERANCE + 1e-9;
/** The number part of an answer such as "4", "4,0" or "4 m/s²". */
const numberOf = (input: string) => parseNumber(splitAnswer(input).number);
const valuesOf = (p: Problem) => Object.fromEntries([['g', 9.8], ...p.knowns.map((k) => [k.sym, k.value ?? NaN])]) as Record<string, number>;
const capital = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

/**
 * Feedback for a wrong number that follows a common slip, worked out from this problem's own wrong
 * rearrangements and formula (not from a fixed list): the inverted or multiplied version, a forgotten ½,
 * a missing square or square root.
 */
export function diagnoseValue(p: Problem, n: number): string | null {
  const vars = valuesOf(p);
  for (const wrong of (p.rearrangeOptions ?? []).slice(1)) {
    const v = evaluateFormula(wrong, vars);
    if (v !== null && Number.isFinite(v) && !close(v, p.answer) && close(n, v)) return T`${formatAnswer(+n.toPrecision(4))} is what ${wrong} gives. Rearrange for ${p.unknown.sym} instead: ${p.rearrangeOptions![0]}.`;
  }
  const formula = p.rearrangeOptions?.[0] ?? p.formulaOptions[0];
  if (p.answer !== 0 && formula.includes('½') && close(n, p.answer * 2)) return T`Your answer is twice the correct one. Did you leave out the ½?`;
  if (p.answer !== 0 && formula.includes('½') && close(n, p.answer / 2)) return T`Your answer is half the correct one. Check where the ½ belongs.`;
  if (p.answer > 0 && formula.includes('²') && (close(n, p.answer * p.answer) || close(n, Math.sqrt(p.answer)))) return T`Check the square or the square root in the formula.`;
  if (p.answer !== 0 && close(n, -p.answer)) return T`The size is right but the sign is not. Check the direction of each quantity.`;
  return null;
}

/** Wrong substitutions for the "substitute" step: the given values swapped round, or put into a wrong rearrangement. */
export function substitutionOptions(p: Problem): string[] {
  const vals = p.knowns.filter((k) => k.value !== undefined).map((k) => String(k.value));
  const out = new Set<string>([p.substitution]);
  const distinct = [...new Set(vals)];
  if (distinct.length >= 2) {
    // Swap the first two different given values wherever they appear.
    const [a, b] = distinct;
    const swapped = p.substitution.replace(/\d+(\.\d+)?/g, (x) => (x === a ? b : x === b ? a : x));
    if (swapped !== p.substitution) out.add(swapped);
  }
  const wrong = p.rearrangeOptions?.[1];
  if (wrong) {
    let sub = wrong;
    for (const k of [...p.knowns].sort((x, y) => y.sym.length - x.sym.length)) if (k.value !== undefined) sub = sub.split(k.sym).join(String(k.value));
    sub = sub.replace(/·/g, ' × ');
    if (!/[A-Za-zα-ωΑ-Ω]/.test(sub.slice(sub.indexOf('=') + 1))) out.add(sub);
  }
  return [...out].slice(0, 4);
}

export function Solver() {
  const t = useT();
  const s = useProgress();
  const [mode, setMode] = useState<Mode>('guided');
  const [params] = useSearchParams();
  const [topic, setTopic] = useState(() => (PROBLEM_TEMPLATES.some((p) => p.topic === params.get('topic')) ? params.get('topic')! : 'all'));
  const [level, setLevel] = useState(0);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9));
  const topics = useMemo(() => [...new Set(PROBLEM_TEMPLATES.map((p) => p.topic))], []);
  const pool = PROBLEM_TEMPLATES.filter((p) => (topic === 'all' || p.topic === topic) && (!level || p.difficulty === level));

  const { template, problem } = useMemo(() => {
    const rand = mulberry32(seed);
    const list = pool.length ? pool : PROBLEM_TEMPLATES;
    const template = list[Math.floor(rand() * list.length)];
    return { template, problem: template.generate(rand) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed, topic, level]);

  const today = dayKey();
  const xpToday = s.xpLog.filter((x) => x.source === 'solver' && x.id.startsWith(`solver:${today}`)).reduce((a, x) => a + x.amount, 0);
  const next = () => setSeed((v) => v + 1);
  const lesson = getLesson(template.lessonId);
  const [theory, setTheory] = useState(false);

  return (
    <div className="page page-narrow" style={{ maxWidth: 860 }}>
      <div className="page-header">
        <div>
          <h1>{t('Problem Solver')}</h1>
          <p className="muted">{t('Work through numerical problems the way physicists do: knowns, unknown, formula, substitution, units, check.')}</p>
        </div>
        <span className="badge xp" title={t('XP from the solver is capped each day')}>
          {t('{n} / {max} XP today', { n: xpToday, max: XP.solverDailyCap })} · {t('{n} solved in total', { n: s.solver.solved })}
        </span>
      </div>

      <div className="card filters">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div className="segmented" role="tablist">
            <button role="tab" aria-selected={mode === 'guided'} className={mode === 'guided' ? 'active' : ''} onClick={() => setMode('guided')}>
              {t('Guided')}
            </button>
            <button role="tab" aria-selected={mode === 'independent'} className={mode === 'independent' ? 'active' : ''} onClick={() => setMode('independent')}>
              {t('Independent')}
            </button>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={next}>
            <RefreshCw size={15} /> {t('New problem')}
          </button>
        </div>
        <div className="row-wrap">
          <label className="row small" style={{ gap: 6 }}>
            {t('Topic')}
            <select className="input select" style={{ width: 'auto', minHeight: 38 }} value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="all">{t('All topics')}</option>
              {topics.map((x) => (
                <option key={x} value={x}>
                  {t(x)}
                </option>
              ))}
            </select>
          </label>
          <div className="segmented">
            {[0, 1, 2, 3].map((d) => (
              <button key={d} className={level === d ? 'active' : ''} onClick={() => setLevel(d)}>
                {d === 0 ? t('Any level') : t(['', 'Introductory', 'Intermediate', 'Advanced'][d])}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card problem-card" style={{ marginTop: 16 }} data-answer={import.meta.env.DEV ? problem.answer : undefined} data-unit={import.meta.env.DEV ? problem.unitOptions[0] : undefined} data-knowns={import.meta.env.DEV ? problem.knowns.map((k) => `${k.sym} — ${k.label}`).join('|') : undefined}>
        <div className="row-wrap" style={{ gap: 6 }}>
          <span className="badge primary">{t(template.topic)}</span>
          <span className="badge">{t(['', 'Introductory', 'Intermediate', 'Advanced'][template.difficulty])}</span>
          <span className="badge">{t(template.title)}</span>
          <span style={{ marginLeft: 'auto' }}>
            <AskPiko
              compact
              context={{
                problem: {
                  title: template.title,
                  statement: problem.text,
                  lessonId: template.lessonId,
                  hints: [`${t('Find')}: ${problem.unknown.sym} (${t(problem.unknown.label)})`, `${t('Formula')}: ${problem.formulaOptions[0]}`, ...(problem.rearrangeOptions ? [`${t('Rearranged')}: ${problem.rearrangeOptions[0]}`] : [])],
                  steps: [`${t('Known')}: ${problem.knowns.map((k) => `${k.sym} = ${k.value} ${k.unit}`).join(', ')}`, `${t('Formula')}: ${problem.formulaOptions[0]}`, ...(problem.rearrangeOptions ? [`${t('Rearranged')}: ${problem.rearrangeOptions[0]}`] : []), `${t('Substitute')}: ${problem.substitution}`, problem.check],
                  answer: `${problem.unknown.sym} = ${formatAnswer(+problem.answer.toPrecision(4))} ${problem.unitOptions[0]}`,
                },
              }}
            />
          </span>
        </div>
        <p className="problem-text">{problem.text}</p>
      </div>

      {mode === 'guided' ? <Guided key={`g${seed}`} p={problem} templateId={template.id} onNext={next} t={t} /> : <Independent key={`i${seed}`} p={problem} templateId={template.id} onNext={next} t={t} />}

      {lesson && (
        <button className="rec-item theory-link" style={{ margin: '16px 0 0', border: '1px solid var(--border)', width: '100%', textAlign: 'left', background: 'var(--surface)', height: 'auto', whiteSpace: 'normal' }} onClick={() => setTheory(true)}>
          <span className="rec-icon">
            <BookOpen size={18} />
          </span>
          <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>
            <strong style={{ display: 'block' }}>{t('Need the theory?')}</strong>
            <span className="small muted">
              {t(lesson.lesson.title)} · {t(lesson.course.title)} · {t('opens beside your work')}
            </span>
          </span>
        </button>
      )}
      {theory && lesson && <TheoryPanel lessonId={lesson.lesson.id} onClose={() => setTheory(false)} t={t} />}
    </div>
  );
}

function WorkedSolution({ p, t }: { p: Problem; t: TFn }) {
  return (
    <div className="worked">
      <div className="eyebrow">{t('Worked solution')}</div>
      <div>
        <strong>{t('Known')}:</strong> <MathText text={p.knowns.map((k) => `${k.sym} = ${k.value} ${k.unit}`).join(',  ')} />
      </div>
      <div>
        <strong>{t('Find')}:</strong> <MathExpr expr={p.unknown.sym} /> ({t(p.unknown.label)})
      </div>
      <div>
        <strong>{t('Formula')}:</strong> <span className="math">{p.formulaOptions[0]}</span>
      </div>
      {p.rearrangeOptions && (
        <div>
          <strong>{t('Rearranged')}:</strong> <span className="math">{p.rearrangeOptions[0]}</span>
        </div>
      )}
      <div>
        <strong>{t('Substitute')}:</strong> <span className="math">{p.substitution}</span>
      </div>
      <div>
        <strong>{t('Result')}:</strong>{' '}
        <span className="math">
          <MathExpr expr={p.unknown.sym} /> = {formatAnswer(+p.answer.toPrecision(4))} {p.unitOptions[0]}
        </span>
      </div>
      <div className="small muted">
        <strong>{t('Check')}:</strong> {p.check}
      </div>
    </div>
  );
}

function Options({ options, correct, onRight, math, t }: { options: string[]; correct: string; onRight: (firstTry: boolean) => void; math?: boolean; t: TFn }) {
  const order = useMemo(() => shuffle(options), [options]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  return (
    <div className="stack-sm" data-correct={import.meta.env.DEV ? correct : undefined}>
      {order.map((o) => {
        const state = done && o === correct ? 'correct' : wrong.includes(o) ? 'wrong' : '';
        return (
          <button
            key={o}
            className={`choice ${state} ${math ? 'math-choice' : ''}`}
            disabled={done || wrong.includes(o)}
            onClick={() => {
              if (o === correct) {
                setDone(true);
                onRight(wrong.length === 0);
              } else setWrong([...wrong, o]);
            }}
          >
            <span className="choice-key">{state === 'correct' ? <Check size={14} strokeWidth={3} /> : state === 'wrong' ? <X size={14} strokeWidth={3} /> : ''}</span>
            <span className={math ? 'math' : ''}><MathText text={o} /></span>
          </button>
        );
      })}
      {wrong.length > 0 && !done && <p className="small" style={{ color: 'var(--danger)' }}>{t('Not that one — look again at what the problem gives you and asks for.')}</p>}
    </div>
  );
}

function Guided({ p, templateId, onNext, t }: { p: Problem; templateId: string; onNext: () => void; t: TFn }) {
  const subOptions = useMemo(() => substitutionOptions(p), [p]);
  const steps = useMemo(() => ['unknown', 'knowns', 'formula', ...(p.rearrangeOptions ? ['rearrange'] : []), ...(subOptions.length >= 2 ? ['substitute'] : []), 'calculate', 'unit', 'check'], [p, subOptions]);
  const [i, setI] = useState(0);
  // A finished step the learner is looking back at; their progress stays where it was.
  const [view, setView] = useState<number | null>(null);
  const [calcMsg, setCalcMsg] = useState<string | null>(null);
  const [slips, setSlips] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [knownsMsg, setKnownsMsg] = useState<string | null>(null);
  const [value, setValue] = useState('');
  const [tries, setTries] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [xp, setXp] = useState<number | null>(null);
  const knownChoices = useMemo(() => shuffle([...p.knowns, ...p.notGiven]), [p]);
  const unknownChoices = useMemo(() => [p.unknown, ...p.knowns.slice(0, 2), p.notGiven[0]].map(q), [p]);
  const step = steps[i];
  const advance = (firstTry: boolean) => {
    if (!firstTry) setSlips((n) => n + 1);
    setI((n) => n + 1);
  };
  const finish = (correct: boolean) => {
    if (xp === null) setXp(actions.recordSolved({ templateId, correct }));
  };

  const checkKnowns = () => {
    const want = new Set(p.knowns.map(q));
    const ok = selected.length === want.size && selected.every((x) => want.has(x));
    if (ok) return advance(knownsMsg === null);
    const extra = selected.filter((x) => !want.has(x));
    setKnownsMsg(extra.length ? t('“{x}” is not given in the problem. Select only quantities whose values you are told.', { x: extra[0] }) : t('Something is missing. Read the problem again — a quantity such as “from rest” may be given in words.'));
  };

  const checkValue = () => {
    const n = numberOf(value);
    const typedUnit = splitAnswer(value).unit;
    if (n !== null && close(n, p.answer)) {
      if (typedUnit && !sameUnit(typedUnit, p.unitOptions[0])) {
        setTries((x) => x + 1);
        setCalcMsg(T`The number is correct. ${capital(tr(p.unknown.label))} is measured in ${p.unitOptions[0]}.`);
        return;
      }
      if (tries > 0) setSlips((x) => x + 1);
      setCalcMsg(null);
      setI((x) => x + 1);
    } else {
      setTries((x) => x + 1);
      setCalcMsg(n === null ? null : diagnoseValue(p, n));
    }
  };

  const titles: Record<string, string> = { unknown: 'What are you asked to find?', knowns: 'Which quantities are you given?', formula: 'Which formula links them?', rearrange: 'Rearrange it for the unknown', substitute: 'Put the values into the formula', calculate: 'Calculate', unit: 'What is the unit of the answer?', check: 'Check the result' };
  const review: Record<string, ReactNode> = {
    unknown: (
      <>
        <MathExpr expr={p.unknown.sym} /> ({t(p.unknown.label)})
      </>
    ),
    knowns: <MathText text={p.knowns.map((k) => `${k.sym} = ${k.value} ${k.unit}`).join(',  ')} />,
    formula: <span className="math">{p.formulaOptions[0]}</span>,
    rearrange: <span className="math">{p.rearrangeOptions?.[0]}</span>,
    substitute: <span className="math">{p.substitution}</span>,
    calculate: (
      <span className="math">
        {p.substitution} = {formatAnswer(+p.answer.toPrecision(4))}
      </span>
    ),
    unit: <span className="math">{p.unitOptions[0]}</span>,
  };

  return (
    <div className="stack" style={{ marginTop: 16 }}>
      <ol className="stage-bar compact" aria-label={t('Steps')}>
        {steps.map((s, n) => (
          <li key={s} className={n < i ? 'done' : n === i ? 'current' : ''}>
            {n < i ? (
              <button className="stage-dot stage-dot-btn" onClick={() => setView(n)} aria-label={t('Look back at step {n}: {title}', { n: n + 1, title: t(titles[s]) })} title={t(titles[s])}>
                <Check size={12} strokeWidth={3} />
              </button>
            ) : (
              <span className="stage-dot">{n + 1}</span>
            )}
          </li>
        ))}
      </ol>
      {view !== null && view < i && (
        <div className="card stack" style={{ borderColor: 'var(--info)' }}>
          <h3 style={{ margin: 0 }}>
            {t('Step {n}', { n: view + 1 })}: {t(titles[steps[view]])}
          </h3>
          <div>{review[steps[view]]}</div>
          <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => setView(null)}>
            <ChevronLeft size={15} /> {t('Back to step {n}', { n: i + 1 })}
          </button>
        </div>
      )}

      {i > 0 && (
        <div className="card worked">
          {i > 0 && (
            <div>
              <strong>{t('Find')}:</strong> <MathExpr expr={p.unknown.sym} /> ({t(p.unknown.label)})
            </div>
          )}
          {i > 1 && (
            <div>
              <strong>{t('Known')}:</strong> <MathText text={p.knowns.map((k) => `${k.sym} = ${k.value} ${k.unit}`).join(',  ')} />
            </div>
          )}
          {i > 2 && (
            <div>
              <strong>{t('Formula')}:</strong> <span className="math">{p.formulaOptions[0]}</span>
            </div>
          )}
          {p.rearrangeOptions && i > steps.indexOf('rearrange') && (
            <div>
              <strong>{t('Rearranged')}:</strong> <span className="math">{p.rearrangeOptions[0]}</span>
            </div>
          )}
          {i > steps.indexOf('calculate') ? (
            <div>
              <strong>{t('Substitute')}:</strong> <span className="math">{p.substitution}</span> = {formatAnswer(+p.answer.toPrecision(4))}
            </div>
          ) : (
            steps.includes('substitute') &&
            i > steps.indexOf('substitute') && (
              <div>
                <strong>{t('Substitute')}:</strong> <span className="math">{p.substitution}</span>
              </div>
            )
          )}
        </div>
      )}

      <div className="card stack">
        <h3>
          {t('Step {n}', { n: i + 1 })}: {t(titles[step])}
        </h3>
        {step === 'unknown' && <Options options={unknownChoices} correct={q(p.unknown)} onRight={advance} t={t} />}
        {step === 'knowns' && (
          <>
            <div className="row-wrap">
              {knownChoices.map((k) => {
                const id = q(k);
                const on = selected.includes(id);
                return (
                  <button key={id} className={`chip ${on ? 'active' : ''}`} aria-pressed={on} onClick={() => setSelected(on ? selected.filter((x) => x !== id) : [...selected, id])}>
                    {id}
                  </button>
                );
              })}
            </div>
            {knownsMsg && <p className="small" style={{ color: 'var(--danger)' }}>{knownsMsg}</p>}
            <button className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }} disabled={!selected.length} onClick={checkKnowns}>
              {t('Check')}
            </button>
          </>
        )}
        {step === 'formula' && <Options options={p.formulaOptions} correct={p.formulaOptions[0]} onRight={advance} math t={t} />}
        {step === 'rearrange' && p.rearrangeOptions && <Options options={p.rearrangeOptions} correct={p.rearrangeOptions[0]} onRight={advance} math t={t} />}
        {step === 'substitute' && <Options options={subOptions} correct={p.substitution} onRight={advance} math t={t} />}
        {step === 'calculate' && (
          <>
            <p className="math" style={{ fontSize: '1.15rem' }}>
              {p.substitution}
            </p>
            <div className="numeric-answer">
              <input className="input number-input" inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && value && checkValue()} placeholder={t('Type a number')} aria-label={t('Your answer')} autoFocus />
              <button className="btn btn-primary" disabled={numberOf(value) === null} onClick={checkValue}>
                {t('Check')}
              </button>
            </div>
            {tries > 0 && <p className="small" style={{ color: 'var(--danger)' }}>{calcMsg ?? t('Not quite. Check the order of operations and try again. Answers within 2% are accepted.')}</p>}
            {tries >= 2 && !revealed && (
              <button
                className="btn btn-ghost btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => {
                  setRevealed(true);
                  finish(false);
                }}
              >
                {t('Show the worked solution')}
              </button>
            )}
            {revealed && <WorkedSolution p={p} t={t} />}
          </>
        )}
        {step === 'unit' && <Options options={p.unitOptions} correct={p.unitOptions[0]} onRight={(first) => (advance(first), finish(true))} t={t} />}
        {step === 'check' && (
          <>
            <div className="feedback-title" style={{ color: 'var(--success-strong)' }}>
              <CircleCheck size={24} /> {slips === 0 ? t('Solved without a slip!') : t('Solved, with {n} [[slip|slips]] along the way', { n: slips })}
            </div>
            <WorkedSolution p={p} t={t} />
            {xp !== null && <p className="small muted">{xp > 0 ? t('+{n} XP', { n: xp }) : t('Daily solver XP limit reached — the practice still counts.')}</p>}
          </>
        )}
        {(step === 'check' || revealed) && (
          <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }} onClick={onNext}>
            {t('Next problem')}
          </button>
        )}
      </div>
    </div>
  );
}

function Independent({ p, templateId, onNext, t }: { p: Problem; templateId: string; onNext: () => void; t: TFn }) {
  const [value, setValue] = useState('');
  const [unit, setUnit] = useState('');
  const [hints, setHints] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [state, setState] = useState<'open' | 'right' | 'shown'>('open');
  const [msg, setMsg] = useState<string | null>(null);
  const [xp, setXp] = useState<number | null>(null);
  const units = useMemo(() => shuffle(p.unitOptions), [p]);
  const hintList = [`${t('Formula')}: ${p.formulaOptions[0]}`, ...(p.rearrangeOptions ? [`${t('Rearranged')}: ${p.rearrangeOptions[0]}`] : []), `${t('Substitute')}: ${p.substitution}`];

  // A unit typed after the number ("4 m/s²") counts when no unit is chosen from the list.
  const typedUnit = splitAnswer(value).unit;
  const effectiveUnit = unit || (typedUnit ? (p.unitOptions.find((u) => sameUnit(u, typedUnit)) ?? typedUnit) : '');
  const check = () => {
    const n = numberOf(value);
    const numberOk = n !== null && close(n, p.answer);
    const unitOk = sameUnit(effectiveUnit, p.unitOptions[0]);
    setAttempts((x) => x + 1);
    if (numberOk && unitOk) {
      setState('right');
      setMsg(null);
      setXp(actions.recordSolved({ templateId, correct: true }));
    } else if (numberOk) setMsg(T`The number is correct. ${capital(tr(p.unknown.label))} is measured in ${p.unitOptions[0]}.`);
    else setMsg((n !== null && diagnoseValue(p, n)) || (unitOk ? t('The unit is right, but the number is not. Check your substitution and arithmetic.') : t('Neither the number nor the unit is right yet. Try a hint.')));
  };

  return (
    <div className="card stack" style={{ marginTop: 16 }}>
      <h3>
        {t('Your answer')}: <MathExpr expr={p.unknown.sym} /> =
      </h3>
      <div className="numeric-answer" style={{ flexWrap: 'wrap' }}>
        <input className="input number-input" inputMode="decimal" value={value} disabled={state !== 'open'} onChange={(e) => setValue(e.target.value)} placeholder={t('Type a number')} aria-label={t('Your answer')} />
        <select className="input select" style={{ width: 'auto', minHeight: 60 }} value={unit} disabled={state !== 'open'} onChange={(e) => setUnit(e.target.value)} aria-label={t('Unit of the answer')}>
          <option value="">{t('unit…')}</option>
          {units.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
        {state === 'open' && (
          <button className="btn btn-primary" disabled={numberOf(value) === null || !effectiveUnit} onClick={check}>
            {t('Check')}
          </button>
        )}
      </div>
      <p className="tiny faint" style={{ margin: 0 }}>{t('What is checked: the number (answers within 2% count) and the unit, separately. You can type the unit after the number or choose it from the list.')}</p>
      {msg && state === 'open' && (
        <p className="small row" style={{ color: 'var(--danger)', gap: 6 }}>
          <CircleX size={16} /> {msg}
        </p>
      )}
      {state === 'open' && (
        <div className="row-wrap">
          {hints < hintList.length && (
            <button className="btn btn-ghost btn-sm" onClick={() => setHints(hints + 1)}>
              <Lightbulb size={15} /> {t('Hint {n} of {max}', { n: hints + 1, max: hintList.length })}
            </button>
          )}
          {/* The full solution only unlocks after a genuine attempt. */}
          <button
            className="btn btn-ghost btn-sm"
            disabled={attempts === 0}
            title={attempts === 0 ? t('Try the problem first') : undefined}
            onClick={() => {
              setState('shown');
              setXp(actions.recordSolved({ templateId, correct: false }));
            }}
          >
            {t('Show the worked solution')}
          </button>
          {attempts === 0 && <span className="small faint">{t('The solution unlocks after your first attempt.')}</span>}
        </div>
      )}
      {hintList.slice(0, hints).map((h) => (
        <div key={h} className="hint-box">
          <Lightbulb size={18} />
          <span><MathText text={h} /></span>
        </div>
      ))}
      {state === 'right' && (
        <div className="feedback-title" style={{ color: 'var(--success-strong)' }}>
          <CircleCheck size={24} /> {t('Correct!')} {xp ? t('+{n} XP', { n: xp }) : ''}
        </div>
      )}
      {state !== 'open' && <WorkedSolution p={p} t={t} />}
      {state !== 'open' && (
        <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }} onClick={onNext}>
          {t('Next problem')}
        </button>
      )}
    </div>
  );
}

/** The lesson behind a problem, beside the learner's work: nothing on the page is cleared. */
function TheoryPanel({ lessonId, onClose, t }: { lessonId: string; onClose: () => void; t: TFn }) {
  const ref = getLesson(lessonId);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!ref) return null;
  const { lesson } = ref;
  return (
    <div className="piko-drawer-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="piko-drawer" role="dialog" aria-modal="true" aria-label={t('Theory')}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">{t('Theory')}</div>
            <h2 style={{ margin: 0 }}>{t(lesson.title)}</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label={t('Close')} autoFocus>
            <X size={20} />
          </button>
        </div>
        {lesson.formulas.map((f) => (
          <div key={f.expr} className="formula-chip">
            <MathExpr expr={f.expr} />
            <div className="small muted">
              <MathText text={f.note ?? f.name} />
            </div>
          </div>
        ))}
        {lesson.concepts.map((c) => (
          <div key={c.heading}>
            <h3 style={{ marginBottom: 4 }}>{c.heading}</h3>
            <p className="small" style={{ margin: 0 }}>
              <MathText text={c.body} />
            </p>
          </div>
        ))}
        {lesson.worked && (
          <div className="card card-tight">
            <div className="eyebrow">{lesson.worked.title}</div>
            <ol className="worked-steps">
              {lesson.worked.steps.map((x, k) => (
                <li key={k}>
                  <MathText text={x} />
                </li>
              ))}
            </ol>
          </div>
        )}
        <Link to={`/lesson/${lesson.id}`} className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }}>
          <BookOpen size={15} /> {t('Open the full lesson')}
        </Link>
      </aside>
    </div>
  );
}
