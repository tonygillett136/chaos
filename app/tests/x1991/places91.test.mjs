// Flashing, counted at every place of the picture, without a browser, with the real engines and the page's own rule for when a new picture is shown (slower91.js).
// Limit: no joined patch of more than one hundredth of the picture in which every place flashes three times or more in a second. Light and dark, and strong red, are both counted.
// node tests/x1991/places91.test.mjs            a choice, within two minutes
// ALL=chaos|magnets|attractors node ...         every display, shape and layout at every speed
// PLANT=off                                     shows every picture at once, as before: the fast settings must fail by name
import { light } from '../../src/worlds/attractors/x1991/colours91.js'; import { Slower91 } from '../../src/worlds/attractors/x1991/slower91.js';
import { Dots91, PALETTE as DOTS, PRESETS, NAMES } from '../../src/worlds/chaosgame/x1991/dots91.js'; import { Magnets91 } from '../../src/worlds/pendulum/x1991/magnets91.js'; import { PALETTE as MAGS, FILES as MAGFILES } from '../../src/worlds/pendulum/x1991/data91.js';
import { Attract91 } from '../../src/worlds/attractors/x1991/attract91.js'; import { PALETTE as ATTS, FILES as ATTFILES } from '../../src/worlds/attractors/x1991/files91.js'; import { pace, display } from '../../src/worlds/attractors/x1991/mode91.js';
import { readFileSync } from 'node:fs';
const OFF = process.env.PLANT === 'off', ALL = process.env.ALL || '', W = 640, H = 480, N = W * H, SECONDS = +process.env.SECONDS || 4, STEP = [0.1, 20 / 320]; let ran = 0, bad = 0, worst = [0, ''];
const counted = f => [...readFileSync(new URL(`../../src/worlds/${f}`, import.meta.url), 'utf8').match(/(?:counted: |new Slower91\()(\[[^\]]*\])/)[1].matchAll(/'([^']*)'/g)].map(m => m[1]);
const KEYS = { attractors: counted('attractors/x1991/mode91.js'), chaos: counted('chaosgame/x1991/mode91.js'), magnets: counted('pendulum/x1991/mode91.js') };
function patch(over) {
  let big = 0; const seen = new Uint8Array(N); for (let p = 0; p < N; p++) if (over[p] && !seen[p]) { const s = [p]; seen[p] = 1; let c = 0; while (s.length) { const q = s.pop(), x = q % W, y = q / W | 0; c++; for (let b = Math.max(0, y - 1); b <= Math.min(H - 1, y + 1); b++) for (let a = Math.max(0, x - 1); a <= Math.min(W - 1, x + 1); a++) { const r = b * W + a; if (over[r] && !seen[r]) { seen[r] = 1; s.push(r); } } } big = Math.max(big, c); } return big;
}
function count(what, name, program, { make, colours, go }, speed, keys = [], file = false) {
  const g = make(), s = new Slower91(KEYS[program]); let ms = 1e5; s.begin(ms); ms += 5000; if (file) s.set(); for (const k of keys) { s.key(k, ms); g.key(k); if (program === 'magnets') g.loop(); ms += 1100; }
  const L = colours.map(light), far = [0, 1].map(k => Float64Array.from(g.fb, c => L[c][k])), way = [0, 1].map(() => new Int8Array(N)), at = [0, 1].map(() => new Float64Array(6 * N).fill(-1e9)), n = [0, 1].map(() => new Uint16Array(N)), was = Uint8Array.from(g.fb), over = new Uint8Array(N); let b = 0, shown = 0;
  for (let f = 0; f < SECONDS * 60; f++) {
    ms += 1000 / 60; for (b += speed / 60; b >= go.each(g); b -= go.each(g)) go.turn(g);
    if (s.holds(speed, ms) && !OFF) continue; shown++;
    for (let p = 0; p < N; p++) { const c = g.fb[p]; if (c === was[p]) continue; was[p] = c; for (let k = 0; k < 2; k++) { const v = L[c][k], d = v - far[k][p]; if (way[k][p] * d > 0) far[k][p] = v; else if (Math.abs(d) >= STEP[k]) { way[k][p] = Math.sign(d); far[k][p] = v; const q = 6 * p + n[k][p]++ % 6; if (ms - at[k][q] < 1000) over[p] = 1; at[k][q] = ms; } } }
  }
  const all = over.reduce((a, x) => a + x, 0), big = patch(over), good = big <= N / 100; ran++; if (!good) bad++; if (big > worst[0]) worst = [big, name]; if (what === 'quiet' && good) return;
  console.log(`${good ? 'ok  ' : 'FAIL'} ${name}, speed x${speed}: largest patch ${(100 * big / N).toFixed(2)}%, all places ${(100 * all / N).toFixed(2)}%, ${shown} pictures in ${SECONDS} s${s.slow(speed) ? ', slowed' : ''}`);
}
const turn = each => ({ each, turn: g => g.turn() });
const chaos = (i, file) => ({ make: () => { const g = new Dots91(); if (file) g.loadFile(file); else g.go(i); g.limit = 0; return g; }, colours: DOTS, go: turn(g => (g.real ? 0.0001 : 0.0000273) * (g.flock ? 2074 : 16)) });
const magnets = (layout, seed = 5, file) => ({ make: () => { const g = new Magnets91({ seed }); for (let i = 1; i < layout; i++) { g.key('F3'); g.loop(); } if (file) g.loadFile(file); return g; }, colours: MAGS, go: { each: g => (0.65 + 0.052 * g.n) / 1000, turn: g => g.loop() } });
const attract = (d, file) => ({ make: () => { const g = new Attract91(); if (file) g.loadFile(file); for (let i = 0; i < d; i++) g.key('d'); return g; }, colours: ATTS, go: turn(pace) });
const SPEEDS = [0.3, 1, 10, 60];        // the last one stands for "As fast as possible"
if (!ALL) {
  for (const v of [1, 10]) { count('', 'chaos Manyleg', 'chaos', chaos(5), v); count('', 'chaos Sierpinski', 'chaos', chaos(2), v); count('', 'magnets layout 3', 'magnets', magnets(3), v, ['Enter']); }
  count('', 'attractors, Lorenz', 'attractors', attract(0), 1); count('', 'attractors, Lorenz', 'attractors', attract(0), 10);
  for (const d of [1, 2, 3]) { count('', `attractors display ${d + 1}`, 'attractors', attract(d), 1); count('', `attractors display ${d + 1}, Trails pressed`, 'attractors', attract(d), 1, ['t']); }
} else {
  const how = process.env.LIST ? '' : 'quiet';
  for (const v of SPEEDS) {
    if (ALL === 'chaos') { PRESETS.forEach((p, i) => { for (const f of [[], ['f']]) count(how, `chaos ${p.name}${f.length ? ', frame' : ''}`, 'chaos', chaos(i), v, f); }); for (const n of NAMES) count(how, `chaos file ${n}`, 'chaos', chaos(0, n), v, [], true); for (let c = 1; c < 9; c++) count(how, `chaos Fern, colouring +${c}`, 'chaos', chaos(1), v, Array(c).fill('J')); }
    if (ALL === 'magnets') { for (let l = 1; l < 8; l++) for (const seed of l === 4 || l === 7 ? [5, 77, 4321, 60000] : [5]) for (const k of [['Enter'], ['F3', 'Enter']]) count(how, `magnets layout ${l}, number ${seed}, ${k}`, 'magnets', magnets(l, seed), v, k); for (const f of Object.keys(MAGFILES)) count(how, `magnets file ${f}`, 'magnets', magnets(1, 5, MAGFILES[f]?.name ?? f), v, ['Enter'], true); for (const k of 'TLFBGCDHIJAEYU') count(how, `magnets layout 3, key ${k}`, 'magnets', magnets(3), v, ['Enter', k]); }
    if (ALL === 'attractors') { for (let d = 0; d < 15; d++) for (const k of [[], ['n'], ['n', 'n'], ['n', 'n', 'n'], ['n', 'n', 'n', 'n'], ['t'], ['t', 't'], ['v'], ['L'], ['l'], ['f'], ['A'], ['a']]) count(how, `attractors, D ${d} times${k.length ? ', then ' + k.join(' ') : ''}`, 'attractors', attract(d), v, k); for (const f of Object.keys(ATTFILES)) count(how, `attractors file ${f}`, 'attractors', attract(0, f), v, [], true); }
  }
}
// The rule by itself: keys pressed one after another, and a program that was never counted
{ const s = new Slower91('all'); s.begin(0); let t = 5000, shown = 0; for (let f = 0; f < 120; f++) { t += 1000 / 60; s.key('n', t); if (!s.holds(1, t) || OFF) shown++; } const good = shown <= 12; ran++; if (!good) bad++; console.log(`${good ? 'ok  ' : 'FAIL'} a key held down: ${shown} pictures in two seconds`); }
{ const good = new Slower91().slow(1) && !new Slower91(['d']).slow(1) && new Slower91(['d']).slow(0) && new Slower91(['d']).slow(10) && !new Slower91('all').slow(10); ran++; if (!good) bad++; console.log(`${good ? 'ok  ' : 'FAIL'} a program that was never counted is slowed, a counted one only at the faster speeds`); }
if (!ALL && ran !== 16) { bad++; console.log('FAIL wrong count'); } console.log(`largest patch: ${(100 * worst[0] / N).toFixed(2)}% (${worst[1]})`); console.log(`${ran} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
