import { useLang } from '../i18n';
import { Bench } from './Bench';
import { useEffect, useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Arrow, Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { Transport, useSnapshot, type SimProps } from './shared';
import {
  EARTH,
  G,
  circularSpeed,
  escapeSpeed,
  gravityForce,
  orbitElements,
  stepOrbit,
  type OrbitState,
} from '../physics';
import { useT } from '../i18n';

const KIND_LABEL = {
  circular: 'Circular orbit',
  elliptical: 'Elliptical orbit',
  parabolic: 'Escape (parabola)',
  hyperbolic: 'Escape (hyperbola)',
} as const;
const SAT_MASS = 1000; // kg

export function OrbitSim({ bridge, guided = false }: SimProps) {
  const t = useT();
  const uz = useLang() === 'uz';
  const [lunar, setLunar] = useState(!guided);
  const [trueScale, scaleBodies] = useState(false);
  const [massFactor, setMassFactor] = useState(1); // central mass in Earth masses
  const [rr, setRr] = useState(2); // start distance in Earth radii
  const [vFactor, setVFactor] = useState(1); // launch speed as a multiple of the circular speed
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const mu = G * (EARTH.mass * massFactor + (lunar ? 7.342e22 : 0));
  const r0 = lunar ? 384400000 : rr * EARTH.radius;
  const vc = circularSpeed(mu, r0);
  const start = (): OrbitState => ({ x: r0, y: 0, vx: 0, vy: vFactor * vc, t: 0 });
  const sim = useRef({
    s: start(),
    trail: [] as [number, number][],
    rt: [] as [number, number][],
    crashed: false,
  });
  const [, force] = useState(0);
  const el = orbitElements(mu, start());
  const willCrash = el.periapsis < EARTH.radius;

  const reset = () => {
    sim.current = { s: start(), trail: [], rt: [], crashed: false };
    setRunning(false);
    force((n) => n + 1);
  };
  useEffect(reset, [massFactor, rr, vFactor, lunar]);

  // One second of animation covers 1/8 of the circular period at the start radius.
  const timeScale = (2 * Math.PI * Math.sqrt(r0 ** 3 / mu)) / 8;
  const advance = (dt: number) => {
    const c = sim.current;
    if (c.crashed) return;
    const total = dt * timeScale;
    const n = 60;
    for (let i = 0; i < n; i++) {
      c.s = stepOrbit(mu, c.s, total / n);
      if (Math.hypot(c.s.x, c.s.y) <= EARTH.radius) {
        c.crashed = true;
        setRunning(false);
        break;
      }
    }
    c.trail.push([c.s.x, c.s.y]);
    if (c.trail.length > 900) c.trail.shift();
    c.rt.push([c.s.t / 3600, Math.hypot(c.s.x, c.s.y) / 1e6]);
    if (c.rt.length > 700) c.rt.shift();
  };
  useAnimationFrame((dt) => {
    advance(dt * speed);
    force((n) => n + 1);
  }, running);

  const c = sim.current;
  const r = Math.hypot(c.s.x, c.s.y);
  const v = Math.hypot(c.s.vx, c.s.vy);
  const now = orbitElements(mu, c.s);
  useSnapshot(bridge, () =>
    c.s.t === 0
      ? 'Launch the satellite first.'
      : {
          radius: r0 / 1e6,
          speed: (vFactor * vc) / 1000,
          ratio: vFactor,
          eccentricity: el.eccentricity,
          period: Number.isFinite(el.period) ? el.period / 60 : -1,
          bound: Number.isFinite(el.period) ? 1 : 0,
          energy: el.energy / 1e6,
        },
  );

  // Fit the view to the orbit (or a fixed window for escapes).
  const extent = (Number.isFinite(el.apoapsis) ? Math.max(el.apoapsis, r0) : r0 * 4) * 1.15;
  const S = 150 / extent;
  const cx = 320;
  const cy = 170;
  const X = (x: number) => cx + x * S;
  const Y = (y: number) => cy - y * S;
  const fScale = 28 / gravityForce(G * EARTH.mass * massFactor, lunar ? 7.342e22 : SAT_MASS, r0);
  const F = gravityForce(G * EARTH.mass * massFactor, lunar ? 7.342e22 : SAT_MASS, r);

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <div className="segmented">
          <button
            className={lunar ? 'active' : ''}
            onClick={() => {
              setLunar(true);
              setVFactor(1);
              setMassFactor(1);
              reset();
            }}
          >
            {uz ? 'Yer va Oy' : 'Earth & Moon'}
          </button>
          <button
            className={!lunar ? 'active' : ''}
            onClick={() => {
              setLunar(false);
              setVFactor(1);
              reset();
            }}
          >
            {uz ? 'Sun’iy yo‘ldosh' : 'Satellite'}
          </button>
        </div>
        <Bench
          space
          draw={({ planet, box, rod, arrow, path, steel, gold, teal }) => {
            const k = 3.32 / Math.max(r0, r, Math.min(extent, 1.55 * r0));
            const x = c.s.x * k,
              z = -c.s.y * k;
            const radius = lunar && !trueScale ? Math.min(0.95, r * k * 0.62) : EARTH.radius * k;
            planet(0, 1.9, 0, radius, false, (c.s.t * 2 * Math.PI) / 86164);
            if (lunar) planet(x, 1.9, z, radius * 0.2727, true, Math.atan2(c.s.y, c.s.x));
            else {
              box([x, 1.9, z], 0.21, 0.21, 0.21, gold);
              box([x, 1.9, z], 0.7, 0.04, 0.16, steel);
            }
            if (!c.s.t)
              path(
                96,
                (u) => [r0 * k * Math.cos(2 * Math.PI * u), 1.9, r0 * k * Math.sin(2 * Math.PI * u)],
                '#375675',
                0.009,
              );
            const stride = Math.max(1, Math.ceil(c.trail.length / 160));
            for (let i = stride; i < c.trail.length; i += stride) {
              const [u, v] = c.trail[i - stride],
                [U, V] = c.trail[i];
              rod([u * k, 1.9, -v * k], [U * k, 1.9, -V * k], 0.012, teal);
            }
            arrow([x, 1.9, z], [x + (1.4 * c.s.vx) / vc, 1.9, z - (1.4 * c.s.vy) / vc], gold);
          }}
        >
          <svg
            viewBox="0 0 640 340"
            className="viz-svg"
            role="img"
            aria-label={t('Satellite orbiting a central body')}
          >
            <circle cx={cx} cy={cy} r={r0 * S} fill="none" stroke="var(--chart-grid)" strokeDasharray="3 6" />
            <polyline
              points={c.trail.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')}
              fill="none"
              stroke="var(--primary)"
              strokeWidth={2}
            />
            <circle cx={cx} cy={cy} r={Math.max(5, EARTH.radius * S)} fill="var(--chart-2)" />
            <Arrow
              x1={X(c.s.x)}
              y1={Y(c.s.y)}
              x2={X(c.s.x) + (c.s.vx / vc) * 34}
              y2={Y(c.s.y) - (c.s.vy / vc) * 34}
              color="var(--chart-3)"
              width={3}
              label="v"
            />
            <Arrow
              x1={X(c.s.x)}
              y1={Y(c.s.y)}
              x2={X(c.s.x) - (c.s.x / r) * Math.min(60, F * fScale)}
              y2={Y(c.s.y) + (c.s.y / r) * Math.min(60, F * fScale)}
              color="var(--danger)"
              width={3}
              label="F"
            />
            <circle cx={X(c.s.x)} cy={Y(c.s.y)} r={6} fill="var(--text)" stroke="var(--surface)" strokeWidth={2} />
            <text
              x={16}
              y={24}
              fontSize="14"
              fontWeight="800"
              fill={c.crashed ? 'var(--danger)' : 'var(--primary)'}
            >
              {c.crashed ? t('Crashed into the surface') : t(KIND_LABEL[el.kind])}
              {!c.crashed && willCrash ? ` — ${t('this path meets the surface')}` : ''}
            </text>
            <text x={16} y={44} fontSize="12" fill="var(--text-2)">
              t = {fmt(c.s.t / 3600, 2)} h · r = {fmt(r / 1e6, 2)} × 10⁶ m · v = {fmt(v / 1000, 2)} km/s
            </text>
          </svg>
        </Bench>
        <div className="row-wrap">
          <strong>
            {(c.s.t / 86400).toFixed(2)} {uz ? 'kun' : 'days'}
          </strong>{' '}
          · {Math.round(r / 1000).toLocaleString()} km · {(v / 1000).toFixed(3)} km/s
          {lunar && (
            <button className="chip" onClick={() => scaleBodies(!trueScale)}>
              {trueScale ? (uz ? 'Kattalashtirish' : 'Enlarge bodies') : uz ? 'Haqiqiy o‘lcham' : 'True scale'}
            </button>
          )}
        </div>
        {lunar && (
          <p className="small muted">
            {uz
              ? 'Yerga nisbatan harakat. Sariq o‘q tezlikni ko‘rsatadi.'
              : 'Earth-centred, ideal two-body motion. The yellow arrow shows velocity.'}{' '}
            {!trueScale && (uz ? 'Jismlar kattalashtirilgan.' : 'Body sizes enlarged.')}
          </p>
        )}
        <Transport
          running={running}
          onToggle={() => setRunning(!running)}
          onStep={() => (advance(0.05), force((n) => n + 1))}
          onReset={reset}
          speed={speed}
          onSpeed={setSpeed}
          disabled={c.crashed}
          startLabel={c.s.t > 0 ? t('Resume') : t('Launch')}
        />
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        {lunar ? (
          <p>
            {uz ? 'Oy davri' : 'Lunar period'} ·{' '}
            {Number.isFinite(el.period) ? (el.period / 86400).toFixed(2) + (uz ? ' kun' : ' days') : '∞'}
          </p>
        ) : (
          <>
            <Slider
              label={t('Central body mass')}
              value={massFactor}
              min={0.25}
              max={4}
              step={0.25}
              unit={t('Earth masses')}
              onChange={setMassFactor}
            />
            <Slider
              label={t('Starting distance r')}
              value={rr}
              min={1.2}
              max={6}
              step={0.1}
              unit={t('Earth radii')}
              onChange={setRr}
            />
          </>
        )}
        <Slider
          label={t('Launch speed')}
          value={vFactor}
          min={0.5}
          max={1.6}
          step={0.02}
          unit="× v_circular"
          onChange={setVFactor}
        />
        {!lunar && (
          <p className="small faint">
            {t('The satellite starts on the right, launched at right angles to the radius.')}
          </p>
        )}
        <Readouts
          items={[
            {
              label: lunar ? 'v_circular = √(G(M+m)/r)' : 'v_circular = √(GM/r)',
              value: `${fmt(vc / 1000, 2)} km/s`,
            },
            {
              label: lunar ? 'v_escape = √(2G(M+m)/r)' : 'v_escape = √(2GM/r)',
              value: `${fmt(escapeSpeed(mu, r0) / 1000, 2)} km/s`,
            },
            { label: t('Launch speed'), value: `${fmt((vFactor * vc) / 1000, 2)} km/s`, tone: 'var(--chart-3)' },
            { label: t('Eccentricity'), value: fmt(el.eccentricity, 3) },
            {
              label: t('Period'),
              value: Number.isFinite(el.period)
                ? el.period > 7200
                  ? `${fmt(el.period / 3600, 2)} h`
                  : `${fmt(el.period / 60, 1)} min`
                : t('none — it never returns'),
            },
            {
              label: t('Orbital energy'),
              value: `${fmt(now.energy / 1e6, 2)} MJ/kg`,
              tone: now.energy < 0 ? 'var(--primary)' : 'var(--danger)',
            },
            { label: 'F = GMm / r²', value: F.toExponential(2) + ' N', tone: 'var(--danger)' },
          ]}
        />
      </div>

      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart
            width={900}
            series={[
              {
                points: c.rt.length ? c.rt.map(([a, b]) => [a - c.rt[0][0], b] as [number, number]) : [],
                label: t('distance from the centre'),
              },
            ]}
            xLabel={t('time (h)')}
            yLabel="r (10⁶ m)"
            yMin={0}
            height={210}
            legend
          />
          <p className="small faint" style={{ textAlign: 'center' }}>
            {t(
              'A flat line means a circular orbit. A wave means an ellipse: fastest when closest, slowest when furthest.',
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
