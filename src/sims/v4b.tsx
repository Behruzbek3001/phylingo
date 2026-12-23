import { Bench } from './Bench';
import { useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Readouts, fmt } from '../visuals/shared';
import { useSnapshot, type SimProps } from './shared';
import { useRun, RunButtons } from './v4a';
import { useT } from '../i18n';

const G = 9.81;
const K_COULOMB = 8.99e9;

export function Segmented<T extends string | number>({ label, options, value, onChange }: { label?: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div>
      {label && <span className="label">{label}</span>}
      <div className="segmented">
        {options.map((o) => (
          <button key={String(o.value)} className={value === o.value ? 'active' : ''} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ───────────────────────── 1. Mass–spring oscillation ─────────────────────────
export const OSC_SPRINGS = [
  { name: 'Soft spring', k: 10 },
  { name: 'Stiff spring', k: 40 },
];
export const springPeriod = (m: number, k: number) => 2 * Math.PI * Math.sqrt(m / k);

export function MassSpringSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [spring, setSpring] = useState(0);
  const [grams, setGrams] = useState(400);
  const [amp, setAmp] = useState(4);
  const [fast, setFast] = useState(false);
  const [running, setRunning] = useState(false);
  const clock = useRef(0);
  const done = useRef(false);
  const k = OSC_SPRINGS[spring].k;
  const T = springPeriod(grams / 1000, k);
  const total = 10 * T;
  useRun(running, (dt) => {
    clock.current = Math.min(total, clock.current + dt * (fast ? 4 : 1));
    if (clock.current >= total) {
      done.current = true;
      setRunning(false);
    }
  });
  const reset = () => {
    setRunning(false);
    clock.current = 0;
    done.current = false;
  };
  const change = (fn: () => void) => {
    fn();
    reset();
  };
  useSnapshot(bridge, () => (done.current ? { mass: grams, k, time10: total, period: T, periodSq: T * T, amplitude: amp } : 'Release the mass and let the timer count 10 oscillations, then record.'));
  const y = amp * Math.cos((2 * Math.PI * clock.current) / T); // cm below the rest position
  const count = Math.min(10, Math.floor(clock.current / T + 1e-9));
  const pxPerCm = 6;
  const restTop = 175;
  const massH = 12 + grams / 40;
  const top = 38;
  const massTop = restTop + y * pxPerCm;
  const coils = 12;
  const zig = Array.from({ length: coils * 2 + 1 }, (_, i) => `${i === 0 || i === coils * 2 ? 200 : i % 2 ? 188 : 212},${top + 8 + (i / (coils * 2)) * (massTop - top - 16)}`).join(' ');
  const pts = (i: number) => trials.filter((r) => r.values.k === OSC_SPRINGS[i].k).map((r) => [r.values.mass, r.values.period] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ spring }) => {
            spring(4 - (massTop - top) / 60, grams / 1500);
          }}>
        <svg viewBox="0 0 420 300" className="viz-svg" role="img" aria-label={t('A mass hanging on a spring from a clamp stand, with a marker at its rest position and a stopwatch')}>
          <rect x={40} y={284} width={200} height={10} rx={2} fill="var(--text-2)" />
          <rect x={56} y={24} width={10} height={262} fill="var(--text-3)" />
          <rect x={56} y={24} width={160} height={10} rx={2} fill="var(--text-2)" />
          <polyline points={zig} fill="none" stroke="var(--chart-2)" strokeWidth={2.5} strokeLinejoin="round" />
          <line x1={200} y1={massTop - 8} x2={200} y2={massTop} stroke="var(--text)" strokeWidth={2} />
          {Array.from({ length: Math.max(1, Math.round(grams / 100)) }, (_, i) => (
            <rect key={i} x={178} y={massTop + (i * massH) / Math.max(1, Math.round(grams / 100))} width={44} height={massH / Math.max(1, Math.round(grams / 100)) - 1} rx={2} fill="var(--text-3)" stroke="var(--text)" strokeWidth={0.8} />
          ))}
          {/* Fiducial marker at the rest position of the middle of the mass: count each pass in one direction. */}
          <rect x={300} y={60} width={8} height={226} fill="var(--text-3)" />
          <line x1={234} y1={restTop + massH / 2} x2={300} y2={restTop + massH / 2} stroke="var(--danger)" strokeWidth={2} />
          <text x={312} y={restTop + massH / 2 + 4} fontSize="10" fill="var(--text-2)">
            {t('marker')}
          </text>
          <rect x={300} y={6} width={112} height={44} rx={6} fill="#0f172a" />
          <text x={356} y={26} textAnchor="middle" fontSize="16" fontFamily="var(--font-mono, monospace)" fill="#5eead4">
            {clock.current.toFixed(2)} s
          </text>
          <text x={356} y={42} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {t('{n} of 10 oscillations', { n: count })}
          </text>
        </svg>
        </Bench>
        <RunButtons
          running={running}
          onRun={() => {
            reset();
            setRunning(true);
          }}
          onReset={reset}
          runLabel={t('Release and time 10 oscillations')}
        />
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Segmented options={OSC_SPRINGS.map((s, i) => ({ value: i, label: `${t(s.name)} (k = ${s.k} N/m)` }))} value={spring} onChange={(v) => change(() => setSpring(v))} />
        <Slider label={t('Mass m')} value={grams} min={100} max={1000} step={50} unit="g" onChange={(v) => change(() => setGrams(v))} />
        <Slider label={t('Amplitude (how far you pull it down)')} value={amp} min={2} max={8} step={1} unit="cm" onChange={(v) => change(() => setAmp(v))} />
        <Segmented
          label={t('Playback speed')}
          options={[
            { value: 0, label: '×1' },
            { value: 1, label: '×4' },
          ]}
          value={fast ? 1 : 0}
          onChange={(v) => setFast(v === 1)}
        />
        <Readouts
          items={[
            { label: t('Time for 10 oscillations'), value: done.current ? `${fmt(total, 3)} s` : '—', tone: 'var(--primary)' },
            { label: t('Period T = time ÷ 10'), value: done.current ? `${fmt(T, 3)} s` : '—', tone: 'var(--chart-2)' },
          ]}
        />
        <p className="small faint">{t('Model: a light spring that obeys Hooke’s law, with no air resistance or friction. Timing ten oscillations and dividing by ten reduces the effect of reaction time. The stopwatch shows the time in the experiment, not the playback time.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('mass (g)')} yLabel={t('period (s)')} xMax={1000} yMax={2.2} series={OSC_SPRINGS.map((s, i) => ({ points: pts(i), label: `${t(s.name)} (k = ${s.k} N/m)`, dots: true, color: `var(--chart-${i + 1})` }))} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 2. Wave properties (ripple tank) ─────────────────────────
/** In this model the wave speed depends only on the depth of the water. */
export const RIPPLE_DEPTHS = [
  { depth: 5, v: 0.2 },
  { depth: 15, v: 0.3 },
];

export function RippleTankSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [f, setF] = useState(5);
  const [di, setDi] = useState(0);
  const [amp, setAmp] = useState(2);
  const [frozen, setFrozen] = useState(false);
  const clock = useRef(0);
  useRun(!frozen, (dt) => {
    clock.current += dt;
  });
  const { depth, v } = RIPPLE_DEPTHS[di];
  const lambda = (v / f) * 100; // cm
  const px = 12; // px per cm
  const x0 = 70;
  const x1 = 590;
  const tankCm = (x1 - x0) / px;
  const nWaves = [5, 4, 3, 2, 1].find((n) => n * lambda <= tankCm - 6) ?? 1;
  const shift = ((v * 100 * clock.current) % lambda) * px; // crests move right
  const crests: number[] = [];
  for (let x = x0 + shift - 2 * lambda * px; x < x1; x += lambda * px) if (x >= 54) crests.push(x);
  const firstCrest = crests.find((x) => x >= x0 + 6) ?? crests[0];
  const span = nWaves * lambda;
  useSnapshot(bridge, () => (frozen ? { frequency: f, depth, waves: nWaves, span, wavelength: lambda, speed: (f * lambda) / 100 } : 'Freeze the waves with the strobe before you measure, then record.'));
  const change = (fn: () => void) => {
    fn();
    setFrozen(false);
  };
  const dip = Math.sin(2 * Math.PI * f * clock.current) * 2;
  const pts = (i: number) => trials.filter((r) => r.values.depth === RIPPLE_DEPTHS[i].depth).map((r) => [r.values.frequency, r.values.wavelength] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, rod, teal, blue }) => {
            box([0, 0.48, 0], 8, 0.96, 3.6, blue, 0, 0.24);
            for (let i = 0; i <= 110; i++) {
              const x = i / 110,
                y = 1.24 + amp * 0.08 * Math.sin(2 * Math.PI * ((x * tankCm) / lambda - f * clock.current));
              rod([8 * x - 4, y, -1.8], [8 * x - 4, y, 1.8], 0.038, teal);
            }
          }}>
        <svg viewBox="0 0 620 250" className="viz-svg" role="img" aria-label={t('A ripple tank seen from above, with straight waves made by a vibrating bar and a ruler underneath')}>
          <rect x={30} y={30} width={570} height={150} rx={6} fill="#bfdbfe" stroke="var(--text-2)" strokeWidth={2} />
          <rect x={42 + dip} y={38} width={8} height={134} rx={2} fill="var(--text-2)" />
          <text x={46} y={196} textAnchor="middle" fontSize="10" fill="var(--text-2)">
            {t('vibrating bar')}
          </text>
          {crests.map((x, i) => (
            <g key={i}>
              <line x1={x} y1={36} x2={x} y2={174} stroke="#ffffff" strokeWidth={2 + amp} opacity={0.95} />
              {x + (lambda * px) / 2 < x1 && <line x1={x + (lambda * px) / 2} y1={36} x2={x + (lambda * px) / 2} y2={174} stroke="#1d4ed8" strokeWidth={1 + amp / 2} opacity={0.55} />}
            </g>
          ))}
          {frozen && firstCrest !== undefined && (
            <g>
              <line x1={firstCrest} y1={44} x2={firstCrest + span * px} y2={44} stroke="var(--danger)" strokeWidth={2} />
              <line x1={firstCrest} y1={38} x2={firstCrest} y2={50} stroke="var(--danger)" strokeWidth={2} />
              <line x1={firstCrest + span * px} y1={38} x2={firstCrest + span * px} y2={50} stroke="var(--danger)" strokeWidth={2} />
              <rect x={firstCrest + (span * px) / 2 - 62} y={52} width={124} height={20} rx={4} fill="var(--surface)" opacity={0.92} />
              <text x={firstCrest + (span * px) / 2} y={66} textAnchor="middle" fontSize="12" fontWeight={700} fill="var(--danger)">
                {nWaves}λ = {fmt(span, 3)} cm
              </text>
            </g>
          )}
          {/* Ruler, zero at the left wall of the measuring area. */}
          <rect x={x0} y={204} width={x1 - x0} height={28} fill="#fef3c7" stroke="var(--text-3)" />
          {Array.from({ length: Math.floor(tankCm) + 1 }, (_, i) => (
            <g key={i}>
              <line x1={x0 + i * px} y1={204} x2={x0 + i * px} y2={204 + (i % 5 === 0 ? 12 : 6)} stroke="var(--text-2)" strokeWidth={0.8} />
              {i % 5 === 0 && (
                <text x={x0 + i * px} y={228} textAnchor="middle" fontSize="9" fill="var(--text-2)">
                  {i}
                </text>
              )}
            </g>
          ))}
          <text x={x1 + 6} y={228} fontSize="9" fill="var(--text-2)">
            cm
          </text>
          {frozen && (
            <text x={590} y={22} textAnchor="end" fontSize="12" fontWeight={700} fill="var(--primary)">
              {t('Strobe on: waves frozen')}
            </text>
          )}
        </svg>
        </Bench>
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => setFrozen((x) => !x)}>
            {frozen ? t('Let the waves move') : t('Freeze with the strobe')}
          </button>
        </div>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Frequency of the vibrating bar f')} value={f} min={2} max={12} step={1} unit="Hz" onChange={(x) => change(() => setF(x))} />
        <Segmented label={t('Water depth')} options={RIPPLE_DEPTHS.map((d, i) => ({ value: i, label: `${d.depth} mm` }))} value={di} onChange={(x) => change(() => setDi(x))} />
        <Slider label={t('Amplitude')} value={amp} min={1} max={4} step={1} unit="" onChange={setAmp} />
        <Readouts
          items={[
            { label: t('Measured across'), value: t('{n} waves', { n: nWaves }), tone: 'var(--text-2)' },
            { label: t('Wavelength λ'), value: frozen ? `${fmt(lambda, 3)} cm` : '—', tone: 'var(--danger)' },
            { label: 'v = f λ', value: frozen ? `${fmt((f * lambda) / 100, 3)} m/s` : '—', tone: 'var(--primary)' },
          ]}
        />
        <p className="small faint">{t('Model: in this tank the wave speed depends only on the depth of the water (0.20 m/s at 5 mm, 0.30 m/s at 15 mm). The strobe flashes at the wave frequency, so the pattern looks still and you can measure it with the ruler.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('frequency (Hz)')} yLabel={t('wavelength (cm)')} xMax={12} yMax={16} series={RIPPLE_DEPTHS.map((d, i) => ({ points: pts(i), label: t('depth {d} mm', { d: d.depth }), dots: true, color: `var(--chart-${i + 1})` }))} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 3. Series and parallel circuits ─────────────────────────
export const CIRCUIT_EMF = 6;
export const CIRCUIT_R = 10;
export function circuitValues(parallel: boolean, n: number, V = CIRCUIT_EMF, R = CIRCUIT_R) {
  const rTotal = parallel ? R / n : R * n;
  const current = V / rTotal;
  return { rTotal, current, vEach: parallel ? V : V / n, iEach: parallel ? V / R : current };
}

function Resistor({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <rect x={x - 22} y={y - 8} width={44} height={16} rx={2} fill="var(--surface)" stroke="var(--text)" strokeWidth={2} />
      {label && (
        <text x={x} y={y + 22} textAnchor="middle" fontSize="10" fill="var(--text-2)">
          {label}
        </text>
      )}
    </g>
  );
}

function Meter({ x, y, letter, reading, color, side }: { x: number; y: number; letter: string; reading: string; color: string; side?: boolean }) {
  // The voltmeter's leads leave from its sides, so its display sits above it.
  const bx = x - 32;
  const by = side ? y - 40 : y + 19;
  return (
    <g>
      <circle cx={x} cy={y} r={15} fill="var(--surface)" stroke="var(--text)" strokeWidth={2} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight={700} fill="var(--text)">
        {letter}
      </text>
      <rect x={bx} y={by} width={64} height={18} rx={4} fill="#0f172a" />
      <text x={bx + 32} y={by + 13} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono, monospace)" fill={color}>
        {reading}
      </text>
    </g>
  );
}

export function CircuitsSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [parallel, setParallel] = useState(false);
  const [n, setN] = useState(2);
  const { rTotal, current, vEach, iEach } = circuitValues(parallel, n);
  useSnapshot(bridge, () => ({ arrangement: parallel ? 1 : 0, n, rTotal, current, vEach }));
  const top = 90;
  const bottom = 270;
  const left = 50;
  const right = 480;
  const series = Array.from({ length: n }, (_, i) => 170 + ((i + 0.5) * 280) / n);
  const branchY = (i: number) => top + i * 44;
  const pts = (p: number) => trials.filter((r) => r.values.arrangement === p).map((r) => [r.values.n, r.values.current] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          animate
          draw={({ circuit }, seconds) => {
            circuit(n, parallel, false, 0, current * seconds);
          }}>
        <svg viewBox="0 0 530 330" className="viz-svg" role="img" aria-label={t('A battery, an ammeter and identical resistors connected in series or in parallel, with a voltmeter across one resistor')}>
          {/* Battery on the left wire */}
          <line x1={left} y1={top} x2={left} y2={172} stroke="var(--text)" strokeWidth={2} />
          <line x1={left} y1={188} x2={left} y2={bottom} stroke="var(--text)" strokeWidth={2} />
          <line x1={left - 18} y1={172} x2={left + 18} y2={172} stroke="var(--text)" strokeWidth={3} />
          <line x1={left - 9} y1={188} x2={left + 9} y2={188} stroke="var(--text)" strokeWidth={5} />
          <text x={left + 24} y={176} fontSize="11" fontWeight={700} fill="var(--danger)">
            +
          </text>
          <text x={left + 24} y={200} fontSize="11" fill="var(--text-2)">
            {fmt(CIRCUIT_EMF, 2)} V
          </text>
          {/* Bottom wire with the ammeter, right wire */}
          <line x1={left} y1={bottom} x2={150} y2={bottom} stroke="var(--text)" strokeWidth={2} />
          <line x1={180} y1={bottom} x2={right} y2={bottom} stroke="var(--text)" strokeWidth={2} />
          <line x1={right} y1={top} x2={right} y2={bottom} stroke="var(--text)" strokeWidth={2} />
          <Meter x={165} y={bottom} letter="A" reading={`${fmt(current, 3)} A`} color="#5eead4" />
          {!parallel ? (
            <g>
              <line x1={left} y1={top} x2={right} y2={top} stroke="var(--text)" strokeWidth={2} />
              {series.map((x, i) => (
                <Resistor key={i} x={x} y={top} label={`${CIRCUIT_R} Ω`} />
              ))}
              {/* Voltmeter across the first resistor */}
              <path d={`M${series[0] - 30} ${top} V${top - 50} H${series[0] - 15} M${series[0] + 15} ${top - 50} H${series[0] + 30} V${top}`} fill="none" stroke="var(--chart-2)" strokeWidth={1.5} strokeDasharray="4 3" />
              <Meter x={series[0]} y={top - 50} letter="V" reading={`${fmt(vEach, 3)} V`} color="#93c5fd" side />
            </g>
          ) : (
            <g>
              <line x1={left} y1={top} x2={200} y2={top} stroke="var(--text)" strokeWidth={2} />
              <line x1={420} y1={top} x2={right} y2={top} stroke="var(--text)" strokeWidth={2} />
              <line x1={200} y1={top} x2={200} y2={branchY(n - 1)} stroke="var(--text)" strokeWidth={2} />
              <line x1={420} y1={top} x2={420} y2={branchY(n - 1)} stroke="var(--text)" strokeWidth={2} />
              {Array.from({ length: n }, (_, i) => (
                <g key={i}>
                  <line x1={200} y1={branchY(i)} x2={420} y2={branchY(i)} stroke="var(--text)" strokeWidth={2} />
                  <Resistor x={310} y={branchY(i)} label={`${CIRCUIT_R} Ω`} />
                  <text x={414} y={branchY(i) - 5} textAnchor="end" fontSize="10" fontWeight={700} fill="var(--chart-1)">
                    {fmt(iEach, 2)} A
                  </text>
                </g>
              ))}
              <path d={`M280 ${top} V${top - 50} H295 M325 ${top - 50} H340 V${top}`} fill="none" stroke="var(--chart-2)" strokeWidth={1.5} strokeDasharray="4 3" />
              <Meter x={310} y={top - 50} letter="V" reading={`${fmt(vEach, 3)} V`} color="#93c5fd" side />
            </g>
          )}
        </svg>
        </Bench>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Segmented
          label={t('Arrangement')}
          options={[
            { value: 0, label: t('Series') },
            { value: 1, label: t('Parallel') },
          ]}
          value={parallel ? 1 : 0}
          onChange={(v) => setParallel(v === 1)}
        />
        <Slider label={t('Number of identical resistors')} value={n} min={1} max={4} step={1} unit="" onChange={setN} />
        <Readouts
          items={[
            { label: t('Total resistance'), value: `${fmt(rTotal, 3)} Ω`, tone: 'var(--text-2)' },
            { label: t('Ammeter: current from the battery'), value: `${fmt(current, 3)} A`, tone: 'var(--primary)' },
            { label: t('Voltmeter: voltage across one resistor'), value: `${fmt(vEach, 3)} V`, tone: 'var(--chart-2)' },
            { label: t('Current through one resistor'), value: `${fmt(iEach, 3)} A`, tone: 'var(--chart-1)' },
          ]}
        />
        <p className="small faint">{t('Model: an ideal 6.0 V battery with no internal resistance, identical 10 Ω resistors, and meters that do not disturb the circuit.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart
            width={900}
            height={220}
            xLabel={t('number of resistors')}
            yLabel={t('current from the battery (A)')}
            xMax={4}
            yMax={2.6}
            series={[
              { points: pts(0), label: t('Series'), dots: true, color: 'var(--chart-1)' },
              { points: pts(1), label: t('Parallel'), dots: true, color: 'var(--chart-2)' },
            ]}
            legend
          />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 4. Electric charges and forces ─────────────────────────
/** Force between two point charges in newtons (q in coulombs, r in metres). Positive means repulsion. */
export const coulombForce = (q1: number, q2: number, r: number) => (K_COULOMB * q1 * q2) / (r * r);

export function ChargesSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [q1, setQ1] = useState(30);
  const [q2, setQ2] = useState(30);
  const [unlike, setUnlike] = useState(false);
  const [r, setR] = useState(10);
  const q2s = unlike ? -q2 : q2;
  const F = coulombForce(q1 * 1e-9, q2s * 1e-9, r / 100); // N, + repel
  const mN = Math.abs(F) * 1000;
  useSnapshot(bridge, () => ({ q1, q2: q2s, distance: r, force: mN, fr2: mN * r * r }));
  const px = 14;
  const ax = 110;
  const bx = ax + r * px;
  const cy = 110;
  const arrow = Math.max(8, Math.min(70, 22 + 16 * Math.log10(mN / 0.01)));
  const dirA = F > 0 ? -1 : 1; // force on A: repulsion pushes A left
  const Sphere = ({ x, q }: { x: number; q: number }) => (
    <g>
      <line x1={x} y1={cy + 14} x2={x} y2={196} stroke="#a8a29e" strokeWidth={4} />
      <circle cx={x} cy={cy} r={14} fill={q > 0 ? '#fca5a5' : '#93c5fd'} stroke="var(--text)" strokeWidth={1.5} />
      <text x={x} y={cy + 5} textAnchor="middle" fontSize="15" fontWeight={700} fill="var(--text)">
        {q > 0 ? '+' : '−'}
      </text>
      <text x={x} y={cy - 22} textAnchor="middle" fontSize="10" fill="var(--text-2)">
        {q > 0 ? '+' : '−'}
        {Math.abs(q)} nC
      </text>
    </g>
  );
  const pts = trials.map((x) => [x.values.distance, x.values.force] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ pair }) => {
            pair(r * 0.12, unlike, Math.min(1.35, mN * 0.35));
          }}>
        <svg viewBox="0 0 560 250" className="viz-svg" role="img" aria-label={t('Two charged spheres on insulating stands; one stands on a force sensor')}>
          {/* Force sensor under sphere A */}
          <rect x={ax - 34} y={196} width={68} height={22} rx={4} fill="var(--text-2)" />
          <rect x={ax - 28} y={200} width={56} height={14} rx={2} fill="#0f172a" />
          <text x={ax} y={211} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono, monospace)" fill="#5eead4">
            {fmt(mN, 3)} mN
          </text>
          <rect x={bx - 20} y={196} width={40} height={10} rx={2} fill="var(--text-3)" />
          <Sphere x={ax} q={q1} />
          <Sphere x={bx} q={q2s} />
          {/* Force arrows (lengths not to scale) */}
          <line x1={ax + dirA * 16} y1={cy} x2={ax + dirA * (16 + arrow)} y2={cy} stroke="var(--danger)" strokeWidth={3} markerEnd="url(#chg-head)" />
          <line x1={bx - dirA * 16} y1={cy} x2={bx - dirA * (16 + arrow)} y2={cy} stroke="var(--danger)" strokeWidth={3} markerEnd="url(#chg-head)" />
          <defs>
            <marker id="chg-head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 Z" fill="var(--danger)" />
            </marker>
          </defs>
          {/* Bench ruler measured from the centre of sphere A */}
          <rect x={ax} y={226} width={30 * px + 10} height={18} fill="#fef3c7" stroke="var(--text-3)" />
          {Array.from({ length: 31 }, (_, i) => (
            <g key={i}>
              <line x1={ax + i * px} y1={226} x2={ax + i * px} y2={226 + (i % 5 === 0 ? 9 : 5)} stroke="var(--text-2)" strokeWidth={0.8} />
              {i % 5 === 0 && (
                <text x={ax + i * px} y={242} textAnchor="middle" fontSize="8" fill="var(--text-2)">
                  {i}
                </text>
              )}
            </g>
          ))}
          <text x={ax + 30 * px + 14} y={242} fontSize="8" fill="var(--text-2)">
            cm
          </text>
          <text x={540} y={28} textAnchor="end" fontSize="13" fontWeight={700} fill={F > 0 ? 'var(--danger)' : 'var(--chart-2)'}>
            {F > 0 ? t('Repel') : t('Attract')}
          </text>
        </svg>
        </Bench>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Charge on sphere A q₁')} value={q1} min={10} max={50} step={5} unit="nC" onChange={setQ1} />
        <Slider label={t('Size of the charge on sphere B q₂')} value={q2} min={10} max={50} step={5} unit="nC" onChange={setQ2} />
        <Segmented
          options={[
            { value: 0, label: t('Like charges') },
            { value: 1, label: t('Unlike charges') },
          ]}
          value={unlike ? 1 : 0}
          onChange={(v) => setUnlike(v === 1)}
        />
        <Slider label={t('Distance between the centres r')} value={r} min={4} max={30} step={1} unit="cm" onChange={setR} />
        <Readouts
          items={[
            { label: t('Force sensor reading F'), value: `${fmt(mN, 3)} mN`, tone: 'var(--danger)' },
            { label: 'F × r²', value: `${fmt(mN * r * r, 3)} mN·cm²`, tone: 'var(--primary)' },
          ]}
        />
        <p className="small faint">{t('Model: small spheres that behave like point charges, in air, with no charge leaking away. The arrows show the direction of the forces; their lengths are not to scale.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('distance between the centres (cm)')} yLabel={t('force (mN)')} xMax={30} yMax={+(Math.max(1, ...pts.map((p) => p[1])) * 1.15).toFixed(2)} series={[{ points: pts, label: t('your recorded trials'), dots: true }]} marker={{ x: r, y: mN }} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 5. Magnetic force on a wire (current balance) ─────────────────────────
export const MAGNET_B = 0.1; // tesla in the gap
/** Balance reading change in grams, to the balance’s 0.01 g resolution. Positive when the magnet is pushed down. */
export const balanceReading = (I: number, Lcm: number, reversed: boolean) => (reversed ? -1 : 1) * Math.round(((MAGNET_B * I * (Lcm / 100)) / G) * 1000 * 100) / 100;

export function WireForceSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [I, setI] = useState(2);
  const [magnets, setMagnets] = useState(2);
  const [reversed, setReversed] = useState(false);
  const L = magnets * 2; // cm of wire in the field
  const reading = balanceReading(I, L, reversed);
  const force = Math.abs(reading) * G; // mN, from the balance reading
  useSnapshot(bridge, () => ({ current: I, length: L, reading, force }));
  const up = !reversed; // force on the wire
  const arrowLen = Math.min(60, 8 + force * 1.8);
  const pts = (l: number) => trials.filter((r) => r.values.length === l).map((r) => [r.values.current, r.values.force] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, rod, arrow, teal, gold, blue, red }) => {
            for (const z of [-1, 1]) box([0, 1.9, z], magnets * 0.94, 1.7, 0.58, z < 0 ? blue : red);
            rod([-3, 1.9, 0], [3, 1.9, 0], 0.08, gold);
            arrow([0, 1.9, 0], [0, 1.9 + (up ? 1 : -1) * I * magnets * 0.11, 0], teal);
          }}>
        <svg viewBox="0 0 520 300" className="viz-svg" role="img" aria-label={t('A straight wire held between the poles of a magnet that stands on a digital balance')}>
          {/* Digital balance */}
          <rect x={150} y={232} width={220} height={44} rx={8} fill="var(--text-3)" />
          <rect x={170} y={224} width={180} height={10} rx={3} fill="var(--text-2)" />
          <rect x={200} y={244} width={120} height={24} rx={4} fill="#0f172a" />
          <text x={260} y={262} textAnchor="middle" fontSize="15" fontFamily="var(--font-mono, monospace)" fill="#5eead4">
            {reading >= 0 ? ' ' : '−'}
            {Math.abs(reading).toFixed(2)} g
          </text>
          {/* Magnet yoke with pole pieces */}
          <rect x={190} y={150} width={140} height={74} rx={4} fill="#64748b" />
          <rect x={202} y={150} width={116} height={30} fill="var(--surface)" />
          {Array.from({ length: magnets }, (_, i) => {
            const w = 116 / 3;
            const x = 260 - (magnets * w) / 2 + i * w;
            return <rect key={i} x={x + 2} y={156} width={w - 4} height={20} rx={2} fill="#dc2626" opacity={0.85} />;
          })}
          <text x={260} y={204} textAnchor="middle" fontSize="10" fontWeight={700} fill="#fff">
            {t('{n} magnet pairs', { n: magnets })} · B = {MAGNET_B} T
          </text>
          {/* Wire across the gap, held by clamps */}
          <rect x={40} y={110} width={10} height={166} fill="var(--text-3)" />
          <rect x={470} y={110} width={10} height={166} fill="var(--text-3)" />
          <line x1={45} y1={166} x2={475} y2={166} stroke="#b45309" strokeWidth={4} />
          <text x={reversed ? 90 : 430} y={156} textAnchor="middle" fontSize="16" fill="var(--chart-3)">
            {reversed ? '←' : '→'}
          </text>
          <text x={reversed ? 90 : 430} y={190} textAnchor="middle" fontSize="10" fill="var(--text-2)">
            I = {fmt(I, 2)} A
          </text>
          {I > 0 && (
            <g>
              <line x1={260} y1={166} x2={260} y2={up ? 166 - arrowLen - 10 : 166 + arrowLen * 0.6 + 10} stroke="var(--danger)" strokeWidth={3} markerEnd="url(#wf-head)" />
              <text x={268} y={up ? 120 : 150} fontSize="11" fontWeight={700} fill="var(--danger)">
                {t('force on wire')}
              </text>
            </g>
          )}
          <defs>
            <marker id="wf-head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 Z" fill="var(--danger)" />
            </marker>
          </defs>
          {/* Power supply */}
          <rect x={20} y={20} width={110} height={44} rx={6} fill="var(--text-2)" />
          <rect x={30} y={28} width={58} height={20} rx={3} fill="#0f172a" />
          <text x={59} y={43} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono, monospace)" fill="#fbbf24">
            {I.toFixed(1)} A
          </text>
          <circle cx={108} cy={36} r={6} fill="#dc2626" />
          <circle cx={108} cy={54} r={6} fill="#111827" />
          <path d="M45 110 V64 M475 110 V80 H130 V54" fill="none" stroke="var(--text-3)" strokeWidth={1.5} strokeDasharray="3 3" />
        </svg>
        </Bench>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Current I')} value={I} min={0} max={5} step={0.5} unit="A" onChange={setI} />
        <Slider label={t('Magnet pairs (2 cm of wire each)')} value={magnets} min={1} max={3} step={1} unit="" onChange={setMagnets} />
        <Segmented
          label={t('Current direction')}
          options={[
            { value: 0, label: t('Left to right') },
            { value: 1, label: t('Right to left') },
          ]}
          value={reversed ? 1 : 0}
          onChange={(v) => setReversed(v === 1)}
        />
        <Readouts
          items={[
            { label: t('Wire length in the field L'), value: `${L} cm`, tone: 'var(--text-2)' },
            { label: t('Change in balance reading'), value: `${reading.toFixed(2)} g`, tone: 'var(--primary)' },
            { label: t('Force F = Δm × g'), value: `${fmt(force, 3)} mN`, tone: 'var(--danger)' },
          ]}
        />
        <p className="small faint">{t('The balance was zeroed with no current. When the wire is pushed up, the magnet is pushed down by the same amount (Newton’s third law), so the reading rises. Model: a uniform field of 0.10 T in the gap and none outside it; the balance reads to 0.01 g.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('current (A)')} yLabel={t('force on the wire (mN)')} xMax={5} yMax={35} series={[2, 4, 6].map((l, i) => ({ points: pts(l), label: `L = ${l} cm`, dots: true, color: `var(--chart-${i + 1})` }))} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 6. Reflection ─────────────────────────
export function ReflectionSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [i, setI] = useState(30);
  const [rough, setRough] = useState(false);
  useSnapshot(bridge, () => (rough ? 'A rough surface scatters light in many directions, so there is no single reflected ray to measure. Switch back to the mirror.' : { incidence: i, reflection: i, between: 2 * i }));
  const P = { x: 270, y: 250 };
  const R = 170;
  const rad = (i * Math.PI) / 180;
  const src = { x: P.x - 192 * Math.sin(rad), y: P.y - 192 * Math.cos(rad) };
  const out = { x: P.x + 200 * Math.sin(rad), y: P.y - 200 * Math.cos(rad) };
  const arc = (a0: number, a1: number, rr: number) => {
    const p = (a: number) => `${P.x + rr * Math.sin((a * Math.PI) / 180)} ${P.y - rr * Math.cos((a * Math.PI) / 180)}`;
    return `M${p(a0)} A${rr} ${rr} 0 0 ${a1 > a0 ? 1 : 0} ${p(a1)}`;
  };
  const scatter = [-62, -35, -12, 8, 27, 49, 70];
  const pts = trials.map((x) => [x.values.incidence, x.values.reflection] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, rod, arrow, teal, gold, steel }) => {
            box([0, 0.32, 0], 7, 0.25, 2.3, steel);
            rod([0, 0.45, 0], [0, 3.8, 0], 0.015);
            arrow([-3 * Math.sin(rad), 0.45 + 3 * Math.cos(rad), 0], [0, 0.45, 0], gold);
            for (let j = rough ? -3 : 0; j <= (rough ? 3 : 0); j++) {
              const a = Math.min(1.56, rad + j * 0.11);
              arrow([0, 0.45, 0], [3 * Math.sin(a), 0.45 + 3 * Math.cos(a), j * 0.22], teal);
            }
          }}>
        <svg viewBox="0 0 540 290" className="viz-svg" role="img" aria-label={t('A ray box shining a ray onto a plane mirror placed on a protractor')}>
          {/* Protractor */}
          <path d={`M${P.x - R} ${P.y} A${R} ${R} 0 0 1 ${P.x + R} ${P.y}`} fill="var(--surface-2)" stroke="var(--text-3)" />
          {Array.from({ length: 19 }, (_, k) => {
            const a = -90 + k * 10;
            const s = Math.sin((a * Math.PI) / 180);
            const c = Math.cos((a * Math.PI) / 180);
            return (
              <g key={k}>
                <line x1={P.x + R * s} y1={P.y - R * c} x2={P.x + (R - 8) * s} y2={P.y - (R - 8) * c} stroke="var(--text-3)" />
                {a % 30 === 0 && a !== 0 && Math.abs(a) < 90 && (
                  <text x={P.x + (R - 20) * s} y={P.y - (R - 20) * c + 4} textAnchor="middle" fontSize="9" fill="var(--text-2)">
                    {Math.abs(a)}
                  </text>
                )}
              </g>
            );
          })}
          {/* Normal */}
          <line x1={P.x} y1={P.y} x2={P.x} y2={P.y - R - 4} stroke="var(--text-2)" strokeDasharray="5 4" />
          <text x={P.x + 6} y={P.y - R - 10} fontSize="10" fill="var(--text-2)">
            {t('normal')}
          </text>
          {/* Mirror or rough paper */}
          {rough ? (
            <path d={`M60 ${P.y} ${Array.from({ length: 40 }, (_, k) => `L${60 + k * 10 + 5} ${P.y + (k % 2 ? 3 : -2)}`).join(' ')} L470 ${P.y}`} fill="none" stroke="var(--text-2)" strokeWidth={3} />
          ) : (
            <g>
              <rect x={60} y={P.y} width={420} height={8} fill="#cbd5e1" stroke="var(--text-2)" />
              {Array.from({ length: 28 }, (_, k) => (
                <line key={k} x1={66 + k * 15} y1={P.y + 8} x2={76 + k * 15} y2={P.y + 16} stroke="var(--text-3)" />
              ))}
            </g>
          )}
          {/* Ray box */}
          <g transform={`translate(${src.x} ${src.y}) rotate(${(Math.atan2(P.y - src.y, P.x - src.x) * 180) / Math.PI})`}>
            <rect x={-46} y={-13} width={46} height={26} rx={4} fill="var(--text-2)" />
            <rect x={-4} y={-3} width={4} height={6} fill="#fde68a" />
          </g>
          <line x1={src.x} y1={src.y} x2={P.x} y2={P.y} stroke="#f59e0b" strokeWidth={3} />
          {!rough ? (
            <g>
              <line x1={P.x} y1={P.y} x2={out.x} y2={out.y} stroke="#f59e0b" strokeWidth={3} />
              {i > 0 && (
                <g>
                  <path d={arc(-i, 0, 52)} fill="none" stroke="var(--chart-2)" strokeWidth={2} />
                  <path d={arc(0, i, 66)} fill="none" stroke="var(--danger)" strokeWidth={2} />
                  <text x={P.x - 52 * Math.sin(rad / 2) - 6} y={P.y - 52 * Math.cos(rad / 2) - 4} textAnchor="end" fontSize="11" fontWeight={700} fill="var(--chart-2)">
                    i = {i}°
                  </text>
                  <text x={P.x + 66 * Math.sin(rad / 2) + 6} y={P.y - 66 * Math.cos(rad / 2) - 4} fontSize="11" fontWeight={700} fill="var(--danger)">
                    r = {i}°
                  </text>
                </g>
              )}
            </g>
          ) : (
            scatter.map((a, k) => <line key={k} x1={P.x} y1={P.y} x2={P.x + 90 * Math.sin((a * Math.PI) / 180)} y2={P.y - 90 * Math.cos((a * Math.PI) / 180)} stroke="#f59e0b" strokeWidth={1.5} opacity={0.6} />)
          )}
          <text x={520} y={24} textAnchor="end" fontSize="12" fontWeight={700} fill={rough ? 'var(--danger)' : 'var(--text-2)'}>
            {rough ? t('Diffuse reflection: light scattered') : t('Plane mirror')}
          </text>
        </svg>
        </Bench>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Angle of incidence i')} value={i} min={0} max={80} step={1} unit="°" onChange={setI} />
        <Segmented
          label={t('Surface')}
          options={[
            { value: 0, label: t('Plane mirror') },
            { value: 1, label: t('Rough paper') },
          ]}
          value={rough ? 1 : 0}
          onChange={(v) => setRough(v === 1)}
        />
        <Readouts
          items={[
            { label: t('Angle of reflection r (from the protractor)'), value: rough ? '—' : `${i}°`, tone: 'var(--danger)' },
            { label: t('Angle between the two rays'), value: rough ? '—' : `${2 * i}°`, tone: 'var(--primary)' },
          ]}
        />
        <p className="small faint">{t('Angles are measured from the normal, the dashed line at 90° to the mirror, not from the mirror itself. You read the protractor to the nearest degree.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('angle of incidence (°)')} yLabel={t('angle of reflection (°)')} xMax={90} yMax={90} series={[{ points: pts, label: t('your recorded trials'), dots: true }]} marker={rough ? undefined : { x: i, y: i }} legend />
        </div>
      </div>
    </div>
  );
}
