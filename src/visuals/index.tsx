import { BeamSupports } from './beam';
import type { VisualKind } from '../types';
import { DisplacementPath, PrecisionTarget, PrefixScale, QuantityAnatomy, ScientificMethod, VectorAdd } from './basics';
import { CenterOfMass, Collision, EnergyRamp, FreeBody, Lever, MotionGraph } from './mechanics';
import { SoundWave, Wave } from './waves';
import { Decay, GasLaw, HeatTransfer, Kepler, Pressure, Refraction, Spring, Superposition } from './extra';
import { Charges, Circuit, GasParticles, MagneticField, Orbit, Photoelectric } from './fields';
import { Aero, Bernoulli, Capacitor, HeatEngine, Lens, Rocket, Spacecraft, StandingWave, TimeDilation, Trajectory } from './v3';
import { AirspeedViz, BindingEnergyViz, BuoyancyViz, ClimbViz, DiffractionViz, DoubleSlitViz, EllipseOrbitViz, EnergyLevelsViz, GeneratorViz, GravityAltitudeViz, HeatingCurveViz, IVCurveViz, PendulumViz, RadiationViz, TurnViz, WireForceViz } from './v4';

type P = { params?: Record<string, number | string> };

const REGISTRY: Record<VisualKind, (p: P) => React.ReactElement> = {
  'scientific-method': ScientificMethod,
  'quantity-anatomy': QuantityAnatomy,
  'prefix-scale': PrefixScale,
  'precision-target': PrecisionTarget,
  'vector-add': VectorAdd,
  'displacement-path': DisplacementPath,
  'motion-graph': MotionGraph,
  'free-body': FreeBody,
  collision: Collision,
  'energy-ramp': EnergyRamp,
  lever: Lever,
  'center-of-mass': CenterOfMass,
  wave: Wave,
  'sound-wave': SoundWave,
  charges: Charges,
  circuit: Circuit,
  orbit: Orbit,
  'gas-particles': GasParticles,
  'magnetic-field': MagneticField,
  photoelectric: Photoelectric,
  pressure: Pressure,
  spring: Spring,
  refraction: Refraction,
  superposition: Superposition,
  'gas-law': GasLaw,
  'heat-transfer': HeatTransfer,
  kepler: Kepler,
  decay: Decay,
  rocket: Rocket,
  bernoulli: Bernoulli,
  aero: Aero,
  lens: Lens,
  'standing-wave': StandingWave,
  trajectory: Trajectory,
  capacitor: Capacitor,
  'heat-engine': HeatEngine,
  'time-dilation': TimeDilation,
  spacecraft: Spacecraft,
  pendulum: PendulumViz,
  diffraction: DiffractionViz,
  'double-slit': DoubleSlitViz,
  'iv-curve': IVCurveViz,
  'wire-force': WireForceViz,
  generator: GeneratorViz,
  'heating-curve': HeatingCurveViz,
  radiation: RadiationViz,
  buoyancy: BuoyancyViz,
  'energy-levels': EnergyLevelsViz,
  'binding-energy': BindingEnergyViz,
  climb: ClimbViz,
  turn: TurnViz,
  airspeed: AirspeedViz,
  'gravity-altitude': GravityAltitudeViz,
  'ellipse-orbit': EllipseOrbitViz,
  'beam-supports': BeamSupports,
};

export function Visual({ kind, params }: { kind: VisualKind; params?: Record<string, number | string> }) {
  const C = REGISTRY[kind];
  return <C params={params} />;
}
