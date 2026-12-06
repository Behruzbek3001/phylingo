/** Uniform circular motion. The acceleration points to the centre; it changes direction, not speed. */
export function circularMotion(radius: number, speed: number, mass: number) {
  const acceleration = (speed * speed) / radius;
  return {
    acceleration,
    force: mass * acceleration,
    period: speed > 0 ? (2 * Math.PI * radius) / speed : Infinity,
    angularSpeed: speed / radius,
    frequency: speed / (2 * Math.PI * radius),
  };
}
