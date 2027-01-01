// node tests/x1991/forgeries/forge91.test.mjs      Our 1991 Forgeries screen against pictures of the real FORGEX.EXE, dot for dot.
// Cannot see: speed, animation, or a 1991 computer's own chip, which kept more figures than ours. A few last-figure differences are listed in ALLOWED and may not grow.
import fs from 'fs'; import zlib from 'zlib'; import path from 'path';
import { Forge91, PALETTE, FULL, VIEWS, W, H, LEFT, BOXES } from '../../../src/worlds/forgeries/x1991/forge91s.js';
import { FAULTS } from '../../../src/worlds/forgeries/x1991/faults91.js';
const OLD = process.env.OLD91 || path.join(import.meta.dirname, '../../../../reference/captures/forgex');
let n = 0, bad = 0; const ok = (c, what) => { n++; if (!c) { bad++; console.log('FAIL', what); } };
// width, height and colours of a plain RGB picture, as the emulator's tool writes them
const png = f => { const b = fs.readFileSync(/^forge_/.test(f) ? path.join(import.meta.dirname, 'captures', f + '.png') : path.join(OLD, f + '.png')), w = b.readUInt32BE(16), h = b.readUInt32BE(20), raw = zlib.inflateSync(b.subarray(41, 41 + b.readUInt32BE(33))), p = new Int32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = y * (w * 3 + 1) + 1 + x * 3; p[y * w + x] = raw[o] << 16 | raw[o + 1] << 8 | raw[o + 2]; } return { w, h, p }; };
const rgb = p => p.map(c => parseInt(c.slice(1), 16)), P16 = rgb(PALETTE), size = png('default'); ok(size.w === 640 && size.h === 480, 'the captures are 640 by 480');
const compare = (g, f) => { const o = png(f), area = (a, b, c, d) => { let k = 0; for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) if (o.p[y * 640 + x] !== P16[g.small[y * W + x - LEFT]]) k++; return k; }; return Object.fromEntries(AREAS.map(([name, r]) => [name, area(...r)])); };
const AREAS = [['graph', [279, 0, 639, 119]], ...VIEWS.map((v, i) => [v, BOXES[i]])];
// Pixels that may differ, by picture. Everything not listed here must be the same in every pixel.
const ALLOWED = { default: { planet: 1, mountain: 9 }, file_CLOUD: { graph: 2 }, file_HAWAII: { clouds: 2 }, file_NOISE: { graph: 2 }, file_SYLVIA: { graph: 2 }, file_TERRA: { clouds: 1 },
  forge_00: { mountain: 9 }, forge_01: { mountain: 9 },      // the box still shows the opening mountains
  forge_03: { graph: 14 } }, WIDE = { planet: 5 };
const same = (r, f) => { for (const [k, d] of Object.entries(r)) ok(d <= (ALLOWED[f]?.[k] ?? 0), `${f}, ${k}: ${d} pixels differ`); }, sum = r => Object.values(r).reduce((a, b) => a + b, 0);

// 1. The opening screen, and its four pictures over the whole screen in 256 colours
const g = new Forge91(); same(compare(g, 'default'), 'default');
const full = v => { const o = png('render256_' + v), c = rgb(FULL[v]); ok(o.p.length === 64000, v + ': 320 by 200'); let k = 0; for (let i = 0; i < 64000; i++) if (o.p[i] !== c[g.full[i]]) k++; return k; };
for (const v of VIEWS) { g.render(v); g.finish(); const d = full(v); ok(d <= (WIDE[v] ?? 0), `${v}, whole screen: ${d} pixels differ`); g.back(); }

// 2. Six of the shipped files, all four boxes drawn again
const file = (F, f) => { const q = new F(false); q.loadFile(f[0] + f.slice(1).toLowerCase()); for (const [b, k] of [['box1', 'F6'], ['box2', 'F4'], ['box3', 'F5'], ['box4', 'F7']]) { q.key(b); q.key(k); q.finish(); } return q; };
for (const f of ['CIRRUS', 'CLOUD', 'HAWAII', 'NOISE', 'SYLVIA', 'TERRA']) same(compare(file(Forge91, f), 'file_' + f), 'file_' + f);

// 3. Pictures taken with other keys, when they are there
const { replay } = await import('./replay.mjs');
const wide = (q, f) => { const o = png(f), c = rgb(FULL[q.drawing]); let k = 0; for (let i = 0; i < 64000; i++) if (o.p[i] !== c[q.full[i]]) k++; return k; };
for (const { shot, r } of replay(() => new Forge91(), compare, wide)) same(r, shot);

// 4. Planted faults: each must be seen in the picture named
const planted = (F, f, what) => ok(sum(compare(file(F, f), 'file_' + f)) > 20, 'plant: ' + what);
planted(class extends Forge91 { loadFile(f) { super.loadFile(f); this.power += 0.001; } }, 'HAWAII', 'the Power Factor a thousandth too large');
planted(class extends Forge91 { loadFile(f) { super.loadFile(f); this.hour += 0.01; } }, 'HAWAII', 'the sun moved a little');
planted(class extends Forge91 { loadFile(f) { super.loadFile(f); this.seed += 1; } }, 'CIRRUS', 'another random number');
ok(sum(compare(new Forge91(), 'file_HAWAII')) > 1000, 'control: another land is not the same');
{ const q = new Forge91(false); ok(sum(compare(q, 'default')) > 20, 'the stored first planet differs from a fresh one, or the boxes are empty'); }
ok(FAULTS.length === 8 && FAULTS.every(f => f.name && f.text), 'eight faults');
const EXPECTED = 70; console.log(`${n} checks, ${bad} failed.`); if (n !== EXPECTED) console.log(`expected ${EXPECTED} checks, ran ${n}`);
process.exit(bad || n !== EXPECTED ? 1 : 0);
