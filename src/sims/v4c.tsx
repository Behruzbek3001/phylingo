import { Bench } from './Bench';
import { useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Readouts, fmt } from '../visuals/shared';
import { useSnapshot, type SimProps } from './shared';
import { useRun, RunButtons } from './v4a';
import { Segmented } from './v4b';
import { useT } from '../i18n';

const G = 9.81;

// ───────────────────────── 1. Liquid pressure and depth ─────────────────────────
export const LIQUIDS = [
  { name: 'Water', rho: 1000, color: '#93c5fd' },
  { name: 'Cooking oil', rho: 920, color: '#fde68a' },
  { name: 'Salt water', rho: 1200, color: '#a5f3fc' },
];
/** Height difference in a water manometer (cm), read to the nearest millimetre. */
export const manometerHeight = (rho: number, depthCm: number) => Math.round((rho / 1000) * depthCm * 10) / 10;

export function PressureSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [li, setLi] = useState(0);
  const [h, setH] = useState(20);
  const [facing, setFacing] = useState(0);
  const liq = LIQUIDS[li];
  const dh = manometerHeight(liq.rho, h);
  const p = 1000 * G * (dh / 100); // Pa, from the manometer reading
  useSnapshot(bridge, () => ({ depth: h, density: liq.rho, dh, pressure: p }));
  const surf = 60;
  const pxCm = 6;
  const probeY = surf + h * pxCm;
  const rest = 172;
  const mPx = 4; // manometer px per cm
  const left = rest + (dh / 2) * mPx;
  const right = rest - (dh / 2) * mPx;
  const rot = [0, 90, 180][facing];
  const pts = (i: number) => trials.filter((r) => r.values.density === LIQUIDS[i].rho).map((r) => [r.values.depth, r.values.pressure] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, rod, teal, gold }) => {
            box([-1, 1.95, 0], 3, 3.9, 2, liq.color, 0, 0.32);
            const y = 3.9 - 0.085 * h;
            rod([-1, y, 0], [-1, 4.3, 0]);
            rod([-1, 4.3, 0], [1.5, 4.3, 0]);
            rod(
              [-1, y, 0],
              [-1 + 0.4 * Math.sin((rot * Math.PI) / 180), y - 0.4 * Math.cos((rot * Math.PI) / 180), 0],
              0.23,
              gold,
              true,
            );
            for (const j of [-1, 1]) rod([2 + 0.5 * j, 0.15, 0], [2 + 0.5 * j, 2 + j * dh * 0.022, 0], 0.12, teal);
            rod([1.5, 0.15, 0], [2.5, 0.15, 0], 0.12, teal);
            rod([1.5, 4.3, 0], [1.5, 2 - dh * 0.022, 0], 0.06);
          }}>
        <svg viewBox="0 0 560 320" className="viz-svg" role="img" aria-label={t('A tall tank of liquid with a funnel probe connected by a tube to a U-tube manometer')}>
          {/* Tank */}
          <rect x={60} y={surf} width={170} height={244} fill={liq.color} opacity={0.75} />
          <path d={`M60 30 V304 H230 V30`} fill="none" stroke="var(--text-2)" strokeWidth={3} />
          <line x1={60} y1={surf} x2={230} y2={surf} stroke="#1d4ed8" strokeWidth={1.5} />
          {/* Depth ruler, zero at the surface */}
          {Array.from({ length: 41 }, (_, i) => (
            <g key={i}>
              <line x1={60} y1={surf + i * pxCm} x2={60 + (i % 5 === 0 ? 10 : 5)} y2={surf + i * pxCm} stroke="var(--text-2)" strokeWidth={0.8} />
              {i % 10 === 0 && (
                <text x={52} y={surf + i * pxCm + 4} textAnchor="end" fontSize="9" fill="var(--text-2)">
                  {i}
                </text>
              )}
            </g>
          ))}
          <text x={52} y={surf - 10} textAnchor="end" fontSize="9" fill="var(--text-2)">
            cm
          </text>
          {/* Probe: thistle funnel covered with a rubber membrane */}
          <path d={`M150 30 V${probeY - 18}`} fill="none" stroke="var(--text-3)" strokeWidth={4} />
          <g transform={`rotate(${rot} 150 ${probeY})`}>
            <path d={`M146 ${probeY - 18} L146 ${probeY - 8} L134 ${probeY} L166 ${probeY} L154 ${probeY - 8} L154 ${probeY - 18}`} fill="var(--surface)" stroke="var(--text)" strokeWidth={1.5} />
            <line x1={134} y1={probeY} x2={166} y2={probeY} stroke="#dc2626" strokeWidth={3} />
          </g>
          <line x1={150} y1={probeY} x2={240} y2={probeY} stroke="var(--danger)" strokeDasharray="3 3" />
          <text x={244} y={probeY + 4} fontSize="10" fontWeight={700} fill="var(--danger)">
            h = {h} cm
          </text>
          {/* Tube over to the manometer */}
          <path d={`M150 30 V18 H390 V${left}`} fill="none" stroke="var(--text-3)" strokeWidth={4} />
          {/* U-tube manometer with water */}
          <path d={`M384 60 V280 Q384 296 400 296 H434 Q450 296 450 280 V40`} fill="none" stroke="var(--text-2)" strokeWidth={14} strokeLinecap="round" />
          <path d={`M384 60 V280 Q384 296 400 296 H434 Q450 296 450 280 V40`} fill="none" stroke="var(--surface)" strokeWidth={9} strokeLinecap="round" />
          <path d={`M390 ${left} V280 Q390 290 400 290 H434 Q444 290 444 280 V${right}`} fill="none" stroke="#60a5fa" strokeWidth={8} />
          <line x1={378} y1={left} x2={456} y2={left} stroke="#1d4ed8" strokeDasharray="3 2" />
          <line x1={378} y1={right} x2={500} y2={right} stroke="#1d4ed8" strokeDasharray="3 2" />
          <line x1={490} y1={left} x2={490} y2={right} stroke="var(--primary)" strokeWidth={2} />
          <text x={496} y={(left + right) / 2 + 4} fontSize="11" fontWeight={700} fill="var(--primary)">
            Δh = {fmt(dh, 3)} cm
          </text>
          <line x1={456} y1={left} x2={490} y2={left} stroke="#1d4ed8" strokeDasharray="3 2" />
          <text x={417} y={314} textAnchor="middle" fontSize="10" fill="var(--text-2)">
            {t('water manometer')}
          </text>
        </svg>
        </Bench>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Segmented label={t('Liquid in the tank')} options={LIQUIDS.map((l, i) => ({ value: i, label: t(l.name) }))} value={li} onChange={setLi} />
        <Slider label={t('Depth of the probe h')} value={h} min={0} max={40} step={2} unit="cm" onChange={setH} />
        <Segmented
          label={t('Probe faces')}
          options={[
            { value: 0, label: t('Up') },
            { value: 1, label: t('Sideways') },
            { value: 2, label: t('Down') },
          ]}
          value={facing}
          onChange={setFacing}
        />
        <Readouts
          items={[
            { label: t('Density of the liquid ρ'), value: `${liq.rho} kg/m³`, tone: 'var(--text-2)' },
            { label: t('Manometer difference Δh'), value: `${fmt(dh, 3)} cm`, tone: 'var(--primary)' },
            { label: t('Pressure from the manometer'), value: `${fmt(p, 4)} Pa`, tone: 'var(--danger)' },
          ]}
        />
        <p className="small faint">{t('The manometer contains water, so the extra pressure at the probe is p = ρ g Δh with ρ = 1000 kg/m³. You read Δh to the nearest millimetre. Pressures are above atmospheric pressure, which acts on the surface and on the open end of the manometer.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('depth (cm)')} yLabel={t('pressure (Pa)')} xMax={40} yMax={5000} series={LIQUIDS.map((l, i) => ({ points: pts(i), label: t(l.name), dots: true, color: `var(--chart-${i + 1})` }))} marker={{ x: h, y: p }} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 2. Young’s double slit ─────────────────────────
export const LASERS = [
  { name: 'Red laser', nm: 650, color: '#ef4444' },
  { name: 'Green laser', nm: 532, color: '#22c55e' },
  { name: 'Blue laser', nm: 450, color: '#3b82f6' },
];
/** Fringe spacing in millimetres: w = λ D / d. */
export const fringeSpacing = (nm: number, Dm: number, dmm: number) => ((nm * 1e-9 * Dm) / (dmm * 1e-3)) * 1000;

export function DoubleSlitSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [li, setLi] = useState(0);
  const [d, setD] = useState(0.25);
  const [D, setDD] = useState(2);
  const laser = LASERS[li];
  const w = fringeSpacing(laser.nm, D, d);
  const tenW = Math.round(w * 10 * 10) / 10; // calipers read to 0.1 mm
  useSnapshot(bridge, () => ({ wavelength: laser.nm, slits: d, distance: D, tenW, spacing: tenW / 10 }));
  // Screen view: about fourteen fringes across 520 px, with a ruler in millimetres centred on the middle fringe.
  const viewMm = 14 * w;
  const pxMm = 520 / viewMm;
  const major = [0.5, 1, 2, 5, 10, 20, 50, 100].find((m) => m * pxMm >= 46) ?? 100;
  const minor = major / 5;
  const sx = (mm: number) => 290 + mm * pxMm;
  const strips = 260;
  const slitWidth = d / 10;
  const intensity = (mm: number) => {
    const phase = (Math.PI * mm) / w;
    const beta = (Math.PI * slitWidth * 1e-3 * mm * 1e-3) / (laser.nm * 1e-9 * D);
    const env = beta === 0 ? 1 : (Math.sin(beta) / beta) ** 2;
    return Math.cos(phase) ** 2 * env;
  };
  const ticks: number[] = [];
  for (let m = Math.ceil(-viewMm / 2 / minor) * minor; m <= viewMm / 2 + 1e-9; m += minor) ticks.push(+m.toFixed(6));
  const screenX = 130 + D * 120;
  const pts = (i: number) => trials.filter((r) => r.values.wavelength === LASERS[i].nm && r.values.slits === d).map((r) => [r.values.distance, r.values.spacing] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, rod, steel }) => {
            const z = -D * 0.7;
            box([0, 1.8, z], 7, 2, 0.1, '#101424');
            for (let j = -60; j <= 60; j++)
              box([j * 0.055, 1.8, z + 0.06], 0.055, 1.75, 0.012, laser.color, 0, Math.pow(intensity(j * 0.18), 0.6));
            rod([0, 1.8, 2.6], [0, 1.8, 1], 0.055, laser.color);
            for (const j of [-1, 1]) {
              box([j * 0.68, 1.8, 1], 1, 1.5, 0.1, steel);
              rod([j * d * 0.5, 1.8, 1], [0, 1.8, z], 0.02, laser.color);
            }
          }}>
        <svg viewBox="0 0 580 330" className="viz-svg" role="img" aria-label={t('A laser shining through a double slit onto a screen, with a magnified view of the fringes and a scale')}>
          {/* Top view of the bench */}
          <rect x={20} y={48} width={70} height={24} rx={4} fill="var(--text-2)" />
          <text x={55} y={64} textAnchor="middle" fontSize="9" fontWeight={700} fill="#fff">
            {t('laser')}
          </text>
          <line x1={90} y1={60} x2={130} y2={60} stroke={laser.color} strokeWidth={3} />
          <rect x={128} y={30} width={5} height={24} fill="var(--text)" />
          <rect x={128} y={58} width={5} height={4} fill="var(--text)" />
          <rect x={128} y={66} width={5} height={24} fill="var(--text)" />
          <path d={`M133 56 L${screenX} 24 L${screenX} 96 Z M133 64 L${screenX} 24 L${screenX} 96 Z`} fill={laser.color} opacity={0.12} />
          <line x1={screenX} y1={18} x2={screenX} y2={102} stroke="var(--text)" strokeWidth={4} />
          <line x1={133} y1={112} x2={screenX} y2={112} stroke="var(--text-2)" />
          <path d={`M133 108 V116 M${screenX} 108 V116`} stroke="var(--text-2)" />
          <text x={(133 + screenX) / 2} y={126} textAnchor="middle" fontSize="11" fill="var(--text-2)">
            D = {fmt(D, 3)} m
          </text>
          <text x={131} y={22} textAnchor="middle" fontSize="9" fill="var(--text-2)">
            d = {d} mm
          </text>
          {/* Magnified view of the screen */}
          <text x={30} y={156} fontSize="10" fill="var(--text-2)">
            {t('On the screen (magnified)')}
          </text>
          <rect x={30} y={162} width={520} height={70} fill="#0b0b0f" />
          {Array.from({ length: strips }, (_, k) => {
            const mm = -viewMm / 2 + ((k + 0.5) * viewMm) / strips;
            return <rect key={k} x={30 + (k * 520) / strips} y={162} width={520 / strips + 0.6} height={70} fill={laser.color} opacity={Math.pow(intensity(mm), 0.6)} />;
          })}
          {/* Calipers across ten fringe spacings, centre to centre of bright fringes */}
          <line x1={sx(-5 * w)} y1={244} x2={sx(5 * w)} y2={244} stroke="var(--primary)" strokeWidth={2} />
          <path d={`M${sx(-5 * w)} 236 V252 M${sx(5 * w)} 236 V252`} stroke="var(--primary)" strokeWidth={2} />
          <text x={290} y={262} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--primary)">
            10 w = {tenW.toFixed(1)} mm
          </text>
          {/* Scale in millimetres */}
          <rect x={30} y={272} width={520} height={34} fill="#fef3c7" stroke="var(--text-3)" />
          {ticks.map((m) => {
            const isMajor = Math.abs(m / major - Math.round(m / major)) < 1e-6;
            return (
              <g key={m}>
                <line x1={sx(m)} y1={272} x2={sx(m)} y2={272 + (isMajor ? 12 : 6)} stroke="var(--text-2)" strokeWidth={0.8} />
                {isMajor && (
                  <text x={sx(m)} y={298} textAnchor="middle" fontSize="9" fill="var(--text-2)">
                    {+m.toFixed(2)}
                  </text>
                )}
              </g>
            );
          })}
          <text x={552} y={322} textAnchor="end" fontSize="9" fill="var(--text-2)">
            mm
          </text>
        </svg>
        </Bench>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Segmented options={LASERS.map((l, i) => ({ value: i, label: `${t(l.name)} (${l.nm} nm)` }))} value={li} onChange={setLi} />
        <Slider label={t('Slit separation d')} value={d} min={0.1} max={0.5} step={0.05} unit="mm" onChange={setD} />
        <Slider label={t('Slits to screen D')} value={D} min={0.5} max={3} step={0.25} unit="m" onChange={setDD} />
        <Readouts
          items={[
            { label: t('Ten fringe spacings 10 w'), value: `${tenW.toFixed(1)} mm`, tone: 'var(--primary)' },
            { label: t('Fringe spacing w'), value: `${fmt(tenW / 10, 3)} mm`, tone: 'var(--danger)' },
          ]}
        />
        <p className="small faint">{t('You measure across ten fringe spacings with vernier calipers (to 0.1 mm) and divide by ten, which is more precise than measuring one spacing. Model: the slits are narrow and D is much larger than d, so w = λ D / d.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('slits to screen D (m)')} yLabel={t('fringe spacing w (mm)')} xMax={3} yMax={+(Math.max(4, tenW / 10, ...trials.map((r) => r.values.spacing)) * 1.15).toFixed(1)} series={LASERS.map((l, i) => ({ points: pts(i), label: `${t(l.name)}, d = ${d} mm`, dots: true, color: l.color }))} marker={{ x: D, y: tenW / 10 }} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 3. Specific heat capacity (method of mixtures) ─────────────────────────
export const METALS = [
  { name: 'Aluminium', c: 900, color: '#cbd5e1' },
  { name: 'Copper', c: 385, color: '#d97706' },
  { name: 'Iron', c: 450, color: '#6b7280' },
  { name: 'Lead', c: 130, color: '#64748b' },
];
export const C_WATER = 4180;
export const WATER_START = 20;
/** Final temperature when a sample at 100 °C is dropped into water; `loss` is the fraction of the sample’s heat lost to the surroundings. */
export function mixTemperature(ms: number, cs: number, mw: number, loss: number) {
  const a = (1 - loss) * ms * cs;
  const b = mw * C_WATER;
  return (a * 100 + b * WATER_START) / (a + b);
}

export function SpecificHeatSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [mi, setMi] = useState(0);
  const [ms, setMs] = useState(100);
  const [mw, setMw] = useState(150);
  const [insulated, setInsulated] = useState(true);
  const [phase, setPhase] = useState<'ready' | 'mixing' | 'done'>('ready');
  const clock = useRef(0);
  const metal = METALS[mi];
  const loss = insulated ? 0.03 : 0.2;
  const tfExact = mixTemperature(ms / 1000, metal.c, mw / 1000, loss);
  const tf = Math.round(tfExact * 10) / 10; // thermometer reads to 0.1 °C
  useRun(phase === 'mixing', (dt) => {
    clock.current += dt;
    if (clock.current >= 5) setPhase('done');
  });
  const temp = phase === 'ready' ? WATER_START : phase === 'done' ? tf : WATER_START + (tfExact - WATER_START) * (1 - Math.exp(-clock.current / 1.1));
  const reset = () => {
    setPhase('ready');
    clock.current = 0;
  };
  const change = (fn: () => void) => {
    fn();
    reset();
  };
  useSnapshot(bridge, () =>
    phase === 'done'
      ? { metal: mi, ms, mw, insulated: insulated ? 1 : 0, tf, rise: tf - WATER_START, c: ((mw / 1000) * C_WATER * (tf - WATER_START)) / ((ms / 1000) * (100 - tf)) }
      : 'Transfer the hot sample to the calorimeter and wait for the highest temperature, then record.',
  );
  const inCup = phase !== 'ready';
  const block = 14 + ms / 12;
  const level = 196 - mw / 6;
  const pts = (i: number) => trials.filter((r) => r.values.metal === i).map((r) => [r.values.ms, r.values.rise] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, rod, steel, blue, red }) => {
            for (const j of [-1, 1]) {
              const height = j < 0 ? 2.3 : 1.1 + mw / 190;
              box([j * 1.6, height / 2, 0], 2, height, 2, j < 0 ? red : blue, 0, 0.32);
            }
            const size = block / 45;
            box([inCup ? 1.6 : -1.6, inCup ? size / 2 : 2.4, 0], size, size, size, steel);
            rod([2.24, 0.2, 0.6], [2.24, 3.9, 0.6], 0.07);
            rod([2.24, 0.2, 0.69], [2.24, temp / 24, 0.69], 0.05, red);
          }}>
        <svg viewBox="0 0 560 300" className="viz-svg" role="img" aria-label={t('A metal block heated in boiling water, then moved into an insulated cup of cold water with a thermometer')}>
          {/* Boiling water bath on a hot plate */}
          <rect x={40} y={250} width={150} height={20} rx={4} fill="var(--text-2)" />
          <rect x={56} y={244} width={118} height={6} fill="#ef4444" opacity={0.8} />
          <path d="M60 130 V244 H170 V130" fill="#bfdbfe" stroke="var(--text-2)" strokeWidth={3} />
          <rect x={62} y={150} width={106} height={92} fill="#93c5fd" opacity={0.7} />
          {[80, 104, 128, 150].map((x, i) => (
            <circle key={x} cx={x} cy={170 + ((i * 23) % 60)} r={3} fill="#eff6ff" />
          ))}
          <text x={115} y={124} textAnchor="middle" fontSize="10" fill="var(--text-2)">
            {t('boiling water, 100 °C')}
          </text>
          {!inCup && (
            <g>
              <line x1={115} y1={100} x2={115} y2={196 - block / 2} stroke="var(--text-2)" />
              <rect x={115 - block / 2} y={196 - block / 2} width={block} height={block} rx={2} fill={metal.color} stroke="var(--text)" />
            </g>
          )}
          {/* Insulated calorimeter with lid and thermometer */}
          <path d="M300 120 L310 262 H420 L430 120 Z" fill="#f8fafc" stroke="var(--text-3)" strokeWidth={insulated ? 8 : 2} />
          <path d={`M${306 - (level - 120) * 0.02} ${level} L312 258 H418 L${424 + (level - 120) * 0.02} ${level} Z`} fill="#93c5fd" opacity={0.75} />
          {insulated && <rect x={294} y={108} width={142} height={12} rx={3} fill="var(--text-3)" />}
          {inCup && <rect x={365 - block / 2} y={252 - block} width={block} height={block} rx={2} fill={metal.color} stroke="var(--text)" />}
          <rect x={392} y={70} width={8} height={170} rx={4} fill="var(--surface)" stroke="var(--text-2)" />
          <rect x={393.5} y={240 - (temp - 0) * 1.4} width={5} height={(temp - 0) * 1.4} fill="#ef4444" />
          <rect x={440} y={60} width={100} height={40} rx={6} fill="#0f172a" />
          <text x={490} y={86} textAnchor="middle" fontSize="16" fontFamily="var(--font-mono, monospace)" fill="#fca5a5">
            {temp.toFixed(1)} °C
          </text>
          {/* Balance used to weigh the sample */}
          <rect x={440} y={214} width={100} height={40} rx={6} fill="var(--text-3)" />
          <rect x={452} y={222} width={76} height={20} rx={3} fill="#0f172a" />
          <text x={490} y={237} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono, monospace)" fill="#5eead4">
            {ms.toFixed(1)} g
          </text>
          <text x={490} y={270} textAnchor="middle" fontSize="9" fill="var(--text-2)">
            {t('mass of the sample')}
          </text>
          {!insulated && (
            <text x={365} y={290} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--danger)">
              {t('No lid or insulation: heat escapes')}
            </text>
          )}
        </svg>
        </Bench>
        <RunButtons running={phase === 'mixing'} onRun={() => (reset(), setPhase('mixing'))} onReset={reset} runLabel={t('Transfer the sample and stir')} />
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Segmented label={t('Metal sample')} options={METALS.map((m, i) => ({ value: i, label: t(m.name) }))} value={mi} onChange={(v) => change(() => setMi(v))} />
        <Slider label={t('Mass of the sample')} value={ms} min={50} max={250} step={25} unit="g" onChange={(v) => change(() => setMs(v))} />
        <Slider label={t('Mass of cold water')} value={mw} min={100} max={300} step={50} unit="g" onChange={(v) => change(() => setMw(v))} />
        <Segmented
          label={t('Calorimeter')}
          options={[
            { value: 1, label: t('Insulated, with lid') },
            { value: 0, label: t('Open cup') },
          ]}
          value={insulated ? 1 : 0}
          onChange={(v) => change(() => setInsulated(v === 1))}
        />
        <Readouts
          items={[
            { label: t('Water starts at'), value: `${WATER_START.toFixed(1)} °C`, tone: 'var(--text-2)' },
            { label: t('Highest temperature reached'), value: phase === 'done' ? `${tf.toFixed(1)} °C` : '—', tone: 'var(--danger)' },
            { label: t('Rise in water temperature'), value: phase === 'done' ? `${(tf - WATER_START).toFixed(1)} °C` : '—', tone: 'var(--primary)' },
          ]}
        />
        <p className="small faint">{t('Assumptions: the sample reaches 100 °C in the boiling water and carries no water with it; the cup itself absorbs no heat. Even with a lid and insulation about 3% of the heat escapes in this model, and about 20% from an open cup, so your value of c will come out a little low.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('mass of the sample (g)')} yLabel={t('rise in water temperature (°C)')} xMax={250} yMax={+(Math.max(10, ...trials.map((r) => r.values.rise)) * 1.15).toFixed(0)} series={METALS.map((m, i) => ({ points: pts(i), label: t(m.name), dots: true, color: `var(--chart-${i + 1})` }))} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 4. Gas laws ─────────────────────────
/** Amount of trapped air, as p V / T in kPa·cm³/K: 50 cm³ at 101.3 kPa and 20 °C. */
export const GAS_NR = (101.3 * 50) / 293.15;
export const gasPressure = (V: number, Tc: number) => Math.round(((GAS_NR * (Tc + 273.15)) / V) * 10) / 10;

export function GasLawsSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [mode, setMode] = useState(0);
  const [V, setV] = useState(50);
  const [Tc, setTc] = useState(20);
  const p = gasPressure(V, mode === 0 ? 20 : Tc);
  const T = mode === 0 ? 20 : Tc;
  useSnapshot(bridge, () => ({ mode, volume: V, temperature: T, pressure: p, pV: p * V, pT: p / (T + 273.15) }));
  const x0 = 70;
  const pxV = 4.2;
  const plunger = x0 + V * pxV;
  const needle = -120 + (p / 300) * 240;
  const nd = (needle * Math.PI) / 180;
  const boyle = trials.filter((r) => r.values.mode === 0).map((r) => [r.values.volume, r.values.pressure] as [number, number]);
  const law = trials.filter((r) => r.values.mode === 1).map((r) => [r.values.temperature + 273.15, r.values.pressure] as [number, number]);
  const dots = Array.from({ length: 34 }, (_, i) => ({ x: ((i * 37) % 97) / 97, y: ((i * 53) % 89) / 89 }));
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          animate
          draw={({ box, ball, rod, gold, steel, blue }, seconds) => {
            const end = V / 10 - 3;
            box([(end - 3) / 2, 1.6, 0], V / 10, 2, 2, blue, 0, 0.14);
            box([end, 1.6, 0], 0.15, 2, 2, steel);
            rod([end, 1.6, 0], [4, 1.6, 0], 0.13);
            const bounce = (a: number) => Math.abs((a % 2) - 1),
              t = seconds * Math.sqrt((T + 273.15) / 293);
            dots.forEach(({ x, y }, j) =>
              ball(
                [
                  -2.9 + (V / 10 - 0.2) * bounce(x + (t * (0.5 + y) * 20) / V),
                  0.72 + 1.76 * bounce(y + t * (1 + x)),
                  1.76 * bounce(j * 0.41 + t) - 0.88,
                ],
                0.072,
                gold,
              ),
            );
          }}>
        <svg viewBox="0 0 560 280" className="viz-svg" role="img" aria-label={t('A sealed syringe of air connected to a pressure gauge, with a water bath to heat it')}>
          {mode === 1 && (
            <g>
              <rect x={40} y={70} width={340} height={120} rx={6} fill="#bfdbfe" opacity={0.6} stroke="var(--text-3)" />
              <text x={50} y={182} fontSize="10" fill="#1d4ed8">
                {t('water bath')} {T} °C
              </text>
            </g>
          )}
          {/* Syringe barrel with scale */}
          <rect x={x0} y={100} width={70 * pxV} height={50} rx={4} fill="var(--surface)" stroke="var(--text-2)" strokeWidth={2} />
          <rect x={x0} y={102} width={V * pxV} height={46} fill={`rgba(250, 204, 21, ${Math.min(0.55, 10 / V)})`} />
          {dots.map((d, i) => (
            <circle key={i} cx={x0 + 4 + d.x * (V * pxV - 8)} cy={106 + d.y * 38} r={2} fill="var(--text-2)" opacity={0.7} />
          ))}
          {Array.from({ length: 15 }, (_, i) => (
            <g key={i}>
              <line x1={x0 + i * 5 * pxV} y1={150} x2={x0 + i * 5 * pxV} y2={i % 2 === 0 ? 160 : 156} stroke="var(--text-2)" strokeWidth={0.8} />
              {i % 2 === 0 && (
                <text x={x0 + i * 5 * pxV} y={170} textAnchor="middle" fontSize="8" fill="var(--text-2)">
                  {i * 5}
                </text>
              )}
            </g>
          ))}
          <text x={x0 + 70 * pxV + 6} y={170} fontSize="8" fill="var(--text-2)">
            cm³
          </text>
          <rect x={plunger - 6} y={102} width={8} height={46} fill="var(--text-2)" />
          <rect x={plunger} y={119} width={x0 + 76 * pxV - plunger + 20} height={12} fill="var(--text-3)" />
          {mode === 1 && (
            <g>
              <rect x={plunger + 14} y={108} width={16} height={34} rx={3} fill="var(--danger)" opacity={0.85} />
              <text x={plunger + 22} y={102} textAnchor="middle" fontSize="9" fontWeight={700} fill="var(--danger)">
                {t('clamped')}
              </text>
            </g>
          )}
          {/* Tube to the gauge */}
          <path d={`M${x0} 125 H50 V40 H440 V60`} fill="none" stroke="var(--text-3)" strokeWidth={4} />
          <circle cx={440} cy={120} r={60} fill="var(--surface)" stroke="var(--text-2)" strokeWidth={4} />
          {Array.from({ length: 13 }, (_, i) => {
            const a = ((-120 + i * 20) * Math.PI) / 180;
            return (
              <g key={i}>
                <line x1={440 + 50 * Math.sin(a)} y1={120 - 50 * Math.cos(a)} x2={440 + 56 * Math.sin(a)} y2={120 - 56 * Math.cos(a)} stroke="var(--text-2)" />
                {i % 2 === 0 && (
                  <text x={440 + 40 * Math.sin(a)} y={124 - 40 * Math.cos(a)} textAnchor="middle" fontSize="8" fill="var(--text-2)">
                    {i * 25}
                  </text>
                )}
              </g>
            );
          })}
          <line x1={440} y1={120} x2={440 + 46 * Math.sin(nd)} y2={120 - 46 * Math.cos(nd)} stroke="var(--danger)" strokeWidth={2.5} />
          <circle cx={440} cy={120} r={4} fill="var(--text)" />
          <text x={440} y={156} textAnchor="middle" fontSize="8" fill="var(--text-2)">
            kPa
          </text>
          <rect x={400} y={196} width={80} height={24} rx={4} fill="#0f172a" />
          <text x={440} y={213} textAnchor="middle" fontSize="12" fontFamily="var(--font-mono, monospace)" fill="#5eead4">
            {p.toFixed(1)} kPa
          </text>
        </svg>
        </Bench>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Segmented
          label={t('What you keep constant')}
          options={[
            { value: 0, label: t('Temperature (change the volume)') },
            { value: 1, label: t('Volume (change the temperature)') },
          ]}
          value={mode}
          onChange={setMode}
        />
        {mode === 0 ? (
          <Slider label={t('Volume of air V')} value={V} min={20} max={60} step={5} unit="cm³" onChange={setV} />
        ) : (
          <Slider label={t('Temperature of the water bath')} value={Tc} min={0} max={100} step={10} unit="°C" onChange={setTc} />
        )}
        <Readouts
          items={[
            { label: t('Pressure p'), value: `${p.toFixed(1)} kPa`, tone: 'var(--danger)' },
            mode === 0 ? { label: 'p V', value: `${fmt(p * V, 4)} kPa·cm³`, tone: 'var(--primary)' } : { label: 'p / T', value: `${fmt(p / (T + 273.15), 3)} kPa/K`, tone: 'var(--primary)' },
            { label: t('Temperature'), value: `${T} °C = ${fmt(T + 273.15, 5)} K`, tone: 'var(--text-2)' },
          ]}
        />
        <p className="small faint">{t('Model: a fixed amount of air that behaves as an ideal gas and does not leak. Change the volume slowly so the air stays at room temperature (20 °C). In the water bath, the piston is clamped so the volume stays the same. The pressure sensor reads to 0.1 kPa.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight">
          <Chart width={440} height={220} xLabel={t('volume (cm³)')} yLabel={t('pressure (kPa)')} xMax={60} yMax={300} series={[{ points: boyle, label: t('constant temperature'), dots: true, color: 'var(--chart-1)' }]} marker={mode === 0 ? { x: V, y: p } : undefined} legend />
        </div>
        <div className="card card-tight">
          <Chart width={440} height={220} xLabel={t('temperature (K)')} yLabel={t('pressure (kPa)')} xMax={400} yMax={+(Math.max(160, mode === 1 ? p : 0, ...law.map((q) => q[1])) * 1.15).toFixed(0)} series={[{ points: law, label: t('constant volume'), dots: true, color: 'var(--chart-2)' }]} marker={mode === 1 ? { x: T + 273.15, y: p } : undefined} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 5. Electromagnetic induction ─────────────────────────
export const COIL_TURNS = [100, 200, 400];
const PHI0 = 2e-5; // Wb per turn when the magnet is at the centre of the coil
const A_COIL = 0.02; // m, sets how quickly the flux falls off
/** Induced emf (V) when the magnet is at x metres from the coil centre, moving at v m/s; sign +1 for north pole first. */
export function inducedEmf(x: number, v: number, N: number, pole: 1 | -1) {
  const u = x / A_COIL;
  return -pole * ((3 * N * v * PHI0) / A_COIL) * u * Math.pow(1 + u * u, -2.5);
}
/** Peak emf (V) during one pass: the largest value of u (1 + u²)^(−5/2) is at u = 1/2. */
export const peakEmf = (v: number, N: number) => ((3 * N * v * PHI0) / A_COIL) * 0.5 * Math.pow(1.25, -2.5);

export function InductionSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [v, setV] = useState(0.5);
  const [ni, setNi] = useState(1);
  const [pole, setPole] = useState<1 | -1>(1);
  const [running, setRunning] = useState(false);
  const clock = useRef(0); // seconds of real (experiment) time
  const done = useRef(false);
  const trace = useRef<[number, number][]>([]);
  const N = COIL_TURNS[ni];
  const span = 0.3; // m, the magnet travels from −0.15 m to +0.15 m
  const duration = span / v;
  const slow = Math.max(1, (2.4 * v) / span);
  useRun(running, (dt) => {
    clock.current = Math.min(duration, clock.current + dt / slow);
    const x = -span / 2 + v * clock.current;
    trace.current.push([clock.current * 1000, inducedEmf(x, v, N, pole) * 1000]);
    if (clock.current >= duration) {
      done.current = true;
      setRunning(false);
    }
  });
  const reset = () => {
    setRunning(false);
    clock.current = 0;
    done.current = false;
    trace.current = [];
  };
  const change = (fn: () => void) => {
    fn();
    reset();
  };
  const peak = Math.round(peakEmf(v, N) * 1000 * 10) / 10; // mV, logger reads to 0.1 mV
  useSnapshot(bridge, () => (done.current ? { speed: v, turns: N, peak, first: pole } : 'Push the magnet through the coil, then record the peak reading.'));
  const x = -span / 2 + v * clock.current;
  const emfNow = running || done.current ? inducedEmf(x, v, N, pole) * 1000 : 0;
  const range = [10, 20, 50, 100, 200, 500, 1000].find((r) => r >= peakEmf(v, N) * 1000 * 1.05) ?? 1000;
  const needle = Math.max(-1, Math.min(1, emfNow / range)) * 60;
  const px = 900; // px per metre
  const mx = 230 + x * px;
  const pts = (i: number) => trials.filter((r) => r.values.turns === COIL_TURNS[i]).map((r) => [r.values.speed, r.values.peak] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, arrow, path, teal, gold, blue, red }) => {
            path(
              180,
              (u) => [2 * u - 1, 0.88 * Math.sin((u * Math.PI * N) / 10) + 2, 0.88 * Math.cos((u * Math.PI * N) / 10)],
              gold,
              0.04,
            );
            for (const j of [-1, 1]) box([x * 19 + j * 0.39, 2, 0], 0.78, 0.58, 0.58, j === pole ? red : blue);
            arrow([0, 0.45, 1], [(2 * emfNow) / range, 0.45, 1], teal);
          }}>
        <svg viewBox="0 0 560 250" className="viz-svg" role="img" aria-label={t('A bar magnet passing through a coil connected to a centre-zero meter')}>
          {/* Coil */}
          {Array.from({ length: Math.min(16, N / 25) }, (_, i) => (
            <ellipse key={i} cx={190 + (i * 80) / Math.min(16, N / 25)} cy={90} rx={6} ry={36} fill="none" stroke="#b45309" strokeWidth={2.5} />
          ))}
          <text x={230} y={146} textAnchor="middle" fontSize="10" fill="var(--text-2)">
            {t('{n} turns', { n: N })}
          </text>
          {/* Magnet */}
          <g transform={`translate(${mx} 90)`}>
            <rect x={-40} y={-10} width={40} height={20} fill={pole === 1 ? '#ef4444' : '#3b82f6'} stroke="var(--text)" />
            <rect x={-80} y={-10} width={40} height={20} fill={pole === 1 ? '#3b82f6' : '#ef4444'} stroke="var(--text)" />
            <text x={-20} y={4} textAnchor="middle" fontSize="11" fontWeight={700} fill="#fff">
              {pole === 1 ? 'N' : 'S'}
            </text>
            <text x={-60} y={4} textAnchor="middle" fontSize="11" fontWeight={700} fill="#fff">
              {pole === 1 ? 'S' : 'N'}
            </text>
          </g>
          {/* Leads and centre-zero meter */}
          <path d="M190 126 V200 H380 M270 126 V180 H380" fill="none" stroke="var(--text-3)" strokeWidth={2} />
          <rect x={380} y={150} width={150} height={80} rx={8} fill="var(--surface)" stroke="var(--text-2)" strokeWidth={2} />
          <path d="M405 210 A50 50 0 0 1 505 210" fill="none" stroke="var(--text-3)" />
          {[-60, -30, 0, 30, 60].map((a) => (
            <line key={a} x1={455 + 50 * Math.sin((a * Math.PI) / 180)} y1={210 - 50 * Math.cos((a * Math.PI) / 180)} x2={455 + 44 * Math.sin((a * Math.PI) / 180)} y2={210 - 44 * Math.cos((a * Math.PI) / 180)} stroke="var(--text-2)" />
          ))}
          <line x1={455} y1={210} x2={455 + 46 * Math.sin((needle * Math.PI) / 180)} y2={210 - 46 * Math.cos((needle * Math.PI) / 180)} stroke="var(--danger)" strokeWidth={2.5} />
          <text x={455} y={226} textAnchor="middle" fontSize="9" fill="var(--text-2)">
            ±{range} mV
          </text>
          {slow > 1.01 && (
            <text x={20} y={24} fontSize="11" fill="var(--text-2)">
              {t('Slow motion: ×1/{k}', { k: fmt(slow, 2) })}
            </text>
          )}
          <text x={540} y={24} textAnchor="end" fontSize="12" fontWeight={700} fill="var(--primary)">
            {t('Peak emf')}: {done.current ? `${peak.toFixed(1)} mV` : '—'}
          </text>
        </svg>
        </Bench>
        <RunButtons running={running} onRun={() => (reset(), setRunning(true))} onReset={reset} runLabel={t('Push the magnet through')} />
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Speed of the magnet v')} value={v} min={0.1} max={1} step={0.1} unit="m/s" onChange={(x) => change(() => setV(x))} />
        <Segmented label={t('Turns on the coil N')} options={COIL_TURNS.map((n, i) => ({ value: i, label: String(n) }))} value={ni} onChange={(x) => change(() => setNi(x))} />
        <Segmented
          label={t('Pole that enters first')}
          options={[
            { value: 1, label: t('North') },
            { value: -1, label: t('South') },
          ]}
          value={pole}
          onChange={(x) => change(() => setPole(x as 1 | -1))}
        />
        <Readouts
          items={[
            { label: t('Reading now'), value: `${emfNow.toFixed(1)} mV`, tone: 'var(--danger)' },
            { label: t('Peak emf during the pass'), value: done.current ? `${peak.toFixed(1)} mV` : '—', tone: 'var(--primary)' },
          ]}
        />
        <p className="small faint">{t('A data logger records the emf across the coil a thousand times a second. Model: the magnet moves at a steady speed along the axis of the coil, and the flux through each turn depends only on how far the magnet is from the centre. The trace shows the experiment time, not the playback time.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight">
          <Chart width={440} height={220} xLabel={t('time (ms)')} yLabel={t('emf (mV)')} xMax={+(duration * 1000).toFixed(0)} yMax={range} yMin={-range} series={[{ points: trace.current, label: t('this pass') }]} legend />
        </div>
        <div className="card card-tight">
          <Chart width={440} height={220} xLabel={t('speed (m/s)')} yLabel={t('peak emf (mV)')} xMax={1} yMax={+(Math.max(50, ...trials.map((r) => r.values.peak)) * 1.15).toFixed(0)} series={COIL_TURNS.map((n, i) => ({ points: pts(i), label: `N = ${n}`, dots: true, color: `var(--chart-${i + 1})` }))} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 6. Parallel-plate capacitor ─────────────────────────
export const EPS0 = 8.85e-12;
export const PLATE_AREA = 0.04; // m², 20 cm × 20 cm
export const DIELECTRICS = [
  { name: 'Air', er: 1.0, color: 'transparent' },
  { name: 'Polythene', er: 2.3, color: '#e0f2fe' },
  { name: 'Mica', er: 6.0, color: '#fde68a' },
];
/** Capacitance in pF to the meter’s 0.1 pF resolution. */
export const capacitance = (er: number, dmm: number) => Math.round(((EPS0 * er * PLATE_AREA) / (dmm / 1000)) * 1e12 * 10) / 10;

export function CapacitorSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [d, setD] = useState(4);
  const [di, setDi] = useState(0);
  const diel = DIELECTRICS[di];
  const C = capacitance(diel.er, d);
  const Q = (C * 1e-12 * 10) * 1e9; // nC at 10 V
  useSnapshot(bridge, () => ({ spacing: d, epsilon: diel.er, capacitance: C, cd: C * d }));
  const gap = d * 16;
  const cx = 220;
  const xl = cx - gap / 2;
  const xr = cx + gap / 2;
  const nCharges = Math.max(2, Math.min(14, Math.round(Q / 1.2)));
  const pts = (i: number) => trials.filter((r) => r.values.epsilon === DIELECTRICS[i].er).map((r) => [r.values.spacing, r.values.capacitance] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, ball, teal, steel, blue, red }) => {
            for (const j of [-1, 1]) {
              box([j * d * 0.23, 2, 0], 0.12, 3, 2.4, steel);
              for (let i = 0; i < nCharges; i++)
                ball(
                  [j * (d * 0.23 - 0.1), 0.8 + (i % 5) * 0.54, Math.floor(i / 5) * 0.7 - 0.7],
                  0.083,
                  j < 0 ? red : blue,
                );
            }
            if (di) box([0, 2, 0], d * 0.46 - 0.12, 3, 2.4, teal, 0, 0.35);
          }}>
        <svg viewBox="0 0 560 280" className="viz-svg" role="img" aria-label={t('Two parallel metal plates on insulating stands, connected to a capacitance meter')}>
          {di > 0 && <rect x={xl} y={40} width={gap} height={180} fill={diel.color} stroke="var(--text-3)" strokeDasharray="3 2" />}
          {Array.from({ length: 6 }, (_, i) => (
            <line key={i} x1={xl + 4} y1={58 + i * 30} x2={xr - 4} y2={58 + i * 30} stroke="var(--chart-2)" strokeWidth={1} opacity={0.6} markerEnd={gap > 30 ? 'url(#cap-head)' : undefined} />
          ))}
          <defs>
            <marker id="cap-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 0 L10 5 L0 10 Z" fill="var(--chart-2)" />
            </marker>
          </defs>
          <rect x={xl - 8} y={36} width={8} height={188} fill="#94a3b8" stroke="var(--text)" />
          <rect x={xr} y={36} width={8} height={188} fill="#94a3b8" stroke="var(--text)" />
          {Array.from({ length: nCharges }, (_, i) => (
            <g key={i}>
              <text x={xl - 16} y={44 + ((i + 0.5) * 180) / nCharges + 4} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--danger)">
                +
              </text>
              <text x={xr + 16} y={44 + ((i + 0.5) * 180) / nCharges + 4} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--chart-2)">
                −
              </text>
            </g>
          ))}
          <rect x={xl - 6} y={224} width={4} height={30} fill="#a8a29e" />
          <rect x={xr + 2} y={224} width={4} height={30} fill="#a8a29e" />
          <rect x={cx - 120} y={254} width={240} height={8} rx={2} fill="var(--text-3)" />
          <path d={`M${xl - 4} 36 V20 H420 V90 M${xr + 4} 36 V28 H410 V90`} fill="none" stroke="var(--text-3)" strokeWidth={1.5} />
          <line x1={xl} y1={236} x2={xr} y2={236} stroke="var(--primary)" />
          <text x={cx} y={250} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--primary)">
            d = {d} mm
          </text>
          {/* Capacitance meter */}
          <rect x={390} y={90} width={150} height={90} rx={8} fill="var(--text-2)" />
          <rect x={402} y={104} width={126} height={34} rx={4} fill="#0f172a" />
          <text x={465} y={127} textAnchor="middle" fontSize="16" fontFamily="var(--font-mono, monospace)" fill="#5eead4">
            {C.toFixed(1)} pF
          </text>
          <text x={465} y={160} textAnchor="middle" fontSize="10" fill="#e2e8f0">
            {t('capacitance meter')}
          </text>
          <text x={cx} y={20} textAnchor="middle" fontSize="10" fill="var(--text-2)">
            {t('plates 20 cm × 20 cm')}
          </text>
        </svg>
        </Bench>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Separation of the plates d')} value={d} min={1} max={10} step={0.5} unit="mm" onChange={setD} />
        <Segmented label={t('Material between the plates')} options={DIELECTRICS.map((m, i) => ({ value: i, label: `${t(m.name)} (εr = ${m.er})` }))} value={di} onChange={setDi} />
        <Readouts
          items={[
            { label: t('Capacitance C'), value: `${C.toFixed(1)} pF`, tone: 'var(--primary)' },
            { label: 'C × d', value: `${fmt(C * d, 4)} pF·mm`, tone: 'var(--text-2)' },
            { label: t('Charge at 10 V, Q = C V'), value: `${fmt(Q, 3)} nC`, tone: 'var(--danger)' },
          ]}
        />
        <p className="small faint">{t('Model: square plates 20 cm × 20 cm, much wider than the gap, so the field between them is uniform and edge effects are ignored. The material fills the whole gap. The meter was zeroed with its leads attached and reads to 0.1 pF. The relative permittivities are typical values.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('separation d (mm)')} yLabel={t('capacitance (pF)')} xMax={10} yMax={+(Math.max(400, ...trials.map((r) => r.values.capacitance)) * 1.15).toFixed(0)} series={DIELECTRICS.map((m, i) => ({ points: pts(i), label: t(m.name), dots: true, color: `var(--chart-${i + 1})` }))} marker={{ x: d, y: C }} legend />
        </div>
      </div>
    </div>
  );
}
