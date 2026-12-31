// Every sentence the show puts on screen, in one place, decided in worlds/pendulum/WORDS.md. At most one at a time.
// Each has an event it belongs to, and goes when that event is over (see show.js).
import { GRAIN } from '../../../engine/bed/grains.js';
import { click } from '../../../engine/text.js';
const cap = s => s[0].toUpperCase() + s.slice(1);
export const OPENING = {
  where: 'Which magnet will the weight stop at?',
  again: 'The weight starts again from almost the same place.',
  map: 'The colours form a map. Each one shows which magnet a weight stops at if it starts there.',
  meet: 'All three colours meet at this point.',
  side: 'This weight starts one grain of sand to the side.',
  get turn() { return `Your turn. ${cap(click())} anywhere to let a weight go.`; },
  slip: 'With less friction, the pattern becomes finer.',
};

// One line for the layout, one for the pair. tests/show/show.mjs checks what each claims.
export const DEMO = {
  four: ['There is a fourth magnet.', 'The weight starts again from almost the same place.'],
  unequal: ['One magnet pulls harder than the others.', 'This weight starts in almost the same place.'],
  two: ['There are two magnets, almost equally strong.', 'This weight starts one grain to the side.'],
  pusher: ['The magnet in the middle pushes the weight away.', 'This weight starts one grain to the side.'],
  slippery: ['With less friction, the weight swings for longer.', 'For a while, both weights follow almost the same path.'],
  six: ['There are six magnets.', 'This weight starts one grain to the side.'],
  cluster: ['Three magnets stand close together.', 'This weight starts one grain to the side.'],
  row: ['Five magnets stand in a row.', 'This weight starts in almost the same place.'],
  pushpull: ['Two of these magnets pull, and two push.', 'The two weights start one grain apart.'],
  thick: ['With more friction, the map is simpler.', 'Two weights that start on either side of an edge still end apart.'],
};

// When a fall is over.
export const FALL = { closer: (n, w) => `Magnified ${n.toLocaleString('en-GB')} times.${w < GRAIN ? ` This whole view would fit about ${(+(GRAIN / w).toPrecision(2)).toLocaleString('en-GB')} times across a single grain of the full map.` : ''}` };

// For a screen reader: events only.
export const HEARD = {
  demo: 'The demonstration is playing. Your own layout is saved.',
  back: 'Your own layout is back as you left it.',
  yours: 'The demonstration has stopped. You can change this layout now. Undo brings back the one before.',
  fell: n => `Stopped, magnified ${n.toLocaleString('en-GB')} times.`,
};

// More, under Notes: how the pairs were chosen, said plainly.
const n = v => v.toLocaleString('en-GB');
export const CHOSEN = {
  opening: 'We did not find these two starting points by luck. A search picked them, one grain apart, because the two weights stay together for a while and then separate. Most neighbouring grains lead to the same magnet.',
  meet: 'The colours meet at the exact middle of the ring of magnets. We chose these two starting points because they lead to different magnets.',
  split: 'We chose these two starting points. The points are neighbouring grains, and the weights are let go at the same moment but stop at different magnets.',
  fall: 'A search chose this place, because all three colours are still there each time the view is magnified another ten times.',
  demo: (s, p) => `We tried ${n(s.tried)} pairs of neighbouring grains in this layout, and ${n(s.differ)} of them led to different magnets. We kept this pair because the weights stay together for ${p.part.toFixed(1)} seconds before they separate. The weights that follow start at random places. We kept those that stop soon and at different magnets.`,
};
