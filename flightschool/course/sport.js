/* Paired with the advanced level "A sharper wing". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'sport', short: 'Sport wings', level: 'A sharper wing',
  title: 'Moving up to a sport wing',
  blurb: 'What you gain with a faster wing, what it asks of you, and how to fly it when the air is rough.',
  lessons: [
    { id: 's1', title: 'What the class letter says', minutes: 5,
      learn: 'What the test classes A to D promise, and how to know when you are ready.',
      pages: [
        { title: 'Less help from the wing', body: `
<p>Test pilots fold, stall and spin every certified model, then grade how it recovers.</p>
<ul>
<li><b>A and B</b>: forgiving. They mostly sort themselves out.</li>
<li><b>C</b>: moderate built-in safety. It can react sharply to rough air and to your mistakes.</li>
<li><b>D</b>: demanding, with reactions that can be violent.</li>
</ul>
<p>The test is flown in calm air. It does not measure a rough day.</p>` },
        { title: 'Try it: who is it for?', widget: 'w_class', body: `<p>Pick a class and read what it expects from the pilot.</p>` },
        { title: 'Signs that you are ready', body: `
<p>One large dealer suggests about 100 hours in thermals, plus a manoeuvres course, before a C wing.</p>
<ul>
<li>You fly often, all season.</li>
<li>You stop surges without thinking about it.</li>
<li>Your present wing no longer surprises you.</li>
</ul>
<div class="callout mistake"><span class="ct">Common mistake</span>Buying a wing for the pilot you hope to be. Many pilots fly further on a wing they trust.</div>` },
      ],
      quiz: [
        { q: 'A friend flies 15 hours a year and wants a C wing for its better glide. What do you say?', options: ['Fine, if they fly only in light wind', 'A lower class suits that much flying', 'Fine, since C is certified as safe'], answer: 1,
          hint: 'What does a C wing expect from its pilot, all year?', why: 'The class assumes a pilot who flies actively and regularly. Fifteen hours do not keep those reflexes fresh.' },
        { q: 'What does certification not tell you?', options: ['How the wing recovers from a fold in calm air', 'The weights it was tested at', 'How it will behave on a rough day'], answer: 2,
          hint: 'What is the air like on a test day?', why: 'Tests use calm air and set manoeuvres, so results can be compared. Turbulence is not part of it.' },
      ],
      recap: ['The letter grades how much the wing helps.', 'C expects active, regular pilots.', 'Hours in thermals count more than years.'],
      recapLine: 'Choose the wing for the pilot you are today.' },

    { id: 's2', title: 'What speed costs', minutes: 5,
      learn: 'How the speed bar trades height for speed, and when the trade is worth it.',
      pages: [
        { title: 'What the bar does', scene: 's2' },
        { title: 'Try it: two wings on the bar', widget: 'w_bar', body: `<p>Push the bar, add wind, and compare the school wing with the sport wing.</p>`,
          predict: { q: 'At trim the sport wing glides about 11 to 1 in still air. What is left at full bar?', options: ['About 11 to 1', 'About 7 to 1', 'About 3 to 1'], answer: 1, why: 'Speed rises by 40 percent, but sink doubles.' } },
      ],
      quiz: [
        { q: 'You glide in still, smooth air and want to go as far as possible. Which setting?', options: ['Hands up, no bar', 'Full bar', 'Half bar and light brake'], answer: 0,
          hint: 'What happens to the glide ratio when the bar is pushed without wind?', why: 'Without wind or sink, the best glide is close to trim. Every bit of bar costs distance.' },
        { q: 'Why does bar make a front fold more likely?', options: ['It slackens the brake lines', 'It adds weight to the wing', 'The wing meets the air at a smaller angle'], answer: 2,
          hint: 'What do shorter front lines do to the nose?', why: 'With the nose lower, a small gust from above is enough to push the front edge under.' },
      ],
      recap: ['The speed bar makes you faster, but in still air you glide less far.', 'It is worth using into wind and through sinking air.', 'Half bar is often enough.'],
      recapLine: 'Push the bar only for a reason, and let it go if in doubt.' },

    { id: 's3', title: 'Active flying on the bar', minutes: 5,
      learn: 'How to feel and hold the wing at speed, and what to release first.',
      pages: [
        { title: 'Hands and feet on the bar', scene: 's3' },
        { title: 'Try it: what do you do first?', widget: 'w_barcue', body: `<p>Pick what you feel, say your move aloud, then compare.</p>` },
      ],
      quiz: [
        { q: 'On half bar the pressure under your feet suddenly vanishes. What is your first move?', options: ['Release the bar', 'Pull both brakes deep', 'Push harder to load it again'], answer: 0,
          hint: 'Which of your inputs is holding the nose down?', why: 'Soft pressure is an early sign of a front fold. Releasing the bar raises the nose straight away.' },
        { q: 'How do you use the rear risers in light turbulence?', options: ['One long, deep pull', 'Pumps as deep as a landing flare', 'Short, small pulls'], answer: 2,
          hint: 'How much of the wing do those risers control?', why: 'They move a large part of the wing, so little is enough and too much stalls it.' },
      ],
      recap: ['If the bar goes soft under your feet, let it go.', 'Pull the rear risers only a little, and briefly.', 'In rough air, come off the bar and use the brakes.'],
      recapLine: 'Bar off first, then hands.' },

    { id: 's4', title: 'When it folds further', minutes: 6,
      learn: 'The order of actions after a big fold, and why it is trained over water.',
      pages: [
        { title: 'Direction first, wing second', scene: 's4' },
        { title: 'Learn it over water', body: `
<p><b>SIV course</b>: you fold and stall your own wing on purpose, high over a lake, with an instructor on the radio and a rescue boat below.</p>
<div class="callout why"><span class="ct">Why this matters</span>You learn what your wing does and how much height it needs. Reading and this game cannot give you that.</div>
<div class="callout mistake"><span class="ct">Common mistake</span>Trying these manoeuvres alone, at home, to save the cost of a course.</div>` },
      ],
      quiz: [
        { q: 'The left half folds and you turn left. You pull the right brake hard and the right half suddenly drops back. What happened?', options: ['The fold spread across the wing', 'The open half stalled', 'You flew into a thermal'], answer: 1,
          hint: 'How much load was the open half already carrying?', why: 'The open side flies slower and closer to its stall. Too much brake there turns a fold into a spin.' },
        { q: 'A tip is trapped in the lines and the turn is getting faster at 250 m. You cannot slow it. What now?', options: ['Pull the tip line again', 'Pump the caught side', 'Throw the reserve'], answer: 2,
          hint: 'What happens to your height and to the force on you in each further turn?', why: 'Rotation you cannot stop only gets faster. The reserve still has height to open.' },
      ],
      recap: ['Keep your direction before you fix the wing.', 'Use only a little brake on the open side.', 'If you cannot stop the turn, throw the reserve.'],
      recapLine: 'Steer first, then open the fold. If neither works, throw the reserve at once.' },
  ],
  final: [
    { q: 'Which pilot is class C meant for?', options: ['One who flies actively and regularly', 'One who has just passed the first rating', 'One who flies only in calm evening air'], answer: 0, why: 'Class C has less built-in safety and expects practised reactions.', covers: ['s1'] },
    { q: 'When can the speed bar give a better glide over the ground?', options: ['In a strong tailwind', 'In still air', 'Into a headwind'], answer: 2, why: 'Into wind your ground speed is low, so a little more airspeed makes a big difference.', covers: ['s2'] },
    { q: 'What does soft pressure on the bar tell you?', options: ['The wing is about to climb', 'The front of the wing is close to folding', 'The bar line has come loose'], answer: 1, why: 'It is the early sign of a front fold, so release the bar.', covers: ['s3'] },
    { q: 'Half the wing folds near a hill. What comes first?', options: ['Steer away from the hill', 'Pump the fold open', 'Pull big ears'], answer: 0, why: 'Hitting the hill is the greater danger. A half-folded wing still flies.', covers: ['s4'] },
    { q: 'What is a cravat?', options: ['A knot in the brake line', 'A fold along the whole front edge', 'A wingtip trapped between the lines'], answer: 2, why: 'It acts as a brake on one side and starts a turn.', covers: ['s4'] },
    { q: 'You cross a sinking gap on full bar and see birds circling just ahead. What do you do?', options: ['Keep full bar until you feel the lift', 'Ease off the bar before you reach them', 'Pull both brakes while holding full bar'], answer: 1, why: 'The edge of a thermal is where a fold is likely. Arrive at trim, with your hands ready.', covers: ['s2', 's3'] },
  ],
});
