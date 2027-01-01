// The show for world 1: the opening, the hand-over to a visitor, and demo mode.
// It moves only when tick() is called, so pause is simply not calling it, and a test can run it at any speed.
// Main loop:  show.tick(dt); sim.advance(dt * SPEED * state.speed); sound.tick(show.frame().runs, show.cam); picture.frame({ ...show.frame(), dt });
import { OPENING, DEMO, HEARD, CHOSEN, FALL } from './words.js';
import { SCENES } from './scenes.js';
import { createHand } from '../../../engine/show/hand.js';
import { makeGate, makeHold } from '../../../engine/hold.js';
import { createSim as realSim } from '../model/sim.js';
import { SLICK } from '../model/questions.js';
import { rulesKey, SPEED, defaultRules, run } from '../model/physics.js';
import { fit, beside, signsOf, whole, ball, seenAt, tied, onBed, inBounds, bounded, safeBox, axes, pathOf, hillsOf, BALL, PICTURE_WIDENS } from './frame.js';
import { GRAIN } from '../../../engine/bed/grains.js';
import { BED, TENFOLD, between, below, decades, plain, stored, viewOfFork, lean } from './travel.js';
export { lean };

// A flight over the map makes the whole picture flash, so the picture goes from one place to the next through the dark: seconds to darken; and dark at most, while the new sand is laid. At most one such passage begins in a second, whatever asks for it.
const DIM = 0.35, DARK = 0.9;
export const FULL = 0.75;                // the whole map, never more: bare sand always shows
const HOLD = 0.7, HAND = 1, LAG = 3;     // a bob is held before it is let go; the hand arrives first; the map waits after the visitor's bob stops
const CLEAR = 8, LEAST = .85;              // pixels between a sign and the edge of the window; and how much of its size a hill must keep when the camera steps back for that
const across = (v, h) => { const b = ball(v, ...h); return b[1] - b[0]; };
const WHOLE = 4;                           // seconds the opening ends on the whole map, once it is laid, before anything else happens
const SET = 1.3, BACK = 0.8;               // two set down together, the second sliding in beside the first; how long after a landing the view starts back to where it was

// Eye x y z, target x z, lens, as approved for 16 to 9 (the first four are DESIGN section 5). frame.js fits each to the window and to what has to stay in it.
export const LOW = [0, 1.25, -1.47, 0, 0.15, 1.75], MID = [0, 2.1, -1.96, 0, 0.1, 2], HIGH = [0, 3.35, -2.45, 0, 0.06, 2.25], MEET = [0.12, 1, -1.34, 0.12, 0.04, 1.9];
const NEAR = [0.1, 1.7, -1.95, 0.05, 0.1, 2], CLOSE = [0.1, 0.62, -1.75, 0.02, 0.15, 1.75], FORK = [0, 1.5, -1.6, 0, 0.08, 1.8];
// Exact grain centres, as given by look3/model.mjs (tests/show/show.mjs recomputes them).
const at = (x, y) => ({ x, y });
export const OPEN = {
  pair: [at(-1.6479771807724894, 0.7511778582223207), at(-1.6422414154905258, 0.7497965866497908)],
  meet: [at(0.0013627150688058963, 0.00262628002211947), at(0.007301625027991044, 0.0023625397675455405)],
  first: at(1.349821122726385, 0.9012213912631073), here: at(-1.502594578368547, 1.1395614515585444), // `here` lies in a broad patch of the colour it ends on
  split: [at(-1.4130757709479542, 0.9832085226501718), at(-1.4064880354065712, 0.9795433047617409)],
  slip: SLICK.g, fall: { x: SLICK.x, y: SLICK.y, to: 0.25 },   // the friction the table is brought down to, and the model's place that stays rich there. The fall stops while a curve still shows: deeper there are only straight bands
};

// A view with what it must hold: every hill, and everywhere the named bobs go.
const goes = (list, rules) => list.flatMap(p => pathOf(p, rules));
const spec = (view, rules, list, name = '') => ({ view, name, rules, must: [...hillsOf(rules), ...goes(list, rules)] });
const HOME = defaultRules(), WIDE = goes([OPEN.first, OPEN.here, ...OPEN.split], HOME), high = (rules, more = []) => ({ view: HIGH, rules, name: more.length ? 'wide' : 'high', must: [...hillsOf(rules), ...WIDE, ...more] });
const S_LOW = spec(LOW, HOME, OPEN.pair), S_MID = { ...high(HOME), view: MID }, S_HIGH = high(HOME), S_CLOSE = { view: CLOSE, name: 'close', rules: HOME, must: [...hillsOf(HOME), ...pathOf(OPEN.pair[0], HOME, 3.4)] }, S_SPLIT = spec(FORK, HOME, [...OPEN.split, at(-1.9, -0.1), at(1.9, -0.1)]), S_MEET = { ...spec(MEET, HOME, [...OPEN.meet, at(-0.6, -0.4), at(0.6, -0.4)]), rules: null };     // a close shot of the middle: here a sign may be cut. // with room for a visitor's bob let go beside a near hill
S_LOW.must.push([OPEN.pair[0].x - 0.5, 0, OPEN.pair[0].y, 0.1]);   // and the first handful of colour
S_LOW.back = 1.1; S_MEET.back = 1.3;   // a weight circling close to a magnet passes each place several times a second: from farther off it is too small to flash
const PATH = [[0, S_CLOSE], [1.6, S_CLOSE], [4.9, S_LOW], [17, S_LOW], [26, S_MID], [36, S_HIGH], [41, S_HIGH], [50, S_MEET], [65, S_MEET], [73, S_SPLIT], [84, S_SPLIT], [92, S_HIGH]];

const clamp = x => Math.min(1, Math.max(0, x)), ease = x => (x = clamp(x), x * x * (3 - 2 * x));
const small = Math.min(globalThis.screen?.width ?? 999, globalThis.screen?.height ?? 999) < 500;   // a phone: it shows half as much of the bed's width, and the picture keeps six sheets of sand there. A fall half as deep leaves room for the whole bed among them
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

// One sheet of sand: how full the map is, the patches on it, and how fast old furrows sink. The visitor's and the demo's are separate.
const sheet = () => ({ fill: 0, want: 0, patches: [], slump: 1, fast: false, sink: 0, comb: 0, quick: false });
function settle(s, dt) {
  if (s.quick) { // asked for: most of it within a second, all of it in four, the same both ways
    s.fill = s.want > s.fill ? Math.min(s.want, s.fill + dt * ((FULL - s.fill) * 1.1 + 0.06)) : Math.max(s.want, s.fill - dt * (s.fill * 1.1 + 0.06)); if (s.fill === s.want) s.quick = false;
  } else if (s.want > s.fill) s.fill = Math.min(s.want, s.fill < 0.1 ? Math.max(s.fill, 0.004) * Math.exp(dt * 0.42) : s.fill + dt * 0.055);
  else if (s.want < s.fill) s.fill = Math.max(s.want, s.fill - dt * (s.fast ? FULL / 2 : 0.095));
  s.slump *= Math.exp(-dt / (s.fast || s.sink > 0 ? 0.35 : s.comb > 0 ? 1.6 : 70)); s.sink -= dt; s.comb -= dt; // combed: old furrows smoothed in a few seconds, the colours left
  for (const p of s.patches) { p.age += dt; p.r = 0.04 + 0.8 * ease(p.age / 2.6); p.a = Math.min(1, p.age * 3) * (s.fast ? clamp(s.fill / FULL) : 1); }
}

export function createShow({ store, sim, picture, ui, sound, createSim = realSim, root, reduced, shape }) {
  const LAID = Math.log((FULL * 1.1 + 0.06) / 0.06) / 1.1;   // how long the whole map takes to come when it is asked for, from settle()
  const media = globalThis.matchMedia?.('(prefers-reduced-motion:reduce)');
  const calm = () => reduced ?? media?.matches ?? false;
  const hand = createHand(picture, root), offs = []; let gone = false;   // offs: how to stop listening, for dispose()
  const curtain = root && globalThis.document?.createElement ? document.createElement('div') : null; let shut = false, black = 0, lift = 0;
  if (curtain) { curtain.setAttribute('aria-hidden', 'true'); curtain.style.cssText = 'position:fixed;inset:0;background:#0b0907;opacity:0;pointer-events:none'; const box = root.querySelector?.('.mp'); box ? box.before(curtain) : root.append(curtain); }   // under the controls, which stay lit
  const draw = dt => { if (!shut && !black) return; black = Math.max(0, Math.min(1, black + (shut ? dt : -dt) / DIM)); if (!curtain) return; curtain.style.opacity = black; clearTimeout(lift); if (black) lift = setTimeout(() => { curtain.style.opacity = 0; }, 600); };   // by the show's own clock; but Pause never leaves the picture dark
  const hear = (what, event, fn) => offs.push(what.on?.(event, fn));
  let mode = null, T = 0, clock = 0, here = false, asked = false, line = '', until = null, note = null;
  const mine = sheet(); let ends = new Map(), ours = new Set(), guests = new Set(), quiet = 0, holdMap = false, raise = false, count = 0, seenFill = 0, veil = 1, relay = false;
  let waiting = [], leaving = [], shown = [], demo = null, round = 0;
  let twins = null, away = null, dive = null, film = null, slip = null;   // the two let go together; the view gone to show a landing; a fall; a film being made

  // ---------- words: a line stays while `over()` is false, and never without one
  const say = (text, over) => { if (text !== line) { line = text; ui?.say(text); } until = text ? over : null; };
  const after = s => { const t = clock + s; return () => clock >= t; };
  const done = (r, s) => { let t = null; return () => { if (r()?.done && t === null) t = clock + s; return t !== null && clock >= t; }; };

  // ---------- camera: eased moves of six seconds or more; cuts when motion is to be reduced
  const window_ = () => film?.shape ?? shape?.() ?? (globalThis.innerWidth / globalThis.innerHeight || 16 / 9); const height_ = () => film ? 1080 : globalThis.innerHeight || 720; let wide = window_(), tall = height_(), aim = S_LOW, fits = new WeakMap();
  const fitted = s => { let v = fits.get(s); if (!v) { const foot = film ? 0.05 : 0; v = inBounds(v = fit(s.view, s.must, wide, foot)) ? v : fit(HIGH, hillsOf(HOME), wide); const w = whole(v, s.must, s.rules ? signsOf(s.rules) : [], wide, CLEAR * 2 / tall, foot); if (w !== v && inBounds(w) && hillsOf(s.rules).every(h => across(w, h) >= LEAST * across(v, h))) v = w; if (s.back) { const b = [v[3] + (v[0] - v[3]) * s.back, v[1] * s.back, v[4] + (v[2] - v[4]) * s.back, v[3], v[4], v[5]]; if (inBounds(b)) v = b; } fits.set(s, v); } return v; };      // every sign pressed round a magnet is whole too, unless a hill would have to be much smaller for it: then the sign is cut
  const reshape = () => { const w = window_(), h = height_(); if (w === wide && h === tall || !(w > 0)) return; const turned = Math.abs(w / wide - 1) > 0.15; wide = w; tall = h; fits = new WeakMap(); if (move && !turned) move.to = fitted(aim); else { move = glide = null; base = fitted(aim); } };
  let base = fitted(S_LOW), move = null, glide = null, cam = null, speed = [0, 0, 0, 0, 0, 0];
  // A move may be tied to a place on the sand: that place then goes in a straight line across the screen, whatever else the camera does, so it cannot leave the picture on the way.
  const alongside = (from, v, to, dur, m) => { const m0 = { from, v, to, dur, m }; if (m) { m0.a = seenAt(from, m); m0.b = seenAt(to, m); const n = seenAt(from.map((q, i) => q + v[i] * 1e-3), m); m0.s = m0.a.map((q, i) => { const d = (n[i] - q) * 1e3, far = q + 0.15 * d * dur; return Math.abs(far) > (i ? 0.95 : 0.95 * wide) ? 0 : d; }); } return m0; };
  const course = (m, t) => { const x = clamp(t / m.dur), h = x * (1 - x) * (1 - x) * m.dur, c = mix(m.from, m.to, ease(x)).map((q, i) => q + h * m.v[i]); return m.m && x < 1 ? tied(c, m.m, mix(m.a, m.b, ease(x)).map((q, i) => q + h * m.s[i])) : c; };
  const goto = (s, dur, least = 6, m = null) => { aim = s; const c = fitted(s); if (calm()) { base = c; move = null; } else { move = { ...alongside(base, speed, c, Math.max(least, dur), m), t: 0 }; glide = null; } }; // begins at the speed it already has, ends at rest
  // The visitor's bob: if where it is going would leave the picture, the camera starts back at once, as slowly as will still hold it.
  let fresh = [];
  const holds = (v, p, round) => { const q = ball(v, p[0], p[1], p[2], BALL, axes(v)); return Math.max(-q[0], q[1]) / wide < 0.985 && q[3] < 0.985 && q[2] > -0.985 && (!round || q[4] < 1.115); };
  const paceOf = () => SPEED * (store.state.speed || 1), pathNow = r => pathOf(r.start, r.rules ?? store.state.rules, 20).slice(Math.floor(r.t / 0.08)), swinging = () => [...guests].filter(r => !r.done).map(pathNow);
  const restsIn = r => Math.max(0, run(r.start, r.rules ?? store.state.rules).t - (r.t ?? 0)) / paceOf();
  // How slowly may the camera go from here to there and still hold these bobs, let go `wait` seconds from now, and these places on the sand? Whole and round if it can be, or at least whole.
  function carry(to, paths, wait, slowest, marks = [], m = null) {
    const from = base, v = speed, pace = 0.02 * 4 / paceOf(), known = new Map(), way = (dur, t) => { let c = known.get(dur); if (!c) known.set(dur, c = alongside(from, v, to, dur, m)); return course(c, t); };
    const seen = marks.filter(q => holds(from, q)), kept = dur => { for (let k = 1; k <= 20; k++) { const at = way(dur, dur * k / 20); if (!seen.every(q => holds(at, q))) return false; } return true; };
    const ok = (dur, round) => kept(dur) && paths.every(p => p.every((q, i) => holds(way(dur, wait + i * pace), q, round))); return slowest.find(d => ok(d, true)) ?? slowest.find(d => ok(d)) ?? slowest.at(-1);
  }
  // Every move that a press causes is made while the weight swings and is over when it stops: whoever reaches for what is offered beside the start finds it standing still.
  const paces = most => { const m = Math.min(6, Math.max(0.8, most)); return [m, ...[5, 4, 3, 2.2, 1.6, 1.2, 0.8].filter(d => d < m - 0.1)]; };
  // The start, on the whole bed and where it lies close up. Let go while the view is drawn back, it may be nowhere near what the close view shows: then only the whole bed counts.
  const marksOf = list => { const v = store.state.view, w = v.w == null ? null : BED / v.w; return list.flatMap(q => { const c = w ? [(q.x - v.x) * w, 0.02, (q.y - v.y) * w, 0.18] : null; return [[q.x, 0.02, q.y, 0.18], ...(c && onBed(c) ? [c] : [])]; }); };
  const long = v => v[5] / Math.hypot(v[0] - v[3], v[1], v[2] - v[4]);
  function follow() {
    const list = fresh.filter(r => !r.done && !r.held); fresh = []; if (!list.length) return; raise = true;
    const paths = swinging(), all = paths.flat(), marks = marksOf(list.map(r => r.start)), next = high(store.state.rules, [...all, ...marks]), to = fitted(next), rest = Math.max(...list.map(restsIn)), m = store.state.view.w == null ? marks[0] : null, held = all.every(q => holds(base, q)) && marks.every(q => holds(base, [q[0], q[1], q[2], 0.05]));
    if (rest < 1.6 && held) { move = null; return; }       // too short a swing to move in: the view waits for the next one
    if (!move && !glide && (aim.name === 'high' || aim.name === 'wide' || aim.name === 'fork') && all.every(q => holds(base, q, true)) && marks.every(m => holds(base, m)) && long(to) < 1.12 * long(base)) return;
    goto(next, carry(to, paths, 0, paces(rest - 0.3), marks, m), 0.5, m);
  }
  let aside = [1, 0, 0], asideTo = aside, asideFor = null, asideKey = ''; const paper = [0, 0], inset = c => { paper[0] = c.right ?? paper[0]; paper[1] = c.bottom ?? paper[1]; }, hold = makeHold(paper);   // opened and shut in quick turn, the page of explanation must not send the picture to and fro: it sets off at most once a second
  // The picture sets off gently and is there after about 3.5 s: a quicker slide drives the pattern past each place often enough to flash.
  let drift = [0, 0, 0]; const slide = dt => { if (calm()) { aside = asideTo; drift = [0, 0, 0]; return; } const W = 1.35, e = Math.exp(-W * dt); aside = aside.map((v, i) => { const x = v - asideTo[i], t = (drift[i] + W * x) * dt; drift[i] = (drift[i] - W * t) * e; return asideTo[i] + (x + t) * e; }); };
  function camera(dt) {
    reshape(); const was = base;
    if (mode === 'opening') { const i = PATH.findLastIndex(k => k[0] <= T), a = PATH[i], b = PATH[i + 1]; aim = a[1]; base = b && !calm() ? mix(fitted(a[1]), fitted(b[1]), ease((T - a[0]) / (b[0] - a[0]))) : fitted(a[1]); }
    else if (move) { move.t += dt; base = course(move, move.t); if (move.t >= move.dur) move = null; }
    else if (glide) { base = base.map((v, i) => v + glide[i] * dt); glide = glide.map(v => v * Math.exp(-dt / 0.35)); if (Math.hypot(...glide) < 1e-4) glide = null; }
    // The last word, whatever was asked for: never off the bed, never too far or too near, and never not a number.
    if (!base.every(Number.isFinite)) { move = glide = null; aim = S_HIGH; base = fitted(aim); } else if (!inBounds(base)) base = bounded(base);
    if (dt > 0) speed = base.map((v, i) => Number.isFinite(was[i]) ? (v - was[i]) / dt : 0);
    const c = calm() ? base : lean(base, 1.146 * Math.sin(clock * 6.283 / 47));
    cam = { eye: [c[0], c[1], c[2]], tx: c[3], tz: c[4], lens: c[5] / Math.min(1, wide / PICTURE_WIDENS) };
    // Part of the window is covered by paper: what has to stay in the picture is held in the rest of it.
    { const [right, bottom] = hold(paper, performance.now() / 1000), key = [right, bottom, globalThis.innerWidth, globalThis.innerHeight].join(); if (aim !== asideFor || key !== asideKey) { asideFor = aim; asideKey = key; asideTo = beside(fitted(aim), [...aim.must, ...signsOf(store.state.rules)], globalThis.innerWidth, globalThis.innerHeight, { right, bottom }); } slide(dt); const [near, x, z] = aside; if (!film && Math.abs(near - 1) + Math.abs(x) + Math.abs(z) > 1e-4) cam = { eye: [cam.eye[0] + x, cam.eye[1], cam.eye[2] + z], tx: cam.tx + x, tz: cam.tz + z, lens: cam.lens * near }; }
    picture.setCamera(cam);
  }

  // ---------- letting go. A bob is set down, held for a moment, then dropped into whichever sim is showing.
  const live = () => demo ? demo.sim : sim;
  function place(p, tag, hold = HOLD) {
    const start = { id: 'show' + ++count, x: p.x, y: p.y, vx: 0, vy: 0, tag }, w = { start, tag, left: hold, age: 0, done: false, run: null };
    if (!hold) drop(w); else waiting.push(w);
    return () => w.run;
  }
  function drop(w) { ours.dropping = w.guest ? 'guest' : true; w.run = live().drop(w.start, w.rules ? { rules: w.rules } : undefined); ours.dropping = false; if (w.join) w.join(w.run); }
  const letGo = () => { const all = waiting; waiting = []; all.forEach(drop); };

  // ---------- two let go at the same moment. The second slides in beside the first; until they part they are one ball on the sand, so the second is drawn a hair smaller.
  function stage(a, b, more = {}) {
    const t = { steel: null, brass: null, rest: 0 }, at = base, [px, , py] = axes(at).r, q = ball(at, a.x, 0.5, a.y), side = q[0] + q[1] > 0 ? -1 : 1; twins = t;
    const w = (p, tag, extra) => waiting.push({ start: { ...p, tag }, tag, left: SET, age: 0, done: false, run: null, ...more, ...extra });
    w(a, 'steel', { join: r => { t.steel = r; r.twin = null; } }); w(b, 'brass', { side: [px * side, py * side], join: r => { t.brass = r; r.twin = t.steel; r.a = 0.98; joined = r; } });
    if (calm()) for (const k of waiting) k.age = 9; return t;
  }
  const spot = r => { const f = r.done && r.still ? 1 : Math.min(1, r.frac); return [r.p[0] + (r.s[0] - r.p[0]) * f, r.p[1] + (r.s[1] - r.p[1]) * f]; };
  let joined = null; // the brass one, until they have parted
  function twinSizes() { // the hair is given back as they part; from then on it is a ball like any other
    const r = joined, q = r?.twin; if (!r) return; const a = spot(r), b = spot(q), d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (d > 2 * BALL || r.done && q.done) { delete r.a; joined = null; } else r.a = 1 - 0.02 * (1 - clamp(d / 0.02));
  }
  function reach(p, tag) { hand.tap(p.x, p.y, calm()); let got = null; later.push([clock + HAND, () => { got = place(p, tag); }]); return () => got?.(); }
  let later = [];
  const patch = (s, r) => s.patches.push({ id: r.start.id ?? r.id, x: r.start.x, y: r.start.y, end: r.end, r: 0.04, a: 0, age: 0 });

  // ---------- the visitor's own sand
  hear(sim, 'drop', r => {
    if (ours.dropping === true) return ours.add(r); guests.add(r); quiet = 0; if (ours.dropping) return; fresh.push(r); if (!r.held) twins = null; out();
  });
  // Let go while zoomed in: the view draws back so that the landing can be seen, waits, and goes back to where it was.
  const quickly = (a, b, each, least) => calm() ? 0 : least + each * Math.abs(decades(a, b));
  const travel = (to, dur) => { const from = view(); away.from = from; away.to = to; away.t = 0; away.dur = dur; };
  const view = () => plain(away?.at ?? dive?.at ?? store.state.view);
  function out() { if (mode || (store.state.view.w == null && !away)) return; const at = view(); dive = null; away = { phase: 'out', at, saw: JSON.stringify(store.state.view), hurry: null }; travel(plain(null), quickly(at, null, 0.55, 1)); }
  function homeward(fast) { if (!away || away.phase === 'home') return; away.phase = 'home'; travel(plain(store.state.view), quickly(view(), store.state.view, fast ? 0.2 : 0.4, fast ? 0.6 : 1)); }
  function wander(dt) {
    if (!away) return; away.t += dt; const k = away.v !== undefined ? climb(dt) : away.dur > 0 ? away.t / away.dur : 1; away.at = between(away.from, away.to, away.v !== undefined ? k : ease(k)); look(away.at, away.to);
    if (away.phase === 'home') { if (k >= 1 && seen(away.to)) { const v = away.home ?? store.state.view; away = null; picture.setView?.(v.w >= BED ? stored(v) : v); } return; }
    if (away.hurry !== null && clock > away.hurry) return homeward(true);   // touched, and nothing was let go by it
    if (k >= 1 && !guests.size && !waiting.length && quiet > BACK) homeward(false);
  }

  // ---------- falling into the edge, unaided: a tenfold step every four seconds, begun and ended gently
  function plunge(p, own) {
    const from = view(), off = Math.max(Math.abs(p.x - from.x), Math.abs(p.y - from.y)) / from.w; away = null; hand.away(); mine.quick = true; if (own && aim.name !== 'high' && aim.name !== 'wide') goto(up(), 6);   // seen from above
    dive = { ...p, own, at: from, from, deep: 0, v: 0, t: 0, up: off > 0.45 || from.w < p.to * 20 ? { from, dur: quickly(from, null, 0.45, 0.8), t: 0 } : null };
  }
  // Up again. Slowly while the bed is between half and one and a half wide: there the picture has to lay new sand, over a second's work, and bare bed shows round a small plate if it is outrun.
  const CLIMB = w => w < 0.3 ? 3 : w < 1.7 ? 0.6 : 1.7;      // octaves a second
  function climb(dt) { const a = away, all = Math.log2(BED / a.from.w), left = Math.log2(BED / a.at.w); a.v += (CLIMB(a.at.w) - a.v) * (1 - Math.exp(-dt / 0.45)); const l = left - Math.min(a.v, 0.05 + left * 1.5) * dt; return l < 2e-3 ? 1 : 1 - l / all; }
  const rise = () => { const at = view(); dive = null; away = { phase: 'home', at, to: null, home: plain(demo ? null : store.state.view), saw: JSON.stringify(store.state.view), hurry: null }; travel(away.home, 0); };
  // The table turns slippery while one watches, and its pattern breaks up finer and finer. Only the picture is told: the visitor's own rules are never touched.
  const icy = g => picture.setRules({ ...store.state.rules, g });
  function freeze(dt) { if (!slip || slip.done) return; slip.t += dt; const k = calm() ? 1 : ease(slip.t / 6); icy(store.state.rules.g + (OPEN.slip - store.state.rules.g) * k); if (k >= 1) slip.done = true; }
  const thaw = () => { if (slip) { slip = null; picture.setRules(store.state.rules); } };
  let dark = null, lit = null;   // dark: the jump on its way {to, t, done}; lit: the view the picture has
  const word = v => JSON.stringify(stored(plain(v))), may = makeGate(1);
  function look(at, goal) { // instead of every view on the way
    if (calm()) { lit = word(at); return picture.setView?.(stored(at)); }
    if (dark && !dark.done) dark.to = goal; else if (!dark && word(goal) !== lit && may(clock)) dark = { to: goal, t: 0, done: false };
  }
  const seen = v => calm() || !dark && lit === word(v);   // a flight is over when its last picture has come out of the dark
  const stop = d => { if (d.up) return plain(null); const all = decades(d.from, { x: 0, y: 0, w: d.to }), k = Math.floor(d.deep + 1e-6) + 1, n = all - k < 1 ? all : k; return d.own ? below(d.from, d, n) : between(d.from, { x: d.x, y: d.y, w: d.to }, n / all); };
  function pass(dt) {
    if (!dark) { if (!dive && !away) lit = word(demo ? null : store.state.view); return; }
    if (!dark.done && !dive && !away) { dark = null; shut = false; return; }   // overtaken: whoever ended the flight has set the view
    dark.t += dt; if (!dark.done) { shut = true; if (dark.t >= DIM) { dark.done = true; dark.t = 0; lit = word(dark.to); picture.setView?.(stored(dark.to)); } return; }
    if (shut && dark.t >= 0.1 && (picture.exact !== false || dark.t >= DARK)) { shut = false; dark.t = DARK; }
    if (dark.t >= DARK + DIM) dark = null;
  }
  function sink(dt) {
    const d = dive; if (!d) return;
    if (d.up) { d.up.t += dt; const k = d.up.dur > 0 ? d.up.t / d.up.dur : 1; d.at = between(d.up.from, null, ease(k)); if (k >= 1) { d.up = null; d.from = plain(null); } }
    else {
      const left = decades(d.from, { x: 0, y: 0, w: d.to }) - d.deep, was = d.deep; d.t += dt;
      if (calm()) { if (d.t >= 3) { d.t = 0; d.deep += Math.min(1, left); } } // reduced motion: a still for each tenfold step
      else { d.v += (1 / TENFOLD * (1 - 0.85 * clamp(((picture.behind ?? 0) - 0.7) / 0.8)) - d.v) * (1 - Math.exp(-dt / 0.6)); d.deep += Math.min(left, Math.min(d.v, 0.04 + left * 1.4) * dt); }
      // The show's own falls come up again, so they go down the straight way, by which they will return: the picture keeps the sand it laid on the way down, and only sand
      // it has kept can fill the picture on the way up. By any other way bare bed shows round a small round plate.
      d.at = d.own ? below(d.from, d, d.deep) : between(d.from, { x: d.x, y: d.y, w: d.to }, d.deep / (was + left)); if (left <= 1e-4 && seen(stop(d))) { d.at.w = d.to; d.over = true; if (d.own) return land(); }
    }
    look(d.at, stop(d));
  }
  function land() { // where it is, once, as one step that can be undone
    const v = dive.over || calm() ? stored(dive.at) : JSON.parse(lit ?? word(dive.at)), change = dive.join ? store.amend : f => store.commit('fall', f); dive = null; picture.setView?.(v); change(s => { s.view = v; if (s.map.show !== 'all') s.map.show = 'all'; });
    const n = BED / (v.w ?? BED), t = +n.toPrecision(2); if (n >= 2) { say(FALL.closer(t, v.w), after(v.w < GRAIN ? 9 : 6)); ui?.announce?.(HEARD.fell(t)); }
  }
  const up = () => high(store.state.rules, [...guests].filter(r => !r.done).flatMap(r => pathOf(r.start, r.rules ?? store.state.rules)));
  const key = q => [q.id, q.x, q.y].join();   // a link brings its own ids, so an id alone is not enough
  const landed = r => {
    const id = r.start.id ?? r.id, had = mine.patches.find(p => p.id === id && p.x === r.start.x && p.y === r.start.y); if (had) had.end = r.end; else patch(mine, r);   // let go again from the same place: its colour is there already
    ends.set(key({ ...r.start, id }), r); if (guests.delete(r)) { quiet = 0; raise = true; }
  };
  hear(sim, 'caught', landed); hear(sim, 'none', landed); hear(sim, 'moving', r => guests.delete(r));
  // Undo, reset and restoring change which starts exist; the patches follow, and those seen before come back at once.
  let showing = store.state.map.show, hillsWere = JSON.stringify(store.state.rules.magnets);
  const within = (v, q) => { const b = ball(v, q[0], q[1], q[2], q[3]), S = safeBox(wide); return Math.max(-b[0], b[1]) / wide <= S.side + 0.01 && b[3] <= S.top + 0.01 && b[2] >= S.foot - 0.01; };
  // Start again: the whole bed from the approved height, wherever the camera had got to and whatever it was doing.
  function afresh() { away = dive = null; twins = joined = null; fresh = []; later = []; waiting = waiting.filter(w => !w.guest && !w.unseen); guests.clear(); ends.clear(); quiet = 0; holdMap = false; glide = null; picture.setView?.(store.state.view); goto(high(store.state.rules), 1.6, 1); }
  hear(store, 'change', e => {
    if (e?.label === 'start again' && e.kind === 'commit' && here && mode === null && !film) afresh();
    if (away && JSON.stringify(store.state.view) !== away.saw) away = null; if (dive?.own) dive = null;   // the visitor went somewhere else
    const M = JSON.stringify(store.state.rules.magnets); if (M !== hillsWere) { // other magnets: every one of them stays in the picture, and the camera comes back when they take less room
      hillsWere = M; if (here && mode === null && !film && !twins) { const v = fitted(aim), all = hillsOf(store.state.rules), whole = all.every(q => within(v, q)), cuts = u => signsOf(store.state.rules).some(q => { const b = ball(u, ...q), e = CLEAR * 2 / tall - 1e-4; return b[0] < e - wide || b[1] > wide - e || b[2] < e - 1 || b[3] > 1 - e; }), next = up(); if (!whole || (aim.name === 'high' || aim.name === 'wide') && long(fitted(next)) > 1.12 * long(v)) goto(next, 3, 2); else if (aim.rules && cuts(v)) { const wider = { ...aim, rules: store.state.rules }; if (!cuts(fitted(wider))) goto(wider, 6); } }
    }
    if (here && store.state.view.w != null && mode === null && !away && !film && !guests.size && aim.name !== 'high' && aim.name !== 'wide') goto(up(), 3, 2);
    if (store.state.map.show !== showing) { showing = store.state.map.show; mine.quick = true; if (showing !== 'all') holdMap = false; else if (here && mode === null && !film && !guests.size && !waiting.length && aim.name !== 'high' && aim.name !== 'wide') goto(up(), 3, 2); }
    if (!here) return; const s = store.state, keep = new Set(s.starts.map(q => q.id));
    mine.patches = mine.patches.filter(p => keep.has(p.id) || String(p.id).startsWith('show'));
    for (const q of s.starts) { const r = ends.get(key(q)), i = mine.patches.findIndex(p => p.id === q.id); if (i >= 0 && mine.patches[i].x === q.x && mine.patches[i].y === q.y) continue; if (i >= 0) mine.patches.splice(i, 1); if (r) { patch(mine, r); mine.patches.at(-1).age = 9; } }
  });

  // ---------- the opening: look3's cues. `need` keeps a line from answering something that has not happened yet.
  let twin = null, rested = null, landing = null, cue = 0, last = null, steel = null, brass = null, proof = null;
  const cues = [
    [0, () => { steel = place(OPEN.pair[0], 'steel', 0); note = CHOSEN.opening; }],
    [1.6, () => say(OPENING.where, done(steel, 0))],
    [8, () => { brass = place(OPEN.pair[1], 'brass'); say(OPENING.again, done(brass, 0.1)); }, () => steel()?.done],
    [14.5, () => { mine.want = FULL; }],
    [25, () => { last = reach(OPEN.first, 'steel'); }],
    [33, () => { let t = null; say(OPENING.map, () => { if (proof?.()?.done && t === null) t = clock + 1.5; return t !== null && clock >= t; }); }],
    [34, () => { proof = last = reach(OPEN.here, 'brass'); }],           // the hand shows where `here` is, and a bob keeps the promise
    [49.5, () => { steel = place(OPEN.meet[0], 'steel'); say(OPENING.meet, done(steel, 2.2)); note = CHOSEN.meet; }],
    [57, () => { brass = place(OPEN.meet[1], 'brass'); say(OPENING.side, done(brass, 2.5)); }, () => steel()?.done],
    [68, () => { mine.want = 0; mine.comb = 6; note = null; }],
    // The last thing before the visitor's turn is what the visitor will be offered: two together, one furrow, and a fork.
    [71.5, () => { hand.tap(OPEN.split[0].x, OPEN.split[0].y, calm()); }],
    [72.5, () => { twin = stage(...OPEN.split.map((p, i) => ({ id: `show${++count}`, x: p.x, y: p.y, vx: 0, vy: 0 }))); note = CHOSEN.split; }],
    [75, () => { let t = null; say(OPENING.turn, () => T > 86.5); }, () => !!(twin.steel?.done && twin.brass?.done)],
    [85, () => { mine.want = FULL; mine.quick = true; }],
    [88.5, () => { say(OPENING.slip, () => T > 97); slip = { t: 0 }; }],
    // Not before every grain of the whole map is right: the picture then keeps that map, and has it ready on the way up. Without it the way up ends on a round plate.
    [95, () => { note = CHOSEN.fall; plunge(small ? { ...OPEN.fall, to: 2 * OPEN.fall.to } : OPEN.fall, false); }, () => picture.exact !== false || T >= 101],
    [95.1, () => { rise(); rested = null; }, () => !!dive?.over && (rested ??= T + 1.5) <= T],
    [95.2, () => { note = null; }, () => { if (away) return false; landing ??= T; if (picture.exact !== false || T >= landing + 5) rested ??= T + WHOLE; return rested !== null && T >= rested; }],   // the whole shattered map, and nothing else for a while
  ];
  function opening() {
    while (cue < cues.length && T >= cues[cue][0] && (cues[cue][2]?.() ?? true)) cues[cue++][1]();
    if (cue === cues.length && !away) { mode = null; base = fitted(aim = S_HIGH); if (!begin()) say('', null); }
  }

  // ---------- demo mode. Its sand and its sim are its own: the visitor's are not touched, only not shown.
  const busy = () => sim.runs.some(r => !r.done) || waiting.length > 0 || later.length > 0 || !!dive || !!away || !!film;
  let before = null;
  function begin() {
    if (busy()) return false; asked = false;
    before = here ? aim : null; mode = 'demo'; slip = null; twins = null; glide = null; hand.away(); say('', null);
    demo = { i: -1, sheet: sheet(), sim: null, tale: null, wait: null }; next(); ui?.announce?.(HEARD.demo); return true;
  }
  let theirs = []; const deaf = () => { for (const off of theirs.splice(0)) off?.(); };   // the demo's own sims are listened to one at a time
  const follows = s => { deaf(); theirs = ['caught', 'none'].map(e => s.on(e, r => patch(demo.sheet, r))); };
  function next() {
    const n = ++demo.i + round, s = SCENES[n % SCENES.length], turn = Math.floor(n / SCENES.length), pair = s.pairs[turn % s.pairs.length];
    leaving = calm() ? [] : shown.map(r => ({ ...r, a: 1, lifted: true })); shown = []; demo.scene = s; demo.pair = pair; demo.look = goes([pair.steel, pair.brass, ...pair.more], s.rules); demo.sim = createSim(s.rules); demo.sheet.patches = []; demo.sheet.fill = demo.sheet.want = FULL; demo.sheet.fast = false; demo.sheet.sink = 1.5;
    follows(demo.sim);
    picture.setHeld?.(null, 0); picture.setView?.({ x: 0, y: 0, w: null }); picture.setMap?.({ show: 'drops', by: 'winner', merge: null }); picture.setRules(s.rules);
    sound?.attach?.(demo.sim, s.rules); note = CHOSEN.demo(s, pair);
    demo.tale = calm() ? still(s, pair) : tale(s, pair, turn); demo.wait = null;
  }
  // A finished picture, swept clean; a bob; its neighbour, one grain away; then the map, and a few more while it fills.
  function* tale(s, pair, turn) {
    const [first, second] = DEMO[s.name], S = demo.sheet, side = turn % 2 ? -s.at : s.at, all = [...hillsOf(s.rules), ...demo.look], view = (v, deg) => ({ view: lean(v, deg), name: 'demo', rules: s.rules, must: all });
    if (demo.i === 0) goto(view(HIGH, 0), 6);
    let a = null; yield after(0.8); let gone = null; say(first, () => { if (a?.() && gone === null) gone = clock + 1.5; return gone !== null && clock >= gone; }); yield after(2.4);
    S.want = 0; S.fast = true; goto(spec(lean(LOW, side), s.rules, [pair.steel, pair.brass], 'demo'), 7); yield () => S.fill <= 0; yield after(0.4); S.patches = []; S.fast = false;
    yield after(1.6); a = place(pair.steel, 'steel'); yield done(a, 1.6);
    const b = place(pair.brass, 'brass'); say(second, done(b, 0.4)); yield done(b, 1.2);
    S.want = FULL; goto(view(turn % 2 && !s.fall ? MID : HIGH, side / 2), 11); yield after(5.5);
    for (let i = 0, n = s.fall ? 1 : pair.more.length; i < n; i++) {   // the ghost hand lets the first one go; the last falls as the camera rises to the whole map
      if (i === n - 1 && !s.fall) { yield () => !move; goto(view(HIGH, 0), 9); }
      yield done(i ? place(pair.more[i], i & 1 ? 'brass' : 'steel') : reach(pair.more[i], 'steel'), 1.4);
      if (i === 0 && n > 1) { yield () => !move; goto(view(NEAR, -side), n > 2 ? 11 : 7); }
    }
    yield () => S.fill >= FULL && !move; yield after(s.fall ? 1 : 2.5);
    if (s.fall) { note = CHOSEN.fall; plunge(s.fall, false); yield () => dive?.over; yield after(1.5); rise(); yield () => !away; yield after(3); }   // the whole way in, and out again
  }
  // Reduced motion: stills, changed by a cut. The two paths are already in the sand and both bobs are at rest.
  function* still(s, pair) {
    const [first, second] = DEMO[s.name]; goto({ view: HIGH, name: 'demo', rules: s.rules, must: [...hillsOf(s.rules), ...demo.look] }, 6); demo.sheet.slump = 0; demo.sheet.sink = 0; let over = false;
    for (const p of [pair.steel, pair.brass]) demo.sim.finish(place(p, p === pair.steel ? 'steel' : 'brass', 0)());
    demo.sheet.patches.forEach(p => { p.age = 9; });
    say(first, () => over); yield after(9); over = true; goto(spec(lean(LOW, s.at), s.rules, [pair.steel, pair.brass], 'demo'), 6); demo.sheet.fill = demo.sheet.want = 0; let gone = false; say(second, () => gone); yield after(11); gone = true;
  }
  function perform(dt) {
    demo.sim.advance(dt * SPEED); if (demo.film && demo.over) return;
    for (let k = 0; k < 20 && (!demo.wait || demo.wait()); k++) { const n = demo.tale.next(); if (n.done) { if (demo.film) demo.over = true; else next(); break; } demo.wait = n.value; }
  }
  function close() {
    deaf(); if (!demo.film) round += demo.i + 1; demo = null; mode = null; twins = dive = null; if (away) away = null; waiting = []; later = []; leaving = []; shown = []; hand.away(); say('', null); note = null;
  }
  function restore() {
    const s = store.state; veil = 0; picture.setRules(s.rules); picture.forgetFurrows?.(); relay = true; picture.setView?.(s.view); picture.setMap?.(s.map); if (s.held) picture.setHeld?.(s.held.rules, 0.5);
    sound?.attach?.(sim, s.rules); goto(before ?? up(), 2.5, 1);   // to where the visitor left the camera
  }

  // ---------- the visitor's own fork. The controls have already made and let go both; they are taken back, set down side by side, and let go again together.
  function pair(a, b) {
    if (mode) show.touched(); letGo(); fresh = []; const rules = store.state.rules; if (ui?.paused) return;
    for (const id of [a.id, b.id]) for (const r of sim.runs.filter(q => q.id === id || q.id === `held${id}`)) { guests.delete(r); sim.remove(r.id); }
    here = true; quiet = 0; stage(a, b, { guest: true });
    if (store.state.held) for (const p of [a, b]) waiting.push({ start: { ...p, id: `held${p.id}` }, left: SET, age: 0, unseen: true, guest: true, rules: store.state.held.rules });
    if (store.state.view.w != null) out(); mine.sink = SET; mine.comb = 0;   // old furrows are smoothed first, so that the fork is the only one
    const A = pathOf(a, rules, 20), B = pathOf(b, rules, 20), marks = marksOf([a, b]), m = store.state.view.w == null ? marks[0] : null, f = viewOfFork(FORK, A, B, rules, window_()), s = { view: f.view, name: 'fork', rules, must: [...f.must, ...marks] }, part = SET + Math.max(0, f.fork) * 0.08 / paceOf(), rest = SET + Math.max(restsIn({ start: a }), restsIn({ start: b }));
    goto(s, carry(fitted(s), [A, B], SET, paces(Math.min(Math.max(2.2, part + 0.6), rest - 0.3)), marks, m), 0.5, m);
  }

  // ---------- a film of the last pair, or the last one let go, on clean sand; and the room to compose any shape in. For clip.js.
  const lastMoment = () => { // the same two the controls would name: the last start of the visitor's, and the twin after it
    const all = store.state.starts, k = rulesKey(store.state.rules), t = all.at(-1); if (!t) return null; const twin = /^(pair|edge|nudge)/.test(t.tag ?? ''), a = twin ? all.slice(0, -1).findLast(q => !/^(pair|edge|nudge)/.test(q.tag ?? '')) : t;
    return a && twin && a.r === t.r && t.r === k ? [a, t] : [twin ? t : a];
  };
  const momentView = list => { const R = store.state.rules, P = list.map(p => pathOf(p, R, 20)); if (P.length < 2) return { view: FORK, name: 'film', rules: R, must: [...hillsOf(R), ...P[0]] }; const f = viewOfFork(FORK, P[0], P[1], R, window_()); return { view: f.view, name: 'film', rules: R, must: f.must }; };
  const studio = {
    // The camera is composed anew for this shape, and every bob and hill is whole in it. close() puts everything back as it was.
    open(shape) { if (gone || film || mode) return false; film = { shape, aim, base }; away = dive = null; letGo(); picture.setView?.(store.state.view); reshape(); fits = new WeakMap(); const l = lastMoment(); move = glide = null; if (l && store.state.view.w == null) base = fitted(aim = momentView(l)); camera(0); return true; },
    settle: () => gone ? null : picture.settle?.(show.frame()),
    // Sets the last moment up to swing again, and waits for go(). Returns how long it will take, in seconds.
    roll() {
      const R = store.state.rules, list = lastMoment(); mode = 'film'; leaving = []; shown = []; twins = null; demo = { i: -1, film: true, over: false, scene: null, look: [], sheet: sheet(), sim: createSim(R), tale: null, wait: null };
      demo.sheet.fill = demo.sheet.want = seenFill = store.state.map.show === 'all' ? FULL : 0; follows(demo.sim);
      picture.setHeld?.(null, 0); picture.setView?.(plain(null)); picture.setMap?.({ ...store.state.map, show: 'all' }); picture.forgetFurrows?.(); sound?.attach?.(demo.sim, R); base = fitted(aim = momentView(list));
      const long = Math.max(...list.map(p => run(p, R).t)) / SPEED; demo.tale = (function* () {
        yield () => demo.go; yield after(0.3); let ready; if (list.length > 1) { const t = stage(...list); ready = () => t.steel?.done && t.brass?.done; } else { const r = place(list[0], 'steel'); ready = () => r()?.done; }
        yield ready; const S = demo.sheet, had = S.fill >= FULL; yield after(had ? 2.2 : 1); S.want = FULL; S.quick = true; yield () => S.fill >= FULL; if (!had) yield after(3);   // it ends on the whole map, come up round the fork
      })(); return 0.3 + (list.length > 1 ? SET : HOLD) + long + (store.state.map.show === 'all' ? 2.2 : 1 + LAID + 3);
    },
    go() { if (demo?.film) demo.go = true; }, get over() { return !demo?.film || demo.over; },
    close() { if (gone || !film) return; const was = film; film = null; if (demo?.film) { close(); restore(); } reshape(); fits = new WeakMap(); aim = was.aim; base = fitted(aim); move = glide = null; camera(0); },
  };

  // ---------- what others call
  const show = {
    inset, get playing() { return mode; }, get cam() { return cam; }, get note() { return note; }, get line() { return line; }, get time() { return T; }, get scene() { return demo?.scene?.name ?? null; },
    get demoSim() { return demo?.sim ?? null; },
    get falling() { return !!dive?.own; }, pair, studio, get landing() { return !!away; }, get dark() { return !!dark; },
    // Falls towards a place, unaided, until the bed is `to` wide. Any touch stops it where it is. Either way the view is then written once.
    fall({ x, y, to = 1e-4, join = false }) { if (mode) show.touched(); here = true; letGo(); plunge({ x, y, to, join }, true); },
    // The page is ready. With starts already there, or own: a link was opened, even one to bare sand, there is no opening.
    start({ own = false } = {}) { sound?.attach?.(sim, store.state.rules); if (own || store.state.starts.length || here) { here = true; raise = true; base = fitted(aim = up()); } else { mode = 'opening'; T = 0; } show.tick(0); },
    // Any press, key or control. Call it before acting on it. Returns 'opening', 'yours', 'back' or null; after 'back' the press only ended the demo and must not let a bob go.
    touched() {
      asked = false;
      if (film) return 'back';                               // a film is being made: a press on the sand waits
      if (dive?.own) { land(); return 'back'; }              // this press only stopped the fall
      if (away) away.hurry = clock + 0.6;                    // unless something is let go by this press, the view goes back at once
      if (mode === null && twins && waiting.length) letGo();
      if (mode === 'demo') return store.state.starts.length || rulesKey(store.state.rules) !== first ? (show.leave(), 'back') : (show.adopt(), 'yours');
      if (mode !== 'opening') { here = true; return null; }
      here = true; mode = null; glide = calm() ? null : speed; hand.away(); say('', null); note = null; thaw();
      if (dive || away) { const at = view(); dive = null; away = { phase: 'home', at, saw: JSON.stringify(store.state.view), hurry: null }; travel(plain(store.state.view), quickly(at, store.state.view, 0.3, 0.6)); } // pressed during the opening's fall: the weight lands on the whole bed
      letGo(); later = []; mine.comb = 0; // a bob already set down is let go, not taken away
      holdMap = mine.fill > 0.05; return 'opening';
    },
    // A minute without input. Demo mode starts when nothing is unfinished: no bob swinging, no bench open, nothing held.
    idle() { asked = true; },
    leave() { if (mode !== 'demo') return; close(); here = true; restore(); ui?.announce?.(HEARD.back); },
    // Keep the scene that is playing: its layout and what was let go become the visitor's, as one undoable step.
    adopt() {
      if (mode !== 'demo') return;
      const s = demo.scene, runs = demo.sim.runs, full = demo.sheet.fill, eye = base, was = speed, key = rulesKey(s.rules);
      let id = store.state.starts.reduce((m, q) => Math.max(m, +q.id || 0), 0); const starts = runs.map(r => ({ ...r.start, id: ++id, r: key }));
      close(); here = true; sim.clear(); mine.patches = []; mine.fill = full; raise = true; sim.setRules(s.rules);
      // Let them all go again: the finished ones are finished at once, the swinging ones are carried to exactly where they were.
      const time = i => runs[i].t + runs[i].frac * s.rules.step, on = [];
      runs.forEach((r, i) => { if (r.done) sim.finish(sim.drop(starts[i])); else on.push(i); }); mine.patches.forEach(p => { p.age = 9; }); if (on.length < runs.length) sim.advance(4);
      on.sort((a, b) => time(b) - time(a)).forEach((i, n) => { sim.drop(starts[i]); sim.advance((time(i) - (n + 1 < on.length ? time(on[n + 1]) : 0))); });
      store.commit('adopt', d => { d.rules = structuredClone(s.rules); d.starts = [...d.starts, ...starts]; return d; });
      picture.setView?.(store.state.view); holdMap = full > 0.05; quiet = 0; raise = false; move = null; base = eye; glide = calm() ? null : was; sound?.attach?.(sim, s.rules); ui?.announce?.(HEARD.yours);
    },
    // What picture.frame needs. runs: the bobs to draw (one being set down or lifted has `a`, 0 to 1). patches: {x,y,r,a,end}. fill: 0 to 0.75.
    // slump: multiply every furrow by this once, now; reading it resets it, so read once a frame. ring is left to the ui.
    frame() { const s = demo ? demo.sheet : mine, slump = s.slump, runs = bobs(); s.slump = 1;
      if (relay) { relay = false; for (const r of sim.runs) if (!runs.includes(r)) runs.push({ ...r, a: 0 }); } // once, unseen: so the picture can cut the visitor's old furrows again
      return { runs, patches: !demo && store.state.map.show === 'none' ? [] : veil < 1 ? s.patches.map(p => ({ ...p, a: p.a * veil })) : s.patches, fill: seenFill, slump, ring: null }; },
    tick(seconds) { if (gone) return; do { const dt = Math.min(seconds, 1 / 30); one(dt); seconds -= dt; } while (seconds > 1e-9); },
    // Stops listening and lets go of everything; tick() does nothing afterwards. The sim, store, picture and sound belong to whoever made them.
    dispose() {
      if (gone) return; gone = true; for (const off of offs.splice(0)) off?.(); deaf(); hand.dispose(); clearTimeout(lift); curtain?.remove(); mode = null; film = demo = twins = joined = away = dive = until = null; line = ''; note = null;
      waiting = []; later = []; leaving = []; shown = []; fresh = []; guests.clear(); ours.clear(); ends.clear(); mine.patches = [];
    },
  };
  const first = rulesKey(store.state.rules);

  // At most the swinging bobs and enough resting ones to make two. A replaced bob is lifted out over 0.4 s.
  function bobs() {
    const all = live().runs, swing = all.filter(r => !r.done), rest = all.filter(r => r.done), room = Math.max(0, 2 - swing.length - waiting.filter(w => !w.unseen).length);
    const now = dive ? [] : [...(room ? rest.slice(-room) : []), ...swing];   // nothing hangs in the way of a fall
    for (const r of shown) if (!now.includes(r) && all.includes(r)) leaving.push({ ...r, a: 1, lifted: true });
    shown = now; leaving = leaving.filter(r => r.a > 0);
    return [...leaving, ...now, ...waiting.filter(w => !w.unseen).map(w => { const k = w.side && !calm() ? 0.44 * (1 - ease((w.age - 0.25) / 0.75)) : 0, s = [w.start.x + k * (w.side?.[0] ?? 0), w.start.y + k * (w.side?.[1] ?? 0), 0, 0]; return { id: 'held', start: w.start, p: s, s, frac: 0, done: false, end: null, t: 0, path: [], a: ease(w.age * 2.5) * (w.side ? 0.98 : 1) }; })];
  }
  function one(dt) {
    clock += dt; if (mode === 'opening') T += dt;
    for (const w of waiting) { w.left -= dt; w.age += dt; } const ripe = waiting.filter(w => w.left <= 0); waiting = waiting.filter(w => w.left > 0); ripe.forEach(drop); twinSizes();
    const due = later.filter(l => l[0] <= clock); later = later.filter(l => l[0] > clock); due.forEach(l => l[1]());
    for (const r of leaving) r.a -= dt * 2.5;
    if (mode === 'opening') opening();
    if (demo) { perform(dt); settle(demo.sheet, dt); }
    else {
      if (here) { // the promise "this colour is where it stops" can be checked: the map stays until the visitor's last bob has stopped
        for (const r of guests) if (!sim.runs.includes(r)) guests.delete(r);   // undone while it swung
        quiet = guests.size || !raise ? 0 : quiet + dt; if (holdMap && quiet > LAG) holdMap = false;
        if (fresh.length) follow();
        mine.want = holdMap || dive || store.state.map.show === 'all' ? FULL : 0;
      }
      settle(mine, dt);
      if (asked && mode === null && !store.state.strip && !store.state.held) begin();
    }
    const to = (demo ? demo.sheet : mine).fill; seenFill += Math.max(-1.5 * dt, Math.min(1.5 * dt, to - seenFill)); veil = Math.min(1, veil + dt * 1.6); // no jump when sheets change places
    freeze(dt); sink(dt); wander(dt); pass(dt); draw(dt);
    if (until?.()) say('', null);
    camera(dt);
  }
  return show;
}
