// Leaping along the orbit. While a difference stays small beside the orbit, many steps are one straight-line rule: after L steps, d becomes A d + B c. (Zhuoran's bilinear approximation, as described by Heiland-Allen.)
// A closed orbit of 800 steps then costs a grain a dozen leaps a round, and deep copies come within reach.
import { finish, FAR } from './field.js';
/** How far a straight line may be from the truth, in one leap: the difference must be this much smaller than the orbit. */
export const TRUST = 2 ** -20;
/** The rules for one orbit. cmax: the farthest c lies from the orbit's own. Level l holds a rule of 2^l steps from every place m = 1 + j 2^l. In T: one head {.., .., .., first place of the level} for each level, then the rules, eight numbers each: A, B, reach. */
export function leaps(ref, cmax, trust = TRUST) {
  const { Z, n: end } = ref, levels = []; if (end < 200) return { T: new Float64Array(8), levels: 0, count: 0 };   // a short orbit gains nothing
  let last = null; for (let l = 0; ; l++) { const k = l ? last.length >> 1 : Math.max(0, end - 1), now = new Array(k); if (k < 1) break;
    for (let j = 0; j < k; j++) { if (!l) { const x = Z[2 * (j + 1)], y = Z[2 * (j + 1) + 1]; now[j] = [2 * x, 2 * y, 1, 0, trust * Math.hypot(x, y)]; continue; } const p = last[2 * j], q = last[2 * j + 1]; now[j] = [q[0] * p[0] - q[1] * p[1], q[0] * p[1] + q[1] * p[0], q[0] * p[2] - q[1] * p[3] + q[2], q[0] * p[3] + q[1] * p[2] + q[3], Math.min(p[4], Math.max(0, (q[4] - Math.hypot(p[2], p[3]) * cmax) / Math.hypot(p[0], p[1])))]; }
    if (l) levels.push(now); last = now; }
  const total = levels.reduce((a, v) => a + v.length, 0), T = new Float64Array(8 * (1 + total + 24)); let at = 24; levels.forEach((v, i) => { T[8 * i + 3] = at; v.forEach((r, j) => T.set(r, 8 * (at + j))); at += v.length; }); return { T, levels: levels.length, count: at };
}
/** A black grain settles into a cycle. Each time a grain starts again from the orbit's beginning its place is compared with one kept from before (kept at rounds 1, 2, 4, 8...); as near as this, against the farthest it has been, and it is taken to have come round. */
export const SETTLED = 1e-4;
/** As pixel64, with leaps. */
export function leap64(ref, table, ox, oy, max, unit = 1, far = FAR, enough = Infinity) {
  const { Z, n: end } = ref, { T, levels } = table; let x = 0, y = 0, dx = 0, dy = 0, m = 0, zx = 0, zy = 0, n = 0, work = 0, round = 0, kx = 0, ky = 0, wide = 0;
  while (n < max && work < enough) { work++; let L = 0;
    if (m > 0) { const j = m - 1, big = Math.max(Math.abs(x), Math.abs(y)); let l = Math.min(levels, j ? 31 - Math.clz32(j & -j) : levels); for (; l > 0; l--) { const size = 1 << l, i = 8 * (T[8 * (l - 1) + 3] + (j >> l)); if (m + size > end || n + size > max || big >= T[i + 4]) continue; const a = T[i], b = T[i + 1], c = T[i + 2], d = T[i + 3]; let t = a * x - b * y + c * ox - d * oy; y = a * y + b * x + c * oy + d * ox; x = t; t = a * dx - b * dy + c * unit; dy = a * dy + b * dx + d * unit; dx = t; L = size; break; } }
    if (!L) { let t = 2 * (zx * dx - zy * dy) + unit; dy = 2 * (zx * dy + zy * dx); dx = t; const a = 2 * Z[2 * m] + x, b = 2 * Z[2 * m + 1] + y; t = a * x - b * y + ox; y = a * y + b * x + oy; x = t; L = 1; }
    n += L; m += L; zx = Z[2 * m] + x; zy = Z[2 * m + 1] + y; const q = zx * zx + zy * zy; if (q > far) { const f = finish(n, zx, zy, dx, dy, unit); f.work = work; return f; } if (q < x * x + y * y || m === end) { x = zx; y = zy; m = 0; round++; wide = Math.max(wide, Math.abs(x), Math.abs(y)); if (round > 2 && Math.max(Math.abs(x - kx), Math.abs(y - ky)) < SETTLED * wide) break; if ((round & (round - 1)) === 0) { kx = x; ky = y; } } }
  return { n: 0, smooth: 0, d: 0, work };
}

/** What a sheet will cost: thousandths of a second for a row of `across` grains, in each of 16 bands from the first row to the last, from 192 grains counted here. PACE: a leap on the chip of a Mac mini M4, in thousandths of a second, measured (tests/mandelbrot/lay.mjs); short orbits, without leaps, take half that a step. */
export const PACE = 1.9e-7, BANDS = 16;
export function costs(ref, v, across, table = leaps(ref, Math.hypot(v.ox, v.oy) + v.w * .75)) {
  const co = Math.cos(v.turn), si = Math.sin(v.turn), out = new Float64Array(BANDS), [z, tu] = v.heart ?? [0, 0], a = Math.cos(tu) / z, b = Math.sin(tu) / z, each = PACE * (table.levels ? 1 : .5) * across;
  // A sheet of a dear place: its cap is a third more than what 98 in 100 of its grains that leave have need of, so that land is not taken for black, and black is not counted to the bitter end. (At rest it is laid again without any cap.)
  const seen = []; for (let i = 0; i < BANDS; i++) for (let j = 0; j < 12; j++) { const x = ((j * .618 + i * .37) % 1 - .5) * v.w, y = ((i + (j + .5) / 12) / BANDS - .5) * v.w, X = v.ox + x * co - y * si, Y = v.oy + x * si + y * co; if (z && inHeart(X * a + Y * b, Y * a - X * b)) continue; const q = leap64(ref, table, X, Y, v.steps, v.w / across); seen.push([i, q.work, q.n]); }
  if (v.heavy && !v.all) { const land = seen.filter(q => q[2]).map(q => q[1]).sort((a, b) => a - b); v.cap = Math.max(4000, 1.3 * (land[Math.floor(.98 * (land.length - 1))] ?? 0)); }
  for (const [i, w] of seen) out[i] += Math.min(table.levels && !v.all ? v.cap ?? 4000 : 1e9, w) / 12 * each; return out.map(q => q + .006);
}
/** Well inside the big set's heart, or the disc beside it. */
export const inHeart = (x, y) => { const l = Math.hypot(1 - 4 * x, 4 * y), p = Math.sqrt(Math.max(0, (l + 1 - 4 * x) / 2)), q = Math.sqrt(Math.max(0, (l - 1 + 4 * x) / 2)); return Math.hypot(1 - p, q) < .97 || Math.hypot(x + 1, y) < .2425; };
/** Of the grains that leave, the most that the cap drew black on any sheet of the opening: measured (tests/mandelbrot/referee.mjs), and all of them within a grain of the edge. */
export const EARLY = .02;
