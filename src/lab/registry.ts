import type { ComponentType } from 'react';
import type { SimProps } from '../sims/shared';
import { ProjectileSim } from '../sims/Projectile';
import { NewtonSim } from '../sims/Newton';
import { FreeFallSim } from '../sims/FreeFall';
import { FrictionSim } from '../sims/Friction';
import { PendulumSim } from '../sims/Pendulum';
import { OhmSim } from '../sims/Ohm';
import { EnergySim } from '../sims/Energy';
import { CollisionsSim } from '../sims/Collisions';
import { CircularSim } from '../sims/Circular';
import { RefractionSim } from '../sims/Refraction';
import { InterferenceSim } from '../sims/Interference';
import { OrbitSim } from '../sims/Orbit';
import { AccelerationSim, HookeSim, MomentsSim, PowerSim, SpeedSim, StabilitySim } from '../sims/v4a';
import { ChargesSim, CircuitsSim, MassSpringSim, ReflectionSim, RippleTankSim, WireForceSim } from '../sims/v4b';
import { CapacitorSim, DoubleSlitSim, GasLawsSim, InductionSim, PressureSim, SpecificHeatSim } from '../sims/v4c';
import { BalloonsSim, ChargeSensorSim, CoulombExponentSim, HalfLifeSim, RampTimingSim, RocketSim } from '../sims/v7';

/** To add a simulation: write the component in src/sims, define its experiment in experiments.ts, register it here. */
export const SIM_COMPONENTS: Record<string, ComponentType<SimProps>> = {
  projectile: ProjectileSim,
  newton: NewtonSim,
  'free-fall': FreeFallSim,
  friction: FrictionSim,
  pendulum: PendulumSim,
  ohm: OhmSim,
  energy: EnergySim,
  collisions: CollisionsSim,
  circular: CircularSim,
  refraction: RefractionSim,
  interference: InterferenceSim,
  orbit: OrbitSim,
  speed: SpeedSim,
  acceleration: AccelerationSim,
  hooke: HookeSim,
  power: PowerSim,
  moments: MomentsSim,
  stability: StabilitySim,
  'mass-spring': MassSpringSim,
  waves: RippleTankSim,
  circuits: CircuitsSim,
  charges: ChargesSim,
  'wire-force': WireForceSim,
  reflection: ReflectionSim,
  pressure: PressureSim,
  'double-slit': DoubleSlitSim,
  'specific-heat': SpecificHeatSim,
  'gas-laws': GasLawsSim,
  induction: InductionSim,
  capacitor: CapacitorSim,
  balloons: BalloonsSim,
  'ramp-timing': RampTimingSim,
  'half-life': HalfLifeSim,
  rocket: RocketSim,
  'charge-sensor': ChargeSensorSim,
  'coulomb-exponent': CoulombExponentSim,
};
