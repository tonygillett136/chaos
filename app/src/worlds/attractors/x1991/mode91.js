// 1991 mode of Strange Attractors: the original screen, playable, with plain controls outside the picture.
//
// The picture and its behaviour follow "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and
// John Walker, released by them under the GNU GPL version 3 (github.com/rudyrucker/chaos); this is used under the same licence.
// Source file followed: Strange_Attractors/KEYBOARD.C (what each key does). The page around it is new (shell91.js).
//
// old1991({ root, onClose }) -> { open(what), close(), dispose(), engine }.  what: nothing, a display from 1 to 7, or a file name.
import { Attract91, W, H } from './attract91.js';
import { FILES, PALETTE } from './files91.js';
import { FAULTS } from './faults91.js';
import { createShell91 } from './shell91.js';

const DISPLAYS = ['Lorenz', 'Yorke', 'H\u00e9non', 'Horseshoe', 'Logistic map', 'Pulse', 'Hump'];
export const display = g => g.dimension === 3 ? 0 : g.dimension === 4 ? 1 : g.dimension === 2 ? (g.fancy ? 2 : 3) : 4 + Math.max(0, g.tracetype);
const goTo = (g, want) => { for (let i = 0; i < 7 && display(g) !== want; i++) g.key('d'); };
const SENTENCES = ['Points follow the Lorenz equations.', 'Each point jumps to a new place at every step.', 'Each point jumps to a new place at every step.', 'Each point jumps to a new place at every step.',
  'Each column shows where one value of the logistic map ends up.', 'One number changes step by step, from left to right.', 'The line goes up to the curve and across to the diagonal, again and again.'];

// Seconds a turn took on the emulated PC of the captures (20,000 DOSBox cycles). Only a guide: every PC of 1991 had its own speed.
// Lorenz waits 50 ms more at each step, as if the program's own key for Slower (the comma) had been pressed five times. It never repeats, so this was counted over 40,000 steps: with 40 ms more, its moving points still flashed.
const SLOWED = 0.05;
export function pace(g) {
  const t = [g.flock3.n * 0.0012 + SLOWED, g.flock2.n * 0.00006, g.flock2.n * 0.00004, g.flock2.n * 0.00004, 0.0002, 0.03, 0.03][display(g)];
  return t + g.delay / 1000;
}
const LETTERS = 'dntwvxyzabcoulsf';
const spec = {
  title: 'Strange Attractors, 1991', label: 'The 1991 screen. Press D for the next display, Space to stop, and Tab to leave.', size: [W, H], crop: 80, palette: () => PALETTE, colours: { program: 'attractors', still: true },
  start(what) { const g = new Attract91(); if (FILES[what]) g.loadFile(what); else if (what >= 1 && what <= 7) goTo(g, what - 1); return g; },
  pace, state: g => g.stopped ? 'Paused. Press Play to go on.' : SENTENCES[display(g)],
  counted: ['d', ' ', 'n', 'N', 'alt+i'], smooth: what => what >= 1 && what <= 7,      // what may be shown at every frame: see slower91.js
  lists: [{ label: 'Display', counted: true, options: DISPLAYS.map((t, i) => [t, i]), value: display, choose: (g, v) => goTo(g, +v) },
    { label: 'File', options: [['Choose a 1991 file', ''], ...Object.keys(FILES).map(n => [n, n])], value: g => g.loaded || '', choose: (g, v) => { if (v) g.loadFile(v); } }],
  buttons: [['Next setting', (g, press) => press('n')], ['Trails', (g, press) => press('t')]],
  keyOf(e) {
    if (e.altKey) return e.code === 'KeyI' ? ['alt+i'] : null;
    const k = e.key.length === 1 ? e.key.toLowerCase() : '';
    return LETTERS.includes(k) && k ? [e.shiftKey ? k.toUpperCase() : k] : k === ',' || k === '.' ? [k] : null;
  },
  keys: [['D', 'Next display', [['D', 'd']]], ['Space', 'Stop, then one step at a time. Shift Space runs again'], ['N', 'Yorke: go to the next setting. With Shift, go back to the first one. H\u00e9non: change to the horseshoe and back. Lorenz: start with 27 points', [['N', 'n'], ['Shift N', 'N']]],
    ['A, B, C', 'Less chaoticity, in large, middle or small steps, or more with Shift. Not in Lorenz or the logistic map', [['A', 'a'], ['Shift A', 'A'], ['B', 'b'], ['Shift B', 'B'], ['C', 'c'], ['Shift C', 'C']]], ['T', 'Trails, or the next logistic display', [['T', 't']]],
    ['V', 'Change the number of points', [['V', 'v']]], ['X, Y, Z', 'Lorenz: look along another axis', [['X', 'x'], ['Y', 'y'], ['Z', 'z']]], ['W', 'Lorenz: look out from the last aeroplane. Yorke: join the edges in another way', [['W', 'w']]],
    ['O', 'Logistic: move the hump left, or right with Shift', [['O', 'o'], ['Shift O', 'O']]], ['U', 'Lorenz and logistic: less accuracy, or more with Shift', [['U', 'u'], ['Shift U', 'U']]], ['L', 'Shorter trails, or longer with Shift', [['L', 'l'], ['Shift L', 'L']]],
    ['F', 'Add a point at the arrow. Click or tap the picture first to move the arrow. In the logistic displays: start again from a random number', [['F', 'f']]], ['S', 'Lorenz: show or hide the trails of the aeroplanes', [['S', 's']]],
    ['Comma, full stop', 'Slower, faster', [['Slower', ','], ['Faster', '.']]], ['Alt I', 'The line of text at the bottom', [['Alt I', 'alt+i']]]],
  faults: FAULTS,
  about: ['Lorenz starts more slowly here than in the original program, because its moving points would otherwise flash. It runs as if you had pressed the program\'s Slower key, the comma, five times.',
    'We ran the original program in an emulator, pressed the same keys in both, and compared 62 pictures of the whole screen. In 56 of them every dot is the same.',
    'The other six belong to the logistic map after its hump was moved. We think the original rounds its numbers there in a way that we could not find out. In the restless parts this gives other dots after some steps, on the large screen in three pictures and in the small copies in the other three.'],
  click: (g, x, y) => g.place(x, y),
  spot: (x, y) => x < 4 || x > 76 ? null : y >= 4 && y <= 27 ? 'F1' : y >= 32 && y <= 55 ? 'F2' : y >= 60 && y <= 83 ? 'F3' : y >= 148 && y <= 190 ? 'Alt+X' : null,
};
export const old1991 = ({ root, onClose = null }) => createShell91({ root, onClose, spec });
