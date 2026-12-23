import { Bench } from './Bench';
import { useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Arrow, Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { Transport, useSnapshot, type SimProps } from './shared';
import { circularMotion } from '../physics';
import { useT } from '../i18n';

export function CircularSim({ bridge }: SimProps) {
  const t = useT();
  const [r, setR] = useState(2);
  const [v, setV] = useState(4);
  const [m, setM] = useState(1);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);
  const ang = useRef(0);
  const [, force] = useState(0);
  const c = circularMotion(r, v, m);
  useAnimationFrame((dt) => {
    ang.current += c.angularSpeed * dt * speed;
    force((n) => n + 1);
  }, running);
  useSnapshot(bridge, () => ({ radius: r, speed: v, mass: m, acceleration: c.acceleration, force: c.force, period: c.period }));

  const S = 30;
  const cx = 320;
  const cy = 170;
  const a = ang.current;
  const bx = cx + r * S * Math.cos(a);
  const by = cy - r * S * Math.sin(a);
  // Tangent (direction of motion) and inward (towards the centre) unit vectors.
  const tx = -Math.sin(a);
  const ty = -Math.cos(a);
  const ix = (cx - bx) / (r * S);
  const iy = (cy - by) / (r * S);
  // F against v for the current radius and mass: a parabola, F ∝ v².
  const curve = Array.from({ length: 41 }, (_, i) => [(i / 40) * 10, (m * ((i / 40) * 10) ** 2) / r] as [number, number]);

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ ball, rod, arrow, path, teal, steel, red }) => {
            const x = r * Math.cos(a),
              z = -r * Math.sin(a);
            path(80, (u) => [r * Math.cos(6.283 * u), 1, r * Math.sin(6.283 * u)], steel);
            rod([0, 1, 0], [x, 1, z]);
            ball([x, 1, z], 0.19);
            arrow([x, 1, z], [x - 0.18 * v * Math.sin(a), 1, z - 0.18 * v * Math.cos(a)], teal);
            arrow([x, 1, z], [x * 0.5, 1, z * 0.5], red);
          }}>
        <svg viewBox="0 0 640 340" className="viz-svg" role="img" aria-label={t('Object in uniform circular motion with velocity and acceleration vectors')}>
          <circle cx={cx} cy={cy} r={r * S} fill="none" stroke="var(--chart-grid)" strokeWidth={2} strokeDasharray="5 5" />
          <circle cx={cx} cy={cy} r={4} fill="var(--text)" />
          <line x1={cx} y1={cy} x2={bx} y2={by} stroke="var(--text-3)" strokeWidth={1.5} />
          <Arrow x1={bx} y1={by} x2={bx + tx * (14 + v * 7)} y2={by + ty * (14 + v * 7)} color="var(--chart-2)" width={3.5} label="v" />
          <Arrow x1={bx} y1={by} x2={bx + ix * Math.min(r * S - 8, 14 + c.acceleration * 2)} y2={by + iy * Math.min(r * S - 8, 14 + c.acceleration * 2)} color="var(--danger)" width={3.5} label="a, F" labelOffset={-10} />
          <circle cx={bx} cy={by} r={8 + m * 2} fill="var(--chart-3)" stroke="var(--surface)" strokeWidth={2} />
          <g fontSize="12" fontWeight="700">
            <text x={16} y={24} fill="var(--chart-2)">
              ■ {t('velocity: along the tangent')}
            </text>
            <text x={16} y={44} fill="var(--danger)">
              ■ {t('acceleration and force: towards the centre')}
            </text>
          </g>
        </svg>
        </Bench>
        <Transport running={running} onToggle={() => setRunning(!running)} onReset={() => ((ang.current = 0), setR(2), setV(4), setM(1))} speed={speed} onSpeed={setSpeed} />
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Radius r')} value={r} min={0.5} max={4} step={0.25} unit="m" onChange={setR} />
        <Slider label={t('Speed v')} value={v} min={0.5} max={10} step={0.5} unit="m/s" onChange={setV} />
        <Slider label={t('Mass m')} value={m} min={0.25} max={5} step={0.25} unit="kg" onChange={setM} />
        <Readouts
          items={[
            { label: 'a = v² / r', value: `${fmt(c.acceleration, 2)} m/s²`, tone: 'var(--danger)' },
            { label: 'F = m v² / r', value: `${fmt(c.force, 2)} N`, tone: 'var(--primary)' },
            { label: 'T = 2πr / v', value: `${fmt(c.period, 2)} s` },
            { label: t('Angular speed ω'), value: `${fmt(c.angularSpeed, 2)} rad/s` },
          ]}
        />
        <p className="small faint">{t('The speed is constant, so there is no acceleration along the path. The centripetal acceleration only changes the direction of the velocity.')}</p>
      </div>

      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} series={[{ points: curve, label: t('required centripetal force for this radius and mass') }]} xLabel={t('speed (m/s)')} yLabel={t('force (N)')} xMax={10} height={210} marker={{ x: v, y: c.force }} legend />
        </div>
      </div>
    </div>
  );
}
