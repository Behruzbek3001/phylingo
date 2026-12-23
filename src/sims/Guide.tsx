import { useState } from 'react';
import type { ExperimentDef, LabCategory } from '../lab/types';
import { useLang, useT } from '../i18n';
import { photos } from './photos';
type Photo = keyof typeof photos;
const subjects: Record<LabCategory, Photo> = {
  Motion: 'Ferrari_4580',
  Forces: 'Projectile_motion0',
  'Energy and Momentum': 'Billiard_ball0',
  'Statics and Rotation': 'Pendulum1',
  'Oscillations and Waves': 'wave',
  Electricity: 'electric',
  Optics: 'Wave2',
  'Fluids and Heat': 'Steam_engine1',
  'Atoms and Nuclei': 'counter',
  'Gravitation and Space': 'Lunar_orbit0',
};
const scenes: Record<string, Photo> = {
  'specific-heat': 'heat',
  hooke: 'Spring_scale0',
  newton: 'Ferrari_4580',
  projectile: 'Projectile_motion0',
  collisions: 'Billiard_ball0',
  stability: 'Leaning_Tower_of_Pisa0',
  moments: 'Lever0',
  ohm: 'Multimeter1',
  circuits: 'Electrical_resistor0',
  capacitor: 'Capacitor0',
  induction: 'Electromagnet0',
  'wire-force': 'Electromagnet0',
  charges: 'Static_electricity0',
  balloons: 'Static_electricity0',
  'charge-sensor': 'Static_electricity0',
  'coulomb-exponent': 'Static_electricity0',
  'gas-laws': 'Syringe0',
  'ramp-timing': 'Billiard_ball0',
  'free-fall': 'Feather7',
  rocket: 'Saturn_V0',
  orbit: 'Lunar_orbit0',
  pendulum: 'Pendulum1',
  'mass-spring': 'Spring_scale0',
  'double-slit': 'Double-slit_experiment1',
  refraction: 'Rainbow0',
  pressure: 'wave',
  power: 'Pulley0',
  energy: 'Pendulum1',
  friction: 'Skid_mark0',
  circular: 'Ferrari_4580',
};
export function photo(def: ExperimentDef) {
  return photos[scenes[def.id] ?? subjects[def.category]];
}
export function Credits() {
  const uz = useLang() === 'uz';
  return (
    <details className="small muted" style={{ margin: '16px 0' }}>
      <summary style={{ cursor: 'pointer' }}>{uz ? 'Suratlar va modellar' : 'Photo and model credits'}</summary>
      <p>
        Ferrari 458 Italia ·{' '}
        <a href="https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6" target="_blank" rel="noreferrer">
          vicent091036
        </a>{' '}
        via Three.js · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Recompressed with
        modified materials and animated wheels. Earth and cloud maps via Three.js. Moon · NASA/GSFC/Arizona State
        University, LRO.
      </p>
      {Object.values(photos).map((p) => (
        <div key={p.link}>
          <a href={p.link} target="_blank" rel="noreferrer">
            {p.caption}
          </a>{' '}
          · {p.author} ·{' '}
          {Number(p.license) ? (
            <a href={'https://creativecommons.org/licenses/by-sa/' + p.license + '/'}>CC BY-SA {p.license}</a>
          ) : (
            p.license
          )}{' '}
          · resized
        </div>
      ))}
    </details>
  );
}
export function Subjects({ list, choose }: { list: ExperimentDef[]; choose: (c: string) => void }) {
  const t = useT();
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(min(168px,100%),1fr))',
        gap: 12,
        marginBottom: 20,
      }}
    >
      {Object.entries(subjects).map(([topic, key]) => (
        <button
          key={topic}
          onClick={() => choose(topic)}
          className="card interactive"
          style={{ padding: 0, overflow: 'hidden', textAlign: 'left', color: 'var(--text)' }}
        >
          <img
            src={photos[key].src}
            alt=""
            style={{ width: '100%', height: 104, objectFit: 'cover', display: 'block' }}
          />
          <div style={{ padding: 12, fontWeight: 750, fontSize: 14 }}>
            {t(topic)} · {list.filter((e) => e.category === topic).length} →
          </div>
        </button>
      ))}
    </div>
  );
}
export function Guide({ def, guided = false }: { def: ExperimentDef; guided?: boolean }) {
  const uz = useLang() === 'uz',
    p = photo(def);
  const [open, toggle] = useState(false);
  const key = def.id;
  const tasks: Record<string, string> = uz
    ? {
        'free-fall':
          'Shar va patni bir balandlikdan tashlang. Havoni olib tashlaganda vaqt farqi qanday o‘zgaradi?',
        rocket:
          'Bir xil dvigatelda 1000 kg va 2000 kg yoqilg‘ini sinang. Tezlik o‘zgarishi ham ikki baravar bo‘ladimi?',
        orbit: 'Oyni 1× tezlikda uchiring. Keyin 1.1× ni sinang. Davr va orbitani taqqoslang.',
        hooke: '100 g va 200 g yuk osing. Tebranish so‘ngach, cho‘zilishlarni solishtiring.',
      }
    : {
        'free-fall': 'Drop the ball and feather from 5 m. Repeat in a vacuum. Which landing time changes more?',
        rocket:
          'Burn 1,000 kg of fuel, pin the result, then try 2,000 kg with the same engine. Does the speed gain double?',
        orbit: 'Launch at 1× circular speed, then try 1.1×. Compare the shape and period of the two orbits.',
        hooke: 'Hang 100 g and then 200 g. Wait for the spring to settle each time. Does the extension double?',
        newton:
          'Turn friction off. Keep the force fixed and double the mass. Compare the slopes of the velocity graphs.',
        speed: 'Time the model car between two gates, then double the gap. Does the measured speed change?',
        acceleration: 'Start from rest. Compare the distance after 2 s and 4 s at the same acceleration.',
        collisions: 'Give two equal masses an elastic collision. Does the first car keep moving after impact?',
      };
  return (
    <div className="card" style={{ padding: 14, marginBottom: 14 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <button
          onClick={() => toggle(!open)}
          aria-expanded={open}
          aria-label={p.caption}
          style={{
            background: '#0b1721',
            border: 0,
            borderRadius: 12,
            overflow: 'hidden',
            padding: 0,
            width: open ? '100%' : 146,
            maxWidth: '100%',
            cursor: open ? 'zoom-out' : 'zoom-in',
          }}
        >
          <img
            src={p.src}
            alt={p.caption}
            style={{
              width: '100%',
              display: 'block',
              height: open ? 340 : 90,
              objectFit: open || key === 'hooke' ? 'contain' : 'cover',
            }}
          />
        </button>
        <div style={{ flex: '1 1 225px' }}>
          <div className="eyebrow">{uz ? 'Kuzating va sinang' : 'Observe & test'}</div>
          <p style={{ fontWeight: 650, margin: '4px 0' }}>
            {guided && (key === 'free-fall' || key === 'orbit') ? def.objective : (tasks[key] ?? def.objective)}
          </p>
        </div>
      </div>
      {open && (
        <p className="small muted">
          <a href={p.link} target="_blank" rel="noreferrer">
            {p.caption}
          </a>{' '}
          · {p.author} · {Number(p.license) ? 'CC BY-SA ' : ''}
          {p.license}
        </p>
      )}
      {(key === 'newton' || key === 'speed' || key === 'acceleration' || key === 'collisions') && (
        <p className="small muted" style={{ marginTop: 6 }}>
          Ferrari 458 Italia · {uz ? 'Masshtabli model' : 'Scale model with lab masses and speeds'} ·{' '}
          <a href="https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6">vicent091036</a> ·{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </p>
      )}
      {!guided && (
        <details className="small" style={{ marginTop: 9 }}>
          <summary style={{ cursor: 'pointer' }}>
            {uz ? 'Tajriba bosqichlari' : 'How to run this experiment'}
          </summary>
          {(['change', 'observe', 'record', 'compare', 'conclude'] as const).map((k, i) => (
            <p style={{ marginTop: 6 }} key={k}>
              {i + 1}. {def.instructions[k]}
            </p>
          ))}
        </details>
      )}
    </div>
  );
}
