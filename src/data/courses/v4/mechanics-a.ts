import type { Lesson, Question } from '../../../types';

/** Mechanics, map numbers 21, 23, 24, 25, 26. */
export const lessons: Lesson[] = [
  {
    id: 'm-position',
    title: 'Position and Reference Frames',
    tagline: 'Where is it? That depends on where you measure from',
    level: 1,
    concepts: [
      { heading: 'An origin and a direction', body: 'To give a **position** you need a **reference point** (the origin, x = 0) and a **positive direction**. A shop 300 m east of your school is at **x = +300 m** if the school is the origin and east is positive; a bus stop 200 m west is at **x = −200 m**.' },
      { heading: 'Reference frames', body: 'A **reference frame** is the origin, directions and clock you measure with. A passenger sitting on a moving train is **at rest** in the train’s frame but moving at 30 m/s in the ground’s frame. Neither is wrong: you must say which frame you use.' },
      { heading: 'Changing position', body: 'When an object moves, its new position is its old position plus the change: **x = x₀ + Δx**. Moving from x = −200 m by +500 m brings you to x = +300 m. Signs keep track of direction automatically.' },
    ],
    formulas: [
      {
        name: 'New position after a change',
        expr: 'x = x₀ + Δx',
        vars: [
          { sym: 'x', meaning: 'new position', unit: 'm' },
          { sym: 'x₀', meaning: 'starting position', unit: 'm' },
          { sym: 'Δx', meaning: 'change in position (signed)', unit: 'm' },
        ],
        note: 'Positions and changes are measured from the same origin with the same positive direction.',
      },
    ],
    visual: { kind: 'displacement-path', caption: 'Walk the route. Positions are measured from the start, and the straight arrow shows the change in position.' },
    worked: {
      title: 'A walk along a street',
      steps: ['Origin: the school; east is positive', 'Start at the bus stop: x₀ = −200 m', 'Walk 500 m east: Δx = +500 m', 'x = −200 + 500 = +300 m: you are at the shop'],
    },
    objectives: ['Describe a position with an origin and a sign', 'Explain what a reference frame is', 'Find a new position from a starting position and a change'],
    realWorld: 'GPS gives your position in a reference frame fixed to the Earth; flight controllers also track planes relative to the airport.',
    questions: [
      { id: 'm-position-q0', type: 'mcq', predict: true, prompt: 'Predict first: you sit still in a seat on a moving train. Are you moving?', options: ['Yes — I move relative to the station platform', 'No — I stay still relative to my seat', 'Both: it depends on what I compare my position with'], answer: 2, explanation: 'Motion is always relative to something. You are at rest relative to the seat and moving relative to the platform — this lesson calls that choice a reference frame.', hint: 'Compared with what?' },
      { id: 'm-position-q1', type: 'mcq', prompt: 'With the library as the origin and north as positive, a café is 150 m south of the library. What is its position?', options: ['−150 m', '+150 m', '0 m', '−300 m'], optionFeedback: [null, 'Let’s check the direction. North is positive. Which sign tells us the café is south of the library?', 'Zero would put the café at the library itself. How far from the library is it, and in which direction?', 'The café is 150 m from the library, not 300 m. Measure from the origin, the library.'], answer: 0, explanation: 'South is the negative direction, so the café is at x = −150 m.', hint: 'Which direction was chosen as positive?' },
      { id: 'm-position-q2', type: 'numeric', prompt: 'A runner starts at x = −40 m and moves +120 m along the track. What is the runner’s new position?', answer: 80, unit: 'm', steps: ['x = x₀ + Δx', 'x = −40 m + 120 m', 'x = +80 m'], explanation: 'Adding the change to the start gives +80 m: 80 m on the positive side of the origin.', hint: 'Add the signed change to the starting position.' },
      { id: 'm-position-q3', type: 'truefalse', prompt: 'A passenger asleep on a moving train is at rest in the train’s reference frame.', answer: true, explanation: 'Relative to the train the passenger does not move. Relative to the ground they move with the train. Motion is always described in some frame.', hint: 'Relative to what is the passenger moving?' },
      { id: 'm-position-q4', type: 'mcq', prompt: 'Two students describe the same ball. One says it is at x = 3 m, the other says x = −2 m. How can both be right?', options: ['They chose different origins or directions', 'One of them must have measured wrongly', 'Positions are random', 'The ball is in two places'], answer: 0, explanation: 'A position only has meaning relative to a chosen origin and direction. Different choices give different numbers for the same place.', hint: 'Where is x = 0 for each of them?' },
      { id: 'm-position-q5', type: 'fill', prompt: 'A lift starts at floor height x₀ = 12 m (up is positive) and moves down 9 m.', sentence: 'New height x = ___ m', answer: 3, unit: 'm', explanation: 'Moving down is a negative change: x = 12 + (−9) = 3 m.', hint: 'Down is the negative direction.' },
    ],
    review: ['A position needs an origin and a positive direction.', 'A reference frame is what you measure motion relative to.', 'x = x₀ + Δx, with signs.'],
  },
  {
    id: 'm-speed',
    title: 'Speed',
    tagline: 'How fast, without caring which way',
    level: 1,
    concepts: [
      { heading: 'Speed is a rate', body: '**Speed** is the distance travelled per unit of time: **v = d / t**. A cyclist who covers 150 m in 30 s has a speed of 5 m/s. Speed is a **scalar**: it has a size but no direction, and it is never negative.' },
      { heading: 'Units', body: 'The SI unit is **m/s**. Road speeds use **km/h**: 1 km/h = 1000 m / 3600 s, so to go from km/h to m/s **divide by 3.6**, and from m/s to km/h **multiply by 3.6**. 90 km/h is 25 m/s.' },
      { heading: 'Instantaneous speed', body: 'A speedometer shows **instantaneous speed**: the speed at one moment, measured over a very short time. It can differ a lot from the speed averaged over a whole trip.' },
    ],
    formulas: [
      {
        name: 'Speed',
        expr: 'v = d / t',
        vars: [
          { sym: 'v', meaning: 'speed', unit: 'm/s' },
          { sym: 'd', meaning: 'distance travelled', unit: 'm' },
          { sym: 't', meaning: 'time taken', unit: 's' },
        ],
        note: 'Gives the speed over the time t. If the speed changes, the result is an average over that time.',
      },
    ],
    visual: { kind: 'motion-graph', caption: 'Change the speed and watch the position–time line. A steeper line means a greater speed.', params: { a: 0, v0: 3 } },
    worked: {
      title: 'A motorway speed in m/s',
      steps: ['Speed: 108 km/h', 'Divide by 3.6 to get m/s', '108 / 3.6 = 30', 'v = 30 m/s'],
    },
    objectives: ['Calculate speed from distance and time', 'Convert between m/s and km/h', 'Tell instantaneous speed from speed over a time interval'],
    realWorld: 'Speed cameras on some roads measure average speed between two cameras kilometres apart, not just the instantaneous speed.',
    questions: [
      { id: 'm-speed-q1', type: 'numeric', prompt: 'A cyclist covers 150 m in 30 s. What is the speed?', answer: 5, unit: 'm/s', steps: ['v = d / t', 'v = 150 m / 30 s', 'v = 5 m/s'], explanation: 'Distance divided by time: 150 / 30 = 5 m/s.', hint: 'Divide the distance by the time.' },
      { id: 'm-speed-q2', type: 'fill', prompt: 'A car travels at 72 km/h.', sentence: 'Speed = ___ m/s', answer: 20, unit: 'm/s', explanation: 'Divide by 3.6: 72 / 3.6 = 20 m/s.', hint: 'From km/h to m/s, divide by 3.6.', mistake: '259 m/s comes from multiplying by 3.6 instead of dividing.' },
      { id: 'm-speed-q3', type: 'truefalse', prompt: 'Speed can be negative when an object moves backwards.', answer: false, explanation: 'Speed has no direction, so it is never negative. Direction (and a sign) belong to velocity.', hint: 'Is speed a scalar or a vector?' },
      { id: 'm-speed-q4', type: 'mcq', prompt: 'How long does it take to walk 1.2 km at 1.5 m/s?', options: ['800 s', '1.8 s', '0.8 s', '1800 s'], answer: 0, explanation: 't = d / v = 1200 m / 1.5 m/s = 800 s, a little over 13 minutes.', hint: 'Convert km to m, then use t = d / v.', mistake: '0.8 s forgets to convert kilometres to metres.' },
      { id: 'm-speed-q5', type: 'mcq', prompt: 'A car’s speedometer reads 50 km/h. What is it showing?', options: ['The instantaneous speed', 'The average speed for the whole trip', 'The velocity', 'The distance travelled'], answer: 0, explanation: 'A speedometer measures speed over a very short moment: the instantaneous speed. It shows no direction.', hint: 'Does the reading change from moment to moment?' },
    ],
    review: ['Speed = distance ÷ time, a scalar.', 'km/h ÷ 3.6 = m/s; m/s × 3.6 = km/h.', 'Instantaneous speed is the speed at one moment.'],
  },
  {
    id: 'm-avg-speed',
    title: 'Average Speed',
    tagline: 'Total distance over total time, stops included',
    level: 1,
    concepts: [
      { heading: 'The whole trip', body: '**Average speed** = **total distance ÷ total time**. Every part of the trip counts, including stops: a 60 km trip that takes 1.5 h, with a 30-minute break, has an average speed of 40 km/h.' },
      { heading: 'Not the average of the speeds', body: 'Driving 60 km at 60 km/h (1 h) and then 60 km at 30 km/h (2 h) gives **120 km in 3 h = 40 km/h**, not 45 km/h. You spend longer at the slower speed, so it counts for more.' },
      { heading: 'What it hides', body: 'An average speed tells you nothing about how the speed changed. Two runners can have the same average speed over a race although one sprinted at the end and the other kept a steady pace.' },
    ],
    formulas: [
      {
        name: 'Average speed',
        expr: 'v_avg = total distance / total time',
        vars: [
          { sym: 'v_avg', meaning: 'average speed', unit: 'm/s or km/h' },
          { sym: 'total distance', meaning: 'all the distance covered', unit: 'm or km' },
          { sym: 'total time', meaning: 'all the time taken, stops included', unit: 's or h' },
        ],
        note: 'Add up distances and times first, then divide once. Do not average the speeds of the separate parts.',
      },
    ],
    visual: { kind: 'displacement-path', caption: 'Walk the route. The path length is the distance used for average speed.' },
    worked: {
      title: 'Two halves at different speeds',
      steps: ['First 60 km at 60 km/h: t₁ = 1 h', 'Next 60 km at 30 km/h: t₂ = 2 h', 'Total: 120 km in 3 h', 'v_avg = 120 / 3 = 40 km/h'],
    },
    objectives: ['Calculate average speed for a trip with several parts', 'Explain why average speed is not the average of the speeds', 'Include stops in the total time'],
    realWorld: 'A train timetable gives a journey time that includes every stop, so the average speed is lower than the train’s cruising speed.',
    questions: [
      { id: 'm-avg-speed-q1', type: 'numeric', prompt: 'A bus travels 30 km in 0.5 h, stops for 0.25 h, then travels 15 km in 0.25 h. What is its average speed?', answer: 45, unit: 'km/h', steps: ['Total distance = 30 + 15 = 45 km', 'Total time = 0.5 + 0.25 + 0.25 = 1.0 h', 'v_avg = 45 / 1.0 = 45 km/h'], explanation: 'The stop adds time but no distance, so it lowers the average: 45 km in 1 h is 45 km/h.', hint: 'Include the stop in the total time.' },
      { id: 'm-avg-speed-q2', type: 'mcq', prompt: 'A car drives 60 km at 60 km/h and then 60 km at 30 km/h. What is its average speed?', options: ['40 km/h', '45 km/h', '50 km/h', '90 km/h'], answer: 0, explanation: 'Times: 1 h and 2 h. 120 km / 3 h = 40 km/h. The slower part lasts longer, so it pulls the average down.', hint: 'Find the time for each part first.', mistake: '45 km/h is the average of 60 and 30, which ignores how long each speed lasted.' },
      { id: 'm-avg-speed-q3', type: 'truefalse', prompt: 'Two runners with the same average speed over a race must have run side by side the whole way.', answer: false, explanation: 'The same average only means the same total distance in the same total time. Their speeds along the way can be very different.', hint: 'What does an average hide?' },
      { id: 'm-avg-speed-q4', type: 'fill', prompt: 'A student walks 1.2 km to school in 15 minutes.', sentence: 'Average speed = ___ km/h', answer: 4.8, unit: 'km/h', explanation: '15 minutes = 0.25 h, and 1.2 km / 0.25 h = 4.8 km/h.', hint: 'Convert 15 minutes into hours.' },
      { id: 'm-avg-speed-q5', type: 'mcq', prompt: 'A cyclist rides 6 km in 20 min and then 6 km in 10 min. What is the average speed?', options: ['24 km/h', '27 km/h', '18 km/h', '36 km/h'], answer: 0, explanation: '12 km in 30 min = 12 km in 0.5 h = 24 km/h.', hint: 'Add the distances and the times, then divide.' },
    ],
    review: ['Average speed = total distance ÷ total time.', 'Stops add time, not distance.', 'Never just average the speeds of the parts.'],
  },
  {
    id: 'm-velocity-dir',
    title: 'Velocity and Direction',
    tagline: 'Speed with a direction attached',
    level: 1,
    concepts: [
      { heading: 'Velocity is a vector', body: '**Velocity** is the rate of change of **position**: displacement ÷ time. It has a size **and** a direction: 12 m/s north, or −3 m/s along a track where the positive direction is east.' },
      { heading: 'Average velocity', body: '**Average velocity** = **Δx / Δt**, the displacement divided by the time. A runner who goes 200 m out and 200 m back in 100 s has an average speed of 4 m/s but an average velocity of **0 m/s**, because the displacement is zero.' },
      { heading: 'The sign is the direction', body: 'Along a line, a negative velocity means moving in the negative direction. A car with v = −15 m/s is moving at 15 m/s the "negative" way; it is not slower than a car at +10 m/s.' },
    ],
    formulas: [
      {
        name: 'Average velocity',
        expr: 'v = Δx / Δt',
        vars: [
          { sym: 'v', meaning: 'average velocity', unit: 'm/s' },
          { sym: 'Δx', meaning: 'displacement (signed)', unit: 'm' },
          { sym: 'Δt', meaning: 'time interval', unit: 's' },
        ],
        note: 'Uses displacement, not distance. Along a line, the sign of v gives the direction.',
      },
    ],
    visual: { kind: 'displacement-path', caption: 'Walk a route that comes back. The displacement — and so the average velocity — can be zero.' },
    worked: {
      title: 'A swimmer’s two lengths',
      steps: ['Pool length 50 m; out and back in 80 s', 'Distance = 100 m, so average speed = 100 / 80 = 1.25 m/s', 'Displacement = 0 m (back at the start)', 'Average velocity = 0 / 80 = 0 m/s'],
    },
    objectives: ['Define velocity as displacement per unit time', 'Calculate average velocity with a sign', 'Explain how average speed and average velocity can differ'],
    realWorld: 'Air traffic control needs each plane’s velocity, not just its speed: two planes at the same speed are only safe if their directions keep them apart.',
    questions: [
      { id: 'm-velocity-dir-q1', type: 'numeric', prompt: 'A car moves from x = 100 m to x = 40 m in 4.0 s. What is its average velocity?', answer: -15, unit: 'm/s', steps: ['Δx = 40 − 100 = −60 m', 'v = Δx / Δt = −60 / 4.0', 'v = −15 m/s'], explanation: 'The car moved 60 m in the negative direction in 4 s: −15 m/s.', hint: 'Displacement is final position minus initial position.', mistake: '+15 m/s loses the direction: the car moved towards smaller x.' },
      { id: 'm-velocity-dir-q2', type: 'mcq', prompt: 'A runner goes 200 m out and 200 m back in 100 s. What are the average speed and average velocity?', options: ['4 m/s and 0 m/s', '4 m/s and 4 m/s', '2 m/s and 0 m/s', '0 m/s and 4 m/s'], answer: 0, explanation: 'Average speed uses the 400 m distance: 4 m/s. Average velocity uses the zero displacement: 0 m/s.', hint: 'Which one uses distance and which one uses displacement?' },
      { id: 'm-velocity-dir-q3', type: 'truefalse', prompt: 'A velocity of −20 m/s is slower than a velocity of +10 m/s.', answer: false, explanation: 'The sign is the direction. −20 m/s is a speed of 20 m/s in the negative direction, which is faster than 10 m/s.', hint: 'Compare the speeds, ignoring the signs.' },
      { id: 'm-velocity-dir-q4', type: 'match', prompt: 'Match each description to the right quantity.', pairs: [{ left: '12 m/s', right: 'Speed' }, { left: '12 m/s east', right: 'Velocity' }, { left: '300 m along a winding path', right: 'Distance' }, { left: '200 m north of the start', right: 'Displacement' }], explanation: 'Speed and distance have only a size; velocity and displacement also have a direction.', hint: 'Which ones include a direction?' },
      { id: 'm-velocity-dir-q5', type: 'fill', prompt: 'A lift goes from 30 m up to 6 m up in 8.0 s (up is positive).', sentence: 'Average velocity = ___ m/s', answer: -3, unit: 'm/s', explanation: 'Δx = 6 − 30 = −24 m, and −24 / 8.0 = −3 m/s: 3 m/s downwards.', hint: 'The lift went down, so expect a negative answer.' },
    ],
    review: ['Velocity = displacement ÷ time, a vector.', 'Average velocity can be zero when average speed is not.', 'The sign of a velocity is its direction, not its size.'],
  },
  {
    id: 'm-relative',
    title: 'Relative Velocity in One Dimension',
    tagline: 'How fast something moves depends on who is watching',
    level: 2,
    concepts: [
      { heading: 'Velocity relative to an observer', body: 'The velocity of A **relative to** B is how A moves as seen by B: **v_AB = v_A − v_B**, with both velocities measured in the same frame (usually the ground) and with signs.' },
      { heading: 'Same direction', body: 'A car at +30 m/s overtakes a truck at +25 m/s. Relative to the truck the car moves at 30 − 25 = **+5 m/s**: it creeps past. To pass a 20 m truck it needs 20 / 5 = 4 s.' },
      { heading: 'Opposite directions', body: 'Cars at +20 m/s and −20 m/s approach each other. The velocity of the first relative to the second is 20 − (−20) = **+40 m/s**: the gap between them shrinks at 40 m/s, which is why head-on collisions are so violent.' },
    ],
    formulas: [
      {
        name: 'Relative velocity along a line',
        expr: 'v_AB = v_A − v_B',
        vars: [
          { sym: 'v_AB', meaning: 'velocity of A relative to B', unit: 'm/s' },
          { sym: 'v_A', meaning: 'velocity of A (ground frame)', unit: 'm/s' },
          { sym: 'v_B', meaning: 'velocity of B (ground frame)', unit: 'm/s' },
        ],
        note: 'Valid for speeds far below the speed of light, with both velocities measured in the same frame and the same positive direction.',
      },
    ],
    visual: { kind: 'vector-add', caption: 'Set A along 0° and B along 180°: adding the reversed velocity of B is the same as subtracting it.' },
    worked: {
      title: 'Overtaking a truck',
      steps: ['Car: +30 m/s; truck: +25 m/s', 'Car relative to truck: 30 − 25 = +5 m/s', 'The car must gain 20 m (the truck’s length)', 't = 20 m / 5 m/s = 4 s'],
    },
    objectives: ['Calculate the velocity of one object relative to another', 'Handle objects moving in the same and opposite directions', 'Use relative velocity to find overtaking and meeting times'],
    realWorld: 'In-flight refuelling works because the tanker and the jet fly at the same velocity: relative to each other they are almost at rest.',
    questions: [
      { id: 'm-relative-q1', type: 'numeric', prompt: 'A train moves at +25 m/s. A passenger walks towards the front at +1.5 m/s relative to the train. What is the passenger’s velocity relative to the ground?', answer: 26.5, unit: 'm/s', steps: ['Velocity relative to the ground = velocity relative to the train + velocity of the train', '= 1.5 + 25', '= +26.5 m/s'], explanation: 'Walking forwards adds to the train’s velocity: 26.5 m/s relative to the ground.', hint: 'Add the passenger’s velocity relative to the train to the train’s velocity.' },
      { id: 'm-relative-q2', type: 'mcq', prompt: 'Two cars drive towards each other, each at 20 m/s relative to the road. How fast does the gap between them shrink?', options: ['40 m/s', '20 m/s', '0 m/s', '10 m/s'], answer: 0, explanation: 'v_AB = 20 − (−20) = 40 m/s. Each second the gap closes by 40 m.', hint: 'Give the second car a negative velocity.' },
      { id: 'm-relative-q3', type: 'fill', prompt: 'A car at 30 m/s overtakes a truck at 25 m/s (same direction). It must gain 20 m to pass.', sentence: 'Time to pass = ___ s', answer: 4, unit: 's', explanation: 'Relative velocity is 5 m/s, and 20 m / 5 m/s = 4 s.', hint: 'Use the relative velocity, not the car’s own velocity.' },
      { id: 'm-relative-q4', type: 'truefalse', prompt: 'Two runners side by side at the same velocity are at rest relative to each other.', answer: true, explanation: 'v_AB = v − v = 0. Each sees the other standing still, although both move relative to the ground.', hint: 'Subtract equal velocities.' },
      { id: 'm-relative-q5', type: 'mcq', prompt: 'A boat moves at +6 m/s relative to the water, and the river flows at −2 m/s. What is the boat’s velocity relative to the bank?', options: ['+4 m/s', '+8 m/s', '−4 m/s', '+3 m/s'], answer: 0, explanation: 'Velocity relative to the bank = velocity relative to the water + velocity of the water = 6 + (−2) = +4 m/s.', hint: 'Add the water’s velocity to the boat’s velocity relative to the water.' },
    ],
    review: ['v_AB = v_A − v_B, measured in the same frame.', 'Same direction: velocities subtract; opposite: closing speeds add.', 'Relative velocity sets overtaking and meeting times.'],
  },
];

/** Unit-challenge method question for "Describing Motion". */
export const challenges: { lessonId: string; question: Question }[] = [
  {
    lessonId: 'm-avg-speed',
    question: { id: 'ch-m5-spot', type: 'spot', prompt: 'A cyclist rides 10 km at 20 km/h and then 10 km at 10 km/h. A student finds the average speed. Which line is wrong?', errorClass: 'conceptual', lines: ['Time for part 1: 10 / 20 = 0.5 h', 'Time for part 2: 10 / 10 = 1.0 h', 'Average speed = (20 + 10) / 2 = 15 km/h', 'So the average speed is 15 km/h'], answer: 2, explanation: 'Average speed is total distance over total time: 20 km / 1.5 h ≈ 13.3 km/h. Averaging the two speeds ignores that the slower part took twice as long.', hint: 'The student found the times — and then did not use them.' },
  },
];
