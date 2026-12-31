// The chaos game itself. One grain, for ever: throw the dice, take the rule that comes up, hop, leave a grain where you land. Nothing here knows what will be drawn.
import { letter, gates } from './model/address.js'; import { rows } from './lift.js'; import { GRAINS } from './show.js';
let marks = null, runs = 0, epochs = 0;
/** Hops a second after n hops: half a dozen to follow with the dice, then faster by itself. From 10 to 100,000 the number grows by the same factor in every second, so that the turn from scattered grains to a shape has time; from there on at an easier rate. */
export const SINGLE = 6, EVEN = Math.log(1e4) / 6.5, pace = (n, slow = SINGLE) => { const one = 2 + .15 * Math.min(n, slow), k = Math.min(1, Math.max(0, n - slow) / 4), all = EVEN * Math.min(n, 1e5) + .72 * Math.max(0, n - 1e5); return one + (Math.max(one, all) - one) * k; };
/** rule: already set where the plant stands. at: where the grain is put down, in the plant's own measure. Every game throws dice of its own. */
export function createGame({ rule, win = null, lift, at, slow = SINGLE, run = runs++ }) {
  marks ??= new Float32Array(4 * GRAINS); const M = marks, G = gates(rule.maps), Q = Float64Array.from(rows(rule, lift)), stem = rule.stem ? rule.stem.map : -1, main = rule.stem ? rule.stem.to : -1, seed = (0x50000000 + run) >>> 0, throwAt = n => letter(seed, n, G, 1);
  rule.maps.forEach((m, i) => [m.a, m.b, m.c, m.d, m.e, m.f].forEach((v, k) => { Q[16 * i + k] = v; })); // the plane in full, not in the chip's 32 bits
  let x = at[0], y = at[1], z = 0, p = .5, kind = 2, n = 0, next = throwAt(0), last = -1;
  const g = {
    rule, win, lift, slow, run, epoch: ++epochs, marks: M, full: GRAINS - 1, phase: -.85 * pace(0), start: at.slice(0, 2), trail: new Array(20).fill(0), box: null, age: 0, beside: null, by: 0, state: 'hop', since: 0,
    get n() { return n; }, get next() { return next; }, get last() { return last; }, get at() { return [x, y, z]; },
    /** Where the next hop goes: rows of numbers as on the chip, see lift.js. */
    to(l = next) { const o = l * 16; return [Q[o] * x + Q[o + 1] * y + Q[o + 4], Q[o + 2] * x + Q[o + 3] * y + Q[o + 5], Q[o + 13] * x + Q[o + 14] * y + Q[o + 6] * z + Q[o + 7] * p + Q[o + 8], Q[o + 9] * x + Q[o + 10] * y + Q[o + 11] * p + Q[o + 12]]; },
    /** Where the next k hops will land if only the dice choose: for the eye, that it stands near enough and need not hurry after them. */
    ahead(k) { const out = []; let u = x, v = y; for (let j = 0; j < k; j++) { const o = (j ? throwAt(n + j) : next) * 16, U = Q[o] * u + Q[o + 1] * v + Q[o + 4]; v = Q[o + 2] * u + Q[o + 3] * v + Q[o + 5]; u = U; out.push([u, v]); } return out; },
    /** One turn of the game. */
    hop() { const l = next, o = l * 16, X = Q[o] * x + Q[o + 1] * y + Q[o + 4], Y = Q[o + 2] * x + Q[o + 3] * y + Q[o + 5], Z = Q[o + 13] * x + Q[o + 14] * y + Q[o + 6] * z + Q[o + 7] * p + Q[o + 8]; p = Q[o + 9] * x + Q[o + 10] * y + Q[o + 11] * p + Q[o + 12]; x = X; y = Y; z = Z;
      kind = l === stem ? 0 : l === main ? kind : Math.min(2, kind + 1); if (stem < 0) kind = 2; n++; last = l; const i = 4 * n; M[i] = x; M[i + 1] = y; M[i + 2] = z; M[i + 3] = 16 + 2 * kind + l / 32; next = throwAt(n); },
    /** The rule for the next hop, chosen by hand and not by the dice. */
    choose(l) { next = l; }, put(q) { x = q[0]; y = q[1]; z = 0; p = .5; },
    /** What the eye sees of the grain itself: place, height, rule, in the first four numbers of the list; w below 0: gone. */
    show(q, h, l, there) { M[0] = q[0]; M[1] = q[1]; M[2] = h; M[3] = there ? 22 + l / 32 : -1; },
  };
  return g;
}
