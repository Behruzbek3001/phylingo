import { tNow } from '../i18n';
import { useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Slider } from '../components/Slider';
import { Arrow, C, Readouts, VizControls, fmt } from './shared';
import { useAnimationFrame } from '../utils/hooks';

function useTicker() {
  const t = useRef(0);
  const [, force] = useState(0);
  useAnimationFrame((dt) => {
    t.current += dt;
    force((n) => n + 1);
  }, true);
  return t;
}

// ───────────── Coulomb ─────────────
export function Charges() {
  const [q1, setQ1] = useState(3);
  const [q2, setQ2] = useState(-2);
  const [r, setR] = useState(0.3);
  const k = 8.99e9;
  const F = (k * q1 * 1e-6 * q2 * 1e-6) / (r * r);
  const attract = F < 0;
  const len = F === 0 ? 0 : Math.min(110, 16 + Math.log10(1 + Math.abs(F) * 10) * 30);
  const sep = 60 + r * 300;
  const x1 = 240 - sep / 2;
  const x2 = 240 + sep / 2;
  const ball = (x: number, q: number) => (
    <g>
      <circle cx={x} cy={100} r={14 + Math.abs(q) * 3} fill={q > 0 ? 'var(--danger)' : q < 0 ? 'var(--chart-2)' : C.surface3} />
      <text x={x} y={106} textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">
        {q > 0 ? '+' : q < 0 ? '−' : '0'}
      </text>
    </g>
  );
  return (
    <div className="stack">
      <svg viewBox="0 0 480 190" className="viz-svg" role="img" aria-label={tNow('Two point charges and the forces between them')}>
        <line x1={x1} x2={x2} y1={160} y2={160} stroke={C.text3} />
        <text x={240} y={178} textAnchor="middle" fontSize="11" fill={C.text3}>
          r = {r} m
        </text>
        {len > 0 && (
          <>
            <Arrow x1={x1} y1={100} x2={x1 + (attract ? len : -len)} y2={100} color={C.text} width={3} />
            <Arrow x1={x2} y1={100} x2={x2 + (attract ? -len : len)} y2={100} color={C.text} width={3} />
          </>
        )}
        {ball(x1, q1)}
        {ball(x2, q2)}
        <text x={240} y={28} textAnchor="middle" fontSize="14" fontWeight="800" fill={F === 0 ? C.text3 : attract ? C.green : C.red}>
          {F === 0 ? tNow('No force') : attract ? tNow('Unlike charges attract') : tNow('Like charges repel')}
        </text>
      </svg>
      <VizControls>
        <Slider label="Charge q₁" value={q1} min={-5} max={5} unit="μC" onChange={setQ1} />
        <Slider label="Charge q₂" value={q2} min={-5} max={5} unit="μC" onChange={setQ2} />
        <Slider label="Separation r" value={r} min={0.1} max={1} step={0.05} unit="m" onChange={setR} />
      </VizControls>
      <Readouts
        items={[
          { label: 'Force on each', value: `${fmt(Math.abs(F), 3)} N`, tone: C.primary },
          { label: 'F × r² (constant)', value: `${fmt(Math.abs(F) * r * r, 4)} N·m²` },
        ]}
      />
    </div>
  );
}

// ───────────── Circuit ─────────────
type Pt = [number, number];
function pathLength(p: Pt[]) {
  let L = 0;
  for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
  return L;
}
function pointAt(p: Pt[], d: number): Pt {
  for (let i = 1; i < p.length; i++) {
    const seg = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (d <= seg) {
      const f = d / seg;
      return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f];
    }
    d -= seg;
  }
  return p[p.length - 1];
}

function Resistor({ x, y, label, heat, vertical }: { x: number; y: number; label: string; heat: number; vertical?: boolean }) {
  const w = 64;
  const h = 22;
  return (
    <g transform={`translate(${x} ${y}) ${vertical ? 'rotate(90)' : ''}`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill={`color-mix(in srgb, var(--danger) ${Math.round(heat * 70)}%, var(--surface))`} stroke={C.text} strokeWidth={2} />
      <text x={0} y={vertical ? -18 : -18} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.text2} transform={vertical ? 'rotate(-90) translate(34 22)' : undefined}>
        {label}
      </text>
    </g>
  );
}

export function Circuit({ params }: { params?: Record<string, number | string> }) {
  const initial = (params?.mode as string) ?? 'single';
  const [mode, setMode] = useState<'single' | 'series' | 'parallel'>(initial as 'single');
  const [V, setV] = useState(6);
  const [R1, setR1] = useState(4);
  const [R2, setR2] = useState(12);
  const t = useTicker();

  let I = 0;
  let I1 = 0;
  let I2 = 0;
  let Rt = R1;
  if (mode === 'single') {
    Rt = R1;
    I = I1 = V / R1;
  } else if (mode === 'series') {
    Rt = R1 + R2;
    I = I1 = I2 = V / Rt;
  } else {
    Rt = 1 / (1 / R1 + 1 / R2);
    I1 = V / R1;
    I2 = V / R2;
    I = I1 + I2;
  }
  const P = V * I;
  // Conventional current: out of + terminal (top of battery), clockwise.
  const outer: Pt[] = [[60, 150], [60, 50], [420, 50], [420, 200], [60, 200], [60, 150]];
  const branch2: Pt[] = [[150, 50], [150, 130], [330, 130], [330, 50]];
  const L = pathLength(outer);
  const L2 = pathLength(branch2);
  // In parallel, the junctions at x = 150 and x = 330 split the total current between the branches.
  const mainPath: Pt[] = [[330, 50], [420, 50], [420, 200], [60, 200], [60, 50], [150, 50]];
  const branch1: Pt[] = [[150, 50], [330, 50]];
  const speed = 26; // px per second per amp
  const dots = (path: Pt[], len: number, current: number, n: number, offset = 0) =>
    Array.from({ length: n }, (_, i) => {
      const d = (((i / n) * len + t.current * current * speed + offset) % len + len) % len;
      const [x, y] = pointAt(path, d);
      return <circle key={i} cx={x} cy={y} r={3.5} fill={C.amber} />;
    });
  const maxP = 144;
  return (
    <div className="stack">
      {initial !== 'single' && (
        <div className="segmented" style={{ alignSelf: 'center' }}>
          {(['series', 'parallel'] as const).map((m) => (
            <button key={m} className={mode === m ? 'active' : ''} onClick={() => setMode(m)}>
              {m === 'series' ? 'Series' : 'Parallel'}
            </button>
          ))}
        </div>
      )}
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={`${mode} circuit`}>
        <polyline points={outer.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.text2} strokeWidth={3} />
        {mode === 'parallel' && <polyline points={branch2.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.text2} strokeWidth={3} />}
        {/* battery */}
        <rect x={40} y={112} width={40} height={42} fill={C.surface} />
        <line x1={44} x2={76} y1={120} y2={120} stroke={C.text} strokeWidth={4} />
        <line x1={52} x2={68} y1={132} y2={132} stroke={C.text} strokeWidth={4} />
        <line x1={44} x2={76} y1={140} y2={140} stroke={C.text} strokeWidth={4} />
        <line x1={52} x2={68} y1={152} y2={152} stroke={C.text} strokeWidth={4} />
        <text x={92} y={140} fontSize="13" fontWeight="800" fill={C.text}>
          {V} V
        </text>
        {mode === 'parallel' ? (
          <>
            {dots(mainPath, pathLength(mainPath), I, 15)}
            {dots(branch1, pathLength(branch1), I1, 4)}
            {dots(branch2, L2, I2, 7)}
          </>
        ) : (
          dots(outer, L, I, 18)
        )}
        {mode === 'single' && <Resistor x={240} y={50} label={`R = ${R1} Ω`} heat={Math.min(1, P / maxP)} />}
        {mode === 'series' && (
          <>
            <Resistor x={180} y={50} label={`R₁ = ${R1} Ω`} heat={Math.min(1, (I * I * R1) / maxP)} />
            <Resistor x={320} y={50} label={`R₂ = ${R2} Ω`} heat={Math.min(1, (I * I * R2) / maxP)} />
          </>
        )}
        {mode === 'parallel' && (
          <>
            <Resistor x={240} y={50} label={`R₁ = ${R1} Ω · ${fmt(I1)} A`} heat={Math.min(1, (V * I1) / maxP)} />
            <Resistor x={240} y={130} label={`R₂ = ${R2} Ω · ${fmt(I2)} A`} heat={Math.min(1, (V * I2) / maxP)} />
          </>
        )}
        <g transform="translate(420 125)">
          <circle r={18} fill={C.surface} stroke={C.text} strokeWidth={2} />
          <text y={5} textAnchor="middle" fontSize="14" fontWeight="800" fill={C.text}>
            A
          </text>
          <text x={-26} y={5} textAnchor="end" fontSize="12" fontWeight="700" fill={C.primary}>
            {fmt(I)} A
          </text>
        </g>
      </svg>
      <VizControls>
        <Slider label="Voltage V" value={V} min={0} max={12} step={0.5} unit="V" onChange={setV} />
        <Slider label={mode === 'single' ? 'Resistance R' : 'R₁'} value={R1} min={1} max={24} unit="Ω" onChange={setR1} />
        {mode !== 'single' && <Slider label="R₂" value={R2} min={1} max={24} unit="Ω" onChange={setR2} />}
      </VizControls>
      <Readouts
        items={[
          { label: 'Total resistance', value: `${fmt(Rt)} Ω` },
          { label: 'Current I = V/R', value: `${fmt(I, 3)} A`, tone: C.primary },
          ...(mode === 'series' ? [{ label: 'V₁ / V₂', value: `${fmt(I * R1)} V / ${fmt(I * R2)} V` }] : []),
          ...(mode === 'parallel' ? [{ label: 'I₁ + I₂', value: `${fmt(I1)} + ${fmt(I2)} A` }] : []),
          { label: 'Power P = VI', value: `${fmt(P)} W`, tone: C.amber },
        ]}
      />
      <div className="viz-note">Dots show conventional current (from + to −); their speed is proportional to the current.</div>
    </div>
  );
}

// ───────────── Orbit / circular motion ─────────────
export function Orbit({ params }: { params?: Record<string, number | string> }) {
  return params?.mode === 'circular' ? <Whirl /> : <Gravity />;
}

function Gravity() {
  const [r, setR] = useState(2);
  const t = useTicker();
  const g0 = 9.81;
  const m = 1000;
  const F = (m * g0) / (r * r);
  const v = 7.91 / Math.sqrt(r); // km/s, circular orbit speed in Earth radii
  const R = 26;
  const px = 46 * r;
  const ang = t.current * 0.9 * r ** -1.5;
  const sx = 240 + px * Math.cos(ang);
  const sy = 120 + px * Math.sin(ang) * 0.55;
  const len = Math.min(px - R, 14 + (F / (m * g0)) * 70);
  const ux = (240 - sx) / Math.hypot(240 - sx, 120 - sy);
  const uy = (120 - sy) / Math.hypot(240 - sx, 120 - sy);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 240" className="viz-svg" role="img" aria-label={tNow('Satellite orbiting Earth')}>
        <ellipse cx={240} cy={120} rx={px} ry={px * 0.55} fill="none" stroke={C.grid} strokeWidth={2} strokeDasharray="4 5" />
        <circle cx={240} cy={120} r={R} fill="var(--chart-2)" />
        <text x={240} y={124} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
          Earth
        </text>
        <Arrow x1={sx} y1={sy} x2={sx + ux * len} y2={sy + uy * len} color={C.red} width={3} />
        <circle cx={sx} cy={sy} r={7} fill={C.amber} stroke={C.surface} strokeWidth={2} />
      </svg>
      <VizControls>
        <Slider label="Orbit radius" value={r} min={1.1} max={5} step={0.1} unit="Earth radii" onChange={setR} />
      </VizControls>
      <Readouts
        items={[
          { label: 'Force on 1000 kg satellite', value: `${fmt(F, 0)} N`, tone: C.red },
          { label: 'g at this distance', value: `${fmt(g0 / (r * r))} N/kg` },
          { label: 'Orbital speed', value: `${fmt(v)} km/s` },
        ]}
      />
      <div className="viz-note">{tNow('Double the radius and the force drops to a quarter — the inverse-square law. Further satellites also orbit more slowly.')}</div>
    </div>
  );
}

function Whirl() {
  const [v, setV] = useState(4);
  const [r, setR] = useState(0.8);
  const m = 0.5;
  const state = useRef({ ang: 0, released: false, x: 0, y: 0, vx: 0, vy: 0 });
  const [, force] = useState(0);
  const S = 110;
  useAnimationFrame((dt) => {
    const s = state.current;
    if (!s.released) s.ang += (v / r) * dt * 0.5;
    else {
      s.x += s.vx * dt * 0.5;
      s.y += s.vy * dt * 0.5;
    }
    force((n) => n + 1);
  }, true);
  const s = state.current;
  const bx = s.released ? s.x : r * Math.cos(s.ang);
  const by = s.released ? s.y : r * Math.sin(s.ang);
  const X = 240 + bx * S;
  const Y = 120 - by * S;
  const tx = -Math.sin(s.ang);
  const ty = Math.cos(s.ang);
  const release = () => {
    state.current = { ...s, released: true, x: bx, y: by, vx: v * tx, vy: v * ty };
  };
  const reset = () => (state.current = { ang: 0, released: false, x: 0, y: 0, vx: 0, vy: 0 });
  const offscreen = Math.abs(X - 240) > 300 || Math.abs(Y - 120) > 200;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 240" className="viz-svg" role="img" aria-label={tNow('Ball on a string in circular motion')}>
        <circle cx={240} cy={120} r={r * S} fill="none" stroke={C.grid} strokeWidth={2} strokeDasharray="4 5" />
        <circle cx={240} cy={120} r={4} fill={C.text} />
        {!s.released && <line x1={240} y1={120} x2={X} y2={Y} stroke={C.text3} strokeWidth={2} />}
        {!s.released && <Arrow x1={X} y1={Y} x2={X + tx * v * 12} y2={Y - ty * v * 12} color={C.blue} label="v" />}
        {!s.released && <Arrow x1={X} y1={Y} x2={X + (240 - X) * 0.45} y2={Y + (120 - Y) * 0.45} color={C.red} label="a" />}
        {!offscreen && <circle cx={X} cy={Y} r={9} fill={C.amber} stroke={C.surface} strokeWidth={2} />}
        {s.released && (
          <text x={240} y={228} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.primary}>
            Released: the ball flies off along the tangent
          </text>
        )}
      </svg>
      <VizControls>
        <Slider label="Speed v" value={v} min={1} max={8} step={0.5} unit="m/s" onChange={setV} />
        <Slider label="Radius r" value={r} min={0.4} max={1} step={0.05} unit="m" onChange={setR} />
      </VizControls>
      <div className="row" style={{ justifyContent: 'center' }}>
        <button className="btn btn-primary btn-sm" onClick={release} disabled={s.released}>
          Cut the string
        </button>
        <button className="btn btn-secondary btn-sm" onClick={reset}>
          <RotateCcw size={16} /> Reset
        </button>
      </div>
      <Readouts
        items={[
          { label: 'a = v²/r', value: `${fmt((v * v) / r)} m/s²`, tone: C.red },
          { label: 'Tension F = mv²/r (0.5 kg)', value: `${fmt((m * v * v) / r)} N` },
          { label: 'Period T = 2πr/v', value: `${fmt((2 * Math.PI * r) / v)} s` },
        ]}
      />
    </div>
  );
}

// ───────────── Gas particles ─────────────
export function GasParticles() {
  const [T, setT] = useState(300);
  const parts = useRef<{ x: number; y: number; dx: number; dy: number }[]>([]);
  if (!parts.current.length) {
    parts.current = Array.from({ length: 46 }, () => {
      const a = Math.random() * Math.PI * 2;
      const sp = 0.6 + Math.random() * 0.8;
      return { x: 20 + Math.random() * 300, y: 20 + Math.random() * 180, dx: Math.cos(a) * sp, dy: Math.sin(a) * sp };
    });
  }
  const [, force] = useState(0);
  const scale = Math.sqrt(T / 300) * 70;
  useAnimationFrame((dt) => {
    for (const p of parts.current) {
      p.x += p.dx * scale * dt;
      p.y += p.dy * scale * dt;
      if (p.x < 16 || p.x > 324) (p.dx *= -1), (p.x = Math.max(16, Math.min(324, p.x)));
      if (p.y < 16 || p.y > 204) (p.dy *= -1), (p.y = Math.max(16, Math.min(204, p.y)));
    }
    force((n) => n + 1);
  }, true);
  const kB = 1.38e-23;
  const mN2 = 4.65e-26;
  const vrms = Math.sqrt((3 * kB * T) / mN2);
  const heat = Math.min(1, T / 600);
  const thermo = useMemo(() => ({ h: 150 }), []);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={tNow('Gas particles in a box')}>
        <rect x={10} y={10} width={320} height={200} rx={10} fill="none" stroke={C.text2} strokeWidth={3} />
        {parts.current.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={5} fill={`color-mix(in srgb, var(--danger) ${Math.round(heat * 100)}%, var(--chart-2))`} />
        ))}
        <g transform="translate(400 20)">
          <rect x={-8} y={0} width={16} height={thermo.h} rx={8} fill={C.surface2} stroke={C.border} />
          <rect x={-5} y={thermo.h - heat * (thermo.h - 6) - 3} width={10} height={heat * (thermo.h - 6)} rx={5} fill={C.red} />
          <circle cx={0} cy={thermo.h + 10} r={14} fill={C.red} />
          <text x={22} y={thermo.h - heat * thermo.h + 4} fontSize="12" fontWeight="700" fill={C.text}>
            {T} K
          </text>
        </g>
      </svg>
      <VizControls>
        <Slider label="Temperature" value={T} min={50} max={600} step={10} unit="K" onChange={setT} />
      </VizControls>
      <Readouts
        items={[
          { label: 'Celsius', value: `${fmt(T - 273.15, 1)} °C` },
          { label: 'Average KE = (3/2)kT', value: `${fmt(1.5 * kB * T * 1e21, 2)} × 10⁻²¹ J`, tone: C.primary },
          { label: 'Typical N₂ speed', value: `${fmt(vrms, 0)} m/s` },
        ]}
      />
      <div className="viz-note">{tNow('Temperature is a measure of the average kinetic energy of the particles. At 0 K it would reach its minimum.')}</div>
    </div>
  );
}

// ───────────── Magnetic field of a wire ─────────────
export function MagneticField() {
  const [I, setI] = useState(5);
  const t = useTicker();
  const dir = Math.sign(I) || 1;
  const B = (2e-7 * Math.abs(I)) / 0.01; // tesla at 1 cm
  const strength = Math.min(1, Math.abs(I) / 10);
  const rings = [36, 64, 94];
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={tNow('Magnetic field circles around a current-carrying wire')}>
        {rings.map((r, i) => {
          const op = I === 0 ? 0.1 : strength * (1 - i * 0.25);
          const marks = 6;
          return (
            <g key={r} opacity={Math.max(0.12, op)}>
              <circle cx={240} cy={115} r={r} fill="none" stroke={C.primary} strokeWidth={2.5} />
              {I !== 0 &&
                Array.from({ length: marks }, (_, k) => {
                  // Arrowheads drift around the circle to show direction (anticlockwise for current out of the page).
                  const a = (k / marks) * Math.PI * 2 + t.current * 0.6 * dir * (1 - i * 0.2);
                  const x = 240 + r * Math.cos(a);
                  const y = 115 - r * Math.sin(a);
                  const tx = -Math.sin(a) * dir;
                  const ty = -Math.cos(a) * dir;
                  return <Arrow key={k} x1={x - tx * 8} y1={y - ty * 8} x2={x + tx * 6} y2={y + ty * 6} color={C.primary} width={2.5} head={8} />;
                })}
            </g>
          );
        })}
        <circle cx={240} cy={115} r={14} fill={C.surface} stroke={C.text} strokeWidth={3} />
        {I > 0 ? (
          <circle cx={240} cy={115} r={4} fill={C.text} />
        ) : I < 0 ? (
          <g stroke={C.text} strokeWidth={3}>
            <line x1={233} y1={108} x2={247} y2={122} />
            <line x1={247} y1={108} x2={233} y2={122} />
          </g>
        ) : null}
        <text x={240} y={224} textAnchor="middle" fontSize="12" fill={C.text3}>
          {I > 0 ? 'Current out of the screen (•): field anticlockwise' : I < 0 ? 'Current into the screen (×): field clockwise' : 'No current, no field'}
        </text>
      </svg>
      <VizControls>
        <Slider label="Current I" value={I} min={-10} max={10} unit="A" onChange={setI} />
      </VizControls>
      <Readouts
        items={[
          { label: 'B at 1 cm = μ₀I / 2πr', value: `${fmt(B * 1e6, 0)} μT`, tone: C.primary },
          { label: 'Earth’s field (for scale)', value: '≈ 50 μT' },
        ]}
      />
      <div className="viz-note">Right-hand grip rule: point your thumb along the current; your fingers curl the way the field circulates.</div>
    </div>
  );
}

// ───────────── Photoelectric effect ─────────────
const h = 6.626e-34;
const eV = 1.602e-19;
const PHI = 2.28; // sodium work function, eV
function lightColor(f14: number) {
  if (f14 < 4) return '#7f1d1d';
  if (f14 < 4.8) return '#ef4444';
  if (f14 < 5.1) return '#f97316';
  if (f14 < 5.3) return '#eab308';
  if (f14 < 6.1) return '#22c55e';
  if (f14 < 6.7) return '#3b82f6';
  if (f14 < 7.5) return '#8b5cf6';
  return '#a855f7';
}

export function Photoelectric() {
  const [f14, setF14] = useState(5);
  const [intensity, setIntensity] = useState(5);
  const t = useTicker();
  const E = (h * f14 * 1e14) / eV;
  const ke = E - PHI;
  const emits = ke > 0;
  const f0 = (PHI * eV) / h / 1e14;
  const color = lightColor(f14);
  const nPhotons = intensity * 2;
  const nElectrons = emits ? intensity : 0;
  const eSpeed = emits ? 40 + Math.sqrt(ke) * 90 : 0;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={tNow('Light shining on a metal surface')}>
        <rect x={300} y={30} width={24} height={170} rx={4} fill={C.text3} />
        <text x={312} y={20} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.text2}>
          sodium
        </text>
        {Array.from({ length: nPhotons }, (_, i) => {
          const phase = ((t.current * 0.7 + i / nPhotons) % 1) * 1;
          const x = 20 + phase * 270;
          const y = 45 + ((i * 37) % 150);
          const path = Array.from({ length: 9 }, (_, k) => `${k ? 'L' : 'M'}${x - 32 + k * 4},${y + Math.sin(k * 1.6) * 5}`).join('');
          return <path key={i} d={path} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" />;
        })}
        {Array.from({ length: nElectrons }, (_, i) => {
          const phase = (t.current * (eSpeed / 150) + i / Math.max(1, nElectrons)) % 1;
          const x = 330 + phase * 140;
          const y = 50 + ((i * 53) % 140) - phase * 20;
          return <circle key={i} cx={x} cy={y} r={5} fill="var(--chart-2)" />;
        })}
        {!emits && (
          <text x={400} y={115} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.red}>
            no electrons
          </text>
        )}
      </svg>
      <VizControls>
        <Slider label="Frequency" value={f14} min={3.5} max={12} step={0.1} unit="× 10¹⁴ Hz" onChange={setF14} />
        <Slider label="Brightness" value={intensity} min={1} max={10} unit="" onChange={setIntensity} />
      </VizControls>
      <Readouts
        items={[
          { label: 'Photon energy hf', value: `${fmt(E)} eV` },
          { label: 'Work function', value: `${PHI} eV` },
          { label: 'Threshold f₀', value: `${fmt(f0)} × 10¹⁴ Hz` },
          { label: 'Max electron KE', value: emits ? `${fmt(ke)} eV` : '—', tone: emits ? C.primary : C.red },
        ]}
      />
      <div className="viz-note">{tNow('Brightness changes how many photons arrive — and so how many electrons escape — but not each electron’s energy. Below f₀, nothing escapes at any brightness.')}</div>
    </div>
  );
}
