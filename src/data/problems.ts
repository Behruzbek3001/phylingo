/**
 * Problem Solver templates. Each template generates a fresh numerical variant every time,
 * together with everything the guided mode needs: knowns, unknown, formula, rearrangement,
 * substitution, answer, unit and a reasonableness check.
 */
import { T, tr } from '../i18n/lang';

export interface Quantity {
  sym: string;
  label: string;
  value?: number;
  unit: string;
}

export interface Problem {
  text: string;
  knowns: Quantity[];
  unknown: Quantity;
  /** Quantities that are NOT given — distractors for the "identify the knowns" step. */
  notGiven: Quantity[];
  /** First option is correct. */
  formulaOptions: string[];
  /** The formula solved for the unknown. Omitted when the formula already is. First option is correct. */
  rearrangeOptions?: string[];
  substitution: string;
  answer: number;
  /** First option is correct. */
  unitOptions: string[];
  check: string;
}

export interface ProblemTemplate {
  id: string;
  title: string;
  topic: string;
  difficulty: 1 | 2 | 3;
  lessonId: string;
  generate: (rand: () => number) => Problem;
}

const pick = <T,>(r: () => number, xs: T[]): T => xs[Math.floor(r() * xs.length)];
const round = (v: number, d = 2) => +v.toFixed(d);
const g = 9.8;

export const PROBLEM_TEMPLATES: ProblemTemplate[] = [
  {
    id: 'kin-v',
    title: 'Final velocity',
    topic: 'Kinematics',
    difficulty: 1,
    lessonId: 'm-acceleration',
    generate: (r) => {
      const u = pick(r, [0, 0, 2, 4, 5]);
      const a = pick(r, [1.5, 2, 2.5, 3, 4]);
      const t = pick(r, [3, 4, 5, 6, 8]);
      return {
        text: T`A car ${u === 0 ? T`starts from rest` : T`is travelling at ${u} m/s`} and accelerates at ${a} m/s² for ${t} s. Find its final velocity.`,
        knowns: [{ sym: 'u', label: 'initial velocity', value: u, unit: 'm/s' }, { sym: 'a', label: 'acceleration', value: a, unit: 'm/s²' }, { sym: 't', label: 'time', value: t, unit: 's' }],
        unknown: { sym: 'v', label: 'final velocity', unit: 'm/s' },
        notGiven: [{ sym: 's', label: 'displacement', unit: 'm' }, { sym: 'm', label: 'mass', unit: 'kg' }],
        formulaOptions: ['v = u + a·t', 's = u·t + ½·a·t²', 'v² = u² + 2·a·s', 'F = m·a'],
        substitution: `v = ${u} + ${a} × ${t}`,
        answer: u + a * t,
        unitOptions: ['m/s', 'm/s²', 'm', 'N'],
        check: T`The speed rises by ${a} m/s each second for ${t} s — a gain of ${round(a * t)} m/s — so the answer must be larger than ${u} m/s.`,
      };
    },
  },
  {
    id: 'kin-s',
    title: 'Distance while accelerating',
    topic: 'Kinematics',
    difficulty: 2,
    lessonId: 'm-acceleration',
    generate: (r) => {
      const u = pick(r, [0, 0, 3, 5]);
      const a = pick(r, [2, 3, 4]);
      const t = pick(r, [2, 3, 4, 5]);
      return {
        text: T`A cyclist ${u === 0 ? T`starting from rest` : T`moving at ${u} m/s`} accelerates at ${a} m/s² for ${t} s. How far does the cyclist travel in that time?`,
        knowns: [{ sym: 'u', label: 'initial velocity', value: u, unit: 'm/s' }, { sym: 'a', label: 'acceleration', value: a, unit: 'm/s²' }, { sym: 't', label: 'time', value: t, unit: 's' }],
        unknown: { sym: 's', label: 'displacement', unit: 'm' },
        notGiven: [{ sym: 'v', label: 'final velocity', unit: 'm/s' }, { sym: 'F', label: 'force', unit: 'N' }],
        formulaOptions: ['s = u·t + ½·a·t²', 'v = u + a·t', 's = v·t', 'v² = u² + 2·a·s'],
        substitution: `s = ${u} × ${t} + ½ × ${a} × ${t}²`,
        answer: u * t + 0.5 * a * t * t,
        unitOptions: ['m', 'm/s', 'm/s²', 's'],
        check: T`Square the time before multiplying. The average speed is between ${u} and ${u + a * t} m/s, so the distance is between ${u * t} and ${(u + a * t) * t} m.`,
      };
    },
  },
  {
    id: 'kin-v2',
    title: 'Speed without time',
    topic: 'Kinematics',
    difficulty: 3,
    lessonId: 'm-acceleration',
    generate: (r) => {
      const [u, a, s] = pick(r, [[0, 2, 25], [3, 2, 4], [5, 3, 4], [0, 4, 8], [6, 2, 16], [0, 1.5, 12]]);
      return {
        text: T`A sledge ${u === 0 ? T`starting from rest` : T`moving at ${u} m/s`} accelerates at ${a} m/s² down a slope ${s} m long. How fast is it moving at the bottom?`,
        knowns: [{ sym: 'u', label: 'initial velocity', value: u, unit: 'm/s' }, { sym: 'a', label: 'acceleration', value: a, unit: 'm/s²' }, { sym: 's', label: 'displacement', value: s, unit: 'm' }],
        unknown: { sym: 'v', label: 'final velocity', unit: 'm/s' },
        notGiven: [{ sym: 't', label: 'time', unit: 's' }, { sym: 'm', label: 'mass', unit: 'kg' }],
        formulaOptions: ['v² = u² + 2·a·s', 'v = u + a·t', 's = u·t + ½·a·t²', 'v = s / t'],
        rearrangeOptions: ['v = √(u² + 2·a·s)', 'v = u² + 2·a·s', 'v = √(u + 2·a·s)', 'v = (u² + 2·a·s) / 2'],
        substitution: `v = √(${u}² + 2 × ${a} × ${s})`,
        answer: Math.sqrt(u * u + 2 * a * s),
        unitOptions: ['m/s', 'm²/s²', 'm/s²', 'm'],
        check: T`Time is not given, so the equation without t is the one to use. Do not forget the square root at the end.`,
      };
    },
  },
  {
    id: 'newton-a',
    title: 'Acceleration from a force',
    topic: "Newton's Laws",
    difficulty: 1,
    lessonId: 'm-newton',
    generate: (r) => {
      const m = pick(r, [2, 4, 5, 8, 10, 20]);
      const a = pick(r, [1.5, 2, 2.5, 3, 4]);
      const F = m * a;
      return {
        text: T`A resultant force of ${F} N acts on a trolley of mass ${m} kg. Find its acceleration.`,
        knowns: [{ sym: 'F', label: 'resultant force', value: F, unit: 'N' }, { sym: 'm', label: 'mass', value: m, unit: 'kg' }],
        unknown: { sym: 'a', label: 'acceleration', unit: 'm/s²' },
        notGiven: [{ sym: 'v', label: 'velocity', unit: 'm/s' }, { sym: 't', label: 'time', unit: 's' }],
        formulaOptions: ['F = m·a', 'p = m·v', 'W = m·g', 'v = u + a·t'],
        rearrangeOptions: ['a = F / m', 'a = F · m', 'a = m / F', 'a = F − m'],
        substitution: `a = ${F} / ${m}`,
        answer: a,
        unitOptions: ['m/s²', 'm/s', 'N', 'kg'],
        check: T`One newton accelerates one kilogram at 1 m/s². A larger mass gives a smaller acceleration for the same force.`,
      };
    },
  },
  {
    id: 'newton-net',
    title: 'Acceleration with friction',
    topic: "Newton's Laws",
    difficulty: 2,
    lessonId: 'm-friction',
    generate: (r) => {
      const m = pick(r, [5, 10, 20, 25]);
      const f = pick(r, [10, 20, 30]);
      const a = pick(r, [1, 2, 3]);
      const push = f + m * a;
      return {
        text: T`A ${m} kg box is pushed along the floor with a force of ${push} N. A friction force of ${f} N acts against the motion. Find the acceleration of the box.`,
        knowns: [{ sym: 'F_push', label: 'applied force', value: push, unit: 'N' }, { sym: 'f', label: 'friction force', value: f, unit: 'N' }, { sym: 'm', label: 'mass', value: m, unit: 'kg' }],
        unknown: { sym: 'a', label: 'acceleration', unit: 'm/s²' },
        notGiven: [{ sym: 'μ', label: 'coefficient of friction', unit: '' }, { sym: 't', label: 'time', unit: 's' }],
        formulaOptions: ['F_net = m·a,  with F_net = F_push − f', 'F_push = m·a', 'f = m·a', 'F_net = F_push + f'],
        rearrangeOptions: ['a = (F_push − f) / m', 'a = F_push / m', 'a = (F_push + f) / m', 'a = m / (F_push − f)'],
        substitution: `a = (${push} − ${f}) / ${m}`,
        answer: a,
        unitOptions: ['m/s²', 'N', 'm/s', 'N/kg·s'],
        check: T`Only the resultant force (${push - f} N) accelerates the box. Using the full ${push} N would give ${round(push / m)} m/s² — too large.`,
      };
    },
  },
  {
    id: 'momentum',
    title: 'Carts that stick together',
    topic: 'Momentum',
    difficulty: 2,
    lessonId: 'm-momentum',
    generate: (r) => {
      const [m1, u1, m2] = pick(r, [[2, 3, 1], [3, 4, 1], [4, 5, 6], [1, 6, 2], [5, 2, 5], [6, 3, 3]]);
      return {
        text: T`A ${m1} kg cart moving at ${u1} m/s collides with a stationary ${m2} kg cart. They stick together. Find their velocity just after the collision.`,
        knowns: [{ sym: 'm₁', label: 'mass of moving cart', value: m1, unit: 'kg' }, { sym: 'u₁', label: 'its velocity before', value: u1, unit: 'm/s' }, { sym: 'm₂', label: 'mass of second cart', value: m2, unit: 'kg' }, { sym: 'u₂', label: 'its velocity before', value: 0, unit: 'm/s' }],
        unknown: { sym: 'v', label: 'common velocity after', unit: 'm/s' },
        notGiven: [{ sym: 'F', label: 'force of impact', unit: 'N' }, { sym: 't', label: 'collision time', unit: 's' }],
        formulaOptions: ['m₁u₁ + m₂u₂ = (m₁ + m₂)·v', '½m₁u₁² = ½(m₁ + m₂)·v²', 'F = m·a', 'v = u₁ + u₂'],
        rearrangeOptions: ['v = m₁u₁ / (m₁ + m₂)', 'v = m₁u₁ / m₂', 'v = u₁ · (m₁ + m₂) / m₁', 'v = u₁ / 2'],
        substitution: `v = (${m1} × ${u1}) / (${m1} + ${m2})`,
        answer: (m1 * u1) / (m1 + m2),
        unitOptions: ['m/s', 'kg·m/s', 'N', 'J'],
        check: T`Momentum (${m1 * u1} kg·m/s) is now shared by ${m1 + m2} kg, so the speed must be lower than ${u1} m/s. Kinetic energy is NOT conserved here.`,
      };
    },
  },
  {
    id: 'ke',
    title: 'Kinetic energy',
    topic: 'Work and Energy',
    difficulty: 1,
    lessonId: 'm-energy',
    generate: (r) => {
      const m = pick(r, [0.5, 2, 4, 60, 1000]);
      const v = pick(r, [2, 4, 6, 10, 20]);
      return {
        text: T`Calculate the kinetic energy of a ${m} kg object moving at ${v} m/s.`,
        knowns: [{ sym: 'm', label: 'mass', value: m, unit: 'kg' }, { sym: 'v', label: 'speed', value: v, unit: 'm/s' }],
        unknown: { sym: 'KE', label: 'kinetic energy', unit: 'J' },
        notGiven: [{ sym: 'h', label: 'height', unit: 'm' }, { sym: 't', label: 'time', unit: 's' }],
        formulaOptions: ['KE = ½·m·v²', 'KE = m·v', 'KE = m·g·h', 'KE = ½·m·v'],
        substitution: `KE = ½ × ${m} × ${v}²`,
        answer: 0.5 * m * v * v,
        unitOptions: ['J', 'W', 'N', 'kg·m/s'],
        check: T`Square the speed first, then multiply by half the mass. Doubling the speed quadruples the kinetic energy.`,
      };
    },
  },
  {
    id: 'drop',
    title: 'Speed after a fall',
    topic: 'Work and Energy',
    difficulty: 2,
    lessonId: 'm-energy',
    generate: (r) => {
      const h = pick(r, [1.8, 3.2, 5, 7.2, 10, 20]);
      return {
        text: T`A stone is dropped from a height of ${h} m. Ignoring air resistance, find its speed just before it hits the ground. (g = 9.8 m/s²)`,
        knowns: [{ sym: 'h', label: 'height fallen', value: h, unit: 'm' }, { sym: 'g', label: 'gravitational acceleration', value: g, unit: 'm/s²' }, { sym: 'u', label: 'initial speed', value: 0, unit: 'm/s' }],
        unknown: { sym: 'v', label: 'final speed', unit: 'm/s' },
        notGiven: [{ sym: 'm', label: 'mass', unit: 'kg' }, { sym: 't', label: 'time', unit: 's' }],
        formulaOptions: ['m·g·h = ½·m·v²', 'KE = m·g·h·v', 'v = g·h', 'P = W / t'],
        rearrangeOptions: ['v = √(2·g·h)', 'v = 2·g·h', 'v = √(g·h)', 'v = √(2·g / h)'],
        substitution: `v = √(2 × 9.8 × ${h})`,
        answer: Math.sqrt(2 * g * h),
        unitOptions: ['m/s', 'm/s²', 'J', 'm'],
        check: T`The mass cancels, so it does not matter that it was not given: every object dropped from this height lands at the same speed (without air).`,
      };
    },
  },
  {
    id: 'power',
    title: 'Power of a lift',
    topic: 'Work and Energy',
    difficulty: 2,
    lessonId: 'm-energy',
    generate: (r) => {
      const m = pick(r, [20, 40, 50, 80]);
      const h = pick(r, [5, 10, 12, 15]);
      const t = pick(r, [10, 20, 25]);
      return {
        text: T`A motor lifts a ${m} kg load through ${h} m in ${t} s at a steady speed. Find the useful power output of the motor. (g = 9.8 N/kg)`,
        knowns: [{ sym: 'm', label: 'mass', value: m, unit: 'kg' }, { sym: 'h', label: 'height', value: h, unit: 'm' }, { sym: 't', label: 'time', value: t, unit: 's' }, { sym: 'g', label: 'gravitational field strength', value: g, unit: 'N/kg' }],
        unknown: { sym: 'P', label: 'power', unit: 'W' },
        notGiven: [{ sym: 'v', label: 'final speed', unit: 'm/s' }, { sym: 'I', label: 'current', unit: 'A' }],
        formulaOptions: ['P = m·g·h / t', 'P = m·g·h·t', 'P = ½·m·v² / t', 'P = m·g / t'],
        substitution: `P = (${m} × 9.8 × ${h}) / ${t}`,
        answer: (m * g * h) / t,
        unitOptions: ['W', 'J', 'N', 'J·s'],
        check: T`Work done = ${round(m * g * h)} J. Power is that work divided by the time taken — a watt is a joule per second.`,
      };
    },
  },
  {
    id: 'ohm',
    title: 'Current in a resistor',
    topic: 'Electricity',
    difficulty: 1,
    lessonId: 'e-ohm',
    generate: (r) => {
      const R = pick(r, [4, 6, 12, 24, 48, 120]);
      const I = pick(r, [0.25, 0.5, 1.5, 2]);
      const V = R * I;
      return {
        text: T`A ${V} V supply is connected across a ${R} Ω resistor. Find the current.`,
        knowns: [{ sym: 'V', label: 'voltage', value: V, unit: 'V' }, { sym: 'R', label: 'resistance', value: R, unit: 'Ω' }],
        unknown: { sym: 'I', label: 'current', unit: 'A' },
        notGiven: [{ sym: 'P', label: 'power', unit: 'W' }, { sym: 'Q', label: 'charge', unit: 'C' }],
        formulaOptions: ['V = I·R', 'P = V·I', 'I = Q / t', 'R = ρ·L / A'],
        rearrangeOptions: ['I = V / R', 'I = V · R', 'I = R / V', 'I = V − R'],
        substitution: `I = ${V} / ${R}`,
        answer: I,
        unitOptions: ['A', 'V', 'Ω', 'W'],
        check: T`A larger resistance lets less current through for the same voltage, so dividing by R makes sense.`,
      };
    },
  },
  {
    id: 'epower',
    title: 'Current drawn by an appliance',
    topic: 'Electricity',
    difficulty: 2,
    lessonId: 'e-ohm',
    generate: (r) => {
      const V = 230;
      const I = pick(r, [0.5, 2, 4, 5, 8, 10]);
      const P = V * I;
      return {
        text: T`An appliance rated at ${P} W is plugged into a ${V} V mains supply. What current does it draw?`,
        knowns: [{ sym: 'P', label: 'power', value: P, unit: 'W' }, { sym: 'V', label: 'voltage', value: V, unit: 'V' }],
        unknown: { sym: 'I', label: 'current', unit: 'A' },
        notGiven: [{ sym: 'R', label: 'resistance', unit: 'Ω' }, { sym: 't', label: 'time', unit: 's' }],
        formulaOptions: ['P = V·I', 'V = I·R', 'P = W / t', 'I = Q / t'],
        rearrangeOptions: ['I = P / V', 'I = P · V', 'I = V / P', 'I = P − V'],
        substitution: `I = ${P} / ${V}`,
        answer: I,
        unitOptions: ['A', 'W', 'V', 'Ω'],
        check: T`This is how fuse ratings are chosen: the fuse must be rated a little above ${I} A.`,
      };
    },
  },
  {
    id: 'wave',
    title: 'Wavelength of a wave',
    topic: 'Waves',
    difficulty: 1,
    lessonId: 'w-frequency',
    generate: (r) => {
      const [v, f] = pick(r, [[340, 170], [340, 85], [340, 680], [1500, 500], [1500, 250], [12, 4], [6, 1.5]]);
      return {
        text: T`A wave travels at ${v} m/s with a frequency of ${f} Hz. Find its wavelength.`,
        knowns: [{ sym: 'v', label: 'wave speed', value: v, unit: 'm/s' }, { sym: 'f', label: 'frequency', value: f, unit: 'Hz' }],
        unknown: { sym: 'λ', label: 'wavelength', unit: 'm' },
        notGiven: [{ sym: 'A', label: 'amplitude', unit: 'm' }, { sym: 'T', label: 'period', unit: 's' }],
        formulaOptions: ['v = f·λ', 'f = 1 / T', 'v = d / t', 'E = h·f'],
        rearrangeOptions: ['λ = v / f', 'λ = v · f', 'λ = f / v', 'λ = v − f'],
        substitution: `λ = ${v} / ${f}`,
        answer: v / f,
        unitOptions: ['m', 'Hz', 'm/s', 's'],
        check: T`Check the units: (m/s) ÷ (1/s) = m. A higher frequency at the same speed gives a shorter wavelength.`,
      };
    },
  },
  {
    id: 'density',
    title: 'Mass from density',
    topic: 'Measurement',
    difficulty: 1,
    lessonId: 'f-quantities',
    generate: (r) => {
      const [name, rho] = pick(r, [['aluminium', 2700], ['water', 1000], ['steel', 7800], ['oak', 700]] as [string, number][]);
      const V = pick(r, [0.002, 0.01, 0.05, 0.2]);
      return {
        text: T`A block of ${tr(name)} (density ${rho} kg/m³) has a volume of ${V} m³. Find its mass.`,
        knowns: [{ sym: 'ρ', label: 'density', value: rho, unit: 'kg/m³' }, { sym: 'V', label: 'volume', value: V, unit: 'm³' }],
        unknown: { sym: 'm', label: 'mass', unit: 'kg' },
        notGiven: [{ sym: 'W', label: 'weight', unit: 'N' }, { sym: 'A', label: 'area', unit: 'm²' }],
        formulaOptions: ['ρ = m / V', 'p = F / A', 'W = m·g', 'ρ = V / m'],
        rearrangeOptions: ['m = ρ · V', 'm = ρ / V', 'm = V / ρ', 'm = ρ + V'],
        substitution: `m = ${rho} × ${V}`,
        answer: rho * V,
        unitOptions: ['kg', 'kg/m³', 'm³', 'N'],
        check: T`Units: (kg/m³) × m³ = kg. A cubic metre of this material would have a mass equal to the density number.`,
      };
    },
  },
  {
    id: 'moments',
    title: 'Balancing a seesaw',
    topic: 'Statics',
    difficulty: 2,
    lessonId: 's-moments',
    generate: (r) => {
      const [m1, d1, m2] = pick(r, [[30, 2, 40], [20, 3, 30], [45, 1.2, 30], [25, 2.4, 40], [50, 1.5, 30]]);
      return {
        text: T`A ${m1} kg child sits ${d1} m from the pivot of a seesaw. How far from the pivot, on the other side, must a ${m2} kg child sit to balance it?`,
        knowns: [{ sym: 'm₁', label: 'mass of first child', value: m1, unit: 'kg' }, { sym: 'd₁', label: 'distance of first child', value: d1, unit: 'm' }, { sym: 'm₂', label: 'mass of second child', value: m2, unit: 'kg' }],
        unknown: { sym: 'd₂', label: 'distance of second child', unit: 'm' },
        notGiven: [{ sym: 'L', label: 'length of the seesaw', unit: 'm' }, { sym: 'a', label: 'acceleration', unit: 'm/s²' }],
        formulaOptions: ['m₁·g·d₁ = m₂·g·d₂', 'm₁ + d₁ = m₂ + d₂', 'm₁·d₂ = m₂·d₁', 'F = m·a'],
        rearrangeOptions: ['d₂ = m₁·d₁ / m₂', 'd₂ = m₂·d₁ / m₁', 'd₂ = m₁·m₂ / d₁', 'd₂ = d₁'],
        substitution: `d₂ = (${m1} × ${d1}) / ${m2}`,
        answer: (m1 * d1) / m2,
        unitOptions: ['m', 'N·m', 'kg', 'N'],
        check: m2 > m1 ? T`g cancels from both sides. The heavier child must sit closer to the pivot.` : T`g cancels from both sides. The lighter child must sit further from the pivot.`,
      };
    },
  },
  {
    id: 'heat',
    title: 'Heating water',
    topic: 'Thermodynamics',
    difficulty: 2,
    lessonId: 'a-thermo',
    generate: (r) => {
      const m = pick(r, [0.5, 1, 1.5, 2]);
      const T1 = pick(r, [15, 20, 25]);
      const T2 = pick(r, [60, 75, 100]);
      return {
        text: T`How much energy is needed to heat ${m} kg of water from ${T1} °C to ${T2} °C? (c = 4200 J/kg·°C)`,
        knowns: [{ sym: 'm', label: 'mass', value: m, unit: 'kg' }, { sym: 'c', label: 'specific heat capacity', value: 4200, unit: 'J/(kg·°C)' }, { sym: 'ΔT', label: 'temperature change', value: T2 - T1, unit: '°C' }],
        unknown: { sym: 'Q', label: 'energy', unit: 'J' },
        notGiven: [{ sym: 't', label: 'time', unit: 's' }, { sym: 'P', label: 'power', unit: 'W' }],
        formulaOptions: ['Q = m·c·ΔT', 'Q = m·c·T', 'P = Q / t', 'Q = m·g·h'],
        substitution: `Q = ${m} × 4200 × (${T2} − ${T1})`,
        answer: m * 4200 * (T2 - T1),
        unitOptions: ['J', 'W', '°C', 'J/kg'],
        check: T`Use the CHANGE in temperature (${T2 - T1} °C), not the final temperature.`,
      };
    },
  },
  {
    id: 'centripetal',
    title: 'Centripetal force',
    topic: 'Circular Motion',
    difficulty: 3,
    lessonId: 'a-circular',
    generate: (r) => {
      const [m, v, rad] = pick(r, [[0.5, 4, 0.8], [1200, 10, 50], [2, 3, 1.5], [0.2, 6, 0.9], [800, 15, 90]]);
      return {
        text: T`An object of mass ${m} kg moves at ${v} m/s in a circle of radius ${rad} m. Find the centripetal force needed.`,
        knowns: [{ sym: 'm', label: 'mass', value: m, unit: 'kg' }, { sym: 'v', label: 'speed', value: v, unit: 'm/s' }, { sym: 'r', label: 'radius', value: rad, unit: 'm' }],
        unknown: { sym: 'F', label: 'centripetal force', unit: 'N' },
        notGiven: [{ sym: 'T', label: 'period', unit: 's' }, { sym: 'g', label: 'gravitational field strength', unit: 'N/kg' }],
        formulaOptions: ['F = m·v² / r', 'F = m·v / r', 'F = m·v²·r', 'F = m·g'],
        substitution: `F = ${m} × ${v}² / ${rad}`,
        answer: (m * v * v) / rad,
        unitOptions: ['N', 'm/s²', 'J', 'kg·m/s'],
        check: T`The force points towards the centre of the circle. Square the speed before dividing by the radius.`,
      };
    },
  },
  {
    id: 'pressure',
    title: 'Pressure under water',
    topic: 'Statics',
    difficulty: 2,
    lessonId: 's-pressure',
    generate: (r) => {
      const h = pick(r, [2, 5, 10, 25, 40]);
      const [name, rho] = pick(r, [['fresh water', 1000], ['sea water', 1025]] as [string, number][]);
      return {
        text: T`A diver is ${h} m below the surface of ${tr(name)} (density ${rho} kg/m³). Find the pressure due to the water at that depth. (g = 9.8 N/kg)`,
        knowns: [{ sym: 'ρ', label: 'density', value: rho, unit: 'kg/m³' }, { sym: 'g', label: 'gravitational field strength', value: g, unit: 'N/kg' }, { sym: 'h', label: 'depth', value: h, unit: 'm' }],
        unknown: { sym: 'p', label: 'pressure', unit: 'Pa' },
        notGiven: [{ sym: 'A', label: 'area', unit: 'm²' }, { sym: 'm', label: 'mass of the diver', unit: 'kg' }],
        formulaOptions: ['p = ρ·g·h', 'p = F / A', 'p = ρ·h', 'p = m·g·h'],
        substitution: `p = ${rho} × 9.8 × ${h}`,
        answer: rho * g * h,
        unitOptions: ['Pa', 'N', 'kg/m³', 'J'],
        check: T`Every 10 m of water adds roughly one atmosphere (about 100 000 Pa). The total pressure also includes the air above.`,
      };
    },
  },
  {
    id: 'hooke',
    title: 'Extension of a spring',
    topic: 'Statics',
    difficulty: 1,
    lessonId: 's-hooke',
    generate: (r) => {
      const k = pick(r, [50, 100, 200, 400]);
      const x = pick(r, [0.02, 0.05, 0.1, 0.15]);
      const F = round(k * x, 2);
      return {
        text: T`A force of ${F} N is applied to a spring with spring constant ${k} N/m. Find the extension of the spring (assume it obeys Hooke’s law).`,
        knowns: [{ sym: 'F', label: 'force', value: F, unit: 'N' }, { sym: 'k', label: 'spring constant', value: k, unit: 'N/m' }],
        unknown: { sym: 'x', label: 'extension', unit: 'm' },
        notGiven: [{ sym: 'E', label: 'energy stored', unit: 'J' }, { sym: 'm', label: 'mass', unit: 'kg' }],
        formulaOptions: ['F = k·x', 'E = ½·k·x²', 'F = m·a', 'p = F / A'],
        rearrangeOptions: ['x = F / k', 'x = F · k', 'x = k / F', 'x = F − k'],
        substitution: `x = ${F} / ${k}`,
        answer: x,
        unitOptions: ['m', 'N/m', 'N', 'J'],
        check: T`The answer is in metres: ${x} m is ${round(x * 100, 1)} cm, a believable stretch for a spring.`,
      };
    },
  },
];
