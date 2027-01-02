/* Module 3, paired with the game level "Turns and a planned landing". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'glide', short: 'Turns and landing', level: 'Turns and a planned landing',
  title: 'Steering, speed and the landing pattern',
  blurb: 'How to turn smoothly, choose the right speed, and arrive over the field with a plan instead of a guess.',
  lessons: [
    { id: 'g1', title: 'Look, lean, brake', minutes: 5,
      learn: 'The order of a clean turn, and what a steeper bank does to it.',
      pages: [
        { title: 'The order matters', scene: 'g1' },
        { title: 'Try it: bank and radius', widget: 'w_turn', body: `<p>Change bank and speed. Watch the circle shrink while the load rises.</p>` },
      ],
      quiz: [
        { q: 'Why look before you lean?', options: ['It moves your head weight and starts the turn', 'You are about to fly into air you have not checked', 'It keeps the wing loaded evenly on both sides'], answer: 1,
          hint: 'Who might already be there?', why: 'Another glider may be beside or behind you. Looking comes before any input.' },
        { q: 'You start a 360° in front of a slope with the wind blowing onto it. Where does the circle end?', options: ['Closer to the slope', 'Exactly where it began', 'Further out'], answer: 0,
          hint: 'Which way does the air move while you turn?', why: 'The whole circle drifts with the wind, which here means towards the hill.' },
      ],
      recap: ['Look, lean, brake. To finish, ease off until the wing is level.', 'Keep bank at 30° or less.', 'Wind moves your circle.'],
      recapLine: 'Check the air first, turn smoothly, and expect the wind to move you.' },

    { id: 'g2', title: 'Choosing your speed', minutes: 5,
      learn: 'Which of three speeds gets you furthest in headwind, tailwind and still air.',
      pages: [
        { title: 'Three speeds', scene: 'g2' },
        { title: 'Try it: which reaches furthest?', widget: 'w_speed', body: `<p>Slide from tailwind to headwind and watch the best option change.</p>`,
          predict: { q: 'In a strong headwind, which speed covers the most ground from the same height?', options: ['Light brake, the slowest sink', 'Hands up, trim speed', 'Speed bar'], answer: 2, why: 'Going faster spends less time being held back. The extra sink is worth it once the headwind is strong.' } },
      ],
      quiz: [
        { q: 'You want to stay up as long as possible in smooth, steady lift. Which speed?', options: ['Light brake', 'Hands up', 'Full speed bar'], answer: 0,
          hint: 'You want time, not distance. Which speed loses height most slowly?', why: 'Light brake gives the lowest sink rate.' },
        { q: 'You are on the speed bar and the wing suddenly feels soft. First action?', options: ['Pull both brakes deep', 'Release the bar', 'Push harder to regain pressure'], answer: 1,
          hint: 'What made the wing easier to collapse in the first place?', why: 'Letting the bar go lifts the front of the wing again, so it is harder to fold.' },
      ],
      recap: ['Light brake to stay up longest, hands up to glide furthest in still air, speed bar into a headwind.', 'On the speed bar the wing folds more easily.'],
      recapLine: 'Speed up into the wind, and slow down only to stay up longer.' },

    { id: 'g3', title: 'The landing pattern', minutes: 6,
      learn: 'How downwind, base and final legs turn spare height into an accurate landing.',
      pages: [
        { title: 'The pattern, leg by leg', scene: 'g3' },
      ],
      quiz: [
        { q: 'You arrive 80 m above the field. Where should you lose the extra height?', options: ['Downwind of the field', 'Directly over the target', 'Upwind and to one side'], answer: 2,
          hint: 'If you misjudge it, from which place can you still reach the field?', why: 'From upwind, the wind carries you back towards the field. From downwind, you may never reach it.' },
        { q: 'You are on final at 15 m and will overshoot by 20 m. What is safest?', options: ['Land long, straight and level', 'Make a quick 360°', 'Pull deep brake to steepen the descent'], answer: 0,
          hint: 'Which options add bank or a stall close to the ground?', why: 'A low turn or deep brake can drop you. If you land straight beyond the target, you only have to walk back.' },
      ],
      recap: ['Lose spare height upwind of the field. Then fly the downwind leg, judge your height on the base leg, and go straight on final.', 'No low turns.', 'Keep your speed on final, because the wind fades near the ground.'],
      recapLine: 'Correct your height on the base leg, because final is for landing.' },

    { id: 'g4', title: 'Stretching and shortening the path', minutes: 4,
      learn: 'How height and headwind together decide where final ends.',
      pages: [
        { title: 'Where will you land?', scene: 'g4' },
        { title: 'Try it: length of final', widget: 'w_final', body: `<p>Set your height at the turn onto final, then add headwind.</p>`,
          predict: { q: 'Headwind rises from 0 to 19 km/h. How does the length of final change?', options: ['It roughly halves', 'It drops by a tenth', 'It does not change'], answer: 0, why: 'At a trim of 38 km/h, a 19 km/h headwind halves your ground speed. Your sink rate stays the same.' } },
      ],
      quiz: [
        { q: 'The far fence keeps sliding down your view. What does that tell you?', options: ['You will land before it', 'You will pass over it', 'You are drifting sideways'], answer: 1,
          hint: 'What would the point you will hit appear to do?', why: 'Things you will fly over move down your view. The aiming point stays still.' },
        { q: 'The wind picks up while you are on the downwind leg. How do you change the pattern?', options: ['Fly further past the field before turning', 'Skip final and land across the wind', 'Turn onto the base leg sooner'], answer: 2,
          hint: 'Will final cover more ground or less in stronger wind?', why: 'A stronger headwind shortens final, so you must start it closer to the field.' },
      ],
      recap: ['The point that stays still in your view is where you will land.', 'More headwind means a shorter final.'],
      recapLine: 'In more wind, fly the pattern closer to the field.' },

    { id: 'g5', title: 'When the field is not perfect', minutes: 5,
      learn: 'What to prefer when you must land across the wind, in trees or in water.',
      pages: [
        { title: 'Poor fields and how to land in them', scene: 'g5' },
      ],
      quiz: [
        { q: 'Field A is perfect but needs a glide over power lines you may not clear. Field B is rough and reachable now. Which one?', options: ['Field A, with speed bar', 'Field B', 'Decide when you are closer'], answer: 1,
          hint: 'Which mistake can you walk away from?', why: 'A rough landing is survivable in most cases. Power lines often are not.' },
        { q: 'You will certainly land in trees. Which target is better?', options: ['A single tall dead tree', 'The gap beside a road', 'A dense, leafy area'], answer: 2,
          hint: 'What will slow you gradually and hold the wing?', why: 'Dense growth cushions you and is more likely to hold the wing than drop you.' },
      ],
      recap: ['Pick the field early.', 'Avoid wires above all, then water, then everything else.', 'Dense soft trees beat bare ones.'],
      recapLine: 'Choose the landing you can walk away from while you still have a choice.' },
  ],
  final: [
    { q: 'What comes first in a turn?', options: ['Look', 'Brake', 'Lean'], answer: 0, why: 'You clear the airspace before you enter it.', covers: ['g1'] },
    { q: 'What does the speed bar cost you?', options: ['Speed over the ground', 'Resistance to collapse', 'Control of direction'], answer: 1, why: 'The bar pulls the front of the wing down, so it folds more easily.', covers: ['g2'] },
    { q: 'On which leg do you make your main height correction?', options: ['Downwind', 'Final', 'Base'], answer: 2, why: 'On base you see the target clearly and can still extend or cut the path.', covers: ['g3'] },
    { q: 'What marks your landing point on final?', options: ['The point that stays still in your view', 'The point sliding down towards you', 'The point rising away from you'], answer: 0, why: 'A point that does not move is the one you are heading for.', covers: ['g4'] },
    { q: 'Which hazard outranks the rest when choosing a field?', options: ['Rough ground', 'Tall grass', 'Power lines'], answer: 2, why: 'Wires are hard to see and can kill.', covers: ['g5'] },
    { q: 'You are low on the base leg and the wind you will land into is getting stronger. What is the best plan?', options: ['Slow down to stretch the glide', 'Turn onto final now, hands up', 'Complete the pattern as drawn'], answer: 1, why: 'Headwind shortens final and slow flight does not help into wind. Cut the corner and keep speed.', covers: ['g2', 'g3', 'g4'] },
  ],
});
