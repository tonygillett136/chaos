// Every sentence the show puts on screen, in one place. At most one at a time, twelve words or fewer.
// Each has an event it belongs to, and goes when that event is over (see show.js).
import { GRAIN } from '../../../engine/bed/grains.js';
export const OPENING = {
  where: 'Where will it stop?',
  again: 'Again. Almost.',
  map: 'Let go here, and this colour is where it stops.',
  meet: 'Three colours meet here.',
  side: 'One grain to the side.',
  turn: 'Your turn.',
  slip: 'Less friction. Finer pattern.',
};

// One line for the layout, one for the pair. tests/show/show.mjs checks what each claims.
export const DEMO = {
  four: ['A fourth hill.', 'Again. Almost.'],
  unequal: ['One hill pulls harder.', 'Almost the same place.'],
  two: ['Two hills, nearly even.', 'One grain along.'],
  pusher: ['The middle one pushes.', 'One grain away.'],
  slippery: ['Less friction. It takes its time.', 'The same path, for a while.'],
  six: ['Six hills now.', 'The next grain along.'],
  cluster: ['Three hills, close together.', 'Again, one grain over.'],
  row: ['Five in a row.', 'Nearly the same start.'],
  pushpull: ['Two pull. Two push.', 'One grain between them.'],
  thick: ['More friction. A calmer map.', 'Even here, there is an edge.'],
};

// When a fall is over.
export const FALL = { closer: (n, w) => `${n.toLocaleString('en-GB')} times closer.${w < GRAIN ? ` This whole view would fit across one grain of the map about ${(+(GRAIN / w).toPrecision(2)).toLocaleString('en-GB')} times.` : ''}` };

// For a screen reader: events only.
export const HEARD = {
  demo: 'The demonstration is playing. Your own sand is kept.',
  back: 'Your sand is back as you left it.',
  yours: 'The demonstration has stopped. This layout is yours now. Undo brings the last one back.',
  fell: n => `Stopped, ${n.toLocaleString('en-GB')} times closer.`,
  caught: n => `Settled on hill ${n}.`,
};

// Look closer: how the pairs were chosen, said plainly.
const n = v => v.toLocaleString('en-GB');
export const CHOSEN = {
  opening: 'These two starts were chosen, not found by luck. They are one grain apart, picked by a search because they stay together for a while and then part. Most neighbouring grains end on the same hill.',
  meet: 'The crossing is the exact middle of the ring. These two starts were chosen because the endings differ there.',
  split: 'These two starts were chosen. They are neighbouring grains, let go at the same moment, and were picked because they part and stop on different hills.',
  fall: 'This place was chosen. A search kept it because all three colours are still there at every tenfold step on the way in.',
  demo: (s, p) => `These two starts were chosen. We tried ${n(s.tried)} pairs of neighbouring grains in this layout; ${n(s.differ)} ended on different hills. This pair was kept because it stays together for ${p.part.toFixed(1)} seconds before it parts. The bobs after it are random starts, kept if they settle soon and on different hills.`,
};
