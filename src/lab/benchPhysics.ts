/**
 * v7 bench physics: the models behind the new core labs and extension studies. Kept free of React so
 * tests can check them. Random measurement scatter is seeded, so the same setting always reads the
 * same and a student's own recorded run can be graded exactly.
 */
export const K_COULOMB = 8.99e9;
export const G = 9.81;

/** Small, fast, seeded random numbers (mulberry32). */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** A normally distributed number from a seeded source (Box–Muller). */
export function gauss(rand: () => number) {
  const u = Math.max(1e-12, rand());
  const v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
const round = (x: number, step: number) => Number((Math.round(x / step) * step).toFixed(6));

// ───────────── Two charged balloons hanging from one point ─────────────
/** Charge one rub on hair moves onto a balloon (an assumption stated in the lab). */
export const CHARGE_PER_RUB_NC = 20;
export const BALLOON = { massKg: 0.004, threadM: 0.8 };

/**
 * Two identical balloons with charge q (nC) hang on threads of length L from the same hook. Each
 * thread settles at the angle θ where the electric push balances gravity: k q² / d² = m g tan θ,
 * with the separation d = 2 L sin θ.
 */
export function balloonEquilibrium(qnC: number, L = BALLOON.threadM, m = BALLOON.massKg) {
  const q = qnC * 1e-9;
  if (q <= 0) return { theta: 0, d: 0, F: 0 };
  const f = (th: number) => (K_COULOMB * q * q) / (2 * L * Math.sin(th)) ** 2 - m * G * Math.tan(th);
  let lo = 1e-6;
  let hi = 1.5;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) > 0) lo = mid;
    else hi = mid;
  }
  const theta = (lo + hi) / 2;
  return { theta, d: 2 * L * Math.sin(theta), F: m * G * Math.tan(theta) };
}

// ───────────── Timing a ball rolling down a ramp ─────────────
export const RAMP_M = 1.2;
/** A solid ball rolling without slipping: a = (5/7) g sin θ. */
export const rollTime = (deg: number, L = RAMP_M) => Math.sqrt((2 * L) / ((5 / 7) * G * Math.sin((deg * Math.PI) / 180)));
/** Three hand-timed runs (reaction time scatter about 0.05 s), read to 0.01 s. */
export function timeRuns(deg: number, attempt: number): [number, number, number] {
  const r = seeded(1000 * deg + 17 * attempt + 3);
  const t = rollTime(deg);
  return [0, 1, 2].map(() => round(Math.max(0.1, t + 0.05 * gauss(r)), 0.01)) as [number, number, number];
}

// ───────────── Radioactive decay of a sample of 1000 nuclei ─────────────
export const ISOTOPES = [
  { name: 'Isotope A', halfLife: 20 },
  { name: 'Isotope B', halfLife: 45 },
];
export const SAMPLE_N0 = 1000;
/** Each nucleus gets its own random decay time, so the count left only ever goes down. */
export function decayTimes(halfLife: number, seed = 7): number[] {
  const r = seeded(seed + halfLife * 101);
  return Array.from({ length: SAMPLE_N0 }, () => (-halfLife / Math.LN2) * Math.log(Math.max(1e-12, r())));
}
export const remaining = (times: number[], t: number) => times.filter((x) => x > t).length;

// ───────────── A rocket burning its fuel ─────────────
export const ROCKET_DRY_KG = 1000;
export const ENGINES = [
  { name: 'Solid booster', ve: 2500 },
  { name: 'Kerosene engine', ve: 3300 },
  { name: 'Hydrogen engine', ve: 4400 },
];
/** Tsiolkovsky: Δv = vₑ ln(m₀ / m_f). */
export const deltaV = (ve: number, fuelKg: number, dryKg = ROCKET_DRY_KG) => ve * Math.log((dryKg + fuelKg) / dryKg);

// ───────────── Extensions for Electric Charge ─────────────
/** Charge collected in a Faraday pail after n rubs, read on a coulombmeter to 0.1 nC (about 2 % scatter). */
export function pailCharge(rubs: number) {
  const r = seeded(500 + rubs);
  return round(rubs * CHARGE_PER_RUB_NC * (1 + 0.02 * gauss(r)), 0.1);
}
export const SENSOR_CHARGE_NC = 40;
/** Force-sensor reading (mN) between two 40 nC spheres r cm apart, with about 1 % scatter, read to 0.001 mN. */
export function sensorForce(rCm: number) {
  const r = seeded(900 + Math.round(rCm * 10));
  const F = (K_COULOMB * (SENSOR_CHARGE_NC * 1e-9) ** 2) / (rCm / 100) ** 2;
  return round(F * 1000 * (1 + 0.01 * gauss(r)), 0.001);
}
