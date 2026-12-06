/**
 * Pure models used by the v3 lessons: rockets, fluids and flight, lenses, standing waves,
 * capacitors, heat engines and special relativity. SI units throughout unless a name says otherwise.
 */
export const G0 = 9.80665;
export const C_LIGHT = 299_792_458;
/** Solar intensity at 1 astronomical unit, W/m². */
export const SOLAR_CONSTANT = 1361;
export const AU = 1.495978707e11;

// ───────────── rockets ─────────────
export const thrust = (massFlow: number, exhaustVelocity: number) => massFlow * exhaustVelocity;
/** Net upward acceleration at lift-off; negative means the rocket stays on the pad. */
export const liftoffAcceleration = (thrustN: number, mass: number, g = G0) => (thrustN - mass * g) / mass;
/** Tsiolkovsky: ideal Δv for a mass ratio m0/m1 ≥ 1. */
export function deltaV(exhaustVelocity: number, m0: number, m1: number): number {
  if (!(m0 > 0) || !(m1 > 0) || m1 > m0) return 0;
  return exhaustVelocity * Math.log(m0 / m1);
}
export const specificImpulse = (exhaustVelocity: number) => exhaustVelocity / G0;

// ───────────── spacecraft ─────────────
/** Solar intensity at a distance from the Sun in AU (inverse-square law). */
export const solarIntensity = (distanceAU: number) => SOLAR_CONSTANT / (distanceAU * distanceAU);
export const solarPower = (distanceAU: number, area: number, efficiency: number) => solarIntensity(distanceAU) * area * efficiency;
export const signalDelay = (distanceM: number) => distanceM / C_LIGHT;

// ───────────── fluids and flight ─────────────
/** Continuity for an incompressible fluid: speed in the second section. */
export const continuitySpeed = (a1: number, v1: number, a2: number) => (a1 * v1) / a2;
export const dynamicPressure = (rho: number, v: number) => 0.5 * rho * v * v;
/** Pressure drop p1 − p2 in horizontal flow (Bernoulli). */
export const bernoulliDrop = (rho: number, v1: number, v2: number) => 0.5 * rho * (v2 * v2 - v1 * v1);

export const STALL_ANGLE = 15;
/**
 * A simple teaching model of a wing section: lift coefficient rises linearly with angle of attack
 * (about 0.1 per degree, with a little lift at 0°) up to the stall angle, then falls away sharply.
 */
export function liftCoefficient(alphaDeg: number): number {
  const linear = 0.1 * (alphaDeg + 2);
  if (alphaDeg <= STALL_ANGLE) return Math.max(-0.4, linear);
  const peak = 0.1 * (STALL_ANGLE + 2);
  return Math.max(0.5, peak - 0.14 * (alphaDeg - STALL_ANGLE));
}
/** Parabolic drag polar, with a jump in drag once the flow has separated. */
export function dragCoefficient(alphaDeg: number): number {
  const cl = liftCoefficient(alphaDeg);
  return 0.025 + 0.045 * cl * cl + (alphaDeg > STALL_ANGLE ? 0.03 * (alphaDeg - STALL_ANGLE) : 0);
}
export const aeroForce = (rho: number, v: number, area: number, coefficient: number) => dynamicPressure(rho, v) * area * coefficient;
export const stallSpeed = (weight: number, rho: number, area: number, clMax: number) => Math.sqrt((2 * weight) / (rho * area * clMax));
/** Positive = stable. Positions measured from the nose. */
export const staticMargin = (neutralPoint: number, centreOfGravity: number, chord: number) => (neutralPoint - centreOfGravity) / chord;

// ───────────── optics ─────────────
/** Thin lens / mirror equation. Returns image distance (negative = virtual) and magnification v/u. */
export function thinLens(f: number, u: number): { v: number; m: number; virtual: boolean } | null {
  const inv = 1 / f - 1 / u;
  if (Math.abs(inv) < 1e-9) return null; // object at the focal point: image at infinity
  const v = 1 / inv;
  return { v, m: v / u, virtual: v < 0 };
}

// ───────────── standing waves ─────────────
export const harmonicFrequency = (n: number, waveSpeed: number, length: number) => (n * waveSpeed) / (2 * length);
export const harmonicWavelength = (n: number, length: number) => (2 * length) / n;

// ───────────── capacitors ─────────────
export const capacitorCharge = (c: number, v: number) => c * v;
export const capacitorEnergy = (c: number, v: number) => 0.5 * c * v * v;
/** Fraction of charge left after time t when discharging through R. */
export const dischargeFraction = (t: number, r: number, c: number) => Math.exp(-t / (r * c));

// ───────────── heat engines ─────────────
export const carnotEfficiency = (tCold: number, tHot: number) => (tHot > tCold && tCold > 0 ? 1 - tCold / tHot : 0);

// ───────────── special relativity ─────────────
/** Lorentz factor for a speed given as a fraction of c (0 ≤ beta < 1). */
export const lorentzFactor = (beta: number) => 1 / Math.sqrt(1 - beta * beta);
