import { formatDate } from '../utils/date';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Compass, MapPin, RotateCcw, Unlock } from 'lucide-react';
import type { DiagnosticResult, Question } from '../types';
import { PLACEMENT_LEVELS, SKILL_AREAS, SKILL_LABEL, areaScore, followUp, placement, placementItem, type AreaScore, type SkillArea } from '../data/diagnostic';
import { COURSES, getLesson } from '../data/curriculum';
import { QuestionView } from '../lesson/QuestionView';
import { emptyResponse, grade, isComplete, type Response } from '../lesson/grading';
import { actions, useProgress } from '../state/store';
import { Piko, PikoSays } from '../components/Piko';
import { shuffle } from '../utils/random';
import { useT } from '../i18n';
import { MathText } from '../components/MathText';

const TOTAL = SKILL_AREAS.length * 2;

/** The bank lists the correct option first; each time it is shown the options are shuffled. */
function shuffled(q: Question): Question {
  if (q.type !== 'mcq' && q.type !== 'graph') return q;
  const options = shuffle(q.options);
  return { ...q, options, answer: options.indexOf(q.options[0]) };
}

/**
 * The adaptive placement assessment: six core questions, then for each area a harder question if
 * the core one was right or an easier one if it was not. "I don't know" is always available.
 */
export function PlacementTest({ interests, onDone, onSkip }: { interests: string[]; onDone: (r: DiagnosticResult) => void; onSkip?: () => void }) {
  const t = useT();
  const [core, setCore] = useState<Partial<Record<SkillArea, boolean>>>({});
  const [follow, setFollow] = useState<Partial<Record<SkillArea, boolean>>>({});
  const [index, setIndex] = useState(0);
  const phase2 = index >= SKILL_AREAS.length;
  const area = SKILL_AREAS[index % SKILL_AREAS.length];
  const item = phase2 ? followUp(area, !!core[area]) : placementItem(area, 'core');
  const q = useMemo(() => shuffled(item.question), [item]);
  const [response, setResponse] = useState<Response>(() => emptyResponse(q));

  const submit = (known: boolean) => {
    const ok = known && grade(q, response);
    const nextCore = phase2 ? core : { ...core, [area]: ok };
    const nextFollow = phase2 ? { ...follow, [area]: ok } : follow;
    setCore(nextCore);
    setFollow(nextFollow);
    if (index + 1 < TOTAL) {
      // Clear the answer for the next question (same component, different question).
      const upcoming = index + 1 >= SKILL_AREAS.length ? followUp(SKILL_AREAS[(index + 1) % SKILL_AREAS.length], !!nextCore[SKILL_AREAS[(index + 1) % SKILL_AREAS.length]]) : placementItem(SKILL_AREAS[index + 1], 'core');
      setResponse(emptyResponse(upcoming.question));
      return setIndex(index + 1);
    }
    const areas = Object.fromEntries(SKILL_AREAS.map((k) => [k, areaScore(!!nextCore[k], !!nextFollow[k])])) as Record<SkillArea, AreaScore>;
    onDone(placement(areas, interests));
  };

  return (
    <div className="stack" style={{ gap: 16 }} data-placement={q.id} data-answer={import.meta.env.DEV && (q.type === 'mcq' || q.type === 'graph') ? q.options[q.answer] : undefined}>
      <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
        <span className="badge info">{t('Placement · question {n} of {total}', { n: index + 1, total: TOTAL })}</span>
        <span className="badge">{t(SKILL_LABEL[area])}</span>
      </div>
      <div className="progress" style={{ height: 6 }}>
        <div style={{ width: `${(index / TOTAL) * 100}%` }} />
      </div>
      <h2 className="question-prompt"><MathText text={q.prompt} /></h2>
      <QuestionView q={q} response={response} onChange={setResponse} checked={false} />
      <div className="row" style={{ justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <div className="row" style={{ gap: 6 }}>
          <button className="btn btn-ghost" onClick={() => submit(false)} title={t('Counts as not known yet')}>
            {t('I don’t know')}
          </button>
          {onSkip && (
            <button className="btn btn-ghost btn-sm" onClick={onSkip}>
              {t('Skip the assessment')}
            </button>
          )}
        </div>
        <button className="btn btn-primary" disabled={!isComplete(q, response)} onClick={() => submit(true)}>
          {index + 1 === TOTAL ? t('See my learning path') : t('Next')} <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

const AREA_TEXT = ['Not yet', 'Developing', 'Secure', 'Strong'];
const AREA_TONE = ['var(--danger)', 'var(--warning)', 'var(--primary)', 'var(--success)'];

/** The personalised result: level, strong and weak areas, where to start and what was opened. */
export function PlacementResult({ result, onStart, onStartFromBeginning, startLabel }: { result: DiagnosticResult; onStart: () => void; onStartFromBeginning?: () => void; startLabel?: string }) {
  const t = useT();
  const level = PLACEMENT_LEVELS[(result.level ?? 1) - 1];
  const start = getLesson(result.recommendedLessonId);
  const opened = new Set(result.unlocked ?? []);
  const review = (result.review ?? []).map((id) => getLesson(id)).filter((x): x is NonNullable<typeof x> => !!x);
  return (
    <div className="stack" style={{ gap: 16 }}>
      <PikoSays mood={result.selfAssessed ? 'happy' : (result.level ?? 1) >= 3 ? 'excited' : 'encouraging'} size={76}>
        <strong>{t('Your level: {level}', { level: t(level.label) })}</strong>
        <p className="small" style={{ marginTop: 2 }}>
          {t(level.note)}
          {!result.selfAssessed && <> {t('You answered {n} of {total} correctly.', { n: result.correct, total: result.total })}</>}
        </p>
      </PikoSays>

      {!result.selfAssessed && result.areas && (
        <div className="card card-tight">
          <div className="eyebrow" style={{ marginBottom: 8 }}>
            {t('Your skills')}
          </div>
          <div className="stack-sm">
            {SKILL_AREAS.map((k) => {
              const v = result.areas![k] ?? 0;
              return (
                <div key={k} className="skill-row">
                  <span>{t(SKILL_LABEL[k])}</span>
                  <span className="skill-bar" aria-hidden="true">
                    <span style={{ width: `${(v / 3) * 100}%`, background: AREA_TONE[v] }} />
                  </span>
                  <strong style={{ color: AREA_TONE[v] }}>{t(AREA_TEXT[v])}</strong>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {start && (
        <div className="card card-tight" style={{ borderColor: start.course.color }}>
          <div className="eyebrow row" style={{ gap: 6 }}>
            <MapPin size={14} /> {t('Start here')} · {t(start.course.title)}
          </div>
          <h3 style={{ marginTop: 4 }}>{t(start.lesson.title)}</h3>
          <p className="small muted">{t(start.lesson.tagline)}</p>
        </div>
      )}

      <div className="card card-tight">
        <div className="eyebrow row" style={{ gap: 6, marginBottom: 8 }}>
          <Compass size={14} /> {t('Your learning map')}
        </div>
        <div className="stack-sm">
          {COURSES.map((c) => {
            const lessons = c.units.flatMap((u) => u.lessons);
            const n = lessons.filter((l) => opened.has(l.id)).length;
            const here = start?.course.id === c.id;
            return (
              <div key={c.id} className="map-row">
                <span className="map-dot" style={{ background: c.color }} />
                <span style={{ flex: 1, minWidth: 0 }}>{t(c.title)}</span>
                {here ? <span className="badge primary">{t('Start here')}</span> : n > 0 ? <span className="badge success">{t('Open')}</span> : <span className="badge">{t('Unlocks as you go')}</span>}
                {n > 1 && <span className="tiny faint">{t('{n} lessons you may skip', { n: here ? n - 1 : n })}</span>}
              </div>
            );
          })}
        </div>
        <p className="tiny faint row" style={{ gap: 6, marginTop: 10 }}>
          <Unlock size={13} /> {t('Skipped lessons are opened, not marked as done. You can go back to any of them.')}
        </p>
      </div>

      {review.length > 0 && (
        <div className="card card-tight">
          <div className="eyebrow" style={{ marginBottom: 6 }}>
            {t('Recommended to close gaps')}
          </div>
          <ul className="try-list small">
            {review.map((r) => (
              <li key={r.lesson.id}>
                {t(r.lesson.title)} <span className="faint">· {t(r.course.short)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button className="btn btn-primary btn-lg" onClick={onStart}>
        {startLabel ?? t('Start learning')} <ChevronRight size={18} />
      </button>
      {onStartFromBeginning && (
        <button className="btn btn-ghost btn-sm" onClick={onStartFromBeginning}>
          {t('Start from the very beginning instead')}
        </button>
      )}
    </div>
  );
}

/** /placement — take the assessment again at any time, or go back to the beginning. */
export function Placement() {
  const t = useT();
  const s = useProgress();
  const navigate = useNavigate();
  const [stage, setStage] = useState<'intro' | 'test' | 'result'>('intro');
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  return (
    <div className="page page-narrow" style={{ maxWidth: 640 }}>
      <div className="page-header">
        <div>
          <h1>{t('Placement assessment')}</h1>
          <p className="muted">{t('12 short questions that adapt to your answers. It never costs hearts and never locks anything.')}</p>
        </div>
      </div>
      <div className="card">
        {stage === 'intro' && (
          <div className="stack" style={{ gap: 16 }}>
            <PikoSays mood="thinking">
              {s.diagnostic && !s.diagnostic.selfAssessed
                ? t('You last took it on {date} and scored {n} of {total}. Taking it again replaces that result; your completed lessons are kept.', { date: formatDate(s.diagnostic.takenAt, s.settings.language), n: s.diagnostic.correct, total: s.diagnostic.total })
                : t('Answer honestly and use “I don’t know” freely: the aim is to find the right starting point, not a high score.')}
            </PikoSays>
            <div className="row-wrap">
              <button className="btn btn-primary" onClick={() => setStage('test')}>
                {t('Start the assessment')} <ChevronRight size={18} />
              </button>
              {(s.unlocked.length > 0 || s.diagnostic) && (
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    actions.clearPlacement();
                    navigate('/');
                  }}
                >
                  <RotateCcw size={16} /> {t('Restart from the beginning')}
                </button>
              )}
              <Link className="btn btn-ghost" to="/">
                {t('Cancel')}
              </Link>
            </div>
            <p className="tiny faint">{t('“Restart from the beginning” removes the skip-ahead openings so lessons unlock in order again. Lessons you have completed stay completed.')}</p>
          </div>
        )}
        {stage === 'test' && (
          <PlacementTest
            interests={s.profile.interests ?? []}
            onDone={(r) => {
              setResult(r);
              setStage('result');
            }}
          />
        )}
        {stage === 'result' && result && (
          <PlacementResult
            result={result}
            startLabel={t('Use this learning path')}
            onStart={() => {
              actions.applyPlacement(result);
              navigate('/');
            }}
          />
        )}
        {stage === 'result' && !result && <Piko mood="confused" />}
      </div>
    </div>
  );
}
