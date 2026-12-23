import { Bench } from './Bench';
import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Readouts, fmt } from '../visuals/shared';
import { MEDIA, MediumPicker, RayDiagram } from '../visuals/extra';
import { useSnapshot, type SimProps } from './shared';
import { refract } from '../physics';
import { useT } from '../i18n';

export function RefractionSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [angle, setAngle] = useState(30);
  const [a, setA] = useState(0);
  const [b, setB] = useState(1);
  const n1 = MEDIA[a].n;
  const n2 = MEDIA[b].n;
  const r = refract(n1, n2, angle);
  // θ₂ = −1 marks total internal reflection in the data table.
  useSnapshot(bridge, () => ({ n1, n2, incident: angle, refracted: r.refractedDeg ?? -1, tir: r.totalInternalReflection ? 1 : 0, sin1: Math.sin((angle * Math.PI) / 180), sin2: r.refractedDeg === null ? -1 : Math.sin((r.refractedDeg * Math.PI) / 180) }));

  const curve: [number, number][] = [];
  for (let i = 0; i <= 89; i++) {
    const x = refract(n1, n2, i);
    if (x.refractedDeg !== null) curve.push([i, x.refractedDeg]);
  }
  const recorded = trials.filter((x) => x.values.n1 === n1 && x.values.n2 === n2 && x.values.tir === 0).map((x) => [x.values.incident, x.values.refracted] as [number, number]);

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          draw={({ box, rod, arrow, teal, gold, blue }) => {
            const ang = (angle * Math.PI) / 180,
              out = r.refractedDeg === null ? ang : (r.refractedDeg * Math.PI) / 180;
            box([0, 1, 0], 6, 2, 3, blue, 0, 0.25);
            rod([0, 0, 0], [0, 4, 0], 0.012);
            arrow([-2 * Math.sin(ang), 2 + 2 * Math.cos(ang), 0], [0, 2, 0], gold);
            arrow([0, 2, 0], [2 * Math.sin(out), 2 + (r.refractedDeg === null ? 1 : -1) * 2 * Math.cos(out), 0], teal);
          }}>
        <RayDiagram n1={n1} n2={n2} angle={angle} height={320} />
        </Bench>
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button className="btn btn-ghost" onClick={() => (setAngle(30), setA(0), setB(1))}>
            <RotateCcw size={16} /> {t('Reset')}
          </button>
        </div>
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Angle of incidence θ₁')} value={angle} min={0} max={89} unit="°" onChange={setAngle} />
        <MediumPicker label={t('Medium 1 (incoming ray)')} value={a} onChange={setA} />
        <MediumPicker label={t('Medium 2')} value={b} onChange={setB} />
        <Readouts
          items={[
            { label: t('Refraction angle θ₂'), value: r.refractedDeg === null ? t('none') : `${fmt(r.refractedDeg, 1)}°`, tone: 'var(--primary)' },
            { label: t('Reflection angle'), value: `${angle}°` },
            { label: t('Critical angle'), value: r.criticalDeg === null ? t('none (n₁ ≤ n₂)') : `${fmt(r.criticalDeg, 1)}°` },
            { label: t('Light reflected'), value: `${fmt(r.reflectance * 100, 1)} %` },
            { label: 'n₁ sin θ₁', value: fmt(n1 * Math.sin((angle * Math.PI) / 180), 3) },
            { label: 'n₂ sin θ₂', value: r.refractedDeg === null ? '—' : fmt(n2 * Math.sin((r.refractedDeg * Math.PI) / 180), 3) },
          ]}
        />
        {r.totalInternalReflection && <p className="small" style={{ color: 'var(--danger)' }}>{t('n₁ sin θ₁ is greater than n₂, so no refraction angle exists: all the light is reflected.')}</p>}
      </div>

      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} series={[{ points: curve, label: t('Snell’s law for these media'), dashed: true, color: 'var(--text-3)' }, { points: recorded, label: t('your recorded trials'), dots: true }]} xLabel={t('angle of incidence (°)')} yLabel={t('angle of refraction (°)')} xMax={90} yMax={90} height={220} marker={r.refractedDeg === null ? { x: angle } : { x: angle, y: r.refractedDeg }} legend />
        </div>
      </div>
    </div>
  );
}
