/** Refraction at a flat boundary (Snell's law), angles measured from the normal in degrees. */
export interface RefractionResult {
  /** Refraction angle in degrees, or null when total internal reflection occurs. */
  refractedDeg: number | null;
  reflectedDeg: number;
  /** Critical angle in degrees — only exists when going from a denser to a less dense medium. */
  criticalDeg: number | null;
  totalInternalReflection: boolean;
  /** Fraction of unpolarised light power reflected (Fresnel equations). */
  reflectance: number;
}

export function refract(n1: number, n2: number, incidentDeg: number): RefractionResult {
  const t1 = (incidentDeg * Math.PI) / 180;
  const criticalDeg = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : null;
  const s = (n1 / n2) * Math.sin(t1);
  if (s > 1) return { refractedDeg: null, reflectedDeg: incidentDeg, criticalDeg, totalInternalReflection: true, reflectance: 1 };
  const t2 = Math.asin(Math.min(1, s));
  const c1 = Math.cos(t1);
  const c2 = Math.cos(t2);
  const rs = ((n1 * c1 - n2 * c2) / (n1 * c1 + n2 * c2)) ** 2;
  const rp = ((n1 * c2 - n2 * c1) / (n1 * c2 + n2 * c1)) ** 2;
  return { refractedDeg: (t2 * 180) / Math.PI, reflectedDeg: incidentDeg, criticalDeg, totalInternalReflection: false, reflectance: (rs + rp) / 2 };
}
