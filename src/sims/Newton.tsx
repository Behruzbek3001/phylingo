import { Bench } from './Bench';
import { useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Arrow, Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { Toggle, Transport, useSnapshot, type SimProps } from './shared';
import { frictionState, stepBlock } from '../physics';
import { useT } from '../i18n';

const T_MAX = 10;
const G = 9.81;

export function NewtonSim({ bridge }: SimProps) {
  const t = useT();
  const [F, setF] = useState(20);
  const [m, setM] = useState(5);
  const [friction, setFriction] = useState(false);
  const [mu, setMu] = useState(0.2);
  const [forceOn, setForceOn] = useState(true);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const fresh = () => ({ t: 0, x: 0, v: 0, vt: [[0, 0]] as [number, number][], xt: [[0, 0]] as [number, number][] });
  const sim = useRef(fresh());
  const [prev, setPrev] = useState<{ points: [number, number][]; label: string } | null>(null);
  const [, force] = useState(0);

  const applied = forceOn ? F : 0;
  // With friction on, static friction is slightly larger than kinetic, as on real surfaces.
  const input = { applied, mass: m, mus: friction ? mu * 1.25 : 0, muk: friction ? mu : 0, g: G };
  const fs = frictionState({ ...input, velocity: sim.current.v });

  const advance = (dt: number) => {
    const s = sim.current;
    const n = 8;
    for (let i = 0; i < n; i++) {
      const next = stepBlock({ ...input, x: s.x, velocity: s.v }, dt / n);
      s.x = next.x;
      s.v = next.velocity;
    }
    s.t += dt;
    if (s.t - s.vt[s.vt.length - 1][0] > 0.08) {
      s.vt.push([s.t, s.v]);
      s.xt.push([s.t, s.x]);
    }
    if (s.t >= T_MAX) setRunning(false);
  };
  useAnimationFrame((dt) => {
    advance(dt * speed);
    force((n) => n + 1);
  }, running);

  const s = sim.current;
  useSnapshot(bridge, () => (s.t < 1 ? 'Run the cart for at least 1 second first.' : { force: applied, mass: m, friction: fs.friction, net: fs.net, acceleration: fs.acceleration, time: s.t, velocity: s.v, distance: s.x }));

  const reset = () => {
    if (s.vt.length > 2) setPrev({ points: s.vt, label: t('previous run') });
    sim.current = fresh();
    setRunning(false);
    setForceOn(true);
    force((n) => n + 1);
  };

  // The camera follows the cart so long runs stay on screen.
  const pxPerM = 12;
  const camera = Math.max(0, s.x * pxPerM - 300);
  const cartX = 60 + s.x * pxPerM - camera;
  const maxV = Math.max(5, ...s.vt.map((p) => p[1]), ...(prev?.points.map((p) => p[1]) ?? []));
  const w = 60 + m * 2;

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench setting="road"
          draw={({ arrow, car, red }) => {
            const x = (cartX - 320) / 75;
            car((x+3.47)*.27-.88,3.35,s.x);
            arrow([0,1.4,0],[applied/24,1.4,0]);
            arrow([0,1.75,0],[-fs.friction/24,1.75,0],red);
          }}>
        <svg viewBox="0 0 640 210" className="viz-svg" role="img" aria-label={t('Cart pushed along a track')}>
          <rect x={0} y={150} width={640} height={60} fill={friction ? 'var(--xp-soft)' : 'var(--surface-2)'} />
          {Array.from({ length: 30 }, (_, i) => {
            const x = i * 5 * pxPerM - (camera % (5 * pxPerM)) + 60;
            return (
              <g key={i}>
                <line x1={x} x2={x} y1={150} y2={158} stroke="var(--border-strong)" />
                <text x={x} y={174} fontSize="10" textAnchor="middle" fill="var(--text-3)">
                  {Math.round((camera + x - 60) / pxPerM)} m
                </text>
              </g>
            );
          })}
          <line x1={0} x2={640} y1={150} y2={150} stroke="var(--border-strong)" strokeWidth={3} />
          <g transform={`translate(${cartX} 0)`}>
            <rect x={-30} y={100} width={w} height={40} rx={6} fill="var(--primary)" />
            <text x={m} y={125} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--primary-text)">
              {m} kg
            </text>
            <circle cx={-16} cy={143} r={7} fill="var(--text)" />
            <circle cx={16 + m * 2} cy={143} r={7} fill="var(--text)" />
            {applied > 0 && <Arrow x1={-30 - applied * 2 - 4} y1={120} x2={-34} y2={120} color="var(--chart-2)" width={4} />}
            {fs.friction > 0.01 && <Arrow x1={w - 30 + 4 + fs.friction * 2} y1={134} x2={w - 26} y2={134} color="var(--danger)" width={4} />}
            {Math.abs(fs.net) > 0.01 && <Arrow x1={m} y1={86} x2={m + fs.net * 2} y2={86} color="var(--text)" width={3} />}
          </g>
          <g fontSize="12" fontWeight="700">
            <text x={16} y={24} fill="var(--chart-2)">
              ■ {t('applied')} {applied} N
            </text>
            <text x={150} y={24} fill="var(--danger)">
              ■ {t('friction')} {fmt(fs.friction, 1)} N
            </text>
            <text x={300} y={24} fill="var(--text)">
              ■ {t('resultant')} {fmt(fs.net, 1)} N
            </text>
          </g>
          <text x={16} y={46} fontSize="12" fill="var(--text-2)">
            t = {fmt(s.t, 1)} s · v = {fmt(s.v, 2)} m/s · x = {fmt(s.x, 1)} m
          </text>
        </svg>
        </Bench>
        <Transport running={running} onToggle={() => setRunning(!running)} onStep={() => (advance(0.1), force((n) => n + 1))} onReset={reset} speed={speed} onSpeed={setSpeed} disabled={s.t >= T_MAX} startLabel={s.t > 0 ? t('Resume') : t('Start')}>
          <button className="btn btn-secondary" onClick={() => setForceOn(!forceOn)}>
            {forceOn ? t('Remove the force') : t('Push again')}
          </button>
        </Transport>
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Applied force F')} value={F} min={0} max={50} unit="N" onChange={setF} />
        <Slider label={t('Mass m')} value={m} min={1} max={20} unit="kg" onChange={setM} />
        <Toggle label={t('Friction')} checked={friction} onChange={setFriction} />
        {friction && <Slider label={t('Friction coefficient μ')} value={mu} min={0.05} max={0.6} step={0.05} onChange={setMu} />}
        <p className="small faint">{friction ? t('The resultant force is the applied force minus friction. Only the resultant goes into F = ma.') : t('The track is frictionless, so the applied force is the resultant force.')}</p>
        <Readouts
          items={[
            { label: t('Resultant force'), value: `${fmt(fs.net, 1)} N` },
            { label: 'a = F_net / m', value: `${fmt(fs.acceleration, 2)} m/s²`, tone: 'var(--primary)' },
            { label: t('Velocity'), value: `${fmt(s.v, 2)} m/s` },
            { label: t('Position'), value: `${fmt(s.x, 1)} m` },
          ]}
        />
      </div>

      <div className="sim-charts">
        <div className="card card-tight">
          <Chart series={[...(prev ? [{ points: prev.points, label: prev.label, dashed: true, color: 'var(--text-3)' }] : []), { points: s.vt, label: t('this run') }]} xLabel={t('time (s)')} yLabel={t('velocity (m/s)')} xMax={T_MAX} yMax={Math.ceil(maxV)} height={210} legend />
        </div>
        <div className="card card-tight">
          <Chart series={[{ points: s.xt, color: 'var(--chart-2)' }]} xLabel={t('time (s)')} yLabel={t('position (m)')} xMax={T_MAX} height={210} />
        </div>
      </div>
    </div>
  );
}
