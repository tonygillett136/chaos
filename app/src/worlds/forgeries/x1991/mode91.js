// 1991 mode of Fractal Forgeries: the original pictures, playable, with plain controls outside them. The 1991 buttons and sliders are left out.
//
// The pictures and their behaviour follow "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and
// John Walker, released by them under the GNU GPL version 3 (github.com/rudyrucker/chaos); this is used under the same licence.
// Source file followed: Fractal_Landscapes/MAIN.C (what each key does). The page around it is new.
//
// old1991({ root, onClose }) -> { open(what), close(), dispose(), engine }.  what: nothing, or a file name such as Terra.
import { createShell91 } from '../../attractors/x1991/shell91.js';
import { Forge91, W, H, FILES, VIEWS } from './forge91s.js';
import { FAULTS } from './faults91.js';

const NAMES = { planet: 'Planet', clouds: 'Clouds', mountain: 'Mountain', contour: 'Contour' }, SLIDERS = { dimension: 'Fractal Dimension', height: 'Height', power: 'Power Factor' };
// Opening a file here draws all four boxes, which took four keys in 1991.
export const openFile = (g, name) => { g.loadFile(name); g.moved = false; g.changed = true; g.queue = VIEWS.map((v, i) => [i, v]); g.job = null; if (g.full) g.back(); };
export class Forge extends Forge91 {
  constructor() { super(); this.queue = []; this.moved = false; }
  turn() {
    if (!this.job && this.queue?.length) { const [i, v] = this.queue.shift(); this.box = i; this.show(v); }
    super.turn();
  }
  key(k, shift) { this.queue = []; if (k === 'left' || k === 'right') this.moved = true; super.key(k, shift); if (this.changed || this.job) this.moved = false; }
}
export const SECONDS = { planet: [0.006, 0.009], clouds: [0.0033, 0.005], contour: [0.0033, 0.005], mountain: [0.01, 0.013] };
const spec = {
  title: 'Fractal Forgeries, 1991', label: 'The 1991 pictures. Press F4 to F7 to draw in the chosen box, R for the full screen, and Tab to leave.', size: [W, H], still: true, palette: g => g.palette,
  start(what) { const g = new Forge(), t = performance.now(); Object.defineProperty(g, 'clock', { get: () => (performance.now() - t) / 1000 }); if (FILES[what]) openFile(g, what); return g; },
  counted: [...'mMtTzZ', 'F4', 'F5', 'F6', 'F7', 'left', 'right', 'less', 'more', 'at-f', 'at-h', 'at-p', 'back', 'box0', 'box1', 'box2', 'box3', 'box4'], smooth: () => true,      // what may be shown at every frame: see slower91.js
  pace: g => g.job || g.queue.length ? SECONDS[g.drawing][g.full ? 1 : 0] : 0.02,
  state: g => g.full ? `${NAMES[g.drawing]}, full screen. Press any key to go back.` : `Dimension ${g.dimension.toFixed(2)}, Height ${g.height.toFixed(2)}, Power ${Math.log(g.power + 1).toFixed(2)}, Mesh ${[8, 16, 32, 64][g.mesh]}, Terms ${[2, 4, 8, 16, 32, 64][g.terms]}, Seed ${g.seed}.`,
  lists: [{ label: 'Show', counted: true, aria: 'Show: all four pictures or one of them on the full screen', options: [['All four pictures', ''], ...VIEWS.map(v => [NAMES[v], v])], value: g => g.full ? g.drawing : '', choose: (g, v) => { g.queue = []; if (g.full) g.back(); if (v) g.render(v); } },
    { label: 'File', counted: true, options: [['Choose a 1991 file', ''], ...Object.keys(FILES).map(n => [n, n])], value: g => g.loaded || '', choose: (g, v) => { if (v) openFile(g, v); } },
    { label: 'Slider', counted: true, options: Object.entries(SLIDERS).map(([k, t]) => [t, k]), value: g => g.at, choose: (g, v) => { g.at = v; } }],
  buttons: [['Less', (g, press) => press('less')], ['More', (g, press) => press('more')], ...VIEWS.map((v, i) => [NAMES[v], (g, press) => { if (g.full) g.back(); press('F' + (4 + i)); }]), ['Randomize', (g, press) => press('z')]],
  keyOf(e) {
    if (/^F[4-7]$/.test(e.key)) return [e.key];
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') return [e.key.slice(5).toLowerCase()];
    const k = e.key.length === 1 && !e.altKey ? e.key.toLowerCase() : ''; if (k === 'f' || k === 'h' || k === 'p') return ['at-' + k];
    return k && 'mtzr'.includes(k) ? [e.shiftKey ? k.toUpperCase() : k] : null;
  },
  keys: [['F4', 'Planet, in the box with the white frame. Click or tap a box to choose it', [['F4', 'F4']]], ['F5', 'Clouds', [['F5', 'F5']]], ['F6', 'Mountain', [['F6', 'F6']]], ['F7', 'Contour', [['F7', 'F7']]], ['R', 'The full-screen picture that was shown last. Any key goes back', [['R', 'r']]], ['Z', 'Randomize: another landscape', [['Z', 'z']]],
    ['F, H, P', 'Choose Fractal Dimension, Height or Power Factor', [['F', 'at-f'], ['H', 'at-h'], ['P', 'at-p']]], ['Left, right', 'Move the chosen slider a little', [['\u2190', 'left'], ['\u2192', 'right']]], ['M', 'A coarser mesh, or a finer one with Shift', [['M', 'm'], ['Shift M', 'M']]], ['T', 'Fewer terms, or more with Shift', [['T', 't'], ['Shift T', 'T']]]],
  faults: FAULTS,
  about: ['We compared these pictures with the running 1991 program, for the numbers at the start, for six files, and after moving the sliders. In most pictures every dot was the same. The most that differed was 14 of 43,320 dots, once, in the line graph, and 9 of 32,580 in the mountains at the start.',
    'We left out the buttons and sliders of 1991, the clock hands that turned while the program was counting, the animations, the help pages and the options. In 1991 the four boxes had to be drawn one by one after opening a file. Here one choice draws all four.'],
  click: (g, x, y, right, press) => { if (g.full) return press('back'); const b = g.spot(x, y); if (b) press('box' + b); },
};
export const old1991 = ({ root, onClose = null }) => createShell91({ root, onClose, spec });
