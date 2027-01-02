/* Module 4, paired with the game level "Soar the ridge". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'ridge', short: 'Ridge lift', level: 'Soar the ridge',
  title: 'Ridge lift and sharing the air',
  blurb: 'Where a hill holds you up, where it throws you down, and how to share a narrow band of lift with others.',
  lessons: [
    { id: 'r1', title: 'Where lift forms', minutes: 5,
      learn: 'How wind and slope combine to make rising air, and where the band lies.',
      pages: [
        { title: 'Where the air goes up', scene: 'r1' },
        { title: 'Try it: can you stay up?', widget: 'w_ridge', body: `<p>Set the wind and the steepness, then see whether the air rises faster than you sink.</p>`,
          predict: { q: 'Wind blows at 15 km/h. Which slope gives more lift?', options: ['A gentle 10° slope', 'Both the same', 'A steep 35° slope'], answer: 2, why: 'A steeper slope turns more of the wind upwards.' } },
      ],
      quiz: [
        { q: 'The wind drops while you are soaring. Where does the lift go?', options: ['Out, away from the hill', 'It shrinks in towards the hill', 'It moves behind the crest'], answer: 1,
          hint: 'What happens to the size of the band in light wind?', why: 'The band gets thinner and lower, so staying in it means flying closer to the hill. That is a sign to go and land.' },
        { q: 'A lone cone-shaped hill gives less lift than a long ridge in the same wind. Why?', options: ['Wind flows around the cone instead of over it', 'The cone is too steep for air to climb', 'The cone has no lee side to pull air over'], answer: 0,
          hint: 'What is the easiest path for the air?', why: 'Air takes the easy way around a narrow obstacle, so less of it is forced up.' },
      ],
      recap: ['Lift lies in front of the slope, never behind it.', 'Speed and steepness both add to it.', 'Birds and gliders mark it for you.'],
      recapLine: 'Stay in front, where the air is going up.' },

    { id: 'r2', title: 'Rotor and the crest', minutes: 5,
      learn: 'What the air does behind a hill, and why you never drift there.',
      pages: [
        { title: 'The crest and the rotor', scene: 'r2' },
        { title: 'Try it: how far does it reach?', widget: 'w_rotor', body: `<p>Set the height of the obstacle and see the length of rough air behind it.</p>`,
          predict: { q: 'A row of trees 15 m high stands upwind of a landing field. How far can the rough air reach?', options: ['About 15 m', 'About 40 m', 'About [[100 m|350 ft]]'], answer: 2, why: 'One beginner guide gives about 7 times the height of the obstacle, which is [[105 m|350 ft]] here.' } },
      ],
      quiz: [
        { q: 'It is calm at launch, but the sock on the crest shows strong wind from behind the hill. What are you standing in?', options: ['A lull between thermals', 'Smooth ridge lift', 'The sheltered lee side'], answer: 2,
          hint: 'Which side of the hill does the main wind reach first?', why: 'The hill blocks the wind. The calm is shelter, with rotor above it.' },
        { q: 'You are level with the crest and your ground speed into wind nears zero. What is the risk of waiting?', options: ['Being pushed back over the crest into rotor', 'Running out of lift and sinking to launch', 'Gaining too much airspeed for the wing'], answer: 0,
          hint: 'What happens to wind that is squeezed over the top of a hill?', why: 'If the wind rises a little more you go backwards, over the top and into broken air.' },
      ],
      recap: ['Rotor lies behind every obstacle in wind.', 'It can reach about seven times as far back as the obstacle is high.', 'Wind is fastest at the crest.'],
      recapLine: 'Never let the wind carry you behind the hill.' },

    { id: 'r3', title: 'Flying back and forth along the ridge', minutes: 5,
      learn: 'How to track along a hill with the wind across you, and which way to turn.',
      pages: [
        { title: 'Along the hill and back', scene: 'r3' },
        { title: 'Try it: find the crab angle', widget: 'w_crab', body: `<p>Raise the wind and see how far out you must point to hold your line.</p>` },
      ],
      quiz: [
        { q: 'You drift closer to the ridge on each pass. What do you change?', options: ['Point the nose further into the wind', 'Pull more brake', 'Turn towards the hill to see it better'], answer: 0,
          hint: 'What cancels the part of the wind that blows onto the slope?', why: 'A larger crab angle gives more of your airspeed to resisting the drift.' },
        { q: 'Why is every turn made away from the hill?', options: ['The lift is always stronger further out', 'A turn towards it adds the wind to your speed at the slope', 'Other pilots expect it, with no other reason'], answer: 1,
          hint: 'What is your ground speed when you face the hill with wind behind you?', why: 'Facing the hill, airspeed and wind add up, and drift takes away your room.' },
      ],
      recap: ['Point partly into the wind, and travel sideways along the hill.', 'Turn away from the hill, every time.', 'You cover ground much faster when the wind is behind you.'],
      recapLine: 'Point away from the hill, travel along it, and turn away from it.' },

    { id: 'r4', title: 'Right of way', minutes: 5,
      learn: 'Who gives way when two gliders meet, and what to do when nobody does.',
      pages: [
        { title: 'Who gives way', scene: 'r4' },
      ],
      quiz: [
        { q: 'You fly with the ridge on your left. A glider comes towards you at the same height. What do you do?', options: ['Hold course', 'Move out, away from the hill', 'Turn left over the ridge'], answer: 1,
          hint: 'Which of you is trapped between the hill and the other glider?', why: 'The other pilot has the ridge on the right and no space to move. You have open air.' },
        { q: 'You have right of way, but the other pilot has not reacted and is close. What now?', options: ['Hold course, since the rule is on your side', 'Shout and keep going', 'Avoid them early and clearly'], answer: 2,
          hint: 'What is the rule for?', why: 'Rules exist to prevent collisions. When one fails, avoiding the other glider is your job too.' },
      ],
      recap: ['Head-on with the ridge on your left: you move out.', 'Paths that cross: the glider on your right goes first.', 'Avoid a collision even when you have right of way.'],
      recapLine: 'See them first, move early, and never rely on right of way alone.' },

    { id: 'r5', title: 'When the wind picks up', minutes: 5,
      learn: 'How to notice it early and leave the lift before it traps you.',
      pages: [
        { title: 'Getting down in time', scene: 'r5' },
      ],
      quiz: [
        { q: 'Ground speed into wind has dropped from 20 to 8 km/h over ten minutes. What does that mean?', options: ['Go out and land now', 'Climb higher for more margin', 'Fly closer to the crest'], answer: 0,
          hint: 'If the trend continues, what is the number in another ten minutes?', why: 'The trend reaches zero soon. Wind is usually stronger higher up and at the crest, so both other choices make it worse.' },
        { q: 'In which order do you use big ears and the speed bar?', options: ['Bar first, then ears', 'Ears first, then bar', 'The order does not matter'], answer: 1,
          hint: 'Which one makes the wing easier to collapse on its own?', why: 'Pulling the tips in while already accelerated can cause a collapse. Ears first is the order in the wing manual.' },
      ],
      recap: ['Watch whether your ground speed into the wind keeps falling.', 'Fly out in front of the hill first, then lose height.', 'Big ears before speed bar, and no bar near the ground.'],
      recapLine: 'Leave while leaving is still easy.' },
  ],
  final: [
    { q: 'Where is the lift band on a ridge?', options: ['In front of and above the windward slope', 'Directly behind the crest, out of the wind', 'Low down, where the slope meets the valley'], answer: 0, why: 'Air is pushed up on the side the wind hits.', covers: ['r1'] },
    { q: 'Roughly how far can rough air extend behind a 100 m hill?', options: ['100 m', '700 m', '20 m'], answer: 1, why: 'A common beginner guide gives seven times the height.', covers: ['r2'] },
    { q: 'What is crabbing?', options: ['Sliding sideways out of control in a gust', 'Folding the wingtips to lose height quickly', 'Pointing partly into the wind to hold a track'], answer: 2, why: 'The nose points out and the path follows the ridge.', covers: ['r3'] },
    { q: 'Two gliders converge at the same height. Who gives way?', options: ['The one that is slightly lower down', 'The one that sees the other on its right', 'The one that is flying more slowly'], answer: 1, why: 'The glider on the right has priority.', covers: ['r4'] },
    { q: 'What is the first step when the wind becomes too strong?', options: ['Fly out, away from the crest', 'Spiral down beside the hill', 'Land on top'], answer: 0, why: 'You must leave the fast air and the rotor risk before losing height.', covers: ['r5'] },
    { q: 'A glider approaches head-on while you have the ridge on your right, and you are close to the crest in rising wind. What is the best plan?', options: ['Turn over the crest to make room for them', 'Hold course, then head out and land after passing', 'Slow right down with deep brake and wait'], answer: 1, why: 'You hold course under the ridge rule. Then the rising wind means it is time to land. Never turn over the crest, because the rotor is behind it.', covers: ['r2', 'r4', 'r5'] },
  ],
});
