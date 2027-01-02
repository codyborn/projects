/* Module 7, paired with the game level "Your own weather". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'free', short: 'Plan a flight', level: 'Your own weather',
  title: 'Plan a whole flight',
  blurb: 'Put the pieces together into one plan, know your own limits, and take the next step with a real school.',
  lessons: [
    { id: 'f1', title: 'A plan you can say aloud', minutes: 5,
      learn: 'How to turn a site and a day into a flight plan with a way out.',
      pages: [
        { title: 'Six sentences', scene: 'f1' },
        { title: 'Try it: will you arrive?', widget: 'w_plan', body: `<p>Plan a straight glide to the field and check the height you have left.</p>`,
          predict: { q: 'The field is [[2 km|6,400 ft]] away. You start 387 m above it and glide 8 to 1 in still air. About how high do you arrive?', options: ['About 30 m', 'About [[140 m|470 ft]]', 'About [[250 m|800 ft]]'], answer: 1, why: '[[2,000 ÷ 8 = 250 m used. 387 − 250 = 137 m left|6,400 ÷ 8 = 800 ft used. 1,270 − 800 = 470 ft left]], enough for a pattern.' } },
        { title: 'Set a turn-back height', body: `
<p>Decide the height at which you stop looking for lift and go to the field. Say it before you launch.</p>
<div class="callout why"><span class="ct">Why this matters</span>In the air it is tempting to look for lift a little longer. A height you chose on the ground tells you when to stop.</div>
<div class="callout mistake"><span class="ct">Common mistake</span>Planning with still-air glide into a headwind. A 19 km/h headwind halves the distance at a trim of 38 km/h.</div>` },
      ],
      quiz: [
        { q: 'A plan shows you arriving 20 m above the field in still air. Is it good enough?', options: ['No, a pattern needs about 50 m', 'Yes, you will reach it', 'Yes, if you brake to stretch the glide'], answer: 0,
          hint: 'How much height does a standard pattern use?', why: 'You need height for the pattern, and spare height for sink or headwind on the way.' },
        { q: 'Which line is missing from this plan? "Launch west, soar the face, land in the main field into the west wind."', options: ['The colour of the wing', 'The class of the airspace above cloud', 'When to leave, and where to go if it fails'], answer: 2,
          hint: 'What if the lift ends early, or the field is out of reach?', why: 'The plan does not say at what height to head for the field, and it has no second field.' },
      ],
      recap: ['Say the plan in six sentences.', 'Reach the field with at least 50 m left, enough for a landing pattern.', 'Before you launch, choose the height at which you will head for the field.'],
      recapLine: 'Make the decisions on the ground, and follow them in the air.' },

    { id: 'f2', title: 'Check yourself, not only the weather', minutes: 4,
      learn: 'How tiredness, pressure and pride change decisions, and how to guard against them.',
      pages: [
        { title: 'Are you fit to fly today?', body: `
<ul>
<li><b>Body</b>: tired, ill, cold, hungry, or affected by drink or medicine?</li>
<li><b>Mind</b>: upset, rushed or distracted?</li>
<li><b>Practice</b>: how long since your last flight?</li>
<li><b>Pressure</b>: a long drive, friends watching, the last day of a trip?</li>
</ul>
<p>Each one is a reason to lower your limits. Two together are a reason to stay down.</p>` },
        { title: 'Bad reasons that sound good', body: `
<ul>
<li>"We drove three hours for this."</li>
<li>"Everyone else is flying."</li>
<li>"It was fine last time."</li>
<li>"I can always land if I do not like it."</li>
</ul>
<div class="callout why"><span class="ct">Why this matters</span>None of these mentions the wind. When your reasons are not about the weather, stop and look again.</div>
<div class="callout mistake"><span class="ct">Common mistake</span>Changing your limits at the launch. Write them down at home.</div>` },
      ],
      quiz: [
        { q: 'You wrote a limit of 17 km/h. At launch it is a steady [[19|12]], and you feel great. What do you do?', options: ['Fly, since [[19|12]] is the P2 limit', 'Fly with less brake', 'Stay with your own limit'], answer: 2,
          hint: 'When were you thinking more clearly, at home or at the launch?', why: 'The limit was set without pressure. Feeling great tells you nothing about the wind.' },
        { q: 'Which reason to launch is about the day itself?', options: ['Two instructors and their students are already flying', 'The wind has been steady and in limits for 30 minutes', 'It is the last day of the trip and you drove far'], answer: 1,
          hint: 'Which one could you measure?', why: 'Only the wind record describes the air you are about to fly in.' },
      ],
      recap: ['Check body, mind, practice and pressure.', 'Good reasons are about the air.', 'Limits written at home do not change when you get excited.'],
      recapLine: 'If your reason is not about the air, it is not a reason to launch.' },

    { id: 'f3', title: 'From here to a real rating', minutes: 4,
      learn: 'What P1 and P2 ask for, and how to choose a school.',
      pages: [
        { title: 'The path', figure: 'fig_path', body: `
<ul>
<li><b>P1</b>: ground school, launches, straight flights, landings on your feet, and a written exam.</li>
<li><b>P2</b>: at least 8 hours of ground school, 35 flights and 7 flying days, plus the skills list and another exam.</li>
</ul>
<p>Accuracy is on the P2 list: five landings within [[7.6 m, or 25 feet,|25 feet]] of a target.</p>` },
        { title: 'Choosing a school', body: `
<ul>
<li>Are the instructors certified by the national association?</li>
<li>How many students share one instructor on the hill?</li>
<li>Is there radio contact during the first flights?</li>
<li>What happens when the weather is bad for a week?</li>
<li>Is the equipment recent, serviced and the right size?</li>
</ul>
<div class="callout mistake"><span class="ct">Common mistake</span>Choosing by days promised. A good school cancels often, and that is part of the teaching.</div>` },
      ],
      quiz: [
        { q: 'A school promises P2 in three days. What is wrong with that?', options: ['P2 has no flying requirement', 'P2 asks for at least 7 flying days', 'P2 is only a written exam'], answer: 1,
          hint: 'Count the flying days on the P2 list.', why: 'The rating needs at least 35 flights over at least 7 days.' },
        { q: 'You finish this course with every answer right. What may you now do?', options: ['Start lessons better prepared', 'Fly alone in light wind', 'Skip P1'], answer: 0,
          hint: 'Which parts of a rating need a witness?', why: 'Ratings need witnessed flights and skills. Theory makes those lessons easier, and that is all.' },
      ],
      recap: ['P2 means at least 35 flights over 7 days.', 'Choose a school by instruction, not by speed.'],
      recapLine: 'Theory prepares you for a school. It does not replace one.' },

    { id: 'f4', title: 'What a screen cannot teach', minutes: 4,
      learn: 'Which skills carry over from the game, and which need an instructor.',
      pages: [
        { title: 'Sort your skills', body: `
<div class="tscroll"><table class="t"><thead><tr><th>Skill</th><th>From the game</th><th>With an instructor</th></tr></thead><tbody>
<tr><td>Weather calls</td><td>Reading signs, using limits</td><td>Judging a real hill</td></tr>
<tr><td>Launch</td><td>Order of steps, when to stop</td><td>The run, brake pressure</td></tr>
<tr><td>Turns</td><td>Planning, bank, drift</td><td>Harness feel, weight shift</td></tr>
<tr><td>Landing</td><td>Pattern, flare timing</td><td>Legs, impact, landing fall</td></tr>
<tr><td>Problems</td><td>Naming them, first move</td><td>All practice, on an SIV course</td></tr>
</tbody></table></div>` },
        { title: 'Use it well', body: `
<ul>
<li>Say your decision aloud before each game flight, then check it in the debrief.</li>
<li>Repeat one condition until you can predict the result, then change one thing.</li>
<li>Bring your questions to your instructor.</li>
</ul>
<div class="callout mistake"><span class="ct">Common mistake</span>Taking the same risks as in the game. The game lets you restart after a crash, and real flying does not.</div>` },
      ],
      quiz: [
        { q: 'You land well in the game every time. What does that show?', options: ['Your legs are ready for a hard landing', 'You can judge gusts by feel', 'You can plan a pattern and time a flare on screen'], answer: 2,
          hint: 'Which of these does a keyboard actually test?', why: 'The game trains planning and timing. It cannot test your body or your feel.' },
        { q: 'Which skill carries over best from the game?', options: ['Feeling brake pressure', 'Deciding not to fly', 'Rolling out of a hard landing'], answer: 1,
          hint: 'Which one happens entirely in your head?', why: 'A go or no-go call uses the same reasoning on screen and on the hill.' },
      ],
      recap: ['The game trains decisions and order.', 'Feel, force and falls need an instructor.'],
      recapLine: 'Use the judgement you learned here, and remember that real flying has no restart.' },
  ],
  final: [
    { q: 'You need 250 m of height to reach the field and start 280 m above it. What is the problem?', options: ['Too little is left for a landing pattern', 'You will arrive too high', 'The glide ratio is too low to fly'], answer: 0, why: '30 m is less than the roughly 50 m a pattern uses.', covers: ['f1'] },
    { q: 'When should personal limits be set?', options: ['At launch', 'At home, before the day', 'After the first flight'], answer: 1, why: 'Away from the hill there is no pressure to bend them.', covers: ['f2'] },
    { q: 'How many flights does P2 require at least?', options: ['7', '15', '35'], answer: 2, why: 'At least 35 flights over at least 7 days.', covers: ['f3'] },
    { q: 'Where do you practise collapses for real?', options: ['On an SIV course', 'Alone, with plenty of height', 'On the training hill'], answer: 0, why: 'It is guided training over water, with rescue ready.', covers: ['f4'] },
    { q: 'It is the last day of a trip. The wind is in limits but has risen for an hour, and your plan has no second field. Best call?', options: ['Launch quickly before it rises further', 'Stay down', 'Launch and find a second field in the air'], answer: 1, why: 'The last day of the trip, the rising wind and the missing second field are all reasons to stay down. Hurrying to beat the wind means landing in more of it.', covers: ['f1', 'f2'] },
  ],
});
