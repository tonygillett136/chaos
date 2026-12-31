// Going into a leaf. A leaf is the plant put through a word of its rules, so to arrive in it is to undo that word: the leaf then IS the plant, grain for grain, and stands where it stood.
// On the way the world grows about the one point that word leaves in place. Every number is measured from the frame one is in, so depth costs no accuracy.
import { rows } from './lift.js';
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
export function leafOf(rule, word) { if (rule.stem) { const i = word.findIndex(l => l !== rule.stem.to); if (i < 0 || i > 24) return null; const w = word.slice(0, i + 1); if (w[i] === rule.stem.map) { w[i] = rule.maps.findIndex((m, j) => m.w > 0 && j !== rule.stem.to && j !== rule.stem.map); } return w; } let k = 1; for (let i = 0; i < word.length; i++) { const m = rule.maps[word[i]]; k *= Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)); if (k < .5) return word.slice(0, i + 1); } return null; }

const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, table = A => [A[0], A[1], A[4], 0, A[5], A[6], A[9], 0, A[10], A[11], A[12], A[13], A[14]];
/** For the chip: `depth` leaves deep on the road `path` (a list of words); 1.5 is halfway from the first leaf into the second. The leaf is given as many grains as keep it as thick as the plant was, and on arrival all. */
export function dive(rule, lift, path, depth, shares) {
  let mirrored = false, times = 1; const n = Math.min(path.length - 1, Math.floor(depth)); for (let i = 0; i < n; i++) { const g = into(rule, lift, path[i], 1, mirrored); mirrored = g.mirrored; times *= g.times; }
  const s = Math.min(1, depth - n), g = into(rule, lift, path[n], s, mirrored), part = path[n].reduce((p, l) => p * shares[l], 1), given = Math.min(1, Math.max(part * (g.times ** 2 - 1), smooth(.45, 1, s))), gone = given + (1 - given) * (1 - smooth(.55, 1, s));
  return { deep: [...table(g.leaf), given, gone, 1, ...table(g.out), 0, 0, 0], times: times * g.times, mirrored: s >= 1 ? g.mirrored : mirrored };
}
