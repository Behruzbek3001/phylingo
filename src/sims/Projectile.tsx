import { Bench } from './Bench';
import { useRef, useState } from 'react';
import { Play, RotateCcw, Trash2 } from 'lucide-react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Arrow, Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { PLANETS, PlanetPicker, Toggle, useSnapshot, type SimProps } from './shared';
import { solveProjectile } from '../physics';
import { useT } from '../i18n';

interface Shot {
  v0: number;
  angle: number;
  h: number;
  g: number;
}
const solve = (s: Shot) => solveProjectile({ v0: s.v0, angleDeg: s.angle, h: s.h, g: s.g });
const TRAIL_COLORS = ['var(--chart-2)', 'var(--chart-3)', 'var(--text-3)'];

export function ProjectileSim({ bridge }: SimProps) {
  const t = useT();
  const [v0, setV0] = useState(20);
  const [angle, setAngle] = useState(45);
  const [h, setH] = useState(0);
  const [planet, setPlanet] = useState(0);
  const [compareMoon, setCompareMoon] = useState(false);
  const g = PLANETS[planet].g;
  const [time, setTime] = useState(0);
  const [flying, setFlying] = useState(false);
  const [trails, setTrails] = useState<Shot[]>([]);
  const current = useRef<Shot>({ v0, angle, h, g });
  const landed = useRef<Shot | null>(null);
  const tRef = useRef(0);

  const live: Shot = flying ? current.current : { v0, angle, h, g };
  const sol = solve(live);

  useAnimationFrame((dt) => {
    const s = solve(current.current);
    // Play back fast enough that long flights stay snappy.
    const n = tRef.current + dt * Math.max(1, s.flightTime / 3);
    if (n >= s.flightTime) {
      tRef.current = s.flightTime;
      setFlying(false);
      landed.current = current.current;
      setTrails((tr) => [current.current, ...tr].slice(0, 3));
    } else tRef.current = n;
    setTime(tRef.current);
  }, flying);

  // A trial can be recorded once the projectile launched with the CURRENT settings has landed.
  useSnapshot(bridge, () => {
    const l = landed.current;
    if (!l || l.v0 !== v0 || l.angle !== angle || l.h !== h || l.g !== g) return 'Launch the projectile with these settings and let it land first.';
    const s = solve(l);
    return { angle: l.angle, v0: l.v0, h: l.h, g: l.g, range: s.range, maxHeight: s.maxHeight, flightTime: s.flightTime, vx: s.vx, impactSpeed: s.impactSpeed };
  });

  const launch = () => {
    current.current = { v0, angle, h, g };
    tRef.current = 0;
    setTime(0);
    setFlying(true);
  };
  const reset = () => {
    setFlying(false);
    setTime(0);
    setTrails([]);
    landed.current = null;
    setV0(20);
    setAngle(45);
    setH(0);
    setPlanet(0);
    setCompareMoon(false);
  };

  const moon = compareMoon && planet !== 1 ? solve({ ...live, g: PLANETS[1].g }) : null;
  const sols = [sol, ...trails.map(solve), ...(moon ? [moon] : [])];
  const worldW = Math.max(10, ...sols.map((s) => s.range)) * 1.08;
  const worldH = Math.max(5, ...sols.map((s) => s.maxHeight)) * 1.15;
  const W = 640;
  const Hpx = 320;
  const pad = 30;
  const scale = Math.min((W - pad * 2) / worldW, (Hpx - pad * 2) / worldH);
  const X = (x: number) => pad + x * scale;
  const Y = (y: number) => Hpx - pad - y * scale;
  const pathOf = (s: ReturnType<typeof solve>, upTo = s.flightTime) =>
    Array.from({ length: 80 }, (_, i) => {
      const p = s.position((i / 79) * upTo);
      return `${X(p.x).toFixed(1)},${Y(Math.max(0, p.y)).toFixed(1)}`;
    }).join(' ');

  const shown = flying ? time : 0;
  const pos = sol.position(shown);
  const vel = sol.velocity(shown);
  const series = (fn: (tt: number) => number) => Array.from({ length: 61 }, (_, i) => [(i / 60) * sol.flightTime, fn((i / 60) * sol.flightTime)] as [number, number]);
  const vScale = 2.2;

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ ball, rod, path, teal, gold, steel, blue }) => {
            const k = scale / 70;
            const trace = (s: typeof sol, color: string) =>
              path(
                50,
                (u) => {
                  const pt = s.position(u * s.flightTime);
                  return [-4 + k * pt.x, 0.16 + k * pt.y, 0];
                },
                color,
              );
            trace(sol, teal);
            if (moon) trace(moon, blue);
            trails.forEach((t) => trace(solve(t), steel));
            rod([-4, 0, 0], [-4, k * live.h, 0], 0.1);
            ball([-4 + k * pos.x, 0.16 + k * Math.max(0, pos.y), 0], 0.16, gold);
          }}>
        <svg viewBox={`0 0 ${W} ${Hpx}`} className="viz-svg" role="img" aria-label={t('Projectile trajectory')}>
          <rect x={0} y={Y(0)} width={W} height={pad} fill="var(--surface-2)" />
          <line x1={0} x2={W} y1={Y(0)} y2={Y(0)} stroke="var(--border-strong)" strokeWidth={2} />
          {Array.from({ length: 6 }, (_, i) => {
            const xv = (worldW / 5) * i;
            return (
              <text key={i} x={X(xv)} y={Y(0) + 18} fontSize="11" textAnchor="middle" fill="var(--text-3)">
                {Math.round(xv)} m
              </text>
            );
          })}
          {live.h > 0 && <rect x={X(0) - 14} y={Y(live.h)} width={14} height={Y(0) - Y(live.h)} fill="var(--surface-3)" />}
          {trails.map((s, i) => (
            <polyline key={i} points={pathOf(solve(s))} fill="none" stroke={TRAIL_COLORS[i]} strokeWidth={2} strokeDasharray="5 5" opacity={0.8} />
          ))}
          {moon && (
            <g>
              <polyline points={pathOf(moon)} fill="none" stroke="var(--chart-2)" strokeWidth={2} strokeDasharray="2 5" />
              <text x={X(moon.range)} y={Y(0) - 8} textAnchor="end" fontSize="11" fontWeight="700" fill="var(--chart-2)">
                {t('Moon')}: {fmt(moon.range, 0)} m
              </text>
            </g>
          )}
          {!flying && <polyline points={pathOf(sol)} fill="none" stroke="var(--primary)" strokeWidth={2} opacity={0.25} />}
          {flying && <polyline points={pathOf(sol, shown)} fill="none" stroke="var(--primary)" strokeWidth={3} />}
          <g transform={`translate(${X(0)} ${Y(live.h)}) rotate(${-live.angle})`}>
            <rect x={0} y={-6} width={34} height={12} rx={4} fill="var(--text-2)" />
          </g>
          <circle cx={X(0)} cy={Y(live.h)} r={9} fill="var(--text)" />
          {/* velocity components at the ball */}
          <Arrow x1={X(pos.x)} y1={Y(Math.max(0, pos.y))} x2={X(pos.x) + vel.vx * vScale} y2={Y(Math.max(0, pos.y))} color="var(--chart-2)" width={2.5} head={7} label="vₓ" labelOffset={10} />
          <Arrow x1={X(pos.x)} y1={Y(Math.max(0, pos.y))} x2={X(pos.x)} y2={Y(Math.max(0, pos.y)) - vel.vy * vScale} color="var(--chart-3)" width={2.5} head={7} label="vᵧ" labelOffset={10} />
          <circle cx={X(pos.x)} cy={Y(Math.max(0, pos.y))} r={7} fill="var(--primary)" stroke="var(--surface)" strokeWidth={2} />
          {!flying && (
            <g>
              <line x1={X(sol.tPeak * sol.vx)} x2={X(sol.tPeak * sol.vx)} y1={Y(sol.maxHeight)} y2={Y(0)} stroke="var(--text-3)" strokeDasharray="3 4" />
              <text x={X(sol.tPeak * sol.vx)} y={Y(sol.maxHeight) - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-2)">
                H = {fmt(sol.maxHeight, 1)} m
              </text>
            </g>
          )}
        </svg>
        </Bench>
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={launch} disabled={flying}>
            <Play size={18} /> {t('Launch')}
          </button>
          <button className="btn btn-secondary" onClick={() => setTrails([])} disabled={!trails.length}>
            <Trash2 size={16} /> {t('Clear trails')}
          </button>
          <button className="btn btn-ghost" onClick={reset}>
            <RotateCcw size={16} /> {t('Reset')}
          </button>
        </div>
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Launch speed v₀')} value={v0} min={5} max={40} unit="m/s" onChange={setV0} />
        <Slider label={t('Launch angle θ')} value={angle} min={0} max={89} unit="°" onChange={setAngle} />
        <Slider label={t('Launch height h')} value={h} min={0} max={30} unit="m" onChange={setH} />
        <PlanetPicker value={planet} onChange={setPlanet} />
        <Toggle label={t('Compare with the Moon')} checked={compareMoon} onChange={setCompareMoon} />
        <Readouts
          items={[
            { label: t('Range R'), value: `${fmt(sol.range, 1)} m`, tone: 'var(--primary)' },
            { label: t('Max height H'), value: `${fmt(sol.maxHeight, 1)} m` },
            { label: t('Time of flight'), value: `${fmt(sol.flightTime, 2)} s` },
            { label: t('Impact speed'), value: `${fmt(sol.impactSpeed, 1)} m/s` },
            { label: `vₓ ${t('now')}`, value: `${fmt(vel.vx, 1)} m/s`, tone: 'var(--chart-2)' },
            { label: `vᵧ ${t('now')}`, value: `${fmt(vel.vy, 1)} m/s`, tone: 'var(--chart-3)' },
          ]}
        />
      </div>

      <div className="sim-charts">
        <div className="card card-tight">
          <Chart
            series={[
              { points: series((tt) => sol.position(tt).x), label: 'x(t)', color: 'var(--chart-2)' },
              { points: series((tt) => sol.position(tt).y), label: 'y(t)', color: 'var(--chart-1)' },
            ]}
            xLabel={t('time (s)')}
            yLabel={t('position (m)')}
            height={210}
            marker={flying ? { x: shown } : undefined}
            legend
          />
        </div>
        <div className="card card-tight">
          <Chart
            series={[
              { points: series(() => sol.vx), label: 'vₓ(t)', color: 'var(--chart-2)' },
              { points: series((tt) => sol.velocity(tt).vy), label: 'vᵧ(t)', color: 'var(--chart-3)' },
            ]}
            xLabel={t('time (s)')}
            yLabel={t('velocity (m/s)')}
            height={210}
            marker={flying ? { x: shown } : undefined}
            legend
          />
        </div>
      </div>
    </div>
  );
}
