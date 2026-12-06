import { useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { Arrow, C, Readouts, VizControls, fmt } from './shared';
import { useAnimationFrame } from '../utils/hooks';
import { solveProjectile } from '../physics';
import {
  AU,
  STALL_ANGLE,
  aeroForce,
  bernoulliDrop,
  capacitorCharge,
  capacitorEnergy,
  carnotEfficiency,
  continuitySpeed,
  deltaV,
  dragCoefficient,
  harmonicFrequency,
  harmonicWavelength,
  liftCoefficient,
  liftoffAcceleration,
  lorentzFactor,
  signalDelay,
  solarIntensity,
  specificImpulse,
  stallSpeed,
  staticMargin,
  thinLens,
  thrust,
} from '../physics/engineering';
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

// ───────────── Rocket: thrust and Δv ─────────────
export function Rocket({ params }: P) {
  const t = useT();
  const mode = params?.mode === 'deltav' ? 'deltav' : 'thrust';
  const [flow, setFlow] = useState(150);
  const [ve, setVe] = useState(3000);
  const [mass, setMass] = useState(30);
  const [fuel, setFuel] = useState(80);
  const clock = useClock();
  const F = thrust(flow, ve);
  const W = mass * 1000 * 9.8;
  const a = liftoffAcceleration(F, mass * 1000, 9.8);
  const ratio = 100 / (100 - fuel);
  const dv = deltaV(ve, ratio, 1);
  const flame = mode === 'thrust' ? 18 + (F / 1.8e6) * 70 : 40;
  const flicker = 1 + 0.08 * Math.sin(clock.current * 30);
  const lift = mode === 'thrust' && a > 0 ? Math.min(46, a * 4) : 0;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 240" className="viz-svg" role="img" aria-label={t('A rocket with its thrust and weight')}>
        <line x1={40} x2={440} y1={212} y2={212} stroke={C.text3} strokeWidth={2} />
        {mode === 'thrust' ? (
          <g transform={`translate(${240} ${-lift})`}>
            <path d={`M-13 196 Q0 ${196 + flame * flicker} 13 196 Z`} fill="#f59e0b" opacity={0.9} />
            <path d={`M-7 196 Q0 ${196 + flame * 0.55 * flicker} 7 196 Z`} fill="#fde68a" />
            <path d="M-16 196 L-16 110 Q0 62 16 110 L16 196 Z" fill={C.surface3} stroke={C.text2} strokeWidth={2} />
            <path d="M-16 196 l-14 0 14 -28 z M16 196 l14 0 -14 -28 z" fill={C.primary} />
            <circle cx={0} cy={122} r={7} fill={C.blue} />
            <Arrow x1={52} y1={150} x2={52} y2={150 - Math.min(90, (F / 1.8e6) * 90)} color={C.green} label={t('thrust')} />
            <Arrow x1={-52} y1={150} x2={-52} y2={150 + Math.min(90, (W / 1.8e6) * 90)} color={C.red} label={t('weight')} />
          </g>
        ) : (
          <g>
            <text x={40} y={34} fontSize="12" fontWeight="700" fill={C.text2}>
              Δv = vₑ · ln(m₀ / m₁)
            </text>
            <rect x={40} y={60} width={400} height={26} rx={6} fill={C.surface3} />
            <rect x={40} y={60} width={Math.min(400, (dv / 12000) * 400)} height={26} rx={6} fill={dv >= 9400 ? C.green : C.primary} />
            <line x1={40 + (9400 / 12000) * 400} x2={40 + (9400 / 12000) * 400} y1={50} y2={96} stroke={C.red} strokeWidth={2} strokeDasharray="4 3" />
            <text x={40 + (9400 / 12000) * 400} y={112} textAnchor="middle" fontSize="11" fill={C.red}>
              {t('orbit')}: 9400 m/s
            </text>
            <rect x={150} y={140} width={180} height={44} rx={8} fill={C.surface3} stroke={C.text3} />
            <rect x={150} y={140} width={(fuel / 100) * 180} height={44} rx={8} fill={C.amber} opacity={0.8} />
            <text x={240} y={167} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.text}>
              {t('propellant')} {fuel}%
            </text>
            <text x={240} y={204} textAnchor="middle" fontSize="11" fill={C.text3}>
              m₀ / m₁ = {fmt(ratio, 2)}
            </text>
          </g>
        )}
      </svg>
      <VizControls>
        {mode === 'thrust' && <Slider label={t('Propellant flow ṁ')} value={flow} min={50} max={400} step={10} unit="kg/s" onChange={setFlow} />}
        <Slider label={t('Exhaust velocity vₑ')} value={ve} min={2000} max={4500} step={100} unit="m/s" onChange={setVe} />
        {mode === 'thrust' ? <Slider label={t('Rocket mass')} value={mass} min={10} max={60} step={2} unit="t" onChange={setMass} /> : <Slider label={t('Propellant fraction')} value={fuel} min={50} max={95} step={1} unit="%" onChange={setFuel} />}
      </VizControls>
      {mode === 'thrust' ? (
        <Readouts
          items={[
            { label: 'F = ṁ·vₑ', value: `${fmt(F / 1000, 0)} kN`, tone: C.green },
            { label: t('Weight'), value: `${fmt(W / 1000, 0)} kN`, tone: C.red },
            { label: t('Thrust ÷ weight'), value: fmt(F / W, 2) },
            { label: t('Acceleration'), value: a > 0 ? `${fmt(a, 2)} m/s²` : t('stays on the pad'), tone: a > 0 ? C.primary : C.red },
          ]}
        />
      ) : (
        <Readouts
          items={[
            { label: 'Δv', value: `${fmt(dv, 0)} m/s`, tone: dv >= 9400 ? C.green : C.primary },
            { label: 'Isp = vₑ / g₀', value: `${fmt(specificImpulse(ve), 0)} s` },
            { label: t('Reaches orbit in one stage?'), value: dv >= 9400 ? t('Yes') : t('No'), tone: dv >= 9400 ? C.green : C.red },
          ]}
        />
      )}
    </div>
  );
}

// ───────────── Bernoulli: flow through a narrowing pipe ─────────────
export function Bernoulli() {
  const t = useT();
  const [narrow, setNarrow] = useState(0.4);
  const [v1, setV1] = useState(2);
  const clock = useClock();
  const v2 = continuitySpeed(1, v1, narrow);
  const drop = bernoulliDrop(1000, v1, v2);
  const half = 46;
  const mid = half * narrow;
  const top = `M30 ${110 - half} H150 C190 ${110 - half} 200 ${110 - mid} 240 ${110 - mid} C280 ${110 - mid} 290 ${110 - half} 330 ${110 - half} H450`;
  const bottom = `M30 ${110 + half} H150 C190 ${110 + half} 200 ${110 + mid} 240 ${110 + mid} C280 ${110 + mid} 290 ${110 + half} 330 ${110 + half} H450`;
  // Marker particles: evenly spaced in time, so they bunch up where the flow is slow.
  const dots = Array.from({ length: 9 }, (_, i) => ((i * 50 + clock.current * 40 * v1) % 420) + 30);
  const gauge = (x: number, level: number) => {
    const h = 16 + Math.max(0, Math.min(1, level)) * 44;
    return (
      <g>
        <rect x={x - 5} y={110 - half - 64} width={10} height={64} fill="none" stroke={C.text3} />
        <rect x={x - 5} y={110 - half - h} width={10} height={h} fill={C.blue} opacity={0.7} />
      </g>
    );
  };
  const pRel = 1 - Math.min(1, drop / 60000);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={t('Water flowing through a pipe that narrows in the middle')}>
        <path d={`${top} V${110 + half} H330 C290 ${110 + half} 280 ${110 + mid} 240 ${110 + mid} C200 ${110 + mid} 190 ${110 + half} 150 ${110 + half} H30 Z`} fill="#38bdf8" opacity={0.22} />
        <path d={top} fill="none" stroke={C.text2} strokeWidth={3} />
        <path d={bottom} fill="none" stroke={C.text2} strokeWidth={3} />
        {dots.map((x, i) => (
          <circle key={i} cx={x} cy={110 + ((i % 3) - 1) * (x > 190 && x < 290 ? mid * 0.5 : half * 0.5)} r={3.5} fill={C.blue} />
        ))}
        {gauge(90, 1)}
        {gauge(240, pRel)}
        <Arrow x1={60} y1={196} x2={60 + 18 * v1} y2={196} color={C.primary} label={`${fmt(v1, 1)} m/s`} labelOffset={26} />
        <Arrow x1={220} y1={196} x2={220 + Math.min(120, 18 * v2)} y2={196} color={C.primary} label={`${fmt(v2, 1)} m/s`} labelOffset={26} />
      </svg>
      <VizControls>
        <Slider label={t('Width of the narrow section')} value={Math.round(narrow * 100)} min={20} max={100} step={5} unit="%" onChange={(v) => setNarrow(v / 100)} />
        <Slider label={t('Speed in the wide section')} value={v1} min={0.5} max={4} step={0.5} unit="m/s" onChange={setV1} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Speed in the narrow section'), value: `${fmt(v2, 2)} m/s`, tone: C.primary },
          { label: t('Pressure drop'), value: `${fmt(drop, 0)} Pa`, tone: C.blue },
          { label: 'A₁v₁ = A₂v₂', value: `${fmt(v1, 2)} = ${fmt(narrow * v2, 2)}` },
        ]}
      />
    </div>
  );
}

// ───────────── Aero: lift, the four forces, and stability ─────────────
export function Aero({ params }: P) {
  const t = useT();
  const mode = params?.mode === 'flight' ? 'flight' : params?.mode === 'stability' ? 'stability' : 'lift';
  const [alpha, setAlpha] = useState(6);
  const [v, setV] = useState(50);
  const [weight, setWeight] = useState(12);
  const [cg, setCg] = useState(35);
  const clock = useClock(mode === 'stability');
  const rho = 1.2;
  const S = 16;
  const cl = liftCoefficient(alpha);
  const L = aeroForce(rho, v, S, cl);
  const D = aeroForce(rho, v, S, dragCoefficient(alpha));
  const stalled = alpha > STALL_ANGLE;

  if (mode === 'stability') {
    const np = 45;
    const sm = staticMargin(np, cg, 100);
    // a gust tips the nose up; a stable aircraft swings back, an unstable one diverges
    const phase = clock.current % 4;
    const tilt = sm > 0 ? 10 * Math.exp(-phase * (0.6 + sm * 6)) * Math.cos(phase * 4) : Math.min(38, 4 * Math.exp(phase * (0.4 - sm * 4)));
    return (
      <div className="stack">
        <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={t('An aircraft with its centre of gravity and neutral point')}>
          <line x1={30} x2={450} y1={120} y2={120} stroke={C.grid} strokeDasharray="5 5" />
          <g transform={`rotate(${-tilt} ${100 + cg * 2.8} 120)`}>
            <path d="M100 120 Q110 104 150 104 H360 L380 86 H392 L384 120 Q384 132 360 132 H150 Q110 132 100 120 Z" fill={C.surface3} stroke={C.text2} strokeWidth={2} />
            <path d="M190 122 h80 l-20 12 h-50 z" fill={C.primary} opacity={0.8} />
            <circle cx={100 + np * 2.8} cy={120} r={6} fill={C.blue} />
            <text x={100 + np * 2.8} y={156} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.blue}>
              {t('neutral point')}
            </text>
            <g>
              <circle cx={100 + cg * 2.8} cy={120} r={8} fill={C.surface} stroke={C.red} strokeWidth={3} />
              <path d={`M${100 + cg * 2.8} 112 a8 8 0 0 1 8 8 h-8 z M${100 + cg * 2.8} 128 a8 8 0 0 1 -8 -8 h8 z`} fill={C.red} />
              <text x={100 + cg * 2.8} y={96} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.red}>
                {t('centre of gravity')}
              </text>
            </g>
          </g>
          <text x={240} y={200} textAnchor="middle" fontSize="13" fontWeight="700" fill={sm > 0 ? C.green : C.red}>
            {sm > 0 ? t('Stable: the gust is corrected') : t('Unstable: the nose keeps swinging away')}
          </text>
        </svg>
        <VizControls>
          <Slider label={t('Centre of gravity, from the nose')} value={cg} min={20} max={60} step={1} unit="%" onChange={setCg} />
        </VizControls>
        <Readouts
          items={[
            { label: t('Static margin'), value: `${fmt(sm * 100, 0)} %`, tone: sm > 0 ? C.green : C.red },
            { label: t('Neutral point'), value: `${np} %` },
          ]}
        />
      </div>
    );
  }

  const W = weight * 1000;
  const vs = stallSpeed(W, rho, S, liftCoefficient(STALL_ANGLE));
  const scale = 60 / 15000;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={t('A wing section in an airflow, with the forces on it')}>
        {[60, 95, 130, 165].map((y, i) => (
          <path key={y} d={`M20 ${y} H170 Q240 ${y - (i < 2 ? 1 : -1) * (stalled ? 2 : 10 + alpha)} 310 ${y + alpha * 1.6} H460`} fill="none" stroke={C.grid} strokeWidth={2} />
        ))}
        <g transform={`rotate(${-alpha} 240 115)`}>
          <path d="M150 115 Q190 82 260 96 Q310 106 340 115 Q290 122 240 122 Q180 124 150 115 Z" fill={C.primary} opacity={0.85} />
        </g>
        <Arrow x1={240} y1={110} x2={240} y2={110 - Math.max(8, Math.min(95, L * scale))} color={C.green} label={t('lift')} />
        <Arrow x1={250} y1={115} x2={250 + Math.max(8, Math.min(120, D * scale * 6))} y2={115} color={C.red} label={t('drag')} labelOffset={24} />
        {mode === 'flight' && (
          <>
            <Arrow x1={240} y1={124} x2={240} y2={124 + Math.max(8, Math.min(95, W * scale))} color={C.amber} label={t('weight')} />
            <Arrow x1={230} y1={115} x2={230 - Math.max(8, Math.min(120, D * scale * 6))} y2={115} color={C.blue} label={t('thrust')} labelOffset={26} />
          </>
        )}
        {stalled && (
          <text x={240} y={215} textAnchor="middle" fontSize="13" fontWeight="800" fill={C.red}>
            {t('Stalled: the airflow has separated')}
          </text>
        )}
        {mode === 'flight' && !stalled && (
          <text x={240} y={215} textAnchor="middle" fontSize="13" fontWeight="700" fill={Math.abs(L - W) / W < 0.06 ? C.green : C.text2}>
            {Math.abs(L - W) / W < 0.06 ? t('Level flight: lift equals weight') : L > W ? t('Climbing: lift is greater than weight') : t('Descending: lift is less than weight')}
          </text>
        )}
      </svg>
      <VizControls>
        <Slider label={t('Angle of attack')} value={alpha} min={-2} max={22} step={1} unit="°" onChange={setAlpha} />
        <Slider label={t('Airspeed')} value={v} min={20} max={90} step={2} unit="m/s" onChange={setV} />
        {mode === 'flight' && <Slider label={t('Weight')} value={weight} min={6} max={20} step={1} unit="kN" onChange={setWeight} />}
      </VizControls>
      <Readouts
        items={[
          { label: 'C_L', value: fmt(cl, 2), tone: stalled ? C.red : undefined },
          { label: t('Lift'), value: `${fmt(L, 0)} N`, tone: C.green },
          { label: t('Drag'), value: `${fmt(D, 0)} N`, tone: C.red },
          mode === 'flight' ? { label: t('Stall speed'), value: `${fmt(vs, 1)} m/s` } : { label: 'L / D', value: fmt(L / D, 1) },
        ]}
      />
    </div>
  );
}

// ───────────── Lens and mirror ─────────────
export function Lens({ params }: P) {
  const t = useT();
  const mirror = params?.mode === 'mirror';
  const [f, setF] = useState(10);
  const [u, setU] = useState(25);
  const img = thinLens(f, u);
  const sx = 5; // px per cm
  const cx = mirror ? 380 : 240;
  const ox = cx - u * sx;
  const oh = 40;
  // For a mirror the real image forms on the same side as the object.
  const ix = img ? (mirror ? cx - img.v * sx : cx + img.v * sx) : 0;
  const ih = img ? -img.m * oh : 0;
  const visible = img && ix > 10 && ix < 470;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={mirror ? t('An object and its image in a concave mirror') : t('An object and its image through a converging lens')}>
        <line x1={10} x2={470} y1={110} y2={110} stroke={C.text3} />
        {mirror ? <path d={`M${cx} 30 Q${cx + 26} 110 ${cx} 190`} fill="none" stroke={C.blue} strokeWidth={5} /> : <path d={`M${cx} 30 Q${cx + 20} 110 ${cx} 190 Q${cx - 20} 110 ${cx} 30 Z`} fill={C.blue} opacity={0.3} stroke={C.blue} strokeWidth={2} />}
        {(mirror ? [-1] : [-1, 1]).map((s) => (
          <g key={s}>
            <circle cx={cx + s * f * sx} cy={110} r={4} fill={C.amber} />
            <text x={cx + s * f * sx} y={128} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.amber}>
              F
            </text>
          </g>
        ))}
        <Arrow x1={ox} y1={110} x2={ox} y2={110 - oh} color={C.primary} width={4} />
        {img && visible && (
          <>
            <line x1={ox} y1={110 - oh} x2={cx} y2={110 - oh} stroke={C.red} strokeWidth={1.5} />
            <line x1={cx} y1={110 - oh} x2={ix} y2={110 - ih} stroke={C.red} strokeWidth={1.5} strokeDasharray={img.virtual ? '5 4' : undefined} />
            <line x1={ox} y1={110 - oh} x2={mirror ? cx : ix} y2={mirror ? 110 : 110 - ih} stroke={C.red} strokeWidth={1.5} opacity={0.7} strokeDasharray={img.virtual && !mirror ? '5 4' : undefined} />
            <g opacity={img.virtual ? 0.55 : 1}>
              <Arrow x1={ix} y1={110} x2={ix} y2={110 - Math.max(-95, Math.min(95, ih))} color={C.green} width={4} />
            </g>
          </>
        )}
        <text x={ox} y={110 - oh - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.primary}>
          {t('object')}
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Object distance u')} value={u} min={3} max={45} step={1} unit="cm" onChange={setU} />
        <Slider label={t('Focal length f')} value={f} min={5} max={20} step={1} unit="cm" onChange={setF} />
      </VizControls>
      <Readouts
        items={
          img
            ? [
                { label: t('Image distance v'), value: `${fmt(img.v, 1)} cm`, tone: C.green },
                { label: t('Magnification'), value: `${fmt(Math.abs(img.m), 2)}×` },
                { label: t('Image'), value: img.virtual ? t('virtual, upright') : t('real, inverted'), tone: img.virtual ? C.amber : C.primary },
              ]
            : [{ label: t('Image'), value: t('at infinity: the object is at the focal point') }]
        }
      />
    </div>
  );
}

// ───────────── Standing wave ─────────────
export function StandingWave() {
  const t = useT();
  const [n, setN] = useState(1);
  const clock = useClock();
  const Lm = 0.65;
  const speed = 286;
  const pts = Array.from({ length: 121 }, (_, i) => {
    const x = i / 120;
    const y = 46 * Math.sin(n * Math.PI * x) * Math.cos(clock.current * 3 * Math.min(n, 3));
    return `${i ? 'L' : 'M'}${(40 + x * 400).toFixed(1)},${(110 - y).toFixed(1)}`;
  }).join('');
  const env = (sign: number) =>
    Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${(40 + (i / 120) * 400).toFixed(1)},${(110 - sign * 46 * Math.sin((n * Math.PI * i) / 120)).toFixed(1)}`).join('');
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={t('A string vibrating in a standing wave')}>
        <path d={env(1)} fill="none" stroke={C.grid} strokeWidth={1.5} strokeDasharray="4 4" />
        <path d={env(-1)} fill="none" stroke={C.grid} strokeWidth={1.5} strokeDasharray="4 4" />
        <path d={pts} fill="none" stroke={C.primary} strokeWidth={3.5} strokeLinecap="round" />
        {Array.from({ length: n + 1 }, (_, k) => (
          <circle key={k} cx={40 + (k / n) * 400} cy={110} r={5} fill={C.red} />
        ))}
        {Array.from({ length: n }, (_, k) => (
          <text key={k} x={40 + ((k + 0.5) / n) * 400} y={44} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.blue}>
            {t('antinode')}
          </text>
        ))}
        <text x={40} y={196} fontSize="11" fontWeight="700" fill={C.red}>
          ● {t('node')}
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Harmonic n')} value={n} min={1} max={6} step={1} onChange={setN} />
      </VizControls>
      <Readouts
        items={[
          { label: 'λ = 2L / n', value: `${fmt(harmonicWavelength(n, Lm), 3)} m`, tone: C.primary },
          { label: 'f = n·v / 2L', value: `${fmt(harmonicFrequency(n, speed, Lm), 0)} Hz`, tone: C.blue },
          { label: t('Antinodes'), value: n },
        ]}
      />
    </div>
  );
}

// ───────────── Projectile trajectory ─────────────
export function Trajectory() {
  const t = useT();
  const [angle, setAngle] = useState(45);
  const [v0, setV0] = useState(20);
  const g = 9.8;
  const sol = solveProjectile({ v0, angleDeg: angle, h: 0, g });
  const scale = Math.min(400 / 95, 170 / 48);
  const th = (angle * Math.PI) / 180;
  const at = (time: number) => ({ x: 40 + v0 * Math.cos(th) * time * scale, y: 200 - (v0 * Math.sin(th) * time - 0.5 * g * time * time) * scale });
  const n = 12;
  const path = Array.from({ length: 61 }, (_, i) => {
    const p = at((sol.flightTime * i) / 60);
    return `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join('');
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={t('The path of a projectile')}>
        <line x1={30} x2={460} y1={200} y2={200} stroke={C.text3} strokeWidth={2} />
        <path d={path} fill="none" stroke={C.primary} strokeWidth={2.5} strokeDasharray="2 5" strokeLinecap="round" />
        {Array.from({ length: n + 1 }, (_, i) => {
          const p = at((sol.flightTime * i) / n);
          return (
            <g key={i}>
              <line x1={p.x} x2={p.x} y1={200} y2={206} stroke={C.blue} strokeWidth={2} />
              <circle cx={p.x} cy={p.y} r={4.5} fill={C.amber} />
            </g>
          );
        })}
        <Arrow x1={40} y1={200} x2={40 + Math.cos(th) * 46} y2={200 - Math.sin(th) * 46} color={C.red} />
        <text x={40 + sol.range * scale} y={218} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.primary}>
          {fmt(sol.range, 1)} m
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Launch angle')} value={angle} min={10} max={80} step={1} unit="°" onChange={setAngle} />
        <Slider label={t('Launch speed')} value={v0} min={8} max={30} step={1} unit="m/s" onChange={setV0} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Range'), value: `${fmt(sol.range, 1)} m`, tone: C.primary },
          { label: t('Time in the air'), value: `${fmt(sol.flightTime, 2)} s` },
          { label: t('Greatest height'), value: `${fmt(sol.maxHeight, 1)} m` },
          { label: 'vₓ', value: `${fmt(sol.vx, 1)} m/s`, tone: C.blue },
        ]}
      />
    </div>
  );
}

// ───────────── Capacitor ─────────────
export function Capacitor() {
  const t = useT();
  const [V, setV] = useState(6);
  const [cap, setCap] = useState(470);
  const Cf = cap * 1e-6;
  const Q = capacitorCharge(Cf, V);
  const E = capacitorEnergy(Cf, V);
  const count = Math.round((Q / 0.012) * 12);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 210" className="viz-svg" role="img" aria-label={t('A capacitor being charged by a battery')}>
        <path d="M200 40 H90 V170 H200 M280 40 H390 V170 H280" fill="none" stroke={C.text2} strokeWidth={2.5} />
        <rect x={200} y={30} width={10} height={150} fill={C.red} opacity={0.85} />
        <rect x={270} y={30} width={10} height={150} fill={C.blue} opacity={0.85} />
        {Array.from({ length: Math.min(12, count) }, (_, i) => (
          <g key={i}>
            <text x={190} y={46 + i * 12} textAnchor="middle" fontSize="13" fontWeight="800" fill={C.red}>
              +
            </text>
            <text x={290} y={46 + i * 12} textAnchor="middle" fontSize="13" fontWeight="800" fill={C.blue}>
              −
            </text>
          </g>
        ))}
        <rect x={76} y={86} width={28} height={40} rx={4} fill={C.surface3} stroke={C.text2} />
        <text x={90} y={111} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.text}>
          {V} V
        </text>
        <rect x={230} y={180 - Math.min(140, (E / 0.072) * 140)} width={20} height={Math.min(140, (E / 0.072) * 140)} fill={C.amber} opacity={0.8} />
        <text x={240} y={200} textAnchor="middle" fontSize="11" fill={C.text3}>
          {t('energy')}
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Voltage V')} value={V} min={0} max={12} step={1} unit="V" onChange={setV} />
        <Slider label={t('Capacitance C')} value={cap} min={100} max={1000} step={10} unit="μF" onChange={setCap} />
      </VizControls>
      <Readouts
        items={[
          { label: 'Q = C·V', value: `${fmt(Q * 1000, 2)} mC`, tone: C.primary },
          { label: 'E = ½·C·V²', value: `${fmt(E * 1000, 1)} mJ`, tone: C.amber },
        ]}
      />
    </div>
  );
}

// ───────────── Heat engine ─────────────
export function HeatEngine() {
  const t = useT();
  const [th, setTh] = useState(800);
  const [tc, setTc] = useState(300);
  const eta = carnotEfficiency(tc, th);
  const wq = 70;
  const ww = Math.max(4, wq * eta);
  const wc = wq - ww;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={t('Energy flow through a heat engine')}>
        <rect x={150} y={14} width={180} height={34} rx={8} fill={C.red} opacity={0.85} />
        <text x={240} y={36} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
          {t('hot source')} · {th} K
        </text>
        <rect x={150} y={186} width={180} height={34} rx={8} fill={C.blue} opacity={0.85} />
        <text x={240} y={208} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
          {t('cold sink')} · {tc} K
        </text>
        <rect x={240 - wq / 2} y={48} width={wq} height={52} fill={C.red} opacity={0.35} />
        <circle cx={240} cy={117} r={30} fill={C.surface3} stroke={C.text2} strokeWidth={2.5} />
        <text x={240} y={121} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.text}>
          {t('engine')}
        </text>
        <rect x={240 - wc / 2} y={146} width={Math.max(2, wc)} height={40} fill={C.blue} opacity={0.35} />
        <path d={`M270 ${117 - ww / 2} H390 V${117 - ww / 2 - 8} L412 117 L390 ${117 + ww / 2 + 8} V${117 + ww / 2} H270 Z`} fill={C.green} opacity={0.8} />
        <text x={340} y={96 - ww / 2 + 6} textAnchor="middle" fontSize="12" fontWeight="800" fill={C.green}>
          {t('work')} ≤ {fmt(eta * 100, 0)}%
        </text>
        <text x={182} y={78} textAnchor="end" fontSize="12" fill={C.text2}>
          Q_h = 100%
        </text>
        <text x={182} y={172} textAnchor="end" fontSize="12" fill={C.text2}>
          Q_c ≥ {fmt((1 - eta) * 100, 0)}%
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Hot temperature')} value={th} min={400} max={1500} step={50} unit="K" onChange={setTh} />
        <Slider label={t('Cold temperature')} value={tc} min={200} max={390} step={10} unit="K" onChange={setTc} />
      </VizControls>
      <Readouts
        items={[
          { label: 'η = 1 − T_c / T_h', value: `${fmt(eta * 100, 1)} %`, tone: C.green },
          { label: t('Heat that must be rejected'), value: `${fmt((1 - eta) * 100, 1)} %`, tone: C.blue },
        ]}
      />
    </div>
  );
}

// ───────────── Time dilation ─────────────
export function TimeDilation() {
  const t = useT();
  const [pct, setPct] = useState(60);
  const clock = useClock();
  const beta = pct / 100;
  const gamma = lorentzFactor(beta);
  const hand = (cx: number, time: number, color: string) => {
    const a = (time / 10) * 2 * Math.PI - Math.PI / 2;
    return <line x1={cx} y1={84} x2={cx + Math.cos(a) * 30} y2={84 + Math.sin(a) * 30} stroke={color} strokeWidth={3.5} strokeLinecap="round" />;
  };
  const shipLen = 120 / gamma;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={t('A clock on Earth and a clock on a fast spaceship')}>
        {[130, 350].map((cx) => (
          <circle key={cx} cx={cx} cy={84} r={38} fill={C.surface3} stroke={C.text2} strokeWidth={2.5} />
        ))}
        {hand(130, clock.current, C.primary)}
        {hand(350, clock.current / gamma, C.red)}
        <text x={130} y={144} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.primary}>
          {t('Earth clock')}
        </text>
        <text x={350} y={144} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.red}>
          {t('ship clock')}
        </text>
        <rect x={240 - shipLen / 2} y={172} width={shipLen} height={18} rx={9} fill={C.red} opacity={0.8} />
        <rect x={180} y={196} width={120} height={4} rx={2} fill={C.grid} />
        <text x={240} y={214} textAnchor="middle" fontSize="11" fill={C.text3}>
          {t('rest length')}
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Speed of the ship')} value={pct} min={0} max={99} step={1} unit="% c" onChange={setPct} />
      </VizControls>
      <Readouts
        items={[
          { label: 'γ', value: fmt(gamma, 3), tone: C.primary },
          { label: t('Ship time per 10 s on Earth'), value: `${fmt(10 / gamma, 2)} s`, tone: C.red },
          { label: t('Measured length'), value: `${fmt(100 / gamma, 1)} %` },
        ]}
      />
    </div>
  );
}

// ───────────── Spacecraft power and signal delay ─────────────
export function Spacecraft() {
  const t = useT();
  const [d, setD] = useState(1);
  const [earth, setEarth] = useState(150);
  const S = solarIntensity(d);
  const power = S * 10 * 0.28;
  const delay = signalDelay(earth * 1e9);
  const x = 70 + Math.min(360, Math.log10(d / 0.4) * 250);
  return (
    <div className="stack">
      <svg viewBox="0 0 480 200" className="viz-svg" role="img" aria-label={t('A space probe at a distance from the Sun')}>
        <circle cx={40} cy={100} r={26} fill="#fbbf24" />
        {[1, 2, 3, 4, 5].map((k) => (
          <circle key={k} cx={40} cy={100} r={26 + k * 70} fill="none" stroke="#fbbf24" strokeWidth={1.5} opacity={0.5 / k} />
        ))}
        <g transform={`translate(${x} 100)`}>
          <rect x={-10} y={-10} width={20} height={20} rx={4} fill={C.surface3} stroke={C.text2} strokeWidth={2} />
          <rect x={-40} y={-7} width={26} height={14} fill={C.blue} opacity={Math.max(0.25, Math.min(1, S / 1361))} stroke={C.text2} />
          <rect x={14} y={-7} width={26} height={14} fill={C.blue} opacity={Math.max(0.25, Math.min(1, S / 1361))} stroke={C.text2} />
          <text x={0} y={36} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.text2}>
            {fmt(d, 1)} AU
          </text>
        </g>
        <text x={240} y={186} textAnchor="middle" fontSize="11" fill={C.text3}>
          1 AU = {fmt(AU / 1e9, 1)} × 10⁹ m
        </text>
      </svg>
      <VizControls>
        <Slider label={t('Distance from the Sun')} value={d} min={0.4} max={10} step={0.1} unit="AU" onChange={setD} />
        <Slider label={t('Distance from Earth')} value={earth} min={0.4} max={900} step={10} unit="× 10⁹ m" onChange={setEarth} format={(v) => (v < 1 ? '0.38' : String(v))} />
      </VizControls>
      <Readouts
        items={[
          { label: t('Sunlight intensity'), value: `${fmt(S, 0)} W/m²`, tone: C.amber },
          { label: t('Power from 10 m² at 28%'), value: `${fmt(power, 0)} W`, tone: C.primary },
          { label: t('One-way signal delay'), value: delay < 120 ? `${fmt(delay, 1)} s` : `${fmt(delay / 60, 1)} min`, tone: C.blue },
        ]}
      />
    </div>
  );
}
