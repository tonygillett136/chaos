// Is every grain the colour of the ending its own swing has, by the model's 64-bit run? Read from the map itself, grain by grain.
// Where a nudge of a millionth of a unit already changes the 64-bit answer, 32 bits cannot be held to it: such grains are counted apart, and the count is printed.
// What this cannot see: grains off the laid circle; layouts not listed; other makes of graphics chip.
import { launch, open, checker } from './kit.mjs';
import { run, defaultRules, rulesKey } from '../../src/worlds/pendulum/model/physics.js';
import { centre, grainAt } from '../../src/engine/bed/grains.js';
import { endCode, leadSwing } from '../../src/worlds/pendulum/picture/swings.js';
import { toBed, toWorld, grainAt as nearest } from '../../src/engine/bed/bed.js';
const grainOnBed = (x, y, view) => { const g = nearest(x, y, null), c = centre(g.i, g.j, view); return { i: g.i, j: g.j, x: c[0], y: c[1] }; };
const N = 1824, browser = await launch(), p = await open(browser, 'app/tests/picture/demo.html?shot=1', { width: 640, height: 360, dpr: 1 }); await p.waitForFunction(() => window.R?.done || window.R?.error);
let seed = 77; const rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647, layouts = await p.evaluate(() => R.LAYOUTS), D = defaultRules();
const edge = (rules, a, b) => { const end = p => run({ x: p[0], y: p[1] }, rules).end, e = end(a); let k = 0; while (end(b) === e && k++ < 200) b = [b[0] + .013, b[1]]; for (let i = 0; i < 40; i++) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (end(m) === e) a = m; else b = m; } return { x: a[0], y: a[1] }; };
const CASES = [ // label, magnets, friction, view, how many grains, least agreement
  ['three', 'three', .2, null, 2500, .995], ['moved and unequal', 'moved', .2, null, 2500, .995], ['one repels', 'repel', .2, null, 2500, .995], ['four and a strong repeller', 'four and one', .2, null, 1500, .995], ['twelve', 'twelve', .2, null, 1500, .97], ['twelve, three repel', 'twelve mixed', .2, null, 1200, .98],
  ['weak: some rest at no magnet', 'weak', .2, null, 2000, .995], ['low friction: some still moving', 'three', .03, null, 700, .65],
  ['half the bed wide', 'moved', .2, { x: .8, y: -.4, w: 5 }, 1500, .995], ['view .4 wide', 'three', .2, { x: -1.6471503, y: .748984, w: .4 }, 1500, .995], ['view .01 wide', 'three', .2, { x: -1.6471503, y: .748984, w: .01 }, 1500, .995], ['view .0001 wide', 'moved', .12, { ...edge({ ...defaultRules(), magnets: layouts.moved, g: .12 }, [1.9, 1.31], [2.1, 1.31]), w: 1e-4 }, 1200, .995],
];
const { ok, end } = checker(CASES.length + 9); let kept = null, codes = new Set(); const seen = [];
for (const [label, name, g, view, many, least] of CASES) {
  const rules = { ...D, magnets: layouts[name], g }, v = view ?? { x: 0, y: 0, w: null }, L = []; while (L.length < many) { const i = Math.floor((rnd() - .5) * N), j = Math.floor((rnd() - .5) * N); if (Math.hypot(i, j) * .0055 < 4.4) L.push([i, j]); }
  const a = await p.evaluate(async ([rules, v, L]) => {
    R.setRules(rules); R.setView(v); await R.pic.settle(R.what(0)); const d = R.pic.debug(), D = d.device, read = async b => { const m = D.createBuffer({ size: b.size, usage: 9 }), e = D.createCommandEncoder(); e.copyBufferToBuffer(b, 0, m, 0, b.size); D.queue.submit([e.finish()]); await m.mapAsync(1); const u = new Uint32Array(m.getMappedRange()).slice(); m.destroy(); return u; };
    const f = await read(d.sheets[0].buffers.fine), s = await read(d.sheets[0].shownBuffer); let blank = 0; f.forEach((x, n) => { const i = n % 1824 - 912, j = Math.floor(n / 1824) - 912; if (!(x & 15) && i * i + j * j < 919 * 919) blank++; }); return { ends: L.map(([i, j]) => [f[(j + 912) * 1824 + i + 912] & 15, s[(j + 912) * 1824 + i + 912] & 15]), exact: R.pic.exact, blank };
  }, [rules, v, L]);
  const shaky = ([x, y], e) => [[1e-6, 0], [0, 1e-6], [-1e-6, 1e-6], [2e-6, 1e-6]].some(([a, b]) => endCode(run({ x: x + a, y: y + b }, rules).end) !== e);
  const truth = L.map(([i, j]) => { const c = centre(i, j, v); return endCode(run({ x: c[0], y: c[1] }, rules).end); }), same = a.ends.filter((e, k) => e[0] === truth[k] && e[1] === truth[k]).length / many; truth.forEach(t => codes.add(t)); seen.push(new Set(truth));
  const plain = a.ends.filter((e, k) => e[0] !== truth[k] && !(!view && shaky(centre(...L[k], v), truth[k]))).length;
  ok(`${label}: at least ${(100 * least).toFixed(1)}% of ${many}, and at most .5% wrong where a nudge changes nothing`, same >= least && plain <= .005 * many && a.exact && a.blank === 0, `${(100 * same).toFixed(2)}%, ${plain} plainly wrong, endings met: ${[...new Set(truth)].sort((x, y) => x - y).join(' ')}`); if (name === 'moved' && !view) kept = { L, truth, a };
}
// planted faults
const wrong = kept.a.ends.filter((e, k) => e[0] === kept.truth[(k + 1) % kept.L.length]).length / kept.L.length; ok('planted: comparing each grain with another grain fails', wrong < .9, (100 * wrong).toFixed(1) + '%');
{ const r = { ...D, magnets: layouts.three }, w = kept.L.filter(([i, j], k) => { const c = centre(i, j, null); return endCode(run({ x: c[0], y: c[1] }, r).end) === kept.a.ends[k][0]; }).length / kept.L.length; ok('planted: the unmoved magnets do not explain the moved map', w < .9, (100 * w).toFixed(1) + '%'); }
{ const r = { ...D, magnets: layouts.moved }, w = kept.L.filter(([i, j], k) => endCode(run({ x: (i + .5) * .0055 + .0055, y: (j + .5) * .0055 }, r).end) === kept.a.ends[k][0]).length / kept.L.length; ok('planted: starting one grain to the side fails', w < .995, (100 * w).toFixed(1) + '%'); }
ok('the cases met "no magnet", "still moving", and an ending 0', codes.has(13) && codes.has(14) && codes.has(1), [...codes].sort((a, b) => a - b).join(' ')); ok('no zoomed case is all one colour', seen.slice(8).every(s => s.size > 1), seen.slice(8).map(s => s.size).join(' '));
// the lattice, as the picture uses it, against the model's
{ let bad = 0, off = 0; for (const v of [null, { x: .8, y: -.4, w: 5 }, { x: -1.6471503, y: .748984, w: .01 }]) for (let k = 0; k < 3000; k++) { const x = (rnd() - .5) * 8, y = (rnd() - .5) * 8, w = toWorld(x, y, v), a = grainOnBed(x, y, v), b = grainAt(...w, v); if (a.i !== b.i || a.j !== b.j) bad++; const c = centre(a.i, a.j, v); if (c[0] !== a.x || c[1] !== a.y) off++; } ok('9,000 places: same grain, same centre to the last bit', bad <= 1 && off === 0, `${bad} ${off}`); }
{ const c = toBed(...centre(5, 7, null), null), g = grainOnBed(c[0] + .0055, c[1], null); ok('planted: a place one grain over is another grain', g.i !== 5); }
{ const r = { ...D, magnets: layouts.moved }, t = leadSwing(r, .7, -1.1, 3000), e = run({ x: .7, y: -1.1 }, r); ok('the lead swing ends where the model says', (() => { const x = t[12 * 2999 + 8], y = t[12 * 2999 + 9]; let n = null, d = 9; for (const m of r.magnets) { const q = Math.hypot(m.x - x, m.y - y); if (q < d) { d = q; n = m.id; } } return n === e.end && d < .2; })()); }
ok('no GPU errors', (await p.evaluate(() => R.pic.stats.errors.length)) === 0); await browser.close(); end();
