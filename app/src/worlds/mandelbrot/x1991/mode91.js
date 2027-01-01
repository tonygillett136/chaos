// 1991 mode of the Mandelbrot sets: the original screen, playable, with plain controls outside the picture.
//
// The picture and its behaviour follow "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and
// John Walker, released by them under the GNU GPL version 3 (github.com/rudyrucker/chaos); this is used under the same licence.
// Source file followed: Mandelbrot_Julia_Rudy/KEYBOARD.C (what each key does). The page around it is new.
//
// old1991({ root, onClose }) -> { open(what), close(), dispose(), engine }.  what: nothing; a picture { type, fill, slice, x, y, w, steps, u, v, a, b };
// the number of a built-in picture from 1 to 21; or the name of a file, such as MROSE.
import { createShell91 } from '../../attractors/x1991/shell91.js';
import { Mandel91, W, H, MINX, PALETTE, PRESETS, FILES, TYPES, FILLS, SLICES } from './mandel91.js';
import { FAULTS } from './faults91.js';

const NAMES = { mandelbrot: 'Mandelbrot', julia: 'Julia', 'cubic mandelbrot': 'Cubic Mandelbrot', 'cubic julia': 'Cubic Julia', rudy: 'Rudy' }, INSIDE = { blank: 'Blank', bullseyes: 'Bullseyes', feathers: 'Feathers' };
const spec = {
  title: 'Mandelbrot and Julia sets, 1991', label: 'The 1991 screen. Move the square with the arrow keys and press Enter to zoom in. Press Tab to leave.', size: [W, H], crop: MINX, palette: () => PALETTE, colours: { program: 'mandelbrot', delay: 128, every: (g, delay) => 8 * (delay + 1) }, counted: 'all', smooth: () => true,
  start(what) {
    const g = new Mandel91(); if (typeof what === 'string') g.loadFile(what); else if (what >= 1 && what <= PRESETS.length) g.go(what - 1);
    else if (what && TYPES.includes(what.type)) g.show({ fill: 'blank', slice: 'UV', x: 0, y: 0, w: 5.6, steps: 50, u: 0, v: 0, a: 0, b: 0, ...what }); return g;
  },
  // Seconds a dot took: so much for the dot, and so much for each step of its sum. Fitted to two timed drawings of the running program.
  pace: g => g.stopped ? 1 : g.cubic ? 0.00015 + 0.0000142 * g.work : 0.000022 + 0.0000018 * g.work,
  state: g => `${g.stopped ? 'Paused. ' : ''}${g.done ? 'The picture is finished.' : g.pass === 8 ? 'First pass: one dot in 64.' : g.pass === 4 ? 'Second pass: one dot in 16.' : g.pass === 2 ? 'Third pass: one dot in 4.' : 'Last pass: the rest of the dots.'} At most ${g.iterations} steps a dot.`,
  lists: [{ label: 'Picture', options: [['Choose a picture', ''], ...PRESETS.map((p, i) => [p.name, i])], value: g => g.preset < 0 ? '' : g.preset, choose: (g, v) => { if (v !== '') g.go(+v); } },
    { label: 'File', options: [['Choose a 1991 file', ''], ...FILES.map(f => [f.name, f.name])], value: g => g.loaded || '', choose: (g, v) => { if (v) g.loadFile(v); } },
    { label: 'Kind', options: TYPES.map(t => [NAMES[t], t]), value: g => g.type, choose: (g, v) => { if (v === 'cubic julia' && !g.cubic) g.setType('cubic mandelbrot'); if (v === 'julia' && g.cubic) g.setType('mandelbrot'); g.setType(v === 'cubic julia' ? 'julia' : v); } },
    { label: 'Inside', options: FILLS.map(f => [INSIDE[f], f]), value: g => g.fill, choose: (g, v) => g.setFill(v) },
    { label: 'Slice', options: SLICES.map(s => [s, s]), value: g => g.slice, choose: (g, v) => g.setSlice(v) }],
  buttons: [['Zoom in', (g, press) => { if (g.pick) press('x'); press('Insert'); }], ['Zoom out', (g, press) => { if (g.pick) press('x'); press('Delete'); }], ['Change cursor', (g, press) => press('x')], ['Whole view', (g, press) => press('Alt+C')]],
  keyOf(e) {
    if (e.altKey) return e.code === 'KeyI' ? ['i'] : e.code === 'KeyC' ? ['Alt+C'] : null;
    if (e.key.startsWith('Arrow') || e.key === 'Insert' || e.key === 'Delete') return [e.key];
    if (e.key === 'Enter') return [e.shiftKey ? 'Delete' : 'Insert']; if (e.key === 'Backspace') return ['Delete']; if (e.key === '+' || e.key === '=') return ['+']; if (e.key === '-') return ['-'];
    const k = e.key.length === 1 ? e.key.toLowerCase() : ''; if (k === 'i') return [e.shiftKey ? 'more' : 'fewer']; return k && 'mjernfsluvabxcdw'.includes(k) ? [e.shiftKey && 'luvabw'.includes(k) ? k.toUpperCase() : k] : null;
  },
  click: (g, x, y, right) => g.click(x, y, right),
  keys: [['Click', 'Zoom in at that place. A right click zooms out. On a touch screen, use the Zoom out button', 'Tap'], ['Arrow keys', 'Move the square. Enter zooms in there, and Shift Enter zooms out', [['\u2190', 'ArrowLeft'], ['\u2192', 'ArrowRight'], ['\u2191', 'ArrowUp'], ['\u2193', 'ArrowDown'], ['Enter', 'Insert'], ['Shift Enter', 'Delete']]], ['X', 'Change the square to one with a diamond in it. A click then draws the Julia set of that point', [['X', 'x']]], ['+ and \u2212', 'Next and last built-in picture', [['+', '+'], ['\u2212', '-']]],
    ['M, J, E, R', 'Mandelbrot, Julia, Cubic Mandelbrot and Rudy', [['M', 'm'], ['J', 'j'], ['E', 'e'], ['R', 'r']]], ['N, F, S', 'Next colouring of the inside, for Mandelbrot, for Cubic Mandelbrot and for Rudy', [['N', 'n'], ['F', 'f'], ['S', 's']]], ['L', 'Last slice, or the next one with Shift', [['L', 'l'], ['Shift L', 'L']]], ['U, V, A, B', 'Make that number a little smaller, or larger with Shift', [...'uvab'].flatMap(k => [[k.toUpperCase(), k], ['Shift ' + k.toUpperCase(), k.toUpperCase()]])],
    ['I', 'Use fewer steps for each dot. With Shift, use more. Dots already drawn stay as they are', [['I', 'fewer'], ['Shift I', 'more']]], ['W', 'Make the bands of colour wider. With Shift, make them narrower', [['W', 'w'], ['Shift W', 'W']]], ['C', 'Everything back to the numbers at the start', [['C', 'c']]],
    ['D', 'Cubic Mandelbrot: from the next picture on, centre the view on the point given by the two numbers that vary across the picture. Press again to switch this off', [['D', 'd']]],
    ['Alt I', 'Show the place of the cursor, then the settings, then nothing', [['Alt I', 'i']]], ['Alt C', 'Whole view', [['Alt C', 'Alt+C']]], ['Small pictures', 'Click one to go back to it'], ['Space', 'Stop, then one row of dots at a time. Shift Space runs again']],
  faults: FAULTS,
  about: ['We compared this screen with pictures of the running 1991 program: the opening picture while it was being drawn, all five kinds, the 21 built-in pictures, zooming, and picking a Julia set. Every dot was the same.',
    'The whole numbers of the 1991 computer are copied too. They run out in narrow views, and the ragged edges you see there are from 1991. A computer without a 386 chip used shorter numbers, and we left those out.',
    'On the 1991 computer the Space key opened a frame for zooming. Stopping and stepping are ours. We left out the frame, the sound, saving, the screens for typing in numbers, and the help pages.',
    'Shift W stops here at the narrowest bands the old program had numbers for. The old program went on beyond that and took its colours from another part of the memory.'],
  spot: (x, y) => x < 8 || x > 76 ? null : y >= 4 && y <= 25 ? 'F1' : y >= 31 && y <= 52 ? 'F2' : y >= 58 && y <= 79 ? 'F3' : y >= 138 && y <= 182 ? 'Alt+X' : null,
};
export const old1991 = ({ root, onClose = null }) => createShell91({ root, onClose, spec });
