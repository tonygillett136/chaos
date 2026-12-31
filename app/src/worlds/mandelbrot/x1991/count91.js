// How the 1991 program counted: whole numbers of 32 bits, as the machine code for a 386 kept them, and ordinary decimal numbers for very narrow views.
//
// Follows "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, released by
// them under the GNU GPL version 3 (github.com/rudyrucker/chaos). This file is a derived work under the same licence.
// Source files followed, in Mandelbrot_Julia_Rudy: MANDA39.ASM (mandel32, in1man32, in2man32, julia32, the cubic routines),
// MAND_2.C (adjustxy, the floating point routines, useview). The chip's own order of tests, for overflow too, is kept.
//
// On the rights: SourceReadMe.txt in that repository, by Rudy Rucker (1998 and 2017), says that Autodesk transferred its rights in the product to
// James Gleick when it went out of print, in about 1992, that Gleick agreed to a free release under a GNU licence, and that the code is released under
// the GNU General Public License, version 3. Some of the old files still begin with Autodesk's notice of 1990; the release came after it.
export const WIDE = 551, HIGH = 459, RATIO = 4.5 / 5.6;
const int = Math.trunc, TWO32 = 4294967296, TOP = 2147483648;
let L = 0, H = 0;                                               // the last product, low and high half
const mul = (a, b) => { L = Math.imul(a, b); H = Math.round((a * b - (L >>> 0)) / TWO32); };
const cut28 = () => (L >>> 28 | H << 4) | 0, cut27 = () => (L >>> 27 | H << 5) | 0, cut25 = () => (L >>> 25 | H << 7) | 0;
const over = s => s > 2147483647 || s < -2147483648;

let small = 0, when = 0, least = 0;                              // for the two inside fills
/** z*z + c. Returns the steps left when the point flew away, or 0 when it never did. */
function square(tx, ty, cx, cy, max, fill) {
  let left = max; small = 0x70000000; when = 0;
  do {
    mul(ty, ty); if (H >>> 27) return left; const y2 = cut28(); mul(tx, tx); if (H >>> 27) return left; const x2 = cut28(), s = x2 + y2;
    if (s >= TOP) return left; if (fill && s <= small) { small = s; when = left; }
    mul(tx, ty); tx = (x2 - y2 + cx) | 0; ty = (cut27() + cy) | 0;
  } while (--left);
  return 0;
}
/** One run of (z*z + k)*z + c. The numbers a3 and b3 make k. */
function cube(tx, ty, a3, b3, cx, cy, max, fill) {
  let left = max; mul(tx, tx); let x2 = cut25() >>> 0; mul(ty, ty); let y2 = cut25() >>> 0, s = x2 + y2;
  if (s >= TWO32 || s & 0xf8000000) return left;
  const bad = () => { const h = H >> 25; return h !== 0 && h !== -1; };
  do {
    let xa = (x2 | 0) - (y2 | 0); if (over(xa)) return left; xa += a3; if (over(xa)) return left;
    mul(xa, tx); if (bad()) return left; let nx = cut25(); mul(tx, ty); if (bad()) return left; let yb = 2 * cut25(); if (over(yb)) return left; yb += b3; if (over(yb)) return left;
    mul(yb, ty); if (bad()) return left; nx -= cut25(); if (over(nx)) return left; nx += cx; if (over(nx)) return left;
    mul(ty, xa); if (bad()) return left; let ny = cut25(); mul(tx, yb); if (bad()) return left; ny += cut25(); if (over(ny)) return left; ny += cy; if (over(ny)) return left;
    tx = nx; ty = ny; mul(ty, ty); if (H >>> 25) return left; y2 = cut25() >>> 0; mul(tx, tx); if (H >>> 25) return left; x2 = cut25() >>> 0;
    s = x2 + y2; if (s >= TWO32 || s & 0xf8000000) return left; if (fill && s <= small) { small = s; when = left; }
  } while (--left);
  return 0;
}
/** The same in decimal numbers. Returns the steps done. */
function squareF(x, y, cx, cy, max) {
  let a = x * x, b = y * y, i = 0; small = 100; when = 0;
  while (i < max && a + b < 7) { y = 2 * x * y + cy; x = a - b + cx; a = x * x; b = y * y; if (a + b < small) { small = a + b; when = i; } i++; } return i;
}
function cubeF(x, y, a3, b3, cx, cy, max, stale) {
  let a = x * x, b = y * y, i = 0;
  while (i < max && a + b < 4) {
    const p = a - b + a3, q = 2 * x * y + b3, t = p * x - q * y + cx; y = p * y + q * x + cy; x = t; a = x * x; b = y * y;
    if (!stale) least = a + b; if (least < small) { small = least; when = i; } i++;
  } return i;
}

const FIX = 268435456;
/** A view made ready, as useview did: the edges and settings in whole numbers. R: { type, fill, slice, x0, x1, y0, y1, steps, u, v, a, b }. */
export function ready(R) {
  const cubic = R.type.startsWith('cubic') || R.type === 'rudy', one = cubic ? FIX / 8 : FIX, w = x => int(x * one), lox = w(R.x0), loy = w(R.y0);
  let dx = (w(R.x1) - lox) / WIDE, dy = (w(R.y1) - loy) / HIGH; const real = dx <= 0.5 || dy <= 0.5;
  if (real) { dx = (R.x1 - R.x0) / WIDE; dy = (R.y1 - R.y0) / HIGH; }
  return { R, cubic, one, real, lox, loy, dx, dy, u: w(R.u), v: w(R.v), a: w(R.a), b: w(R.b) };
}
/** The count at a dot of the picture, as the program returned it: 0 is black. */
export function countAt(V, i, j) {
  const { R, cubic, one, real } = V, max = R.steps, fill = R.fill === 'blank' ? 0 : R.fill === 'bullseyes' ? 1 : 2, julia = R.type.endsWith('julia');
  let x = real ? R.x0 + i * V.dx : int(V.lox + i * V.dx), y = real ? R.y0 + (HIGH - j) * V.dy : int(V.loy + (HIGH - j) * V.dy), { u, v, a, b } = real ? R : V;
  const inside = scale => fill === 1 ? real ? (int(scale * small) << 16) >> 16 : small >>> 16 : fill ? real ? when : max - when : 0;
  if (!cubic) {
    if (real) { const n = julia ? squareF(x, y, u, v, max) : squareF(x, y, x, y, max); return n < max ? n + 1 : julia ? 0 : inside(FIX); }
    const left = julia ? square(x, y, u, v, max, 0) : square(x, y, x, y, max, fill); return left ? max + 1 - left : julia ? 0 : inside();
  }
  if (!julia) {
    if (R.type === 'rudy') { if (R.slice === 'UV' || R.slice === 'AB') { a = x; b = y; } else { a = b = x; x = y; } }
    else switch (R.slice) {
      case 'AB': a = x; b = y; x = u; y = v; break; case 'AU': a = x; x = y; y = v; break; case 'BV': b = x; x = u; break;
      case 'BU': b = x; x = y; y = v; break; case 'AV': a = x; x = u; break; default:
    }
  }
  if (real) {
    const a3 = 3 * (b * b - a * a), b3 = -6 * (a * b), p = julia ? [x, y] : [a, b], c = julia ? [u, v] : [x, y]; small = 100; when = 0; least = 0;
    const n = Math.min(cubeF(...p, a3, b3, ...c, max, false), cubeF(-a, -b, a3, b3, ...c, max, true)); return n < max ? n + 1 : julia ? 0 : inside(FIX);
  }
  let a3, b3;
  if (julia || R.type !== 'rudy' && R.slice === 'UV') { a3 = int(3 * (R.b * R.b - R.a * R.a) * one); b3 = int(-6 * R.a * R.b * one); }
  else { a3 = int(3 * (b * (b / one) - a * (a / one))); b3 = int(-6 * a * b / one); }
  small = 0x70000000; when = 0;
  if (julia) { const left = cube(x, y, a3, b3, u, v, max, 0); return left ? max + 1 - left : 0; }
  const p = cube(a, b, a3, b3, x, y, max, fill), m = cube(-a, -b, a3, b3, x, y, max, fill), left = Math.max(p, m); return left ? max + 1 - left : inside();
}
