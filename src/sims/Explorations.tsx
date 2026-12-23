import { useState } from 'react';
import { useLang } from '../i18n';
import { useAnimationFrame } from '../utils/hooks';
import { binary, coupled, immersion } from '../physics/explorations';
import { Bench } from './Bench';

export function Explorations() {
  const uz = useLang() === 'uz';
  const [mode, select] = useState(-1);
  const names = uz
    ? ['Suzish sharti', 'Qo‘sh yulduz', 'Bog‘langan prujinalar']
    : ['Buoyancy', 'Binary stars', 'Coupled springs'];
  return (
    <section className="card" style={{ marginBottom: 16 }}>
      <div className="row-wrap">
        <strong>{uz ? '3D tajribalar' : '3D free play'}</strong>
        {names.map((name, i) => (
          <button
            key={name}
            className={'chip ' + (mode === i ? 'active' : '')}
            aria-pressed={mode === i}
            onClick={() => select(i === mode ? -1 : i)}
          >
            {name}
          </button>
        ))}
      </div>
      {mode >= 0 && <Play key={mode} mode={mode} uz={uz} />}
    </section>
  );
}
function Play({ mode, uz }: { mode: number; uz: boolean }) {
  const [a, A] = useState([600, 1, 9][mode]),
    [b, B] = useState([1000, 2, 2][mode]);
  const [running, run] = useState(false),
    [time, set] = useState(0);
  useAnimationFrame((dt) => set((s) => s + dt * (mode === 1 ? 0.15 : 1)), running);
  function reset() {
    run(false);
    set(0);
  }
  const fluid = immersion(a, b),
    stars = binary(a, b, time),
    spring = coupled(a, b, time);
  const labels = uz
    ? [
        ['Jism zichligi', 'Suyuqlik zichligi'],
        ['Ikkinchi yulduz massasi', 'Masofa'],
        ['Chekka prujinalar', 'O‘rta prujina'],
      ]
    : [
        ['Cube density', 'Fluid density'],
        ['Companion mass', 'Separation'],
        ['Outer stiffness', 'Link stiffness'],
      ];
  const notes = uz
    ? [
        '10 cm kub. Suyuqlik zichligini oshiring va muvozanatdagi holatni kuzating.',
        'Birinchi yulduz massasi 1 M☉. Masofani ikki baravar oshirsangiz davr qanday o‘zgaradi?',
        'Har bir aravacha 1 kg. O‘rta prujina bikrligini nolga tushiring.',
      ]
    : [
        'A 10 cm cube at equilibrium. Raise the fluid density until it lifts off the bottom.',
        'The first star has one solar mass. Double the separation and compare the orbital periods.',
        'Each cart has a mass of 1 kg. Set the link stiffness to zero and watch the second cart.',
      ];
  const units = ['kg/m³', 'M☉', 'N/m'];
  return (
    <div className="sim-grid" style={{ marginTop: 16 }}>
      <div className="sim-stage card">
        <Bench
          space={mode === 1}
          draw={({ box, ball, rod, cart, path, teal, gold, blue, steel }) => {
            if (mode === 0) {
              box([0, 1.5, 0], 5, 3, 3, blue, 0, 0.3);
              box([0, 10 * fluid.centre, 0], 1, 1, 1, gold);
              for (const x of [-2.5, 2.5]) for (const z of [-1.5, 1.5]) rod([x, 0, z], [x, 4, z], 0.035);
            } else if (mode === 1) {
              ball([0, 1.9, 0], 0.05, steel);
              for (const r of [-stars.r1, stars.r2]) {
                path(64, (u) => [r * Math.cos(2 * Math.PI * u), 1.9, r * Math.sin(2 * Math.PI * u)], steel, 0.01);
                ball(
                  [r * Math.cos(stars.angle), 1.9, r * Math.sin(stars.angle)],
                  0.16 * Math.cbrt(r < 0 ? 1 : a),
                  r < 0 ? gold : blue,
                ).material.emissiveIntensity = 6;
              }
            } else {
              const x = -1.4 + 3 * spring.x1,
                y = 1.4 + 3 * spring.x2;
              cart(x, 0.9);
              cart(y, 0.9, gold);
              for (const i of [-4, 4]) box([i, 0.7, 0], 0.2, 1.4, 1.5, steel);
              for (const [l, r] of [[-4, x - 0.45], [y + 0.45, 4], ...(b ? [[x + 0.45, y - 0.45]] : [])])
                path(
                  70,
                  (u) => [l + (r - l) * u, 0.52 + 0.13 * Math.cos(u * 44), 0.13 * Math.sin(u * 44)],
                  l === x + 0.45 ? teal : steel,
                  0.027,
                );
            }
          }}
        />
        {mode !== 0 && (
          <div className="row-wrap">
            <button className="btn btn-primary" onClick={() => run(!running)}>
              {running ? (uz ? 'Pauza' : 'Pause') : uz ? 'Boshlash' : 'Play'}
            </button>
            <button className="btn btn-secondary" onClick={reset}>
              {uz ? 'Qayta' : 'Reset'}
            </button>
            {time.toFixed(2)} {mode === 1 ? (uz ? 'yil' : 'yr') : 's'}
          </div>
        )}
      </div>
      <div className="sim-panel card">
        <p>{notes[mode]}</p>
        {[a, b].map((v, i) => (
          <label className="slider" key={i}>
            <span className="slider-head">
              {labels[mode][i]}{' '}
              <b>
                {v} {mode === 1 && i ? 'AU' : units[mode]}
              </b>
            </span>
            <input
              type="range"
              min={(i ? [600, 1, 0] : [200, 0.2, 1])[mode]}
              max={(i ? [1400, 4, 10] : [2000, 4, 25])[mode]}
              step={[20, 0.1, 0.5][mode]}
              value={v}
              onChange={(e) => {
                reset();
                (i ? B : A)(Number(e.target.value));
              }}
            />
          </label>
        ))}
        <strong>
          {mode === 0
            ? (uz ? 'Botgan qism' : 'Submerged') + ' ' + (fluid.fraction * 100).toFixed(1) + '%'
            : mode === 1
              ? 'T = ' + stars.period.toFixed(3) + (uz ? ' yil' : ' yr')
              : 'x₁ = ' + spring.x1.toFixed(3) + ' m · x₂ = ' + spring.x2.toFixed(3) + ' m'}
        </strong>
        <p>
          {mode === 0
            ? 'mg = ' +
              fluid.weight.toFixed(2) +
              ' N · Fᵦ = ' +
              fluid.buoyancy.toFixed(2) +
              ' N · N = ' +
              fluid.support.toFixed(2) +
              ' N'
            : mode === 1
              ? 'T² = a³ / (M₁ + M₂)'
              : 'ω₁ = ' + spring.slow.toFixed(2) + ' rad/s · ω₂ = ' + spring.fast.toFixed(2) + ' rad/s'}
        </p>
      </div>
    </div>
  );
}
