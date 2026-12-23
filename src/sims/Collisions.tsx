import { Bench } from './Bench';
import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Arrow, Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { useSnapshot, type SimProps } from './shared';
import { collide1D } from '../physics';
import { useT } from '../i18n';

const TYPES = [
  { name: 'Elastic', e: 1 },
  { name: 'Partly elastic', e: 0.5 },
  { name: 'Perfectly inelastic', e: 0 },
];

export function CollisionsSim({ bridge }: SimProps) {
  const t = useT();
  const [m1, setM1] = useState(2);
  const [u1, setU1] = useState(3);
  const [m2, setM2] = useState(1);
  const [u2, setU2] = useState(0);
  const [e, setE] = useState(1);
  const [phase, setPhase] = useState<'ready' | 'before' | 'after'>('ready');
  const pos = useRef({ x1: 150, x2: 400, t: 0, v1: [] as [number, number][], v2: [] as [number, number][] });
  const [, force] = useState(0);
  const r = collide1D(m1, u1, m2, u2, e);
  const w1 = 34 + m1 * 6;
  const w2 = 34 + m2 * 6;
  const willCollide = u1 > u2;
  const K = 34; // px per metre

  const reset = () => {
    pos.current = { x1: 150, x2: 400, t: 0, v1: [], v2: [] };
    setPhase('ready');
    force((n) => n + 1);
  };
  useEffect(reset, [m1, u1, m2, u2, e]);

  useAnimationFrame((dt) => {
    const p = pos.current;
    const [va, vb] = phase === 'before' ? [u1, u2] : [r.v1, r.v2];
    p.x1 += va * dt * K;
    p.x2 += vb * dt * K;
    p.t += dt;
    p.v1.push([p.t, va]);
    p.v2.push([p.t, vb]);
    if (phase === 'before' && p.x1 + w1 >= p.x2) {
      p.x2 = p.x1 + w1;
      setPhase('after');
    }
    // Stop once both carts have left the track or enough time has passed to read the result.
    if (p.t > 8 || (p.x1 > 660 && p.x2 > 660) || (p.x1 < -80 && p.x2 < -80)) setPhase((ph) => (ph === 'after' ? ph : 'after'));
    force((n) => n + 1);
  }, phase !== 'ready' && pos.current.t < 8);

  useSnapshot(bridge, () => (phase !== 'after' ? 'Run the collision first.' : { m1, u1, m2, u2, e, v1: r.v1, v2: r.v2, pBefore: r.momentumBefore, pAfter: r.momentumAfter, keBefore: r.keBefore, keAfter: r.keAfter, keLost: r.keLost }));

  const p = pos.current;
  const after = phase === 'after';
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench setting="road"
          draw={({car})=>{
  const gap=p.x2-p.x1-w1
  const unit=Math.max(34,(Math.abs(gap)+w1+w2)/6)
  car(-(gap+w1)/unit/2,w1/unit,(p.x1-150)/unit)
  car((gap+w2)/unit/2,w2/unit,(p.x2-400)/unit,1)
  }}>
        <svg viewBox="0 0 640 170" className="viz-svg" role="img" aria-label={t('Two carts colliding on a track')}>
          <line x1={0} x2={640} y1={130} y2={130} stroke="var(--border-strong)" strokeWidth={3} />
          {[
            { x: p.x1, w: w1, m: m1, v: after ? r.v1 : u1, c: 'var(--chart-2)', l: 'A' },
            { x: p.x2, w: w2, m: m2, v: after ? r.v2 : u2, c: 'var(--chart-3)', l: 'B' },
          ].map((b) => (
            <g key={b.l} transform={`translate(${b.x} 0)`}>
              <rect x={0} y={92} width={b.w} height={34} rx={5} fill={b.c} />
              <text x={b.w / 2} y={114} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                {b.l} · {b.m} kg
              </text>
              {Math.abs(b.v) > 0.01 && <Arrow x1={b.w / 2} y1={78} x2={b.w / 2 + b.v * 14} y2={78} color={b.c} width={3} head={8} />}
              <text x={b.w / 2} y={66} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-2)">
                {fmt(b.v, 2)} m/s
              </text>
            </g>
          ))}
          <text x={320} y={24} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--text-2)">
            {after ? t('After the collision') : t('Before the collision')}
          </text>
        </svg>
        </Bench>
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button className="btn btn-primary" disabled={phase !== 'ready' || !willCollide} onClick={() => setPhase('before')}>
            <Play size={18} /> {t('Run collision')}
          </button>
          <button className="btn btn-ghost" onClick={reset}>
            <RotateCcw size={16} /> {t('Reset')}
          </button>
        </div>
        {!willCollide && <p className="small" style={{ color: 'var(--danger)', textAlign: 'center' }}>{t('Cart A must move faster than cart B (to the right) for them to meet.')}</p>}
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <div>
          <span className="label">{t('Collision type')}</span>
          <div className="segmented">
            {TYPES.map((x) => (
              <button key={x.name} className={x.e === e ? 'active' : ''} onClick={() => setE(x.e)}>
                {t(x.name)}
              </button>
            ))}
          </div>
        </div>
        <Slider label={t('Restitution e')} value={e} min={0} max={1} step={0.05} onChange={setE} />
        <Slider label={t('Mass of A')} value={m1} min={0.5} max={6} step={0.5} unit="kg" onChange={setM1} />
        <Slider label={t('Velocity of A')} value={u1} min={-2} max={6} step={0.5} unit="m/s" onChange={setU1} />
        <Slider label={t('Mass of B')} value={m2} min={0.5} max={6} step={0.5} unit="kg" onChange={setM2} />
        <Slider label={t('Velocity of B')} value={u2} min={-4} max={4} step={0.5} unit="m/s" onChange={setU2} />
        <Readouts
          items={[
            { label: t('Momentum before'), value: `${fmt(r.momentumBefore, 2)} kg·m/s`, tone: 'var(--primary)' },
            { label: t('Momentum after'), value: after ? `${fmt(r.momentumAfter, 2)} kg·m/s` : '…', tone: 'var(--primary)' },
            { label: t('KE before'), value: `${fmt(r.keBefore, 2)} J` },
            { label: t('KE after'), value: after ? `${fmt(r.keAfter, 2)} J` : '…' },
            { label: t('KE lost'), value: after ? `${fmt(r.keLost, 2)} J` : '…', tone: 'var(--danger)' },
          ]}
        />
        <p className="small faint">{t('The carts form an isolated system (no friction, no outside push), so total momentum is conserved for every collision type.')}</p>
      </div>

      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} series={[{ points: p.v1, label: t('cart A'), color: 'var(--chart-2)' }, { points: p.v2, label: t('cart B'), color: 'var(--chart-3)' }]} xLabel={t('time (s)')} yLabel={t('velocity (m/s)')} xMax={8} yMax={Math.max(1, Math.ceil(Math.max(u1, u2, r.v1, r.v2)))} yMin={Math.min(0, Math.floor(Math.min(u1, u2, r.v1, r.v2)))} height={210} legend />
        </div>
      </div>
    </div>
  );
}
