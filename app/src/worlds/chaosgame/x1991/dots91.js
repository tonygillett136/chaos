// The 1991 Chaos Game screen: sixteen dots, or the whole frame, thrown about by a few rules picked at random, and the same picks as in 1991.
//
// Follows "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, released by
// them under the GNU GPL version 3 (github.com/rudyrucker/chaos). This file is a derived work under the same licence.
// Source files followed, in Barnsley_Fractals: GAME_2.C (step, choose, coloring, the flocks), GAMEA24.ASM (whole-number sums, pixels, dice),
// MAIN.C (keys, windows), FILES.C (loading) and MENUS.C (left column).
//
// The dice mix in register DX, which the program forgets to set. Reading the shipped GAMEX.EXE shows what is always in it at that moment:
// the dot's own x, or, in the mode for large windows, the address where the dot is kept, or, with Trace off, a port number of the screen.
//
// On the rights: SourceReadMe.txt in that repository, by Rudy Rucker (1998 and 2017), says that Autodesk transferred its rights in the product to
// James Gleick when it went out of print, in about 1992, that Gleick agreed to a free release under a GNU licence, and that the code is released under
// the GNU General Public License, version 3. Some of the old files still begin with Autodesk's notice of 1990; the release came after it.
import { cuts, COLOURINGS } from '../model/game91.js';
import { PRESETS, FILES } from '../model/presets1991.js';
import { drawText, button } from '../../pendulum/x1991/panel91.js';
import { PALETTE, BLACK, BLUE, WHITE, LIGHTGRAY, DARKGRAY } from '../../pendulum/x1991/data91.js';
export { COLOURINGS, PALETTE, PRESETS };

export const W = 640, H = 480, FLOCKS = ['Dots', 'Rectangle'];
export const NAMES = FILES.filter(f => f.maps.length <= 20).map(f => f.name);                  // Rock has 32 rules, and the program refuses it
const MINX = 80, MAXX = 559, MAXY = 478, ONE = 1024, PORT = 0x3ce, HOME = 6, FREE = [2, 3, 5, 6, 9, 10, 11, 12, 13, 14];
const i16 = x => (x << 16) >> 16, int = Math.trunc, whole = x => i16(int(x * ONE)), times = (a, b) => i16((a * b) >> 10);
const pick = c => FREE[c % 10], ring = c => (c & 15) || 15;

export class Dots91 {
  constructor() {
    this.fb = new Uint8Array(W * H); this.shiftregister = 17; this.count = 0; this.preset = 0; this.loaded = null; this.edited = false;
    this.colouring = 5; this.flock = 0; this.notrace = 0; this.iteration = 0; this.steps = 0; this.stopped = false; this.once = 0; this.lastx = this.lasty = 0; this.at = this.todo = 0;
    this.color = new Uint8Array(3500); this.x = new Float64Array(3500); this.y = new Float64Array(3500); this.fx = new Float64Array(3500); this.fy = new Float64Array(3500); this.n = this.fn = 16;
    this.panel(); this.use(PRESETS[0]); this.limit = 0;
  }
  put(x, y, c) { this.fb[y * W + x] = c; }
  rect(x0, y0, x1, y1, c) { for (let y = y0; y <= y1; y++) this.fb.fill(c, y * W + x0, y * W + x1 + 1); }
  frame(a, b, c, d, k) { this.rect(a, b, c, b, k); this.rect(a, d, c, d, k); this.rect(a, b, a, d, k); this.rect(c, b, c, d, k); }
  panel() {
    this.rect(0, 0, 79, 479, BLUE); ['F1 HELP ', 'F2 File ', 'F3 Next ', 'F4 Tweak', 'F5 Opts '].forEach((t, i) => button(this, [4, 27 * i + 4, 74, 27 * i + 27], t));
    button(this, [4, 139, 74, 181], ''); this.rect(3, 182, 75, 182, BLACK); this.rect(75, 138, 75, 182, BLACK); this.rect(3, 138, 74, 138, WHITE); this.rect(3, 138, 3, 181, WHITE); drawText(this, 'Alt-X', 19, 140, WHITE, DARKGRAY); drawText(this, 'to Exit', 11, 159, WHITE, DARKGRAY);
    for (let i = 0; i < 4; i++) { this.rect(2, 207 + 68 * i, 77, 271 + 68 * i, BLACK); this.frame(2, 207 + 68 * i, 77, 271 + 68 * i, WHITE); }
  }
  clear() {
    this.rect(MINX, 0, 639, 478, BLACK); this.frame(MINX, 0, 639, 478, WHITE);
    const s = (this.edited ? '*' : '') + this.title; drawText(this, s, 637 - 8 * s.length, 458, LIGHTGRAY, BLACK);
  }
  // The dice: a row of 16 cells with a rule applied, mixed with whatever is in register DX.
  dice(dx) {
    const s = this.shiftregister, r = ((dx << 1) | (dx >> 15 & 1)) & 0xffff;
    this.shiftregister = ((s | r) ^ ((s >> 1) | (s << 15)) ^ this.count) & 0xffff; this.count = (this.count + 1) & 0xffff; return this.shiftregister;
  }
  use(p) {
    this.maps = p.maps.map(m => m.slice(0, 6)); this.hi = cuts(p); this.weights = p.maps.map(m => m[6]); this.title = this.loaded ? this.loaded.toUpperCase() + '.IFS' : p.name;
    if (p.window) this.home = p.window; this.look(...this.home);
  }
  look(a, b, c, d) {                                             // a window: left, bottom, right, top
    this.win = [a, b, c, d]; this.real = (c - a) / MAXX < 1 / ONE || (d - b) / MAXY < 1 / ONE || a < -16383 / ONE || c > 16383 / ONE || b < -16383 / ONE || d > 16383 / ONE;
    [this.lox, this.loy, this.hix, this.hiy] = [a, b, c, d].map(whole); this.dx = i16(this.hix - this.lox); this.dy = i16(this.hiy - this.loy);
    this.whole = this.maps.map(m => m.map(whole)); this.restart();
  }
  restart() { this.clear(); this.fill(); this.drawn = (this.drawn || 0) + 1; }
  fill() {
    // A key is read in the middle of a step, so the step that was going on finishes with the old number of dots.
    const was = this.wasReal ? this.fn : this.n; if (!this.at) this.limit = this.real === !!this.wasReal ? was : -1; else if (this.real !== !!this.wasReal) this.todo = 0; this.wasReal = this.real;
    const X = this.real ? this.fx : this.x, Y = this.real ? this.fy : this.y; let k = 0; this.iteration = 0; const put = (x, y) => { X[k] = x; Y[k++] = y; }, third = this.real ? v => v / 3 : v => int(v / 3);
    const [lox, loy, hix, hiy, dx, dy] = this.real ? [...this.win, this.win[2] - this.win[0], this.win[3] - this.win[1]] : [this.lox, this.loy, this.hix, this.hiy, this.dx, this.dy];
    if (!this.flock) {
      const a = third(dx), b = third(dy), xs = [lox, lox + a, lox + a + a, hix], ys = [hiy, loy + b + b, loy + b, loy]; for (const y of ys) for (const x of xs) put(x, y);
    } else {                                                     // the steps are cut to whole numbers, so the frame does not quite close
      const p = this.real ? dx / MAXX : int(dx / MAXX), q = this.real ? dy / MAXY : int(dy / MAXY); let x = lox, y = hiy;
      for (let i = 0; i < MAXX; i++, x += p) put(x, y); for (let i = 0; i < MAXY; i++, y -= q) put(x, y); for (let i = 0; i < MAXX; i++, x -= p) put(x, y); for (let i = 0; i < MAXY; i++, y += q) put(x, y);
    }
    if (this.real) this.fn = k; else this.n = k; this.color.fill(15, 0, this.n);                   // the colours are kept with the whole-number dots
  }
  dot(x, y, c) { if (x > MINX && x < 639 && y > 0 && y < 478) { this.fb[y * W + x] = c & 15; return PORT; } return y & 0xffff; }
  place(x, y) {                                                  // window to screen
    if (this.real) { const lim = v => int(Math.max(-32767, Math.min(32767, v))); return [lim(MINX + (x - this.win[0]) * MAXX / (this.win[2] - this.win[0])), lim((this.win[3] - y) * MAXY / (this.win[3] - this.win[1]))]; }
    return [i16(int(i16(x - this.lox) * MAXX / this.dx) + MINX), i16(int(i16(this.hiy - y) * MAXY / this.dy))];
  }
  ink(m, i) {
    const o = this.color[i], a = o & 15, b = o >> 4; let c;
    switch (this.colouring) {
      case 0: return 15;
      case 1: return pick(m);
      case 2: c = this.fb[this.lasty * W + this.lastx] + 1; return c < 2 || c > 13 ? 2 : c === 7 || c === 8 ? 9 : c;
      case 3: this.color[i] = m; return pick((o + m) * 2);
      case 4: return this.color[i] = ring((o + m) * 2);
      case 5: return this.color[i] = ring(o + m % 4 + 1);
      case 6: this.color[i] = (a << 4) | (m % 16); return pick(a ^ b ^ (m % 16));
      case 7: this.color[i] = (a << 4) | (m % 16); return pick(a + b + m % 16);
      default: c = pick((a + 1) * (b + 1) * (m + 1)); this.color[i] = ((a + 1) << 4) | c; return c;
    }
  }
  // One step moves every dot once. The program looks for keys at every 1,024th dot, so a test can stop there: turn(1024).
  turn(most = 1e9) {
    if (this.stopped && !this.once) return; if (this.once) this.once--;
    const { hi, real } = this, X = real ? this.fx : this.x, Y = real ? this.fy : this.y, from = this.at; if (!from) { this.todo = this.limit || (real ? this.fn : this.n); this.limit = 0; }
    const to = Math.min(this.todo, from + most);
    for (let i = from; i < to; i++) {
      const x = X[i], y = Y[i]; let dx = real ? HOME + 16 * i : x & 0xffff;
      if (this.notrace) dx = this.dot(...this.place(x, y), 0);
      const r = this.dice(dx) & 1023; let m = 0; while (r >= hi[m]) m++;
      let u, v; if (real) { const k = this.maps[m]; u = k[0] * x + k[1] * y + k[4]; v = k[2] * x + k[3] * y + k[5]; } else { const k = this.whole[m]; u = i16(times(k[0], x) + times(k[1], y) + k[4]); v = i16(times(k[2], x) + times(k[3], y) + k[5]); }
      X[i] = u; Y[i] = v; if (real || (u >= this.lox && u <= this.hix && v >= this.loy && v <= this.hiy)) [this.lastx, this.lasty] = this.place(u, v);
      const c = this.ink(m, i); if (this.flock || this.iteration > 20) this.dot(this.lastx, this.lasty, c);
    }
    if (to < this.todo) { this.at = to; return; }
    this.at = 0; this.iteration = (this.iteration + 1) & 0xffff; this.steps++;
  }
  loadFile(name) { const f = FILES.find(q => q.name === name); if (!f || !NAMES.includes(name)) return false; this.loaded = name; this.edited = false; this.use(f); return true; }
  go(n) { this.preset = (n + PRESETS.length) % PRESETS.length; this.loaded = null; this.edited = false; this.use(PRESETS[this.preset]); }
  key(k, shift = false) {
    if (k === ' ') { if (!this.stopped) this.stopped = true; else if (shift) this.stopped = false; else this.once++; return; }
    if (k === 'n' || k === 'F3') this.go(this.preset + 1); else if (k === 'N') this.go(this.preset - 1);
    else if (k === 'J' || k === 'j') { this.colouring = (this.colouring + (k === 'J' ? 1 : 8)) % 9; this.restart(); }
    else if (k === 'f' || k === 'F') { this.flock ^= 1; this.restart(); }
    else if (k === 't' || k === 'T') this.notrace ^= 1;
    else if (k === 'r' || k === 'R') this.restart();
  }
}
