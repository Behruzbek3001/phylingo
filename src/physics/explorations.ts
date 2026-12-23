// A 10 cm cube in a 30 cm tank. At neutral buoyancy any fully submerged depth works.
export function immersion(density: number, fluid: number) {
  const fraction = Math.min(1, density / fluid);
  const weight = density * 0.001 * 9.81;
  const buoyancy = fluid * 0.001 * fraction * 9.81;
  return {
    fraction,
    weight,
    buoyancy,
    support: Math.max(0, weight - buoyancy),
    centre: density > fluid ? 0.05 : density === fluid ? 0.15 : 0.35 - 0.1 * fraction,
  };
}
// Circular two-body solution in AU, solar masses and Julian years (G ≈ 4π²).
export function binary(mass: number, separation: number, years: number) {
  const period = Math.sqrt(separation ** 3 / (1 + mass));
  const angle = (2 * Math.PI * years) / period;
  return { period, angle, r1: (separation * mass) / (1 + mass), r2: separation / (1 + mass) };
}
// Two 1 kg carts between fixed walls. At release only the first cart is displaced.
export function coupled(k: number, link: number, seconds: number) {
  const slow = Math.sqrt(k),
    fast = Math.sqrt(k + 2 * link);
  const a = 0.1 * Math.cos(slow * seconds),
    b = 0.1 * Math.cos(fast * seconds);
  return { x1: a + b, x2: a - b, slow, fast };
}
