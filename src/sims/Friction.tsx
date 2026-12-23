import { Bench } from './Bench';
import { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Arrow, Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { useSnapshot, type SimProps } from './shared';
import { frictionState, stepBlock } from '../physics';
import { useT } from '../i18n';

const SURFACES = [
  { name: 'Ice', mus: 0.1, muk: 0.03, color: '#bae6fd' },
  { name: 'Wood', mus: 0.5, muk: 0.3, color: '#d6b48a' },
  { name: 'Rubber', mus: 1.0, muk: 0.8, color: '#57534e' },
  { name: 'Custom', mus: 0.6, muk: 0.4, color: '#c4b5fd' },
];
const G = 9.81;
const MAX_F = 120;

export function FrictionSim({ bridge }: SimProps) {
  const t = useT();
  const [surface, setSurface] = useState(1);
  const [m, setM] = useState(10);
  const [F, setF] = useState(30);
  const [custom, setCustom] = useState({ mus: 0.6, muk: 0.4 });
  const sim = useRef({ x: 0, v: 0, vt: [[0, 0]] as [number, number][], t: 0 });
  const [, force] = useState(0);
  const isCustom = surface === 3;
  const mus = isCustom ? custom.mus : SURFACES[surface].mus;
  const muk = isCustom ? custom.muk : SURFACES[surface].muk;
  const input = { applied: F, mass: m, mus, muk, g: G };
  const s = sim.current;
  const fs = frictionState({ ...input, velocity: s.v });

  useAnimationFrame((dt) => {
    const c = sim.current;
    const next = stepBlock({ ...input, x: c.x, velocity: c.v }, dt);
    c.x = next.x;
    c.v = next.velocity;
    c.t += dt;
    if (c.t - c.vt[c.vt.length - 1][0] > 0.1) {
      c.vt.push([c.t, c.v]);
      if (c.vt.length > 120) c.vt.shift();
    }
    force((n) => n + 1);
  }, true);

  useSnapshot(bridge, () => ({ mass: m, mus, muk, normal: fs.normal, maxStatic: fs.maxStatic, kinetic: fs.kinetic, applied: F, friction: fs.friction, acceleration: fs.acceleration, sliding: fs.regime === 'kinetic' ? 1 : 0 }));

  const reset = () => {
    sim.current = { x: 0, v: 0, vt: [[0, 0]], t: 0 };
    force((n) => n + 1);
  };
  const bx = 80 + ((s.x * 30) % 460);
  // Friction on a block that starts at rest, as the push is raised.
  const curve: [number, number][] = [[0, 0], [Math.min(fs.maxStatic, MAX_F), Math.min(fs.maxStatic, MAX_F)], ...(fs.maxStatic < MAX_F ? ([[fs.maxStatic + 0.01, fs.kinetic], [MAX_F, fs.kinetic]] as [number, number][]) : [])];
  const t0 = s.vt[0][0];

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, arrow, teal, red }) => {
            const x = (bx - 300) / 70;
            box([x, 0.5, 0], 1, 0.99, 0.9, teal);
            arrow([x, 1.3, 0], [x + F / 70, 1.3, 0]);
            arrow([x, 0.2, 0.55], [x - fs.friction / 70, 0.2, 0.55], red);
          }}>
        <svg viewBox="0 0 640 220" className="viz-svg" role="img" aria-label={t('Block pushed across a surface')}>
          <rect x={0} y={150} width={640} height={70} fill={SURFACES[surface].color} opacity={0.55} />
          <line x1={0} x2={640} y1={150} y2={150} stroke="var(--border-strong)" strokeWidth={2} />
          <g transform={`translate(${bx} 0)`}>
            <rect x={0} y={90} width={70} height={60} rx={6} fill="var(--primary)" />
            <text x={35} y={125} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--primary-text)">
              {m} kg
            </text>
            {F > 0 && <Arrow x1={-F * 1.2 - 4} y1={120} x2={-4} y2={120} color="var(--chart-2)" width={4} />}
            {fs.friction > 0.01 && <Arrow x1={35} y1={156} x2={35 - fs.friction * 1.2} y2={156} color="var(--danger)" width={4} />}
            <Arrow x1={35} y1={90} x2={35} y2={90 - Math.min(46, fs.normal * 0.25)} color="var(--text-3)" width={2} head={7} />
          </g>
          <text x={20} y={30} fontSize="14" fontWeight="800" fill={fs.regime === 'kinetic' ? 'var(--danger)' : 'var(--success)'}>
            {fs.regime === 'kinetic' ? t('Sliding — kinetic friction') : t('At rest — static friction balances the push')}
          </text>
          <text x={20} y={52} fontSize="12" fill="var(--text-2)">
            {t('push')} {F} N · {t('friction')} {fmt(fs.friction, 1)} N · {t('resultant')} {fmt(fs.net, 1)} N · v = {fmt(s.v, 2)} m/s
          </text>
        </svg>
        </Bench>
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button className="btn btn-secondary" onClick={reset}>
            <RotateCcw size={16} /> {t('Stop block')}
          </button>
        </div>
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <div>
          <span className="label">{t('Surface')}</span>
          <div className="segmented">
            {SURFACES.map((x, i) => (
              <button key={x.name} className={i === surface ? 'active' : ''} onClick={() => (setSurface(i), reset())}>
                {t(x.name)}
              </button>
            ))}
          </div>
        </div>
        {isCustom && <Slider label={t('Static coefficient μₛ')} value={custom.mus} min={0.05} max={1.2} step={0.05} onChange={(v) => (setCustom({ mus: v, muk: Math.min(custom.muk, v) }), reset())} />}
        {isCustom && <Slider label={t('Kinetic coefficient μₖ')} value={custom.muk} min={0.05} max={custom.mus} step={0.05} onChange={(v) => (setCustom({ ...custom, muk: v }), reset())} />}
        <Slider label={t('Applied push F')} value={F} min={0} max={MAX_F} unit="N" onChange={setF} />
        <Slider label={t('Mass m')} value={m} min={1} max={20} unit="kg" onChange={(v) => (setM(v), reset())} />
        <Readouts
          items={[
            { label: 'N = mg', value: `${fmt(fs.normal, 1)} N` },
            { label: `μₛN (μₛ = ${mus})`, value: `${fmt(fs.maxStatic, 1)} N`, tone: 'var(--success)' },
            { label: `μₖN (μₖ = ${muk})`, value: `${fmt(fs.kinetic, 1)} N`, tone: 'var(--danger)' },
            { label: t('Friction now'), value: `${fmt(fs.friction, 1)} N` },
            { label: t('Resultant force'), value: `${fmt(fs.net, 1)} N` },
            { label: t('Acceleration'), value: `${fmt(fs.acceleration, 2)} m/s²`, tone: 'var(--primary)' },
          ]}
        />
      </div>

      <div className="sim-charts">
        <div className="card card-tight">
          <Chart series={[{ points: curve, label: t('friction on a block starting at rest') }]} xLabel={t('applied push (N)')} yLabel={t('friction force (N)')} xMax={MAX_F} height={210} marker={{ x: F, y: fs.friction }} legend />
        </div>
        <div className="card card-tight">
          <Chart series={[{ points: s.vt.map(([a, b]) => [a - t0, b] as [number, number]), color: 'var(--chart-2)' }]} xLabel={t('time (s, recent)')} yLabel={t('velocity (m/s)')} xMax={12} height={210} />
        </div>
      </div>
    </div>
  );
}
