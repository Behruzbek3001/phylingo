import { tNow } from '../i18n';
import { useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { Arrow, C, Readouts, VizControls, fmt } from './shared';
import { useAnimationFrame } from '../utils/hooks';
import { useT } from '../i18n';

type P = { params?: Record<string, number | string> };

function useClock(running = true) {
  const t = useRef(0);
  const [, force] = useState(0);
  useAnimationFrame((dt) => {
    t.current += dt;
    force((n) => n + 1);
  }, running);
  return t;
}

const G = 9.8;

// ───────────── Simple pendulum ─────────────
/**
 * θ(t) = θ₀ cos(2πt / T). The small-angle period is T₀ = 2π√(L/g); the swing itself uses the
 * series correction T ≈ T₀(1 + θ₀²/16 + 11θ₀⁴/3072), which is within 0.01 % of the exact
 * period up to 40°, so the readout can show how much the small-angle formula is off by.
 */
export function pendulumPeriod(L: number, ampDeg: number, g = G) {
  const t0 = 2 * Math.PI * Math.sqrt(L / g);
  const a = (ampDeg * Math.PI) / 180;
  return { t0, t: t0 * (1 + (a * a) / 16 + (11 * a ** 4) / 3072) };
}

export function PendulumViz() {
  const t = useT();
  const [L, setL] = useState(1.0);
  const [amp, setAmp] = useState(10);
  const clock = useClock();
  const { t0, t: T } = pendulumPeriod(L, amp);
  const theta = ((amp * Math.PI) / 180) * Math.cos((2 * Math.PI * clock.current) / T);
  const scale = 150; // px per metre
  const px = 240 + Math.sin(theta) * L * scale;
  const py = 24 + Math.cos(theta) * L * scale;
  const error = ((T - t0) / T) * 100;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 300" className="viz-svg" role="img" aria-label={t('A pendulum swinging from a stand')}>
        <rect x={150} y={14} width={180} height={10} rx={3} fill={C.text3} />
        <rect x={326} y={14} width={8} height={276} fill={C.text3} />
        <rect x={290} y={284} width={80} height={8} rx={3} fill={C.text3} />
        <line x1={240} y1={24} x2={240} y2={24 + L * scale + 20} stroke={C.grid} strokeDasharray="4 4" />
        <line x1={240} y1={24} x2={px} y2={py} stroke={C.text2} strokeWidth={2} />
        <circle cx={px} cy={py} r={14} fill={C.amber} stroke={C.text} strokeWidth={1.5} />
        <circle cx={240} cy={24} r={4} fill={C.text} />
      </svg>
      <VizControls>
        <Slider label={t('String length L')} value={L} min={0.2} max={1.6} step={0.1} unit="m" onChange={setL} />
        <Slider label={t('Release angle')} value={amp} min={2} max={40} step={1} unit="°" onChange={setAmp} />
      </VizControls>
      <Readouts
        items={[
          { label: 'T₀ = 2π√(L/g)', value: `${fmt(t0, 2)} s`, tone: C.primary },
          { label: t('Period at this angle'), value: `${fmt(T, 3)} s`, tone: C.blue },
          { label: t('Small-angle formula is off by'), value: `${fmt(error, 2)} %`, tone: amp <= 15 ? C.green : C.amber },
        ]}
      />
    </div>
  );
}

// ───────────── Single-slit diffraction ─────────────
/** Spread of a wave through a gap: first minimum at sin θ = λ / a. */
export function DiffractionViz() {
  const t = useT();
  const [gap, setGap] = useState(3);
  const [lambda, setLambda] = useState(1.5);
  const ratio = lambda / gap;
  const theta = ratio >= 1 ? 90 : (Math.asin(ratio) * 180) / Math.PI;
  const waves = Array.from({ length: 7 }, (_, i) => i);
  const spacing = lambda * 14; // px
  const cx = 150;
  const gapPx = gap * 14;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 240" className="viz-svg" role="img" aria-label={t('Waves spreading out after passing through a gap')}>
        {Array.from({ length: 5 }, (_, i) => (
          <line key={i} x1={30 + i * spacing} y1={30} x2={30 + i * spacing} y2={210} stroke={C.blue} strokeWidth={2} opacity={0.5} />
        ))}
        <rect x={cx - 4} y={10} width={8} height={120 - gapPx / 2 - 10} fill={C.text3} />
        <rect x={cx - 4} y={120 + gapPx / 2} width={8} height={230 - 120 - gapPx / 2} fill={C.text3} />
        {waves.map((i) => {
          const r = (i + 1) * spacing;
          const spread = Math.min(89, theta);
          const a = (spread * Math.PI) / 180;
          // Wavefronts beyond the gap: a straight part as wide as the gap, then arcs out to the spread angle.
          const x1 = cx + r * Math.cos(a);
          const y1 = 120 - gapPx / 2 - r * Math.sin(a);
          const x2 = cx + r * Math.cos(a);
          const y2 = 120 + gapPx / 2 + r * Math.sin(a);
          return <path key={i} d={`M${x1},${y1} A${r},${r} 0 0 1 ${cx + r},${120 - gapPx / 2} L${cx + r},${120 + gapPx / 2} A${r},${r} 0 0 1 ${x2},${y2}`} fill="none" stroke={C.primary} strokeWidth={2} opacity={1 - i * 0.11} />;
        })}
      </svg>
      <VizControls>
        <Slider label={t('Gap width a')} value={gap} min={1} max={8} step={0.5} unit={t('units')} onChange={setGap} />
        <Slider label={t('Wavelength λ')} value={lambda} min={0.5} max={4} step={0.25} unit={t('units')} onChange={setLambda} />
      </VizControls>
      <Readouts
        items={[
          { label: 'λ / a', value: fmt(ratio, 2), tone: C.primary },
          { label: t('Spread to first minimum'), value: ratio >= 1 ? t('spreads in all directions') : `${fmt(theta, 0)}°`, tone: C.blue },
        ]}
      />
    </div>
  );
}

// ───────────── Young’s double slit ─────────────
/** Fringe spacing Δy = λD/d; intensity cos²(π d y / λD). The pattern and the readout use the same numbers. */
export function DoubleSlitViz({ params }: P) {
  const t = useT();
  const [nm, setNm] = useState(Number(params?.nm ?? 600));
  const [dmm, setDmm] = useState(0.5);
  const [D, setD] = useState(2.0);
  const lambda = nm * 1e-9;
  const d = dmm * 1e-3;
  const dy = (lambda * D) / d; // metres
  const hue = nm < 450 ? 260 : nm < 495 ? 210 : nm < 570 ? 130 : nm < 590 ? 55 : nm < 620 ? 30 : 0;
  const screenHalf = 0.012; // the drawing shows ±12 mm of screen
  const bars = Array.from({ length: 160 }, (_, i) => {
    const y = -screenHalf + (i / 159) * 2 * screenHalf;
    const I = Math.cos((Math.PI * d * y) / (lambda * D)) ** 2;
    return { y, I };
  });
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={t('Bright and dark fringes on a screen from two slits')}>
        <rect x={20} y={95} width={30} height={30} rx={4} fill={`hsl(${hue} 85% 55%)`} />
        <line x1={50} y1={110} x2={130} y2={110} stroke={`hsl(${hue} 85% 55%)`} strokeWidth={3} opacity={0.6} />
        <rect x={130} y={20} width={8} height={80} fill={C.text3} />
        <rect x={130} y={104} width={8} height={12} fill={C.text3} />
        <rect x={130} y={120} width={8} height={80} fill={C.text3} />
        {bars.map((b, i) => (
          <rect key={i} x={380} y={20 + (i / 159) * 180} width={40} height={180 / 159 + 0.5} fill={`hsl(${hue} 85% ${8 + 55 * b.I}%)`} />
        ))}
        <text x={260} y={210} textAnchor="middle" fontSize="11" fill={C.text2}>
          D = {fmt(D, 1)} m
        </text>
        <text x={430} y={14} fontSize="11" fill={C.text2}>
          ±12 mm
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Wavelength λ')} value={nm} min={400} max={700} step={10} unit="nm" onChange={setNm} />
        <Slider label={t('Slit separation d')} value={dmm} min={0.2} max={1.0} step={0.05} unit="mm" onChange={setDmm} />
        <Slider label={t('Distance to screen D')} value={D} min={0.5} max={3} step={0.1} unit="m" onChange={setD} />
      </VizControls>
      <Readouts items={[{ label: 'Δy = λD / d', value: `${fmt(dy * 1000, 2)} mm`, tone: C.primary }]} />
    </div>
  );
}

// ───────────── I–V characteristics ─────────────
type Component = 'resistor' | 'lamp' | 'diode';
/**
 * Current through each component at voltage V (amperes). Resistor: 10 Ω. Lamp: I ∝ V^0.6, the usual
 * empirical fit for a tungsten filament, scaled to a 6 V, 0.25 A bulb. Diode: Shockley equation with
 * Iₛ = 1 nA and ideality factor 1.8 (a typical small silicon diode).
 */
export function ivCurrent(c: Component, V: number): number {
  if (c === 'resistor') return V / 10;
  if (c === 'lamp') return Math.sign(V) * 0.25 * (Math.abs(V) / 6) ** 0.6;
  return 1e-9 * (Math.exp(V / (1.8 * 0.02585)) - 1);
}
const IV_RANGE: Record<Component, { vMin: number; vMax: number; step: number; iMin: number; iMax: number; mA: boolean }> = {
  resistor: { vMin: -6, vMax: 6, step: 0.2, iMin: -0.7, iMax: 0.7, mA: false },
  lamp: { vMin: -6, vMax: 6, step: 0.2, iMin: -0.3, iMax: 0.3, mA: false },
  diode: { vMin: -2, vMax: 0.85, step: 0.01, iMin: -10, iMax: 100, mA: true },
};

export function IVCurveViz({ params }: P) {
  const t = useT();
  const [comp, setComp] = useState<Component>(((params?.component as Component) ?? 'resistor') as Component);
  const r = IV_RANGE[comp];
  const [V, setV] = useState(comp === 'diode' ? 0.7 : 3);
  const v = Math.min(r.vMax, Math.max(r.vMin, V));
  const I = ivCurrent(comp, v);
  const shown = (i: number) => (r.mA ? i * 1000 : i);
  const W = 480;
  const H = 250;
  const pad = 36;
  const x = (vv: number) => pad + ((vv - r.vMin) / (r.vMax - r.vMin)) * (W - 2 * pad);
  const y = (ii: number) => H - pad - ((Math.min(r.iMax, Math.max(r.iMin, shown(ii))) - r.iMin) / (r.iMax - r.iMin)) * (H - 2 * pad);
  const pts = Array.from({ length: 121 }, (_, k) => {
    const vv = r.vMin + (k / 120) * (r.vMax - r.vMin);
    return `${x(vv).toFixed(1)},${y(ivCurrent(comp, vv)).toFixed(1)}`;
  }).join(' ');
  const R = Math.abs(I) < 1e-6 ? null : v / I;
  const names: Record<Component, string> = { resistor: t('Resistor (10 Ω)'), lamp: t('Filament lamp (6 V, 0.25 A)'), diode: t('Silicon diode') };
  return (
    <div className="stack">
      <div className="segmented" style={{ alignSelf: 'center' }}>
        {(['resistor', 'lamp', 'diode'] as const).map((c) => (
          <button
            key={c}
            className={comp === c ? 'active' : ''}
            onClick={() => {
              setComp(c);
              setV(c === 'diode' ? 0.7 : 3);
            }}
          >
            {names[c]}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="viz-svg" role="img" aria-label={t('Current–voltage graph of the chosen component')}>
        <line x1={pad} y1={y(0)} x2={W - pad} y2={y(0)} stroke={C.text3} />
        <line x1={x(0)} y1={pad - 10} x2={x(0)} y2={H - pad} stroke={C.text3} />
        <text x={W - pad} y={y(0) - 6} textAnchor="end" fontSize="11" fill={C.text2}>
          V (V)
        </text>
        <text x={x(0) + 6} y={pad - 2} fontSize="11" fill={C.text2}>
          {r.mA ? tNow('I (mA)') : 'I (A)'}
        </text>
        <text x={pad} y={y(0) + 14} fontSize="10" fill={C.text3}>
          {r.vMin}
        </text>
        <text x={W - pad} y={y(0) + 14} textAnchor="end" fontSize="10" fill={C.text3}>
          {r.vMax}
        </text>
        <polyline points={pts} fill="none" stroke={C.primary} strokeWidth={2.5} />
        <line x1={x(v)} y1={y(0)} x2={x(v)} y2={y(I)} stroke={C.blue} strokeDasharray="3 3" />
        <circle cx={x(v)} cy={y(I)} r={6} fill={C.amber} stroke={C.text} strokeWidth={1.5} />
      </svg>
      <VizControls>
        <Slider label={t('Voltage V')} value={+v.toFixed(2)} min={r.vMin} max={r.vMax} step={r.step} unit="V" onChange={setV} />
      </VizControls>
      <Readouts
        items={[
          { label: 'I', value: r.mA ? `${fmt(I * 1000, 2)} mA` : `${fmt(I, 3)} A`, tone: C.primary },
          { label: 'R = V / I', value: R === null ? (Math.abs(v) < 1e-9 ? '—' : t('very large')) : `${fmt(R, 1)} Ω`, tone: C.blue },
        ]}
      />
    </div>
  );
}

// ───────────── Force on a current-carrying wire ─────────────
/**
 * Seen from above: the field runs left to right (N to S) in the plane of the screen and the wire lies
 * in the same plane at angle θ to it. F = I L × B is then perpendicular to the screen.
 */
export function WireForceViz() {
  const t = useT();
  const [B, setB] = useState(0.2);
  const [I, setI] = useState(3);
  const [deg, setDeg] = useState(90);
  const L = 0.5;
  const th = (deg * Math.PI) / 180;
  const F = B * I * L * Math.sin(th);
  // Current along (cos θ, sin θ) with y up and B along +x: L × B points into the screen for I > 0.
  const into = F > 0;
  const size = Math.min(1, Math.abs(F) / 1.25);
  const cx = 240;
  const cy = 120;
  const dx = Math.cos(th) * 90;
  const dy = -Math.sin(th) * 90;
  const dir = Math.sign(I) || 1;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 240" className="viz-svg" role="img" aria-label={t('A wire carrying a current between the poles of a magnet, seen from above')}>
        <rect x={10} y={30} width={50} height={180} rx={6} fill={C.red} opacity={0.85} />
        <rect x={420} y={30} width={50} height={180} rx={6} fill={C.blue} opacity={0.85} />
        <text x={35} y={126} textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff">
          N
        </text>
        <text x={445} y={126} textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff">
          S
        </text>
        {[60, 100, 140, 180].map((yy) => (
          <Arrow key={yy} x1={72} y1={yy} x2={410} y2={yy} color={C.grid} width={1.5} head={8} />
        ))}
        <line x1={cx - dx} y1={cy - dy} x2={cx + dx} y2={cy + dy} stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
        {I !== 0 && <Arrow x1={cx + dx * 0.35 * dir} y1={cy + dy * 0.35 * dir} x2={cx + dx * 0.85 * dir} y2={cy + dy * 0.85 * dir} color={C.text} width={2.5} head={10} />}
        {Math.abs(F) > 1e-9 && (
          <g>
            <circle cx={cx} cy={cy} r={10 + 16 * size} fill={C.surface} stroke={C.primary} strokeWidth={3} />
            {into ? (
              <g stroke={C.primary} strokeWidth={3}>
                <line x1={cx - 7 - 8 * size} y1={cy - 7 - 8 * size} x2={cx + 7 + 8 * size} y2={cy + 7 + 8 * size} />
                <line x1={cx + 7 + 8 * size} y1={cy - 7 - 8 * size} x2={cx - 7 - 8 * size} y2={cy + 7 + 8 * size} />
              </g>
            ) : (
              <circle cx={cx} cy={cy} r={4 + 3 * size} fill={C.primary} />
            )}
          </g>
        )}
        <text x={240} y={232} textAnchor="middle" fontSize="12" fill={C.text2}>
          {Math.abs(F) < 1e-9 ? t('No force: the wire is parallel to the field') : into ? t('Force into the screen (×)') : t('Force out of the screen (•)')}
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Field B')} value={B} min={0} max={0.5} step={0.05} unit="T" onChange={setB} />
        <Slider label={t('Current I')} value={I} min={-5} max={5} step={0.5} unit="A" onChange={setI} />
        <Slider label={t('Angle to the field θ')} value={deg} min={0} max={90} step={5} unit="°" onChange={setDeg} />
      </VizControls>
      <Readouts
        items={[
          { label: 'F = B I L sin θ', value: `${fmt(Math.abs(F), 3)} N`, tone: C.primary },
          { label: t('Length in the field L'), value: '0.50 m' },
        ]}
      />
    </div>
  );
}

// ───────────── AC generator ─────────────
/**
 * A coil of N = 100 turns and area A = 0.010 m² turning at frequency f in a uniform field B.
 * Flux Φ = BA cos(ωt), EMF ε = NBAω sin(ωt). The model runs at the chosen (slow) rate so it can be watched.
 */
export function GeneratorViz() {
  const t = useT();
  const [B, setB] = useState(0.2);
  const [f, setF] = useState(0.5);
  const clock = useClock();
  const N = 100;
  const A = 0.01;
  const w = 2 * Math.PI * f;
  const now = clock.current;
  const peak = N * B * A * w;
  const emf = peak * Math.sin(w * now);
  const a = w * now; // angle of the coil's normal from the field direction
  const cx = 120;
  const cy = 120;
  // The coil is seen edge-on: a segment perpendicular to its normal.
  const ux = -Math.sin(a) * 60;
  const uy = -Math.cos(a) * 60;
  const span = 4; // seconds shown on the trace
  const gx = 250;
  const gw = 220;
  const maxPeak = N * 0.5 * A * 2 * Math.PI * 2; // largest peak the sliders allow
  const gy = (e: number) => 120 - (e / maxPeak) * 90;
  const trace = Array.from({ length: 121 }, (_, k) => {
    const tt = now - span + (k / 120) * span;
    return `${(gx + (k / 120) * gw).toFixed(1)},${gy(peak * Math.sin(w * tt)).toFixed(1)}`;
  }).join(' ');
  return (
    <div className="stack">
      <svg viewBox="0 0 480 240" className="viz-svg" role="img" aria-label={t('A coil turning between magnet poles, with a graph of the voltage it produces')}>
        <rect x={10} y={50} width={36} height={140} rx={5} fill={C.red} opacity={0.85} />
        <rect x={194} y={50} width={36} height={140} rx={5} fill={C.blue} opacity={0.85} />
        <text x={28} y={126} textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff">
          N
        </text>
        <text x={212} y={126} textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff">
          S
        </text>
        {[80, 120, 160].map((yy) => (
          <line key={yy} x1={50} y1={yy} x2={190} y2={yy} stroke={C.grid} strokeDasharray="4 4" />
        ))}
        <line x1={cx - ux} y1={cy - uy} x2={cx + ux} y2={cy + uy} stroke={C.amber} strokeWidth={7} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={4} fill={C.text} />
        <line x1={gx} y1={30} x2={gx} y2={210} stroke={C.text3} />
        <line x1={gx} y1={120} x2={gx + gw} y2={120} stroke={C.text3} />
        <polyline points={trace} fill="none" stroke={C.primary} strokeWidth={2.5} />
        <circle cx={gx + gw} cy={gy(emf)} r={5} fill={C.amber} />
        <text x={gx + 4} y={26} fontSize="11" fill={C.text2}>
          ε (V)
        </text>
        <text x={gx + gw} y={136} textAnchor="end" fontSize="11" fill={C.text2}>
          t
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Field B')} value={B} min={0.05} max={0.5} step={0.05} unit="T" onChange={setB} />
        <Slider label={t('Rotation rate f')} value={f} min={0.2} max={2} step={0.1} unit="Hz" onChange={setF} />
      </VizControls>
      <Readouts
        items={[
          { label: 'ε₀ = N B A ω', value: `${fmt(peak, 2)} V`, tone: C.primary },
          { label: 'ε', value: `${fmt(emf, 2)} V`, tone: C.blue },
          { label: 'N, A', value: '100, 0.010 m²' },
        ]}
      />
      <div className="viz-note">{t('Mains generators turn at 50 Hz; this model is slowed down so you can watch each turn.')}</div>
    </div>
  );
}

// ───────────── Heating curve of water ─────────────
/** 1.0 kg of ice at −20 °C heated to steam at 120 °C. Textbook constants; heat losses ignored. */
const HC = { cIce: 2100, cWater: 4200, cSteam: 2010, Lf: 3.34e5, Lv: 2.26e6 };
const HC_SEG = [HC.cIce * 20, HC.Lf, HC.cWater * 100, HC.Lv, HC.cSteam * 20];
const HC_TOTAL = HC_SEG.reduce((a, b) => a + b, 0);
export function heatingState(Q: number): { T: number; phase: 0 | 1 | 2 | 3 | 4; frac: number } {
  let q = Math.max(0, Math.min(HC_TOTAL, Q));
  const starts = [-20, 0, 0, 100, 100];
  const slopes = [1 / HC.cIce, 0, 1 / HC.cWater, 0, 1 / HC.cSteam];
  for (let i = 0; i < 5; i++) {
    if (q <= HC_SEG[i] || i === 4) return { T: starts[i] + slopes[i] * q, phase: i as 0 | 1 | 2 | 3 | 4, frac: q / HC_SEG[i] };
    q -= HC_SEG[i];
  }
  return { T: 120, phase: 4, frac: 1 };
}
export function HeatingCurveViz() {
  const t = useT();
  const [kJ, setKJ] = useState(500);
  const st = heatingState(kJ * 1000);
  const W = 480;
  const H = 240;
  const x = (q: number) => 40 + (q / HC_TOTAL) * (W - 60);
  const y = (T: number) => H - 30 - ((T + 30) / 160) * (H - 50);
  const pts = Array.from({ length: 301 }, (_, k) => {
    const q = (k / 300) * HC_TOTAL;
    return `${x(q).toFixed(1)},${y(heatingState(q).T).toFixed(1)}`;
  }).join(' ');
  const phases = [t('ice warming'), t('ice melting: ice and water at 0 °C'), t('water warming'), t('water boiling: water and steam at 100 °C'), t('steam warming')];
  return (
    <div className="stack">
      <svg viewBox={`0 0 ${W} ${H}`} className="viz-svg" role="img" aria-label={t('Temperature of water against the energy supplied, from ice to steam')}>
        <line x1={40} y1={y(-30)} x2={W - 20} y2={y(-30)} stroke={C.text3} />
        <line x1={40} y1={y(-30)} x2={40} y2={10} stroke={C.text3} />
        {[0, 100].map((T) => (
          <g key={T}>
            <line x1={40} y1={y(T)} x2={W - 20} y2={y(T)} stroke={C.grid} strokeDasharray="4 4" />
            <text x={34} y={y(T) + 4} textAnchor="end" fontSize="10" fill={C.text2}>
              {T} °C
            </text>
          </g>
        ))}
        <polyline points={pts} fill="none" stroke={C.primary} strokeWidth={2.5} />
        <circle cx={x(kJ * 1000)} cy={y(st.T)} r={6} fill={C.amber} stroke={C.text} strokeWidth={1.5} />
        <text x={W - 20} y={y(-30) + 16} textAnchor="end" fontSize="10" fill={C.text2}>
          Q (kJ)
        </text>
        <text x={46} y={18} fontSize="10" fill={C.text2}>
          T (°C)
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Energy supplied Q')} value={kJ} min={0} max={Math.round(HC_TOTAL / 1000)} step={10} unit="kJ" onChange={setKJ} />
      </VizControls>
      <Readouts
        items={[
          { label: 'T', value: `${fmt(st.T, 1)} °C`, tone: C.primary },
          { label: t('What is happening'), value: phases[st.phase], tone: C.blue },
        ]}
      />
      <div className="viz-note">{t('1.0 kg of water. Flat parts: Q = mL, the temperature does not change. Sloped parts: Q = mcΔT.')}</div>
    </div>
  );
}

// ───────────── Thermal radiation ─────────────
const SIGMA = 5.67e-8;
const WIEN = 2.898e-3;
export function RadiationViz() {
  const t = useT();
  const [T, setT] = useState(600);
  const [surf, setSurf] = useState<'black' | 'shiny'>('black');
  const eps = surf === 'black' ? 0.97 : 0.05;
  const P = eps * SIGMA * T ** 4; // W per m²
  const lmax = (WIEN / T) * 1e6; // μm
  // Visible glow only above ~800 K (Draper point); colour runs from dull red to yellow-white.
  const glow = T < 800 ? 0 : Math.min(1, (T - 800) / 2200);
  const fill = T < 800 ? C.text3 : `hsl(${10 + 40 * glow} 95% ${35 + 40 * glow}%)`;
  const rays = Math.max(1, Math.min(12, Math.round(Math.log10(P) * 2)));
  return (
    <div className="stack">
      <div className="segmented" style={{ alignSelf: 'center' }}>
        <button className={surf === 'black' ? 'active' : ''} onClick={() => setSurf('black')}>
          {t('Matt black (ε = 0.97)')}
        </button>
        <button className={surf === 'shiny' ? 'active' : ''} onClick={() => setSurf('shiny')}>
          {t('Polished metal (ε = 0.05)')}
        </button>
      </div>
      <svg viewBox="0 0 480 200" className="viz-svg" role="img" aria-label={t('A hot block giving off radiation')}>
        {Array.from({ length: rays }, (_, i) => {
          const a = (i / rays) * Math.PI * 2;
          const r1 = 52;
          const r2 = 52 + 18 + 30 * (surf === 'black' ? 1 : 0.3);
          return <Arrow key={i} x1={240 + Math.cos(a) * r1} y1={100 + Math.sin(a) * r1} x2={240 + Math.cos(a) * r2} y2={100 + Math.sin(a) * r2} color={T < 800 ? C.red : C.amber} width={2} head={7} />;
        })}
        <rect x={200} y={60} width={80} height={80} rx={6} fill={surf === 'black' ? (T < 800 ? '#222' : fill) : '#c9ccd1'} stroke={C.text} strokeWidth={1.5} />
      </svg>
      <VizControls>
        <Slider label={t('Temperature T')} value={T} min={300} max={3000} step={50} unit="K" onChange={setT} />
      </VizControls>
      <Readouts
        items={[
          { label: 'P / A = εσT⁴', value: `${fmt(P, 0)} W/m²`, tone: C.primary },
          { label: 'λ_max = b / T', value: `${fmt(lmax, 2)} μm`, tone: C.blue },
          { label: t('Visible glow'), value: T < 800 ? t('none: infrared only') : t('yes') },
        ]}
      />
    </div>
  );
}

// ───────────── Buoyancy ─────────────
export function BuoyancyViz() {
  const t = useT();
  const [rho, setRho] = useState(600);
  const [fluid, setFluid] = useState(1000);
  const V = 0.001; // m³ (1 litre block)
  const g = 9.8;
  const W = rho * V * g;
  const floats = rho < fluid;
  const frac = floats ? rho / fluid : 1;
  const up = fluid * V * frac * g;
  const top = 70; // water surface y
  const side = 70; // block size in px
  const blockY = floats ? top - side * (1 - frac) : 200 - side;
  const fluids: [number, string][] = [
    [800, t('Oil')],
    [1000, t('Fresh water')],
    [1030, t('Sea water')],
  ];
  const scale = 3.5; // px per newton
  return (
    <div className="stack">
      <div className="segmented" style={{ alignSelf: 'center' }}>
        {fluids.map(([d, name]) => (
          <button key={d} className={fluid === d ? 'active' : ''} onClick={() => setFluid(d)}>
            {name}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 480 250" className="viz-svg" role="img" aria-label={t('A block in a tank of liquid with its weight and upthrust')}>
        <rect x={120} y={top} width={240} height={130} fill={C.blue} opacity={0.25} />
        <rect x={120} y={20} width={240} height={180} fill="none" stroke={C.text2} strokeWidth={2} />
        <rect x={240 - side / 2} y={blockY} width={side} height={side} rx={4} fill={C.amber} stroke={C.text} strokeWidth={1.5} />
        {/* Both forces drawn beside the block, from its middle, to the same scale. */}
        <Arrow x1={240 + side / 2 + 16} y1={blockY + side / 2} x2={240 + side / 2 + 16} y2={blockY + side / 2 + W * scale} color={C.red} width={3} head={9} />
        <text x={240 + side / 2 + 8} y={blockY + side / 2 + W * scale + 14} fontSize="12" fontWeight={700} fill={C.red}>
          W
        </text>
        <Arrow x1={240 + side / 2 + 40} y1={blockY + side / 2} x2={240 + side / 2 + 40} y2={blockY + side / 2 - up * scale} color={C.primary} width={3} head={9} />
        <text x={240 + side / 2 + 48} y={blockY + side / 2 - up * scale + 4} fontSize="12" fontWeight={700} fill={C.primary}>
          {t('upthrust')}
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Density of the block')} value={rho} min={200} max={2000} step={50} unit="kg/m³" onChange={setRho} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Weight W = ρVg'), value: `${fmt(W, 2)} N`, tone: C.red },
          { label: t('Upthrust = ρ_fluid V_sub g'), value: `${fmt(up, 2)} N`, tone: C.primary },
          { label: t('Fraction under the surface'), value: floats ? `${fmt(frac * 100, 0)} %` : t('sinks (100 % under)'), tone: C.blue },
        ]}
      />
      <div className="viz-note">{t('Block volume: 1.0 litre. A floating block sinks until the liquid it displaces weighs as much as it does.')}</div>
    </div>
  );
}

// ───────────── Hydrogen energy levels ─────────────
const hydrogenLevel = (n: number) => -13.6 / (n * n);
export function photonFromTransition(upper: number, lower: number) {
  const dE = hydrogenLevel(upper) - hydrogenLevel(lower); // eV
  return { dE, nm: 1240 / dE };
}
export function EnergyLevelsViz() {
  const t = useT();
  const [upper, setUpper] = useState(3);
  const [lower, setLower] = useState(2);
  const lo = Math.min(lower, upper - 1);
  const { dE, nm } = photonFromTransition(upper, lo);
  const region = nm < 380 ? t('ultraviolet') : nm > 750 ? t('infrared') : t('visible');
  const hue = nm < 450 ? 270 : nm < 495 ? 220 : nm < 570 ? 130 : nm < 590 ? 55 : nm < 620 ? 30 : 0;
  const colour = nm < 380 ? C.text2 : nm > 750 ? C.red : `hsl(${hue} 85% 50%)`;
  // Levels are placed on a logarithmic scale of |E| so the crowded upper ones stay apart; the labels give the exact energies.
  const top = Math.log10(13.6 / 36);
  const bottom = Math.log10(13.6);
  const ys = (E: number) => 20 + ((Math.log10(-E) - top) / (bottom - top)) * 190;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={t('Energy levels of hydrogen with a transition and the photon it gives out')}>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <g key={n}>
            <line x1={60} y1={ys(hydrogenLevel(n))} x2={300} y2={ys(hydrogenLevel(n))} stroke={n === upper || n === lo ? C.text : C.text3} strokeWidth={n === upper || n === lo ? 2.5 : 1.5} />
            <text x={54} y={ys(hydrogenLevel(n)) + 4} textAnchor="end" fontSize="10" fill={C.text2}>
              n = {n}
            </text>
            <text x={306} y={ys(hydrogenLevel(n)) + 4} fontSize="10" fill={C.text3}>
              {fmt(hydrogenLevel(n), 2)} eV
            </text>
          </g>
        ))}
        <Arrow x1={180} y1={ys(hydrogenLevel(upper))} x2={180} y2={ys(hydrogenLevel(lo))} color={C.primary} width={3} head={10} />
        <path
          d={Array.from({ length: 40 }, (_, k) => `${k === 0 ? 'M' : 'L'}${200 + k * 5},${(ys(hydrogenLevel(upper)) + ys(hydrogenLevel(lo))) / 2 + Math.sin(k * 1.2) * 6}`).join(' ')}
          fill="none"
          stroke={colour}
          strokeWidth={2.5}
        />
      </svg>
      <VizControls>
        <Slider label={t('Upper level')} value={upper} min={2} max={6} step={1} unit="" onChange={setUpper} />
        <Slider label={t('Lower level')} value={lo} min={1} max={upper - 1} step={1} unit="" onChange={setLower} />
      </VizControls>
      <Readouts
        items={[
          { label: 'ΔE = E₂ − E₁', value: `${fmt(dE, 2)} eV`, tone: C.primary },
          { label: 'λ = hc / ΔE', value: `${fmt(nm, 0)} nm`, tone: C.blue },
          { label: t('Region'), value: region },
        ]}
      />
      <div className="viz-note">{t('Hydrogen: Eₙ = −13.6 eV / n². The levels are spaced on a logarithmic scale so the upper ones can be seen; the energies shown are exact.')}</div>
    </div>
  );
}

// ───────────── Binding energy per nucleon ─────────────
/** Measured binding energies per nucleon (MeV), rounded. */
export const NUCLIDES: { name: string; A: number; b: number }[] = [
  { name: '²H', A: 2, b: 1.112 },
  { name: '³H', A: 3, b: 2.827 },
  { name: '⁴He', A: 4, b: 7.074 },
  { name: '⁶Li', A: 6, b: 5.332 },
  { name: '¹²C', A: 12, b: 7.68 },
  { name: '¹⁶O', A: 16, b: 7.976 },
  { name: '⁴⁰Ca', A: 40, b: 8.551 },
  { name: '⁵⁶Fe', A: 56, b: 8.79 },
  { name: '⁹²Kr', A: 92, b: 8.513 },
  { name: '¹⁴¹Ba', A: 141, b: 8.326 },
  { name: '²⁰⁸Pb', A: 208, b: 7.867 },
  { name: '²³⁵U', A: 235, b: 7.591 },
  { name: '²³⁸U', A: 238, b: 7.57 },
];
export function BindingEnergyViz() {
  const t = useT();
  const [i, setI] = useState(7);
  const n = NUCLIDES[i];
  // A square-root scale for A spreads out the light nuclei, where the curve changes fastest.
  const x = (A: number) => 60 + Math.sqrt(A / 240) * 390;
  const y = (b: number) => 205 - (b / 9.5) * 165;
  const labelled = new Set(['²H', '⁴He', '¹²C', '⁵⁶Fe', '¹⁴¹Ba', '²³⁵U']);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 240" className="viz-svg" role="img" aria-label={t('Binding energy per nucleon against nucleon number')}>
        <line x1={60} y1={205} x2={460} y2={205} stroke={C.text3} />
        <line x1={60} y1={205} x2={60} y2={30} stroke={C.text3} />
        {[2, 4, 6, 8].map((b) => (
          <g key={b}>
            <line x1={56} y1={y(b)} x2={460} y2={y(b)} stroke={C.grid} strokeDasharray="3 4" />
            <text x={52} y={y(b) + 4} textAnchor="end" fontSize="10" fill={C.text2}>
              {b}
            </text>
          </g>
        ))}
        <polyline points={NUCLIDES.map((p) => `${x(p.A)},${y(p.b)}`).join(' ')} fill="none" stroke={C.grid} strokeWidth={2} />
        {NUCLIDES.map((p, k) => (
          <g key={p.name}>
            <circle cx={x(p.A)} cy={y(p.b)} r={k === i ? 7 : 4} fill={k === i ? C.amber : C.primary} />
            {(labelled.has(p.name) || k === i) && (
              <text x={x(p.A) + (p.A < 5 ? 10 : 0)} y={y(p.b) + (p.A < 5 ? 4 : -11)} textAnchor={p.A < 5 ? 'start' : 'middle'} fontSize="11" fontWeight={k === i ? 700 : 400} fill={k === i ? C.text : C.text2}>
                {p.name}
              </text>
            )}
          </g>
        ))}
        <Arrow x1={x(235) - 4} y1={y(7.3)} x2={x(120)} y2={y(7.9)} color={C.blue} width={2} head={8} />
        <text x={(x(235) + x(120)) / 2} y={y(7.3) + 18} textAnchor="middle" fontSize="11" fill={C.blue}>
          {t('fission')}
        </text>
        <Arrow x1={x(2.6)} y1={y(2.6)} x2={x(3.6)} y2={y(6.2)} color={C.red} width={2} head={8} />
        <text x={x(3.6) + 14} y={y(4.6)} fontSize="11" fill={C.red}>
          {t('fusion')}
        </text>
        <text x={64} y={22} fontSize="10" fill={C.text2}>
          {t('MeV per nucleon')}
        </text>
        <text x={458} y={222} textAnchor="end" fontSize="10" fill={C.text2}>
          {t('nucleon number A (square-root scale)')}
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Nucleus')} value={i} min={0} max={NUCLIDES.length - 1} step={1} unit="" format={(v) => NUCLIDES[v].name} onChange={setI} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Binding energy per nucleon'), value: `${fmt(n.b, 2)} MeV`, tone: C.primary },
          { label: t('Total binding energy'), value: `${fmt(n.b * n.A, 0)} MeV`, tone: C.blue },
        ]}
      />
    </div>
  );
}

// ───────────── Climbing flight ─────────────
/** Steady climb: T − D = W sin γ, rate of climb = v sin γ. Weight and drag fixed for clarity. */
export function ClimbViz() {
  const t = useT();
  const [T, setT] = useState(2.5);
  const [v, setV] = useState(40);
  const W = 10; // kN
  const D = 1.0; // kN
  const s = Math.max(-0.35, Math.min(0.45, (T - D) / W));
  const gamma = (Math.asin(s) * 180) / Math.PI;
  const roc = v * s;
  const g = Math.asin(s);
  const x0 = 60;
  const y0 = 180;
  const len = 360;
  const x1 = x0 + Math.cos(g) * len;
  const y1 = y0 - Math.sin(g) * len;
  const px = x0 + Math.cos(g) * len * 0.6;
  const py = y0 - Math.sin(g) * len * 0.6;
  const deg = -gamma;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={t('An aircraft on a straight climbing or descending path')}>
        <line x1={20} y1={y0} x2={460} y2={y0} stroke={C.grid} strokeDasharray="4 4" />
        <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={C.primary} strokeWidth={2.5} />
        <g transform={`translate(${px} ${py}) rotate(${deg})`}>
          <path d="M -26 0 L 22 0 L 30 -3 L 22 -6 L -18 -6 Z" fill={C.text2} />
          <path d="M -4 -4 L -14 -18 L -6 -18 L 6 -4 Z" fill={C.text3} />
          <path d="M -24 -5 L -30 -16 L -24 -16 L -18 -5 Z" fill={C.text3} />
        </g>
        <text x={x0} y={y0 + 22} fontSize="12" fill={C.text2}>
          γ = {fmt(gamma, 1)}°
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Thrust T')} value={T} min={0} max={5} step={0.1} unit="kN" onChange={setT} />
        <Slider label={t('Airspeed')} value={v} min={25} max={70} step={1} unit="m/s" onChange={setV} />
      </VizControls>
      <Readouts
        items={[
          { label: 'sin γ = (T − D) / W', value: fmt(s, 3), tone: C.primary },
          { label: t('Rate of climb = v sin γ'), value: `${fmt(roc, 1)} m/s`, tone: roc >= 0 ? C.green : C.red },
          { label: 'W, D', value: '10 kN, 1.0 kN' },
        ]}
      />
      <div className="viz-note">{t('With the engine off (T = 0) the aircraft glides: sin γ = −D / W, so it travels about 10 m forward for every metre it descends.')}</div>
    </div>
  );
}

// ───────────── Banked turn ─────────────
/** Coordinated level turn: L cos φ = W, L sin φ = m v² / r, so n = 1 / cos φ and r = v² / (g tan φ). */
export function TurnViz() {
  const t = useT();
  const [bank, setBank] = useState(30);
  const [v, setV] = useState(60);
  const phi = (bank * Math.PI) / 180;
  const n = 1 / Math.cos(phi);
  const r = bank === 0 ? Infinity : (v * v) / (9.8 * Math.tan(phi));
  const cx = 240;
  const cy = 130;
  const Llen = 55 * n;
  const lx = cx + Math.sin(phi) * Llen;
  const ly = cy - Math.cos(phi) * Llen;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 240" className="viz-svg" role="img" aria-label={t('An aircraft seen from behind, banked in a turn, with the forces on it')}>
        <g transform={`rotate(${bank} ${cx} ${cy})`}>
          <line x1={cx - 110} y1={cy} x2={cx + 110} y2={cy} stroke={C.text2} strokeWidth={6} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={14} fill={C.text3} />
          <line x1={cx} y1={cy - 14} x2={cx} y2={cy - 36} stroke={C.text2} strokeWidth={4} />
        </g>
        <Arrow x1={cx} y1={cy} x2={lx} y2={ly} color={C.green} width={3} head={10} />
        <text x={lx + 8} y={ly - 6} fontSize="12" fontWeight={700} fill={C.green}>
          {t('lift')}
        </text>
        <Arrow x1={cx} y1={cy} x2={cx} y2={cy + 55} color={C.amber} width={3} head={10} label={t('weight')} />
        {bank > 0 && <Arrow x1={cx} y1={ly} x2={lx} y2={ly} color={C.blue} width={2} head={8} />}
        {bank > 0 && (
          <g>
            <Arrow x1={20} y1={226} x2={46} y2={226} color={C.blue} width={2} head={7} />
            <text x={52} y={230} fontSize="11" fill={C.blue}>
              {t('towards the centre of the turn')}
            </text>
          </g>
        )}
      </svg>
      <VizControls>
        <Slider label={t('Bank angle φ')} value={bank} min={0} max={70} step={5} unit="°" onChange={setBank} />
        <Slider label={t('Airspeed')} value={v} min={30} max={120} step={5} unit="m/s" onChange={setV} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Load factor n = 1 / cos φ'), value: `${fmt(n, 2)} g`, tone: C.primary },
          { label: 'r = v² / (g tan φ)', value: bank === 0 ? t('straight line') : r >= 1000 ? `${fmt(r / 1000, 2)} km` : `${fmt(r, 0)} m`, tone: C.blue },
          { label: t('Stall speed rises by √n'), value: `× ${fmt(Math.sqrt(n), 2)}` },
        ]}
      />
    </div>
  );
}

// ───────────── Wind triangle ─────────────
/** Ground velocity = air velocity + wind velocity. The aircraft heads due north. */
export function AirspeedViz() {
  const t = useT();
  const [va, setVa] = useState(200);
  const [w, setW] = useState(50);
  const [from, setFrom] = useState(270);
  const to = ((from + 180) * Math.PI) / 180;
  const we = w * Math.sin(to);
  const wn = w * Math.cos(to);
  const ge = we;
  const gn = va + wn;
  const gs = Math.hypot(ge, gn);
  const drift = (Math.atan2(ge, gn) * 180) / Math.PI;
  const s = 0.6; // px per km/h
  const ox = 200;
  const oy = 215;
  const ax = ox;
  const ay = oy - va * s;
  const wx = ax + we * s;
  const wy = ay - wn * s;
  const names = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={t('Vector triangle of airspeed, wind and ground speed')}>
        <Arrow x1={ox} y1={oy} x2={ax} y2={ay} color={C.primary} width={3} head={10} />
        <text x={ox - 8} y={(oy + ay) / 2} textAnchor="end" fontSize="12" fontWeight={700} fill={C.primary}>
          {t('air')}
        </text>
        {w > 0 && <Arrow x1={ax} y1={ay} x2={wx} y2={wy} color={C.blue} width={3} head={10} />}
        {w > 0 && (
          <text x={(ax + wx) / 2} y={Math.min(ay, wy) - 10} textAnchor="middle" fontSize="12" fontWeight={700} fill={C.blue}>
            {t('wind')}
          </text>
        )}
        <Arrow x1={ox} y1={oy} x2={wx} y2={wy} color={C.amber} width={3} head={10} />
        <text x={(ox + wx) / 2 + (wx >= ox ? 12 : -12)} y={(oy + wy) / 2 + 20} textAnchor={wx >= ox ? 'start' : 'end'} fontSize="12" fontWeight={700} fill={C.amber}>
          {t('ground')}
        </text>
        <text x={440} y={30} textAnchor="middle" fontSize="12" fill={C.text2}>
          N ↑
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Airspeed (heading north)')} value={va} min={100} max={300} step={10} unit="km/h" onChange={setVa} />
        <Slider label={t('Wind speed')} value={w} min={0} max={100} step={5} unit="km/h" onChange={setW} />
        <Slider label={t('Wind from')} value={from} min={0} max={315} step={45} unit="" format={(v) => names[Math.round(v / 45) % 8]} onChange={setFrom} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Ground speed'), value: `${fmt(gs, 0)} km/h`, tone: C.amber },
          { label: t('Drift from heading'), value: `${fmt(Math.abs(drift), 1)}° ${drift > 0.05 ? t('right') : drift < -0.05 ? t('left') : ''}`, tone: C.blue },
        ]}
      />
    </div>
  );
}

// ───────────── Gravity with altitude ─────────────
const R_EARTH_KM = 6371;
export const gAtAltitude = (hKm: number) => 9.81 * (R_EARTH_KM / (R_EARTH_KM + hKm)) ** 2;
export function GravityAltitudeViz() {
  const t = useT();
  const [h, setH] = useState(400);
  const g = gAtAltitude(h);
  const scale = 230 / (R_EARTH_KM + 40000); // px per km
  const ex = 30 + R_EARTH_KM * scale;
  const presets: [number, string][] = [
    [400, t('Space station')],
    [20200, t('GPS satellites')],
    [35786, t('Geostationary')],
  ];
  return (
    <div className="stack">
      <svg viewBox="0 0 480 200" className="viz-svg" role="img" aria-label={t('The Earth and a satellite at a chosen height, with the strength of gravity there')}>
        <circle cx={ex} cy={100} r={R_EARTH_KM * scale} fill={C.blue} opacity={0.75} />
        <line x1={ex + R_EARTH_KM * scale} y1={100} x2={ex + (R_EARTH_KM + h) * scale} y2={100} stroke={C.grid} strokeDasharray="4 4" />
        <circle cx={ex + (R_EARTH_KM + h) * scale} cy={100} r={6} fill={C.amber} stroke={C.text} />
        <rect x={420} y={20} width={24} height={160} fill={C.surface3} rx={4} />
        <rect x={420} y={20 + 160 * (1 - g / 9.81)} width={24} height={160 * (g / 9.81)} fill={C.primary} rx={4} />
        <text x={432} y={196} textAnchor="middle" fontSize="10" fill={C.text2}>
          g
        </text>
      </svg>
      <div className="segmented" style={{ alignSelf: 'center' }}>
        {presets.map(([km, name]) => (
          <button key={km} className={h === km ? 'active' : ''} onClick={() => setH(km)}>
            {name}
          </button>
        ))}
      </div>
      <VizControls>
        <Slider label={t('Height above the surface')} value={h} min={0} max={40000} step={100} unit="km" onChange={setH} />
      </VizControls>
      <Readouts
        items={[
          { label: 'g = g₀ (R / (R + h))²', value: `${fmt(g, 2)} m/s²`, tone: C.primary },
          { label: t('Compared with the surface'), value: `${fmt((g / 9.81) * 100, 1)} %`, tone: C.blue },
        ]}
      />
    </div>
  );
}

// ───────────── Elliptical orbit ─────────────
const GM_EARTH = 3.986e14;
export function orbitFromApsides(perigeeKm: number, apogeeKm: number) {
  const rp = (R_EARTH_KM + perigeeKm) * 1000;
  const ra = (R_EARTH_KM + apogeeKm) * 1000;
  const a = (rp + ra) / 2;
  const e = (ra - rp) / (ra + rp);
  const vp = Math.sqrt(GM_EARTH * (2 / rp - 1 / a));
  const va = Math.sqrt(GM_EARTH * (2 / ra - 1 / a));
  const T = 2 * Math.PI * Math.sqrt(a ** 3 / GM_EARTH);
  return { rp, ra, a, e, vp, va, T, energy: -GM_EARTH / (2 * a) };
}
export function EllipseOrbitViz({ params }: P) {
  const t = useT();
  const [peri, setPeri] = useState(Number(params?.perigee ?? 400));
  const [apo, setApo] = useState(Number(params?.apogee ?? 12000));
  const ap = Math.max(apo, peri);
  const o = orbitFromApsides(peri, ap);
  const clock = useClock();
  // The satellite follows Kepler's equation, sped up so one orbit takes about 8 s.
  const M = ((2 * Math.PI * clock.current) / 8) % (2 * Math.PI);
  let E = M;
  for (let k = 0; k < 8; k++) E = E - (E - o.e * Math.sin(E) - M) / (1 - o.e * Math.cos(E));
  const nu = 2 * Math.atan2(Math.sqrt(1 + o.e) * Math.sin(E / 2), Math.sqrt(1 - o.e) * Math.cos(E / 2));
  const r = o.a * (1 - o.e * Math.cos(E));
  const b = o.a * Math.sqrt(1 - o.e * o.e);
  // Fit the major axis (rp + ra) into 380 px and the minor axis into 200 px, perigee on the left.
  const k = Math.min(380 / (o.ra + o.rp), 100 / b);
  const fx = 50 + o.rp * k;
  const fy = 115;
  const sx = fx - r * Math.cos(nu) * k;
  const sy = fy + r * Math.sin(nu) * k;
  const cxE = fx + o.a * o.e * k; // the ellipse's centre lies a·e from the focus, towards apogee
  const reenters = peri < 120;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={t('An elliptical orbit around the Earth with perigee and apogee marked')}>
        <ellipse cx={cxE} cy={fy} rx={o.a * k} ry={b * k} fill="none" stroke={C.grid} strokeWidth={2} />
        <circle cx={fx} cy={fy} r={R_EARTH_KM * 1000 * k} fill={C.blue} opacity={0.75} />
        <circle cx={fx} cy={fy} r={(R_EARTH_KM + 120) * 1000 * k} fill="none" stroke={C.blue} strokeDasharray="2 3" opacity={0.6} />
        <circle cx={sx} cy={sy} r={5} fill={C.amber} stroke={C.text} />
        <text x={fx - o.rp * k - 4} y={fy + 4} textAnchor="end" fontSize="10" fill={C.text2}>
          {t('perigee')}
        </text>
        <text x={fx + o.ra * k + 4} y={fy + 4} fontSize="10" fill={C.text2}>
          {t('apogee')}
        </text>
        {reenters && (
          <text x={240} y={222} textAnchor="middle" fontSize="12" fill={C.red}>
            {t('Perigee inside the atmosphere: the spacecraft will re-enter')}
          </text>
        )}
      </svg>
      <VizControls>
        <Slider label={t('Perigee height')} value={peri} min={50} max={2000} step={10} unit="km" onChange={setPeri} />
        <Slider label={t('Apogee height')} value={ap} min={peri} max={40000} step={100} unit="km" onChange={setApo} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Speed at perigee'), value: `${fmt(o.vp / 1000, 2)} km/s`, tone: C.primary },
          { label: t('Speed at apogee'), value: `${fmt(o.va / 1000, 2)} km/s`, tone: C.blue },
          { label: t('Period'), value: o.T > 7200 ? `${fmt(o.T / 3600, 2)} h` : `${fmt(o.T / 60, 1)} min` },
          { label: 'E / m = −GM / 2a', value: `${fmt(o.energy / 1e6, 1)} MJ/kg` },
        ]}
      />
    </div>
  );
}
