import type { ReactNode } from 'react';
import { Piko, PIKO_TINTS, type PikoPose, type PikoTint } from '../components/Piko';

/**
 * v7 avatars: Piko in eight named colours (each with its own gesture) and eight explorers whose
 * outfit colour is named too, so a colour is never conveyed by the swatch alone. Ids are stored on
 * the server (lib/social.mjs checks their shape), so never rename one.
 */
export interface V7Avatar {
  id: string;
  theme: 'piko' | 'explorer';
  label: string;
  blurb: string;
  /** The colour's name, shown in the picker's preview. */
  colour: string;
  art: ReactNode;
}

const PIKO_LOOKS: [PikoTint, PikoPose, string][] = [
  ['teal', 'wave', 'Piko waving hello.'],
  ['coral', 'goggles', 'Piko with lab goggles, ready to experiment.'],
  ['indigo', 'notebook', 'Piko writing down a careful solution.'],
  ['amber', 'stopwatch', 'Piko timing the next race.'],
  ['violet', 'map', 'Piko reading the course map.'],
  ['rose', 'cheer', 'Piko cheering a finished lesson.'],
  ['sky', 'flag', 'Piko planting a flag at a new milestone.'],
  ['forest', 'tool', 'Piko measuring with a ruler.'],
];

const pikoAvatar = ([tint, pose, blurb]: (typeof PIKO_LOOKS)[number]): V7Avatar => ({
  id: `pk-${tint}`,
  theme: 'piko',
  label: `Piko · ${PIKO_TINTS[tint].name}`,
  blurb,
  colour: PIKO_TINTS[tint].name,
  art: (
    <foreignObject x="0" y="0" width="64" height="64">
      <Piko size={64} tint={tint} pose={pose} mood="happy" />
    </foreignObject>
  ),
});

const O = '#0b1220';
type Gear = 'astronaut' | 'diver' | 'pilot' | 'polar' | 'scientist' | 'engineer' | 'caver' | 'geologist';

/** A friendly explorer: head and shoulders, an outfit in a named colour, and the gear of the job. */
function explorer(gear: Gear, outfit: string, skin: string, hair: string): ReactNode {
  const head = <circle cx="32" cy="29" r="12" fill={skin} stroke={O} strokeWidth="2" />;
  const face = (
    <g>
      <circle cx="27.5" cy="29" r="1.8" fill={O} />
      <circle cx="36.5" cy="29" r="1.8" fill={O} />
      <path d="M28 34.5 q4 3 8 0" stroke={O} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>
  );
  const body = <path d="M12 64 v-6 a20 14 0 0 1 40 0 v6 z" fill={outfit} stroke={O} strokeWidth="2" />;
  const hairCap = <path d="M20.5 26 a11.5 11.5 0 0 1 23 0 q-6 -5 -11.5 -4 q-6 -1 -11.5 4 z" fill={hair} />;
  switch (gear) {
    case 'astronaut':
      return (
        <g>
          {body}
          <circle cx="32" cy="29" r="17" fill="#f1f5f9" stroke={O} strokeWidth="2" />
          {head}
          {face}
          <path d="M18 22 a15 15 0 0 1 9 -7" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="55" r="3" fill="#fde047" stroke={O} strokeWidth="1.4" />
        </g>
      );
    case 'diver':
      return (
        <g>
          {body}
          {head}
          {hairCap}
          <rect x="21" y="24" width="22" height="10" rx="5" fill="#bae6fd" stroke={O} strokeWidth="2" />
          <path d="M44 34 q6 0 6 -8 v-10" stroke={O} strokeWidth="2.5" fill="none" />
          <path d="M29 37.5 q3 2 6 0" stroke={O} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="51" cy="10" r="2" fill="#bae6fd" stroke={O} strokeWidth="1" />
          <circle cx="54" cy="5" r="1.4" fill="#bae6fd" stroke={O} strokeWidth="1" />
        </g>
      );
    case 'pilot':
      return (
        <g>
          {body}
          {head}
          {face}
          <path d="M19 27 a13 13 0 0 1 26 0 v-2 a13 11 0 0 0 -26 0 z" fill="#92400e" stroke={O} strokeWidth="2" />
          <rect x="22" y="17" width="9" height="6" rx="3" fill="#7dd3fc" stroke={O} strokeWidth="1.6" />
          <rect x="33" y="17" width="9" height="6" rx="3" fill="#7dd3fc" stroke={O} strokeWidth="1.6" />
          <path d="M26 50 l6 6 l6 -6" stroke="#fff" strokeWidth="2.4" fill="none" />
        </g>
      );
    case 'polar':
      return (
        <g>
          {body}
          <circle cx="32" cy="29" r="16" fill="#f8fafc" stroke={O} strokeWidth="2" />
          {head}
          {face}
          <circle cx="32" cy="12" r="3.4" fill={outfit} stroke={O} strokeWidth="1.4" />
          <path d="M22 60 h20" stroke="#f8fafc" strokeWidth="3" />
        </g>
      );
    case 'scientist':
      return (
        <g>
          {body}
          <path d="M26 50 l6 14 l6 -14" fill="#fff" stroke={O} strokeWidth="1.6" />
          {head}
          {hairCap}
          <rect x="22.5" y="25" width="8" height="7" rx="3" fill="#e0f2fe" stroke={O} strokeWidth="1.6" />
          <rect x="33.5" y="25" width="8" height="7" rx="3" fill="#e0f2fe" stroke={O} strokeWidth="1.6" />
          <path d="M30.5 28 h3" stroke={O} strokeWidth="1.6" />
          <circle cx="27" cy="28.5" r="1.4" fill={O} />
          <circle cx="37" cy="28.5" r="1.4" fill={O} />
          <path d="M28 35 q4 3 8 0" stroke={O} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'engineer':
      return (
        <g>
          {body}
          {head}
          {face}
          <path d="M19 24 a13 12 0 0 1 26 0 h3 v3 h-32 v-3 z" fill="#facc15" stroke={O} strokeWidth="2" />
          <path d="M32 13 v8" stroke={O} strokeWidth="1.6" />
          <path d="M20 56 h24" stroke="#facc15" strokeWidth="3" />
        </g>
      );
    case 'caver':
      return (
        <g>
          {body}
          {head}
          {face}
          <path d="M19.5 25 a12.5 12 0 0 1 25 0 z" fill="#ef4444" stroke={O} strokeWidth="2" />
          <circle cx="32" cy="19" r="3.4" fill="#fef9c3" stroke={O} strokeWidth="1.4" />
          <path d="M35 17 l12 -8 M36 20 l14 -2" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'geologist':
      return (
        <g>
          {body}
          {head}
          {face}
          <ellipse cx="32" cy="20" rx="17" ry="4" fill="#d6b27a" stroke={O} strokeWidth="2" />
          <path d="M23 20 a9 7 0 0 1 18 0 z" fill="#d6b27a" stroke={O} strokeWidth="2" />
          <path d="M44 62 l7 -14 M47 49 l7 2" stroke={O} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
  }
}

const EXPLORERS: [Gear, string, string, string, string, string, string][] = [
  // gear, id part, name, outfit colour name, outfit, skin, hair
  ['astronaut', 'astronaut', 'Astronaut', 'Navy', '#1e3a8a', '#f2c9a0', '#3b2a20'],
  ['diver', 'diver', 'Ocean diver', 'Ocean blue', '#0369a1', '#c68a5e', '#1f1a17'],
  ['pilot', 'pilot', 'Test pilot', 'Olive', '#4d7c0f', '#8d5a3b', '#20160f'],
  ['polar', 'polar', 'Polar explorer', 'Signal red', '#dc2626', '#f4d4b5', '#6b3e1f'],
  ['scientist', 'scientist', 'Lab scientist', 'Plum', '#7e22ce', '#e8b48c', '#111827'],
  ['engineer', 'engineer', 'Rocket engineer', 'Safety orange', '#ea580c', '#a86a43', '#2b1d14'],
  ['caver', 'caver', 'Cave explorer', 'Slate grey', '#475569', '#f0c19a', '#8b5a2b'],
  ['geologist', 'geologist', 'Field geologist', 'Mustard', '#ca8a04', '#7a4a2c', '#161010'],
];

export const V7_AVATARS: V7Avatar[] = [
  ...PIKO_LOOKS.map(pikoAvatar),
  ...EXPLORERS.map(([gear, idPart, name, colourName, outfit, skin, hair]) => ({
    id: `ex-${idPart}`,
    theme: 'explorer' as const,
    label: name,
    blurb: `${name} in ${colourName.toLowerCase()}.`,
    colour: colourName,
    art: explorer(gear, outfit, skin, hair),
  })),
];

export const V7_THEMES = [
  { id: 'piko', label: 'Piko' },
  { id: 'explorer', label: 'Explorers' },
] as const;
