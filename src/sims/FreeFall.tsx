import { useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { PLANETS, PlanetPicker, Toggle, useSnapshot, type SimProps } from './shared';
import { dragK, idealFall, stepFall, terminalVelocity, type FallState } from '../physics';
import { useT } from '../i18n';

const OBJECTS = [
  { name: 'Steel ball', mass: 4, cd: 0.47, area: 0.0079 },
  { name: 'Tennis ball', mass: 0.057, cd: 0.55, area: 0.0034 },
  { name: 'Paper ball', mass: 0.005, cd: 0.8, area: 0.0028 },
];

interface Body {
  s: FallState;
  landed: number | null;
  vLand: number;
  vt: [number, number][];
  ht: [number, number][];
}
const fresh = (h: number, u: number): Body => ({ s: { t: 0, y: h, v: u }, landed: null, vLand: 0, vt: [[0, u]], ht: [[0, h]] });

export function FreeFallSim({ bridge }: SimProps) {
  const t = useT();
  const [h, setH] = useState(40);
  const [u, setU] = useState(0);
  const [planet, setPlanet] = useState(0);
  const [obj, setObj] = useState(1);
  const [air, setAir] = useState(true);
  const [running, setRunning] = useState(false);
  const g = PLANETS[planet].g;
  // Sea-level air density applies to Earth only; the other worlds here are treated as airless.
  const hasAir = air && planet === 0;
  const o = OBJECTS[obj];
  const k = dragK(o);
  const vTerminal = terminalVelocity(o, g);
  const st = useRef({ vac: fresh(h, u), drag: fresh(h, u) });
  const [, force] = useState(0);

  const advance = (b: Body, dt: number, kk: number) => {
    if (b.landed !== null) return;
    const n = 10;
    for (let i = 0; i < n; i++) {
      const next = stepFall(b.s, dt / n, g, kk);
      if (next.y <= 0) {
        const f = b.s.y / (b.s.y - next.y);
        b.landed = b.s.t + f * (dt / n);
        b.vLand = b.s.v + f * (next.v - b.s.v);
        b.s = { t: b.landed, y: 0, v: b.vLand };
        break;
      }
      b.s = next;
    }
    if (b.s.t - b.vt[b.vt.length - 1][0] > 0.04 || b.landed !== null) {
      b.vt.push([b.s.t, b.s.v]);
      b.ht.push([b.s.t, b.s.y]);
    }
  };

  useAnimationFrame((dt) => {
    const s = st.current;
    advance(s.vac, dt, 0);
    advance(s.drag, dt, hasAir ? k : 0);
    if (s.vac.landed !== null && s.drag.landed !== null) setRunning(false);
    force((n) => n + 1);
  }, running);

  const reset = (height = h, speed = u) => {
    st.current = { vac: fresh(height, speed), drag: fresh(height, speed) };
    setRunning(false);
    force((n) => n + 1);
  };
  const s = st.current;
  const ideal = idealFall(h, g, u);
  useSnapshot(bridge, () =>
    s.vac.landed === null || s.drag.landed === null
      ? 'Drop the objects and wait until both have landed.'
      : { height: h, g, mass: o.mass, tVac: s.vac.landed, vVac: s.vac.vLand, tAir: s.drag.landed, vAir: s.drag.vLand, air: hasAir ? 1 : 0 },
  );

  const Y = (y: number) => 30 + (1 - y / h) * 250;
  const accDrag = s.drag.landed !== null ? 0 : g - (hasAir ? k * s.drag.s.v * Math.abs(s.drag.s.v) : 0);
  const tMax = Math.max(1, Math.ceil((hasAir ? Math.max(ideal.time, h / vTerminal + 1) : ideal.time) * 1.05));

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <svg viewBox="0 0 640 320" className="viz-svg" role="img" aria-label={t('Two objects falling side by side')}>
          <rect x={0} y={280} width={640} height={40} fill="var(--surface-2)" />
          <line x1={0} x2={640} y1={280} y2={280} stroke="var(--border-strong)" strokeWidth={2} />
          {[0, 0.25, 0.5, 0.75, 1].map((f) => (
            <g key={f}>
              <line x1={60} x2={580} y1={Y(h * f)} y2={Y(h * f)} stroke="var(--chart-grid)" strokeDasharray="3 5" />
              <text x={50} y={Y(h * f) + 4} textAnchor="end" fontSize="11" fill="var(--text-3)">
                {fmt(h * f, 0)} m
              </text>
            </g>
          ))}
          <text x={220} y={20} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-2)">
            {t('Vacuum')}
          </text>
          <text x={420} y={20} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-2)">
            {hasAir ? t('With air resistance') : t('No air (same as vacuum)')}
          </text>
          <circle cx={220} cy={Y(s.vac.s.y) - 10} r={10} fill="var(--chart-2)" />
          <circle cx={420} cy={Y(s.drag.s.y) - 10} r={10} fill="var(--chart-3)" />
          {s.vac.landed !== null && (
            <text x={220} y={302} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--chart-2)">
              {fmt(s.vac.landed, 2)} s
            </text>
          )}
          {s.drag.landed !== null && (
            <text x={420} y={302} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--chart-3)">
              {fmt(s.drag.landed, 2)} s
            </text>
          )}
        </svg>
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => (s.vac.s.t > 0 && reset(), setRunning(true))} disabled={running}>
            <Play size={18} /> {t('Drop')}
          </button>
          <button className="btn btn-ghost" onClick={() => reset()}>
            <RotateCcw size={16} /> {t('Reset')}
          </button>
        </div>
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Drop height')} value={h} min={5} max={100} step={5} unit="m" onChange={(v) => (setH(v), reset(v, u))} />
        <Slider label={t('Initial downward speed')} value={u} min={0} max={20} unit="m/s" onChange={(v) => (setU(v), reset(h, v))} />
        <PlanetPicker value={planet} onChange={(i) => (setPlanet(i), reset())} />
        <div>
          <span className="label">
            {t('Object')} · m = {o.mass} kg · C_d = {o.cd} · A = {o.area} m²
          </span>
          <div className="segmented">
            {OBJECTS.map((x, i) => (
              <button key={x.name} className={i === obj ? 'active' : ''} onClick={() => (setObj(i), reset())}>
                {t(x.name)}
              </button>
            ))}
          </div>
        </div>
        <Toggle label={t('Air resistance')} note={planet !== 0 ? t('(Earth only)') : undefined} checked={air} onChange={(v) => (setAir(v), reset())} />
        <Readouts
          items={[
            { label: t('Vacuum: fall time'), value: `${fmt(ideal.time, 2)} s` },
            { label: t('Vacuum: impact speed'), value: `${fmt(ideal.impactSpeed, 1)} m/s`, tone: 'var(--chart-2)' },
            { label: t('Terminal velocity'), value: hasAir ? `${fmt(vTerminal, 1)} m/s` : '—' },
            { label: t('With air: impact speed'), value: s.drag.landed !== null ? `${fmt(s.drag.vLand, 1)} m/s` : '…', tone: 'var(--chart-3)' },
            { label: t('Speed now (with air)'), value: `${fmt(s.drag.s.v, 1)} m/s` },
            { label: t('Acceleration now (with air)'), value: `${fmt(accDrag, 2)} m/s²` },
          ]}
        />
      </div>

      <div className="sim-charts">
        <div className="card card-tight">
          <Chart series={[{ points: s.vac.vt, label: t('vacuum'), color: 'var(--chart-2)' }, { points: s.drag.vt, label: hasAir ? t('with air') : t('second object'), color: 'var(--chart-3)' }]} xLabel={t('time (s)')} yLabel={t('speed (m/s)')} xMax={tMax} yMax={Math.ceil(ideal.impactSpeed)} height={210} legend />
        </div>
        <div className="card card-tight">
          <Chart series={[{ points: s.vac.ht, label: t('vacuum'), color: 'var(--chart-2)' }, { points: s.drag.ht, label: hasAir ? t('with air') : t('second object'), color: 'var(--chart-3)' }]} xLabel={t('time (s)')} yLabel={t('height (m)')} xMax={tMax} yMax={h} height={210} legend />
        </div>
      </div>
    </div>
  );
}
