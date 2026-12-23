import { feather } from '../physics/liveLabs';
import { useLang } from '../i18n';
import { Bench } from './Bench';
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
const fresh = (h: number, u: number): Body => ({
  s: { t: 0, y: h, v: u },
  landed: null,
  vLand: 0,
  vt: [[0, u]],
  ht: [[0, h]],
});

export function FreeFallSim({ bridge, guided = false }: SimProps) {
  const t = useT();
  const [h, setH] = useState(5);
  const [u, setU] = useState(0);
  const [planet, setPlanet] = useState(0);
  const [obj, setObj] = useState(0);
  const uz = useLang() === 'uz';
  const [pair, pairMode] = useState(!guided);
  const [slow, slowDown] = useState(false);
  const name = uz ? 'Pat' : 'Feather';
  const now = (body: Body) => body.s.t.toFixed(2) + ' s';
  const [air, setAir] = useState(true);
  const [running, setRunning] = useState(false);
  const g = PLANETS[planet].g;
  // Sea-level air density applies to Earth only; the other worlds here are treated as airless.
  const hasAir = air && planet === 0;
  const o = OBJECTS[obj];
  const k = dragK(o);
  const vTerminal = terminalVelocity(o, g);
  const st = useRef({ light: fresh(h, u), vac: fresh(h, u), drag: fresh(h, u) });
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
    dt *= slow ? 0.25 : 1;
    advance(s.vac, dt, 0);
    if (pair) advance(s.light, dt, hasAir ? dragK(feather) : 0);
    advance(s.drag, dt, hasAir ? k : 0);
    if (s.vac.landed !== null && s.drag.landed !== null && (!pair || s.light.landed !== null)) setRunning(false);
    force((n) => n + 1);
  }, running);

  const reset = (height = h, speed = u) => {
    st.current = { light: fresh(height, speed), vac: fresh(height, speed), drag: fresh(height, speed) };
    setRunning(false);
    force((n) => n + 1);
  };
  const s = st.current;
  const ideal = idealFall(h, g, u);
  useSnapshot(bridge, () =>
    s.vac.landed === null || s.drag.landed === null || (pair && s.light.landed === null)
      ? 'Drop the objects and wait until both have landed.'
      : {
          height: h,
          g,
          mass: o.mass,
          ...(pair && s.light.landed !== null
            ? { tFeather: s.light.landed, gap: Math.abs(s.light.landed - s.drag.landed) }
            : {}),
          tVac: s.vac.landed,
          vVac: s.vac.vLand,
          tAir: s.drag.landed,
          vAir: s.drag.vLand,
          air: hasAir ? 1 : 0,
        },
  );

  const Y = (y: number) => 30 + (1 - y / h) * 250;
  const accDrag = s.drag.landed !== null ? 0 : g - (hasAir ? k * s.drag.s.v * Math.abs(s.drag.s.v) : 0);
  const tMax = Math.max(
    1,
    Math.ceil(
      (hasAir ? Math.max(ideal.time, h / (pair ? terminalVelocity(feather, g) : vTerminal) + 1) : ideal.time) *
        1.05,
    ),
  );

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <div className="segmented" style={{ flexWrap: 'wrap' }}>
          <button
            className={pair ? 'active' : ''}
            onClick={() => {
              pairMode(true);
              reset();
            }}
          >
            {uz ? 'Shar va pat' : 'Ball vs feather'}
          </button>
          <button
            className={!pair ? 'active' : ''}
            onClick={() => {
              pairMode(false);
              reset();
            }}
          >
            {uz ? 'Vakuum va havo' : 'Vacuum vs air'}
          </button>
        </div>
        <div className="row-wrap" style={{ justifyContent: 'space-evenly', fontVariantNumeric: 'tabular-nums' }}>
          <strong>
            {pair ? t(o.name) : t('Vacuum')} · {now(pair ? s.drag : s.vac)}
          </strong>
          <strong>
            {pair ? name : t(o.name)} · {now(pair ? s.light : s.drag)}
          </strong>
        </div>
        <Bench
          setting="studio"
          draw={({ box, ball, rod, steel, blue }) => {
            for (const x of [-1.13, 1.13]) {
              box([x, 0.08, 0], 1.92, 0.16, 1.32, '#263741');
              box([x, 2.28, -0.56], 1.88, 4.32, 0.1, '#254667');
              for (const z of [-0.84, 0.84]) rod([x + z, 0.14, -0.44], [x + z, 4.57, -0.44], 0.042, steel);
              for (let j = 0; j <= 20; j++)
                box([x - 0.64, 0.38 + j * 0.19, -0.48], j % 5 === 0 ? 0.32 : 0.14, 0.012, 0.03, '#fff1c8');
              box([x, 4.57, 0], 1.9, 0.1, 1.27, '#314a65');
            }
            const altitude = (body: Body) => 0.39 + (body.s.y / h) * 3.8;
            const paint = ['#b3c3d0', '#c2db46', '#f7faf9'][obj];
            ball([-1.13, altitude(pair ? s.drag : s.vac), 0], 0.23, paint).material.metalness =
              obj === 0 ? 0.64 : 0.05;
            if (!pair) ball([1.13, altitude(s.drag), 0], 0.23, blue);
            else {
              const drift = hasAir && s.light.landed === null ? Math.sin(s.light.s.t * 6) : 0;
              const y = altitude(s.light),
                x = 1.13 + 0.19 * drift;
              const spine = (u: number): [number, number, number] => [
                x + (u - 0.5) * 1.17,
                y + (u - 0.5) * (0.25 + 0.23 * drift) + 0.1 * u * u,
                0.04 * Math.sin(3 * u),
              ];
              rod(spine(0), spine(1), 0.022, '#deb388');
              for (let j = 0; j < 55; j++) {
                const u = 0.15 + j * 0.015,
                  [X, Y, Z] = spine(u);
                const span = 0.216 * Math.pow(Math.sin((Math.PI * (u - 0.15)) / 0.85), 0.7);
                for (const side of [-1, 1])
                  rod(
                    [X, Y, Z],
                    [X + 0.13, Y + side * span, Z + side * 0.6 * span],
                    0.014,
                    j % 6 === 0 ? '#d5d1bf' : '#fff9e5',
                  );
              }
            }
          }}
        >
          <svg
            viewBox="0 0 640 320"
            className="viz-svg"
            role="img"
            aria-label={t('Two objects falling side by side')}
          >
            <rect x={0} y={280} width={640} height={40} fill="var(--surface-2)" />
            <line x1={0} x2={640} y1={280} y2={280} stroke="var(--border-strong)" strokeWidth={2} />
            {[0, 0.25, 0.5, 0.75, 1].map((f) => (
              <g key={f}>
                <line
                  x1={60}
                  x2={580}
                  y1={Y(h * f)}
                  y2={Y(h * f)}
                  stroke="var(--chart-grid)"
                  strokeDasharray="3 5"
                />
                <text x={50} y={Y(h * f) + 4} textAnchor="end" fontSize="11" fill="var(--text-3)">
                  {fmt(h * f, 0)} m
                </text>
              </g>
            ))}
            <text x={220} y={20} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-2)">
              {pair ? t(o.name) : t('Vacuum')}
            </text>
            <text x={420} y={20} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-2)">
              {pair ? name : hasAir ? t('With air resistance') : t('No air (same as vacuum)')}
            </text>
            <circle cx={220} cy={Y((pair ? s.drag : s.vac).s.y) - 10} r={10} fill="var(--chart-2)" />
            {pair ? (
              <g transform={`translate(420 ${Y(s.light.s.y) - 9}) rotate(-12)`}>
                <path d="M-16 0 Q-5 -15 20 -2 Q5 11 -16 0" fill="var(--chart-3)" />
                <path d="M-23 0 L16 -2" stroke="var(--text)" />
              </g>
            ) : (
              <circle cx={420} cy={Y(s.drag.s.y) - 10} r={10} fill="var(--chart-3)" />
            )}
            {!pair && s.vac.landed !== null && (
              <text x={220} y={302} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--chart-2)">
                {fmt(s.vac.landed, 2)} s
              </text>
            )}
            {!pair && s.drag.landed !== null && (
              <text x={420} y={302} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--chart-3)">
                {fmt(s.drag.landed, 2)} s
              </text>
            )}
          </svg>
        </Bench>
        {pair && (
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <button
              className={'chip ' + (hasAir ? 'active' : '')}
              onClick={() => {
                setPlanet(0);
                setAir(true);
                reset();
              }}
            >
              {uz ? 'Havo' : 'Air'}
            </button>
            <button
              className={'chip ' + (!hasAir ? 'active' : '')}
              onClick={() => {
                setAir(false);
                reset();
              }}
            >
              {t('Vacuum')}
            </button>
            <button className={'chip ' + (slow ? 'active' : '')} onClick={() => slowDown(!slow)}>
              0.25×
            </button>
          </div>
        )}
        {pair && (
          <p className="small">
            {s.light.landed !== null && s.drag.landed !== null
              ? (uz ? 'Vaqt farqi' : 'Time gap') +
                ' ' +
                Math.abs(s.light.landed - s.drag.landed).toFixed(3) +
                ' s. ' +
                (hasAir
                  ? uz
                    ? 'Endi havoni chiqarib, qayta sinang.'
                    : 'Remove the air and repeat the drop.'
                  : uz
                    ? 'Vakuumda ikkala jism bir xil tezlanadi.'
                    : 'In a vacuum, both objects have the same acceleration.')
              : uz
                ? 'Pat massasi 0.65 g. Ikkala jism bir muhitda tushadi.'
                : 'The 0.65 g feather and ball fall in the same chamber conditions. Feather drag assumes a fixed broadside area.'}
          </p>
        )}
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button
            className="btn btn-primary"
            onClick={() => (s.vac.s.t > 0 && reset(), setRunning(true))}
            disabled={running}
          >
            <Play size={18} /> {t('Drop')}
          </button>
          <button className="btn btn-ghost" onClick={() => reset()}>
            <RotateCcw size={16} /> {t('Reset')}
          </button>
        </div>
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider
          label={t('Drop height')}
          value={h}
          min={5}
          max={100}
          step={5}
          unit="m"
          onChange={(v) => (setH(v), reset(v, u))}
        />
        <Slider
          label={t('Initial downward speed')}
          value={u}
          min={0}
          max={20}
          unit="m/s"
          onChange={(v) => (setU(v), reset(h, v))}
        />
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
        <Toggle
          label={t('Air resistance')}
          note={planet !== 0 ? t('(Earth only)') : undefined}
          checked={air}
          onChange={(v) => (setAir(v), reset())}
        />
        <Readouts
          items={
            pair
              ? [
                  { label: t(o.name), value: s.drag.s.v.toFixed(2) + ' m/s' },
                  { label: name, value: s.light.s.v.toFixed(2) + ' m/s' },
                  { label: uz ? 'Shar tezlanishi' : 'Ball acceleration', value: accDrag.toFixed(2) + ' m/s²' },
                  {
                    label: uz ? 'Pat tezlanishi' : 'Feather acceleration',
                    value:
                      (s.light.landed !== null ? 0 : g - (hasAir ? dragK(feather) * s.light.s.v ** 2 : 0)).toFixed(
                        2,
                      ) + ' m/s²',
                  },
                  {
                    label: uz ? 'Shar tushish vaqti' : 'Ball time',
                    value: s.drag.landed !== null ? s.drag.landed.toFixed(3) + ' s' : '…',
                  },
                  {
                    label: uz ? 'Pat tushish vaqti' : 'Feather time',
                    value: s.light.landed !== null ? s.light.landed.toFixed(3) + ' s' : '…',
                  },
                ]
              : [
                  { label: t('Vacuum: fall time'), value: `${fmt(ideal.time, 2)} s` },
                  {
                    label: t('Vacuum: impact speed'),
                    value: `${fmt(ideal.impactSpeed, 1)} m/s`,
                    tone: 'var(--chart-2)',
                  },
                  { label: t('Terminal velocity'), value: hasAir ? `${fmt(vTerminal, 1)} m/s` : '—' },
                  {
                    label: t('With air: impact speed'),
                    value: s.drag.landed !== null ? `${fmt(s.drag.vLand, 1)} m/s` : '…',
                    tone: 'var(--chart-3)',
                  },
                  { label: t('Speed now (with air)'), value: `${fmt(s.drag.s.v, 1)} m/s` },
                  { label: t('Acceleration now (with air)'), value: `${fmt(accDrag, 2)} m/s²` },
                ]
          }
        />
      </div>

      <div className="sim-charts">
        <div className="card card-tight">
          <Chart
            series={[
              { points: pair ? s.light.vt : s.vac.vt, label: pair ? name : t('vacuum'), color: 'var(--chart-2)' },
              {
                points: s.drag.vt,
                label: pair ? t(o.name) : hasAir ? t('with air') : t('second object'),
                color: 'var(--chart-3)',
              },
            ]}
            xLabel={t('time (s)')}
            yLabel={t('speed (m/s)')}
            xMax={tMax}
            yMax={Math.ceil(ideal.impactSpeed)}
            height={210}
            legend
          />
        </div>
        <div className="card card-tight">
          <Chart
            series={[
              { points: pair ? s.light.ht : s.vac.ht, label: pair ? name : t('vacuum'), color: 'var(--chart-2)' },
              {
                points: s.drag.ht,
                label: pair ? t(o.name) : hasAir ? t('with air') : t('second object'),
                color: 'var(--chart-3)',
              },
            ]}
            xLabel={t('time (s)')}
            yLabel={t('height (m)')}
            xMax={tMax}
            yMax={h}
            height={210}
            legend
          />
        </div>
      </div>
    </div>
  );
}
