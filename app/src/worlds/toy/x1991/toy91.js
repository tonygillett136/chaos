// The 1991 Toy Universes picture, without its panel of buttons: four rules for cells, their keys, their files and their colours.
//
// Follows "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, released by
// them under the GNU GPL version 3 (github.com/rudyrucker/chaos). This file is a derived work under the same licence.
// Source files followed: Cellular_Automata/MAIN.C (main loop), KEYBOARD.C, HODGE.C, EAT.C, NLUKY.C, TUBE.C (keys), FILES.C (loading),
// LOW.C (drawing) and the four .PAL files. The rules themselves are in ../model/rules1991.js, checked cell for cell against the original.
//
// On the rights: SourceReadMe.txt in that repository, by Rudy Rucker (1998 and 2017), says that Autodesk transferred its rights in the product to
// James Gleick when it went out of print, in about 1992, that Gleick agreed to a free release under a GNU licence, and that the code is released under
// the GNU General Public License, version 3. Some of the old files still begin with Autodesk's notice of 1990; the release came after it.
import { createCells, randomise91, step91, rule91, colour91, PRESETS91, GRID91 } from '../model/rules1991.js';

export const [GW, GH] = GRID91.high, W = 2 * GW, H = 2 * GH;    // 240 by 172 cells of two by two pixels
export const RULES = ['hodge', 'eat', 'nluky', 'tube'];         // in the order of the F3 key
export const FILES = ['CORRECT', 'DETAILS', 'RUG', 'WOVEN', 'LIFE', 'BRAIN', 'STICKS'];
export const PALETTES = {
  hodge: ['#000000', '#555555', '#ff0000', '#aa5500', '#aa0000', '#0000ff', '#55aa55', '#aaaaaa', '#0000aa', '#0055ff', '#005500', '#aaaa00', '#00ffff', '#ff5500', '#ffff00', '#ffffff'],
  eat: ['#000000', '#fb0404', '#f79a04', '#f7f704', '#04f708', '#08f7db', '#005df7', '#9e04f7', '#c3048e', '#aa0008', '#7d3800', '#797904', '#049208', '#04714d', '#08387d', '#ffffff'],
  nluky: ['#000000', '#df0092', '#ffff00', '#ff8600', '#ff0000', '#00ff00', '#0000ff', '#ff00ff', '#4d4d4d', '#ff0051', '#ff0079', '#ff00a2', '#ff00cb', '#ff00ff', '#cb00ff', '#ffffff'],
  tube: ['#000000', '#f30079', '#ffff00', '#ff0000', '#e32c00', '#ff7900', '#00ff00', '#db9a45', '#009e28', '#79ff00', '#0079f3', '#00ff00', '#0000f3', '#00f379', '#7900f3', '#ffffff'] };

export class Toy91 {
  constructor() {
    this.fb = new Uint8Array(W * H); this.cells = randomise91(createCells(GW, GH)); this.cells.after255 = 32;    // Eat reads one number past the end of its table: see faults91.js
    this.rules = Object.fromEntries(RULES.map(n => [n, rule91(n)])); this.name = 'hodge';
    this.stopped = false; this.once = 0; this.steps = 0; this.loaded = null; this.fresh = true; this.draw();
  }
  get rule() { return this.rules[this.name]; }
  draw() {
    const { cells: { c, P }, fb } = this;
    for (let y = 0; y < GH; y++) {
      for (let x = 0, i = (y + 1) * P + 1, o = 2 * y * W; x < GW; x++, i++, o += 2) fb[o] = fb[o + 1] = colour91(c[i], this.name);
      fb.copyWithin((2 * y + 1) * W, 2 * y * W, (2 * y + 1) * W);
    }
  }
  turn() {
    if (this.stopped && !this.once) return;
    if (this.once) this.once--;
    step91(this.cells, this.rule); this.steps++; this.draw();
  }
  choose(name) { this.name = name; this.loaded = null; if (this.stopped) this.once = 1; }
  random() { randomise91(this.cells); this.fresh = false; if (this.stopped) this.once = 1; }
  loadFile(n) { if (!FILES.includes(n)) return false; const r = { ...PRESETS91[n] }; this.name = r.name; this.rules[r.name] = r; this.loaded = n; return true; }
  key(k, shift = false) {
    const r = this.rule, up = k !== k.toLowerCase(), by = (f, lo, hi) => { r[f] = Math.max(lo, Math.min(hi, r[f] + (up ? 1 : -1))); };
    if (k === ' ') { if (!this.stopped) this.stopped = true; else if (shift) this.stopped = false; else this.once++; return; }
    if (k === 'F3') k = 't';
    if (k === 't' || k === 'T') return this.choose(RULES[(RULES.indexOf(this.name) + (k === 't' ? 1 : 3)) % 4]);
    if (k === 'F5') return this.random();
    if (k === 'w' || k === 'W') { this.cells.wrap = !this.cells.wrap; return; }
    const l = k.toLowerCase();
    if (this.name === 'hodge') {                                // larger numbers change eight at a time
      if (l === 'i') r.i = up ? (r.i >= 8 ? (r.i < 247 ? r.i + 8 : 255) : r.i + 1) : r.i >= 16 ? r.i - 8 : Math.max(0, r.i - 1);
      if (l === 'n') r.n = up ? (r.n >= 16 ? (r.n < 247 ? r.n + 8 : 255) : r.n + 1) : r.n >= 24 ? r.n - 8 : Math.max(1, r.n - 1);
    } else if (this.name === 'eat') {
      if (l === 'e') r.m = up ? (r.m + 1) & 255 || 255 : r.m - 1 || 1;
      if (l === 'd') r.every ^= 1;
    } else if (this.name === 'nluky') { if (l === 'n') by('n', 0, 127); else if ('luky'.includes(l)) by(l, 0, 9); }
    else { if (l === 'h') by('e', 1, 127); if (l === 'e') by('o', 2, 127); if (l === 'a') by('a', 0, 9); if (l === 'j') r.jazz ^= 1; }
  }
}
