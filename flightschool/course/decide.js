/* Module 6, paired with the game level "Fly or walk away". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'decide', short: 'Weather and law', level: 'Fly or walk away',
  title: 'Weather, sites and the law',
  blurb: 'How to judge a day before you unpack, read a site you have never flown, and stay inside US rules.',
  lessons: [
    { id: 'd1', title: 'Check the limits first', minutes: 5,
      learn: 'The wind limits for P2, the US novice rating, and how they rule a day out.',
      pages: [
        { title: 'The numbers, on the sock', scene: 'd1' },
        { title: 'Try it: go or no go', widget: 'w_limits', body: `<p>Set the day and see which limit decides it.</p>`,
          predict: { q: 'Steady 12 km/h with gusts to 28 km/h. Inside the P2 limits?', options: ['Yes, the average is low', 'No, the gusts are too strong', 'Only for a short flight'], answer: 1, why: 'The day must be inside every limit. Gusts of 28 km/h are over the 24 km/h limit, whatever the average.' } },
      ],
      quiz: [
        { q: 'The wind is 16 km/h, steady, and 35° away from straight up the slope. What decides the day for a P2 pilot?', options: ['The direction', 'The speed', 'Nothing, it is fine'], answer: 0,
          hint: 'Check each limit in turn.', why: 'Speed is inside 19 km/h, but 35° is past the 25° limit.' },
        { q: 'Wind doubles from 10 to 20 km/h. What happens to the force on a grounded wing?', options: ['It becomes about twice as large', 'It rises by about half', 'It is about four times as large'], answer: 2,
          hint: 'Force depends on the square of speed.', why: '2² = 4.' },
      ],
      recap: ['The day must be inside every limit at the same time.', 'Double the wind, four times the force.'],
      recapLine: 'If the day is over even one limit, stay on the ground.' },

    { id: 'd2', title: 'From forecast to hilltop', minutes: 5,
      learn: 'How to build a picture of the day from home, then test it at the site.',
      pages: [
        { title: 'Before you leave', body: `
<ol>
<li><b>Big picture</b>: is a front or storm due? Is the pressure pattern settled?</li>
<li><b>Wind by height</b>: at the surface and at the highest point you might reach.</li>
<li><b>Trend</b>: will it rise, or change direction, while you fly?</li>
<li><b>Live stations</b>: does the real wind match the forecast?</li>
<li><b>A local pilot</b>: ask what this forecast usually does here.</li>
</ol>` },
        { title: 'Signs at the site', scene: 'd2' },
      ],
      quiz: [
        { q: 'The forecast said west. On launch the wind swings from west to east and back every few minutes. Best reading?', options: ['Ideal light wind for a first flight', 'Unsettled air or rotor, so wait', 'A twisted sock, so ignore it'], answer: 1,
          hint: 'What makes wind reverse completely at one place?', why: 'Full reversals point to rotor or strong thermals pulling air about. Neither suits a new pilot.' },
        { q: 'Three pilots have just launched. What does that prove about your flight?', options: ['That the wind is within the P2 limits today', 'That conditions will stay safe for an hour', 'That they decided to go, with their skill and wings'], answer: 2,
          hint: 'What do you know about their experience?', why: 'Their limits are not yours. Watch how their wings behave instead of counting them.' },
      ],
      recap: ['Forecast, trend, live wind, local advice.', 'Then watch the site.', 'If the site does not match the forecast, do not fly.'],
      recapLine: 'Predict at home, test on the hill, and trust what you see there.' },

    { id: 'd3', title: 'Storms and gust fronts', minutes: 5,
      learn: 'Why a storm you can barely see can still reach you.',
      pages: [
        { title: 'Growth is the warning', scene: 'd3' },
        { title: 'Try it: the front arrives', widget: 'w_storm', body: `<p>Outflow is the cold air that spreads out from a storm along the ground. Set its speed and the distance to the storm.</p>`,
          predict: { q: 'A storm is 40 km away and its outflow moves at [[50 km/h|30 mph]]. How long do you have?', options: ['About 50 minutes', 'About 2 hours', 'About 10 minutes'], answer: 0, why: '[[40 ÷ 50 = 0.8 hours, or 48 minutes|25 ÷ 30 = 0.83 hours, or 50 minutes]]. That must cover landing and packing up.' } },
        { title: 'What a gust front is', body: `
<p>Cold air falls out of a storm, hits the ground and spreads like water from a burst dam. This is the outflow, and its leading edge is the gust front. It can travel far beyond the rain, sometimes about [[100 km|60 miles]] over open ground.</p>
<ul>
<li><b>Signs</b>: a line of dust, a shelf of low cloud, a sudden cool wind, a smell of rain.</li>
<li><b>No signs</b>: also possible. Check radar and stations towards the storm.</li>
</ul>` },
      ],
      quiz: [
        { q: 'A pilot says the storm is 40 km off, so it cannot affect the hill. What is missing?', options: ['Its lightning always strikes the highest hill', 'Its cold outflow can run far ahead of the rain', 'Its clouds always move towards high ground'], answer: 1,
          hint: 'What leaves the storm along the ground?', why: 'A gust front can cover that distance in under an hour, in clear sky.' },
        { q: 'You are flying and a cumulus nearby becomes taller than it is wide. What do you do?', options: ['Use its lift while it lasts', 'Climb above it', 'Go and land now'], answer: 2,
          hint: 'What will it be in half an hour if it keeps growing?', why: 'Fast vertical growth can become a storm. Lift under it strengthens too, so leaving gets harder with time.' },
      ],
      recap: ['A cloud that is taller than wide and still growing means land now.', 'Outflow runs far ahead of rain.', 'Check radar even under blue sky.'],
      recapLine: 'Land when the cloud grows tall. Do not wait for thunder.' },

    { id: 'd4', title: 'Reading a new site', minutes: 5,
      learn: 'How to check a site in the right order, from the landing to the launch.',
      pages: [
        { title: 'Look before you fly', scene: 'd4' },
        { title: 'Try it: wind by height', widget: 'w_gradient', body: `<p>Set the wind at 100 m and see what is left near the ground.</p>` },
      ],
      quiz: [
        { q: 'Why inspect the landing field before the launch?', options: ['It gives the better view of the whole hill', 'You must land, but you never have to launch', 'The wind there is stronger than at launch'], answer: 1,
          hint: 'Which of the two is optional?', why: 'Every launch commits you to a landing. If you cannot land safely, do not launch.' },
        { q: 'It is calm in the valley at noon, with cloud shadows racing across the hills. What do you conclude?', options: ['Strong wind aloft', 'A perfect calm day', 'No wind until evening'], answer: 0,
          hint: 'What moves the clouds?', why: 'Cloud shadows move at the speed of the wind up there. The valley is only sheltered.' },
      ],
      recap: ['Check the landing field first, then a backup field, the glide to them, and last the launch.', 'Valley wind and high wind are often different.'],
      recapLine: 'Start your plan at the landing field and work back to the launch.' },

    { id: 'd5', title: 'US rules and airspace', minutes: 6,
      learn: 'What federal rules ask of you, and which airspace needs permission.',
      pages: [
        { title: 'Part 103 in plain words', body: `
<p>In the US a paraglider counts as an ultralight vehicle under 14 CFR Part 103. No federal license is needed, but you must follow these rules:</p>
<ul>
<li>Create no hazard to people or property.</li>
<li>Fly between sunrise and sunset.</li>
<li>Never fly over towns or crowds.</li>
<li>Give way to all aircraft.</li>
<li>Always keep sight of the ground.</li>
</ul>
<p>The P2 rating is separate. Many sites require it.</p>` },
        { title: 'Airspace', figure: 'fig_airspace', body: `
<ul>
<li><b>Classes A, B, C and D</b>: you need permission from air traffic control first.</li>
<li><b>Class E that reaches the ground around an airport</b>: permission too.</li>
<li><b>Other class E, and class G</b>: no permission, but visibility and cloud rules apply.</li>
</ul>
<p>Check for temporary flight restrictions on the day. Read a current chart for the site.</p>` },
        { title: 'Try it: cloud and visibility', widget: 'w_clear', body: `<p>Choose the airspace and read how far you must be able to see, and how far to stay from cloud.</p>`,
          predict: { q: 'Why keep a distance from cloud when you can still see the ground?', options: ['Clouds are cold', 'It saves battery power', 'An aircraft may come out of it'], answer: 2, why: 'A pilot leaving cloud needs time to see you, and you need time to see them.' } },
      ],
      quiz: [
        { q: 'You want to land after sunset because the evening lift is smooth. What does the basic rule say?', options: ['Be down by sunset', 'It is fine below cloud', 'It is fine with a flashlight'], answer: 0,
          hint: 'Between which two times may you fly?', why: 'Part 103 allows flight from sunrise to sunset. A twilight allowance needs a proper anticollision light and uncontrolled airspace.' },
        { q: 'Your glide crosses class D airspace around a small airport. What do you need?', options: ['A P2 rating and a radio on board', 'Prior permission from air traffic control', 'Nothing, if you stay below 100 m'], answer: 1,
          hint: 'Which classes need permission first?', why: 'Classes A to D all need prior authorization, at any height inside them.' },
      ],
      recap: ['Daylight, no crowds, no hazard, yield to aircraft, ground in sight.', 'Permission first in A, B, C, D and airport class E.'],
      recapLine: 'You need no license, but you do need to know the rules and the chart.' },
  ],
  final: [
    { q: 'Steady 18 km/h, gusts to 22 km/h, 10° away from straight up the slope. Inside the P2 wind limits?', options: ['Yes', 'No, the steady wind is too strong', 'No, the gusts are too strong'], answer: 0, why: '[[18 is under 19, 22 is under 24|11 is under 12, 14 is under 15]] and 10° is under 25°. You are inside every limit, though only just.', covers: ['d1'] },
    { q: 'The site does not match the forecast. What does that mean?', options: ['The forecast is useless', 'You do not understand the day yet', 'Local wind is always better'], answer: 1, why: 'Something unexpected is happening, and it may still be developing.', covers: ['d2'] },
    { q: 'What travels far ahead of a thunderstorm along the ground?', options: ['Hail', 'An inversion', 'A gust front'], answer: 2, why: 'Cold outflow spreads out from the storm.', covers: ['d3'] },
    { q: 'What do you inspect first at a new site?', options: ['The landing field', 'The launch slope', 'The lift on the ridge'], answer: 0, why: 'You must be able to land before launching makes sense.', covers: ['d4'] },
    { q: 'Which airspace needs prior permission?', options: ['Class G', 'Class C', 'Class E well away from airports'], answer: 1, why: 'Classes A, B, C and D need authorization.', covers: ['d5'] },
    { q: 'Launch wind is 14 km/h and steady. Clouds to the west are taller than wide, and radar shows rain 45 km away. Your call?', options: ['Launch, the wind is inside every limit', 'Launch and stay low', 'Stay down'], answer: 2, why: 'The wind is inside the limits now, but growing cloud and nearby rain can send outflow before you land.', covers: ['d1', 'd3'] },
  ],
});
