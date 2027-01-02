/* Paired with the advanced level "Sea cliffs". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'coast', short: 'Sea cliffs', level: 'Sea cliffs',
  title: 'Soaring sea cliffs',
  blurb: 'Smooth air, a narrow band of lift, and water where a landing field would normally be.',
  lessons: [
    { id: 'c1', title: 'Air at the cliff edge', minutes: 5,
      learn: 'How a cliff bends the sea wind, and why the wind is strongest at the edge.',
      pages: [
        { title: 'Air at the edge', scene: 'c1' },
        { title: 'Try it: can you get back out?', widget: 'w_edge', body: `<p>Set the sea wind and how much faster it blows over the edge.</p>`,
          predict: { q: 'The sea wind is 24 km/h and over the edge it blows 1.5 times as fast. What is your ground speed there at trim, facing the sea?', options: ['About 14 km/h', 'About 2 km/h', 'About 20 km/h'], answer: 1, why: 'The wind at the edge is 36 km/h and the school wing flies at [[38|24]].' } },
        { title: 'Limits for the next rating', body: `
<p>The US intermediate rating, P3, suggests these limits:</p>
<ul>
<li>Steady wind up to 24 km/h.</li>
<li>Gusts up to 29 km/h.</li>
<li>Wind that rises no more than 8 km/h within 5 seconds.</li>
</ul>
<div class="callout mistake"><span class="ct">Common mistake</span>Measuring the wind on the beach and launching from the top, where it is faster.</div>` },
      ],
      quiz: [
        { q: 'You soar level with the top of the cliff and drift back over the edge. Why is it hard to get out again?', options: ['The lift there is too strong to leave', 'The wing stalls in smooth air', 'The wind is fastest there and you hardly move forward'], answer: 2,
          hint: 'What happens to air that is squeezed over the top?', why: 'The faster air takes away your ground speed. Behind it lies sinking, broken air.' },
        { q: 'The beach reads 20 km/h. What do you expect at the top of the cliff?', options: ['More than 20 km/h', 'The same 20 km/h', 'Less, because it is sheltered'], answer: 0,
          hint: 'Which place has the squeezed air?', why: 'Wind grows with height and speeds up over the edge. Measure it where you launch.' },
      ],
      recap: ['The band of lift is narrow and close to the cliff.', 'The edge is the windiest place.', 'Measure at launch height.'],
      recapLine: 'Stay in front of the edge, with speed to spare.' },

    { id: 'c2', title: 'Crossing a gap', minutes: 5,
      learn: 'What happens to lift where the cliff stops, and how high to be before you go.',
      pages: [
        { title: 'No cliff, no lift', scene: 'c2' },
        { title: 'Try it: how high on the far side?', widget: 'w_gap', body: `<p>Set your height, the width of the gap and the sea wind across your path.</p>`,
          predict: { q: 'The wind across the gap rises from 0 to 24 km/h. What happens to the height you lose?', options: ['It grows', 'It stays the same', 'It shrinks'], answer: 0, why: 'Part of your airspeed now holds you against the drift, so the crossing takes longer.' } },
      ],
      quiz: [
        { q: 'You reach the far cliff just below its top. What is likely?', options: ['You climb as well as before', 'You are in the weak lower part of the lift and may have to land', 'The wind pushes you up over the edge'], answer: 1,
          hint: 'Where on a cliff is the rising air fully formed?', why: 'Arriving low can put you under the useful band. Arriving with height to spare gives you time to find it.' },
        { q: 'Halfway across you are below your turn-back height. Both sides are equally far. What decides your next move?', options: ['The side with a dry landing in easy reach', 'The side with the higher cliff', 'The side you were heading for'], answer: 0,
          hint: 'What is the one thing you cannot do without at the end of the glide?', why: 'Forget the crossing now. A dry landing matters more than the goal.' },
      ],
      recap: ['Lift stops where the cliff stops.', 'Crosswind makes the crossing longer.', 'Know the tide and your turn-back height.'],
      recapLine: 'Leave high, arrive high, and keep a dry landing in reach.' },

    { id: 'c3', title: 'Landing on top', minutes: 5,
      learn: 'Where to touch down on a cliff top, and when to leave it and use the beach.',
      pages: [
        { title: 'Between the fast air and the sink', scene: 'c3' },
        { title: 'Try it: read the approach', widget: 'w_topland', body: `<p>Pick what you notice on the approach and compare your answer.</p>` },
      ],
      quiz: [
        { q: 'On your approach the air turns lumpy and you still have height. What is best?', options: ['Pull more brake and drop in', 'Fly out in front and try again', 'Go further back, where it is calmer'], answer: 1,
          hint: 'Where is the smooth air?', why: 'In front of the cliff you have smooth lift and time. Deeper brake in rough air brings the stall closer.' },
        { q: 'You touch down on top in a fresh wind. What comes first?', options: ['Bring the wing down with the rear risers', 'Unclip your harness', 'Walk away from the edge'], answer: 0,
          hint: 'What can still pull you off your feet?', why: 'A wing that is still flying can drag you, or lift you again near the edge.' },
      ],
      recap: ['Land behind the fast air at the edge, but in front of the sinking air further back.', 'Approach along the cliff.', 'If it feels wrong, fly out in front.'],
      recapLine: 'You can give up on a top landing at any time until your feet are down.' },

    { id: 'c4', title: 'Water is not a landing field', minutes: 5,
      learn: 'Why water is so dangerous for a paraglider pilot, and what to do if nothing else is left.',
      pages: [
        { title: 'Why water is different', scene: 'c4' },
        { title: 'Try it: which water?', widget: 'w_water', body: `<p>Pick a kind of water and see what makes it dangerous.</p>` },
      ],
      quiz: [
        { q: 'Why should you not drop out of the harness before you touch the water?', options: ['The harness would sink', 'The wing would follow you down', 'You may be much higher than you think'], answer: 2,
          hint: 'What helps you judge height over grass that is missing over calm water?', why: 'A flat surface gives the eye nothing to measure. Pilots have let go far too high.' },
        { q: 'You cannot reach the beach. You can reach surf, or rough ground with bushes. Which one?', options: ['The surf, since water is softer', 'The rough ground', 'Either, they are equal'], answer: 1,
          hint: 'Which one can hold you under?', why: 'Bushes may hurt you. Surf fills the wing and pulls you under with the lines around you.' },
      ],
      recap: ['Dry land in easy reach, always.', 'Flotation and a hook knife belong at the coast.', 'Get clear of the lines before anything else.'],
      recapLine: 'Turn for dry land while it is still an easy glide.' },
  ],
  final: [
    { q: 'Where is the wind strongest at a sea cliff?', options: ['On the beach', 'At the top edge', 'Far out over the water'], answer: 1, why: 'The air is squeezed over the edge and speeds up.', covers: ['c1'] },
    { q: 'What gust limit is suggested for a US P3 pilot?', options: ['29 km/h', '40 km/h', '19 km/h'], answer: 0, why: 'P3 guidance is 15 mph steady and 18 mph in gusts[[, which is 24 and 29 km/h|]].', covers: ['c1'] },
    { q: 'Why does lift stop at a river mouth?', options: ['Cold river water cools the air', 'The gap is always in the wind shadow', 'Nothing there pushes the wind upwards'], answer: 2, why: 'The wind flows through the opening instead of over a cliff.', covers: ['c2'] },
    { q: 'What is the safest way to begin a top landing?', options: ['On a soaring pass along the cliff', 'Straight in from the land side with the wind behind you', 'With deep brake right above the edge'], answer: 0, why: 'Along the cliff you keep a low ground speed and an open way out.', covers: ['c3'] },
    { q: 'What usually traps a paraglider pilot in water?', options: ['The weight of the reserve', 'Cold hands on the buckles', 'Lines and wet cloth'], answer: 2, why: 'Entanglement is the main danger, even close to shore.', covers: ['c4'] },
    { q: 'You are ready to cross a wide bay. Lift has weakened, and high tide has covered the beach below. What do you do?', options: ['Cross quickly before it weakens more', 'Stay on this side', 'Cross at half height and look for lift'], answer: 1, why: 'You have neither the height to arrive high nor a dry landing below. Waiting costs nothing.', covers: ['c2', 'c4'] },
  ],
});
