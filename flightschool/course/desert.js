/* Paired with the advanced level "Across the desert". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'desert', short: 'Desert cross country', level: 'Across the desert',
  title: 'Cross country in the desert',
  blurb: 'Strong thermals without clouds, long glides, and what heat and height do to you and your wing.',
  lessons: [
    { id: 'x1', title: 'Thermals without clouds', minutes: 5,
      learn: 'How to find lift on a blue day, when there are thermals but no clouds.',
      pages: [
        { title: 'Thermals you cannot see', scene: 'x1' },
      ],
      quiz: [
        { q: 'There is a light west wind and a dark rock ridge below. Where do you search first when you are high above it?', options: ['Straight above it', 'A little to the east of it', 'A little to the west of it'], answer: 1,
          hint: 'Which way does the rising column lean?', why: 'The wind carries the column downwind as it climbs. The higher you are, the further it has drifted.' },
        { q: 'You are low, the vario beeps weakly, and you have a safe field. What about your height limit?', options: ['Keep it, even in lift', 'Drop it by half, since you are climbing', 'Ignore it until the beeps stop'], answer: 0,
          hint: 'When did you choose that height, and why?', why: 'Weak lift often ends. The limit protects the time you need for a proper approach.' },
      ],
      recap: ['Look for warm ground, for something that sets the air free, and for where the wind carries it.', 'Watch everything that moves.', 'Low down, the landing comes first.'],
      recapLine: 'With no cloud to follow, read the ground and the birds.' },

    { id: 'x2', title: 'Dust devils', minutes: 5,
      learn: 'What a dust devil tells you, and why you never meet one near the ground.',
      pages: [
        { title: 'Seen from above and from the ground', scene: 'x2' },
        { title: 'Try it: where are you?', widget: 'w_devil', body: `<p>Pick your situation and compare your first move.</p>` },
      ],
      quiz: [
        { q: 'You are at 150 m, setting up to land, and a dust devil crosses the field. What do you do?', options: ['Use its lift to climb away', 'Land quickly beside it', 'Move well clear and land elsewhere or later'], answer: 2,
          hint: 'What is the air like around the column, even where there is no dust?', why: 'The rough air reaches beyond the dust. Keep away, upwind if you can, and let it pass.' },
        { q: 'There is no dust in the air. Does that mean there are no dust devils?', options: ['No, they may be invisible', 'Yes, dust always shows them', 'Yes, if the wind is light'], answer: 0,
          hint: 'What does the column need in order to be seen?', why: 'Over rock, grass or crusted ground there is nothing to pick up. The spin is still there.' },
      ],
      recap: ['A dust devil far below you marks strong lift. One near you is a danger.', 'They can be invisible.', 'Never leave an open wing alone.'],
      recapLine: 'Use it from high above, and avoid it from the ground.' },

    { id: 'x3', title: 'How fast to glide', minutes: 5,
      learn: 'When to speed up between climbs and when to slow down.',
      pages: [
        { title: 'Leave bad air quickly', body: `
<ul>
<li><b>Sinking air</b>: speed up. You spend less time in it.</li>
<li><b>Headwind</b>: speed up. More of your airspeed becomes progress.</li>
<li><b>Tailwind</b>: slow down a little and let it carry you.</li>
<li><b>Rising air</b>: slow down and take the height.</li>
</ul>
<p>The right speed depends on your wing. In rough air, comfort and an open wing come before the perfect number.</p>` },
        { title: 'Try it: find the best speed', widget: 'w_stf', body: `<p>Set the sink and the wind, and see which bar position carries you furthest.</p>`,
          predict: { q: 'You glide in still air, then enter air that sinks at [[2 m/s|400 ft/min]]. Which bar position now carries you furthest?', options: ['No bar', 'About half bar', 'Light brake'], answer: 1, why: 'The extra sink of the bar is small beside the sinking air, and you leave it sooner.' } },
        { title: 'Reaching the goal', body: `
<p>Watch the point ahead that neither rises nor falls in your view. That is where you would touch down.</p>
<ul>
<li>If the goal drops below that point, you will arrive with height.</li>
<li>If it creeps up, you will land short.</li>
</ul>
<div class="callout mistake"><span class="ct">Common mistake</span>Gliding with deep brake to stretch it. You float longer but land shorter.</div>` },
      ],
      quiz: [
        { q: 'The vario shows heavy sink between two climbs. What is the usual reaction?', options: ['Pull brake to sink more slowly', 'Turn back to the last climb every time', 'Add some bar if the air allows it'], answer: 2,
          hint: 'How do you spend the least time in that air?', why: 'Slowing down keeps you in the sink for longer and costs more height overall.' },
        { q: 'The goal slowly rises in your view during the final glide. What does it mean?', options: ['You will fall short', 'You will arrive high', 'You are speeding up'], answer: 0,
          hint: 'Where does your path meet the ground, compared with the goal?', why: 'Your touchdown point lies in front of the goal. Find lift, or choose another field now.' },
      ],
      recap: ['Fast in sink and headwind.', 'Slow in lift and tailwind.', 'The point that stays still in your view is where you will land.'],
      recapLine: 'Fly fast through sinking air and slowly through rising air.' },

    { id: 'x4', title: 'Leaving the mountain', minutes: 5,
      learn: 'How to plan a long glide so that a bad stretch does not trap you.',
      pages: [
        { title: 'From field to field', scene: 'x4' },
        { title: 'Try it: enough to leave?', widget: 'w_leave', body: `<p>Set the distance, the average sink on the way and your height above the goal.</p>`,
          predict: { q: 'The lake is 8 km away and you are 970 m above it. The air sinks at 0.5 m/s on average. Do you arrive?', options: ['Yes, with 200 m to spare', 'Only just, at ground level', 'No, you land well short'], answer: 2, why: 'You sink about 1.5 m/s in all, which costs roughly 1,100 m over 8 km.' } },
        { title: 'Tell someone', body: `
<ul>
<li>Agree on a route, a finish time and who will look for you.</li>
<li>Carry a satellite messenger or tracker where phones fail.</li>
<li>Report as soon as you land.</li>
<li>Check airspace along the whole route, not only at launch.</li>
</ul>
<div class="callout mistake"><span class="ct">Common mistake</span>Choosing the field that is perfect but out of reach over the one that is good enough below you.</div>` },
      ],
      quiz: [
        { q: 'You have 300 m left, no lift, and a pleasant field [[3 km|2 miles]] ahead by the road. A plain flat field lies below. What do you do?', options: ['Glide for the road', 'Fly halfway and decide there', 'Set up for the field below'], answer: 2,
          hint: 'What glide ratio would [[3 km|2 miles]] need?', why: 'Ten to one with no pattern height is out of reach in real air. Halfway there, neither field may be left.' },
        { q: 'Why plan with a worse glide ratio than the brochure gives?', options: ['Air between thermals usually sinks', 'Brochures quote glide with full bar', 'Wings glide worse in the sun'], answer: 0,
          hint: 'If air rises in a thermal, what must the air around it do?', why: 'The published number is for still air. Between climbs you often fly through the sinking air around the thermals.' },
      ],
      recap: ['Always have a field in reach.', 'Expect sinking air when you plan a glide.', 'Make sure someone knows where you are.'],
      recapLine: 'Leave one safe field only when the next is in reach.' },

    { id: 'x5', title: 'Thin air and heat', minutes: 5,
      learn: 'Why everything happens faster up high, and how heat dulls your judgement.',
      pages: [
        { title: 'The same feel, more speed', body: `
<p>High or hot air is thinner. The wing must move through it faster to carry you, though the brakes and the wind on your face feel the same. That actual speed through the air is called true airspeed.</p>
<ul>
<li>You run faster and further to launch.</li>
<li>You arrive faster when you land.</li>
<li>Turns are wider.</li>
</ul>
<p>Heat thins the air further, so noon feels higher than morning.</p>` },
        { title: 'Try it: how much faster?', widget: 'w_thin', body: `<p>Set the height above the sea and the air temperature.</p>`,
          predict: { q: 'A wing flies at 38 km/h at sea level on a mild day. How fast is it at 2,200 m on a day of 30 °C?', options: ['About 45 km/h', 'About 38 km/h', 'About 55 km/h'], answer: 0, why: 'The air is about a quarter thinner, and speed grows with the square root of that.' } },
        { title: 'The pilot overheats too', body: `
<ul>
<li>Drink at least [[half a litre|a pint]] before launch and carry water you can reach in flight.</li>
<li>Fly early. Thermals in great heat become abrupt.</li>
<li>Dizzy, sick or confused: land now, find shade and drink.</li>
<li>Dress for the climb. High up it may be cold.</li>
</ul>
<div class="callout mistake"><span class="ct">Common mistake</span>Standing in the sun in full kit while you wait for a better moment to launch.</div>` },
      ],
      quiz: [
        { q: 'You launch at a high desert site for the first time, in light wind. What should you expect?', options: ['A shorter run, since hot air rises', 'A longer and faster run', 'The same run as at the coast'], answer: 1,
          hint: 'What must the wing do differently in thin air?', why: 'In thin air the wing must move faster before it lifts you. In light wind your legs must supply it.' },
        { q: 'After two hours you feel dizzy at 1,500 m above the ground. What now?', options: ['Drink and fly on', 'Climb to cooler air', 'Go and land'], answer: 2,
          hint: 'What do you need most during a landing?', why: 'Dizziness means your judgement is already worse, and the landing is still to come.' },
      ],
      recap: ['In thin air the wing flies faster, though it feels the same.', 'Heat makes the air thinner still.', 'If you feel dizzy, land.'],
      recapLine: 'Run harder, land faster, and drink before you are thirsty.' },
  ],
  final: [
    { q: 'What is a blue day?', options: ['A day without any thermals', 'A day with thermals but no clouds', 'A day with high, thin cloud'], answer: 1, why: 'The air is too dry for clouds to form, though it still rises.', covers: ['x1'] },
    { q: 'For whom is a dust devil useful?', options: ['A pilot far above it', 'A pilot about to launch', 'A pilot on final approach'], answer: 0, why: 'High up it marks a thermal. Near the ground it can throw the wing.', covers: ['x2'] },
    { q: 'In which air should you slow down?', options: ['In a strong headwind', 'In sinking air', 'In rising air'], answer: 2, why: 'Staying longer in lift gains height.', covers: ['x3'] },
    { q: 'When may you leave the reach of a safe field?', options: ['When the next one is in reach', 'When the vario is silent', 'When other pilots do'], answer: 0, why: 'That way you can land safely at any moment of the flight.', covers: ['x4'] },
    { q: 'What changes at a high, hot landing field?', options: ['The wing stalls at a higher brake position', 'You feel more lift in the flare', 'You touch down at a higher ground speed'], answer: 2, why: 'True airspeed is higher in thin air, and so is ground speed in the same wind.', covers: ['x5'] },
    { q: 'You are low over flat, hot ground. A dust devil turns 300 m upwind of the only good field. What is the best plan?', options: ['Fly into its lift to stay up', 'Stay clear while you can, watch its path, then land into the wind', 'Rush straight in, with the wind behind you'], answer: 1, why: 'Low entry risks a fold with no height. Waiting to see its path protects the approach.', covers: ['x1', 'x2'] },
  ],
});
