import type { Lesson, Question } from '../../../types';

/** Mechanics, map numbers 36, 37, 38, 39, 40, 41, 42, 44. g = 9.8 m/s² throughout. */
export const lessons: Lesson[] = [
  {
    id: 'm-suvat',
    title: 'Constant-Acceleration Equations',
    tagline: 'Five quantities, a handful of equations',
    level: 2,
    concepts: [
      { heading: 'The five quantities', body: 'Motion with **constant acceleration** along a line is described by five quantities: displacement **s**, initial velocity **u**, final velocity **v**, acceleration **a** and time **t**. Know any three and the equations give the other two.' },
      { heading: 'The equations', body: '**v = u + a t** (no s), **s = u t + ½ a t²** (no v), **v² = u² + 2 a s** (no t) and **s = ½(u + v) t** (no a). Each one is missing exactly one of the five quantities.' },
      { heading: 'Where they come from', body: 'They follow from the velocity–time graph: its gradient is a, giving v = u + at, and the area under it is s, giving s = ½(u + v)t. The other two come from combining these.' },
    ],
    formulas: [
      {
        name: 'Equations of motion',
        expr: 'v = u + a t    s = u t + ½ a t²    v² = u² + 2 a s',
        vars: [
          { sym: 's', meaning: 'displacement', unit: 'm' },
          { sym: 'u', meaning: 'initial velocity', unit: 'm/s' },
          { sym: 'v', meaning: 'final velocity', unit: 'm/s' },
          { sym: 'a', meaning: 'acceleration', unit: 'm/s²' },
          { sym: 't', meaning: 'time', unit: 's' },
        ],
        note: 'Only valid when the acceleration is constant and the motion is along one straight line.',
      },
    ],
    visual: { kind: 'motion-graph', caption: 'Change u and a. The velocity line follows v = u + at, and the area under it is the displacement.', params: { a: 1, v0: 1 } },
    worked: {
      title: 'A car accelerating',
      steps: ['u = 5 m/s, a = 2 m/s², t = 6 s; find s', 's = u t + ½ a t²', 's = 5 × 6 + ½ × 2 × 6²', 's = 30 + 36 = 66 m'],
    },
    objectives: ['Name the five quantities of constant-acceleration motion', 'Apply the equations of motion', 'Explain how the equations come from a velocity–time graph'],
    realWorld: 'Traffic engineers use these equations to set the length of amber lights and the spacing of warning signs.',
    questions: [
      { id: 'm-suvat-q1', type: 'numeric', prompt: 'A car starts at 5 m/s and accelerates at 2 m/s² for 6 s. How far does it travel?', answer: 66, unit: 'm', steps: ['s = u t + ½ a t²', 's = 5 × 6 + ½ × 2 × 36', 's = 30 + 36 = 66 m'], explanation: 'The car would cover 30 m at its starting speed; the acceleration adds another 36 m.', hint: 'You know u, a and t: use s = ut + ½at².' },
      { id: 'm-suvat-q2', type: 'match', prompt: 'Match each equation to the quantity it does not contain.', pairs: [{ left: 'v = u + a t', right: 'no s' }, { left: 's = u t + ½ a t²', right: 'no v' }, { left: 'v² = u² + 2 a s', right: 'no t' }, { left: 's = ½ (u + v) t', right: 'no a' }], explanation: 'Each equation leaves out one of the five quantities, which is how you choose between them.', hint: 'Look for the letter that is missing.' },
      { id: 'm-suvat-q3', type: 'fill', prompt: 'A ball accelerates from rest at 3.0 m/s² over 24 m. Use v² = u² + 2 a s.', sentence: 'Final speed = ___ m/s', answer: 12, unit: 'm/s', explanation: 'v² = 0 + 2 × 3.0 × 24 = 144, so v = 12 m/s.', hint: 'From rest means u = 0.' },
      { id: 'm-suvat-q4', type: 'truefalse', prompt: 'The equations of motion can be used for a car whose acceleration keeps changing.', answer: false, explanation: 'They assume constant acceleration. With a changing acceleration you must use graphs or split the motion into parts with constant acceleration.', hint: 'What does every equation assume about a?' },
      { id: 'm-suvat-q5', type: 'mcq', prompt: 'A train slows from 25 m/s to 5 m/s in 10 s. How far does it go in that time?', options: ['150 m', '300 m', '200 m', '50 m'], answer: 0, explanation: 's = ½(u + v)t = ½ × (25 + 5) × 10 = 150 m.', hint: 'You know u, v and t but not a.' },
    ],
    review: ['Five quantities: s, u, v, a, t; any three give the rest.', 'Each equation leaves out one quantity.', 'Only for constant acceleration along a line.'],
  },
  {
    id: 'm-choose-eq',
    title: 'Choosing a Motion Equation',
    tagline: 'List what you know, then pick the equation that skips what you don’t need',
    level: 2,
    concepts: [
      { heading: 'List the knowns', body: 'Write down s, u, v, a and t, and fill in the three you know. Words carry numbers: "from rest" means **u = 0**, "comes to a stop" means **v = 0**, "dropped" means **u = 0** and **a = g**.' },
      { heading: 'Pick by the missing quantity', body: 'Find the quantity that is neither known nor asked for. Use the equation that **does not contain it**. If t is not given and not wanted, use **v² = u² + 2as**.' },
      { heading: 'Signs', body: 'Choose a positive direction and stick to it. A car braking while moving forwards has a negative a. A wrong sign is the most common mistake in motion problems.' },
    ],
    formulas: [
      {
        name: 'The no-time equation',
        expr: 'v² = u² + 2 a s',
        vars: [
          { sym: 'v', meaning: 'final velocity', unit: 'm/s' },
          { sym: 'u', meaning: 'initial velocity', unit: 'm/s' },
          { sym: 'a', meaning: 'acceleration', unit: 'm/s²' },
          { sym: 's', meaning: 'displacement', unit: 'm' },
        ],
        note: 'Use it when time is neither given nor asked for. Constant acceleration only.',
      },
    ],
    visual: { kind: 'motion-graph', caption: 'Any three of u, v, a, t and the area fix the whole graph. Change u and a to see the others follow.', params: { a: 2, v0: 0 } },
    worked: {
      title: 'Braking distance',
      steps: ['Knowns: u = 20 m/s, v = 0 (stops), a = −5 m/s²; want s', 't is not needed, so use v² = u² + 2as', '0 = 20² + 2 × (−5) × s', 's = 400 / 10 = 40 m'],
    },
    objectives: ['Translate words into values of s, u, v, a, t', 'Choose the equation that fits the knowns and the unknown', 'Keep signs consistent'],
    realWorld: 'Driving examiners teach stopping distances because v² = u² + 2as means doubling your speed quadruples your braking distance.',
    questions: [
      { id: 'm-choose-eq-q1', type: 'mcq', prompt: 'A car brakes from 20 m/s to rest at 5 m/s². You want the braking distance. Which equation do you use?', options: ['v² = u² + 2 a s', 'v = u + a t', 's = ½ (u + v) t', 's = u t + ½ a t²'], answer: 0, explanation: 'You know u, v and a and want s; t is neither known nor wanted, so use the equation without t.', hint: 'Which quantity is irrelevant here?' },
      { id: 'm-choose-eq-q2', type: 'numeric', prompt: 'A car braking at −5 m/s² stops from 20 m/s. What is its braking distance?', answer: 40, unit: 'm', steps: ['v² = u² + 2 a s', '0 = 400 + 2 × (−5) × s', 's = 400 / 10 = 40 m'], explanation: 'With v = 0 the equation gives s = u² / (2 × 5) = 40 m.', hint: 'Put v = 0 and remember a is negative.' },
      { id: 'm-choose-eq-q3', type: 'match', prompt: 'Match each phrase to what it tells you.', pairs: [{ left: '"starts from rest"', right: 'u = 0' }, { left: '"comes to a stop"', right: 'v = 0' }, { left: '"steady speed"', right: 'a = 0' }, { left: '"dropped" (no air resistance)', right: 'a = g' }], explanation: 'Many problems hide a value in the words rather than giving it as a number.', hint: 'Translate each phrase into one of s, u, v, a, t.' },
      { id: 'm-choose-eq-q4', type: 'fill', prompt: 'A car at 20 m/s brakes at the same rate but from 40 m/s instead.', sentence: 'Braking distance from 40 m/s = ___ m', answer: 160, unit: 'm', explanation: 's = u² / (2 × 5) = 1600 / 10 = 160 m — four times the distance from 20 m/s, because s grows with u².', hint: 'Double the speed, and s changes by 2².' },
      { id: 'm-choose-eq-q5', type: 'truefalse', prompt: 'If an object slows down while moving in the positive direction, its acceleration is negative.', answer: true, explanation: 'Its velocity decreases, so a = (v − u)/t is negative. Writing it as positive is a common sign error.', hint: 'Is v bigger or smaller than u?' },
    ],
    review: ['Write s, u, v, a, t; fill in the three you know.', 'Use the equation without the quantity you neither know nor need.', 'One positive direction for every quantity.'],
  },
  {
    id: 'm-freefall',
    title: 'Free Fall',
    tagline: 'Everything falls with the same acceleration — when air is no problem',
    level: 2,
    concepts: [
      { heading: 'Acceleration g', body: 'An object in **free fall** moves under gravity alone. Near Earth’s surface its acceleration is **g = 9.8 m/s² downwards**, whatever its mass: a hammer and a feather dropped together on the Moon land at the same time.' },
      { heading: 'Dropping something', body: '"Dropped" means **u = 0**. With down as positive, after t seconds the velocity is **v = g t** and the distance fallen is **h = ½ g t²**. After 1 s a stone falls 4.9 m; after 2 s, 19.6 m.' },
      { heading: 'Air resistance', body: 'In real air, light or wide objects are slowed by **drag** and do not keep accelerating at g. The free-fall model works well for dense, compact objects over short drops.' },
    ],
    formulas: [
      {
        name: 'Distance fallen from rest',
        expr: 'h = ½ g t²',
        vars: [
          { sym: 'h', meaning: 'distance fallen', unit: 'm' },
          { sym: 'g', meaning: 'acceleration of free fall, 9.8 m/s²', unit: 'm/s²' },
          { sym: 't', meaning: 'time since release', unit: 's' },
        ],
        note: 'For an object dropped from rest with air resistance negligible.',
      },
    ],
    visual: { kind: 'motion-graph', caption: 'Free fall is constant acceleration: set u = 0 and add acceleration to see the shape of graphs a falling stone makes.', params: { a: 2, v0: 0 } },
    worked: {
      title: 'A stone dropped from a bridge',
      steps: ['The stone hits the water after 2.0 s', 'h = ½ g t² = ½ × 9.8 × 2.0²', 'h = 19.6 m', 'v = g t = 9.8 × 2.0 = 19.6 m/s as it hits'],
    },
    objectives: ['State that all objects fall with acceleration g without air resistance', 'Calculate fall time, distance and speed', 'Recognise when air resistance cannot be ignored'],
    realWorld: 'Apollo 15 astronaut David Scott dropped a hammer and a feather on the Moon in 1971; they landed together.',
    questions: [
      { id: 'm-freefall-q1', type: 'mcq', prompt: 'A 1 kg ball and a 5 kg ball are dropped together from 2 m, ignoring air resistance. Which lands first?', options: ['They land together', 'The 5 kg ball', 'The 1 kg ball', 'It depends on their colour'], answer: 0, explanation: 'Both accelerate at g = 9.8 m/s², whatever their mass, so they land together.', hint: 'Does g depend on mass?', mistake: 'A heavier ball feels a bigger force, but it also has more mass to accelerate; the acceleration is the same.' },
      { id: 'm-freefall-q2', type: 'numeric', prompt: 'A stone is dropped from rest. How far has it fallen after 3.0 s?', answer: 44.1, unit: 'm', steps: ['h = ½ g t²', 'h = ½ × 9.8 × 3.0²', 'h = 44.1 m'], explanation: '½ × 9.8 × 9 = 44.1 m.', hint: 'Square the time first.' },
      { id: 'm-freefall-q3', type: 'fill', prompt: 'A stone is dropped from rest. Use v = g t.', sentence: 'Speed after 2.5 s = ___ m/s', answer: 24.5, unit: 'm/s', explanation: 'v = 9.8 × 2.5 = 24.5 m/s.', hint: 'Starting from rest, v = g t.' },
      { id: 'm-freefall-q4', type: 'truefalse', prompt: 'A sheet of paper and a stone dropped in a room land together.', answer: false, explanation: 'In air, the paper is slowed a lot by air resistance. They land together only in a vacuum, where free fall applies.', hint: 'Is air resistance negligible for paper?' },
      { id: 'm-freefall-q5', type: 'mcq', prompt: 'How long does a stone take to fall 19.6 m from rest?', options: ['2.0 s', '4.0 s', '1.0 s', '19.6 s'], answer: 0, explanation: 't = √(2h / g) = √(39.2 / 9.8) = √4 = 2.0 s.', hint: 'Rearrange h = ½gt² for t.' },
    ],
    review: ['Free fall: a = g = 9.8 m/s² downwards, for any mass.', 'From rest: v = gt and h = ½gt².', 'Air resistance breaks the model for light, wide objects.'],
  },
  {
    id: 'm-thrown',
    title: 'Objects Thrown Vertically',
    tagline: 'Up, stop, down — with g pulling the whole time',
    level: 2,
    concepts: [
      { heading: 'Gravity never switches off', body: 'A ball thrown upwards slows down by 9.8 m/s every second, stops for an instant at the top, then speeds up downwards. Its acceleration is **g downwards the whole time**, even at the top where the velocity is zero.' },
      { heading: 'The top of the flight', body: 'At the highest point **v = 0**. Taking up as positive with a = −g: time to the top **t = u / g**, maximum height **h = u² / (2g)**. Thrown at 19.6 m/s, a ball rises for 2.0 s to 19.6 m.' },
      { heading: 'Symmetry', body: 'Without air resistance the trip down mirrors the trip up: the ball takes as long to fall as to rise and returns to the thrower’s hand at the **same speed** it was thrown, moving the other way.' },
    ],
    formulas: [
      {
        name: 'Maximum height of a vertical throw',
        expr: 'h_max = u² / (2g)',
        vars: [
          { sym: 'h_max', meaning: 'greatest height above the launch point', unit: 'm' },
          { sym: 'u', meaning: 'launch speed upwards', unit: 'm/s' },
          { sym: 'g', meaning: '9.8 m/s²', unit: 'm/s²' },
        ],
        note: 'From v² = u² + 2as with v = 0 at the top and a = −g; air resistance neglected.',
      },
    ],
    visual: { kind: 'motion-graph', caption: 'The velocity of a thrown ball changes at a steady rate the whole time. Change a and u to see a straight velocity line and a curved position line.', params: { a: 1, v0: 1 } },
    worked: {
      title: 'A ball thrown at 19.6 m/s',
      steps: ['Up positive: u = +19.6 m/s, a = −9.8 m/s²', 'Time to the top: t = u / g = 19.6 / 9.8 = 2.0 s', 'Height: h = u² / (2g) = 384.16 / 19.6 = 19.6 m', 'Back in the hand after 4.0 s, moving down at 19.6 m/s'],
    },
    objectives: ['Explain that acceleration stays g at the top of a throw', 'Calculate time to the top and maximum height', 'Use the symmetry of the flight'],
    realWorld: 'Basketball coaches use the symmetry of a vertical leap: a player who rises for 0.4 s hangs in the air for 0.8 s.',
    questions: [
      { id: 'm-thrown-q1', type: 'mcq', prompt: 'At the very top of its flight, what is a vertically thrown ball’s acceleration?', options: ['9.8 m/s² downwards', 'Zero', '9.8 m/s² upwards', 'It depends on the throw'], answer: 0, explanation: 'The velocity is zero for an instant, but gravity still acts, so the acceleration is still g downwards. That is why the ball does not stay up.', hint: 'Does gravity stop acting at the top?', mistake: 'Zero velocity does not mean zero acceleration.' },
      { id: 'm-thrown-q2', type: 'numeric', prompt: 'A ball is thrown straight up at 14.7 m/s. How long does it take to reach the top?', answer: 1.5, unit: 's', steps: ['At the top v = 0', 't = u / g', 't = 14.7 / 9.8 = 1.5 s'], explanation: 'It loses 9.8 m/s each second, so 14.7 m/s lasts 1.5 s.', hint: 'How long until the velocity is zero?' },
      { id: 'm-thrown-q3', type: 'fill', prompt: 'A ball is thrown straight up at 14.7 m/s.', sentence: 'Maximum height = ___ m', answer: 11.025, unit: 'm', explanation: 'h = u² / (2g) = 216.09 / 19.6 ≈ 11.0 m.', hint: 'h = u² / (2g).' },
      { id: 'm-thrown-q4', type: 'truefalse', prompt: 'Ignoring air resistance, a ball thrown up at 12 m/s comes back down to the same height at 12 m/s.', answer: true, explanation: 'The flight is symmetric: the speed lost on the way up is regained on the way down.', hint: 'Compare the trip up with the trip down.' },
      { id: 'm-thrown-q5', type: 'mcq', prompt: 'A ball is thrown up at 9.8 m/s. How long is it in the air before returning to the hand?', options: ['2.0 s', '1.0 s', '4.0 s', '0.5 s'], answer: 0, explanation: '1.0 s up (9.8 / 9.8) and 1.0 s down: 2.0 s in total.', hint: 'Time up plus time down.' },
    ],
    review: ['Acceleration is g downwards all the time, even at the top.', 'At the top v = 0: t = u/g and h = u²/(2g).', 'The flight down mirrors the flight up.'],
  },
  {
    id: 'm-2d',
    title: 'Introduction to Two-Dimensional Motion',
    tagline: 'Motion across a plane: two numbers for every position and velocity',
    level: 2,
    concepts: [
      { heading: 'Position in a plane', body: 'In two dimensions a position needs two coordinates, **(x, y)**. A drone 30 m east and 40 m north of its launch pad is at (30 m, 40 m); its displacement from the pad is √(30² + 40²) = **50 m**.' },
      { heading: 'Velocity components', body: 'A velocity in a plane has components **v_x** and **v_y**. Its magnitude is **√(v_x² + v_y²)** and its direction follows from tan θ = v_y / v_x.' },
      { heading: 'Combining motions', body: 'A boat heading straight across a river at 3 m/s in a 4 m/s current moves at **5 m/s** relative to the bank, drifting downstream. The two velocities add as vectors.' },
    ],
    formulas: [
      {
        name: 'Magnitude of a velocity from its components',
        expr: 'v = √(v_x² + v_y²)',
        vars: [
          { sym: 'v', meaning: 'speed (magnitude of velocity)', unit: 'm/s' },
          { sym: 'v_x', meaning: 'horizontal component', unit: 'm/s' },
          { sym: 'v_y', meaning: 'vertical (or second) component', unit: 'm/s' },
        ],
        note: 'The components must be perpendicular to each other.',
      },
    ],
    visual: { kind: 'vector-add', caption: 'Make A one velocity and B the other at 90° to it. The resultant is the actual velocity.' },
    worked: {
      title: 'Crossing a river',
      steps: ['Boat: 3 m/s across; current: 4 m/s downstream', 'v = √(3² + 4²) = 5 m/s', 'Angle from straight across: tan⁻¹(4 / 3) ≈ 53°', 'The boat drifts downstream while it crosses'],
    },
    objectives: ['Describe positions with two coordinates', 'Combine perpendicular velocity components', 'Find speed and direction in two dimensions'],
    realWorld: 'Ferry captains crossing a fast river point the bow upstream, so that the current carries them straight across.',
    questions: [
      { id: 'm-2d-q1', type: 'numeric', prompt: 'A drone is 30 m east and 40 m north of its launch pad. How far is it from the pad?', answer: 50, unit: 'm', steps: ['d = √(x² + y²)', 'd = √(30² + 40²) = √2500', 'd = 50 m'], explanation: 'The east and north distances are perpendicular, so Pythagoras gives 50 m.', hint: 'Use Pythagoras.' },
      { id: 'm-2d-q2', type: 'numeric', prompt: 'A boat moves at 3.0 m/s across a river whose current flows at 4.0 m/s. What is its speed relative to the bank?', answer: 5, unit: 'm/s', steps: ['Velocities are perpendicular', 'v = √(3.0² + 4.0²)', 'v = 5.0 m/s'], explanation: '√(9 + 16) = 5.0 m/s, pointing partly across and partly downstream.', hint: 'Add the perpendicular velocities as vectors.' },
      { id: 'm-2d-q3', type: 'truefalse', prompt: 'In two dimensions, speeds of 3 m/s and 4 m/s always add up to 7 m/s.', answer: false, explanation: 'Only if they point the same way. At right angles they give 5 m/s; in opposite directions, 1 m/s.', hint: 'Vectors add by direction too.' },
      { id: 'm-2d-q4', type: 'mcq', prompt: 'A ball’s velocity has components v_x = 6 m/s and v_y = 6 m/s. In which direction does it move?', options: ['45° above the x axis', '90° above the x axis', 'Along the x axis', '30° above the x axis'], answer: 0, explanation: 'tan θ = 6 / 6 = 1, so θ = 45°.', hint: 'tan θ = v_y / v_x.' },
      { id: 'm-2d-q5', type: 'fill', prompt: 'A plane flies north at 120 m/s while the wind blows it east at 50 m/s.', sentence: 'Speed relative to the ground = ___ m/s', answer: 130, unit: 'm/s', explanation: '√(120² + 50²) = √16 900 = 130 m/s.', hint: 'The two velocities are perpendicular.' },
    ],
    review: ['A position in a plane needs (x, y).', 'Perpendicular components combine with Pythagoras.', 'Direction: tan θ = v_y / v_x.'],
  },
  {
    id: 'm-components-motion',
    title: 'Horizontal and Vertical Components of Motion',
    tagline: 'Two independent motions happening at once',
    level: 2,
    concepts: [
      { heading: 'Independent directions', body: 'For a projectile (with air resistance neglected), the **horizontal** and **vertical** motions do not affect each other. Gravity acts only vertically, so it changes only the vertical velocity.' },
      { heading: 'Horizontal: steady', body: 'With no horizontal force, the horizontal velocity stays **constant**: **x = u_x t**. The ball covers equal horizontal distances in equal times.' },
      { heading: 'Vertical: free fall', body: 'Vertically the projectile is in free fall with **a = −g** (up positive): **y = u_y t − ½ g t²**. A ball fired horizontally and a ball dropped at the same moment from the same height land **together**.' },
    ],
    formulas: [
      {
        name: 'Position of a projectile',
        expr: 'x = u_x t    y = u_y t − ½ g t²',
        vars: [
          { sym: 'x', meaning: 'horizontal distance from launch', unit: 'm' },
          { sym: 'y', meaning: 'height above launch (up positive)', unit: 'm' },
          { sym: 'u_x', meaning: 'horizontal component of launch velocity', unit: 'm/s' },
          { sym: 'u_y', meaning: 'vertical component of launch velocity', unit: 'm/s' },
          { sym: 'g', meaning: '9.8 m/s²', unit: 'm/s²' },
        ],
        note: 'Air resistance neglected and g constant: fine for a ball across a field, not for a long-range shell.',
      },
    ],
    visual: { kind: 'trajectory', caption: 'Change the launch angle and speed. The horizontal spacing of the dots stays even; the vertical spacing does not.' },
    worked: {
      title: 'Where is the ball after 1 s?',
      steps: ['Launch: u_x = 8 m/s, u_y = 6 m/s', 'x = 8 × 1 = 8 m', 'y = 6 × 1 − ½ × 9.8 × 1² = 6 − 4.9 = 1.1 m', 'After 1 s the ball is 8 m along and 1.1 m up'],
    },
    objectives: ['Explain why horizontal and vertical motions are independent', 'Use constant horizontal velocity and vertical free fall', 'Find a projectile’s position at a given time'],
    realWorld: 'Aid planes release supplies well before reaching the drop zone: the packages keep the plane’s horizontal velocity as they fall.',
    questions: [
      { id: 'm-components-motion-q1', type: 'mcq', prompt: 'One ball is fired horizontally off a table as another is dropped from the same height at the same moment. Which lands first?', options: ['They land together', 'The fired ball', 'The dropped ball', 'It depends on the firing speed'], answer: 0, explanation: 'Their vertical motions are identical (u_y = 0, a = −g), so they take the same time to fall. The horizontal motion does not change that.', hint: 'Compare only the vertical motions.' },
      { id: 'm-components-motion-q2', type: 'numeric', prompt: 'A ball is launched with u_x = 8 m/s and u_y = 6 m/s. How high is it after 1.0 s?', answer: 1.1, unit: 'm', steps: ['y = u_y t − ½ g t²', 'y = 6 × 1.0 − ½ × 9.8 × 1.0²', 'y = 6 − 4.9 = 1.1 m'], explanation: 'The vertical motion alone sets the height: 1.1 m.', hint: 'Use only the vertical component.' },
      { id: 'm-components-motion-q3', type: 'fill', prompt: 'A projectile has a horizontal velocity of 12 m/s (air resistance neglected).', sentence: 'Horizontal distance after 2.5 s = ___ m', answer: 30, unit: 'm', explanation: 'The horizontal velocity is constant: x = 12 × 2.5 = 30 m.', hint: 'Horizontal motion has no acceleration.' },
      { id: 'm-components-motion-q4', type: 'truefalse', prompt: 'Gravity gradually reduces a projectile’s horizontal velocity.', answer: false, explanation: 'Gravity acts vertically only. Without air resistance the horizontal velocity stays constant.', hint: 'In which direction does gravity act?' },
      { id: 'm-components-motion-q5', type: 'mcq', prompt: 'At the top of a projectile’s path, which is true?', options: ['The vertical velocity is zero; the horizontal velocity is unchanged', 'Both velocity components are zero', 'The horizontal velocity is zero', 'The acceleration is zero'], answer: 0, explanation: 'At the top it stops rising, so v_y = 0, but it is still moving sideways at u_x. Gravity still acts.', hint: 'Treat each component separately.' },
    ],
    review: ['Horizontal and vertical motions are independent.', 'Horizontal: constant velocity, x = u_x t.', 'Vertical: free fall, y = u_y t − ½gt².'],
  },
  {
    id: 'm-horizontal',
    title: 'Horizontal Launches',
    tagline: 'Rolling off a table or a cliff',
    level: 2,
    concepts: [
      { heading: 'Starting horizontally', body: 'An object launched **horizontally** starts with **u_y = 0**. Vertically it simply falls, as if it had been dropped; horizontally it keeps its launch speed.' },
      { heading: 'Time from the height', body: 'The time in the air depends only on the drop height: **t = √(2h / g)**. From 4.9 m that is √(9.8 / 9.8) = **1.0 s**, whatever the launch speed.' },
      { heading: 'How far it lands', body: 'The horizontal distance is the launch speed times the time: **x = u t**. Off a 4.9 m cliff at 6 m/s, a ball lands **6 m** from the base. Faster launches land further, but take the same time.' },
    ],
    formulas: [
      {
        name: 'Range of a horizontal launch',
        expr: 'x = u √(2h / g)',
        vars: [
          { sym: 'x', meaning: 'horizontal distance to landing', unit: 'm' },
          { sym: 'u', meaning: 'horizontal launch speed', unit: 'm/s' },
          { sym: 'h', meaning: 'drop height', unit: 'm' },
          { sym: 'g', meaning: '9.8 m/s²', unit: 'm/s²' },
        ],
        note: 'Launch exactly horizontal, landing on level ground below, air resistance neglected.',
      },
    ],
    visual: { kind: 'trajectory', caption: 'Set a low angle and change the speed: the dots stay evenly spaced sideways while the drop grows faster and faster.' },
    worked: {
      title: 'Off a cliff',
      steps: ['h = 4.9 m, u = 6.0 m/s', 't = √(2 × 4.9 / 9.8) = 1.0 s', 'x = u t = 6.0 × 1.0', 'x = 6.0 m from the foot of the cliff'],
    },
    objectives: ['Recognise that u_y = 0 in a horizontal launch', 'Find the flight time from the height', 'Calculate where a horizontally launched object lands'],
    realWorld: 'Water from a horizontal hose lands further away when the pressure (launch speed) rises, but hangs in the air for the same time.',
    questions: [
      { id: 'm-horizontal-q1', type: 'numeric', prompt: 'A ball rolls off a 4.9 m high wall at 6.0 m/s. How long is it in the air?', answer: 1, unit: 's', steps: ['t = √(2h / g)', 't = √(2 × 4.9 / 9.8)', 't = √1 = 1.0 s'], explanation: 'Only the height matters for the time: 1.0 s.', hint: 'The launch speed does not affect the time.' },
      { id: 'm-horizontal-q2', type: 'fill', prompt: 'The same ball leaves the wall at 6.0 m/s and is in the air for 1.0 s.', sentence: 'It lands ___ m from the foot of the wall', answer: 6, unit: 'm', explanation: 'x = u t = 6.0 × 1.0 = 6.0 m.', hint: 'Horizontal distance = horizontal speed × time.' },
      { id: 'm-horizontal-q3', type: 'mcq', prompt: 'Two balls roll off the same table, one at 1 m/s and one at 3 m/s. Which is true?', options: ['They land at the same time; the faster one lands further away', 'The faster one lands first', 'The slower one lands first and further away', 'They land in the same place'], answer: 0, explanation: 'The flight time depends only on the height. The faster ball covers three times the horizontal distance in that time.', hint: 'What sets the time in the air?' },
      { id: 'm-horizontal-q4', type: 'numeric', prompt: 'A stone is thrown horizontally at 15 m/s from a 19.6 m high cliff. How far from the foot does it land?', answer: 30, unit: 'm', steps: ['t = √(2 × 19.6 / 9.8) = √4 = 2.0 s', 'x = u t = 15 × 2.0', 'x = 30 m'], explanation: 'It falls for 2.0 s and moves 15 m/s sideways all that time: 30 m.', hint: 'Find the time first.' },
      { id: 'm-horizontal-q5', type: 'truefalse', prompt: 'Doubling the speed of a horizontal launch doubles the time the object spends in the air.', answer: false, explanation: 'The time depends only on the height. Doubling the speed doubles the horizontal distance.', hint: 'Does horizontal speed affect falling?' },
    ],
    review: ['Horizontal launch: u_y = 0.', 'Time from height only: t = √(2h/g).', 'Distance: x = u t.'],
  },
  {
    id: 'm-range',
    title: 'Projectile Range and Model Assumptions',
    tagline: 'Why 45° is best — on paper',
    level: 3,
    concepts: [
      { heading: 'Time of flight', body: 'Launched at speed u and angle θ on level ground, a projectile stays in the air for **t = 2 u sin θ / g**: twice the time to reach the top. The range is the horizontal speed times this time, which gives **R = u² sin 2θ / g**.' },
      { heading: 'The best angle', body: 'sin 2θ is largest (1) when 2θ = 90°, so **45°** gives the maximum range on level ground. Angles that add to 90° — 30° and 60°, for example — give the **same range**, but the higher one stays in the air longer.' },
      { heading: 'Assumptions', body: 'These results assume **no air resistance**, **launch and landing at the same height** and **constant g**. Real balls lose speed to drag, so their best angle is often below 45°; a shot put released above the ground is best thrown at about 40°.' },
    ],
    formulas: [
      {
        name: 'Time of flight on level ground',
        expr: 't = 2 u sin θ / g',
        vars: [
          { sym: 't', meaning: 'time of flight', unit: 's' },
          { sym: 'u', meaning: 'launch speed', unit: 'm/s' },
          { sym: 'θ', meaning: 'launch angle above the horizontal', unit: '°' },
          { sym: 'g', meaning: '9.8 m/s²', unit: 'm/s²' },
        ],
        note: 'Launch and landing at the same height, air resistance neglected.',
      },
    ],
    visual: { kind: 'trajectory', caption: 'Try 30° and 60° at the same speed: they land in the same place. Then try 45°.' },
    worked: {
      title: 'A kick at 30°',
      steps: ['u = 20 m/s, θ = 30°', 't = 2 × 20 × sin 30° / 9.8 = 20 / 9.8 ≈ 2.04 s', 'Horizontal speed: 20 cos 30° ≈ 17.3 m/s', 'R ≈ 17.3 × 2.04 ≈ 35.3 m'],
    },
    objectives: ['Calculate time of flight and range on level ground', 'Explain why 45° gives the maximum range in the simple model', 'State the assumptions of the projectile model and how real throws differ'],
    realWorld: 'Long jumpers take off at about 20°, not 45°: they cannot run fast and jump steeply at the same time, and the model ignores that.',
    questions: [
      { id: 'm-range-q1', type: 'numeric', prompt: 'A ball is kicked at 20 m/s at 30° above level ground. How long is it in the air?', answer: 2.04, unit: 's', steps: ['t = 2 u sin θ / g', 't = 2 × 20 × 0.5 / 9.8', 't ≈ 2.04 s'], explanation: 'The vertical launch speed is 10 m/s, giving 1.02 s up and 1.02 s down.', hint: 'sin 30° = 0.5.' },
      { id: 'm-range-q2', type: 'mcq', prompt: 'In the simple model, which pair of launch angles gives the same range at the same speed?', options: ['25° and 65°', '30° and 45°', '20° and 40°', '45° and 90°'], answer: 0, explanation: 'Angles that add to 90° have the same sin 2θ: sin 50° = sin 130°.', hint: 'Complementary angles: they add up to 90°.' },
      { id: 'm-range-q3', type: 'truefalse', prompt: 'A real football always travels furthest when kicked at exactly 45°.', answer: false, explanation: '45° is best only with no air resistance and equal launch and landing heights. Drag usually makes a lower angle better.', hint: 'Which assumptions does 45° rely on?' },
      { id: 'm-range-q4', type: 'fill', prompt: 'A ball is launched at 14 m/s at 45° on level ground. Use R = u² sin 2θ / g.', sentence: 'Range = ___ m', answer: 20, unit: 'm', explanation: 'R = 14² × sin 90° / 9.8 = 196 / 9.8 = 20 m.', hint: 'sin 90° = 1.' },
      { id: 'm-range-q5', type: 'mcq', prompt: 'Which assumption does the range formula NOT make?', options: ['That the projectile is heavy', 'That air resistance is negligible', 'That launch and landing heights are equal', 'That g is constant'], answer: 0, explanation: 'Mass does not appear: without air resistance, all projectiles follow the same path. The other three are real assumptions.', hint: 'Does mass appear in R = u² sin 2θ / g?' },
    ],
    review: ['Time of flight t = 2u sin θ / g; range R = u² sin 2θ / g.', '45° gives the maximum range; angles that add up to 90° give equal ranges.', 'The model ignores drag and assumes equal heights and constant g.'],
  },
];

/** Unit-challenge method question for "Equations of Motion and Free Fall". */
export const challenges: { lessonId: string; question: Question }[] = [
  {
    lessonId: 'm-choose-eq',
    question: { id: 'ch-m6-order', type: 'order', prompt: 'Put the steps for solving a constant-acceleration problem in order.', items: ['Choose a positive direction', 'Write down s, u, v, a, t and fill in the three you know', 'Identify the quantity you need', 'Pick the equation without the quantity you neither know nor need', 'Substitute with signs and solve, then check the units'], explanation: 'Signs come first because every value depends on them; the equation can only be chosen once the knowns and the unknown are listed.', hint: 'You cannot assign signs before choosing a direction.' },
  },
];
