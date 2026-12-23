import { Bench } from './Bench';
import { useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Readouts, fmt } from '../visuals/shared';
import { useAnimationFrame } from '../utils/hooks';
import { useSnapshot, type SimProps } from './shared';
import { lampResistance } from '../physics';
import { useT } from '../i18n';

type Component = 'resistor' | 'lamp';
const resistanceAt = (kind: Component, R0: number, V: number) => (kind === 'resistor' ? R0 : lampResistance(R0, V));

export function OhmSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [kind, setKind] = useState<Component>('resistor');
  const [V, setV] = useState(6);
  const [R0, setR0] = useState(20);
  const phase = useRef(0);
  const [, force] = useState(0);
  const R = resistanceAt(kind, R0, V);
  const I = V / R;
  const P = V * I;
  useAnimationFrame((dt) => {
    phase.current += dt * I * 60;
    force((n) => n + 1);
  }, true);

  useSnapshot(bridge, () => ({ voltage: V, current: I, resistance: R, power: P, lamp: kind === 'lamp' ? 1 : 0 }));

  const curve = Array.from({ length: 49 }, (_, i) => {
    const v = (i / 48) * 12;
    return [v, v / resistanceAt(kind, R0, v)] as [number, number];
  });
  const iMax = Math.max(0.1, 12 / R0) * 1.1;
  // Recorded trials come from the workspace's data table.
  const points = (lamp: number) => trials.filter((x) => x.values.lamp === lamp).map((x) => [x.values.voltage, x.values.current] as [number, number]);

  const loop: [number, number][] = [[80, 60], [480, 60], [480, 200], [80, 200], [80, 60]];
  const perim = 2 * (400 + 140);
  const dotAt = (d: number) => {
    let r = ((d % perim) + perim) % perim;
    for (let i = 1; i < loop.length; i++) {
      const seg = Math.hypot(loop[i][0] - loop[i - 1][0], loop[i][1] - loop[i - 1][1]);
      if (r <= seg) return [loop[i - 1][0] + ((loop[i][0] - loop[i - 1][0]) * r) / seg, loop[i - 1][1] + ((loop[i][1] - loop[i - 1][1]) * r) / seg];
      r -= seg;
    }
    return loop[0];
  };
  const glow = kind === 'lamp' ? Math.min(1, P / 3) : 0;

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <div className="segmented" style={{ alignSelf: 'center' }}>
          <button className={kind === 'resistor' ? 'active' : ''} onClick={() => setKind('resistor')}>
            {t('Fixed resistor')}
          </button>
          <button className={kind === 'lamp' ? 'active' : ''} onClick={() => setKind('lamp')}>
            {t('Filament lamp')}
          </button>
        </div>
        <Bench
          draw={({ circuit }) => {
            circuit(1, false, kind === 'lamp', glow, (phase.current * 16) / perim);
          }}>
        <svg viewBox="0 0 560 250" className="viz-svg" role="img" aria-label={t('Circuit with ammeter and voltmeter')}>
          <polyline points={loop.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--text-2)" strokeWidth={3} />
          {Array.from({ length: 22 }, (_, i) => {
            const [x, y] = dotAt((i / 22) * perim + phase.current);
            return <circle key={i} cx={x} cy={y} r={3.5} fill="var(--chart-3)" />;
          })}
          <rect x={64} y={110} width={32} height={40} fill="var(--surface)" />
          <line x1={66} x2={94} y1={118} y2={118} stroke="var(--text)" strokeWidth={4} />
          <line x1={72} x2={88} y1={130} y2={130} stroke="var(--text)" strokeWidth={4} />
          <line x1={66} x2={94} y1={140} y2={140} stroke="var(--text)" strokeWidth={4} />
          <text x={104} y={136} fontSize="13" fontWeight="800" fill="var(--text)">
            {V} V
          </text>
          {kind === 'resistor' ? (
            <rect x={240} y={48} width={80} height={24} rx={5} fill="var(--surface)" stroke="var(--text)" strokeWidth={2} />
          ) : (
            <g>
              <circle cx={280} cy={60} r={26} fill={`rgba(250, 204, 21, ${0.15 + glow * 0.75})`} stroke="var(--text)" strokeWidth={2} />
              {glow > 0.05 && <circle cx={280} cy={60} r={26 + glow * 22} fill="rgba(250, 204, 21, 0.18)" />}
              <path d="M266 60 q4 -12 8 0 q4 12 8 0 q4 -12 8 0" fill="none" stroke="var(--text)" strokeWidth={2} />
            </g>
          )}
          <text x={280} y={kind === 'lamp' ? 108 : 94} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-2)">
            R = {fmt(R, 1)} Ω
          </text>
          <polyline points="230,60 230,20 330,20 330,60" fill="none" stroke="var(--text-3)" strokeWidth={2} strokeDasharray="4 3" />
          <circle cx={280} cy={20} r={15} fill="var(--surface)" stroke="var(--text)" strokeWidth={2} />
          <text x={280} y={25} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--text)">
            V
          </text>
          <text x={302} y={14} fontSize="12" fontWeight="800" fill="var(--chart-2)">
            {fmt(V, 2)} V
          </text>
          <circle cx={480} cy={130} r={18} fill="var(--surface)" stroke="var(--text)" strokeWidth={2} />
          <text x={480} y={135} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--text)">
            A
          </text>
          <text x={506} y={135} fontSize="12" fontWeight="800" fill="var(--primary)">
            {fmt(I, 3)} A
          </text>
        </svg>
        </Bench>
        <p className="small faint" style={{ textAlign: 'center' }}>
          {t('Dots show conventional current; their speed is proportional to the current. Use “Record trial” to add readings to the graph.')}
        </p>
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Supply voltage V')} value={V} min={0} max={12} step={0.5} unit="V" onChange={setV} />
        <Slider label={kind === 'resistor' ? t('Resistance R') : t('Cold resistance R₀')} value={R0} min={5} max={100} step={5} unit="Ω" onChange={setR0} />
        <Readouts
          items={[
            { label: 'I = V / R', value: `${fmt(I * 1000, 1)} mA`, tone: 'var(--primary)' },
            { label: t('Resistance now'), value: `${fmt(R, 1)} Ω` },
            { label: 'P = V · I', value: `${fmt(P, 3)} W`, tone: 'var(--xp)' },
            { label: 'V / I', value: I > 0 ? `${fmt(V / I, 1)} Ω` : '—' },
          ]}
        />
        {kind === 'lamp' && <p className="small faint">{t('Teaching model: the filament’s resistance rises as it heats, R = R₀(1 + 0.25·V). Real bulbs follow the same trend with different numbers.')}</p>}
      </div>

      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart
            width={900}
            series={[
              { points: curve, label: kind === 'resistor' ? t('resistor (model)') : t('lamp (model)'), dashed: true, color: 'var(--text-3)' },
              { points: points(0), label: t('resistor readings'), dots: true, color: 'var(--chart-1)' },
              { points: points(1), label: t('lamp readings'), dots: true, color: 'var(--chart-3)' },
            ]}
            xLabel={t('voltage (V)')}
            yLabel={t('current (A)')}
            xMax={12}
            yMax={+iMax.toFixed(2)}
            height={230}
            marker={{ x: V, y: I }}
            legend
          />
        </div>
      </div>
    </div>
  );
}
