/**
 * v9: the formula library behind PhyLingo's tutor solver (no AI). Each equation carries its own
 * symbols — so p can be momentum in one and pressure in another — with the dimension of each, a
 * closed-form solution for every unknown, a plain statement of the law, and Uzbek alongside English.
 */

export type Dim =
  | 'mass' | 'length' | 'time' | 'speed' | 'acceleration' | 'force' | 'energy' | 'power' | 'voltage' | 'current' | 'resistance'
  | 'frequency' | 'momentum' | 'stiffness' | 'pressure' | 'area' | 'volume' | 'density' | 'charge' | 'capacitance' | 'temperature'
  | 'shc' | 'latent' | 'torque' | 'bfield' | 'efield' | 'amount' | 'angle' | 'resistivity' | 'none';

export const SI: Record<Dim, string> = {
  mass: 'kg', length: 'm', time: 's', speed: 'm/s', acceleration: 'm/s²', force: 'N', energy: 'J', power: 'W', voltage: 'V', current: 'A',
  resistance: 'Ω', frequency: 'Hz', momentum: 'kg·m/s', stiffness: 'N/m', pressure: 'Pa', area: 'm²', volume: 'm³', density: 'kg/m³',
  charge: 'C', capacitance: 'F', temperature: 'K', shc: 'J/(kg K)', latent: 'J/kg', torque: 'N m', bfield: 'T', efield: 'V/m', amount: 'mol',
  angle: '°', resistivity: 'Ω m', none: '',
};

/** What each quantity is called, in both languages. */
export const KEYS: Record<string, { en: string; uz: string }> = {
  force: { en: 'force', uz: 'kuch' },
  mass: { en: 'mass', uz: 'massa' },
  acceleration: { en: 'acceleration', uz: 'tezlanish' },
  speed: { en: 'speed', uz: 'tezlik' },
  'initial-speed': { en: 'initial velocity', uz: 'boshlangʻich tezlik' },
  'final-speed': { en: 'final velocity', uz: 'oxirgi tezlik' },
  time: { en: 'time', uz: 'vaqt' },
  distance: { en: 'distance', uz: 'masofa' },
  displacement: { en: 'displacement', uz: 'koʻchish' },
  height: { en: 'height', uz: 'balandlik' },
  weight: { en: 'weight', uz: 'ogʻirlik' },
  g: { en: 'gravitational field strength g', uz: 'erkin tushish tezlanishi g' },
  'spring-constant': { en: 'spring constant', uz: 'prujina bikrligi' },
  extension: { en: 'extension', uz: 'choʻzilish' },
  momentum: { en: 'momentum', uz: 'impuls' },
  'momentum-change': { en: 'change in momentum', uz: 'impuls oʻzgarishi' },
  'kinetic-energy': { en: 'kinetic energy', uz: 'kinetik energiya' },
  'potential-energy': { en: 'gravitational potential energy', uz: 'gravitatsion potensial energiya' },
  'elastic-energy': { en: 'elastic potential energy', uz: 'elastik potensial energiya' },
  work: { en: 'work done', uz: 'bajarilgan ish' },
  energy: { en: 'energy', uz: 'energiya' },
  power: { en: 'power', uz: 'quvvat' },
  moment: { en: 'moment', uz: 'kuch momenti' },
  'perp-distance': { en: 'perpendicular distance from the pivot', uz: 'tayanchgacha perpendikulyar masofa' },
  pressure: { en: 'pressure', uz: 'bosim' },
  area: { en: 'area', uz: 'yuza' },
  density: { en: 'density', uz: 'zichlik' },
  volume: { en: 'volume', uz: 'hajm' },
  depth: { en: 'depth', uz: 'chuqurlik' },
  radius: { en: 'radius', uz: 'radius' },
  period: { en: 'period', uz: 'davr' },
  'grav-constant': { en: 'gravitational constant G', uz: 'gravitatsiya doimiysi G' },
  'big-mass': { en: 'mass of the planet or star', uz: 'sayyora yoki yulduz massasi' },
  mass1: { en: 'first mass', uz: 'birinchi massa' },
  mass2: { en: 'second mass', uz: 'ikkinchi massa' },
  'pendulum-length': { en: 'length of the pendulum', uz: 'mayatnik uzunligi' },
  frequency: { en: 'frequency', uz: 'chastota' },
  wavelength: { en: 'wavelength', uz: 'toʻlqin uzunligi' },
  'wave-speed': { en: 'wave speed', uz: 'toʻlqin tezligi' },
  n1: { en: 'refractive index of the first material', uz: 'birinchi muhitning sindirish koʻrsatkichi' },
  n2: { en: 'refractive index of the second material', uz: 'ikkinchi muhitning sindirish koʻrsatkichi' },
  angle1: { en: 'angle of incidence', uz: 'tushish burchagi' },
  angle2: { en: 'angle of refraction', uz: 'sinish burchagi' },
  'refractive-index': { en: 'refractive index', uz: 'sindirish koʻrsatkichi' },
  'light-speed': { en: 'speed of light c', uz: 'yorugʻlik tezligi c' },
  'speed-in-material': { en: 'speed of light in the material', uz: 'muhitdagi yorugʻlik tezligi' },
  'photon-energy': { en: 'photon energy', uz: 'foton energiyasi' },
  planck: { en: 'Planck constant h', uz: 'Plank doimiysi h' },
  voltage: { en: 'voltage (potential difference)', uz: 'kuchlanish (potensiallar farqi)' },
  current: { en: 'current', uz: 'tok kuchi' },
  resistance: { en: 'resistance', uz: 'qarshilik' },
  charge: { en: 'charge', uz: 'zaryad' },
  capacitance: { en: 'capacitance', uz: 'sigʻim' },
  'time-constant': { en: 'time constant', uz: 'vaqt doimiysi' },
  'coulomb-constant': { en: 'Coulomb constant k', uz: 'Kulon doimiysi k' },
  charge1: { en: 'first charge', uz: 'birinchi zaryad' },
  charge2: { en: 'second charge', uz: 'ikkinchi zaryad' },
  'e-field': { en: 'electric field strength', uz: 'elektr maydon kuchlanganligi' },
  'plate-gap': { en: 'distance between the plates', uz: 'plastinkalar orasidagi masofa' },
  'b-field': { en: 'magnetic flux density', uz: 'magnit induksiya' },
  'wire-length': { en: 'length of wire in the field', uz: 'maydondagi sim uzunligi' },
  'v-secondary': { en: 'secondary voltage', uz: 'ikkilamchi kuchlanish' },
  'v-primary': { en: 'primary voltage', uz: 'birlamchi kuchlanish' },
  'n-secondary': { en: 'turns on the secondary coil', uz: 'ikkilamchi chulgʻam oʻramlari' },
  'n-primary': { en: 'turns on the primary coil', uz: 'birlamchi chulgʻam oʻramlari' },
  heat: { en: 'heat energy', uz: 'issiqlik miqdori' },
  shc: { en: 'specific heat capacity', uz: 'solishtirma issiqlik sigʻimi' },
  'temp-change': { en: 'temperature change', uz: 'harorat oʻzgarishi' },
  latent: { en: 'specific latent heat', uz: 'solishtirma yashirin issiqlik' },
  amount: { en: 'amount of gas (moles)', uz: 'gaz miqdori (mol)' },
  'gas-constant': { en: 'gas constant R', uz: 'gaz doimiysi R' },
  temperature: { en: 'absolute temperature', uz: 'absolyut harorat' },
  p1: { en: 'first pressure', uz: 'birinchi bosim' },
  p2: { en: 'second pressure', uz: 'ikkinchi bosim' },
  v1: { en: 'first volume', uz: 'birinchi hajm' },
  v2: { en: 'second volume', uz: 'ikkinchi hajm' },
  'volume-change': { en: 'change in volume', uz: 'hajm oʻzgarishi' },
  'rest-energy': { en: 'energy', uz: 'energiya' },
  remaining: { en: 'amount left', uz: 'qolgan miqdor' },
  'initial-amount': { en: 'starting amount', uz: 'boshlangʻich miqdor' },
  'half-life': { en: 'half-life', uz: 'yarim yemirilish davri' },
  resistivity: { en: 'resistivity', uz: 'solishtirma qarshilik' },
  'wire-area': { en: 'cross-sectional area', uz: 'koʻndalang kesim yuzasi' },
};

export interface SymSpec {
  dim: Dim;
  key: string;
  /** Other ways students write it. */
  alias?: string[];
  /** Absolute temperature: a value in °C is converted to kelvin. */
  abs?: boolean;
}
export interface Qty {
  value: number; // SI
  given: string;
  unitGiven: boolean;
}

type Vals = Record<string, number>;
export interface Equation {
  id: string;
  form: string;
  /** Other ways the formula is written, for recognising it. */
  alt?: string[];
  name: { en: string; uz: string };
  about: { en: string; uz: string };
  topic: string;
  syms: Record<string, SymSpec>;
  solve: Record<string, (v: Vals) => number>;
  /** Rearranged forms for display, per unknown. */
  forms: Record<string, string>;
  /** The main quantity of the formula (the one on the left). */
  main: string;
  method?: { en: string; uz: string };
  note?: { en: string; uz: string };
  defaults?: Record<string, Qty>;
  /** Words that name the law (Hooke, Ohm…). */
  words?: RegExp;
}

const C = (value: number, given: string): Qty => ({ value, given, unitGiven: true });
export const CONST = {
  g: C(9.81, '9.81 m/s²'),
  G: C(6.67e-11, '6.67 × 10⁻¹¹ N m² kg⁻²'),
  c: C(3.0e8, '3.0 × 10⁸ m/s'),
  h: C(6.63e-34, '6.63 × 10⁻³⁴ J s'),
  k: C(8.99e9, '8.99 × 10⁹ N m² C⁻²'),
  R: C(8.31, '8.31 J/(mol K)'),
};

const S = (dim: Dim, key: string, alias?: string[], abs?: boolean): SymSpec => ({ dim, key, ...(alias ? { alias } : {}), ...(abs ? { abs } : {}) });

/** A product formula: main = k · Π sym^power. Builds the solutions and the rearranged forms. */
function prod(
  id: string,
  form: string,
  main: string,
  k: number,
  factors: Record<string, number>,
  syms: Record<string, SymSpec>,
  extra: Omit<Equation, 'id' | 'form' | 'main' | 'syms' | 'solve' | 'forms'>,
): Equation {
  const solve: Equation['solve'] = { [main]: (v) => Object.entries(factors).reduce((acc, [s, p]) => acc * v[s] ** p, k) };
  const forms: Record<string, string> = { [main]: displayExpr(`${main} = ${mainText(k, factors)}`, Object.keys(syms)) };
  for (const [want, p] of Object.entries(factors)) {
    solve[want] = (v) => (v[main] / Object.entries(factors).filter(([s]) => s !== want).reduce((acc, [s, q]) => acc * v[s] ** q, k)) ** (1 / p);
    forms[want] = displayExpr(`${want} = ${rearrangedText(main, k, factors, want)}`, Object.keys(syms));
  }
  return { id, form, main, syms, solve, forms, ...extra };
}

const SUBS: Record<string, string> = { '0': '₀', '1': '₁', '2': '₂' };
/** How a symbol is written: m1 → m₁, Th → T½. */
export const display = (sym: string) => (sym === 'Th' ? 'T½' : sym.replace(/^([A-Za-zθ]+)([012])$/, (_m, a: string, d: string) => a + SUBS[d]));
/** Writes the raw symbol names of an expression the way they are displayed. */
function displayExpr(expr: string, names: string[]) {
  return expr.replace(/[A-Za-zθ]+[012]/g, (w) => (names.includes(w) ? display(w) : w));
}
const kText = (k: number) => (k === 2 * Math.PI ? '2π' : k === 0.5 ? '½' : String(k));
/** The right-hand side of a product formula, with a separator between symbols: "G · m1 · m2 / r²". */
function mainText(k: number, factors: Record<string, number>) {
  const top = [...(k !== 1 ? [kText(k)] : []), ...Object.entries(factors).filter(([, q]) => q > 0).map(([s, q]) => pw(s, q))];
  const bottom = Object.entries(factors).filter(([, q]) => q < 0).map(([s, q]) => pw(s, -q));
  const num = top.join(' · ') || '1';
  return bottom.length ? `${num} / ${group(bottom)}` : num;
}
const pw = (s: string, p: number) => (p === 1 ? s : p === 2 ? `${s}²` : p === 0.5 ? `√${s}` : `${s}^${p}`);
const group = (xs: string[]) => (xs.length > 1 ? `(${xs.join(' · ')})` : xs[0]);
function rearrangedText(main: string, k: number, factors: Record<string, number>, want: string) {
  const p = factors[want];
  const top: string[] = [main];
  const bottom: string[] = [];
  if (k !== 1) {
    if (k < 1 && Math.abs(1 / k - Math.round(1 / k)) < 1e-9) top.unshift(String(Math.round(1 / k)));
    else bottom.unshift(k === 2 * Math.PI ? '2π' : k === 4 * Math.PI ** 2 ? '4π²' : String(k));
  }
  for (const [s, q] of Object.entries(factors)) {
    if (s === want) continue;
    if (q > 0) bottom.push(pw(s, q));
    else top.push(pw(s, -q));
  }
  let num = top.join(' · ');
  let den = bottom.length ? group(bottom) : '';
  if (p < 0) [num, den] = [den || '1', num.includes('·') ? `(${num})` : num];
  const frac = den ? `${num.includes('·') && Math.abs(p) !== 1 ? `(${num})` : num} / ${den}` : num;
  const a = Math.abs(p);
  return a === 1 ? frac : a === 2 ? `√(${frac})` : a === 0.5 ? `(${frac})²` : `(${frac})^(1/${p})`;
}

const deg = Math.PI / 180;
const T = (en: string, uz: string) => ({ en, uz });

export const EQUATIONS: Equation[] = [
  // ───── forces and motion ─────
  prod('newton2', 'F = ma', 'F', 1, { m: 1, a: 1 }, { F: S('force', 'force'), m: S('mass', 'mass'), a: S('acceleration', 'acceleration') }, {
    name: T('Newton’s second law', 'Nyutonning ikkinchi qonuni'),
    about: T('The resultant force on an object equals its mass times its acceleration.', 'Jismga taʼsir etuvchi teng taʼsir etuvchi kuch uning massasi va tezlanishi koʻpaytmasiga teng.'),
    topic: 'forces', method: T('multiply mass by acceleration', 'massani tezlanishga koʻpaytiring'),
    note: T('The force points in the direction of the acceleration.', 'Kuch tezlanish yoʻnalishida yoʻnalgan.'), words: /newton['’]?s second|second law|ikkinchi qonun/i,
  }),
  prod('weight', 'W = mg', 'W', 1, { m: 1, g: 1 }, { W: S('force', 'weight', ['Fg', 'w']), m: S('mass', 'mass'), g: S('acceleration', 'g') }, {
    name: T('Weight', 'Ogʻirlik'),
    about: T('Weight is the gravitational force on a mass; on Earth g ≈ 9.81 N/kg.', 'Ogʻirlik — massaga taʼsir qiluvchi tortishish kuchi; Yerda g ≈ 9.81 N/kg.'),
    topic: 'forces', defaults: { g: CONST.g }, words: /\bweight\b|ogʻirlik/i,
  }),
  prod('hooke', 'F = kx', 'F', 1, { k: 1, x: 1 }, { F: S('force', 'force'), k: S('stiffness', 'spring-constant'), x: S('length', 'extension', ['e', 'Δx', 'Δl', 'dx']) }, {
    name: T('Hooke’s law', 'Guk qonuni'),
    about: T('The extension of a spring is proportional to the force stretching it, up to the limit of proportionality.', 'Prujinaning choʻzilishi uni choʻzayotgan kuchga proporsional (proporsionallik chegarasigacha).'),
    topic: 'forces', alt: ['F = k·x', 'F = -kx'], words: /hooke|guk qonun/i,
  }),
  prod('speed', 'v = d / t', 'v', 1, { d: 1, t: -1 }, { v: S('speed', 'speed'), d: S('length', 'distance', ['s', 'x']), t: S('time', 'time') }, {
    name: T('Speed', 'Tezlik'), about: T('Average speed is the distance travelled divided by the time taken.', 'Oʻrtacha tezlik — bosib oʻtilgan yoʻlning ketgan vaqtga nisbati.'),
    topic: 'motion', method: T('divide the distance by the time', 'masofani vaqtga boʻling'), alt: ['v = s / t', 's = vt', 'd = vt'],
  }),
  {
    id: 'suvat1', form: 'v = u + at', main: 'v', topic: 'motion', alt: ['a = (v - u) / t', 'a = Δv / t'],
    name: T('Equation of motion (constant acceleration)', 'Harakat tenglamasi (oʻzgarmas tezlanish)'),
    about: T('With constant acceleration the velocity changes by a every second, starting from u.', 'Tezlanish oʻzgarmas boʻlsa, tezlik u dan boshlab har sekundda a ga oʻzgaradi.'),
    syms: { v: S('speed', 'final-speed'), u: S('speed', 'initial-speed', ['v0', 'v₀', 'vi']), a: S('acceleration', 'acceleration'), t: S('time', 'time') },
    solve: { v: (x) => x.u + x.a * x.t, u: (x) => x.v - x.a * x.t, a: (x) => (x.v - x.u) / x.t, t: (x) => (x.v - x.u) / x.a },
    forms: { v: 'v = u + a·t', u: 'u = v - a·t', a: 'a = (v - u) / t', t: 't = (v - u) / a' },
  },
  {
    id: 'suvat2', form: 'v² = u² + 2as', main: 'v', topic: 'motion', alt: ['v^2 = u^2 + 2as'],
    name: T('Equation of motion (constant acceleration)', 'Harakat tenglamasi (oʻzgarmas tezlanish)'),
    about: T('Links the speeds and the displacement without needing the time.', 'Vaqtni bilmasdan tezliklar va koʻchishni bogʻlaydi.'),
    syms: { v: S('speed', 'final-speed'), u: S('speed', 'initial-speed', ['v0', 'v₀', 'vi']), a: S('acceleration', 'acceleration'), s: S('length', 'displacement', ['d', 'x', 'h']) },
    solve: { v: (x) => Math.sqrt(x.u ** 2 + 2 * x.a * x.s), u: (x) => Math.sqrt(x.v ** 2 - 2 * x.a * x.s), a: (x) => (x.v ** 2 - x.u ** 2) / (2 * x.s), s: (x) => (x.v ** 2 - x.u ** 2) / (2 * x.a) },
    forms: { v: 'v = √(u² + 2·a·s)', u: 'u = √(v² - 2·a·s)', a: 'a = (v² - u²) / (2·s)', s: 's = (v² - u²) / (2·a)' },
  },
  {
    id: 'suvat3', form: 's = ut + ½at²', main: 's', topic: 'motion', alt: ['s = ut + 1/2at^2', 's = ut + 0.5at^2'],
    name: T('Equation of motion (constant acceleration)', 'Harakat tenglamasi (oʻzgarmas tezlanish)'),
    about: T('The displacement after time t, starting at speed u with constant acceleration a.', 'u tezlikdan boshlab, oʻzgarmas a tezlanish bilan t vaqtdan keyingi koʻchish.'),
    syms: { s: S('length', 'displacement', ['d', 'x', 'h']), u: S('speed', 'initial-speed', ['v0', 'v₀', 'vi']), t: S('time', 'time'), a: S('acceleration', 'acceleration') },
    solve: {
      s: (x) => x.u * x.t + 0.5 * x.a * x.t ** 2,
      u: (x) => (x.s - 0.5 * x.a * x.t ** 2) / x.t,
      a: (x) => (2 * (x.s - x.u * x.t)) / x.t ** 2,
      t: (x) => (Math.abs(x.a) < 1e-12 ? x.s / x.u : (-x.u + Math.sqrt(x.u ** 2 + 2 * x.a * x.s)) / x.a),
    },
    forms: { s: 's = u·t + ½·a·t²', u: 'u = (s - ½·a·t²) / t', a: 'a = 2·(s - u·t) / t²', t: 't = (-u + √(u² + 2·a·s)) / a' },
  },
  {
    id: 'suvat4', form: 's = ½(u + v)t', main: 's', topic: 'motion', alt: ['s = (u + v)t / 2', 's = (u+v)/2 t'],
    name: T('Equation of motion (constant acceleration)', 'Harakat tenglamasi (oʻzgarmas tezlanish)'),
    about: T('The displacement is the average velocity times the time.', 'Koʻchish oʻrtacha tezlik va vaqt koʻpaytmasiga teng.'),
    syms: { s: S('length', 'displacement', ['d', 'x']), u: S('speed', 'initial-speed', ['v0', 'v₀', 'vi']), v: S('speed', 'final-speed'), t: S('time', 'time') },
    solve: { s: (x) => 0.5 * (x.u + x.v) * x.t, u: (x) => (2 * x.s) / x.t - x.v, v: (x) => (2 * x.s) / x.t - x.u, t: (x) => (2 * x.s) / (x.u + x.v) },
    forms: { s: 's = ½·(u + v)·t', u: 'u = 2·s / t - v', v: 'v = 2·s / t - u', t: 't = 2·s / (u + v)' },
  },
  prod('momentum', 'p = mv', 'p', 1, { m: 1, v: 1 }, { p: S('momentum', 'momentum'), m: S('mass', 'mass'), v: S('speed', 'speed') }, {
    name: T('Momentum', 'Impuls'), about: T('Momentum is mass times velocity, and it points the same way as the velocity.', 'Impuls — massa va tezlik koʻpaytmasi, u tezlik bilan bir yoʻnalishda.'),
    topic: 'momentum', method: T('multiply mass by velocity', 'massani tezlikka koʻpaytiring'), note: T('Momentum points in the direction of the velocity.', 'Impuls tezlik yoʻnalishida yoʻnalgan.'),
  }),
  prod('impulse', 'F = Δp / t', 'F', 1, { Δp: 1, t: -1 }, { F: S('force', 'force'), Δp: S('momentum', 'momentum-change', ['dp', 'I']), t: S('time', 'time', ['Δt']) }, {
    name: T('Force and change in momentum', 'Kuch va impuls oʻzgarishi'), about: T('Force equals the rate of change of momentum; a longer impact time means a smaller force.', 'Kuch impulsning oʻzgarish tezligiga teng; urilish vaqti uzoqroq boʻlsa, kuch kichikroq.'),
    topic: 'momentum', alt: ['FΔt = Δp', 'Ft = Δp'],
  }),
  prod('kinetic', 'KE = ½mv²', 'KE', 0.5, { m: 1, v: 2 }, { KE: S('energy', 'kinetic-energy', ['Ek', 'E_k', 'Eₖ', 'K', 'E']), m: S('mass', 'mass'), v: S('speed', 'speed') }, {
    name: T('Kinetic energy', 'Kinetik energiya'), about: T('The energy an object has because it is moving; it grows with the square of the speed.', 'Jismning harakati tufayli ega boʻlgan energiyasi; u tezlik kvadratiga proporsional oʻsadi.'),
    topic: 'energy', method: T('take half the mass times the speed squared', 'massa va tezlik kvadrati koʻpaytmasining yarmini oling'), alt: ['Ek = ½mv²', 'E = ½mv²', 'KE = 1/2mv^2'],
  }),
  prod('gpe', 'PE = mgh', 'PE', 1, { m: 1, g: 1, h: 1 }, { PE: S('energy', 'potential-energy', ['Ep', 'E_p', 'GPE', 'ΔEp', 'E']), m: S('mass', 'mass'), g: S('acceleration', 'g'), h: S('length', 'height', ['Δh']) }, {
    name: T('Gravitational potential energy', 'Gravitatsion potensial energiya'), about: T('The energy gained by lifting a mass m through a height h in a field g.', 'm massani g maydonda h balandlikka koʻtarishda olingan energiya.'),
    topic: 'energy', method: T('multiply mass, g and height', 'massa, g va balandlikni koʻpaytiring'), defaults: { g: CONST.g }, alt: ['Ep = mgh', 'GPE = mgh', 'E = mgh'],
  }),
  prod('elastic', 'E = ½kx²', 'E', 0.5, { k: 1, x: 2 }, { E: S('energy', 'elastic-energy', ['Ee', 'Eel', 'EPE']), k: S('stiffness', 'spring-constant'), x: S('length', 'extension', ['e', 'Δx']) }, {
    name: T('Elastic potential energy', 'Elastik potensial energiya'), about: T('The energy stored in a stretched spring: the area under its force–extension line.', 'Choʻzilgan prujinada toʻplangan energiya: kuch–choʻzilish chizigʻi ostidagi yuza.'),
    topic: 'energy', alt: ['Ee = ½kx²', 'E = 1/2kx^2'],
  }),
  prod('work', 'W = Fd', 'W', 1, { F: 1, d: 1 }, { W: S('energy', 'work', ['E']), F: S('force', 'force'), d: S('length', 'distance', ['s', 'x']) }, {
    name: T('Work done', 'Bajarilgan ish'), about: T('Work is the force times the distance moved in the direction of the force.', 'Ish — kuch va kuch yoʻnalishida bosib oʻtilgan masofa koʻpaytmasi.'),
    topic: 'energy', method: T('multiply the force by the distance moved along it', 'kuchni uning yoʻnalishida bosib oʻtilgan masofaga koʻpaytiring'), alt: ['W = Fs', 'W = F·d'],
  }),
  prod('power-work', 'P = W / t', 'P', 1, { W: 1, t: -1 }, { P: S('power', 'power'), W: S('energy', 'work', ['E', 'ΔE']), t: S('time', 'time') }, {
    name: T('Power', 'Quvvat'), about: T('Power is the rate of doing work: energy transferred per second.', 'Quvvat — ish bajarish tezligi: sekundda uzatilgan energiya.'),
    topic: 'energy', method: T('divide the work by the time', 'ishni vaqtga boʻling'), alt: ['P = E / t', 'E = Pt'],
  }),
  prod('moment', 'M = Fd', 'M', 1, { F: 1, d: 1 }, { M: S('torque', 'moment', ['τ', 'T']), F: S('force', 'force'), d: S('length', 'perp-distance', ['r', 'x']) }, {
    name: T('Moment of a force', 'Kuch momenti'), about: T('The turning effect of a force: force times the perpendicular distance from the pivot.', 'Kuchning aylantiruvchi taʼsiri: kuch va tayanchgacha perpendikulyar masofa koʻpaytmasi.'),
    topic: 'statics', alt: ['τ = Fd', 'τ = Fr'], words: /\bmoments?\b|torque|kuch momenti/i,
  }),
  prod('pressure', 'p = F / A', 'p', 1, { F: 1, A: -1 }, { p: S('pressure', 'pressure', ['P']), F: S('force', 'force'), A: S('area', 'area') }, {
    name: T('Pressure', 'Bosim'), about: T('Pressure is the force acting on each square metre of surface.', 'Bosim — sirtning har bir kvadrat metriga taʼsir qiluvchi kuch.'),
    topic: 'fluids', alt: ['P = F / A'],
  }),
  prod('density', 'ρ = m / V', 'ρ', 1, { m: 1, V: -1 }, { ρ: S('density', 'density', ['rho', 'd', 'p']), m: S('mass', 'mass'), V: S('volume', 'volume') }, {
    name: T('Density', 'Zichlik'), about: T('Density is the mass of each unit of volume of a material.', 'Zichlik — moddaning birlik hajmining massasi.'),
    topic: 'fluids', alt: ['rho = m / V', 'd = m / V'],
  }),
  prod('fluid-pressure', 'p = ρgh', 'p', 1, { ρ: 1, g: 1, h: 1 }, { p: S('pressure', 'pressure', ['P', 'Δp']), ρ: S('density', 'density', ['rho']), g: S('acceleration', 'g'), h: S('length', 'depth', ['d']) }, {
    name: T('Pressure in a liquid', 'Suyuqlikdagi bosim'), about: T('The pressure due to a liquid grows with its density and the depth below the surface.', 'Suyuqlik hosil qilgan bosim uning zichligi va sirtdan chuqurlik bilan ortadi.'),
    topic: 'fluids', defaults: { g: CONST.g }, alt: ['P = ρgh', 'p = rho g h'],
  }),
  // ───── circular motion and gravity ─────
  prod('centripetal-a', 'a = v² / r', 'a', 1, { v: 2, r: -1 }, { a: S('acceleration', 'acceleration'), v: S('speed', 'speed'), r: S('length', 'radius') }, {
    name: T('Centripetal acceleration', 'Markazga intilma tezlanish'), about: T('An object moving in a circle accelerates towards the centre, even at a steady speed.', 'Aylana boʻylab harakatlanayotgan jism tezligi oʻzgarmas boʻlsa ham markaz tomon tezlanadi.'),
    topic: 'circular',
  }),
  prod('centripetal-f', 'F = mv² / r', 'F', 1, { m: 1, v: 2, r: -1 }, { F: S('force', 'force'), m: S('mass', 'mass'), v: S('speed', 'speed'), r: S('length', 'radius') }, {
    name: T('Centripetal force', 'Markazga intilma kuch'), about: T('The resultant force needed to keep a mass moving in a circle, pointing to the centre.', 'Massani aylana boʻylab harakatlantirish uchun kerak boʻlgan, markazga yoʻnalgan teng taʼsir etuvchi kuch.'),
    topic: 'circular', alt: ['F = mv^2 / r'],
  }),
  prod('circle-speed', 'v = 2πr / T', 'v', 2 * Math.PI, { r: 1, T: -1 }, { v: S('speed', 'speed'), r: S('length', 'radius'), T: S('time', 'period') }, {
    name: T('Speed in a circle', 'Aylana boʻylab tezlik'), about: T('One lap is the circumference 2πr, covered in one period T.', 'Bitta aylanish — 2πr aylana uzunligi, u bitta T davrda bosib oʻtiladi.'),
    topic: 'circular',
  }),
  prod('gravitation', 'F = Gm₁m₂ / r²', 'F', 1, { G: 1, m1: 1, m2: 1, r: -2 }, { F: S('force', 'force'), G: S('none', 'grav-constant'), m1: S('mass', 'mass1', ['m₁', 'M']), m2: S('mass', 'mass2', ['m₂', 'm']), r: S('length', 'radius', ['d']) }, {
    name: T('Newton’s law of gravitation', 'Nyutonning butun olam tortishish qonuni'), about: T('Every two masses attract with a force that falls with the square of the distance between their centres.', 'Har qanday ikki massa ular markazlari orasidagi masofa kvadratiga teskari proporsional kuch bilan tortishadi.'),
    topic: 'gravity', defaults: { G: CONST.G }, alt: ['F = GMm / r²', 'F = Gm1m2 / r^2'], words: /law of gravitation|universal gravitation|butun olam tortishish/i,
  }),
  prod('field-strength', 'g = GM / r²', 'g', 1, { G: 1, M: 1, r: -2 }, { g: S('acceleration', 'g'), G: S('none', 'grav-constant'), M: S('mass', 'big-mass'), r: S('length', 'radius') }, {
    name: T('Gravitational field strength', 'Tortishish maydoni kuchlanganligi'), about: T('The field strength at distance r from the centre of a mass M.', 'M massa markazidan r masofadagi maydon kuchlanganligi.'),
    topic: 'gravity', defaults: { G: CONST.G },
  }),
  prod('orbital-speed', 'v = √(GM / r)', 'v', 1, { G: 0.5, M: 0.5, r: -0.5 }, { v: S('speed', 'speed'), G: S('none', 'grav-constant'), M: S('mass', 'big-mass'), r: S('length', 'radius') }, {
    name: T('Orbital speed', 'Orbital tezlik'), about: T('The speed of a circular orbit of radius r around a mass M; gravity provides the centripetal force.', 'M massa atrofida r radiusli aylana orbitadagi tezlik; markazga intilma kuchni tortishish beradi.'),
    topic: 'gravity', defaults: { G: CONST.G },
  }),
  prod('pendulum', 'T = 2π√(L / g)', 'T', 2 * Math.PI, { L: 0.5, g: -0.5 }, { T: S('time', 'period'), L: S('length', 'pendulum-length', ['l']), g: S('acceleration', 'g') }, {
    name: T('Period of a simple pendulum', 'Matematik mayatnik davri'), about: T('For small swings the period depends only on the length and on g, not on the mass.', 'Kichik tebranishlarda davr massaga emas, faqat uzunlik va g ga bogʻliq.'),
    topic: 'oscillations', defaults: { g: CONST.g }, words: /pendulum|mayatnik/i,
  }),
  prod('spring-period', 'T = 2π√(m / k)', 'T', 2 * Math.PI, { m: 0.5, k: -0.5 }, { T: S('time', 'period'), m: S('mass', 'mass'), k: S('stiffness', 'spring-constant') }, {
    name: T('Period of a mass on a spring', 'Prujinadagi yukning tebranish davri'), about: T('A heavier mass or a softer spring oscillates more slowly.', 'Ogʻirroq yuk yoki yumshoqroq prujina sekinroq tebranadi.'),
    topic: 'oscillations',
  }),
  // ───── waves and light ─────
  prod('wave', 'v = fλ', 'v', 1, { f: 1, λ: 1 }, { v: S('speed', 'wave-speed', ['c']), f: S('frequency', 'frequency'), λ: S('length', 'wavelength', ['lambda', 'l']) }, {
    name: T('The wave equation', 'Toʻlqin tenglamasi'), about: T('Wave speed equals frequency times wavelength, for every kind of wave.', 'Har qanday toʻlqin uchun tezlik chastota va toʻlqin uzunligi koʻpaytmasiga teng.'),
    topic: 'waves', method: T('multiply the frequency by the wavelength', 'chastotani toʻlqin uzunligiga koʻpaytiring'), alt: ['c = fλ', 'v = f lambda'], words: /wave equation|toʻlqin tenglamasi/i,
  }),
  prod('period-freq', 'f = 1 / T', 'f', 1, { T: -1 }, { f: S('frequency', 'frequency'), T: S('time', 'period') }, {
    name: T('Frequency and period', 'Chastota va davr'), about: T('The frequency is the number of cycles per second, the reciprocal of the period.', 'Chastota — sekunddagi tebranishlar soni, davrning teskari qiymati.'),
    topic: 'waves', alt: ['T = 1 / f'],
  }),
  {
    id: 'snell', form: 'n₁ sin θ₁ = n₂ sin θ₂', main: 'θ2', topic: 'light', alt: ['n1 sin θ1 = n2 sin θ2', 'n1sin(θ1) = n2sin(θ2)'],
    name: T('Snell’s law', 'Snellius qonuni'), about: T('Light bends towards the normal when it slows down entering a denser material.', 'Yorugʻlik zichroq muhitga kirib sekinlashganda normal tomonga sinadi.'),
    syms: { n1: S('none', 'n1', ['n₁']), θ1: S('angle', 'angle1', ['θ₁', 'i', 'theta1']), n2: S('none', 'n2', ['n₂', 'n']), θ2: S('angle', 'angle2', ['θ₂', 'r', 'theta2']) },
    solve: {
      θ2: (x) => Math.asin((x.n1 * Math.sin(x.θ1 * deg)) / x.n2) / deg,
      θ1: (x) => Math.asin((x.n2 * Math.sin(x.θ2 * deg)) / x.n1) / deg,
      n1: (x) => (x.n2 * Math.sin(x.θ2 * deg)) / Math.sin(x.θ1 * deg),
      n2: (x) => (x.n1 * Math.sin(x.θ1 * deg)) / Math.sin(x.θ2 * deg),
    },
    forms: { θ2: 'θ₂ = sin⁻¹(n₁ · sin θ₁ / n₂)', θ1: 'θ₁ = sin⁻¹(n₂ · sin θ₂ / n₁)', n1: 'n₁ = n₂ · sin θ₂ / sin θ₁', n2: 'n₂ = n₁ · sin θ₁ / sin θ₂' },
    words: /snell|snellius/i,
  },
  prod('refractive', 'n = c / v', 'n', 1, { c: 1, v: -1 }, { n: S('none', 'refractive-index'), c: S('speed', 'light-speed'), v: S('speed', 'speed-in-material') }, {
    name: T('Refractive index', 'Sindirish koʻrsatkichi'), about: T('How many times slower light travels in a material than in a vacuum.', 'Muhitda yorugʻlik vakuumdagidan necha marta sekin tarqalishini koʻrsatadi.'),
    topic: 'light', defaults: { c: CONST.c },
  }),
  prod('photon', 'E = hf', 'E', 1, { h: 1, f: 1 }, { E: S('energy', 'photon-energy'), h: S('none', 'planck'), f: S('frequency', 'frequency') }, {
    name: T('Photon energy', 'Foton energiyasi'), about: T('Light comes in packets (photons) whose energy is proportional to the frequency.', 'Yorugʻlik energiyasi chastotaga proporsional boʻlgan ulushlar (fotonlar) bilan keladi.'),
    topic: 'quantum', defaults: { h: CONST.h }, words: /photon|foton/i,
  }),
  prod('de-broglie', 'λ = h / (mv)', 'λ', 1, { h: 1, m: -1, v: -1 }, { λ: S('length', 'wavelength', ['lambda']), h: S('none', 'planck'), m: S('mass', 'mass'), v: S('speed', 'speed') }, {
    name: T('de Broglie wavelength', 'de Broyl toʻlqin uzunligi'), about: T('Every moving particle has a wavelength; the more momentum, the shorter it is.', 'Har bir harakatlanayotgan zarraning toʻlqin uzunligi bor; impuls qanchalik katta boʻlsa, u shunchalik qisqa.'),
    topic: 'quantum', defaults: { h: CONST.h }, alt: ['λ = h / p'], words: /de broglie|de broyl/i,
  }),
  prod('mass-energy', 'E = mc²', 'E', 1, { m: 1, c: 2 }, { E: S('energy', 'rest-energy'), m: S('mass', 'mass', ['Δm']), c: S('speed', 'light-speed') }, {
    name: T('Mass–energy equivalence', 'Massa va energiyaning ekvivalentligi'), about: T('Mass is a form of energy; a tiny mass is equivalent to a huge energy because c² is so large.', 'Massa energiyaning bir koʻrinishi; c² juda katta boʻlgani uchun kichik massa ulkan energiyaga teng.'),
    topic: 'nuclear', defaults: { c: CONST.c }, alt: ['E = mc^2', 'ΔE = Δmc²'], words: /mass.energy|einstein/i,
  }),
  // ───── electricity ─────
  prod('ohm', 'V = IR', 'V', 1, { I: 1, R: 1 }, { V: S('voltage', 'voltage', ['U']), I: S('current', 'current'), R: S('resistance', 'resistance') }, {
    name: T('Ohm’s law', 'Om qonuni'), about: T('For an ohmic conductor at constant temperature, the current is proportional to the voltage.', 'Oʻzgarmas haroratdagi om oʻtkazgichida tok kuchlanishga proporsional.'),
    topic: 'circuits', method: T('multiply the current by the resistance', 'tok kuchini qarshilikka koʻpaytiring'), alt: ['U = IR', 'I = V / R', 'R = V / I'], words: /ohm['’]?s law|om qonun/i,
  }),
  prod('power-elec', 'P = VI', 'P', 1, { V: 1, I: 1 }, { P: S('power', 'power'), V: S('voltage', 'voltage', ['U']), I: S('current', 'current') }, {
    name: T('Electrical power', 'Elektr quvvati'), about: T('Power is the voltage times the current: joules per coulomb times coulombs per second.', 'Quvvat — kuchlanish va tok koʻpaytmasi: kulonga joul karra sekundga kulon.'),
    topic: 'circuits', method: T('multiply the voltage by the current', 'kuchlanishni tok kuchiga koʻpaytiring'), alt: ['P = IV', 'P = UI'],
  }),
  prod('power-i2r', 'P = I²R', 'P', 1, { I: 2, R: 1 }, { P: S('power', 'power'), I: S('current', 'current'), R: S('resistance', 'resistance') }, {
    name: T('Power in a resistor (current)', 'Rezistordagi quvvat (tok orqali)'), about: T('The heating power in a resistor grows with the square of the current.', 'Rezistordagi issiqlik quvvati tok kvadratiga proporsional oʻsadi.'),
    topic: 'circuits', alt: ['P = I^2R', 'P = I^2 R'],
  }),
  prod('power-v2r', 'P = V² / R', 'P', 1, { V: 2, R: -1 }, { P: S('power', 'power'), V: S('voltage', 'voltage', ['U']), R: S('resistance', 'resistance') }, {
    name: T('Power in a resistor (voltage)', 'Rezistordagi quvvat (kuchlanish orqali)'), about: T('For a fixed voltage, a smaller resistance draws more power.', 'Oʻzgarmas kuchlanishda kichikroq qarshilik koʻproq quvvat oladi.'),
    topic: 'circuits', alt: ['P = V^2 / R'],
  }),
  prod('charge', 'Q = It', 'Q', 1, { I: 1, t: 1 }, { Q: S('charge', 'charge', ['q']), I: S('current', 'current'), t: S('time', 'time') }, {
    name: T('Charge and current', 'Zaryad va tok'), about: T('Current is the rate of flow of charge, so the charge passed is current times time.', 'Tok — zaryad oqish tezligi, shuning uchun oʻtgan zaryad tok va vaqt koʻpaytmasiga teng.'),
    topic: 'circuits', alt: ['I = Q / t', 'q = It'],
  }),
  prod('energy-qv', 'E = QV', 'E', 1, { Q: 1, V: 1 }, { E: S('energy', 'energy', ['W']), Q: S('charge', 'charge', ['q']), V: S('voltage', 'voltage', ['U']) }, {
    name: T('Energy transferred by charge', 'Zaryad uzatgan energiya'), about: T('Each coulomb moving through a potential difference V transfers V joules.', 'V potensiallar farqidan oʻtgan har bir kulon V joul uzatadi.'),
    topic: 'circuits', alt: ['W = QV', 'W = qV'],
  }),
  prod('resistivity', 'R = ρL / A', 'R', 1, { ρ: 1, L: 1, A: -1 }, { R: S('resistance', 'resistance'), ρ: S('resistivity', 'resistivity', ['rho']), L: S('length', 'wire-length', ['l']), A: S('area', 'wire-area') }, {
    name: T('Resistivity', 'Solishtirma qarshilik'), about: T('A longer wire has more resistance and a thicker wire has less; ρ depends on the material.', 'Uzunroq simning qarshiligi katta, yoʻgʻonrogʻiniki kichik; ρ materialga bogʻliq.'),
    topic: 'circuits',
  }),
  prod('capacitance', 'Q = CV', 'Q', 1, { C: 1, V: 1 }, { Q: S('charge', 'charge', ['q']), C: S('capacitance', 'capacitance'), V: S('voltage', 'voltage', ['U']) }, {
    name: T('Capacitance', 'Sigʻim'), about: T('A capacitor stores charge in proportion to the voltage across it; C is the charge per volt.', 'Kondensator unga berilgan kuchlanishga proporsional zaryad saqlaydi; C — bir voltga toʻgʻri keladigan zaryad.'),
    topic: 'capacitors', alt: ['C = Q / V'],
  }),
  prod('cap-energy', 'E = ½CV²', 'E', 0.5, { C: 1, V: 2 }, { E: S('energy', 'energy', ['W']), C: S('capacitance', 'capacitance'), V: S('voltage', 'voltage', ['U']) }, {
    name: T('Energy stored in a capacitor', 'Kondensatordagi energiya'), about: T('The energy stored grows with the square of the voltage.', 'Saqlangan energiya kuchlanish kvadratiga proporsional oʻsadi.'),
    topic: 'capacitors', alt: ['W = ½CV²', 'E = 1/2CV^2'],
  }),
  prod('time-constant', 'τ = RC', 'τ', 1, { R: 1, C: 1 }, { τ: S('time', 'time-constant', ['tau', 'T']), R: S('resistance', 'resistance'), C: S('capacitance', 'capacitance') }, {
    name: T('Time constant', 'Vaqt doimiysi'), about: T('After one time constant a discharging capacitor’s voltage has fallen to about 37 %.', 'Bitta vaqt doimiysidan keyin razryadlanayotgan kondensator kuchlanishi taxminan 37 % gacha tushadi.'),
    topic: 'capacitors', alt: ['tau = RC'],
  }),
  prod('coulomb', 'F = kq₁q₂ / r²', 'F', 1, { k: 1, q1: 1, q2: 1, r: -2 }, { F: S('force', 'force'), k: S('none', 'coulomb-constant'), q1: S('charge', 'charge1', ['q₁', 'Q1', 'Q']), q2: S('charge', 'charge2', ['q₂', 'Q2', 'q']), r: S('length', 'radius', ['d']) }, {
    name: T('Coulomb’s law', 'Kulon qonuni'), about: T('Two point charges push or pull with a force that falls with the square of the distance.', 'Ikki nuqtaviy zaryad masofa kvadratiga teskari proporsional kuch bilan itarishadi yoki tortishadi.'),
    topic: 'electrostatics', defaults: { k: CONST.k }, alt: ['F = kq1q2 / r^2', 'F = kQq / r²'], words: /coulomb['’]?s law|kulon qonun/i,
  }),
  prod('e-field', 'E = V / d', 'E', 1, { V: 1, d: -1 }, { E: S('efield', 'e-field'), V: S('voltage', 'voltage', ['U']), d: S('length', 'plate-gap') }, {
    name: T('Uniform electric field', 'Bir jinsli elektr maydon'), about: T('Between parallel plates the field strength is the voltage divided by the gap.', 'Parallel plastinkalar orasida maydon kuchlanganligi kuchlanishning masofaga nisbatiga teng.'),
    topic: 'electrostatics',
  }),
  prod('wire-force', 'F = BIL', 'F', 1, { B: 1, I: 1, L: 1 }, { F: S('force', 'force'), B: S('bfield', 'b-field'), I: S('current', 'current'), L: S('length', 'wire-length', ['l']) }, {
    name: T('Force on a current-carrying wire', 'Tokli simga taʼsir qiluvchi kuch'), about: T('A wire carrying current at right angles to a magnetic field feels a force (Fleming’s left-hand rule).', 'Magnit maydonga perpendikulyar tokli sim kuch sezadi (Flemingning chap qoʻl qoidasi).'),
    topic: 'magnetism', alt: ['F = BIl'],
  }),
  prod('charge-force', 'F = Bqv', 'F', 1, { B: 1, q: 1, v: 1 }, { F: S('force', 'force'), B: S('bfield', 'b-field'), q: S('charge', 'charge', ['Q', 'e']), v: S('speed', 'speed') }, {
    name: T('Force on a moving charge', 'Harakatlanayotgan zaryadga kuch'), about: T('A charge moving across a magnetic field feels a force at right angles to its velocity.', 'Magnit maydonni kesib harakatlanayotgan zaryad tezligiga perpendikulyar kuch sezadi.'),
    topic: 'magnetism', alt: ['F = qvB', 'F = BQv'],
  }),
  prod('transformer', 'Vs = Vp · Ns / Np', 'Vs', 1, { Vp: 1, Ns: 1, Np: -1 }, { Vs: S('voltage', 'v-secondary', ['Us']), Vp: S('voltage', 'v-primary', ['Up']), Ns: S('none', 'n-secondary'), Np: S('none', 'n-primary') }, {
    name: T('The transformer equation', 'Transformator tenglamasi'), about: T('The voltages are in the same ratio as the numbers of turns on the coils.', 'Kuchlanishlar nisbati chulgʻamlardagi oʻramlar soni nisbatiga teng.'),
    topic: 'induction', alt: ['Vs / Vp = Ns / Np', 'Vp / Vs = Np / Ns'], words: /transformer|transformator/i,
  }),
  // ───── heat and gases ─────
  prod('shc', 'Q = mcΔT', 'Q', 1, { m: 1, c: 1, ΔT: 1 }, { Q: S('energy', 'heat', ['E']), m: S('mass', 'mass'), c: S('shc', 'shc'), ΔT: S('temperature', 'temp-change', ['dT', 'Δθ', 'T']) }, {
    name: T('Specific heat capacity', 'Solishtirma issiqlik sigʻimi'), about: T('The heat needed to change the temperature of a mass m by ΔT.', 'm massaning haroratini ΔT ga oʻzgartirish uchun kerak boʻlgan issiqlik.'),
    topic: 'thermal', alt: ['E = mcΔT', 'Q = mcdT', 'Q = mc∆T'],
  }),
  prod('latent', 'Q = mL', 'Q', 1, { m: 1, L: 1 }, { Q: S('energy', 'heat', ['E']), m: S('mass', 'mass'), L: S('latent', 'latent', ['l']) }, {
    name: T('Latent heat', 'Yashirin issiqlik'), about: T('The heat needed to melt or boil a mass m without changing its temperature.', 'm massani haroratini oʻzgartirmasdan eritish yoki qaynatish uchun kerak boʻlgan issiqlik.'),
    topic: 'thermal', alt: ['E = mL'], words: /latent|yashirin issiqlik/i,
  }),
  prod('ideal-gas', 'p = nRT / V', 'p', 1, { n: 1, R: 1, T: 1, V: -1 }, { p: S('pressure', 'pressure', ['P']), n: S('amount', 'amount'), R: S('none', 'gas-constant'), T: S('temperature', 'temperature', [], true), V: S('volume', 'volume') }, {
    name: T('The ideal gas equation', 'Ideal gaz tenglamasi'), about: T('pV = nRT links pressure, volume, amount and absolute temperature of a gas.', 'pV = nRT gazning bosimi, hajmi, miqdori va absolyut haroratini bogʻlaydi.'),
    topic: 'gases', defaults: { R: CONST.R }, alt: ['pV = nRT', 'PV = nRT'], words: /ideal gas|ideal gaz/i,
  }),
  prod('boyle', 'p₂ = p₁V₁ / V₂', 'p2', 1, { p1: 1, V1: 1, V2: -1 }, { p2: S('pressure', 'p2', ['p₂', 'P2']), p1: S('pressure', 'p1', ['p₁', 'P1']), V1: S('volume', 'v1', ['V₁']), V2: S('volume', 'v2', ['V₂']) }, {
    name: T('Boyle’s law', 'Boyl qonuni'), about: T('At constant temperature the pressure of a gas is inversely proportional to its volume.', 'Oʻzgarmas haroratda gaz bosimi hajmiga teskari proporsional.'),
    topic: 'gases', alt: ['p1V1 = p2V2', 'p₁V₁ = p₂V₂'], words: /boyle|boyl/i,
  }),
  prod('gas-work', 'W = pΔV', 'W', 1, { p: 1, ΔV: 1 }, { W: S('energy', 'work', ['E']), p: S('pressure', 'pressure', ['P']), ΔV: S('volume', 'volume-change', ['dV']) }, {
    name: T('Work done by a gas', 'Gaz bajargan ish'), about: T('A gas expanding at constant pressure does work p times its change in volume.', 'Oʻzgarmas bosimda kengayayotgan gaz p va hajm oʻzgarishi koʻpaytmasiga teng ish bajaradi.'),
    topic: 'gases', alt: ['W = pdV'],
  }),
  {
    id: 'half-life', form: 'N = N₀ (½)^(t / T½)', main: 'N', topic: 'nuclear', alt: ['N = N0 (1/2)^(t/T)'],
    name: T('Radioactive decay and half-life', 'Radioaktiv yemirilish va yarim yemirilish davri'),
    about: T('Every half-life, half of the radioactive nuclei that are left decay.', 'Har bir yarim yemirilish davrida qolgan radioaktiv yadrolarning yarmi yemiriladi.'),
    syms: { N: S('none', 'remaining', ['A', 'm']), N0: S('none', 'initial-amount', ['N₀', 'A0', 'A₀', 'm0', 'm₀']), t: S('time', 'time'), Th: S('time', 'half-life', ['T½', 'T1/2', 'T', 't½']) },
    solve: { N: (x) => x.N0 * 0.5 ** (x.t / x.Th), N0: (x) => x.N / 0.5 ** (x.t / x.Th), t: (x) => x.Th * Math.log2(x.N0 / x.N), Th: (x) => x.t / Math.log2(x.N0 / x.N) },
    forms: { N: 'N = N₀ × (½)^(t / T½)', N0: 'N₀ = N / (½)^(t / T½)', t: 't = T½ × log₂(N₀ / N)', Th: 'T½ = t / log₂(N₀ / N)' },
    words: /half.life|yarim yemirilish/i,
  },
];

/** Words that name the quantity a student wants, in both languages; the most specific first. */
export const TARGET_WORDS: [RegExp, string[]][] = [
  [/spring constant|stiffness|prujina bikrligi|bikrlik\w*/i, ['spring-constant']],
  [/kinetic energy|kinetik energiya\w*/i, ['kinetic-energy']],
  [/elastic (potential )?energy|elastik/i, ['elastic-energy']],
  [/potential energy|potensial energiya\w*|\bgpe\b/i, ['potential-energy']],
  [/photon energy|foton energiya\w*/i, ['photon-energy']],
  [/change in momentum|impuls oʻzgarish\w*/i, ['momentum-change']],
  [/half.life|yarim yemirilish davri\w*/i, ['half-life']],
  [/time constant|vaqt doimiy\w*/i, ['time-constant']],
  [/specific heat|solishtirma issiqlik/i, ['shc']],
  [/latent heat|yashirin issiqlik/i, ['latent']],
  [/refractive index|sindirish koʻrsatkich\w*/i, ['refractive-index', 'n1', 'n2']],
  [/angle of refraction|sinish burchag\w*/i, ['angle2']],
  [/angle of incidence|tushish burchag\w*/i, ['angle1']],
  [/field strength|kuchlanganlig\w*/i, ['g', 'e-field']],
  [/secondary voltage|ikkilamchi kuchlanish\w*/i, ['v-secondary']],
  [/kuchlanish\w*|voltage|potential difference|p\.d\.|\bemf\b/i, ['voltage', 'v-secondary']],
  [/kuch momenti|\bmoment\b|torque/i, ['moment']],
  [/\bweight\b|ogʻirlig\w*/i, ['weight']],
  [/extension|stretch|choʻzilish\w*/i, ['extension']],
  [/momentum|impuls\w*/i, ['momentum']],
  [/acceleration|tezlanish\w*/i, ['acceleration']],
  [/pressure|bosim\w*/i, ['pressure', 'p2']],
  [/density|zichlig\w*|zichlik/i, ['density']],
  [/volume|hajm\w*/i, ['volume', 'v2']],
  [/wavelength|toʻlqin uzunlig\w*/i, ['wavelength']],
  [/frequency|chastota\w*/i, ['frequency']],
  [/period|davr\w*/i, ['period', 'half-life']],
  [/capacitance|sigʻim\w*/i, ['capacitance']],
  [/resistance|qarshilig\w*|qarshilik/i, ['resistance']],
  [/current|\btok\b|tok kuchi\w*/i, ['current']],
  [/charge|zaryad\w*/i, ['charge', 'charge1', 'charge2']],
  [/\bheat\b|issiqlik\w*/i, ['heat']],
  [/\bpower\b|quvvat\w*/i, ['power']],
  [/\bwork\b|\bish\b|ishni/i, ['work']],
  [/energy|energiya\w*/i, ['energy', 'kinetic-energy', 'potential-energy', 'elastic-energy', 'heat', 'photon-energy', 'rest-energy', 'work']],
  [/\bforce\b|\bkuch\b|kuchni|kuchi\b/i, ['force', 'weight']],
  [/how fast|speed|velocity|tezlig\w*|tezlik/i, ['speed', 'final-speed', 'wave-speed', 'initial-speed']],
  [/how high|height|balandlig\w*|balandlik/i, ['height', 'displacement']],
  [/how deep|depth|chuqurlig\w*/i, ['depth']],
  [/how far|distance|masofa\w*|displacement|koʻchish\w*/i, ['distance', 'displacement']],
  [/how long|\btime\b|vaqt\w*/i, ['time', 'period']],
  [/\bmass\b|massa\w*/i, ['mass', 'big-mass']],
  [/radius|radiusi/i, ['radius']],
  [/temperature|harorat\w*/i, ['temperature', 'temp-change']],
  [/\bangle\b|burchag\w*/i, ['angle2', 'angle1']],
  [/\barea\b|yuza\w*/i, ['area', 'wire-area']],
  [/remaining|left|qolgan/i, ['remaining']],
];
