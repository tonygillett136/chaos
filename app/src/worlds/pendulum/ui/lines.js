// Every sentence the controls can show or speak. Short and plain; no praise, no exclamation marks. (show/words.js holds the show's own lines.)
import { kind, cap } from './names.js';
import { SPEED } from '../model/physics.js';
import { num } from '../../../engine/ui/num.js';
import { SAY } from '../../../engine/ui/say.js';
export { num };
export { cards } from '../../../engine/ui/say.js';
const n = id => id === 'none' || id == null ? 'none' : id === 'moving' ? 'moving' : kind(id).name;
const DIR = ['to the right', 'up and to the right', 'upwards', 'up and to the left', 'to the left', 'down and to the left', 'downwards', 'down and to the right'];
export const turnWords = t => DIR[((Math.round(t) % 8) + 8) % 8];
// Every time on the page is in seconds as watched at speed 1. The model counts in units of its own, 1.55 to the second.
export const secs = t => `${(t / SPEED).toFixed(1)} s`;
const did = id => n(id) === 'none' ? 'stopped on no hill' : n(id) === 'moving' ? 'was still moving when we stopped watching' : `ended on ${n(id)}`;
export const SLIP = .12;   // the friction offered when a fall runs out of pattern: three equal magnets stay rich 100 to 1,000 times closer in there than at .2 (measured), others vary
export const LOW = .07;   // below this friction the map's shorter numbers get single grains wrong often enough to say so (referee, round 1)
// A place in figures that, typed back in, ends as the place itself does. `same(x, y)` tries it. Rounding can carry a place back over an edge
// or into another fold, so digits are added until it holds; all of them name the exact number.
export const placeText = (at, size, same) => {
  for (let d = Math.max(4, Math.ceil(-Math.log10(size)) + 2); d <= 15; d++) { const x = +at.x.toFixed(d), y = +at.y.toFixed(d); if (same(x, y)) return [x, y]; }
  return [at.x, at.y];
};
const minus = v => String(v).replace('-', '\u2212');
export const L = {
  ...SAY,
  unsettled: 'Still moving when we stopped watching.',
  lowMap: 'With this little friction, the map can only guess at single grains.', grey: 'Speckled grey: still moving when we stopped.', anyGrey: 'Any speckled grey was still moving when we stopped.',
  mixedPair: 'The rules changed while one was swinging. Let one go again to compare.',
  ended: id => n(id) === 'none' ? 'It stopped on no hill.' : n(id) === 'moving' ? L.unsettled : `${cap(n(id))}.`,
  did, place: id => n(id) === 'none' ? 'no hill' : n(id), lies: id => n(id) === 'moving' ? 'Moved off, and still moving when we stopped watching.' : `Moved off. It now lies on ${n(id) === 'none' ? 'no hill' : n(id)}.`,
  guessAsked: id => `You said ${n(id)}.`,
  guess: (said, got) => n(got) === 'none' ? `It stopped on no hill. You said ${n(said)}.` : n(got) === 'moving' ? `${L.unsettled} You said ${n(said)}.`
    : said === got ? `${cap(n(got))}, as you said.` : `${cap(n(got))}. You said ${n(said)}.`,
  again: (was, got) => was == null ? L.ended(got) : n(got) === 'moving' ? L.unsettled : was === got ? (n(got) === 'none' ? 'No hill again.' : `${cap(n(got))} again.`) : (n(got) === 'none' ? L.ended(got) : `${cap(n(got))} this time.`),
  // Two weights let go together. The distance in whole grains, and 'a hair' only when it is under one.
  apart: g => g < .95 ? 'A hair to one side' : g < 1.5 ? 'One grain to one side' : `About ${g < 20 ? Math.round(g) : (+g.toPrecision(2)).toLocaleString('en-GB')} grains to one side`,
  twin: g => `Two this time, ${L.apart(g).toLowerCase().replace('to one side', 'apart')}.`, twinLook: 'Looking for a place close by that ends differently.',
  twinNone: 'Every place we tried ends the same way. Try moving a magnet.', bothTook: (a, b) => ` They took ${secs(a)} and ${secs(b)}.`,
  noDive: why => why === 'moving' ? 'Too much is still moving when we stop watching. Try more friction.' : why === 'one' ? 'Everything we tried ends the same way, so we found no edge.' : 'We found no edge that stays busy close up. Try less friction.', diving: 'Looking for a good place to fall in.', fallStop: 'Stopped here.', plainer: 'Closer in, fewer stripes.', slipperier: 'A slipperier table may go deeper.', slip: 'Try it slippery',
  clipOld: 'The rules have changed since this was let go. Let one go now to film it.',
  // The second offer beside a start, in words at any zoom; the number itself is in the row.
  over: g => g < .95 ? 'A hair over' : g < 1.5 ? 'One grain over' : g < 20 ? 'A few grains over' : 'A fair way over',
  // How far a start was moved, in grains as they look at this zoom. Always the true size, small or not.
  moved: grains => grains < .95 ? 'Moved by less than a grain.' : grains < 1.5 ? 'Moved by about one grain.' : grains < 20 ? `Moved by about ${Math.round(grains)} grains.` : `Moved a fair way, about ${(+grains.toPrecision(2)).toLocaleString('en-GB')} grains.`,
  sending: moved => `${moved.slice(0, -1)}, to the nearest we found.`,   // while it swings: a hunt in 24 directions, so never 'the nearest'
  instead: (got, was) => was == null ? L.ended(got) : was === got ? L.again(was, got) : typeof got === 'string' || n(was) === 'moving' ? L.ended(got) : n(was) === 'none' ? `${cap(n(got))} this time.` : `${cap(n(got))}, not ${n(was)}.`,
  noElsewhere: 'We found nowhere near here that ends differently. Try another spot.',
  mapComing: 'The map is on its way.', mapGoing: 'The map is clearing.', mapPaused: 'Paused. The map will change when you go on.',
  tooLate: 'It has already stopped.', edgeLook: 'Looking for a near place that ends differently.',
  edgeNone: 'We found no edge within 0.5 of here.', edgeMoving: 'This one takes too long to settle, so we did not look.', edgeStop: 'Stopped looking.',
  edgeRead: (size, turn, at) => `Edge: at most ${num(size)}, ${turnWords(turn)}.${at ? ` Just past it: ${minus(at[0])}, ${minus(at[1])}.` : ''}`,
  lastDigit: 'That is the last digit our numbers have. The edge lies closer still.',   // always so: some edge lies between two places that end apart
  took: (got, t, before) => `${typeof got === 'string' ? 'No hill' : cap(n(got))}, after ${secs(t)}.${before == null ? '' : ` The one before took ${secs(before)}.`}`, twinTook: t => ` It took ${secs(t)}.`,
  layout: name => `${name}. Undo brings yours back.`, stale: 'The rules have changed since these were let go. Try one now.',
  far: 'The sand ends there.', paused: 'Paused.', pausedDrop: 'Paused. It will go when you say so.', going: 'Going.',
  full: 'Twelve magnets is the most.', added: id => `A new magnet, ${n(id)}. Drag it anywhere.`, removed: id => `${cap(n(id))} is gone.`, last: 'One magnet has to stay.',
  deep: 'The map stops here. A weight can still be placed finer.', grainy: 'At this scale the step size matters. Halve it and compare.',
  frictionless: 'Nothing stops it now.',

  held: 'Held. What you change now shows beside it.', heldPhone: 'Held. Swap to see one, then the other.', heldEnd: 'Let the held one go.', heldAlso: id => `Held: ${n(id)}.`,
  map: { drops: 'Only the places let go.', all: 'The whole map.', none: 'Bare sand.' }, time: 'Pale is quick. Dark is slow.', winner: 'Colour shows where it stops.',
  reset: 'Back to the start. Undo brings yours back.',
  needDrop: 'Let one go first.', needPair: 'Let one go, then almost the same.',
  ring: (n64, size, counts) => `${n64} let go within ${num(size)}: ${counts.map(([id, c]) => `${c} ${n(id) === 'none' ? 'on no hill' : n(id) === 'moving' ? 'still moving when we stopped' : n(id)}`).join(', ')}.`,
  finer: r => r.average < 1.15 ? 'Ten times finer aim: hardly any fewer changes, on average.' : `Ten times finer aim: ${num(r.average, 2)} times fewer changes, on average (${num(r.least, 2)} to ${num(r.most, 2)}).`,
  noSlope: 'Too few endings changed to give an average.', dropped: (k, all) => k ? `${k} of ${all} tries were still moving when we stopped, and are not counted.` : '',
  parted: r => {
    const [a, b] = r.ends, both = `both ${did(a).replace(/^was/, 'were')}`;
    if (r.parted === null) return a === b ? `They never parted: ${both}.` : `They had not parted. One ${did(a)}, the other ${did(b)}.`;
    if (r.alike) return `Parted at ${secs(r.parted)}, then ended alike, on ${L.place(a)}${r.rejoined === null ? '' : `, together from ${secs(r.rejoined)}`}.`;
    return `Parted at ${secs(r.parted)}. ${a === b ? `${cap(both)}.` : `One ${did(a)}, the other ${did(b).replace(/^ended /, '')}.`}`;
  },
};
// The notes: one card at a time, on the same single row.
export const NOTES = [
  'A weight on a string swings over magnets under sand. The string pulls it to the middle, friction slows it, each magnet pulls or pushes.',
  r => `Pull ${num(r.k)} times distance, friction ${num(r.g)} times speed, and each magnet falling off as the square of distance, softened by ${num(Math.sqrt(r.h2))}.`,
  'Each grain was let go from its own centre and coloured by where it stopped. The weight and the map use the same rules and the same steps.',
  r => `Motion is worked out in fixed steps of ${num(r.step)}, by the fourth-order Runge-Kutta method, in 64-bit numbers. The map uses shorter numbers.`,
  'A time is counted from letting go until one hill has the weight for good, in seconds at speed 1. It may rock a little longer. Steps are in the swing\u2019s own units, 1.55 to the second.',
  'Seen from far off, one grain covers many endings and shows only its own. Come closer and more appear, down to a width of 0.0001.',
  'Come closer and an edge has fewer folds. With three equal magnets at friction 0.7, most edges are one plain line in a view 0.0001 wide.',   // tests/ui/units.mjs counts them
  'This began as Magnets and Pendulum in James Gleick\u2019s CHAOS: The Software, Autodesk, 1991. Its screen can be played here, under Layouts.',
];
export const KEYS = [
  ['Space', 'pause'], ['.', 'one step'], ['P', 'almost the same'], ['N', 'one grain over, or the nudge set'], ['E', 'find the edge'], ['L', 'look closer'], ['M', 'the map'], ['T', 'colour by time'], ['A', 'add a magnet'],
  ['H', 'hold'], ['\\', 'swap'], ['S', 'stamp'], ['0', 'start again'], ['[ ]', 'smaller or larger nudge'], ['+ \u2212', 'closer or farther'], ['F2', 'a magnet\u2019s own row'],
  ['Del', 'remove a magnet'], ['Ctrl or Cmd Z', 'undo'], ['Shift', 'ten times'], ['Alt', 'a tenth'], ['Esc', 'leave'],
];
