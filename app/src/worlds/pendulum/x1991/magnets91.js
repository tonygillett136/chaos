// The 1991 Magnets and Pendulum, step for step: the same whole-number arithmetic, the same drawing order, the same faults.
// Pure: no page, no clock, no random numbers of its own. Give it a clock number (seed) and it repeats itself exactly.
//
// Follows "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, released by
// them under the GNU GPL version 3 (github.com/rudyrucker/chaos). This file is a derived work under the same licence.
// Source files followed: Pendulum_Magnets/BALLMOVE.C (motion), MAIN.C (loop, layouts, basins, icons), KEYBOARD.C (keys),
// FILES.C (loading), NEWMAGS.C (the grey column). Function names are kept so the two can be read side by side.
//
// On the rights: SourceReadMe.txt in that repository, by Rudy Rucker (1998 and 2017), says that Autodesk transferred its rights in the product to
// James Gleick when it went out of print, in about 1992, that Gleick agreed to a free release under a GNU licence, and that the code is released under
// the GNU General Public License, version 3. Some of the old files still begin with Autodesk's notice of 1990; the release came after it.
// Of the files followed here, FILES.C is the one that begins with that notice.
//
// Where C hides a width, the shipped MAGNETX.EXE was disassembled: abs() and distance() take 16-bit numbers.
import { LAYOUTS, FILES, BALL, MAGNET, GREEN, RED, LIGHTGRAY, LIGHTBLUE, BLACK, WHITE } from './data91.js';
import { drawPanel, drawText, button, RSS } from './panel91.js';

export const W = 640, H = 480, MINX = 160;           // screen, and where the picture starts
const MAXX = 479, MAXY = 479, HALF = 239, CX = 239, CY = 239;
const LOX = -HALF, HIX = MAXX + HALF, LOY = -HALF, HIY = MAXY + HALF;
const BALLBOX = 0, CLUB = 1, MAGBOX = 2;             // clubflag
const HALFCLUB = 10, CLUBCOLOR = 14, MAXMAGS = 32;
// Colours a basin may use. Past the tenth the 1991 array runs on into the variables that follow it (JGRAPH.C).
const AVAILABLE = [2, 3, 5, 6, 9, 10, 11, 12, 13, 14, 1, 0, 1, 3, 5, 4, 6, 9, 7, 8, 10, 11, 12, 13, 14, 2, 15, 0, 1, 14, 2, 4];

const i16 = v => (v << 16) >> 16;                    // what a 16-bit int keeps
const abs16 = v => { v = i16(v); return v < 0 ? -v : v; };
const trunc32 = v => Math.trunc(v) | 0;              // C double to long
const div = (a, b) => (a / b) | 0;                   // C long division, towards zero
const mul = Math.imul;

function intsqrt(x) {                                // MAIN.C: whole-number root, sometimes one out
  if (x < 5) return x < 1 ? 0 : x < 3 ? 1 : 2;
  let a = 2, b = x >> 1;
  while (a !== b - 1 && a !== b && a !== b + 1) { a = ((a + b) & 0xffff) >> 1; b = (x / a) | 0; }
  return a;
}
export function distance(dx, dy) {                   // MAIN.C: halves big sides, so the far answer is even and coarse
  let a = abs16(dx) & 0xffff, b = abs16(dy) & 0xffff, k = 1;
  while (a >= 182 || b >= 182) { a >>= 1; b >>= 1; k *= 2; }
  return i16(k * intsqrt((a * a + b * b) & 0xffff));
}

export class Magnets91 {
  constructor({ seed = 0 } = {}) {
    this.fb = new Uint8Array(W * H);                 // one colour number a pixel
    this.rand = seed & 0xffff;                       // srand() took 16 bits of the clock
    this.magnet = Array.from({ length: MAXMAGS }, () => ({ x: 0, y: 0, charge: 0 }));
    this.n = 0;
    this.configs = LAYOUTS.slice();
    this.confignumber = 0; this.fileName = null;
    // starting values from MAIN.C
    Object.assign(this, { centerpull: 8, chargeunit: 2, freq: 256, radius: 80, magnetradius: 24, friction: 1, reversibleflag: 0,
      xsection: 1, basinflag: 0, forcetype: 0, tracetype: 1, frictiontype: 1, magrad2: 576, magrad3: 13824, memorylength: 300,
      ballx: 0, bally: 0, deltax: 0, deltay: 0, speedx: 0, speedy: 0, fspeedx: 0, fspeedy: 0, rkflag: 0,
      deltaxdebt: 0, deltaydebt: 0, frictiondebtx: 0, frictiondebty: 0,
      clubflag: BALLBOX, clubx: 0, cluby: 0, clubShown: null, mymag: 0, holenumber: 6, stride: 9, incsize: 0,
      firsttimeflag: 1, swingflag: 0, rollflag: 0, reverseflag: 0, undoflag: 0, newholeflag: 1, oldchargeflag: 0, saveballflag: 0,
      soundflag: 0, stopped: false, onestep: false, delayfactor: 0, cursorShowing: false, donttrace: false,
      basinx: 0, basiny: 0, basinstep: 8, oddrowflag: 0, iterations: 0, basinlimit: 2000, basindisplaymode: 0, basinsDone: false,
      inptr: 0, outptr: 0, erasing: false, savedballx: 0, savedbally: 0, savedmagnetx: 0, savedmagnety: 0 });
    this.oldx = new Int16Array(512); this.oldy = new Int16Array(512); this.erasures = new Uint8Array(512);
    this.cursor = { x: 320, y: 240 };
    this.queue = []; this.steps = 0; this.tones = [];
    this.installmode(); this.setuphole1(this.holenumber); this.panel();
    this.confignumber = -1; this.CannedLayout();
  }

  // ---------- random numbers: Turbo C++ 1990 ----------
  random(n) {
    this.rand = (mul(this.rand, 0x015A4E35) + 1) | 0;
    return (((this.rand >>> 16) & 0x7fff) * n) >> 15;
  }

  // ---------- drawing ----------
  put(x, y, c, xor) { if (x >= 0 && x < W && y >= 0 && y < H) { const i = y * W + x; this.fb[i] = xor ? this.fb[i] ^ c : c; } }
  rect(x0, y0, x1, y1, c) { for (let y = Math.max(0, y0); y <= Math.min(H - 1, y1); y++) this.fb.fill(c, y * W + Math.max(0, x0), y * W + Math.min(W - 1, x1) + 1); }
  jpixel(x, y, c) { if (x >= 0) this.put(x + MINX, y, c, false); }
  jxpixel(x, y, c) { if (x >= 0) this.put(x + MINX, y, c, true); }
  // A line, both ends included, as MetaWINDOW drew it. Its rules are not in the source; they were found by matching
  // captures of the real program: cut to the picture first (one column early on the left, remainders dropped), then drawn
  // from the top down, and an exact tie does not step. So a line drawn backwards rubs out the same line drawn forwards.
  jxbresen(x1, y1, x2, y2, c) {
    const code = (x, y) => (x < -1 ? 1 : x > MAXX ? 2 : 0) | (y < 0 ? 4 : y > MAXY ? 8 : 0);
    for (;;) {
      const a = code(x1, y1), b = code(x2, y2);
      if (!(a | b)) break;
      if (a & b) return;
      const o = a || b, fx = a ? x1 : x2, fy = a ? y1 : y2, gx = a ? x2 : x1, gy = a ? y2 : y1;
      let nx, ny;
      if (o & 12) { ny = o & 4 ? 0 : MAXY; nx = fx + Math.trunc((gx - fx) * (ny - fy) / (gy - fy)); }
      else { nx = o & 1 ? -1 : MAXX; ny = fy + Math.trunc((gy - fy) * (nx - fx) / (gx - fx)); }
      if (a) { x1 = nx; y1 = ny; } else { x2 = nx; y2 = ny; }
    }
    if (y2 < y1) [x1, y1, x2, y2] = [x2, y2, x1, y1];
    let dx = Math.abs(x2 - x1), dy = y2 - y1;
    const sx = x2 < x1 ? -1 : 1, steep = dy > dx; if (steep) [dx, dy] = [dy, dx];
    let e = 2 * dy - dx, x = x1, y = y1;
    for (let i = 0; ; i++) {
      this.put(x + MINX, y, c, true);
      if (i === dx) break;
      if (e > 0) { if (steep) x += sx; else y++; e -= 2 * dx; }
      if (steep) y++; else x += sx;
      e += 2 * dy;
    }
  }
  showball(x, y) {                                   // MAIN.C showball: always XOR
    const width = x > 6 ? 11 : 11 - (6 - x), off = 11 - width;   // at x = 6 and less it slides one pixel, as it did
    if (width <= 0) return;
    const left = (width < 11 ? 0 : x - 5) + MINX;
    for (let j = 0; j < 9; j++) for (let i = off; i < 11; i++) if (BALL[j][i]) this.put(left + i - off, y - 4 + j, WHITE, true);
  }
  showmagnet(x, y, c) {                              // not drawn at all within 10 pixels of the left edge
    if (x - HALFCLUB <= 0) return;
    for (let j = 0; j < 11; j++) for (let i = 0; i < 13; i++) if (MAGNET[j][i]) this.put(x - 6 + MINX + i, y - 5 + j, c, true);
  }
  magcolor(i) { return this.basinflag ? AVAILABLE[i % 10] : this.magnet[i].charge < 0 ? RED : LIGHTBLUE; }
  showmagnets() { for (let i = 0; i < this.n; i++) this.showmagnet(this.magnet[i].x, this.magnet[i].y, this.magcolor(i)); }

  drawClub(s) {                                      // XOR the stick or the box: drawing twice removes it
    if (!s.box) return this.jxbresen(s.x1, s.y1, s.x2, s.y2, CLUBCOLOR);
    const { x1, y1, x2, y2 } = s, p = (x, y) => { if (x >= -1) this.put(x + MINX, y, CLUBCOLOR, true); };
    for (let x = x1; x <= x2; x++) { p(x, y1); p(x, y2); }
    for (let y = y1 + 1; y < y2; y++) { p(x1, y); p(x2, y); }
  }
  hideclub() {                                       // showclub(x, y, 0): erases in the shape the flag says NOW, as in 1991
    if (this.clubShown !== null) {
      const s = this.clubflag === CLUB ? this.stick : this.box;
      if (s) this.drawClub(s);
    }
    this.clubShown = null;
  }
  showclub(x, y) {
    if (this.clubflag === CLUB) {
      const bx = this.ballx - x, by = this.bally - y, hyp = Math.sqrt(bx * bx + by * by);
      if (hyp < 6 && !this.basinflag) {              // close enough: pick up the bob
        this.clubflag = BALLBOX;
        this.savedballx = this.clubx = this.ballx; this.savedbally = this.cluby = this.bally;
        this.speedx = this.speedy = 0;
      }
      if (this.clubflag === CLUB) for (let i = 0; i < this.n; i++) {
        const m = this.magnet[i];
        if (distance(this.clubx - m.x, this.cluby - m.y) < 6) {   // or pick up a magnet
          this.clubflag = MAGBOX; this.clubx = m.x; this.cluby = m.y; this.mymag = i; this.tones.push([300, 50]);
          this.savedmagnetx = m.x; this.savedmagnety = m.y;
        }
      }
      if (this.clubflag === CLUB) {
        let dx, dy;
        if (hyp === 0) { dx = 0; dy = HALFCLUB * by; }
        else { dx = trunc32(HALFCLUB * by / hyp); dy = trunc32(HALFCLUB * bx / hyp); }
        this.drawClub(this.stick = { x1: x - dx, y1: y + dy, x2: x + dx, y2: y - dy }); this.clubShown = 1;
      }
    }
    if (this.clubflag !== CLUB) {
      this.drawClub(this.box = { box: 1, x1: this.clubx - HALFCLUB, y1: this.cluby - HALFCLUB, x2: this.clubx + HALFCLUB, y2: this.cluby + HALFCLUB });
      this.clubShown = 1;
    }
    if (!this.cursorShowing) this.MoveCursor(MINX + this.clubx, this.cluby);
  }
  MoveCursor(x, y) { this.cursor.x = Math.max(0, Math.min(W - 1, x)); this.cursor.y = Math.max(0, Math.min(H - 1, y)); }
  installmode() { this.rect(MINX - 1, 0, W - 1, H - 1, BLACK); }
  panel() { drawPanel(this); }
  SetStopSign() { button(this, RSS[0], 'Run', !this.stopped); button(this, RSS[1], 'Stop', this.stopped); }

  // ---------- motion (BALLMOVE.C) ----------
  updatespeeds() {
    if (this.reverseflag) { this.reverseflag = 0; return; }
    if (this.swingflag) {
      this.swingflag = 0;
      if (this.clubflag === CLUB) {
        // A gentler push from further off was worked out here and never used: the push is the whole gap, so far hits hard.
        const dx = this.ballx - this.clubx, dy = this.bally - this.cluby;
        if (!this.rkflag) {
          this.speedx = (this.speedx + mul(this.freq, dx)) | 0; this.speedy = (this.speedy + mul(this.freq, dy)) | 0;
          this.deltax = i16(div(this.speedx, this.freq)); this.deltay = i16(div(this.speedy, this.freq));
        } else {
          this.fspeedx += this.freq * dx; this.fspeedy += this.freq * dy;
          this.deltax = i16(trunc32(this.fspeedx / this.freq)); this.deltay = i16(trunc32(this.fspeedy / this.freq));
        }
        return;
      }
      this.hideclub();
      this.showball(this.ballx, this.bally);
      if (this.clubflag === BALLBOX) { this.clubx = this.ballx - 10; this.cluby = this.bally - 10; }
      else { const m = this.magnet[this.mymag]; this.clubx = m.x - 10; this.cluby = m.y - 10; }
      this.MoveCursor(MINX + this.clubx, this.cluby);
      if (!this.basinflag && this.clubflag !== MAGBOX) this.jxpixel(this.ballx, this.bally, GREEN);
      this.clubflag = CLUB;
      this.showclub(this.clubx, this.cluby);
      if (this.tracetype === 4 && !this.basinflag) this.showball(this.ballx, this.bally);
    }
    if (this.undoflag) {
      this.hideclub();
      if (this.clubflag === BALLBOX) { this.ballx = this.savedballx; this.bally = this.savedbally; }
      else this.moveMagnet(this.savedmagnetx, this.savedmagnety);
      this.clubflag = CLUB; this.showclub(this.clubx, this.cluby); this.undoflag = 0;
    }
    if (this.clubflag === BALLBOX) { this.deltax = this.clubx - this.ballx; this.deltay = this.cluby - this.bally; return; }
    if (this.clubflag === MAGBOX) this.moveMagnet(this.clubx, this.cluby);   // the bob keeps moving meanwhile

    if (!this.rkflag) this.lively(); else {                                   // "Physical"
      const [x, y] = this.rkmove();
      this.fspeedx = x * this.freq; this.fspeedy = y * this.freq; this.deltaxdebt += x; this.deltaydebt += y;
    }
    if (this.frictiontype) this.applyFriction();
    if (!this.reversibleflag) {
      if (!this.rkflag) { this.deltaxdebt += this.speedx / this.freq; this.deltaydebt += this.speedy / this.freq; }
      const rx = Math.trunc(this.deltaxdebt), ry = Math.trunc(this.deltaydebt);
      this.deltax = i16(rx); this.deltaxdebt -= rx; this.deltay = i16(ry); this.deltaydebt -= ry;
    } else { this.deltax = i16(div(this.speedx, this.freq)); this.deltay = i16(div(this.speedy, this.freq)); }
    if (abs16(this.deltax) > HALF) this.deltax = this.deltax < 0 ? -HALF : HALF;
    if (abs16(this.deltay) > HALF) this.deltay = this.deltay < 0 ? -HALF : HALF;
  }
  moveMagnet(x, y) {
    const m = this.magnet[this.mymag], c = this.magcolor(this.mymag);
    this.showmagnet(m.x, m.y, c); m.x = x; m.y = y; this.showmagnet(x, y, c);
  }
  lively() {                                         // whole numbers throughout; every division drops its remainder
    const { ballx, bally, freq, magrad3 } = this;
    let fx = 0, fy = 0;
    for (let i = 0; i < this.n; i++) {
      const m = this.magnet[i], dx = i16(m.x - ballx), dy = i16(m.y - bally);
      if (this.forcetype === 0) {
        const r = distance(dx, dy);
        if (r > this.magnetradius) {
          const force = mul(div(50000000, mul(mul(r, r), r)), m.charge);     // nothing at all past 368 pixels
          fx = (fx + div(mul(force, dx), freq)) | 0; fy = (fy + div(mul(force, dy), freq)) | 0;
        } else {
          const force = mul(div(50000000, mul(freq, magrad3)), m.charge);    // nothing at all inside a big slow-stepped magnet
          fx = (fx + mul(dx, force)) | 0; fy = (fy + mul(dy, force)) | 0;
        }
      } else {
        const rr = dx * dx + dy * dy;
        if (rr > this.magrad2) {
          const force = mul(div(400000, freq), m.charge);
          fx = (fx + div(mul(force, dx), rr)) | 0; fy = (fy + div(mul(force, dy), rr)) | 0;
        } else {
          const force = mul(div(8000000, mul(freq, magrad3)), m.charge);
          fx = (fx + mul(dx, force)) | 0; fy = (fy + mul(dy, force)) | 0;
        }
      }
    }
    fx = (fx + div(mul(10 * this.centerpull, CX - ballx), freq)) | 0;
    fy = (fy + div(mul(10 * this.centerpull, CY - bally), freq)) | 0;
    this.speedx = (this.speedx + fx) | 0; this.speedy = (this.speedy + fy) | 0;
  }
  applyFriction() {
    const rk = this.rkflag, f = this.friction, q = this.freq;
    const sx = rk ? trunc32(this.fspeedx) : this.speedx, sy = rk ? trunc32(this.fspeedy) : this.speedy;
    if (this.frictiontype === 1) {
      const d = f / q;
      this.frictiondebtx += abs16(sx) * d; this.frictiondebty += abs16(sy) * d;
    } else {                                         // keeps the sign, so only a bob going right or down is slowed
      const v = rk ? Math.sqrt(this.fspeedx * this.fspeedx + this.fspeedy * this.fspeedy) / 100 : div(distance(this.speedx, this.speedy), 100);
      const d = v * f;
      this.frictiondebtx += (rk ? this.fspeedx / q : div(this.speedx, q)) * d;
      this.frictiondebty += (rk ? this.fspeedy / q : div(this.speedy, q)) * d;
    }
    // abs16: a speed past 32767 comes back wrong, sometimes backwards
    const pay = (v, whole, debt) => (v < 0 ? -1 : 1) * (abs16(whole) - Math.floor(debt));
    if (this.frictiondebtx >= 1) {
      if (rk) this.fspeedx = pay(this.fspeedx, sx, this.frictiondebtx); else this.speedx = trunc32(pay(sx, sx, this.frictiondebtx));
      this.frictiondebtx -= Math.floor(this.frictiondebtx);
    }
    if (this.frictiondebty >= 1) {
      if (rk) this.fspeedy = pay(this.fspeedy, sy, this.frictiondebty); else this.speedy = trunc32(pay(sy, sy, this.frictiondebty));
      this.frictiondebty -= Math.floor(this.frictiondebty);
    }
  }
  rkmove() {                                         // called Runge-Kutta in 1991, but it only averages nearby forces
    const f2 = this.freq + this.freq, f6 = f2 + f2 + f2, x = this.ballx, y = this.bally;
    const a = this.derivs(x + this.deltaxdebt, y + this.deltaydebt);
    const b = this.derivs(x + a[0] / f2, y + a[1] / f2), c = this.derivs(x + b[0] / f2, y + b[1] / f2);
    const d = this.derivs(x + c[0] / this.freq, y + c[1] / this.freq);
    return [(a[0] + 2 * (b[0] + c[0]) + d[0]) / f6, (a[1] + 2 * (b[1] + c[1]) + d[1]) / f6];
  }
  derivs(wx, wy) {
    let fx = 0, fy = 0;
    for (let i = 0; i < this.n; i++) {
      const m = this.magnet[i], dx = i16(trunc32(m.x - wx)), dy = i16(trunc32(m.y - wy));
      let force;
      if (this.forcetype === 0) {
        const r = Math.sqrt(dx * dx + dy * dy);
        force = (r > this.magnetradius ? 50000000 / (r * r * r) : 50000000 / this.magrad3) * m.charge;
        fx += force * dx; fy += force * dy;
      } else {
        const rr = i16(dx * dx + dy * dy);           // 16 bits: overflows past 181 pixels, and far magnets act as if touching
        if (rr > this.magrad2) { force = 400000 * m.charge; fx += force * dx / rr; fy += force * dy / rr; }
        else { force = 8000000 / this.magrad3 * m.charge; fx += dx * force; fy += dy * force; }
      }
    }
    fx += 10 * this.centerpull * i16(trunc32(CX - wx)); fy += 10 * this.centerpull * i16(trunc32(CY - wy));
    return [this.fspeedx + fx / this.freq, this.fspeedy + fy / this.freq];
  }
  walls(ox, oy) {                                    // half a screen beyond each edge; half the speed goes, on both axes
    if (this.ballx > HIX || this.ballx < LOX) { this.speedx = trunc32(this.speedx * -0.5); this.speedy = trunc32(this.speedy * 0.5); this.ballx = ox; }
    if (this.bally > HIY || this.bally < LOY) { this.speedy = trunc32(this.speedy * -0.5); this.speedx = trunc32(this.speedx * 0.5); this.bally = oy; }
  }
  captor() {                                         // a square, not a circle; the first magnet in the list wins
    for (let i = 0; i < this.n; i++) {
      const m = this.magnet[i];
      if (m.charge > 0 && Math.abs(this.ballx - m.x) < this.xsection && Math.abs(this.bally - m.y) < this.xsection) return i;
    }
    return -1;
  }
  moveball() {
    if (!this.deltax && !this.deltay) return;
    const ox = this.ballx, oy = this.bally;
    if (this.clubflag === BALLBOX) {
      if (!this.stopped) { this.showball(ox, oy); this.ballx += this.deltax; this.bally += this.deltay; this.showball(this.ballx, this.bally); }
      this.firsttimeflag = 0; this.erasures[(this.inptr + 511) & 511] = 0;
      return;
    }
    this.erasures[this.inptr] = 1;
    if (this.tracetype !== 2 && this.tracetype !== 4) this.showball(ox, oy);
    this.firsttimeflag = 0;
    this.ballx += this.deltax; this.bally += this.deltay;
    this.walls(ox, oy);
    const c = this.xsection ? this.captor() : -1;
    if (c >= 0) {
      this.speedx = this.speedy = 0; this.ballx = this.magnet[c].x; this.bally = this.magnet[c].y;
      this.rollflag = 0; this.firsttimeflag = 1;
      if (this.soundflag && this.clubflag !== MAGBOX) this.tones.push([440, 40], [22, 100]);
    }
    this.showball(this.ballx, this.bally);
    if (this.tracetype && !this.donttrace) {         // XOR, so going back over a line rubs it out
      this.jxpixel(this.ballx, this.bally, GREEN);
      this.jxbresen(ox, oy, this.ballx, this.bally, GREEN);
    }
    this.donttrace = false;
    if (this.tracetype === 3 || this.tracetype === 4) {
      if (this.erasing) {
        const a = this.outptr, b = (a + 1) & 511, X = this.oldx, Y = this.oldy;
        if (this.erasures[a]) { this.jxpixel(X[b], Y[b], GREEN); this.jxbresen(X[a], Y[a], X[b], Y[b], GREEN); }
        if (this.tracetype === 4) this.showball(X[a], Y[a]);
        this.outptr = b;
      }
      this.oldx[this.inptr] = this.ballx; this.oldy[this.inptr] = this.bally;
      this.inptr = (this.inptr + 1) & 511;
      if (this.inptr === this.memorylength) this.erasing = true;   // never true at 512
    }
  }
  trackball() {                                      // the same journey while drawing basins; returns a colour once caught
    if (!this.deltax && !this.deltay) return 0;
    if (!this.firsttimeflag) this.showball(this.ballx, this.bally);
    this.firsttimeflag = 0;
    const ox = this.ballx, oy = this.bally;
    this.ballx += this.deltax; this.bally += this.deltay;
    this.walls(ox, oy);
    this.showball(this.ballx, this.bally);
    const c = this.captor();
    if (c < 0) return 0;
    this.showball(this.ballx, this.bally);
    this.frictiondebtx = this.frictiondebty = 0;
    if (!this.reversibleflag) this.deltaxdebt = this.deltaydebt = 0;
    this.firsttimeflag = 1;
    return AVAILABLE[c % 10];
  }

  // ---------- the loop (MAIN.C) ----------
  // One turn of the 1991 main loop: at most one key or mouse event, then one step. False when nothing is moving.
  loop() {
    if (this.basinflag && this.basinx === 0 && this.basiny === 0) this.iterations = 0;
    this.checkmouse();
    return this.turn();
  }
  turn() {
    if (this.stopped) {
      if (!this.onestep || (this.cursorShowing && this.clubflag !== CLUB)) return false;
      this.onestep = false;
    }
    if (!this.rollflag && this.clubflag === CLUB) return false;
    if (this.swingflag && this.clubflag !== CLUB) this.showball(this.ballx, this.bally);
    const waiting = this.clubflag === BALLBOX && !this.swingflag;
    this.updatespeeds();
    if (this.basinflag) this.basinStep(); else this.moveball();
    if (!waiting) this.steps++;
    if (this.soundflag && this.rkflag) { this.speedx = trunc32(this.fspeedx); this.speedy = trunc32(this.fspeedy); }
    return !waiting;
  }
  pitch() {                                          // the note the speaker played for this step
    const at = Math.max(3, div(2 * distance(this.ballx, this.bally), 70));
    return distance(i16(div(this.speedx, at)), i16(div(this.speedy, at))) & 0xffff;
  }
  basinStep() {
    this.iterations++;
    let color = this.trackball();
    if (!color && this.iterations !== this.basinlimit) return;
    if (!color) this.showball(this.ballx, this.bally);
    this.firsttimeflag = 1;
    if (this.basindisplaymode && color) color = trunc32(this.iterations * 15 / this.basinlimit + 1);
    this.iterations = 0;
    this.drawblock(this.basinstep, color);
    const s = this.basinstep;
    if (s === 8) { this.basinx += s; if (this.basinx >= MAXX) { this.basinx = 0; this.basiny += s; } }
    else if (this.oddrowflag) { this.basinx += s; if (this.basinx >= MAXX) { this.basinx = s; this.basiny += s; this.oddrowflag = 0; } }
    else { this.basinx += s << 1; if (this.basinx >= MAXX) { this.basinx = 0; this.basiny += s; this.oddrowflag = 1; } }
    if (this.basiny >= MAXY) { this.basinstep >>= 1; this.basinx = this.basinstep; this.basiny = 0; this.oddrowflag = 0; }
    if (!this.basinstep) { this.showmagnets(); this.basinstep = 8; this.rollflag = 0; this.clubflag = CLUB; this.basinsDone = true; }
    this.ballx = this.basinx; this.bally = this.basiny;
    this.stopBall();
  }
  drawblock(tile, c) {
    const { basinx: x, basiny: y } = this, near = !this.cursorShowing && Math.abs(x - this.clubx) < 16 && Math.abs(y - this.cluby) < 16;
    if (near) this.hideclub();
    this.jpixel(x, y, c);
    if (tile === 8 || tile === 4) { this.jpixel(x + 1, y, c); this.jpixel(x, y + 1, c); this.jpixel(x + 1, y + 1, c); }
    else if (tile === 2) {
      if (!this.oddrowflag) { this.jpixel(x - 1, y, 0); this.jpixel(x - 2, y + 1, 0); } else this.jpixel(x + 1, y - 1, 0);
    }
    if (near) this.showclub(this.clubx, this.cluby);
  }
  stopBall() {
    this.speedx = this.speedy = this.deltax = this.deltay = this.deltaxdebt = this.deltaydebt = 0;
    this.frictiondebtx = this.frictiondebty = this.fspeedx = this.fspeedy = 0;
  }

  // ---------- setting up ----------
  CannedLayout() {
    this.confignumber++; if (this.confignumber >= this.configs.length) this.confignumber = 0;
    this.fileName = null;
    this.loadconfig(this.configs[this.confignumber]);
    drawText(this, `Layout ${this.confignumber + 1}`, MINX + 4, MAXY - 18, LIGHTGRAY, BLACK);
    this.DoAllButtons();
    if (!this.basinflag) this.MoveCursor(this.ballx + MINX, this.bally);
    this.cursorShowing = false;
  }
  loadconfig(p) {
    this.n = this.holenumber = p.mags.length;
    p.mags.forEach(([x, y, charge], i) => { this.magnet[i] = { x, y, charge }; });
    if (p.place === 0) for (let i = 0; i < this.n; i++) { const m = this.magnet[i]; m.x = trunc32(MAXX * m.x / p.maxx); m.y = trunc32(MAXY * m.y / p.maxy); }
    Object.assign(this, { centerpull: p.pull, chargeunit: p.charge, freq: p.freq, radius: p.radius, magnetradius: p.rad, friction: p.friction,
      reversibleflag: p.reversible, xsection: p.cap, basinflag: p.basins, forcetype: p.force, tracetype: p.trace, frictiontype: p.law });
    this.setRad();
    this.newholeflag = p.place === 1 ? 1 : 0;
    if (p.place === 2 || p.place === 3) for (let i = 0; i < this.n; i++) {
      this.magnet[i].x = 59 + this.random(359);
      this.magnet[i].y = p.place === 2 ? 59 + this.random(359) : 47 + this.random(159);
    }
    if (p.place === 4) for (let i = 0; i < p.rows; i++) for (let j = 0; j < p.cols; j++) {
      const m = this.magnet[i * p.cols + j];
      m.x = 106 + div(2 * j * 479, (p.cols - 1) * 3); m.y = 79 + div(2 * i * 479, (p.rows - 1) * 3);
    }
    this.startconfig();
  }
  setRad() { this.magrad2 = this.magnetradius * this.magnetradius; this.magrad3 = this.magrad2 * this.magnetradius; }
  startconfig() { this.saveballflag = 0; this.installmode(); this.setuphole(this.holenumber); }
  setuphole(n) { this.setuphole1(n); this.setuphole2(); this.ResetBasins(); }
  setuphole1(n) {
    this.speedx = this.speedy = this.deltax = this.deltay = 0;
    this.rollflag = this.basinflag ? 1 : 0; this.basinsDone = false;
    this.frictiondebtx = this.frictiondebty = this.deltaxdebt = this.deltaydebt = 0;
    this.firsttimeflag = 1; this.stride = 9; this.inptr = this.outptr = 0; this.erasing = false;
    if (this.newholeflag !== 1) return;
    this.n = n;
    if (n === 1) { this.magnet[0].x = CX; this.magnet[0].y = CY; }
    else {
      const r = this.radius * MAXY / 349, offset = n === 2 ? 0 : n === 4 ? Math.PI / 4 : Math.PI / 2;
      for (let i = 0; i < n; i++) {
        const a = i / n * 2 * Math.PI + offset;
        this.magnet[i].x = trunc32(CX + r * Math.cos(a)); this.magnet[i].y = trunc32(CY - r * Math.sin(a));
      }
    }
    if (!this.oldchargeflag) for (let i = 0; i < n; i++) this.magnet[i].charge = this.chargeunit;
    this.newholeflag = this.oldchargeflag = 0;
  }
  setuphole2() {
    if (this.basinflag) {
      this.ballx = this.bally = this.basinx = this.basiny = 0;
      for (let i = 0; i < this.n; i++) this.showmagnet(this.magnet[i].x, this.magnet[i].y, AVAILABLE[i]);
      if (!this.cursorShowing) this.showclub(this.clubx, this.cluby);
      return;
    }
    if (!this.saveballflag) { this.ballx = 119; this.bally = 359; }
    this.saveballflag = 0;
    this.clubx = this.ballx; this.cluby = this.bally;
    this.showball(this.ballx, this.bally);
    this.showclub(this.clubx, this.cluby);
    this.showmagnets();
    if (!this.cursorShowing) this.MoveCursor(this.ballx + MINX, this.bally);
  }
  ResetBasins() { this.basinx = this.basiny = 0; this.basinstep = 8; this.stopBall(); }
  clearTrail() { this.inptr = this.outptr = 0; this.erasing = false; }
  resetLength() { this.clearTrail(); this.ResetLayout(); }
  ResetLayout() {
    this.installmode();
    if (this.tracetype !== 4 && !(this.basinflag && this.firsttimeflag)) this.showball(this.ballx, this.bally);
    this.firsttimeflag = 1; this.showmagnets(); this.showclub(this.clubx, this.cluby);
    this.basinx = this.basiny = 0; this.clearTrail(); this.basinstep = 8; this.basinsDone = false;
    if (this.tracetype >= 3) this.donttrace = true;
    this.iterations = 0;
  }
  MasterReset() {
    this.cursorShowing = false;
    if (this.basinflag) { this.firsttimeflag = 1; this.showball(this.ballx, this.bally); }
    this.ResetLayout(); this.ResetBasins(); this.MoveCursor(MINX + this.clubx, this.cluby);
  }
  loadFile(name) {                                   // FILES.C FLoadLayout
    const f = FILES[name]; if (!f) return false;
    const set = { pull: 'centerpull', radius: 'radius', freq: 'freq', rad: 'magnetradius', friction: 'friction', length: 'memorylength',
      reversible: 'reversibleflag', cap: 'xsection', basins: 'basinflag', force: 'forcetype', trace: 'tracetype', calc: 'rkflag' };
    for (const k in set) if (k in f) this[set[k]] = f[k];
    // magrad3 is left over from the last layout, and so is the friction law
    f.mags.forEach(([x, y, charge], i) => { this.magnet[i] = { x, y, charge }; });
    this.holenumber = this.n = f.mags.length; this.fileName = name;
    this.saveballflag = 0; this.hideclub(); this.cursorShowing = false;
    this.startconfig(); this.DoAllButtons(); this.MoveCursor(this.clubx + MINX, this.cluby); this.ResetBasins(); this.clearTrail();
    this.turn();                                     // the menu opened inside the loop, so the rest of that turn still runs
    return true;
  }
  saveconfig() {
    return { place: 0, maxx: MAXX, maxy: MAXY, mags: this.magnet.slice(0, this.n).map(m => [m.x, m.y, m.charge]), pull: this.centerpull,
      charge: this.chargeunit, freq: this.freq, radius: this.radius, rad: this.magnetradius, friction: this.friction, reversible: this.reversibleflag,
      cap: this.xsection, basins: this.basinflag, force: this.forcetype, trace: this.tracetype, law: this.frictiontype };
  }
  DoAllButtons() { this.set_samecharges(); this.stopped = this.onestep = false; this.panel(); }
  set_samecharges() {
    this.samecharges = true;
    for (let i = 1; i < this.n; i++) if (this.magnet[i].charge !== this.magnet[0].charge) this.samecharges = false;
    if (this.samecharges) this.chargeunit = this.magnet[0].charge;
  }
  recharge(change) {                                 // change charges, then repaint any magnet whose colour turned
    const old = this.magnet.slice(0, this.n).map(m => m.charge); change();
    for (let i = 0; i < this.n; i++) {
      const m = this.magnet[i], a = old[i] < 0 ? RED : LIGHTBLUE, b = m.charge < 0 ? RED : LIGHTBLUE;
      if (a !== b) { this.showmagnet(m.x, m.y, a); this.showmagnet(m.x, m.y, b); }
    }
    this.set_samecharges(); this.panel();
  }
  allCharges(c) { this.chargeunit = c; for (let i = 0; i < this.n; i++) this.magnet[i].charge = c; }

  // ---------- keys and mouse (KEYBOARD.C) ----------
  key(k, big = false) { this.queue.push({ key: k, big }); }          // big: the right button on a - or +, which doubles or halves
  mouse(x, y) { const l = this.queue[this.queue.length - 1]; if (l && l.move) { l.x = x; l.y = y; } else this.queue.push({ move: 1, x, y }); }
  click(right = false) { this.queue.push({ click: right ? 2 : 1 }); }

  checkmouse() {
    const e = this.queue.shift() || {};
    if (e.move) { this.cursor.x = e.x; this.cursor.y = e.y; }
    this.incsize = e.big ? 1 : 0;
    const X = this.cursor.x, XX = X - MINX, YY = this.cursor.y;
    if (X >= MINX - HALFCLUB - 2) {
      if (this.cursorShowing) {
        this.cursorShowing = false;
        if (this.clubflag === BALLBOX) this.showball(this.ballx, this.bally);
        this.showclub(this.clubx, this.cluby);
      }
      if (this.clubflag === BALLBOX && (XX !== this.ballx || YY !== this.bally)) {
        this.hideclub(); this.showball(this.ballx, this.bally);
        this.ballx = this.clubx = XX; this.bally = this.cluby = YY;
        this.showball(XX, YY); this.showclub(XX, YY); this.erasures[(this.inptr + 511) & 511] = 0;
      } else if (XX !== this.clubx || YY !== this.cluby) {
        this.hideclub(); this.clubx = XX; this.cluby = YY; this.showclub(XX, YY);
      }
    } else if (!this.cursorShowing) {
      this.cursorShowing = true;
      if (this.clubflag === BALLBOX) this.showball(this.ballx, this.bally);
      this.hideclub();
    }
    if (e.click && X > MINX) {
      if (e.click === 2 && this.clubflag === MAGBOX) this.undoflag = 1; else this.swingflag = this.rollflag = 1;
    }
    if (e.key) this.dokey(e.key);
  }
  toImage(x, y) { if (this.cursorShowing) { this.cursorShowing = false; this.MoveCursor(x + MINX, y); } }

  dokey(k) {
    const low = k.length === 1 ? k.toLowerCase() : k, up = k !== low, big = this.incsize;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    switch (low) {
      case 'F3': case 'Alt+N':
        this.cursorShowing = false; if (this.clubflag === MAGBOX) this.clubflag = CLUB;
        this.CannedLayout(); this.clearTrail(); break;
      case 'Alt+R': this.MasterReset(); this.firsttimeflag = 1; this.clearTrail(); break;
      case 'Alt+V': this.soundflag ^= 1; break;
      case 'a': this.forcetype ^= 1; break;
      case 'b':
        if (this.centerpull === 0 && !up) this.centerpull = -1;
        else this.centerpull = big ? trunc32(this.centerpull * (up ? 2 : 0.5)) : this.centerpull + (up ? 1 : -1);
        this.centerpull = clamp(this.centerpull, -500, 500); this.panel(); break;
      case 'c': this.stepCharge(up, big); break;
      case 'd': this.radius = clamp(this.radius * (up ? 1.5 : 1 / 1.5), 1, 135); this.newRadius(); break;
      case 'e':
        this.rkflag ^= 1;
        if (this.rkflag) { this.reversibleflag = 0; this.fspeedx = this.speedx; this.fspeedy = this.speedy; }
        break;
      case 'f':
        if (up && !this.frictiontype) { this.frictiontype = 1; this.friction = 0.01; }
        else this.friction = clamp(this.friction * (up ? (big ? 10 : 1.1) : (big ? 0.1 : 0.9)), 0, 500);
        this.panel(); break;
      case 'g': this.freq = clamp(up ? (big ? this.freq * 2 : this.freq + 1) : (big ? this.freq >> 1 : this.freq - 1), 2, 10000); this.panel(); break;
      case 'h':
        for (let i = 0; i < this.n; i++) { this.magnet[i].x = 59 + this.random(359); this.magnet[i].y = 59 + this.random(359); }
        this.rearrange(); break;
      case 'i':
        for (let i = 0; i < this.n; i++) { this.magnet[i].charge = this.random(10) + 1; if (this.random(100) > 50) this.magnet[i].charge *= -1; }
        this.newholeflag = 0; this.rearrange(); this.set_samecharges(); this.panel(); break;
      case 'j':
        this.basinflag ^= 1; this.basinx = this.basiny = 0; this.basinstep = 8; this.rollflag = 0; this.iterations = 0;
        this.MasterReset();
        if (this.basinflag) { this.firsttimeflag = 0; this.showball(this.ballx, this.bally); }
        this.rollflag = 1; break;
      case 'k':
        this.magnetradius = clamp(up ? (big ? this.magnetradius * 2 : this.magnetradius + 1) : (big ? this.magnetradius >> 1 : this.magnetradius - 1), 1, 60);
        this.setRad(); this.panel(); break;
      case 'l':
        this.memorylength = clamp(up ? (big ? this.memorylength * 2 : this.memorylength + 1) : (big ? this.memorylength >> 1 : this.memorylength - 1), 2, 512);
        this.resetLength(); break;
      case 'n': if (this.configs.length < 32) { this.configs.push(this.saveconfig()); this.tones.push([600, 100], [0, 50], [800, 200]); } break;
      case 'o': this.stride ^= 8; break;
      case 'r': this.installmode(); this.setuphole(this.holenumber); this.restart(); break;
      case 's': this.installmode(); this.saveballflag = 1; this.basinstep = 8; this.basinx = this.basiny = 0; this.setuphole(this.holenumber);
        this.clearTrail(); this.toImage(this.clubx, this.cluby); break;
      case 't':
        this.tracetype = (this.tracetype + (up ? 1 : 4)) % 5;
        if (this.tracetype >= 3) this.resetLength();
        if (this.tracetype === 4 && this.clubflag === BALLBOX) this.showball(this.ballx, this.bally);
        this.clearTrail(); break;
      case 'u': this.reversibleflag ^= 1; break;
      case 'v':
        this.speedx = -this.speedx | 0; this.speedy = -this.speedy | 0;
        this.deltax = i16(div(this.speedx, this.freq)); this.deltay = i16(div(this.speedy, this.freq));
        this.reverseflag |= 2; break;
      case 'x': this.xsection = clamp(up ? (big ? this.xsection * 2 : this.xsection + 1) : (big ? this.xsection >> 1 : this.xsection - 1), 0, 20); this.panel(); break;
      case 'y': if (this.frictiontype) this.frictiontype ^= 3; break;
      case 'z': if (up) this.basinlimit = Math.min(1 << 30, this.basinlimit * 2); else if (this.basinlimit > 2) this.basinlimit >>= 1; break;
      case 'Ctrl+Z': this.basindisplaymode ^= 1; break;
      case ',': this.delayfactor += 10; break;
      case '.': this.delayfactor = Math.max(0, this.delayfactor - 10); break;
      case '+': case '-': {
        const want = k === '+' ? 1 : -1;
        if (this.clubflag === MAGBOX) { const m = this.magnet[this.mymag]; if (m.charge * want < 0) this.recharge(() => { m.charge = -m.charge; }); }
        else if (want > 0 ? this.chargeunit <= 0 : this.chargeunit > 0) this.recharge(() => this.allCharges(-this.chargeunit));
        break;
      }
      case ' ': case 'Shift+Space':
        if (!this.stopped) { this.stopped = true; this.SetStopSign(); }
        else if (k !== ' ') { this.stopped = false; this.SetStopSign(); }
        else if (this.clubflag === CLUB) this.onestep = true;
        break;
      case 'Run': this.stopped = false; this.SetStopSign(); break;       // the three buttons at the foot of the grey column
      case 'Stop': this.stopped = true; this.SetStopSign(); break;
      case 'Step': this.stopped = this.onestep = true; this.SetStopSign(); break;
      case '0': case '1': case '2': case '3': case '4': case '5': case '6': case '7': case '8': case '9':
        if (this.clubflag === MAGBOX) this.clubflag = CLUB;
        this.holenumber = +k; this.newholeflag = 1; this.installmode(); this.setuphole(this.holenumber); this.restart(); break;
      case 'Enter': this.swingflag = this.rollflag = 1; break;
      case 'Insert':
        if (this.clubflag === CLUB && this.holenumber < MAXMAGS - 1) {
          const i = this.holenumber; this.magnet[i] = { x: this.clubx, y: this.cluby, charge: this.chargeunit };
          this.n++; this.holenumber++; this.showmagnet(this.clubx, this.cluby, this.magcolor(i));
          this.MoveCursor(MINX + this.clubx + 10, this.cluby + 10);
        }
        break;
      case 'Delete':
        if (this.clubflag === MAGBOX) {
          const m = this.magnet[this.mymag], c = this.magcolor(this.mymag);
          this.hideclub(); this.showmagnet(m.x, m.y, c);
          for (let i = this.mymag; i < this.holenumber - 1; i++) this.magnet[i] = this.magnet[i + 1];
          this.magnet[this.holenumber - 1] = { ...this.magnet[this.holenumber - 1] };
          this.holenumber--; this.n--; this.clubflag = CLUB; this.showclub(this.clubx, this.cluby);
        }
        break;
      default: {
        const d = { Up: [0, -1], Down: [0, 1], Left: [-1, 0], Right: [1, 0], Home: [-1, -1], End: [-1, 1], PageUp: [1, -1], PageDown: [1, 1] }[k];
        if (!d || this.cursor.x <= MINX) break;
        const ix = d[0] * this.stride, iy = d[1] * this.stride;
        this.hideclub(); this.clubx += ix; this.cluby += iy;
        if (this.clubx < 0 || this.clubx > MAXX) this.clubx -= ix;
        if (this.cluby < 0 || this.cluby > MAXY) this.cluby -= iy;
        this.showclub(this.clubx, this.cluby);
      }
    }
  }
  restart() { this.ResetBasins(); this.firsttimeflag = 1; this.clearTrail(); this.toImage(this.clubx, this.cluby); }
  newRadius() { this.newholeflag = this.oldchargeflag = 1; this.installmode(); this.setuphole(this.holenumber); this.toImage(this.clubx, this.cluby); }
  rearrange() {
    this.hideclub(); this.installmode(); this.setuphole(this.holenumber);
    this.basinx = this.basiny = 0; this.basinstep = 8; this.clearTrail(); this.toImage(this.ballx, this.bally);
  }
  stepCharge(up, big) {                              // NEWMAGS.C IncreaseCharges and DecreaseCharges
    const m = this.clubflag === MAGBOX ? this.magnet[this.mymag] : null;
    let c = m ? m.charge : this.chargeunit;
    if (up) c = c === 0 ? 1 : big ? (c < 0 ? div(c, 2) : c * 2) : c + 1;
    else if (m && big) c = c ? -1 : 0;               // one magnet, right button on minus: any charge became -1
    else c = c === 0 ? -1 : big ? (c > 0 ? c >> 1 : c * 2) : c - 1;
    if (up && !m && c > 300) this.reversibleflag = 0;
    c = Math.max(-500, Math.min(500, c));
    this.recharge(() => { if (m) m.charge = c; else this.allCharges(c); });
  }
  // typed straight into a number box
  setNumber(what, v) {
    if (!Number.isFinite(v)) return false;
    const lim = { charge: [-500, 500], cap: [0, 20], rad: [1, 60], pull: [-500, 500], freq: [2, 10000], fric: [0, 500] }[what];
    if (!lim || v < lim[0] || v > lim[1]) return false;
    if (what !== 'fric') v = Math.trunc(v);
    if (what === 'charge') this.recharge(() => this.allCharges(v));
    if (what === 'cap') this.xsection = v;
    if (what === 'rad') { this.magnetradius = v; this.setRad(); }
    if (what === 'pull') this.centerpull = v;
    if (what === 'freq') this.freq = v;
    if (what === 'fric') { this.friction = v; if (v < 0.0001) { this.friction = 0; this.frictiontype = 0; } }   // and typing a number cannot bring it back
    this.panel(); return true;
  }
}
