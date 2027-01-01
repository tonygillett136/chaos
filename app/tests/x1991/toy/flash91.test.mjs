// How often does the 1991 picture of Toy Universes go from light to dark and back? Without a browser, on what the page would draw. node tests/x1991/toy/flash91.test.mjs ; PLANT=fast puts the speed of 1991 back.
// The clock is ours, and the loop is the one of shell91.js. Every place must stay at two flashes a second or fewer, in two separate counts.
import { Slow91, APART } from '../../../src/worlds/toy/x1991/mode91.js';
import { Toy91, PALETTES, RULES, FILES } from '../../../src/worlds/toy/x1991/toy91.js';
const PLANT = process.env.PLANT || ''; let clock = 1e6, ran = 0, bad = 0; performance.now = () => clock;
const ok = (good, name, more = '') => { ran++; if (!good) bad++; console.log(`${good ? 'ok  ' : 'FAIL'} ${name}${more ? ': ' + more : ''}`); };
class Fast extends Toy91 { show() { return PALETTES[this.name]; } } const Kind = PLANT === 'fast' ? Fast : Slow91;
const lin = v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4, light = c => 0.2126 * lin(parseInt(c.slice(1, 3), 16)) + 0.7152 * lin(parseInt(c.slice(3, 5), 16)) + 0.0722 * lin(parseInt(c.slice(5, 7), 16));
const SPEEDS = [['a slow PC', 0.3], ['a fast PC', 1], ['ten times faster', 10], ['as fast as possible', 0]], PLACES = 700, lights = new Map(Object.values(PALETTES).map(p => [p, p.map(light)]));
// One visit: the loop of the page, frame by frame. act(g, f) is what the visitor does in frame f and may give back a new engine, as Restart does.
function visit(g, speed, { frames = 180, act = null, step = () => 1000 / 60 } = {}) {
  const at = Array.from({ length: PLACES }, (_, i) => (i * 104729 + 977) % g.fb.length), times = [], rows = []; let budget = 0;
  for (let f = 0; f < frames; f++) {
    const ms = step(f), dt = Math.min(0.1, ms / 1000); clock += ms; g = act?.(g, f) || g;
    if (g.stopped || g.idle) budget = 0; else if (speed) { for (budget += dt * speed / 0.1; budget >= 1 && !g.stopped; budget--) g.turn(); } else for (let i = 0; i < 16 && !g.stopped; i++) g.turn();
    const L = lights.get(g.show()); times.push(clock); rows.push(Float64Array.from(at, p => L[g.fb[p]]));
  }
  let one = 0, two = 0; for (let p = 0; p < PLACES; p++) { const v = rows.map(r => r[p]); one = Math.max(one, byTurns(times, v)); two = Math.max(two, bySeconds(times, v)); } return [one, two];
}
// First count: walk along once, note the time of each swing of a tenth or more, then the most swings in a second.
function byTurns(t, v) { const at = []; let far = v[0], way = 0; for (let i = 1; i < v.length; i++) { const d = v[i] - far; if (way && Math.sign(d) === way) far = v[i]; else if (Math.abs(d) >= 0.1 && Math.sign(d) !== way) { way = Math.sign(d); far = v[i]; at.push(t[i]); } } let m = 0; for (let a = 0, b = 0; b < at.length; b++) { while (at[b] - at[a] >= 1000) a++; m = Math.max(m, b - a + 1); } return m >> 1; }
// Second count: begin afresh at every change and look one second ahead, with the lowest and highest since the last swing.
function bySeconds(t, v) { const c = [0]; for (let i = 1; i < v.length; i++) if (v[i] !== v[i - 1]) c.push(i); let most = 0; for (let a = 0; a < c.length; a++) { let lo = v[c[a]], hi = lo, n = 0, up = null; for (let b = a + 1; b < c.length && t[c[b]] - t[c[a + 1]] < 1000; b++) { const x = v[c[b]]; if (up !== true && x - lo >= 0.1) { n++; up = true; hi = x; } else if (up !== false && hi - x >= 0.1) { n++; up = false; lo = x; } if (up !== false) hi = Math.max(hi, x); if (up !== true) lo = Math.min(lo, x); if (up === null) { lo = Math.min(lo, x); hi = Math.max(hi, x); } } most = Math.max(most, n); } return most >> 1; }
const dice = s => () => (s = s * 16807 % 2147483647) / 2147483647, sum = list => [Math.max(...list.map(q => q[0])), Math.max(...list.map(q => q[1]))], judge = (list, name) => { const [a, b] = sum(list); ok(a <= 2 && b <= 2, `${name}: no place flashes more than twice a second`, `${list.length} runs, at most ${a} and ${b}`); };
const fresh = () => { clock += 5000; return new Kind(); };
ok(byTurns([0, 100, 200, 300, 400, 500, 600], [0, 1, 0, 1, 0, 1, 0]) === 3 && bySeconds([0, 100, 200, 300, 400, 500, 600], [0, 1, 0, 1, 0, 1, 0]) === 3, 'both counts find three flashes where there are three');
const LEAST = { hodge: { n: [1, 255], i: [0, 255] }, eat: { m: [1, 255], every: [0, 1] }, nluky: { n: [0, 127], l: [0, 9], u: [0, 9], k: [0, 9], y: [0, 9] }, tube: { e: [1, 127], o: [2, 127], a: [0, 9], jazz: [0, 1] } };
for (const [word, speed] of SPEEDS) {
  for (const rule of RULES) {
    const list = [() => { const g = fresh(); g.choose(rule); return g; }, ...FILES.map(n => () => { const g = fresh(); g.loadFile(n); return g.name === rule ? g : null; })].map(f => f()).filter(Boolean).map(g => visit(g, speed)), r = dice(rule.length * 77 + speed * 10 + 1);
    for (let k = 0; k < 25; k++) { const g = fresh(); g.choose(rule); for (const q in LEAST[rule]) { const [lo, hi] = LEAST[rule][q]; g.rule[q] = lo + Math.floor((k % 2 ? r() : r() ** 4) * (hi - lo + 1)); } for (let i = 0; i < k; i++) g.random(); list.push(visit(g, speed)); }
    judge(list, `${rule}, ${word}`);
  }
  // what a visitor may do to get round it
  const KEYS = ['t', 'T', 'F5', 'w', 'n', 'N', 'i', 'I', 'e', 'E', 'd', 'j', 'a', ' '], r = dice(5 + speed * 10), each = make => RULES.map(rule => { const g = fresh(); g.choose(rule); return make(g, rule); });
  const hit = (g, k, shift) => { g.key(k, shift); if (g.stopped) g.turn(); };
  judge(each(g => visit(g, speed, { act: (q, f) => { if (!f) hit(q, ' '); hit(q, ' '); } })), `the single-step key held down, ${word}`);
  judge(each(g => visit(g, speed, { act: q => hit(q, r() < 0.5 ? 't' : 'T') })), `the rule changed in every frame, ${word}`);
  judge(each(g => visit(g, speed, { act: q => hit(q, 'F5') })), `a new random screen in every frame, ${word}`);
  judge(Array.from({ length: 24 }, () => visit(fresh(), speed, { frames: 400, act: q => hit(q, KEYS[Math.floor(r() * KEYS.length)], r() < 0.5) })), `all the keys in any order, ${word}`);
  judge(each((g, rule) => visit(g, speed, { act: (q, f) => { if (f % 7) return; const n = new Kind(); n.name = rule; return n; } })), `Restart, or closing and opening, again and again, ${word}`);
  judge(each(g => visit(g, speed, { step: f => f % 50 === 49 ? 4000 : 1000 / 60 })), `back from another tab, ${word}`);
  judge(each(g => visit(g, speed, { step: f => 20 + 180 * r() })), `a slow page, ${word}`);
  judge(each(g => visit(g, speed, { step: () => 1000 / 144, frames: 400 })), `a screen of 144 pictures a second, ${word}`);
}
{ const g = fresh(); let n = 0, was = g.steps, t = clock, gaps = []; for (let f = 0; f < 600; f++) { clock += 1000 / 60; for (let i = 0; i < 16; i++) g.turn(); g.show(); if (g.steps !== was) { gaps.push(clock - t); t = clock; n += g.steps - was; was = g.steps; } }
  ok(n >= 30 && n <= 50, 'at full speed it runs, at five generations a second or fewer', `${(n / 10).toFixed(1)} a second`); ok(Math.min(...gaps.slice(1)) >= APART, `never less than ${APART} ms from one picture to the next`, `${Math.min(...gaps.slice(1)).toFixed(0)} ms`); }
{ const a = new Toy91(), g = fresh(); let same = true; for (let f = 0; f < 900; f++) { const n = g.steps; clock += 1000 / 60; g.turn(); g.show(); if (g.steps !== n) { a.turn(); same &&= a.steps === g.steps && a.fb.every((v, i) => v === g.fb[i]); } } ok(same && g.steps > 40, 'slower, and otherwise the picture of 1991, cell for cell', `${g.steps} generations`); }
const EXPECT = 1 + 4 * (4 + 8) + 3; if (ran !== EXPECT) { bad++; console.log(`FAIL ${ran} checks ran, ${EXPECT} expected`); }
console.log(`${ran} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
