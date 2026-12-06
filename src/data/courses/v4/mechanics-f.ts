import type { Lesson, Question } from '../../../types';

/** Mechanics, map numbers 66, 68, 69, 70, 71, 73, 75. */
export const lessons: Lesson[] = [
  {
    id: 'm-impulse',
    title: 'Impulse',
    tagline: 'Force × time changes momentum',
    level: 2,
    concepts: [
      { heading: 'Force acting for a time', body: 'The **impulse** of a force is the force times the time it acts: **J = F Δt**, measured in **N·s**. Newton’s second law can be written as **F Δt = Δp**: the impulse equals the change in momentum.' },
      { heading: 'Same change, different force', body: 'To change momentum by a fixed amount you can use a big force for a short time or a small force for a long time. Airbags, crumple zones and bending your knees on landing all **increase Δt**, which **reduces F**.' },
      { heading: 'Kicks and hits', body: 'A 0.40 kg ball kicked from rest to 20 m/s gains 8.0 kg·m/s of momentum. If the foot touches it for 0.010 s, the average force is 8.0 / 0.010 = **800 N**.' },
    ],
    formulas: [
      {
        name: 'Impulse–momentum',
        expr: 'J = F Δt = Δp = m v − m u',
        vars: [
          { sym: 'J', meaning: 'impulse', unit: 'N·s' },
          { sym: 'F', meaning: 'average resultant force', unit: 'N' },
          { sym: 'Δt', meaning: 'time the force acts', unit: 's' },
          { sym: 'Δp', meaning: 'change in momentum', unit: 'kg·m/s' },
        ],
        note: 'F is the average resultant force over Δt; 1 N·s = 1 kg·m/s.',
      },
    ],
    visual: { kind: 'collision', caption: 'During the collision each cart receives an impulse; its momentum changes by exactly that amount.' },
    worked: {
      title: 'Kicking a football',
      steps: ['m = 0.40 kg, u = 0, v = 20 m/s, contact time 0.010 s', 'Δp = 0.40 × 20 − 0 = 8.0 kg·m/s', 'F = Δp / Δt = 8.0 / 0.010', 'F = 800 N on average'],
    },
    objectives: ['Calculate impulse and use J = Δp', 'Find an average force from a change in momentum', 'Explain how safety features reduce forces'],
    realWorld: 'A gymnast lands on a thick mat because it stretches the stopping time, so the force on her legs is many times smaller.',
    questions: [
      { id: 'm-impulse-q1', type: 'numeric', prompt: 'A 0.40 kg ball is kicked from rest to 20 m/s. The foot touches it for 0.010 s. What is the average force?', answer: 800, unit: 'N', steps: ['Δp = m v − m u = 0.40 × 20 = 8.0 kg·m/s', 'F = Δp / Δt', 'F = 8.0 / 0.010 = 800 N'], explanation: 'A large force acts for a very short time to give the ball 8.0 kg·m/s of momentum.', hint: 'Find Δp first, then divide by the contact time.' },
      { id: 'm-impulse-q2', type: 'mcq', prompt: 'Why does an airbag reduce injuries in a crash?', options: ['It increases the stopping time, so the force is smaller for the same change in momentum', 'It reduces the passenger’s change in momentum', 'It increases the passenger’s mass', 'It stops the car sooner'], answer: 0, explanation: 'The passenger must lose the same momentum either way. A longer Δt means a smaller F.', hint: 'F Δt = Δp, and Δp is fixed.', mistake: 'The change in momentum is the same with or without an airbag; only the time changes.' },
      { id: 'm-impulse-q3', type: 'fill', prompt: 'A constant 50 N force acts on a trolley for 0.60 s.', sentence: 'Impulse = ___ N·s', answer: 30, unit: 'N·s', explanation: 'J = F Δt = 50 × 0.60 = 30 N·s.', hint: 'Multiply force by time.' },
      { id: 'm-impulse-q4', type: 'truefalse', prompt: 'N·s and kg·m/s are the same unit.', answer: true, explanation: '1 N = 1 kg·m/s², so 1 N·s = 1 kg·m/s.', hint: 'Write the newton in base units.' },
      { id: 'm-impulse-q5', type: 'mcq', prompt: 'A 0.15 kg ball hits a wall at 10 m/s and bounces straight back at 10 m/s. What is the size of its change in momentum?', options: ['3.0 kg·m/s', '0 kg·m/s', '1.5 kg·m/s', '15 kg·m/s'], answer: 0, explanation: 'Δp = 0.15 × (−10) − 0.15 × 10 = −3.0 kg·m/s. Reversing direction doubles the change.', hint: 'Give the rebound velocity a negative sign.', mistake: '0 forgets that momentum is a vector: the direction reversed.' },
    ],
    review: ['Impulse J = F Δt, in N·s.', 'F Δt = Δp.', 'Longer contact time → smaller force for the same Δp.'],
  },
  {
    id: 'm-conserve-momentum',
    title: 'Conservation of Momentum',
    tagline: 'In a closed system, the total never changes',
    level: 2,
    concepts: [
      { heading: 'The law', body: 'In a **closed system** — no resultant external force — the **total momentum stays constant**. Whatever objects do to each other, momentum lost by one is gained by another.' },
      { heading: 'Why it works', body: 'By Newton’s third law, the forces two objects exert on each other are equal and opposite and last for the same time. So their impulses are equal and opposite, and their momentum changes cancel.' },
      { heading: 'Explosions', body: 'Two carts at rest pushed apart by a spring start with zero total momentum, so afterwards their momenta are equal and opposite. If a 3 kg cart moves off at 2 m/s, the 2 kg cart moves the other way at **3 m/s**.' },
    ],
    formulas: [
      {
        name: 'Conservation of momentum',
        expr: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂',
        vars: [
          { sym: 'm₁, m₂', meaning: 'masses', unit: 'kg' },
          { sym: 'u₁, u₂', meaning: 'velocities before (signed)', unit: 'm/s' },
          { sym: 'v₁, v₂', meaning: 'velocities after (signed)', unit: 'm/s' },
        ],
        note: 'Only for a closed system with no resultant external force. Velocities carry signs for direction.',
      },
    ],
    visual: { kind: 'collision', caption: 'Total momentum before equals total momentum after — check the numbers for any masses and speeds.' },
    worked: {
      title: 'Carts pushed apart',
      steps: ['Before: both at rest, total momentum 0', 'After: 3.0 kg × (+2.0 m/s) + 2.0 kg × v = 0', '6.0 + 2.0 v = 0', 'v = −3.0 m/s: the 2.0 kg cart moves the other way at 3.0 m/s'],
    },
    objectives: ['State the conservation of momentum and when it applies', 'Explain it with Newton’s third law', 'Solve explosion problems'],
    realWorld: 'A rifle recoils when fired: the bullet’s forward momentum is matched by the rifle’s backward momentum.',
    questions: [
      { id: 'm-conserve-momentum-q1', type: 'numeric', prompt: 'A 3.0 kg and a 2.0 kg cart at rest are pushed apart. The 3.0 kg cart moves at +2.0 m/s. What is the velocity of the 2.0 kg cart?', answer: -3, unit: 'm/s', steps: ['Total momentum before = 0', '3.0 × 2.0 + 2.0 × v = 0', 'v = −3.0 m/s'], explanation: 'The momenta must cancel: 6.0 kg·m/s each way.', hint: 'Total momentum after must still be zero.' },
      { id: 'm-conserve-momentum-q2', type: 'mcq', prompt: 'When is momentum conserved?', options: ['When no resultant external force acts on the system', 'Only in elastic collisions', 'Only when objects stick together', 'Only when kinetic energy is conserved'], answer: 0, explanation: 'Momentum is conserved in every collision or explosion of a closed system; kinetic energy is a separate question.', hint: 'What could change the total momentum?' },
      { id: 'm-conserve-momentum-q3', type: 'fill', prompt: 'A 4.0 kg rifle fires a 0.010 kg bullet at 400 m/s.', sentence: 'Recoil speed of the rifle = ___ m/s', answer: 1, unit: 'm/s', explanation: '0.010 × 400 = 4.0 kg·m/s, so the rifle moves back at 4.0 / 4.0 = 1.0 m/s.', hint: 'The two momenta are equal in size.' },
      { id: 'm-conserve-momentum-q4', type: 'truefalse', prompt: 'When a ball falls towards Earth, the momentum of the ball alone is conserved.', answer: false, explanation: 'Gravity is an external force on the ball, so its momentum grows. Momentum is conserved for the ball plus Earth together.', hint: 'Is the ball alone a closed system?' },
      { id: 'm-conserve-momentum-q5', type: 'mcq', prompt: 'An astronaut floating in space throws a tool away from her. What happens to her?', options: ['She moves in the opposite direction', 'She stays still', 'She moves with the tool', 'She spins but does not move'], answer: 0, explanation: 'Total momentum stays zero, so her momentum is equal and opposite to the tool’s.', hint: 'Start: total momentum zero.' },
    ],
    review: ['No resultant external force: total momentum is constant.', 'It follows from Newton’s third law.', 'Explosions from rest: momenta equal and opposite.'],
  },
  {
    id: 'm-collisions-1d',
    title: 'One-Dimensional Collisions',
    tagline: 'Before and after, along a line',
    level: 2,
    concepts: [
      { heading: 'Set up the problem', body: 'Choose a positive direction. Write each mass with its velocity **before** and **after**, using signs. Then use **total momentum before = total momentum after** to find one unknown.' },
      { heading: 'Sticking together', body: 'If the objects stick, they share one final velocity: **v = (m₁u₁ + m₂u₂) / (m₁ + m₂)**. A 1500 kg car at 10 m/s hitting a parked 1000 kg car and locking bumpers moves on at 15 000 / 2500 = **6.0 m/s**.' },
      { heading: 'Head-on collisions', body: 'For objects moving towards each other, one velocity is negative. If the momenta are equal and opposite, the total is zero, and objects that stick together **stop dead**.' },
    ],
    formulas: [
      {
        name: 'Objects that stick together',
        expr: 'v = (m₁u₁ + m₂u₂) / (m₁ + m₂)',
        vars: [
          { sym: 'v', meaning: 'common final velocity', unit: 'm/s' },
          { sym: 'm₁, m₂', meaning: 'masses', unit: 'kg' },
          { sym: 'u₁, u₂', meaning: 'velocities before (signed)', unit: 'm/s' },
        ],
        note: 'A perfectly inelastic collision in a closed system; momentum is conserved but kinetic energy is not.',
      },
    ],
    visual: { kind: 'collision', caption: 'Two carts collide and stick. Change their masses and speeds: total momentum before equals total momentum after.' },
    worked: {
      title: 'A car hits a parked car',
      steps: ['m₁ = 1500 kg, u₁ = 10 m/s; m₂ = 1000 kg, u₂ = 0', 'Total before = 1500 × 10 = 15 000 kg·m/s', 'After: (1500 + 1000) v = 15 000', 'v = 6.0 m/s in the original direction'],
    },
    objectives: ['Set up a collision with signed velocities', 'Find the final velocity when objects stick', 'Analyse head-on collisions'],
    realWorld: 'Accident investigators measure skid marks after a crash to find the speed just after impact, then use momentum to find the speeds before it.',
    questions: [
      { id: 'm-collisions-1d-q1', type: 'numeric', prompt: 'A 1500 kg car at 10 m/s hits a parked 1000 kg car and they lock together. How fast do they move off?', answer: 6, unit: 'm/s', steps: ['Before: 1500 × 10 + 1000 × 0 = 15 000 kg·m/s', 'After: 2500 × v = 15 000', 'v = 6.0 m/s'], explanation: 'The same momentum is now shared by 2500 kg: 6.0 m/s.', hint: 'Total momentum before = total after.' },
      { id: 'm-collisions-1d-q2', type: 'mcq', prompt: 'Two 2.0 kg trolleys move towards each other at 3.0 m/s each and stick together. What happens?', options: ['They stop', 'They move at 3.0 m/s', 'They move at 6.0 m/s', 'They bounce apart at 3.0 m/s'], answer: 0, explanation: 'Total momentum = 2.0 × 3.0 + 2.0 × (−3.0) = 0, so the stuck pair has zero velocity.', hint: 'One velocity is negative.' },
      { id: 'm-collisions-1d-q3', type: 'fill', prompt: 'A 0.50 kg ball at 4.0 m/s hits a 1.5 kg ball at rest. Afterwards the 0.50 kg ball is at rest.', sentence: 'Speed of the 1.5 kg ball = ___ m/s', answer: 1.333, unit: 'm/s', explanation: 'Before: 0.50 × 4.0 = 2.0 kg·m/s. After: 1.5 v = 2.0, so v ≈ 1.33 m/s.', hint: 'All the momentum ends up in the 1.5 kg ball.' },
      { id: 'm-collisions-1d-q4', type: 'truefalse', prompt: 'In a collision the total momentum is conserved even if the objects get dented.', answer: true, explanation: 'Denting wastes kinetic energy, but with no external force momentum is still conserved.', hint: 'What would change the total momentum?' },
      { id: 'm-collisions-1d-q5', type: 'mcq', prompt: 'A 3.0 kg trolley at +4.0 m/s hits a 1.0 kg trolley at −2.0 m/s, and they stick. What is their velocity?', options: ['+2.5 m/s', '+3.5 m/s', '+1.0 m/s', '−2.5 m/s'], answer: 0, explanation: 'Total = 12 − 2 = 10 kg·m/s, shared by 4.0 kg: +2.5 m/s.', hint: 'Use the signs.' },
    ],
    review: ['Signed velocities; total momentum before = after.', 'Sticking: v = (m₁u₁ + m₂u₂) / (m₁ + m₂).', 'Equal and opposite momenta that stick: they stop.'],
  },
  {
    id: 'm-elastic',
    title: 'Elastic and Inelastic Collisions',
    tagline: 'Momentum is always conserved; kinetic energy only sometimes',
    level: 3,
    concepts: [
      { heading: 'Elastic', body: 'In an **elastic** collision both **momentum and kinetic energy** are conserved. Collisions between atoms, or between very hard steel balls, are close to elastic. When equal masses collide elastically head-on, they **swap velocities**.' },
      { heading: 'Inelastic', body: 'In an **inelastic** collision momentum is conserved but some **kinetic energy** becomes heat, sound and deformation. If the objects stick together, the collision is **perfectly inelastic** and loses the most kinetic energy possible.' },
      { heading: 'Checking', body: 'Compare total ½mv² before and after. The car crash where 1500 kg at 10 m/s hits a parked 1000 kg car and sticks starts with 75 000 J and ends with ½ × 2500 × 6² = 45 000 J: **30 000 J** is lost.' },
    ],
    formulas: [
      {
        name: 'Kinetic energy test for an elastic collision',
        expr: '½m₁u₁² + ½m₂u₂² = ½m₁v₁² + ½m₂v₂²',
        vars: [
          { sym: 'm₁, m₂', meaning: 'masses', unit: 'kg' },
          { sym: 'u₁, u₂', meaning: 'speeds before', unit: 'm/s' },
          { sym: 'v₁, v₂', meaning: 'speeds after', unit: 'm/s' },
        ],
        note: 'True only for elastic collisions. Momentum is conserved in all collisions of a closed system.',
      },
    ],
    visual: { kind: 'collision', caption: 'These carts stick: momentum is conserved, but compare the kinetic energy before and after.' },
    worked: {
      title: 'How much energy does a crash waste?',
      steps: ['1500 kg at 10 m/s hits a parked 1000 kg car; they stick at 6.0 m/s', 'E_k before = ½ × 1500 × 10² = 75 000 J', 'E_k after = ½ × 2500 × 6.0² = 45 000 J', '30 000 J became heat, sound and bent metal'],
    },
    objectives: ['Distinguish elastic from inelastic collisions', 'Calculate the kinetic energy lost in a collision', 'Predict the outcome of an elastic collision of equal masses'],
    realWorld: 'Newton’s cradle shows nearly elastic collisions: one ball in, one ball out at almost the same speed.',
    questions: [
      { id: 'm-elastic-q1', type: 'numeric', prompt: 'A 1500 kg car at 10 m/s hits a parked 1000 kg car; they stick and move at 6.0 m/s. How much kinetic energy is lost?', answer: 30000, unit: 'J', steps: ['Before: ½ × 1500 × 100 = 75 000 J', 'After: ½ × 2500 × 36 = 45 000 J', 'Lost: 30 000 J'], explanation: '40% of the kinetic energy became heat, sound and deformation.', hint: 'Compare ½mv² before and after.' },
      { id: 'm-elastic-q2', type: 'mcq', prompt: 'Which quantity is conserved in every collision between two objects with no external force?', options: ['Total momentum', 'Total kinetic energy', 'The speed of each object', 'The momentum of each object'], answer: 0, explanation: 'Momentum is always conserved in a closed system. Kinetic energy is conserved only in elastic collisions.', hint: 'Which law has no exceptions here?' },
      { id: 'm-elastic-q3', type: 'truefalse', prompt: 'A moving snooker ball hits an identical ball at rest head-on, elastically. The first ball stops and the second moves off with the first ball’s speed.', answer: true, explanation: 'Equal masses in an elastic head-on collision swap velocities: this conserves both momentum and kinetic energy.', hint: 'Check both conservation laws.' },
      { id: 'm-elastic-q4', type: 'mcq', prompt: 'Two lumps of clay collide and stick. What kind of collision is it?', options: ['Perfectly inelastic', 'Elastic', 'Partly elastic', 'No collision at all'], answer: 0, explanation: 'Sticking together loses the most kinetic energy possible: perfectly inelastic.', hint: 'Do they bounce?' },
      { id: 'm-elastic-q5', type: 'fill', prompt: 'A 2.0 kg ball at 3.0 m/s hits a 1.0 kg ball at rest. Afterwards: 2.0 kg ball at 1.0 m/s, 1.0 kg ball at 4.0 m/s.', sentence: 'Total kinetic energy after = ___ J', answer: 9, unit: 'J', explanation: '½ × 2.0 × 1² + ½ × 1.0 × 4² = 1 + 8 = 9 J — the same as before (½ × 2.0 × 9 = 9 J), so it was elastic.', hint: 'Add ½mv² for both balls.' },
    ],
    review: ['Elastic: momentum and kinetic energy conserved.', 'Inelastic: momentum conserved, kinetic energy lost.', 'Sticking = perfectly inelastic.'],
  },
  {
    id: 'm-momentum-2d',
    title: 'Momentum in Two Dimensions',
    tagline: 'Conserve x and y separately',
    level: 3,
    concepts: [
      { heading: 'Components', body: 'Momentum is a vector, so in two dimensions it is conserved **in each direction separately**: total p_x before = total p_x after, and total p_y before = total p_y after.' },
      { heading: 'A crash at a junction', body: 'A 1000 kg car going east at 20 m/s and a 1500 kg car going north at 10 m/s collide and stick. Total momentum: p_x = 20 000 kg·m/s and p_y = 15 000 kg·m/s.' },
      { heading: 'Rebuilding the result', body: 'Combine the components: p = √(20 000² + 15 000²) = 25 000 kg·m/s, so the wreck moves at 25 000 / 2500 = **10 m/s**, at tan⁻¹(15 000 / 20 000) ≈ **37° north of east**.' },
    ],
    formulas: [
      {
        name: 'Conservation in components',
        expr: 'Σp_x (before) = Σp_x (after)    Σp_y (before) = Σp_y (after)',
        vars: [
          { sym: 'p_x', meaning: 'x component of momentum', unit: 'kg·m/s' },
          { sym: 'p_y', meaning: 'y component of momentum', unit: 'kg·m/s' },
        ],
        note: 'For a closed system. Resolve every velocity into components before adding momenta.',
      },
    ],
    visual: { kind: 'vector-add', caption: 'Make A one car’s momentum and B the other’s, at 90°. The resultant is the total momentum of the wreck.' },
    worked: {
      title: 'Cars at a junction',
      steps: ['East: 1000 × 20 = 20 000 kg·m/s; north: 1500 × 10 = 15 000 kg·m/s', 'p = √(20 000² + 15 000²) = 25 000 kg·m/s', 'v = 25 000 / 2500 = 10 m/s', 'Direction: tan⁻¹(15 000 / 20 000) ≈ 37° north of east'],
    },
    objectives: ['Apply conservation of momentum in components', 'Find the speed and direction after a two-dimensional collision', 'Explain why each component is conserved separately'],
    realWorld: 'Physicists reconstruct particle collisions in detectors by checking that momentum adds up in every direction — missing momentum reveals invisible particles.',
    questions: [
      { id: 'm-momentum-2d-q1', type: 'numeric', prompt: 'A 1000 kg car (east, 20 m/s) and a 1500 kg car (north, 10 m/s) collide and stick. What is their speed just after?', answer: 10, unit: 'm/s', steps: ['p_x = 20 000, p_y = 15 000 kg·m/s', 'p = √(20 000² + 15 000²) = 25 000 kg·m/s', 'v = 25 000 / 2500 = 10 m/s'], explanation: 'The total momentum, shared by 2500 kg, gives 10 m/s.', hint: 'Add the momenta as perpendicular vectors.' },
      { id: 'm-momentum-2d-q2', type: 'mcq', prompt: 'In what direction does that wreck move?', options: ['About 37° north of east', 'Due east', 'About 53° north of east', 'Due north'], answer: 0, explanation: 'tan θ = 15 000 / 20 000 = 0.75, so θ ≈ 37° from east towards north.', hint: 'tan θ = p_y / p_x.' },
      { id: 'm-momentum-2d-q3', type: 'truefalse', prompt: 'In a two-dimensional collision you may add the speeds of the objects to find the total momentum.', answer: false, explanation: 'Momentum is a vector: the components must be added separately, then combined.', hint: 'Speeds or vector components?' },
      { id: 'm-momentum-2d-q4', type: 'fill', prompt: 'A puck with p = 6.0 kg·m/s along x hits a puck at rest. Afterwards one puck has p_x = 4.0 kg·m/s.', sentence: 'p_x of the other puck = ___ kg·m/s', answer: 2, unit: 'kg·m/s', explanation: 'Total p_x stays 6.0, so the other has 6.0 − 4.0 = 2.0 kg·m/s.', hint: 'Conserve the x component.' },
      { id: 'm-momentum-2d-q5', type: 'mcq', prompt: 'A puck at rest explodes into two pieces. One moves north with momentum 3 kg·m/s. What is the other piece’s momentum?', options: ['3 kg·m/s south', '3 kg·m/s north', '0 kg·m/s', '6 kg·m/s south'], answer: 0, explanation: 'Total momentum must stay zero in both directions, so the other is 3 kg·m/s south.', hint: 'Start: zero total momentum.' },
    ],
    review: ['Conserve p_x and p_y separately.', 'Recombine with Pythagoras and tan⁻¹.', 'Never add speeds in two dimensions.'],
  },
  {
    id: 'm-centripetal-force',
    title: 'Centripetal Force',
    tagline: 'The inward force that keeps something turning',
    level: 2,
    concepts: [
      { heading: 'An inward resultant', body: 'Moving in a circle at constant speed means accelerating towards the centre, so there must be a **resultant force towards the centre**: **F = m v² / r**. This is the **centripetal force**.' },
      { heading: 'Not a new kind of force', body: 'Centripetal force is a **role**, not a new force. Something real provides it: **tension** for a ball on a string, **friction** for a car on a bend, **gravity** for a satellite, the **normal force** for a rider on a loop.' },
      { heading: 'When it fails', body: 'If the inward force is too small, the object cannot follow the circle and moves off along a tangent. A car on an icy bend needs F = 1200 × 15² / 50 = 5400 N of friction at 15 m/s; with less grip it slides **outwards**.' },
    ],
    formulas: [
      {
        name: 'Centripetal force',
        expr: 'F = m v² / r',
        vars: [
          { sym: 'F', meaning: 'resultant inward (centripetal) force', unit: 'N' },
          { sym: 'm', meaning: 'mass', unit: 'kg' },
          { sym: 'v', meaning: 'speed', unit: 'm/s' },
          { sym: 'r', meaning: 'radius of the circle', unit: 'm' },
        ],
        note: 'For uniform circular motion. F is the resultant of the real forces, pointing to the centre.',
      },
    ],
    visual: { kind: 'orbit', caption: 'The velocity is along the tangent and the force points inwards. Release the object and see it leave along a straight line.', params: { mode: 'circular' } },
    worked: {
      title: 'A car on a bend',
      steps: ['m = 1200 kg, v = 15 m/s, r = 50 m', 'F = m v² / r = 1200 × 225 / 50', 'F = 5400 N towards the centre', 'Friction between tyres and road must supply it'],
    },
    objectives: ['Calculate the centripetal force', 'Identify which real force provides it', 'Explain what happens when the inward force is too small'],
    realWorld: 'Banked race tracks tilt the road so that part of the normal force points inwards, letting cars corner faster without relying on friction alone.',
    questions: [
      { id: 'm-centripetal-force-q1', type: 'numeric', prompt: 'A 1200 kg car takes a 50 m radius bend at 15 m/s. What centripetal force is needed?', answer: 5400, unit: 'N', steps: ['F = m v² / r', 'F = 1200 × 15² / 50', 'F = 5400 N'], explanation: 'Friction on the tyres must provide 5400 N towards the centre of the bend.', hint: 'Square the speed.' },
      { id: 'm-centripetal-force-q2', type: 'match', prompt: 'Match each situation to the force that provides the centripetal force.', pairs: [{ left: 'Ball whirled on a string', right: 'Tension' }, { left: 'Car on a flat bend', right: 'Friction' }, { left: 'Moon orbiting Earth', right: 'Gravity' }, { left: 'Clothes in a spinning drum', right: 'Normal force from the drum wall' }], explanation: 'In each case a familiar force does the job of pulling inwards.', hint: 'What actually pushes or pulls towards the centre?' },
      { id: 'm-centripetal-force-q3', type: 'truefalse', prompt: 'When a car goes round a bend, the passengers are thrown outwards by a real outward force.', answer: false, explanation: 'There is no outward force on them. Their inertia keeps them going straight while the car turns inwards beneath them.', hint: 'First law.' },
      { id: 'm-centripetal-force-q4', type: 'mcq', prompt: 'A car doubles its speed on the same bend. How does the required centripetal force change?', options: ['It becomes 4 times larger', 'It doubles', 'It halves', 'It stays the same'], answer: 0, explanation: 'F ∝ v², so doubling v needs four times the force.', hint: 'Look at the power of v.' },
      { id: 'm-centripetal-force-q5', type: 'fill', prompt: 'A 0.20 kg ball on a 0.50 m string moves in a horizontal circle at 3.0 m/s.', sentence: 'Tension in the string = ___ N', answer: 3.6, unit: 'N', explanation: 'F = 0.20 × 9.0 / 0.50 = 3.6 N.', hint: 'The tension is the centripetal force here.' },
    ],
    review: ['F = m v² / r towards the centre.', 'A real force (tension, friction, gravity…) provides it.', 'Too little inward force: the object leaves along a tangent.'],
  },
  {
    id: 'm-field-strength',
    title: 'Gravitational Field Strength',
    tagline: 'Newtons per kilogram, and how they fade with distance',
    level: 3,
    concepts: [
      { heading: 'Force per kilogram', body: 'The **gravitational field strength** g at a place is the gravitational force on each kilogram there: **g = F / m**, in **N/kg**. At Earth’s surface g = 9.8 N/kg, which is also the free-fall acceleration in m/s².' },
      { heading: 'Depends on distance', body: 'From Newton’s law of gravitation, **g = G M / r²**, where M is the planet’s mass and r the distance from its **centre**. Twice as far from the centre (one Earth radius above the surface) g falls to 9.8 / 4 = **2.45 N/kg**.' },
      { heading: 'Other worlds', body: 'Smaller or less massive bodies have weaker fields: the Moon’s surface g is about 1.6 N/kg, Mars about 3.7 N/kg, while Jupiter’s cloud tops reach about 25 N/kg.' },
    ],
    formulas: [
      {
        name: 'Field strength of a planet',
        expr: 'g = G M / r²',
        vars: [
          { sym: 'g', meaning: 'gravitational field strength', unit: 'N/kg' },
          { sym: 'G', meaning: 'gravitational constant, 6.67 × 10⁻¹¹', unit: 'N·m²/kg²' },
          { sym: 'M', meaning: 'mass of the planet', unit: 'kg' },
          { sym: 'r', meaning: 'distance from the planet’s centre', unit: 'm' },
        ],
        note: 'Outside a spherical planet, measuring r from its centre.',
      },
    ],
    visual: { kind: 'orbit', caption: 'Move the satellite further out: the gravitational pull falls with 1/r².', params: { mode: 'gravity' } },
    worked: {
      title: 'g at the height of one Earth radius',
      steps: ['At the surface r = R and g = 9.8 N/kg', 'One Earth radius up: r = 2R', 'g ∝ 1/r², so g falls by a factor of 2² = 4', 'g = 9.8 / 4 = 2.45 N/kg'],
    },
    objectives: ['Define gravitational field strength', 'Use g = GM/r² and the inverse-square law', 'Compare field strengths on different worlds'],
    realWorld: 'Astronauts on the International Space Station, 400 km up, are still in a field of about 8.7 N/kg — they float because they are falling, not because gravity is gone.',
    questions: [
      { id: 'm-field-strength-q1', type: 'numeric', prompt: 'At Earth’s surface g = 9.8 N/kg. What is g at a distance of 2R from Earth’s centre (R = Earth’s radius)?', answer: 2.45, unit: 'N/kg', steps: ['g ∝ 1/r²', 'Doubling r divides g by 4', 'g = 9.8 / 4 = 2.45 N/kg'], explanation: 'An inverse-square law: twice the distance, a quarter of the field.', hint: 'Measure distance from the centre.' },
      { id: 'm-field-strength-q2', type: 'mcq', prompt: 'A 10 kg mass hangs from a spring balance on Mars and the balance reads 37 N. What is g on Mars?', options: ['3.7 N/kg', '37 N/kg', '0.27 N/kg', '9.8 N/kg'], answer: 0, explanation: 'g = F / m = 37 / 10 = 3.7 N/kg.', hint: 'Force per kilogram.' },
      { id: 'm-field-strength-q3', type: 'truefalse', prompt: 'There is no gravity on the International Space Station.', answer: false, explanation: 'At 400 km up g is still about 8.7 N/kg. Astronauts feel weightless because they and the station are in free fall together.', hint: 'How far is 400 km compared with Earth’s radius (6400 km)?' },
      { id: 'm-field-strength-q4', type: 'fill', prompt: 'Use g = G M / r² for the Moon: M = 7.3 × 10²² kg, r = 1.74 × 10⁶ m, G = 6.67 × 10⁻¹¹ N·m²/kg².', sentence: 'g on the Moon ≈ ___ N/kg', answer: 1.61, unit: 'N/kg', tolerance: 0.03, explanation: 'g = 6.67 × 10⁻¹¹ × 7.3 × 10²² / (1.74 × 10⁶)² ≈ 1.6 N/kg.', hint: 'Square the radius before dividing.' },
      { id: 'm-field-strength-q5', type: 'mcq', prompt: 'If a planet had the same radius as Earth but twice its mass, what would its surface g be?', options: ['19.6 N/kg', '9.8 N/kg', '4.9 N/kg', '39.2 N/kg'], answer: 0, explanation: 'g ∝ M at fixed r, so doubling M doubles g.', hint: 'Which quantity changed in g = GM/r²?' },
    ],
    review: ['g = F / m in N/kg; 9.8 N/kg at Earth’s surface.', 'g = GM / r², with r from the centre.', 'Double the distance → a quarter of the field.'],
  },
];

/** Unit-challenge method question for "Momentum and Collisions". */
export const challenges: { lessonId: string; question: Question }[] = [
  {
    lessonId: 'm-collisions-1d',
    question: { id: 'ch-m8-spot', type: 'spot', prompt: 'A 2.0 kg trolley at 3.0 m/s hits a 1.0 kg trolley moving towards it at 3.0 m/s. They stick. A student finds their velocity. Which line is wrong?', errorClass: 'sign', lines: ['Take the 2.0 kg trolley’s direction as positive', 'Total momentum = 2.0 × 3.0 + 1.0 × 3.0 = 9.0 kg·m/s', 'Total mass = 3.0 kg', 'v = 9.0 / 3.0 = 3.0 m/s'], answer: 1, explanation: 'The 1.0 kg trolley moves the opposite way, so its velocity is −3.0 m/s: total = 6.0 − 3.0 = 3.0 kg·m/s and v = 1.0 m/s.', hint: 'Which velocity should be negative?' },
  },
];
