/** Plausible recorded data for every experiment, used to exercise the analysis builders. */
import { balloonEquilibrium, decayTimes, deltaV, pailCharge, remaining, sensorForce, timeRuns } from '../src/lab/benchPhysics';

const balloonRow = (rubs: number) => {
  const e = balloonEquilibrium(20 * rubs);
  const d = e.d * 100;
  const F = e.F * 1000;
  return { rubs, charge: 20 * rubs, separation: d, angle: (e.theta * 180) / Math.PI, force: F, fd2: F * d * d };
};
const rampRow = (angle: number) => {
  const [t1, t2, t3] = timeRuns(angle, 0);
  return { angle, t1, t2, t3, mean: (t1 + t2 + t3) / 3, spread: (Math.max(t1, t2, t3) - Math.min(t1, t2, t3)) / 2 };
};
const decay = decayTimes(20);

export const LAB_SAMPLES: Record<string, Record<string, number>[]> = {
  balloons: [1, 2, 4].map(balloonRow),
  'ramp-timing': [6, 12, 24].map(rampRow),
  'half-life': [0, 20, 40].map((time) => ({ halfLife: 20, time, left: remaining(decay, time), fraction: remaining(decay, time) / 1000 })),
  rocket: [1000, 2000, 4000].map((fuel) => ({ ve: 2500, fuel, ratio: (1000 + fuel) / 1000, dv: deltaV(2500, fuel) })),
  'charge-sensor': [2, 4, 8].map((rubs) => ({ rubs, charge: pailCharge(rubs), perRub: pailCharge(rubs) / rubs })),
  'coulomb-exponent': [4, 8, 16].map((distance) => ({ distance, force: sensorForce(distance), lnr: Math.log(distance), lnF: Math.log(sensorForce(distance)) })),
  newton: [2, 5, 10].map((mass) => ({ force: 20, mass, friction: 0, net: 20, acceleration: 20 / mass, time: 2, velocity: 40 / mass, distance: 40 / mass })),
  projectile: [30, 45, 60].map((angle) => ({ angle, v0: 20, h: 0, g: 9.81, range: 30 + angle / 9, maxHeight: 5, flightTime: 2, vx: 15, impactSpeed: 20 })),
  'free-fall': [20, 40, 80].map((height) => ({ height, g: 9.81, mass: 1, tVac: Math.sqrt((2 * height) / 9.81), vVac: 20, tAir: 3, vAir: 15, air: 1 })),
  friction: [5, 10, 20].map((mass) => ({ mass, mus: 0.5, muk: 0.3, normal: mass * 9.81, maxStatic: mass * 4.9, kinetic: mass * 2.9, applied: 30, friction: 20, acceleration: 0, sliding: 0 })),
  energy: [2, 4, 8].map((height) => ({ height, mass: 2, mu: 0, v0: 0, g: 9.81, speedBottom: Math.sqrt(19.62 * height), keBottom: 19.62 * height, thermal: 0, initial: 19.62 * height })),
  collisions: [0, 0.5, 1].map((e) => ({ m1: 2, u1: 3, m2: 1, u2: 0, e, v1: 2 - e, v2: 2 + 2 * e, pBefore: 6, pAfter: 6, keBefore: 9, keAfter: 6 + 3 * e, keLost: 3 - 3 * e })),
  pendulum: [0.5, 1, 2].map((length) => ({ length, angle: 15, g: 9.81, damping: 0, period: 2 * Math.sqrt(length), smallAngle: 2 * Math.sqrt(length), frequency: 0.5 })),
  interference: [0, 90, 180].map((phase) => ({ a1: 3, a2: 3, phase, amplitude: 6 * Math.abs(Math.cos((phase * Math.PI) / 360)), wavelength: 4, frequency: 0.5, speed: 2 })),
  ohm: [2, 6, 12].map((voltage) => ({ voltage, current: voltage / 20, resistance: 20, power: (voltage * voltage) / 20, lamp: 0 })),
  refraction: [20, 40, 60].map((incident) => ({ n1: 1, n2: 1.33, incident, refracted: incident * 0.7, tir: 0, sin1: Math.sin((incident * Math.PI) / 180), sin2: Math.sin((incident * Math.PI) / 180) / 1.33 })),
  circular: [2, 4, 8].map((speed) => ({ radius: 2, speed, mass: 1, acceleration: (speed * speed) / 2, force: (speed * speed) / 2, period: 12.57 / speed })),
  orbit: [1, 1.2, 1.45].map((ratio) => ({ radius: 12.7, speed: 5.6 * ratio, ratio, eccentricity: Math.abs(ratio * ratio - 1), period: ratio > 1.41 ? -1 : 200, bound: ratio > 1.41 ? 0 : 1, energy: -10 })),
  speed: [2, 4, 8].map((distance) => ({ distance, setting: 2, time: distance / 1.6, speed: 1.6 })),
  acceleration: [1, 2, 3].map((acceleration) => ({ u: 2, acceleration, time: 4, velocity: 2 + acceleration * 4, distance: 8 + 8 * acceleration })),
  hooke: [100, 200, 300].map((mass) => ({ mass, force: mass * 0.00981, extension: (mass * 0.00981 * 100) / 20, k: 20, spring: 0, elastic: 1 })),
  power: [4, 8, 16].map((time) => ({ mass: 50, height: 6, time, work: 2943, power: 2943 / time })),
  moments: [4, 6, 8].map((w2) => ({ w1: 6, d1: 0.4, w2, d2: 2.4 / w2, m1: 2.4, m2: 2.4 })),
  stability: [30, 40, 60].map((base) => ({ base, height: 50, tipAngle: Math.ceil((Math.atan(base / 100) * 180) / Math.PI), predicted: (Math.atan(base / 100) * 180) / Math.PI, ratio: base / 50 })),
  'mass-spring': [200, 400, 800].map((mass) => ({ mass, k: 10, time10: 20 * Math.PI * Math.sqrt(mass / 10000), period: 2 * Math.PI * Math.sqrt(mass / 10000), periodSq: (4 * Math.PI ** 2 * mass) / 10000, amplitude: 4 })),
  waves: [4, 6, 8].map((frequency) => ({ frequency, depth: 5, waves: 5, span: (5 * 20) / frequency, wavelength: 20 / frequency, speed: 0.2 })),
  circuits: [1, 2, 4].map((n) => ({ arrangement: 0, n, rTotal: 10 * n, current: 0.6 / n, vEach: 6 / n })),
  charges: [5, 10, 20].map((distance) => ({ distance, q1: 30, q2: 30, force: 8.091 / (distance * distance) * 100, fr2: 809.1 })),
  'wire-force': [1, 2, 4].map((current) => ({ current, length: 4, reading: Math.round(current * 0.004 / 9.81 * 1e5) / 100, force: current * 4 })),
  reflection: [20, 40, 60].map((incidence) => ({ incidence, reflection: incidence, between: 2 * incidence })),
  pressure: [10, 20, 40].map((depth) => ({ depth, density: 1000, dh: depth, pressure: 98.1 * depth })),
  'specific-heat': [50, 100, 200].map((ms) => ({ metal: 0, insulated: 1, ms, mw: 150, tf: 20 + ms / 20, rise: ms / 20, c: (0.15 * 4180 * (ms / 20)) / ((ms / 1000) * (80 - ms / 20)) })),
  'gas-laws': [25, 50, 60].map((volume) => ({ mode: 0, volume, temperature: 20, pressure: 5065 / volume, pV: 5065, pT: 5065 / volume / 293.15 })),
  'double-slit': [1, 2, 3].map((distance) => ({ wavelength: 650, slits: 0.25, distance, tenW: 26 * distance, spacing: 2.6 * distance })),
  induction: [0.2, 0.4, 0.8].map((speed) => ({ speed, turns: 200, peak: 171.7 * speed, first: 1 })),
  capacitor: [2, 4, 8].map((spacing) => ({ spacing, epsilon: 1, capacitance: 354 / spacing * 2 / 2, cd: 354 })),
};
