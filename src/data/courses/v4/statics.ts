import type { Lesson, Question } from '../../../types';

/** Statics, map numbers 77, 78, 79, 82, 83, 84, 85, 86, 89, 90. g = 9.8 N/kg. */
export const lessons: Lesson[] = [
  {
    id: 's-balanced-1d',
    title: 'Balanced Forces in One Dimension',
    tagline: 'Forces along a line that add up to zero',
    level: 1,
    concepts: [
      { heading: 'Zero resultant', body: 'An object is in **equilibrium** along a line when the forces on it add up to **zero**: ΣF = 0. Forces one way exactly balance forces the other way.' },
      { heading: 'Hanging objects', body: 'A lamp hanging at rest from a cord has two forces on it: its weight down and the cord’s **tension** up. Balanced means **T = W**: a 2.0 kg lamp needs a tension of 2.0 × 9.8 = **19.6 N**.' },
      { heading: 'Finding an unknown force', body: 'Write the forces with signs and set the sum to zero. Two people push a stuck crate with 300 N and 250 N to the right; it does not move, so friction must be **550 N** to the left.' },
    ],
    formulas: [
      {
        name: 'Equilibrium along a line',
        expr: 'ΣF = 0',
        vars: [{ sym: 'ΣF', meaning: 'sum of all forces along the line (with signs)', unit: 'N' }],
        note: 'Holds for objects at rest and for objects moving at constant velocity.',
      },
    ],
    visual: { kind: 'free-body', caption: 'Set the push equal to the opposing force: the resultant is zero and the cart does not accelerate.' },
    worked: {
      title: 'A hanging lamp',
      steps: ['m = 2.0 kg, so W = 2.0 × 9.8 = 19.6 N down', 'Tension T acts up', 'Equilibrium: T − W = 0', 'T = 19.6 N'],
    },
    objectives: ['State the condition for equilibrium along a line', 'Find an unknown force from balance', 'Apply it to hanging and pushed objects'],
    realWorld: 'Lift cables are chosen so that the tension that balances a full car is only a fraction of what the cable can hold.',
    questions: [
      { id: 's-balanced-1d-q1', type: 'numeric', prompt: 'A 2.0 kg lamp hangs at rest from a cord. What is the tension in the cord?', answer: 19.6, unit: 'N', steps: ['W = m g = 2.0 × 9.8 = 19.6 N', 'At rest: T = W', 'T = 19.6 N'], explanation: 'The cord must hold up the full weight.', hint: 'The two forces must balance.' },
      { id: 's-balanced-1d-q2', type: 'fill', prompt: 'Two people push a crate to the right with 300 N and 250 N. It does not move.', sentence: 'Friction on the crate = ___ N', answer: 550, unit: 'N', explanation: 'The pushes total 550 N to the right, so friction must be 550 N to the left.', hint: 'The resultant must be zero.' },
      { id: 's-balanced-1d-q3', type: 'truefalse', prompt: 'An object in equilibrium must be at rest.', answer: false, explanation: 'Zero resultant force means zero acceleration: the object can be at rest or moving at constant velocity.', hint: 'What does ΣF = 0 say about acceleration?' },
      { id: 's-balanced-1d-q4', type: 'mcq', prompt: 'In a tug of war, team A pulls with 1200 N and the rope does not move. How hard does team B pull?', options: ['1200 N', '0 N', '2400 N', '600 N'], answer: 0, explanation: 'No movement means the forces on the rope balance: 1200 N each way.', hint: 'Balanced forces along the rope.' },
      { id: 's-balanced-1d-q5', type: 'mcq', prompt: 'A book rests on a table while a student presses down on it with 5 N. The book weighs 10 N. What is the normal force from the table?', options: ['15 N', '10 N', '5 N', '0 N'], answer: 0, explanation: 'Up must balance down: N = 10 + 5 = 15 N.', hint: 'Add the downward forces.' },
    ],
    review: ['Equilibrium along a line: ΣF = 0.', 'Hanging at rest: tension = weight.', 'Use signs and set the sum to zero to find unknowns.'],
  },
  {
    id: 's-resolving',
    title: 'Resolving Forces for Equilibrium',
    tagline: 'Horizontal and vertical must each balance',
    level: 2,
    concepts: [
      { heading: 'Two conditions', body: 'With forces at angles, resolve each one into **horizontal** and **vertical** components. Equilibrium needs **ΣF_x = 0** and **ΣF_y = 0** separately.' },
      { heading: 'A picture on two strings', body: 'A 20 N picture hangs from two strings, each at 30° above the horizontal. Their horizontal parts cancel by symmetry; vertically, **2T sin 30° = 20 N**, so T = **20 N** — each string carries as much as the whole picture.' },
      { heading: 'Shallow angles are costly', body: 'As the strings get closer to horizontal, sin θ shrinks and the tension needed grows. A washing line pulled almost straight carries an enormous tension.' },
    ],
    formulas: [
      {
        name: 'Equilibrium in components',
        expr: 'ΣF_x = 0    ΣF_y = 0',
        vars: [
          { sym: 'ΣF_x', meaning: 'sum of horizontal components', unit: 'N' },
          { sym: 'ΣF_y', meaning: 'sum of vertical components', unit: 'N' },
        ],
        note: 'Both sums must be zero. Choose the axes to make resolving as easy as possible.',
      },
    ],
    visual: { kind: 'vector-add', caption: 'Two forces on one crate. Set their sizes and directions; the dashed lines show the components that must balance.' },
    worked: {
      title: 'A picture on two strings',
      steps: ['W = 20 N; strings at 30° above the horizontal', 'Horizontal: T cos 30° − T cos 30° = 0 ✓', 'Vertical: 2T sin 30° = 20', 'T = 20 / (2 × 0.5) = 20 N'],
    },
    objectives: ['Resolve forces into perpendicular components', 'Apply ΣF_x = 0 and ΣF_y = 0', 'Explain why shallow angles need large tensions'],
    realWorld: 'Climbers avoid anchoring a rope between two bolts at a wide angle, because the load on each bolt can exceed the climber’s weight.',
    questions: [
      { id: 's-resolving-q1', type: 'numeric', prompt: 'A 20 N picture hangs from two strings, each 30° above the horizontal. What is the tension in each string?', answer: 20, unit: 'N', steps: ['Vertical: 2T sin 30° = 20', '2T × 0.5 = 20', 'T = 20 N'], explanation: 'Each string supplies 10 N upwards, which needs T = 20 N at 30°.', hint: 'Only the vertical components hold the picture up.' },
      { id: 's-resolving-q2', type: 'mcq', prompt: 'If the same picture’s strings were at 60° above the horizontal, the tension would be…', options: ['smaller (about 11.5 N)', 'larger', 'the same', 'zero'], answer: 0, explanation: '2T sin 60° = 20 gives T = 20 / 1.73 ≈ 11.5 N. Steeper strings need less tension.', hint: 'sin 60° is bigger than sin 30°.' },
      { id: 's-resolving-q3', type: 'truefalse', prompt: 'For equilibrium in two dimensions, it is enough that the vertical forces balance.', answer: false, explanation: 'The horizontal forces must balance too; otherwise the object accelerates sideways.', hint: 'There are two conditions.' },
      { id: 's-resolving-q4', type: 'fill', prompt: 'A 40 N rope pull at 30° above the horizontal holds a sledge still on flat ice against a horizontal brake force.', sentence: 'Brake force = ___ N', answer: 34.64, unit: 'N', tolerance: 0.01, explanation: 'Horizontally: 40 cos 30° ≈ 34.6 N must be balanced by the brake force.', hint: 'Only the horizontal component matters here.' },
      { id: 's-resolving-q5', type: 'mcq', prompt: 'Why is it hard to pull a washing line perfectly straight?', options: ['The tension needed to hold even a small weight becomes enormous as the angle approaches zero', 'The line gets heavier', 'Gravity is stronger on a straight line', 'Rope cannot be horizontal'], answer: 0, explanation: '2T sin θ = W; as θ → 0, sin θ → 0, so T → very large.', hint: 'Look at 2T sin θ = W.' },
    ],
    review: ['Resolve every force into x and y.', 'Equilibrium: ΣF_x = 0 and ΣF_y = 0.', 'Shallow angles need large tensions.'],
  },
  {
    id: 's-equilibrium-2d',
    title: 'Force Equilibrium in Two Dimensions',
    tagline: 'Three forces in balance make a closed triangle',
    level: 2,
    concepts: [
      { heading: 'Closing the triangle', body: 'If three forces keep an object in equilibrium, drawing them **tip to tail** makes a **closed triangle**: you end up where you started, because the resultant is zero.' },
      { heading: 'Finding the third force', body: 'The third force must be **equal and opposite to the resultant of the other two**. Forces of 30 N east and 40 N north need a third force of **50 N** pointing south-west (37° south of west).' },
      { heading: 'Concurrent forces', body: 'Three non-parallel forces in equilibrium must also act through **one point**; otherwise they would make the object turn. That is why a sign held by a cable and a strut has the lines of all three forces meeting at a point.' },
    ],
    formulas: [
      {
        name: 'Three forces in equilibrium',
        expr: 'F₁ + F₂ + F₃ = 0 (vector sum)',
        vars: [{ sym: 'F₁, F₂, F₃', meaning: 'the three forces as vectors', unit: 'N' }],
        note: 'Equivalent to ΣF_x = 0 and ΣF_y = 0; drawn tip to tail the forces form a closed triangle.',
      },
    ],
    visual: { kind: 'vector-add', caption: 'Set two forces; the third force needed for equilibrium is the resultant reversed.' },
    worked: {
      title: 'Three ropes on a ring',
      steps: ['Rope 1: 30 N east; rope 2: 40 N north', 'Resultant of the two: √(30² + 40²) = 50 N', 'Direction: tan⁻¹(40 / 30) ≈ 53° north of east', 'Rope 3 must pull 50 N in the opposite direction (53° south of west)'],
    },
    objectives: ['Use a closed vector triangle for three forces in equilibrium', 'Find the third force needed for equilibrium', 'Explain why the forces must meet at a point'],
    realWorld: 'Tent guy ropes are arranged so that each pole is held by forces whose vector sum is zero.',
    questions: [
      { id: 's-equilibrium-2d-q1', type: 'numeric', prompt: 'A ring is pulled 30 N east and 40 N north. What size of third force keeps it in equilibrium?', answer: 50, unit: 'N', steps: ['Resultant of the two = √(30² + 40²)', '= 50 N', 'The third force must be 50 N, opposite to it'], explanation: 'The third force cancels the resultant of the other two.', hint: 'Find the resultant of the two known forces.' },
      { id: 's-equilibrium-2d-q2', type: 'mcq', prompt: 'Three forces in equilibrium are drawn tip to tail. What shape do they make?', options: ['A closed triangle', 'A straight line', 'An open zig-zag', 'A circle'], answer: 0, explanation: 'Zero resultant means the last arrow ends where the first one started.', hint: 'Where does the last arrow end?' },
      { id: 's-equilibrium-2d-q3', type: 'truefalse', prompt: 'Any three forces whose vector sum is zero keep an object completely still, wherever they act.', answer: false, explanation: 'Zero resultant force prevents acceleration, but if the forces do not pass through one point they can make it rotate.', hint: 'Could they turn the object?' },
      { id: 's-equilibrium-2d-q4', type: 'fill', prompt: 'Forces of 6.0 N east and 8.0 N south act on a point; a third force keeps it in equilibrium.', sentence: 'Size of the third force = ___ N', answer: 10, unit: 'N', explanation: '√(6² + 8²) = 10 N, pointing towards the north-west to cancel the others.', hint: 'Pythagoras.' },
      { id: 's-equilibrium-2d-q5', type: 'mcq', prompt: 'Two forces act on an object: 5 N east and 5 N west, plus a third force. For equilibrium, the third force must be…', options: ['zero', '10 N east', '5 N north', '10 N west'], answer: 0, explanation: 'The first two already cancel, so the third must be zero.', hint: 'What is the resultant of the first two?' },
    ],
    review: ['Three forces in equilibrium form a closed triangle.', 'The third force is the reversed resultant of the other two.', 'Non-parallel forces in equilibrium meet at a point.'],
  },
  {
    id: 's-cw-acw',
    title: 'Clockwise and Anticlockwise Moments',
    tagline: 'Add up the turning effects on each side',
    level: 1,
    concepts: [
      { heading: 'Two senses of turning', body: 'Every moment about a pivot turns either **clockwise** or **anticlockwise**. Add all the clockwise moments together and all the anticlockwise moments together, each as **force × perpendicular distance**.' },
      { heading: 'Seesaw check', body: 'A 400 N child sits 1.5 m left of a seesaw’s pivot (anticlockwise 600 N·m); a 300 N child sits 2.0 m right (clockwise 600 N·m). The totals are equal, so the seesaw **balances**.' },
      { heading: 'Which way it turns', body: 'If the totals differ, the larger side wins and the object starts to rotate that way. Moving a child further from the pivot increases her moment without changing her weight.' },
    ],
    formulas: [
      {
        name: 'Total moments on each side',
        expr: 'ΣM_cw = F₁d₁ + F₂d₂ + …    ΣM_acw = F₃d₃ + …',
        vars: [
          { sym: 'ΣM_cw', meaning: 'total clockwise moment', unit: 'N·m' },
          { sym: 'ΣM_acw', meaning: 'total anticlockwise moment', unit: 'N·m' },
          { sym: 'F, d', meaning: 'each force and its perpendicular distance from the pivot', unit: 'N, m' },
        ],
        note: 'All moments must be taken about the same pivot point.',
      },
    ],
    visual: { kind: 'lever', caption: 'Slide the weights along the seesaw. It balances when the clockwise and anticlockwise moments are equal.' },
    worked: {
      title: 'Two children on a seesaw',
      steps: ['Anticlockwise: 400 N × 1.5 m = 600 N·m', 'Clockwise: 300 N × 2.0 m = 600 N·m', '600 N·m = 600 N·m', 'The seesaw balances'],
    },
    objectives: ['Classify moments as clockwise or anticlockwise', 'Add moments on each side of a pivot', 'Predict which way an object will turn'],
    realWorld: 'A crane driver checks the load chart so the load’s moment never exceeds the counterweight’s moment about the tower.',
    questions: [
      { id: 's-cw-acw-q1', type: 'numeric', prompt: 'A 400 N child sits 1.5 m from a seesaw’s pivot. How far from the pivot on the other side must a 300 N child sit to balance?', answer: 2, unit: 'm', steps: ['Anticlockwise = 400 × 1.5 = 600 N·m', 'Clockwise = 300 × d', '300 d = 600, so d = 2.0 m'], explanation: 'The lighter child needs a longer distance to make the same moment.', hint: 'Make the two moments equal.' },
      { id: 's-cw-acw-q2', type: 'mcq', prompt: 'Weights of 10 N at 0.30 m and 20 N at 0.10 m hang on the right of a pivot. What is the total clockwise moment?', options: ['5 N·m', '3 N·m', '9 N·m', '30 N·m'], answer: 0, explanation: '10 × 0.30 + 20 × 0.10 = 3 + 2 = 5 N·m.', hint: 'Add force × distance for each weight.' },
      { id: 's-cw-acw-q3', type: 'truefalse', prompt: 'A heavier child always makes a seesaw tip towards her side.', answer: false, explanation: 'What matters is the moment, force × distance. A lighter child sitting further out can balance or beat her.', hint: 'Moment = force × distance.' },
      { id: 's-cw-acw-q4', type: 'fill', prompt: 'On a metre rule balanced at its centre, a 2.0 N weight hangs 0.40 m left of the pivot.', sentence: 'Anticlockwise moment = ___ N·m', answer: 0.8, unit: 'N·m', explanation: '2.0 × 0.40 = 0.80 N·m.', hint: 'Force × perpendicular distance.' },
      { id: 's-cw-acw-q5', type: 'mcq', prompt: 'Clockwise moments total 12 N·m and anticlockwise moments total 9 N·m. What happens?', options: ['It starts to turn clockwise', 'It turns anticlockwise', 'It stays balanced', 'It moves sideways'], answer: 0, explanation: 'The larger total wins: there is a resultant clockwise moment of 3 N·m.', hint: 'Which total is bigger?' },
    ],
    review: ['Add clockwise and anticlockwise moments separately.', 'Equal totals: balanced.', 'Larger total: turns that way.'],
  },
  {
    id: 's-rot-equilibrium',
    title: 'Rotational Equilibrium',
    tagline: 'No resultant moment about any point',
    level: 2,
    concepts: [
      { heading: 'The principle of moments', body: 'An object is in **rotational equilibrium** when the **sum of clockwise moments equals the sum of anticlockwise moments** about **any** point. Then it does not start to rotate (or keeps rotating steadily).' },
      { heading: 'Choose the pivot cleverly', body: 'You may take moments about **any point**. Choosing the point where an unknown force acts removes that force from the equation, because its distance is zero.' },
      { heading: 'Two conditions together', body: 'Full equilibrium needs **both** ΣF = 0 (no acceleration) and ΣM = 0 (no rotation). Use moments to find one unknown, then forces to find another.' },
    ],
    formulas: [
      {
        name: 'Principle of moments',
        expr: 'ΣM_cw = ΣM_acw',
        vars: [
          { sym: 'ΣM_cw', meaning: 'total clockwise moment about a point', unit: 'N·m' },
          { sym: 'ΣM_acw', meaning: 'total anticlockwise moment about the same point', unit: 'N·m' },
        ],
        note: 'True about every point when the object is in rotational equilibrium.',
      },
    ],
    visual: { kind: 'lever', caption: 'Find the balance point: both conditions — zero net force and zero net moment — must hold.' },
    worked: {
      title: 'A plank on a support',
      steps: ['A uniform 2.0 m plank (weight 80 N) is pivoted 0.50 m from its left end', 'The weight acts at the centre: 0.50 m right of the pivot → 80 × 0.50 = 40 N·m clockwise', 'A load F at the left end: F × 0.50 anticlockwise', 'Balance: 0.50 F = 40, so F = 80 N'],
    },
    objectives: ['State the principle of moments', 'Choose a pivot that eliminates an unknown force', 'Combine force and moment balance'],
    realWorld: 'Mobile sculptures hang perfectly level because each arm is balanced by moments about its hanging point.',
    questions: [
      { id: 's-rot-equilibrium-q1', type: 'numeric', prompt: 'A uniform 2.0 m plank weighing 80 N rests on a pivot 0.50 m from its left end. What load at the left end balances it?', answer: 80, unit: 'N', steps: ['Plank’s weight acts 0.50 m right of the pivot: 80 × 0.50 = 40 N·m', 'Load: F × 0.50 m', 'F = 40 / 0.50 = 80 N'], explanation: 'The load and the plank’s weight act at equal distances, so they must be equal.', hint: 'Where does the plank’s weight act?' },
      { id: 's-rot-equilibrium-q2', type: 'mcq', prompt: 'Why take moments about the point where an unknown force acts?', options: ['That force then has zero moment and drops out of the equation', 'Moments are only valid there', 'It makes the object lighter', 'Forces there are always zero'], answer: 0, explanation: 'Its distance from that point is zero, so its moment is zero; one unknown fewer.', hint: 'What is the moment of a force about its own point of action?' },
      { id: 's-rot-equilibrium-q3', type: 'truefalse', prompt: 'If clockwise and anticlockwise moments balance about one point of an object in full equilibrium, they balance about every point.', answer: true, explanation: 'For an object with ΣF = 0 and ΣM = 0 about one point, the moments balance about any point.', hint: 'Full equilibrium has no preferred point.' },
      { id: 's-rot-equilibrium-q4', type: 'fill', prompt: 'A 1.0 m rule pivoted at its centre has 4.0 N at 0.20 m left and an unknown weight at 0.40 m right.', sentence: 'Unknown weight = ___ N', answer: 2, unit: 'N', explanation: '4.0 × 0.20 = W × 0.40, so W = 2.0 N.', hint: 'Equal moments.' },
      { id: 's-rot-equilibrium-q5', type: 'mcq', prompt: 'Which pair of conditions guarantees that a rigid object stays at rest?', options: ['ΣF = 0 and ΣM = 0 (and it starts at rest)', 'ΣF = 0 only', 'ΣM = 0 only', 'Its weight equals the normal force'], answer: 0, explanation: 'No resultant force stops it accelerating; no resultant moment stops it rotating.', hint: 'Two kinds of motion.' },
    ],
    review: ['Principle of moments: ΣM_cw = ΣM_acw about any point.', 'Take moments about an unknown force to remove it.', 'Equilibrium needs ΣF = 0 and ΣM = 0.'],
  },
  {
    id: 's-angled-lever',
    title: 'Forces Acting at an Angle to a Lever',
    tagline: 'Only the perpendicular part turns',
    level: 2,
    concepts: [
      { heading: 'Perpendicular distance', body: 'The moment of a force is **force × perpendicular distance** from the pivot to the force’s **line of action**. If the force is at an angle θ to the lever, that distance is **d sin θ**.' },
      { heading: 'Or the perpendicular component', body: 'Equivalently, use the component of the force **perpendicular to the lever**, F sin θ, times the full length d: **M = F d sin θ**. Both give the same answer.' },
      { heading: 'Best angle', body: 'The moment is largest at **θ = 90°** (sin θ = 1) and zero when the force points straight along the lever (θ = 0). That is why you push a door at right angles to it.' },
    ],
    formulas: [
      {
        name: 'Moment of an angled force',
        expr: 'M = F d sin θ',
        vars: [
          { sym: 'M', meaning: 'moment about the pivot', unit: 'N·m' },
          { sym: 'F', meaning: 'force', unit: 'N' },
          { sym: 'd', meaning: 'distance from the pivot to where the force acts', unit: 'm' },
          { sym: 'θ', meaning: 'angle between the force and the lever', unit: '°' },
        ],
        note: 'θ is measured between the force and the lever arm; at 90° this is simply F d.',
      },
    ],
    visual: { kind: 'lever', caption: 'Torque is the turning effect you met as a moment: the same force gives more torque further from the pivot — and more when it is at right angles.' },
    worked: {
      title: 'A spanner pulled at an angle',
      steps: ['F = 50 N, d = 0.30 m, θ = 60° to the handle', 'M = F d sin θ', 'M = 50 × 0.30 × sin 60° ≈ 50 × 0.30 × 0.866', 'M ≈ 13 N·m (15 N·m if pulled at 90°)'],
    },
    objectives: ['Find the perpendicular distance to a force’s line of action', 'Calculate M = F d sin θ', 'Explain why forces at right angles turn best'],
    realWorld: 'Mechanics use torque wrenches pulled at right angles to the handle, so the dial reading matches the moment actually applied.',
    questions: [
      { id: 's-angled-lever-q1', type: 'numeric', prompt: 'A 50 N force acts on a spanner 0.30 m from the nut, at 60° to the handle. What is its moment?', answer: 13, unit: 'N·m', tolerance: 0.02, steps: ['M = F d sin θ', 'M = 50 × 0.30 × sin 60°', 'M ≈ 13 N·m'], explanation: '50 × 0.30 × 0.866 ≈ 13 N·m.', hint: 'Use the sine of the angle between the force and the handle.' },
      { id: 's-angled-lever-q2', type: 'mcq', prompt: 'At what angle to a door should you push to open it most easily?', options: ['90°', '0°', '45°', '180°'], answer: 0, explanation: 'sin θ is largest at 90°, so the same push gives the biggest moment.', hint: 'When is sin θ largest?' },
      { id: 's-angled-lever-q3', type: 'truefalse', prompt: 'Pushing a door straight towards its hinge (along the door) does not make it turn.', answer: true, explanation: 'The line of action passes through the pivot, so the perpendicular distance — and the moment — is zero.', hint: 'θ = 0.' },
      { id: 's-angled-lever-q4', type: 'fill', prompt: 'A 20 N force acts 0.50 m from a pivot at 30° to the lever.', sentence: 'Moment = ___ N·m', answer: 5, unit: 'N·m', explanation: '20 × 0.50 × sin 30° = 20 × 0.50 × 0.5 = 5.0 N·m.', hint: 'sin 30° = 0.5.' },
      { id: 's-angled-lever-q5', type: 'mcq', prompt: 'A force of 40 N acts 0.25 m from a pivot. Its line of action passes 0.10 m from the pivot. What is the moment?', options: ['4.0 N·m', '10 N·m', '1.6 N·m', '14 N·m'], answer: 0, explanation: 'The moment uses the perpendicular distance to the line of action: 40 × 0.10 = 4.0 N·m.', hint: 'Perpendicular distance, not the distance along the lever.' },
    ],
    review: ['Moment = force × perpendicular distance to the line of action.', 'M = F d sin θ.', 'Largest at 90°, zero along the lever.'],
  },
  {
    id: 's-levers',
    title: 'Levers and Mechanical Advantage',
    tagline: 'Trade distance for force',
    level: 2,
    concepts: [
      { heading: 'How a lever helps', body: 'A lever balances moments about a **fulcrum**: effort × effort arm = load × load arm. A long effort arm lets a **small effort** balance a **large load**.' },
      { heading: 'Mechanical advantage', body: '**Mechanical advantage (MA) = load ÷ effort**. For an ideal lever it equals **effort arm ÷ load arm**. A crowbar with a 1.2 m effort arm and a 0.20 m load arm has MA = 6: a 100 N push moves a 600 N load.' },
      { heading: 'Nothing for free', body: 'The effort moves further than the load by the same factor, so the **work done** is the same (or more, with friction). Levers multiply force, not energy. Tweezers and arms have MA < 1, trading force for speed and reach.' },
    ],
    formulas: [
      {
        name: 'Mechanical advantage of a lever',
        expr: 'MA = load / effort = effort arm / load arm',
        vars: [
          { sym: 'MA', meaning: 'mechanical advantage', unit: '' },
          { sym: 'load, effort', meaning: 'forces on the lever', unit: 'N' },
          { sym: 'effort arm, load arm', meaning: 'perpendicular distances from the fulcrum', unit: 'm' },
        ],
        note: 'The second equality holds for an ideal lever with no friction and negligible weight.',
      },
    ],
    visual: { kind: 'lever', caption: 'Slide the weights along the beam. A small weight far from the pivot balances a large weight close to it.' },
    worked: {
      title: 'A crowbar',
      steps: ['Effort arm 1.2 m, load arm 0.20 m', 'MA = 1.2 / 0.20 = 6', 'To lift a 600 N load: effort = 600 / 6 = 100 N', 'The effort moves 6 times as far as the load'],
    },
    objectives: ['Explain how a lever multiplies force', 'Calculate mechanical advantage', 'Explain why a lever does not create energy'],
    realWorld: 'Wheelbarrows, bottle openers and scissors are all levers designed with a long effort arm.',
    questions: [
      { id: 's-levers-q1', type: 'numeric', prompt: 'A crowbar has an effort arm of 1.2 m and a load arm of 0.20 m. What effort lifts a 600 N load?', answer: 100, unit: 'N', steps: ['MA = 1.2 / 0.20 = 6', 'Effort = load / MA', 'Effort = 600 / 6 = 100 N'], explanation: 'A mechanical advantage of 6 means one sixth of the load as effort.', hint: 'Find the mechanical advantage first.' },
      { id: 's-levers-q2', type: 'mcq', prompt: 'A lever lifts a 500 N load with a 125 N effort. What is its mechanical advantage?', options: ['4', '0.25', '625', '375'], answer: 0, explanation: 'MA = load / effort = 500 / 125 = 4.', hint: 'Load divided by effort.' },
      { id: 's-levers-q3', type: 'truefalse', prompt: 'A lever with a mechanical advantage of 5 lets you do less work to lift a load.', answer: false, explanation: 'You push with a fifth of the force, but over five times the distance. The work is the same (more with friction).', hint: 'Work = force × distance.' },
      { id: 's-levers-q4', type: 'fill', prompt: 'A wheelbarrow carries a 900 N load 0.40 m from the wheel axle; you lift the handles 1.2 m from the axle.', sentence: 'Effort needed = ___ N', answer: 300, unit: 'N', explanation: 'Moments about the axle: effort × 1.2 = 900 × 0.40, so effort = 300 N.', hint: 'Take moments about the wheel.' },
      { id: 's-levers-q5', type: 'mcq', prompt: 'Why do tweezers have a mechanical advantage less than 1?', options: ['The effort is applied closer to the pivot than the load, giving precision instead of force', 'They are badly designed', 'Their pivot is at the load', 'They are made of metal'], answer: 0, explanation: 'Squeezing near the hinge makes the tips move further and more delicately, at the cost of force.', hint: 'Compare the effort arm and the load arm.' },
    ],
    review: ['Effort × effort arm = load × load arm.', 'MA = load / effort = effort arm / load arm (ideal).', 'Levers multiply force, not energy.'],
  },
  {
    id: 's-couples',
    title: 'Couples and Turning Effects',
    tagline: 'Two equal, opposite forces that only rotate',
    level: 2,
    concepts: [
      { heading: 'What a couple is', body: 'A **couple** is a pair of **equal, opposite, parallel** forces that do **not** act along the same line. Turning a steering wheel with both hands, or a tap with finger and thumb, applies a couple.' },
      { heading: 'Pure rotation', body: 'The two forces cancel, so a couple produces **no resultant force** and no acceleration of the centre of mass — only **rotation**.' },
      { heading: 'Torque of a couple', body: 'Its turning effect is **T = F × d**, where d is the **perpendicular distance between the two forces**. Hands applying 20 N each on opposite sides of a 0.40 m steering wheel give a torque of 20 × 0.40 = **8.0 N·m**, the same about any point.' },
    ],
    formulas: [
      {
        name: 'Torque of a couple',
        expr: 'T = F d',
        vars: [
          { sym: 'T', meaning: 'torque (moment) of the couple', unit: 'N·m' },
          { sym: 'F', meaning: 'size of one of the forces', unit: 'N' },
          { sym: 'd', meaning: 'perpendicular distance between the lines of the two forces', unit: 'm' },
        ],
        note: 'The forces must be equal, opposite and parallel; the torque is the same about every point.',
      },
    ],
    visual: { kind: 'lever', caption: 'A force far from the pivot gives a large turning effect. In a couple, two such forces work together and cancel each other’s push.' },
    worked: {
      title: 'A steering wheel',
      steps: ['Diameter 0.40 m; 20 N up on one side, 20 N down on the other', 'Perpendicular distance between the forces: d = 0.40 m', 'T = F d = 20 × 0.40', 'T = 8.0 N·m, with no resultant force'],
    },
    objectives: ['Recognise a couple', 'Explain why a couple causes rotation without acceleration', 'Calculate the torque of a couple'],
    realWorld: 'A wheel brace for changing tyres has two arms so that you can apply a couple: the wheel nut turns without the brace sliding sideways.',
    questions: [
      { id: 's-couples-q1', type: 'numeric', prompt: 'Two hands push with 20 N each, in opposite directions, on opposite sides of a 0.40 m diameter steering wheel. What is the torque?', answer: 8, unit: 'N·m', steps: ['T = F d', 'T = 20 × 0.40', 'T = 8.0 N·m'], explanation: 'One force times the distance between the two lines of action.', hint: 'Use the distance between the two forces.' },
      { id: 's-couples-q2', type: 'mcq', prompt: 'What is the resultant force of a couple?', options: ['Zero', 'Twice one of the forces', 'Equal to one of the forces', 'It depends on the distance between them'], answer: 0, explanation: 'The forces are equal and opposite, so they cancel; only rotation results.', hint: 'Add the two forces as vectors.' },
      { id: 's-couples-q3', type: 'truefalse', prompt: 'The torque of a couple depends on which point you take moments about.', answer: false, explanation: 'For a couple the torque F × d is the same about every point.', hint: 'Try two different points.' },
      { id: 's-couples-q4', type: 'fill', prompt: 'A tap is turned by finger and thumb, each pushing 6.0 N, 0.030 m apart.', sentence: 'Torque = ___ N·m', answer: 0.18, unit: 'N·m', explanation: 'T = 6.0 × 0.030 = 0.18 N·m.', hint: 'F × d.' },
      { id: 's-couples-q5', type: 'mcq', prompt: 'Which is an example of a couple?', options: ['Two hands turning a steering wheel', 'Pushing a box along the floor', 'A book resting on a table', 'Two people pulling a rope the same way'], answer: 0, explanation: 'The steering wheel gets equal, opposite, parallel forces on opposite sides.', hint: 'Equal, opposite, not in line.' },
    ],
    review: ['A couple: equal, opposite, parallel forces not in line.', 'No resultant force: rotation only.', 'Torque = F × distance between the forces.'],
  },
  {
    id: 's-beam',
    title: 'Equilibrium of a Supported Beam',
    tagline: 'Find the support forces with moments',
    level: 3,
    concepts: [
      { heading: 'A beam on two supports', body: 'A bridge deck or a shelf rests on supports that push up with **reaction forces**. To find them you need both conditions: **ΣF = 0** and **ΣM = 0**.' },
      { heading: 'Moments about one support', body: 'Take moments about **one support** to remove its unknown force. The beam’s own weight acts at its **centre of mass** — the middle, for a uniform beam.' },
      { heading: 'Then the forces', body: 'Once one reaction is known, vertical balance gives the other: the two reactions add up to the **total weight** on the beam. The support nearer a heavy load carries more of it.' },
    ],
    formulas: [
      {
        name: 'Reactions of a beam on two supports',
        expr: 'R_A + R_B = ΣW    ΣM about A = 0',
        vars: [
          { sym: 'R_A, R_B', meaning: 'upward forces from the two supports', unit: 'N' },
          { sym: 'ΣW', meaning: 'total weight on the beam, including its own', unit: 'N' },
        ],
        note: 'Static beam with vertical loads; a uniform beam’s weight acts at its centre.',
      },
    ],
    visual: { kind: 'beam-supports', params: { length: 4, weight: 200, load: 600, loadAt: 1 }, caption: 'Every force on the beam, drawn where it acts. Both conditions — zero net force and zero net moment — must hold.' },
    worked: {
      title: 'A plank bridge',
      steps: ['Uniform 4.0 m beam, weight 200 N, on supports at both ends; a 600 N load 1.0 m from the left end', 'Moments about the left support: R_B × 4.0 = 200 × 2.0 + 600 × 1.0 = 1000', 'R_B = 250 N', 'R_A = 800 − 250 = 550 N'],
    },
    objectives: ['Draw the forces on a supported beam', 'Find support forces using moments and force balance', 'Explain why the nearer support takes more load'],
    realWorld: 'Bridge engineers calculate the reactions on every pier for the worst position of the heaviest lorry.',
    questions: [
      { id: 's-beam-q1', visual: { kind: 'beam-supports', params: { length: 4, weight: 200, load: 600, loadAt: 1 } }, type: 'numeric', prompt: 'A uniform 4.0 m beam weighing 200 N rests on supports at its ends. A 600 N load sits 1.0 m from the left end. What is the force from the right support?', answer: 250, unit: 'N', steps: ['Moments about the left support', 'R_B × 4.0 = 200 × 2.0 + 600 × 1.0 = 1000 N·m', 'R_B = 250 N'], explanation: 'The beam’s weight acts at 2.0 m; the load at 1.0 m.', hint: 'Take moments about the left support.' },
      { id: 's-beam-q2', type: 'fill', prompt: 'For the same beam, the right support pushes up with 250 N.', sentence: 'Force from the left support = ___ N', answer: 550, unit: 'N', explanation: 'Total weight = 800 N, so R_A = 800 − 250 = 550 N.', hint: 'The two reactions add to the total weight.' },
      { id: 's-beam-q3', type: 'truefalse', prompt: 'A support closer to a heavy load carries more of the load than the far support.', answer: true, explanation: 'Taking moments about the far support, the near support’s force has to balance a large moment with a large force.', hint: 'Try the beam example.' },
      { id: 's-beam-q4', type: 'mcq', prompt: 'Where does the weight of a uniform beam act?', options: ['At its centre', 'At each support equally', 'At its heavier end', 'Spread evenly with no single point'], answer: 0, explanation: 'For a uniform beam, the centre of mass is at the middle, so its weight acts there.', hint: 'Uniform means evenly spread.' },
      { id: 's-beam-q5', type: 'mcq', prompt: 'A light 3.0 m plank rests on supports at its ends. A 900 N person stands 1.0 m from the left end. How much does the left support carry?', options: ['600 N', '300 N', '450 N', '900 N'], answer: 0, explanation: 'About the right support: R_A × 3.0 = 900 × 2.0, so R_A = 600 N; the right takes 300 N.', hint: 'Take moments about the right end.' },
    ],
    review: ['Use ΣM = 0 about one support, then ΣF = 0.', 'A uniform beam’s weight acts at its centre.', 'Reactions add up to the total weight.'],
  },
  {
    id: 's-combined',
    title: 'Combined Force and Moment Problems',
    tagline: 'Ladders, shelves and brackets',
    level: 3,
    concepts: [
      { heading: 'A ladder against a wall', body: 'A ladder resting on rough ground against a smooth wall has four forces: its **weight**, the **ground’s normal force** (up), **friction** at the foot (towards the wall) and the **wall’s normal force** (horizontal, away from the wall).' },
      { heading: 'Three equations', body: 'Vertically: ground normal = weight. Horizontally: friction = wall’s push. Moments about the **foot** remove two unknowns at once and give the wall’s push.' },
      { heading: 'When it slips', body: 'Friction cannot exceed μN. The flatter the ladder, the larger the friction needed — which is why ladders slip when their foot is placed too far from the wall.' },
    ],
    formulas: [
      {
        name: 'Ladder: moments about the foot',
        expr: 'N_W × h = W × (x / 2)',
        vars: [
          { sym: 'N_W', meaning: 'push of the smooth wall (horizontal)', unit: 'N' },
          { sym: 'h', meaning: 'height of the top of the ladder', unit: 'm' },
          { sym: 'W', meaning: 'weight of the ladder', unit: 'N' },
          { sym: 'x', meaning: 'distance of the foot from the wall', unit: 'm' },
        ],
        note: 'Uniform ladder, smooth wall, nobody standing on it; friction at the foot then equals N_W.',
      },
    ],
    visual: { kind: 'center-of-mass', caption: 'Tilt the block. Whether something stays put depends on where its weight acts relative to its supports.', params: { mode: 'tilt' } },
    worked: {
      title: 'A 5.0 m ladder',
      steps: ['Weight 300 N; foot 3.0 m from the wall; top 4.0 m up', 'Weight acts 1.5 m from the foot horizontally', 'Moments about the foot: N_W × 4.0 = 300 × 1.5, so N_W = 112.5 N', 'Friction at the foot = 112.5 N; ground normal = 300 N'],
    },
    objectives: ['Identify all the forces in a combined problem', 'Use force balance and moments together', 'Explain why a ladder slips'],
    realWorld: 'Safety guidance says to place a ladder’s foot one unit out for every four units up, so the friction needed stays small.',
    questions: [
      { id: 's-combined-q1', type: 'numeric', prompt: 'A uniform 5.0 m ladder weighing 300 N leans on a smooth wall with its foot 3.0 m from the wall (top 4.0 m up). What is the wall’s push?', answer: 112.5, unit: 'N', steps: ['Moments about the foot', 'N_W × 4.0 = 300 × 1.5', 'N_W = 112.5 N'], explanation: 'The weight acts halfway along, 1.5 m horizontally from the foot.', hint: 'Take moments about the foot.' },
      { id: 's-combined-q2', type: 'mcq', prompt: 'For that ladder, what friction force acts at the foot?', options: ['112.5 N towards the wall', '300 N', '0 N', '112.5 N away from the wall'], answer: 0, explanation: 'Horizontal balance: friction must equal the wall’s push, pointing towards the wall.', hint: 'The horizontal forces must cancel.' },
      { id: 's-combined-q3', type: 'truefalse', prompt: 'Moving the foot of a ladder further from the wall reduces the friction it needs.', answer: false, explanation: 'A flatter ladder has a larger moment from its weight and a smaller height, so the wall’s push — and the friction — increase.', hint: 'Look at N_W × h = W × x/2.' },
      { id: 's-combined-q4', type: 'fill', prompt: 'The same ladder stands on ground with μ = 0.30.', sentence: 'Maximum friction available = ___ N', answer: 90, unit: 'N', explanation: 'f_max = μ N = 0.30 × 300 = 90 N — less than the 112.5 N needed, so this ladder would slip.', hint: 'μ × the ground’s normal force.' },
      { id: 's-combined-q5', type: 'mcq', prompt: 'In a ladder problem, why take moments about the foot?', options: ['Two unknown forces act there, so they drop out', 'The weight acts there', 'Moments only work at the ground', 'The wall’s force is zero there'], answer: 0, explanation: 'Friction and the ground’s normal force both act at the foot, so their moments about it are zero.', hint: 'Which forces have zero distance from the foot?' },
    ],
    review: ['List every force, then use ΣF_x = 0, ΣF_y = 0 and ΣM = 0.', 'Take moments where most unknowns act.', 'A ladder slips when the friction needed exceeds μN.'],
  },
];

/** Unit-challenge method questions for "Moments and Torque" and "Beams and Combined Problems". */
export const challenges: { lessonId: string; question: Question }[] = [
  {
    lessonId: 's-angled-lever',
    question: { id: 'ch-s4-spot', type: 'spot', prompt: 'A student finds the moment of a 40 N force applied 0.50 m along a lever at 30° to it. Which line is wrong?', errorClass: 'formula', lines: ['M = F × perpendicular distance', 'Perpendicular distance = 0.50 × cos 30° = 0.43 m', 'M = 40 × 0.43', 'M = 17 N·m'], answer: 1, explanation: 'With θ measured between the force and the lever, the perpendicular distance is d sin θ = 0.50 × 0.5 = 0.25 m, so M = 10 N·m.', hint: 'Sine or cosine for the angle between force and lever?' },
  },
  {
    lessonId: 's-beam',
    question: { id: 'ch-s5-order', type: 'order', prompt: 'Put the steps for finding the support forces on a beam in order.', items: ['Draw the beam with every force, including its own weight at the centre', 'Choose one support as the point for moments', 'Set clockwise moments equal to anticlockwise moments and find the other support’s force', 'Use vertical balance to find the first support’s force', 'Check: the two reactions add up to the total weight'], explanation: 'Moments first remove one unknown; the force balance then gives the other.', hint: 'You need the diagram before any equation.' },
  },
];
