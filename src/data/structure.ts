/**
 * The v4 course map: 7 courses, 200 lessons, in learning order (numbers 1–200 in the comments).
 * Lesson content lives in data/courses/*; this file only decides where each lesson sits.
 * Existing unit ids are kept (unit reviews and challenges already passed stay passed).
 */
export interface UnitSpec {
  id: string;
  title: string;
  description: string;
  lessons: string[];
}
export interface CourseSpec {
  id: string;
  title: string;
  description: string;
  units: UnitSpec[];
}

export const STRUCTURE: CourseSpec[] = [
  {
    id: 'foundations',
    title: 'Foundations of Physics',
    description: 'The language of physics: quantities, units, measurement and vectors.',
    units: [
      { id: 'foundations-u1', title: "The Physicist's Toolkit", description: 'What physics is and how physicists describe the world.', lessons: ['f-intro', 'f-observe', 'f-hypothesis', 'f-quantities', 'f-models', 'f-laws'] }, // 1–4 (v8: + 2)
      { id: 'foundations-u2', title: 'Measuring the World', description: 'Units, measuring instruments, precision and uncertainty.', lessons: ['f-si', 'f-derived', 'f-measuring', 'f-measurement', 'f-uncertainty', 'f-density'] }, // 5–9 (v8: + 1)
      { id: 'foundations-u3', title: 'Numbers in Physics', description: 'Significant figures, scientific notation, prefixes, conversions and dimensions.', lessons: ['f-sigfigs', 'f-notation', 'f-prefixes', 'f-dimensions', 'f-dimanalysis', 'f-estimation', 'f-percent'] }, // 10–14
      { id: 'foundations-u4', title: 'Vectors', description: 'Quantities with direction: drawing, adding and splitting them.', lessons: ['f-vectors', 'f-arrows', 'f-vector-add', 'f-components', 'f-trig', 'f-vector-change'] }, // 15–18
      { id: 'foundations-u5', title: 'Graphs and Equations', description: 'Reading physics graphs and rearranging equations.', lessons: ['f-graphs', 'f-rearrange', 'f-proportion', 'f-best-fit', 'f-area'] }, // v8: Foundations has 30 lessons
    ],
  },
  {
    id: 'mechanics',
    title: 'Mechanics',
    description: 'Describe motion, explain it with forces, and track momentum and energy.',
    units: [
      { id: 'mechanics-u1', title: 'Describing Motion', description: 'Position, distance, displacement, speed and velocity.', lessons: ['m-position', 'm-displacement', 'm-speed', 'm-avg-speed', 'm-velocity-dir', 'm-relative', 'm-velocity'] }, // 21–27
      { id: 'mechanics-u5', title: 'Acceleration and Motion Graphs', description: 'How velocity changes, and how graphs show it.', lessons: ['m-acceleration', 'm-calc-accel', 'm-graphs', 'm-curved-pt', 'm-vt-graphs', 'm-vt-slope', 'm-vt-area', 'm-direction-change'] }, // 28–35
      { id: 'mechanics-u6', title: 'Equations of Motion and Free Fall', description: 'Constant-acceleration equations, free fall and vertical throws.', lessons: ['m-suvat', 'm-choose-eq', 'm-freefall', 'm-thrown'] }, // 36–39
      { id: 'mechanics-u4', title: 'Projectiles', description: 'Motion in two dimensions: horizontal and angled launches.', lessons: ['m-2d', 'm-components-motion', 'm-horizontal', 'm-projectile', 'm-range'] }, // 40–44
      { id: 'mechanics-u2', title: 'Forces and Motion', description: 'Forces, Newton’s three laws, mass, weight and free-body diagrams.', lessons: ['s-forces', 'm-first-law', 'm-newton', 'm-mass-weight', 'm-third-law', 'm-fbd'] }, // 45–50
      { id: 'mechanics-u7', title: 'Forces in Action', description: 'Slopes, normal forces, friction, drag, ropes, pulleys and springs.', lessons: ['m-incline', 'm-normal', 'm-friction', 'm-drag', 'm-pulleys', 'm-tension', 's-hooke'] }, // 51–57
      { id: 'mechanics-u3', title: 'Work and Energy', description: 'Work, kinetic and potential energy, conservation, power and efficiency.', lessons: ['m-energy', 'm-work-angle', 'm-kinetic', 'm-gpe', 'm-conservation', 'm-nonconservative', 'm-power', 'm-efficiency'] }, // 58–65
      { id: 'mechanics-u8', title: 'Momentum and Collisions', description: 'Impulse, momentum and what happens when objects collide.', lessons: ['m-impulse', 'm-momentum', 'm-conserve-momentum', 'm-collisions-1d', 'm-elastic', 'm-momentum-2d'] }, // 66–71
      { id: 'advanced-u1', title: 'Circular Motion and Gravitation', description: 'Turning motion and the force that holds planets and moons.', lessons: ['a-circular', 'm-centripetal-force', 'a-gravitation', 'm-field-strength'] }, // 72–75
    ],
  },
  {
    id: 'statics',
    title: 'Statics',
    description: 'Why bridges stand, levers work and tall things topple.',
    units: [
      { id: 'statics-u1', title: 'Forces in Balance', description: 'Equilibrium of forces along a line and in two dimensions.', lessons: ['s-equilibrium', 's-balanced-1d', 's-resolving', 's-equilibrium-2d', 's-fbd-static', 's-triangle', 's-two-strings', 's-slope-rest', 's-limiting-friction', 's-pulley-systems', 's-moving-eq'] }, // 76–79
      { id: 'statics-u4', title: 'Moments and Torque', description: 'The turning effect of forces and the condition for rotational balance.', lessons: ['s-moments', 'm-rotation', 's-cw-acw', 's-rot-equilibrium', 's-angled-lever', 's-moment-arm', 's-pivot-reaction', 's-gears', 's-wheel-axle', 's-cranes', 's-balance-scales'] }, // 80–84
      { id: 'statics-u2', title: 'Levers, Couples and Stability', description: 'Levers, couples, centre of mass and why things topple.', lessons: ['s-levers', 's-couples', 's-com', 's-stability', 's-lever-classes', 's-body-levers', 's-com-find', 's-com-calc', 's-equilibrium-types', 's-stable-design', 's-tip-or-slide'] }, // 85–88
      { id: 'statics-u5', title: 'Beams and Combined Problems', description: 'Putting force and moment balance together.', lessons: ['s-beam', 's-combined', 's-beam-supports', 's-ladder', 's-hinged-rod', 's-cantilever', 's-bridge', 's-trusses', 's-arches'] }, // 89–90
      { id: 'statics-u6', title: 'Materials and Elasticity', description: 'Stress, strain, stiffness and how materials stretch, bend and break.', lessons: ['s-stress', 's-strain', 's-young', 's-stress-strain-graph', 's-elastic-plastic', 's-elastic-energy', 's-springs-combo', 's-material-choice'] }, // v8
    ],
  },
  {
    id: 'waves',
    title: 'Waves and Optics',
    description: 'Oscillations, waves, sound and light — from pendulums to lenses.',
    units: [
      { id: 'waves-u3', title: 'Oscillations', description: 'Periodic motion: period, frequency, amplitude, pendulums and springs.', lessons: ['w-oscillations', 'w-period', 'w-amplitude', 'w-shm-intro', 'w-pendulum', 'w-shm', 'w-shm-energy', 'w-damping', 'w-resonance', 'w-shm-graphs', 'w-max-speed'] }, // 91–96
      { id: 'waves-u1', title: 'Wave Basics', description: 'Wave types, the wave equation, wave diagrams, reflection and refraction.', lessons: ['w-properties', 'w-frequency', 'w-diagrams', 'w-reflection', 'w-speed', 'w-transverse-long', 'w-wave-graphs', 'w-water-waves', 'w-seismic', 'w-intensity', 'w-wavefronts'] }, // 97–101
      { id: 'waves-u2', title: 'Superposition and Sound', description: 'Diffraction, interference, standing waves and sound.', lessons: ['w-diffraction', 'w-superposition', 'w-interference', 'w-standing', 'w-sound', 'w-pitch', 'w-ultrasound', 'w-doppler', 'w-beats', 'w-decibels', 'w-pipes', 'w-strings', 'w-speed-of-sound'] }, // 102–107
      { id: 'waves-u4', title: 'Light and Optics', description: 'The electromagnetic spectrum, mirrors, refraction, lenses and light interference.', lessons: ['w-em-spectrum', 'w-mirrors', 'w-plane-mirrors', 'w-refraction', 'w-tir', 'w-lenses', 'w-ray-diagrams', 'w-light-interference', 'w-dispersion', 'w-colour', 'w-eye', 'w-optical-fibres', 'w-polarisation', 'w-grating', 'w-telescopes'] }, // 108–115
    ],
  },
  {
    id: 'electricity',
    title: 'Electricity and Magnetism',
    description: 'Charge, fields, circuits and magnetism — and how electricity is generated.',
    units: [
      { id: 'electricity-u1', title: 'Electric Charge', description: 'Charges, conductors and insulators, and Coulomb’s law.', lessons: ['e-charge', 'e-attract', 'e-conductors', 'e-charge-transfer', 'e-coulomb', 'e-static-uses', 'e-static-dangers', 'e-electroscope'] }, // 116–120
      { id: 'electricity-u3', title: 'Fields, Potential and Capacitors', description: 'Electric fields, potential, potential energy and capacitors.', lessons: ['e-field', 'e-field-direction', 'e-potential', 'e-pe', 'e-capacitors', 'e-cap-energy', 'e-uniform-field', 'e-cap-charging', 'e-caps-combo', 'e-dielectrics'] }, // 121–126
      { id: 'electricity-u2', title: 'Current, Voltage and Resistance', description: 'Current, potential difference, resistance, Ohm’s law, power and energy.', lessons: ['e-current', 'e-pd', 'e-resistance', 'e-ohm', 'e-iv-graphs', 'e-power', 'e-energy', 'e-drift-velocity', 'e-internal-resistance', 'e-sensors', 'e-diodes'] }, // 127–133
      { id: 'electricity-u4', title: 'Circuits', description: 'Circuit diagrams, series and parallel circuits, meters and Kirchhoff’s laws.', lessons: ['e-symbols', 'e-circuits', 'e-parallel', 'e-equivalent', 'e-measuring', 'e-kirchhoff', 'e-kvl', 'e-cells', 'e-domestic', 'e-ac-rms', 'e-transmission'] }, // 134–140
      { id: 'electricity-u5', title: 'Magnetism and Induction', description: 'Magnetic fields, forces on currents, induction, generators and transformers.', lessons: ['e-magnetic-fields', 'a-em', 'e-wire-force', 'e-induction', 'e-generators', 'e-solenoids', 'e-motors', 'e-lenz', 'e-particle-field', 'e-flux'] }, // 141–145
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced Physics',
    description: 'Heat, fluids, atoms, nuclei and relativity.',
    units: [
      { id: 'advanced-u2', title: 'Temperature and Heat', description: 'Temperature, internal energy, heat transfer, specific heat and changes of state.', lessons: ['a-thermo', 'a-internal', 'a-heat', 'a-convection', 'a-radiation', 'a-specific-heat', 'a-latent', 'a-thermal-expansion', 'a-insulation', 'a-mixtures'] }, // 146–152
      { id: 'advanced-u4', title: 'Gases and Thermodynamics', description: 'The ideal gas model, work done by a gas and the laws of thermodynamics.', lessons: ['a-gas', 'a-gas-work', 'a-engines', 'a-boyle', 'a-kinetic-theory', 'a-heat-pumps'] }, // 153–155
      { id: 'advanced-u7', title: 'Fluids', description: 'Pressure, buoyancy and flowing fluids.', lessons: ['s-pressure', 'a-fluid-pressure', 'a-buoyancy', 'x-fluids', 'a-bernoulli', 'a-viscosity', 'a-hydraulics', 'a-atmosphere'] }, // 156–160
      { id: 'advanced-u3', title: 'Atoms and Quanta', description: 'Atomic structure, energy levels, photons and wave–particle duality.', lessons: ['a-atom', 'a-energy-levels', 'a-modern', 'a-photoelectric', 'a-duality', 'a-xrays', 'a-lasers', 'a-hydrogen'] }, // 161–165
      { id: 'advanced-u5', title: 'Nuclear Physics', description: 'Isotopes, radioactive decay, half-life, fission, fusion and E = mc².', lessons: ['a-isotopes', 'a-nuclear', 'a-half-life', 'a-fission-fusion', 'a-mass-energy', 'a-radiation-types', 'a-decay-equations', 'a-radiation-safety', 'a-nuclear-power', 'a-dating'] }, // 166–170
      { id: 'advanced-u6', title: 'Relativity and Modern Models', description: 'Frames of reference, the speed of light, time dilation and length contraction.', lessons: ['a-relativity', 'a-light-speed', 'a-time-dilation', 'a-length-contraction', 'a-models', 'a-relativistic-energy', 'a-particles', 'a-antimatter'] }, // 171–175
    ],
  },
  {
    id: 'aerospace',
    title: 'Aerospace and Space Physics',
    description: 'Flight, rockets, orbits and missions: physics the way engineers use it.',
    units: [
      { id: 'aerospace-u3', title: 'Flight', description: 'The forces on an aircraft and how pilots use them.', lessons: ['x-flight', 'x-lift', 'x-drag', 'x-propulsion', 'x-stability', 'x-level', 'x-climb', 'x-turning', 'x-airspeed', 'x-standard-atmosphere', 'x-aerofoils', 'x-stall', 'x-takeoff', 'x-landing', 'x-gliding', 'x-mach'] }, // 176–184
      { id: 'aerospace-u1', title: 'Rocket Propulsion', description: 'Thrust, momentum, launch, the rocket equation and staging.', lessons: ['x-thrust', 'x-rocket-momentum', 'x-launch', 'x-deltav', 'x-stages', 'x-rocket-engines', 'x-propellants', 'x-impulse', 'x-model-rockets', 'x-electric-propulsion'] }, // 185–189
      { id: 'aerospace-u2', title: 'Orbits', description: 'Gravity above Earth, orbital speed, circular and elliptical orbits, energy and escape.', lessons: ['x-gravity-altitude', 'a-orbits', 'x-orbital-speed', 'x-circular-orbits', 'x-elliptical', 'x-orbital-energy', 'x-escape', 'x-kepler-laws', 'x-weighing-planets', 'x-geostationary', 'x-leo', 'x-gravity-assist'] }, // 190–196
      { id: 'aerospace-u4', title: 'Space Missions', description: 'Weightlessness, re-entry, satellites and planning a journey through space.', lessons: ['x-weightless', 'x-reentry', 'x-spacecraft', 'x-mission', 'x-space-environment', 'x-life-support', 'x-spacesuits', 'x-artificial-gravity', 'x-mars-landing', 'x-space-telescopes', 'x-solar-sails', 'x-space-debris'] }, // 197–200
    ],
  },
];

/** Course sizes the map promises. */
export const COURSE_TOTALS: Record<string, number> = { foundations: 30, mechanics: 55, statics: 50, waves: 50, electricity: 50, advanced: 50, aerospace: 50 };
