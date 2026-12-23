import { Bench } from './Bench';
import { useState } from 'react';
import { Slider } from '../components/Slider';
import { Chart } from '../components/Chart';
import { Readouts, fmt } from '../visuals/shared';
import { WavePlot } from '../visuals/extra';
import { Transport, useSnapshot, type SimProps } from './shared';
import { superpose, waveSpeed } from '../physics';
import { useT } from '../i18n';

export function InterferenceSim({ bridge, trials }: SimProps) {
  const t = useT();
  const [A1, setA1] = useState(3);
  const [A2, setA2] = useState(3);
  const [phase, setPhase] = useState(0);
  const [lambda, setLambda] = useState(4);
  const [f, setF] = useState(0.5);
  const [running, setRunning] = useState(true);
  const r = superpose(A1, A2, (phase * Math.PI) / 180);
  useSnapshot(bridge, () => ({ a1: A1, a2: A2, phase, amplitude: r.amplitude, wavelength: lambda, frequency: f, speed: waveSpeed(f, lambda) }));
  const curve = Array.from({ length: 73 }, (_, i) => [i * 5, superpose(A1, A2, (i * 5 * Math.PI) / 180).amplitude] as [number, number]);
  const recorded = trials.filter((x) => x.values.a1 === A1 && x.values.a2 === A2).map((x) => [x.values.phase, x.values.amplitude] as [number, number]);
  const kind = r.amplitude > A1 + A2 - 0.05 ? t('Constructive') : r.amplitude < Math.abs(A1 - A2) + 0.05 ? t('Destructive') : t('Partial');

  return (
    <div className="sim-grid">
      <div className="sim-stage card">
        <Bench
          animate={running}
          draw={({ path, teal, gold, blue }, seconds) => {
            for (const j of [-1, 0, 1])
              path(
                100,
                (u) => {
                  const a = 2 * Math.PI * ((10 * u) / lambda - f * seconds);
                  return [
                    8 * u - 4,
                    2 +
                      0.2 * ((j <= 0 ? A1 * Math.sin(a) : 0) + (j >= 0 ? A2 * Math.sin(a + (phase * Math.PI) / 180) : 0)),
                    j * 1.45,
                  ];
                },
                j === 0 ? teal : j < 0 ? blue : gold,
                j === 0 ? 0.048 : 0.025,
              );
          }}>
        <WavePlot A1={A1} A2={A2} phaseDeg={phase} wavelength={lambda} f={f} running={running} height={300} />
        </Bench>
        <p className="small faint" style={{ textAlign: 'center' }}>
          {t('The resultant is drawn at half scale so that it fits when the waves add fully.')}
        </p>
        <Transport running={running} onToggle={() => setRunning(!running)} onReset={() => (setA1(3), setA2(3), setPhase(0), setLambda(4), setF(0.5))} />
      </div>

      <div className="sim-panel card">
        <h3>{t('Controls')}</h3>
        <Slider label={t('Amplitude of wave 1')} value={A1} min={0} max={4} step={0.5} unit="cm" onChange={setA1} />
        <Slider label={t('Amplitude of wave 2')} value={A2} min={0} max={4} step={0.5} unit="cm" onChange={setA2} />
        <Slider label={t('Phase difference')} value={phase} min={0} max={360} step={15} unit="°" onChange={setPhase} />
        <Slider label={t('Wavelength λ')} value={lambda} min={2} max={6} step={0.5} unit="m" onChange={setLambda} />
        <Slider label={t('Frequency f')} value={f} min={0.25} max={1.5} step={0.25} unit="Hz" onChange={setF} />
        <Readouts
          items={[
            { label: t('Resultant amplitude'), value: `${fmt(r.amplitude, 2)} cm`, tone: 'var(--primary)' },
            { label: t('Interference'), value: kind },
            { label: t('Path difference'), value: `${fmt(phase / 360, 2)} λ` },
            { label: 'v = f λ', value: `${fmt(waveSpeed(f, lambda), 2)} m/s` },
          ]}
        />
      </div>

      <div className="sim-charts">
        <div className="card card-tight" style={{ gridColumn: '1 / -1' }}>
          <Chart width={900} series={[{ points: curve, label: '√(A₁² + A₂² + 2A₁A₂cos φ)', dashed: true, color: 'var(--text-3)' }, { points: recorded, label: t('your recorded trials'), dots: true }]} xLabel={t('phase difference (°)')} yLabel={t('resultant amplitude (cm)')} xMax={360} yMax={8} height={210} marker={{ x: phase, y: r.amplitude }} legend />
        </div>
      </div>
    </div>
  );
}
