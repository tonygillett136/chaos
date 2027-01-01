// The 1991 Strange Attractors screen: its seven displays, its keys and its files, drawn as the original drew them, faults included.
//
// Follows "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, released by
// them under the GNU GPL version 3 (github.com/rudyrucker/chaos). This file is a derived work under the same licence.
// Source files followed: Strange_Attractors/MAIN.C (main loop), ATTR_2.C (lines, window, status line), YORKE.C, HENON.C, LORENZ.C,
// LOGISTIC.C, OVER.C (windows and flocks), KEYBOARD.C (keys), FILES.C (loading), STAMP.C (small pictures), MENUS.C (left column),
// JGRAPH.C (cursor) and ATTRACA9.ASM (pixels, dice). Faults are kept on purpose; faults91.js names them.
//
// On the rights: SourceReadMe.txt in that repository, by Rudy Rucker (1998 and 2017), says that Autodesk transferred its rights in the product to
// James Gleick when it went out of print, in about 1992, that Gleick agreed to a free release under a GNU licence, and that the code is released under
// the GNU General Public License, version 3. Some of the old files still begin with Autodesk's notice of 1990; the release came after it.
import { BLACK, BLUE, WHITE, LIGHTGRAY } from '../../pendulum/x1991/data91.js';
import { drawText, button } from '../../pendulum/x1991/panel91.js';
import { FILES } from './files91.js';
import { sin, cos } from './sine91.js';

export const W = 640, H = 480;
const MINX = 80, MAXX = 560, MAXY = 459;                       // the picture is columns 81 to 639, rows 0 to 459
const PI = 3.14159265358979, TWOPI = 2 * PI, LOGSTART = 0.217, MAXFLOCK = 80;
const LOGISTIC = 1, HENON = 2, LORENZ = 3, YORKE = 4;
const COLOURS = [2, 3, 5, 6, 9, 10, 11, 12, 13, 14];
const colorize = x => COLOURS[x % 10];
const i16 = x => (x << 16) >> 16;                              // whole numbers were 16 bits wide and wrapped round
const int = x => i16(Math.trunc(x) % 65536);
const abs = x => x > 0 ? x : i16(-x);

const STAMP = [5, 413, 74, 471], STAMPS = [0, 1, 2].map(i => [5, 413 - 63 * (i + 1), 74, 471 - 63 * (i + 1)]);
const SX = 69 / MAXX, SY = 58 / MAXY;                          // screen to small picture

const WINDOWS = { [LOGISTIC]: [0, 3.999, 0, 1, 0, 1], [HENON]: [-1.5, 1.5, -1, 1, 0, 1],
  [LORENZ]: [-30.0047, 31, -40.0022, 31, -3.00461, 70], [YORKE]: [0, 1, 0, 1, 0, 1] };
const EPS1 = 1 / (4 * PI);
const YORKES = [[0.48566516831488, 0.90519373301868, 0.5, EPS1], [0.42, 0.3, 0.6], [0.3356, 0.4160, 0.6],
  [0.38051254310267, 0.83337639800084, 0.75], [0.45921779763739, 0.53968253968254, 0.5, EPS1]];
const fmt = x => String(+x.toPrecision(6));                    // C's %g, for the sizes that occur here

export class Attract91 {
  constructor({ dx = 0 } = {}) {
    this.fb = new Uint8Array(W * H);
    this.dx = dx;                                              // what the dice found lying in register DX: see dice()
    this.shiftregister = 17; this.count = 0;
    Object.assign(this, { dimension: LORENZ, axis: 'y', fly: false, fancy: 0, tracetype: 1, tritrace: 1, flocktype: 1, trihedroncount: 3,
      ribbonlength: 40, ribbonindex: 0, ribbonfull: 0, trihedronon: 0, topology: 0, yorkenumber: 0, statusline: 0, stopped: 0, delay: 0,
      fha: 4.8 / PI, omega1: YORKES[0][0], omega2: YORKES[0][1], epsilon: 0.5, epsbar: EPS1, humpspot: 0.5, humpshift: 1, lvfx: 3.8,
      dt: 0.01, dt2: 0.005, dt6: 0.01 / 6, stdstart: 1, stdstop: 16, launch: 0, logstartval: LOGSTART, iteration: 0, long: 0, next: 0,
      steps: 0, once: false, curx: 0, cury: 0, cursor: null, view1: null, everinMap: false, stamping: 1 });
    this.flock2 = { n: 0, atom: [], color: [], release: [] }; this.flock3 = { n: 0, atom: [], color: [], release: [] };
    this.flock1 = new Float64Array(640); this.saviour = new Int16Array(560 * 30);
    this.ribbon = Array.from({ length: 128 }, () => []);
    this.oldtangent = Array.from({ length: MAXFLOCK }, () => [0, 0, 0]); this.tips = Array.from({ length: MAXFLOCK }, () => ({ t: [0, 0, 0, 0], n: [0, 0, 0, 0], b: [0, 0, 0, 0] }));
    this.viewspot = this.flyspot = [0, 0, 0]; this.viewframe = this.flyframe = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    this.log = { color: 14, bout: 0, y: 0, pixely: 0, strip: 0, sweep: 0 };
    this.hump = new Int16Array(640); this.line = new Int16Array(640); this.loaded = null;
    this.installmode(); this.drawButtons();
    this.setwindow(1); this.fillflock(); this.flock3.n = 9;
    this.curx = MINX + MAXX / 2; this.cury = MAXY >> 1; this.drawcursor();
  }

  // ---- pixels (ATTRACA9.ASM), lines and the small picture (ATTR_2.C) ----
  put(x, y, c) { if (x >= 0 && x < W && y >= 0 && y < H) this.fb[y * W + x] = c; }
  rect(x0, y0, x1, y1, c) { for (let y = y0; y <= y1; y++) this.fb.fill(c, y * W + x0, y * W + x1 + 1); }
  dot(x, y, c) { if (x > MINX && x < W && y >= 0 && y <= MAXY) this.fb[y * W + x] = c; }
  sdot(x, y, c) { if (x > STAMP[0] && x < STAMP[2] && y > STAMP[1] && y < STAMP[3]) this.fb[y * W + x] = c; }
  toStamp(x, y) { return [int(i16(x - 80) * SX + 5), int(y * SY + STAMP[1])]; }
  Pix(x, y, c) { this.dot(x, y, c); this.sdot(...this.toStamp(x, y), c); }
  Bres(x1, y1, x2, y2, c, width = 1) {
    if (crosses(x1, y1, x2, y2, MINX, 0, 639, MAXY)) {
      const hidden = this.cursor && crosses(x1, y1, x2, y2, this.cursor.x, this.cursor.y, this.cursor.x + 7, this.cursor.y + 7);
      if (hidden) this.erasecursor();
      trace(x1, y1, x2, y2, width, (x, y) => this.dot(x, y, c));
      if (hidden) this.drawcursor();
    }
    const [a, b] = this.toStamp(x1, y1), [d, e] = this.toStamp(x2, y2);
    if (crosses(a, b, d, e, ...STAMP)) trace(a, b, d, e, 1, (x, y) => this.sdot(x, y, c));
  }
  erasecursor() {
    const k = this.cursor; if (!k) return;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) this.put(k.x + x, k.y + y, k.patch[y * 8 + x]);
    this.cursor = null;
  }
  drawcursor() {
    this.erasecursor();
    const x0 = this.curx, y0 = this.cury, patch = [];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) patch.push(this.fb[(y0 + y) * W + x0 + x] ?? 0);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) this.put(x0 + x, y0 + y, x < 7 - y ? WHITE : BLACK);
    this.cursor = { x: x0, y: y0, patch };
  }
  drawButtons() {                                              // MENUS.C DrawButtons
    const frame = ([a, b, c, d]) => { this.rect(a, b, c, b, WHITE); this.rect(a, d, c, d, WHITE); this.rect(a, b, a, d, WHITE); this.rect(c, b, c, d, WHITE); };
    this.rect(0, 0, 79, 479, BLUE); frame([0, 0, 79, 479]);
    ['F1 HELP ', 'F2 File ', 'F3 Types', 'F4 Tweak', 'F5 Opts '].forEach((t, i) => button(this, [4, 28 * i + 4, 76, 28 * i + 27], t));
    button(this, [4, 148, 76, 190], '');
    this.rect(3, 147, 77, 147, WHITE); this.rect(3, 147, 3, 191, WHITE); this.rect(3, 191, 77, 191, BLACK); this.rect(77, 147, 77, 191, BLACK);
    drawText(this, 'Alt-X', 20, 150, WHITE, 8); drawText(this, 'to Exit', 12, 169, WHITE, 8);
    for (const r of STAMPS) { this.rect(...r, BLACK); frame(r); }
    this.rect(...STAMP, BLACK);
  }
  slide() {                                                    // STAMP.C slide_stamps: the small pictures move up one
    if (!this.stamping) return;
    const copy = (a, b) => { for (let y = 0; y <= a[3] - a[1]; y++) this.fb.copyWithin((b[1] + y) * W + b[0], (a[1] + y) * W + a[0], (a[1] + y) * W + a[2] + 1);
      this.rect(b[0], b[1], b[2], b[1], WHITE); this.rect(b[0], b[3], b[2], b[3], WHITE); this.rect(b[0], b[1], b[0], b[3], WHITE); this.rect(b[2], b[1], b[2], b[3], WHITE); };
    copy(STAMPS[1], STAMPS[2]); copy(STAMPS[0], STAMPS[1]); copy(STAMP, STAMPS[0]);
  }
  installmode() {
    if (this.curx > MINX) this.erasecursor();
    this.rect(MINX, 0, 639, 479, BLACK); this.rect(...STAMP, BLACK);
    this.announce();
    if (this.curx > MINX) this.drawcursor();
  }
  status() {
    const r3 = x => fmt(int(x * 1000 + (x < 0 ? -0.5 : 0.5)) / 1000);
    switch (this.dimension) {
      case LOGISTIC: return this.tracetype <= 0 ? `Logistic Map: humpspot=${r3(this.humpspot)}`
        : `Logistic ${this.tracetype === 1 ? 'Pulse' : 'Hump'}: humpspot=${r3(this.humpspot)}, chaoticity=${r3(this.lvfx)}`;
      case HENON: return this.fancy ? `Hénon: chaoticity=${r3(this.fha)}` : 'Hénon Horseshoe';
      case LORENZ: { const i = int(1 / this.dt + 0.5); return this.fly ? `Lorenz: fly's eye view,accuracy=${i}` : `Lorenz: axis=${this.axis},accuracy=${i}`; }
      default: return `Yorke: topology=${['Torus', 'Klein', 'Projective'][this.topology]},chaoticity=${r3(this.epsilon)}`;
    }
  }
  announce() {
    const s = (this.statusline ? this.status() : '') + (this.stopped ? ' [Stopped]' : '');
    this.rect(MINX + 4, 461, 639, 479, BLACK);
    drawText(this, s, MINX + 4, 461, LIGHTGRAY, BLACK);
  }

  // The dice: a row of 16 cells with a rule applied, mixed with whatever the last piece of program had left in register DX.
  dice() {
    const s = this.shiftregister, dx = ((this.dx << 1) | (this.dx >> 15)) & 0xffff;
    this.dx = dx;
    this.shiftregister = ((s | dx) ^ ((s >> 1) | (s << 15)) ^ this.count) & 0xffff; this.count = (this.count + 1) & 0xffff;
    return i16(this.shiftregister);
  }

  // ---- windows and flocks (OVER.C) ----
  setwindow(start) {
    if (start) {
      [this.flox, this.fhix, this.floy, this.fhiy, this.floz, this.fhiz] = WINDOWS[this.dimension];
      this.startdx = this.fhix - this.flox; this.startdy = this.fhiy - this.floy;
      this.startcx = this.flox + this.startdx / 2; this.startcy = this.floy + this.startdy / 2;
    }
    this.fdx = this.fhix - this.flox; this.fdy = this.fhiy - this.floy; this.fdz = this.fhiz - this.floz;
    this.xscale = MAXX / this.fdx; this.yscale = MAXY / this.fdy; this.zscale = MAXY / this.fdz; this.xyscale = MAXX / this.fdy;
    this.fcx = this.flox + this.fdx / 2; this.fcy = this.floy + this.fdy / 2; this.fcz = this.floz + this.fdz / 2;
    if (this.dimension === LOGISTIC && !this.tracetype) {
      this.pixelx = MINX; this.fx = this.flox; this.fxstep = this.fdx / MAXX; this.fystep = this.fdy / MAXY;
      this.startlog = this.stdstart; this.stoplog = this.stdstop;
    }
    if (this.dimension === LORENZ) {
      this.pcentx = Math.min(this.flox, 1.5 * -30.0047); this.pcenty = Math.min(this.floy, 1.5 * -40.0022); this.pcentz = Math.min(this.floz, 1.5 * -3.00461);
      this.pcentfly = Math.min(this.pcentx, this.pcenty); this.pcanvasz = (-3.00461 + 70) / 2;
    }
    this.launch = 1; this.ribbonindex = this.ribbonfull = 0; this.long = 0;
  }
  fillflock() {
    if (this.dimension === LOGISTIC) this.flock1.fill(LOGSTART);
    this.long = 0;
    const two = this.dimension === YORKE || this.dimension === HENON;
    if (this.flocktype === 0) {
      if (two) this.flock2 = { n: 1, atom: [[0.51, 0.001]], color: [15], release: [0] };
      if (this.dimension === LORENZ) this.flock3 = { n: 1, atom: [[0.1, 1, 0.1]], color: [15], release: [0] };
    } else if (two) {
      if (this.flocktype === 1) { this.dots2(0.03, 2); if (!this.fancy) { this.flock2.n = 2; this.flock2.color[0] = colorize(2); this.flock2.color[1] = colorize(13); } }
      else this.dots2(0.01, this.fancy ? 8 : 4);
    } else if (this.dimension === LORENZ) this.flocktype === 1 ? this.dots3(0.03, 3) : this.dots3(0.001, 4);
    this.ribbonindex = this.ribbonfull = 0;
    this.cosa = cos(this.fha * PI / 4); this.sina = sin(this.fha * PI / 4);
    if (two) this.count = 0;
  }
  dots2(ds, dots) {
    const xi = ds * (this.fancy ? this.fdx : this.startdx), yi = ds * (this.fancy ? this.fdy : this.startdy), atom = [];
    // Meant to start the flock at the cursor. The first line forgets the 80 columns of buttons and the second has its sign wrong.
    let y = this.fancy ? this.fhiy + (this.fhiy - this.floy) * this.cury / MAXY : this.startcy;
    for (let k = 0; k < dots; k++, y += yi) {
      let x = this.fancy ? this.flox + (this.fhix - this.flox) * this.curx / MAXX : this.startcx;
      for (let j = 0; j < dots; j++, x += xi) atom.push([x, y]);
    }
    this.flock2 = { n: dots * dots, atom, color: atom.map((_, i) => colorize(i)), release: atom.map(() => 0) };
  }
  dots3(ds, dots) {
    const atom = []; let z = this.fcz;
    for (let l = 0; l < dots; l++, z += ds * this.fdz) { let y = this.fcy;
      for (let k = 0; k < dots; k++, y += ds * this.fdy) { let x = this.fcx; for (let j = 0; j < dots; j++, x += ds * this.fdx) atom.push([x, y, z]); } }
    this.flock3 = { n: atom.length, atom, color: atom.map((_, i) => colorize(i)), release: atom.map(() => 0) };
  }

  // ---- one turn of the main loop (MAIN.C) ----
  turn() {
    if (!this.stopped || this.once) { this.step(); this.steps++; }
    this.once = false;
    this.iteration = (this.iteration + 1) & 0xffff; this.long++;
    if (this.long !== this.next) return;
    if (this.dimension === HENON) {
      const f = this.flock2; f.n++;
      this.next = f.atom[f.n + 1]?.[0] !== -9999 ? f.release[f.n + 1] ?? 0 : 0;
    } else if (this.dimension === LORENZ) {                    // the next point of a loaded flock is let go
      const f = this.flock3, n = f.n++;
      this.next = f.atom[f.n]?.[0] !== -9999 ? f.release[f.n] ?? 0 : 0;
      const p = this.project(f.atom[n]);
      for (let i = 0; i < this.ribbonlength; i++) this.ribbon[i][n] = p;
      this.trihedroncount++;
    }
  }
  step() { this.dimension === LOGISTIC ? this.logistic() : this.dimension === LORENZ ? this.lorenz() : this.flat(); }

  // Yorke and Hénon share their drawing: a dot for each point, and a line with a tail when the trails are on.
  flat() {
    const f = this.flock2; let k = this.ribbonindex;
    for (let i = 0; i < f.n; i++) {
      this.c = f.color[i] & 15;                                // an added point takes the last colour plus 4, and the screen kept only four bits of it
      const s = f.atom[i], t = this.dimension === YORKE ? this.yorke(s) : this.henon(s), c = this.c;
      f.atom[i] = t;
      const q = this.convert(t);
      this.Pix(q[0], q[1], c);
      if (this.tracetype) { const p = this.convert(s); this.Bres(...p, ...q, c); k = this.tail(i, p, q); }
    }
    if (this.tracetype) { this.ribbonindex = k; if (!k) this.ribbonfull = 1; }
  }
  convert([x, y]) { return [int((x - this.flox) * this.xscale + MINX), int((this.fhiy - y) * this.yscale)]; }
  tail(i, p, q) {
    const R = this.ribbon, j = this.ribbonindex;
    if (!this.ribbonfull && !j) { R[0][i] = p; R[1][i] = q; return 2; }
    const k = j + 1 === this.ribbonlength ? 0 : j + 1;
    if (this.ribbonfull) this.Bres(...(R[j][i] || [0, 0]), ...(R[k][i] || [0, 0]), BLACK);
    R[j][i] = q; return k;
  }
  yorke([x, y]) {
    const s = sin, e = this.epsbar; let xw = 0, yw = 0;
    let u = x + this.omega1 + e * (-0.26813663648754 * s(TWOPI * (x + 0.98546084298505)) + -0.91067559396390 * s(TWOPI * (y + 0.50446045609351))
      + 0.31172026382793 * s(TWOPI * (x + y + 0.94707472523078)) + -0.04003977835470 * s(TWOPI * (x - y + 0.23350105508507)));
    if (u > 1) { xw = Math.trunc(u); u -= xw; }
    if (u < 0) { xw = 1 + Math.trunc(u); u += xw; }
    let v = y + this.omega2 + e * (0.08818611671542 * s(TWOPI * (x + 0.99030722865609)) + -0.56502889980448 * s(TWOPI * (y + 0.33630697012268))
      + 0.16299548727086 * s(TWOPI * (x + y + 0.29804921230971)) + -0.80398881978155 * s(TWOPI * (x - y + 0.15506467277737)));
    if (v > 1) { yw = Math.trunc(v); v -= yw; }
    if (v < 0) { yw = 1 + Math.trunc(v); v += yw; }
    if (this.topology) { if (yw & 1) u = 1 - u; if (this.topology === 2 && xw & 1) v = 1 - v; }
    return [u, v];
  }
  henon([x, y]) {
    let u, v;
    if (this.fancy) { const d = y - x * x; u = this.cosa * x - this.sina * d; v = this.sina * x + this.cosa * d; }
    else { u = 1 + y - 1.4 * x * x; v = 0.3 * x; }
    // A point that has run away is thrown back somewhere random and drawn black once. The test cuts off the fraction first, which
    // leaves register DX holding the sign: all ones or all noughts. So these dice can be thrown again exactly.
    let n = int(u); if (abs(n) > 20) { this.dx = n < 0 ? 0xffff : 0; u = this.fcx + this.dice() * (this.fdx / 65536); this.c = BLACK; }
    n = int(v); if (abs(n) > 20) { this.dx = n < 0 ? 0xffff : 0; v = this.fcy + this.dice() * (this.fdy / 65536); this.c = BLACK; }
    return [u, v];
  }

  rk4([x, y, z]) {
    const { dt, dt2, dt6 } = this, f = (x, y, z) => [10 * (y - x), (28 - z) * x - y, (-8 / 3) * z + x * y];
    const a = f(x, y, z), b = f(x + a[0] * dt2, y + a[1] * dt2, z + a[2] * dt2), c = f(x + b[0] * dt2, y + b[1] * dt2, z + b[2] * dt2);
    const d = f(x + c[0] * dt, y + c[1] * dt, z + c[2] * dt);
    const m = this.newdr = [0, 1, 2].map(i => dt6 * (a[i] + 2 * (b[i] + c[i]) + d[i])), t = [x + m[0], y + m[1], z + m[2]];
    if (Math.abs(t[0]) > 1000) { t[0] = this.fcx + this.fdx * this.dice() / 65536; this.c = BLACK; }
    if (Math.abs(t[1]) > 1000) { t[1] = this.fcy + this.fdy * this.dice() / 65536; this.c = BLACK; }
    if (Math.abs(t[2]) > 1000) { t[2] = this.fcy + this.fdy * this.dice() / 65536; this.c = BLACK; }   // y's centre, for z: as it was
    return t;
  }
  project(w) {
    let p;
    if (this.fly) {
      const t = [0, 1, 2].map(i => w[i] - this.viewspot[i]), dot = a => t[0] * a[0] + t[1] * a[1] + t[2] * a[2], [n, b, g] = this.viewframe;
      p = this.pcentfly / (this.pcentfly - dot(g));
      return [int(this.xscale * (p * dot(n) - this.flox) + MINX), int(this.yscale * (this.fhiy - p * dot(b)))];
    }
    if (this.axis === 'x') { p = this.pcentx / (this.pcentx - w[0]); return [int(this.xyscale * (p * w[1] - this.floy) + MINX), int(this.zscale * (this.fhiz - p * w[2]))]; }
    if (this.axis === 'y') { p = this.pcenty / (this.pcenty - w[1]); return [int(this.xscale * (p * w[0] - this.flox) + MINX), int(this.zscale * (this.fhiz - p * w[2]))]; }
    p = (this.pcentz - this.pcanvasz) / (this.pcentz - w[2]);
    return [int(this.xscale * (p * w[0] - this.flox) + MINX), int(this.yscale * (this.fhiy - p * w[1]))];
  }
  lorenz() {
    const f = this.flock3, R = this.ribbon; let k = this.ribbonindex;
    for (let i = 0; i < f.n; i++) {
      const fw = f.atom[i]; this.c = f.color[i];
      const fz = f.atom[i] = this.rk4(fw), p = this.project(fw), q = this.project(fz), c = this.c;
      if (i < f.n - this.trihedroncount) { this.Bres(...p, ...q, c); if (this.tracetype) k = this.tail(i, p, q); }
      else { this.aeroplane(i, fz, q); if (this.tritrace) k = this.planetail(i, p, q, f.color[i], R); }
    }
    if (this.tracetype) { this.ribbonindex = k; if (!k) this.ribbonfull = 1; }
  }
  aeroplane(i, fz, q) {                                        // three short bars: along the path, towards the bend, and across both
    const unit = v => { const n = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); return n ? [v[0] / n, v[1] / n, v[2] / n] : null; };
    const T = unit(this.newdr) || [NaN, NaN, NaN], o = this.oldtangent[i], raw = [T[0] - o[0], T[1] - o[1], T[2] - o[2]], N = unit(raw) || raw;
    this.oldtangent[i] = T;
    const B = unit([T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]]);
    if (N === raw || !B) return;
    const tip = this.tips[i];
    if (this.trihedronon) for (const a of [tip.n, tip.b, tip.t]) this.Bres(...a, BLACK, 2);
    if (i === this.flock3.n - 1) { this.flyspot = fz; this.flyframe = [N, B, T]; this.trihedronon = 1; }
    const bar = v => { const e = this.project([2 * v[0] + fz[0], 2 * v[1] + fz[1], 2 * v[2] + fz[2]]); return [i16(q[0] + q[0] - e[0]), i16(q[1] + q[1] - e[1]), ...e]; };
    this.tips[i] = { t: bar(T), n: bar(N), b: bar(B) };
    const c = this.c = this.flock3.color[i], n = this.tips[i];
    this.Bres(...n.t, c, 2); this.Bres(...n.n, colorize(c + 5), 2); this.Bres(...n.b, colorize(c + 10), 2);
  }
  planetail(i, p, q, _, R) {
    const j = this.ribbonindex, L = this.ribbonlength, c = this.c, seg = (a, b, col) => this.Bres(...(R[a][i] || [0, 0]), ...(R[b][i] || [0, 0]), col);
    if (!this.ribbonfull && !j) { R[0][i] = p; R[1][i] = q; return 2; }
    let k = j + 1;
    if (k === L) { k = 0; if (!this.ribbonfull) for (let l = 0; l < L - 2; l++) seg(l, l + 1, c); }
    if (this.ribbonfull) { seg(j, k, BLACK); const l = (j + L - 8) % L; seg(l, (l + 1) % L, c); }
    R[j][i] = q; return k;
  }

  // ---- the logistic map three ways (LOGISTIC.C) ----
  image(r, y) {
    if (!this.fancy) return r * y * (1 - y);
    if (y <= 0) return 0;
    let z = Math.pow(y, this.humpshift); z = r * z * (1 - z);
    return z <= 0 ? 0 : Math.pow(z, 1 / this.humpshift);
  }
  logistic() { const s = this.log; if (!this.tracetype) this.map(s); else if (this.tracetype === 1) this.pulse(s); else this.humpline(s); }
  map(s) {
    this.everinMap = true;
    const last = this.stdstart < 20 ? 0 : this.stdstart < 50 ? 3 : 10;
    if (this.launch) {
      this.setwindow(0); this.launch = 0; s.sweep = 0; this.pixelx = MINX; this.fillflock(); this.delay = 0;
      if (Math.abs(this.humpspot - 0.5) < 0.01) { this.fancy = 0; this.humpspot = 0.5; }
    }
    if (this.pixelx >= 639) { this.startlog = 0; this.stoplog = Math.max(20, this.stdstart); this.pixelx = MINX; this.fx = this.flox; s.sweep++; return; }
    const x = this.pixelx, base = (x - MINX) * 30;
    if (s.sweep > 0 && s.sweep < last) for (let j = 0, was = -1; j < this.stoplog - this.startlog && j < 30; j++) {
      const y = this.saviour[base + j]; if (y !== was && y >= 0 && y <= MAXY) this.Pix(x, y, BLACK); was = y;
    }
    let y = this.flock1[x], j = 0, i = 0, lasty = -1;
    while (j++ < this.startlog) y = this.image(this.fx, y);
    while (j++ < this.stoplog) {
      y = this.image(this.fx, y);
      const py = int(MAXY - (y - this.floy) / this.fystep);
      if (py !== lasty && py <= MAXY && py >= 0) { s.color = colorize(j); this.Pix(x, py, s.color); }
      lasty = py; if (i < 30) this.saviour[base + i++] = py;
    }
    this.flock1[x] = y; this.fx += this.fxstep; this.pixelx++;
  }
  pulse(s) {
    if (this.launch) {
      this.pixelx = MINX; s.y = this.logstartval; s.pixely = int(MAXY * (1 - s.y) / 3);
      this.installmode(); this.dx = 0x3c4; s.bout = colorize(this.dice() & 0xffff); s.strip = 1; this.launch = 0;
    }
    const top = [0, 153, 306][s.strip - 1], end = [153, 306, 459][s.strip - 1], x = this.pixelx + 7;
    for (let i = this.pixelx + 1; i <= x; i++) this.Bres(i, top, i, end, BLACK);
    const y = this.image(this.lvfx, s.y), py = int(top + MAXY * (1 - y) / 3);
    this.Bres(this.pixelx, s.pixely, x, py, s.color);
    this.pixelx = x; s.y = y; s.pixely = py;
    if (x >= 632) { s.strip = s.strip % 3 + 1; this.pixelx = MINX; s.pixely = int([0, 153, 306][s.strip - 1] + MAXY * (1 - y) / 3); }
  }
  humpline(s) {
    if (this.launch) {
      this.installmode();
      for (let x = MINX; x < 640; x++) {
        const u = (x - MINX) / MAXX;
        this.Pix(x, this.hump[x] = int(MAXY * (1 - this.image(this.lvfx, u))), 1);
        this.Pix(x, this.line[x] = int(MAXY * (1 - u)), 7);
      }
      s.y = this.logstartval; this.pixelx = int(s.y * MAXX + MINX); s.pixely = MAXY; this.dice(); this.iteration = 0; this.launch = 0;
    }
    s.y = this.image(this.lvfx, s.y);
    const py = int(MAXY * (1 - s.y)), px = int(MINX + s.y * MAXX);
    this.Bres(this.pixelx, s.pixely, this.pixelx, py, colorize(++s.bout));
    this.Bres(this.pixelx, py, px, py, s.color = colorize(++s.bout));
    this.pixelx = px; s.pixely = py;
  }

  // ---- the keys (KEYBOARD.C) ----
  key(k, shift = false) {
    const dim = this.dimension, reset = () => { this.ribbonindex = this.ribbonfull = 0; }, both = c => c.toLowerCase();
    if (k === ' ') { if (!this.stopped) { this.stopped = 1; this.announce(); } else if (shift) { this.stopped = 0; this.announce(); } else this.once = true; }
    else if (k === 'alt+i') { this.statusline ^= 1; this.announce(); }
    else if (both(k) === 'd') this.nextDisplay();
    else if (both(k) === 'n') {
      if (dim === LOGISTIC) return;
      this.slide();
      if (dim === HENON) this.fancy ^= 1;
      if (dim === YORKE) { if (k === 'N') this.yorkenumber = -1; this.nextYorke(); }
      this.installmode(); this.fillflock(); this.setwindow(0);
    } else if (both(k) === 't') this.trails();
    else if (both(k) === 'v') {
      if (dim === LOGISTIC) return;
      this.slide(); this.flocktype = (this.flocktype + 1) % 3; this.installmode(); this.fillflock(); this.trihedronon = 0; this.trihedroncount = 0;
    } else if ('xyzXYZ'.includes(k)) {
      if (dim !== LORENZ) return;
      this.slide(); this.fly = false; this.axis = both(k); this.installmode(); reset(); this.trihedronon = 0;
    } else if (both(k) === 'w') {
      if (dim === LORENZ) { this.slide(); this.fly = true; this.viewspot = this.flyspot; this.viewframe = this.flyframe; reset(); this.trihedronon = 0; this.installmode(); }
      else if (dim === YORKE) { this.slide(); this.topology = (this.topology + 1) % 3; this.installmode(); this.fillflock(); }
      this.axis = 'w';
    } else if ('abcABC'.includes(k)) this.chaoticity([0.1, 0.01, 0.001]['abc'.indexOf(both(k))], k < 'a' ? 1 : -1);
    else if (both(k) === 'o') {
      if (dim !== LOGISTIC) return;
      this.slide(); this.fancy = 1; this.humpspot = Math.min(0.9, Math.max(0.1, this.humpspot + (k === 'O' ? 0.1 : -0.1)));
      if (Math.abs(this.humpspot - 0.5) < 0.01) { this.fancy = 0; this.humpspot = 0.5; }
      this.humpshift = Math.log(0.5) / Math.log(this.humpspot); this.launch = 1;
      if (!this.tracetype) this.installmode();
      this.fillflock();
    } else if (both(k) === 'u') {
      if (dim === HENON || dim === YORKE) return;
      this.slide();
      if (dim === LOGISTIC) { this.stdstart = Math.max(1, this.stdstart - (k === 'U' ? -20 : 20)); this.stdstop = Math.max(20, this.stdstart * 2); }
      else { this.dt = Math.max(0.001, Math.min(0.1, this.dt * (k === 'U' ? 1 / 1.3 : 1.3))); this.dt2 = this.dt / 2; this.dt6 = this.dt / 6; }
      this.announce();
    } else if (both(k) === 'l') {
      if (dim === LOGISTIC || (dim !== LORENZ && !this.tracetype)) return;
      this.slide(); this.ribbonlength = Math.max(4, Math.min(128, Math.trunc(this.ribbonlength * (k === 'L' ? 2 : 0.5))));
      if (dim === LORENZ && this.trihedroncount > 1 && this.tritrace === 1 && this.ribbonlength < 16) this.ribbonlength = 16;
      reset(); this.trihedronon = 0; this.installmode();
    } else if (both(k) === 's') { if (dim === LORENZ) { this.tritrace ^= 1; reset(); } }
    else if (both(k) === 'f') {
      this.slide(); this.addflock();
      if (dim === LORENZ) { this.ribbonlength = Math.max(16, this.ribbonlength); if (this.flocktype !== 2) this.installmode(); reset(); }
      if (dim === LOGISTIC) { this.launch = 1; this.logstartval = (this.dice() & 0x7fff) / 0x7fff; }
    } else if (k === ',') this.delay += 10; else if (k === '.') this.delay = Math.max(0, this.delay - 10);
  }
  nextDisplay() {
    const line = this.statusline; this.statusline = 0; this.loaded = null;
    this.slide(); this.iteration = 0; this.long = 0;
    if (this.dimension === LOGISTIC) { if (this.tracetype === 2) this.dimension = LORENZ; }
    else if (this.dimension === HENON) { if (this.fancy) this.fancy = 0; else this.dimension = LOGISTIC; this.tracetype = -1; }
    else if (this.dimension === LORENZ) this.dimension = YORKE;
    else { this.dimension = HENON; this.fancy = 1; }
    if (this.dimension !== LOGISTIC || this.tracetype === -1) this.installmode();
    this.setwindow(1);
    if (this.dimension === HENON || this.dimension === YORKE) { this.ribbonlength = 4; if (this.dimension === YORKE) this.fancy = 1; this.tracetype = 0; this.flocktype = this.dimension === YORKE ? 1 : 2; }
    else if (this.dimension === LORENZ) { this.flocktype = 1; this.ribbonlength = 64; this.tracetype = 1; this.delay = 0; }
    else { this.logstartval = LOGSTART; if (this.tracetype === 0) { this.pushview(); this.delay = this.fancy ? 10 : 30; } this.launch = 1; this.tracetype++; }
    this.fillflock(); this.flock3.n = 6;
    this.statusline = line; this.announce();
  }
  place(x, y) { if (x > MINX && x < W && y >= 0 && y <= MAXY) { this.erasecursor(); this.curx = x; this.cury = y; this.drawcursor(); } }
  // OVER.C addflock: one more point, where the cursor is. In the Lorenz display it is an aeroplane.
  addflock() {
    const two = this.dimension === YORKE || this.dimension === HENON, f = two ? this.flock2 : this.flock3, across = (this.curx - MINX) / MAXX, down = this.cury / MAXY;
    if (this.dimension === LOGISTIC || f.n >= MAXFLOCK) return;
    if (!two) { if (f.n === 1 && !this.trihedroncount) { f.n = 0; this.long = 0; this.installmode(); } this.trihedroncount++; }      // a single point without an aeroplane is replaced
    const n = f.n++, x = this.flox + (this.fhix - this.flox) * across, y = this.fhiy - (this.fhiy - this.floy) * down, z = this.fhiz - (this.fhiz - this.floz) * down; f.release[n] = this.long;
    if (two) { f.atom[n] = [x, y]; f.color[n] = f.color[n - 1] + 4 & 255; if (this.tracetype === 1) { const u = this.convert(f.atom[n]); for (let i = 0; i < this.ribbonlength; i++) this.ribbon[i][n] = u; } return; }
    if (this.fly) { const p = (this.fhix - this.flox) * (across - 0.5), q = (this.fhiy - this.floy) * (0.5 - down), [N, B] = this.viewframe; f.atom[n] = [0, 1, 2].map(i => this.viewspot[i] + p * N[i] + q * B[i]); }
    else f.atom[n] = this.axis === 'x' ? [this.fcx, this.floy + (this.fhiy - this.floy) * across, z] : this.axis === 'y' ? [x, 0, z] : [x, y, this.pcanvasz];
    f.color[n] = colorize((f.color[n - 1] ?? 0) + 4); const u = this.project(f.atom[n]); for (let i = 0; i < this.ribbonlength; i++) this.ribbon[i][n] = u;
  }
  pushview() { this.view1 = [this.flox, this.fhix, this.floy, this.fhiy]; }
  nextYorke() {
    const p = YORKES[++this.yorkenumber];
    if (p) { [this.omega1, this.omega2, this.epsilon] = p; this.epsbar = p[3] ?? this.epsilon / TWOPI; return; }
    this.dx = 0x3c4;                                             // clearing the picture left the address of the graphics chip in DX
    this.omega1 = Math.abs(this.dice() / 65536 + this.dice() / 4294967295); this.omega2 = Math.abs(this.dice() / 65536 + this.dice() / 4294967295);
  }
  trails() {
    if (this.dimension === LOGISTIC) {
      this.slide();
      if (this.tracetype === 0) { this.lvfx = this.flox + (this.curx - MINX) / this.xscale; this.pushview(); this.logstartval = LOGSTART; this.delay = this.fancy ? 10 : 50; }
      this.launch = 1;
    }
    this.tracetype++;
    if (this.tracetype >= 2 && this.dimension > LOGISTIC) this.tracetype = 0;
    if (this.dimension === LOGISTIC && this.tracetype === 3) this.tracetype = 1;
    if (this.dimension === LOGISTIC && this.tracetype === 2) this.installmode();
    if (!this.tracetype && (this.dimension === HENON || this.dimension === YORKE)) this.installmode();
    this.ribbonindex = this.ribbonfull = 0;
  }
  chaoticity(amount, sign) {
    if (this.dimension === LORENZ) return;
    this.slide();
    if (this.dimension === LOGISTIC) {
      if (this.tracetype) { this.lvfx += sign * amount; if (sign < 0 && this.lvfx < amount) this.lvfx = amount; if (sign > 0 && this.lvfx > 3.9) this.lvfx = 3.9; this.installmode(); this.launch = 1; }
      return;
    }
    if (this.dimension === HENON && this.fancy) this.fha += sign * amount;
    if (sign < 0 && this.fha < 0) this.fha = 0; if (sign > 0 && this.fha > 4) this.fha = 4;
    if (this.dimension === YORKE) { this.epsilon = sign < 0 ? Math.max(0, this.epsilon - amount) : Math.min(4, this.epsilon + amount); this.epsbar = this.epsilon / TWOPI; }
    this.installmode(); this.fillflock();
  }

  // ---- loading a file by its 1991 name (FILES.C) ----
  loadFile(name) {
    const f = FILES[name]; if (!f) return false;
    if (f.window) [this.flox, this.floy, this.fhix, this.fhiy] = f.window;
    if (f.type === 'LOGISTIC') {
      this.tracetype = f.trace; this.humpspot = f.humpspot; this.humpshift = Math.log(0.5) / Math.log(f.humpspot); this.lvfx = f.chaoticity;
      this.dimension = LOGISTIC; this.iteration = 0; this.installmode();
    } else if (f.type === 'HENON') {
      if (f.chaoticity !== undefined) this.fha = f.chaoticity; if (f.fancy !== undefined) this.fancy = f.fancy;
      if (f.trace !== undefined) this.tracetype = f.trace; if (f.ribbon !== undefined) this.ribbonlength = f.ribbon;
      this.dimension = HENON; this.installmode(); this.next = 0; this.fillflock(); this.setwindow(0);
    } else if (f.type === 'YORKE') {
      if (f.flock !== undefined) this.flocktype = f.flock;
      [this.epsilon, this.topology, this.tracetype, this.ribbonlength, this.omega1, this.omega2] = [f.epsilon, f.topology, f.trace, f.ribbon, ...f.omegas];
      this.dimension = YORKE; this.installmode(); this.setwindow(0); this.epsbar = this.epsilon / TWOPI; this.fancy = 1; this.fillflock();
    } else {
      const old = this.axis, F = this.flock3;
      f.atoms.forEach((a, i) => { F.atom[i] = a.slice(0, 3); F.color[i] = a[3]; F.release[i] = a[4]; });
      [this.flox, this.floy, this.floz, this.fhix, this.fhiy, this.fhiz] = f.window3;
      this.trihedroncount = f.flies; this.axis = f.view; this.dt = f.accuracy;        // half and a sixth of the step are not worked out again
      this.viewspot = [0, 0, 0]; this.viewframe = [[0, 0, 0], [0, 0, 0], this.viewframe[2]];
      let max0 = 0; f.atoms.forEach((a, i) => { if (!a[4]) max0 = i; });
      F.atom[f.atoms.length] = [9999, 0, 0];                                         // the end mark; the main loop looks for -9999
      F.n = max0 + 1; this.next = max0 === f.atoms.length - 1 ? 0 : F.release[max0 + 1];
      if (this.axis !== old) this.fly = this.axis === 'w';
      this.dimension = LORENZ; this.installmode(); this.setwindow(0);
    }
    this.ribbonindex = this.ribbonfull = 0; this.installmode(); this.setwindow(0); this.loaded = name;
    return true;
  }
}

// Whether a line touches a rectangle, by the original's whole-number clipping. It is only a yes or no: see faults91.js.
function crosses(x1, y1, x2, y2, L, T, R, B) {
  const code = (x, y) => (x < L ? 1 : 0) | (y < T ? 2 : 0) | (x > R ? 4 : 0) | (y > B ? 8 : 0);
  let a = code(x1, y1), b = code(x2, y2);
  for (let n = 0; n < 64; n++) {
    if (!(a | b)) return true;
    if (a & b) return false;
    if (!a) { [x1, x2, y1, y2, a, b] = [x2, x1, y2, y1, b, a]; }
    const dx = i16(x2 - x1), dy = i16(y2 - y1);
    if (a & 1) { y1 = i16(y1 + Math.trunc(dy * i16(L - x1) / dx)); x1 = L; }
    else if (a & 2) { x1 = i16(x1 + Math.trunc(dx * i16(T - y1) / dy)); y1 = T; }
    else if (a & 4) { y1 = i16(y1 + Math.trunc(dy * i16(R - x1) / dx)); x1 = R; }
    else { x1 = i16(x1 + Math.trunc(dx * i16(B - y1) / dy)); y1 = B; }
    a = code(x1, y1);
  }
  return false;
}
function trace(xa, ya, xb, yb, width, dot) {                   // bresen and wbresen
  const dx = i16(xb - xa), dy = i16(yb - ya), ax = abs(dx), ay = abs(dy);
  const up = width === 1 ? (dx >= 0 && dy >= 0) || (dx <= 0 && dy <= 0) : i16(dx * dy) > 0;
  if (ax > ay) {
    let [c, r, f] = dx > 0 ? [xa, ya, xb] : [xb, yb, xa];
    const i1 = 2 * ay; let g = i1 - ax; const i2 = g - ax;
    for (; c <= f; c++) { for (let w = 0; w < width; w++) dot(c, r + w); if (up ? g >= 0 : g > 0) { r += up ? 1 : -1; g += i2; } else g += i1; }
  } else {
    let [c, r, f] = dy > 0 ? [xa, ya, yb] : [xb, yb, ya];
    const i1 = 2 * ax; let g = i1 - ay; const i2 = g - ay;
    for (; r <= f; r++) { for (let w = 0; w < width; w++) dot(c + w, r); if (g > 0) { c += up ? 1 : -1; g += i2; } else g += i1; }
  }
}
