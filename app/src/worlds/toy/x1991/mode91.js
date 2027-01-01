// 1991 mode of Toy Universes: the original picture, playable, with plain controls outside it. The 1991 panel of buttons is left out.
//
// The picture and its behaviour follow "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and
// John Walker, released by them under the GNU GPL version 3 (github.com/rudyrucker/chaos); this is used under the same licence.
// Source file followed: Cellular_Automata/KEYBOARD.C (what each key does). The page around it is new.
//
// old1991({ root, onClose }) -> { open(what), close(), dispose(), engine }.  what: nothing, a rule from 1 to 4, or a file name.
import { createShell91 } from '../../attractors/x1991/shell91.js';
import { Toy91, W, H, RULES, FILES, PALETTES } from './toy91.js';
import { FAULTS } from './faults91.js';

const SLOWER = 'The speed is limited here to avoid rapid flashing.';
const NAMES = { hodge: 'Hodge', eat: 'Eat', nluky: 'NLUKY', tube: 'Tube' };
const numbers = ({ rule: r, name }) => name === 'hodge' ? `Number ${r.n}, Increment ${r.i}` : name === 'eat' ? `MaxEat ${r.m}, ${r.every ? 'Deterministic' : 'Random'}`
  : name === 'nluky' ? `N ${r.n}, L ${r.l}, U ${r.u}, K ${r.k}, Y ${r.y}` : `Hiding ${r.e}, Eating ${r.o}, Alarm ${r.a}, Jazz ${r.jazz ? 'on' : 'off'}`;
// The limit on flashing is ours. In 1991 most of this picture went from light to dark and back four times a second or more, and that can harm people with
// photosensitive epilepsy. So no two pictures may follow each other in less than APART ms, whatever asks for the next one: the speed, a key held down, another rule,
// a new random screen or Restart. Then there are at most five changes in any second, and so at most two flashes.
// Nothing but a generation draws, so the limit stands there. turn() only asks for one. The page asks for the palette once in each frame, and there it is drawn if it may be.
export const APART = 220;
let last = -1e9, drawn = null;                                   // for the whole page, so that closing and opening the screen does not begin afresh
export class Slow91 extends Toy91 {
  constructor() { super(); this.due = this.begin = false; this.asked = true; const now = performance.now(); if (drawn && now - last < APART) { this.fb.set(drawn.fb); this.shown = drawn.shown; this.begin = true; } else { this.shown = this.name; last = now; drawn = this; } }
  get idle() { return this.due; }                                // one generation is waiting, so the page need not ask again
  turn() { if (this.stopped && !this.once) return; this.once = Math.min(1, this.once); this.due = true; }
  // New colours count as a new picture: they come together with one, or while the program is stopped, and then the next picture waits.
  may() { const now = performance.now(); if (this.fresh91) return true; if (!this.stopped || this.due || now - last < APART) return false; last = now; this.asked = false; return true; }
  show() { const n = this.steps, b = this.begin, p = this.next(); this.fresh91 = this.steps !== n || this.begin !== b; return p; }
  next() {
    const now = performance.now(); if (!this.asked) { this.asked = true; if (now - last > 34) last = now; }      // a slow frame: count from when it can have been seen
    if (now - last < APART || !(this.begin || this.due)) return PALETTES[this.shown];
    const n = this.steps; if (this.begin) { this.draw(); this.begin = false; } else { super.turn(); this.due = false; if (this.steps === n) return PALETTES[this.shown]; }      // no new picture, so no new colours
    this.shown = this.name; last = now; drawn = this; this.asked = false; return PALETTES[this.shown];
  }
}
const spec = {
  title: 'Toy Universes, 1991', label: 'The 1991 picture. Press T for the next rule, Space to stop, and Tab to leave.', size: [W, H], palette: g => g.show(), colours: { program: 'toy', still: true, may: g => g.may() }, counted: 'all', smooth: () => true,
  start(what) { const g = new Slow91(); if (FILES.includes(what)) g.loadFile(what); else if (what >= 1 && what <= 4) g.name = RULES[what - 1]; return g; },
  pace: () => 0.1,
  state: g => `${g.stopped ? 'Paused. ' : ''}${NAMES[g.name]}: ${numbers(g)}.${g.cells.wrap ? '' : ' Wrap off.'} ${SLOWER}`,
  lists: [{ label: 'Rule', options: RULES.map(n => [NAMES[n], n]), value: g => g.name, choose: (g, v) => g.choose(v) },
    { label: 'File', options: [['Choose a 1991 file', ''], ...FILES.map(n => [n, n])], value: g => g.loaded || '', choose: (g, v) => { if (v) { g.loadFile(v); g.random(); } } }],
  buttons: [['Random screen', (g, press) => press('F5')]],
  keyOf(e) {
    if (e.altKey) return e.code === 'KeyR' ? ['F5'] : null;
    if (e.key === 'F3') return ['F3'];
    const k = e.key.length === 1 ? e.key.toLowerCase() : '';
    return k && 'abcdefghijklmnopqrstuvwxyz'.includes(k) ? [e.shiftKey ? k.toUpperCase() : k] : null;
  },
  keys: [['T or F3', 'Next rule, or the last one with Shift', [['T', 't'], ['Shift T', 'T']]], ['Space', 'Stop, then one step at a time. Shift Space runs again'], ['Alt R', 'A new random screen', [['Alt R', 'F5']]], ['W', 'Join the opposite edges, or not', [['W', 'w']]],
    ['N, I', 'Hodge: smaller Number or Increment, or larger with Shift', [['N', 'n'], ['Shift N', 'N'], ['I', 'i'], ['Shift I', 'I']]], ['E, D', 'Eat: smaller MaxEat, or larger with Shift. D changes between Random and Deterministic', [['E', 'e'], ['Shift E', 'E'], ['D', 'd']]],
    ['N, L, U, K, Y', 'NLUKY: a smaller number, or a larger one with Shift', [['N', 'n'], ['Shift N', 'N'], ['L', 'l'], ['Shift L', 'L'], ['U', 'u'], ['Shift U', 'U'], ['K', 'k'], ['Shift K', 'K'], ['Y', 'y'], ['Shift Y', 'Y']]], ['H, E, A, J', 'Tube: smaller Hiding, Eating or Alarm, or larger with Shift. J switches Jazz', [['H', 'h'], ['Shift H', 'H'], ['E', 'e'], ['Shift E', 'E'], ['A', 'a'], ['Shift A', 'A'], ['J', 'j']]]],
  faults: FAULTS,
  about: ['We compared this picture with the running 1991 program, and every cell was the same, generation after generation.', 'In 1991 most of the picture could go from light to dark and back four times a second or more. Here it takes fewer than five steps a second at every speed, so no place does that more than twice a second.', 'On the screens of 1991 the picture was stretched to be taller. Here each cell is a square.',
    'We left out the panel of buttons at the side, the zoom, the drawing of shapes, the help pages and the colour editor. In the program, choosing a file did not bring a new random screen. Here it does, so that you see the file from its beginning.'],
};
export const old1991 = ({ root, onClose = null }) => createShell91({ root, onClose, spec });
