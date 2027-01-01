// The colours of the 1991 programs: their ready-made palettes, random palettes, grey, and the colour cycling, with a limit on flashing.
//
// The palettes and the order of the cycling follow "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and
// John Walker, released by them under the GNU GPL version 3 (github.com/rudyrucker/chaos); this is used under the same licence.
// Source files followed: JGRAPH.C of Mandelbrot_Julia_Rudy, Pendulum_Magnets, Strange_Attractors and Cellular_Automata, and UTILS.C of
// Barnsley_Fractals. The limit on flashing is ours.
//
// new Colours91(program, start, random) : program is mandelbrot, magnets, attractors, toy or chaosgame; start holds 16 colours, '#rrggbb'.
//   key('Alt+A') and so on, step(1 or -1), css: the 16 colours now (a new array after each change), spin: 0, 1 or 2
// new Gate91() : allows(colours, ms) says whether these may be shown now; shown(colours, ms) tells it that they were.

const MOVING = [2, 3, 5, 6, 9, 10, 11, 12, 13, 14];                                                    // the colours that change; the menus used the others
const UP = [0, 1, 3, 5, 4, 6, 9, 7, 8, 10, 11, 12, 13, 14, 2, 15], UP_CHAOS = [0, 1, 3, 4, 5, 6, 9, 7, 8, 10, 11, 12, 13, 2, 14, 15], UP_ALL = [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 1];
const back = order => order.map((_, i) => order.indexOf(i));
const trio = (...v) => v, rows = text => text.trim().split(/\s*;\s*/).map(r => r.split(/\s+/).map(Number)), blank = () => Array.from({ length: 16 }, () => [0, 0, 0]);
const int = Math.trunc;

const RUDY = ['0 0 0;63 0 0;63 0 10;63 0 20;63 0 30;63 0 40;63 0 50;50 0 63;40 0 63;30 0 63;20 0 63;10 0 63;63 45 0;63 52 0;63 55 0;63 63 0',
  '0 0 0;63 0 0;63 0 10;63 0 20;63 0 30;63 0 40;0 63 0;0 63 10;0 63 20;0 63 30;0 63 40;0 63 0;63 63 10;63 63 20;63 63 30;63 63 40',
  '0 0 0;63 0 0;63 0 0;63 0 0;0 63 0;0 63 0;0 63 0;0 0 63;0 0 63;0 0 63;63 0 63;63 0 63;63 0 63;63 63 0;63 63 0;63 63 0',
  '0 0 0;63 0 0;63 0 9;63 0 18;63 0 27;63 0 36;63 0 45;63 0 54;63 0 63;63 0 54;63 0 45;63 0 36;63 0 27;63 0 18;63 0 9;63 0 2'].map(rows);
const HODGE = rows('0 0 0;63 3 0;63 9 0;63 15 0;63 21 0;63 27 0;0 63 0;0 43 20;0 23 40;63 0 63;57 0 63;51 0 63;45 0 63;39 0 63;0 32 0;0 16 0');
// Colours 1, 4, 7, 8 and 15 of the Attractors' own palettes are put back afterwards, so they stand as 0 here.
const ATTRACT = ['0 0 0;0 0 0;63 0 0;63 0 20;0 0 0;63 0 30;63 0 50;0 0 0;0 0 0;50 0 63;20 0 63;10 0 63;63 45 0;63 52 0;63 55 0;0 0 0',
  '0 0 0;0 0 0;63 0 10;63 0 20;0 0 0;63 0 40;0 63 0;0 0 0;0 0 0;0 63 30;0 63 40;0 63 0;63 63 10;63 63 20;63 63 30;0 0 0',
  '0 0 0;0 0 0;0 42 42;21 22 42;0 0 0;42 42 63;42 63 63;0 0 0;0 0 0;63 42 42;63 42 21;63 21 21;42 21 21;21 21 21;0 0 42;0 0 0',
  '0 0 0;0 0 0;0 21 42;0 32 42;0 0 0;30 42 42;37 43 34;0 0 0;0 0 0;63 57 20;63 46 20;63 40 18;62 31 12;63 21 3;63 13 0;0 0 0'].map(rows);
const ZOMBIE = rows('0 0 0;0 63 0;10 10 63;63 63 0;57 57 7;51 51 13;45 45 20;39 39 27;33 33 33;27 27 39;20 20 45;13 13 51;7 7 57;0 0 63;63 63 0;42 21 0');
const BRIGHT = rows('0 0 0;0 0 42;0 48 0;48 48 0;42 0 0;48 0 48;0 48 48;42 42 42;21 21 21;63 63 0;0 0 63;63 0 63;0 63 63;63 48 0;48 48 48;63 63 63');
const INVERSE = rows('0 0 0;0 0 42;63 0 0;0 63 63;42 0 0;63 0 63;0 0 63;42 42 42;21 21 21;31 63 63;31 63 31;63 31 63;31 31 63;63 63 31;31 31 31;63 63 63');

const grey = (c, f) => { for (let i = 1; i < 16; i++) c[i] = [f(i), f(i), f(i)]; };
const redGreen = c => { for (let i = 1; i < 16; i++) { c[i][0] = i * 4 - 1; c[i][1] = 64 - c[i][0]; } };
// Only the channels the program wrote. The Attractors kept what the last palette had left in the others.
const threes = c => { [[0, 1, 2], [0], [1], [2], [0, 1]].forEach((ch, k) => { for (let j = 0; j < 3; j++) for (const q of ch) c[1 + 3 * k + j][q] = 21 * (j + 1); }); };
const gradient = (c, n, m) => { for (let i = 1; i < 16; i++) { c[i][n] = i & 1 ? 63 : int((14 - i) * 63 / 12); c[i][m] = i & 1 ? int(63 * (i - 1) / 14) : 63; } };
// The next two count bytes where they meant colours, so each colour is put down one or two bytes too early. That is how the program did it.
const bytes = (c, put) => { const b = c.flat(); put(b); for (let i = 0; i < 16; i++) c[i] = b.slice(3 * i, 3 * i + 3); };
const fourTones = c => bytes(c, b => {
  const t = [30, 41, 52, 63]; b[0] = b[1] = b[2] = 0;
  for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) for (let q = 0; q < 3; q++) b[1 + 4 * k + 3 * i + q] = q === k ? t[i] : 0;
  for (let i = 0; i < 3; i++) for (let q = 0; q < 3; q++) b[13 + 3 * i + q] = t[i + 1];
});
const pureTones = c => bytes(c, b => {
  b[0] = b[1] = b[2] = 0;
  [[0], [1], [2], [0, 1], [0, 2]].forEach((on, k) => { for (let i = 0; i < 3; i++) for (let q = 0; q < 3; q++) b[1 + 3 * k + 3 * i + q] = on.includes(q) ? 31 + 16 * i : 0; });
});
const copy = from => c => { for (let i = 1; i < 16; i++) c[i] = [...from[i]]; };
const COMMON = [null, c => grey(c, i => 15 + 3 * i), c => grey(c, i => 66 - 3 * i), redGreen, threes, copy(HODGE), c => gradient(c, 0, 2), c => gradient(c, 1, 2), c => gradient(c, 1, 0)];
const ATTRACTORS = [c => { for (let i = 0; i < 16; i++) c[i] = [0, 0, 0]; fourTones(c); }, ...ATTRACT.map(copy), fourTones, c => grey(c, i => 15 + 3 * i), redGreen, threes, pureTones, copy(INVERSE), copy(BRIGHT), copy(ZOMBIE)];
const FIXED = [[0, trio(0, 0, 0)], [1, trio(0, 0, 42)], [4, trio(42, 0, 0)], [7, trio(42, 42, 42)], [8, trio(21, 21, 21)], [15, trio(63, 63, 63)]];
// number: where the program's count of palettes stood at the start. dark: a random colour had to be lighter than this. keeps: cycled colours stay cycled under a new palette.
// each: every rule keeps its own palette. halts: a single step ends the cycling.
const PROGRAMS = {
  mandelbrot: { sets: [null, ...RUDY.map(copy)], number: 3, dark: 10, keeps: true }, magnets: { sets: COMMON, number: 0, dark: 30, keeps: true }, attractors: { sets: ATTRACTORS, number: 0, dark: 20, fixed: true },
  toy: { sets: COMMON, number: 1, dark: 10, all: true, each: true }, chaosgame: { sets: COMMON, number: 0, dark: 10, up: UP_CHAOS, halts: true },
};
export const count = program => PROGRAMS[program].sets.length;
const six = c => parseInt(c, 16) >> 2, hex = v => (v << 2 | v >> 4).toString(16).padStart(2, '0');

export class Colours91 {
  constructor(program, start, random = Math.random) { this.p = PROGRAMS[program]; this.random = random; this.number = this.p.number; this.spin = 0; this.grey = this.anew = false; this.kept = new Map(); this.start = start; this.reset(); }
  // Another rule of Toy Universes: its palette comes back as it was left, and the cycled order stays.
  begin(start) { this.kept.set(this.start, this.vga); this.start = start; if (!this.p.each) return this.reset(); this.vga = this.kept.get(start) || this.first(); this.changed(); }
  first() { return this.start.map(c => [six(c.slice(1, 3)), six(c.slice(3, 5)), six(c.slice(5, 7))]); }
  // Counted for flashes, place by place: the original colours, each set that Next colours brings, and the original ones in grey. Random and shifted colours can be anything.
  get counted() { return this.clean && !(this.grey && this.number !== this.p.number); }
  reset() { this.clean = true; this.vga = this.first(); this.at = this.vga.map((_, i) => i); this.changed(); }
  preset() {
    const { sets, fixed, keeps } = this.p; this.number = (this.number + 1) % sets.length; const set = sets[this.number];
    if (!set) return this.reset();
    if (!fixed) this.vga = blank(); set(this.vga); if (fixed) for (const [i, c] of FIXED) this.vga[i] = [...c];
    if (!keeps) this.at = this.at.map((_, i) => i); this.changed();
  }
  chance() {
    this.clean = false;
    const hundred = () => int(this.random() * 100);
    for (const i of this.p.all ? UP_ALL.slice().sort((a, b) => a - b).slice(1) : MOVING) { let c; do c = [hundred(), hundred(), hundred()]; while (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2] <= this.p.dark); this.vga[i] = c.map(v => int(v * 63 / 99)); }
    if (!this.p.keeps) this.at = this.at.map((_, i) => i); this.changed();
  }
  step(way) { const up = this.p.all ? UP_ALL : this.p.up || UP, order = way > 0 ? up : back(up); this.at = order.map(i => this.at[i]); this.changed(); }
  // The shortest even time between two steps, in ms, at which this palette keeps to the limit by itself, so that the cycling does not stop and start.
  gap(way) {
    const id = this.vga.flat().join() + this.grey + way; if (this.paced === id) return this.apart; this.paced = id;
    const c = Object.assign(Object.create(Colours91.prototype), this, { kept: new Map() });
    for (const ms of [50, 67, 83, 100, 125, 150, 200, 250, 300, 400, 500]) { const gate = new Gate91(); let good = true; for (let t = 0; t < 3000 && good; t += ms) { good = gate.allows(c.css, t); gate.shown(c.css, t); c.step(way); } if (good) return this.apart = ms; }
    return this.apart = 1000;
  }
  changed() { this.css = this.at.map(i => { let c = this.vga[i]; if (this.grey) { const v = 77 * c[0] + 151 * c[1] + 28 * c[2] + 128 >> 8; c = [v, v, v]; } return '#' + c.map(hex).join(''); }); }
  // True when the key was one of ours.
  key(k) {
    if (this.p.halts && (k === 'Alt+J' || k === 'Alt+K')) this.spin = 0;
    if (k === 'Alt+A') this.preset(); else if (k === 'Alt+B') this.chance(); else if (k === 'Alt+D') this.reset(); else if (k === 'Alt+J' || k === 'Alt+K') { this.clean = false; this.step(k === 'Alt+J' ? 1 : -1); }
    else if (k === 'Alt+M') { this.grey = !this.grey; this.changed(); } else if (k === 'Alt+Y') this.spin = (this.spin + 1) % 3; else if ((k === 'l' || k === 'L') && this.p.halts) this.anew = !this.anew; else return false;
    return true;
  }
}

// What both 1991 pages show about the colours: the buttons, the keys and the note.
export const BUTTONS = [['Next colours', 'Alt+A'], ['Random colours', 'Alt+B'], ['Grey', 'Alt+M'], ['One step forward', 'Alt+J'], ['One step back', 'Alt+K'], ['Original colours', 'Alt+D']];
export const ROWS = [['Alt A, Alt B, Alt D', 'Change to the next colours, to random colours, or back to the original colours'], ['Alt J, Alt K', 'Move the colours one step forward or one step back'], ['Alt M', 'Grey']], MOVES = ['Alt Y', 'Keep the colours moving, change their direction, or stop them'];
export const LEFT = 'In the old program the colours could also keep moving by themselves. We left that out here, because together with this picture it would flash.';
export const NOTE = 'The old program moved its colours as fast as the computer could. This page moves them more slowly, so that they do not flash.';
export const MOVE = ['Keep them moving', 'Move them the other way', 'Stop the colours'];
export const isKey = e => e.altKey && !e.metaKey && !e.ctrlKey && /^Key[ABDJKMY]$/.test(e.code) ? 'Alt+' + e.code[3] : null;

// The colours on the page now. New ones wait until they may be shown; the cycling takes a step when one is due and the last has been shown.
export class Shown91 {
  // apart: the least time between two changes made by keys, in ms, so that a held key does not add its flashes to those of the picture or of the moving colours.
  constructor(apart = 0) { this.gate = new Gate91(); this.now = null; this.moved = 0; this.apart = apart; this.last = -1e9; }
  at(c, due, ms, may = () => true) {
    let took = false; if (c.spin && due && c.css === this.now) { const way = c.spin === 1 ? 1 : -1; if (ms - this.moved >= c.gap(way) - 4) { this.moved = ms; c.step(way); took = true; } }
    if (c.css !== this.now && (!this.now || (took || ms - this.last >= this.apart) && this.gate.allows(c.css, ms) && may())) { this.gate.shown(c.css, ms); this.now = c.css; if (!took) this.last = ms; } return took;
  }
}

// ----- the limit on flashing -----
// A flash is a change from light to dark and back, by a tenth of full brightness or more, or to strong red and back. Every colour number is watched by itself,
// because a place in a still picture keeps its number. No number may flash more than twice in any second. New colours that would break this have to wait.
const linear = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
export const light = c => { const [r, g, b] = [1, 3, 5].map(i => linear(parseInt(c.slice(i, i + 2), 16))); return [0.2126 * r + 0.7152 * g + 0.0722 * b, r + g + b > 0 && r / (r + g + b) >= 0.8 ? Math.max(0, r - g - b) : 0]; };
const STEP = [0.1, 20 / 320], TURNS = 4, SECOND = 1000;                                                // four turns are two flashes
export class Gate91 {
  constructor() { this.seen = []; }
  // What happens to one watched value: [way, furthest point, times of the turns]
  move([way, far, turns], v, step, ms) {
    if (way >= 0 && v > far || way <= 0 && v < far) { if (way) return [way, v, turns]; return Math.abs(v - far) >= step ? [Math.sign(v - far), v, [...turns, ms]] : [0, far, turns]; }
    return way && Math.abs(v - far) >= step ? [-way, v, [...turns, ms]] : [way, far, turns];
  }
  next(colours, ms) { return colours.map((c, i) => light(c).map((v, k) => { const s = this.seen[i]?.[k]; if (!s) return [0, v, []]; const m = this.move(s, v, STEP[k], ms); return [m[0], m[1], m[2].filter(t => ms - t < SECOND + 50)]; })); }
  allows(colours, ms) { return this.next(colours, ms).every(pair => pair.every(s => s[2].length <= TURNS)); }
  shown(colours, ms) { this.seen = this.next(colours, ms); }
}
