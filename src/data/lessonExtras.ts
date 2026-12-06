import type { Question } from '../types';

/** Learning objectives ("you will be able to…") and a real-world hook for every lesson. */
export const LESSON_EXTRAS: Record<string, { objectives: string[]; realWorld: string }> = {
  'f-intro': { objectives: ['Describe what physics studies', 'Tell a testable hypothesis from an opinion', 'Use v = d / t for a simple calculation'], realWorld: 'Weather forecasts, GPS and medical scanners all exist because someone tested a prediction against measurements.' },
  'f-quantities': { objectives: ['Explain why every measurement needs a unit', 'Tell base quantities from derived ones', 'Calculate density'], realWorld: 'A recipe that says "add 5" is useless — 5 grams or 5 cups? Physics is strict about this for the same reason.' },
  'f-si': { objectives: ['Use SI prefixes from nano to mega', 'Convert between units, including km/h and m/s', 'Break a derived unit into base units'], realWorld: 'A $125 million Mars probe was lost in 1999 because two teams used different units for the same number.' },
  'f-measurement': { objectives: ['Distinguish accuracy from precision', 'Identify random and systematic errors', 'Calculate a mean and a percentage uncertainty'], realWorld: 'A bathroom scale that always reads 2 kg heavy is perfectly consistent — and always wrong.' },
  'f-vectors': { objectives: ['Classify quantities as scalars or vectors', 'Add perpendicular vectors', 'Resolve a vector into components'], realWorld: 'A pilot flying north in a crosswind does not travel north: wind and airspeed add as vectors.' },
  'm-displacement': { objectives: ['Distinguish distance from displacement', 'Calculate displacement with signs'], realWorld: 'After a 5 km run that ends at your front door, your fitness app shows 5 km — your displacement is zero.' },
  'm-velocity': { objectives: ['Calculate average speed and velocity', 'Explain why constant speed does not mean constant velocity', 'Read velocity from a position–time graph'], realWorld: 'A speed camera measures speed; an air-traffic controller needs velocity, because direction matters.' },
  'm-acceleration': { objectives: ['Define acceleration and calculate it', 'Choose the right equation of motion', 'Interpret negative acceleration correctly'], realWorld: 'A car’s 0–100 km/h time is just its average acceleration in disguise.' },
  'm-graphs': { objectives: ['Find velocity and acceleration from slopes', 'Find displacement from the area under a v–t graph', 'Describe motion from a graph'], realWorld: 'Every fitness tracker and flight recorder stores motion as graphs like these.' },
  'm-newton': { objectives: ['State and apply Newton’s three laws', 'Use F = ma with the resultant force', 'Distinguish mass from weight'], realWorld: 'Seat belts exist because of the first law: your body keeps moving when the car stops.' },
  'm-friction': { objectives: ['Distinguish static from kinetic friction', 'Calculate friction from μ and the normal force', 'Find acceleration when friction acts'], realWorld: 'Anti-lock brakes keep tyres gripping (static friction) because skidding (kinetic friction) stops you more slowly.' },
  'm-momentum': { objectives: ['Calculate momentum and impulse', 'Apply conservation of momentum to a collision', 'Explain how longer impact times reduce force'], realWorld: 'Crumple zones and airbags save lives by stretching a collision from milliseconds to tenths of a second.' },
  'm-energy': { objectives: ['Calculate work, kinetic and potential energy', 'Apply conservation of energy', 'Calculate power'], realWorld: 'A roller coaster needs a motor only for the first hill; after that it trades height for speed and back.' },
  's-forces': { objectives: ['Identify contact and non-contact forces', 'Draw and read free-body diagrams', 'Find a resultant force'], realWorld: 'Engineers draw a free-body diagram of every bridge joint before a single bolt is ordered.' },
  's-moments': { objectives: ['Calculate the moment of a force', 'Explain how levers multiply force'], realWorld: 'A longer spanner loosens a stuck nut with the same push, because the moment is bigger.' },
  's-equilibrium': { objectives: ['State both conditions for equilibrium', 'Apply the principle of moments to find unknown forces'], realWorld: 'A crane stays upright because its counterweight balances the moment of the load.' },
  's-com': { objectives: ['Explain what the centre of mass is', 'Locate it by symmetry or by calculation'], realWorld: 'High-jumpers arch their backs so their centre of mass passes under the bar while their body goes over it.' },
  's-stability': { objectives: ['Predict when an object will topple', 'Explain what makes an object stable'], realWorld: 'Double-decker buses are tilt-tested to 28° with weights on the top deck before they may carry passengers.' },
  's-pressure': { objectives: ['Calculate pressure from force and area', 'Calculate pressure at a depth in a liquid', 'Explain why liquid pressure does not depend on container shape'], realWorld: 'Dams are built far thicker at the bottom, where the water pressure is greatest.' },
  's-hooke': { objectives: ['Apply Hooke’s law', 'Identify the limit of proportionality on a graph', 'Calculate elastic potential energy'], realWorld: 'A bathroom scale is a spring: your weight is read off from how far it compresses.' },
  'w-properties': { objectives: ['Explain that waves carry energy, not matter', 'Distinguish transverse from longitudinal waves', 'Relate frequency and period'], realWorld: 'A stadium "Mexican wave" travels round the ground while every spectator stays in their own seat.' },
  'w-frequency': { objectives: ['Use the wave equation v = fλ', 'Predict how wavelength changes with frequency'], realWorld: 'Radio stations are named by frequency; the aerial length that picks them up is set by the wavelength.' },
  'w-sound': { objectives: ['Describe sound as a longitudinal wave', 'Link pitch to frequency and loudness to amplitude', 'Calculate distances from echoes'], realWorld: 'Bats, submarines and pregnancy scans all measure distance by timing echoes.' },
  'w-speed': { objectives: ['Explain what sets the speed of a wave', 'Describe what changes when a wave enters a new medium'], realWorld: 'Counting seconds between lightning and thunder tells you how far away the storm is.' },
  'w-shm': { objectives: ['Describe simple harmonic motion', 'Calculate the period of a mass on a spring', 'Describe the energy changes in an oscillation'], realWorld: 'Quartz watches keep time with a crystal oscillating 32 768 times a second.' },
  'w-refraction': { objectives: ['Apply Snell’s law', 'Calculate a critical angle', 'Explain total internal reflection'], realWorld: 'Almost all internet traffic crosses oceans as light trapped in glass fibres by total internal reflection.' },
  'w-interference': { objectives: ['Explain constructive and destructive interference', 'Use path difference to predict maxima and minima', 'Describe when diffraction is significant'], realWorld: 'Noise-cancelling headphones play an "anti-sound" that interferes destructively with the noise.' },
  'e-charge': { objectives: ['Describe how objects become charged', 'Apply Coulomb’s law qualitatively', 'Use Q = ne'], realWorld: 'The crackle when you pull off a jumper is millions of electrons jumping back.' },
  'e-current': { objectives: ['Define current and voltage', 'Use I = Q / t and V = W / Q', 'Connect ammeters and voltmeters correctly'], realWorld: 'A phone charger’s "5 V, 2 A" label tells you the energy per charge and the charge per second.' },
  'e-resistance': { objectives: ['Explain what resistance is', 'Predict how length, thickness and temperature affect it'], realWorld: 'Thin extension leads get warm with heavy appliances: thin wire means more resistance.' },
  'e-ohm': { objectives: ['Apply V = IR', 'Read resistance from an I–V graph', 'Calculate electrical power'], realWorld: 'A fuse rating is chosen with P = VI: a 2300 W kettle on 230 V draws 10 A.' },
  'e-circuits': { objectives: ['Compare series and parallel circuits', 'Calculate combined resistance', 'Apply the junction rule'], realWorld: 'Homes are wired in parallel so that one blown bulb does not put out every light.' },
  'a-gravitation': { objectives: ['Apply the inverse-square law of gravitation', 'Calculate g for a planet', 'Explain weightlessness in orbit'], realWorld: 'The same law that drops an apple also sets the length of the month.' },
  'a-circular': { objectives: ['Explain why circular motion needs a centripetal force', 'Calculate centripetal acceleration and force'], realWorld: 'On a wet roundabout, friction can no longer supply the centripetal force — and the car goes straight on.' },
  'a-thermo': { objectives: ['Distinguish heat from temperature', 'Use Q = mcΔT', 'State the first and second laws'], realWorld: 'Coastal cities have milder weather than inland ones because water’s huge heat capacity evens out temperatures.' },
  'a-em': { objectives: ['Describe the magnetic field of a current', 'Calculate the force on a current-carrying wire', 'Explain electromagnetic induction'], realWorld: 'Every power station, whatever its fuel, makes electricity by spinning a coil in a magnetic field.' },
  'a-modern': { objectives: ['Explain the photoelectric effect with photons', 'Calculate photon energy', 'Describe wave–particle duality'], realWorld: 'Solar panels and phone cameras work only because light arrives in photons.' },
  'a-gas': { objectives: ['Explain gas pressure with particles', 'Apply the gas laws using kelvin', 'Use pV = nRT'], realWorld: 'A bicycle pump gets warm and a spray can gets cold for the same reason: compressing or expanding a gas.' },
  'a-heat': { objectives: ['Describe conduction, convection and radiation', 'Calculate a rate of conduction', 'Explain how insulation works'], realWorld: 'A vacuum flask blocks all three: a vacuum stops conduction and convection, silvering stops radiation.' },
  'a-orbits': { objectives: ['Explain an orbit as free fall', 'Calculate circular orbit speed and period', 'Describe elliptical orbits and escape'], realWorld: 'GPS satellites are placed 20 200 km up precisely so that each one orbits twice a day.' },
  'a-nuclear': { objectives: ['Describe the structure of the nucleus', 'Compare alpha, beta and gamma radiation', 'Calculate with half-lives'], realWorld: 'Carbon dating reads the age of a wooden tool from how much carbon-14 has decayed.' },
};

/**
 * Extra questions that appear only in unit challenges. They use the step-ordering and
 * error-detection formats, which test method rather than recall.
 */
export const UNIT_CHALLENGE_EXTRAS: Record<string, Question[]> = {
  'foundations-u1': [
    { id: 'ch-f1-order', type: 'order', prompt: 'Put the stages of a scientific investigation in order.', items: ['Observe something and ask a question', 'Propose a testable hypothesis', 'Predict what an experiment should show', 'Run the experiment and collect data', 'Compare the data with the prediction'], explanation: 'Each stage depends on the one before: you cannot predict without a hypothesis, or compare without data.', hint: 'What must exist before you can make a prediction?' },
  ],
  'foundations-u2': [
    { id: 'ch-f2-spot', type: 'spot', errorClass: 'unit', prompt: 'A student converts 90 km/h to m/s. Which line contains the mistake?', lines: ['90 km/h = 90 × 1000 m per hour', '= 90 000 m per hour', '= 90 000 / 60 m/s', '= 1500 m/s'], answer: 2, explanation: 'One hour is 3600 s, not 60 s. 90 000 / 3600 = 25 m/s. A car at 1500 m/s would be faster than a rifle bullet — always sanity-check the size of an answer.', hint: 'How many seconds are in an hour?' },
  ],
  'mechanics-u1': [
    { id: 'ch-m1-order', type: 'order', prompt: 'A car accelerates from rest at 2 m/s² for 5 s. Put the steps for finding the distance in order.', items: ['List the knowns: u = 0, a = 2 m/s², t = 5 s', 'Choose the equation without v:  s = ut + ½at²', 'Substitute:  s = 0 + ½ × 2 × 5²', 'Calculate:  s = 25 m'], explanation: 'Listing knowns first tells you which equation fits: the one that contains u, a, t and the unknown s.', hint: 'You cannot choose an equation before you know what you have.' },
    { id: 'ch-m1-spot', type: 'spot', errorClass: 'sign', prompt: 'A ball is thrown upwards at 15 m/s (take up as positive, g = 10 m/s²). Find its velocity after 2 s. Which line is wrong?', lines: ['v = u + at', 'u = +15 m/s,  a = +10 m/s²', 'v = 15 + 10 × 2', 'v = 35 m/s'], answer: 1, explanation: 'With up as positive, gravity’s acceleration is a = −10 m/s². Then v = 15 − 20 = −5 m/s: the ball is already on its way down.', hint: 'Which way does gravity accelerate the ball?' },
  ],
  'mechanics-u2': [
    { id: 'ch-m2-spot', type: 'spot', errorClass: 'conceptual', prompt: 'A 10 kg box is pushed with 50 N against 20 N of friction. A student finds the acceleration. Which line is wrong?', lines: ['F = m · a', 'F = 50 N', 'a = 50 / 10', 'a = 5 m/s²'], answer: 1, explanation: 'F in Newton’s second law is the RESULTANT force: 50 − 20 = 30 N. So a = 30 / 10 = 3 m/s².', hint: 'Which force belongs in F = ma?' },
  ],
  'mechanics-u3': [
    { id: 'ch-m3-order', type: 'order', prompt: 'A ball is dropped from a height. Put the steps for finding its speed at the ground using energy in order.', items: ['Energy is conserved: GPE lost = KE gained', 'm·g·h = ½·m·v²', 'Cancel m and rearrange:  v² = 2·g·h', 'v = √(2gh)'], explanation: 'Starting from the conservation statement makes the algebra follow naturally — and shows the mass cancels.', hint: 'Begin with the principle, not the formula.' },
  ],
  'statics-u1': [
    { id: 'ch-s1-order', type: 'order', prompt: 'A uniform beam rests on two supports with a load on it. Put the steps for finding the support forces in order.', items: ['Draw a free-body diagram with every force', 'Take moments about one support to remove its force', 'Solve for the other support force', 'Use ΣF = 0 to find the remaining force'], explanation: 'Choosing the pivot at an unknown force removes it from the moment equation, leaving one unknown.', hint: 'Where should the pivot go to make the equation simplest?' },
  ],
  'statics-u2': [
    { id: 'ch-s2-spot', type: 'spot', prompt: 'Masses of 4 kg at x = 0 m and 1 kg at x = 5 m. A student finds the centre of mass. Which line is wrong?', lines: ['x_cm = (m₁x₁ + m₂x₂) / (m₁ + m₂)', '= (4 × 0 + 1 × 5) / (4 + 1)', '= 5 / 2', '= 2.5 m'], answer: 2, explanation: 'The total mass is 4 + 1 = 5 kg, so x_cm = 5 / 5 = 1 m — close to the heavier mass, as it must be. 2.5 m is the midpoint, which only applies to equal masses.', hint: 'Check the denominator.' },
  ],
  'statics-u3': [
    { id: 'ch-s3-spot', type: 'spot', errorClass: 'unit', prompt: 'A 300 N box has a base of 50 cm × 40 cm. A student finds the pressure on the floor. Which line is wrong?', lines: ['p = F / A', 'A = 50 × 40 = 2000', 'p = 300 / 2000', 'p = 0.15 Pa'], answer: 1, explanation: 'The area must be in m²: 0.50 m × 0.40 m = 0.20 m². Then p = 300 / 0.20 = 1500 Pa.', hint: 'What units must the area be in for an answer in pascals?' },
  ],
  'waves-u1': [
    { id: 'ch-w1-spot', type: 'spot', errorClass: 'unit', prompt: 'A radio wave has a frequency of 200 kHz and travels at 3 × 10⁸ m/s. A student finds the wavelength. Which line is wrong?', lines: ['λ = v / f', 'f = 200 kHz = 200 Hz', 'λ = 3 × 10⁸ / 200', 'λ = 1.5 × 10⁶ m'], answer: 1, explanation: 'kilo means 10³: 200 kHz = 200 000 Hz. Then λ = 3 × 10⁸ / 2 × 10⁵ = 1500 m.', hint: 'What does the prefix k stand for?' },
  ],
  'waves-u2': [
    { id: 'ch-w2-order', type: 'order', prompt: 'A ship uses sonar to find the depth of the sea. Put the steps in order.', items: ['Send a sound pulse and time until the echo returns', 'Total distance travelled = speed × time', 'Halve it, because the pulse went down and back', 'State the depth'], explanation: 'Forgetting to halve the distance is the classic echo mistake.', hint: 'The pulse makes a round trip.' },
  ],
  'waves-u3': [
    { id: 'ch-w3-spot', prompt: 'Light goes from water (n = 1.33) into air (n = 1.00) at 60° to the normal. A student calculates the refraction angle. Which line shows the problem?', type: 'spot', lines: ['n₁ sin θ₁ = n₂ sin θ₂', 'sin θ₂ = 1.33 × sin 60° / 1.00', 'sin θ₂ = 1.15', 'θ₂ = 90°'], answer: 3, explanation: 'A sine cannot exceed 1, so no refraction angle exists: 60° is above the critical angle (48.6°) and the light is totally internally reflected. Writing 90° ignores what the mathematics is telling you.', hint: 'What is the largest value a sine can have?' },
  ],
  'electricity-u1': [
    { id: 'ch-e1-order', type: 'order', prompt: 'A 2 A current flows for 1 minute. Put the steps for finding the number of electrons that pass in order.', items: ['Convert the time: 1 min = 60 s', 'Find the charge: Q = I·t = 120 C', 'Divide by the charge of one electron: n = Q / e', 'n = 120 / 1.6 × 10⁻¹⁹ = 7.5 × 10²⁰ electrons'], explanation: 'Charge links current to the number of electrons, so it must be found first.', hint: 'Which quantity connects current to electrons?' },
  ],
  'electricity-u2': [
    { id: 'ch-e2-spot', prompt: 'A 6 Ω and a 3 Ω resistor are connected in parallel. A student finds the total resistance. Which line is wrong?', type: 'spot', errorClass: 'algebra', lines: ['1/R = 1/R₁ + 1/R₂', '1/R = 1/6 + 1/3', '1/R = 1/2', 'R = 0.5 Ω'], answer: 3, explanation: '1/R = 1/2 means R = 2 Ω. The student forgot to take the reciprocal at the end. Check: the answer must be smaller than the smallest resistor (3 Ω) but 0.5 Ω is suspiciously tiny.', hint: 'The third line gives 1/R, not R.' },
  ],
  'advanced-u1': [
    { id: 'ch-a1-spot', type: 'spot', errorClass: 'substitution', prompt: 'A satellite orbits 400 km above the Earth (radius 6400 km). A student finds g at that height using g = GM/r². Which line is wrong?', lines: ['g = GM / r²', 'GM = 4.0 × 10¹⁴ m³/s²', 'r = 400 km = 4.0 × 10⁵ m', 'g = 4.0 × 10¹⁴ / (4.0 × 10⁵)²'], answer: 2, explanation: 'r is measured from the CENTRE of the Earth: r = 6400 + 400 = 6800 km = 6.8 × 10⁶ m, giving g ≈ 8.7 N/kg.', hint: 'From where is r measured?' },
  ],
  'advanced-u2': [
    { id: 'ch-a2-order', type: 'order', prompt: 'Put the steps for finding the energy needed to heat water in order.', items: ['Find the temperature change ΔT = T_final − T_initial', 'Write Q = m·c·ΔT', 'Substitute mass, specific heat capacity and ΔT', 'Calculate and give the answer in joules'], explanation: 'The formula needs the CHANGE in temperature, so that comes first.', hint: 'Which quantity is not given directly in the question?' },
  ],
  'advanced-u3': [
    { id: 'ch-a3-spot', type: 'spot', errorClass: 'conceptual', prompt: 'Light below the threshold frequency shines on a metal. A student reasons about making electrons escape. Which line is wrong?', lines: ['Each photon has energy E = hf', 'One electron absorbs one photon', 'A brighter beam delivers more energy to each electron', 'So bright enough light will always free electrons'], answer: 2, explanation: 'Brightness means more photons per second, not more energy per photon. Each electron still receives only hf, which is too small. Only a higher frequency works.', hint: 'What does brightness change — the number of photons or their energy?' },
  ],
  'advanced-u4': [
    { id: 'ch-a4-spot', type: 'spot', errorClass: 'unit', prompt: 'A fixed volume of gas at 100 kPa is heated from 20 °C to 80 °C. A student finds the new pressure. Which line is wrong?', lines: ['p₁ / T₁ = p₂ / T₂', 'p₂ = p₁ × T₂ / T₁', 'p₂ = 100 × 80 / 20', 'p₂ = 400 kPa'], answer: 2, explanation: 'Temperatures must be in kelvin: 293 K and 353 K. p₂ = 100 × 353 / 293 ≈ 120 kPa.', hint: 'Which temperature scale do the gas laws need?' },
  ],
  'advanced-u5': [
    { id: 'ch-a5-order', type: 'order', prompt: 'Put the steps for finding how much of a radioactive sample remains in order.', items: ['Find the number of half-lives: n = t / T½', 'Work out the fraction remaining: (½)ⁿ', 'Multiply the starting amount by that fraction', 'State the remaining amount with its unit'], explanation: 'Counting half-lives first turns the problem into repeated halving.', hint: 'How many times does the sample halve?' },
  ],
  'foundations-u3': [
    { id: 'ch-f3-spot', type: 'spot', errorClass: 'algebra', prompt: 'A student multiplies (4.0 × 10⁵) × (2.0 × 10⁻³). Which line contains the mistake?', lines: ['(4.0 × 10⁵) × (2.0 × 10⁻³)', '4.0 × 2.0 = 8.0', '10⁵ × 10⁻³ = 10⁸', 'Answer: 8.0 × 10⁸'], answer: 2, explanation: 'Powers are added when multiplying: 5 + (−3) = 2, so 10⁵ × 10⁻³ = 10². The answer is 8.0 × 10². The student added 3 instead of −3.', hint: 'Add the powers, keeping their signs.' },
  ],
  'mechanics-u4': [
    { id: 'ch-m4-order', type: 'order', prompt: 'Put the steps for finding the range of a projectile on level ground in order.', items: ['Resolve the launch velocity into vₓ and vᵧ', 'Use the vertical motion to find the time of flight', 'Multiply vₓ by the time of flight', 'State the range in metres'], explanation: 'The vertical motion decides how long the projectile is in the air; only then can the horizontal motion tell you how far it goes.', hint: 'Which motion sets the time in the air?' },
  ],
  'waves-u4': [
    { id: 'ch-w4-spot', type: 'spot', errorClass: 'algebra', prompt: 'An object is 45 cm from a converging lens with f = 15 cm. A student finds the image distance. Which line contains the mistake?', lines: ['1/v = 1/f − 1/u', '1/v = 1/15 − 1/45', '1/v = 2/45', 'v = 2/45 = 0.044 cm'], answer: 3, explanation: 'The last step must turn the fraction upside down: v = 45 / 2 = 22.5 cm. Leaving it as 2/45 gives 1/v, not v.', hint: 'The equation gives 1/v. What is still to be done?' },
  ],
  'electricity-u3': [
    { id: 'ch-e3-spot', type: 'spot', errorClass: 'substitution', prompt: 'A 200 μF capacitor is charged to 50 V. A student calculates the stored energy. Which line contains the mistake?', lines: ['E = ½CV²', 'C = 200 μF = 200 × 10⁻⁶ F', 'E = ½ × 200 × 10⁻⁶ × 50', 'E = 0.005 J'], answer: 2, explanation: 'The voltage must be squared: E = ½ × 200 × 10⁻⁶ × 50² = 0.25 J. Using 50 instead of 2500 gives an answer 50 times too small.', hint: 'Compare the third line with the formula in the first.' },
  ],
  'advanced-u6': [
    { id: 'ch-a6-order', type: 'order', prompt: 'Put the steps for finding the maximum efficiency of a heat engine in order.', items: ['Convert both temperatures to kelvin', 'Divide the cold temperature by the hot temperature', 'Subtract the result from 1', 'Multiply by 100 to give a percentage'], explanation: 'The Carnot formula only works with absolute temperatures, so the conversion to kelvin must come first.', hint: 'Which temperature scale does the Carnot formula need?' },
  ],
  'aerospace-u1': [
    { id: 'ch-x1-spot', type: 'spot', errorClass: 'formula', prompt: 'A stage has vₑ = 3000 m/s, m₀ = 60 t and m₁ = 20 t. A student calculates its Δv. Which line contains the mistake?', lines: ['Δv = vₑ · ln(m₀ / m₁)', 'm₀ / m₁ = 60 / 20 = 3', 'Δv = 3000 × 3', 'Δv = 9000 m/s'], answer: 2, explanation: 'The logarithm was left out. Δv = 3000 × ln 3 = 3000 × 1.10 ≈ 3300 m/s — far less than 9000 m/s.', hint: 'Compare the third line with the formula in the first.' },
  ],
  'aerospace-u2': [
    { id: 'ch-x2-order', type: 'order', prompt: 'Put the steps of the derivation of escape speed in order.', items: ['To escape, the object must reach a great distance with no speed left', 'Kinetic energy at launch = energy needed to climb out: ½mv² = GMm / r', 'Cancel m and rearrange: v² = 2GM / r', 'Take the square root: v = √(2GM / r)'], explanation: 'The physics is an energy balance; the algebra that follows shows that the mass of the object cancels.', hint: 'Start with the physical idea, then write the energy equation.' },
  ],
  'aerospace-u3': [
    { id: 'ch-x3-spot', type: 'spot', errorClass: 'substitution', prompt: 'A wing of area 20 m² flies at 60 m/s in air of density 1.2 kg/m³ with C_L = 0.5. A student calculates the lift. Which line contains the mistake?', lines: ['L = ½ρv²SC_L', 'v² = 60² = 3600 m²/s²', 'L = ½ × 1.2 × 60 × 20 × 0.5', 'L = 360 N'], answer: 2, explanation: 'The speed was not squared in the substitution. L = ½ × 1.2 × 3600 × 20 × 0.5 = 21 600 N.', hint: 'Which value from the second line was not used?' },
  ],
};
