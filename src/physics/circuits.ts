export const current = (V: number, R: number) => V / R;
export const power = (V: number, I: number) => V * I;
export const seriesResistance = (...rs: number[]) => rs.reduce((a, r) => a + r, 0);
export const parallelResistance = (...rs: number[]) => 1 / rs.reduce((a, r) => a + 1 / r, 0);

/**
 * Simple filament-lamp model: the filament heats as the voltage rises, so its resistance grows.
 * R(V) = R0·(1 + α·V) with α = 0.25 V⁻¹ — a teaching model that reproduces the curved I–V shape,
 * not a fit to a specific bulb.
 */
export const LAMP_ALPHA = 0.25;
export const lampResistance = (R0: number, V: number) => R0 * (1 + LAMP_ALPHA * Math.abs(V));
