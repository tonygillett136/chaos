// The touch: from where the view is to a small copy near the place that was pressed; and back up.
import * as D from './model/decimal.js'; import { copySlowly } from './model/copies.js'; import { orbiting } from './model/deep.js'; import { leaping, leap64, inHeart, PACE } from './model/leaps.js';
import { createPath } from './path.js'; import { stepsFor } from './model/field.js';
const num = D.num, W = 1824 * .0055;
/** The exact middle of view v of a path, as decimals. */
export const middle = (path, v) => { const k = Math.ceil(-Math.log10(v.w)) + 12, f = o => D.parse(o.toExponential(17)); return [D.round(D.add(D.parse(path.fall.x), f(v.ox)), k), D.round(D.add(D.parse(path.fall.y), f(v.oy)), k)]; };
/** Where on the bed a dot of the picture lies (u across, v down, 0 to 1), at the height of the ground; null above the horizon. */
/** The other way round: where on the screen, 0 to 1 across and down, a place on the bed is seen. */
export function onScreen(cam, aspect, x, z, height = .2) {
  const sub = (a, b) => a.map((q, i) => q - b[i]), unit = a => { const l = Math.hypot(...a); return a.map(q => q / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const F = unit(sub(cam.tgt, cam.eye)), r = unit(cross([0, 1, 0], F)), up = cross(F, r), lens = cam.lens * Math.min(1, aspect / 1.25), d = sub([x, height, z], cam.eye), far = dot(d, F); return [(dot(d, r) * lens / far / aspect + 1) / 2, (1 - dot(d, up) * lens / far) / 2];
}
export function onBed(cam, aspect, u, v, height = .2) {
  const sub = (a, b) => a.map((q, i) => q - b[i]), unit = a => { const l = Math.hypot(...a); return a.map(q => q / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const F = unit(sub(cam.tgt, cam.eye)), r = unit(cross([0, 1, 0], F)), up = cross(F, r), lens = cam.lens * Math.min(1, aspect / 1.25), x = (2 * u - 1) * aspect, y = 1 - 2 * v, d = F.map((q, i) => q * lens + r[i] * x + up[i] * y); if (d[1] > -.05) return null; const t = (height - cam.eye[1]) / d[1]; return [cam.eye[0] + d[0] * t, cam.eye[2] + d[2] * t];
}
/** How many widths of the view away a goal may lie: farther, and the sheets laid along the way would not cover what is seen. */
const FAR = .85;
export const place = (path, v, [x, z]) => { const s = v.w / W, c = Math.cos(v.turn), n = Math.sin(v.turn), [mx, my] = middle(path, v), k = Math.ceil(-Math.log10(v.w)) + 12, f = o => D.parse((o * s).toExponential(17)); return [D.round(D.add(mx, f(x * c - z * n)), k), D.round(D.add(my, f(x * n + z * c)), k)]; };
/** The place on the bed nearest to `spot` where glass meets land, if `spot` is in the glass; else null. A generator. */
function* shoreFrom(path, v, [x, z]) {
  const s = v.w / W, c = Math.cos(v.turn), n = Math.sin(v.turn), table = yield* leaping(path.orbit, Math.hypot(v.ox, v.oy) + 45 * v.w), wet = (a, b) => !leap64(path.orbit, table, v.ox + (a * c - b * n) * s, v.oy + (a * n + b * c) * s, Math.max(v.steps, 1500), v.w).n; if (!wet(x, z)) return null;
  let best = null; for (let i = 0; i < 24; i++) { yield; const a = Math.cos(i * .2618), b = Math.sin(i * .2618); let r = .06, was = 0; while (r < (best?.r ?? 400) && wet(x + a * r, z + b * r)) { was = r; r *= 1.35; } if (r >= (best?.r ?? 400)) continue; for (let j = 0; j < 9; j++) { const m = (r + was) / 2; wet(x + a * m, z + b * m) ? was = m : r = m; } if (!best || r < best.r) best = { r, at: [x + a * r, z + b * r] }; } return best?.at ?? null;
}
/** The deepest view the chip's own numbers are good for, and the size of the smallest copy that can still be shown whole. */
export const DEEPEST = 1e-22, SMALLEST = DEEPEST / 7;
/** A way from the present view to `copy` ({x, y: decimals, period, size, turn}), a little at a time: a generator, whose last value is {path, copy, shift, far}. far: the goal is beyond reach, and the path begins nearer to it than the view is; change over in the dark.
 *  now(): {path, v, speed}, the view as it is at that moment, for the fall goes on while we work; the new one starts exactly there, at the speed it had (halvings a second). */
export function* join(now, copy, more = {}) {
  const c = copy, k = Math.ceil(-Math.log10(c.size)) + 14, X = D.round(c.x, k), Y = D.round(c.y, k), deep = Math.log2(now().v.w / (7 * c.size)), P = c.F?.P ?? Math.ceil(-Math.log2(c.size)) * 3 + 96;
  const fall = ({ path, v, speed }) => { const [mx, my] = middle(path, v), off = [num(D.sub(mx, X)), num(D.sub(my, Y))], d = Math.hypot(...off) / v.w; if (d > FAR) { off[0] *= FAR / d; off[1] *= FAR / d; } let turn = c.turn; while (turn - v.turn > Math.PI) turn -= 2 * Math.PI; while (turn - v.turn < -Math.PI) turn += 2 * Math.PI;
    return { id: 'touch', x: D.text(X), y: D.text(Y), period: c.period, size: c.size, turn, first: v.turn, off, wide: v.w, base: path.base, floor: Math.min(v.steps, 4e5), law: 1.35, close: 7, beside: [-.5, 0], seconds: Math.min(11, Math.max(6.5, deep / 1.9 + 2.5)), edge: true, push: Math.max(0, Math.min(2, speed ?? 0)), ...more }; };
  yield; const ref = yield* orbiting(c.c?.[0] ?? c.x, c.c?.[1] ?? c.y, 0, P, c.period); yield; const first = createPath(fall({ ...now(), speed: 0 }), { ref, rows: [] }); while (!first.fill()) yield;
  const last = now(), made = fall(last), [lx, ly] = middle(last.path, last.v), far = Math.hypot(num(D.sub(lx, X)), num(D.sub(ly, Y))) > FAR * last.v.w; return { far, path: createPath(made, { ref, rows: first.rows }), copy: c, shift: [num(D.sub(D.parse(last.path.fall.x), X)), num(D.sub(D.parse(last.path.fall.y), Y))] };
}
/** Looks for a copy near the bed point `spot` to fall to, and the way there; or null. */
export function* seek(now, spot) {
  const { path, v } = now(); if (v.w <= DEEPEST * 1.5) return null; const shore = yield* shoreFrom(path, v, spot); yield; if (v.w < SMALLEST * 7 * 32) return yield* closer(now, shore ?? spot); const middleOf = shore ?? spot, rings = shore ? [0, .02, .06, .15, .4] : [0, .12, .3, .6, 1, 1.5, 2.2];
  // Rings round the finger, wider and wider, until there is a copy small enough to be a fall, near enough to be the place pressed, and one the chip can show.
  const all = new Map(); let looked = 0, pains = 0; const best = () => [...all.values()].filter(q => !q.no).sort((a, b) => a.cost - b.cost)[0];
  for (const r of rings) { for (let i = 0; i < (r ? 8 : 1); i++) { const at = place(path, v, [middleOf[0] + r * Math.cos(i * .7854), middleOf[1] + r * Math.sin(i * .7854)]);
    for (const reach of [.05, .012, .003]) { if (pains > PAINS) break; const hunt = copySlowly(at[0], at[1], reach * v.w, { max: best() ? 4000 : 20000 }); let h; while (!(h = hunt.next()).done) { pains++; yield; if (pains > PAINS) break; } const c = h.value; yield; if (!c || c.off > 3 * reach * v.w || !(c.size > 0)) continue; const deep = Math.log2(v.w / (7 * c.size)); if (deep < 5 || deep > 18 || c.size < SMALLEST) continue; const name = c.period + ':' + c.size.toPrecision(6); if (!all.has(name)) all.set(name, { cost: Math.abs(deep - 12) + r * 6 + c.period / 300, c }); } }
    for (let b; (b = best()) && (b.cost < 6 || r === rings.at(-1)) && looked < 24;) { looked++; const ref = yield* orbiting(b.c.c?.[0] ?? b.c.x, b.c.c?.[1] ?? b.c.y, 0, b.c.F?.P ?? Math.ceil(-Math.log2(b.c.size)) * 3 + 96, b.c.period); yield; const is = yield* shows(ref, b.c, v.w); if (is) return yield* join(now, b.c, is.heavy ? { heavy: true } : {}); b.no = true; } if (pains > PAINS && !best()) break; }
  return yield* closer(now, shore ?? spot);
}
/** So many breaths (300 steps of an exact orbit each) may the search take before it goes simply closer. */
const PAINS = 2500;
/** No copy near that can be shown: a hundred times closer (ten or three, if that is all that can be) to the shore next to the place pressed. A generator.
 *  Not any shore will do: right against a small copy numbers linger longer than a grain may be followed, and all would be black. So several ways down to the shore are tried, the one with the shortest counts first, and the picture there is asked whether there is land in it. */
export function* closer(now, at) {
  const { path, v } = now(), s = v.w / W, c = Math.cos(v.turn), n = Math.sin(v.turn), far = (x, z) => [v.ox + (x * c - z * n) * s, v.oy + (x * n + z * c) * s], table = yield* leaping(path.orbit, Math.hypot(v.ox, v.oy) + 4 * v.w), look = q => leap64(path.orbit, table, q[0], q[1], 4e5, 1, undefined, 20000), f = path.fall, within = f.within ?? (f.period > 1 && v.w < 200 * f.size ? [f.period, f.size] : null);
  let end = 0, p = null; const start = []; for (const r of [0, .15, .4, .9]) for (let i = 0; i < (r ? 6 : 1); i++) start.push(far(at[0] + r * Math.cos(i * 1.047 + r), at[1] + r * Math.sin(i * 1.047 + r)));
  for (const by of [100, 30, 10, 3]) { end = Math.max(DEEPEST, v.w / by); const found = []; for (const [o, first] of start.entries()) { let q = first, d = look(q); yield; for (let i = 0; i < 40 && d.n && d.d > end * .06; i++) { let best = d, to = q; for (let j = 0; j < 8; j++) { const e = d.d * .6, a = [q[0] + e * Math.cos(j * .7854), q[1] + e * Math.sin(j * .7854)], m = look(a); yield; if (m.n && m.d < best.d) { best = m; to = a; } } if (to === q) break; q = to; d = best; } if (d.n && d.d < end * .2) found.push({ q, cost: Math.log2(d.work) + o * .08 }); }
    found.sort((a, b) => a.cost - b.cost); for (const { q } of found.slice(0, 6)) { let land = 0, work = 0; for (let i = 0; i < 60; i++) { if (i % 6 === 5) yield; const x = ((i * .61803) % 1 - .5) * .5 * end, y = ((i + .5) / 60 - .5) * .35 * end, m = look([q[0] + x, q[1] + y]); work += m.work; if (m.n) land++; } if (land > 36 && laying(work / 60, Math.log2(by)) < 7) { p = q; break; } } if (p) break; }
  if (!p) return null;
  const k = Math.ceil(-Math.log10(DEEPEST)) + 12, big = o => D.parse(o.toExponential(17)), X = D.round(D.add(D.parse(f.x), big(p[0])), k), Y = D.round(D.add(D.parse(f.y), big(p[1])), k), steps = 4e5; yield; const ref = yield* orbiting(X, Y, Math.min(steps, 6e4), 320); yield;
  const fall = q => { const [mx, my] = middle(q.path, q.v); return { id: 'closer', x: D.text(X), y: D.text(Y), period: 0, heavy: true, size: end, turn: q.v.turn, first: q.v.turn, off: [num(D.sub(mx, X)), num(D.sub(my, Y))], wide: q.v.w, base: q.path.base, floor: 4e5, ...(within ? { within } : {}), law: 1.35, close: 1, beside: [0, 0], seconds: Math.max(3, Math.log2(q.v.w / end) / 1.9 + 2) }; };
  const first = createPath(fall(now()), { ref, rows: [] }); while (!first.fill()) yield; const q = now(); return { far: false, path: createPath(fall(q), { ref, rows: first.rows }), copy: null, shift: [num(D.sub(D.parse(q.path.fall.x), X)), num(D.sub(D.parse(q.path.fall.y), Y))] };
}
/** Seconds of a fall that go to laying its sand: so many leaps a grain, so many halvings, a sheet for each, LAYING thousandths of a second in every frame. */
const laying = (leaps, halvings) => leaps * halvings * PACE * 1824 ** 2 / (8 * 60);
/** Is there a shore in the picture of this copy, and can its sand be laid while the view falls? Null, or {heavy}: some grains round it cost more than the 4,000 leaps a grain may have while the view moves, and must have them all the same, or they would be drawn black. Asked of the view at rest and of two on the way. */
export function* shows(ref, c, from) {
  const co = Math.cos(c.turn), si = Math.sin(c.turn), end = 7 * c.size, steps = Math.max(stepsFor(end), Math.min(4e5, 250 * c.period)); let heavy = false, all = 0;
  for (const [w, most] of [[end, .3], [end * 6, .5], [Math.max(end * 6, Math.sqrt(end * from)), .6]]) { const table = yield* leaping(ref, w * .9); let black = 0, lie = 0, work = 0; const n = 140; for (let i = 0; i < n; i++) { if (i % 6 === 5) yield; const x = ((i * .61803) % 1 - .5) * .62 * w - .5 * c.size, y = ((i + .5) / n - .5) * .42 * w; if (inHeart(x / c.size, y / c.size)) { black++; continue; } const q = leap64(ref, table, x * co - y * si, x * si + y * co, Math.min(steps, 4e5), w / 1824, undefined, 40000); work += q.work; if (!q.n) black++; else if (q.work > 4000) lie++; } all += work / n / 3; if (black > n * most || laying(all, Math.log2(from / end)) > 10) return null; if (lie > n * .02) heavy = true; } return { heavy };
}
/** The same, all at once, for tests. */
export function wayTo(path, v, spot) { const g = seek(() => ({ path, v, speed: 0 }), spot); let r; do r = g.next(); while (!r.done); return r.value; }

/** What a page calls the width of the view: what is seen across the middle of a wide screen. A sheet is twice as wide. */
export const SEEN = .5;
/** The finest sheet of a path is so many times narrower than its last view (path.js, `last`), and asks for a few more steps. An orbit must be long enough for that one, or the grains that leave last would find no orbit to follow. */
const FINER = 2 ** 1.6;
/** The way to an exact place typed, linked or kept: a fall from the whole set that ends there, and is entered at its end, so that Up climbs out of it. A generator.
 *  want: {x, y: text, w: text or number, as seen, turn, steps: null for as many as it takes, asked: the count that was wanted, if this device was too slow for it}. Its value: a path. */
export function* wayDown({ x, y, w, turn = 0, steps = null, asked = null }) {
  const size = +w / SEEN, wide = Math.max(7, size), far = Math.log2(wide / size), P = Math.max(192, Math.ceil(-Math.log2(size)) * 3 + 96), cx = D.parse(x), cy = D.parse(y);
  const least = steps ?? stepsFor(size / FINER); let n = steps ?? stepsFor(size), ref = yield* orbiting(cx, cy, least, P); yield;
  // Are they enough? Look at some grains with four times as many: while more than one in a hundred of them leave late, take more.
  if (steps === null) for (let k = 0; k < 4 && n < 2e5; k++) { const m = Math.min(2e5, n * 4), long = yield* orbiting(cx, cy, m, P); yield; const table = yield* leaping(long, size); let late = 0; for (let i = 0; i < 400; i++) { yield; const r = .4 * Math.sqrt((i + .5) / 400) * size, h = i * 2.399963, q = leap64(long, table, r * Math.cos(h), r * Math.sin(h), m, size); if (q.n > n) late++; } if (late <= 4) break; n = m; ref = long; }
  const fall = { id: 'place', x, y, period: 0, size, turn, start: [-.5, 0], wide, law: 1.35, exact: true, close: 1, beside: [0, 0], near: Math.max(n, least), ...(steps === null ? {} : { steps }), ...(asked === null ? {} : { asked }), seconds: Math.min(26, Math.max(3, far / 1.35 + 3)) };
  const path = createPath(fall, { ref, rows: [] }); while (!path.fill()) yield; return path;
}
/** The wheel: a way that narrows about the place on the bed under the pointer, which stays where it is on the screen. It counts from the orbit there is, so it can begin at once, and goes as far as single precision allows;
 *  `next` is the same with an orbit of the pointer's own place, which goes on to the deepest view: a generator, asked for while the first is used. */
export function steer(path, v, [x, z], s) {
  const u = v.w / W, c = Math.cos(v.turn), n = Math.sin(v.turn), p = [v.ox + (x * c - z * n) * u, v.oy + (x * n + z * c) * u], f = path.fall, within = f.within ?? (f.period > 1 && v.w < 200 * f.size ? [f.period, f.size] : null), at = path.rows[Math.max(0, Math.min(path.rows.length - 1, Math.round(s)))];
  const make = (X, Y, ref, off, to, w, rows) => { const end = Math.max(DEEPEST, Math.min(w / 2, Math.max(Math.hypot(...to) / 2500, w * 2 ** -40))); return createPath({ id: 'wheel', x: X, y: Y, period: 0, size: end, turn: v.turn, first: v.turn, off, wide: w, base: path.base, floor: Math.min(v.steps, 4e5), ...(within ? { within } : {}), law: 1, close: 1, beside: [(to[0] * c + to[1] * n) / end, (to[1] * c - to[0] * n) / end], seconds: Math.max(2, Math.log2(w / end) / 1.3) }, { ref, rows }); };
  return { path: make(f.x, f.y, path.ref, [v.ox, v.oy], p, v.w, [at]), *next(now) {
    const k = Math.ceil(-Math.log10(DEEPEST)) + 12, big = o => D.parse(o.toExponential(17)), X = D.round(D.add(D.parse(f.x), big(p[0])), k), Y = D.round(D.add(D.parse(f.y), big(p[1])), k), P = 320; yield; const deep = Math.max(DEEPEST, v.w * 2 ** -40), steps = Math.max(v.steps, within ? Math.min(4e5, Math.round(within[0] * stepsFor(deep / FINER / within[1]))) : stepsFor(deep / FINER)), ref = yield* orbiting(X, Y, Math.min(steps, 6e4), P); yield;
    const q = now(), [mx, my] = middle(q.path, q.v), off = [num(D.sub(mx, X)), num(D.sub(my, Y))]; return { path: make(D.text(X), D.text(Y), ref, off, [0, 0], q.v.w, [q.row ?? at]), shift: [num(D.sub(D.parse(q.path.fall.x), X)), num(D.sub(D.parse(q.path.fall.y), Y))] }; } };
}
