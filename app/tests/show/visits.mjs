// Random visits: presses, pairs, undo, zooms, falls, layouts, resizes, demos, films and Start again, at random moments, also in the middle of one another.
// node tests/show/visits.mjs [HOW MANY] [SEED]     (3000 is about a minute; show.mjs runs a few hundred)     Cannot see: the picture, or whether a view is a good one.
import { createSim } from '../../src/worlds/pendulum/model/sim.js';
import { createStore, initialState } from '../../src/worlds/pendulum/model/store.js';
import { defaultRules } from '../../src/worlds/pendulum/model/physics.js';
import { createShow } from '../../src/worlds/pendulum/show/show.js';
import { LAYOUTS } from '../../src/worlds/pendulum/show/scenes.js';
import { ball } from '../../src/worlds/pendulum/show/frame.js';

const BED = 10.032, SHAPES = [[1280, 720], [390, 844], [768, 1024], [2560, 800], [844, 390]];
export function visits(many, seed = 1) {
  const got = { visits: 0, acts: 0, ticks: 0, off: [], hidden: [], again: [], shown: 0, back: 0, far: 0, aim: 0, near: 99, low: 99, lens: [99, 0], kinds: {} };
  for (let n = 0; n < many; n++) visit(seed * 100000 + n, got); return got;
}
function visit(seed, got) {
  let s = seed * 7919 % 2147483647 || 1; const R = () => (s = s * 48271 % 2147483647) / 2147483647, among = a => a[Math.floor(R() * a.length)]; for (let i = 0; i < 5; i++) R();
  let size = among(SHAPES), view = { x: 0, y: 0, w: null }, cam = null, told = [], bad = false; const store = createStore(), sim = createSim(defaultRules()), wide = () => size[0] / size[1];
  const picture = { setRules() {}, setView(v) { view = v; }, setMap() {}, setHeld() {}, setCamera(c) { cam = c; }, project: () => [0, 0], forgetFurrows() {} };
  const show = createShow({ store, sim, picture, ui: null, sound: null, reduced: seed % 11 === 0, shape: wide }), fail = (list, what) => { if (!bad) list.push(`${seed}: ${what} after ${told.slice(-5).join(', ')}`); bad = true; };
  store.on('change', e => { view = store.state.view; if (e.kind !== 'commit' || e.label === 'start again') { const keep = new Set(store.state.starts.map(q => q.id)); for (const r of [...sim.runs]) if (!keep.has(r.id) && !String(r.id).startsWith('show')) sim.remove(r.id); sim.setRules(store.state.rules); } });
  const eye = () => [...cam.eye, cam.tx, cam.tz, cam.lens * Math.min(1, wide() / 1.25)], onBedAt = q => { const k = view.w == null ? 1 : BED / view.w; return [(q.x - (k === 1 ? 0 : view.x)) * k, (q.y - (k === 1 ? 0 : view.y)) * k]; };
  const onScreen = ([x, y], h = 0.02) => { const b = ball(eye(), x, h, y, 0.01); return Math.max(-b[0], b[1]) / wide() <= 1.001 && b[3] <= 1.001 && b[2] >= -1.001; };
  const watch = () => { got.ticks++; const v = [...cam.eye, cam.tx, cam.tz, cam.lens], d = Math.hypot(v[0] - v[3], v[1], v[2] - v[4]), aim = Math.max(Math.abs(v[3]), Math.abs(v[4])); if (!v.every(Number.isFinite) || aim > 3.6 || d > 41 || d < 0.9 || v[1] < 0.25 || !(v[5] > 0.2) || v[5] > 160) fail(got.off, `${v.map(q => +q.toFixed(2))}`); got.far = Math.max(got.far, d); got.aim = Math.max(got.aim, aim); got.near = Math.min(got.near, d); got.low = Math.min(got.low, v[1]); got.lens = [Math.min(got.lens[0], v[5]), Math.max(got.lens[1], v[5])]; };
  const go = t => { for (let k = Math.max(1, Math.round(t * 20)); k > 0; k--) { show.tick(1 / 20); sim.advance(1.55 / 20 * store.state.speed); show.frame(); watch(); } };
  // A place a hand could press: on the laid sand, inside the picture, as the view stands at this moment.
  const place = () => { for (let k = 0; k < 60; k++) { const a = R() * 6.283, r = 4.4 * Math.sqrt(R()), b = [r * Math.cos(a), r * Math.sin(a)]; if (!onScreen(b)) continue; const w = view.w == null ? 1 : view.w / BED; return { x: b[0] * w + (view.w == null ? 0 : view.x), y: b[1] * w + (view.w == null ? 0 : view.y) }; } return null; };
  let last = null; const add = (p, tag) => { const q = { id: store.state.starts.reduce((m, q) => Math.max(m, +q.id || 0), 0) + 1, x: p.x, y: p.y, vx: 0, vy: 0, r: store.rulesKey(store.state.rules), ...(tag ? { tag } : {}) }; store.commit('drop', d => { d.starts.push(q); }); return q; };
  const acts = {
    press() { const p = place(); if (!p || show.touched() === 'back') return; last = add(p); sim.drop({ ...last }); },
    pair() { const a = store.state.starts.at(-1); if (!a || a.tag) return; if (show.touched() === 'back') return; const d = 10 ** (-9 * R() - 0.3), t = R() * 6.283, b = add({ x: a.x + d * Math.cos(t), y: a.y + d * Math.sin(t) }, 'pair:1:0'); for (const q of [a, b]) { sim.remove(q.id); sim.drop({ ...q }); } show.pair(a, b); last = null; },
    undo() { show.touched(); store.undo(); last = null; }, redo() { show.touched(); store.redo(); last = null; },
    zoom() { const p = place(); if (!p) return; show.touched(); store.commit('view', d => { d.view = { ...p, w: 10 ** (1 - 5 * R()) }; }); last = null; }, out() { show.touched(); store.commit('view', d => { d.view = { x: 0, y: 0, w: null }; }); last = null; },
    // To the very floor, a weight let go there, and then its twin, which may be thousands of screens away at that depth: at rest, or while the view is still coming back.
    floor() { const p = place(); if (!p) return; show.touched(); store.commit('view', d => { d.view = { ...p, w: 1e-4 }; }); go(R() * 3); acts.press(); go(R() * 14); acts.pair(); },
    fall() { const p = place(); if (!p) return; show.fall({ ...p, to: 10 ** (-1 - 4 * R()) }); last = null; },
    layout() { show.touched(); const r = R() < 0.6 ? among(LAYOUTS).rules : { ...defaultRules(), g: R() * 0.6, k: R(), magnets: Array.from({ length: Math.floor(R() * 13) }, (_, i) => ({ id: i, x: R() * 9 - 4.5, y: R() * 9 - 4.5, q: R() * 9 - 4.5 })) }; store.commit('layout', d => { d.rules = structuredClone(r); }); sim.setRules(store.state.rules); last = null; },
    resize() { size = among(SHAPES); last = null; }, map() { show.touched(); store.commit('map', d => { d.map.show = among(['all', 'drops', 'none']); }); }, pace() { show.touched(); store.commit('speed', d => { d.speed = among([0.25, 1, 4]); }); },
    idle() { show.idle(); go(R() * 8); last = null; }, film() { if (!show.studio.open(among([1, 16 / 9, 9 / 16]))) return; if (R() < 0.5 && store.state.starts.length) { show.studio.roll(); show.studio.go(); go(R() * 9); } show.studio.close(); last = null; }, asleep() { show.tick(2); watch(); },
    again() { show.touched(); store.commit('start again', () => initialState()); sim.clear(); last = null; },
  }, often = ['press', 'press', 'press', 'press', 'pair', 'pair', 'zoom', 'zoom', 'floor', ...Object.keys(acts)];
  show.start(); go(R() * (seed % 5 ? 3 : 112));
  for (let k = 4 + Math.floor(R() * 9); k > 0; k--) { const a = among(often); told.push(a); got.kinds[a] = (got.kinds[a] ?? 0) + 1; got.acts++; acts[a](); go(R() < 0.6 ? R() * 1.6 : R() * 8); }
  if (seed % 3) { told.push('press'); acts.press(); go(0.5); }
  // At rest, the last one let go is on the screen, if the view shows that part of the bed at all: that is where its offer stands.
  let wait = 0; const rested = () => sim.runs.every(r => r.done) && !show.landing && !show.falling && show.playing === null; while (!rested() && wait++ < 160) go(0.5); go(4);
  if (last && rested() && store.state.starts.some(q => q.id === last.id)) { const b = onBedAt(last); if (Math.max(...b.map(Math.abs)) <= 4.4) { got.shown++; if (!onScreen(b)) fail(got.hidden, `${view.w} ${b.map(v => v.toFixed(2))} ${size}`); } }
  if (show.playing === 'demo') show.touched(); acts.again(); go(2.5); got.back++; if (view.w !== null || show.landing || ![[0, 1], [-0.866, -0.5], [0.866, -0.5]].every(q => onScreen(q)) || Math.max(Math.abs(cam.tx), Math.abs(cam.tz)) > 1) fail(got.again, `${[...cam.eye, cam.tx, cam.tz, cam.lens].map(v => +v.toFixed(2))} ${size}`);
  show.dispose(); got.visits++;
}
if (import.meta.filename === process.argv[1]) {
  const t = performance.now(), g = visits(+process.argv[2] || 3000, +process.argv[3] || 1), bad = g.off.length + g.hidden.length + g.again.length; for (const [k, l] of Object.entries({ 'camera out of bounds': g.off, 'start not on the screen': g.hidden, 'Start again did not restore': g.again })) if (l.length) console.log(`FAIL  ${k}: ${l.length}\n   ${l.slice(0, 6).join('\n   ')}`);
  console.log(`${g.visits} visits, ${g.acts} acts, ${g.ticks} moments looked at, ${g.shown} last starts and ${g.back} restarts checked; farthest ${g.far.toFixed(1)}, nearest ${g.near.toFixed(1)}, lowest ${g.low.toFixed(2)}, off the middle ${g.aim.toFixed(2)}, lens ${g.lens.map(v => v.toFixed(1))}; ${((performance.now() - t) / 1000).toFixed(0)} s`); process.exit(bad || !g.shown ? 1 : 0);
}
