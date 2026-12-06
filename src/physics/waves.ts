/** y(x, t) = A·sin(2π(x/λ − f·t) + φ) — a sinusoidal wave travelling in +x. */
export const waveDisplacement = (A: number, wavelength: number, f: number, x: number, t: number, phase = 0) => A * Math.sin(2 * Math.PI * (x / wavelength - f * t) + phase);

/**
 * Superposition of two waves with the same frequency and wavelength travelling the same way.
 * The resultant is a sinusoid with amplitude √(A1² + A2² + 2·A1·A2·cosφ).
 */
export function superpose(A1: number, A2: number, phaseDiff: number) {
  const amplitude = Math.sqrt(Math.max(0, A1 * A1 + A2 * A2 + 2 * A1 * A2 * Math.cos(phaseDiff)));
  const phase = Math.atan2(A2 * Math.sin(phaseDiff), A1 + A2 * Math.cos(phaseDiff));
  return { amplitude, phase };
}

export const waveSpeed = (f: number, wavelength: number) => f * wavelength;
