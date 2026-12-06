import type { ReactNode } from 'react';

/**
 * v6 avatars: 32 original characters from a futuristic physics world, in four families. Each is a
 * bold silhouette with one dominant colour and a dark outline, drawn on a transparent background,
 * so it reads at 32 px on light and dark screens alike. The name is given in English here and in
 * Uzbek through the interface dictionary.
 *
 * Ids are stored on the server (lib/social.mjs checks their shape: `fx-…`), so never rename one;
 * add new ones instead.
 */
export interface FutureAvatar {
  id: string;
  theme: 'orbit' | 'fields' | 'light' | 'motion';
  label: string;
  /** One line on what the character is about (shown in the large preview). */
  blurb: string;
  art: ReactNode;
}

const O = '#0b1220'; // outline
const W = '#ffffff';
const sw = 2.5;

/** Two big eyes with pupils looking slightly up: the shared "face" that makes them characters. */
const eyes = (x1: number, x2: number, y: number, r = 4.2, look = -0.8) => (
  <g>
    <circle cx={x1} cy={y} r={r} fill={W} stroke={O} strokeWidth={1.6} />
    <circle cx={x2} cy={y} r={r} fill={W} stroke={O} strokeWidth={1.6} />
    <circle cx={x1 + 0.6} cy={y + look} r={r * 0.48} fill={O} />
    <circle cx={x2 + 0.6} cy={y + look} r={r * 0.48} fill={O} />
  </g>
);
const smile = (x: number, y: number, w = 6) => <path d={`M${x - w / 2} ${y} q${w / 2} ${w * 0.55} ${w} 0`} stroke={O} strokeWidth={2} fill="none" strokeLinecap="round" />;

export const FUTURE_AVATARS: FutureAvatar[] = [
  // ───────────── Orbit & Space ─────────────
  {
    id: 'fx-orbital-navigator-piko',
    theme: 'orbit',
    label: 'Orbital Navigator Piko',
    blurb: 'Plots transfer orbits and never wastes fuel.',
    art: (
      <g>
        <ellipse cx="32" cy="34" rx="29" ry="10" fill="none" stroke="#f59e0b" strokeWidth="3.2" transform="rotate(-18 32 34)" />
        <rect x="14" y="14" width="36" height="34" rx="14" fill="#2dd4bf" stroke={O} strokeWidth={sw} />
        <path d="M32 14 v-6" stroke={O} strokeWidth={sw} />
        <circle cx="32" cy="7" r="3.4" fill="#f59e0b" stroke={O} strokeWidth="1.8" />
        {eyes(25, 39, 29)}
        {smile(32, 38)}
        <path d="M9 42 a29 10 -18 0 0 17 4" fill="none" stroke="#f59e0b" strokeWidth="3.2" />
        <circle cx="55" cy="22" r="3.5" fill="#fde68a" stroke={O} strokeWidth="1.6" />
      </g>
    ),
  },
  {
    id: 'fx-nebula-diver',
    theme: 'orbit',
    label: 'Nebula Diver',
    blurb: 'Swims through gas clouds where new stars are born.',
    art: (
      <g>
        <circle cx="32" cy="31" r="24" fill="#e2e8f0" stroke={O} strokeWidth={sw} />
        <circle cx="32" cy="31" r="17" fill="#7c3aed" stroke={O} strokeWidth="2" />
        <path d="M18 34 q8 -10 16 -2 q8 8 14 -4 v4 q-4 12 -14 6 q-10 -6 -16 4z" fill="#f472b6" />
        <circle cx="24" cy="26" r="1.6" fill={W} />
        <circle cx="38" cy="23" r="1.1" fill={W} />
        <circle cx="40" cy="38" r="1.4" fill="#fde68a" />
        <path d="M22 22 q4 -5 10 -5" stroke={W} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.85" />
        <rect x="27" y="54" width="10" height="6" rx="2" fill="#94a3b8" stroke={O} strokeWidth="1.8" />
      </g>
    ),
  },
  {
    id: 'fx-comet-courier',
    theme: 'orbit',
    label: 'Comet Courier',
    blurb: 'Delivers messages on an elliptical orbit, right on time.',
    art: (
      <g>
        <path d="M6 54 L30 28 L40 38z" fill="#7dd3fc" opacity="0.9" />
        <path d="M10 58 L34 34" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
        <circle cx="40" cy="24" r="16" fill="#38bdf8" stroke={O} strokeWidth={sw} />
        <rect x="27" y="17" width="26" height="10" rx="5" fill="#0f172a" stroke={O} strokeWidth="1.6" />
        <circle cx="34" cy="22" r="3" fill="#22d3ee" />
        <circle cx="46" cy="22" r="3" fill="#22d3ee" />
        {smile(40, 32, 7)}
      </g>
    ),
  },
  {
    id: 'fx-pulsar-sentinel',
    theme: 'orbit',
    label: 'Pulsar Sentinel',
    blurb: 'Spins 700 times a second and keeps perfect time.',
    art: (
      <g>
        <path d="M32 32 L8 6 L16 4z M32 32 L56 58 L48 60z" fill="#a78bfa" stroke={O} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="32" cy="32" r="15" fill="#4f46e5" stroke={O} strokeWidth={sw} />
        <circle cx="32" cy="32" r="21" fill="none" stroke="#a78bfa" strokeWidth="2" strokeDasharray="4 4" />
        {eyes(26.5, 37.5, 30, 3.6)}
        {smile(32, 37, 5)}
      </g>
    ),
  },
  {
    id: 'fx-ring-ranger',
    theme: 'orbit',
    label: 'Ring Ranger',
    blurb: 'Patrols a ringed planet and counts every moonlet.',
    art: (
      <g>
        <circle cx="32" cy="32" r="17" fill="#fb923c" stroke={O} strokeWidth={sw} />
        <path d="M17 28 q15 6 30 0" stroke="#c2410c" strokeWidth="2.5" fill="none" />
        <ellipse cx="32" cy="35" rx="29" ry="8" fill="none" stroke={O} strokeWidth="5.5" transform="rotate(-12 32 35)" />
        <ellipse cx="32" cy="35" rx="29" ry="8" fill="none" stroke="#fde68a" strokeWidth="3" transform="rotate(-12 32 35)" />
        {eyes(26, 38, 24, 3.4)}
        <circle cx="54" cy="12" r="3" fill="#e2e8f0" stroke={O} strokeWidth="1.5" />
      </g>
    ),
  },
  {
    id: 'fx-gravity-whale',
    theme: 'orbit',
    label: 'Gravity Whale',
    blurb: 'So massive that light bends around it.',
    art: (
      <g>
        <path d="M6 36 q2 -22 26 -22 q22 0 24 16 l6 -8 v18 l-6 -6 q-4 16 -24 16 q-24 0 -26 -14z" fill="#1d4ed8" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M10 40 q20 10 42 0" stroke="#93c5fd" strokeWidth="2.5" fill="none" />
        <circle cx="22" cy="28" r="4" fill={W} stroke={O} strokeWidth="1.6" />
        <circle cx="22.6" cy="27.4" r="2" fill={O} />
        <path d="M30 6 q-6 4 -2 8 M36 4 q4 4 0 9" stroke="#93c5fd" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-lunar-rover',
    theme: 'orbit',
    label: 'Lunar Rover',
    blurb: 'Measures how high things bounce at one-sixth g.',
    art: (
      <g>
        <rect x="10" y="22" width="44" height="20" rx="6" fill="#facc15" stroke={O} strokeWidth={sw} />
        <rect x="18" y="12" width="28" height="12" rx="5" fill="#e5e7eb" stroke={O} strokeWidth="2" />
        <circle cx="26" cy="18" r="2.8" fill="#0ea5e9" />
        <circle cx="38" cy="18" r="2.8" fill="#0ea5e9" />
        <circle cx="18" cy="46" r="7" fill="#334155" stroke={O} strokeWidth="2" />
        <circle cx="46" cy="46" r="7" fill="#334155" stroke={O} strokeWidth="2" />
        <circle cx="18" cy="46" r="2.5" fill="#cbd5e1" />
        <circle cx="46" cy="46" r="2.5" fill="#cbd5e1" />
        <path d="M46 12 v-6 l8 -2" stroke={O} strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-star-forge',
    theme: 'orbit',
    label: 'Star Forge',
    blurb: 'Fuses hydrogen into helium and glows about it.',
    art: (
      <g>
        <path d="M32 3 l6 13 l14 -5 l-5 14 l13 7 l-13 7 l5 14 l-14 -5 l-6 13 l-6 -13 l-14 5 l5 -14 l-13 -7 l13 -7 l-5 -14 l14 5z" fill="#fbbf24" stroke={O} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="32" cy="32" r="13" fill="#f97316" stroke={O} strokeWidth="2" />
        {eyes(27, 37, 30, 3.2)}
        {smile(32, 36, 6)}
      </g>
    ),
  },

  // ───────────── Fields & Waves ─────────────
  {
    id: 'fx-magnetar-fox',
    theme: 'fields',
    label: 'Magnetar Fox',
    blurb: 'Its tail follows the magnetic field lines.',
    art: (
      <g>
        <path d="M6 30 q-2 -18 10 -24 q-2 14 8 18 M58 30 q2 -18 -10 -24 q2 14 -8 18" fill="none" stroke="#a855f7" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M12 12 l10 14 h20 l10 -14 l2 22 q-4 20 -22 22 q-18 -2 -22 -22z" fill="#f97316" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M20 40 q12 14 24 0 q-4 12 -12 14 q-8 -2 -12 -14z" fill={W} />
        {eyes(25, 39, 33, 3.6)}
        <path d="M30 44 h4 l-2 3z" fill={O} />
        <path d="M14 18 l4 6 M50 18 l-4 6" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-tesla-cat',
    theme: 'fields',
    label: 'Tesla Coil Cat',
    blurb: 'Its whiskers spark at a hundred thousand volts.',
    art: (
      <g>
        <path d="M14 26 l-2 -18 l12 10 h16 l12 -10 l-2 18 q4 22 -18 26 q-22 -4 -18 -26z" fill="#22d3ee" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        {eyes(25, 39, 32, 3.8)}
        <path d="M30 40 h4 l-2 2.5z" fill={O} />
        <path d="M4 36 l8 -2 l-3 5 l9 -2 M60 36 l-8 -2 l3 5 l-9 -2" stroke="#facc15" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 4 l-3 6 h5 l-3 6" stroke="#facc15" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    id: 'fx-wave-rider',
    theme: 'fields',
    label: 'Wave Rider Dolphin',
    blurb: 'Surfs exactly on the crest, never in the trough.',
    art: (
      <g>
        <path d="M2 50 q8 -10 15 0 t15 0 t15 0 t15 0 v12 h-60z" fill="#0ea5e9" stroke={O} strokeWidth="2" />
        <path d="M10 40 q6 -26 30 -28 l6 -6 v8 q10 4 12 14 l-8 -2 q-6 14 -24 14 l-6 6 v-8 q-6 2 -10 2z" fill="#64748b" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M18 38 q12 4 26 -6" stroke="#cbd5e1" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="44" cy="22" r="2.6" fill={O} />
      </g>
    ),
  },
  {
    id: 'fx-solenoid-serpent',
    theme: 'fields',
    label: 'Solenoid Serpent',
    blurb: 'Coils itself up to make a magnetic field inside.',
    art: (
      <g>
        <path d="M14 18 q-8 6 0 12 q8 6 0 12 q-8 6 0 12" fill="none" stroke={O} strokeWidth="8" strokeLinecap="round" />
        <path d="M14 18 q-8 6 0 12 q8 6 0 12 q-8 6 0 12" fill="none" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" />
        <path d="M24 32 h28" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
        <path d="M48 27 l6 5 l-6 5" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="22" cy="12" rx="10" ry="8" fill="#22c55e" stroke={O} strokeWidth={sw} />
        <circle cx="19" cy="10" r="2.6" fill={W} stroke={O} strokeWidth="1.2" />
        <circle cx="26" cy="10" r="2.6" fill={W} stroke={O} strokeWidth="1.2" />
        <circle cx="19.5" cy="9.6" r="1.2" fill={O} />
        <circle cx="26.5" cy="9.6" r="1.2" fill={O} />
        <path d="M30 14 l5 1 l-3 2 l4 1" stroke="#ef4444" strokeWidth="1.6" fill="none" />
      </g>
    ),
  },
  {
    id: 'fx-echo-bat',
    theme: 'fields',
    label: 'Echo Bat',
    blurb: 'Finds its way by timing sound echoes.',
    art: (
      <g>
        <path d="M32 22 q-10 -4 -18 4 q-8 -2 -12 6 q8 -2 10 4 q6 -4 10 2 q4 -6 10 -4 q6 -2 10 4 q4 -6 10 -2 q2 -6 10 -4 q-4 -8 -12 -6 q-8 -8 -18 -4z" fill="#6d28d9" stroke={O} strokeWidth="2" strokeLinejoin="round" />
        <path d="M24 22 l-2 -8 l6 5 h8 l6 -5 l-2 8 q2 16 -10 18 q-12 -2 -10 -18z" fill="#8b5cf6" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        {eyes(28, 36, 26, 3)}
        <path d="M30 34 l2 2 l2 -2" stroke={W} strokeWidth="1.6" fill="none" />
        <path d="M18 48 q14 8 28 0 M22 55 q10 6 20 0" stroke="#c4b5fd" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-plasma-jelly',
    theme: 'fields',
    label: 'Plasma Jelly',
    blurb: 'A glowing jellyfish made of ionised gas.',
    art: (
      <g>
        <path d="M10 30 q0 -22 22 -22 q22 0 22 22 q-4 4 -8 0 q-4 4 -7 0 q-4 4 -7 0 q-3 4 -7 0 q-4 4 -7 0 q-4 4 -8 0z" fill="#ec4899" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M18 34 q-4 8 2 14 q4 6 -2 12 M32 34 q4 8 -2 14 q-4 6 2 12 M46 34 q-4 8 2 14 q4 6 -2 12" stroke="#f9a8d4" strokeWidth="3" fill="none" strokeLinecap="round" />
        {eyes(25, 39, 20, 3.6)}
        <path d="M16 14 q4 -4 8 -4" stroke={W} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
      </g>
    ),
  },
  {
    id: 'fx-aurora-moth',
    theme: 'fields',
    label: 'Aurora Moth',
    blurb: 'Dances where the solar wind meets the magnetic field.',
    art: (
      <g>
        <path d="M30 30 q-20 -24 -26 -8 q-2 12 26 12z M34 30 q20 -24 26 -8 q2 12 -26 12z" fill="#34d399" stroke={O} strokeWidth="2" strokeLinejoin="round" />
        <path d="M30 34 q-18 4 -20 16 q8 4 20 -12z M34 34 q18 4 20 16 q-8 4 -20 -12z" fill="#a78bfa" stroke={O} strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="32" cy="34" rx="5" ry="14" fill="#1e293b" stroke={O} strokeWidth="1.6" />
        <circle cx="30" cy="25" r="1.8" fill={W} />
        <circle cx="34" cy="25" r="1.8" fill={W} />
        <path d="M30 20 q-4 -10 -10 -12 M34 20 q4 -10 10 -12" stroke={O} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M10 18 q4 2 8 0 M46 18 q4 2 8 0" stroke="#d1fae5" strokeWidth="1.8" fill="none" />
      </g>
    ),
  },
  {
    id: 'fx-dipole-duo',
    theme: 'fields',
    label: 'Dipole Duo',
    blurb: 'Plus and minus: opposite, and always together.',
    art: (
      <g>
        <path d="M22 18 q10 -10 20 0 M22 46 q10 10 20 0" stroke="#94a3b8" strokeWidth="2" fill="none" strokeDasharray="3 3" />
        <circle cx="18" cy="32" r="13" fill="#ef4444" stroke={O} strokeWidth={sw} />
        <circle cx="46" cy="32" r="13" fill="#3b82f6" stroke={O} strokeWidth={sw} />
        <path d="M12 26 h12 M18 20 v12" stroke={W} strokeWidth="3" strokeLinecap="round" />
        <path d="M40 26 h12" stroke={W} strokeWidth="3" strokeLinecap="round" />
        <circle cx="14" cy="38" r="1.8" fill={O} />
        <circle cx="22" cy="38" r="1.8" fill={O} />
        <circle cx="42" cy="38" r="1.8" fill={O} />
        <circle cx="50" cy="38" r="1.8" fill={O} />
      </g>
    ),
  },

  // ───────────── Light & Quanta ─────────────
  {
    id: 'fx-prism-manta',
    theme: 'light',
    label: 'Prism Manta',
    blurb: 'Glides through light and splits it into colours.',
    art: (
      <g>
        <path d="M32 14 q-14 2 -28 14 q14 2 18 10 l10 20 l10 -20 q4 -8 18 -10 q-14 -12 -28 -14z" fill="#0f766e" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M32 14 l-8 22 h16z" fill="#99f6e4" stroke={O} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M40 36 l20 6 M40 36 l20 10 M40 36 l18 14" stroke="#ef4444" strokeWidth="2.2" />
        <path d="M40 36 l20 10" stroke="#facc15" strokeWidth="2.2" />
        <path d="M40 36 l18 14" stroke="#3b82f6" strokeWidth="2.2" />
        <path d="M2 30 l22 4" stroke={W} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="26" cy="24" r="2.4" fill={W} stroke={O} strokeWidth="1" />
        <circle cx="38" cy="24" r="2.4" fill={W} stroke={O} strokeWidth="1" />
      </g>
    ),
  },
  {
    id: 'fx-photon-firefly',
    theme: 'light',
    label: 'Photon Firefly',
    blurb: 'Carries one quantum of light at a time.',
    art: (
      <g>
        <circle cx="32" cy="42" r="16" fill="#fde047" opacity="0.45" />
        <ellipse cx="20" cy="22" rx="11" ry="7" fill="#e0f2fe" stroke={O} strokeWidth="1.8" transform="rotate(-25 20 22)" />
        <ellipse cx="44" cy="22" rx="11" ry="7" fill="#e0f2fe" stroke={O} strokeWidth="1.8" transform="rotate(25 44 22)" />
        <ellipse cx="32" cy="40" rx="9" ry="12" fill="#facc15" stroke={O} strokeWidth={sw} />
        <circle cx="32" cy="24" r="9" fill="#1e293b" stroke={O} strokeWidth="2" />
        <circle cx="29" cy="23" r="2.4" fill={W} />
        <circle cx="35" cy="23" r="2.4" fill={W} />
        <path d="M28 16 l-4 -8 M36 16 l4 -8" stroke={O} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M6 40 h6 M52 40 h6 M32 58 v4" stroke="#facc15" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-laser-lynx',
    theme: 'light',
    label: 'Laser Lynx',
    blurb: 'Sees in a single, perfectly coherent colour.',
    art: (
      <g>
        <path d="M12 28 l-2 -20 l6 4 l8 10 h16 l8 -10 l6 -4 l-2 20 q4 24 -20 26 q-24 -2 -20 -26z" fill="#d4a373" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M10 8 l-2 -4 M54 8 l2 -4" stroke={O} strokeWidth="2.4" strokeLinecap="round" />
        <rect x="16" y="28" width="32" height="9" rx="4.5" fill="#111827" stroke={O} strokeWidth="1.6" />
        <path d="M18 32.5 h28" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
        <path d="M28 44 h8 l-4 4z" fill={O} />
        <path d="M14 42 l-8 2 M14 46 l-8 4 M50 42 l8 2 M50 46 l8 4" stroke={O} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-quantum-cat',
    theme: 'light',
    label: 'Superposition Cat',
    blurb: 'Both asleep and awake until somebody checks.',
    art: (
      <g>
        <rect x="6" y="34" width="52" height="24" rx="3" fill="#a16207" stroke={O} strokeWidth={sw} />
        <path d="M6 34 l8 -6 h36 l8 6" fill="#ca8a04" stroke={O} strokeWidth="2" strokeLinejoin="round" />
        <path d="M18 34 l-2 -18 l8 6 h16 l8 -6 l-2 18z" fill="#f1f5f9" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <circle cx="26" cy="28" r="2.6" fill={O} />
        <path d="M35 28 h5" stroke={O} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M32 46 l-4 -4 h8z M28 50 h8" stroke="#fef3c7" strokeWidth="2" fill="none" />
        <path d="M12 44 q4 -4 8 0 q4 4 8 0" stroke="#fef3c7" strokeWidth="2" fill="none" />
      </g>
    ),
  },
  {
    id: 'fx-lens-chameleon',
    theme: 'light',
    label: 'Lens Chameleon',
    blurb: 'Its eye is a lens with a focal length of its choosing.',
    art: (
      <g>
        <path d="M6 42 q0 -26 26 -26 q22 0 26 18 q-4 14 -22 16 h-16 q-8 6 -14 -8z" fill="#84cc16" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M14 42 q0 10 10 10 q6 0 6 -6 q0 -4 -4 -4" stroke={O} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <circle cx="40" cy="28" r="11" fill="#e0f2fe" stroke={O} strokeWidth={sw} />
        <path d="M33 28 q7 -6 14 0 q-7 6 -14 0z" fill="#38bdf8" stroke={O} strokeWidth="1.4" />
        <circle cx="40" cy="28" r="2.2" fill={O} />
        <path d="M52 40 q-4 2 -8 0" stroke={O} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M20 24 q4 -3 8 -2" stroke="#d9f99d" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-spectrum-parrot',
    theme: 'light',
    label: 'Spectrum Parrot',
    blurb: 'Can name every wavelength from red to violet.',
    art: (
      <g>
        <path d="M30 60 q-14 -4 -16 -22 q-2 -18 14 -26 q16 -6 22 8 l-6 4 q4 10 -2 20 q-4 10 -12 16z" fill="#ef4444" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M18 40 q4 10 12 16 l2 -10z" fill="#f59e0b" stroke={O} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M20 46 q4 8 10 10 l1 -6z" fill="#22c55e" />
        <path d="M44 20 l12 4 l-8 8z" fill="#facc15" stroke={O} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="36" cy="20" r="4" fill={W} stroke={O} strokeWidth="1.6" />
        <circle cx="36.6" cy="19.4" r="2" fill={O} />
        <path d="M22 4 q6 2 8 8 M30 4 q2 4 2 8" stroke="#3b82f6" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M26 4 q4 2 5 8" stroke="#8b5cf6" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-atom-sprite',
    theme: 'light',
    label: 'Atom Sprite',
    blurb: 'Lives in the nucleus and keeps its electrons in line.',
    art: (
      <g>
        <ellipse cx="32" cy="32" rx="28" ry="10" fill="none" stroke="#06b6d4" strokeWidth="3" />
        <ellipse cx="32" cy="32" rx="28" ry="10" fill="none" stroke="#06b6d4" strokeWidth="3" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="28" ry="10" fill="none" stroke="#06b6d4" strokeWidth="3" transform="rotate(-60 32 32)" />
        <circle cx="32" cy="32" r="11" fill="#f43f5e" stroke={O} strokeWidth={sw} />
        {eyes(28, 36, 30.5, 2.8)}
        {smile(32, 35, 4)}
        <circle cx="58" cy="30" r="3.2" fill="#facc15" stroke={O} strokeWidth="1.4" />
        <circle cx="16" cy="12" r="3.2" fill="#facc15" stroke={O} strokeWidth="1.4" />
      </g>
    ),
  },
  {
    id: 'fx-hologram-hare',
    theme: 'light',
    label: 'Hologram Hare',
    blurb: 'Made of interference patterns, and quick with them.',
    art: (
      <g>
        <path d="M20 26 q-6 -22 2 -22 q6 0 6 22 M44 26 q6 -22 -2 -22 q-6 0 -6 22" fill="#a5f3fc" stroke={O} strokeWidth="2" />
        <ellipse cx="32" cy="38" rx="18" ry="16" fill="#67e8f9" stroke={O} strokeWidth={sw} />
        <path d="M16 34 h32 M15 40 h34 M17 46 h30" stroke={W} strokeWidth="1.4" opacity="0.7" />
        {eyes(25, 39, 34, 3.4)}
        <path d="M30 42 h4 l-2 2.5z" fill={O} />
        <path d="M29 46 v3 M35 46 v3" stroke={O} strokeWidth="1.6" />
      </g>
    ),
  },

  // ───────────── Motion & Machines ─────────────
  {
    id: 'fx-gyroscope-owl',
    theme: 'motion',
    label: 'Gyroscope Owl',
    blurb: 'Keeps its balance thanks to angular momentum.',
    art: (
      <g>
        <ellipse cx="32" cy="34" rx="30" ry="9" fill="none" stroke="#f59e0b" strokeWidth="3" />
        <path d="M14 22 l2 -12 l8 8 h16 l8 -8 l2 12 q4 30 -18 34 q-22 -4 -18 -34z" fill="#78716c" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <circle cx="25" cy="28" r="6.5" fill="#fef3c7" stroke={O} strokeWidth="1.8" />
        <circle cx="39" cy="28" r="6.5" fill="#fef3c7" stroke={O} strokeWidth="1.8" />
        <circle cx="25" cy="28" r="3" fill={O} />
        <circle cx="39" cy="28" r="3" fill={O} />
        <path d="M30 35 l2 4 l2 -4z" fill="#f59e0b" stroke={O} strokeWidth="1.2" />
        <path d="M2 34 a30 9 0 0 0 60 0" fill="none" stroke="#f59e0b" strokeWidth="3" />
        <path d="M32 4 v6" stroke={O} strokeWidth="2.2" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-pendulum-pilot',
    theme: 'motion',
    label: 'Pendulum Pilot',
    blurb: 'Flies by the period of a swinging bob.',
    art: (
      <g>
        <path d="M14 30 q0 -22 18 -22 q18 0 18 22 v6 h-36z" fill="#dc2626" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <rect x="16" y="22" width="32" height="12" rx="6" fill="#0f172a" stroke={O} strokeWidth="1.8" />
        <circle cx="25" cy="28" r="3.4" fill="#7dd3fc" />
        <circle cx="39" cy="28" r="3.4" fill="#7dd3fc" />
        <path d="M18 36 q14 10 28 0 v6 q-14 8 -28 0z" fill="#fecaca" stroke={O} strokeWidth="2" />
        <path d="M32 44 l10 12" stroke={O} strokeWidth="1.8" />
        <circle cx="43" cy="57" r="4.5" fill="#facc15" stroke={O} strokeWidth="1.8" />
        <path d="M30 56 a14 14 0 0 1 -6 -6" stroke="#94a3b8" strokeWidth="1.6" fill="none" strokeDasharray="2 2" />
      </g>
    ),
  },
  {
    id: 'fx-torque-turtle',
    theme: 'motion',
    label: 'Torque Turtle',
    blurb: 'Slow, steady, and very good with levers.',
    art: (
      <g>
        <path d="M44 40 q10 -4 14 4 q-4 6 -12 2" fill="#4ade80" stroke={O} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="54" cy="41" r="1.6" fill={O} />
        <path d="M12 46 l-4 8 M22 48 l-2 8 M36 48 l2 8" stroke={O} strokeWidth="4" strokeLinecap="round" />
        <path d="M6 44 q0 -26 22 -26 q22 0 22 26z" fill="#15803d" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <circle cx="28" cy="34" r="8" fill="#a3e635" stroke={O} strokeWidth="2" />
        <path d="M28 22 v4 M28 42 v4 M16 34 h4 M36 34 h4 M20 26 l3 3 M33 39 l3 3 M36 26 l-3 3 M23 39 l-3 3" stroke={O} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="28" cy="34" r="2.6" fill={O} />
      </g>
    ),
  },
  {
    id: 'fx-spring-kangaroo',
    theme: 'motion',
    label: 'Spring Kangaroo',
    blurb: 'Stores elastic energy in every hop.',
    art: (
      <g>
        <path d="M22 50 l4 -3 l-4 -3 l4 -3 l-4 -3 l4 -3" stroke="#64748b" strokeWidth="3" fill="none" strokeLinejoin="round" />
        <path d="M14 56 h18" stroke={O} strokeWidth="3" strokeLinecap="round" />
        <path d="M26 36 q-6 -18 8 -24 l2 -8 l4 8 q10 4 8 14 q-2 8 -10 10 q4 6 0 12 l-8 -2z" fill="#d97706" stroke={O} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M48 34 q10 8 12 20" stroke="#d97706" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M48 34 q10 8 12 20" stroke={O} strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <circle cx="40" cy="20" r="3" fill={W} stroke={O} strokeWidth="1.4" />
        <circle cx="40.6" cy="19.6" r="1.5" fill={O} />
        <path d="M46 26 l3 1" stroke={O} strokeWidth="2" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-cradle-bot',
    theme: 'motion',
    label: 'Cradle Bot',
    blurb: 'Passes momentum along a row of steel balls.',
    art: (
      <g>
        <rect x="8" y="10" width="48" height="16" rx="6" fill="#94a3b8" stroke={O} strokeWidth={sw} />
        {eyes(24, 40, 18, 3.4, 0)}
        <path d="M14 26 v18 M24 26 v24 M32 26 v24 M40 26 v24 M50 26 l8 14" stroke={O} strokeWidth="1.6" />
        <circle cx="24" cy="52" r="5" fill="#cbd5e1" stroke={O} strokeWidth="2" />
        <circle cx="32" cy="52" r="5" fill="#cbd5e1" stroke={O} strokeWidth="2" />
        <circle cx="40" cy="52" r="5" fill="#cbd5e1" stroke={O} strokeWidth="2" />
        <circle cx="14" cy="49" r="5" fill="#f43f5e" stroke={O} strokeWidth="2" />
        <circle cx="58" cy="43" r="5" fill="#f43f5e" stroke={O} strokeWidth="2" />
      </g>
    ),
  },
  {
    id: 'fx-thrust-otter',
    theme: 'motion',
    label: 'Thrust Otter',
    blurb: 'Pushes gas back, so the gas pushes it forward.',
    art: (
      <g>
        <path d="M22 50 l-4 10 h10z M42 50 l4 10 h-10z" fill="#f97316" stroke={O} strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="16" y="34" width="10" height="18" rx="4" fill="#cbd5e1" stroke={O} strokeWidth="2" />
        <rect x="38" y="34" width="10" height="18" rx="4" fill="#cbd5e1" stroke={O} strokeWidth="2" />
        <ellipse cx="32" cy="30" rx="16" ry="18" fill="#92400e" stroke={O} strokeWidth={sw} />
        <ellipse cx="32" cy="36" rx="9" ry="7" fill="#fde68a" stroke={O} strokeWidth="1.4" />
        <circle cx="17" cy="16" r="4" fill="#92400e" stroke={O} strokeWidth="2" />
        <circle cx="47" cy="16" r="4" fill="#92400e" stroke={O} strokeWidth="2" />
        {eyes(26, 38, 26, 3.4)}
        <ellipse cx="32" cy="33" rx="2.6" ry="1.8" fill={O} />
      </g>
    ),
  },
  {
    id: 'fx-friction-penguin',
    theme: 'motion',
    label: 'Friction Penguin',
    blurb: 'Knows exactly how slippery the ice is.',
    art: (
      <g>
        <path d="M2 58 h60" stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
        <path d="M4 52 h10 M8 46 h8" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="34" cy="34" rx="16" ry="22" fill="#1e293b" stroke={O} strokeWidth={sw} />
        <ellipse cx="34" cy="38" rx="10" ry="16" fill={W} />
        {eyes(29, 39, 24, 3.2)}
        <path d="M31 30 l3 4 l3 -4z" fill="#f59e0b" stroke={O} strokeWidth="1.2" />
        <path d="M26 56 h7 M36 56 h7" stroke="#f59e0b" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M18 30 q-6 8 -2 14 M50 30 q6 8 2 14" stroke="#1e293b" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'fx-lever-beetle',
    theme: 'motion',
    label: 'Lever Beetle',
    blurb: 'Lifts a hundred times its weight with a long horn.',
    art: (
      <g>
        <path d="M4 58 h56" stroke={O} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M10 50 l6 8 M22 52 l2 6 M42 52 l-2 6 M54 50 l-6 8" stroke={O} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="32" cy="40" rx="22" ry="14" fill="#0d9488" stroke={O} strokeWidth={sw} />
        <path d="M32 27 v26" stroke={O} strokeWidth="2" />
        <circle cx="32" cy="24" r="9" fill="#115e59" stroke={O} strokeWidth="2" />
        <path d="M32 16 q-2 -8 8 -12" stroke={O} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M32 16 q-2 -8 8 -12" stroke="#facc15" strokeWidth="2" fill="none" strokeLinecap="round" />
        {eyes(28, 36, 24, 2.4, 0)}
        <path d="M20 36 q4 -3 8 -2" stroke="#5eead4" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    ),
  },
];

export const FUTURE_THEMES = [
  { id: 'orbit', label: 'Orbit and space' },
  { id: 'fields', label: 'Fields and waves' },
  { id: 'light', label: 'Light and quanta' },
  { id: 'motion', label: 'Motion and machines' },
] as const;
