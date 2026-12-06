/** Newton's second law and Coulomb (dry) friction on a horizontal surface. */

export const netAcceleration = (netForce: number, mass: number) => netForce / mass;

export interface FrictionInput {
  applied: number; // applied horizontal force, N (≥ 0, pushing in +x)
  mass: number; // kg
  mus: number; // static coefficient
  muk: number; // kinetic coefficient
  g: number;
  velocity: number; // current velocity along +x, m/s
}

export interface FrictionState {
  normal: number;
  maxStatic: number;
  kinetic: number;
  /** Magnitude of the friction force currently acting (opposes motion or impending motion). */
  friction: number;
  regime: 'static' | 'kinetic';
  net: number;
  acceleration: number;
}

/**
 * Static friction matches the applied force up to μs·N. Only once that limit is exceeded
 * (or the block is already sliding) does kinetic friction μk·N act.
 */
export function frictionState({ applied, mass, mus, muk, g, velocity }: FrictionInput): FrictionState {
  const normal = mass * g;
  const maxStatic = mus * normal;
  const kinetic = muk * normal;
  const sliding = Math.abs(velocity) > 1e-9;
  if (!sliding && applied <= maxStatic) {
    return { normal, maxStatic, kinetic, friction: applied, regime: 'static', net: 0, acceleration: 0 };
  }
  const net = applied - kinetic;
  return { normal, maxStatic, kinetic, friction: kinetic, regime: 'kinetic', net, acceleration: net / mass };
}

/**
 * Advances a block by dt. Kinetic friction can stop a sliding block but never reverse it:
 * if the velocity would cross zero within the step, the block comes to rest.
 */
export function stepBlock(input: FrictionInput & { x: number }, dt: number): { x: number; velocity: number } {
  const s = frictionState(input);
  if (s.regime === 'static') return { x: input.x, velocity: 0 };
  let v = input.velocity + s.acceleration * dt;
  if (input.velocity > 0 && v < 0) v = 0;
  if (input.velocity === 0 && v < 0) v = 0;
  return { x: input.x + ((input.velocity + v) / 2) * dt, velocity: v };
}
