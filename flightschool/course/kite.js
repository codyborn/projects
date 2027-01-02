/* Module 1, paired with the game level "Raise the wing". */
window.COURSE = window.COURSE || [];
window.COURSE.push({
  id: 'kite', short: 'Kit and ground', level: 'Raise the wing',
  title: 'Your kit and the ground',
  blurb: 'What each part does, how to check it, and how to raise and hold the wing before you ever fly it.',
  lessons: [
    { id: 'k1', title: 'The wing and its parts', minutes: 4,
      learn: 'The names an instructor will use, and which wing class suits a beginner.',
      pages: [
        { title: 'From fabric to pilot', scene: 'k1' },
        { title: 'Wing classes', body: `
<p>Certified wings are test flown and given a class from A to D.</p>
<ul>
<li><b>EN A</b>: the most forgiving. It tends to recover from problems without help.</li>
<li><b>EN B</b>: a wide class, from friendly to demanding.</li>
<li><b>EN C and D</b>: faster wings that need skilled, constant input.</li>
</ul>
<div class="callout mistake"><span class="ct">Common mistake</span>Buying a wing to grow into. A wing that is too advanced for you makes every mistake more dangerous.</div>` },
        { title: 'Weight range', body: `
<p>Each wing model comes in several sizes, and each size is certified for a range of total weight. That means you, your clothes, the harness, the reserve and the wing itself. You pick the size whose range includes your total.</p>
<p>Where your total falls inside that range also changes how the wing flies. The more weight a wing carries, the faster and firmer it flies. Take a size certified for 80 to 100 kg:</p>
<ul>
<li><b>At 98 kg, near the top of its range</b>: the wing is faster, firmer and quicker to react.</li>
<li><b>At 82 kg, near the bottom of its range</b>: the same wing is slower, softer and easier to collapse.</li>
</ul>
<div class="callout why"><span class="ct">Why this matters</span>The EN class was tested only inside this range. If you are too heavy or too light for an EN A wing, it may not be as forgiving as its class says.</div>` },
      ],
      quiz: [
        { q: 'You pull both brake handles down. Which part of the wing moves first?', options: ['The leading edge', 'The trailing edge', 'The A risers'], answer: 1,
          hint: 'Which edge do the brake lines attach to?', why: 'Brake lines run to the trailing edge and pull it down.' },
        { q: 'A friend offers a cheap EN C wing and says you will grow into it. What is the flaw?', options: ['EN C wings are too fast to land on foot in light wind', 'EN C wings only work for pilots above average weight', 'It expects skilled input when you are the least skilled'], answer: 2,
          hint: 'What does the class say about recovering from a problem?', why: 'Higher classes need the pilot to prevent and correct problems that an EN A wing often fixes alone.' },
      ],
      recap: ['Air enters the leading edge, and the brakes pull the trailing edge.', 'EN A is the class for training.', 'Your total weight must sit inside the certified range of your wing size.'],
      recapLine: 'Fly the most forgiving wing, in the size that fits your total weight.' },

    { id: 'k2', title: 'The preflight check', minutes: 5,
      learn: 'What to check before every flight, and what can happen if you miss a step.',
      pages: [
        { title: 'What to check, and why', scene: 'k2' },
      ],
      spot: 'k2spot',
      quiz: [
        { q: 'You are closing your leg straps when a friend asks about the wind. What next?', options: ['Restart the whole check', 'Carry on from the chest strap', 'Launch, since the straps were the last item'], answer: 0,
          hint: 'How sure can you be of the step you were in the middle of?', why: 'After an interruption it is easy to skip the step you were on, so start again from the beginning.' },
        { q: 'When should the helmet go on?', options: ['Just before the launch run', 'Before you clip in to the wing', 'Once you are in the air and settled'], answer: 1,
          hint: 'Can an inflated wing pull you over before you launch?', why: 'Wind can fill the wing and drag you as soon as you are attached to it.' },
        { q: 'Which missed step can drop a pilot out of the harness just after launch?', options: ['Speed bar not attached', 'Leg straps open', 'One line slightly slack'], answer: 1,
          hint: 'What holds you in once your feet leave the ground?', why: 'With open leg straps, only your arms and chest hold you in once your feet leave the ground.' },
      ],
      recap: ['Use one fixed order for every check.', 'After an interruption, start again.', 'Helmet on before you clip in.'],
      recapLine: 'Do the whole check every time, and never trust your memory of it.' },

    { id: 'k3', title: 'Raising the wing', minutes: 5,
      learn: 'When to raise the wing facing forward (a forward inflation), and when to turn and face it (a reverse inflation).',
      pages: [
        { title: 'Four steps to raise it', scene: 'k3' },
        { title: 'Try it: pick the method', widget: 'w_inflate', body: `<p>Change the wind and see which method fits and what to watch for.</p>` },
      ],
      quiz: [
        { q: 'The wind is a steady 17 km/h. Why is a reverse inflation the better choice?', options: ['You see the wing rise and can stop it early', 'It needs less wind than a forward inflation', 'It removes the need for a preflight check'], answer: 0,
          hint: 'What can you see when you face the wing?', why: 'Facing the wing lets you spot tangles, control its speed and step towards it if it pulls.' },
        { q: 'The wing rises halfway, then drops back behind you. What is the likely cause?', options: ['You released the A risers late', 'You looked up too soon', 'You pulled the brakes too early'], answer: 2,
          hint: 'What does brake do to a wing that is still climbing?', why: 'Brake adds drag at the trailing edge and stops the wing before it reaches overhead.' },
      ],
      recap: ['Face forward in light wind. Turn and face the wing when the wind is strong enough to lift it.', 'Pull steadily, let go of the A risers, dab the brakes, then look up.'],
      recapLine: 'Raise it smoothly, stop it overhead, and look before you go.' },

    { id: 'k4', title: 'Keeping it overhead', minutes: 5,
      learn: 'How to read which way the wing is falling and make the right small correction.',
      pages: [
        { title: 'Move under it', scene: 'k4' },
      ],
      quiz: [
        { q: 'A gust fills the wing and starts dragging you. Which move takes its power away?', options: ['Dig your heels in and lean back until the gust has passed', 'Let go of both brake handles so it can settle', 'Stall it with brakes or rear risers and move towards it'], answer: 2,
          hint: 'What happens to the load on the lines if you move towards the wing?', why: 'The wing pulls only while it is loaded and flying. Stalling it and moving towards it stops the pull.' },
        { q: 'The wing leans right and a pilot runs left to haul it back. What happens?', options: ['It falls faster to the right', 'It slowly returns overhead', 'It surges forward in front'], answer: 0,
          hint: 'Is the pilot moving under the wing or away from it?', why: 'Moving away tilts the wing further. The pilot should step right, under the low side.' },
        { q: 'The wing starts falling to your left. Where do you step?', options: ['Right, to pull it back up', 'Left, to get under it', 'Backwards, to add pressure'], answer: 1,
          hint: 'Where must you stand for the wing to be straight above you?', why: 'Stepping under the low side puts the load back beneath the wing. Stepping away pulls it down faster.' },
      ],
      recap: ['Step under the low side.', 'If the wing runs ahead, brake briefly. If it drops behind you, put your hands up.', 'Know how to stop the wing from pulling before you raise it.'],
      recapLine: 'Balance the wing with your feet first, then make small corrections with your hands.' },

    { id: 'k5', title: 'Looking after the wing', minutes: 4,
      learn: 'What wears a wing out, and when it needs a professional check.',
      pages: [
        { title: 'What does the damage', body: `
<ul>
<li><b>Sunlight</b>: ultraviolet light weakens fabric. Pack the wing when you are not using it.</li>
<li><b>Damp</b>: never store it wet. Dry it in the shade.</li>
<li><b>Salt water</b>: rinse with fresh water.</li>
<li><b>Abrasion</b>: do not drag it, step on it or let the leading edge slam into the ground.</li>
<li><b>Heat</b>: a closed car in summer can harm it.</li>
</ul>` },
        { title: 'Checks you cannot do yourself', body: `
<p>Lines shrink and stretch by [[millimetres|fractions of an inch]], which changes how the wing flies long before it looks worn.</p>
<ul>
<li><b>Wing</b>: follow the maker's service schedule. One school wing manual asks for a trim check, which measures every line against its correct length, within 50 hours, then a first service after 24 months or 100 hours, whichever comes first.</li>
<li><b>Reserve</b>: have it repacked on the schedule in its manual.</li>
</ul>
<div class="callout why"><span class="ct">Why this matters</span>When line lengths have drifted, the wing is out of trim. Even a small change can make it slow to recover from a stall.</div>` },
      ],
      quiz: [
        { q: 'A used wing looks perfect but has no service record. What could still be wrong?', options: ['Nothing, since damage is always visible', 'Line lengths may have drifted', 'Its class may have changed to EN B'], answer: 1,
          hint: 'Which changes are measured in [[millimetres|fractions of an inch]]?', why: 'Lines change length with use. Only a trim check measures it.' },
        { q: 'You land in wet grass at dusk. What do you do with the wing?', options: ['Pack it tight so the damp cannot spread', 'Leave it in strong sun all next day', 'Take it home and dry it in the shade'], answer: 2,
          hint: 'Two things harm the fabric here. Which choice avoids both?', why: 'Damp storage and long sun exposure both weaken fabric. Shade drying avoids both.' },
      ],
      recap: ['Sun, damp, salt, grit and heat all age a wing.', 'You cannot see a change in line length. It has to be measured.'],
      recapLine: 'Store it dry and dark, and have it measured on schedule.' },
  ],
  final: [
    { q: 'Which edge must be open and clean for the wing to inflate?', options: ['Leading edge', 'Trailing edge', 'Wingtip'], answer: 0, why: 'Air enters through openings along the leading edge.', covers: ['k1'] },
    { q: 'What makes a preflight check reliable?', options: ['Doing it quickly, before you lose focus', 'Having a friend watch while you do it', 'The same order each time, restarted if interrupted'], answer: 2, why: 'A fixed order exposes a missing step, and a restart covers interruptions.', covers: ['k2'] },
    { q: 'The air is almost still. Which inflation fits?', options: ['Reverse', 'Forward', 'Neither can work'], answer: 1, why: 'In nil wind you must create the airflow by moving forward.', covers: ['k3'] },
    { q: 'The wing surges ahead of you while kiting. First response?', options: ['Brief brake on both sides', 'Hands fully up and wait', 'Step backwards under it'], answer: 0, why: 'Brake slows the wing and lets you catch up beneath it.', covers: ['k4'] },
    { q: 'How should a wing be stored?', options: ['Loose in the sun', 'Dry, dark and cool', 'Compressed while damp'], answer: 1, why: 'Ultraviolet light, damp and heat all weaken it.', covers: ['k5'] },
    { q: 'During your check in 18 km/h wind, a gust lifts the wing before your straps are closed. What went wrong first?', options: ['The wing was too large for this much wind that day', 'You should have used a forward inflation from the start', 'You were attached to an unsecured wing before the check was done'], answer: 2, why: 'Keep the wing bunched or held down, and be strapped in before it can inflate.', covers: ['k2', 'k4'] },
  ],
});
