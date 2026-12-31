// One shape becomes another without a cut. The rules lean slowly from the first set to the second, and every grain keeps its dice.
// A grain is a word of choices. The two sets have other weights, so the word must change too: each grain has a word for either shape, as alike as the
// weights allow. Depth by depth, the largest pieces first, the old choice's map leans into the new choice's: so whole pieces are carried stiff, and nothing dissolves.
import { between, toUV, fromUV } from './model/affine.js'; import { mix, dice, letter, gates } from './model/address.js'; import { PRESETS, FILES } from './model/presets1991.js'; import { asRule } from './model/game91.js'; import { shares } from './model/rules.js'; import { through } from './model/winds.js'; import { PAIRS, SLOTS, ROWS } from './shaders.js';
export const named = n => { const c = [...PRESETS, ...FILES].find(p => p.name === n); return asRule(c); };
const POINTS = [[-3, 0], [3, 0], [0, 9]], far = (p, q) => { let s = 0; for (const k of [.35, .7, 1]) { const m = between(p, q, k); for (const [x, y] of POINTS) s += Math.hypot((m.a - p.a) * x + (m.b - p.b) * y + m.e - p.e, (m.c - p.c) * x + (m.d - p.d) * y + m.f - p.f); } return s / 9; };
/** Which rule of `to` each rule of `from` becomes. from keeps its order, for its grains have their words already; `to` is put in the order that moves the least sand. A rule without a partner starts as a copy of another, with no sand of its own. */
export function pairUp(from, to) {
  const A = from.maps, B = to.maps, n = Math.max(A.length, B.length), wa = shares(from), wb = shares(to), cost = A.map((a, i) => B.map((b, j) => far(a, b) * (.15 + Math.max(wa[i], wb[j])) - 6 * Math.min(wa[i], wb[j]))); let best = null, top = 1e18; const use = [], taken = new Set(), need = Math.max(0, A.length - B.length);
  const go = (i, sum, left) => { if (sum - 6 > top) return; if (i === A.length) { if (sum < top) { top = sum; best = use.slice(); } return; } for (let j = 0; j < B.length; j++) if (!taken.has(j)) { taken.add(j); use.push(j); go(i + 1, sum + cost[i][j], left); use.pop(); taken.delete(j); } if (left) { use.push(-1); go(i + 1, sum + .5, left - 1); use.pop(); } }; go(0, 0, need);
  const like = (m, M) => M.reduce((b, q, i) => far(q, m) < far(M[b], m) ? i : b, 0), rest = B.map((_, j) => j).filter(j => !best.includes(j)), a = [], b = []; for (let k = 0; k < n; k++) { const j = k < A.length ? best[k] : rest[k - A.length]; a.push(k < A.length ? { ...A[k] } : { ...A[like(B[j], A)], w: 0 }); b.push(j >= 0 ? { ...B[j], at: j } : { ...B[like(A[k], B)], w: 0, at: -1 }); } return { from: a, to: b, n };
}
/** The word of the other shape, from the first one's word: a letter stays wherever the weights let it. was, now: shares by slot. */
export function reword(l, i, turn, was, now) { const w = was[l] ?? 0, u = mix((dice(i, turn, 77, 1) ^ 0x5bd1e995) >>> 0) / 4294967296; if (u * w < Math.min(w, now[l] ?? 0)) return l; let s = 0; for (let k = 0; k < now.length; k++) s += Math.max(0, now[k] - (was[k] ?? 0)); let v = mix((dice(i, turn, 78, 1) ^ 0x2545f491) >>> 0) / 4294967296 * s; for (let k = 0; k < now.length; k++) { v -= Math.max(0, now[k] - (was[k] ?? 0)); if (v < 0) return k; } return l; }
/** A round of shapes that begins and ends at `home`. Each: its rules by slot, the share of sand each slot has; the slots are the same all the way round, so any one can lean into the next. */
export function round(home, shapes) {
  const w = shares(home), S = [{ name: null, maps: home.maps.map(m => ({ ...m })), stem: home.stem, share: w }, ...shapes.map(({ name, rule }) => { const { to } = pairUp(home, rule), s = to.reduce((a, m) => a + m.w, 0); return { name, maps: to.map(({ at, ...m }) => m), stem: null, share: to.map(m => m.w / s) }; })], n = Math.max(...S.map(s => s.maps.length));
  for (const s of S) { while (s.maps.length < n) { const k = s.maps.length, other = S.find(o => o !== s && o.maps.length > k).maps[k]; let b = 0; s.maps.slice(0, home.maps.length).forEach((m, i) => { if (far(m, other) < far(s.maps[b], other)) b = i; }); s.maps.push({ ...s.maps[b], w: 0 }); s.share.push(0); (s.like ??= [])[k] = b; } } return S;
}
/** The rules part way: k from 0 to 1. Each turns by angle, and which way round is settled by the shapes at rest (a0, b0): the live fern sways, and a turn of nearly half a circle would change its mind on the way. */
const short = d => d - 2 * Math.PI * Math.round(d / (2 * Math.PI)), about = (p, q, p0, q0) => { const d = short(q0 - p0); return d + short(q - p - d); };
export const lean = (a, b, k, a0 = a, b0 = b) => a.map((m, i) => { if (k <= 0) return { ...m }; if (k >= 1) return { ...b[i], w: m.w }; const [A, Z, A0, Z0] = [m, b[i], a0[i], b0[i]].map(toUV), L = (x, y) => x + (y - x) * k, way = (r, R) => { const p = A[r] > 1e-9 ? A[R] : Z[R], q = Z[r] > 1e-9 ? Z[R] : p, p0 = A0[r] > 1e-9 ? A0[R] : Z0[R], q0 = Z0[r] > 1e-9 ? Z0[R] : p0; return p + about(p, q, p0, q0) * k; }; return { ...fromUV({ u: L(A.u, Z.u), U: way('u', 'U'), v: L(A.v, Z.v), V: way('v', 'V'), e: L(A.e, Z.e), f: L(A.f, Z.f) }), w: m.w }; });

// ---------- when. Seconds of the show's clock.
/** The second plant falls and its sand comes to the first. Then round after round, for as long as anyone watches: the game plays itself, what it drew rests, leans into another shape, rests, comes home, and the winds blow for a while.
 *  Three rounds, each with a change of its own; play: which shape the grain draws, to: which it becomes. */
export const FALLS = 61, FIRST = 70, LEAN = 8, NAMES = ['Cabbage', 'Peitgen tree', 'Sierpinski', 'Nautilus'], ROUNDS = [{ play: 0, to: 1 }, { play: 2, to: 3 }, { play: 0, to: 4 }], TURNS = 1, SWAP = 2.6, GOES = 31, SOONER = 29, BACK = 49.5, HOME = BACK + LEAN, ROUND = 80;
/** When the grain has drawn the fern, the show goes into one of its leaves: a leaf is the plant, so it need not come out again, and what follows begins from there. It is the lower left leaf, which is no mirror image, and it keeps the colour the grain gave it until it stands alone. */
export const STROLL = 20.2, LEAF = [2];
/** Which round it is, and how far into it. null before the first. */
export const clock = t => { if (t < FIRST) return null; const n = Math.floor((t - FIRST) / ROUND); return { n, q: t - FIRST - n * ROUND, ...ROUNDS[n % ROUNDS.length] }; };
/** The clock of a change: half as fast again a quarter of the way, where the sand is all lumps; half as fast near the end, where the new shape settles. */
export const brisk = u => u + .08 * (1 - Math.cos(2 * Math.PI * u));
/** On its way home from the Nautilus the last pieces join sooner. */
const back = u => through([0, 2, 3.9, 5.4, 8], [0, .3, .62, .93, 1], u * 8);
/** When a round's change begins. The fern, which has shown its leaf by then, goes two seconds sooner than the tree. */
export const goes = c => c.play ? GOES : SOONER;
/** Which two shapes, and how far between them: x of the time, k of the lean; side: the pack its words are in. null while the fern is at home. */
export function step(t) { const c = clock(t); if (!c || c.q >= HOME) return null; const { q, play, to } = c, side = play ? 1 : 0; if (q < goes(c)) { if (!play || q < TURNS) return null; if (q >= SWAP) return { i: play, to, x: 0, k: 0, side }; const x = (q - TURNS) / (SWAP - TURNS); return { i: 0, to: play, x, k: x * x * (3 - 2 * x), side: 0 }; } /* the stain of the fern turns into that of what comes next, flat on the sand */ const home = q >= BACK, u = Math.min(1, (q - (home ? BACK : goes(c))) / LEAN), x = to === 4 && home ? back(u) : brisk(u), k = x * x * (3 - 2 * x); return home ? { i: to, to: 0, x, k, side: 1 - side } : { i: play, to, x, k, side }; }
/** What will be wanted next: the shape for the second pack, and the changes to be measured beforehand. */
export function ahead(t) { const c = clock(t), r = !c ? ROUNDS[0] : c.q < goes(c) ? c : ROUNDS[(c.n + 1) % ROUNDS.length]; return { shape: r.play || r.to, pairs: [...(r.play ? [[0, r.play]] : []), [r.play, r.to], [r.to, 0]] }; }
/** How much wind there is, and how much air: none while the grain plays and until its plant has taken over. */
const ease = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const windy = t => { const c = clock(t); return c ? ease(HOME, HOME + 5, c.q) * (1 - ease(ROUND - 5, ROUND - 1.5, c.q)) : 1 - ease(FALLS + 2.5, FALLS + 6.5, t); }; // and it dies down before the first game: the fern would only curl once more, as at the beginning
export const airy = t => { const c = clock(t); return c ? ease(23.5, 27, c.q) * (1 - ease(ROUND - 3, ROUND - .3, c.q)) : 1 - ease(FIRST - 3, FIRST - .3, t); };
/** The pack of words the next shape needs, dealt a slice at a time while nobody uses that pack. */
export function dealer(ring, home, size) { const G = gates(home.maps), had = [0, -1]; let job = null; return {
  /** next: which shape will be wanted, in which pack; all: it is wanted now. Gives {pack, at, bytes, key} to send, or null. */
  ask(next, pack, all) { if (had[pack] === next) return null; if (!job || job.next !== next) { job = { next, pack, at: 0 }; had[pack] = -1; } const n = Math.min(size - job.at, all ? size : 1024), b = new Uint8Array(n * 8), s = ring[next]; for (let q = 0; q < n; q++) { const g = (0x40000000 + job.at + q) >>> 0; for (let t = 0; t < 8; t++) { const l = letter(g, t, G); b[q * 8 + t] = next === 0 ? l : reword(l, g, t, ring[0].share, s.share); } } const out = { pack, at: job.at, bytes: b, key: 'part' }; job.at += n; if (job.at >= size) { had[pack] = next; job = null; out.key = next === 0 ? G.join() : 'round ' + next; } return out; },
  /** The packs hold the fern's words, or, on a new chip (bare), nothing. */
  home() { if (had[0] !== 0) { had[0] = 0; if (job?.pack === 0) job = null; } },
  forget(bare = false) { job = null; had[0] = bare ? -1 : 0; had[1] = -1; } }; }
/** How far depth t has leaned at time x of the change: the largest pieces go first, stiff, still made of the old shape; what they are made of follows. */
/** On the way home it is the other way about: the smallest turn into ferns where they stand, and those gather, by threes, into one. */
const GATHER = [.62, .46, .32, .20, .10, 0, 0, 0, 0];
export const level = (x, t, home = false) => { t = Math.min(t, 8); const q = Math.max(0, Math.min(1, home ? (x - GATHER[t]) / .38 : (x - .06 * t) / .52)); return q * q * (3 - 2 * q); };
/** The fern on its way to a spiral rolls itself up instead. Its largest rule, which carries the plant from one pair of leaves to the next, leans first and at every depth alike, so that the plant curls from its tip and stays whole; the leaves change when it has curled. */
export const rolled = (x, main) => { const q = Math.max(0, Math.min(1, main ? x / .62 : (x - .3) / .7)); return q * q * (3 - 2 * q); };
/** How shape i of the round goes to shape j. */
export const way = (i, j) => j === 0 ? 'home' : i === 0 && (j === 1 || j === 4) ? 'roll' : 'out';
/** The rows for the chip while A becomes Z. A, Z: {maps, rows (as each stands by itself), rest, share}. For each depth and each pair of old rule and new: the map between them. low: how far the whole is let down, so that it stays on the sand. The last number of a row is how far that depth has gone. */
export function pairs(A, Z, x, low = 0, out = new Float32Array(ROWS * 16), how = 'out') {
  const main = A.share.indexOf(Math.max(...A.share)); for (let t = 0; t < 9; t++) for (let a = 0; a < A.maps.length; a++) if (A.share[a] > 0) { const k = how === 'roll' ? rolled(x, a === main) : level(x, t, how === 'home'); for (let b = 0; b < Z.maps.length; b++) if (Z.share[b] > 0) { const o = (PAIRS + (t * SLOTS + a) * SLOTS + b) * 16, [m] = k <= 0 ? [A.maps[a]] : k >= 1 ? [Z.maps[b]] : lean([A.maps[a]], [Z.maps[b]], k, [A.rest[a]], [Z.rest[b]]);
    out[o] = m.a; out[o + 1] = m.b; out[o + 2] = m.c; out[o + 3] = m.d; out[o + 4] = m.e; out[o + 5] = m.f - (t ? 0 : low); for (let q = 6; q < 15; q++) out[o + q] = A.rows[16 * a + q] + (Z.rows[16 * b + q] - A.rows[16 * a + q]) * k; out[o + 15] = k; } } return out; }
/** Where a grain stands, by the rows: wa, wb its two words, 48 letters each. The 64-bit road, to hold the chip to. */
export const placed = (Q, wa, wb, [x, y]) => { for (let t = wa.length - 1; t >= 0; t--) { const o = (PAIRS + (Math.min(t, 8) * SLOTS + wa[t]) * SLOTS + wb[t]) * 16, X = Q[o] * x + Q[o + 1] * y + Q[o + 4]; y = Q[o + 2] * x + Q[o + 3] * y + Q[o + 5]; x = X; } return [x, y]; };
/** How low the lowest hundredth of the sand lies at 33 moments of a change, less the straight way from its beginning to its end. A little a call, so that no frame waits for it: null until it is all there. */
export function lows(ring, home, i, j) {
  const G = gates(home.maps), N = 600, W = [], Y = [], out = new Float32Array(ROWS * 16), [A, Z] = [ring[i], ring[j]].map(s => ({ maps: s.maps, rest: s.maps, share: s.share, rows: new Float32Array(s.maps.length * 16) })), as = (s, l, g, t) => s ? reword(l, g, t, ring[0].share, ring[s].share) : l;
  return () => { if (W.length < N) { for (let n = 0; n < 40; n++) { const g = W.length, a = [], b = []; for (let t = 0; t < 40; t++) { const l = letter(g, t, G, 5); a.push(as(i, l, g, t)); b.push(as(j, l, g, t)); } W.push([a, b]); } return null; }
    if (Y.length < 33) { const Q = pairs(A, Z, Y.length / 32, 0, out, way(i, j)), y = W.map(([a, b]) => placed(Q, a, b, [0, 0])[1]).sort((p, r) => p - r); Y.push(y[N / 100]); if (Y.length < 33) return null; } return Y.map((y, q) => y - (Y[0] + (Y[32] - Y[0]) * q / 32)); }; }
