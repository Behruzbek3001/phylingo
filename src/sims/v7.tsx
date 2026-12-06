import { useMemo, useState } from 'react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Readouts, fmt } from '../visuals/shared';
import { useSnapshot, type SimProps } from './shared';
import { Segmented } from './v4b';
import { useT } from '../i18n';
import {
  CHARGE_PER_RUB_NC,
  ENGINES,
  ISOTOPES,
  ROCKET_DRY_KG,
  SAMPLE_N0,
  SENSOR_CHARGE_NC,
  balloonEquilibrium,
  decayTimes,
  deltaV,
  pailCharge,
  remaining,
  rollTime,
  sensorForce,
  timeRuns,
} from '../lab/benchPhysics';

// ───────────────────────── Two charged balloons ─────────────────────────
/** v11: a mean with its uncertainty, rounded as taught: the uncertainty to 1 significant figure, the mean to the same decimal place. */
export function reportWithUncertainty(mean: number, u: number) {
  if (!(u > 0)) return { mean: Number(mean.toFixed(2)), u: 0, text: { mean: mean.toFixed(2), u: '0.00' } };
  // A tiny nudge so halves round up as people expect (0.045 is stored as 0.04499…).
  const ur = Number((u * (1 + 1e-9)).toPrecision(1));
  const d = Math.max(0, -Math.floor(Math.log10(ur)));
  const m = Number((mean + Math.sign(mean) * 1e-9).toFixed(d));
  return { mean: m, u: ur, text: { mean: m.toFixed(d), u: ur.toFixed(d) } };
}

export function BalloonsSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [rubs, setRubs] = useState(0);
  const q = rubs * CHARGE_PER_RUB_NC;
  const eq = balloonEquilibrium(q);
  const deg = (eq.theta * 180) / Math.PI;
  const dCm = eq.d * 100;
  const FmN = eq.F * 1000;
  useSnapshot(bridge, () => (rubs > 0 ? { rubs, charge: q, separation: Number(dCm.toFixed(1)), angle: Number(deg.toFixed(2)), force: Number(FmN.toFixed(3)), fd2: Number((FmN * dCm * dCm).toFixed(0)) } : 'Rub the balloons at least once: uncharged balloons just hang straight down.'));
  // Drawing: 80 cm threads shown 240 px long; angles exaggerated ×3 so small swings are visible.
  const hookX = 280;
  const hookY = 24;
  const Lpx = 170;
  const show = Math.min(eq.theta * 3, 0.9);
  const bx = Lpx * Math.sin(show);
  const by = hookY + Lpx * Math.cos(show);
  const Balloon = ({ x, side }: { x: number; side: -1 | 1 }) => (
    <g>
      <line x1={hookX} y1={hookY} x2={x} y2={by - 30} stroke="var(--text-2)" strokeWidth={1.5} />
      <ellipse cx={x} cy={by} rx={26} ry={32} fill="#f472b6" stroke="var(--text)" strokeWidth={1.5} />
      <path d={`M${x - 4} ${by - 33} l4 -5 l4 5 z`} fill="#db2777" />
      <ellipse cx={x - 9} cy={by - 12} rx={6} ry={10} fill="#fff" opacity={0.45} />
      {Array.from({ length: Math.min(rubs, 8) }, (_, i) => (
        <text key={i} x={x - 12 + (i % 4) * 8} y={by - 2 + Math.floor(i / 4) * 12} fontSize="12" fontWeight={800} fill="#1e3a8a" textAnchor="middle">
          −
        </text>
      ))}
      {rubs > 0 && <line x1={x + side * 28} y1={by} x2={x + side * (28 + Math.min(60, 10 * FmN))} y2={by} stroke="var(--danger)" strokeWidth={3} markerEnd="url(#bal-head)" />}
    </g>
  );
  const pts = trials.map((r) => [r.values.charge, r.values.separation] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <svg viewBox="0 0 560 300" className="viz-svg" role="img" aria-label={t('Two balloons hanging from one hook on threads; charged the same way, they push each other apart')}>
          <defs>
            <marker id="bal-head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 Z" fill="var(--danger)" />
            </marker>
          </defs>
          <rect x={200} y={10} width={160} height={10} rx={3} fill="var(--text-3)" />
          <circle cx={hookX} cy={hookY} r={4} fill="var(--text)" />
          <Balloon x={hookX - bx} side={-1} />
          <Balloon x={hookX + bx} side={1} />
          {rubs > 0 && (
            <>
              <line x1={hookX - bx} y1={by + 42} x2={hookX + bx} y2={by + 42} stroke="var(--primary)" strokeWidth={2} />
              <text x={hookX} y={by + 58} textAnchor="middle" fontSize="12" fontWeight={700} fill="var(--primary)">
                d = {dCm.toFixed(1)} cm
              </text>
            </>
          )}
          <text x={540} y={30} textAnchor="end" fontSize="13" fontWeight={700} fill={rubs > 0 ? 'var(--danger)' : 'var(--text-2)'}>
            {rubs > 0 ? t('Repel') : t('No charge')}
          </text>
          <text x={20} y={292} fontSize="10" fill="var(--text-3)">
            {t('Angles drawn three times larger so you can see them.')}
          </text>
        </svg>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Rubs on hair for each balloon')} value={rubs} min={0} max={8} step={1} onChange={setRubs} />
        <Readouts
          items={[
            { label: t('Charge on each balloon'), value: `${q} nC`, tone: 'var(--text-2)' },
            { label: t('Separation of the centres'), value: `${dCm.toFixed(1)} cm`, tone: 'var(--primary)' },
            { label: t('Angle of each thread'), value: `${deg.toFixed(2)}°`, tone: 'var(--text-2)' },
            { label: t('Push between the balloons'), value: `${fmt(FmN, 3)} mN`, tone: 'var(--danger)' },
          ]}
        />
        <p className="small faint">{t('Each balloon has a mass of 4.0 g and hangs on an 80 cm thread. Each rub moves about 20 nC onto it.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('charge on each balloon (nC)')} yLabel={t('separation (cm)')} xMax={170} yMax={25} series={[{ points: pts, label: t('Your trials'), dots: true }]} marker={rubs > 0 ? { x: q, y: dCm } : undefined} />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Timing a ball on a ramp ─────────────────────────
export function RampTimingSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [angle, setAngle] = useState(10);
  const [attempt, setAttempt] = useState(0);
  const [timed, setTimed] = useState<{ angle: number; runs: [number, number, number] } | null>(null);
  const runs = timed && timed.angle === angle ? timed.runs : null;
  const mean = runs ? (runs[0] + runs[1] + runs[2]) / 3 : 0;
  const half = runs ? (Math.max(...runs) - Math.min(...runs)) / 2 : 0;
  // v11: reported the way the lesson teaches: the uncertainty to 1 significant figure and the mean
  // to the same decimal place (1.393 ± 0.045 s → 1.39 ± 0.05 s).
  const rep = reportWithUncertainty(mean, half);
  useSnapshot(bridge, () => (runs ? { angle, t1: runs[0], t2: runs[1], t3: runs[2], mean: rep.mean, spread: rep.u } : 'Press “Time three runs” first.'));
  const rad = (angle * Math.PI) / 180;
  const x0 = 60;
  const y0 = 250;
  const len = 420;
  const top = { x: x0, y: y0 - len * Math.sin(rad) };
  const pts = trials.map((r) => [r.values.angle, r.values.mean] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <svg viewBox="0 0 560 290" className="viz-svg" role="img" aria-label={t('A ball at the top of a 1.20 m ramp with a stopwatch')}>
          <polygon points={`${x0},${y0} ${x0 + len * Math.cos(rad)},${y0} ${top.x},${top.y}`} fill="#d6b27a" stroke="var(--text-2)" />
          <line x1={top.x} y1={top.y} x2={x0 + len * Math.cos(rad)} y2={y0} stroke="#92400e" strokeWidth={4} />
          <circle cx={top.x + 14} cy={top.y - 9 + 14 * Math.tan(rad)} r={10} fill="#64748b" stroke="var(--text)" />
          <text x={x0 + 8} y={y0 - 6} fontSize="12" fill="var(--text)">
            {angle}°
          </text>
          <g transform="translate(430 40)">
            <circle r={36} fill="var(--surface)" stroke="var(--text)" strokeWidth={3} />
            <rect x={-6} y={-46} width={12} height={8} rx={2} fill="var(--text)" />
            <text y={6} textAnchor="middle" fontSize="15" fontWeight={800} fontFamily="var(--font-mono, monospace)" fill="var(--text)">
              {runs ? runs[2].toFixed(2) : '0.00'}
            </text>
          </g>
        </svg>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Ramp angle')} value={angle} min={4} max={30} step={2} unit="°" onChange={setAngle} />
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setTimed({ angle, runs: timeRuns(angle, attempt) });
            setAttempt((a) => a + 1);
          }}
        >
          {t('Time three runs')}
        </button>
        <Readouts
          items={[
            { label: t('Time 1'), value: runs ? `${runs[0].toFixed(2)} s` : '—', tone: 'var(--text-2)' },
            { label: t('Time 2'), value: runs ? `${runs[1].toFixed(2)} s` : '—', tone: 'var(--text-2)' },
            { label: t('Time 3'), value: runs ? `${runs[2].toFixed(2)} s` : '—', tone: 'var(--text-2)' },
            { label: t('Mean time'), value: runs ? `${rep.text.mean} s` : '—', tone: 'var(--primary)' },
            { label: t('Half the range'), value: runs ? `± ${rep.text.u} s` : '—', tone: 'var(--danger)' },
            { label: t('Result'), value: runs ? `${rep.text.mean} ± ${rep.text.u} s` : '—', tone: 'var(--text)' },
          ]}
        />
        <p className="small faint">{t('The stopwatch is started and stopped by hand, so each run reads slightly differently. The ramp is 1.20 m long.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('ramp angle (°)')} yLabel={t('mean time (s)')} xMax={30} yMax={Math.ceil(rollTime(4) + 0.5)} series={[{ points: pts, label: t('Your trials'), dots: true }]} marker={runs ? { x: angle, y: mean } : undefined} />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Radioactive half-life ─────────────────────────
export function HalfLifeSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [iso, setIso] = useState(0);
  const [time, setTime] = useState(0);
  const T = ISOTOPES[iso].halfLife;
  const times = useMemo(() => decayTimes(T), [T]);
  const left = remaining(times, time);
  useSnapshot(bridge, () => ({ halfLife: T, time, left, fraction: Number((left / SAMPLE_N0).toFixed(3)) }));
  const pts = (i: number) => trials.filter((r) => r.values.halfLife === ISOTOPES[i].halfLife).map((r) => [r.values.time, r.values.left] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <svg viewBox="0 0 560 300" className="viz-svg" role="img" aria-label={t('A grid of 1000 nuclei; decayed ones turn grey')}>
          {times.map((d, i) => (
            <circle key={i} cx={30 + (i % 50) * 10} cy={40 + Math.floor(i / 50) * 12} r={3.6} fill={d > time ? '#84cc16' : 'var(--border-strong)'} />
          ))}
          <text x={530} y={22} textAnchor="end" fontSize="13" fontWeight={700} fill="var(--text)">
            {t('{n} of 1000 left', { n: left })}
          </text>
        </svg>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Segmented label={t('Isotope')} options={ISOTOPES.map((x, i) => ({ value: i, label: `${t(x.name)} (T½ = ${x.halfLife} s)` }))} value={iso} onChange={setIso} />
        <Slider label={t('Time passed')} value={time} min={0} max={180} step={5} unit="s" onChange={setTime} />
        <Readouts
          items={[
            { label: t('Nuclei left'), value: String(left), tone: 'var(--primary)' },
            { label: t('Fraction left N / N₀'), value: fmt(left / SAMPLE_N0, 3), tone: 'var(--text-2)' },
          ]}
        />
        <p className="small faint">{t('Each nucleus decays at its own random moment, so your counts are close to, but not exactly, the halves predicted.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('time passed (s)')} yLabel={t('nuclei left')} xMax={180} yMax={1000} series={ISOTOPES.map((x, i) => ({ points: pts(i), label: t(x.name), dots: true, color: `var(--chart-${i + 1})` }))} marker={{ x: time, y: left }} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Rocket Δv ─────────────────────────
export function RocketSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [eng, setEng] = useState(0);
  const [fuel, setFuel] = useState(1000);
  const ve = ENGINES[eng].ve;
  const dv = deltaV(ve, fuel);
  const ratio = (ROCKET_DRY_KG + fuel) / ROCKET_DRY_KG;
  useSnapshot(bridge, () => (fuel > 0 ? { ve, fuel, ratio: Number(ratio.toFixed(2)), dv: Math.round(dv) } : 'Load some fuel first: with no fuel the rocket cannot change its speed.'));
  const tankH = 140;
  const fill = (fuel / 6000) * tankH;
  const pts = (i: number) => trials.filter((r) => r.values.ve === ENGINES[i].ve).map((r) => [r.values.fuel, r.values.dv] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <svg viewBox="0 0 560 300" className="viz-svg" role="img" aria-label={t('A rocket with a fuel tank and a gauge showing the speed it can gain')}>
          <path d="M150 40 L180 90 V250 H120 V90 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth={2} />
          <rect x={128} y={100} width={44} height={tankH} fill="var(--surface-2)" stroke="var(--text-3)" />
          <rect x={128} y={100 + tankH - fill} width={44} height={fill} fill="#f97316" opacity={0.8} />
          <path d="M120 230 L100 262 H120 Z M180 230 L200 262 H180 Z" fill="var(--text-3)" />
          <path d="M135 252 L150 290 L165 252 Z" fill="#fbbf24" opacity={fuel > 0 ? 1 : 0.2} />
          <text x={150} y={272} textAnchor="middle" fontSize="10" fill="var(--text-2)">
            {fuel} kg
          </text>
          <rect x={300} y={140} width={220} height={22} rx={6} fill="var(--surface-2)" stroke="var(--border)" />
          <rect x={300} y={140} width={Math.min(220, (dv / 9000) * 220)} height={22} rx={6} fill="var(--primary)" />
          <text x={300} y={130} fontSize="12" fill="var(--text-2)">
            Δv
          </text>
          <text x={520} y={185} textAnchor="end" fontSize="16" fontWeight={800} fill="var(--primary)">
            {Math.round(dv)} m/s
          </text>
        </svg>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Segmented label={t('Engine')} options={ENGINES.map((e, i) => ({ value: i, label: t(e.name) }))} value={eng} onChange={setEng} />
        <Slider label={t('Fuel mass')} value={fuel} min={0} max={6000} step={250} unit="kg" onChange={setFuel} />
        <Readouts
          items={[
            { label: t('Exhaust speed vₑ'), value: `${ve} m/s`, tone: 'var(--text-2)' },
            { label: t('Mass ratio m₀ / m_f'), value: fmt(ratio, 3), tone: 'var(--text-2)' },
            { label: 'Δv', value: `${Math.round(dv)} m/s`, tone: 'var(--primary)' },
          ]}
        />
        <p className="small faint">{t('The empty rocket has a mass of 1000 kg. It is far from any planet, so nothing else changes its speed.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('fuel mass (kg)')} yLabel="Δv (m/s)" xMax={6000} yMax={9000} series={ENGINES.map((e, i) => ({ points: pts(i), label: t(e.name), dots: true, color: `var(--chart-${i + 1})` }))} marker={{ x: fuel, y: dv }} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Plus: charge sensor ─────────────────────────
export function ChargeSensorSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [rubs, setRubs] = useState(3);
  const Q = pailCharge(rubs);
  useSnapshot(bridge, () => ({ rubs, charge: Q, perRub: Number((Q / rubs).toFixed(2)) }));
  const pts = trials.map((r) => [r.values.rubs, r.values.charge] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <svg viewBox="0 0 560 280" className="viz-svg" role="img" aria-label={t('A charged balloon lowered into a metal pail connected to a charge sensor')}>
          <path d="M120 120 V240 H260 V120" fill="#cbd5e1" stroke="var(--text)" strokeWidth={2} />
          <ellipse cx={190} cy={120} rx={70} ry={10} fill="#e2e8f0" stroke="var(--text)" strokeWidth={2} />
          <rect x={160} y={240} width={60} height={20} fill="var(--text-3)" />
          <ellipse cx={190} cy={170} rx={24} ry={30} fill="#f472b6" stroke="var(--text)" strokeWidth={1.5} />
          <line x1={190} y1={140} x2={190} y2={30} stroke="var(--text-2)" />
          <path d="M260 200 H360" stroke="var(--text-2)" strokeWidth={2} />
          <rect x={360} y={160} width={150} height={80} rx={8} fill="var(--text-2)" />
          <rect x={372} y={174} width={126} height={40} rx={4} fill="#0f172a" />
          <text x={435} y={201} textAnchor="middle" fontSize="18" fontFamily="var(--font-mono, monospace)" fill="#5eead4">
            −{Q.toFixed(1)} nC
          </text>
          <text x={435} y={232} textAnchor="middle" fontSize="10" fill="#fff">
            {t('charge sensor')}
          </text>
        </svg>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Number of rubs')} value={rubs} min={1} max={10} step={1} onChange={setRubs} />
        <Readouts items={[{ label: t('Charge on the sensor'), value: `${Q.toFixed(1)} nC`, tone: 'var(--primary)' }]} />
        <p className="small faint">{t('The sensor shows the size of the charge; the balloon’s charge is negative.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('number of rubs')} yLabel={t('charge (nC)')} xMax={10} yMax={220} series={[{ points: pts, label: t('Your trials'), dots: true }]} marker={{ x: rubs, y: Q }} />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Pro: force–distance power ─────────────────────────
export function CoulombExponentSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [r, setR] = useState(6);
  const F = sensorForce(r);
  useSnapshot(bridge, () => ({ distance: r, force: F, lnr: Number(Math.log(r).toFixed(3)), lnF: Number(Math.log(F).toFixed(3)) }));
  const pts = trials.map((x) => [x.values.lnr, x.values.lnF] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <svg viewBox="0 0 560 220" className="viz-svg" role="img" aria-label={t('Two charged spheres; one stands on a force sensor')}>
          <circle cx={110} cy={100} r={16} fill="#fca5a5" stroke="var(--text)" />
          <circle cx={110 + r * 22} cy={100} r={16} fill="#fca5a5" stroke="var(--text)" />
          <text x={110} y={105} textAnchor="middle" fontWeight={700}>+</text>
          <text x={110 + r * 22} y={105} textAnchor="middle" fontWeight={700}>+</text>
          <rect x={76} y={150} width={68} height={24} rx={4} fill="var(--text-2)" />
          <text x={110} y={167} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono, monospace)" fill="#5eead4">
            {F.toFixed(3)} mN
          </text>
          <text x={110 + (r * 22) / 2} y={70} textAnchor="middle" fontSize="12" fill="var(--primary)" fontWeight={700}>
            r = {r} cm
          </text>
        </svg>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Distance between centres')} value={r} min={3} max={18} step={0.5} unit="cm" onChange={setR} />
        <Readouts
          items={[
            { label: t('Charge on each sphere'), value: `${SENSOR_CHARGE_NC} nC`, tone: 'var(--text-2)' },
            { label: t('Force'), value: `${F.toFixed(3)} mN`, tone: 'var(--danger)' },
            { label: 'ln r', value: fmt(Math.log(r), 3), tone: 'var(--text-2)' },
            { label: 'ln F', value: fmt(Math.log(F), 3), tone: 'var(--text-2)' },
          ]}
        />
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel="ln r" yLabel="ln F" xMax={3} yMin={-2} yMax={3} series={[{ points: pts, label: t('Your trials'), dots: true }]} marker={{ x: Math.log(r), y: Math.log(F) }} />
        </div>
      </div>
    </div>
  );
}
