// Every sentence the controls of this world can show or speak, decided in worlds/pendulum/WORDS.md; what all worlds share is in engine/text.js, and show/words.js holds the show's own lines.
import { kind, cap } from './names.js';
import { SPEED } from '../model/physics.js';
import { num } from '../../../engine/ui/num.js';
import { SAY } from '../../../engine/text.js';
export { num };
export { cards } from '../../../engine/text.js';
const no = id => id === 'none' || id == null, moving = id => id === 'moving', name = id => kind(id).name;
/** "the gold magnet", and "an ochre magnet". */
export const the = id => `the ${name(id)} magnet`, a = id => `${/^[aeiou]/.test(name(id)) ? 'an' : 'a'} ${name(id)} magnet`;
const DIR = ['to the right', 'up and to the right', 'upwards', 'up and to the left', 'to the left', 'down and to the left', 'downwards', 'down and to the right'];
export const turnWords = t => DIR[((Math.round(t) % 8) + 8) % 8];
// Every time on the page is in seconds as watched at speed 1. The model counts in units of its own, 1.55 to the second.
const sec = t => (t / SPEED).toFixed(1);
export const secs = t => `${sec(t)} seconds`;
const did = id => no(id) ? 'did not stop at any magnet' : moving(id) ? 'was still moving when we stopped watching' : `stopped at ${the(id)}`;
const guessed = id => `Your guess was ${name(id)}.`;
export const SLIP = .12;   // the friction offered when a fall runs out of pattern: three equal magnets stay rich 100 to 1,000 times closer in there than at .2 (measured), others vary
export const LOW = .07;   // below this friction the map's shorter numbers get single grains wrong often enough to say so (referee, round 1)
// A place in figures that, typed back in, ends as the place itself does. `same(x, y)` tries it. Rounding can carry a place back over an edge
// or into another fold, so digits are added until it holds; all of them name the exact number.
export const placeText = (at, size, same) => {
  for (let d = Math.max(4, Math.ceil(-Math.log10(size)) + 2); d <= 15; d++) { const x = +at.x.toFixed(d), y = +at.y.toFixed(d); if (same(x, y)) return [x, y]; }
  return [at.x, at.y];
};
const minus = v => String(v).replace('-', '\u2212');
const count = g => (g < 20 ? Math.round(g) : +g.toPrecision(2)).toLocaleString('en-GB'), far = g => g < .95 ? 'less than one grain' : g < 1.5 ? 'one grain' : `about ${count(g)} grains`;
// The names of changes as the store keeps them, and as Undo and Redo say them.
const WHAT = { 'let go': 'the last start', 'almost the same': 'the tiny change', 'the edge': 'finding an edge', 'nudge size': 'the size of the change', 'nudge direction': 'the direction of the change', 'half the step': 'smaller time steps', 'start again': 'the restart', hold: 'holding the layout', 'let go of the held one': 'the comparison', swap: 'the swap',
  shown: 'the last \u201cShow me\u201d', friction: 'the friction', pull: 'the pull towards the middle', strength: 'the strength of all magnets', speed: 'the speed', zoom: 'the zoom', pan: 'moving the view', move: 'moving the view', fall: 'the zoom', adopt: 'keeping the demonstration', 'two alike': 'the shared colour', link: 'opening the link', restore: 'going back to a saved layout' };
export const what = w => !w ? w : Object.hasOwn(WHAT, w) ? WHAT[w] : w.replace(/^moved (.+)$/, 'moving the $1 magnet').replace(/^added (.+)$/, 'adding the $1 magnet').replace(/^removed (.+)$/, 'removing the $1 magnet').replace(/^(.+), strength$/, 'the strength of the $1 magnet').replace(/^(?!the )(.+) (push|pull)(es|s)$/, 'making the $1 magnet $2');
export const L = {
  ...SAY, undone: w => SAY.undone(what(w)), redone: w => SAY.redone(what(w)),
  unsettled: 'The weight was still moving when we stopped watching.',
  lowMap: 'With so little friction, the colour of a single grain may be wrong.', grey: 'In the speckled grey places, the weight was still moving when we stopped watching.', anyGrey: 'Speckled grey places, if there are any, were still moving when we stopped watching.',
  mixedPair: 'The settings changed while a weight was swinging. Let one go again to compare.',
  ended: id => `The weight ${did(id)}.`,
  did, lies: id => moving(id) ? 'The weight moved away and was still moving when we stopped watching.' : no(id) ? 'The weight moved away and did not stop at any magnet.' : `The weight moved away and stopped at ${the(id)}.`,
  guessAsked: id => `Your guess is ${the(id)}.`,
  guess: (said, got) => `${said === got ? 'You were right. ' : ''}${L.ended(got)}${said === got ? '' : ` ${guessed(said)}`}`,
  again: (was, got) => was == null || moving(got) ? L.ended(got) : was === got ? (no(got) ? 'Again, the weight did not stop at any magnet.' : `The weight stopped at ${the(got)} again.`) : no(got) ? L.ended(got) : `This time the weight stopped at ${the(got)}.`,
  // Two weights let go together. The distance in whole grains, and "less than one" only when it is.
  twin: g => `Two weights start together, ${far(g)} apart.`,
  /** Both of two weights have stopped, or are no longer watched: which one is where. The distance is left out where the whole would take a fourth line of 40 letters. */
  twinsEnd: (g, first, second) => {
    const did = id => no(id) ? 'did not stop at a magnet' : `stopped at ${the(id)}`, WATCH = 'still moving when we stopped watching.', d = `started ${far(g)} away`;
    if (moving(first) || moving(second)) return moving(first) && moving(second) ? `Both weights were ${WATCH}` : moving(second) ? `The first weight ${did(first)}. The second was ${WATCH}` : `The second weight ${did(second)}. The first was ${WATCH}`;
    if (no(first) && no(second)) return `The second weight ${d}. Neither weight stopped at a magnet.`;
    const end = first === second ? 'stopped at the same one.' : no(first) || no(second) ? `${did(second)}.` : `stopped at the ${name(second)} one.`, full = `The first weight ${did(first)}. The second ${d} and ${end}`; return full.length > 120 ? `The first weight ${did(first)}. The second ${end}` : full;
  },
  twinLook: 'Looking for a starting point nearby that ends differently.',
  twinNone: 'Every starting point we tried nearby ends in the same way. Try moving a magnet.', bothTook: (a, b) => ` The two weights took ${sec(a)} and ${secs(b)}.`,
  noDive: why => why === 'moving' ? 'Too many weights are still moving when we stop watching. Try more friction.' : why === 'one' ? 'Every place we tried ends in the same way, so we found no edge.' : 'We found no edge that still shows detail when magnified. Try less friction.', diving: 'Looking for a good place to zoom in.', plainer: 'From here on there is less detail.', slipperier: 'With less friction, you may be able to zoom in further.', slip: 'Use less friction', dive: 'Zoom in to the edge',
  clipOld: 'The settings have changed since this weight was let go. Let one go again to film it.',
  // The second offer beside a start, in words at any zoom; the number itself is in the row.
  over: g => g < .95 ? 'Again, slightly to one side' : g < 1.5 ? 'Again, one grain away' : g < 20 ? 'Again, a few grains away' : 'Again, further away',
  sized: (now, was, g) => now === was ? `Size of the change: ${far(g)}.` : `${now < was ? 'Smaller' : 'Bigger'}: ${far(g)}.`, sizeNow: v => `Size of the change: ${num(v)}.`,
  // How far a start was moved, in grains as they look at this zoom. Always the true size, small or not.
  moved: g => g < .95 ? 'The weight starts less than one grain away.' : g < 1.5 ? 'The weight starts about one grain away.' : g < 20 ? `The weight starts about ${count(g)} grains away.` : `The weight starts quite far away, about ${count(g)} grains.`,
  sending: moved => `${moved.slice(0, -1)}, at the closest place we found that ends differently.`,   // while it swings: a hunt in 24 directions, so never 'the closest place'
  instead: (got, was) => was == null || no(got) || moving(got) || moving(was) ? L.ended(got) : was === got ? L.again(was, got) : no(was) ? `This time the weight stopped at ${the(got)}.` : `The weight stopped at ${the(got)}, not the ${name(was)} one.`,
  noElsewhere: 'We found no starting point nearby that ends differently. Try another place.',
  mapComing: 'The map is being drawn.', mapGoing: 'The map is being cleared.', mapPaused: 'The map will change when you press Play.', onlyMine: 'Show my starts only', wholeMap: 'Show whole map', wholeMapShort: 'Show map',
  tooLate: 'The weight has already stopped.', edgeLook: 'Looking for a starting point nearby that ends differently.', stopLook: 'Stop looking',
  edgeNone: 'We found no edge within 0.5 of this starting point.', edgeMoving: 'This weight takes too long to stop, so we did not look for an edge.',
  edgeRead: (size, turn, at) => `There is an edge no more than ${num(size)} away, ${turnWords(turn)}.${at ? ` A point just past it is ${minus(at[0])}, ${minus(at[1])}.` : ''}`,
  lastDigit: 'These two starting points differ only in the last digit that the page can store. The edge lies between them.',   // always so: some edge lies between two places that end apart
  took: (got, t, before) => `${no(got) ? `The weight stopped after ${secs(t)}, but not at a magnet.` : `The weight stopped at ${the(got)} after ${secs(t)}.`}${before == null ? '' : ` The one before took ${secs(before)}.`}`, twinTook: t => ` The weight took ${secs(t)}.`,
  layout: name => `You are now using the layout ${name}. Press Undo to get yours back.`, stale: 'The settings have changed since these weights were let go. Try one now.',
  far: 'You can only start a weight on the sand.', paused: 'Paused.', pausedDrop: 'The weight will start when you press Play.', going: 'Playing.',
  full: 'You can have up to 12 magnets.', added: id => `You added ${a(id)}. Drag it wherever you like.`, removed: id => `You removed ${the(id)}.`, last: 'You need at least one magnet.',
  deep: 'The map cannot be magnified any further. You can still type a more exact starting point.', grainy: 'At this magnification, small errors in the calculation can show. Press Use smaller time steps and compare.',
  frictionless: 'Without friction, the weight does not come to rest.',

  held: 'This layout is held on the left. Your changes will show on the right.', heldPhone: 'This layout is held. Press Swap to switch between it and your changes.', heldEnd: 'The comparison is closed.',
  heldAlso: id => ` In the held layout, it ${did(id)}.`, both: (now, held) => `In the current layout, the weight ${did(now)}. In the held layout, it ${no(now) || moving(now) || no(held) || moving(held) ? did(held) : `stopped at the ${name(held)} one`}.`,
  map: { drops: 'Only your own starting points are shown now.', all: 'Each colour shows where a weight stops if it starts there.', none: 'The map is hidden.' }, time: 'Pale places stop sooner. Dark places take longer.', winner: 'The colour shows which magnet the weight stops at.',
  reset: 'Everything is back to the start. Press Undo to get your own layout back.',
  needDrop: 'Let a weight go first.', needPair: 'Let a weight go, then press Try a tiny change.',
  ring: (n64, size, counts) => `We let ${n64} weights go within ${num(size)} of the start. Where they stopped: ${counts.map(([id, c]) => `${no(id) ? 'at no magnet' : moving(id) ? 'still moving' : name(id)} ${c}`).join(', ')}.`,
  finer: r => r.average < 1.15 ? 'Even if the starting point is ten times more exact, the ending changes almost as often.' : `If the starting point is ten times more exact, the ending changes ${num(r.average, 2)} times less often on average (between ${num(r.least, 2)} and ${num(r.most, 2)}).`,
  noSlope: 'Too few endings changed to work out an average.', dropped: (k, all) => k ? `We did not count ${k} of the ${all} weights, because they were still moving when we stopped watching.` : '',
  parted: r => {
    const [a, b] = r.ends, at = r.parted === null ? '' : `The two weights separated after ${secs(r.parted)}`;
    if (r.parted === null) return a !== b ? 'The two weights had not separated by the time we stopped watching.' : `The two weights stayed together, ${no(a) ? 'but neither stopped at a magnet' : moving(a) ? 'and both were still moving when we stopped watching' : `and both stopped at ${the(a)}`}.`;
    if (a === b) return `${at}, ${no(a) ? 'but neither stopped at a magnet' : moving(a) ? 'and both were still moving when we stopped watching' : `but both stopped at ${the(a)}`}.${r.alike && r.rejoined != null ? ` The weights have been together again since ${secs(r.rejoined)}.` : ''}`;
    return `${at}. One ${did(a)} and the other ${no(a) || moving(a) || no(b) || moving(b) ? did(b) : `at the ${name(b)} one`}.`;
  },
  /** Everything there is, in words. magnets: [{id, q}]; swinging: how many; last: how the last weight ended, and lies: where it is now, if something moved it. */
  scene: ({ magnets, swinging, paused, last, woken, lies }) => {
    const one = magnets.length === 1, list = magnets.map(m => `${name(m.id)}${m.q < 0 ? ', which pushes' : ''}`).join(', ');
    const after = !woken ? '' : lies === null ? ' It is moving again.' : lies === last ? ' It was moved, and came back to the same place.' : moving(lies) ? ' It moved away and was still moving when we stopped watching.' : no(lies) ? ' It moved away and did not stop at any magnet.' : ` It moved away and stopped at ${the(lies)}.`;
    return `There ${one ? 'is 1 magnet' : `are ${magnets.length} magnets`}: ${list}. ${swinging ? `${swinging} ${swinging === 1 ? 'weight is' : 'weights are'} swinging${paused ? ', paused' : ''}.` : 'Nothing is moving.'}${last == null ? '' : ` The last weight ${did(last)}.${after}`}`;
  },
};
// The notes: one card at a time, on the same single row.
export const NOTES = [
  'A weight on a string swings over magnets that lie under the sand. The string pulls it towards the middle, friction slows it down, and each magnet pulls it or pushes it away.',
  r => `The pull towards the middle is ${num(r.k)} times the distance, and friction is ${num(r.g)} times the speed. The force of each magnet falls with the square of the distance, softened by ${num(Math.sqrt(r.h2))} so that it stays finite.`,
  'For the map, the page starts a weight at the centre of every grain and colours the grain by the magnet where it stops. The swinging weight uses the same rules and the same time steps.',
  r => `The movement is calculated in fixed time steps of ${num(r.step)} with the fourth-order Runge-Kutta method. The weight uses 64-bit numbers, and the map uses less exact ones.`,
  'Times are in seconds at normal speed. They count from letting go until one magnet has caught the weight for good, although it may rock a little longer. The time steps use a unit of their own, with 1.55 of them to a second.',
  'Each grain covers many possible starting points but shows the ending of only one. When you zoom in, more of them appear, down to a view 0.0001 wide.',
  'An edge has fewer folds the closer you look. With three equal magnets and friction 0.7, most edges are a single plain line in a view 0.0001 wide.',   // tests/ui/units.mjs counts them
  'This world is based on Magnets and Pendulum from James Gleick\u2019s CHAOS: The Software (Autodesk, 1991). You can play the original screen here, under Layouts.',
];
export const KEYS = [
  ['Space', 'pause'], ['.', 'one step'], ['P', 'try a tiny change'], ['N', 'start again a little to one side'], ['E', 'find an edge'], ['L', 'open More'], ['M', 'show or hide the map'], ['T', 'colour by time'], ['A', 'add a magnet'],
  ['H', 'hold to compare'], ['\\', 'swap'], ['S', 'save to list'], ['0', 'restart'], ['[ ]', 'smaller or larger change'], ['+ \u2212', 'zoom in or out'], ['F2', 'settings of a magnet'],
  ['Del', 'remove a magnet'], ['Ctrl or Cmd Z', 'undo'], ['Shift', 'larger steps'], ['Alt', 'smaller steps'], ['Esc', 'close'],
];
