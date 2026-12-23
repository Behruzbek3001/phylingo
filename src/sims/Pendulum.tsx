import { Bench } from './Bench';
import { useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { PLANETS, PlanetPicker, Transport, useSnapshot, type SimProps } from './shared';
import { exactPeriod, pendulumEnergy, smallAnglePeriod, stepPendulum } from '../physics';
import { useT } from '../i18n';

const WINDOW = 10; // seconds of history in the graphs

export function PendulumSim({ bridge }: SimProps) {
  const t = useT();
  const [L, setL] = useState(1);
  const [amp, setAmp] = useState(20);
  const [damping, setDamping] = useState(0);
  const [planet, setPlanet] = useState(0);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);
  const g = PLANETS[planet].g;
  const rad = (d: number) => (d * Math.PI) / 180;
  const init = (a = amp) => ({ t: 0, theta: rad(a), omega: 0, angle: [] as [number, number][], ke: [] as [number, number][], pe: [] as [number, number][], crossings: [] as number[] });
  const st = useRef(init());
  const [, force] = useState(0);

  const advance = (dt: number) => {
    const s = st.current;
    const n = 10;
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      const next = stepPendulum(s, h, g, L, damping);
      // Upward zero crossings → one full period apart.
      if (s.theta < 0 && next.theta >= 0) {
        s.crossings.push(s.t + (-s.theta / (next.theta - s.theta)) * h);
        if (s.crossings.length > 4) s.crossings.shift();
      }
      s.theta = next.theta;
      s.omega = next.omega;
      s.t += h;
    }
    const e = pendulumEnergy(s, g, L);
    s.angle.push([s.t, (s.theta * 180) / Math.PI]);
    s.ke.push([s.t, e.kinetic]);
    s.pe.push([s.t, e.potential]);
    for (const list of [s.angle, s.ke, s.pe]) while (list.length && list[0][0] < s.t - WINDOW) list.shift();
  };
  useAnimationFrame((dt) => {
    advance(dt * speed);
    force((x) => x + 1);
  }, running);

  const reset = (a?: number) => {
    st.current = init(a);
    force((x) => x + 1);
  };

  const s = st.current;
  const Tsmall = smallAnglePeriod(L, g);
  const Texact = exactPeriod(L, g, rad(amp));
  const c = s.crossings;
  const Tmeasured = c.length >= 2 ? (c[c.length - 1] - c[0]) / (c.length - 1) : null;
  const e = pendulumEnergy(s, g, L);
  const e0 = g * L * (1 - Math.cos(rad(amp)));

  useSnapshot(bridge, () => (Tmeasured === null ? 'Let the pendulum complete at least two full swings first.' : { length: L, angle: amp, g, damping, period: Tmeasured, smallAngle: Tsmall, frequency: 1 / Tmeasured }));

  const pxPerM = 95;
  const px = 320;
  const py = 30;
  const bx = px + L * pxPerM * Math.sin(s.theta);
  const by = py + L * pxPerM * Math.cos(s.theta);
  const off = Math.max(0, s.t - WINDOW);
  const shift = (list: [number, number][]) => list.map(([a, b]) => [a - off, b] as [number, number]);

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ ball, rod, path, teal, gold }) => {
            for (const z of [-0.8, 0.8]) rod([0, 0, z], [0, 4.2, z], 0.065);
            rod([0, 4.2, -1], [0, 4.2, 1], 0.08);
            const x = 1.24 * L * Math.sin(s.theta),
              y = 4.2 - 1.24 * L * Math.cos(s.theta);
            rod([0, 4.2, 0], [x, y, 0], 0.024);
            ball([x, y, 0], 0.28, gold);
            path(
              42,
              (u) => [1.24 * L * Math.sin(rad(amp) * (2 * u - 1)), 4.2 - 1.24 * L * Math.cos(rad(amp) * (2 * u - 1)), 0],
              teal,
              0.012,
            );
          }}>
        <svg viewBox="0 0 640 340" className="viz-svg" role="img" aria-label={t('Swinging pendulum')}>
          <line x1={240} x2={400} y1={py} y2={py} stroke="var(--text-2)" strokeWidth={4} />
          <line x1={px} y1={py} x2={px} y2={py + L * pxPerM + 20} stroke="var(--chart-grid)" strokeDasharray="4 5" />
          <line x1={px} y1={py} x2={bx} y2={by} stroke="var(--text)" strokeWidth={2} />
          <circle cx={bx} cy={by} r={14} fill="var(--primary)" stroke="var(--surface)" strokeWidth={2} />
          <text x={px + 8} y={py + 24} fontSize="12" fontWeight="700" fill="var(--text-2)">
            θ = {fmt((s.theta * 180) / Math.PI, 1)}°
          </text>
        </svg>
        </Bench>
        <Transport running={running} onToggle={() => setRunning(!running)} onStep={() => (advance(0.05), force((x) => x + 1))} onReset={() => reset()} speed={speed} onSpeed={setSpeed} />
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Length L')} value={L} min={0.25} max={3} step={0.25} unit="m" onChange={(v) => (setL(v), reset())} />
        <Slider label={t('Release angle')} value={amp} min={5} max={85} step={5} unit="°" onChange={(v) => (setAmp(v), reset(v))} />
        <Slider label={t('Damping')} value={damping} min={0} max={0.5} step={0.05} unit="s⁻¹" onChange={setDamping} />
        <PlanetPicker value={planet} onChange={(i) => (setPlanet(i), reset())} />
        <Readouts
          items={[
            { label: t('Small-angle T'), value: `${fmt(Tsmall, 3)} s` },
            { label: t('Exact T for this angle'), value: `${fmt(Texact, 3)} s` },
            { label: t('Measured period'), value: Tmeasured ? `${fmt(Tmeasured, 3)} s` : t('measuring…'), tone: 'var(--primary)' },
            { label: t('Frequency f'), value: Tmeasured ? `${fmt(1 / Tmeasured, 3)} Hz` : '—' },
            { label: t('Angular velocity'), value: `${fmt(s.omega, 2)} rad/s` },
            { label: t('Energy left'), value: e0 > 0 ? `${fmt(((e.kinetic + e.potential) / e0) * 100, 0)} %` : '—' },
          ]}
        />
        {damping > 0 && <p className="small faint">{t('Damping removes mechanical energy each swing, so the amplitude shrinks. The period barely changes.')}</p>}
      </div>

      <div className="sim-charts">
        <div className="card card-tight">
          <Chart series={[{ points: shift(s.angle) }]} xLabel={t('time (s, recent)')} yLabel={t('angle (°)')} xMax={WINDOW} yMax={Math.max(10, amp)} yMin={-Math.max(10, amp)} height={210} />
        </div>
        <div className="card card-tight">
          <Chart series={[{ points: shift(s.pe), label: t('potential'), color: 'var(--chart-2)' }, { points: shift(s.ke), label: t('kinetic'), color: 'var(--chart-3)' }]} xLabel={t('time (s, recent)')} yLabel={t('energy per kg (J/kg)')} xMax={WINDOW} yMax={+(e0 * 1.1).toFixed(3) || 1} height={210} legend />
        </div>
      </div>
    </div>
  );
}
