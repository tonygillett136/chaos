// node tests/x1991/toy/toy91.test.mjs [search]      Our 1991 Toy Universes picture against the real TOYX.EXE, driven by the same keys and stopped with its own space bar.
// The picture area only, 480 by 344: our screen leaves out the panel. Cannot see: speed, zoom, shapes.  "search" finds the numbers of steps that ran before each stop and writes found.json.
import fs from 'fs'; import zlib from 'zlib'; import path from 'path';
import { Toy91, W, H, PALETTES, RULES, FILES } from '../../../src/worlds/toy/x1991/toy91.js';
import { FAULTS } from '../../../src/worlds/toy/x1991/faults91.js';
const HERE = import.meta.dirname, CAPS = path.join(HERE, 'captures'), NOTE = path.join(HERE, 'found.json'), rgb = Object.fromEntries(Object.entries(PALETTES).map(([k, p]) => [k, p.map(c => parseInt(c.slice(1), 16))]));
let n = 0, bad = 0; const ok = (c, what) => { n++; if (!c) { bad++; console.log('FAIL', what); } };
const png = f => { const b = fs.readFileSync(path.join(CAPS, f + '.png')); if (b.readUInt32BE(16) !== 640 || b.readUInt32BE(20) !== 350) throw Error(f + ' is not 640 by 350'); const raw = zlib.inflateSync(b.subarray(41, 41 + b.readUInt32BE(33))), p = new Int32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const o = y * 1921 + 1 + (x + 160) * 3; p[y * W + x] = raw[o] << 16 | raw[o + 1] << 8 | raw[o + 2]; } return p; };
const diff = (g, p) => { const c = rgb[g.name]; let d = 0; for (let i = 0; i < p.length; i++) if (c[g.fb[i]] !== p[i]) d++; return d; };
const ops = fs.readFileSync(path.join(HERE, 'scenarios/toy.txt'), 'utf8').split('\n').filter(s => s && s[0] !== '#').flatMap(l => { const [c, ...a] = l.split(/\s+/);
  if (c === 'load' || c === 'shot') return [{ [c]: a[0] }]; if (c !== 'key') return []; return a.flatMap(k => { const [m, t] = k.split('*'); return Array(+t || 1).fill(m === 'space' ? { key: ' ' } : m === 'shift+space' ? { key: ' ', shift: true } : { key: m.startsWith('shift+') ? m[6].toUpperCase() : /^f\d$/.test(m) ? m.toUpperCase() : m }); }); });
function replay(found, make = () => new Toy91(), max = 4000) {
  const g = make(), rows = [], stops = [], past = [], again = () => { const t = make(); for (const f of past) f(t); return t; }, both = f => { past.push(f); f(g); };   // the past is played again for a copy, since the dice cannot be copied
  ops.forEach((o, i) => {
    if (o.load) both(t => { t.loadFile(o.load); if (t.stopped) t.draw(); }); if (o.shot) rows.push({ shot: o.shot, diff: diff(g, png(o.shot)), steps: g.steps });
    if (!o.key) return;
    if (o.key === ' ' && !o.shift && !g.stopped) {
      let k = found?.[stops.length]; if (k === undefined) { const next = ops.slice(i).findIndex(q => q.shot) + i, extra = ops.slice(i + 1, next).filter(q => q.key === ' ').length, p = png(ops[next].shot), t = again(); let best = 1e9; k = 0;
        for (let s = 0; s <= max; s++) { const d = diff(t, p); if (d < best) { best = d; k = s - extra; if (!d) break; } t.turn(); } console.log(ops[next].shot, 'best', best, 'after', k); }
      both(t => { for (let s = 0; s < k; s++) t.turn(); }); stops.push(k);
    }
    both(t => { t.key(o.key, o.shift); if (t.stopped) t.turn(); });
  });
  return { rows, stops };
}
if (process.argv[2] === 'search') { const r = replay(null); console.log(JSON.stringify(r.stops), r.rows.map(q => q.shot + ':' + q.diff).join(' ')); if (r.rows.every(q => !q.diff)) fs.writeFileSync(NOTE, JSON.stringify(r.stops) + '\n'); process.exit(0); }

const found = JSON.parse(fs.readFileSync(NOTE, 'utf8')), r = replay(found); ok(r.rows.length === 20, 'twenty pictures'); for (const q of r.rows) ok(q.diff === 0, `${q.shot}: ${q.diff} pixels differ`);
const sees = (what, make, stops = found) => ok(replay(stops, make).rows.some(q => q.diff > 0), 'plant: ' + what);
sees('one step too many', undefined, found.map((k, i) => i ? k : k + 1));
sees('the edge is always joined up', () => Object.assign(new Toy91(), { key(k, s) { if (k !== 'w') Toy91.prototype.key.call(this, k, s); } }));
sees('one key does nothing', () => Object.assign(new Toy91(), { key(k, s) { if (k !== 'd') Toy91.prototype.key.call(this, k, s); } }));
sees('Eat does not read past its table', () => { const g = new Toy91(); delete g.cells.after255; return g; });
sees('the dots just outside the picture stand still', () => { const g = new Toy91(), turn = g.turn; g.turn = function () { const { c, W, H, P } = this.cells, was = c.slice(), before = this.steps; turn.call(this); if (!this.cells.wrap && this.steps > before) { const d = this.cells.c; for (let y = 0; y < H + 2; y++) for (let x = 0; x < P; x++) if (!x || !y || x > W || y > H) d[y * P + x] = was[y * P + x]; } }; return g; });
sees('ten random cells are different', () => { const g = new Toy91(); g.cells.c.fill(15, 5000, 5010); g.draw(); return g; });
{ const a = new Toy91(), b = new Toy91(); ok(a.fb.every((v, i) => v === b.fb[i]), 'the first random screen is always the same'); }
ok(RULES.length === 4 && FILES.length === 7 && FAULTS.length === 5, 'counts');
const EXPECTED = 29; console.log(`${n} checks, ${bad} failed.`); if (n !== EXPECTED) console.log(`expected ${EXPECTED} checks, ran ${n}`); process.exit(bad || n !== EXPECTED ? 1 : 0);
