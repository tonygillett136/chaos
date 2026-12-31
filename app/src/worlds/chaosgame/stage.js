// Who holds the plant, what time it is, and where the eye is. The show runs until it is touched; from then on the plant is the visitor's, and nothing takes it away.
import * as S from './show.js'; import { grasp, bentFrom, GENTLE } from './model/hold.js'; import { bendRule, resize } from './model/winds.js'; import { box, seat, checkRule, worst } from './model/rules.js'; import { between } from './model/affine.js'; import { letter, gates, word, place } from './model/address.js'; import { rows } from './lift.js'; import { BANK, STEEP, TURN } from './shaders.js'; import { newThrow, initial } from './model/state.js'; import { createGame, pace } from './game.js';
const { SCALE, SIT, UP } = S, C = Math.cos(UP), D = Math.sin(UP), MANY = 5200, LONG = 28, NONE = [0, 0, 0, 0, 0, 0, 0, 1];
const up = (x, h, z) => [x, h * C + z * D, SIT[1] + z * C - h * D], span = r => { const b = box(r, 1e-3); return b ? Math.hypot(b[2] - b[0], b[3] - b[1]) : 0; };
const mixp = (a, b, k) => Object.fromEntries(Object.keys(a).map(n => [n, a[n] + (b[n] - a[n]) * k]));
/** Where nearly all the sand lies: the exact box, or, if a rule stretches and there is none, the middle 96 in 100 of 1,500 grains. */
export function extent(r) { if (worst(r) < 1) { const b = box(r, 1e-3); if (b && b.every(Number.isFinite)) return b; } const G = gates(r.maps), s = seat(r); if (!s) return null; const X = [], Y = []; for (let i = 0; i < 1500; i++) { const p = place(r.maps, word(i, 48, G), s); X.push(p[0]); Y.push(p[1]); } const q = (a, f) => a.sort((x, y) => x - y)[Math.floor(f * 1499)]; const b = [q(X, .02), q(Y, .02), q(X, .98), q(Y, .98)]; return b.every(Number.isFinite) ? b : null; }
/** Any set of rules, moved and sized to stand where the fern stands: the same shape, seen from the right distance. The state keeps the numbers as they were given. A plant with a stem stays on its root. */
const fitted = new WeakMap();
/** What of a window there is anything to see in: the empty margins of 1991 are left off, and nothing else. */
const frameOf = (W, b) => { if (!b) return W; const m = .02 * Math.max(b[2] - b[0], b[3] - b[1]), o = [Math.max(W[0], b[0] - m), Math.max(W[1], b[1] - m), Math.min(W[2], b[2] + m), Math.min(W[3], b[3] + m)]; return o[2] > o[0] && o[3] > o[1] ? o : W; };
/** With a window, it is the window that is set there, and what lies outside it is left out: {rule, win}. */
export function fitIn(r, W) { const had = fitted.get(r); if (had && had.key === String(W)) return had; let o = r, win = null; const all = extent(r), b = W ? frameOf(W, all) : all; if (b) { const w = Math.max(b[2] - b[0], 1e-6), h = Math.max(b[3] - b[1], 1e-6);
    if (r.stem && !W) { const T = Math.max(b[2], -b[0], b[3], -b[1]) || 1; if (T > 15 || T < 5) { const k = (T > 15 ? 13 : 7) / T; o = { maps: r.maps.map(m => ({ ...m, e: m.e * k, f: m.f * k })), stem: r.stem }; } }
    else { const k = Math.min(9.6 / h, 11.5 / w), cx = (b[0] + b[2]) / 2, cy = b[1] - .25 / k; o = { maps: r.maps.map(m => ({ ...m, e: k * (m.a * cx + m.b * cy + m.e - cx), f: k * (m.c * cx + m.d * cy + m.f - cy) })), stem: r.stem && W ? r.stem : null }; if (W) win = [(b[0] - cx) * k, (b[1] - cy) * k, (b[2] - cx) * k, (b[3] - cy) * k]; } }
  const got = { rule: o, win, key: String(W) }; fitted.set(r, got); return got; }
export const fit = (r, W = null) => fitIn(r, W).rule;
export function createStage({ store, picture, size, calm = false, on = () => {} }) {
  let gap = 0, t = S.HEAD, mode = 'show', paused = false, speed = 1, grip = null, idle = 0, freed = -99, flick = 0, from = null, twin = NONE.slice(), cam = null, zoom = 1, pan = [0, 0], shown = null, sample = null, hear = { fall: 0, move: 0, bend: 0 }, last = null, ghost = null, poured = 0, game = null, eased = 0, loose = null;
  const placed = () => fitIn(store.state.rule, store.state.window);
  if (calm) { mode = 'yours'; t = 60; } else if (JSON.stringify(store.state.rule) !== JSON.stringify(initial().rule)) { mode = 'yours'; }
  const lastThrow = () => store.state.throws.at(-1), lifted = () => calm ? S.lift(3) : S.lift(t), fernlike = r => r.stem && r.maps.length === 4;
  if (mode === 'yours' && lastThrow()) twin = [-99, lastThrow().x, lastThrow().y, S.SECOND.share, ...S.SECOND.beside, 1, 1];
  /** What moves the visitor's plant when no hand is on it: the spring of the last pull, a light air, and after twenty quiet seconds the winds again, which always give it back. */
  function sway(r) {
    const a = t - freed, k = calm ? 0 : 1.2 * S.ease(0, 5, a), w = calm ? 0 : S.ease(20, 26, idle); let b = {};
    if (fernlike(r)) { b = S.air(t, k); const q = flick * Math.exp(-2.1 * a) * Math.sin(8.5 * a); if (!calm && Math.abs(q) > .01) b = S.add(b, { maps: [{}, { turn: q }, { turn: flick * 1.6 * Math.exp(-2 * a) * Math.sin(8.5 * a - .9) * Math.min(1, a * 6) }, { turn: flick * 1.6 * Math.exp(-2 * a) * Math.sin(8.5 * a - 1.3) * Math.min(1, a * 6) }] }); if (w) b = S.add(b, S.wander(idle - 20), w); }
    else b = { turn: .8 * k * Math.sin(.41 * t), maps: r.maps.map((_, i) => ({ turn: .7 * k * Math.sin((.6 + .07 * (i % 5)) * t + i) })) };
    const q = bendRule(r, b, { tol: 1e-4 }); return S.apart(w && q !== r ? resize(q, span(r)) : q, gap, placed().win ?? undefined);
  }
  /** Let go, a bent plant stands a moment as it was left and then springs slowly back to the last good one, unless it is kept. How far back it is: 0 to 1. */
  const BACK = { waits: 1.6, takes: 7 }, back = () => S.ease(0, 1, (loose.quick ? .25 : 0) + (t - loose.t - (loose.quick ? 0 : BACK.waits)) / (loose.quick ? 1.4 : BACK.takes)), bentNow = home => { const k = back(); return k >= 1 ? home : { maps: loose.rule.maps.map((m, i) => ({ ...between(m, home.maps[i], k), w: home.maps[i].w })), stem: home.stem }; };
  function plant() {
    if (mode === 'show') return S.rule(t);
    if (grip) return shown;
    let r = placed().rule; const g = from && (performance.now() - from.at) / 900;
    if (g !== null && g < 1 && from.rule.maps.length === r.maps.length) { const k = S.ease(0, 1, g); r = { maps: r.maps.map((m, i) => ({ ...between(from.rule.maps[i], m, k), w: m.w })), stem: r.stem }; } else from = null;
    if (loose) { if (loose.rule.maps.length !== r.maps.length || back() >= 1) { loose = null; freed = Math.max(freed, t - 1); } else r = bentNow(r); }
    return sway(r);
  }
  function wish(r) { // the eye the visitor's plant asks for
    const b = placed().win ?? box(r, 1e-2) ?? extent(r) ?? [-5, 0, 5, 10], two = twin[3] > 0 ? 1 : 0, w = Math.min(30, b[2] - b[0]), top = Math.min(24, Math.max(b[3], 3)), low = Math.min(0, Math.max(-6, b[1])), n = Math.max(.75, w / 11.5, (top - low) / 9.6), far = 1 + .75 * two;
    const half = (SCALE * w + two * S.SECOND.beside[0]) / 2 + .12, lens = 1.72 * far; return { z: SIT[1] + .25, x: SIT[0] + SCALE * Math.max(-12, Math.min(12, (b[0] + b[2]) / 2)) + .1 + two * S.SECOND.beside[0] * .5, y: SCALE * (top + low) / 2 * D * .9, d: Math.max(2.5 * n * far, half * lens * 9 / 16 * (1.12 + .07 * two) + .5), h: .32, a: calm ? 0 : .06 * Math.sin(.11 * t), lens: 1.72 * far, t: 0, w: SCALE * w };
  }
  const shape = () => size()[0] / size()[1];
  // A tall screen: near enough for the leaves to touch its sides, with the foot of the plant just above the controls.
  function view(p, flat = 0) { const k = shape(), two = twin[3] > 0 ? S.ease(-1, 3, t - twin[0]) : 0, wide = Math.max(1, Math.min(3.4, (.50 + (S.TALL.wide - .50) * two * S.ease(1.1, .8, k) + .11 * two * S.ease(.8, 1.1, k)) * (16 / 9) / k)), tall = S.ease(1.1, .8, k) * (1 - flat), q = { ...p, d: p.d * wide * zoom, x: p.x + pan[0] }; { const need = (p.w * (1 + (S.SECOND.size - 1) * two) + two * S.TALL.beside[0]) / 2 + .1; q.d = Math.max(q.d, tall * need * q.lens / k * zoom); } // on a tall screen the whole breadth stays in the frame
    q.y = Math.max(-.1, p.y + (.56 * q.d / p.lens - p.y) * tall + pan[1]); const f = raised; q.d /= 1 - f; q.y -= f * q.d / q.lens; q.d *= 1 + .7 * aside; q.y -= .4 * aside * q.d / q.lens; q.x += aside * k * q.d / q.lens; return S.eye({ ...q, h: (p.h + (S.TALL.h - p.h) * two * tall) * Math.min(1, zoom + .2), t: calm ? 0 : t, twin, dim: k < 1 ? .8 : 1 }); }
  function frame(dt) {
    { const [W, H] = size(), k = calm ? 1 : 1 - Math.exp(-5 * Math.min(.1, Math.max(0, dt))), a = Math.min(.5, inset[1] / H), c = Math.min(.5, inset[0] / W); raised += (a - raised) * k; aside += (c - aside) * k; if (Math.abs(a - raised) + Math.abs(c - aside) < 1e-4) { raised = a; aside = c; } }
    if (game && game.state !== 'melt') return hopping(Math.min(.1, Math.max(0, dt)));
    dt = Math.min(.1, Math.max(0, dt)); const go = paused ? 0 : dt * speed; if (!calm) t += go;
    if (grip) { const o = grip.g.to(grip.want()); shown = o.rule; grip.miss = o.miss; idle = 0; } else idle += go;
    if (idle > 25 && zoom !== 1 | pan[0] !== 0) { const q = Math.exp(-.5 * dt); zoom = 1 + (zoom - 1) * q; pan = pan.map(v => v * q); } // left alone, the eye comes home
    S.settle(shape() < 1); if (twin[3] > 0) { twin[4] = S.SECOND.beside[0]; twin[5] = S.SECOND.beside[1]; }
    gap = twin[3] > 0 ? gap + (1 - gap) * (1 - Math.exp(-1.6 * (calm ? 9 : dt))) : 0; let rule = plant(), p;
    if (mode === 'show') { if (twin[3] === 0 && t >= S.SECOND.at - 1) twin = [S.SECOND.at, ...S.SECOND.from, S.SECOND.share, ...S.SECOND.beside, 0, S.SECOND.lasts]; p = S.look(t).p; p = { x: p.x, y: p.y, d: p.d, h: p.h, a: p.a, lens: p.lens ?? 1.72, t: 0, z: SIT[1] + .25, w: p.w ?? 0 }; cam = p; }
    else { const w = wish(grip ? placed().rule : rule); if (!cam) cam = w; else if (!grip) cam = mixp(cam, w, 1 - Math.exp(-(calm ? 50 : 1.1) * dt * S.ease(-.2, 1.5, t - freed + (calm ? 9 : 0)))); p = cam; }
    const l = view(p), tip = seat(rule); shown = rule; const map = store.state.colour === 'map' || !rule.stem; l.win = windowNow();
    let played = null; if (game) { game.since += go; const k = S.ease(0, 1, game.since / 3); if (k >= 1) game = null; else played = { count: game.full + 1, melt: Math.max(.001, k), size: 1, big: 1, lie: 0, loose: 1, about: k, epoch: game.epoch, marks: game.marks }; }
    l.thrown = [map ? 1 : 0, 0, poured ? 2.4 : 7.6, calm ? 0 : .03]; const T = calm ? 60 : t - poured, tw = twin.slice(); tw[0] -= poured; if (calm) tw[0] = -99; l.twin = tw;
    const f = { rule, lift: { ...lifted(), ...(rule.stem ? {} : { tip: 0, bow: 0 }) }, grains: S.GRAINS, t: Math.max(.01, T), look: l, game: played };
    if (last && dt > 0) { const m = Math.hypot(...tip.map((v, i) => v - last.tip[i])) / dt, a = tip.length ? Math.atan2(tip[0], Math.max(.1, tip[1])) : 0, fresh = t - poured < 8 ? Math.max(0, 1 - (t - poured) / 8.5) ** .5 : 0, two = twin[3] && t - twin[0] < twin[7] + 1.5 && t > twin[0] ? 1 - (t - twin[0]) / (twin[7] + 1.5) : 0; hear = { fall: paused ? 0 : Math.max(.12, fresh, .8 * two), move: paused && !grip ? 0 : hear.move + (Math.min(1, m / 5) - hear.move) * .2, bend: a, two: twin[3] > 0 }; }
    last = { tip, f }; ghost = null; if (mode === 'show' && t > S.GHOST.from && t < S.GHOST.to - 1.2) { const v = spot(rows(rule, f.lift), S.GHOST.word, tip); ghost = { ...screen(v, 0), on: t > S.GHOST.from + .5 && t < S.GHOST.to - 1.6 }; }
    return f;
  }
  const windowNow = () => { const w = mode === 'show' ? null : placed().win; if (!w || !(gap > 0)) return w; const q = 1 + (Math.min(1, S.SECOND.room / (SCALE * (w[2] - w[0]))) - 1) * gap; return w.map(v => v * q); };
  // ---------- one grain. The plant lies on the sand while it is played, and gets up when it is all there.
  /** Where a place in the plant is in the room while the plant lies on the sand. */
  const lies = (x, y, h = 0) => { const a = SIT[0] + SCALE * x, c = SIT[1] + SCALE * y; return [a, floor_(a, c) + SCALE * h, c]; };
  /** The place in the plant's measure under a point of the glass. */
  const bare = (px, py) => { const [a, c] = onSand(px, py, true); return [(a - SIT[0]) / SCALE, (c - SIT[1]) / SCALE]; };
  function begin(at, slow) { loose = null; const { rule, win } = placed(), b = win ?? extent(rule) ?? [-4, 0, 4, 9]; grip = null; twin = NONE.slice(); gap = 0; zoom = 1; pan = [0, 0]; from = null; paused = false; idle = 0; game = createGame({ rule, win, lift: rule.stem ? lifted() : { tip: 0, bow: 0 }, at: at ?? [b[0] - .12 * (b[2] - b[0]), b[1] + .42 * (b[3] - b[1])], slow }); told = 0; if (at) game.phase = 0; if (calm) paused = true; }
  let told = 0;
  function hopping(dt) {
    const g = game, go = dt * speed; if (!calm) t += paused ? 0 : go; idle = 0; const knock = [];
    const rate = pace(g.n, g.slow), hop = () => { if (g.n >= g.full) return; g.hop(); if (knock.length < 3) knock.push(g.last); };
    if (g.state === 'hop' && !g.hold) {
      if (g.by) { g.phase = Math.max(0, g.phase) + dt / .7; if (g.phase >= 1) { g.phase = 0; g.by--; hop(); } }
      else if (!paused) { g.phase += go * rate; const k = Math.min(Math.floor(Math.max(0, g.phase)), g.full - g.n); for (let i = 0; i < k; i++) hop(); if (k > 0) g.phase -= k; if (g.n >= g.full) { g.phase = 0; } }
      if (told < 1 && g.n >= 12) { told = 1; on('nonsense'); } if (told < 2 && g.n >= 500) { told = 2; on('seen'); }
      if (g.n > .3 * g.full && !g.by && !paused) { g.state = 'rise'; g.since = 0; }
    } else if (g.state === 'rise') { if (!paused) { const k = Math.min(Math.ceil(go * pace(g.n)), g.full - g.n); for (let i = 0; i < k; i++) g.hop(); g.since += go; } }
    const up = calm ? 1 : S.ease(0, 1, (g.since - .5) / 4.6), a = g.state === 'rise' ? up : 0;
    // the grain itself: it waits while the dice are thrown, then goes over in one arc; too fast to follow, it is only a flicker, and then gone
    const f = Math.min(1, Math.max(0, (g.phase - .34) / .66)), quick = !g.by && !paused && !g.hold && rate > 13, w = g.to(), e = f * f * (3 - 2 * f), size = quick ? 17 * Math.max(0, 1 - Math.log(rate / 13) / Math.log(400)) : 17; let q = g.at, h = .2;
    if (g.hold) { q = g.hold; h = .75; } else if (!quick && !calm) { const far = Math.hypot(w[0] - q[0], w[1] - q[1]); q = [q[0] + (w[0] - q[0]) * e, q[1] + (w[1] - q[1]) * e]; h += 4 * f * (1 - f) * Math.min(2.4, .35 + .3 * far); }
    g.show(q, h, g.phase > .34 || g.last < 0 ? g.next : g.last, g.state === 'hop' && size > .5);
    const b = g.win ?? [-5, 0, 5, 10], flat = { x: SIT[0] + SCALE * (b[0] + b[2]) / 2, y: .42, z: .53, d: 2.72, h: 2.6, a: 0, lens: 1.62, t: 0, w: 0 }, want = a > 0 ? mixp(flat, wish(g.rule), a) : flat; if (!cam) cam = want; else cam = mixp(cam, want, calm ? 1 : 1 - Math.exp(-3.2 * dt)); if (a >= 1) eased += dt; else eased = 0;
    const l = view(cam, 1 - a); l.up = UP * a; l.win = g.win; l.thrown = [store.state.colour === 'map' || !g.rule.stem ? 1 : 0, 0, 2.4, 0]; l.twin = NONE;
    const n = g.n, log = Math.log10(Math.max(1, n)), F = { rule: g.rule, lift: g.lift, grains: S.GRAINS, t: Math.max(40, t), look: l, game: { count: n + 1, melt: 0, size: 1 + 6.5 * (1 - S.ease(.9, 4.4, log)), big: size, lie: 1 - a, loose: S.ease(4, 5.4, log), about: 0, epoch: g.epoch, marks: g.marks } };
    shown = g.rule; last = { tip: seat(g.rule), f: F }; ghost = null; hear = { fall: paused ? .12 : Math.min(1, .12 + Math.max(0, Math.log10(Math.max(1, quick ? rate : 1)) - 1) / 4.5), move: a > 0 && a < 1 ? .5 : 0, bend: 0, two: false, knock: quick ? [] : knock }; g.quick = quick;
    if (a >= 1 && g.n >= g.full && eased > .25) { g.state = 'melt'; g.since = 0; poured = t - 30; freed = t; flick = 0; on('drawn'); }
    return F;
  }
  // ---- between the glass and the plant
  function lens() { const l = last.f.look, f = l.tgt.map((v, i) => v - l.cam[i]), n = Math.hypot(...f), F = f.map(v => v / n), r = [F[2], 0, -F[0]], m = Math.hypot(r[0], r[2]), R = [r[0] / m, 0, r[2] / m], Y = [F[1] * R[2] - F[2] * R[1], F[2] * R[0] - F[0] * R[2], F[0] * R[1] - F[1] * R[0]]; return { o: l.cam, F, R, Y, k: l.lens }; }
  const floor_ = (x, z) => STEEP * Math.max(0, x * Math.sin(TURN) + z * Math.cos(TURN) - BANK) ** 2, rise = () => floor_(SIT[0] + twin[4], SIT[1] + twin[5]) - floor_(...SIT);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  function project(q) { const [W, H] = size(), v = lens(), d = q.map((x, i) => x - v.o[i]), z = dot(d, v.F), k = .5 * H * v.k / Math.max(.02, z); return { x: .5 * W + dot(d, v.R) * k, y: .5 * H - dot(d, v.Y) * k, z }; }
  function ray(px, py) { const [W, H] = size(), v = lens(), a = (px - .5 * W) / (.5 * H), b = (.5 * H - py) / (.5 * H); return { o: v.o, d: v.F.map((f, i) => f * v.k + v.R[i] * a + v.Y[i] * b) }; }
  function spot(Q, w, s) { let x = s[0], y = s[1], z = 0, p = 0; for (let i = w.length - 1; i >= 0; i--) { const o = w[i] * 16, X = Q[o] * x + Q[o + 1] * y + Q[o + 4], Y = Q[o + 2] * x + Q[o + 3] * y + Q[o + 5]; z = Q[o + 13] * x + Q[o + 14] * y + Q[o + 6] * z + Q[o + 7] * p + Q[o + 8]; p = Q[o + 9] * x + Q[o + 10] * y + Q[o + 11] * p + Q[o + 12]; x = X; y = Y; } return [x, y, z]; }
  const room = (v, two) => { const q = up(SIT[0] + SCALE * v[0], SCALE * v[2], SCALE * v[1]); const K = S.SECOND.size; return two ? [SIT[0] + (q[0] - SIT[0]) * K + twin[4], q[1] * K + rise(), SIT[1] + (q[2] - SIT[1]) * K + twin[5]] : q; }, screen = (v, two) => project(room(v, two));
  /** The grain nearest a point on the glass, of several thousand looked at. {word, two, far (pixels)} or null */
  function nearest(px, py) {
    const r = shown, G = gates(r.maps), key = G.join(); if (sample?.key !== key) sample = { key, words: Array.from({ length: MANY }, (_, i) => Array.from({ length: LONG }, (_, k) => letter(i, k, G, 1))) };
    const Q = rows(r, last.f.lift), s = seat(r); let best = null; if (!s) return null;
    for (const w of sample.words) { const v = spot(Q, w, s); for (let two = 0; two <= (twin[3] > 0 && t > twin[0] + 1.5 ? 1 : 0); two++) { const q = screen(v, two), far = Math.hypot(q.x - px, q.y - py); if (q.z > .05 && (!best || far < best.far)) best = { word: w, two, far, v, at: q }; } } return best;
  }
  /** Where a point of the glass lies on the plant's own plane, at height z above it. */
  function onPlane(px, py, z, two) { const { o, d } = ray(px, py), n = [0, C, -D], base = room([0, 0, z], two), k = dot(base.map((b, i) => b - o[i]), n) / dot(d, n); const q = o.map((v, i) => v + d[i] * k), K = SCALE * (two ? S.SECOND.size : 1), z0 = q[2] - SIT[1] - (two ? twin[5] : 0); return [(q[0] - SIT[0] - (two ? twin[4] : 0)) / K, ((q[1] - (two ? rise() : 0)) * D + z0 * C) / K]; }
function onSand(px, py, wide) { const { o, d } = ray(px, py), sx = Math.sin(TURN), cz = Math.cos(TURN), da = d[0] * sx + d[2] * cz, oa = o[0] * sx + o[2] * cz - BANK; let k = d[1] < -1e-6 ? -o[1] / d[1] : 1e9; if (k > 1e8 || oa + da * k > 0) { const A = STEEP * da * da, B = 2 * STEEP * da * oa - d[1], c = STEEP * oa * oa - o[1], q = Math.sqrt(Math.max(0, B * B - 4 * A * c)), k1 = (-B - q) / (2 * A), k2 = (-B + q) / (2 * A); k = [k1, k2].find(v => v > 0 && oa + da * v >= 0) ?? k; if (!Number.isFinite(k)) k = 8; k = Math.min(k, 30); } const q = o.map((v, i) => v + d[i] * k); if (wide) return [Math.max(-2.6, Math.min(2.6, q[0])), Math.max(-1.9, Math.min(2.7, q[2]))]; const X = Math.max(-3.4, Math.min(4.4, q[0])), Z = Math.max(-2.3, Math.min(3, q[2])), high = Math.max(0, X * sx + Z * cz - BANK - .45); return [X - high * sx, Z - high * cz]; } // sand thrown at the wall slides down to where the floor is all but flat
  /** From now on it is the visitor's: just as it stands at this moment. */
  function adopt() { if (mode === 'yours') return; if (!last) frame(0); const r = shown; mode = 'yours'; freed = t; flick = 0; const x = checkRule(r); store.commit('taken over', s => { s.rule = x; }); on('yours'); }
  /** A pull gives way: near by the leaf is under the finger; farther out it follows less and less, and it never goes beyond YIELD from where it grows. */
  const YIELD = 3.4, yielding = (rest, here, to) => { const dx = to[0] - rest[0], dy = to[1] - rest[1], d = Math.hypot(dx, dy), a = Math.max(.45 * YIELD, Math.min(YIELD, Math.hypot(here[0] - rest[0], here[1] - rest[1]))), room = 1.35 * YIELD - a; if (!(d > a)) return to; const q = (a + room * Math.tanh((d - a) / room / 1.6)) / d; return [rest[0] + dx * q, rest[1] + dy * q]; };
  const commitBend = r => { keepWindow(); mute = true; store.commit('bend', s => { s.window = kept; s.rule = r; }); mute = false; };
  const guard = r => { try { return checkRule(r); } catch { return null; } };
  let inset = [0, 0], raised = 0, aside = 0;
  const api = {
    /** How many pixels the open panel takes, at the right and at the foot: the plant moves out of its way. */
    set inset(v) { inset = v; }, get inset() { return inset; },
    frame, project, onSand, nearest, adopt,
    get mode() { return mode; }, get t() { return t; }, get ghost() { return ghost; }, get hear() { return hear; }, get paused() { return paused; }, get speed() { return speed; }, get held() { return !!grip; }, get zoom() { return zoom; }, get shown() { return shown; }, get last() { return last; }, get twin() { return twin; }, get grip() { return grip; }, get poured() { return poured; },
    pause(v = !paused) { paused = v; if (game && !v) game.by = 0; }, setSpeed(v) { speed = Math.max(.125, Math.min(4, v)); }, step() { if (api.playing) { paused = true; game.by++; if (calm) { game.hop(); game.by = 0; } return frame(0); } paused = true; const s = speed; paused = false; speed = 1; const f = frame(.1); speed = s; paused = true; return f; },
    /** A finger comes down. 'plant' if there was a leaf under it, else 'sand'. */
    down(px, py, reach) { if (!last) frame(0); idle = 0; if (api.playing) return 'sand'; if (game) { game = null; frame(0); } const n = nearest(px, py); if (!n || n.far > reach) return 'sand'; adopt(); const Q = shown, base = bendRule(Q, {}), home = placed().rule, start = checkRule(base), rest = spot(rows(home, last.f.lift), n.word, seat(home)), g = grasp(start, n.word, { reach: GENTLE, bent: bentFrom(start, home) }), off = [px - n.at.x, py - n.at.y]; let at = [px, py];
      grip = { g, word: n.word, two: n.two, start, t0: performance.now(), path: [], at: v => { at = v; }, want() { const v = spot(rows(shown, last.f.lift), n.word, seat(shown)); return yielding(rest, g.home, onPlane(at[0] - off[0] * Math.exp(-(performance.now() - grip.t0) / 120), at[1] - off[1] * Math.exp(-(performance.now() - grip.t0) / 120), v[2], n.two)); } }; loose = null; return 'plant'; },
    move(px, py) { idle = 0; if (grip) { grip.at([px, py]); grip.path.push([performance.now(), px]); if (grip.path.length > 8) grip.path.shift(); } },
    /** Let go: it stays where it was put, and springs a little about it. A touch without a pull only sets it swinging. */
    up(moved) { if (!grip) return; const g = grip, a = g.path[0], b = g.path.at(-1), v = a && b && b[0] > a[0] && performance.now() - b[0] < 90 ? (b[1] - a[1]) / (b[0] - a[0]) : 0; grip = null; gap = 0; freed = t; idle = 0; flick = Math.max(-9, Math.min(9, moved ? -v * 5 || 2.5 : 5)); const r = moved ? guard(shown) : g.start; if (r) { if (calm && moved) commitBend(r); else loose = { rule: r, t, moved }; } on(moved ? 'bent' : 'plucked'); },
    drop() { if (!grip) return; const r = grip.start; grip = null; freed = t; flick = 0; loose = { rule: r, t, moved: false }; },
    /** The bend a hand has left and nobody has kept yet. */
    get loose() { return !!loose?.moved && back() < .97; },
    /** As it stands at this moment, for good. */
    keep() { if (!loose) return; const r = guard(bentNow(placed().rule)); loose = null; if (r) commitBend(r); freed = t; flick = 0; on('kept'); },
    /** Back at once: the bend that is not kept, or else the last thing done. */
    undo() { if (loose?.moved && back() < .97) { if (calm) loose = null; else loose = { rule: guard(bentNow(placed().rule)) ?? loose.rule, t, moved: false, quick: true }; flick = 0; return 'bend'; } return store.undo(); },
    /** A handful let go over a point of the sand. */
    throwAt(x, y) { adopt(); if (game) endGame(); idle = 0; const was = twin[3] > 0 && t > twin[0]; twin = [t, x, y, S.SECOND.share, ...S.SECOND.beside, was ? 1 : 0, 2.6]; mute = true; store.commit('handful', s => { s.throws.push(newThrow(s, { x, y }, { size: .16 })); }); mute = false; if (cam) freed = Math.min(freed, t - 1.5); on('thrown'); },
    /** Other rules altogether, or one changed. */
    set(label, r, again, W) { const x = checkRule(r); adopt(); loose = null; if (again) { twin = NONE.slice(); gap = 0; } from = { rule: shown, at: performance.now() }; if (again) pour(); const again_ = !!game; mute = true; store.commit(label, s => { s.rule = x; if (W !== undefined) s.window = W; }); mute = false; freed = t; flick = 0; idle = 0; if (again_) begin(); },
    zoomBy(k) { idle = 0; zoom = Math.max(.35, Math.min(1.6, zoom * k)); if (zoom > .98 && zoom < 1.02) zoom = 1; }, panBy(dx, dy) { const [, H] = size(), k = 2 * (last?.f.look.lens ? (cam?.d ?? 2.5) * zoom / last.f.look.lens : 1) / H; pan = [Math.max(-1.3, Math.min(1.3 + (twin[3] > 0 ? 1 : 0), pan[0] - dx * k)), Math.max(-.6, Math.min(1.1, pan[1] + dy * k))]; }, home() { zoom = 1; pan = [0, 0]; },
    again() { grip = null; game = null; loose = null; store.commit('start again', () => initial()); if (calm) return; t = S.HEAD; poured = 0; mode = 'show'; twin = NONE.slice(); freed = -99; idle = 0; cam = null; api.home(); paused = false; speed = 1; on('show'); },
    // ---- one grain
    get game() { return game; }, get playing() { return !!game && game.state === 'hop'; },
    /** Bare sand and one grain; or, if it is hopping already, the plant again. */
    grain(on_ = !game) { if (!on_) { if (game) endGame(); return; } if (mode === 'show') { mode = 'yours'; mute = true; store.commit('taken over', s => { s.rule = initial().rule; s.window = null; }); mute = false; } begin(); on('grain'); },
    /** A finger comes down in the game: 'grain' if it is on the grain, else 'bare'. */
    grab(px, py, reach) { const q = project(lies(...game.at)); if (Math.hypot(q.x - px, q.y - py) > reach || game.n > 60 && !paused) return 'bare'; game.hold = game.at.slice(0, 2); game.phase = 0; return 'grain'; },
    carry(px, py) { if (game?.hold) game.hold = bare(px, py); },
    /** Let go. Not moved: it hops once, by your hand. Moved, or a touch on bare sand: it starts again from there. */
    put(moved, px, py) { if (!game) return; if (game.hold && !moved) { game.hold = null; api.step(); return; } game.hold = null; begin(bare(px, py), 3); on('moved'); },
    choose(l) { if (!api.playing || game.by) return; game.choose(l); api.step(); },
    release() { if (game) game.hold = null; },
    busy: () => mode === 'show' && t < 62,
  };
  const endGame = () => { game = null; gap = 0; twin = NONE.slice(); poured = t - .3; freed = t; paused = false; };
  let kept = null; function keepWindow() { kept = windowNow(); }
  let mute = false; const pour = () => { poured = t - .3; };
  const off = store.on('change', ({ kind, label }) => { if (mute) return; if (game && (kind === 'undo' || kind === 'redo' || label === 'link' || label === 'restore')) endGame(); if (kind === 'undo' || kind === 'redo' || label === 'link' || label === 'restore') { grip = null; loose = null; if (mode === 'show') { mode = 'yours'; } if (shown && shown.maps.length === store.state.rule.maps.length) from = { rule: shown, at: performance.now() }; else pour(); freed = t; flick = 0; const l = lastThrow(); twin = l ? [-99 + poured, l.x, l.y, S.SECOND.share, ...S.SECOND.beside, 1, 1] : NONE.slice(); } });
  api.dispose = off; return api;
}
