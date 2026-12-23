import {useEffect} from 'react'
import {useAnimationFrame} from '../utils/hooks'
import {useLang} from '../i18n'
import {burn} from '../physics/liveLabs'
import { Bench } from './Bench';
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
        <Bench
          draw={({ box, ball, rod, teal, blue }) => {
            box([0, 4.1, 0], 1.8, 0.13, 0.55);
            for (const j of [-1, 1]) {
              const x = j * Math.max(0.38, 3 * Math.sin(show)),
                y = 4 - 3 * Math.cos(show);
              rod([0, 4, 0], [x, y, 0], 0.02);
              ball([x, y, 0], 0.38, rubs ? blue : teal).scale.y = 0.51;
            }
          }}>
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
        </Bench>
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
        <Bench
          key={attempt}
          animate={!!runs}
          draw={({ box, ball, gold, steel }, seconds) => {
            box([0, 0.14 + 3 * Math.sin(rad), 0], 6, 0.16, 1.3, steel, -rad);
            const duration = rollTime(angle);
            const u = runs ? Math.min(1, (seconds % (duration + 0.65)) / duration) ** 2 : 0;
            ball(
              [
                (6 * u - 3) * Math.cos(rad) + 0.31 * Math.sin(rad),
                0.14 + 6 * (1 - u) * Math.sin(rad) + 0.31 * Math.cos(rad),
                0,
              ],
              0.23,
              gold,
            );
          }}>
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
        </Bench>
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
        <Bench
          draw={({ nuclei }) => {
            nuclei(times, time);
          }}>
        <svg viewBox="0 0 560 300" className="viz-svg" role="img" aria-label={t('A grid of 1000 nuclei; decayed ones turn grey')}>
          {times.map((d, i) => (
            <circle key={i} cx={30 + (i % 50) * 10} cy={40 + Math.floor(i / 50) * 12} r={3.6} fill={d > time ? '#84cc16' : 'var(--border-strong)'} />
          ))}
          <text x={530} y={22} textAnchor="end" fontSize="13" fontWeight={700} fill="var(--text)">
            {t('{n} of 1000 left', { n: left })}
          </text>
        </svg>
        </Bench>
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

  const uz=useLang()==='uz'
 const [seconds,clock]=useState(0),[running,run]=useState(false)
 const [previous,save]=useState<{fuel:number;ve:number;dv:number}|null>(null)
 const flight=burn(fuel,ve,seconds)
 const end=flight.duration+5
 useSnapshot(bridge,()=>!fuel?'Load some fuel first: with no fuel the rocket cannot change its speed.':seconds<flight.duration?(uz?'Yoqilg‘i tugaguncha kuting.':'Launch and let the fuel burn out before recording the final speed.'):{ve,fuel,ratio:Number(ratio.toFixed(2)),dv:Math.round(flight.speed)})
 const reset=()=>{clock(0);run(false)}
 useEffect(reset,[eng,fuel])
 useAnimationFrame(dt=>{const next=Math.min(end,seconds+dt*Math.max(2,end/9));clock(next);if(next>=end)run(false)},running)
 const tankH = 140;
  const fill = (flight.remaining / 6000) * tankH;
  const pts = (i: number) => trials.filter((r) => r.values.ve === ENGINES[i].ve).map((r) => [r.values.fuel, r.values.dv] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <div className="row-wrap"><strong>{seconds===0?(uz?'Tayyor':'Ready'):flight.remaining>0?(uz?'Dvigatel ishlayapti':'Engine firing'):(uz?'Inersiya':'Coasting')}</strong> · {seconds.toFixed(1)} s · {(flight.distance/1000).toFixed(2)} km</div>
 <Bench space draw={({rod,box,ball,planet,steel,gold,red})=>{
 const y=.75+.37*Math.min(1,seconds/4)
 const white='#e4eaed',dark='#303c51'
 planet(-3.2,-4-flight.distance/85000,-6,5.85,false,seconds*.001)
 const segment=(a:number,b:number,r:number,c:string,cone=false)=>rod([0,y+a,0],[0,y+b,0],r,c,cone)
 segment(0,2.66,.351,white)
 segment(2.62,3.48,.36,white,true)
 for(const a of [.12,.18,1.83,1.9,2.52])segment(a,a+.042,.36,dark)
 segment(-.12,0,.32,steel);segment(-.4,-.1,.24,dark,true)
 for(const j of [-1,1]){
 rod([j*.37,y+.1,0],[j*.37,y+1.62,0],.078,steel)
 box([j*.33,y+.14,0],.14,.45,.1,dark,-j*.28)
 }
 for(let j=0;j<4;j++)ball([.32*Math.sin(j*1.57),y+2.23,.32*Math.cos(j*1.57)],.088,'#15273f')
 box([0,y+1.02,.351],.135,1.35,.023,dark)
 if(flight.remaining>0)box([0,y+.345+.675*flight.remaining/fuel,.376],.096,1.35*flight.remaining/fuel,.02,'#16e6bd')
 if(seconds>0&&flight.remaining>0){
 const flicker=.14*Math.sin(seconds*4.3)
 segment(-.36,-1.58+flicker,.23,'#438aff',true)
 segment(-.37,-1.11+flicker,.235,gold,true)
 segment(-.37,-.86,.2,'#fff3c5',true)
 for(let j=0;j<16;j++){
 const u=(seconds*.9+j*.163)%1
 ball([Math.sin(j*4)*u*.37,y-.5-u*1.54,Math.cos(j*4)*u*.37],.022*(1-u),j%2?gold:red)
 }
 }
 }}>
         <svg viewBox="0 0 560 300" className="viz-svg" role="img" aria-label={t('A rocket with a fuel tank and a gauge showing the speed it can gain')}>
          <path d="M150 40 L180 90 V250 H120 V90 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth={2} />
          <rect x={128} y={100} width={44} height={tankH} fill="var(--surface-2)" stroke="var(--text-3)" />
          <rect x={128} y={100 + tankH - fill} width={44} height={fill} fill="#f97316" opacity={0.8} />
          <path d="M120 230 L100 262 H120 Z M180 230 L200 262 H180 Z" fill="var(--text-3)" />
          <path d="M135 252 L150 290 L165 252 Z" fill="#fbbf24" opacity={running&&flight.remaining>0?1:0} />
          <text x={150} y={272} textAnchor="middle" fontSize="10" fill="var(--text-2)">
            {flight.remaining.toFixed(0)} kg
          </text>
          <rect x={300} y={140} width={220} height={22} rx={6} fill="var(--surface-2)" stroke="var(--border)" />
          <rect x={300} y={140} width={Math.min(220, (flight.speed / 9000) * 220)} height={22} rx={6} fill="var(--primary)" />
          <text x={300} y={130} fontSize="12" fill="var(--text-2)">
            Δv
          </text>
          <text x={520} y={185} textAnchor="end" fontSize="16" fontWeight={800} fill="var(--primary)">
            {Math.round(flight.speed)} m/s
          </text>
        </svg>
        </Bench><div className="row-wrap" style={{justifyContent:'center'}}>
 <button className="btn btn-primary" disabled={!fuel} onClick={()=>{if(seconds>=end)clock(0);run(!running)}}>{running?(uz?'Pauza':'Pause'):seconds>0&&seconds<end?(uz?'Davom':'Resume'):(uz?'Uchirish':'Launch')}</button>
 <button className="btn btn-secondary" onClick={reset}>{t('Reset')}</button>
 <button className="chip" disabled={seconds<flight.duration||!fuel} onClick={()=>save({fuel,ve,dv})}>{uz?'Taqqoslash uchun saqlash':'Pin result'}</button></div>
 <Readouts items={[{label:uz?'Qolgan yoqilg‘i':'Fuel left',value:flight.remaining.toFixed(0)+' kg'},{label:uz?'Tezlik':'Speed',value:flight.speed.toFixed(0)+' m/s'},{label:uz?'Tezlanish':'Acceleration',value:(seconds>0?flight.acceleration:0).toFixed(1)+' m/s²'}]}/>
 <p className="small">{!fuel?(uz?'Yoqilg‘i qo‘shing.':'Load fuel to start.'):(uz?'Sarf 50 kg/s. Yoqilg‘i tugagach tezlik saqlanadi.':'Flow is 50 kg/s. The lighter rocket accelerates faster under constant thrust. After burnout, speed stays constant.')} {uz?'Vaqt tezlashtirilgan.':'Accelerated clock. Earth is a backdrop.'}</p>
 {previous&&<div className="card card-tight">{previous.fuel} kg · vₑ = {previous.ve} m/s · Δv = {previous.dv.toFixed(0)} m/s<br/>{uz?'Bashorat farqi':'Predicted change'} {(dv-previous.dv).toFixed(0)} m/s</div>}
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Segmented label={t('Engine')} options={ENGINES.map((e, i) => ({ value: i, label: t(e.name) }))} value={eng} onChange={setEng} />
        <Slider label={t('Fuel mass')} value={fuel} min={0} max={6000} step={250} unit="kg" onChange={setFuel} />
        <Readouts
          items={[
            { label: t('Exhaust speed vₑ'), value: `${ve} m/s`, tone: 'var(--text-2)' },
            { label: t('Mass ratio m₀ / m_f'), value: fmt(ratio, 3), tone: 'var(--text-2)' },
            { label: uz?'Kutilgan Δv':'Predicted Δv', value: `${Math.round(dv)} m/s`, tone: 'var(--primary)' },
          ]}
        />
        <p className="small faint">{t('The empty rocket has a mass of 1000 kg. It is far from any planet, so nothing else changes its speed.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <h3>{uz?'Tezlik va vaqt':'Speed during the flight'}</h3>
          <p className="small muted">{uz?'Yoqilg‘i tugagach chiziq gorizontal bo‘ladi.':'Watch the slope increase as fuel burns. A horizontal line means the engine has stopped and the rocket is coasting.'}</p>
          <Chart xLabel={t('time (s)')} yLabel={t('speed (m/s)')} xMax={end} yMax={Math.max(100,dv*1.05)}
            series={[{ points:Array.from({length:121},(_,i)=>{const time=seconds*i/120;return [time,burn(fuel,ve,time).speed] as [number,number]}) }]}
            marker={{x:seconds,y:flight.speed}} />
          <h3>{uz?'Sinovlarni solishtiring':'Compare fuel loads'}</h3>
          <p className="small muted">{uz?'Har bir parvozdan keyin natijani yozing.':'Record each flight after burnout to add a point. Keep the engine fixed to isolate the effect of fuel mass.'}</p>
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
        <Bench
          draw={({ box, ball, rod, teal, steel, blue }) => {
            box([0, 1, 0], 2, 2, 2, steel, 0, 0.34);
            ball([0, 1.35, 0], 0.58, blue);
            rod([0, 1.6, 0], [0, 3.45, 0], 0.06);
            rod([1, 0.34, 0], [2.5, 0.34, 0]);
            box([2.5, 1, 0], 1, 2, 0.7, '#324967');
            box([2.5, 0.2 + rubs * 0.078, 0.37], 0.55, 0.03 + rubs * 0.156, 0.06, teal);
          }}>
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
        </Bench>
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
        <Bench
          draw={({ pair }) => {
            pair(r * 0.19, false, 1.35 * (3 / r) ** 2);
          }}>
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
        </Bench>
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
