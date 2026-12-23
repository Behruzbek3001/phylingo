import type { Column } from '../lab/types';
import type { ExperimentTrial } from '../types';
export function notebookColumns(id: string, columns: Column[], trials: ExperimentTrial[], uz = false): Column[] {
  if (id !== 'free-fall' || !trials.some((row) => row.values.tFeather != null)) return columns;
  return [
    ...columns.filter((c) => c.key === 'height' || c.key === 'g'),
    {
      key: 'air',
      label: uz ? 'Muhit' : 'Medium',
      unit: '',
      format: (v) => (v ? (uz ? 'Havo' : 'Air') : uz ? 'Vakuum' : 'Vacuum'),
    },
    { key: 'mass', label: uz ? 'Shar' : 'Ball', unit: 'kg', digits: 3 },
    { key: 'tAir', label: uz ? 'Shar' : 'Ball', unit: 's', digits: 3 },
    { key: 'tFeather', label: uz ? 'Pat' : 'Feather', unit: 's', digits: 3 },
    { key: 'gap', label: uz ? 'Farq' : 'Time gap', unit: 's', digits: 3 },
    ...columns.filter((c) => c.key === 'tVac' || c.key === 'vVac'),
  ];
}
import { deltaV, ROCKET_DRY_KG } from '../lab/benchPhysics';
export const feather = { mass: 0.00065, cd: 1.1, area: 0.0032 };
// Free response to a small displacement from the measured equilibrium, released from rest.
export function springMotion(mass: number, k: number, equilibrium: number, time: number) {
  if (mass <= 0) return { x: equilibrium, done: true };
  const w = Math.sqrt(k / mass),
    beta = 0.135 * w,
    wd = Math.sqrt(w * w - beta * beta);
  const done = time >= (5 * 2 * Math.PI) / wd;
  const offset = done
    ? 0
    : Math.min(0.072, equilibrium * 0.8) *
      Math.exp(-beta * time) *
      (Math.cos(wd * time) + (beta / wd) * Math.sin(wd * time));
  return { x: equilibrium - offset, done };
}
// Constant mass flow in an inertial frame. The animation accelerates the clock.
export function burn(fuel: number, ve: number, seconds: number, flow = 50) {
  const initial = ROCKET_DRY_KG + fuel,
    duration = fuel / flow;
  const t = Math.min(duration, Math.max(0, seconds)),
    remaining = Math.max(0, fuel - flow * t),
    mass = ROCKET_DRY_KG + remaining;
  const speed = deltaV(ve, initial - mass, mass);
  const distance = ve * t - (mass * speed) / flow + speed * Math.max(0, seconds - duration);
  return { duration, remaining, mass, speed, distance, acceleration: remaining > 0 ? (flow * ve) / mass : 0 };
}
