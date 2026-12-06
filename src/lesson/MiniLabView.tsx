import { PikoSpeaker } from '../components/PikoCaption';
import { useRef, useState } from 'react';
import { ArrowLeftRight, Check, Eye, FlaskConical, X } from 'lucide-react';
import type { MiniLab } from '../types';
import { MathText } from '../components/MathText';
import { useT } from '../i18n';
import { sounds } from '../utils/sound';

/**
 * A lesson's mini-lab. The student works through its steps in order — predict, act, observe,
 * explain — and Continue unlocks only when every step is done. A prediction is never marked
 * against the student's lesson score; it is compared with what they then observe.
 */
export function MiniLabView({ lab, onDone, speakerId }: { lab: MiniLab; onDone: () => void; speakerId?: string }) {
  const t = useT();
  const [stepIndex, setStepIndex] = useState(0);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const [state, setState] = useState({ start: lab.setup.start ?? 0, finish: lab.setup.finish ?? 0, revealed: false, swapped: false });
  const step = lab.steps[Math.min(stepIndex, lab.steps.length - 1)];
  const next = () => {
    if (stepIndex + 1 >= lab.steps.length) {
      setDone(true);
      onDone();
      sounds.correct();
    } else setStepIndex(stepIndex + 1);
  };

  // What the current step needs before it is complete.
  const dx = state.finish - state.start;
  const complete = (() => {
    switch (step.id) {
      case 'predict':
      case 'swap':
        return picked[step.id] !== undefined && (step.id !== 'swap' || state.swapped);
      case 'reveal':
        return state.revealed;
      case 'zero':
        return dx === 0;
      default:
        return true;
    }
  })();

  return (
    <div className="step-minilab stack">
      <div className="eyebrow row" style={{ gap: 6 }}>
        <FlaskConical size={16} /> {t('Mini-lab')}
      </div>
      <h1>{lab.title}</h1>
      <p className="muted">{lab.task}</p>
      {lab.kind === 'displacement-markers' && (
        <DisplacementMarkers
          start={state.start}
          finish={state.finish}
          revealed={state.revealed}
          locked={step.id === 'predict'}
          onChange={(start, finish) => setState((s) => ({ ...s, start, finish }))}
        />
      )}

      <ol className="minilab-steps">
        {lab.steps.map((st, i) => (
          <li key={st.id} className={i < stepIndex || done ? 'done' : i === stepIndex ? 'current' : 'todo'} aria-current={i === stepIndex && !done ? 'step' : undefined}>
            <span className="minilab-num">{i < stepIndex || done ? <Check size={14} /> : i + 1}</span>
            <span>
              <MathText text={st.prompt} />
            </span>
          </li>
        ))}
      </ol>

      {!done && (
        <div className="card stack-sm minilab-task">
          <strong><MathText text={step.prompt} /></strong>
          {step.options && (
            <div className="choices" role="radiogroup" aria-label={step.prompt}>
              {step.options.map((o, i) => {
                const chosen = picked[step.id] === i;
                const show = chosen && (step.id !== 'predict' || state.revealed) && step.answer !== undefined;
                return (
                  <button
                    key={o}
                    role="radio"
                    aria-checked={chosen}
                    className={`choice ${chosen ? 'selected' : ''} ${show ? (i === step.answer ? 'correct' : 'wrong') : ''}`}
                    disabled={step.id === 'swap' && !state.swapped}
                    onClick={() => setPicked({ ...picked, [step.id]: i })}
                  >
                    <span className="choice-key">{i + 1}</span>
                    <span>{o}</span>
                  </button>
                );
              })}
            </div>
          )}
          {step.id === 'reveal' && !state.revealed && (
            <button className="btn btn-primary" onClick={() => (setState((s) => ({ ...s, revealed: true })), sounds.tap())}>
              <Eye size={16} /> {t('Reveal the displacement arrow')}
            </button>
          )}
          {step.id === 'reveal' && state.revealed && lab.steps[0].id === 'predict' && picked.predict !== undefined && (
            <p className={`small minilab-check ${picked.predict === lab.steps[0].answer ? 'ok' : 'no'}`}>
              {picked.predict === lab.steps[0].answer ? <Check size={14} /> : <X size={14} />}{' '}
              {picked.predict === lab.steps[0].answer ? t('Your prediction matches what you see.') : t('Your prediction does not match: the arrow always runs from the start to the finish.')}
            </p>
          )}
          {step.id === 'swap' && (
            <button className="btn btn-secondary" disabled={state.swapped} onClick={() => setState((s) => ({ ...s, start: s.finish, finish: s.start, swapped: true, revealed: true }))}>
              <ArrowLeftRight size={16} /> {t('Swap the markers')}
            </button>
          )}
          {step.id === 'zero' && dx === 0 && <p className="small minilab-check ok"><Check size={14} /> {t('Δx = 0: you finished exactly where you started.')}</p>}
          <button className="btn btn-primary" disabled={!complete} onClick={next}>
            {stepIndex + 1 >= lab.steps.length ? t('Finish the mini-lab') : t('Next step')}
          </button>
        </div>
      )}
      {done && (
        <div className="card minilab-conclusion">
          <div className="eyebrow">{t('What you found')}</div>
          <p><MathText text={lab.conclusion} /></p>
          <PikoSpeaker id={speakerId ?? 'lab:result'} compact size={48} mood="happy" pose="point" lines={[lab.conclusion]} />
        </div>
      )}
    </div>
  );
}

const MIN = -50;
const MAX = 50;
const SNAP = 5;

/**
 * A number line from −50 m to +50 m (east positive) with draggable start (S) and finish (F)
 * markers. Keyboard: focus a marker and use the arrow keys (5 m steps).
 */
function DisplacementMarkers({ start, finish, revealed, locked, onChange }: { start: number; finish: number; revealed: boolean; locked: boolean; onChange: (start: number, finish: number) => void }) {
  const t = useT();
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<'S' | 'F' | null>(null);
  const W = 600;
  const X = (v: number) => 40 + ((v - MIN) / (MAX - MIN)) * (W - 80);
  const toValue = (clientX: number) => {
    const r = svg.current!.getBoundingClientRect();
    const v = MIN + (((clientX - r.left) / r.width) * W - 40) / ((W - 80) / (MAX - MIN));
    return Math.max(MIN, Math.min(MAX, Math.round(v / SNAP) * SNAP));
  };
  const move = (which: 'S' | 'F', v: number) => (which === 'S' ? onChange(v, finish) : onChange(start, v));
  const dx = finish - start;
  const fmt = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}`;
  const marker = (which: 'S' | 'F', v: number, color: string) => (
    <g
      tabIndex={locked ? -1 : 0}
      role="slider"
      aria-label={which === 'S' ? t('Start position') : t('Finish position')}
      aria-valuemin={MIN}
      aria-valuemax={MAX}
      aria-valuenow={v}
      aria-valuetext={`${fmt(v)} m`}
      aria-disabled={locked}
      className="dm-marker"
      style={{ cursor: locked ? 'not-allowed' : 'grab' }}
      onPointerDown={(e) => {
        if (locked) return;
        (e.currentTarget as Element).setPointerCapture(e.pointerId);
        drag.current = which;
      }}
      onKeyDown={(e) => {
        if (locked) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') (e.preventDefault(), move(which, Math.max(MIN, v - SNAP)));
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') (e.preventDefault(), move(which, Math.min(MAX, v + SNAP)));
      }}
    >
      <path d={`M${X(v)} 92 l-12 -20 h24 z`} fill={color} />
      <circle cx={X(v)} cy={58} r={19} fill={color} />
      <text x={X(v)} y={65} textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff">
        {which}
      </text>
      <text x={X(v)} y={28} textAnchor="middle" fontSize="20" fontWeight="600" fill="var(--text)">
        {fmt(v)} m
      </text>
    </g>
  );
  return (
    <figure className="dm-figure">
      <svg
        ref={svg}
        viewBox={`0 0 ${W} 178`}
        className="viz-svg dm-svg"
        onPointerMove={(e) => drag.current && move(drag.current, toValue(e.clientX))}
        onPointerUp={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
      >
        <line x1={X(MIN)} y1={100} x2={X(MAX)} y2={100} stroke="var(--text-2)" strokeWidth="2" />
        {Array.from({ length: (MAX - MIN) / 10 + 1 }, (_, i) => MIN + i * 10).map((v) => (
          <g key={v}>
            <line x1={X(v)} y1={94} x2={X(v)} y2={106} stroke="var(--text-3)" />
            {/* Every 20 m labelled, so the numbers stay readable on a phone. */}
            {v % 20 === 0 || v === MIN || v === MAX ? (
              <text x={X(v)} y={128} textAnchor="middle" fontSize="18" fill="var(--text-2)">
                {fmt(v)}
              </text>
            ) : null}
          </g>
        ))}
        <text x={X(0)} y={152} textAnchor="middle" fontSize="17" fill="var(--text-2)">
          {t('marker')}
        </text>
        <text x={X(MAX)} y={152} textAnchor="end" fontSize="17" fill="var(--text-2)">
          {t('East +')} →
        </text>
        <text x={X(MIN)} y={152} textAnchor="start" fontSize="17" fill="var(--text-2)">
          ← {t('West −')}
        </text>
        {revealed && dx !== 0 && (
          <g className="dm-arrow">
            <line x1={X(start)} y1={170} x2={X(finish) + (dx > 0 ? -8 : 8)} y2={170} stroke="var(--primary)" strokeWidth="5" />
            <path d={`M${X(finish)} 170 l${dx > 0 ? -14 : 14} -8 v16 z`} fill="var(--primary)" />
          </g>
        )}
        {marker('S', start, 'var(--chart-2)')}
        {marker('F', finish, 'var(--chart-1)')}
      </svg>
      <figcaption className="dm-readout" aria-live="polite">
        {revealed ? (
          <MathText text={`Δx = ${t('x_final')} − ${t('x_initial')} = (${fmt(finish)} m) − (${fmt(start)} m) = ${dx === 0 ? '0' : fmt(dx)} m`} />
        ) : (
          <span className="muted small">{t('Δx is hidden until you reveal it.')}</span>
        )}
      </figcaption>
    </figure>
  );
}
