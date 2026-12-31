// Going into a leaf. A leaf is the plant put through a word of its rules, so to arrive in it is to undo that word: the leaf then IS the plant, grain for grain, and stands where it stood.
// On the way the world grows about the one point that word leaves in place. Every number is measured from the frame one is in, so depth costs no accuracy.
import { rows } from './lift.js'; import { thin } from './model/rules.js';
// Four numbers a grain (x, y, z, how far along its stem) through a 4 by 5 table.
const I = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
export const after = (A, B) => { const o = new Array(20); for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { let v = c === 4 ? A[5 * r + 4] : 0; for (let k = 0; k < 4; k++) v += A[5 * r + k] * B[5 * k + c]; o[5 * r + c] = v; } return o; };
export const at = (A, v) => [0, 1, 2, 3].map(r => A[5 * r] * v[0] + A[5 * r + 1] * v[1] + A[5 * r + 2] * v[2] + A[5 * r + 3] * v[3] + A[5 * r + 4]);
/** The other way round. The plane is undone first, then how far along, then the height, for each needs only those before it. */
export function undo(A) {
  const [a, b, , , e, c, d, , , f, zx, zy, zr, zk, zs, px, py, , pr, ps] = A, D = a * d - b * c, X = [d / D, -b / D, 0, 0, (b * f - d * e) / D], Y = [-c / D, a / D, 0, 0, (c * e - a * f) / D], q = Math.abs(pr) > 1e-9 ? pr : 1, w = Math.abs(zr) > 1e-9 ? zr : 1;
  const P = [0, 1, 2, 3, 4].map(i => ((i === 3 ? 1 : 0) - px * X[i] - py * Y[i] - (i === 4 ? ps : 0)) / q), Z = [0, 1, 2, 3, 4].map(i => ((i === 2 ? 1 : 0) - zx * X[i] - zy * Y[i] - zk * P[i] - (i === 4 ? zs : 0)) / w); return [...X, ...Y, ...Z, ...P];
}
/** A word of the rules as one table, first letter outermost. */
export function whole(rule, lift, word) { const Q = rows(rule, lift); let A = I; for (const l of word) { const [a, b, c, d, e, f, zr, zk, zs, px, py, pr, ps, zx, zy] = Q.subarray(16 * l, 16 * l + 16); A = after(A, [a, b, 0, 0, e, c, d, 0, 0, f, zx, zy, zr, zk, zs, px, py, 0, pr, ps]); } return A; }
export const flip = m => m ? [-1, ...I.slice(1)] : I;
/** On the way into the leaf `word`, s from 0 (not yet) to 1 (there). mirrored: whether the plant one is in is the mirror image. -> {out: the plant one leaves, leaf: the one one enters, mirrored: whether that will be the mirror image, times: how much larger all is} */
export function into(rule, lift, word, s, mirrored = false) {
  const F = flip(mirrored), W = after(F, whole(rule, lift, word)), turned = W[0] * W[6] - W[1] * W[5] < 0, C = after(flip(turned), undo(W)), [a, b, , , e, c, d, , , f] = C;
  // Growing and turning together, evenly: the way there split into a turn and a stretch, each taken s of the way, about the point that stays.
  const t = Math.atan2(c - b, a + d), k = Math.cos(t), n = Math.sin(t), p = k * a + n * c, q = k * b + n * d, r = -n * b + k * d, h = Math.hypot((p - r) / 2, q), m = (p + r) / 2, u = (m + h) ** s, v = (m - h) ** s, g = Math.atan2(q, (p - r) / 2) / 2, x = Math.cos(g), y = Math.sin(g), P = u * x * x + v * y * y, Q = (u - v) * x * y, R = u * y * y + v * x * x, K = Math.cos(s * t), N = Math.sin(s * t), L = [K * P - N * Q, K * Q - N * R, N * P + K * Q, N * Q + K * R], D = (1 - a) * (1 - d) - b * c, X = ((1 - d) * e + b * f) / D, Y = (c * e + (1 - a) * f) / D;
  const z = C[12], j = z > 0 && Math.abs(z - 1) > 1e-9 ? (z ** s - 1) / (z - 1) : s, S = [L[0], L[1], 0, 0, X - L[0] * X - L[1] * Y, L[2], L[3], 0, 0, Y - L[2] * X - L[3] * Y, C[10] * j, C[11] * j, 1 + (z - 1) * j, C[13] * j, C[14] * j, 0, 0, 0, 1, 0];
  return { out: after(S, F), leaf: after(S, W), mirrored: turned, times: Math.sqrt(Math.abs(L[0] * L[3] - L[1] * L[2])) };
}
/** The leaf a grain lies in: its word up to the first letter that is not the stem's. Without a stem, up to where the piece is under half the size of the whole. */
export function leafOf(rule, word) { const w = wordOf(rule, word); return w && !thin(rule.maps, w) ? w : null; }
function wordOf(rule, word) { if (rule.stem) { const i = word.findIndex(l => l !== rule.stem.to); if (i < 0) return null; const w = [...word.slice(0, Math.min(i, 8)), word[i]]; if (w.at(-1) === rule.stem.map) { w[w.length - 1] = rule.maps.findIndex((m, j) => m.w > 0 && j !== rule.stem.to && j !== rule.stem.map); } return w; } let k = 1; for (let i = 0; i < Math.min(16, word.length); i++) { const m = rule.maps[word[i]]; k *= Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)); if (k < .5) return word.slice(0, i + 1); } return null; }

const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, table = A => [A[0], A[1], A[4], 0, A[5], A[6], A[9], 0, A[10], A[11], A[12], A[13], A[14]];
/** The journey into a leaf takes GO seconds, quick at first and then slowly settling. Then the plant one has left falls as loose sand where it stands, what is nearest the eye first: that which stands before the new leaf in the last AHEAD seconds of the way, thinning out over at least half a second, so that the leaf is free when one arrives; the last grain sets out about OVER seconds after arrival. (It once slid away sideways, and its pale curled end crossed the picture in front of the new leaf; for most leaves no side is free.) */
export const GO = 3, REST = 2.8, AHEAD = 1.3, OVER = .9, LEAVE = GO + REST, LAID = GO + OVER + .8;
export const way = c => { const x = Math.min(1, Math.max(0, c / GO)), y = x * x * 1.09 / (x + .09); return { s: 1 - (1 - y) ** 2.6 }; };
/** Where one is after the leaves `road`: the mirror image or not, and how many times smaller than the first plant. */
export function depthOf(rule, lift, road) { let mirrored = false, times = 1; for (const w of road) { const g = into(rule, lift, w, 1, mirrored); mirrored = g.mirrored; times *= g.times; } return { mirrored, times }; }
/** The near parts of the plant one leaves: stretches of its stem about the joint, and the leaves there. The word, whether it is a stalk, its share of the grains. */
function parts(rule, word) {
  const live = rule.maps.map((m, i) => i).filter(i => rule.maps[i].w > 0), t = rule.stem; if (!t) return live.filter(l => l !== word.at(-1)).slice(0, 8).map((l, i, a) => [[...word.slice(0, -1), l], 0, Math.min(.06, .36 / a.length)]);
  const j = word.length - 1, on = k => Array(k).fill(t.to), leaves = live.filter(l => l !== t.to && l !== t.map), o = []; if (t.map >= 0) for (const k of [j, j + 1, j + 2, j - 1]) if (k >= 0) o.push([on(k), 1, .035]);
  for (const k of [j, j + 1, j - 1]) if (k >= 0) for (const l of leaves) if (o.length < 8 && !(k === j && l === word[j])) o.push([[...on(k), l], 0, .06]); return o;
}
/** above: one is coming out, and the plant one had left is laid again by grains from above, from LAID down to GO. For the chip, c seconds into the journey into `word`. eye: { cam, tgt, lens, aspect } that will be there on arrival; room(v): a place of the plant in the room. */
export function journey(rule, lift, word, mirrored, c, shares, eye, room, above = false) {
  const { s } = way(c), g = into(rule, lift, word, s, mirrored), F = flip(mirrored), W = whole(rule, lift, word), share = word.reduce((p, l) => p * shares[l], 1), k = g.times, zero = [0, 0, 0, 0], J = room(at(after(F, W), zero));
  // The leaf's own foot is on the sand well before it is grown, so that it never hangs in the air.
  { const r0 = at(after(F, W), zero), r = at(g.leaf, zero), down = 1 - smooth(0, .7, s); [4, 9, 14].forEach((o, i) => { const d = r0[i] * down - r[i]; g.leaf[o] += d; g.out[o] += d; }); } const A = room(at(g.leaf, zero)), V = after(F, whole(rule, lift, rule.stem ? word.slice(0, -1) : [])), up0 = room(at(V, zero)), up1 = room(at(V, [0, 7, 0, .8])), tip = room(at(after(F, W), [0, 8, 0, 1]));
  // The plant one leaves keeps upright, grows about the joint, and moves to the side its stem leans to (or, if it is upright, away from the leaf): on arrival its stem stands at the edge of the glass.
  const lean = up1[0] - up0[0], side = Math.abs(lean) > .25 * Math.abs(up1[1] - up0[1]) ? Math.sign(lean) : tip[0] >= J[0] ? -1 : 1, f = eye.tgt.map((v, i) => eye.cam[i] - v), n = Math.hypot(...f), near = .12 * n, z = n - near, half = z * eye.aspect / eye.lens, end = room([0, 0, 0, 0]), go = smooth(.12, .97, s), X = eye.tgt[0] + side * .84 * half - end[0], push = [X * go, f[1] / n * near * go * .5, f[2] / n * near * go];
  const w = [...word, ...Array(16).fill(0)].slice(0, 16), L = parts(rule, word), rowsOf = [], along = []; let sum = 0; for (const [p, stalk, q] of L) { const T = whole(rule, lift, p); sum += q; rowsOf.push(T[0], T[1], T[4], T[15], T[5], T[6], T[9], T[16], T[10], T[11], T[12], T[13], T[14], T[18], stalk, sum); along.push(T[19]); }
  while (rowsOf.length < 128) rowsOf.push(0); while (along.length < 8) along.push(0);
  return { deep: [...table(g.leaf), Math.min(.3, share * (k * k - 1)), 1, smooth(.15, .85, s), ...table(g.out), word.length, c > GO - AHEAD ? GO - AHEAD - c - (above ? 100 : 0) : 1 - smooth(0, .3, s), mirrored ? -1 : 1, ...w, ...J, k, ...A.map((v, i) => v + push[i]), k ** .7, sum, L.length, 0, 0, ...along, ...rowsOf], s, times: k, mirrored: g.mirrored, out: g.out, leaf: g.leaf };
}
/** At rest in a leaf that is the mirror image. */
export const REST_MIRRORED = (() => { const a = new Array(196).fill(0); a[14] = 2; return a; })();
