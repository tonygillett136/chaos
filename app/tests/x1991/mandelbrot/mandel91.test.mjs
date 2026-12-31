// node tests/x1991/mandelbrot/mandel91.test.mjs      Our 1991 Mandelbrot screen against pictures of the real MANDELX.EXE, whole screens of 640 by 480, every dot.
// Cannot see: speed, sound, a 286 (it counted in 16 bits), or a view between the pictures. The clicks in two captures were read off the program's own line of settings.
import fs from 'fs'; import zlib from 'zlib'; import path from 'path'; import { fileURLToPath } from 'url';
import { Mandel91, W, H, PRESETS, FILES, PALETTE } from '../../../src/worlds/mandelbrot/x1991/mandel91.js';
import { ready, countAt, WIDE, HIGH } from '../../../src/worlds/mandelbrot/x1991/count91.js';
import { band } from '../../../src/worlds/mandelbrot/model/rules91.js';
import { FAULTS } from '../../../src/worlds/mandelbrot/x1991/faults91.js';
const HERE = path.dirname(fileURLToPath(import.meta.url)), OLD = process.env.OLD91 || path.join(HERE, '../../../../reference/captures/mandelx');
let n = 0, bad = 0; const ok = (c, what) => { n++; if (!c) { bad++; console.log('FAIL', what); } }, EXPECTED = 84;
const index = new Map(PALETTE.map((c, i) => [parseInt(c.slice(1), 16), i]));
const readPng = f => { const b = fs.readFileSync(f); if (b.readUInt32BE(16) !== W || b.readUInt32BE(20) !== H) throw Error(f + ' is not 640 by 480'); const raw = zlib.inflateSync(b.subarray(41, 41 + b.readUInt32BE(33))), p = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const o = y * 1921 + 1 + x * 3; p[y * W + x] = index.get(raw[o] << 16 | raw[o + 1] << 8 | raw[o + 2]) ?? 255; } return p; };
const cap = f => readPng(path.join(OLD, f + '.png')), run = g => { let k = 0; while (!g.done && k++ < 3e5) g.turn(); return g; };
const zones = (g, o) => { const r = { panel: 0, small: 0, picture: 0, line: 0 }; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (g.fb[y * W + x] !== o[y * W + x]) r[y > 458 ? 'line' : x > 87 ? 'picture' : y >= 215 ? 'small' : 'panel']++; return r; };
const total = r => r.panel + r.small + r.picture + r.line, whole = (g, f) => { const r = zones(g, cap(f)); ok(total(r) === 0, `${f}: ${JSON.stringify(r)}`); return r; };

// 1. A visit, key by key, as the captures were made.
let g = run(new Mandel91()); whole(g, 'default'); g.key('i'); g.key('i'); whole(g, 'default_params');
g.key('n'); run(g); whole(g, 'mandelbrot_fill_2nd'); g.key('n'); run(g); whole(g, 'mandelbrot_fill_3rd'); g.key('n'); run(g); g.key('j'); run(g); whole(g, 'julia_default'); g.key('e'); run(g); whole(g, 'cubic_mandelbrot_default');
g = run(new Mandel91()); g.key('x'); g.key('i'); g.key('i'); g.click(257, 165); run(g); whole(g, 'mouse_julia_from_click');
g.key('m'); run(g); g.key('x'); g.click(241, 235); run(g); whole(g, 'mouse_zoom1'); g.click(333, 235); run(g); whole(g, 'mouse_zoom2');

// 2. The 21 built-in pictures and the files, picture and line of words. The small pictures depend on how long the capture waited before.
const shown = (g, f) => { const r = zones(g, cap(f)); ok(r.picture === 0, `${f}: ${r.picture} dots of the picture differ`); ok(r.line === 0, `${f}: the line of words, ${r.line}`); return r; };
fs.readdirSync(OLD).filter(f => /^preset_\d/.test(f)).sort().forEach(f => { const q = new Mandel91(); q.go(+f.slice(7, 9)); shown(run(q), f.slice(0, -4)); });
for (const f of ['CJDRAGS', 'CJKITE', 'LUTEFISK', 'RLAND']) { const q = new Mandel91(); q.loadFile(f); ok(zones(run(q), cap('file_' + f)).picture === 0, 'file ' + f); }
{ const q = new Mandel91(); q.loadFile('MROSE'); run(q); ok(q.rounded, 'MROSE is rounded the first time'); ok(zones(q, cap('file_MROSE_plain')).picture === 0, 'MROSE, first time'); q.loadFile('MROSE'); run(q); ok(!q.rounded && zones(q, cap('file_MROSE_float')).picture === 0, 'MROSE, second time'); }

// One visit to the real program: the narrow file first, the same one again, another one after it. Only the first is rounded. Whole screens, small pictures included.
{ const mine = f => readPng(path.join(HERE, 'captures', f + '.png')), q = new Mandel91(); for (const [i, f, r] of [[0, 'MCHARYBD', true], [1, 'MCHARYBD', false], [2, 'MROSE', false]]) { q.loadFile(f); run(q); ok(q.rounded === r && total(zones(q, mine('narrow_0' + i))) === 0, `${f}, view ${i + 1} of the visit`); } }

// 3. Pictures caught while they were drawn: the same dots at some moment, all of them, with the cursor or without it.
const during = (set, start) => {
  const files = fs.readdirSync(OLD).filter(f => set.test(f)).sort(), caps = files.map(f => cap(f.slice(0, -4))), g = start(), hid = caps.map(() => 0), best = caps.map(() => 1e9), at = [];
  const mine = (o, x, y) => o[y * W + x + 88], left = caps.map(o => { let d = 0; for (let j = 0; j < HIGH; j++) for (let i = 0; i < WIDE; i++) if (!g.shape(i + 88, j) && g.pic[j * WIDE + i] !== mine(o, i, j)) d++; return d; });
  const dot = g.dot; g.dot = function (i, j) { const k = j * W + i + 88, a = this.fb[k]; dot.call(this, i, j); const b = this.fb[k]; if (a !== b && !this.shape(i + 88, j)) caps.forEach((o, c) => { left[c] += (a === o[k]) - (b === o[k]); }); };
  while (!g.done) { g.one(); left.forEach((d, c) => { if (d < best[c]) { best[c] = d; at[c] = g.steps; } }); } return { files, best, at };
};
{ const a = during(/^tl_opening_0(0[1-8])_/, () => new Mandel91()); ok(a.files.length === 8 && a.best.every(b => b === 0), 'the opening picture while it was drawn: ' + a.best); ok(a.at.every((t, i) => !i || t > a.at[i - 1]), 'in order'); console.log('caught after', a.at.join(' '), 'dots'); }
{ const a = during(/^tl_heart_0(0[1-9]|1[0-3])_/, () => { const q = new Mandel91(); q.go(4); return q; }); ok(a.files.length === 13 && a.best.every(b => b === 0), 'HEART while it was drawn: ' + a.best); }

// 4. Two captures were taken before the picture was finished. Only dots still black may differ.
{ const q = run(Object.assign(new Mandel91())); q.loadFile('MSUN'); run(q); const o = cap('file_MSUN'); let odd = 0, black = 0; for (let j = 0; j < HIGH; j++) for (let i = 0; i < WIDE; i++) { const k = j * W + i + 88; if (o[k] !== q.fb[k]) { if (o[k]) odd++; else black++; } } ok(odd === 0 && black > 0, `MSUN: ${black} dots not drawn yet, ${odd} others`); }

// 5. Planted faults. Each must be seen by the pictures above.
const off = (V, f, change) => { const o = cap(f); let d = 0; for (let j = 0; j < HIGH; j += 3) for (let i = 0; i < WIDE; i += 3) if (Math.abs(i - 275) > 9 || Math.abs(j - 229) > 9) if (band(change(V, i, j)) !== o[j * W + i + 88]) d++; return d; };
const at = k => { const q = new Mandel91(); q.go(k); return q.V; }, plain = { ...at(14) };
ok(off(plain, 'preset_14_ant22', countAt) === 0, 'control: ANT 22 as it is');
ok(off(ready({ ...plain.R, x0: plain.R.x0 + 2 ** -27 }), 'preset_14_ant22', countAt) > 0, 'plant: ANT 22 moved by two of the smallest steps');
ok(off({ ...plain, real: true, dx: (plain.R.x1 - plain.R.x0) / WIDE, dy: (plain.R.y1 - plain.R.y0) / HIGH }, 'preset_14_ant22', countAt) > 1000, 'plant: ANT 22 in modern numbers');
{ const V = at(8); ok(off({ ...V, real: true, dx: (V.R.x1 - V.R.x0) / WIDE, dy: (V.R.y1 - V.R.y0) / HIGH }, 'preset_08_spiral', countAt) > 100, 'plant: SPIRAL in modern numbers'); }
{ const V = at(4); ok(off(V, 'preset_04_heart', (v, i, j) => countAt({ ...v, a: -v.a }, i, j)) > 100, 'plant: one hidden number with the wrong sign'); ok(off(V, 'preset_04_heart', (v, i, j) => countAt(v, i, j) + 1) > 1000, 'plant: every count one too high'); }
{ const q = new Mandel91(); q.key('x'); q.key('i'); q.key('i'); q.click(258, 165); run(q); ok(zones(q, cap('mouse_julia_from_click')).picture > 0, 'plant: a click one dot to the side'); }
{ class B extends Mandel91 { save() { const keep = this.pic; this.pic = this.pic.map((c, k) => keep[k + 1] ?? 0); super.save(); this.pic = keep; } } const q = run(new B()); q.key('n'); run(q); q.key('n'); run(q); q.key('i'); q.key('i'); ok(zones(q, cap('mandelbrot_fill_3rd')).small > 0, 'plant: small pictures taken one dot to the side'); }

// 6. Every fault that can be at work is named at the right moment, and not on the opening picture.
const near = (id, g) => FAULTS.find(f => f.id === id).near(g);
{ const q = new Mandel91(); ok(FAULTS.every(f => !f.near?.(q)), 'no fault is named on the opening picture'); q.loadFile('MROSE'); ok(near('round', q), 'rounding is named'); q.fill = 'bullseyes'; q.use(); ok(near('speckle', q), 'speckles are named'); q.key('Alt+C'); ok(near('wrong', q), 'the wrong sum is named'); q.go(18); ok(!near('coarse', q), 'SEAHORSE VALLEY is not called coarse'); q.go(14); ok(near('coarse', q), 'ANT 22 is'); q.key('r'); ok(near('rudy', q), 'the two equal slices are named'); }
{ const pic = s => { const q = new Mandel91(); q.key('r'); q.setSlice(s); return run(q).pic.join(''); }, a = pic('UV'); ok(a === pic('AB'), 'Rudy: UV and AB are one picture'); ok(pic('AU') === pic('AV') && a !== pic('AU'), 'Rudy: the others are a second one'); }
{ const q = new Mandel91(); q.go(0); q.setType('mandelbrot'); ok(q.width === 4, 'a Julia set from the list becomes the starting view'); }
ok(PALETTE.length === 16 && PRESETS.length === 21 && FILES.length === 51, 'counts');
console.log(`${n} checks, ${bad} failed.`); if (n !== EXPECTED) console.log(`expected ${EXPECTED} checks, ran ${n}`);
process.exit(bad || n !== EXPECTED ? 1 : 0);
