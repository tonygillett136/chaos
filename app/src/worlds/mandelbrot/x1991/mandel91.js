// The 1991 Mandelbrot screen: five kinds of picture, drawn in four passes, with a cursor to zoom or to pick a point, and four small pictures of where you were.
//
// Follows "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, released by
// them under the GNU GPL version 3 (github.com/rudyrucker/chaos). This file is a derived work under the same licence.
// Source files followed, in Mandelbrot_Julia_Rudy: MAIN.C (screen, small pictures, mouse), KEYBOARD.C (keys), MAND_2.C (views, zoom,
// the point under the cursor, order of dots, useview), PRESETS.C and FILES.C.
//
// On the rights: SourceReadMe.txt in that repository, by Rudy Rucker (1998 and 2017), says that Autodesk transferred its rights in the product to
// James Gleick when it went out of print, in about 1992, that Gleick agreed to a free release under a GNU licence, and that the code is released under
// the GNU General Public License, version 3. Some of the old files still begin with Autodesk's notice of 1990; the release came after it.
import { BUILTIN, FILES as RAW } from '../model/presets91.js';
import { TYPES, FILLS, SLICES, PALETTE, band, preset, passes } from '../model/rules91.js';
import { ready, countAt, WIDE, HIGH, RATIO } from './count91.js';
import { drawText, button } from '../../pendulum/x1991/panel91.js';
export { PALETTE, TYPES, FILLS, SLICES };

export const W = 640, H = 480, MINX = 88, PRESETS = BUILTIN.map(preset), FILES = RAW.map(preset).map(p => ({ ...p, name: p.name.replace('.FRP', '') }));
const START = { x0: -2.8, x1: 2.8, y0: -2.25, y1: 2.25 }, ZOOM = 0.35, int = Math.trunc, SMALL = [398, 337, 276, 215];
const HOLDS = { mandelbrot: 'mandel', 'cubic mandelbrot': 'cubic', rudy: 'rudy' }, AXES = { UV: 'uv', AB: 'ab', AU: 'au', BV: 'bv', BU: 'bu', AV: 'av' }, OTHER = { UV: 'ab', AB: 'uv', AU: 'bv', BV: 'au', BU: 'av', AV: 'bu' };
const view = o => ({ x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1 }), framed = p => ({ x0: p.x - p.w / 2, x1: p.x + p.w / 2, y0: p.y - RATIO * p.w / 2, y1: p.y + RATIO * p.w / 2 });

/** A number as the C library printed it with %g: so many figures, and no zeros at the end. */
export const figures = (x, n = 6) => { if (!x) return '0'; const e = +x.toExponential(n - 1).split('e')[1]; if (e < -4 || e >= n) { const [m, q] = x.toExponential(n - 1).split('e'); return (m.includes('.') ? m.replace(/\.?0+$/, '') : m) + 'e' + q[0] + q.slice(1).padStart(2, '0'); } const t = x.toFixed(n - 1 - e); return t.includes('.') ? t.replace(/\.?0+$/, '') : t; };

export class Mandel91 {
  constructor() {
    this.fb = new Uint8Array(W * H); this.pic = new Uint8Array(WIDE * HIGH); this.stopped = false; this.once = 0; this.steps = 0; this.preset = -1; this.loaded = null; this.words = '';
    Object.assign(this, { type: 'mandelbrot', fill: 'blank', slice: 'UV', iterations: 50, u: 0.3, v: 0.2, a: 0, b: 0, pick: 0, line: 0, four: 0, wide: 1, narrow: false, wrong: false, newjulia: false });
    this.look(START); this.views = { start: START, mandel: START, cubic: START, rudy: START };
    this.small = []; this.keep = true; this.first = true; this.whole = false; this.box = false; this.panel(); this.home(); this.use();
  }
  get cubic() { return this.type.startsWith('cubic') || this.type === 'rudy'; }
  get julia() { return this.type.endsWith('julia'); }
  get width() { return this.x1 - this.x0; }
  look(v) { Object.assign(this, view(v)); }
  put(x, y, c) { if (x >= 0 && x < W && y >= 0 && y < H) this.fb[y * W + x] = c; }
  rect(x0, y0, x1, y1, c) { for (let y = y0; y <= y1; y++) this.fb.fill(c, y * W + x0, y * W + x1 + 1); }
  frame(a, b, c, d, k) { this.rect(a, b, c, b, k); this.rect(a, d, c, d, k); this.rect(a, b, a, d, k); this.rect(c, b, c, d, k); }
  panel() {
    this.rect(0, 0, 84, 458, 1); this.frame(0, 0, 84, 458, 15); ['F1 HELP ', 'F2 File ', 'F3 Types', 'F4 Tweak', 'F5 Opts '].forEach((t, i) => button(this, [8, 27 * i + 4, 76, 27 * i + 25], t));
    this.rect(8, 139, 76, 180, 8); this.rect(7, 138, 76, 138, 15); this.rect(7, 139, 75, 139, 15); this.rect(7, 138, 7, 181, 15); this.rect(8, 139, 8, 180, 15);
    this.rect(8, 181, 77, 181, 0); this.rect(7, 182, 77, 182, 0); this.rect(76, 139, 77, 182, 0); this.rect(77, 138, 77, 182, 0); drawText(this, 'Alt-X', 22, 141, 15, 8); drawText(this, 'to Exit', 14, 160, 15, 8);
  }
  smalls() {
    SMALL.forEach((y, k) => {
      const s = this.small[k]; this.rect(8, y, 77, y + 56, 0);
      if (s) for (let j = 0; j < 57; j++) { for (let i = 0; i < 70; i++) this.put(8 + i, y + j, s.dots[j * 70 + i]); this.put(78, y + j, 0); }
      this.frame(8, y, 77, y + 56, 15); this.frame(9, y + 1, 76, y + 55, 1);
    });
  }
  say(words) { this.words = words; this.rect(0, 459, 639, 479, 0); drawText(this, words.slice(0, 79), 0, 461, 7, 0); }
  tell() {                                                       // the line at the bottom: nothing, the place of the cursor, or the settings
    if (this.line === 2) {
      const { V } = this, k = V.real ? 1 : V.one, q = V.real ? this : V, f = x => figures(x, 8), at = (p, o) => f(o + (p - o) / 2), name = { julia: 'Julia', mandelbrot: 'Mandelbrot', rudy: 'Rudy', 'cubic julia': 'Cubic Julia', 'cubic mandelbrot': 'Cubic Mandelbrot' }[this.type];
      this.say(`${name} (${at(this.x1, this.x0)} ${at(this.y1, this.y0)}) ${f(this.width)} a=${figures(q.a / k)} b=${figures(q.b / k)} u=${figures(q.u / k)} v=${figures(q.v / k)}`);
    } else if (this.line === 1 && !this.pick) {
      const i = (this.curx - MINX) / WIDE, w = this.width; this.say(`(${figures(this.x0 + i * w)},${figures(this.y1 - this.cury / HIGH * (this.y1 - this.y0))}) [${figures(w * ZOOM)} ${figures(w / ZOOM)}]`);
    } else if (this.line === 1) { const o = { a: this.a, b: this.b, u: this.u, v: this.v }; this.under(o); this.say(`A=${figures(o.a)} B=${figures(o.b)} U=${figures(o.u)} V=${figures(o.v)}`); }
    else this.say('');
  }
  // --- the cursor: a square to zoom, or a square with a diamond cut out to pick a point
  home() { this.move(MINX + (WIDE >> 1), HIGH >> 1); }
  shape(x, y) {
    const d = x - (this.curx - 8), e = y - (this.cury - 8);
    if (!this.pick) return d >= 0 && d < 16 && e >= 0 && e < 16 && (d < 2 || d > 13 || e < 2 || e > 13);
    return d >= 0 && d < 13 && e >= 0 && e < 13 && Math.abs(d - 6) + Math.abs(e - 6) > 5;
  }
  dot(i, j) { const x = i + MINX; this.fb[j * W + x] = this.shape(x, j) ? 15 : this.pic[j * WIDE + i]; }
  redraw(x, y) { for (let j = Math.max(0, y - 8); j < Math.min(HIGH, y + 8); j++) for (let i = Math.max(0, x - MINX - 8); i < Math.min(WIDE, x - MINX + 8); i++) this.dot(i, j); }
  move(x, y) { const { curx, cury } = this; this.curx = Math.max(MINX, Math.min(639, x)); this.cury = Math.max(0, Math.min(HIGH - 1, y)); if (curx !== undefined) this.redraw(curx, cury); this.redraw(this.curx, this.cury); }
  // --- the small pictures: every eighth dot of the picture that is leaving
  note() { return { ...view(this), type: this.type, fill: this.fill, iterations: this.iterations, u: this.u, v: this.v, a: this.a, b: this.b }; }
  save() {
    const dots = new Uint8Array(70 * 57); let from = this.pic;
    if (this.first) { from = new Uint8Array(WIDE * HIGH); const V = ready({ type: 'mandelbrot', fill: 'blank', slice: 'UV', steps: 50, u: 0, v: 0, a: 0, b: 0, ...START }); for (let j = 0; j < HIGH; j += 8) for (let i = 0; i < WIDE; i += 8) from[j * WIDE + i] = band(countAt(V, i, j)); }
    for (let j = 0; j < 57; j++) for (let i = 0; i < 70; i++) dots[j * 70 + i] = i < 69 ? from[8 * j * WIDE + 8 * i] : 0;
    if (this.box) {
      const w = int(ZOOM * 70), h = int(ZOOM * HIGH / 8), sx = int((this.curx - MINX) / 8) - (w >> 1), sy = int(this.cury / 8) - (h >> 1), x0 = Math.max(0, sx), x1 = Math.min(69, sx + w), y0 = Math.max(0, sy), y1 = Math.min(56, sy + h);
      for (let j = y0 + 1; j < y1; j++) dots[j * 70 + x0] = dots[j * 70 + x1] = 15; for (let i = x0; i <= x1; i++) dots[y0 * 70 + i] = dots[y1 * 70 + i] = 15;
    }
    this.small.unshift({ ...this.left, dots }); this.small.length = Math.min(4, this.small.length); this.first = this.box = this.keep = false;
  }
  // --- useview: make the view ready, round it if this is the first narrow one, keep a small picture, clear, begin
  use(words = '', centre = false) {
    if (this.julia) { if (this.newjulia) this.look(this.views.start); this.newjulia = false; } else { this.look(this.views[HOLDS[this.type]]); if (this.four && this.type === 'cubic mandelbrot') this.middle(); }
    const all = () => ({ type: this.type, fill: this.fill, slice: this.slice, steps: this.iterations, u: this.u, v: this.v, a: this.a, b: this.b, ...view(this) }); let V = ready(all()); this.rounded = false;
    if (V.real && !this.narrow) {                                // the program takes the view back from its whole numbers, and loses what they could not hold
      const cut = x => int(x * V.one) / V.one; for (const k of ['x0', 'x1', 'y0', 'y1', 'u', 'v', 'a', 'b']) this[k] = cut(this[k]); this.rounded = true; const R = all(); V = { ...ready(R), R, real: true, dx: (R.x1 - R.x0) / WIDE, dy: (R.y1 - R.y0) / HIGH };
    }
    this.wrong = !V.real && this.narrow && this.type === 'mandelbrot' && this.fill !== 'blank'; this.narrow = V.real; this.V = V;
    if (this.keep && this.left && (this.whole || this.first)) this.save();
    this.whole = false; this.pic.fill(0); this.rect(MINX - 3, 0, 639, HIGH - 1, 0); this.smalls(); if (centre) this.home(); else this.redraw(this.curx, this.cury);
    if (words) this.line = 0; if (words) this.say(words); else this.tell(); this.left = this.note(); this.order = passes(WIDE, HIGH); this.done = this.idle = false; this.work = 0; this.rows = 0; this.pass = 8;
  }
  // Key D: the cubic map is drawn around the two numbers it shows (popview in MAND_2.C)
  middle() { const [p, q] = AXES[this.slice], w = (this.x1 - this.x0) / 2, h = (this.y1 - this.y0) / 2; this.look({ x0: this[p] - w, x1: this[p] + w, y0: this[q] - h, y1: this[q] + h }); this.store(); }
  turn() {
    if (this.done) { this.once = 0; return; }
    if (this.stopped && !this.once) return; const row = this.y;
    do { this.one(); } while (this.stopped && !this.done && this.y === row); if (this.once) this.once--;      // One step is one row of dots
  }
  one() {
    const r = this.order.next(); if (r.done) { this.done = this.idle = this.whole = true; return; }
    const [i, j, size, tile, odd] = r.value; if (tile < 8 && this.pass === 8) this.whole = true; this.pass = tile; this.y = j;
    const n = countAt(this.V, i, j), c = band(n, this.wide), P = this.pic; this.work += (Math.min(n || this.iterations, this.iterations) - this.work) / 64; this.steps++;
    const set = (x, y, k) => { if (x >= 0 && x < WIDE && y >= 0 && y < HIGH) { P[y * WIDE + x] = k; this.dot(x, y); } };
    set(i, j, c); if (size === 2) { set(i + 1, j, c); set(i, j + 1, c); set(i + 1, j + 1, c); }
    else if (tile === 2) { if (!odd) { set(i - 1, j, 0); set(i - 2, j + 1, 0); } else set(i + 1, j - 1, 0); }
  }
  // --- what the keys do
  spot(name) { const v = this.views[name], x = this.curx - MINX, y = this.cury; return [v.x0 + x * (v.x1 - v.x0) / WIDE, v.y0 + (HIGH - y) * (v.y1 - v.y0) / HIGH]; }
  store() { const k = HOLDS[this.type]; if (k) this.views = { ...this.views, [k]: view(this) }; }
  zoom(z) {
    const w = Math.min(5.6, Math.max(1e-13, this.width * z)), h = Math.min(4.5, Math.max(1e-13, (this.y1 - this.y0) * z)), i = this.curx - MINX, j = this.cury;
    const x = (this.x0 * (WIDE - i) + this.x1 * i) / WIDE, y = (this.y1 * (HIGH - j) + this.y0 * j) / HIGH; if (x - w / 2 === x + w / 2 || y - h / 2 === y + h / 2) return;
    this.iterations = int(this.cubic ? Math.max(20, -Math.log10(w) * 60) : Math.max(50, -Math.log10(w) * 120)); this.look({ x0: x - w / 2, x1: x + w / 2, y0: y - h / 2, y1: y + h / 2 }); this.store();
    if (z < 1) this.box = true; this.keep = true; this.use('', true);
  }
  choose() {                                                     // the Julia set of the point under the cursor
    if (!this.julia) this.newjulia = true; const quad = !this.cubic; this.keep = true;
    this.under(this); this.type = quad ? 'julia' : 'cubic julia'; this.use();
  }
  under(o) { const [p, q] = this.cubic ? AXES[this.slice] : 'uv'; [o[p], o[q]] = this.spot(this.cubic ? 'cubic' : 'mandel'); }
  back() {                                                       // from a Julia set to its map, or, on the cubic map, another choice for the two hidden numbers
    if (!this.cubic) { this.type = 'mandelbrot'; return this.use(); }
    this.keep = true; if (!this.julia && this.type !== 'rudy') { const [p, q] = OTHER[this.slice]; this[p] = -0.6 + 1.2 * (this.curx - MINX) / WIDE; this[q] = 0.6 - 1.2 * this.cury / HIGH; } this.type = 'cubic mandelbrot'; this.use();
  }
  load(p, words) {
    Object.assign(this, { type: p.type, fill: p.fill, slice: p.slice, iterations: p.steps, u: p.u, v: p.v, a: p.a, b: p.b }); this.look(framed(p));
    if (HOLDS[p.type]) this.store(); else this.views = { ...this.views, start: view(this) }; this.newjulia = false; this.keep = true;
  }
  go(n) { this.preset = (n + PRESETS.length) % PRESETS.length; this.loaded = null; const p = PRESETS[this.preset]; this.load(p); this.home(); this.use(p.name); }
  loadFile(name) { const p = FILES.find(f => f.name.toUpperCase() === String(name).toUpperCase()); if (!p) return false; this.loaded = p.name; this.preset = -1; this.load(p); this.use(p.name.toLowerCase() + '.FRP'); return true; }
  show(p) { this.preset = -1; this.loaded = null; this.load(p); this.first = true; this.small = []; this.use(p.name || ''); }
  recall(k) { const s = this.small[k]; if (!s) return; const { type, fill, iterations, u, v, a, b } = s; Object.assign(this, { type, fill, iterations, u, v, a, b }); this.look(s); if (HOLDS[type]) this.store(); else this.views = { ...this.views, start: view(this) }; this.newjulia = false; this.keep = true; this.use(); }
  setFill(f) { if (this.julia) return; this.fill = f; this.keep = true; this.use(); }
  setSlice(s) { this.slice = s; this.keep = true; this.use(); }
  setType(t) {
    if (t === 'mandelbrot') { if (this.cubic) { this.views = { ...this.views, mandel: this.views.start }; this.iterations = 50; } this.type = t; }
    else if (t === 'rudy') { this.type = t; this.iterations = 20; }
    else if (t === 'julia') { if (!this.julia) this.newjulia = true; this.type = this.cubic ? 'cubic julia' : 'julia'; }
    else { if (!this.cubic) { this.four = this.a = this.b = this.u = this.v = 0; this.views = { ...this.views, cubic: this.views.start }; this.iterations = 20; } this.type = 'cubic mandelbrot'; }
    this.keep = true; this.use();
  }
  key(k, shift = false) {
    if (k === ' ') { if (!this.stopped) this.stopped = true; else if (shift) this.stopped = false; else this.once++; return; }
    const d = 0.02 * this.width, arrows = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] };
    if (arrows[k]) { this.move(this.curx + arrows[k][0], this.cury + arrows[k][1]); if (this.line === 1) this.tell(); }
    else if (k === '+') this.go(Math.max(0, this.preset) + 1); else if (k === '-') this.go(Math.max(0, this.preset) - 1);
    else if (k === 'm') this.setType('mandelbrot'); else if (k === 'j') this.setType('julia'); else if (k === 'e') this.setType('cubic mandelbrot'); else if (k === 'r') this.setType('rudy');
    else if (k === 'n' || k === 'f' || k === 's') { if (k === (this.type === 'rudy' ? 's' : this.cubic ? 'f' : 'n')) { this.fill = FILLS[(FILLS.indexOf(this.fill) + 1) % 3]; this.keep = true; this.use(); } }
    else if (k === 'l' || k === 'L') this.setSlice(SLICES[(SLICES.indexOf(this.slice) + (k === 'L' ? 1 : 5)) % 6]);
    else if ('uUvV'.includes(k) || 'aAbB'.includes(k) && this.cubic && this.type !== 'rudy') { this[k.toLowerCase()] += k === k.toLowerCase() ? -d : d; this.keep = true; this.use(); }
    else if (k === 'x') { this.pick ^= 1; this.redraw(this.curx, this.cury); this.tell(); }
    else if (k === 'Insert') { if (this.pick) this.choose(); else this.zoom(ZOOM); } else if (k === 'Delete') { if (this.pick) this.back(); else this.zoom(1 / ZOOM); }
    else if (k === 'i') { this.line = (this.line + 1) % 3; this.tell(); }
    else if (k === 'c') { Object.assign(this, { type: this.cubic ? 'cubic mandelbrot' : 'mandelbrot', fill: 'blank', slice: 'UV', u: 0, v: 0, a: 0, b: 0, wide: 1, newjulia: false }); this.key('Alt+C'); }
    else if (k === 'd') this.four ^= 1;                                                                 // nothing is drawn again until something else asks for it
    else if (k === 'fewer' || k === 'more') {                                                           // only the dots still to come use the new number
      const n = this.iterations; this.iterations = k === 'more' ? n === 10 ? 15 : n < 50 ? n + 10 : n < 200 ? n + 50 : n < 32600 ? n + 100 : n : n > 200 ? n - 100 : n > 50 ? n - 50 : n > 10 ? n - 10 : 10;
      this.V.R.steps = this.iterations; this.left.iterations = this.iterations; this.tell();
    } else if (k === 'w' || k === 'W') {                                                                // the old program went on and read past the end of its numbers
      const w = k === 'w' ? Math.max(0.001, this.wide / 2) : this.wide * 2; if (w * this.iterations >= 32000) return; this.wide = w; this.keep = true; this.use();
    }
    else if (k === 'Alt+C') { this.four = 0; this.look(START); this.views = { start: START, mandel: START, cubic: START, rudy: START }; this.iterations = this.cubic ? 20 : 50; this.keep = true; this.use(); }
  }
  click(x, y, right = false) {
    if (x < MINX) { const k = SMALL.findIndex(t => y >= t && y <= t + 56); if (k >= 0 && x >= 8 && x <= 77) this.recall(k); return; }
    if (y >= HIGH) return; this.move(x, y); this.key(right ? 'Delete' : 'Insert');
  }
}
