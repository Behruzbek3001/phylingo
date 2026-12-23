import {springMotion} from '../physics/liveLabs'
import {useLang} from '../i18n'
import {useEffect} from 'react'
import { Bench } from './Bench';
import { useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { useSnapshot, type SimProps } from './shared';
import { useT } from '../i18n';

const G = 9.81;

/** A ticking clock in seconds that only advances while `running`. */
export function useRun(running: boolean, onTick: (dt: number) => void) {
  const [, force] = useState(0);
  useAnimationFrame((dt) => {
    onTick(dt);
    force((n) => n + 1);
  }, running);
}

export function RunButtons({ running, onRun, onReset, runLabel }: { running: boolean; onRun: () => void; onReset: () => void; runLabel: string }) {
  const t = useT();
  return (
    <div className="row-wrap" style={{ justifyContent: 'center' }}>
      <button className="btn btn-primary" onClick={onRun} disabled={running}>
        <Play size={18} /> {runLabel}
      </button>
      <button className="btn btn-ghost" onClick={onReset}>
        <RotateCcw size={16} /> {t('Reset')}
      </button>
    </div>
  );
}

/** A toy car drawn facing right, with its rear at x. */
function ToyCar({ x, y, color = 'var(--chart-1)' }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -14 L8 -24 L34 -24 L44 -14 L52 -14 L52 -4 L0 -4 Z" fill={color} stroke="var(--text)" strokeWidth={1.5} />
      <rect x={12} y={-21} width={9} height={7} rx={1} fill="var(--surface)" opacity={0.85} />
      <rect x={24} y={-21} width={9} height={7} rx={1} fill="var(--surface)" opacity={0.85} />
      <circle cx={12} cy={-3} r={6} fill="var(--text)" />
      <circle cx={42} cy={-3} r={6} fill="var(--text)" />
      <circle cx={12} cy={-3} r={2} fill="var(--surface-3)" />
      <circle cx={42} cy={-3} r={2} fill="var(--surface-3)" />
    </g>
  );
}

function Photogate({ x, y, lit, label }: { x: number; y: number; lit: boolean; label: string }) {
  return (
    <g>
      <rect x={x - 5} y={y - 70} width={10} height={70} rx={2} fill="var(--text-3)" />
      <rect x={x - 9} y={y - 76} width={18} height={10} rx={2} fill="var(--text-2)" />
      <line x1={x} y1={y - 66} x2={x} y2={y - 2} stroke={lit ? 'var(--danger)' : 'var(--chart-3)'} strokeWidth={2} strokeDasharray="3 3" />
      <text x={x} y={y - 82} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--text-2)">
        {label}
      </text>
    </g>
  );
}

// ───────────────────────── 1. Speed, distance and time ─────────────────────────
/** Motor settings give steady speeds (the car is already at full speed before gate A). */
export const MOTOR_SPEEDS = [0.8, 1.6, 2.4, 3.2];

export function SpeedSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [d, setD] = useState(4);
  const [setting, setSetting] = useState(2);
  const [running, setRunning] = useState(false);
  const pos = useRef(-1); // metres, gate A at 0
  const timer = useRef<{ start: number | null; time: number | null }>({ start: null, time: null });
  const clock = useRef(0);
  const v = MOTOR_SPEEDS[setting - 1];
  const reset = () => {
    setRunning(false);
    pos.current = -1;
    clock.current = 0;
    timer.current = { start: null, time: null };
  };
  useRun(running, (dt) => {
    clock.current += dt;
    const before = pos.current;
    pos.current += v * dt;
    // Gate crossings are interpolated within the frame, as a real photogate times the beam break.
    if (before < 0 && pos.current >= 0) timer.current.start = clock.current - pos.current / v;
    if (before < d && pos.current >= d && timer.current.start !== null) timer.current.time = clock.current - (pos.current - d) / v - timer.current.start;
    if (pos.current > d + 1.5) setRunning(false);
  });
  const measured = timer.current.time;
  useSnapshot(bridge, () => (measured === null ? 'Run the car through both gates first.' : { distance: d, setting, time: measured, speed: d / measured }));

  const scale = 500 / 13; // px per metre, track from −1.5 m to 11.5 m
  const X = (m: number) => 30 + (m + 1.5) * scale;
  const tNow = timer.current.start === null ? 0 : (timer.current.time ?? clock.current - timer.current.start);
  const pts = (s: number) => trials.filter((x) => x.values.setting === s).map((x) => [x.values.distance, x.values.time] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench setting="road"
          draw={({ box, rod, car, gold }) => {
            for (const m of [0, d]) {
              const x = (m-pos.current)*1.42;
              for (const z of [-1.2, 1.2]) rod([x, 0, z], [x, 1.65, z]);
              box([x,1.65,0],.15,.16,2.5,gold);
            }
            car(0,2.28,pos.current*1.42);
          }}>
        <svg viewBox="0 0 560 210" className="viz-svg" role="img" aria-label={t('A toy car running between two light gates on a track')}>
          <rect x={20} y={150} width={520} height={10} rx={3} fill="var(--surface-3)" stroke="var(--text-3)" />
          {Array.from({ length: 13 }, (_, i) => (
            <g key={i}>
              <line x1={X(i - 1)} y1={160} x2={X(i - 1)} y2={168} stroke="var(--text-3)" />
              <text x={X(i - 1)} y={180} textAnchor="middle" fontSize="9" fill="var(--text-3)">
                {i - 1}
              </text>
            </g>
          ))}
          <Photogate x={X(0)} y={150} lit={pos.current >= -0.05 && pos.current < 0.6} label="A" />
          <Photogate x={X(d)} y={150} lit={pos.current >= d - 0.05 && pos.current < d + 0.6} label="B" />
          <ToyCar x={X(pos.current) - 52} y={150} />
          <rect x={410} y={14} width={130} height={44} rx={6} fill="var(--text)" />
          <text x={475} y={44} textAnchor="middle" fontSize="20" fontFamily="monospace" fill="#5eead4">
            {tNow.toFixed(3)} s
          </text>
          <text x={540} y={196} textAnchor="end" fontSize="10" fill="var(--text-3)">
            {t('distance along the track (m)')}
          </text>
        </svg>
        </Bench>
        <RunButtons running={running} onRun={() => (reset(), setRunning(true))} onReset={reset} runLabel={t('Run the car')} />
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Distance between the gates d')} value={d} min={1} max={10} step={0.5} unit="m" onChange={(x) => (setD(x), reset())} />
        <Slider label={t('Motor setting')} value={setting} min={1} max={4} step={1} unit="" onChange={(x) => (setSetting(x), reset())} />
        <Readouts
          items={[
            { label: t('Time between the gates t'), value: measured === null ? '—' : `${fmt(measured, 3)} s`, tone: 'var(--primary)' },
            { label: 'v = d / t', value: measured === null ? '—' : `${fmt(d / measured, 2)} m/s`, tone: 'var(--chart-2)' },
          ]}
        />
        <p className="small faint">{t('The car reaches a steady speed before gate A. The timer starts when the car breaks beam A and stops at beam B.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('distance between the gates (m)')} yLabel={t('time (s)')} xMax={10} yMax={+(Math.max(2, ...trials.map((x) => x.values.time)) * 1.15).toFixed(1)} series={[1, 2, 3, 4].map((s, i) => ({ points: pts(s), label: t('motor setting {n}', { n: s }), dots: true, color: `var(--chart-${i + 1})` }))} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 2. Constant acceleration ─────────────────────────
export function AccelerationSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [u, setU] = useState(2);
  const [a, setA] = useState(1.5);
  const [T, setT] = useState(4);
  const [running, setRunning] = useState(false);
  const time = useRef(0);
  const done = useRef(false);
  const reset = () => {
    setRunning(false);
    time.current = 0;
    done.current = false;
  };
  useRun(running, (dt) => {
    time.current = Math.min(T, time.current + dt);
    if (time.current >= T) {
      done.current = true;
      setRunning(false);
    }
  });
  const tt = time.current;
  const v = u + a * tt;
  const s = u * tt + 0.5 * a * tt * tt;
  useSnapshot(bridge, () => (!done.current ? 'Let the run finish before recording.' : { u, acceleration: a, time: T, velocity: u + a * T, distance: u * T + 0.5 * a * T * T }));
  const sMax = 5 * 5 + 0.5 * 3 * 25;
  const X = (m: number) => 30 + (m / sMax) * 470;
  const vLine: [number, number][] = [
    [0, u],
    [T, u + a * T],
  ];
  const now: [number, number][] = [
    [0, u],
    [tt, v],
  ];
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench setting="road"
          draw={({ arrow, car, teal, gold }) => {
            const x = -.8+1.6*s/sMax;
            car(x,3.35,s);
            arrow([x, 1.28, 0], [x + v / 10, 1.28, 0], teal);
            arrow([x, 1.4, 0], [x + a / 2, 1.4, 0], gold);
          }}>
        <svg viewBox="0 0 560 150" className="viz-svg" role="img" aria-label={t('A cart accelerating along a straight track')}>
          <rect x={20} y={110} width={520} height={8} rx={3} fill="var(--surface-3)" stroke="var(--text-3)" />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i}>
              <line x1={X(i * 10)} y1={118} x2={X(i * 10)} y2={126} stroke="var(--text-3)" />
              <text x={X(i * 10)} y={138} textAnchor="middle" fontSize="9" fill="var(--text-3)">
                {i * 10} m
              </text>
            </g>
          ))}
          <ToyCar x={X(s)} y={110} color="var(--chart-2)" />
          <text x={540} y={24} textAnchor="end" fontSize="13" fill="var(--text-2)">
            t = {fmt(tt, 2)} s · v = {fmt(v, 2)} m/s · s = {fmt(s, 1)} m
          </text>
        </svg>
        </Bench>
        <RunButtons running={running} onRun={() => (reset(), setRunning(true))} onReset={reset} runLabel={t('Run')} />
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Initial velocity u')} value={u} min={0} max={5} step={0.5} unit="m/s" onChange={(x) => (setU(x), reset())} />
        <Slider label={t('Acceleration a')} value={a} min={0.5} max={3} step={0.5} unit="m/s²" onChange={(x) => (setA(x), reset())} />
        <Slider label={t('Run time')} value={T} min={1} max={5} step={1} unit="s" onChange={(x) => (setT(x), reset())} />
        <Readouts
          items={[
            { label: 'v = u + a t', value: `${fmt(u + a * T, 2)} m/s`, tone: 'var(--primary)' },
            { label: 's = u t + ½ a t²', value: `${fmt(u * T + 0.5 * a * T * T, 2)} m`, tone: 'var(--chart-2)' },
          ]}
        />
        <p className="small faint">{t('Model: the acceleration stays exactly constant for the whole run, and there is no friction or air resistance.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart
            width={900}
            height={220}
            xLabel={t('time (s)')}
            yLabel={t('velocity (m/s)')}
            xMax={5}
            yMax={20}
            series={[
              { points: vLine, label: t('this run (prediction)'), dashed: true, color: 'var(--text-3)' },
              { points: now, label: t('this run so far'), color: 'var(--chart-2)' },
              { points: trials.map((x) => [x.values.time, x.values.velocity] as [number, number]), label: t('your recorded trials'), dots: true, color: 'var(--chart-1)' },
            ]}
            marker={{ x: tt, y: v }}
            legend
          />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 3. Hooke's law ─────────────────────────
export const SPRINGS = [
  { name: 'Soft spring', k: 20, limit: 0.2 },
  { name: 'Stiff spring', k: 50, limit: 0.12 },
];
/** Extension of a spring under force F: linear up to the elastic limit, then it stretches much more easily. */
export function springExtension(k: number, limit: number, F: number) {
  const x = F / k;
  return x <= limit ? { x, elastic: true } : { x: limit + 3 * (x - limit), elastic: false };
}

export function HookeSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [spring, setSpring] = useState(0);
  const [grams, setGrams] = useState(200);
  const sp = SPRINGS[spring];
  const F = (grams / 1000) * G;
  const { x, elastic } = springExtension(sp.k, sp.limit, F);
  useSnapshot(bridge, () => ({ mass: grams, force: F, extension: x * 100, k: x > 0 ? F / x : 0, spring: spring, elastic: elastic ? 1 : 0 }));
  const top = 30;
  const natural = 70; // px, unloaded spring length
  const pxPerM = 400; // 1 cm = 4 px
  const uz=useLang()==='uz'
 const [elapsed,tick]=useState(0)
 useEffect(()=>tick(0),[grams,spring])
 const motion=springMotion(grams/1000,sp.k,x,elapsed)
 useAnimationFrame(dt=>tick(t=>t+dt),!motion.done)
 const len = natural + motion.x * pxPerM;
  const coils = 12;
  const zig = Array.from({ length: coils * 2 + 1 }, (_, i) => `${i === 0 || i === coils * 2 ? 200 : i % 2 ? 186 : 214},${top + 12 + (i / (coils * 2)) * len}`).join(' ');
  const hookY = top + 12 + len;
  const slots = Math.round(grams / 50);
  const pts = (i: number) => trials.filter((r) => r.values.spring === i).map((r) => [r.values.force, r.values.extension] as [number, number]);
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <div className="segmented" style={{ alignSelf: 'center' }}>
          {SPRINGS.map((s, i) => (
            <button key={s.name} className={spring === i ? 'active' : ''} onClick={() => setSpring(i)}>
              {t(s.name)} (k = {s.k} N/m)
            </button>
          ))}
        </div>
        <Bench setting="studio"
          draw={({ spring }) => {
            spring(3.9 - len / 75, grams / 950);
          }}>
        <svg viewBox="0 0 400 300" className="viz-svg" role="img" aria-label={t('A spring hanging from a clamp stand with slotted masses and a ruler')}>
          <rect x={60} y={286} width={180} height={8} rx={2} fill="var(--text-3)" />
          <rect x={80} y={20} width={8} height={270} fill="var(--text-3)" />
          <rect x={80} y={top - 4} width={140} height={10} rx={2} fill="var(--text-2)" />
          <polyline points={zig} fill="none" stroke={elastic ? 'var(--chart-2)' : 'var(--danger)'} strokeWidth={2.5} />
          <line x1={200} y1={hookY} x2={200} y2={hookY + 10} stroke="var(--text)" strokeWidth={2} />
          {Array.from({ length: slots }, (_, i) => (
            <rect key={i} x={182} y={hookY + 10 + i * 7} width={36} height={6} rx={1.5} fill="#9ca3af" stroke="var(--text)" strokeWidth={0.8} />
          ))}
          <rect x={270} y={top + 12} width={28} height={250} fill="#fef3c7" stroke="var(--text-3)" />
          {Array.from({ length: 26 }, (_, i) => (
            <g key={i}>
              <line x1={270} y1={top + 12 + natural + i * 8} x2={i % 5 === 0 ? 286 : 280} y2={top + 12 + natural + i * 8} stroke="var(--text-2)" strokeWidth={0.8} />
              {i % 5 === 0 && (
                <text x={300} y={top + 15 + natural + i * 8} fontSize="8" fill="var(--text-2)">
                  {i * 2}
                </text>
              )}
            </g>
          ))}
          <line x1={214} y1={hookY} x2={270} y2={hookY} stroke="var(--danger)" strokeWidth={1.5} />
          <text x={330} y={top + 70} fontSize="10" fill="var(--text-3)">
            cm
          </text>
        </svg>
        </Bench><div className="row-wrap"><button className="btn btn-primary" disabled={!grams} onClick={()=>tick(0)}>{uz?'Yukni qo‘yib yuborish':'Release again'}</button>
 <strong>{uz?'Hozir':'Now'} {(100*motion.x).toFixed(2)} cm</strong> · {uz?'Muvozanat':'Equilibrium'} {(100*x).toFixed(2)} cm</div>
 <p className="small muted">{uz?'Tebranish so‘nadi. Jadvalga muvozanatdagi qiymat yoziladi.':'Damping removes energy on each bounce. Recordings use the final equilibrium. Beyond the elastic limit the motion is illustrative.'}</p>
        {!elastic && <p className="small" style={{ color: 'var(--danger)', textAlign: 'center' }}>{t('Past the elastic limit: the spring is being permanently stretched and no longer obeys Hooke’s law.')}</p>}
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Hanging mass')} value={grams} min={0} max={500} step={50} unit="g" onChange={setGrams} />
        <Readouts
          items={[
            { label: 'F = m g', value: `${fmt(F, 2)} N`, tone: 'var(--chart-3)' },
            { label: t('Extension x'), value: `${fmt(x * 100, 1)} cm`, tone: 'var(--primary)' },
            { label: 'F / x', value: x > 0 ? `${fmt(F / x, 1)} N/m` : '—' },
          ]}
        />
        <p className="small faint">{t('Read the extension where the red pointer meets the ruler: 0 is the unloaded length.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <h3>{uz?'Tebranish va muvozanat':'How the spring settles'}</h3>
          <Chart xLabel={t('time (s)')} yLabel={t('extension (cm)')} xMax={5.2} yMax={Math.max(1,x*180)} series={[
            {points:[[0,x*100],[5.2,x*100]],dashed:true,label:uz?'Muvozanat':'Equilibrium',color:'var(--chart-3)'},
            {points:Array.from({length:161},(_,i)=>{const time=elapsed*i/160;return [time,100*springMotion(grams/1000,sp.k,x,time).x] as [number,number]}),label:uz?'Cho‘zilish':'Extension'}
          ]} marker={{x:elapsed,y:motion.x*100}} legend />
          <h3>{uz?'Yuklarni taqqoslang':'Compare loads at equilibrium'}</h3>
          <Chart width={900} height={220} xLabel={t('force (N)')} yLabel={t('extension (cm)')} xMax={5} yMax={60} series={SPRINGS.map((s, i) => ({ points: pts(i), label: t(s.name), dots: true, color: `var(--chart-${i + 1})` }))} marker={{ x: F, y: x * 100 }} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 4. Mechanical power ─────────────────────────
export function PowerSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [m, setM] = useState(50);
  const [h, setH] = useState(6);
  const [T, setT] = useState(8);
  const [running, setRunning] = useState(false);
  const time = useRef(0);
  const done = useRef(false);
  const reset = () => {
    setRunning(false);
    time.current = 0;
    done.current = false;
  };
  useRun(running, (dt) => {
    time.current = Math.min(T, time.current + dt);
    if (time.current >= T) {
      done.current = true;
      setRunning(false);
    }
  });
  const W = m * G * h;
  const P = W / T;
  const y = (time.current / T) * h;
  useSnapshot(bridge, () => (!done.current ? 'Let the lift finish before recording.' : { mass: m, height: h, time: T, work: W, power: P }));
  const px = 22; // px per metre
  const groundY = 270;
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, rod, gold, blue }) => {
            rod([0, 0, -0.8], [0, 4.3, -0.8], 0.12);
            box([0, 4.3, 0], 0.7, 0.34, 2, blue);
            rod([0, 4.25, 0], [0, 0.7 + y * 0.32, 0]);
            box([0, 0.36 + y * 0.32, 0], 0.55 + m / 230, 0.72, 0.75, gold);
          }}>
        <svg viewBox="0 0 420 290" className="viz-svg" role="img" aria-label={t('An electric winch lifting a crate')}>
          <rect x={0} y={groundY} width={420} height={20} fill="var(--surface-3)" />
          <rect x={250} y={30} width={14} height={240} fill="var(--text-3)" />
          <rect x={150} y={24} width={120} height={10} rx={2} fill="var(--text-2)" />
          <circle cx={160} cy={40} r={9} fill="var(--surface)" stroke="var(--text)" strokeWidth={2} />
          <rect x={270} y={220} width={60} height={40} rx={5} fill="var(--chart-2)" stroke="var(--text)" />
          <text x={300} y={245} textAnchor="middle" fontSize="11" fontWeight={700} fill="#fff">
            {t('motor')}
          </text>
          <line x1={160} y1={40} x2={160} y2={groundY - 40 - y * px} stroke="var(--text)" strokeWidth={1.5} />
          <line x1={169} y1={40} x2={270} y2={235} stroke="var(--text)" strokeWidth={1.5} />
          <g transform={`translate(130 ${groundY - 40 - y * px})`}>
            <rect width={60} height={40} rx={3} fill="#b45309" stroke="var(--text)" />
            <line x1={0} y1={0} x2={60} y2={40} stroke="#78350f" />
            <line x1={60} y1={0} x2={0} y2={40} stroke="#78350f" />
            <text x={30} y={25} textAnchor="middle" fontSize="11" fontWeight={700} fill="#fff">
              {m} kg
            </text>
          </g>
          {/* Target height: where the bottom of the crate stops, with a dimension arrow from the ground. */}
          <line x1={80} y1={groundY - h * px} x2={200} y2={groundY - h * px} stroke="var(--text-3)" strokeDasharray="4 3" />
          <line x1={95} y1={groundY - 2} x2={95} y2={groundY - h * px + 2} stroke="var(--chart-3)" strokeWidth={1.5} />
          <path d={`M91 ${groundY - h * px + 8} L95 ${groundY - h * px} L99 ${groundY - h * px + 8} M91 ${groundY - 8} L95 ${groundY} L99 ${groundY - 8}`} fill="none" stroke="var(--chart-3)" strokeWidth={1.5} />
          <text x={88} y={groundY - (h * px) / 2 + 4} textAnchor="end" fontSize="11" fontWeight={700} fill="var(--chart-3)">
            h = {h} m
          </text>
          <text x={20} y={20} fontSize="12" fill="var(--text-2)">
            t = {fmt(time.current, 1)} s
          </text>
        </svg>
        </Bench>
        <RunButtons running={running} onRun={() => (reset(), setRunning(true))} onReset={reset} runLabel={t('Lift the crate')} />
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Mass of the crate')} value={m} min={10} max={200} step={10} unit="kg" onChange={(x) => (setM(x), reset())} />
        <Slider label={t('Height lifted')} value={h} min={2} max={10} step={1} unit="m" onChange={(x) => (setH(x), reset())} />
        <Slider label={t('Time taken (winch speed setting)')} value={T} min={2} max={20} step={1} unit="s" onChange={(x) => (setT(x), reset())} />
        <Readouts
          items={[
            { label: 'W = m g h', value: `${fmt(W, 0)} J`, tone: 'var(--chart-3)' },
            { label: 'P = W / t', value: `${fmt(P, 0)} W`, tone: 'var(--primary)' },
          ]}
        />
        <p className="small faint">{t('Model: the crate rises at a steady speed, so all the work goes into potential energy; losses in the motor and pulley are ignored.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('time taken (s)')} yLabel={t('power (W)')} xMax={20} yMax={+(Math.max(500, ...trials.map((x) => x.values.power)) * 1.15).toFixed(0)} series={[{ points: trials.map((x) => [x.values.time, x.values.power] as [number, number]), label: t('your recorded trials'), dots: true }]} marker={{ x: T, y: P }} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 5. Moments and levers ─────────────────────────
export function MomentsSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [W1, setW1] = useState(6);
  const [d1, setD1] = useState(0.4);
  const [W2, setW2] = useState(4);
  const [d2, setD2] = useState(0.3);
  const M1 = W1 * d1;
  const M2 = W2 * d2;
  const balanced = Math.abs(M1 - M2) < 1e-6;
  const tilt = balanced ? 0 : Math.max(-10, Math.min(10, (M2 - M1) * 6)); // degrees, right side down when positive
  useSnapshot(bridge, () => (balanced ? { w1: W1, d1, w2: W2, d2, m1: M1, m2: M2 } : 'Move the weights until the beam balances, then record.'));
  const cx = 280;
  const cy = 120;
  const px = 380; // px per metre
  // Weights hang vertically from their attachment point on the tilted beam.
  const rad = (tilt * Math.PI) / 180;
  const weight = (d: number, w: number, side: -1 | 1) => {
    const ax = cx + side * d * px * Math.cos(rad);
    const ay = cy + side * d * px * Math.sin(rad);
    return (
      <g key={side}>
        <line x1={ax} y1={ay + 5} x2={ax} y2={ay + 30} stroke="var(--text)" />
        <rect x={ax - 16} y={ay + 30} width={32} height={10 + w * 3} rx={3} fill={side < 0 ? 'var(--chart-1)' : 'var(--chart-3)'} stroke="var(--text)" />
        <text x={ax} y={ay + 52 + w * 3} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--text-2)">
          {w} N
        </text>
      </g>
    );
  };
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, rod, teal, gold, steel }) => {
            rod([0, 0, 0], [0, 2, 0], 0.2);
            box([0, 2, 0], 7, 0.14, 0.5, steel, -rad);
            for (const [d, W] of [
              [-d1, W1],
              [d2, W2],
            ]) {
              const x = 5 * d * Math.cos(rad),
                y = 2 - 5 * d * Math.sin(rad);
              rod([x, y, 0], [x, y - 0.65, 0]);
              box([x, y - 0.65, 0], 0.53, W * 0.085, 0.54, d < 0 ? teal : gold);
            }
          }}>
        <svg viewBox="0 0 560 230" className="viz-svg" role="img" aria-label={t('A beam balanced on a pivot with weights hanging on each side')}>
          <polygon points={`${cx},${cy + 8} ${cx - 22},${cy + 95} ${cx + 22},${cy + 95}`} fill="var(--text-3)" />
          <rect x={cx - 80} y={cy + 95} width={160} height={8} rx={2} fill="var(--text-2)" />
          <g transform={`rotate(${tilt} ${cx} ${cy})`}>
            <rect x={cx - 0.65 * px} y={cy - 5} width={1.3 * px} height={10} rx={3} fill="#d6b88d" stroke="var(--text)" />
            {Array.from({ length: 27 }, (_, i) => {
              const m = -0.65 + i * 0.05;
              return <line key={i} x1={cx + m * px} y1={cy - 5} x2={cx + m * px} y2={cy - (Math.round(m * 100) % 10 === 0 ? 12 : 8)} stroke="var(--text-2)" strokeWidth={0.8} />;
            })}
          </g>
          {weight(d1, W1, -1)}
          {weight(d2, W2, 1)}
          <circle cx={cx} cy={cy} r={4} fill="var(--text)" />
          <text x={cx} y={24} textAnchor="middle" fontSize="13" fontWeight={700} fill={balanced ? 'var(--success)' : 'var(--danger)'}>
            {balanced ? t('Balanced') : M2 > M1 ? t('Turns clockwise') : t('Turns anticlockwise')}
          </text>
        </svg>
        </Bench>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Left weight W₁')} value={W1} min={2} max={10} step={2} unit="N" onChange={setW1} />
        <Slider label={t('Left distance d₁')} value={d1} min={0.1} max={0.6} step={0.05} unit="m" onChange={setD1} />
        <Slider label={t('Right weight W₂')} value={W2} min={2} max={12} step={1} unit="N" onChange={setW2} />
        <Slider label={t('Right distance d₂')} value={d2} min={0.05} max={0.6} step={0.05} unit="m" onChange={setD2} />
        <Readouts
          items={[
            { label: t('Anticlockwise moment W₁ d₁'), value: `${fmt(M1, 2)} N·m`, tone: 'var(--chart-1)' },
            { label: t('Clockwise moment W₂ d₂'), value: `${fmt(M2, 2)} N·m`, tone: 'var(--chart-3)' },
          ]}
        />
        <p className="small faint">{t('Model: a light, rigid beam pivoted at its centre; distances are measured from the pivot.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('right weight (N)')} yLabel={t('balancing distance (m)')} xMax={12} yMax={0.7} series={[{ points: trials.map((x) => [x.values.w2, x.values.d2] as [number, number]), label: t('your recorded trials'), dots: true }]} legend />
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── 6. Centre of mass and stability ─────────────────────────
export function StabilitySim({ bridge, trials }: SimProps) {
  const t = useT();
  const [b, setB] = useState(0.4);
  const [h, setH] = useState(0.5);
  const [tiltDeg, setTilt] = useState(0);
  const [tippedAt, setTippedAt] = useState<number | null>(null);
  const fall = useRef(0);
  const critical = (Math.atan(b / 2 / h) * 180) / Math.PI;
  const tipped = tippedAt !== null;
  useRun(tipped && fall.current < 1, (dt) => {
    fall.current = Math.min(1, fall.current + dt * 1.5);
  });
  const change = (fn: () => void) => {
    fn();
    setTippedAt(null);
    setTilt(0);
    fall.current = 0;
  };
  const onTilt = (v: number) => {
    setTilt(v);
    // The platform passes through every whole degree on its way up, so even if the slider jumps,
    // the block topples at the first whole degree beyond the critical angle.
    if (tippedAt === null && v > critical) setTippedAt(Math.floor(critical) + 1);
  };
  useSnapshot(bridge, () => (tippedAt === null ? 'Tilt the platform until the block topples, then record.' : { base: b * 100, height: h * 100, tipAngle: tippedAt, predicted: critical, ratio: b / h }));
  // A uniform block of height 2h, so its centre of mass is at height h above the base.
  const px = 100; // px per metre
  const pivotX = 120;
  const pivotY = 300;
  const th = (tiltDeg * Math.PI) / 180;
  const extraRot = tipped ? fall.current * 90 : 0;
  const bx = 1.7 * px; // the block's downhill edge sits this far up the slope, so a toppled block still lies on the platform
  const H = 2 * h * px;
  const dx = bx + (b * px) / 2;
  const dy = -(8 + h * px);
  // SVG rotate(−θ) about the hinge: x' = dx cos θ + dy sin θ, y' = −dx sin θ + dy cos θ.
  const comX = pivotX + dx * Math.cos(th) + dy * Math.sin(th);
  const comY = pivotY - dx * Math.sin(th) + dy * Math.cos(th);
  const slopeY = pivotY - 8 / Math.cos(th) - (comX - pivotX) * Math.tan(th);
  const comInside = tiltDeg <= critical;
  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, ball, rod, gold, steel, blue }) => {
            const a = th + (extraRot * Math.PI) / 180;
            box([-1.6 + 2 * Math.cos(th), 0.1 + 2 * Math.sin(th), 0], 4, 0.18, 1.5, steel, th);
            const x = -1.6 + 2.2 * Math.cos(th) - 0.09 * Math.sin(th) + 0.65 * b * Math.cos(a) - 1.3 * h * Math.sin(a);
            const y = 0.1 + 2.2 * Math.sin(th) + 0.09 * Math.cos(th) + 0.65 * b * Math.sin(a) + 1.3 * h * Math.cos(a);
            box([x, y, 0], 1.3 * b, 2.6 * h, 0.8, blue, a);
            ball([x, y, 0.42], 0.075, gold);
            rod([x, y, 0.42], [x, 0, 0.42], 0.015, gold);
          }}>
        <svg viewBox="0 0 520 320" className="viz-svg" role="img" aria-label={t('A block standing on a platform that can be tilted')}>
          <rect x={0} y={pivotY} width={520} height={20} fill="var(--surface-3)" />
          <circle cx={pivotX} cy={pivotY} r={5} fill="var(--text-2)" />
          <g transform={`rotate(${-tiltDeg} ${pivotX} ${pivotY})`}>
            <rect x={pivotX} y={pivotY - 8} width={310} height={8} fill="var(--text-3)" />
            <g transform={`rotate(${-extraRot} ${pivotX + bx} ${pivotY - 8})`}>
              <rect x={pivotX + bx} y={pivotY - 8 - H} width={b * px} height={H} fill="var(--chart-2)" opacity={0.85} stroke="var(--text)" />
              <circle cx={pivotX + dx} cy={pivotY - 8 - h * px} r={5} fill="var(--text)" />
            </g>
          </g>
          {!tipped && <line x1={comX} y1={comY} x2={comX} y2={slopeY + 2} stroke={comInside ? 'var(--success)' : 'var(--danger)'} strokeWidth={2} strokeDasharray="5 4" />}
          <text x={500} y={30} textAnchor="end" fontSize="13" fontWeight={700} fill={tipped ? 'var(--danger)' : 'var(--success)'}>
            {tipped ? t('Toppled at {a}°', { a: tippedAt }) : t('Standing')}
          </text>
        </svg>
        </Bench>
      </div>
      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Width of the base b')} value={b * 100} min={20} max={80} step={5} unit="cm" onChange={(v) => change(() => setB(v / 100))} />
        <Slider label={t('Height of the centre of mass h')} value={h * 100} min={20} max={80} step={5} unit="cm" onChange={(v) => change(() => setH(v / 100))} />
        <Slider label={t('Tilt of the platform')} value={tiltDeg} min={0} max={70} step={1} unit="°" onChange={onTilt} />
        <Readouts
          items={[
            { label: t('Predicted tipping angle tan θ = (b/2) / h'), value: `${fmt(critical, 1)}°`, tone: 'var(--primary)' },
            { label: t('Weight line falls'), value: comInside ? t('inside the base') : t('outside the base'), tone: comInside ? 'var(--success)' : 'var(--danger)' },
          ]}
        />
        <button className="btn btn-ghost" onClick={() => change(() => undefined)}>
          <RotateCcw size={16} /> {t('Stand the block up again')}
        </button>
        <p className="small faint">{t('Model: a uniform block that does not slide; it topples when the vertical line through its centre of mass passes outside its base.')}</p>
      </div>
      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} height={220} xLabel={t('width of the base (cm)')} yLabel={t('tipping angle (°)')} xMax={80} yMax={70} series={[{ points: trials.map((x) => [x.values.base, x.values.tipAngle] as [number, number]), label: t('your recorded trials'), dots: true }]} legend />
        </div>
      </div>
    </div>
  );
}
