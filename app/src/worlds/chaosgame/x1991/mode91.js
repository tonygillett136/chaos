// 1991 mode of the Chaos Game: the original screen, playable, with plain controls outside the picture.
//
// The picture and its behaviour follow "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and
// John Walker, released by them under the GNU GPL version 3 (github.com/rudyrucker/chaos); this is used under the same licence.
// Source file followed: Barnsley_Fractals/MAIN.C (what each key does). The page around it is new.
//
// old1991({ root, onClose }) -> { open(what), close(), dispose(), engine }.  what: nothing, a shape from 1 to 21, or a file name such as Wheat.
import { createShell91 } from '../../attractors/x1991/shell91.js';
import { Dots91, W, H, PALETTE, PRESETS, NAMES, FLOCKS, COLOURINGS } from './dots91.js';
import { FAULTS } from './faults91.js';

const spec = {
  title: 'The Chaos Game, 1991', label: 'The 1991 screen. Press N for the next shape, Space to stop, and Tab to leave.', size: [W, H], crop: 80, palette: () => PALETTE, colours: { program: 'chaosgame', still: true, drawn: g => g.drawn },
  start(what) { const g = new Dots91(); if (NAMES.includes(what)) g.loadFile(what); else if (what >= 1 && what <= PRESETS.length) g.go(what - 1); g.limit = 0; return g; },
  pace: g => (g.real ? 0.0001 : 0.0000273) * (g.flock ? 2074 : 16),
  state: g => `${g.stopped ? 'Paused. ' : ''}${g.maps.length} rules. ${g.flock ? '2,074 dots' : '16 dots'}, each moved by a rule picked at random. Colouring: ${COLOURINGS[g.colouring]}.`,
  counted: ['n', 'N', 'F3', ' ', 'f', 'r'], smooth: what => what >= 1 && what <= PRESETS.length,      // what may be shown at every frame: see slower91.js
  lists: [{ label: 'Shape', counted: true, options: PRESETS.map((p, i) => [p.name, i]), value: g => g.preset, choose: (g, v) => g.go(+v) },
    { label: 'File', options: [['Choose a 1991 file', ''], ...NAMES.map(n => [n, n])], value: g => g.loaded || '', choose: (g, v) => { if (v) g.loadFile(v); } },
    { label: 'Colouring', options: COLOURINGS.map((t, i) => [t, i]), value: g => g.colouring, choose: (g, v) => { g.colouring = +v; g.restart(); } },
    { label: 'Flock', counted: true, options: FLOCKS.map((t, i) => [t, i]), value: g => g.flock, choose: (g, v) => { g.flock = +v; g.restart(); } }],
  buttons: [['Trace', (g, press) => press('t')]],
  keyOf(e) {
    if (e.key === 'F3') return ['F3'];
    const k = e.key.length === 1 && !e.altKey ? e.key.toLowerCase() : ''; return k && 'njftrl'.includes(k) ? [e.shiftKey ? k.toUpperCase() : k] : null;
  },
  keys: [['N or F3', 'Next shape, or the last one with Shift', [['N', 'n'], ['Shift N', 'N']]], ['Space', 'Stop, then one step at a time. Shift Space runs again'], ['J', 'Last colouring, or the next one with Shift', [['J', 'j'], ['Shift J', 'J']]], ['F', 'Change between 16 dots and a whole frame of dots', [['F', 'f']]],
    ['T', 'Keep the marks of the dots, or rub each one out as the dot moves', [['T', 't']]], ['R', 'Clear the picture and start again', [['R', 'r']]], ['L', 'Use random colours each time the picture is cleared. Press again to switch this off', [['L', 'l']]]],
  faults: FAULTS,
  about: ['We compared this picture with the running 1991 program in 24 places: four built-in patterns, all nine ways of colouring, dots that start on the frame, dots that rub out their last place, and six files. The rules are picked in the same random order, and every dot had the right place and colour. We could not compare a small patch under the arrow.',
    'On the 1991 computer the Space key opened a frame for zooming, and the dots waited until it was closed. Stopping without the frame and going on step by step are ours. We left out the arrow, the third flock, which was the Autodesk logo, the screens for changing the rules, zooming, the small pictures at the side and the help pages.'],
  spot: (x, y) => x < 4 || x > 74 ? null : y >= 4 && y <= 27 ? 'F1' : y >= 31 && y <= 54 ? 'F2' : y >= 58 && y <= 81 ? 'n' : y >= 139 && y <= 181 ? 'Alt+X' : null,
};
export const old1991 = ({ root, onClose = null }) => createShell91({ root, onClose, spec });
