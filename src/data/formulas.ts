import type { Formula } from '../types';
import { ALL_LESSONS, getQuestion } from './curriculum';
import { SIM_FOR_LESSON } from '../state/selectors';
import { tr } from '../i18n/lang';

/**
 * The Formula Library is built from the formula cards already in the lessons, so every formula
 * exists in exactly one place. This file adds what a reference page needs on top: a category,
 * a plain-language meaning, the conditions under which it is valid, and a worked example.
 */
export type FormulaCategory =
  | 'Measurement' | 'Vectors' | 'Kinematics' | "Newton's Laws" | 'Friction' | 'Statics' | 'Work and Energy' | 'Momentum'
  | 'Circular Motion' | 'Gravitation' | 'Oscillations' | 'Waves' | 'Optics' | 'Electricity' | 'Magnetism' | 'Thermodynamics' | 'Modern Physics'
  | 'Rockets and Spaceflight' | 'Fluids and Flight';

export const FORMULA_CATEGORIES: FormulaCategory[] = ['Measurement', 'Vectors', 'Kinematics', "Newton's Laws", 'Friction', 'Statics', 'Work and Energy', 'Momentum', 'Circular Motion', 'Gravitation', 'Oscillations', 'Waves', 'Optics', 'Electricity', 'Magnetism', 'Thermodynamics', 'Modern Physics', 'Rockets and Spaceflight', 'Fluids and Flight'];

const LESSON_CATEGORY: Record<string, FormulaCategory> = {
  'f-intro': 'Kinematics', 'f-quantities': 'Measurement', 'f-si': 'Measurement', 'f-measurement': 'Measurement', 'f-vectors': 'Vectors',
  'm-displacement': 'Kinematics', 'm-velocity': 'Kinematics', 'm-acceleration': 'Kinematics', 'm-graphs': 'Kinematics',
  'm-newton': "Newton's Laws", 'm-friction': 'Friction', 'm-momentum': 'Momentum', 'm-energy': 'Work and Energy',
  's-forces': 'Statics', 's-moments': 'Statics', 's-equilibrium': 'Statics', 's-com': 'Statics', 's-stability': 'Statics', 's-pressure': 'Statics', 's-hooke': 'Statics',
  'w-properties': 'Waves', 'w-frequency': 'Waves', 'w-sound': 'Waves', 'w-speed': 'Waves', 'w-shm': 'Oscillations', 'w-refraction': 'Optics', 'w-interference': 'Optics',
  'e-charge': 'Electricity', 'e-current': 'Electricity', 'e-resistance': 'Electricity', 'e-ohm': 'Electricity', 'e-circuits': 'Electricity',
  'a-gravitation': 'Gravitation', 'a-circular': 'Circular Motion', 'a-thermo': 'Thermodynamics', 'a-em': 'Magnetism', 'a-modern': 'Modern Physics',
  'a-gas': 'Thermodynamics', 'a-heat': 'Thermodynamics', 'a-orbits': 'Gravitation', 'a-nuclear': 'Modern Physics',
  // v11: Foundations lessons that use a physics law are filed under that topic, not "Measurement".
  'f-models': 'Kinematics', 'f-laws': 'Statics', 'f-area': 'Kinematics', 'f-rearrange': 'Kinematics', 'f-dimanalysis': 'Oscillations', 'f-vector-change': 'Kinematics',
  'f-notation': 'Measurement', 'f-dimensions': 'Measurement', 'm-projectile': 'Kinematics', 'm-rotation': 'Circular Motion',
  'w-mirrors': 'Optics', 'w-lenses': 'Optics', 'w-standing': 'Waves',
  'e-field': 'Electricity', 'e-capacitors': 'Electricity', 'e-kirchhoff': 'Electricity', 'e-induction': 'Magnetism',
  'a-engines': 'Thermodynamics', 'a-photoelectric': 'Modern Physics', 'a-relativity': 'Modern Physics',
  'x-thrust': 'Rockets and Spaceflight', 'x-deltav': 'Rockets and Spaceflight', 'x-escape': 'Rockets and Spaceflight', 'x-spacecraft': 'Rockets and Spaceflight',
  'x-fluids': 'Fluids and Flight', 'x-lift': 'Fluids and Flight', 'x-flight': 'Fluids and Flight', 'x-stability': 'Fluids and Flight',
};

/** v4 lessons take the category of their unit. */
const UNIT_CATEGORY: Record<string, FormulaCategory> = {
  'foundations-u1': 'Measurement', 'foundations-u2': 'Measurement', 'foundations-u3': 'Measurement', 'foundations-u4': 'Vectors', 'foundations-u5': 'Measurement',
  'mechanics-u1': 'Kinematics', 'mechanics-u5': 'Kinematics', 'mechanics-u6': 'Kinematics', 'mechanics-u4': 'Kinematics', 'mechanics-u2': "Newton's Laws", 'mechanics-u7': "Newton's Laws",
  'mechanics-u3': 'Work and Energy', 'mechanics-u8': 'Momentum', 'advanced-u1': 'Circular Motion',
  'statics-u1': 'Statics', 'statics-u4': 'Statics', 'statics-u2': 'Statics', 'statics-u5': 'Statics', 'statics-u6': 'Statics',
  'waves-u3': 'Oscillations', 'waves-u1': 'Waves', 'waves-u2': 'Waves', 'waves-u4': 'Optics',
  'electricity-u1': 'Electricity', 'electricity-u3': 'Electricity', 'electricity-u2': 'Electricity', 'electricity-u4': 'Electricity', 'electricity-u5': 'Magnetism',
  'advanced-u2': 'Thermodynamics', 'advanced-u4': 'Thermodynamics', 'advanced-u7': 'Fluids and Flight', 'advanced-u3': 'Modern Physics', 'advanced-u5': 'Modern Physics', 'advanced-u6': 'Modern Physics',
  'aerospace-u3': 'Fluids and Flight', 'aerospace-u1': 'Rockets and Spaceflight', 'aerospace-u2': 'Rockets and Spaceflight', 'aerospace-u4': 'Rockets and Spaceflight',
};

/** Lesson formula cards that repeat a formula recorded elsewhere. */
const DUPLICATES = new Set(['f-intro:0', 's-forces:1', 'w-speed:0']);

interface Extra {
  meaning: string;
  valid: string;
  /** Question whose worked steps serve as the example, or the example written out. */
  q?: string;
  example?: string[];
}

/** Exported so the translation layer can swap the text; ids are `lessonId:index`. */
export const FORMULA_EXTRAS: Record<string, Extra> = {
  // ── v3 lessons ──
  'm-projectile:1': { meaning: 'How far a projectile travels horizontally before it lands at its launch height.', valid: 'Only when the launch and landing heights are equal and air resistance is negligible.', example: ['A ball is kicked at 20 m/s at 45° on level ground:', 'sin 2θ = sin 90° = 1', 'R = 20² × 1 / 9.8 = 400 / 9.8', 'R ≈ 40.8 m, the longest range for this speed'] },
  'm-rotation:1': { meaning: 'A resultant torque produces an angular acceleration; the moment of inertia resists it, as mass resists a force.', valid: 'Rotation about a fixed axis; τ is the resultant torque about that axis.', example: ['A wheel with I = 0.50 kg·m² is turned by a resultant torque of 2.0 N·m:', 'α = τ / I = 2.0 / 0.50', 'α = 4.0 rad/s²'] },
  'w-mirrors:1': { meaning: 'The focal point of a curved mirror lies halfway between the mirror and its centre of curvature.', valid: 'For rays close to the axis; a wide, strongly curved mirror blurs the focus.', example: ['A concave mirror has a radius of curvature of 40 cm:', 'f = R / 2 = 40 / 2', 'f = 20 cm in front of the mirror'] },
  'w-lenses:1': { meaning: 'How many times larger the image is, and how strongly a lens bends light.', valid: 'Thin lenses. For P in dioptres, f must be in metres.', example: ['A lens with f = 0.25 m; the object is 0.40 m away:', 'P = 1 / 0.25 = 4.0 D', '1/v = 1/f − 1/u = 4.0 − 2.5 = 1.5, so v ≈ 0.67 m', 'm = v / u = 0.67 / 0.40 ≈ 1.7: the image is 1.7 times larger'] },
  'w-standing:1': { meaning: 'The only frequencies a string fixed at both ends can keep vibrating at.', valid: 'A string fixed at both ends (or a pipe open at both ends); n = 1 gives the fundamental.', example: ['A guitar string 0.65 m long carries waves at 143 m/s:', 'f₁ = 1 × 143 / (2 × 0.65) = 110 Hz', 'f₃ = 3 × 110 = 330 Hz'] },
  'e-field:1': { meaning: 'The field strength between charged plates, and the energy a charge gains moving through a potential difference.', valid: 'E = V / d holds only between parallel plates, away from their edges. W = qV holds for any path.', example: ['Two plates 0.020 m apart have 500 V across them:', 'E = 500 / 0.020 = 25 000 V/m', 'An electron (q = 1.6 × 10⁻¹⁹ C) crossing the gap gains W = 1.6 × 10⁻¹⁹ × 500 = 8.0 × 10⁻¹⁷ J'] },
  'e-capacitors:0': { meaning: 'How much charge a capacitor stores for each volt across it.', valid: 'Any capacitor. C depends only on its size, shape and the material between the plates, not on Q or V.' },
  'e-capacitors:1': { meaning: 'The energy a charged capacitor holds, and how quickly it discharges through a resistor.', valid: 'After one time constant about 37% of the charge remains.', example: ['A 470 µF capacitor is charged to 12 V:', 'E = ½ × 470 × 10⁻⁶ × 12² ≈ 0.034 J', 'Discharging through 10 kΩ: τ = 10 000 × 470 × 10⁻⁶ = 4.7 s', 'After 4.7 s about 37% of the charge remains'] },
  'e-kirchhoff:1': { meaning: 'A real battery loses part of its voltage inside itself when current flows.', valid: 'A battery with a constant emf and internal resistance while it supplies current; while it is being charged, V = ε + I·r.', example: ['A battery has ε = 9.0 V and r = 0.50 Ω and supplies 2.0 A:', 'Lost volts = I·r = 2.0 × 0.50 = 1.0 V', 'V = 9.0 − 1.0 = 8.0 V'] },
  'e-induction:1': { meaning: 'In an ideal transformer power in equals power out: stepping the voltage down steps the current up.', valid: 'Ideal transformer with no losses; real ones are 95–99% efficient.', example: ['A charger transformer: 230 V in, 12 V out, delivering 2.0 A:', 'Power out = 12 × 2.0 = 24 W', 'I_p = 24 / 230 ≈ 0.10 A'] },
  'a-engines:0': { meaning: 'The fraction of the heat taken in that an engine turns into useful work.', valid: 'Any engine working in a cycle. Energy is conserved, so Q_h = W + Q_c.' },
  'a-engines:1': { meaning: 'The highest efficiency any engine can reach between two temperatures.', valid: 'Temperatures must be in kelvin. No real engine reaches this limit.', example: ['Steam enters a turbine at 800 K and is cooled to 300 K:', 'η_max = 1 − 300 / 800 = 1 − 0.375', 'η_max = 0.625: no engine between these temperatures can beat 62.5%'] },
  'a-photoelectric:1': { meaning: 'Every moving particle has a wavelength; the more momentum it has, the shorter the wavelength.', valid: 'Speeds well below the speed of light.', example: ['An electron (m = 9.11 × 10⁻³¹ kg) moving at 2.0 × 10⁶ m/s:', 'm · v = 9.11 × 10⁻³¹ × 2.0 × 10⁶ = 1.82 × 10⁻²⁴ kg·m/s', 'λ = 6.63 × 10⁻³⁴ / 1.82 × 10⁻²⁴ ≈ 3.6 × 10⁻¹⁰ m', 'About the spacing of atoms, which is why electrons diffract from crystals'] },
  'a-relativity:1': { meaning: 'A moving clock runs slow, and mass itself is a store of energy.', valid: 'γ = 1 / √(1 − v²/c²). t₀ is measured by a clock at rest relative to the moving object.', example: ['A spaceship passes at 0.80c: γ = 1 / √(1 − 0.80²) = 1 / 0.60 ≈ 1.67', '6.0 s on the ship’s clock lasts t = 1.67 × 6.0 = 10 s for us', 'Rest energy of 1.0 g: E₀ = 0.001 × (3.0 × 10⁸)² = 9.0 × 10¹³ J'] },
  'x-thrust:1': { meaning: 'The resultant upward force divided by the mass gives the rocket’s acceleration.', valid: 'Vertical flight, ignoring air resistance.', example: ['A 500 000 kg rocket with 7.6 × 10⁶ N of thrust:', 'Weight = 500 000 × 9.8 = 4.9 × 10⁶ N', 'a = (7.6 × 10⁶ − 4.9 × 10⁶) / 500 000', 'a = 5.4 m/s² upwards'] },
  'x-deltav:1': { meaning: 'How efficiently an engine uses propellant: its exhaust velocity expressed in seconds.', valid: 'Always defined with standard gravity g₀ = 9.8 m/s², so engines can be compared wherever they fly.', example: ['An engine with an exhaust velocity of 3100 m/s:', 'Isp = 3100 / 9.8', 'Isp ≈ 316 s'] },
  'x-escape:1': { meaning: 'How long one circular orbit takes; higher orbits take longer.', valid: 'Circular orbit; r is measured from the centre of the planet.', example: ['The ISS orbits 420 km up: r = 6.37 × 10⁶ + 0.42 × 10⁶ = 6.79 × 10⁶ m', 'r³ / (G·M) = (6.79 × 10⁶)³ / 3.99 × 10¹⁴ ≈ 7.85 × 10⁵ s²', 'T = 2π × √(7.85 × 10⁵) ≈ 5570 s', 'About 93 minutes per orbit'] },
  'x-spacecraft:1': { meaning: 'Radio signals travel at the speed of light, so distant spacecraft receive commands late.', valid: 'Radio waves in space travel at c. The distance changes as the planets move.', example: ['Mars is on average about 2.25 × 10¹¹ m from Earth:', 't = 2.25 × 10¹¹ / 3.0 × 10⁸ = 750 s', '12.5 minutes each way, so a rover cannot be steered in real time'] },
  'x-fluids:1': { meaning: 'Along a streamline, faster flow means lower pressure: pressure, kinetic energy and potential energy per unit volume add up to a constant.', valid: 'Along one streamline, in steady flow without friction.', example: ['Water (ρ = 1000 kg/m³) flows at 2.0 m/s and 200 kPa, then speeds up to 6.0 m/s at the same height:', 'p₂ = p₁ + ½ρ(v₁² − v₂²)', 'p₂ = 200 000 + ½ × 1000 × (4 − 36) = 200 000 − 16 000', 'p₂ = 184 000 Pa = 184 kPa'] },
  'x-lift:1': { meaning: 'The air resistance on a moving body grows with the square of its speed.', valid: 'Everyday speeds, well below the speed of sound. C_D depends on the shape and is found by experiment.', example: ['A car at 30 m/s: frontal area 2.2 m², C_D = 0.30, air ρ = 1.2 kg/m³:', 'D = ½ × 1.2 × 30² × 2.2 × 0.30', 'D ≈ 356 N', 'At twice the speed the drag would be four times larger'] },
  'x-flight:1': { meaning: 'In steady level flight thrust balances drag, and the drag is the weight divided by the lift-to-drag ratio.', valid: 'Steady, level, unaccelerated flight.', example: ['A 70 000 kg airliner (W = 686 000 N) cruises with L/D = 17:', 'T = 686 000 / 17', 'T ≈ 40 000 N, about 6% of its weight'] },
  'x-stability:1': { meaning: 'A small force far from the centre of gravity turns the whole aircraft.', valid: 'd is the perpendicular distance from the centre of gravity to the line of the force.', example: ['The elevator pushes down with 1500 N, 10 m behind the centre of gravity:', 'M = 1500 × 10', 'M = 15 000 N·m, pitching the nose up'] },
  'f-quantities:0': { meaning: 'How much mass is packed into each unit of volume.', valid: 'Any uniform material. For a mixed object it gives the average density.', q: 'f-quant-q2' },
  'f-si:0': { meaning: 'Converts a speed from kilometres per hour to metres per second.', valid: 'Always — it is a pure unit conversion.', q: 'f-si-q2' },
  'f-si:1': { meaning: 'The newton written in SI base units.', valid: 'Always: it follows from F = ma.', example: ['A 2 kg mass accelerating at 3 m/s²:', 'F = 2 kg × 3 m/s² = 6 kg·m/s²', '= 6 N'] },
  'f-measurement:0': { meaning: 'The best single estimate from several repeated readings.', valid: 'Reduces random error only. A systematic error shifts the mean as well.', q: 'f-meas-q2' },
  'f-measurement:1': { meaning: 'How large the uncertainty is compared with the measurement itself.', valid: 'The measured value must not be zero.', example: ['A length of 50.0 ± 0.5 cm:', '% uncertainty = (0.5 / 50.0) × 100%', '= 1%'] },
  'f-vectors:0': { meaning: 'The size and direction of two perpendicular vectors added together.', valid: 'Only when the two vectors are at right angles.', q: 'f-vec-q2' },
  'f-vectors:1': { meaning: 'Splits one vector into two perpendicular parts.', valid: 'θ must be measured from the horizontal (x) axis.', example: ['A 10 N force at 30° above the horizontal:', 'Fₓ = 10 × cos 30° = 8.66 N', 'Fᵧ = 10 × sin 30° = 5.00 N'] },
  'm-displacement:0': { meaning: 'The change in position, with a sign for direction.', valid: 'Motion along one straight line with a chosen positive direction.', q: 'm-disp-q2' },
  'm-velocity:0': { meaning: 'How much distance is covered per unit time, ignoring direction.', valid: 'Gives the AVERAGE speed over the whole journey.', q: 'm-vel-q2' },
  'm-velocity:1': { meaning: 'The rate of change of position, including direction.', valid: 'Gives the average velocity over the interval; the instantaneous velocity is the slope of the x–t graph.', example: ['Walk 100 m north, then 100 m south, in 100 s:', 'Δx = 0 m', 'v = 0 / 100 = 0 m/s (average speed is 2 m/s)'] },
  'm-acceleration:0': { meaning: 'How quickly velocity changes.', valid: 'Gives the average acceleration; exact when the acceleration is constant.', example: ['A car slows from 20 m/s to 10 m/s in 5 s:', 'a = (10 − 20) / 5', 'a = −2 m/s²'] },
  'm-acceleration:1': { meaning: 'Links velocity, displacement, acceleration and time.', valid: 'ONLY for constant acceleration in a straight line.', q: 'm-acc-q2' },
  'm-graphs:0': { meaning: 'The steepness of a graph: change in y per unit change in x.', valid: 'For a curve, use the tangent at the point of interest.', example: ['A v–t line rises from 0 to 8 m/s in 4 s:', 'slope = 8 / 4', '= 2 m/s² (the acceleration)'] },
  'm-graphs:1': { meaning: 'The area between a velocity–time graph and the time axis is the displacement.', valid: 'Areas below the time axis count as negative displacement.', q: 'm-graph-q2' },
  'm-newton:0': { meaning: 'A resultant force makes a mass accelerate in the direction of that force.', valid: 'F must be the RESULTANT force. Constant mass; speeds far below the speed of light.', q: 'm-newton-q2' },
  'm-newton:1': { meaning: 'The gravitational force on a mass.', valid: 'Near a planet’s surface, where g is effectively constant.', example: ['A 70 kg person on Earth (g = 9.8 N/kg):', 'W = 70 × 9.8', 'W = 686 N'] },
  'm-friction:0': { meaning: 'The friction force on a sliding object.', valid: 'Only while the surfaces are sliding. Dry (Coulomb) friction.', q: 'm-fric-q2' },
  'm-friction:1': { meaning: 'The largest friction available before sliding starts.', valid: 'Static friction equals the applied force until this limit is reached — it is NOT always μₛN.', example: ['20 kg box, μₛ = 0.5: limit = 0.5 × 196 = 98 N', 'A 60 N push is below the limit', 'So friction = 60 N and the box does not move'] },
  'm-momentum:0': { meaning: 'The “quantity of motion” of a moving mass; a vector.', valid: 'Speeds far below the speed of light.', example: ['A 1000 kg car at 5 m/s:', 'p = 1000 × 5', 'p = 5000 kg·m/s'] },
  'm-momentum:1': { meaning: 'Total momentum is unchanged by a collision; impulse equals the change in momentum.', valid: 'Conservation needs an isolated system: no resultant external force.', q: 'm-mom-q2' },
  'm-energy:0': { meaning: 'Energy transferred when a force moves its point of application.', valid: 'Constant force. θ is the angle between the force and the direction of motion.', example: ['A 50 N force pulls a crate 4 m along the floor (θ = 0°):', 'W = 50 × 4 × cos 0°', 'W = 200 J'] },
  'm-energy:1': { meaning: 'Energy of motion, energy of height, and the rate of transferring energy.', valid: 'GPE = mgh assumes constant g (near the surface). Mechanical energy is conserved only without friction.', q: 'm-en-q2' },
  's-forces:0': { meaning: 'The single force that has the same effect as all the forces together.', valid: 'Forces must be added as vectors, not as plain numbers.', q: 's-forces-q2' },
  's-moments:0': { meaning: 'The turning effect of a force about a pivot.', valid: 'd must be the PERPENDICULAR distance from the pivot to the line of the force.', q: 's-mom-q2' },
  's-equilibrium:0': { meaning: 'An object in equilibrium has no resultant force and no resultant moment.', valid: 'Both conditions are needed. Moments may be taken about any point.', q: 's-eq-q2' },
  's-equilibrium:1': { meaning: 'For a balanced object, turning effects one way equal turning effects the other way.', valid: 'Only for an object in rotational equilibrium.', q: 's-mom-q3' },
  's-com:0': { meaning: 'The mass-weighted average position of a set of masses.', valid: 'Point masses on a line; apply separately to x and y for two dimensions.', q: 's-com-q2' },
  's-stability:0': { meaning: 'The tilt at which the centre of mass passes over the edge of the base.', valid: 'A rigid object tilting about one edge on a rough surface (no sliding).', q: 's-stab-q2' },
  's-pressure:0': { meaning: 'How concentrated a force is on a surface.', valid: 'The force must act at right angles to the area.', q: 's-pres-q2' },
  's-pressure:1': { meaning: 'The pressure added by the weight of liquid above a point.', valid: 'A liquid at rest with uniform density. Gives gauge pressure; add atmospheric pressure for the total.', example: ['5.0 m under water (ρ = 1000 kg/m³, g = 9.8 N/kg):', 'p = 1000 × 9.8 × 5.0', 'p = 49 000 Pa'] },
  's-hooke:0': { meaning: 'The force needed to stretch a spring is proportional to its extension.', valid: 'Only up to the limit of proportionality.', q: 's-hooke-q2' },
  's-hooke:1': { meaning: 'The energy stored in a stretched or compressed spring.', valid: 'Only while the spring obeys Hooke’s law.', example: ['k = 200 N/m stretched by 0.10 m:', 'E = ½ × 200 × 0.10²', 'E = 1 J'] },
  'w-properties:0': { meaning: 'Frequency and period are reciprocals of each other.', valid: 'Any periodic motion or wave.', q: 'w-prop-q2' },
  'w-frequency:0': { meaning: 'A wave moves forward one wavelength in each period.', valid: 'Every kind of wave. The frequency is set by the source; the speed by the medium.', q: 'w-freq-q2' },
  'w-sound:0': { meaning: 'Distance to a reflector from the time an echo takes to return.', valid: 'The sound travels there and back along the same path at constant speed.', q: 'w-sound-q2' },
  'w-shm:0': { meaning: 'The time for one oscillation of a mass on a spring.', valid: 'A spring obeying Hooke’s law, with negligible mass and damping. Independent of amplitude.', q: 'w-shm-q2' },
  'w-shm:1': { meaning: 'How many oscillations happen each second.', valid: 'Any periodic motion.', example: ['A period of 0.314 s:', 'f = 1 / 0.314', 'f ≈ 3.18 Hz'] },
  'w-refraction:0': { meaning: 'How the direction of light changes at a boundary between two media.', valid: 'Angles are measured from the normal. If n₁ sin θ₁ > n₂ there is no refracted ray (total internal reflection).', q: 'w-refr-q2' },
  'w-refraction:1': { meaning: 'How much a medium slows light, and the angle beyond which light cannot leave it.', valid: 'A critical angle exists only when going from a denser to a less dense medium (n₁ > n₂).', example: ['Glass (n = 1.50) to air (n = 1.00):', 'sin θc = 1.00 / 1.50 = 0.667', 'θc ≈ 41.8°'] },
  'w-interference:0': { meaning: 'Where two waves reinforce and where they cancel.', valid: 'Two coherent sources that are in phase with each other.', example: ['Path difference = 2.5 λ', '2.5 = 2 + ½, a half-number of wavelengths', 'So the waves cancel: a dark (or quiet) point'] },
  'w-interference:1': { meaning: 'The spacing of the bright fringes in a double-slit pattern.', valid: 'Screen distance much greater than the slit separation; small angles.', q: 'w-intf-q2' },
  'e-charge:0': { meaning: 'The force between two point charges.', valid: 'Point charges (or spheres) at rest, in a vacuum or air.', example: ['Two +1 μC charges 0.10 m apart:', 'F = 8.99 × 10⁹ × (10⁻⁶ × 10⁻⁶) / 0.10²', 'F ≈ 0.90 N (repulsive)'] },
  'e-charge:1': { meaning: 'Charge comes in whole multiples of the elementary charge.', valid: 'Always: charge is quantised.', q: 'e-charge-q2' },
  'e-current:0': { meaning: 'Current is the rate of flow of charge.', valid: 'Gives the average current over the time t; exact for a steady current.', q: 'e-cur-q1' },
  'e-current:1': { meaning: 'Potential difference is the energy transferred per unit charge.', valid: 'Any two points in a circuit.', example: ['A 12 V battery moves 2 C of charge:', 'W = V × Q = 12 × 2', 'W = 24 J'] },
  'e-resistance:0': { meaning: 'How the resistance of a wire depends on its size and material.', valid: 'A uniform wire at constant temperature.', q: 'e-res-q2' },
  'e-ohm:0': { meaning: 'For an ohmic conductor, current is proportional to voltage.', valid: 'Ohmic conductors at constant temperature. Not valid for filament lamps or diodes — though R = V/I still defines their resistance at one point.', q: 'e-ohm-q1' },
  'e-ohm:1': { meaning: 'The rate at which a component transfers electrical energy.', valid: 'P = VI always; the I²R and V²/R forms assume the component’s own V, I and R.', q: 'e-ohm-q4' },
  'e-circuits:0': { meaning: 'Resistances in series add.', valid: 'Components connected one after another, carrying the same current.', example: ['6 Ω and 3 Ω in series on 18 V:', 'R = 6 + 3 = 9 Ω', 'I = 18 / 9 = 2 A'] },
  'e-circuits:1': { meaning: 'Adding parallel branches lowers the total resistance.', valid: 'Components connected across the same two points, sharing the same voltage.', q: 'e-circ-q1' },
  'a-gravitation:0': { meaning: 'Every mass attracts every other mass.', valid: 'Point masses or uniform spheres; r is the distance between their centres.', example: ['Two 1000 kg masses 1.0 m apart:', 'F = 6.67 × 10⁻¹¹ × (1000 × 1000) / 1.0²', 'F = 6.67 × 10⁻⁵ N'] },
  'a-gravitation:1': { meaning: 'The gravitational field strength at distance r from a planet’s centre.', valid: 'On or above the surface of a spherical body; r is measured from its centre.', q: 'a-grav-q2' },
  'a-circular:0': { meaning: 'The inward acceleration and force needed to move in a circle.', valid: 'Uniform circular motion. The force is the resultant of real forces, directed to the centre.', q: 'a-circ-q2' },
  'a-circular:1': { meaning: 'Speed from the circumference travelled in one period.', valid: 'Constant speed around a circle.', example: ['Radius 2 m, period 4 s:', 'v = 2π × 2 / 4', 'v = π ≈ 3.14 m/s'] },
  'a-thermo:0': { meaning: 'The energy needed to change the temperature of a substance.', valid: 'No change of state, and c roughly constant over the temperature range.', q: 'a-thermo-q1' },
  'a-thermo:1': { meaning: 'Energy conservation for a thermal system, and the kelvin scale.', valid: 'W is work done BY the system. Sign conventions differ between textbooks.', example: ['A gas absorbs 500 J and does 200 J of work:', 'ΔU = Q − W = 500 − 200', 'ΔU = +300 J'] },
  'a-em:0': { meaning: 'The force on a wire carrying a current in a magnetic field.', valid: 'Wire at right angles to a uniform field. At angle θ the force is BIL sin θ.', q: 'a-em-q2' },
  'a-em:1': { meaning: 'The voltage ratio of a transformer equals its turns ratio.', valid: 'Ideal transformer (no losses), alternating current only.', example: ['230 V on 1000 primary turns, 50 secondary turns:', 'Vₛ = 230 × 50 / 1000', 'Vₛ = 11.5 V'] },
  'a-modern:0': { meaning: 'The energy carried by one photon of light.', valid: 'Any electromagnetic radiation.', q: 'a-mod-q2' },
  'a-modern:1': { meaning: 'Mass and energy are equivalent.', valid: 'Rest energy of a mass m; the energy released in a reaction is the mass LOST × c².', example: ['1 g of mass converted entirely to energy:', 'E = 0.001 × (3.0 × 10⁸)²', 'E = 9 × 10¹³ J'] },
  'a-gas:0': { meaning: 'How pressure, volume and temperature of a fixed amount of gas are linked.', valid: 'Fixed mass of an ideal gas. Temperatures MUST be in kelvin.', q: 'a-gas-q2' },
  'a-gas:1': { meaning: 'The equation of state of an ideal gas.', valid: 'Ideal gas: low pressure and temperatures well above the boiling point. T in kelvin.', example: ['1 mol at 300 K in 0.025 m³:', 'p = nRT / V = 1 × 8.31 × 300 / 0.025', 'p ≈ 99 700 Pa'] },
  'a-heat:0': { meaning: 'The rate at which heat is conducted through a layer.', valid: 'Steady conduction through a flat, uniform layer with a fixed temperature difference.', q: 'a-heat-q2' },
  'a-orbits:0': { meaning: 'The speed needed for a circular orbit of radius r.', valid: 'Circular orbits only. r is measured from the centre of the planet.', q: 'a-orb-q2' },
  'a-orbits:1': { meaning: 'How long one orbit takes, and the speed needed to escape.', valid: 'Period: use the semi-major axis for an ellipse. Escape speed ignores air resistance.', example: ['Circular speed near Earth’s surface = 7.9 km/s:', 'v_esc = √2 × 7.9', 'v_esc ≈ 11.2 km/s'] },
  'a-nuclear:0': { meaning: 'How much of a radioactive sample remains after a time t.', valid: 'A statistical law — accurate for large numbers of nuclei.', q: 'a-nuc-q2' },
  'f-proportion:1': { meaning: 'One quantity halves when the other doubles: their product stays the same.', valid: 'Only when x · y is the same for every pair of values; x must not be zero.', example: ['A journey takes 60 s at 4 m/s. How long at 8 m/s?', 'k = x · y = 4 × 60 = 240', 't = 240 / 8 = 30 s'] },
  'f-laws:0': { meaning: 'A law: the extension of a spring is proportional to the load on it.', valid: 'Up to the limit of proportionality. Beyond it the spring stretches more and may not return.', example: ['k = 50 N/m, extension 0.10 m:', 'F = 50 × 0.10', 'F = 5 N'] },
  'f-models:0': { meaning: 'How far an object falls from rest when air resistance is ignored.', valid: 'A model: dense objects over short drops, with g constant. It fails for light, wide objects such as feathers.' },
  'f-estimation:0': { meaning: 'The size of one item found by measuring many together and dividing.', valid: 'Items must be (nearly) identical. The reading uncertainty is divided by N as well.' },
  'f-percent:1': { meaning: 'How far a measured value is from the accepted value, as a percentage of the accepted value.', valid: 'Always divide by the accepted value. Compare the result with the percentage uncertainty.', example: ['Measured g = 9.6 m/s², accepted 9.81 m/s²:', '|9.6 − 9.81| / 9.81 × 100%', '≈ 2.1%'] },
  'f-trig:0': { meaning: 'The longest side of a right-angled triangle from the two shorter ones.', valid: 'Right-angled triangles only; also the size of a vector from two perpendicular components.' },
  'f-trig:1': { meaning: 'The three ratios linking an angle of a right-angled triangle to its sides.', valid: 'Right-angled triangles only. Calculator in degrees when angles are in degrees.', example: ['A 20 N force at 60° above the horizontal:', 'horizontal = 20 × cos 60°', '= 10 N'] },
  'f-vector-change:0': { meaning: 'How much, and in which direction, a velocity changes: final minus initial.', valid: 'Always, as a vector subtraction. Along a line use signs; a bounce adds the two speeds.' },
  'f-best-fit:0': { meaning: 'The steepness of a straight line: how much y changes for each unit of x.', valid: 'Straight lines. Read both points from the best-fit line, far apart, with units.' },
  'f-best-fit:1': { meaning: 'Any straight line: gradient m and y-intercept c.', valid: 'Straight-line graphs only. c = 0 means y is proportional to x.', example: ['A line through (2, 7) and (6, 19):', 'm = (19 − 7) / (6 − 2) = 3', 'c = 7 − 3 × 2 = 1, so y = 3x + 1'] },
  'f-area:0': { meaning: 'Displacement as the area of the trapezium under a straight velocity–time line.', valid: 'Uniform acceleration (a straight v–t line). For curves, count squares instead.' },
  'f-area:1': { meaning: 'The energy stored in a spring: the triangle under its force–extension line.', valid: 'Up to the limit of proportionality, with the force growing steadily from zero.', example: ['A spring stretched 0.20 m by a force rising to 10 N:', 'E = ½ × 10 × 0.20', 'E = 1.0 J'] },
  'a-nuclear:1': { meaning: 'A nucleus is made of protons and neutrons.', valid: 'Always.', example: ['Carbon-14 has Z = 6 protons:', 'N = A − Z = 14 − 6', 'N = 8 neutrons'] },
};

export interface FormulaRecord extends Formula {
  id: string;
  category: FormulaCategory;
  lessonId: string;
  lessonTitle: string;
  courseTitle: string;
  color: string;
  simId?: string;
  meaning: string;
  valid: string;
  example: { problem?: string; steps: string[] };
}

export const FORMULAS: FormulaRecord[] = [];

/**
 * (Re)builds the library from the lessons. Called once at start-up and again whenever the content
 * language changes, because the records copy text out of the lessons.
 */
export function rebuildFormulas() {
  FORMULAS.length = 0;
  for (const { lesson, course, unit } of ALL_LESSONS) {
    lesson.formulas.forEach((f, i) => {
      const id = `${lesson.id}:${i}`;
      if (DUPLICATES.has(id)) return;
      const x = FORMULA_EXTRAS[id];
      const q = x?.q ? getQuestion(x.q)?.question : undefined;
      // v3 lessons describe their formulas in the lesson itself: the note says when the formula
      // holds, and the lesson's worked example serves as the example for its first formula.
      const worked = !x?.q && !x?.example && i === 0 && lesson.worked ? { problem: lesson.worked.title, steps: lesson.worked.steps } : undefined;
      FORMULAS.push({
        ...f,
        id,
        category: LESSON_CATEGORY[lesson.id] ?? UNIT_CATEGORY[unit.id] ?? 'Measurement',
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        courseTitle: course.title,
        color: course.color,
        simId: SIM_FOR_LESSON[lesson.id],
        meaning: x?.meaning ?? tr(lesson.tagline),
        valid: x?.valid ?? f.note ?? '',
        example: q && q.type === 'numeric' ? { problem: q.prompt, steps: q.steps } : (worked ?? { steps: x?.example ?? [] }),
      });
    });
  }
  // v11: the same formula taught in two lessons appears once (spacing ignored). The copy kept is the
  // one filed under a specific topic rather than "Measurement" (e.g. Hooke's law under Statics).
  const norm = (e: string) => e.replace(/\s+/g, '').replace(/×/g, '·');
  const byExpr = new Map<string, FormulaRecord>();
  for (const f of FORMULAS) {
    const k = norm(f.expr);
    const prev = byExpr.get(k);
    if (!prev || (prev.category === 'Measurement' && f.category !== 'Measurement')) byExpr.set(k, f);
  }
  const keep = new Set(byExpr.values());
  const kept = FORMULAS.filter((f) => keep.has(f));
  FORMULAS.length = 0;
  FORMULAS.push(...kept);
}
rebuildFormulas();

export const getFormula = (id: string) => FORMULAS.find((f) => f.id === id);
/** URL-safe form of a formula id. */
export const formulaSlug = (id: string) => id.replace(':', '--');
export const fromSlug = (slug: string) => slug.replace('--', ':');
