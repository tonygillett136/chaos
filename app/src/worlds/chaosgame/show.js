// The opening: what the rule, the height, the hand and the eye are at each moment. A function of time alone, so that any moment can be drawn by itself.
import { FALLS, windy, airy } from './become.js'; import { grasp } from './model/hold.js'; import { FERN } from './model/presets.js'; import { tie, seat, box } from './model/rules.js'; import { bendRule, gust, resize, through, WINDS, UNFURL } from './model/winds.js'; import { table, layTable, mix } from './model/address.js';
export const fern = tie(FERN, 1e-9), GRAINS = 940000, SPENT = 33000, SCALE = .335, SIT = [-.02, -1.02], UP = 1.02;
const b0 = box(fern), SPAN = Math.hypot(b0[2] - b0[0], b0[3] - b0[1]), PARTS = ['turn', 'grow', 'twist', 'lop', 'slide', 'swing'];
export const ease = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const add = (A, B, k = 1) => ({ turn: (A.turn ?? 0) + k * (B.turn ?? 0), grow: (A.grow ?? 0) + k * (B.grow ?? 0), maps: [0, 1, 2, 3].map(i => { const o = {}; for (const n of PARTS) o[n] = (A.maps?.[i]?.[n] ?? 0) + k * (B.maps?.[i]?.[n] ?? 0); return o; }) });
/** The same wind from the other side: every turn the other way, and what the left leaves did the right ones do. */
export const mirror = b => { const m = (o = {}) => ({ ...o, turn: -(o.turn ?? 0), twist: -(o.twist ?? 0), swing: -(o.swing ?? 0) }); return { ...b, turn: -(b.turn ?? 0), maps: [{}, m(b.maps?.[1]), m(b.maps?.[3]), m(b.maps?.[2])] }; };
/** Leaves trail the stem: they feel each moment a little after it does. */
const trailing = (f, t, late = .38) => { const a = f(t), b = f(t - late), c = f(t - late * 1.5); return { ...a, maps: [a.maps?.[0] ?? {}, a.maps?.[1] ?? {}, b.maps?.[2] ?? {}, c.maps?.[3] ?? {}] }; };
/** Air: sums of slow waves whose lengths have no common measure, so it never comes round again. */
export const air = (t, k) => ({ turn: 1.1 * k * (Math.sin(.41 * t) + .5 * Math.sin(1.03 * t + 1)), maps: [{}, { turn: k * (1.3 * Math.sin(.77 * t) + .6 * Math.sin(1.71 * t + .6) + .25 * Math.sin(3.07 * t)) }, { turn: k * (3 * Math.sin(.93 * t + .4) + 1.6 * Math.sin(2.23 * t)) }, { turn: k * (3 * Math.sin(1.09 * t + 1.9) + 1.6 * Math.sin(2.51 * t + 2)) }] });
// The winds of the first minute, as moments and bends. The curve through them runs straight past the fern on its way from one side to the other: it never stops there.
const coil = { ...UNFURL, seconds: 8.4 }, OPEN = 5.2, peak = (w, q, k = 1) => add({}, gust({ ...WINDS[w], flutter: 0 }, WINDS[w].seconds * q), k), flat = b => [b.turn ?? 0, b.grow ?? 0, ...[0, 1, 2, 3].flatMap(i => PARTS.map(k => b.maps?.[i]?.[k] ?? 0))], full = o => ({ turn: o[0], grow: o[1], maps: [0, 1, 2, 3].map(i => Object.fromEntries(PARTS.map((k, j) => [k, o[2 + i * 6 + j]]))) });
const DANCE = [[11.2, {}], [18.4, peak(1, .45)], [22, mirror(peak(1, .3, .6))], [24.2, {}], [28.8, {}], [36, mirror(peak(2, .3, .6))], [40.6, peak(2, .5, .62)], [44.4, mirror(peak(1, .3, .8))], [48, peak(1, .43, .75)], [50.6, mirror(peak(2, .3, .7))], [54.2, peak(0, .45, .7)], [58, mirror(peak(1, .2, .5))], [61, {}]], // On a tall screen the pair keeps to its plainest leaf while the words say that they are the same plant, and coils afterwards.
  PLAIN = [...DANCE.filter(d => d[0] < 30), [32.5, mirror(peak(1, .2, .35))], [36.5, mirror(peak(1, .2, .55))], [40.5, peak(1, .2, .3)], [44, mirror(peak(1, .2, .5))], [48, peak(2, .3, .5)], [52, mirror(peak(1, .3, .7))], [56.5, peak(0, .3, .5)], [61, {}]], keyed = D => ({ T: D.map(d => d[0]), B: D.map(d => flat(d[1])) }), WIDE = keyed(DANCE), NARROW = keyed(PLAIN); let steps = WIDE;
const later = [[0, .62, 0], [1, .42, 0], [3, .45, 1], [2, .5, 1], [4, .5, 0], [1, .45, 1], [0, .6, 1], [2, .55, 0]]; // after the first minute the winds go on, one every 15 seconds, for as long as anyone watches
export const wander = t => { const k = Math.floor(t / 15), [w, q, m] = later[((k * 5) % 8 + 8) % 8], x = (t - 15 * k) / 15, s = Math.sin(Math.PI * x) ** 2, b = peak(w, q, .95 * s); return m ? mirror(b) : b; };
const dance = t => t > 61 ? add({}, wander(t - 61), windy(t)) : t <= steps.T[0] ? {} : full(steps.B[0].map((_, j) => through(steps.T, steps.B.map(b => b[j]), t)));
const uncoil = t => gust(coil, Math.max(1e-6, t - OPEN));
// The hand that shows how: it takes the end of a leaf, draws it down and lets go. The bend is the one a visitor's own pull would give.
export const GHOST = { from: 23.9, to: 29.1, word: [3, ...Array(14).fill(1), 2, 1, 1, 1, 1, 1, 1, 1, 1], pull: [2.3, -2.6] };
let pulled; const ghost = () => { if (!pulled) { const g = grasp(fern, GHOST.word), h = [g.home[0] + GHOST.pull[0], g.home[1] + GHOST.pull[1]]; let r; for (let k = 1; k <= 40; k++) r = g.to([g.home[0] + GHOST.pull[0] * k / 40, g.home[1] + GHOST.pull[1] * k / 40]); for (let k = 0; k < 20; k++) r = g.to(h); pulled = r.bend; } return pulled; };
export const pull = t => { const a = t - GHOST.from, off = t - (GHOST.to - 1.6); return a < 0 ? 0 : off < 0 ? ease(.5, 2.9, a) : Math.exp(-2.4 * off) * Math.cos(7 * off); };
export const bend = t => { let b = trailing(uncoil, t); b = add(b, trailing(dance, t)); const k = pull(t); if (Math.abs(k) > 1e-3) b = add(b, ghost(), k); return add(b, air(t, 1.5 * ease(3, 9, t) * airy(t))); };
export const rule = t => apart(resize(bendRule(fern, bend(t), { tol: 1e-4 }), SPAN), ease(SECOND.at - 2.5, SECOND.at + 1.5, t) * paired(t));
/** 1 while two plants stand, 0 when the second has gone. */
export const paired = t => 1 - ease(FALLS + 1.5, FALLS + 8.5, t);
/** With two plants up, neither may reach the other: one that would is drawn in towards its root by just enough. k: how much of that is done, 0 to 1. */
export function apart(r, k, b = k > 0 ? box(r, 1e-2) : null) { if (!(k > 0) || !b) return r; const f = Math.min(1, SECOND.room / (SCALE * (b[2] - b[0]))), q = 1 + (f - 1) * k; return q === 1 ? r : { maps: r.maps.map(m => ({ ...m, e: m.e * q, f: m.f * q })), stem: r.stem }; }
/** On a tall screen the second plant stands close behind the first, rooted in the same strip of sand where it begins to rise, so that it looks out over the first. h: how high the eye is then; wide: how much of the pair's width it takes in. */
export const TALL = { beside: [.52, .7], from: [.53, -1.6], room: 2.3, size: 1.27, h: .7, wide: .45 };
export function settle(tall) { const b = tall ? TALL.beside : [2.75, -.55]; if (SECOND.beside === b || String(SECOND.beside) === String(b)) return; SECOND.beside = b; steps = tall ? NARROW : WIDE; SECOND.from = tall ? TALL.from : [2.3, -1.75]; SECOND.room = tall ? TALL.room : 2.62; SECOND.size = tall ? TALL.size : 1; mids.clear(); }
/** The plant breathes: it leans out over us a little and back. Its leaves lie to either side of flat. */
export const lift = t => { const b = 1 + .10 * Math.sin(.83 * t) + .06 * Math.sin(1.37 * t + 1); return { tip: 1.1 * b, bow: .6 * (1 + .15 * Math.sin(1.13 * t + 2)), splay: .10 + .035 * Math.sin(.71 * t) }; };
/** Where the middle of the plant is, smoothed over a second and a half each way: the eye follows that, not the plant. */
const mids = new Map(), mid = k => { if (!mids.has(k)) { const b = box(rule(k / 2), 1e-2); mids.set(k, [(b[0] + b[2]) / 2, (Math.min(0, b[1]) + b[3]) / 2, Math.max((b[2] - b[0]) / 11.5, (b[3] - Math.min(0, b[1])) / 9.6), b[2] - b[0]]); if (mids.size > 400) mids.delete(mids.keys().next().value); } return mids.get(k); };
const middle = t => { let x = 0, y = 0, z = 0, a = 0, w = 0; for (let k = Math.floor(2 * t) - 4; k <= 2 * t + 5; k++) { const e = Math.max(0, 1 - ((k / 2 - t) / 2.2) ** 2) ** 2, m = mid(Math.max(0, k)); x += e * m[0]; y += e * m[1]; z += e * m[2]; a += e * m[3]; w += e; } return [x / w, y / w, z / w, a / w]; };
/** The second handful: when, from where, and where its plant stands. */
export const SECOND = { at: 31.4, from: [2.3, -1.75], beside: [2.75, -.55], share: .4, lasts: 3.2, room: 2.62, size: 1 };
// The eye: how far off, how high, how far round, how much it takes in the second plant.
const EYE = [[0, .7, .4, -.1, 0], [2.4, 1.15, .2, 0, 0], [6, 1.6, .1, .10, 0], [9.5, 1.75, .1, .12, 0], [13, 1.8, .2, 0, 0], [17.5, 1.8, .1, -.16, 0], [22, 1.8, .16, 0, 0], [26, 1.85, .16, .06, 0], [29.4, 1.95, .24, .02, 0], [32.5, 2.3, .3, -.04, 1], [42, 2.3, .16, -.08, 1], [52, 2.35, .26, .06, 1], [62, 2.35, .3, .04, 1]], ET = EYE.map(e => e[0]);
// When the second plant goes, the eye comes back to the first. This is laid over the way above, which stays as it is up to the fall.
const ALONE = [[69.5, 1.95, .24, .03, 0], [78, 1.9, .2, 0, 0]], at = (j, t) => { const a = through(ET, EYE.map(e => e[j]), t), k = ease(FALLS, FALLS + 8.5, t); return k > 0 ? a + (through(ALONE.map(e => e[0]), ALONE.map(e => e[j]), t) - a) * k : a; };
/** An eye that looks at (x, height) on the plant from so far off, so high, so far round. */
export function eye(p) { return { ...room(p), p }; }
/** bounce: what the room gives back where the lamp does not reach, so that the dark is brown and never black. pour: how wide the lamp's pool is. */
export const ROOM = { bounce: .5, pour: 14 };
function room({ x, y, z = SIT[1] + .25, d, h, a, twin = [0, 0, 0, 0, 0, 0, 0, 1], t = 0, lens = 1.72, dim = 1, bounce = ROOM.bounce, pour = ROOM.pour }) { return { scale: SCALE, sit: SIT, up: UP, tgt: [x, y, z], cam: [x + d * Math.sin(a), h, z - d * Math.cos(a)], lens, lamp: [.27, 3.36 + .06 * Math.sin(.13 * t)], pool: [x - .15, z + .67], fallOff: dim, pile: .5, broad: .2, stops: .45, ambient: .34, exposure: .74, bounce, pour, twice: SECOND.size, focus: .8, blur: 5, thrown: [0, 0, 7.6, .03], hand: [.75 + .5 * Math.sin(.5 * t), .1 + .3 * Math.cos(.37 * t), .4], twin }; }
export function look(t) {
  const m = middle(t), near = 1 - ease(.6, 4.6, t), two = at(4, t), h = Math.max(.9, Math.min(1.15, m[2])), wide = two * SECOND.beside[0] * .5, H = SCALE * m[1] * Math.sin(UP);
  return eye({ t, w: SCALE * m[3], x: SIT[0] + SCALE * m[0] * (1 - .2 * near) + .2 * (1 - two) * near + wide + .09 * two + (SECOND.beside === TALL.beside ? 0 : .5 * two * ease(56.5, 59.5, t)), y: (H * .9 - .02) * (1 - near) + .42 * near + .36 * two * (1.22 - h) / .32, d: Math.max(at(1, t) * h * 1.12 * (1 + .75 * two), (1 - near) * (1 - two) * (SCALE * m[3] / 2 + .1) * 1.72 * 9 / 16 * 1.1, two * ((SCALE * m[3] + SECOND.beside[0]) / 2 + .12) * 1.72 * 1.75 * 9 / 16 * 1.12), lens: 1.72 * (1 + .75 * two), h: at(2, t), a: at(3, t), twin: t < SECOND.at - 1 ? undefined : [SECOND.at, ...SECOND.from, SECOND.share, ...SECOND.beside, 0, SECOND.lasts] });
}
/** The first grains are in the air already when the page opens. */
export const HEAD = 1.35;
/** How fast the show's own clock goes: two thirds as fast while the leaf uncurls, where its many small curls pass over each other. Words, eye and sand keep step, for they all read this clock. */
export const pace = t => 1 - ease(14.35, 14.85, t) * ease(18.35, 17.85, t) / 3;
export const moment = s => { const t = s + HEAD; return { rule: rule(t), lift: lift(t), grains: GRAINS, t, look: look(t) }; };
/** What has been shaken off, lying about: thickest round the foot and thinning out; and a small mound where the stalk goes in. */
export function drift(n = SPENT) {
  const o = new Float32Array(n * 4), u = i => mix((i + 0x51000000) >>> 0) / 4294967296, poses = [6, 8, 10, 13, 17, 21, 25].map(rule), each = Math.ceil(n / poses.length), lay = poses.map(r => layTable(table(r.maps, { size: 4096 }), each, seat(r), { from: 77 })), mound = 9000;
  for (let i = 0; i < n; i++) { const a = u(i * 5) * 6.28318, q = u(i * 5 + 1), when = u(i * 5 + 2), hue = u(i * 5 + 3); let x, z, w;
    if (i < mound) { const R = .034 * Math.sqrt(-2 * Math.log(1 - .99 * q)); x = SIT[0] + 1.35 * R * Math.cos(a); z = SIT[1] + R * Math.sin(a); w = 10 + .85 * Math.exp(-R * R / .0024) * Math.sqrt(u(i * 5 + 4)); }
    else { const k = i % poses.length, xy = lay[k].xy, j = 2 * Math.floor(i / poses.length), far = .05 + .3 * Math.sqrt(-2 * Math.log(q + 1e-6)); x = SIT[0] + SCALE * xy[j] + far * Math.cos(a) + .05; z = SIT[1] + .5 * SCALE * xy[j + 1] + far * Math.sin(a) - .03; w = 6 + .9 * hue * hue; }
    o.set([x, z, i < mound ? 1 + 4 * when : 2.6 + (when < .6 ? 6 * when / .6 : 6 + 24 * (when - .6) / .4), w], i * 4); }
  return o;
}
