/* Module 2, paired with the game level "First flights". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'hop', short: 'How a wing flies', level: 'First flights',
  title: 'How a wing flies',
  blurb: 'Glide, airspeed and stall, then the three moments that decide a first flight: the run, the choice to stop and the flare.',
  lessons: [
    { id: 'h1', title: 'Always gliding down', minutes: 4,
      learn: 'Why a wing without an engine keeps moving, and how far it can go.',
      pages: [
        { title: 'Always gliding', scene: 'h1' },
        { title: 'Try it: how far can you go?', widget: 'w_glide', body: `<p>Glide ratio is how far you go forward for each [[metre|foot]] you come down. Set it and your height, then see how far you reach in still air.</p>` },
      ],
      quiz: [
        { q: 'The wing sinks at 1.2 m/s through air that rises at [[2 m/s|400 ft/min]]. What does your altimeter show?', options: ['A climb of 0.8 m/s', 'A climb of [[3.2 m/s|640 ft/min]]', 'A sink of 1.2 m/s'], answer: 0,
          hint: 'Subtract one from the other.', why: '[[2 − 1.2 = 0.8 m/s|400 − 240 = 160 ft/min]] upwards.' },
        { q: 'With a glide ratio of 8, how far does [[100 m|100 ft]] of height take you in still air?', options: ['About [[80 m|80 ft]]', 'About [[125 m|125 ft]]', 'About [[800 m|800 ft]]'], answer: 2,
          hint: 'The ratio is distance forward for each [[metre|foot]] down.', why: '[[100 m × 8 = 800 m|100 ft × 8 = 800 ft]].' },
      ],
      recap: ['The wing always sinks through the air.', 'Glide ratio is how far you go forward for each [[metre|foot]] you come down.', 'Only rising air can lift you for long.'],
      recapLine: 'You are always gliding downhill through the air.' },

    { id: 'h2', title: 'Airspeed and ground speed', minutes: 5,
      learn: 'Why the wing never feels the steady wind, but the ground does.',
      pages: [
        { title: 'Two speeds', scene: 'h2' },
        { title: 'Try it: turn into the wind', widget: 'w_ground', body: `<p>Fly the same wing into the wind and with it. Watch which number changes.</p>`,
          predict: { q: 'You fly with your hands up, which is called trim speed, into a [[15 km/h|10 mph]] headwind. What does an airspeed meter read?', options: ['23 km/h', '38 km/h', '[[53 km/h|34 mph]]'], answer: 1, why: 'Trim speed is an airspeed, so the wind does not change it. Ground speed falls to 23 km/h.' } },
      ],
      quiz: [
        { q: 'You turn downwind and the ground races by. What has happened to your airspeed?', options: ['It rose with the ground speed', 'It dropped sharply', 'It is about the same as before'], answer: 2,
          hint: 'What does the wing fly in, the air or the ground?', why: 'After a smooth turn, airspeed settles back at the same value.' },
        { q: 'A wing with a trim speed of 38 km/h faces a 40 km/h wind. What does a person on the ground see?', options: ['It drifts slowly backwards', 'It stalls', 'It moves forward at 2 km/h'], answer: 0,
          hint: 'Subtract the wind from the airspeed.', why: '[[38 − 40 = −2 km/h|24 − 25 = −1 mph]] over the ground, while the wing flies normally.' },
      ],
      recap: ['The wing flies on airspeed.', 'Ground speed is how fast you meet the ground.', 'Headwind lowers ground speed, tailwind raises it.'],
      recapLine: 'Fly by airspeed, land into wind.' },

    { id: 'h3', title: 'Brakes and the stall', minutes: 5,
      learn: 'What the brakes do to your speed and sink, and how to stay away from the stall.',
      pages: [
        { title: 'From hands up to the stall', scene: 'h3' },
        { title: 'Try it: pull slowly', widget: 'w_brake', body: `<p>Add brake and watch speed, sink and the margin to the stall.</p>`,
          predict: { q: 'You pull from light brake to deep brake. What happens to the sink rate?', options: ['It keeps falling', 'It stays constant', 'It rises again'], answer: 2, why: 'Past the slowest-sink point, extra drag costs more than the lower speed saves.' } },
      ],
      quiz: [
        { q: 'In flight the wind noise fades and the brakes feel soft. What do you do?', options: ['Pull more brake to feel pressure again', 'Raise your hands and let it speed up', 'Shift your weight to one side'], answer: 1,
          hint: 'Are those signs of too much speed or too little?', why: 'Both signs mean low airspeed. Hands up restores it.' },
        { q: 'A pilot says more brake always means a longer flight. What is the flaw?', options: ['Past light brake, sink increases again', 'Brakes have no effect on sink', 'Brakes only work in turns'], answer: 0,
          hint: 'Look at the shape of the sink curve.', why: 'Sink has a minimum at light brake. Beyond it you come down faster and nearer the stall.' },
      ],
      recap: ['Hands up glides furthest in still air.', 'Light brake sinks slowest.', 'Save the last third of the brake pull for the flare.'],
      recapLine: 'A little brake slows you. Too much stops the wing from flying.' },

    { id: 'h4', title: 'The run and the choice to stop', minutes: 5,
      learn: 'What a full launch looks like, and where the last safe moment to stop is.',
      pages: [
        { title: 'Raise, check, decide, run', scene: 'h4' },
      ],
      quiz: [
        { q: 'Your feet lift, then touch the slope again. What now?', options: ['Sit back so the wing takes over', 'Pull full brake at once', 'Keep running with the wing overhead'], answer: 2,
          hint: 'Is the wing already carrying all of you?', why: 'The wing needs a little more speed. Running gives it that speed and protects you if you touch again.' },
        { q: 'You look up and one wingtip is wrapped in a line. You have not started the full run. What do you do?', options: ['Stop the launch', 'Run harder to shake it free', 'Take off and fix it with height'], answer: 0,
          hint: 'Which side of the decision point are you on?', why: 'You are still on the ground with room to stop. A tangle can turn the wing into the hill.' },
      ],
      recap: ['Raise, check, decide, run.', 'Keep running after your feet lift.', 'Stopping is a normal result.'],
      recapLine: 'Decide while you can still stop. Once you decide to go, keep running.' },

    { id: 'h5', title: 'The flare and the fall', minutes: 6,
      learn: 'When to flare, and how to protect yourself when it goes wrong.',
      pages: [
        { title: 'One smooth pull', scene: 'h5' },
        { title: 'Try it: time the flare', widget: 'w_flare', body: `<p>Move the height at which you start and read what follows.</p>`,
          predict: { q: 'You flared at 4 m and the wing has almost stopped. What is the worst thing to do next?', options: ['Keep the brakes where they are', 'Let the brakes straight up', 'Prepare to roll'], answer: 1, why: 'Releasing makes the wing dive forward, so you swing down into the ground.' } },
        { title: 'The parachute landing fall', figure: 'fig_plf', body: `
<p>If you expect a hard landing, do not try to stay on your feet. Spread the impact along your body.</p>
<ul>
<li>Feet and knees together, knees slightly bent.</li>
<li>Touch with the balls of your feet, then roll: calf, thigh, buttock, side of the back.</li>
<li>Chin tucked, arms in.</li>
</ul>
<p>Learn this with an instructor on soft ground. Reading about it is not enough.</p>` },
      ],
      quiz: [
        { q: 'You started the flare too high. What is the best response?', options: ['Raise your hands quickly and flare again', 'Hold the brakes, then finish the pull near the ground', 'Pull one brake to turn away'], answer: 1,
          hint: 'What does the wing do when deep brake is suddenly released?', why: 'Holding stops the dive. Finishing the pull near the ground uses the control you have left.' },
        { q: 'Why keep feet and knees together in a landing fall?', options: ['So both legs share the load', 'So you can run at once', 'So the wing stays overhead'], answer: 0,
          hint: 'What happens to a single leg that lands first?', why: 'Together, the legs support each other. Apart, one leg can take the whole impact.' },
        { q: 'The wind is near your limit. How does the flare change?', options: ['Earlier and deeper, because the wind is strong', 'No change, because airspeed is the same', 'Gentler, because ground speed is already low'], answer: 2,
          hint: 'What would a full flare do if you are hardly moving forward?', why: 'In strong wind a full flare can lift you and pull you backwards.' },
      ],
      recap: ['Hands up until about 1 to 1.5 m, then one smooth pull.', 'Never let the brakes straight up after an early flare.', 'Roll out of a hard landing.'],
      recapLine: 'Arrive with speed, use it in one flare, and roll if you still land hard.' },
  ],
  final: [
    { q: 'What gives a paraglider its forward motion?', options: ['The wind pushing it from behind', 'Gravity, through a steady descent', 'The brakes, released in turn'], answer: 1, why: 'The wing trades height for motion through the air.', covers: ['h1'] },
    { q: 'Your trim speed is 38 km/h and the headwind is 10 km/h. What is your ground speed?', options: ['[[28 km/h|18 mph]]', '38 km/h', '48 km/h'], answer: 0, why: '[[38 − 10 = 28 km/h|24 − 6 = 18 mph]].', covers: ['h2'] },
    { q: 'Which hand position gives the best glide in still air?', options: ['Two thirds brake', 'Half brake', 'Hands up'], answer: 2, why: 'Trim speed gives the best still-air glide on a school wing.', covers: ['h3'] },
    { q: 'When is the last good moment to stop a launch?', options: ['After the check and before the committed run', 'At the moment your feet first leave the ground', 'Once you are seated and can see the wing'], answer: 0, why: 'After that you lack the room to stop safely.', covers: ['h4'] },
    { q: 'Where should your eyes be during the flare?', options: ['Down at your feet', 'Towards the horizon', 'Up at the wing'], answer: 1, why: 'Looking ahead helps you judge height and keeps you upright.', covers: ['h5'] },
    { q: 'You land with a 10 km/h tailwind and a perfect flare, and still fall. Why?', options: ['The wing was above its weight range', 'The flare only works into wind', 'The tailwind stayed in your ground speed'], answer: 2, why: 'The flare slows you through the air. The tailwind still carries you over the ground.', covers: ['h2', 'h5'] },
  ],
});
