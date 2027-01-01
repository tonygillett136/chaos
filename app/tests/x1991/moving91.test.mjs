// Pictures that move while their colours cycle: how often does any place go from light to dark and back? Without a browser, with the real engines and the shell's own rule for the colours.
// node tests/x1991/moving91.test.mjs ; PLANT=fast lets the colours step at every frame. 
import { Colours91, Shown91, light } from '../../src/worlds/attractors/x1991/colours91.js';
import { Slow91 } from '../../src/worlds/toy/x1991/mode91.js'; import { Dots91, PALETTE as DOTS } from '../../src/worlds/chaosgame/x1991/dots91.js';
import { readFileSync } from 'node:fs'; import { Magnets91 } from '../../src/worlds/pendulum/x1991/magnets91.js'; import { PALETTE as GREYS } from '../../src/worlds/pendulum/x1991/data91.js';
import { Mandel91, PALETTE as MANDEL } from '../../src/worlds/mandelbrot/x1991/mandel91.js';
const PLANT = process.env.PLANT || ''; let ran = 0, bad = 0; const ok = (name, good, more) => { ran++; if (!good) bad++; console.log(`${good ? 'ok  ' : 'FAIL'} ${name}: ${more}`); };
// Every place of the picture is counted, six seconds long. Places with three flashes in any second: how many?
function places(make, program, palette, tick, { spin = 0, set = 0, hold = false, apart = 0 }) {
  const g = make(), c = new Colours91(program, palette, () => 0.37), shown = new Shown91(apart); for (let i = 0; i < set; i++) c.key('Alt+A'); c.spin = spin;
  const N = g.fb.length, far = new Float64Array(N), way = new Int8Array(N), at = new Float64Array(6 * N).fill(-1e9), n = new Uint16Array(N), over = new Uint8Array(N), st = { b: 0, due: 0 }; let changes = 0, was = null;
  for (let f = 0; f < 360; f++) {
    const ms = f * 1000 / 60, due = tick(g, st); if (hold && !(f % 2)) c.key('Alt+A');
    if (PLANT === 'fast' && (spin || hold)) { if (spin) c.step(1); shown.now = c.css; } else if (shown.at(c, due, ms)) st.due = 0;
    if (shown.now !== was) { was = shown.now; changes++; } const L = was.map(x => light(x)[0]);
    for (let p = 0; p < N; p++) {
      const v = L[g.fb[p]]; if (!f) { far[p] = v; continue; } const d = v - far[p]; if (!d) continue; let turn = false;
      if (way[p] && Math.sign(d) === way[p]) far[p] = v; else if (Math.abs(d) >= 0.1) { way[p] = Math.sign(d); far[p] = v; turn = true; }
      if (turn) { const q = 6 * p + n[p]++ % 6; if (ms - at[q] < 1000) over[p] = 1; at[q] = ms; }      // the sixth turn within a second is the third flash
    }
  }
  return { over: over.reduce((a, x) => a + x, 0), changes, N };
}
const dots = (shape, frame) => () => { const g = new Dots91(); g.go(shape); if (frame) g.key('f'); g.limit = 0; return g; }, run = each => (g, s) => { for (s.b += 1 / 60 / each; s.b >= 1; s.b--) { g.turn(); s.due++; } return true; };
const bob = (g, s) => { for (s.b += 1000 / (0.65 + 0.052 * g.n) / 60; s.b >= 1; s.b--) g.loop(); return true; }, magnets = layout => () => { const g = new Magnets91({ seed: 5 }); for (let i = 1; i < layout; i++) { g.key('F3'); g.loop(); } g.key('Enter'); return g; };
for (const spin of [1, 2]) for (const speed of [1, 20]) for (const set of [0, 2]) {
  const r = places(() => new Mandel91(), 'mandelbrot', MANDEL, (g, s) => { for (s.b += speed / 60 / 0.00006; s.b >= 1; s.b--) { g.turn(); s.due++; } return s.due >= 8; }, { spin, set });
  ok(`mandelbrot, colours moving ${spin === 1 ? 'on' : 'back'}, speed x${speed}, palette ${set}`, r.over === 0 && r.changes > 5, `${r.over} places with three flashes in a second, ${r.changes} changes`);
}
// Chaos Game and Magnets: the picture itself flashes at a few places. So the colours do not move by themselves there, and a held key may change them only once a second.
for (const [name, program, palette, make, tick] of [['chaos game, 16 dots', 'chaosgame', DOTS, dots(0, 0), run(0.0000273 * 16)], ['chaos game, Dragon frame', 'chaosgame', DOTS, dots(1, 1), run(0.0000273 * 2074)], ['magnets, layout 1', 'magnets', GREYS, magnets(1), bob], ['magnets, layout 4', 'magnets', GREYS, magnets(4), bob]]) {
  const still = places(make, program, palette, tick, {}), moving = places(make, program, palette, tick, { spin: 1 }), held = places(make, program, palette, tick, { hold: true, apart: 1000 });
  ok(`${name}, colours still`, still.over < still.N / 100, `${still.over} of ${still.N} places with three flashes in a second`);
  ok(`${name}, a colour key held`, held.changes >= 4 && held.changes <= 7 && held.over < held.N / 100, `${held.over} places, ${held.changes} changes (with the colours moving by themselves it would be ${moving.over})`);
}
for (const [w, file] of [['chaos game', 'chaosgame'], ['magnets', 'pendulum']]) { const t = readFileSync(new URL(`../../src/worlds/${file}/x1991/mode91.js`, import.meta.url), 'utf8'); ok(`${w}: the colours are never set moving`, file === 'pendulum' ? /shown\.at\(paints, false, now\)/.test(t) && /new Shown91\(1000\)/.test(t) && !/spin = [12]/.test(t) : /program: 'chaosgame', still: true/.test(t), 'read from its source'); }
// Toy Universes has no cycling. Here a visitor presses the colour keys in every frame, running and stopped, at full speed.
let clock = 1e6; performance.now = () => clock;
for (const rule of ['hodge', 'eat', 'nluky', 'tube']) for (const how of ['running', 'stopped', 'stopping and going on']) {
  clock += 5000; const g = new Slow91(); g.choose(rule); let d = 7; const dice = () => (d = d * 16807 % 2147483647) / 2147483647, shown = new Shown91(); let c = null, base = null, changes = 0, was = ''; const series = Array.from({ length: 800 }, () => []);
  for (let f = 0; f < 300; f++) {
    clock += 1000 / 60; if (how === 'stopped' && !f || how[7] === 'i' && !(f % 5)) { g.key(' ', g.stopped); }
    if (c) c.key('Alt+' + 'ABDJKM'[Math.floor(dice() * 6)]); if (!g.stopped && !g.idle) for (let i = 0; i < 16; i++) g.turn();
    const own = g.show(); if (!c) { c = new Colours91('toy', own, dice); base = own; } else if (own !== base) { base = own; c.begin(own); }
    shown.at(c, false, clock, PLANT === 'fast' ? undefined : () => g.may()); if (PLANT === 'fast') shown.now = c.css; const L = shown.now.map(x => light(x)[0]); let key = ''; series.forEach((s, i) => { const v = L[g.fb[i * 104729 % g.fb.length]]; s.push([clock, v]); key += v.toFixed(2); }); if (key !== was) changes++; was = key;
  }
  let worst = 0; for (const s of series) { const at = []; let far = s[0][1], way = 0; for (const [t, v] of s) { const e = v - far; if (way && Math.sign(e) === way) far = v; else if (Math.abs(e) >= 0.1) { way = Math.sign(e); far = v; at.push(t); } } for (const a of at) worst = Math.max(worst, at.filter(b => b >= a && b < a + 1000).length >> 1); }
  ok(`toy ${rule}, colour keys in every frame, ${how}`, worst <= 2 && changes >= 6, `at most ${worst} flashes a second, ${changes} changes in five seconds`);
}
if (ran !== 8 + 8 + 2 + 12) { bad++; console.log('FAIL wrong count'); } console.log(`${ran} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
