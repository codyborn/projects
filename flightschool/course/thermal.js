/* Module 5, paired with the game level "Climb in thermals". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'thermal', short: 'Thermals', level: 'Climb in thermals',
  title: 'Thermals and rough air',
  blurb: 'How rising warm air works, how to climb in it, and what to do when it folds or stalls the wing.',
  lessons: [
    { id: 't1', title: 'How a thermal is made', minutes: 5,
      learn: 'What heats the air, what sets it loose, and what stops it.',
      pages: [
        { title: 'From field to cloud', scene: 't1' },
        { title: 'When it is strong', body: `
<p><b>Lapse rate</b>: how quickly air cools with height. The faster it cools, the harder warm air rises.</p>
<ul>
<li><b>Unstable air</b>: strong thermals, and sometimes storms.</li>
<li><b>Inversion</b>: a warmer layer above that slows or stops thermals. Haze often collects under it.</li>
<li><b>Midday</b>: thermals peak around the hottest hours, so new pilots fly early or late.</li>
</ul>` },
        { title: 'This level goes past the P2 limit', body: `
<p>P2 is the US novice rating. A new P2 pilot is advised to avoid thermals that lift them faster than about [[1 m/s, or 200 feet per minute|200 feet per minute]].</p>
<div class="callout mistake"><span class="ct">Common mistake</span>Treating the game's midday thermals as a first real thermal flight. They are stronger than the limit. A real first climb is gentle, late in the day and guided by an instructor.</div>` },
      ],
      quiz: [
        { q: 'Which place is the likeliest thermal source on a sunny morning?', options: ['A wide lake in full sunlight', 'A dry, sun-facing ploughed field', 'A wet meadow shaded by trees'], answer: 1,
          hint: 'Which surface warms the air above it fastest?', why: 'Dry, dark ground facing the sun heats quickly. Water and wet ground stay cool.' },
        { q: 'A pilot sees haze with a sharp flat top and expects tall thermals above it. What is the flaw?', options: ['Haze means rain is about to fall', 'Haze forms only when air is unstable', 'The haze top marks a layer that stops them'], answer: 2,
          hint: 'What traps haze at one height?', why: 'An inversion holds the haze down, and it caps thermals in the same way.' },
      ],
      recap: ['Sun heats ground, ground heats air, a trigger sets it free.', 'Inversions cap thermals.', 'New P2 pilots are advised to stay out of thermals that lift them faster than about 1 m/s.'],
      recapLine: 'Look for warm ground, a trigger and a cloud that is still growing.' },

    { id: 't2', title: 'Finding the middle', minutes: 6,
      learn: 'How to turn a bump into a climb, and how to join a thermal others are using.',
      pages: [
        { title: 'Enter, centre, share', scene: 't2' },
        { title: 'Try it: shift the circle', widget: 'w_centre', body: `<p>Move your circle across the thermal and watch the climb through one full turn.</p>`,
          predict: { q: 'Your climb rises and falls once in each circle. What does that tell you?', options: ['The circle is off centre', 'The thermal is ending', 'You should reverse direction'], answer: 0, why: 'One side of the circle is nearer the core. A centred circle gives an even climb.' } },
      ],
      quiz: [
        { q: 'You climb at [[2 m/s|400 ft/min]] facing north and 0 m/s facing south. What do you do?', options: ['Leave the thermal and search for a stronger one', 'Reverse the turn to meet the lift again', 'Move the circle towards the side where you climbed'], answer: 2,
          hint: 'On which side of the circle is the core?', why: 'The core is nearer the strong side. Shift that way without changing direction.' },
        { q: 'Two gliders below you circle left. You prefer turning right. What do you do?', options: ['Circle left', 'Circle right, since you are higher', 'Circle right on the edge'], answer: 0,
          hint: 'Who set the direction?', why: 'Joining gliders turn the same way as those already there, above or below.' },
      ],
      recap: ['Keep turning and shift towards the strong side.', 'An even climb all the way round means you are centred.', 'Turn the same way as the others.'],
      recapLine: 'Keep circling, move the circle, turn the same way as the others.' },

    { id: 't3', title: 'Active flying', minutes: 5,
      learn: 'How small, timely inputs keep the wing open in rough air.',
      pages: [
        { title: 'Keep the wing above you', scene: 't3' },
        { title: 'Try it: time the brake', widget: 'w_active', body: `<p>The wing is surging. Choose when to brake and see what follows.</p>`,
          predict: { q: 'Which error is usually worse?', options: ['Slightly too little brake', 'Too much brake, held too long', 'They are equal'], answer: 1, why: 'A small surge often sorts itself out. Long, deep brake can stall or spin the wing.' } },
      ],
      quiz: [
        { q: 'You fly out of a strong thermal. What should you be ready for?', options: ['The wing surging ahead', 'The wing falling back', 'No change'], answer: 0,
          hint: 'The wing was in rising air a moment ago. What happens to its angle now?', why: 'Leaving lift, the wing pitches forward. Catch it with a brief brake.' },
        { q: 'The wing has fallen behind you after a gust. Why is braking now a bad idea?', options: ['The wing is already too fast to slow down', 'The wing needs brake only while turning', 'The wing is already slow and near the stall'], answer: 2,
          hint: 'How much airspeed does a wing have when it is behind you?', why: 'It has lost speed, and braking slows it even more. Hands up lets it fly again.' },
      ],
      recap: ['If the wing surges ahead, brake briefly. If it falls behind you, put your hands up.', 'A short, well timed brake works better than a long, deep one.', 'Light pressure on the brakes lets you feel what the wing is doing.'],
      recapLine: 'Stop the dive, let it fly, keep your direction.' },

    { id: 't4', title: 'Collapses, stalls and spins', minutes: 6,
      learn: 'How to name each problem and what your first move should be.',
      pages: [
        { title: 'Three families', scene: 't4' },
        { title: 'A stall that looks fine', body: `
<p>In a <b>deep stall</b> the wing above you looks open, but it has almost stopped moving forward. You drop fast, and there is no wind in your face.</p>
<p>Put your hands fully up, so the wing can dive and pick up speed. Some wings also need the speed bar.</p>` },
        { title: 'What this lesson cannot do', body: `
<p>Reading teaches you what to do, but not how to do it quickly enough. Real practice belongs on an SIV course: guided safety training over water with rescue ready.</p>
<div class="callout mistake"><span class="ct">Common mistake</span>Trying these on your own to get used to them. Recovery timing is what goes wrong, and it is learned with someone on the radio.</div>` },
      ],
      quiz: [
        { q: 'You brake hard to tighten a slow turn. The inside brake goes limp and that side slides back. What is it, and what now?', options: ['A collapse, so pump that side', 'The start of a spin, so release the brakes', 'A deep stall, so pull more brake'], answer: 1,
          hint: 'Did the air cause this, or your hands?', why: 'Slow flight plus one hard brake stalls the inside half. Releasing the brakes lets it fly again. Be ready for a surge.' },
        { q: 'After a collapse, why not counter with full opposite brake?', options: ['It may stall the side that still flies', 'It is too weak to change your direction', 'It may reopen the folded side too fast'], answer: 0,
          hint: 'What is left holding you up?', why: 'The open side already carries all your weight. Deep brake can stall it too.' },
        { q: 'The wing looks open, but there is no wind in your face and you drop fast. First move?', options: ['Turn towards the landing field', 'Pump both brakes', 'Hands fully up'], answer: 2,
          hint: 'What does a wing without airspeed need?', why: 'It is a deep stall. Raising your hands lets the wing dive and regain airspeed. Some wings also need speed bar.' },
        { q: 'The left half of your wing folds and you begin turning left. What comes first?', options: ['Pump the left brake hard until it reopens', 'Pull full right brake to stop the turn', 'Hold direction with weight and light right brake'], answer: 2,
          hint: 'What could you fly into while you are busy with the wing?', why: 'Direction comes first, so you do not fly into anything. Reopening the wing comes second. Full right brake could stall the half that still flies.' },
      ],
      recap: ['Collapse: direction first, then reopen.', 'Stall and spin: hands up and expect a surge.', 'Practise only on an SIV course.'],
      recapLine: 'Keep it flying, keep it straight, then fix the fold.' },

    { id: 't5', title: 'The reserve', minutes: 5,
      learn: 'When to stop trying to recover and throw the reserve, and how to do it.',
      pages: [
        { title: 'When to throw, and how', scene: 't5' },
        { title: 'Try it: count the seconds', widget: 'w_reserve', body: `<p>Set height and descent rate, and see how long you have to decide and open.</p>`,
          predict: { q: 'You drop at 10 m/s from [[150 m|500 ft]]. How long until the ground?', options: ['About 40 seconds', 'About 15 seconds', 'About 60 seconds'], answer: 1, why: '[[150 ÷ 10 = 15 seconds|500 ft at 2,000 ft/min takes 15 seconds]], and you must decide, throw and have the reserve open within that time.' } },
      ],
      quiz: [
        { q: 'At 100 m your wing is spinning and has not recovered. What do you do?', options: ['Try one more recovery', 'Pull big ears', 'Throw the reserve now'], answer: 2,
          hint: 'How many seconds does another attempt cost?', why: 'You are below the height at which you should already have thrown. The time for another attempt is the time the reserve needs to open.' },
        { q: 'The reserve is open. Why deal with the main wing next?', options: ['It can fly against the reserve and speed up your descent', 'It can catch the wind and lift you up again', 'It will always collapse and wrap around you'], answer: 0,
          hint: 'What do two inflated canopies do if they pull apart?', why: 'The two can pull away from each other, which makes you fall faster. Stalling or gathering the main wing stops this.' },
      ],
      recap: ['Before you launch, choose the height below which you will throw.', 'Look, pull, look, throw, let go.', 'Then disable the main wing and get ready to roll.'],
      recapLine: 'If you are low and out of control, throw the reserve at once.' },
  ],
  final: [
    { q: 'What stops a thermal from climbing further?', options: ['A tree line', 'An inversion', 'A dark field'], answer: 1, why: 'A warmer layer above removes the difference that makes the air rise.', covers: ['t1'] },
    { q: 'What does an even climb all the way round mean?', options: ['Your circle is centred', 'You should turn the other way', 'You are in ridge lift'], answer: 0, why: 'Every part of the circle is equally far from the core.', covers: ['t2'] },
    { q: 'The wing surges forward. What is the right input?', options: ['Hands up and speed bar', 'Deep brake, held firmly', 'Brief brake, then release'], answer: 2, why: 'Stop the dive, then let the wing fly.', covers: ['t3'] },
    { q: 'What usually causes a spin?', options: ['Too much brake at low speed', 'Too little brake in a surge', 'A cloud overhead'], answer: 0, why: 'One side is slowed past its stall point.', covers: ['t4'] },
    { q: 'When should you choose the height below which you throw the reserve?', options: ['When the wing collapses', 'Before launch', 'After the first failed recovery'], answer: 1, why: 'Under stress people wait too long. A decision made early is quick to act on.', covers: ['t5'] },
    { q: 'You leave a thermal at 130 m, the wing folds on one side and begins a fast spiral that weight and brake do not slow. What now?', options: ['Pump the folded side twice more', 'Push the speed bar', 'Throw the reserve'], answer: 2, why: 'Surge, collapse and spiral follow each other here. You are low and the turn is not stopping, so the answer is the reserve.', covers: ['t3', 't4', 't5'] },
  ],
});
