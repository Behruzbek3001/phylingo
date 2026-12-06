import { tNow } from '../i18n';
import { useRef, useState } from 'react';
import { Slider } from '../components/Slider';
import { C, Readouts, VizControls, fmt } from './shared';
import { useAnimationFrame } from '../utils/hooks';

const MEDIA = [
  { name: 'Air', v: 343 },
  { name: 'Water', v: 1480 },
  { name: 'Steel', v: 5900 },
];

export function Wave({ params }: { params?: Record<string, number | string> }) {
  const lockSpeed = Number(params?.lockSpeed ?? 0) === 1;
  const media = Number(params?.media ?? 0) === 1;
  const [A, setA] = useState(3);
  const [f, setF] = useState(media ? 200 : 0.5);
  const [lam, setLam] = useState(4);
  const [medium, setMedium] = useState(0);
  const t = useRef(0);
  const [, force] = useState(0);
  useAnimationFrame((dt) => {
    t.current += dt;
    force((n) => n + 1);
  }, true);

  const v = media ? MEDIA[medium].v : lockSpeed ? 4 : f * lam;
  const lambda = media || lockSpeed ? v / f : lam;
  const window = media ? 40 : lockSpeed ? 16 : 12; // metres shown
  // Media frequencies are audio-rate; animate them slowed down so the motion stays visible.
  const animF = media ? 0.6 : f;
  const W = 440;
  const X = (x: number) => 20 + (x / window) * W;
  const Y = (y: number) => 110 - y * 18;
  const y = (x: number) => A * Math.sin(2 * Math.PI * (x / lambda - animF * t.current));
  const pts = Array.from({ length: 300 }, (_, i) => {
    const x = (i / 299) * window;
    return `${X(x).toFixed(1)},${Y(y(x)).toFixed(1)}`;
  }).join(' ');
  const markX = window * 0.25;
  // First crest at or after x = 0 for the wavelength bracket.
  const phase = (animF * t.current) % 1;
  const crest0 = ((0.25 + phase) % 1) * lambda;
  const showBracket = crest0 + lambda < window;
  return (
    <div className="stack">
      <svg viewBox="0 0 480 220" className="viz-svg" role="img" aria-label={tNow('Animated transverse wave')}>
        <line x1={20} x2={460} y1={110} y2={110} stroke={C.grid} strokeWidth={1.5} />
        <polyline points={pts} fill="none" stroke={C.primary} strokeWidth={3} strokeLinejoin="round" />
        <line x1={X(markX)} x2={X(markX)} y1={Y(A) - 6} y2={Y(-A) + 6} stroke={C.text3} strokeDasharray="2 4" />
        <circle cx={X(markX)} cy={Y(y(markX))} r={7} fill={C.amber} stroke={C.surface} strokeWidth={2} />
        {showBracket && (
          <g>
            <line x1={X(crest0)} x2={X(crest0 + lambda)} y1={Y(A) - 14} y2={Y(A) - 14} stroke={C.blue} strokeWidth={2} />
            <line x1={X(crest0)} x2={X(crest0)} y1={Y(A) - 20} y2={Y(A) - 8} stroke={C.blue} strokeWidth={2} />
            <line x1={X(crest0 + lambda)} x2={X(crest0 + lambda)} y1={Y(A) - 20} y2={Y(A) - 8} stroke={C.blue} strokeWidth={2} />
            <text x={X(crest0 + lambda / 2)} y={Y(A) - 22} textAnchor="middle" fontSize="12" fontWeight="800" fill={C.blue}>
              λ = {fmt(lambda)} m
            </text>
          </g>
        )}
        <text x={466} y={Y(A) + 4} textAnchor="end" fontSize="11" fill={C.text3}>
          +A
        </text>
        <text x={240} y={212} textAnchor="middle" fontSize="11" fill={C.text3}>
          distance → ({window} m shown){media ? ' · animation slowed down' : ''}
        </text>
      </svg>
      {media && (
        <div className="segmented" style={{ alignSelf: 'center' }}>
          {MEDIA.map((m, i) => (
            <button key={m.name} className={i === medium ? 'active' : ''} onClick={() => setMedium(i)}>
              {m.name}
            </button>
          ))}
        </div>
      )}
      <VizControls>
        <Slider label="Amplitude" value={A} min={0.5} max={4.5} step={0.5} unit="cm" onChange={setA} />
        {media ? (
          <Slider label="Frequency (source)" value={f} min={100} max={400} step={10} unit="Hz" onChange={setF} />
        ) : (
          <Slider label="Frequency" value={f} min={0.25} max={2} step={0.25} unit="Hz" onChange={setF} />
        )}
        {!media && !lockSpeed && <Slider label="Wavelength" value={lam} min={1} max={6} step={0.5} unit="m" onChange={setLam} />}
      </VizControls>
      <Readouts
        items={[
          { label: 'Wave speed v', value: `${fmt(v)} m/s`, tone: C.primary },
          { label: 'Frequency f', value: `${f} Hz` },
          { label: 'Wavelength λ', value: `${fmt(lambda)} m`, tone: C.blue },
          { label: 'Period T = 1/f', value: `${fmt(1 / f, 4)} s` },
        ]}
      />
      {lockSpeed && <div className="viz-note">{tNow('The speed is fixed at 4 m/s by the medium. Raise f and λ must shrink so that v = fλ still holds.')}</div>}
      {media && <div className="viz-note">{tNow('The frequency is set by the source and never changes. The medium sets the speed, so the wavelength adjusts: λ = v / f.')}</div>}
    </div>
  );
}

export function SoundWave() {
  const [f, setF] = useState(1);
  const [A, setA] = useState(8);
  const t = useRef(0);
  const [, force] = useState(0);
  useAnimationFrame((dt) => {
    t.current += dt;
    force((n) => n + 1);
  }, true);
  const lambda = 120 / f; // px
  const cols = 44;
  const rows = 7;
  const disp = (x0: number) => A * Math.sin(2 * Math.PI * (x0 / lambda - 0.8 * f * t.current));
  const pressure = Array.from({ length: 200 }, (_, i) => {
    const x = 20 + (i / 199) * 440;
    // Compression where displacement gradient is negative.
    const p = -Math.cos(2 * Math.PI * ((x - 20) / lambda - 0.8 * f * t.current));
    return `${x.toFixed(1)},${(195 - p * A * 1.6).toFixed(1)}`;
  }).join(' ');
  return (
    <div className="stack">
      <svg viewBox="0 0 480 230" className="viz-svg" role="img" aria-label={tNow('Air molecules in a sound wave')}>
        <rect x={0} y={20} width={14} height={120} rx={4} fill={C.text3} />
        {Array.from({ length: cols * rows }, (_, i) => {
          const c = i % cols;
          const r = Math.floor(i / cols);
          const x0 = 26 + c * 10 + (r % 2) * 5;
          const x = x0 + disp(x0 - 26);
          const tracked = c === 18 && r === 3;
          return <circle key={i} cx={x} cy={30 + r * 16} r={tracked ? 5 : 3} fill={tracked ? C.red : C.primary} opacity={tracked ? 1 : 0.75} />;
        })}
        <line x1={20} x2={460} y1={195} y2={195} stroke={C.grid} />
        <polyline points={pressure} fill="none" stroke={C.blue} strokeWidth={2.5} />
        <text x={24} y={170} fontSize="11" fill={C.text3}>
          pressure
        </text>
      </svg>
      <VizControls>
        <Slider label="Frequency (pitch)" value={f} min={0.5} max={2.5} step={0.25} unit="×" onChange={setF} />
        <Slider label="Amplitude (loudness)" value={A} min={2} max={12} unit="" onChange={setA} />
      </VizControls>
      <div className="viz-note">Watch the red molecule: it only jiggles back and forth. The compressions (crowded regions) are what travel. Higher frequency packs them closer; larger amplitude makes them denser — louder.</div>
    </div>
  );
}
