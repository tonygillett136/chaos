// The chip's water against the 64-bit model. python3 tools/slot.py -- node app/tests/forgeries/chip.mjs
import { launch, open } from './kit.mjs';
const b = await launch(), p = await open(b, '', { page: 'tests/forgeries/blank.html', ready: false }); let ok = 0, n = 0; const EXPECT = 20; p.on('console', m => console.log(m.text())); 
const check = (name, pass, note = '') => { n++; if (pass) ok++; console.log((pass ? 'ok   ' : 'FAIL ') + name + '  [' + note + ']'); };
const run = (args) => p.evaluate(async ({ n, marks, land, breakIt, rules: more, twin, pour = [], skip = -1 }) => {
  const at = new URL('../../src/worlds/forgeries/', location.href).href, [{ createChip }, { createWater, waterRules }, w32, { ground }, { toolkit, openDevice }, { drain, channels, moved }] = await Promise.all(['chip.js', 'model/water.js', 'model/water32.js', 'model/land.js', 'gpu_copy.js', 'model/rivers.js'].map(f => import(at + f)));
  const { device } = await openDevice(), errs = []; device.addEventListener('uncapturederror', e => errs.push(e.error.message)); const kit = toolkit(device, errs), g = ground(n, land), rules = { ...waterRules(), ...more };
  const c = await createChip(kit, g, n, rules, { seed: 7, breakIt, skip }), r = createWater(g, n, rules, { seed: 7, skip }), t = twin && w32.createWater(g, n, rules, { seed: 7 }), out = [];
  const diff = (a, b) => { let m = 0, s = 0, q = 0; for (let i = 0; i < a.length; i++) { const e = Math.abs(a[i] - b[i]); if (e > m) m = e; s += e * e; q += b[i] * b[i]; } return { most: m, share: Math.sqrt(s / (q || 1)) }; }, sum = a => a.reduce((s, v) => s + v, 0);
  for (const m of marks) { for (const [at, ...q] of pour) if (at === r.step) { c.pour(...q); r.pour(...q); } while (c.step < m) { const e = device.createCommandEncoder(); c.go(e, Math.min(64, m - c.step)); device.queue.submit([e.finish()]); } r.go(m - r.step); const o = await c.read(); const L = r.ledger(), land1 = r.ground(), land2 = Float64Array.from(o.d, (v, i) => r.b0[i] + v);
    const row = { m, drops: [c.next, r.next], d: diff(o.d, r.d), h: diff(o.h, r.h), s: diff(o.s, r.s), X: diff(o.X, r.X), water: (sum(o.h) + sum(o.dried)) / r.rained - 1, sand: (sum(o.d) + sum(o.s)) / L.sandCut, rivers: moved(channels(drain(land1, n)), channels(drain(land2, n)), n), bad: [...o.h, ...o.s].some(v => !(v >= -1e-7)) };
    if (t) { t.go(m - t.step); row.twin = { d: diff(t.d, r.d), h: diff(t.h, r.h) }; } out.push(row); }
  device.destroy(); return { out, errs };
}, args);
const e = v => (+v).toExponential(1), show = r => { for (const o of r.out) console.log(`     step ${o.m}: sand off by ${e(o.d.share)} of itself (most ${e(o.d.most)} map widths), water ${e(o.h.share)}, load ${e(o.s.share)}, rivers moved ${JSON.stringify(o.rivers)}` + (o.twin ? `; 32-bit on the processor: ${e(o.twin.d.share)}, ${e(o.twin.h.share)}` : '')); if (r.errs.length) console.log(r.errs); };
const opening = { seed: 9, H: .8, relief: .03, tilt: .2, grit: 0 };
const A = await run({ n: 128, land: opening, marks: [1, 10, 100, 750, 850], twin: true }); show(A);
check('no complaint from the chip', !A.errs.length, A.errs[0] ?? 0); check('same drops fallen', A.out.every(o => o.drops[0] === o.drops[1]), A.out.at(-1).drops);
check('one step agrees', A.out[0].h.share < 1e-5, e(A.out[0].h.share)); check('100 steps agree', A.out[2].d.share < 1e-3 && A.out[2].h.share < 1e-3, e(A.out[2].d.share));
const end = A.out.at(-1); check('whole storm: sand agrees', end.d.share < .02, e(end.d.share)); check('whole storm: water agrees', end.h.share < .05, e(end.h.share)); check('books: water', Math.abs(end.water) < 1e-4, e(end.water)); check('books: sand', Math.abs(end.sand) < 1e-4, e(end.sand)); check('nothing below nothing', !end.bad);
// drop 5 is one of the 256 that fall in the first step: were it to fall all the same, a sixteenth of the water would stand elsewhere
const K = await run({ n: 128, land: opening, marks: [1], skip: 5 }); show(K); check('a drop left out is left out on the chip too', K.out[0].h.share < 1e-5, e(K.out[0].h.share));
const B = await run({ n: 256, land: opening, marks: [1500] }); show(B); check('256 cells: sand agrees', B.out[0].d.share < .02, e(B.out[0].d.share)); check('256 cells: books', Math.abs(B.out[0].water) < 1e-4 && Math.abs(B.out[0].sand) < 1e-4, e(B.out[0].water) + ' ' + e(B.out[0].sand));
// the opening's own dunes and rules, with rain from a finger half way
const dunes = { seed: 4, H: .8, relief: 0, tilt: .25, grit: 0, dune: .035, wind: .0003 }, soft = { creep: .8 }, pour = [[700, .4, .5, 2e-5], [700, .7, .3, 2e-5]];
const D = await run({ n: 256, land: dunes, rules: soft, pour, marks: [700, 1500] }); show(D); check('dunes, whole storm and a finger: sand agrees', D.out[1].d.share < .02, e(D.out[1].d.share)); check('dunes: the same rivers', D.out[1].rivers < .01, D.out[1].rivers); check('dunes: books', Math.abs(D.out[1].water) < 1e-4 && Math.abs(D.out[1].sand) < 1e-4, e(D.out[1].water) + ' ' + e(D.out[1].sand));
const G = await run({ n: 768, land: dunes, rules: soft, marks: [200] }); show(G); check('768 cells, 200 steps', G.out[0].d.share < .02 && G.out[0].h.share < .02, e(G.out[0].d.share) + ' ' + e(G.out[0].h.share));
const J = await run({ n: 256, land: dunes, rules: soft, pour, marks: [700, 800], breakIt: ['floor(t.at * f32(N - 2))', 'floor(t.at * f32(N - 9))'] }); show(J); check('noticed: a finger that rains beside its place', J.out[1].h.share > .02, e(J.out[1].h.share));
// faults planted: the same measures must notice
for (const [name, br] of [['friction a tenth out', ['p.fric * abs', '1.1 * p.fric * abs']], ['no slumping across corners', ['p.slipD * select', '0. * select']], ['drops a cell to the side', ['c = 1 + vec2i(min', 'c = 2 + vec2i(min']]]) { const F = await run({ n: 128, land: opening, marks: [100, 850], breakIt: br }); show(F); check('notices: ' + name, F.out[1].d.share >= .02 || F.out[0].h.share >= 1e-3, e(F.out[1].d.share)); }
await b.close(); console.log(`${ok} of ${n} passed (${EXPECT} expected)`); process.exitCode = ok === n && n === EXPECT ? 0 : 1;
