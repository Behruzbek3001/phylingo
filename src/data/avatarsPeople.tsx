import type { ReactNode } from 'react';

/**
 * v9 "People" avatars: twelve students and scientists drawn with shading — a lit backdrop, skin
 * and hair gradients, eyes with highlights, an expression, a hairstyle, an outfit and a physics
 * prop. Every gradient id is prefixed with the avatar id so many avatars can share one page.
 */
export interface PersonAvatar {
  id: string;
  theme: 'people';
  label: string;
  blurb: string;
  art: ReactNode;
}

export type Hair = 'none' | 'short' | 'curly' | 'afro' | 'long' | 'bun' | 'spiky' | 'bob' | 'hijab' | 'braids' | 'buzz' | 'wavy' | 'grey';
export type Outfit = 'labcoat' | 'hoodie' | 'sweater' | 'jacket' | 'tee';
export type Prop = 'none' | 'atom' | 'wave' | 'planet' | 'lightning' | 'flask' | 'rocket' | 'prism' | 'magnet' | 'pendulum' | 'galaxy' | 'bulb' | 'chalk';

export type EyeStyle = 'open' | 'happy' | 'sparkle' | 'sleepy';
export type Mouth = 'smile' | 'grin' | 'calm' | 'surprised' | 'smirk' | 'tongue';
export type Hat = 'none' | 'headphones' | 'cap' | 'beanie' | 'crown' | 'wizard' | 'flower';
export type Decor = 'none' | 'stars' | 'bubbles' | 'triangles' | 'sparkles' | 'hearts' | 'grid';
export interface Look {
  skin: string;
  shade: string;
  hair: Hair;
  hairColour: string;
  eyes: string;
  outfit: Outfit;
  outfitColour: string;
  bg: [string, string];
  prop: Prop;
  glasses?: 'round' | 'rect' | 'goggles';
  wink?: boolean;
  freckles?: boolean;
  headphones?: string;
  earrings?: string;
  beard?: boolean;
  /** v9 avatar maker options (defaults keep the preset people unchanged). */
  eyeStyle?: EyeStyle;
  mouth?: Mouth;
  hat?: Hat;
  hatColour?: string;
  decor?: Decor;
  blush?: boolean;
}

const INK = '#1b1530';

function backdrop(id: string, [a, b]: [string, string]) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-bg`} cx="35%" cy="25%" r="85%">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill={`url(#${id}-bg)`} />
    </>
  );
}

/** Things behind the person. */
function propBack(p: Prop, id: string): ReactNode {
  switch (p) {
    case 'atom':
      return (
        <g fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.4">
          <ellipse cx="32" cy="26" rx="27" ry="9" transform="rotate(-20 32 26)" />
          <ellipse cx="32" cy="26" rx="27" ry="9" transform="rotate(25 32 26)" />
          <circle cx="7" cy="33" r="2.2" fill="#fde047" stroke="none" />
          <circle cx="56" cy="13" r="2.2" fill="#67e8f9" stroke="none" />
        </g>
      );
    case 'wave':
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M2 16 q5 -7 10 0 t10 0" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2" />
          <path d="M42 12 q5 -7 10 0 t10 0" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" />
          <circle cx="54" cy="24" r="1.4" fill="#fff" />
        </g>
      );
    case 'planet':
      return (
        <g>
          <circle cx="51" cy="13" r="7" fill="#fbbf24" />
          <path d="M51 13 m-7 2 a7 7 0 0 0 14 -4" fill="#f59e0b" opacity="0.6" />
          <ellipse cx="51" cy="13" rx="12" ry="3.2" fill="none" stroke="#fde68a" strokeWidth="1.6" transform="rotate(-18 51 13)" />
          <circle cx="10" cy="14" r="1.2" fill="#fff" />
          <circle cx="15" cy="7" r="0.8" fill="#fff" />
          <circle cx="7" cy="24" r="0.9" fill="#fff" />
        </g>
      );
    case 'lightning':
      return (
        <g>
          <path d="M50 4 l-7 13 h6 l-5 12 l13 -16 h-6 l5 -9z" fill="#fde047" stroke="#ca8a04" strokeWidth="1" strokeLinejoin="round" />
          <path d="M9 10 l-3 6 h3 l-2 6 l6 -8 h-3 l2 -4z" fill="#fef08a" />
        </g>
      );
    case 'galaxy':
      return (
        <g>
          <defs>
            <radialGradient id={`${id}-gx`}>
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.4" stopColor="#f0abfc" />
              <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="50" cy="13" rx="12" ry="5" fill={`url(#${id}-gx)`} transform="rotate(-25 50 13)" />
          {[
            [8, 10, 1.2],
            [14, 20, 0.8],
            [4, 30, 1],
            [58, 30, 0.9],
            [44, 4, 0.7],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#fff" />
          ))}
        </g>
      );
    case 'prism':
      return (
        <g>
          <path d="M2 22 L14 19" stroke="#fff" strokeWidth="1.6" />
          <path d="M14 10 L22 26 H6 Z" fill="#e0f2fe" fillOpacity="0.9" stroke="#fff" strokeWidth="0.8" />
          {['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#8b5cf6'].map((c, i) => (
            <path key={c} d={`M18 ${18 + i * 0.8} L${30 + i * 2} ${5 + i * 3}`} stroke={c} strokeWidth="1.5" opacity="0.85" />
          ))}
        </g>
      );
    case 'magnet':
      return (
        <g fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.1">
          <path d="M44 14 q8 -12 16 0" />
          <path d="M42 14 q10 -18 20 0" />
          <path d="M46 14 q6 -6 12 0" />
        </g>
      );
    case 'pendulum':
      return (
        <g>
          <path d="M44 3 h16" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M52 3 L58 19" stroke="#fff" strokeWidth="1" />
          <path d="M46 17 a12 12 0 0 0 12 2" stroke="#fff" strokeOpacity="0.5" strokeDasharray="1.5 2" fill="none" />
          <circle cx="58" cy="20" r="3" fill="#fbbf24" stroke="#b45309" strokeWidth="0.8" />
        </g>
      );
    case 'chalk':
      return (
        <g stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.2" fill="none" strokeLinecap="round">
          <path d="M6 12 h7 M9.5 8.5 v7" />
          <path d="M48 8 l4 6 l4 -6" />
          <path d="M44 20 q4 -4 8 0 t8 0" />
          <circle cx="10" cy="24" r="2.5" />
        </g>
      );
    default:
      return null;
  }
}

/** Things in front of the person (held or worn). */
function propFront(p: Prop, id: string): ReactNode {
  switch (p) {
    case 'flask':
      return (
        <g>
          <path d="M45 44 h6 v5 l6 10 q1 3 -2 3 h-14 q-3 0 -2 -3 l6 -10z" fill="#ecfeff" fillOpacity="0.92" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M41.5 56 l3.5 -6 h6 l3.5 6 q1 2.5 -1.5 2.5 h-10 q-2.5 0 -1.5 -2.5z" fill="#22d3ee" />
          <circle cx="47" cy="54" r="1" fill="#fff" />
          <circle cx="50.5" cy="52" r="0.7" fill="#fff" />
        </g>
      );
    case 'rocket':
      return (
        <g transform="rotate(35 50 46)">
          <path d="M50 34 q6 6 5 16 h-10 q-1 -10 5 -16z" fill="#f8fafc" stroke={INK} strokeWidth="1.2" />
          <circle cx="50" cy="42" r="2.3" fill="#38bdf8" stroke={INK} strokeWidth="0.9" />
          <path d="M45 46 l-3 6 h4z M55 46 l3 6 h-4z" fill="#ef4444" />
          <path d="M47.5 50 q2.5 7 5 0z" fill="#f59e0b" />
        </g>
      );
    case 'magnet':
      return (
        <g transform="rotate(-20 49 50)">
          <path d="M42 42 v8 a7 7 0 0 0 14 0 v-8 h-4 v8 a3 3 0 0 1 -6 0 v-8z" fill="#ef4444" stroke={INK} strokeWidth="1.2" />
          <path d="M42 42 h4 v3 h-4z M52 42 h4 v3 h-4z" fill="#e5e7eb" stroke={INK} strokeWidth="1" />
        </g>
      );
    case 'bulb':
      return (
        <g>
          <defs>
            <radialGradient id={`${id}-glow`}>
              <stop offset="0" stopColor="#fef9c3" />
              <stop offset="1" stopColor="#fde047" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="51" cy="14" r="11" fill={`url(#${id}-glow)`} />
          <path d="M51 6 a6 6 0 0 1 4 10.5 q-1 1 -1 3 h-6 q0 -2 -1 -3 a6 6 0 0 1 4 -10.5z" fill="#fde047" stroke={INK} strokeWidth="1.1" />
          <path d="M48 20.5 h6 M48.5 22.5 h5" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
        </g>
      );
    default:
      return null;
  }
}

function backHair(l: Look): ReactNode {
  const c = l.hairColour;
  switch (l.hair) {
    case 'long':
      return <path d="M19 25 C16 38 17 50 21 56 L43 56 C47 50 48 38 45 25 Z" fill={c} />;
    case 'wavy':
      return <path d="M19 25 C15 34 19 38 16 45 C14 51 19 55 22 56 L42 56 C46 54 50 51 48 45 C45 38 49 34 45 25 Z" fill={c} />;
    case 'bob':
      return <path d="M19 24 C17 33 18 40 20 43 L44 43 C46 40 47 33 45 24 Z" fill={c} />;
    case 'afro':
      return <circle cx="32" cy="23" r="17.5" fill={c} />;
    case 'braids':
      return (
        <g fill={c}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <ellipse cx="19.5" cy={33 + i * 4.6} rx="2.6" ry="2.6" />
              <ellipse cx="44.5" cy={33 + i * 4.6} rx="2.6" ry="2.6" />
            </g>
          ))}
        </g>
      );
    case 'hijab':
      return <path d="M15.5 31 C15.5 15 23 8.5 32 8.5 C41 8.5 48.5 15 48.5 31 C48.5 42 45 49 40 52 L24 52 C19 49 15.5 42 15.5 31Z" fill={c} />;
    case 'bun':
      return <circle cx="32" cy="10" r="6.5" fill={c} />;
    default:
      return null;
  }
}

function frontHair(l: Look): ReactNode {
  const c = l.hairColour;
  switch (l.hair) {
    case 'short':
    case 'bun':
      return <path d="M20.5 27.5 C19.5 16 25.5 12.5 32 12.5 C39 12.5 44.5 16 43.5 27.5 C42 21.5 38.5 19 33 19.5 C27.5 18.5 23.5 21.5 20.5 27.5Z" fill={c} />;
    case 'long':
    case 'wavy':
      return <path d="M20.5 29 C19.5 16 26 12 32 12.5 C38 12 44.5 16 43.5 29 C41.5 21 37 18 32.5 18 C28 19.5 23 22 20.5 29Z" fill={c} />;
    case 'curly':
      return (
        <g fill={c}>
          {[
            [21.5, 21, 5],
            [25.5, 15.5, 5.4],
            [32, 13, 6],
            [38.5, 15.5, 5.4],
            [42.5, 21, 5],
            [20.3, 27, 3.2],
            [43.7, 27, 3.2],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} />
          ))}
        </g>
      );
    case 'afro':
      return <path d="M21 24 C23 18 28 17 32 18 C37 17 41 18 43 24 C40 21 36 20.5 32 21 C28 20.5 24 21 21 24Z" fill={c} opacity="0.9" />;
    case 'spiky':
      return <path d="M20.5 27 L19 17 L24 19 L24.5 11 L29 16 L32 9 L35 16 L39.5 11 L40 19 L45 17 L43.5 27 C41 21 37 19.5 32 20 C27 19.5 23 21 20.5 27Z" fill={c} />;
    case 'bob':
      return <path d="M20.5 26 C21 16 27 12.5 32 12.5 C37 12.5 43 16 43.5 26 C39 22.5 25 22.5 20.5 26Z" fill={c} />;
    case 'braids':
      return (
        <g>
          <path d="M20.5 27 C20 16 26 12.5 32 12.5 C38 12.5 44 16 43.5 27 C41 21 37 19 32 19.5 C27 19 23 21 20.5 27Z" fill={c} />
          <path d="M26 14 v6 M32 12.5 v7 M38 14 v6" stroke="#000" strokeOpacity="0.25" strokeWidth="0.9" />
        </g>
      );
    case 'buzz':
      return <path d="M20.8 25 C20.5 16 26 13 32 13 C38 13 43.5 16 43.2 25 C40 19.5 36 18 32 18 C28 18 24 19.5 20.8 25Z" fill={c} opacity="0.85" />;
    case 'hijab':
      return <path d="M19.5 28 C20 18.5 25.5 14.5 32 14.5 C38.5 14.5 44 18.5 44.5 28 C42 22 37.5 19.5 32 19.5 C26.5 19.5 22 22 19.5 28Z" fill={c} />;
    case 'grey':
      return (
        <g fill={c}>
          <path d="M19.5 30 C18 22 20 17 23 15.5 C21.5 21 22 24 22.5 28Z" />
          <path d="M44.5 30 C46 22 44 17 41 15.5 C42.5 21 42 24 41.5 28Z" />
          <path d="M24 17 C27 14 37 14 40 17 C37 16 27 16 24 17Z" opacity="0.8" />
        </g>
      );
    default:
      return null;
  }
}

function outfit(l: Look, id: string): ReactNode {
  const c = l.outfitColour;
  const body = 'M7 64 C7 50 17 44.5 32 44.5 C47 44.5 57 50 57 64 Z';
  const grad = (
    <defs>
      <linearGradient id={`${id}-cloth`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c} />
        <stop offset="1" stopColor={c} stopOpacity="0.75" />
      </linearGradient>
    </defs>
  );
  switch (l.outfit) {
    case 'labcoat':
      return (
        <g>
          {grad}
          <path d={body} fill="#f8fafc" stroke={INK} strokeWidth="1.2" />
          <path d="M26 45 L32 58 L38 45 Z" fill={`url(#${id}-cloth)`} />
          <path d="M24 45.5 L30 52 L27 64 M40 45.5 L34 52 L37 64" fill="none" stroke="#cbd5e1" strokeWidth="1.3" />
          <rect x="40" y="55" width="7" height="2" rx="1" fill="#93c5fd" />
        </g>
      );
    case 'hoodie':
      return (
        <g>
          {grad}
          <path d={body} fill={`url(#${id}-cloth)`} stroke={INK} strokeWidth="1.2" />
          <path d="M22 46 q10 8 20 0" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="2" />
          <path d="M29 50 v7 M35 50 v7" stroke="#f8fafc" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="29" cy="57.5" r="0.9" fill="#f8fafc" />
          <circle cx="35" cy="57.5" r="0.9" fill="#f8fafc" />
        </g>
      );
    case 'sweater':
      return (
        <g>
          {grad}
          <path d={body} fill={`url(#${id}-cloth)`} stroke={INK} strokeWidth="1.2" />
          <path d="M25 45.5 q7 5 14 0" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="2.4" />
          <path d="M14 58 h36" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 2" />
        </g>
      );
    case 'jacket':
      return (
        <g>
          {grad}
          <path d={body} fill={`url(#${id}-cloth)`} stroke={INK} strokeWidth="1.2" />
          <path d="M27 45 L32 64 L37 45 Z" fill="#f1f5f9" />
          <path d="M32 50 v14" stroke="#94a3b8" strokeWidth="1" />
          <circle cx="44" cy="53" r="2.4" fill="#fde047" stroke={INK} strokeWidth="0.8" />
        </g>
      );
    default:
      return (
        <g>
          {grad}
          <path d={body} fill={`url(#${id}-cloth)`} stroke={INK} strokeWidth="1.2" />
          <path d="M26 45.2 q6 4 12 0" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="1.6" />
        </g>
      );
  }
}


function mouthOf(m: Mouth): ReactNode {
  switch (m) {
    case 'grin':
      return (
        <g>
          <path d="M26.8 33.6 q5.2 5.4 10.4 0 z" fill="#7a1f2b" />
          <path d="M27.6 34 h8.8 q-0.6 1.4 -4.4 1.5 q-3.8 -0.1 -4.4 -1.5z" fill="#fff" />
        </g>
      );
    case 'calm':
      return <path d="M29 35 q3 1.8 6 0" stroke="#7a1f2b" strokeWidth="1.3" fill="none" strokeLinecap="round" />;
    case 'surprised':
      return <ellipse cx="32" cy="35.4" rx="1.8" ry="2.2" fill="#7a1f2b" />;
    case 'smirk':
      return <path d="M28.8 35.4 q3.5 1 6.6 -1.4" stroke="#7a1f2b" strokeWidth="1.4" fill="none" strokeLinecap="round" />;
    case 'tongue':
      return (
        <g>
          <path d="M28.2 34.3 q3.8 3.8 7.6 0 z" fill="#7a1f2b" />
          <path d="M30.4 35.6 q1.6 3 3.2 0z" fill="#fb7185" />
        </g>
      );
    default:
      return (
        <g>
          <path d="M28.2 34.3 q3.8 3.8 7.6 0 z" fill="#7a1f2b" />
          <path d="M28.9 34.6 h6.2 q-0.5 1.1 -3.1 1.2 q-2.6 -0.1 -3.1 -1.2z" fill="#fff" />
        </g>
      );
  }
}

function hatOf(h: Hat, c: string): ReactNode {
  switch (h) {
    case 'headphones':
      return (
        <g>
          <path d="M18.5 28 C18 13 46 13 45.5 28" stroke={c} strokeWidth="2.6" fill="none" />
          <rect x="15.5" y="25" width="5.5" height="9" rx="2.5" fill={c} stroke={INK} strokeWidth="1" />
          <rect x="43" y="25" width="5.5" height="9" rx="2.5" fill={c} stroke={INK} strokeWidth="1" />
        </g>
      );
    case 'cap':
      return (
        <g>
          <path d="M19.5 22 C19.5 12 26 9 32 9 C38 9 44.5 12 44.5 22 Z" fill={c} stroke={INK} strokeWidth="1.1" />
          <path d="M30 21 C38 19 48 20 52 23 C46 24.5 38 24 30 23Z" fill={c} stroke={INK} strokeWidth="1.1" />
          <circle cx="32" cy="9.5" r="1.3" fill={INK} />
        </g>
      );
    case 'beanie':
      return (
        <g>
          <path d="M19.5 23 C19 11 26 7.5 32 7.5 C38 7.5 45 11 44.5 23 Z" fill={c} stroke={INK} strokeWidth="1.1" />
          <rect x="18.5" y="19.5" width="27" height="5" rx="2.5" fill={c} stroke={INK} strokeWidth="1.1" />
          <path d="M22 20 v4 M26 20 v4 M30 20 v4 M34 20 v4 M38 20 v4 M42 20 v4" stroke="#000" strokeOpacity="0.2" strokeWidth="1" />
          <circle cx="32" cy="6.5" r="3" fill="#f8fafc" stroke={INK} strokeWidth="0.9" />
        </g>
      );
    case 'crown':
      return <path d="M22 18 L23 8 L27.5 13 L32 6 L36.5 13 L41 8 L42 18 Z" fill="#facc15" stroke="#a16207" strokeWidth="1.1" strokeLinejoin="round" />;
    case 'wizard':
      return (
        <g>
          <path d="M18 21 Q32 17 46 21 L36 1 Q33 0 31 3 Z" fill={c} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M16 21 q16 -5 32 0 q-16 3.5 -32 0z" fill={c} stroke={INK} strokeWidth="1.1" />
          <path d="M33 9 l0.6 1.3 l1.4 0.2 l-1 1 l0.3 1.4 l-1.3 -0.7 l-1.3 0.7 l0.3 -1.4 l-1 -1 l1.4 -0.2z" fill="#fde047" />
        </g>
      );
    case 'flower':
      return (
        <g transform="translate(40 15)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-3" rx="2.3" ry="3" fill={c} stroke={INK} strokeWidth="0.6" transform={`rotate(${a})`} />
          ))}
          <circle r="1.8" fill="#fde047" stroke={INK} strokeWidth="0.6" />
        </g>
      );
    default:
      return null;
  }
}

/** Shapes scattered over the background. */
function decor(d: Decor): ReactNode {
  const spots = [
    [8, 14, 1],
    [55, 10, 1.2],
    [6, 34, 0.9],
    [58, 32, 1],
    [14, 6, 0.8],
    [48, 4, 0.7],
  ];
  switch (d) {
    case 'stars':
      return (
        <g fill="#fff" opacity="0.9">
          {spots.map(([x, y, r], i) => (
            <path key={i} d={`M${x} ${y - 2.4 * r} l${0.7 * r} ${1.6 * r} l${1.7 * r} ${0.2 * r} l${-1.3 * r} ${1.1 * r} l${0.4 * r} ${1.7 * r} l${-1.5 * r} ${-0.9 * r} l${-1.5 * r} ${0.9 * r} l${0.4 * r} ${-1.7 * r} l${-1.3 * r} ${-1.1 * r} l${1.7 * r} ${-0.2 * r}z`} />
          ))}
        </g>
      );
    case 'bubbles':
      return (
        <g fill="#fff" fillOpacity="0.25" stroke="#fff" strokeOpacity="0.6" strokeWidth="0.8">
          {spots.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r * 3} />
          ))}
        </g>
      );
    case 'triangles':
      return (
        <g fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.1" strokeLinejoin="round">
          {spots.map(([x, y, r], i) => (
            <path key={i} d={`M${x} ${y - 3 * r} l${2.6 * r} ${4.5 * r} h${-5.2 * r}z`} transform={`rotate(${i * 25} ${x} ${y})`} />
          ))}
        </g>
      );
    case 'sparkles':
      return (
        <g fill="#fde68a">
          {spots.map(([x, y, r], i) => (
            <path key={i} d={`M${x} ${y - 3 * r} q${0.4 * r} ${2.6 * r} ${3 * r} ${3 * r} q${-2.6 * r} ${0.4 * r} ${-3 * r} ${3 * r} q${-0.4 * r} ${-2.6 * r} ${-3 * r} ${-3 * r} q${2.6 * r} ${-0.4 * r} ${3 * r} ${-3 * r}z`} />
          ))}
        </g>
      );
    case 'hearts':
      return (
        <g fill="#fda4af" opacity="0.9">
          {spots.map(([x, y, r], i) => (
            <path key={i} d={`M${x} ${y + 2 * r} l${-2.2 * r} ${-2.2 * r} a${1.2 * r} ${1.2 * r} 0 0 1 ${2.2 * r} ${-1.4 * r} a${1.2 * r} ${1.2 * r} 0 0 1 ${2.2 * r} ${1.4 * r}z`} />
          ))}
        </g>
      );
    case 'grid':
      return (
        <g stroke="#fff" strokeOpacity="0.18" strokeWidth="0.7">
          {[8, 16, 24, 32, 40, 48, 56].map((v) => (
            <g key={v}>
              <path d={`M${v} 0 V64`} />
              <path d={`M0 ${v} H64`} />
            </g>
          ))}
        </g>
      );
    default:
      return null;
  }
}

export function person(id: string, l: Look): ReactNode {
  const style = l.eyeStyle ?? 'open';
  const eye = (x: number, wink = false) =>
    wink ? (
      <path d={`M${x - 2.6} 28.8 q2.6 -2.4 5.2 0`} stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    ) : style === 'happy' ? (
      <path d={`M${x - 2.6} 29.4 q2.6 -3 5.2 0`} stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    ) : style === 'sleepy' ? (
      <g>
        <ellipse cx={x} cy="29" rx="2.5" ry="2" fill="#fff" />
        <circle cx={x} cy="29.4" r="1.6" fill={l.eyes} />
        <path d={`M${x - 2.8} 28.6 q2.8 -1.2 5.6 0`} stroke={INK} strokeWidth="1.4" fill={l.skin} />
      </g>
    ) : style === 'sparkle' ? (
      <g>
        <ellipse cx={x} cy="28.4" rx="2.9" ry="3.3" fill="#fff" />
        <circle cx={x} cy="28.8" r="2.3" fill={l.eyes} />
        <circle cx={x} cy="29" r="1.1" fill="#0b0b12" />
        <path d={`M${x + 0.9} 26.6 l0.35 0.8 l0.8 0.35 l-0.8 0.35 l-0.35 0.8 l-0.35 -0.8 l-0.8 -0.35 l0.8 -0.35z`} fill="#fff" />
        <circle cx={x - 0.9} cy="30" r="0.4" fill="#fff" />
      </g>
    ) : (
      <g>
        <ellipse cx={x} cy="28.5" rx="2.5" ry="2.9" fill="#fff" />
        <circle cx={x} cy="28.9" r="1.85" fill={l.eyes} />
        <circle cx={x} cy="29" r="0.95" fill="#0b0b12" />
        <circle cx={x + 0.7} cy="28.1" r="0.6" fill="#fff" />
      </g>
    );
  return (
    <g>
      {backdrop(id, l.bg)}
      {decor(l.decor ?? 'none')}
      {propBack(l.prop, id)}
      {backHair(l)}
      {outfit(l, id)}
      <path d="M28 37 h8 v8.5 q-4 2.5 -8 0z" fill={l.shade} />
      <defs>
        <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={l.skin} />
          <stop offset="1" stopColor={l.shade} />
        </linearGradient>
      </defs>
      {l.hair !== 'hijab' && (
        <>
          <ellipse cx="20.3" cy="29.5" rx="2" ry="2.8" fill={l.shade} />
          <ellipse cx="43.7" cy="29.5" rx="2" ry="2.8" fill={l.shade} />
        </>
      )}
      <ellipse cx="32" cy="28" rx="11.6" ry="12.8" fill={`url(#${id}-skin)`} />
      {l.earrings && (
        <>
          <path d="M20.3 33.5 l1 1.8 l-1 1.8 l-1 -1.8z" fill={l.earrings} />
          <path d="M43.7 33.5 l1 1.8 l-1 1.8 l-1 -1.8z" fill={l.earrings} />
        </>
      )}
      {/* brows */}
      <path d="M25 24.6 q2.6 -1.8 5 -0.4 M34 24.2 q2.4 -1.4 5 0.4" stroke={l.hair === 'grey' ? '#9ca3af' : INK} strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.85" />
      {eye(27.5)}
      {eye(36.5, l.wink)}
      <path d="M32 30.2 q-1.6 3 0.7 3.4" stroke={l.shade} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {l.blush !== false && (
        <>
          <ellipse cx="24.6" cy="32.8" rx="2.1" ry="1.2" fill="#ff6b81" opacity="0.32" />
          <ellipse cx="39.4" cy="32.8" rx="2.1" ry="1.2" fill="#ff6b81" opacity="0.32" />
        </>
      )}
      {l.freckles && (
        <g fill="#b45309" opacity="0.55">
          <circle cx="25" cy="31" r="0.45" />
          <circle cx="26.6" cy="31.8" r="0.45" />
          <circle cx="24" cy="32.4" r="0.45" />
          <circle cx="39" cy="31" r="0.45" />
          <circle cx="37.4" cy="31.8" r="0.45" />
          <circle cx="40" cy="32.4" r="0.45" />
        </g>
      )}
      {l.beard ? (
        <g>
          <path d="M21.5 31 C22 40 27 43 32 43 C37 43 42 40 42.5 31 C40 36 37 37 32 37 C27 37 24 36 21.5 31Z" fill={l.hairColour} />
          <path d="M27 35 q5 -2.5 10 0 q-5 1.2 -10 0z" fill={l.hairColour} />
          <path d="M29.5 37.2 q2.5 1.6 5 0" stroke="#7a1f2b" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </g>
      ) : (
        mouthOf(l.mouth ?? 'smile')
      )}
      {frontHair(l)}
      {hatOf(l.hat ?? 'none', l.hatColour ?? l.outfitColour)}
      {l.glasses === 'round' && (
        <g fill="none" stroke={INK} strokeWidth="1.2">
          <circle cx="27.5" cy="28.6" r="3.6" fill="#fff" fillOpacity="0.15" />
          <circle cx="36.5" cy="28.6" r="3.6" fill="#fff" fillOpacity="0.15" />
          <path d="M31.1 28.4 h1.8" />
        </g>
      )}
      {l.glasses === 'rect' && (
        <g fill="#fff" fillOpacity="0.15" stroke={INK} strokeWidth="1.3">
          <rect x="23.4" y="25.7" width="8" height="5.6" rx="1.6" />
          <rect x="32.6" y="25.7" width="8" height="5.6" rx="1.6" />
          <path d="M31.4 28 h1.2" fill="none" />
        </g>
      )}
      {l.glasses === 'goggles' && (
        <g>
          <path d="M20 19.5 q12 -3 24 0" stroke="#0f172a" strokeWidth="2" fill="none" />
          <rect x="22" y="15.5" width="9" height="6" rx="3" fill="#67e8f9" stroke={INK} strokeWidth="1.1" />
          <rect x="33" y="15.5" width="9" height="6" rx="3" fill="#67e8f9" stroke={INK} strokeWidth="1.1" />
          <path d="M24 17.5 q2 -1.2 3.5 0" stroke="#fff" strokeWidth="0.9" fill="none" />
        </g>
      )}
      {l.headphones && (
        <g>
          <path d="M18.5 28 C18 13 46 13 45.5 28" stroke={l.headphones} strokeWidth="2.6" fill="none" />
          <rect x="15.5" y="25" width="5.5" height="9" rx="2.5" fill={l.headphones} stroke={INK} strokeWidth="1" />
          <rect x="43" y="25" width="5.5" height="9" rx="2.5" fill={l.headphones} stroke={INK} strokeWidth="1" />
        </g>
      )}
      {propFront(l.prop, id)}
    </g>
  );
}

const P = (id: string, label: string, blurb: string, look: Look): PersonAvatar => ({ id: `pp-${id}`, theme: 'people', label, blurb, art: person(`pp-${id}`, look) });

export const PEOPLE_AVATARS: PersonAvatar[] = [
  P('nova', 'Nova, the experimenter', 'Curly-haired scientist with round glasses, surrounded by electron orbits.', { skin: '#a86b47', shade: '#7f4b2e', hair: 'curly', hairColour: '#2b1a12', eyes: '#5b3a1e', outfit: 'labcoat', outfitColour: '#14b8a6', bg: ['#5eead4', '#0f766e'], prop: 'atom', glasses: 'round' }),
  P('timur', 'Timur, the sound engineer', 'Listens to sound waves through big headphones.', { skin: '#e8b98f', shade: '#c48e63', hair: 'short', hairColour: '#16110d', eyes: '#3f2a14', outfit: 'hoodie', outfitColour: '#0d9488', bg: ['#a5b4fc', '#4338ca'], prop: 'wave', headphones: '#f43f5e' }),
  P('aziza', 'Aziza, the stargazer', 'Wears an emerald hijab and dreams about ringed planets.', { skin: '#d9a27a', shade: '#b07953', hair: 'hijab', hairColour: '#059669', eyes: '#3b2412', outfit: 'tee', outfitColour: '#047857', bg: ['#312e81', '#0b1026'], prop: 'planet', earrings: '#fde047' }),
  P('kofi', 'Kofi, the electrician', 'An afro, a yellow sweater and a lightning bolt of an idea.', { skin: '#6b3f25', shade: '#4a2a17', hair: 'afro', hairColour: '#120c08', eyes: '#2a1608', outfit: 'sweater', outfitColour: '#eab308', bg: ['#fda4af', '#be123c'], prop: 'lightning', wink: true }),
  P('mei', 'Mei, the chemist-physicist', 'Goggles up, flask in hand, ready to measure.', { skin: '#f4d2b4', shade: '#d6a989', hair: 'bun', hairColour: '#0f0f14', eyes: '#2b1c10', outfit: 'labcoat', outfitColour: '#a855f7', bg: ['#bbf7d0', '#16a34a'], prop: 'flask', glasses: 'goggles' }),
  P('lucas', 'Lucas, the rocketeer', 'Freckles, spiky ginger hair and a model rocket.', { skin: '#f6d5bd', shade: '#dcae8f', hair: 'spiky', hairColour: '#c2410c', eyes: '#1e6091', outfit: 'jacket', outfitColour: '#2563eb', bg: ['#fed7aa', '#ea580c'], prop: 'rocket', freckles: true }),
  P('zara', 'Zara, the light chaser', 'Splits white light into a rainbow with a prism.', { skin: '#c98d66', shade: '#a26a45', hair: 'wavy', hairColour: '#7c2d12', eyes: '#3d2611', outfit: 'tee', outfitColour: '#db2777', bg: ['#f5d0fe', '#9333ea'], prop: 'prism', earrings: '#f8fafc' }),
  P('ravi', 'Ravi, the field mapper', 'Maps magnetic field lines with a horseshoe magnet.', { skin: '#9c6644', shade: '#774a2e', hair: 'short', hairColour: '#0c0a09', eyes: '#2a170a', outfit: 'sweater', outfitColour: '#1d4ed8', bg: ['#bae6fd', '#0369a1'], prop: 'magnet', glasses: 'rect' }),
  P('ines', 'Inês, the timekeeper', 'Times every swing of the pendulum.', { skin: '#e9c19c', shade: '#c99a72', hair: 'bob', hairColour: '#eab308', eyes: '#3f6212', outfit: 'jacket', outfitColour: '#be185d', bg: ['#fef3c7', '#d97706'], prop: 'pendulum' }),
  P('sam', 'Sam, the cosmic coder', 'A purple buzz cut and a head full of galaxies.', { skin: '#f1c9a5', shade: '#d3a17a', hair: 'buzz', hairColour: '#7c3aed', eyes: '#155e75', outfit: 'hoodie', outfitColour: '#334155', bg: ['#4c1d95', '#0f0a1f'], prop: 'galaxy', wink: true }),
  P('amara', 'Amara, the inventor', 'Long braids, a bright jacket and a brilliant idea.', { skin: '#4e2c1a', shade: '#341c10', hair: 'braids', hairColour: '#0b0705', eyes: '#2a1508', outfit: 'jacket', outfitColour: '#f97316', bg: ['#fde68a', '#f59e0b'], prop: 'bulb', earrings: '#fde047' }),
  P('prof', 'The Professor', 'A grey beard, chalky fingers and decades of physics.', { skin: '#efc9a4', shade: '#cf9f78', hair: 'grey', hairColour: '#d1d5db', eyes: '#334155', outfit: 'labcoat', outfitColour: '#7f1d1d', bg: ['#1f2937', '#030712'], prop: 'chalk', glasses: 'round', beard: true }),
];
