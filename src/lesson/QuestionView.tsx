import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { ArrowQuestion, ArrowScene, MatchQuestion, OrderQuestion, PickGraphQuestion, Question, TilesQuestion } from '../types';
import { tilePool } from './grading';
import { useT } from '../i18n';
import type { Response } from './grading';
import { Chart } from '../components/Chart';
import { shuffle } from '../utils/random';
import { MathText } from '../components/MathText';

interface Props {
  q: Question;
  response: Response;
  onChange: (r: Response) => void;
  /** After checking: lock input and show right/wrong styling. */
  checked: boolean;
}

export function QuestionView({ q, response, onChange, checked }: Props) {
  const t = useT();
  switch (q.type) {
    case 'mcq':
    case 'formula':
    case 'graph':
      return (
        <div className="stack">
          {q.type === 'graph' && (
            <div className="card card-tight graph-card">
              <Chart series={q.graph.series} xLabel={q.graph.xLabel} yLabel={q.graph.yLabel} xMax={q.graph.xMax} yMax={q.graph.yMax} yMin={q.graph.yMin} height={240} />
            </div>
          )}
          <Choices
            options={q.options}
            answer={q.answer}
            selected={response.type === 'choice' ? response.index : null}
            onSelect={(index) => onChange({ type: 'choice', index })}
            checked={checked}
            math={q.type === 'formula'}
          />
        </div>
      );
    case 'truefalse':
      return (
        <Choices
          options={[t('True'), t('False')]}
          answer={q.answer ? 0 : 1}
          selected={response.type === 'bool' && response.value !== null ? (response.value ? 0 : 1) : null}
          onSelect={(i) => onChange({ type: 'bool', value: i === 0 })}
          checked={checked}
          columns={2}
        />
      );
    case 'fill':
      return <FillInput sentence={q.sentence} unit={q.unit} value={response.type === 'text' ? response.value : ''} onChange={(value) => onChange({ type: 'text', value })} checked={checked} />;
    case 'numeric':
      return (
        <div className="numeric-answer">
          <NumberField value={response.type === 'text' ? response.value : ''} onChange={(value) => onChange({ type: 'text', value })} checked={checked} label={t('Your answer')} />
          <span className="unit-chip">{q.unit}</span>
        </div>
      );
    case 'match':
      return <Match q={q} pairs={response.type === 'match' ? response.pairs : {}} onChange={(pairs) => onChange({ type: 'match', pairs })} checked={checked} />;
    case 'order':
      return <Order q={q} order={response.type === 'order' ? response.order : []} onChange={(order) => onChange({ type: 'order', order })} checked={checked} />;
    case 'tiles':
      return <Tiles q={q} order={response.type === 'order' ? response.order : []} onChange={(order) => onChange({ type: 'order', order })} checked={checked} />;
    case 'pickgraph':
      return <PickGraph q={q} selected={response.type === 'choice' ? response.index : null} onSelect={(index) => onChange({ type: 'choice', index })} checked={checked} />;
    case 'arrow':
      return <ArrowPick q={q} selected={response.type === 'choice' ? response.index : null} onSelect={(index) => onChange({ type: 'choice', index })} checked={checked} />;
    case 'spot':
      return (
        <div className="spot-lines" role="radiogroup" aria-label={t('Lines of the solution')}>
          {q.lines.map((line, i) => {
            const selected = response.type === 'choice' && response.index === i;
            const state = checked ? (i === q.answer ? 'correct' : selected ? 'wrong' : 'dim') : selected ? 'selected' : '';
            return (
              <button key={i} role="radio" aria-checked={selected} className={`choice spot-line ${state}`} disabled={checked} onClick={() => onChange({ type: 'choice', index: i })}>
                <span className="choice-key">{i + 1}</span>
                <span className="math"><MathText text={line} /></span>
              </button>
            );
          })}
        </div>
      );
  }
}

/** v10: build an equation by tapping tiles into the answer line; tap a placed tile to take it (and later ones) back. */
function Tiles({ q, order, onChange, checked }: { q: TilesQuestion; order: number[]; onChange: (o: number[]) => void; checked: boolean }) {
  const t = useT();
  const pool = tilePool(q);
  const bank = useMemo(() => {
    let o = shuffle(pool.map((_, i) => i));
    if (o.slice(0, q.tiles.length).every((v, i) => pool[v] === q.tiles[i])) o = [...o.slice(1), o[0]];
    return o;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);
  const place = (i: number) => !checked && order.length < q.tiles.length && !order.includes(i) && onChange([...order, i]);
  const takeBack = (at: number) => !checked && onChange(order.slice(0, at));
  return (
    <div className="stack-sm tiles-q">
      <p className="small faint">{t('Tap the tiles in order to build the equation. Tap a placed tile to take it back.')}</p>
      <div className={`tile-line ${checked ? 'checked' : ''}`} aria-label={t('Your equation')}>
        {order.length === 0 && <span className="tile-placeholder">{t('Your equation appears here')}</span>}
        {order.map((v, at) => {
          const state = checked ? (pool[v] === q.tiles[at] ? 'correct' : 'wrong') : 'placed';
          return (
            <button key={`${v}-${at}`} className={`tile ${state}`} disabled={checked} onClick={() => takeBack(at)}>
              <MathText text={pool[v]} />
            </button>
          );
        })}
        {!checked && Array.from({ length: Math.max(0, q.tiles.length - order.length) }, (_, i) => <span key={`gap-${i}`} className="tile-gap" />)}
      </div>
      <div className="tile-bank" role="group" aria-label={t('Tiles')}>
        {bank.map((i) => (
          <button key={i} className={`tile ${order.includes(i) ? 'used' : ''}`} disabled={checked || order.includes(i)} onClick={() => place(i)} data-tile={pool[i]}>
            <MathText text={pool[i]} />
          </button>
        ))}
      </div>
      {checked && (
        <p className="small" data-correct-equation>
          {t('Correct equation:')} <strong className="math"><MathText text={q.tiles.join(' ')} /></strong>
        </p>
      )}
    </div>
  );
}

/** v10: tap the graph that shows the relationship. */
function PickGraph({ q, selected, onSelect, checked }: { q: PickGraphQuestion; selected: number | null; onSelect: (i: number) => void; checked: boolean }) {
  const t = useT();
  const order = useMemo(() => shuffle(q.graphs.map((_, i) => i)), [q]);
  return (
    <div className="pick-graphs" role="radiogroup" aria-label={t('Graphs')}>
      {order.map((i, n) => {
        const g = q.graphs[i];
        const state = checked ? (i === q.answer ? 'correct' : i === selected ? 'wrong' : 'dim') : i === selected ? 'selected' : '';
        return (
          <button key={i} role="radio" aria-checked={i === selected} className={`choice pick-graph ${state}`} disabled={checked} onClick={() => onSelect(i)} data-graph={i}>
            <span className="choice-key">{n + 1}</span>
            <Chart series={g.series} xLabel={g.xLabel} yLabel={g.yLabel} xMax={g.xMax} yMax={g.yMax} yMin={g.yMin} width={250} height={230} />
          </button>
        );
      })}
    </div>
  );
}

const rad = (deg: number) => (deg * Math.PI) / 180;

/** The object and surface of an arrow question, drawn around (0, 0) in a 240 × 200 box. */
function SceneArt({ scene }: { scene: ArrowScene }) {
  const t = useT();
  const slope = scene.surface === 'incline' ? (scene.slope ?? 30) : 0;
  return (
    <g>
      {scene.surface === 'string' && <line x1={0} y1={-100} x2={0} y2={-26} className="scene-string" />}
      {scene.surface === 'string' && <line x1={-40} y1={-100} x2={40} y2={-100} className="scene-ground" />}
      <g transform={`rotate(${-slope})`}>
        {(scene.surface === 'floor' || scene.surface === 'incline') && <line x1={-125} y1={27} x2={125} y2={27} className="scene-ground" />}
        {scene.object === 'block' && <rect x={-26} y={-26} width={52} height={52} rx={6} className="scene-obj" />}
        {scene.object === 'ball' && <circle r={26} className="scene-obj" />}
        {scene.object === 'charge' && <circle r={22} className="scene-obj charge" />}
        {scene.object === 'car' && (
          <g>
            <rect x={-34} y={-20} width={68} height={30} rx={8} className="scene-obj" />
            <circle cx={-18} cy={14} r={9} className="scene-wheel" />
            <circle cx={18} cy={14} r={9} className="scene-wheel" />
          </g>
        )}
        {scene.object === 'plane' && <path d="M -40 0 L 30 -6 L 44 0 L 30 6 Z M -6 -2 L -18 -30 L -8 -30 L 10 -3 Z M -6 2 L -18 30 L -8 30 L 10 3 Z M -38 -1 L -46 -14 L -40 -14 L -30 -2 Z" className="scene-obj" />}
        {scene.mark && (
          <text textAnchor="middle" dy="7" className="scene-mark">
            {scene.mark}
          </text>
        )}
      </g>
      {scene.motion !== undefined && (
        <g className="scene-motion-key">
          <line x1={-112} y1={-92} x2={-112 + Math.cos(rad(scene.motion)) * 34} y2={-92 - Math.sin(rad(scene.motion)) * 34} className="scene-motion" markerEnd="url(#motion-head)" />
          <text x={-112} y={-70} className="scene-motion-label">
            {t('moving')}
          </text>
        </g>
      )}
    </g>
  );
}

/** v10: tap the arrow that shows the force asked for. */
function ArrowPick({ q, selected, onSelect, checked }: { q: ArrowQuestion; selected: number | null; onSelect: (i: number) => void; checked: boolean }) {
  const t = useT();
  return (
    <div className="arrow-q">
      <svg viewBox="-122 -130 244 222" className="arrow-scene" role="group" aria-label={t('Diagram: tap an arrow')}>
        <defs>
          <marker id="motion-head" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" className="scene-motion-head" />
          </marker>
        </defs>
        <SceneArt scene={q.scene} />
        {q.arrows.map((deg, i) => {
          const len = 78;
          const x = Math.cos(rad(deg)) * len;
          const y = -Math.sin(rad(deg)) * len;
          const hx = Math.cos(rad(deg)) * (len + 4);
          const hy = -Math.sin(rad(deg)) * (len + 4);
          const state = checked ? (i === q.answer ? 'correct' : i === selected ? 'wrong' : 'dim') : i === selected ? 'selected' : '';
          const left = rad(deg + 150);
          const right = rad(deg - 150);
          return (
            <g key={i} className={`force-arrow ${state}`} role="radio" aria-checked={i === selected} aria-label={t('Arrow {n}', { n: i + 1 })} tabIndex={checked ? -1 : 0} onClick={() => !checked && onSelect(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && !checked && onSelect(i)} data-arrow={i}>
              <line x1={0} y1={0} x2={x} y2={y} className="force-hit" />
              <line x1={0} y1={0} x2={x} y2={y} className="force-shaft" />
              <polygon points={`${hx},${hy} ${hx + Math.cos(left) * 14},${hy - Math.sin(left) * 14} ${hx + Math.cos(right) * 14},${hy - Math.sin(right) * 14}`} className="force-head" />
              <circle cx={Math.cos(rad(deg)) * (len + 24)} cy={-Math.sin(rad(deg)) * (len + 24)} r={11} className="force-badge" />
              <text x={Math.cos(rad(deg)) * (len + 24)} y={-Math.sin(rad(deg)) * (len + 24)} dy="4" textAnchor="middle" className="force-num">
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Step ordering: tap the steps in sequence; tap a placed step to take it (and all later ones) back. */
function Order({ q, order, onChange, checked }: { q: OrderQuestion; order: number[]; onChange: (o: number[]) => void; checked: boolean }) {
  const t = useT();
  const shuffled = useMemo(() => {
    // Never present the steps already in the right order.
    let o = shuffle(q.items.map((_, i) => i));
    if (o.every((v, i) => v === i)) o = [...o.slice(1), o[0]];
    return o;
  }, [q]);
  const toggle = (i: number) => {
    if (checked) return;
    const at = order.indexOf(i);
    onChange(at === -1 ? [...order, i] : order.slice(0, at));
  };
  return (
    <div className="stack-sm">
      <p className="small faint">{t('Tap the steps in the correct order. Tap a numbered step to undo from there.')}</p>
      {shuffled.map((i) => {
        const pos = order.indexOf(i);
        const state = checked ? (pos === i ? 'correct' : 'wrong') : pos !== -1 ? 'paired' : '';
        return (
          <button key={i} className={`choice match-item ${state}`} disabled={checked} onClick={() => toggle(i)} aria-label={`${q.items[i]}${pos !== -1 ? ` — ${t('step {n}', { n: pos + 1 })}` : ''}`}>
            <span className={`pair-tag ${pos === -1 ? 'empty' : ''}`}>{pos === -1 ? '' : pos + 1}</span>
            <span><MathText text={q.items[i]} /></span>
          </button>
        );
      })}
    </div>
  );
}

function Choices({
  options,
  answer,
  selected,
  onSelect,
  checked,
  math,
  columns,
}: {
  options: string[];
  answer: number;
  selected: number | null;
  onSelect: (i: number) => void;
  checked: boolean;
  math?: boolean;
  columns?: number;
}) {
  // Shuffle once per question so the answer is not always in the same slot.
  const order = useMemo(() => (columns === 2 ? options.map((_, i) => i) : shuffle(options.map((_, i) => i))), [options, columns]);

  useEffect(() => {
    if (checked) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      const n = Number(e.key);
      if (n >= 1 && n <= order.length) onSelect(order[n - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [order, onSelect, checked]);

  return (
    <div className={`choices ${columns === 2 ? 'two' : ''}`} role="radiogroup">
      {order.map((i, pos) => {
        let state = '';
        if (checked) {
          if (i === answer) state = 'correct';
          else if (i === selected) state = 'wrong';
          else state = 'dim';
        } else if (i === selected) state = 'selected';
        return (
          <button key={i} role="radio" aria-checked={i === selected} className={`choice ${state} ${math ? 'math-choice' : ''}`} disabled={checked} onClick={() => onSelect(i)}>
            <span className="choice-key">{checked && i === answer ? <Check size={14} strokeWidth={3} /> : checked && i === selected ? <X size={14} strokeWidth={3} /> : pos + 1}</span>
            <span className={math ? 'math' : ''}><MathText text={options[i]} /></span>
          </button>
        );
      })}
    </div>
  );
}

function NumberField({ value, onChange, checked, label, compact }: { value: string; onChange: (v: string) => void; checked: boolean; label: string; compact?: boolean }) {
  const placeholder = useT()('Type a number');
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!checked) ref.current?.focus({ preventScroll: true });
  }, [checked]);
  return (
    <input
      ref={ref}
      className={`input number-input ${compact ? 'compact' : ''}`}
      inputMode="decimal"
      autoComplete="off"
      placeholder={compact ? '?' : placeholder}
      aria-label={label}
      value={value}
      disabled={checked}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function FillInput({ sentence, unit, value, onChange, checked }: { sentence: string; unit?: string; value: string; onChange: (v: string) => void; checked: boolean }) {
  const [before, after] = sentence.split('___');
  return (
    <div className="fill-sentence">
      <span><MathText text={before} /></span>
      <NumberField value={value} onChange={onChange} checked={checked} label={unit ? `${unit}` : 'value'} compact />
      <span><MathText text={after ?? ''} /></span>
    </div>
  );
}

function Match({ q, pairs, onChange, checked }: { q: MatchQuestion; pairs: Record<number, number>; onChange: (p: Record<number, number>) => void; checked: boolean }) {
  const t = useT();
  const rightOrder = useMemo(() => shuffle(q.pairs.map((_, i) => i)), [q]);
  const [activeLeft, setActiveLeft] = useState<number | null>(null);
  const usedRight = new Set(Object.values(pairs));

  const pickLeft = (i: number) => {
    if (checked) return;
    if (pairs[i] !== undefined) {
      // Tapping a paired item un-pairs it.
      const next = { ...pairs };
      delete next[i];
      onChange(next);
      setActiveLeft(i);
      return;
    }
    setActiveLeft(i);
  };
  const pickRight = (j: number) => {
    if (checked) return;
    const owner = Object.entries(pairs).find(([, r]) => r === j)?.[0];
    if (activeLeft === null) {
      if (owner !== undefined) {
        const next = { ...pairs };
        delete next[Number(owner)];
        onChange(next);
      }
      return;
    }
    const next = { ...pairs };
    if (owner !== undefined) delete next[Number(owner)];
    next[activeLeft] = j;
    onChange(next);
    const nextFree = q.pairs.findIndex((_, i) => next[i] === undefined);
    setActiveLeft(nextFree === -1 ? null : nextFree);
  };

  // Pair colours so students can see which items they linked.
  const pairNumber = (left: number) => Object.keys(pairs).map(Number).sort((a, b) => a - b).indexOf(left) + 1;

  return (
    <div className="stack-sm">
      <p className="small faint">{t('Tap an item on the left, then its match on the right. Tap a pair again to undo.')}</p>
      <div className="match-grid">
        <div className="stack-sm">
          {q.pairs.map((p, i) => {
            const paired = pairs[i] !== undefined;
            const state = checked ? (pairs[i] === i ? 'correct' : 'wrong') : activeLeft === i ? 'selected' : paired ? 'paired' : '';
            return (
              <button key={i} className={`choice match-item ${state}`} disabled={checked} onClick={() => pickLeft(i)}>
                {paired && <span className="pair-tag">{pairNumber(i)}</span>}
                <span><MathText text={p.left} /></span>
              </button>
            );
          })}
        </div>
        <div className="stack-sm">
          {rightOrder.map((j) => {
            const owner = Object.entries(pairs).find(([, r]) => r === j)?.[0];
            const state = checked ? (owner !== undefined && Number(owner) === j ? 'correct' : 'wrong') : usedRight.has(j) ? 'paired' : '';
            return (
              <button key={j} className={`choice match-item ${state}`} disabled={checked} onClick={() => pickRight(j)}>
                {owner !== undefined && <span className="pair-tag">{pairNumber(Number(owner))}</span>}
                <span><MathText text={q.pairs[j].right} /></span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
