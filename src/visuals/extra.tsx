import { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Arrow, C, Readouts, VizControls, fmt } from './shared';
import { useAnimationFrame } from '../utils/hooks';
import { EARTH, G, circularPeriod, circularSpeed, refract, superpose } from '../physics';
import { useT } from '../i18n';

function useTicker(running = true) {
  const t = useRef(0);
  const [, force] = useState(0);
  useAnimationFrame((dt) => {
    t.current += dt;
    force((n) => n + 1);
  }, running);
  return t;
}

// ───────────── Pressure in a liquid ─────────────
const LIQUIDS = [
  { name: 'Water', rho: 1000, color: '#38bdf8' },
  { name: 'Oil', rho: 850, color: '#fbbf24' },
  { name: 'Sea water', rho: 1025, color: '#0ea5e9' },
  { name: 'Mercury', rho: 13600, color: '#94a3b8' },
];

export function Pressure() {
  const t = useT();
  const [h, setH] = useState(4);
  const [liq, setLiq] = useState(0);
  const g = 9.8;
  const p = LIQUIDS[liq].rho * g * h;
  const y = 40 + (h / 10) * 170;
  const len = Math.min(46, 6 + Math.log10(1 + p / 1000) * 16);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={t('Pressure sensor in a tank of liquid')}>
        <rect x={120} y={40} width={240} height={170} fill={LIQUIDS[liq].color} opacity={0.35} />
        <path d="M120 20 V210 H360 V20" fill="none" stroke={C.text2} strokeWidth={3} />
        {[0, 2, 4, 6, 8, 10].map((d) => (
          <g key={d}>
            <line x1={112} x2={120} y1={40 + d * 17} y2={40 + d * 17} stroke={C.text3} />
            <text x={106} y={44 + d * 17} textAnchor="end" fontSize="11" fill={C.text3}>
              {d} m
            </text>
          </g>
        ))}
        <line x1={120} x2={360} y1={y} y2={y} stroke={C.text3} strokeDasharray="4 4" />
        {h > 0 &&
          [0, 90, 180, 270].map((a) => {
            const r = (a * Math.PI) / 180;
            return <Arrow key={a} x1={240 + Math.cos(r) * (14 + len)} y1={y + Math.sin(r) * (14 + len)} x2={240 + Math.cos(r) * 14} y2={y + Math.sin(r) * 14} color={C.red} width={2.5} head={7} />;
          })}
        <circle cx={240} cy={y} r={10} fill={C.text} />
        <text x={372} y={y + 4} fontSize="12" fontWeight="700" fill={C.primary}>
          {fmt(p / 1000, 1)} kPa
        </text>
      </svg>
      <div className="segmented" style={{ alignSelf: 'center' }}>
        {LIQUIDS.map((l, i) => (
          <button key={l.name} className={i === liq ? 'active' : ''} onClick={() => setLiq(i)}>
            {t(l.name)}
          </button>
        ))}
      </div>
      <VizControls>
        <Slider label={t('Depth h')} value={h} min={0} max={10} step={0.5} unit="m" onChange={setH} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Density ρ'), value: `${LIQUIDS[liq].rho} kg/m³` },
          { label: 'p = ρgh', value: `${fmt(p, 0)} Pa`, tone: C.primary },
          { label: t('Total, with atmosphere'), value: `${fmt((p + 101325) / 1000, 1)} kPa` },
        ]}
      />
      <div className="viz-note">{t('The arrows show that the liquid pushes on the sensor equally from every direction.')}</div>
    </div>
  );
}

// ───────────── Spring: Hooke's law and oscillation ─────────────
export function Spring({ params }: { params?: Record<string, number | string> }) {
  return params?.mode === 'oscillate' ? <SpringOscillator /> : <SpringLoad />;
}

function coil(x: number, y0: number, y1: number, turns = 9, w = 16) {
  const pts = [`${x},${y0}`];
  const seg = (y1 - y0 - 16) / (turns * 2);
  for (let i = 0; i <= turns * 2; i++) pts.push(`${x + (i % 2 ? w : -w)},${y0 + 8 + i * seg}`);
  pts.push(`${x},${y1}`);
  return pts.join(' ');
}

function SpringLoad() {
  const t = useT();
  const [F, setF] = useState(4);
  const [k, setK] = useState(100);
  // Proportional up to 8 N; beyond that the spring stretches more than Hooke's law predicts.
  const limit = 8;
  const hooke = F / k;
  const x = F <= limit ? hooke : limit / k + ((F - limit) / k) * 2.5;
  const px = x * 700;
  const curve: [number, number][] = Array.from({ length: 25 }, (_, i) => {
    const f = (i / 24) * 12;
    return [(f <= limit ? f / k : limit / k + ((f - limit) / k) * 2.5) * 100, f];
  });
  return (
    <div className="stack">
      <div className="grid-2">
        <svg viewBox="0 0 220 230" className="viz-svg" role="img" aria-label={t('Spring stretched by a hanging load')}>
          <line x1={60} x2={160} y1={14} y2={14} stroke={C.text2} strokeWidth={4} />
          <polyline points={coil(110, 14, 80 + px)} fill="none" stroke={C.text} strokeWidth={2.5} />
          <rect x={90} y={80 + px} width={40} height={10 + F * 2.5} rx={4} fill={C.primary} />
          <line x1={150} x2={190} y1={80} y2={80} stroke={C.text3} strokeDasharray="3 3" />
          <line x1={150} x2={190} y1={80 + px} y2={80 + px} stroke={C.amber} />
          <text x={194} y={84 + px / 2} fontSize="11" fill={C.amber} fontWeight="700">
            x
          </text>
        </svg>
        <Chart series={[{ points: curve }]} xLabel={t('extension (cm)')} yLabel={t('force (N)')} yMax={12} height={220} marker={{ x: x * 100, y: F }} />
      </div>
      <VizControls>
        <Slider label={t('Load F')} value={F} min={0} max={12} step={0.5} unit="N" onChange={setF} />
        <Slider label={t('Spring constant k')} value={k} min={50} max={200} step={10} unit="N/m" onChange={setK} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Extension x'), value: `${fmt(x * 100, 1)} cm`, tone: C.amber },
          { label: 'F / k', value: `${fmt(hooke * 100, 1)} cm` },
          { label: t('Energy stored ½kx²'), value: F <= limit ? `${fmt(0.5 * k * x * x, 3)} J` : '—' },
        ]}
      />
      {F > limit && <div className="viz-note">{t('Past the limit of proportionality: the extension is now larger than F / k, and Hooke’s law no longer applies.')}</div>}
    </div>
  );
}

function SpringOscillator() {
  const t = useT();
  const [m, setM] = useState(0.5);
  const [k, setK] = useState(100);
  const [A, setA] = useState(4);
  const [running, setRunning] = useState(true);
  const clock = useTicker(running);
  const omega = Math.sqrt(k / m);
  const T = (2 * Math.PI) / omega;
  // Slowed 4× so fast oscillations stay visible.
  const y = A * Math.cos(omega * clock.current * 0.25);
  const py = 120 + y * 8;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={t('Mass oscillating on a spring')}>
        <line x1={180} x2={300} y1={14} y2={14} stroke={C.text2} strokeWidth={4} />
        <polyline points={coil(240, 14, py)} fill="none" stroke={C.text} strokeWidth={2.5} />
        <rect x={215} y={py} width={50} height={26 + m * 14} rx={5} fill={C.primary} />
        <line x1={130} x2={350} y1={120} y2={120} stroke={C.text3} strokeDasharray="4 5" />
        <text x={356} y={124} fontSize="11" fill={C.text3}>
          {t('equilibrium')}
        </text>
        <line x1={320} x2={340} y1={120 - A * 8} y2={120 - A * 8} stroke={C.amber} />
        <line x1={320} x2={340} y1={120 + A * 8} y2={120 + A * 8} stroke={C.amber} />
      </svg>
      <VizControls>
        <Slider label={t('Mass m')} value={m} min={0.1} max={2} step={0.1} unit="kg" onChange={setM} />
        <Slider label={t('Spring constant k')} value={k} min={20} max={300} step={10} unit="N/m" onChange={setK} />
        <Slider label={t('Amplitude A')} value={A} min={1} max={8} step={0.5} unit="cm" onChange={setA} />
      </VizControls>
      <div className="row" style={{ justifyContent: 'center' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => setRunning(!running)}>
          {running ? t('Pause') : t('Play')}
        </button>
      </div>
      <Readouts
        items={[
          { label: 'T = 2π√(m/k)', value: `${fmt(T, 3)} s`, tone: C.primary },
          { label: t('Frequency f'), value: `${fmt(1 / T, 2)} Hz` },
          { label: t('Max speed Aω'), value: `${fmt((A / 100) * omega, 2)} m/s` },
        ]}
      />
      <div className="viz-note">{t('Change the amplitude: the period does not move. Only mass and stiffness set it. (Animation slowed 4×.)')}</div>
    </div>
  );
}

// ───────────── Refraction ─────────────
export const MEDIA = [
  { name: 'Air', n: 1.0 },
  { name: 'Water', n: 1.33 },
  { name: 'Glass', n: 1.5 },
  { name: 'Diamond', n: 2.42 },
];

export function RayDiagram({ n1, n2, angle, height = 250 }: { n1: number; n2: number; angle: number; height?: number }) {
  const t = useT();
  const r = refract(n1, n2, angle);
  const cx = 240;
  const cy = height / 2;
  const L = Math.min(cy - 10, 110);
  const rad = (d: number) => (d * Math.PI) / 180;
  const ix = cx - L * Math.sin(rad(angle));
  const iy = cy - L * Math.cos(rad(angle));
  const tint = (n: number) => `color-mix(in srgb, var(--chart-2) ${Math.round((n - 1) * 28)}%, var(--surface))`;
  return (
    <svg viewBox={`0 0 480 ${height}`} className="viz-svg" role="img" aria-label={t('Ray diagram of refraction at a boundary')}>
      <rect x={0} y={0} width={480} height={cy} fill={tint(n1)} />
      <rect x={0} y={cy} width={480} height={cy} fill={tint(n2)} />
      <line x1={0} x2={480} y1={cy} y2={cy} stroke={C.text2} strokeWidth={2} />
      <line x1={cx} x2={cx} y1={8} y2={height - 8} stroke={C.text3} strokeDasharray="5 5" />
      <text x={12} y={20} fontSize="12" fontWeight="700" fill={C.text2}>
        n₁ = {n1}
      </text>
      <text x={12} y={height - 10} fontSize="12" fontWeight="700" fill={C.text2}>
        n₂ = {n2}
      </text>
      <Arrow x1={ix} y1={iy} x2={cx} y2={cy} color={C.amber} width={3.5} />
      {/* reflected ray: always present, full strength under total internal reflection */}
      <g opacity={r.totalInternalReflection ? 1 : Math.max(0.18, r.reflectance)}>
        <Arrow x1={cx} y1={cy} x2={cx + L * Math.sin(rad(angle))} y2={cy - L * Math.cos(rad(angle))} color={C.amber} width={r.totalInternalReflection ? 3.5 : 2} />
      </g>
      {r.refractedDeg !== null && <Arrow x1={cx} y1={cy} x2={cx + L * Math.sin(rad(r.refractedDeg))} y2={cy + L * Math.cos(rad(r.refractedDeg))} color={C.primary} width={3.5} />}
      <text x={cx - 8} y={cy - 46} textAnchor="end" fontSize="12" fontWeight="700" fill={C.amber}>
        θ₁ = {angle}°
      </text>
      {r.refractedDeg !== null ? (
        <text x={cx + 8} y={cy + 56} fontSize="12" fontWeight="700" fill={C.primary}>
          θ₂ = {fmt(r.refractedDeg, 1)}°
        </text>
      ) : (
        <text x={cx} y={cy + 40} textAnchor="middle" fontSize="13" fontWeight="800" fill={C.red}>
          {t('Total internal reflection')}
        </text>
      )}
    </svg>
  );
}

export function Refraction() {
  const t = useT();
  const [angle, setAngle] = useState(35);
  const [a, setA] = useState(0);
  const [b, setB] = useState(1);
  const n1 = MEDIA[a].n;
  const n2 = MEDIA[b].n;
  const r = refract(n1, n2, angle);
  return (
    <div className="stack">
      <RayDiagram n1={n1} n2={n2} angle={angle} />
      <VizControls>
        <Slider label={t('Angle of incidence θ₁')} value={angle} min={0} max={89} unit="°" onChange={setAngle} />
        <MediumPicker label={t('Top medium')} value={a} onChange={setA} />
        <MediumPicker label={t('Bottom medium')} value={b} onChange={setB} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Refraction angle θ₂'), value: r.refractedDeg === null ? '—' : `${fmt(r.refractedDeg, 1)}°`, tone: C.primary },
          { label: t('Critical angle'), value: r.criticalDeg === null ? t('none (n₁ ≤ n₂)') : `${fmt(r.criticalDeg, 1)}°` },
          { label: t('Light reflected'), value: `${fmt(r.reflectance * 100, 1)} %` },
        ]}
      />
    </div>
  );
}

export function MediumPicker({ label, value, onChange }: { label: string; value: number; onChange: (i: number) => void }) {
  const t = useT();
  return (
    <label className="slider">
      <span className="slider-head">
        <span>{label}</span>
        <span className="slider-value">n = {MEDIA[value].n}</span>
      </span>
      <select className="input select" value={value} onChange={(e) => onChange(Number(e.target.value))} aria-label={label}>
        {MEDIA.map((m, i) => (
          <option key={m.name} value={i}>
            {t(m.name)} (n = {m.n})
          </option>
        ))}
      </select>
    </label>
  );
}

// ───────────── Superposition ─────────────
export function WavePlot({ A1, A2, phaseDeg, wavelength = 4, f = 0.4, running = true, height = 240 }: { A1: number; A2: number; phaseDeg: number; wavelength?: number; f?: number; running?: boolean; height?: number }) {
  const t = useT();
  const clock = useTicker(running);
  const phi = (phaseDeg * Math.PI) / 180;
  const window = 12;
  const X = (x: number) => 20 + (x / window) * 440;
  const row = height / 3;
  const scale = row / 2 / 4.6;
  const line = (fn: (x: number) => number, mid: number) =>
    Array.from({ length: 220 }, (_, i) => {
      const x = (i / 219) * window;
      return `${X(x).toFixed(1)},${(mid - fn(x) * scale).toFixed(1)}`;
    }).join(' ');
  const w1 = (x: number) => A1 * Math.sin(2 * Math.PI * (x / wavelength - f * clock.current));
  const w2 = (x: number) => A2 * Math.sin(2 * Math.PI * (x / wavelength - f * clock.current) + phi);
  const labels = [t('Wave 1'), t('Wave 2'), t('Resultant')];
  return (
    <svg viewBox={`0 0 480 ${height}`} className="viz-svg" role="img" aria-label={t('Two waves and their sum')}>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <line x1={20} x2={460} y1={row * (i + 0.5)} y2={row * (i + 0.5)} stroke={C.grid} />
          <text x={22} y={row * i + 14} fontSize="11" fontWeight="700" fill={[C.blue, C.amber, C.primary][i]}>
            {labels[i]}
          </text>
        </g>
      ))}
      <polyline points={line(w1, row * 0.5)} fill="none" stroke={C.blue} strokeWidth={2.5} />
      <polyline points={line(w2, row * 1.5)} fill="none" stroke={C.amber} strokeWidth={2.5} />
      <polyline points={line((x) => (w1(x) + w2(x)) / 2, row * 2.5)} fill="none" stroke={C.primary} strokeWidth={3} />
    </svg>
  );
}

export function Superposition() {
  const t = useT();
  const [A1, setA1] = useState(3);
  const [A2, setA2] = useState(3);
  const [phase, setPhase] = useState(0);
  const r = superpose(A1, A2, (phase * Math.PI) / 180);
  const kind = r.amplitude > A1 + A2 - 0.05 ? t('Constructive') : r.amplitude < Math.abs(A1 - A2) + 0.05 ? t('Destructive') : t('Partial');
  return (
    <div className="stack">
      <WavePlot A1={A1} A2={A2} phaseDeg={phase} />
      <VizControls>
        <Slider label={t('Amplitude of wave 1')} value={A1} min={0} max={4} step={0.5} unit="cm" onChange={setA1} />
        <Slider label={t('Amplitude of wave 2')} value={A2} min={0} max={4} step={0.5} unit="cm" onChange={setA2} />
        <Slider label={t('Phase difference')} value={phase} min={0} max={360} step={15} unit="°" onChange={setPhase} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Resultant amplitude'), value: `${fmt(r.amplitude, 2)} cm`, tone: C.primary },
          { label: t('Interference'), value: kind },
          { label: t('Path difference'), value: `${fmt(phase / 360, 2)} λ` },
        ]}
      />
      <div className="viz-note">{t('The resultant is drawn at half scale so that it fits when the waves add fully.')}</div>
    </div>
  );
}

// ───────────── Gas law ─────────────
export function GasLaw() {
  const t = useT();
  const [V, setV] = useState(2);
  const [T, setT] = useState(300);
  const n = 0.08; // mol
  const p = (n * 8.314 * T) / (V / 1000);
  const parts = useRef<{ x: number; y: number; dx: number; dy: number }[]>([]);
  if (!parts.current.length) {
    parts.current = Array.from({ length: 36 }, () => {
      const a = Math.random() * Math.PI * 2;
      return { x: Math.random(), y: Math.random(), dx: Math.cos(a), dy: Math.sin(a) };
    });
  }
  const [, force] = useState(0);
  const W = 90 + V * 80;
  useAnimationFrame((dt) => {
    const sp = Math.sqrt(T / 300) * 0.5;
    for (const q of parts.current) {
      q.x += (q.dx * sp * dt * 330) / W;
      q.y += q.dy * sp * dt * 2;
      if (q.x < 0 || q.x > 1) (q.dx *= -1), (q.x = Math.max(0, Math.min(1, q.x)));
      if (q.y < 0 || q.y > 1) (q.dy *= -1), (q.y = Math.max(0, Math.min(1, q.y)));
    }
    force((x) => x + 1);
  }, true);
  const heat = Math.min(1, (T - 100) / 500);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 200" className="viz-svg" role="img" aria-label={t('Gas in a cylinder with a movable piston')}>
        <rect x={40} y={30} width={W} height={140} fill={C.surface2} />
        <path d={`M${40 + 330} 30 H40 V170 H${40 + 330}`} fill="none" stroke={C.text2} strokeWidth={3} />
        <rect x={40 + W} y={30} width={12} height={140} fill={C.text2} />
        <line x1={52 + W} x2={440} y1={100} y2={100} stroke={C.text2} strokeWidth={5} />
        {parts.current.map((q, i) => (
          <circle key={i} cx={46 + q.x * (W - 12)} cy={36 + q.y * 128} r={4.5} fill={`color-mix(in srgb, var(--danger) ${Math.round(heat * 100)}%, var(--chart-2))`} />
        ))}
      </svg>
      <VizControls>
        <Slider label={t('Volume V')} value={V} min={0.5} max={3} step={0.1} unit="L" onChange={setV} />
        <Slider label={t('Temperature T')} value={T} min={100} max={600} step={10} unit="K" onChange={setT} />
      </VizControls>
      <Readouts
        items={[
          { label: 'p = nRT / V', value: `${fmt(p / 1000, 1)} kPa`, tone: C.primary },
          { label: 'p·V', value: `${fmt((p * V) / 1000, 1)} J` },
          { label: 'p / T', value: `${fmt(p / T, 1)} Pa/K` },
        ]}
      />
      <div className="viz-note">{t('At a fixed temperature the product pV stays the same; at a fixed volume the ratio p/T stays the same. (0.08 mol of ideal gas.)')}</div>
    </div>
  );
}

// ───────────── Heat conduction ─────────────
const MATERIALS = [
  { name: 'Copper', k: 400 },
  { name: 'Glass', k: 0.8 },
  { name: 'Brick', k: 0.6 },
  { name: 'Wood', k: 0.15 },
  { name: 'Still air', k: 0.025 },
];

export function HeatTransfer() {
  const t = useT();
  const [mat, setMat] = useState(2);
  const [d, setD] = useState(10);
  const [dT, setDT] = useState(20);
  const clock = useTicker();
  const P = (MATERIALS[mat].k * 1 * dT) / (d / 100);
  const w = 20 + d * 5;
  const speed = Math.min(3, 0.15 + Math.log10(1 + P) * 0.5);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 170" className="viz-svg" role="img" aria-label={t('Heat flowing through a wall')}>
        <rect x={0} y={20} width={240 - w / 2} height={130} fill="var(--danger-soft)" />
        <rect x={240 + w / 2} y={20} width={240 - w / 2} height={130} fill="var(--info-soft)" />
        <rect x={240 - w / 2} y={20} width={w} height={130} fill={C.surface3} stroke={C.text2} strokeWidth={2} />
        <text x={60} y={90} fontSize="13" fontWeight="800" fill={C.red}>
          {t('warm')}
        </text>
        <text x={400} y={90} fontSize="13" fontWeight="800" fill={C.blue}>
          {t('cold')}
        </text>
        {dT > 0 &&
          [50, 85, 120].map((y, i) => {
            const ph = (clock.current * speed + i * 0.33) % 1;
            const x = 240 - w / 2 - 30 + ph * (w + 60);
            return <Arrow key={y} x1={x - 14} y1={y} x2={x + 6} y2={y} color={C.amber} width={3} head={8} />;
          })}
      </svg>
      <div className="segmented" style={{ alignSelf: 'center' }}>
        {MATERIALS.map((m, i) => (
          <button key={m.name} className={i === mat ? 'active' : ''} onClick={() => setMat(i)}>
            {t(m.name)}
          </button>
        ))}
      </div>
      <VizControls>
        <Slider label={t('Thickness d')} value={d} min={1} max={30} unit="cm" onChange={setD} />
        <Slider label={t('Temperature difference ΔT')} value={dT} min={0} max={40} unit="K" onChange={setDT} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Conductivity k'), value: `${MATERIALS[mat].k} W/(m·K)` },
          { label: 'P = kAΔT / d  (A = 1 m²)', value: `${fmt(P, P < 10 ? 2 : 0)} W`, tone: C.primary },
        ]}
      />
    </div>
  );
}

// ───────────── Circular orbits (Kepler's third law) ─────────────
export function Kepler() {
  const t = useT();
  const [rr, setRr] = useState(1.5);
  const clock = useTicker();
  const mu = G * EARTH.mass;
  const r = rr * EARTH.radius;
  const v = circularSpeed(mu, r);
  const T = circularPeriod(mu, r);
  const px = 24 + rr * 26;
  const ang = (clock.current * 2 * Math.PI) / (T / 1500);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 240" className="viz-svg" role="img" aria-label={t('Satellite in a circular orbit around the Earth')}>
        <circle cx={240} cy={120} r={px} fill="none" stroke={C.grid} strokeWidth={2} strokeDasharray="4 5" />
        <circle cx={240} cy={120} r={26} fill="var(--chart-2)" />
        <circle cx={240 + px * Math.cos(ang)} cy={120 - px * Math.sin(ang)} r={6} fill={C.amber} stroke={C.surface} strokeWidth={2} />
        <Arrow x1={240 + px * Math.cos(ang)} y1={120 - px * Math.sin(ang)} x2={240 + px * Math.cos(ang) - Math.sin(ang) * v * 0.004} y2={120 - px * Math.sin(ang) - Math.cos(ang) * v * 0.004} color={C.primary} width={2.5} head={7} />
      </svg>
      <VizControls>
        <Slider label={t('Orbit radius')} value={rr} min={1.05} max={7} step={0.05} unit={t('Earth radii')} onChange={setRr} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Height above surface'), value: `${fmt((r - EARTH.radius) / 1000, 0)} km` },
          { label: 'v = √(GM/r)', value: `${fmt(v / 1000, 2)} km/s`, tone: C.primary },
          { label: 'T = 2π√(r³/GM)', value: T > 7200 ? `${fmt(T / 3600, 2)} h` : `${fmt(T / 60, 1)} min` },
          { label: 'T² / r³', value: `${(T * T / r ** 3).toExponential(2)} s²/m³` },
        ]}
      />
      <div className="viz-note">{t('T²/r³ never changes: that constant is Kepler’s third law. At 6.6 Earth radii the period is 24 hours — a geostationary orbit.')}</div>
    </div>
  );
}

// ───────────── Radioactive decay ─────────────
export function Decay() {
  const t = useT();
  const N0 = 100;
  const [state, setState] = useState<{ alive: boolean[]; history: number[] }>({ alive: Array(N0).fill(true), history: [N0] });
  const step = () =>
    setState((s) => {
      // Each surviving nucleus independently has a 50% chance to decay in one half-life.
      const alive = s.alive.map((a) => a && Math.random() >= 0.5);
      return { alive, history: [...s.history, alive.filter(Boolean).length] };
    });
  const n = state.history.length - 1;
  const remaining = state.history[n];
  return (
    <div className="stack">
      <div className="grid-2">
        <div className="decay-grid" role="img" aria-label={t('{n} of 100 nuclei have not decayed', { n: remaining })}>
          {state.alive.map((a, i) => (
            <span key={i} className={a ? 'alive' : ''} />
          ))}
        </div>
        <Chart
          series={[
            { points: Array.from({ length: 33 }, (_, i) => [i / 4, N0 * 0.5 ** (i / 4)] as [number, number]), label: t('expected'), dashed: true, color: 'var(--text-3)' },
            { points: state.history.map((v, i) => [i, v] as [number, number]), label: t('this sample'), dots: true },
          ]}
          xLabel={t('half-lives elapsed')}
          yLabel={t('nuclei remaining')}
          xMax={8}
          yMax={100}
          height={210}
          legend
        />
      </div>
      <div className="row" style={{ justifyContent: 'center' }}>
        <button className="btn btn-primary btn-sm" onClick={step} disabled={n >= 8 || remaining === 0}>
          {t('Wait one half-life')}
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => setState({ alive: Array(N0).fill(true), history: [N0] })}>
          <RotateCcw size={16} /> {t('Reset')}
        </button>
      </div>
      <Readouts
        items={[
          { label: t('Half-lives elapsed'), value: n },
          { label: t('Remaining (this sample)'), value: remaining, tone: C.primary },
          { label: t('Expected N₀(½)ⁿ'), value: fmt(N0 * 0.5 ** n, 1) },
        ]}
      />
      <div className="viz-note">{t('Reset and repeat: the exact numbers differ every time because decay is random, yet they always follow the curve closely.')}</div>
    </div>
  );
}
