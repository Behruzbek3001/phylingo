import { tNow } from '../i18n';
import { useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Arrow, C, Readouts, VizControls, fmt } from './shared';
import { useAnimationFrame } from '../utils/hooks';

const G = 9.8;

function PlayButton({ running, onToggle, onReset }: { running: boolean; onToggle: () => void; onReset: () => void }) {
  return (
    <div className="row" style={{ justifyContent: 'center' }}>
      <button className="btn btn-primary btn-sm" onClick={onToggle}>
        {running ? <Pause size={16} /> : <Play size={16} />} {running ? 'Pause' : 'Play'}
      </button>
      <button className="btn btn-secondary btn-sm" onClick={onReset}>
        <RotateCcw size={16} /> Reset
      </button>
    </div>
  );
}

// ───────────── Motion graphs ─────────────
export function MotionGraph({ params }: { params?: Record<string, number | string> }) {
  const [v0, setV0] = useState(Number(params?.v0 ?? 2));
  const [a, setA] = useState(Number(params?.a ?? 0));
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(false);
  const T = 6;
  useAnimationFrame((dt) => {
    setT((cur) => {
      const n = cur + dt;
      if (n >= T) {
        setRunning(false);
        return T;
      }
      return n;
    });
  }, running);
  const x = (tt: number) => v0 * tt + 0.5 * a * tt * tt;
  const v = (tt: number) => v0 + a * tt;
  const pts = (f: (n: number) => number) => Array.from({ length: 61 }, (_, i) => [(i / 60) * T, f((i / 60) * T)] as [number, number]);
  const xs = pts(x);
  const xMin = Math.min(0, ...xs.map((p) => p[1]));
  const xMax = Math.max(1, ...xs.map((p) => p[1]));
  const trackX = 30 + ((x(t) - xMin) / (xMax - xMin || 1)) * 420;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 60" className="viz-svg" role="img" aria-label={tNow('Cart moving along a track')}>
        <line x1={20} x2={460} y1={46} y2={46} stroke={C.border} strokeWidth={3} />
        <g transform={`translate(${trackX} 0)`}>
          <rect x={-18} y={20} width={36} height={20} rx={5} fill={C.primary} />
          <circle cx={-10} cy={42} r={5} fill={C.text} />
          <circle cx={10} cy={42} r={5} fill={C.text} />
          {Math.abs(v(t)) > 0.05 && <Arrow x1={0} y1={12} x2={Math.sign(v(t)) * Math.min(60, 8 + Math.abs(v(t)) * 6)} y2={12} color={C.blue} width={2.5} head={7} />}
        </g>
      </svg>
      <div className="grid-2">
        <Chart series={[{ points: xs }]} xLabel="time (s)" yLabel="position (m)" xMax={T} height={190} marker={{ x: t, y: x(t) }} />
        <Chart series={[{ points: pts(v), area: true, color: 'var(--chart-2)' }]} xLabel="time (s)" yLabel="velocity (m/s)" xMax={T} height={190} marker={{ x: t, y: v(t) }} />
      </div>
      <VizControls>
        <Slider label="Initial velocity u" value={v0} min={-5} max={5} step={0.5} unit="m/s" onChange={(n) => (setV0(n), setT(0))} />
        <Slider label="Acceleration a" value={a} min={-3} max={3} step={0.5} unit="m/s²" onChange={(n) => (setA(n), setT(0))} />
      </VizControls>
      <PlayButton running={running} onToggle={() => (t >= T && setT(0), setRunning(!running))} onReset={() => (setRunning(false), setT(0))} />
      <Readouts
        items={[
          { label: 't', value: `${fmt(t, 1)} s` },
          { label: 'position x', value: `${fmt(x(t), 1)} m` },
          { label: 'velocity v', value: `${fmt(v(t), 1)} m/s` },
          { label: 'slope of v–t', value: `${a} m/s²` },
        ]}
      />
    </div>
  );
}

// ───────────── Free-body diagram / Newton & friction ─────────────
export function FreeBody({ params }: { params?: Record<string, number | string> }) {
  const withFriction = Number(params?.friction ?? 0) === 1;
  const [F, setF] = useState(withFriction ? 30 : 40);
  const [m, setM] = useState(10);
  const [mus, setMus] = useState(0.5);
  const [muk, setMuk] = useState(0.35);
  const state = useRef({ x: 0, v: 0 });
  const [, force] = useState(0);
  const N = m * G;
  let friction = 0;
  if (withFriction) {
    if (state.current.v > 1e-4) friction = muk * N;
    else friction = F <= mus * N ? F : muk * N;
  }
  const net = F - friction;
  const acc = net / m;
  useAnimationFrame((dt) => {
    const s = state.current;
    s.v = Math.min(25, Math.max(0, s.v + acc * dt));
    if (withFriction && s.v === 0 && F <= mus * N) s.v = 0;
    s.x = (s.x + s.v * dt * 18) % 400;
    force((n) => n + 1);
  }, true);
  const bx = 40 + state.current.x;
  const scale = 1.1;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={tNow('Free-body diagram of a block')}>
        <rect x={0} y={160} width={480} height={60} fill={withFriction ? 'var(--xp-soft)' : C.surface2} />
        <line x1={0} x2={480} y1={160} y2={160} stroke={C.border} strokeWidth={2} />
        <g transform={`translate(${bx} 0)`}>
          <rect x={0} y={110} width={60} height={50} rx={6} fill={C.primary} />
          <text x={30} y={140} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--primary-text)">
            {m} kg
          </text>
          <Arrow x1={60} y1={135} x2={60 + F * scale} y2={135} color={C.blue} label={`F ${F} N`} labelOffset={34} />
          {friction > 0.01 && <Arrow x1={0} y1={150} x2={-friction * scale} y2={150} color={C.red} label={`f ${fmt(friction, 1)} N`} labelOffset={34} />}
          <Arrow x1={30} y1={160} x2={30} y2={160 + Math.min(50, N * 0.3)} color={C.text3} width={2} head={8} />
          <Arrow x1={30} y1={110} x2={30} y2={110 - Math.min(50, N * 0.3)} color={C.text3} width={2} head={8} />
          <text x={42} y={68} fontSize="11" fill={C.text3}>
            N = {fmt(N, 0)} N
          </text>
        </g>
      </svg>
      <VizControls>
        <Slider label="Applied force F" value={F} min={0} max={100} unit="N" onChange={setF} />
        <Slider label="Mass m" value={m} min={1} max={20} unit="kg" onChange={setM} />
        {withFriction && <Slider label="Static μₛ" value={mus} min={0.1} max={1} step={0.05} onChange={(v) => (setMus(v), setMuk(Math.min(muk, v)))} />}
        {withFriction && <Slider label="Kinetic μₖ" value={muk} min={0.05} max={mus} step={0.05} onChange={setMuk} />}
      </VizControls>
      <div className="row" style={{ justifyContent: 'center' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => (state.current = { x: 0, v: 0 })}>
          <RotateCcw size={16} /> Stop & reset
        </button>
      </div>
      <Readouts
        items={[
          ...(withFriction ? [{ label: 'Max static friction', value: `${fmt(mus * N, 1)} N` }] : []),
          { label: 'Net force', value: `${fmt(net, 1)} N`, tone: C.primary },
          { label: 'Acceleration', value: `${fmt(acc, 2)} m/s²` },
          { label: 'Speed', value: `${fmt(state.current.v, 1)} m/s` },
        ]}
      />
      {withFriction && state.current.v === 0 && F <= mus * N && F > 0 && <div className="viz-note">Static friction matches your push exactly ({F} N), so the block stays put. Push harder than {fmt(mus * N, 1)} N to break it free.</div>}
    </div>
  );
}

// ───────────── Collision ─────────────
export function Collision() {
  const [m1, setM1] = useState(2);
  const [u1, setU1] = useState(3);
  const [m2, setM2] = useState(1);
  const [u2, setU2] = useState(0);
  const [phase, setPhase] = useState<'ready' | 'moving' | 'done'>('ready');
  const pos = useRef({ x1: 80, x2: 300, v: 0 });
  const [, force] = useState(0);
  const vAfter = (m1 * u1 + m2 * u2) / (m1 + m2);
  const w1 = 30 + m1 * 6;
  const w2 = 30 + m2 * 6;
  useAnimationFrame((dt) => {
    const p = pos.current;
    const k = 30;
    if (phase === 'moving') {
      p.x1 += u1 * dt * k;
      p.x2 += u2 * dt * k;
      if (p.x1 + w1 >= p.x2) {
        p.x2 = p.x1 + w1;
        setPhase('done');
      }
      if (p.x1 > 480 || p.x2 < -60) setPhase('done');
    } else if (phase === 'done') {
      p.x1 += vAfter * dt * k;
      p.x2 = p.x1 + w1;
    }
    force((n) => n + 1);
  }, phase !== 'ready' && pos.current.x1 < 520 && pos.current.x1 > -200);
  const reset = () => {
    pos.current = { x1: 80, x2: 300, v: 0 };
    setPhase('ready');
  };
  const pBefore = m1 * u1 + m2 * u2;
  const keBefore = 0.5 * m1 * u1 ** 2 + 0.5 * m2 * u2 ** 2;
  const keAfter = 0.5 * (m1 + m2) * vAfter ** 2;
  const canCollide = u1 > u2;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 120" className="viz-svg" role="img" aria-label={tNow('Two carts colliding')}>
        <line x1={0} x2={480} y1={100} y2={100} stroke={C.border} strokeWidth={3} />
        <g transform={`translate(${pos.current.x1} 0)`}>
          <rect x={0} y={100 - 34} width={w1} height={30} rx={5} fill={C.blue} />
          <text x={w1 / 2} y={86} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
            {m1} kg
          </text>
        </g>
        <g transform={`translate(${pos.current.x2} 0)`}>
          <rect x={0} y={100 - 34} width={w2} height={30} rx={5} fill={C.amber} />
          <text x={w2 / 2} y={86} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
            {m2} kg
          </text>
        </g>
        {phase === 'done' && (
          <text x={240} y={30} textAnchor="middle" fontSize="13" fontWeight="700" fill={C.primary}>
            Stuck together → {fmt(vAfter)} m/s
          </text>
        )}
      </svg>
      <VizControls>
        <Slider label="Mass of cart 1" value={m1} min={1} max={5} unit="kg" onChange={(v) => (setM1(v), reset())} />
        <Slider label="Velocity of cart 1" value={u1} min={0} max={5} step={0.5} unit="m/s" onChange={(v) => (setU1(v), reset())} />
        <Slider label="Mass of cart 2" value={m2} min={1} max={5} unit="kg" onChange={(v) => (setM2(v), reset())} />
        <Slider label="Velocity of cart 2" value={u2} min={-3} max={3} step={0.5} unit="m/s" onChange={(v) => (setU2(v), reset())} />
      </VizControls>
      <div className="row" style={{ justifyContent: 'center' }}>
        <button className="btn btn-primary btn-sm" disabled={phase !== 'ready' || !canCollide} onClick={() => setPhase('moving')}>
          <Play size={16} /> Collide
        </button>
        <button className="btn btn-secondary btn-sm" onClick={reset}>
          <RotateCcw size={16} /> Reset
        </button>
      </div>
      <Readouts
        items={[
          { label: 'Momentum before', value: `${fmt(pBefore)} kg·m/s`, tone: C.primary },
          { label: 'Momentum after', value: `${fmt((m1 + m2) * vAfter)} kg·m/s`, tone: C.primary },
          { label: 'KE before → after', value: `${fmt(keBefore, 1)} → ${fmt(keAfter, 1)} J` },
        ]}
      />
      <div className="viz-note">{tNow('Momentum is conserved exactly. Kinetic energy is not — some becomes heat and sound when the carts stick.')}</div>
    </div>
  );
}

// ───────────── Energy on a track ─────────────
export function EnergyRamp() {
  const [h0, setH0] = useState(4);
  const [running, setRunning] = useState(true);
  const phase = useRef(0);
  const [, force] = useState(0);
  // Track: h(s) = k·s² with s ∈ [-1, 1] spanning 2L = 12 m horizontally, so h(±1) = 5 m.
  // The ball's horizontal motion is close to simple harmonic; energy readouts use the exact height.
  const k = 5;
  const L = 6;
  const sMax = Math.sqrt(h0 / k);
  const omega = Math.sqrt((2 * G * k) / (L * L));
  useAnimationFrame((dt) => {
    phase.current = (phase.current + omega * dt) % (2 * Math.PI);
    force((n) => n + 1);
  }, running);
  const s = -sMax * Math.cos(phase.current);
  const h = k * s * s;
  const m = 1;
  const pe = m * G * h;
  const ke = Math.max(0, m * G * (h0 - h));
  const X = (ss: number) => 240 + ss * 200;
  const Y = (hh: number) => 200 - hh * 34;
  const track = Array.from({ length: 81 }, (_, i) => {
    const ss = -1 + (i / 80) * 2;
    return `${X(ss)},${Y(k * ss * ss)}`;
  }).join(' ');
  const total = m * G * h0;
  const bar = (v: number) => (v / (G * 5)) * 150;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={tNow('Ball on a frictionless track with energy bars')}>
        <polyline points={track} fill="none" stroke={C.border} strokeWidth={4} />
        <line x1={20} x2={460} y1={Y(h0)} y2={Y(h0)} stroke={C.text3} strokeDasharray="4 5" />
        <text x={24} y={Y(h0) - 6} fontSize="11" fill={C.text3}>
          release height {h0} m
        </text>
        <circle cx={X(s)} cy={Y(h) - 10} r={10} fill={C.primary} />
        <g transform="translate(400 200)">
          <rect x={0} y={-bar(pe)} width={16} height={bar(pe)} fill={C.blue} rx={3} />
          <rect x={22} y={-bar(ke)} width={16} height={bar(ke)} fill={C.amber} rx={3} />
          <rect x={44} y={-bar(total)} width={16} height={bar(total)} fill={C.primary} rx={3} />
          <text x={8} y={16} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.blue}>
            PE
          </text>
          <text x={30} y={16} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.amber}>
            KE
          </text>
          <text x={52} y={16} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.primary}>
            Tot
          </text>
        </g>
      </svg>
      <VizControls>
        <Slider label="Release height" value={h0} min={1} max={5} step={0.5} unit="m" onChange={(v) => (setH0(v), (phase.current = 0))} />
      </VizControls>
      <PlayButton running={running} onToggle={() => setRunning(!running)} onReset={() => (phase.current = 0)} />
      <Readouts
        items={[
          { label: 'Height', value: `${fmt(h, 2)} m` },
          { label: 'GPE = mgh', value: `${fmt(pe, 1)} J`, tone: C.blue },
          { label: 'KE = ½mv²', value: `${fmt(ke, 1)} J`, tone: C.amber },
          { label: 'Total (1 kg ball)', value: `${fmt(total, 1)} J`, tone: C.primary },
        ]}
      />
    </div>
  );
}

// ───────────── Lever / seesaw ─────────────
export function Lever() {
  const [m1, setM1] = useState(30);
  const [d1, setD1] = useState(2);
  const [m2, setM2] = useState(40);
  const [d2, setD2] = useState(1);
  const M1 = m1 * G * d1;
  const M2 = m2 * G * d2;
  const diff = M2 - M1;
  const balanced = Math.abs(diff) < 0.01 * Math.max(M1, M2, 1);
  const tilt = balanced ? 0 : Math.max(-12, Math.min(12, (diff / Math.max(M1, M2)) * 25));
  const S = 90;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 210" className="viz-svg" role="img" aria-label={tNow('Seesaw with two masses')}>
        <polygon points="240,150 220,190 260,190" fill={C.text3} />
        <g transform={`rotate(${tilt} 240 150)`} style={{ transition: 'transform .4s var(--ease)' }}>
          <rect x={240 - 2.4 * S} y={142} width={4.8 * S} height={8} rx={4} fill={C.border} />
          {[-2, -1, 1, 2].map((t) => (
            <text key={t} x={240 + t * S} y={168} textAnchor="middle" fontSize="10" fill={C.text3}>
              {Math.abs(t)} m
            </text>
          ))}
          <g transform={`translate(${240 - d1 * S} 142)`}>
            <rect x={-14 - m1 / 6} y={-28 - m1 / 3} width={28 + m1 / 3} height={28 + m1 / 3} rx={6} fill={C.blue} />
            <text y={-12} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
              {m1}
            </text>
          </g>
          <g transform={`translate(${240 + d2 * S} 142)`}>
            <rect x={-14 - m2 / 6} y={-28 - m2 / 3} width={28 + m2 / 3} height={28 + m2 / 3} rx={6} fill={C.amber} />
            <text y={-12} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
              {m2}
            </text>
          </g>
        </g>
        <text x={240} y={24} textAnchor="middle" fontSize="14" fontWeight="800" fill={balanced ? C.green : C.text2}>
          {balanced ? tNow('Balanced — moments are equal') : diff > 0 ? tNow('Turns clockwise') : tNow('Turns anticlockwise')}
        </text>
      </svg>
      <VizControls>
        <Slider label="Left mass" value={m1} min={10} max={60} step={5} unit="kg" onChange={setM1} />
        <Slider label="Left distance" value={d1} min={0.25} max={2.25} step={0.25} unit="m" onChange={setD1} />
        <Slider label="Right mass" value={m2} min={10} max={60} step={5} unit="kg" onChange={setM2} />
        <Slider label="Right distance" value={d2} min={0.25} max={2.25} step={0.25} unit="m" onChange={setD2} />
      </VizControls>
      <Readouts
        items={[
          { label: 'Anticlockwise moment', value: `${fmt(M1, 0)} N·m`, tone: C.blue },
          { label: 'Clockwise moment', value: `${fmt(M2, 0)} N·m`, tone: C.amber },
          { label: 'Pivot supports', value: `${fmt((m1 + m2) * G, 0)} N` },
        ]}
      />
    </div>
  );
}

// ───────────── Centre of mass & toppling ─────────────
export function CenterOfMass({ params }: { params?: Record<string, number | string> }) {
  return params?.mode === 'tilt' ? <Tilt /> : <ComRod />;
}

function ComRod() {
  const [m1, setM1] = useState(2);
  const [m2, setM2] = useState(3);
  const [x2, setX2] = useState(5);
  const xcm = (m2 * x2) / (m1 + m2);
  const S = 64;
  const ox = 60;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 160" className="viz-svg" role="img" aria-label={tNow('Two masses on a rod with centre of mass marked')}>
        <line x1={ox} x2={ox + 6 * S} y1={90} y2={90} stroke={C.border} strokeWidth={6} strokeLinecap="round" />
        {Array.from({ length: 7 }, (_, i) => (
          <text key={i} x={ox + i * S} y={140} textAnchor="middle" fontSize="11" fill={C.text3}>
            {i} m
          </text>
        ))}
        <circle cx={ox} cy={90} r={10 + m1 * 3} fill={C.blue} />
        <circle cx={ox + x2 * S} cy={90} r={10 + m2 * 3} fill={C.amber} />
        <g transform={`translate(${ox + xcm * S} 90)`} style={{ transition: 'transform .25s var(--ease)' }}>
          <circle r={9} fill={C.surface} stroke={C.text} strokeWidth={2} />
          <path d="M0,-9 A9,9 0 0,1 9,0 L0,0 Z M0,9 A9,9 0 0,1 -9,0 L0,0 Z" fill={C.text} />
          <polygon points="0,22 -9,38 9,38" fill={C.primary} />
          <text y={-22} textAnchor="middle" fontSize="12" fontWeight="800" fill={C.primary}>
            CoM
          </text>
        </g>
      </svg>
      <VizControls>
        <Slider label="Mass at x = 0" value={m1} min={1} max={6} unit="kg" onChange={setM1} />
        <Slider label="Second mass" value={m2} min={1} max={6} unit="kg" onChange={setM2} />
        <Slider label="Position of second mass" value={x2} min={1} max={6} step={0.5} unit="m" onChange={setX2} />
      </VizControls>
      <Readouts
        items={[
          { label: 'x_cm = Σmx / Σm', value: `(${m1}×0 + ${m2}×${x2}) / ${m1 + m2}` },
          { label: 'Centre of mass', value: `${fmt(xcm)} m`, tone: C.primary },
        ]}
      />
    </div>
  );
}

function Tilt() {
  const [b, setB] = useState(0.6);
  const [h, setH] = useState(0.4);
  const [angle, setAngle] = useState(10);
  const crit = (Math.atan(b / 2 / h) * 180) / Math.PI;
  const topples = angle > crit;
  const S = 150;
  const px = 300;
  const py = 200;
  const rad = (angle * Math.PI) / 180;
  // Box corners relative to pivot (bottom-right corner), box height = 2h (uniform).
  const H = 2 * h;
  const rot = (x: number, y: number) => [px + (x * Math.cos(rad) - y * Math.sin(rad)) * S, py - (x * Math.sin(rad) + y * Math.cos(rad)) * S] as const;
  const corners = [rot(0, 0), rot(-b, 0), rot(-b, H), rot(0, H)];
  const [cx, cy] = rot(-b / 2, h);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={tNow('Tilted block showing line of action of its weight')}>
        <line x1={0} x2={480} y1={py} y2={py} stroke={C.border} strokeWidth={3} />
        <polygon points={corners.map((p) => p.join(',')).join(' ')} fill={topples ? 'var(--danger-soft)' : 'var(--primary-soft)'} stroke={topples ? C.red : C.primary} strokeWidth={2.5} />
        <line x1={cx} x2={cx} y1={cy} y2={py + 20} stroke={topples ? C.red : C.primary} strokeDasharray="5 4" strokeWidth={2} />
        <circle cx={cx} cy={cy} r={6} fill={C.text} />
        <circle cx={px} cy={py} r={5} fill={C.amber} />
        <text x={px + 10} y={py + 18} fontSize="11" fill={C.text3}>
          pivot edge
        </text>
        <text x={240} y={24} textAnchor="middle" fontSize="14" fontWeight="800" fill={topples ? C.red : C.green}>
          {topples ? tNow('Weight acts outside the base — it topples!') : tNow('Weight acts inside the base — it falls back')}
        </text>
      </svg>
      <VizControls>
        <Slider label="Tilt angle" value={angle} min={0} max={60} unit="°" onChange={setAngle} />
        <Slider label="Base width b" value={b} min={0.2} max={1} step={0.05} unit="m" onChange={setB} />
        <Slider label="CoM height h" value={h} min={0.15} max={0.6} step={0.05} unit="m" onChange={setH} />
      </VizControls>
      <Readouts
        items={[
          { label: 'Tipping angle', value: `${fmt(crit, 1)}°`, tone: C.primary },
          { label: 'Current tilt', value: `${angle}°`, tone: topples ? C.red : undefined },
        ]}
      />
    </div>
  );
}
