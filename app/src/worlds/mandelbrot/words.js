// Every word a visitor can read in this world, in one place. The list with old and new wording: worlds/mandelbrot/WORDS.md. The rules: design/WORDS.md. (The names of the 1991 pictures are in model/presets91.js.)
const many = n => n.toLocaleString('en-GB'), NAMES = ['', 'thousand', 'million', 'billion', 'trillion', 'thousand trillion', 'million trillion', 'billion trillion'];
/** A large number in words, to two figures: 638,000,000 -> '640 million'. */
export function inWords(n) { if (!(n >= 1)) return '1'; const two = +n.toPrecision(2), k = Math.min(NAMES.length - 1, Math.floor(Math.log10(two) / 3 + 1e-9)), m = +(two / 1000 ** k).toPrecision(2); return (m >= 1000 ? many(m) : String(m)) + (k ? ' ' + NAMES[k] : ''); }

const touch = () => !!globalThis.matchMedia?.('(hover: none)').matches, click = () => touch() ? 'tap' : 'click', Click = () => touch() ? 'Tap' : 'Click', times = n => n === 1 ? '1 iteration' : `${many(n)} iterations`;
export const TITLE = 'The Mandelbrot Sets';
/** The opening. n: how many times smaller this shape is than the first. */
export const OPENING = {
  first: 'This black shape is the Mandelbrot set.', edge: 'However far you zoom in, its edge shows more detail.', again: n => `This is almost the same shape again, ${inWords(n)} times smaller.`,
  deeper: 'The edge of this small copy has endless detail too.', twice: 'Zooming in on the copy brings up another small copy.', last: n => `This small copy is ${inWords(n)} times smaller than the whole set.`, get turn() { return `Your turn. ${Click()} anywhere to zoom in near that place.`; } };
/** On the map. */
export const MAP = {
  get press() { return `${Click()} anywhere to zoom in near that place.`; }, landed: 'Here is another small copy of the whole shape.', working: 'Calculating the new picture, which can take several seconds.', black: 'There is only black here. Try a place nearer the edge.', noWay: 'No place to zoom in was found here. Try nearer the edge.', deepest: 'This is as far as you can zoom in here. Press Zoom out to go back.',
  tooDeep: 'You cannot zoom in that far here.', linkTooDeep: 'This link leads to a place that is too deep to show here.', number: 'Please type a number.', between: (a, b) => `Please type a number from ${a} to ${b}.`, upTo: b => `Please type a number up to ${b}.`,
  /** The count at the neck, shown in the picture for "Find pi". */
  counting: n => `Counting iterations: ${many(n)}`, pi: (n, e, product) => `This point is ${e} above the neck. Its values run away after ${times(n)}: ${many(n)} × ${e} = ${product}`, closer: (n, e, product) => `Ten times closer, the values run away after ${times(n)}: ${many(n)} × ${e} = ${product}` };
/** One Julia set, with a ball that follows the rule. */
export const JULIA = { get drop() { return `This is a Julia set. ${Click()} to drop a ball, and watch where the rule sends it.`; }, closest: 'This is as far as you can zoom into a Julia set here.', tooClose: 'You cannot zoom that far into a Julia set here.' };
/** Two Julia sets. slight: the two values of c are less than .05 apart. */
export const PAIR = { changing: slight => slight ? 'The number c is changed slightly for one of these two Julia sets.' : 'The number c is changed for one of these two Julia sets.', dust: 'One Julia set stays in one piece, and the other has broken up into dust.', balls: 'One ball stays near its set, and the other has flown away.', both: 'Both Julia sets stay in one piece.', neither: 'Both Julia sets have broken up into dust.', open: 'The count gives no clear answer for at least one of these two values of c.' };
/** Short answers to a button. */
export const TOLD = { noSound: 'The sound could not start in this browser.', noEdge: 'No edge was found near this point.', edge: 'The gold marker is now just across the edge from your point.', only1991: 'This picture needs the 1991 screen, which is not available here.', notKept: 'This could not be saved.', gone: 'This place is no longer in the list.', kept: 'Saved to the list. Press its picture to come back here.' };
/** The buttons at the foot. */
export const FOOT = { up: 'Zoom out', leave: 'Go back', almost: 'Two Julia sets', back: 'Stop comparing', pause: 'Pause', on: 'Play', sound: 'Sound', undo: 'Undo', more: 'More' };
/** The panel under More. */
export const PANEL = {
  pictures: 'Pictures from 1991', all: n => `Show all ${n}`, fewer: 'Show fewer', kinds: { mandelbrot: 'Mandelbrot', julia: 'Julia', 'cubic mandelbrot': 'Cubic Mandelbrot', 'cubic julia': 'Cubic Julia', rudy: 'Rudy' }, on1991: name => name + ' (opens on the 1991 screen)',
  place: 'This place', set: 'This Julia set', x: 'real part', y: 'imaginary part', w: 'width of the view', steps: 'iterations', auto: 'auto', /** why: 'most', a count from a link was reduced to the highest allowed; 'slow', the chip took too long over the full count. */
  closer: (n, steps, why) => `${n === null ? 'The picture is not magnified.' : `Magnified ${inWords(n)} times.`} ${why === 'most' ? `This picture uses ${times(steps)}, the most this page allows.` : why === 'slow' ? `This picture uses ${times(steps)}, because more would take too long on this device.` : `The page tries at most ${times(steps)} for each point.`} Where the picture is black, the values have not run away so far.`,
  rule: 'One value of c', cx: 'c, real part', cy: 'c, imaginary part', byHand: 'Choose c on the picture', get byHandHint() { return `Then ${click()} a place on the picture`; }, julia: 'Show its Julia set', edge: 'Find an edge', nudge: 'size of the change', twins: 'Compare two Julia sets', apart: d => `The two markers are ${d} apart. For comparison, the whole Mandelbrot set is about 2.5 wide.`,
  time: 'Speed', start: 'Restart', step: 'One step', speed: 'Speed', speeds: { .25: 'Quarter speed', .5: 'Half speed', 1: 'Normal speed', 2: 'Twice the normal speed' },
  yours: 'Save and share', undo: 'Undo', redo: 'Redo', link: 'Copy link', copied: 'Copied', notCopied: 'Copying failed', keep: 'Save to list', save: 'Save picture', saveLong: 'Save picture', backTo: 'Go back to this place' };
/** What becomes of 0 under z² + c. is: 'in', 'out' or 'open', as model/exact.js proves it; period: only where the values are known to settle. */
const IN = ' This c belongs to the Mandelbrot set.', OUT = ' This c is outside the Mandelbrot set.';
export const FATE = { note: ({ is, after, period, steps }) => is === 'in' ? (after ? (period === 1 ? `Starting from 0, the values reach one fixed value after ${times(after)}.` : `Starting from 0, the values reach an exact cycle of ${period} after ${times(after)}.`) : period ? (period === 1 ? 'Starting from 0, the values settle on one value.' : `Starting from 0, the values settle into a cycle of ${period}.`) : 'Starting from 0, the values never run away.') + IN : is === 'out' ? `Starting from 0, the values run away${steps ? ` after ${times(steps)}` : ''}.` + OUT : 'After 20,000 iterations it is still not clear whether this c belongs to the Mandelbrot set.',
  counting: n => `Starting from 0, the values have not run away after ${times(n)}.`, pi: (n, e, product) => `Starting from 0, the values run away after ${times(n)}. ${many(n)} × ${e} = ${product}. If c moves straight towards −0.75, this product approaches pi.` };
/** Without a graphics chip: the words all worlds share (worlds/shared/WORDS.md). */
export const CHIP = { missing: 'This browser cannot show these pictures, because it does not support WebGPU. Please try an up-to-date version of Chrome, Edge or Safari.', insecure: 'The pictures only work at a secure address. Please open this page again at an address that starts with https.', none: 'The browser could not use the graphics chip of this device. Restarting the browser may help.' };
export const OLD = { back: 'Esc or click: go back' };
