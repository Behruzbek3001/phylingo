import type { Lesson, Question } from '../../../types';

/** Mechanics, map numbers 46, 48, 49, 50, 51, 52, 54, 55, 56. g = 9.8 m/s². */
export const lessons: Lesson[] = [
  {
    id: 'm-first-law',
    title: 'Newton’s First Law',
    tagline: 'No resultant force, no change in motion',
    level: 2,
    concepts: [
      { heading: 'The law', body: 'An object stays **at rest**, or keeps moving at **constant velocity**, unless a **resultant (net) force** acts on it. Forces are needed to **change** motion, not to keep it going.' },
      { heading: 'Inertia', body: '**Inertia** is the tendency of an object to resist changes in its motion. More mass means more inertia: a loaded trolley is harder to start and to stop than an empty one.' },
      { heading: 'Why things seem to stop', body: 'A ball rolling on grass slows down because **friction and air resistance** act on it, not because motion "runs out". On smooth ice a puck slides much further, because the resultant force on it is much smaller.' },
    ],
    formulas: [
      {
        name: 'Balanced forces',
        expr: 'ΣF = 0  ⇔  a = 0',
        vars: [
          { sym: 'ΣF', meaning: 'resultant (net) force', unit: 'N' },
          { sym: 'a', meaning: 'acceleration', unit: 'm/s²' },
        ],
        note: 'Zero acceleration means at rest or moving at constant velocity — in a frame that is not itself accelerating.',
      },
    ],
    visual: { kind: 'free-body', caption: 'Set the push so the forces balance: the cart keeps whatever velocity it has. Unbalance them and it accelerates.' },
    worked: {
      title: 'A car at steady speed',
      steps: ['A car drives at a constant 25 m/s on a straight road', 'Velocity constant, so a = 0', 'By the first law the resultant force is zero', 'The engine’s driving force exactly balances drag and friction'],
    },
    objectives: ['State Newton’s first law', 'Explain inertia', 'Recognise balanced forces from constant velocity'],
    realWorld: 'Seat belts and headrests exist because of the first law: in a crash your body keeps moving while the car stops.',
    questions: [
      { id: 'm-first-law-q1', type: 'mcq', prompt: 'A spacecraft far from any planet switches off its engines while moving at 3 km/s. What happens?', options: ['It keeps moving at 3 km/s in a straight line', 'It slowly stops', 'It stops at once', 'It starts to fall'], answer: 0, explanation: 'With no resultant force, its velocity stays constant. Nothing is needed to keep it moving.', hint: 'What does the first law say about motion with no resultant force?', mistake: 'Things on Earth slow down because of friction; in empty space there is nothing to slow the craft.' },
      { id: 'm-first-law-q2', type: 'truefalse', prompt: 'A car moving at a constant 25 m/s on a straight road has a resultant force of zero.', answer: true, explanation: 'Constant velocity means zero acceleration, so the forces are balanced: driving force equals the resistive forces.', hint: 'Is the velocity changing?' },
      { id: 'm-first-law-q3', type: 'mcq', prompt: 'Which has the most inertia?', options: ['A 1000 kg car', 'A 20 kg bicycle', 'A 70 kg runner', 'A 0.5 kg football'], answer: 0, explanation: 'Inertia depends on mass: the 1000 kg car is hardest to speed up or slow down.', hint: 'Inertia grows with mass.' },
      { id: 'm-first-law-q4', type: 'fill', prompt: 'A box slides at constant velocity while you push it with 40 N.', sentence: 'Friction on the box = ___ N', answer: 40, unit: 'N', explanation: 'Constant velocity means balanced forces, so friction is 40 N, opposite to your push.', hint: 'The resultant force must be zero.' },
      { id: 'm-first-law-q5', type: 'mcq', prompt: 'A coin rests on a card on top of a glass. You flick the card away quickly. Why does the coin drop into the glass?', options: ['Its inertia keeps it in place while the card moves away', 'The flick pushes the coin down', 'Air pushes the coin down', 'The card pulls the coin with it'], answer: 0, explanation: 'The quick flick gives almost no horizontal force to the coin, so it stays where it was and gravity pulls it into the glass.', hint: 'What does the coin "want" to do?' },
    ],
    review: ['No resultant force: at rest stays at rest, moving stays at constant velocity.', 'Inertia resists changes in motion and grows with mass.', 'Things slow down because of forces such as friction.'],
  },
  {
    id: 'm-mass-weight',
    title: 'Mass and Weight',
    tagline: 'Kilograms stay the same; newtons depend on the planet',
    level: 1,
    concepts: [
      { heading: 'Mass', body: '**Mass** is the amount of matter in an object and a measure of its inertia. It is measured in **kilograms** and is the **same everywhere**: your mass on the Moon equals your mass on Earth.' },
      { heading: 'Weight', body: '**Weight** is the **gravitational force** on an object: **W = m g**. It is a force, measured in **newtons**, and points towards the centre of the planet. On Earth g = 9.8 N/kg, so a 60 kg person weighs **588 N**.' },
      { heading: 'Different worlds', body: 'g depends on where you are: about **1.6 N/kg** on the Moon and **3.7 N/kg** on Mars. The same 60 kg person weighs only 96 N on the Moon — lighter to lift, but just as hard to stop.' },
    ],
    formulas: [
      {
        name: 'Weight',
        expr: 'W = m g',
        vars: [
          { sym: 'W', meaning: 'weight (gravitational force)', unit: 'N' },
          { sym: 'm', meaning: 'mass', unit: 'kg' },
          { sym: 'g', meaning: 'gravitational field strength (9.8 N/kg on Earth)', unit: 'N/kg' },
        ],
        note: 'g = 9.8 N/kg near Earth’s surface; it is smaller higher up and on smaller worlds.',
      },
    ],
    visual: { kind: 'free-body', caption: 'Change the mass: the weight arrow grows with it, while the mass itself is what resists acceleration.' },
    worked: {
      title: 'An astronaut on the Moon',
      steps: ['Mass m = 90 kg (with suit)', 'Earth: W = 90 × 9.8 = 882 N', 'Moon: W = 90 × 1.6 = 144 N', 'Mass is 90 kg in both places'],
    },
    objectives: ['Distinguish mass from weight', 'Calculate weight with W = mg', 'Explain why weight changes between planets but mass does not'],
    realWorld: 'Bathroom scales measure the force you press with and convert it to kilograms assuming Earth’s g — on the Moon they would read about one sixth of your mass.',
    questions: [
      { id: 'm-mass-weight-q1', type: 'numeric', prompt: 'What is the weight of a 60 kg person on Earth (g = 9.8 N/kg)?', answer: 588, unit: 'N', steps: ['W = m g', 'W = 60 × 9.8', 'W = 588 N'], explanation: 'Weight is a force: 60 kg × 9.8 N/kg = 588 N.', hint: 'Multiply mass by g.' },
      { id: 'm-mass-weight-q2', type: 'mcq', prompt: 'An astronaut with a mass of 70 kg flies to the Moon. What is her mass there?', options: ['70 kg', '11.2 kg', '0 kg', '112 kg'], answer: 0, explanation: 'Mass does not depend on location. Only her weight changes.', hint: 'Mass or weight?' },
      { id: 'm-mass-weight-q3', type: 'fill', prompt: 'A 70 kg astronaut stands on the Moon (g = 1.6 N/kg).', sentence: 'Weight on the Moon = ___ N', answer: 112, unit: 'N', explanation: 'W = 70 × 1.6 = 112 N.', hint: 'Use the Moon’s g.' },
      { id: 'm-mass-weight-q4', type: 'match', prompt: 'Match each property to mass or weight.', pairs: [{ left: 'Measured in newtons', right: 'Weight' }, { left: 'Measured in kilograms', right: 'Mass' }, { left: 'Changes from planet to planet', right: 'Weight (it depends on g)' }, { left: 'Sets how hard it is to accelerate', right: 'Mass (inertia)' }], explanation: 'Mass is the amount of matter and inertia; weight is a gravitational force.', hint: 'Which one is a force?' },
      { id: 'm-mass-weight-q5', type: 'truefalse', prompt: 'A rock is easier to stop on the Moon than on Earth, because it weighs less there.', answer: false, explanation: 'Stopping depends on mass (inertia), which is the same on the Moon. Only lifting it is easier.', hint: 'Which property resists changes in motion?' },
    ],
    review: ['Mass (kg) is the same everywhere; weight (N) is a force.', 'W = m g; g = 9.8 N/kg on Earth, 1.6 N/kg on the Moon.', 'Inertia depends on mass, not weight.'],
  },
  {
    id: 'm-third-law',
    title: 'Newton’s Third Law',
    tagline: 'Every force has a partner',
    level: 2,
    concepts: [
      { heading: 'Force pairs', body: 'When object A pushes on object B, B pushes back on A with a force **equal in size and opposite in direction**: **F_AB = −F_BA**. Forces always come in pairs, because a force is an interaction between two objects.' },
      { heading: 'Different objects', body: 'The two forces of a pair act on **different objects**, so they never cancel each other. When you walk, you push the ground backwards and the ground pushes you forwards — that forward push is what moves you.' },
      { heading: 'Same kind of force', body: 'Both forces of a pair are the **same type**: the Earth pulls you down by gravity, and you pull the Earth up by gravity. Your weight and the floor’s upward push are **not** a third-law pair: they are different types and act on the same object.' },
    ],
    formulas: [
      {
        name: 'Third-law pair',
        expr: 'F_AB = −F_BA',
        vars: [
          { sym: 'F_AB', meaning: 'force of A on B', unit: 'N' },
          { sym: 'F_BA', meaning: 'force of B on A', unit: 'N' },
        ],
        note: 'Always true, whether the objects move or not; the two forces act on different objects.',
      },
    ],
    visual: { kind: 'collision', caption: 'During the collision each cart pushes the other equally hard. Equal and opposite forces give equal and opposite changes in momentum.' },
    worked: {
      title: 'A swimmer pushing off',
      steps: ['The swimmer pushes the wall with 300 N backwards', 'The wall pushes the swimmer with 300 N forwards', 'Only the 300 N forward force acts on the swimmer', 'With a mass of 60 kg: a = 300 / 60 = 5 m/s² while pushing'],
    },
    objectives: ['State Newton’s third law', 'Identify the two objects in a force pair', 'Tell a third-law pair from two balanced forces on one object'],
    realWorld: 'A rocket in space pushes exhaust gas backwards; the gas pushes the rocket forwards. No air or ground is needed to push against.',
    questions: [
      { id: 'm-third-law-q1', type: 'mcq', prompt: 'A truck hits a fly on the motorway. How does the force of the fly on the truck compare with the force of the truck on the fly?', options: ['They are equal in size', 'The truck’s force is much bigger', 'The fly’s force is bigger', 'The fly exerts no force'], answer: 0, explanation: 'Third-law forces are always equal and opposite. The fly is affected far more because its mass is tiny, so the same force gives it a huge acceleration.', hint: 'Third-law pairs are always equal.', mistake: 'The effects differ (the fly is squashed), but the forces are equal.' },
      { id: 'm-third-law-q2', type: 'truefalse', prompt: 'A book’s weight and the table’s upward push on the book form a Newton’s third law pair.', answer: false, explanation: 'Both act on the book and are different types of force. The weight’s partner is the book pulling the Earth upwards by gravity.', hint: 'Do the two forces act on different objects?' },
      { id: 'm-third-law-q3', type: 'match', prompt: 'Match each force to its third-law partner.', pairs: [{ left: 'Foot pushes ground backwards', right: 'Ground pushes foot forwards' }, { left: 'Earth pulls apple down', right: 'Apple pulls Earth up' }, { left: 'Rocket pushes gas back', right: 'Gas pushes rocket forward' }], explanation: 'Each pair involves the same two objects and the same type of force, in opposite directions.', hint: 'Swap the two objects.' },
      { id: 'm-third-law-q4', type: 'numeric', prompt: 'A 60 kg skater pushes a 90 kg skater with 180 N. What is the size of the acceleration of the 60 kg skater?', answer: 3, unit: 'm/s²', steps: ['The 90 kg skater pushes back with 180 N', 'a = F / m = 180 / 60', 'a = 3 m/s²'], explanation: 'By the third law the pusher also feels 180 N. Dividing by her mass gives 3 m/s² (the other skater gets 2 m/s²).', hint: 'Both skaters feel the same size of force.' },
      { id: 'm-third-law-q5', type: 'mcq', prompt: 'If action and reaction are equal and opposite, why can a horse pull a cart forwards?', options: ['The two forces act on different objects, so they do not cancel', 'The horse pulls harder than the cart pulls back', 'Reaction forces only appear after motion starts', 'The cart has no inertia'], answer: 0, explanation: 'The cart pulls back on the horse, but the horse also pushes on the ground. Whether each moves depends on all the forces on that object.', hint: 'On which object does each force act?' },
    ],
    review: ['F_AB = −F_BA: equal size, opposite direction.', 'The pair acts on different objects, so it never cancels.', 'Both forces are the same type.'],
  },
  {
    id: 'm-fbd',
    title: 'Drawing Free-Body Diagrams',
    tagline: 'One object, every force on it, nothing else',
    level: 2,
    concepts: [
      { heading: 'One object at a time', body: 'A **free-body diagram** shows **one object** (often as a dot or box) and **only the forces acting on it**. Forces the object exerts on other things are not drawn.' },
      { heading: 'Arrows and labels', body: 'Draw each force as an arrow from the object, in its direction, roughly to scale, and label it: **W** (weight), **N** (normal force), **f** (friction), **T** (tension), **D** (drag), **F** (applied force).' },
      { heading: 'Using the diagram', body: 'Add the forces as vectors to find the **resultant**. If it is zero, the object is in equilibrium; otherwise **F_net = m a** gives the acceleration, in the direction of the resultant.' },
    ],
    formulas: [
      {
        name: 'Resultant from a free-body diagram',
        expr: 'F_net = ΣF = m a',
        vars: [
          { sym: 'F_net', meaning: 'resultant of all forces on the object', unit: 'N' },
          { sym: 'm', meaning: 'mass of the object', unit: 'kg' },
          { sym: 'a', meaning: 'acceleration of the object', unit: 'm/s²' },
        ],
        note: 'Include every force acting on the chosen object — and only those.',
      },
    ],
    visual: { kind: 'free-body', caption: 'The arrows are the forces on the cart. Change the push and the mass and watch the resultant and the acceleration.' },
    worked: {
      title: 'A book resting on a table',
      steps: ['Object: the book (mass 1.5 kg)', 'Weight W = 1.5 × 9.8 = 14.7 N downwards', 'Normal force N from the table upwards', 'At rest, so N = W = 14.7 N and the resultant is zero'],
    },
    objectives: ['Draw a free-body diagram for one object', 'Name and label the common forces', 'Use the diagram to find the resultant and the acceleration'],
    realWorld: 'Structural engineers draw free-body diagrams for every beam and joint of a building before choosing a single material.',
    questions: [
      { id: 'm-fbd-q1', type: 'mcq', prompt: 'A book rests on a table. Which forces belong on the book’s free-body diagram?', options: ['Weight downwards and the normal force upwards', 'Only its weight', 'Weight, normal force and the book’s push on the table', 'The table’s weight'], answer: 0, explanation: 'Gravity pulls the book down and the table pushes it up. The book’s push on the table acts on the table, so it belongs on the table’s diagram.', hint: 'Only forces acting on the book.', mistake: 'The book pushing the table is a force on the table, not on the book.' },
      { id: 'm-fbd-q2', type: 'numeric', prompt: 'A 2.0 kg box is pulled along a smooth floor by a 10 N horizontal rope, with 4 N of friction. What is its acceleration?', answer: 3, unit: 'm/s²', steps: ['Horizontal forces: +10 N (rope), −4 N (friction)', 'F_net = 6 N', 'a = F_net / m = 6 / 2.0 = 3 m/s²'], explanation: 'Vertical forces balance; horizontally 6 N acts on 2.0 kg: 3 m/s².', hint: 'Add the horizontal forces with signs.' },
      { id: 'm-fbd-q3', type: 'match', prompt: 'Match each label to its force.', pairs: [{ left: 'W', right: 'Weight (gravity)' }, { left: 'N', right: 'Normal (contact) force' }, { left: 'T', right: 'Tension in a rope' }, { left: 'f', right: 'Friction' }], explanation: 'Standard labels make diagrams easy to read and check.', hint: 'Think of the first letter of each force.' },
      { id: 'm-fbd-q4', type: 'truefalse', prompt: 'A free-body diagram of a falling skydiver should include the force the skydiver exerts on the air.', answer: false, explanation: 'That force acts on the air. The skydiver’s diagram has weight (down) and drag from the air (up).', hint: 'Which forces act on the skydiver?' },
      { id: 'm-fbd-q5', type: 'fill', prompt: 'A 1.5 kg book rests on a table.', sentence: 'Normal force on the book = ___ N', answer: 14.7, unit: 'N', explanation: 'At rest, N balances the weight: N = 1.5 × 9.8 = 14.7 N.', hint: 'The book does not accelerate vertically.' },
    ],
    review: ['Draw one object and only the forces on it.', 'Label W, N, f, T, D, F; arrows in the right directions.', 'Resultant zero: equilibrium; otherwise F_net = m a.'],
  },
  {
    id: 'm-incline',
    title: 'Forces on an Inclined Plane',
    tagline: 'Tilt the ground and gravity splits in two',
    level: 3,
    concepts: [
      { heading: 'Splitting the weight', body: 'On a slope at angle θ, resolve the weight **mg** along and perpendicular to the slope. Down the slope: **mg sin θ**. Into the slope: **mg cos θ**. The steeper the slope, the bigger the part pulling the object down it.' },
      { heading: 'Without friction', body: 'If the slope is smooth, only **mg sin θ** acts along it, so **a = g sin θ** — independent of the mass. At 30°, a = 9.8 × 0.5 = **4.9 m/s²**.' },
      { heading: 'The normal force', body: 'Perpendicular to the slope nothing accelerates, so the normal force balances the other component: **N = mg cos θ**. On a slope, N is **less** than the weight.' },
    ],
    formulas: [
      {
        name: 'Weight component down a slope',
        expr: 'F_∥ = m g sin θ',
        vars: [
          { sym: 'F_∥', meaning: 'component of weight along the slope (downhill)', unit: 'N' },
          { sym: 'm', meaning: 'mass', unit: 'kg' },
          { sym: 'g', meaning: '9.8 m/s²', unit: 'm/s²' },
          { sym: 'θ', meaning: 'angle of the slope to the horizontal', unit: '°' },
        ],
        note: 'The perpendicular component is m g cos θ. With friction or other forces, add them along the slope before finding a.',
      },
    ],
    visual: { kind: 'free-body', caption: 'On a slope, the component of the weight along it acts like this push. Change the push and the mass and see how the resultant sets the acceleration.', params: { friction: 1 } },
    worked: {
      title: 'A trolley on a smooth 30° ramp',
      steps: ['m = 2.0 kg, θ = 30°', 'F_∥ = 2.0 × 9.8 × sin 30° = 9.8 N', 'a = F_∥ / m = 9.8 / 2.0 = 4.9 m/s²', 'N = 2.0 × 9.8 × cos 30° ≈ 17.0 N'],
    },
    objectives: ['Resolve weight along and perpendicular to a slope', 'Calculate acceleration down a smooth slope', 'Find the normal force on a slope'],
    realWorld: 'Road signs warn of steep gradients because the downhill component of a lorry’s weight can overwhelm its brakes.',
    questions: [
      { id: 'm-incline-q1', type: 'numeric', prompt: 'A 2.0 kg trolley rests on a smooth 30° ramp. What is the component of its weight along the ramp?', answer: 9.8, unit: 'N', steps: ['F_∥ = m g sin θ', 'F_∥ = 2.0 × 9.8 × 0.5', 'F_∥ = 9.8 N'], explanation: 'Half of the 19.6 N weight acts down a 30° slope, because sin 30° = 0.5.', hint: 'Use sin θ for the component along the slope.' },
      { id: 'm-incline-q2', type: 'mcq', prompt: 'What is the acceleration of any object sliding down a smooth 30° slope?', options: ['4.9 m/s²', '9.8 m/s²', '8.5 m/s²', 'It depends on the mass'], answer: 0, explanation: 'a = g sin θ = 9.8 × 0.5 = 4.9 m/s². The mass cancels out.', hint: 'a = g sin θ.' },
      { id: 'm-incline-q3', type: 'truefalse', prompt: 'On a slope, the normal force on a block equals its weight.', answer: false, explanation: 'N balances only the perpendicular component: N = mg cos θ, which is less than mg on any slope.', hint: 'Which component does N balance?' },
      { id: 'm-incline-q4', type: 'fill', prompt: 'A 10 kg box sits on a 20° slope (sin 20° ≈ 0.342).', sentence: 'Component of weight down the slope ≈ ___ N', answer: 33.5, unit: 'N', explanation: '10 × 9.8 × 0.342 ≈ 33.5 N.', hint: 'm g sin θ.' },
      { id: 'm-incline-q5', type: 'mcq', prompt: 'As a slope gets steeper, what happens to the two components of the weight?', options: ['The along-slope part grows; the perpendicular part shrinks', 'Both grow', 'Both shrink', 'The perpendicular part grows'], answer: 0, explanation: 'sin θ increases and cos θ decreases as θ rises. At 90° all the weight acts along the "slope" — it is a free fall.', hint: 'How do sin θ and cos θ change?' },
    ],
    review: ['Along the slope: mg sin θ; into it: mg cos θ.', 'Smooth slope: a = g sin θ, for any mass.', 'N = mg cos θ, less than the weight.'],
  },
  {
    id: 'm-normal',
    title: 'The Normal Force',
    tagline: 'The push a surface gives back',
    level: 2,
    concepts: [
      { heading: 'What it is', body: 'The **normal force** is the contact force a surface exerts on an object, **perpendicular** ("normal") to the surface. It is not a fixed value: it adjusts to be as large as needed to stop the object sinking into the surface.' },
      { heading: 'On level ground', body: 'For an object resting on level ground with no other vertical forces, **N = mg**. Press down on a box and N grows; lift on it with a rope and N shrinks.' },
      { heading: 'In a lift', body: 'In a lift accelerating **upwards**, the floor must push harder than your weight: **N = m(g + a)**, so you feel heavier. Accelerating downwards, **N = m(g − a)**, and you feel lighter.' },
    ],
    formulas: [
      {
        name: 'Normal force in an accelerating lift',
        expr: 'N = m (g + a)',
        vars: [
          { sym: 'N', meaning: 'normal force from the floor', unit: 'N' },
          { sym: 'm', meaning: 'mass of the person', unit: 'kg' },
          { sym: 'g', meaning: '9.8 m/s²', unit: 'm/s²' },
          { sym: 'a', meaning: 'acceleration of the lift (up positive)', unit: 'm/s²' },
        ],
        note: 'Up is positive: a downward acceleration makes a negative and N smaller. Moving at constant speed, a = 0 and N = mg.',
      },
    ],
    visual: { kind: 'free-body', caption: 'The normal force adjusts to whatever is needed. Change the mass and see the forces it must balance.' },
    worked: {
      title: 'Standing in a lift',
      steps: ['m = 50 kg; the lift accelerates upwards at 2.0 m/s²', 'Resultant force up: N − mg = m a', 'N = m (g + a) = 50 × (9.8 + 2.0)', 'N = 590 N — scales would read about 60 kg'],
    },
    objectives: ['Describe the normal force as a perpendicular contact force', 'Find the normal force when other forces act', 'Calculate the normal force in an accelerating lift'],
    realWorld: 'Fighter pilots feel several times heavier in tight turns because their seats must push with a normal force several times their weight.',
    questions: [
      { id: 'm-normal-q1', type: 'numeric', prompt: 'A 50 kg student stands in a lift accelerating upwards at 2.0 m/s². What normal force does the floor exert?', answer: 590, unit: 'N', steps: ['N − m g = m a', 'N = m (g + a) = 50 × (9.8 + 2.0)', 'N = 590 N'], explanation: 'The floor must support the weight (490 N) and provide the extra 100 N for the acceleration.', hint: 'The resultant force must point upwards.' },
      { id: 'm-normal-q2', type: 'mcq', prompt: 'A lift moves upwards at a constant 3 m/s. How does the normal force on a passenger compare with her weight?', options: ['Equal to her weight', 'Larger than her weight', 'Smaller than her weight', 'Zero'], answer: 0, explanation: 'Constant velocity means zero acceleration, so N balances the weight exactly.', hint: 'Is the lift accelerating?', mistake: 'Moving upwards is not the same as accelerating upwards.' },
      { id: 'm-normal-q3', type: 'fill', prompt: 'A 50 kg student is in a lift accelerating downwards at 2.0 m/s².', sentence: 'Normal force = ___ N', answer: 390, unit: 'N', explanation: 'N = m(g − a) = 50 × 7.8 = 390 N. She feels lighter.', hint: 'Downward acceleration: subtract a from g.' },
      { id: 'm-normal-q4', type: 'truefalse', prompt: 'The normal force always equals the weight of the object.', answer: false, explanation: 'It equals the weight only on level ground with no other vertical forces and no vertical acceleration. On slopes, in lifts or with extra pushes it differs.', hint: 'Think of a lift or a slope.' },
      { id: 'm-normal-q5', type: 'mcq', prompt: 'You push down on a 20 N box resting on a table with 15 N. What is the normal force on the box?', options: ['35 N', '20 N', '5 N', '15 N'], answer: 0, explanation: 'The table must balance both downward forces: N = 20 + 15 = 35 N.', hint: 'Add all the downward forces.' },
    ],
    review: ['The normal force is perpendicular to the surface and adjusts as needed.', 'Level ground, nothing else vertical: N = mg.', 'Lift: N = m(g + a) with up positive.'],
  },
  {
    id: 'm-drag',
    title: 'Drag and Terminal Velocity',
    tagline: 'Faster means more air resistance — until the forces balance',
    level: 2,
    concepts: [
      { heading: 'Drag', body: '**Drag** (air or water resistance) opposes motion through a fluid. It grows with speed — roughly with **speed squared** at everyday speeds — and with the object’s area facing the flow.' },
      { heading: 'Falling with drag', body: 'A skydiver who jumps starts with zero drag, so a = g. As she speeds up, drag grows, the resultant force shrinks, and her acceleration falls.' },
      { heading: 'Terminal velocity', body: 'When drag grows to equal the weight, the resultant force is zero and the speed stops changing: the **terminal velocity**. For a skydiver it is about 55 m/s; opening the parachute increases the area and drops it to about 5 m/s.' },
    ],
    formulas: [
      {
        name: 'Condition for terminal velocity',
        expr: 'F_drag = m g',
        vars: [
          { sym: 'F_drag', meaning: 'drag force at terminal velocity', unit: 'N' },
          { sym: 'm', meaning: 'mass', unit: 'kg' },
          { sym: 'g', meaning: '9.8 m/s²', unit: 'm/s²' },
        ],
        note: 'For an object falling vertically: at terminal velocity drag balances the weight and the acceleration is zero.',
      },
    ],
    visual: { kind: 'free-body', caption: 'When the backward force grows to match the push, the resultant is zero and the speed stops changing — just as drag balances weight at terminal velocity.' },
    worked: {
      title: 'A skydiver',
      steps: ['m = 80 kg, so W = 80 × 9.8 = 784 N', 'Just after jumping: drag ≈ 0, a = 9.8 m/s²', 'When drag = 392 N: a = (784 − 392) / 80 = 4.9 m/s²', 'At terminal velocity: drag = 784 N, a = 0'],
    },
    objectives: ['Describe how drag depends on speed and area', 'Explain how a falling object reaches terminal velocity', 'Calculate acceleration when drag acts'],
    realWorld: 'Cyclists crouch and wear smooth suits because at racing speeds most of their effort goes into pushing air aside.',
    questions: [
      { id: 'm-drag-q1', type: 'numeric', prompt: 'An 80 kg skydiver feels 392 N of drag. What is her acceleration? (g = 9.8 m/s²)', answer: 4.9, unit: 'm/s²', steps: ['Weight = 80 × 9.8 = 784 N', 'Resultant = 784 − 392 = 392 N downwards', 'a = 392 / 80 = 4.9 m/s²'], explanation: 'Half her weight is balanced by drag, so her acceleration is half of g.', hint: 'Resultant force = weight − drag.' },
      { id: 'm-drag-q2', type: 'fill', prompt: 'An 80 kg skydiver falls at terminal velocity.', sentence: 'Drag force = ___ N', answer: 784, unit: 'N', explanation: 'At terminal velocity drag equals weight: 80 × 9.8 = 784 N.', hint: 'The resultant force is zero.' },
      { id: 'm-drag-q3', type: 'truefalse', prompt: 'At terminal velocity a skydiver is still speeding up, but more slowly.', answer: false, explanation: 'At terminal velocity the forces balance, so the acceleration is zero and the speed is constant.', hint: 'What is the resultant force at terminal velocity?' },
      { id: 'm-drag-q4', type: 'mcq', prompt: 'Why does opening a parachute reduce the terminal velocity?', options: ['The larger area makes drag equal the weight at a lower speed', 'It reduces the skydiver’s weight', 'It makes gravity weaker', 'It removes the skydiver’s inertia'], answer: 0, explanation: 'Drag grows with area, so the balance between drag and weight is reached at a much lower speed.', hint: 'Which factor in drag does the parachute change?' },
      { id: 'm-drag-q5', type: 'order', prompt: 'Put the stages of a skydive in order.', items: ['Jumps: speed zero, drag zero, acceleration g', 'Speeds up; drag grows and acceleration falls', 'Drag equals weight: falls at terminal velocity', 'Opens the parachute: drag exceeds weight and she slows down', 'Reaches a new, lower terminal velocity'], explanation: 'Each change in speed changes the drag, until drag and weight balance again.', hint: 'Follow how drag changes with speed.' },
    ],
    review: ['Drag opposes motion and grows with speed and area.', 'Falling: acceleration decreases as drag grows.', 'Terminal velocity: drag = weight, a = 0.'],
  },
  {
    id: 'm-pulleys',
    title: 'Connected Objects and Pulleys',
    tagline: 'Two masses, one string, one acceleration',
    level: 3,
    concepts: [
      { heading: 'Moving together', body: 'Objects joined by a taut, light string move with the **same speed and the same size of acceleration**. Over a light, frictionless pulley the string just changes direction, and its tension is the **same on both sides**.' },
      { heading: 'Treat the whole system', body: 'For two hanging masses m₁ > m₂ (an Atwood machine), the driving force is the difference of their weights, (m₁ − m₂)g, and it accelerates the **total mass** m₁ + m₂: **a = (m₁ − m₂) g / (m₁ + m₂)**.' },
      { heading: 'Then one object', body: 'To find the **tension**, write F_net = m a for **one** of the masses. For the lighter one moving up: **T − m₂ g = m₂ a**, so T = m₂ (g + a).' },
    ],
    formulas: [
      {
        name: 'Acceleration of an Atwood machine',
        expr: 'a = (m₁ − m₂) g / (m₁ + m₂)',
        vars: [
          { sym: 'a', meaning: 'acceleration of both masses', unit: 'm/s²' },
          { sym: 'm₁', meaning: 'heavier mass', unit: 'kg' },
          { sym: 'm₂', meaning: 'lighter mass', unit: 'kg' },
          { sym: 'g', meaning: '9.8 m/s²', unit: 'm/s²' },
        ],
        note: 'Light, inextensible string over a light, frictionless pulley.',
      },
    ],
    visual: { kind: 'free-body', caption: 'In a pulley system the difference of the weights is the driving force. Here, change the push and mass to see how a resultant force drives a mass.' },
    worked: {
      title: 'Two masses over a pulley',
      steps: ['m₁ = 3.0 kg, m₂ = 2.0 kg', 'a = (3.0 − 2.0) × 9.8 / (3.0 + 2.0) = 1.96 m/s²', 'For m₂: T = m₂ (g + a) = 2.0 × (9.8 + 1.96)', 'T ≈ 23.5 N on both sides'],
    },
    objectives: ['Explain why connected objects share an acceleration', 'Find the acceleration of an Atwood machine', 'Find the tension using one object at a time'],
    realWorld: 'Lifts use a counterweight over a pulley, so the motor only has to supply the difference between the car and the counterweight.',
    questions: [
      { id: 'm-pulleys-q1', type: 'numeric', prompt: 'Masses of 3.0 kg and 2.0 kg hang over a light frictionless pulley. What is their acceleration?', answer: 1.96, unit: 'm/s²', steps: ['a = (m₁ − m₂) g / (m₁ + m₂)', 'a = 1.0 × 9.8 / 5.0', 'a = 1.96 m/s²'], explanation: 'A 9.8 N difference in weight accelerates a total of 5.0 kg: 1.96 m/s².', hint: 'Difference of weights over total mass.' },
      { id: 'm-pulleys-q2', type: 'fill', prompt: 'In the same system, the 2.0 kg mass accelerates upwards at 1.96 m/s².', sentence: 'Tension in the string ≈ ___ N', answer: 23.5, unit: 'N', explanation: 'T = m₂(g + a) = 2.0 × 11.76 ≈ 23.5 N.', hint: 'Apply F = ma to the 2.0 kg mass alone.' },
      { id: 'm-pulleys-q3', type: 'truefalse', prompt: 'With equal masses on both sides of a pulley, the masses must be at rest.', answer: false, explanation: 'Equal masses give zero resultant force, so the acceleration is zero — they stay at rest or keep moving at constant speed.', hint: 'Zero acceleration means…?' },
      { id: 'm-pulleys-q4', type: 'mcq', prompt: 'A 4.0 kg trolley on a smooth table is pulled by a string over a pulley to a hanging 1.0 kg mass. What is the acceleration?', options: ['1.96 m/s²', '2.45 m/s²', '9.8 m/s²', '0.98 m/s²'], answer: 0, explanation: 'Only the hanging weight (9.8 N) drives the system, and it accelerates 5.0 kg in total: a = 9.8 / 5.0 = 1.96 m/s².', hint: 'Driving force: the hanging weight. Mass: both objects.', mistake: '2.45 m/s² divides by the trolley’s mass only; both objects must be accelerated.' },
      { id: 'm-pulleys-q5', type: 'mcq', prompt: 'Why is the tension in an Atwood machine less than the heavier mass’s weight?', options: ['The heavier mass is accelerating downwards, so the upward force on it must be smaller than its weight', 'Pulleys always halve tension', 'Tension is always zero in a moving string', 'The lighter mass pulls downwards with its full weight on the heavy side'], answer: 0, explanation: 'For m₁: m₁g − T = m₁a, so T = m₁(g − a) < m₁g.', hint: 'Write F = ma for the heavier mass.' },
    ],
    review: ['Connected objects share the size of their acceleration.', 'Whole system first: a = (m₁ − m₂)g / (m₁ + m₂).', 'Then one object at a time for the tension.'],
  },
  {
    id: 'm-tension',
    title: 'Tension in a Rope',
    tagline: 'The pull a rope passes along',
    level: 2,
    concepts: [
      { heading: 'What tension is', body: '**Tension** is the pulling force in a stretched rope, string or cable. It acts **along the rope**, pulling on whatever is attached at each end. A rope can pull but never push.' },
      { heading: 'Light ropes', body: 'In a **light** (massless) rope the tension is the **same all along it**. Pulling a sledge with 80 N means the rope pulls the sledge with 80 N.' },
      { heading: 'Towing', body: 'When a car tows a trailer, the tow bar or rope gives the trailer its acceleration. On a smooth road **T = m_trailer × a**: a 500 kg trailer accelerating at 2.0 m/s² needs a 1000 N tension.' },
    ],
    formulas: [
      {
        name: 'Tension that accelerates a towed load',
        expr: 'T = m a',
        vars: [
          { sym: 'T', meaning: 'tension in the tow rope', unit: 'N' },
          { sym: 'm', meaning: 'mass being towed', unit: 'kg' },
          { sym: 'a', meaning: 'acceleration', unit: 'm/s²' },
        ],
        note: 'Horizontal tow with no friction on the towed load. With friction f: T − f = m a.',
      },
    ],
    visual: { kind: 'free-body', caption: 'Treat the push as the tension of a tow rope. Change it and the mass to see the acceleration it produces.' },
    worked: {
      title: 'A car towing a trailer',
      steps: ['Car 1200 kg, trailer 500 kg, a = 2.0 m/s², no friction', 'Trailer: T = 500 × 2.0 = 1000 N', 'Whole system: driving force = 1700 × 2.0 = 3400 N', 'Car alone: 3400 − 1000 = 1200 × 2.0 ✓'],
    },
    objectives: ['Describe tension as a pulling force along a rope', 'Use equal tension along a light rope', 'Find the tension needed to accelerate a towed load'],
    realWorld: 'Tow ropes carry a rated breaking load; a sudden jerk can produce a tension far above the steady pulling force.',
    questions: [
      { id: 'm-tension-q1', type: 'numeric', prompt: 'A car tows a 500 kg trailer on a smooth road, accelerating at 2.0 m/s². What is the tension in the tow rope?', answer: 1000, unit: 'N', steps: ['T = m a for the trailer', 'T = 500 × 2.0', 'T = 1000 N'], explanation: 'The rope is the only horizontal force on the trailer, so T = 1000 N.', hint: 'Apply F = ma to the trailer only.' },
      { id: 'm-tension-q2', type: 'mcq', prompt: 'A crane lifts a 200 kg crate at constant speed. What is the tension in the cable?', options: ['1960 N', '200 N', '0 N', '2160 N'], answer: 0, explanation: 'Constant speed: tension balances weight, T = 200 × 9.8 = 1960 N.', hint: 'Is the crate accelerating?' },
      { id: 'm-tension-q3', type: 'fill', prompt: 'The crane now accelerates the 200 kg crate upwards at 0.50 m/s².', sentence: 'Tension = ___ N', answer: 2060, unit: 'N', explanation: 'T = m(g + a) = 200 × 10.3 = 2060 N.', hint: 'Tension must exceed the weight by m a.' },
      { id: 'm-tension-q4', type: 'truefalse', prompt: 'A rope can push a box as well as pull it.', answer: false, explanation: 'A rope goes slack when pushed. Tension is always a pull along the rope.', hint: 'Try pushing something with a piece of string.' },
      { id: 'm-tension-q5', type: 'mcq', prompt: 'A sledge is pulled at constant velocity by a rope with 60 N tension. What is the friction on the sledge?', options: ['60 N', '0 N', '120 N', '30 N'], answer: 0, explanation: 'Constant velocity: the forces balance, so friction equals the 60 N pull.', hint: 'First law.' },
    ],
    review: ['Tension pulls along a rope; ropes cannot push.', 'In a light rope, tension is the same all along.', 'Towing on a smooth road: T = m_towed × a.'],
  },
];

/** Unit-challenge method question for "Forces in Action". */
export const challenges: { lessonId: string; question: Question }[] = [
  {
    lessonId: 'm-incline',
    question: { id: 'ch-m7-spot', type: 'spot', prompt: 'A student finds the acceleration of a 5.0 kg block sliding down a smooth 30° slope. Which line is wrong?', errorClass: 'formula', lines: ['Weight = 5.0 × 9.8 = 49 N', 'Component down the slope = 49 × cos 30° = 42.4 N', 'a = 42.4 / 5.0', 'a = 8.5 m/s²'], answer: 1, explanation: 'The component along the slope uses sin θ: 49 × sin 30° = 24.5 N, so a = 4.9 m/s². cos θ gives the component into the slope.', hint: 'Which trig function belongs to the along-slope component?' },
  },
];
