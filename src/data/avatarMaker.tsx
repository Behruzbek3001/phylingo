import { person, type Decor, type EyeStyle, type Hair, type Hat, type Look, type Mouth, type Outfit, type Prop } from './avatarsPeople';

/**
 * v9 avatar maker: a student builds their own avatar from parts. The choice is stored as an
 * ordinary avatar id — "mk-a" followed by one letter or digit per part — so the server keeps it
 * like any preset (it only checks the id's shape) and every device draws it the same way.
 */

export interface Option<T = string> {
  value: T;
  /** Shown to the student (translated). */
  label: string;
  /** A swatch colour, for colour parts. */
  swatch?: string;
}
export interface Part {
  key: PartKey;
  label: string;
  group: 'face' | 'hair' | 'clothes' | 'scene';
  options: Option[];
}
export type PartKey = 'skin' | 'hair' | 'hairColour' | 'eyes' | 'eyeStyle' | 'mouth' | 'glasses' | 'hat' | 'hatColour' | 'outfit' | 'outfitColour' | 'bg' | 'decor' | 'prop' | 'extras';

const SKINS: [string, string, string][] = [
  ['#f8dcc4', '#ddb497', 'Very light'],
  ['#f1c9a5', '#d3a17a', 'Light'],
  ['#e8b98f', '#c48e63', 'Light warm'],
  ['#d9a27a', '#b07953', 'Medium'],
  ['#c98d66', '#a26a45', 'Tan'],
  ['#a86b47', '#7f4b2e', 'Brown'],
  ['#7a4a2e', '#55311c', 'Dark brown'],
  ['#4e2c1a', '#341c10', 'Deep'],
];
const COLOURS: [string, string][] = [
  ['#0f0f14', 'Black'],
  ['#3b2416', 'Dark brown'],
  ['#7c4a24', 'Brown'],
  ['#c2410c', 'Ginger'],
  ['#eab308', 'Blonde'],
  ['#d1d5db', 'Silver'],
  ['#7c3aed', 'Purple'],
  ['#2563eb', 'Blue'],
  ['#db2777', 'Pink'],
  ['#059669', 'Green'],
];
const CLOTH: [string, string][] = [
  ['#0d9488', 'Teal'],
  ['#2563eb', 'Blue'],
  ['#7c3aed', 'Purple'],
  ['#db2777', 'Pink'],
  ['#dc2626', 'Red'],
  ['#f97316', 'Orange'],
  ['#eab308', 'Yellow'],
  ['#16a34a', 'Green'],
  ['#334155', 'Slate'],
  ['#f8fafc', 'White'],
];
const BACKS: [string, string, string][] = [
  ['#5eead4', '#0f766e', 'Lagoon'],
  ['#a5b4fc', '#4338ca', 'Twilight'],
  ['#312e81', '#0b1026', 'Night sky'],
  ['#fda4af', '#be123c', 'Sunset'],
  ['#bbf7d0', '#16a34a', 'Meadow'],
  ['#fed7aa', '#ea580c', 'Ember'],
  ['#f5d0fe', '#9333ea', 'Nebula'],
  ['#bae6fd', '#0369a1', 'Ocean'],
  ['#fef3c7', '#d97706', 'Sunshine'],
  ['#1f2937', '#030712', 'Deep space'],
];

const o = <T extends string>(value: T, label: string, swatch?: string): Option => ({ value, label, ...(swatch ? { swatch } : {}) });

export const PARTS: Part[] = [
  { key: 'skin', label: 'Skin', group: 'face', options: SKINS.map(([c, , n], i) => o(String(i), n, c)) },
  { key: 'eyeStyle', label: 'Eyes', group: 'face', options: [o('open', 'Open'), o('happy', 'Happy'), o('sparkle', 'Sparkly'), o('sleepy', 'Sleepy'), o('wink', 'Wink')] },
  { key: 'eyes', label: 'Eye colour', group: 'face', options: [o('#3b2412', 'Brown', '#3b2412'), o('#5b3a1e', 'Hazel', '#8b5a2b'), o('#1e6091', 'Blue', '#1e6091'), o('#3f6212', 'Green', '#3f6212'), o('#334155', 'Grey', '#64748b'), o('#7c3aed', 'Violet', '#7c3aed')] },
  { key: 'mouth', label: 'Mouth', group: 'face', options: [o('smile', 'Smile'), o('grin', 'Big grin'), o('calm', 'Calm'), o('surprised', 'Surprised'), o('smirk', 'Smirk'), o('tongue', 'Cheeky')] },
  { key: 'glasses', label: 'Glasses', group: 'face', options: [o('none', 'None'), o('round', 'Round'), o('rect', 'Square'), o('goggles', 'Lab goggles')] },
  { key: 'extras', label: 'Details', group: 'face', options: [o('0', 'None'), o('1', 'Freckles'), o('2', 'Beard'), o('4', 'Earrings'), o('5', 'Freckles and earrings'), o('3', 'Freckles and beard'), o('8', 'No blush')] },
  { key: 'hair', label: 'Hairstyle', group: 'hair', options: [o('short', 'Short'), o('curly', 'Curly'), o('afro', 'Afro'), o('long', 'Long'), o('wavy', 'Wavy'), o('bob', 'Bob'), o('bun', 'Bun'), o('spiky', 'Spiky'), o('braids', 'Braids'), o('buzz', 'Buzz cut'), o('hijab', 'Hijab'), o('grey', 'Side hair'), o('none', 'Bald')] },
  { key: 'hairColour', label: 'Hair colour', group: 'hair', options: COLOURS.map(([c, n]) => o(c, n, c)) },
  { key: 'hat', label: 'On the head', group: 'hair', options: [o('none', 'Nothing'), o('headphones', 'Headphones'), o('cap', 'Cap'), o('beanie', 'Beanie'), o('crown', 'Crown'), o('wizard', 'Wizard hat'), o('flower', 'Flower')] },
  { key: 'hatColour', label: 'Hat colour', group: 'hair', options: CLOTH.map(([c, n]) => o(c, n, c)) },
  { key: 'outfit', label: 'Outfit', group: 'clothes', options: [o('labcoat', 'Lab coat'), o('hoodie', 'Hoodie'), o('sweater', 'Sweater'), o('jacket', 'Jacket'), o('tee', 'T-shirt')] },
  { key: 'outfitColour', label: 'Outfit colour', group: 'clothes', options: CLOTH.map(([c, n]) => o(c, n, c)) },
  { key: 'bg', label: 'Background', group: 'scene', options: BACKS.map(([a, b, n], i) => o(String(i), n, `linear-gradient(135deg, ${a}, ${b})`)) },
  { key: 'decor', label: 'Shapes', group: 'scene', options: [o('none', 'None'), o('stars', 'Stars'), o('bubbles', 'Bubbles'), o('triangles', 'Triangles'), o('sparkles', 'Sparkles'), o('hearts', 'Hearts'), o('grid', 'Grid')] },
  { key: 'prop', label: 'Physics prop', group: 'scene', options: [o('none', 'None'), o('atom', 'Atom'), o('wave', 'Sound waves'), o('planet', 'Planet'), o('lightning', 'Lightning'), o('flask', 'Flask'), o('rocket', 'Rocket'), o('prism', 'Prism'), o('magnet', 'Magnet'), o('pendulum', 'Pendulum'), o('galaxy', 'Galaxy'), o('bulb', 'Light bulb'), o('chalk', 'Chalk sums')] },
];

/** The order parts are written in the code; never reorder (codes are stored on the server). */
const ORDER: PartKey[] = ['skin', 'hair', 'hairColour', 'eyes', 'eyeStyle', 'mouth', 'glasses', 'hat', 'hatColour', 'outfit', 'outfitColour', 'bg', 'decor', 'prop', 'extras'];
const DIGITS = '0123456789abcdefghijklmnopqrstuvwxyz';
export const MAKER_PREFIX = 'mk-a';

/** A choice: the option index of every part. */
export type Choice = Record<PartKey, number>;
const part = (k: PartKey) => PARTS.find((p) => p.key === k)!;

export const DEFAULT_CHOICE: Choice = { skin: 3, hair: 1, hairColour: 1, eyes: 0, eyeStyle: 0, mouth: 0, glasses: 0, hat: 0, hatColour: 0, outfit: 1, outfitColour: 0, bg: 1, decor: 1, prop: 1, extras: 0 };

export const encodeChoice = (c: Choice) => MAKER_PREFIX + ORDER.map((k) => DIGITS[Math.max(0, Math.min(part(k).options.length - 1, c[k] ?? 0))]).join('');
export const isMakerId = (id: string | undefined | null): id is string => !!id && id.startsWith(MAKER_PREFIX) && id.length === MAKER_PREFIX.length + ORDER.length;
export function decodeChoice(id: string): Choice {
  const code = id.slice(MAKER_PREFIX.length);
  const out = { ...DEFAULT_CHOICE };
  ORDER.forEach((k, i) => {
    const n = DIGITS.indexOf(code[i] ?? '');
    if (n >= 0 && n < part(k).options.length) out[k] = n;
  });
  return out;
}
export function randomChoice(): Choice {
  const c = {} as Choice;
  for (const k of ORDER) c[k] = Math.floor(Math.random() * part(k).options.length);
  // Most people do not wear a hat or have a beard: keep the surprise friendly.
  if (Math.random() < 0.5) c.hat = 0;
  if (Math.random() < 0.6) c.extras = 0;
  return c;
}

/** The look the drawing needs, from a choice. */
export function lookOf(c: Choice): Look {
  const v = (k: PartKey) => part(k).options[c[k]].value;
  const [skin, shade] = SKINS[c.skin];
  const [a, b] = BACKS[c.bg];
  const extras = Number(v('extras'));
  const eyeStyle = v('eyeStyle');
  const glasses = v('glasses');
  const hat = v('hat') as Hat;
  return {
    skin,
    shade,
    hair: v('hair') as Hair,
    hairColour: v('hairColour'),
    eyes: v('eyes'),
    eyeStyle: (eyeStyle === 'wink' ? 'open' : eyeStyle) as EyeStyle,
    wink: eyeStyle === 'wink',
    mouth: v('mouth') as Mouth,
    glasses: glasses === 'none' ? undefined : (glasses as Look['glasses']),
    hat,
    hatColour: hat === 'headphones' && v('hatColour') === '#f8fafc' ? '#334155' : v('hatColour'),
    outfit: v('outfit') as Outfit,
    outfitColour: v('outfitColour'),
    bg: [a, b],
    decor: v('decor') as Decor,
    prop: v('prop') as Prop,
    freckles: !!(extras & 1),
    beard: !!(extras & 2),
    earrings: extras & 4 ? '#fde047' : undefined,
    blush: !(extras & 8),
  };
}

/** The drawing for a maker id (or a choice being edited). */
export const makerArt = (id: string, c: Choice = decodeChoice(id)) => person(id, lookOf(c));
