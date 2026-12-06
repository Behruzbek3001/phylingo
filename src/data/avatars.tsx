import type { ReactNode } from 'react';
import { Piko, type PikoMood } from '../components/Piko';

import { FUTURE_AVATARS, FUTURE_THEMES } from './avatarsFuture';
import { V7_AVATARS, V7_THEMES } from './avatarsV7';
import { PEOPLE_AVATARS } from './avatarsPeople';
import { CREATURE_AVATARS } from './avatarsCreatures';
import { isMakerId, makerArt } from './avatarMaker';

/**
 * Avatars. v6 offers 32 futuristic physics characters (avatarsFuture.tsx, transparent background).
 * The 32 v5 starter avatars below are kept as "Classic" so that every id a student already chose
 * still draws exactly as before. Ids are stored on the server (lib/social.mjs checks their shape),
 * so never rename or remove one.
 */
export interface AvatarDef {
  id: string;
  theme: 'custom' | 'people' | 'creatures' | 'piko' | 'explorer' | 'orbit' | 'fields' | 'light' | 'motion' | 'classic';
  /** v7: the colour's name (shown with the swatch so colour is never the only cue). */
  colour?: string;
  label: string;
  /** Background disc colour; the v6 avatars have none (transparent). */
  bg: string;
  blurb?: string;
  art: ReactNode;
}
type LegacyDef = Omit<AvatarDef, 'theme'> & { theme: 'piko' | 'space' | 'animals' | 'lab' | 'physics' };

const K = '#1f2937'; // outline / dark detail
const W = '#ffffff';

const piko = (mood: PikoMood, label: string, bg: string): LegacyDef => ({
  id: `piko-${mood}`,
  theme: 'piko',
  label,
  bg,
  art: (
    <foreignObject x="2" y="4" width="60" height="60">
      <Piko mood={mood} size={60} />
    </foreignObject>
  ),
});

const LEGACY: LegacyDef[] = [
  piko('happy', 'Piko, happy', '#ccfbf1'),
  piko('excited', 'Piko, excited', '#fef3c7'),
  piko('thinking', 'Piko, thinking', '#e0e7ff'),
  piko('celebrating', 'Piko, celebrating', '#fce7f3'),
  piko('confused', 'Piko, puzzled', '#ede9fe'),
  piko('encouraging', 'Piko, encouraging', '#dcfce7'),
  piko('learning', 'Piko, studying', '#e0f2fe'),
  piko('idle', 'Piko, calm', '#f1f5f9'),

  // ── Space explorers ──
  {
    id: 'space-astronaut',
    theme: 'space',
    label: 'Astronaut',
    bg: '#1e3a8a',
    art: (
      <g>
        <rect x="18" y="40" width="28" height="18" rx="8" fill="#e5e7eb" />
        <circle cx="32" cy="28" r="17" fill="#f3f4f6" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="20" y="20" width="24" height="16" rx="8" fill="#0ea5e9" />
        <path d="M24 24 q4 -3 9 -1" stroke={W} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="12" cy="12" r="1.5" fill={W} />
        <circle cx="54" cy="18" r="1.2" fill={W} />
        <circle cx="50" cy="50" r="1.4" fill={W} />
      </g>
    ),
  },
  {
    id: 'space-rocket',
    theme: 'space',
    label: 'Rocket',
    bg: '#312e81',
    art: (
      <g>
        <path d="M32 8 q12 12 10 32 h-20 q-2 -20 10 -32z" fill="#f8fafc" />
        <circle cx="32" cy="26" r="5" fill="#38bdf8" stroke={K} strokeWidth="2" />
        <path d="M22 34 l-8 12 h9z M42 34 l8 12 h-9z" fill="#ef4444" />
        <path d="M26 40 h12 l-3 8 h-6z" fill="#94a3b8" />
        <path d="M28 49 q4 10 8 0z" fill="#f59e0b" />
      </g>
    ),
  },
  {
    id: 'space-ringed-planet',
    theme: 'space',
    label: 'Ringed planet',
    bg: '#0f172a',
    art: (
      <g>
        <circle cx="32" cy="32" r="14" fill="#f59e0b" />
        <path d="M18 28 q14 -4 28 0" stroke="#b45309" strokeWidth="2.5" fill="none" />
        <ellipse cx="32" cy="33" rx="26" ry="7" fill="none" stroke="#fde68a" strokeWidth="3.5" transform="rotate(-18 32 33)" />
        <circle cx="10" cy="12" r="1.5" fill={W} />
        <circle cx="54" cy="52" r="1.5" fill={W} />
      </g>
    ),
  },
  {
    id: 'space-comet',
    theme: 'space',
    label: 'Comet',
    bg: '#172554',
    art: (
      <g>
        <path d="M8 56 L40 22 L46 30 Z" fill="#60a5fa" opacity="0.55" />
        <path d="M14 58 L42 26 L44 30 Z" fill="#bfdbfe" opacity="0.8" />
        <circle cx="44" cy="22" r="9" fill="#e0f2fe" stroke="#93c5fd" strokeWidth="2" />
        <circle cx="16" cy="14" r="1.5" fill={W} />
        <circle cx="54" cy="46" r="1.2" fill={W} />
      </g>
    ),
  },
  {
    id: 'space-moon',
    theme: 'space',
    label: 'Moon',
    bg: '#1e293b',
    art: (
      <g>
        <circle cx="32" cy="32" r="20" fill="#e2e8f0" />
        <circle cx="25" cy="26" r="5" fill="#cbd5e1" />
        <circle cx="39" cy="38" r="6" fill="#cbd5e1" />
        <circle cx="37" cy="22" r="3" fill="#cbd5e1" />
        <circle cx="24" cy="40" r="2.5" fill="#cbd5e1" />
      </g>
    ),
  },
  {
    id: 'space-satellite',
    theme: 'space',
    label: 'Satellite',
    bg: '#0c4a6e',
    art: (
      <g transform="rotate(-25 32 32)">
        <rect x="6" y="26" width="16" height="12" fill="#38bdf8" stroke={W} strokeWidth="1.5" />
        <rect x="42" y="26" width="16" height="12" fill="#38bdf8" stroke={W} strokeWidth="1.5" />
        <rect x="24" y="24" width="16" height="16" rx="3" fill="#fbbf24" stroke={K} strokeWidth="2" />
        <path d="M32 24 v-8" stroke={W} strokeWidth="2" />
        <circle cx="32" cy="14" r="3" fill={W} />
      </g>
    ),
  },

  // ── Animals ──
  {
    id: 'animal-owl',
    theme: 'animals',
    label: 'Owl',
    bg: '#fde68a',
    art: (
      <g>
        <path d="M14 20 l6 -8 l4 8 h16 l4 -8 l6 8 v22 q0 14 -18 14 q-18 0 -18 -14z" fill="#92400e" />
        <circle cx="24" cy="28" r="8" fill={W} />
        <circle cx="40" cy="28" r="8" fill={W} />
        <circle cx="24" cy="28" r="4" fill={K} />
        <circle cx="40" cy="28" r="4" fill={K} />
        <path d="M29 36 l3 5 l3 -5z" fill="#f59e0b" />
        <path d="M22 46 q10 6 20 0" stroke="#fcd34d" strokeWidth="2" fill="none" />
      </g>
    ),
  },
  {
    id: 'animal-fox',
    theme: 'animals',
    label: 'Fox',
    bg: '#ffedd5',
    art: (
      <g>
        <path d="M12 12 l12 10 h16 l12 -10 l-2 22 q-6 16 -18 18 q-12 -2 -18 -18z" fill="#ea580c" />
        <path d="M20 36 q12 18 24 0 q-4 10 -12 12 q-8 -2 -12 -12z" fill={W} />
        <circle cx="25" cy="31" r="3" fill={K} />
        <circle cx="39" cy="31" r="3" fill={K} />
        <circle cx="32" cy="44" r="3" fill={K} />
      </g>
    ),
  },
  {
    id: 'animal-cat',
    theme: 'animals',
    label: 'Cat',
    bg: '#e0e7ff',
    art: (
      <g>
        <path d="M14 14 l10 10 h16 l10 -10 v26 q0 16 -18 16 q-18 0 -18 -16z" fill="#64748b" />
        <ellipse cx="25" cy="34" rx="3.5" ry="4.5" fill="#bef264" />
        <ellipse cx="39" cy="34" rx="3.5" ry="4.5" fill="#bef264" />
        <circle cx="25" cy="34" r="1.6" fill={K} />
        <circle cx="39" cy="34" r="1.6" fill={K} />
        <path d="M30 41 h4 l-2 3z" fill="#f9a8d4" />
        <path d="M16 42 h9 M16 46 h9 M39 42 h9 M39 46 h9" stroke={W} strokeWidth="1.3" />
      </g>
    ),
  },
  {
    id: 'animal-penguin',
    theme: 'animals',
    label: 'Penguin',
    bg: '#cffafe',
    art: (
      <g>
        <ellipse cx="32" cy="36" rx="18" ry="22" fill={K} />
        <ellipse cx="32" cy="40" rx="12" ry="16" fill={W} />
        <circle cx="26" cy="26" r="3" fill={W} />
        <circle cx="38" cy="26" r="3" fill={W} />
        <circle cx="26" cy="26" r="1.5" fill={K} />
        <circle cx="38" cy="26" r="1.5" fill={K} />
        <path d="M28 31 h8 l-4 5z" fill="#f59e0b" />
      </g>
    ),
  },
  {
    id: 'animal-bear',
    theme: 'animals',
    label: 'Bear',
    bg: '#fef3c7',
    art: (
      <g>
        <circle cx="16" cy="18" r="7" fill="#78350f" />
        <circle cx="48" cy="18" r="7" fill="#78350f" />
        <circle cx="32" cy="34" r="20" fill="#92400e" />
        <ellipse cx="32" cy="42" rx="9" ry="7" fill="#fcd34d" />
        <circle cx="25" cy="30" r="2.6" fill={K} />
        <circle cx="39" cy="30" r="2.6" fill={K} />
        <ellipse cx="32" cy="39" rx="3.5" ry="2.5" fill={K} />
      </g>
    ),
  },
  {
    id: 'animal-frog',
    theme: 'animals',
    label: 'Frog',
    bg: '#dcfce7',
    art: (
      <g>
        <ellipse cx="32" cy="40" rx="22" ry="16" fill="#16a34a" />
        <circle cx="21" cy="24" r="8" fill="#16a34a" />
        <circle cx="43" cy="24" r="8" fill="#16a34a" />
        <circle cx="21" cy="24" r="4.5" fill={W} />
        <circle cx="43" cy="24" r="4.5" fill={W} />
        <circle cx="21" cy="24" r="2.2" fill={K} />
        <circle cx="43" cy="24" r="2.2" fill={K} />
        <path d="M20 44 q12 8 24 0" stroke={K} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'animal-rabbit',
    theme: 'animals',
    label: 'Rabbit',
    bg: '#fce7f3',
    art: (
      <g>
        <ellipse cx="24" cy="16" rx="5" ry="13" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
        <ellipse cx="40" cy="16" rx="5" ry="13" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
        <ellipse cx="24" cy="17" rx="2" ry="8" fill="#f9a8d4" />
        <ellipse cx="40" cy="17" rx="2" ry="8" fill="#f9a8d4" />
        <circle cx="32" cy="40" r="17" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
        <circle cx="26" cy="37" r="2.4" fill={K} />
        <circle cx="38" cy="37" r="2.4" fill={K} />
        <path d="M30 43 h4 l-2 2.5z" fill="#ec4899" />
      </g>
    ),
  },
  {
    id: 'animal-panda',
    theme: 'animals',
    label: 'Panda',
    bg: '#d1fae5',
    art: (
      <g>
        <circle cx="16" cy="18" r="7" fill={K} />
        <circle cx="48" cy="18" r="7" fill={K} />
        <circle cx="32" cy="35" r="20" fill={W} stroke="#e5e7eb" strokeWidth="1.5" />
        <ellipse cx="24" cy="32" rx="5.5" ry="7" fill={K} transform="rotate(-20 24 32)" />
        <ellipse cx="40" cy="32" rx="5.5" ry="7" fill={K} transform="rotate(20 40 32)" />
        <circle cx="24" cy="32" r="2" fill={W} />
        <circle cx="40" cy="32" r="2" fill={W} />
        <ellipse cx="32" cy="42" rx="3.5" ry="2.5" fill={K} />
      </g>
    ),
  },

  // ── Laboratory characters ──
  {
    id: 'lab-scientist',
    theme: 'lab',
    label: 'Scientist with goggles',
    bg: '#e0f2fe',
    art: (
      <g>
        <path d="M14 26 q2 -16 18 -16 q16 0 18 16 q-4 -6 -18 -6 q-14 0 -18 6z" fill="#7c2d12" />
        <circle cx="32" cy="34" r="17" fill="#fcd9b6" />
        <rect x="14" y="26" width="36" height="12" rx="6" fill="#0ea5e9" opacity="0.85" />
        <circle cx="24" cy="32" r="4.5" fill={W} stroke={K} strokeWidth="2" />
        <circle cx="40" cy="32" r="4.5" fill={W} stroke={K} strokeWidth="2" />
        <path d="M26 44 q6 4 12 0" stroke={K} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M18 54 q14 -8 28 0 v10 h-28z" fill={W} />
      </g>
    ),
  },
  {
    id: 'lab-robot',
    theme: 'lab',
    label: 'Lab robot',
    bg: '#fef9c3',
    art: (
      <g>
        <path d="M32 8 v8" stroke={K} strokeWidth="2.5" />
        <circle cx="32" cy="7" r="3.5" fill="#ef4444" />
        <rect x="12" y="16" width="40" height="32" rx="9" fill="#94a3b8" stroke={K} strokeWidth="2" />
        <rect x="18" y="24" width="28" height="12" rx="6" fill="#0f172a" />
        <circle cx="25" cy="30" r="3" fill="#22d3ee" />
        <circle cx="39" cy="30" r="3" fill="#22d3ee" />
        <path d="M24 42 h16" stroke={K} strokeWidth="2.5" strokeLinecap="round" />
        <rect x="20" y="50" width="24" height="8" rx="3" fill="#64748b" />
      </g>
    ),
  },
  {
    id: 'lab-flask',
    theme: 'lab',
    label: 'Bubbling flask',
    bg: '#f3e8ff',
    art: (
      <g>
        <path d="M26 8 h12 v14 l12 26 q3 8 -6 8 h-24 q-9 0 -6 -8 l12 -26z" fill="#f8fafc" stroke={K} strokeWidth="2.2" />
        <path d="M17 44 q15 -6 30 0 l3 4 q3 8 -6 8 h-24 q-9 0 -6 -8z" fill="#a855f7" />
        <circle cx="28" cy="36" r="3" fill="#c084fc" />
        <circle cx="35" cy="28" r="2" fill="#c084fc" />
        <circle cx="27" cy="48" r="2" fill={W} />
        <circle cx="37" cy="50" r="2" fill={W} />
      </g>
    ),
  },
  {
    id: 'lab-magnet',
    theme: 'lab',
    label: 'Horseshoe magnet',
    bg: '#fee2e2',
    art: (
      <g>
        <path d="M14 44 v-14 a18 18 0 0 1 36 0 v14 h-10 v-14 a8 8 0 0 0 -16 0 v14z" fill="#dc2626" />
        <rect x="14" y="44" width="10" height="9" fill="#e5e7eb" />
        <rect x="40" y="44" width="10" height="9" fill="#e5e7eb" />
        <path d="M8 58 q4 -4 8 0 M48 58 q4 -4 8 0" stroke="#64748b" strokeWidth="2" fill="none" />
      </g>
    ),
  },
  {
    id: 'lab-battery',
    theme: 'lab',
    label: 'Cheerful battery',
    bg: '#dcfce7',
    art: (
      <g>
        <rect x="26" y="8" width="12" height="6" rx="2" fill={K} />
        <rect x="16" y="14" width="32" height="42" rx="6" fill={K} />
        <rect x="19" y="17" width="26" height="36" rx="4" fill="#22c55e" />
        <circle cx="26" cy="30" r="2.6" fill={K} />
        <circle cx="38" cy="30" r="2.6" fill={K} />
        <path d="M26 38 q6 5 12 0" stroke={K} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M30 46 h4 M32 44 v4" stroke={W} strokeWidth="2" />
      </g>
    ),
  },

  // ── Physics illustrations ──
  {
    id: 'physics-atom',
    theme: 'physics',
    label: 'Atom',
    bg: '#ecfeff',
    art: (
      <g fill="none" stroke="#0891b2" strokeWidth="2.5">
        <ellipse cx="32" cy="32" rx="24" ry="9" />
        <ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(-60 32 32)" />
        <circle cx="32" cy="32" r="5" fill="#f43f5e" stroke="none" />
        <circle cx="56" cy="32" r="3" fill="#0891b2" stroke="none" />
      </g>
    ),
  },
  {
    id: 'physics-wave',
    theme: 'physics',
    label: 'Wave',
    bg: '#dbeafe',
    art: (
      <g fill="none" strokeLinecap="round">
        <path d="M6 32 q6.5 -18 13 0 t13 0 t13 0 t13 0" stroke="#2563eb" strokeWidth="4" />
        <path d="M6 44 q6.5 -10 13 0 t13 0 t13 0 t13 0" stroke="#93c5fd" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'physics-prism',
    theme: 'physics',
    label: 'Prism and rainbow',
    bg: '#1e1b4b',
    art: (
      <g>
        <path d="M4 34 L24 30" stroke={W} strokeWidth="2.5" />
        <path d="M30 12 L46 46 H14 Z" fill="#e0e7ff" opacity="0.9" />
        <path d="M38 30 L60 22" stroke="#ef4444" strokeWidth="2.5" />
        <path d="M38 31 L60 28" stroke="#f59e0b" strokeWidth="2.5" />
        <path d="M38 32 L60 34" stroke="#22c55e" strokeWidth="2.5" />
        <path d="M38 33 L60 40" stroke="#3b82f6" strokeWidth="2.5" />
        <path d="M38 34 L60 46" stroke="#8b5cf6" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    id: 'physics-pendulum',
    theme: 'physics',
    label: 'Pendulum',
    bg: '#fef3c7',
    art: (
      <g>
        <path d="M12 10 h40" stroke={K} strokeWidth="3" strokeLinecap="round" />
        <path d="M32 10 L44 44" stroke={K} strokeWidth="2" />
        <path d="M32 10 L32 46" stroke={K} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
        <path d="M22 40 a16 16 0 0 0 22 4" stroke="#b45309" strokeWidth="1.5" fill="none" strokeDasharray="2 3" />
        <circle cx="44" cy="46" r="8" fill="#d97706" stroke={K} strokeWidth="2" />
      </g>
    ),
  },
  {
    id: 'physics-apple',
    theme: 'physics',
    label: 'Falling apple',
    bg: '#ecfccb',
    art: (
      <g>
        <path d="M32 18 q-2 -8 4 -12" stroke="#78350f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M34 12 q8 -4 12 2 q-8 4 -12 -2z" fill="#16a34a" />
        <path d="M32 20 q-14 -6 -16 10 q0 18 16 20 q16 -2 16 -20 q-2 -16 -16 -10z" fill="#dc2626" />
        <path d="M32 54 v6 M26 56 l-2 4 M38 56 l2 4" stroke="#65a30d" strokeWidth="2" strokeLinecap="round" />
        <path d="M22 28 q2 -4 6 -4" stroke={W} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
      </g>
    ),
  },
];

/** v7 Piko and explorers first, then the v6 set (what the picker offers), then the classic ones. */
export const AVATARS: AvatarDef[] = [
  // v9: drawn people and imaginary creatures come first.
  ...PEOPLE_AVATARS.map((a) => ({ ...a, bg: 'transparent' })),
  ...CREATURE_AVATARS.map((a) => ({ ...a, bg: 'transparent' })),
  ...V7_AVATARS.map((a) => ({ ...a, bg: 'transparent' })),
  ...FUTURE_AVATARS.map((a) => ({ ...a, bg: 'transparent' })),
  ...LEGACY.map((a) => ({ ...a, theme: 'classic' as const })),
];
export const NEW_AVATARS = AVATARS.filter((a) => a.theme !== 'classic');
export const DEFAULT_AVATAR_ID = 'fx-orbital-navigator-piko';

export const AVATAR_THEMES = [{ id: 'people', label: 'People' }, { id: 'creatures', label: 'Creatures' }, ...V7_THEMES, ...FUTURE_THEMES, { id: 'classic', label: 'Classic' }] as const;

const BY_ID = new Map(AVATARS.map((a) => [a.id, a]));
const MADE = new Map<string, AvatarDef>();
/** A preset avatar, or (v9) one a student made in the avatar maker. */
export const getAvatar = (id: string | undefined): AvatarDef | undefined => {
  if (!id) return undefined;
  const preset = BY_ID.get(id);
  if (preset || !isMakerId(id)) return preset;
  if (!MADE.has(id)) MADE.set(id, { id, theme: 'custom', label: 'Your own avatar', blurb: 'Made in the avatar maker.', bg: 'transparent', art: makerArt(id) });
  return MADE.get(id);
};

/** One preset avatar as an SVG picture (no text inside: the name is given by the caller). */
export function AvatarArt({ def, size }: { def: AvatarDef; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" style={def.bg === 'transparent' ? { display: 'block' } : { display: 'block', borderRadius: '50%', background: def.bg }}>
      {def.art}
    </svg>
  );
}
