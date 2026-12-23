import { Bench } from './Bench';
import { useEffect, useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { PLANETS, PlanetPicker, Transport, useSnapshot, type SimProps } from './shared';
import { heightAt, rampEnergies, slopeLength, speedAtBottom, stepRamp, type RampInput, type RampState } from '../physics';
import { useT } from '../i18n';

const ANGLE = 30;
const FLOOR = 30; // metres of level track drawn after the slope

export function EnergySim({ bridge }: SimProps) {
  const t = useT();
  const [mass, setMass] = useState(2);
  const [h0, setH0] = useState(5);
  const [v0, setV0] = useState(0);
  const [mu, setMu] = useState(0);
  const [planet, setPlanet] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const p: RampInput = { mass, h0, v0, mu, g: PLANETS[planet].g, angleDeg: ANGLE };
  const fresh = () => ({ st: { s: 0, v: v0, t: 0, onSlope: true, stopped: false } as RampState, ke: [] as [number, number][], pe: [] as [number, number][], th: [] as [number, number][], bottom: null as null | { v: number; ke: number; thermal: number } });
  const sim = useRef(fresh());
  const [, force] = useState(0);
  const L = slopeLength(p);

  const advance = (dt: number) => {
    const c = sim.current;
    if (c.st.stopped || c.st.s >= L + FLOOR) return setRunning(false);
    const wasOnSlope = c.st.onSlope;
    c.st = stepRamp(p, c.st, dt);
    const e = rampEnergies(p, c.st);
    if (wasOnSlope && !c.st.onSlope && !c.bottom) {
      // Measured as the block leaves the slope.
      const atBottom = rampEnergies(p, { s: L, v: speedAtBottom(p) });
      c.bottom = { v: speedAtBottom(p), ke: atBottom.kinetic, thermal: atBottom.thermal };
    }
    c.ke.push([c.st.t, e.kinetic]);
    c.pe.push([c.st.t, e.potential]);
    c.th.push([c.st.t, e.thermal]);
  };
  useAnimationFrame((dt) => {
    advance(dt * speed);
    force((n) => n + 1);
  }, running);

  const reset = () => {
    sim.current = fresh();
    setRunning(false);
    force((n) => n + 1);
  };
  // Changing any parameter starts a fresh run with the new values.
  useEffect(() => {
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mass, h0, v0, mu, planet]);

  const c = sim.current;
  const e = rampEnergies(p, c.st);
  useSnapshot(bridge, () => (c.bottom ? { height: h0, mass, mu, v0, g: p.g, speedBottom: c.bottom.v, keBottom: c.bottom.ke, thermal: c.bottom.thermal, initial: e.initial } : 'Release the block and let it reach the bottom of the slope first.'));

  // Geometry: slope from top-left down to the floor, then level track.
  const th = (ANGLE * Math.PI) / 180;
  const scale = Math.min(22, 240 / Math.max(h0, 1));
  const x0 = 40;
  const yFloor = 250;
  const slopeRun = L * Math.cos(th) * scale;
  const floorScale = (600 - x0 - slopeRun) / FLOOR;
  const pos = c.st.s < L ? [x0 + c.st.s * Math.cos(th) * scale, yFloor - heightAt(p, c.st.s) * scale] : [x0 + slopeRun + (c.st.s - L) * floorScale, yFloor];
  const bar = (v: number) => (e.initial > 0 ? (v / e.initial) * 150 : 0);
  const tEnd = Math.max(2, c.st.t);

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, gold, steel }) => {
            const k = 1 / 70,
              run = slopeRun * k,
              H = h0 * scale * k;
            box([-4 + run / 2, H / 2, 0], L * scale * k, 0.12, 1, steel, -th);
            box([(pos[0] - 320) * k, (250 - pos[1]) * k + 0.34, 0], 0.54, 0.54, 0.54, gold, c.st.s < L ? -th : 0);
          }}>
        <svg viewBox="0 0 640 290" className="viz-svg" role="img" aria-label={t('Block sliding down a ramp with energy bars')}>
          <polygon points={`${x0},${yFloor - h0 * scale} ${x0 + slopeRun},${yFloor} ${x0},${yFloor}`} fill="var(--surface-2)" stroke="var(--border-strong)" strokeWidth={2} />
          <line x1={x0} x2={620} y1={yFloor} y2={yFloor} stroke={mu > 0 ? 'var(--xp)' : 'var(--border-strong)'} strokeWidth={3} />
          <text x={x0 + 4} y={yFloor - h0 * scale - 8} fontSize="11" fill="var(--text-3)">
            h₀ = {h0} m
          </text>
          <g transform={`translate(${pos[0]} ${pos[1]}) rotate(${c.st.s < L ? ANGLE : 0})`}>
            <rect x={-13} y={-22} width={26} height={22} rx={4} fill="var(--primary)" />
          </g>
          <g transform="translate(470 190)">
            {[
              { v: e.potential, c: 'var(--chart-2)', l: 'PE' },
              { v: e.kinetic, c: 'var(--chart-3)', l: 'KE' },
              { v: e.thermal, c: 'var(--danger)', l: t('heat') },
              { v: e.kinetic + e.potential + e.thermal, c: 'var(--primary)', l: t('total') },
            ].map((b, i) => (
              <g key={b.l} transform={`translate(${i * 36} 0)`}>
                <rect x={0} y={-bar(b.v)} width={22} height={bar(b.v)} fill={b.c} rx={3} />
                <text x={11} y={15} textAnchor="middle" fontSize="11" fontWeight="700" fill={b.c}>
                  {b.l}
                </text>
              </g>
            ))}
          </g>
        </svg>
        </Bench>
        <Transport running={running} onToggle={() => setRunning(!running)} onStep={() => (advance(0.05), force((n) => n + 1))} onReset={reset} speed={speed} onSpeed={setSpeed} disabled={c.st.stopped || c.st.s >= L + FLOOR} startLabel={c.st.t > 0 ? t('Resume') : t('Release')} />
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Mass m')} value={mass} min={0.5} max={10} step={0.5} unit="kg" onChange={setMass} />
        <Slider label={t('Starting height h₀')} value={h0} min={1} max={10} step={0.5} unit="m" onChange={setH0} />
        <Slider label={t('Initial speed v₀')} value={v0} min={0} max={8} step={0.5} unit="m/s" onChange={setV0} />
        <Slider label={t('Friction coefficient μ')} value={mu} min={0} max={0.5} step={0.05} onChange={setMu} />
        <PlanetPicker value={planet} onChange={setPlanet} />
        <Readouts
          items={[
            { label: t('Height'), value: `${fmt(heightAt(p, c.st.s), 2)} m` },
            { label: t('Speed'), value: `${fmt(c.st.v, 2)} m/s` },
            { label: 'KE = ½mv²', value: `${fmt(e.kinetic, 1)} J`, tone: 'var(--chart-3)' },
            { label: 'PE = mgh', value: `${fmt(e.potential, 1)} J`, tone: 'var(--chart-2)' },
            { label: t('Dissipated as heat'), value: `${fmt(e.thermal, 1)} J`, tone: 'var(--danger)' },
            { label: t('KE + PE (mechanical)'), value: `${fmt(e.mechanical, 1)} J`, tone: 'var(--primary)' },
          ]}
        />
        <p className="small faint">{mu > 0 ? t('With friction, mechanical energy is NOT conserved: it turns into heat. Total energy still is.') : t('No friction: mechanical energy (KE + PE) stays constant.')}</p>
      </div>

      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} series={[{ points: c.pe, label: t('potential'), color: 'var(--chart-2)' }, { points: c.ke, label: t('kinetic'), color: 'var(--chart-3)' }, { points: c.th, label: t('heat'), color: 'var(--danger)' }]} xLabel={t('time (s)')} yLabel={t('energy (J)')} xMax={Math.ceil(tEnd)} yMax={Math.max(1, Math.ceil(e.initial))} height={220} legend />
        </div>
      </div>
    </div>
  );
}
