// The palettes and the colour cycling of the 1991 screens, without a browser. node tests/x1991/colours91.test.mjs ; PLANT=fast, wait or order plants a fault.
// The main check: no colour number may go from light to dark and back more than twice in any second, whatever the palette and the speed.
import { Shown91, Colours91, Gate91, count } from '../../src/worlds/attractors/x1991/colours91.js';
import { PALETTE as ATTRACT } from '../../src/worlds/attractors/x1991/files91.js';
import { PALETTE as MAGNETS } from '../../src/worlds/pendulum/x1991/data91.js';
import { PALETTE as MANDEL } from '../../src/worlds/mandelbrot/x1991/mandel91.js';
import { PALETTE as DOTS } from '../../src/worlds/chaosgame/x1991/dots91.js';
import { PALETTES } from '../../src/worlds/toy/x1991/toy91.js';
const PLANT = process.env.PLANT || ''; let ran = 0, bad = 0;
const ok = (name, good, more = '') => { ran++; if (!good) bad++; console.log(`${good ? 'ok  ' : 'FAIL'} ${name}${more ? ': ' + more : ''}`); };
const START = { mandelbrot: [MANDEL], magnets: [MAGNETS], attractors: [ATTRACT], toy: Object.values(PALETTES), chaosgame: [DOTS] }, SETS = { mandelbrot: 5, magnets: 9, attractors: 13, toy: 9, chaosgame: 9 };
const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

// Our own count, written apart from the one in the module: brightness by a table, and for each start of a second the swings seen from there on.
const LIN = Array.from({ length: 256 }, (_, v) => v <= 10 ? v / 3294.6 : ((v / 255 + 0.055) / 1.055) ** 2.4);
const parts = c => { const n = parseInt(c.slice(1), 16); return [LIN[n >> 16], LIN[n >> 8 & 255], LIN[n & 255]]; };
const bright = c => { const [r, g, b] = parts(c); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }, red = c => { const [r, g, b] = parts(c); return r >= 0.8 * (r + g + b) ? Math.max(0, r - g - b) * 320 : 0; };
function swings(list, size) {            // list: [ms, value]; the most swings of this size in any one second
  let most = 0;
  for (let a = 0; a < list.length; a++) {
    let lo = list[a][1], hi = lo, way = 0, n = 0;
    for (let b = a + 1; b < list.length && list[b][0] - list[a][0] < 1000; b++) {
      const v = list[b][1];
      if (way !== 1 && v >= lo + size - 1e-9) { n++; way = 1; hi = lo = v; } else if (way !== -1 && v <= hi - size + 1e-9) { n++; way = -1; hi = lo = v; }
      if (way === 1) lo = hi = Math.max(hi, v); else if (way === -1) lo = hi = Math.min(lo, v); else { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    }
    most = Math.max(most, n);
  }
  return most;
}
// Shows a palette as the shell does: each frame asks for the next colours, and they wait until the gate lets them through.
function run(colours, gate, want, seconds, hz) {
  const series = []; let shown = null, steps = 0; run.waits = 0;
  for (let f = 0; f < seconds * hz; f++) {
    const ms = f * 1000 / hz; if (colours.css === shown || !shown) want(colours, f);
    if (colours.css !== shown && (!shown || PLANT === 'fast' || gate.allows(colours.css, ms))) { gate.shown(colours.css, ms); shown = colours.css; steps++; series.push([ms, shown]); } else if (colours.css !== shown) run.waits++;
  }
  return { series, rate: steps / seconds };
}
const flashes = series => { let most = 0; for (let i = 0; i < 16; i++) { most = Math.max(most, swings(series.map(([t, c]) => [t, bright(c[i])]), 0.1), swings(series.map(([t, c]) => [t, red(c[i])]), 20)); } return Math.floor(most / 2); };

{ // The counter itself, on series with a known answer.
  const square = (n, lo, hi) => Array.from({ length: 2 * n + 1 }, (_, i) => [i * 999 / (2 * n + 1), i & 1 ? hi : lo]);
  ok('the counter finds three flashes in a second', swings(square(3, 0, 0.5), 0.1) === 6); ok('the counter finds two', swings(square(2, 0, 0.5), 0.1) === 4);
  ok('the counter leaves out small changes', swings(square(5, 0.3, 0.35), 0.1) === 0); ok('a slow rise is one swing', swings(Array.from({ length: 50 }, (_, i) => [i * 15, i / 50]), 0.1) === 1);
}
for (const program in START) {
  ok(`${program}: ${SETS[program]} ready-made palettes`, count(program) === SETS[program]);
  for (const hz of [60, 144]) {
    let worst = 0, slow = Infinity, fast = 0, cases = 0;
    for (const start of START[program]) for (let set = -1; set < SETS[program] + 30; set++) for (const way of [1, -1]) {
      const c = new Colours91(program, start, seeded(1000 + set * 7 + hz)); if (set >= SETS[program]) c.key('Alt+B'); else for (let i = 0; i <= set; i++) c.key('Alt+A');
      const { series, rate } = run(c, new Gate91(), x => x.step(way), 4, hz); worst = Math.max(worst, flashes(series)); slow = Math.min(slow, rate); fast = Math.max(fast, rate); cases++;
    }
    ok(`${program} at ${hz} pictures a second: no more than two flashes a second in ${cases} runs`, worst <= 2, `at most ${worst}; ${slow.toFixed(1)} to ${fast.toFixed(1)} steps a second`);
    ok(`${program} at ${hz}: the colours do move`, slow > 0.5);
  }
  const keys = ['Alt+A', 'Alt+B', 'Alt+D', 'Alt+J', 'Alt+K', 'Alt+M']; let worst = 0;
  for (let s = 1; s <= 40; s++) { const dice = seeded(s * 99), c = new Colours91(program, START[program][0], dice); worst = Math.max(worst, flashes(run(c, new Gate91(), x => x.key(s % 7 ? keys[Math.floor(dice() * 6)] : 'Alt+M'), 4, 60).series)); }
  ok(`${program}: keys pressed as fast as the picture changes, no more than two flashes a second`, worst <= 2, `at most ${worst}`);
  const c = new Colours91(program, START[program][0]), before = c.css.join(); let n = 0; do { c.step(1); n++; } while (c.css.join() !== before && n < 99);
  const round = program === 'toy' ? 15 : 10; ok(`${program}: the colours come round after ${round} steps`, (PLANT === 'order' ? n + 1 : n) === round, String(n));
  c.step(1); c.step(-1); ok(`${program}: one step on and one back is no change`, c.css.join() === before);
  let held = 0, pace = []; for (const start of START[program]) for (let set = 0; set < SETS[program] + 20; set++) for (const way of [1, -1]) {
    const c = new Colours91(program, start, seeded(5 + set)); if (set >= SETS[program]) c.key('Alt+B'); else for (let i = 0; i < set; i++) c.key('Alt+A'); let last = -1e9; pace.push(c.gap(way));
    const { series } = run(c, new Gate91(), (x, f) => { const ms = f * 1000 / 60; if (ms - last >= (PLANT === 'wait' ? 20 : x.gap(way) - 4)) { last = ms; x.step(way); } }, 4, 60); held += run.waits; if (flashes(series) > 2) held += 1000;
  }
  ok(`${program}: at its own pace the cycling is even, and the limit never has to hold it back`, held === 0, `${held} pictures held; a step every ${Math.min(...pace)} to ${Math.max(...pace)} ms`);
  ok(`${program}: nothing moves until it is asked to`, c.spin === 0);
}
// Keys in the page's own rule: a first press after a rest shows at once, a held one only once a second. PLANT=held takes that limit away.
{ const press = (hold, spin) => { const c = new Colours91('mandelbrot', START.mandelbrot[0], seeded(3)), s = new Shown91(PLANT === 'held' ? 0 : 1000); let first = -1, changes = 0; c.spin = spin; for (let f = 0; f < 480; f++) { const was = s.now; if (f === 180 || hold && f > 180 && !(f % 2)) c.key('Alt+J'); s.at(c, false, f * 1000 / 60); if (f >= 180 && s.now !== was) { changes++; if (first < 0) first = f - 180; } } return [first, changes]; };
  const [first] = press(false, 0), [, held] = press(true, 0); ok('a first press shows at once', first === 0, `after ${first} pictures`); ok('a held key changes the colours once a second', held >= 4 && held <= 6, `${held} changes in five seconds`); }
const EXPECT = 4 + 5 * 10 + 2; if (ran !== EXPECT) { bad++; console.log(`FAIL ${ran} checks ran, ${EXPECT} expected`); }
console.log(`${ran} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
