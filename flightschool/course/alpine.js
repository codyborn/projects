/* Paired with the advanced level "Down from the snow". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'alpine', short: 'Mini wings and mountains', level: 'Down from the snow',
  title: 'Mini wings and high mountains',
  blurb: 'A small fast wing, a snow launch, and a valley that makes its own wind in the afternoon.',
  lessons: [
    { id: 'a1', title: 'Small means fast', minutes: 5,
      learn: 'How wing size sets your speed, and what follows from it.',
      pages: [
        { title: 'The same weight on less wing', scene: 'a1' },
        { title: 'Try it: shrink the wing', widget: 'w_load', body: `<p>Change the area and the weight, and watch speed and impact energy.</p>`,
          predict: { q: 'You keep your weight and halve the wing area. What happens to trim speed?', options: ['It doubles', 'It stays about the same', 'It rises by about 40 percent'], answer: 2, why: 'Halving the area doubles the wing loading, the weight on each square [[metre|foot]]. Speed grows with its square root. The square root of two is about 1.4.' } },
        { title: 'Not a beginner shortcut', body: `
<ul>
<li>Be an experienced, regular pilot on a normal wing first.</li>
<li>Take instruction for small wings. The approach and the landing are different skills.</li>
<li>Begin with height, smooth air and gentle hands.</li>
</ul>
<div class="callout mistake"><span class="ct">Common mistake</span>Pulling hard because it is fun. A mini wing can reach [[15 to 20 m/s|3,000 to 4,000 ft/min]] of sink in under two turns of a spiral.</div>` },
      ],
      quiz: [
        { q: 'Two pilots use the same model and size. One weighs 25 kg more. Who flies faster at trim?', options: ['The lighter pilot', 'The heavier pilot', 'Both the same'], answer: 1,
          hint: 'Which of them has more weight on each square [[metre|foot]]?', why: 'More loading means more speed. Glide stays about the same.' },
        { q: 'Why is a small mistake near the ground more serious on a mini wing?', options: ['It has fewer lines', 'It cannot be flared', 'Everything happens faster and with more energy'], answer: 2,
          hint: 'What happens to energy when speed rises by a third?', why: 'Energy grows with the square of speed. At a third more speed it is almost 1.8 times as much.' },
      ],
      recap: ['Wing loading is total weight divided by wing area. More loading means more speed.', 'Twice the speed means four times the energy in a crash.', 'Small wings need their own training.'],
      recapLine: 'A smaller wing needs a more skilled pilot.' },

    { id: 'a2', title: 'Launching from snow', minutes: 6,
      learn: 'How to prepare a snow launch, and what cold does to kit and hands.',
      pages: [
        { title: 'From unfolding to take-off', scene: 'a2' },
        { title: 'Try it: what snow does', widget: 'w_snow', body: `<p>Pick a problem and see what it leads to.</p>` },
      ],
      quiz: [
        { q: 'The snow slope has gone into shadow, and you feel a light breeze on your back. What does it mean?', options: ['Cold air is flowing down the slope', 'A thermal is about to start', 'The wind has died, so it is safe to go'], answer: 0,
          hint: 'What does air do when snow cools it?', why: 'It gets heavy and slides downhill. That is a tailwind at launch, and it adds to the speed you must run.' },
        { q: 'Some snow has got into the cells at the back of the wing. What do you do?', options: ['Launch, because it will blow out', 'Shake it all out before launch', 'Launch with extra brake'], answer: 1,
          hint: 'What does weight at the back edge do to the shape of the wing?', why: 'Snow inside bends the wing and holds it back, which brings a stall closer. Extra brake makes that worse.' },
      ],
      recap: ['Check the avalanche danger before you think about flying.', 'Keep snow out of the wing, and keep ski edges off the lines.', 'Run until the wing carries you.'],
      recapLine: 'Clean wing, wind in your face, and a run that does not stop early.' },

    { id: 'a3', title: 'The valley has its own wind', minutes: 5,
      learn: 'Why calm air on top says nothing about the valley floor.',
      pages: [
        { title: 'Two winds in one flight', scene: 'a3' },
        { title: 'Try it: the narrow part', widget: 'w_valley', body: `<p>Set the valley wind and the narrowing, and compare three wings.</p>`,
          predict: { q: 'The valley wind is 30 km/h and in a narrow part it blows 1.5 times as fast. Can a school wing at trim still move forward there?', options: ['Yes, easily', 'No, it goes backwards', 'Yes, but slowly'], answer: 1, why: 'The wind there is 45 km/h and the wing flies at [[38|24]].' } },
      ],
      quiz: [
        { q: 'Launch is almost calm at 3 in the afternoon in July. What do you expect at the valley floor?', options: ['Almost calm as well', 'Wind flowing down the valley', 'A strong wind up the valley'], answer: 2,
          hint: 'What has the sun been doing to the slopes all day?', why: 'Mid-afternoon is when the valley wind peaks, and it is often light at crest height.' },
        { q: 'Where do you set up your approach in a strong valley wind?', options: ['Over the downwind end of the field', 'Over the upwind end of the field', 'Behind the trees, out of the wind'], answer: 1,
          hint: 'Which mistake can you still correct: being too far upwind, or too far downwind?', why: 'You can always drift back. From the downwind end you may not get forward again.' },
      ],
      recap: ['A calm launch says nothing about the wind in the valley.', 'The valley wind is strongest in the afternoon and where the valley narrows.', 'Stay upwind until you are sure.'],
      recapLine: 'Read the wind at the bottom before you are in it.' },

    { id: 'a4', title: 'Landing at speed', minutes: 5,
      learn: 'How a fast wing changes the last [[hundred metres|few hundred feet]].',
      pages: [
        { title: 'Less time, more speed', scene: 'a4' },
        { title: 'Try it: the time you have', widget: 'w_time', body: `<p>Set your height on final and compare the three wings in this game.</p>`,
          predict: { q: 'You straighten up at 30 m. The school wing gives you about 27 seconds. What does the mini wing give?', options: ['About 17 seconds', 'About 25 seconds', 'About 8 seconds'], answer: 0, why: 'It sinks at 1.8 m/s instead of [[1.1|220]].' } },
      ],
      quiz: [
        { q: 'You are at 20 m on a mini wing and notice the wind is 30° off your nose. What do you do?', options: ['Turn sharply to face it', 'Pull half brake to slow down', 'Keep the wings level and land as you are'], answer: 2,
          hint: 'What does a steep turn cost at this height?', why: 'Most of the headwind still helps you. A low turn swings you into the ground.' },
        { q: 'Why does braking for the whole final spoil the landing?', options: ['The flare has little speed left to use', 'The wing turns away from the wind', 'The brakes get tired'], answer: 0,
          hint: 'What does a flare turn into lift?', why: 'A flare trades speed for a moment of extra lift. If you arrive slow, there is nothing to trade.' },
      ],
      recap: ['Plan the landing sooner, and finish your last turn higher.', 'Hands up until the flare.', 'Landing with the wing level matters more than facing exactly into the wind.'],
      recapLine: 'Arrive straight and fast, then flare late and fully.' },
  ],
  final: [
    { q: 'What is wing loading?', options: ['The load the lines can hold', 'Total weight divided by wing area', 'The weight of the wing itself'], answer: 1, why: 'More loading makes the same wing shape fly faster.', covers: ['a1'] },
    { q: 'What does cold air do on a shaded snow slope?', options: ['It flows down the slope', 'It rises up the slope', 'It stays where it is'], answer: 0, why: 'Cold air is heavier, so launch may have a tailwind.', covers: ['a2'] },
    { q: 'When is the valley wind usually strongest?', options: ['Shortly after sunrise', 'Around midnight', 'In mid-afternoon'], answer: 2, why: 'It follows the heating of the whole mountain area.', covers: ['a3'] },
    { q: 'You notice a strong valley wind while you are still high. Where do you wait?', options: ['Upwind of the field', 'Over the middle of the narrowest part', 'Downwind of the field'], answer: 0, why: 'From upwind you can always drift back to the field.', covers: ['a3'] },
    { q: 'How does the flare of a mini wing differ?', options: ['It starts higher and lasts longer', 'It is not needed', 'It is shorter, so it starts late'], answer: 2, why: 'There is less wing to hold you, so the extra lift is brief.', covers: ['a4'] },
    { q: 'It is a sunny afternoon and launch is calm. You have a mini wing and a small field in a narrow part of the valley. What is the best choice?', options: ['Go, because a fast wing beats the wind', 'Wait for evening or plan for a wide field', 'Go, and decide on final'], answer: 1, why: 'The narrow part speeds up a wind that peaks now, and a fast wing needs more room than a small field gives.', covers: ['a1', 'a3', 'a4'] },
  ],
});
