// Leaping along the orbit. While a difference stays small beside the orbit, many steps are one straight-line rule: after L steps, d becomes A d + B c. (Zhuoran's bilinear approximation, as described by Heiland-Allen.)
// A closed orbit of 800 steps then costs a grain a dozen leaps a round, and deep copies come within reach.
import { finish, FAR } from './field.js';
import { drain } from './deep.js';
/** How far a straight line may be from the truth, in one leap: the difference must be this much smaller than the orbit. */
export const TRUST = 2 ** -20;
/** The largest slope a leap may have: the chip's numbers end at 3.4e38. Beside a place like -2 or i the slopes grow with every step until they overflow; a leap like that is not allowed at all (reach 0). Before, its reach was not a number, no difference was ever too large for it, and the whole picture came out black. */
export const CARRY = 3e38;
/** The rules for one orbit. cmax: the farthest c lies from the orbit's own. Level l holds a rule of 2^l steps from every place m = 1 + j 2^l. In T: one head {.., .., .., first place of the level} for each level, then the rules, eight numbers each: A, B, reach. */
/** A little at a time: for an orbit of 200,000 it takes long enough to be seen. The table is laid out level by level; the first level comes straight from the orbit. */
export function* leaping(ref, cmax, trust = TRUST) {
  const { Z, n: end } = ref; if (end < 200) return { T: new Float64Array(8), levels: 0, count: 0 };   // a short orbit gains nothing
  const sizes = []; let total = 0; for (let k = Math.max(0, end - 1) >> 1; k >= 1; k >>= 1) { sizes.push(k); total += k; }
  const T = new Float64Array(8 * (1 + total + 24)), P = [0, 0, 0, 0, 0], Q = [0, 0, 0, 0, 0], read = (to, l, from, j) => { if (!l) { const x = Z[2 * (j + 1)], y = Z[2 * (j + 1) + 1]; to[0] = 2 * x; to[1] = 2 * y; to[2] = 1; to[3] = 0; to[4] = trust * Math.hypot(x, y); return; } const i = 8 * (from + j); for (let e = 0; e < 5; e++) to[e] = T[i + e]; };
  let at = 24, before = 0, done = 0; for (let l = 0; l < sizes.length; l++) { T[8 * l + 3] = at; for (let j = 0; j < sizes[l]; j++) { if (++done % 4096 === 0) yield; read(P, l, before, 2 * j); read(Q, l, before, 2 * j + 1); const i = 8 * (at + j);
      T[i] = Q[0] * P[0] - Q[1] * P[1]; T[i + 1] = Q[0] * P[1] + Q[1] * P[0]; T[i + 2] = Q[0] * P[2] - Q[1] * P[3] + Q[2]; T[i + 3] = Q[0] * P[3] + Q[1] * P[2] + Q[3]; const reach = Math.min(P[4], (Q[4] - Math.hypot(P[2], P[3]) * cmax) / Math.hypot(P[0], P[1])); T[i + 4] = reach > 0 && Math.max(Math.abs(T[i]), Math.abs(T[i + 1]), Math.abs(T[i + 2]), Math.abs(T[i + 3])) < CARRY ? reach : 0; }
    before = at; at += sizes[l]; }
  return { T, levels: sizes.length, count: at };
}
export const leaps = (...a) => drain(leaping(...a));
/** A black grain settles into a cycle. Each time a grain starts again from the orbit's beginning its place is compared with one kept from before (kept at rounds 1, 2, 4, 8...); as near as this, against the farthest it has been, and it is taken to have come round. */
export const SETTLED = 1e-4;
/** The orbit has come to its end, and a grain that has followed it all the way is not near nought. Starting again there would keep only seven figures of its value: too few for a deep copy, whose inside then ran away and stood as a pillar of sand in the black (31 Dec 2026: seen after Undo). How it goes on is not known, so it counts as one that has not run away so far. Not so where the orbit is closed (it ends at nought, and starting again loses nothing) or has itself run away (then so does the grain, in a step or two). */
export const lost = (end2, d2) => end2 < 1e4 && end2 > 1e-6 * d2;
/** As pixel64, with leaps. */
export function leap64(ref, table, ox, oy, max, unit = 1, far = FAR, enough = Infinity) {
  const { Z, n: end } = ref, { T, levels } = table; let x = 0, y = 0, dx = 0, dy = 0, m = 0, zx = 0, zy = 0, n = 0, work = 0, round = 0, kx = 0, ky = 0, wide = 0;
  while (n < max && work < enough) { work++; let L = 0;
    if (m > 0) { const j = m - 1, big = Math.max(Math.abs(x), Math.abs(y)); let l = Math.min(levels, j ? 31 - Math.clz32(j & -j) : levels); for (; l > 0; l--) { const size = 1 << l, i = 8 * (T[8 * (l - 1) + 3] + (j >> l)); if (m + size > end || n + size > max || big >= T[i + 4]) continue; const a = T[i], b = T[i + 1], c = T[i + 2], d = T[i + 3]; let t = a * x - b * y + c * ox - d * oy; y = a * y + b * x + c * oy + d * ox; x = t; t = a * dx - b * dy + c * unit; dy = a * dy + b * dx + d * unit; dx = t; L = size; break; } }
    if (!L) { let t = 2 * (zx * dx - zy * dy) + unit; dy = 2 * (zx * dy + zy * dx); dx = t; const a = 2 * Z[2 * m] + x, b = 2 * Z[2 * m + 1] + y; t = a * x - b * y + ox; y = a * y + b * x + oy; x = t; L = 1; }
    n += L; m += L; zx = Z[2 * m] + x; zy = Z[2 * m + 1] + y; const q = zx * zx + zy * zy; if (q > far) { const f = finish(n, zx, zy, dx, dy, unit); f.work = work; return f; } const near = q < x * x + y * y; if (m === end && !near && lost(Z[2 * end] ** 2 + Z[2 * end + 1] ** 2, x * x + y * y)) break; if (near || m === end) { x = zx; y = zy; m = 0; round++; wide = Math.max(wide, Math.abs(x), Math.abs(y)); if (round > 2 && Math.max(Math.abs(x - kx), Math.abs(y - ky)) < SETTLED * wide) break; if ((round & (round - 1)) === 0) { kx = x; ky = y; } } }
  return { n: 0, smooth: 0, d: 0, work };
}

/** What a sheet will cost: thousandths of a second for a row of `across` grains, in each of 16 bands from the first row to the last, from 192 grains counted here. PACE: a leap on the chip of a Mac mini M4, in thousandths of a second, measured (tests/mandelbrot/lay.mjs); short orbits, without leaps, take half that a step. */
/** No grain may cost more leaps than this, not even at rest: a strip of rows lasts as long as its longest grain, and while the chip is at it nothing else on the screen moves. */
export const LONGEST = 5000;
export const PACE = 1.9e-7, BANDS = 16;
export function costs(ref, v, across, table = leaps(ref, Math.hypot(v.ox, v.oy) + v.w * .75)) {
  const co = Math.cos(v.turn), si = Math.sin(v.turn), out = new Float64Array(BANDS), [z, tu] = v.heart ?? [0, 0], a = Math.cos(tu) / z, b = Math.sin(tu) / z, each = PACE * (table.levels ? 1 : .5) * across;
  // A sheet of a dear place: its cap is a third more than what 98 in 100 of its grains that leave have need of, so that land is not taken for black, and black is not counted to the bitter end. (At rest it is laid again without any cap.)
  const seen = []; for (let i = 0; i < BANDS; i++) for (let j = 0; j < 12; j++) { const x = ((j * .618 + i * .37) % 1 - .5) * v.w, y = ((i + (j + .5) / 12) / BANDS - .5) * v.w, X = v.ox + x * co - y * si, Y = v.oy + x * si + y * co; if (z && inHeart(X * a + Y * b, Y * a - X * b)) continue; const q = leap64(ref, table, X, Y, v.steps, v.w / across, undefined, v.all ? LONGEST : Infinity); seen.push([i, q.work, q.n]); }
  // Elsewhere it is 1.75 times that need, from 2,000 to 4,000: a strip of rows takes as long as its longest grain, however few the rows (measured: 11 thousandths of a second for a grain of 4,000), and that made frames late.
  if (table.levels && !v.all) { const land = seen.filter(q => q[2]).map(q => q[1]).sort((a, b) => a - b), most = land[Math.floor(.98 * (land.length - 1))] ?? 0; v.cap = v.heavy ? Math.max(4000, 1.3 * most) : Math.min(4000, Math.max(2000, 1.75 * most)); }
  for (const [i, w] of seen) out[i] += Math.min(table.levels && !v.all ? v.cap ?? 4000 : LONGEST, w) / 12 * each; return out.map(q => q + .006);
}
/** Well inside the big set's heart, or the disc beside it. */
export const inHeart = (x, y) => { const l = Math.hypot(1 - 4 * x, 4 * y), p = Math.sqrt(Math.max(0, (l + 1 - 4 * x) / 2)), q = Math.sqrt(Math.max(0, (l - 1 + 4 * x) / 2)); return Math.hypot(1 - p, q) < .97 || Math.hypot(x + 1, y) < .2425; };
/** Of the grains that leave, the most that the cap drew black on any sheet of the opening: measured (tests/mandelbrot/referee.mjs), and all of them within a grain of the edge. */
export const EARLY = .02;
