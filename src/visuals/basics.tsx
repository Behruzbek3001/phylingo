import { tNow } from '../i18n';
import { useMemo, useState } from 'react';
import { Slider } from '../components/Slider';
import { Arrow, C, Readouts, VizControls, fmt } from './shared';
import { mulberry32 } from '../utils/random';

// ───────────── Scientific method ─────────────
const STAGES = [
  { name: 'Observe', text: 'Galileo noticed that heavy and light balls rolling down ramps seemed to speed up at the same rate.' },
  { name: 'Hypothesise', text: 'Hypothesis: without air resistance, all objects fall with the same acceleration, whatever their mass.' },
  { name: 'Predict', text: 'Prediction: a hammer and a feather dropped together in a vacuum will land at the same moment.' },
  { name: 'Experiment', text: 'In 1971, astronaut David Scott dropped a hammer and a feather on the airless Moon — on live TV.' },
  { name: 'Conclude', text: 'They landed together. The hypothesis survives — and new questions (why?) lead to the next cycle.' },
];

export function ScientificMethod() {
  const [active, setActive] = useState(0);
  const cx = 240;
  const cy = 125;
  const R = 92;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 250" className="viz-svg" role="img" aria-label={tNow('The scientific method cycle')}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.grid} strokeWidth={10} />
        {STAGES.map((s, i) => {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / STAGES.length;
          const x = cx + R * Math.cos(a);
          const y = cy + R * Math.sin(a);
          const on = i === active;
          return (
            <g key={s.name} onClick={() => setActive(i)} style={{ cursor: 'pointer' }} role="button" aria-label={s.name}>
              <circle cx={x} cy={y} r={on ? 30 : 25} fill={on ? C.primary : C.surface} stroke={on ? C.primary : C.border} strokeWidth={2} style={{ transition: 'all .2s' }} />
              <text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill={on ? 'var(--primary-text)' : C.text}>
                {i + 1}
              </text>
              <text x={x + (Math.cos(a) >= -0.01 ? 38 : -38)} y={y + 5} textAnchor={Math.cos(a) >= -0.01 ? 'start' : 'end'} fontSize="13" fontWeight="700" fill={on ? C.primary : C.text2}>
                {s.name}
              </text>
            </g>
          );
        })}
        <text x={cx} y={cy + 5} textAnchor="middle" fontSize="12" fill={C.text3} fontWeight="600">
          repeat ↻
        </text>
      </svg>
      <div className="viz-note">
        <strong>{STAGES[active].name}.</strong> {STAGES[active].text}
      </div>
      <div className="row" style={{ justifyContent: 'center' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => setActive((active + 1) % STAGES.length)}>
          Next stage →
        </button>
      </div>
    </div>
  );
}

// ───────────── Quantity anatomy ─────────────
const QUANTITIES = [
  { value: '9.8', unit: 'm/s²', name: 'Acceleration due to gravity', base: 'm · s⁻²', kind: 'Derived (length ÷ time²)' },
  { value: '1.2', unit: 'kg/m³', name: 'Density of air', base: 'kg · m⁻³', kind: 'Derived (mass ÷ length³)' },
  { value: '343', unit: 'm/s', name: 'Speed of sound in air', base: 'm · s⁻¹', kind: 'Derived (length ÷ time)' },
  { value: '50', unit: 'N', name: 'A firm push', base: 'kg · m · s⁻²', kind: 'Derived (mass × length ÷ time²)' },
  { value: '1.5', unit: 'A', name: 'Current in a phone charger', base: 'A', kind: 'Base quantity (electric current)' },
];

export function QuantityAnatomy() {
  const [i, setI] = useState(0);
  const q = QUANTITIES[i];
  return (
    <div className="stack">
      <div className="segmented" style={{ alignSelf: 'center' }}>
        {QUANTITIES.map((x, j) => (
          <button key={x.unit} className={i === j ? 'active' : ''} onClick={() => setI(j)}>
            {x.unit}
          </button>
        ))}
      </div>
      <div className="anatomy">
        <div className="anatomy-part">
          <span className="anatomy-big">{q.value}</span>
          <span className="eyebrow">{tNow('numerical value')}</span>
        </div>
        <span className="anatomy-times">×</span>
        <div className="anatomy-part unit">
          <span className="anatomy-big">{q.unit}</span>
          <span className="eyebrow">{tNow('unit')}</span>
        </div>
      </div>
      <Readouts
        items={[
          { label: 'Quantity', value: q.name },
          { label: 'In SI base units', value: <span className="math">{q.base}</span> },
          { label: 'Type', value: q.kind },
        ]}
      />
    </div>
  );
}

// ───────────── Prefix scale ─────────────
const PREFIXES = [
  { exp: -9, name: 'nano', sym: 'n', example: 'Width of a DNA strand ≈ 2 nm' },
  { exp: -6, name: 'micro', sym: 'μ', example: 'A bacterium ≈ 2 μm long' },
  { exp: -3, name: 'milli', sym: 'm', example: 'A grain of sand ≈ 1 mm' },
  { exp: 0, name: '(none)', sym: '', example: 'A person ≈ 1.7 m tall' },
  { exp: 3, name: 'kilo', sym: 'k', example: 'A 5 km run' },
  { exp: 6, name: 'mega', sym: 'M', example: 'Earth’s radius ≈ 6.4 Mm' },
  { exp: 9, name: 'giga', sym: 'G', example: 'Earth to Moon ≈ 0.38 Gm' },
];
const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '3': '³', '6': '⁶', '9': '⁹' };

export function PrefixScale() {
  const [k, setK] = useState(3);
  const p = PREFIXES[k];
  return (
    <div className="stack">
      <svg viewBox="0 0 480 110" className="viz-svg" role="img" aria-label={tNow('Powers of ten scale')}>
        <line x1={30} x2={450} y1={60} y2={60} stroke={C.grid} strokeWidth={6} strokeLinecap="round" />
        {PREFIXES.map((x, j) => {
          const X = 30 + (j * 420) / 6;
          return (
            <g key={x.exp} onClick={() => setK(j)} style={{ cursor: 'pointer' }}>
              <circle cx={X} cy={60} r={j === k ? 13 : 8} fill={j === k ? C.primary : C.surface} stroke={j === k ? C.primary : C.border} strokeWidth={2} style={{ transition: 'all .2s' }} />
              <text x={X} y={34} textAnchor="middle" fontSize="13" fontWeight="800" fill={j === k ? C.primary : C.text2}>
                {x.sym || 'm'}
                {x.sym ? 'm' : ''}
              </text>
              <text x={X} y={94} textAnchor="middle" fontSize="11" fill={C.text3}>
                10{String(x.exp).split('').map((c) => SUP[c]).join('')}
              </text>
            </g>
          );
        })}
      </svg>
      <Slider label="Power of ten" value={k} min={0} max={6} onChange={setK} format={(v) => `10^${PREFIXES[v].exp}`} />
      <Readouts
        items={[
          { label: 'Prefix', value: `${p.name}${p.sym ? ` (${p.sym})` : ''}` },
          { label: 'Multiplier', value: `× ${p.exp === 0 ? '1' : `10^${p.exp}`}` },
          { label: '1 ' + (p.sym + 'm') + ' in metres', value: `${p.exp >= 0 ? (10 ** p.exp).toLocaleString() : `0.${'0'.repeat(-p.exp - 1)}1`} m` },
        ]}
      />
      <div className="viz-note">{p.example}</div>
    </div>
  );
}

// ───────────── Accuracy vs precision ─────────────
const TARGETS = [
  { title: 'Accurate & precise', spread: 6, off: [0, 0], text: 'Readings cluster tightly around the true value. This is the goal: low random and low systematic error.' },
  { title: 'Precise, not accurate', spread: 6, off: [22, -16], text: 'Tight cluster, wrong place: a systematic error (e.g. a zero error) shifts every reading the same way.' },
  { title: 'Accurate, not precise', spread: 24, off: [0, 0], text: 'Scattered widely, but the average lands near the truth: large random errors. Averaging many readings helps.' },
  { title: 'Neither', spread: 22, off: [20, 14], text: 'Scattered and shifted. Both random and systematic errors are present.' },
];

export function PrecisionTarget() {
  const [sel, setSel] = useState(1);
  const dots = useMemo(
    () =>
      TARGETS.map((t, i) => {
        const r = mulberry32(i * 97 + 3);
        return Array.from({ length: 7 }, () => {
          const a = r() * Math.PI * 2;
          const d = Math.sqrt(r()) * t.spread;
          return [t.off[0] + d * Math.cos(a), t.off[1] + d * Math.sin(a)];
        });
      }),
    [],
  );
  return (
    <div className="stack">
      <div className="target-grid">
        {TARGETS.map((t, i) => (
          <button key={t.title} className={`target-btn ${sel === i ? 'active' : ''}`} onClick={() => setSel(i)}>
            <svg viewBox="-50 -50 100 100" width="100%">
              {[44, 32, 20, 8].map((r, j) => (
                <circle key={r} r={r} fill={j % 2 ? C.surface : C.surface2} stroke={C.border} strokeWidth={0.8} />
              ))}
              <circle r={3} fill={C.red} />
              {dots[i].map(([x, y], j) => (
                <circle key={j} cx={x} cy={y} r={3.4} fill={C.blue} stroke={C.surface} strokeWidth={1} />
              ))}
            </svg>
            <span className="small" style={{ fontWeight: 700 }}>
              {t.title}
            </span>
          </button>
        ))}
      </div>
      <div className="viz-note">{TARGETS[sel].text}</div>
    </div>
  );
}

// ───────────── Vector addition ─────────────
export function VectorAdd() {
  const [a, setA] = useState(6);
  const [aAng, setAAng] = useState(0);
  const [b, setB] = useState(4);
  const [bAng, setBAng] = useState(90);
  const S = 18; // px per unit
  const ox = 150;
  const oy = 200;
  const rad = (d: number) => (d * Math.PI) / 180;
  const ax = a * Math.cos(rad(aAng));
  const ay = a * Math.sin(rad(aAng));
  const bx = b * Math.cos(rad(bAng));
  const by = b * Math.sin(rad(bAng));
  const rx = ax + bx;
  const ry = ay + by;
  const R = Math.hypot(rx, ry);
  const th = (Math.atan2(ry, rx) * 180) / Math.PI;
  const P = (x: number, y: number) => [ox + x * S, oy - y * S] as const;
  const [Ax, Ay] = P(ax, ay);
  const [Rx, Ry] = P(rx, ry);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 260" className="viz-svg" role="img" aria-label={tNow('Vector addition diagram')}>
        {Array.from({ length: 27 }, (_, i) => (
          <line key={`v${i}`} x1={i * 18 + 6} x2={i * 18 + 6} y1={0} y2={260} stroke={C.grid} strokeWidth={0.6} />
        ))}
        {Array.from({ length: 15 }, (_, i) => (
          <line key={`h${i}`} y1={i * 18 + 2} y2={i * 18 + 2} x1={0} x2={480} stroke={C.grid} strokeWidth={0.6} />
        ))}
        <line x1={ox} x2={Rx} y1={Ry} y2={Ry} stroke={C.text3} strokeDasharray="4 4" />
        <line x1={Rx} x2={Rx} y1={oy} y2={Ry} stroke={C.text3} strokeDasharray="4 4" />
        <Arrow x1={ox} y1={oy} x2={Ax} y2={Ay} color={C.blue} label="A" />
        <Arrow x1={Ax} y1={Ay} x2={Rx} y2={Ry} color={C.amber} label="B" />
        <Arrow x1={ox} y1={oy} x2={Rx} y2={Ry} color={C.primary} width={4} label="R" labelOffset={18} />
        <circle cx={ox} cy={oy} r={4} fill={C.text} />
      </svg>
      <VizControls>
        <Slider label="|A|" value={a} min={0} max={10} step={0.5} unit="N" onChange={setA} />
        <Slider label="A direction" value={aAng} min={-180} max={180} step={5} unit="°" onChange={setAAng} />
        <Slider label="|B|" value={b} min={0} max={10} step={0.5} unit="N" onChange={setB} />
        <Slider label="B direction" value={bAng} min={-180} max={180} step={5} unit="°" onChange={setBAng} />
      </VizControls>
      <Readouts
        items={[
          { label: 'Resultant |R|', value: `${fmt(R)} N`, tone: C.primary },
          { label: 'Direction of R', value: `${fmt(th, 1)}°` },
          { label: 'Rₓ', value: `${fmt(rx)} N` },
          { label: 'Rᵧ', value: `${fmt(ry)} N` },
        ]}
      />
    </div>
  );
}

// ───────────── Distance vs displacement ─────────────
const ROUTE: [number, number][] = [
  [40, 200],
  [40, 120],
  [130, 120],
  [130, 50],
  [250, 50],
  [250, 170],
  [360, 170],
  [360, 90],
  [440, 90],
];
const SCALE_M = 2; // metres per pixel

export function DisplacementPath() {
  const [t, setT] = useState(0.6);
  const segs = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]));
  const total = segs.reduce((a, b) => a + b, 0);
  let remaining = t * total;
  let pos: [number, number] = ROUTE[0];
  const walked: [number, number][] = [ROUTE[0]];
  for (let i = 0; i < segs.length; i++) {
    const [x0, y0] = ROUTE[i];
    const [x1, y1] = ROUTE[i + 1];
    if (remaining <= segs[i]) {
      const f = segs[i] ? remaining / segs[i] : 0;
      pos = [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f];
      walked.push(pos);
      break;
    }
    remaining -= segs[i];
    walked.push(ROUTE[i + 1]);
    pos = ROUTE[i + 1];
  }
  const dist = t * total * SCALE_M;
  const disp = Math.hypot(pos[0] - ROUTE[0][0], pos[1] - ROUTE[0][1]) * SCALE_M;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 240" className="viz-svg" role="img" aria-label={tNow('Path walked versus displacement')}>
        <polyline points={ROUTE.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.grid} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={walked.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.amber} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
        <Arrow x1={ROUTE[0][0]} y1={ROUTE[0][1]} x2={pos[0]} y2={pos[1]} color={C.primary} width={3} />
        <circle cx={ROUTE[0][0]} cy={ROUTE[0][1]} r={7} fill={C.text} />
        <text x={ROUTE[0][0]} y={ROUTE[0][1] + 24} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.text2}>
          Start
        </text>
        <circle cx={pos[0]} cy={pos[1]} r={8} fill={C.primary} stroke={C.surface} strokeWidth={2} />
        <rect x={428} y={78} width={24} height={24} rx={4} fill="none" stroke={C.text3} strokeDasharray="3 3" />
      </svg>
      <Slider label="How far along the route" value={Math.round(t * 100)} min={0} max={100} unit="%" onChange={(v) => setT(v / 100)} />
      <Readouts
        items={[
          { label: 'Distance walked', value: `${Math.round(dist)} m`, tone: C.amber },
          { label: 'Displacement', value: `${Math.round(disp)} m`, tone: C.primary },
          { label: 'Difference', value: `${Math.round(dist - disp)} m` },
        ]}
      />
    </div>
  );
}
