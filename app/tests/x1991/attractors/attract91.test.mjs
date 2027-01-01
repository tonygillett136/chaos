// node tests/x1991/attractors/attract91.test.mjs      Our 1991 Strange Attractors screen against the real ATTRACTX.EXE, driven by the same keys and stopped with its own space bar.
// Whole screens, 640 by 480, buttons and small pictures included. found.json holds the steps before each stop and the keys the real program missed (replay.mjs NAME searches for them).
// LZCENT and LOGMOIRE leave the picture empty after a while, so any large number of steps fits there; found.json has 5,000 and 20,000.
// Cannot see: speed, zoom and pan with the mouse. 3 of the 62 pictures show only the cursor, because the original leaves them empty: LZCENT, LOGMOIRE, and one of Hénon with too much chaoticity.
import fs from 'fs'; import path from 'path';
import { replay, readPng, Probe, CAPS, HERE } from './replay.mjs';
import { FILES } from '../../../src/worlds/attractors/x1991/files91.js';
import { FAULTS } from '../../../src/worlds/attractors/x1991/faults91.js';
let n = 0, bad = 0; const ok = (c, what) => { n++; if (!c) { bad++; console.log('FAIL', what); } };
const found = JSON.parse(fs.readFileSync(path.join(HERE, 'found.json'), 'utf8'));
let same = 0, large = 0, empty = 0, seen = 0;
for (const name in found) for (const q of replay(name, { found: found[name] }).rows) {
  ok(q.diff === 0, `${q.shot}: ${q.diff} dots differ`); seen++;
  const p = readPng(path.join(CAPS, q.shot + '.png')); let whole = 0, big = 0, lit = 0;      // the same again with nothing left out, for the numbers the page gives
  for (let i = 0; i < p.length; i++) { const at = i % 640 >= 80 && i < 460 * 640; if (p[i] !== q.fb[i]) { whole++; if (at) big++; } if (at && i % 640 > 80 && p[i]) lit++; }
  if (!whole) same++; else if (big) large++; if (lit < 33) empty++;
}
ok(seen === 62 && fs.readdirSync(CAPS).length === 62, `62 pictures, ${seen}`);
ok(same === 56, `56 pictures the same in every dot, nothing left out: ${same}`); ok(large === 3, `3 pictures that differ outside the small copies: ${large}`); ok(empty === 3, `3 nearly empty pictures: ${empty}`);

// planted faults: each must be seen in a picture that is exact without it
const sees = (what, name, change, from = 0) => { class P extends Probe {} change(P.prototype, Probe.prototype); ok(replay(name, { found: found[name], engine: () => new P() }).rows.some((q, i) => i >= from && q.diff > 0), 'plant: ' + what); };
const late = structuredClone(found.lorenz); late[2].steps[0]++; ok(replay('lorenz', { found: late }).rows[2].diff > 0, 'plant: one step too many');
const kept = structuredClone(found.lorenz); kept[3].lost = []; ok(replay('lorenz', { found: kept }).rows[3].diff > 0, 'plant: a key that the original missed is not missed');
sees('the trails are not erased', 'lorenz', (p, o) => { p.Bres = function (x, y, u, v, c) { if (c) o.Bres.call(this, x, y, u, v, c); }; });
sees('the points start at the cursor', 'henon', (p, o) => { p.fillflock = function () { o.fillflock.call(this); if (this.dimension === 2 && this.fancy) this.flock2.atom.forEach(a => { if (a) a[1] = -a[1]; }); }; });
sees('other random numbers for a point that is thrown back', 'henon', (p, o) => { p.dice = function () { this.dx ^= 1; return o.dice.call(this); }; });
sees('other random numbers for the Yorke setting', 'yorke', (p, o) => { p.dice = function () { this.dx ^= 1; return o.dice.call(this); }; });
sees('LOGZOOM draws all its 50 dots', 'files_a', p => { p.map = (o => function (s) { if (this.loaded === 'LOGZOOM') this.stdstart = 50; o.call(this, s); })(Probe.prototype.map); });
sees('LOGMOIRE opens with its hump on', 'files_d', (p, o) => { p.loadFile = function (f) { const r = o.loadFile.call(this, f); this.fancy = 1; return r; }; p.watch = o.watch; });
sees('the hump at another place', 'files_g', (p, o) => { p.image = function (r, y) { const s = this.humpshift; this.humpshift = s * 1.0001; y = o.image.call(this, r, y); this.humpshift = s; return y; }; });
sees('small pictures do not move up', 'henon', p => { p.slide = () => {}; });

// what the page says about the faults
{ const g = new Probe(); g.key('d'); g.key('d'); const f = g.flock2, back = new Set(), real = g.henon.bind(g); let i = 0; ok(f.atom.slice(0, f.n).every(a => g.convert(a)[1] < 0), 'Hénon points start above the screen');
  g.henon = s => { const r = real(s); if (g.c === 0) back.add(i % f.n); i++; return r; }; for (let k = 0; k < 6; k++) { i = 0; g.turn(); } ok(f.n === 64 && back.size === 64, `all 64 are thrown back within six steps: ${back.size}`); }
{ const g = new Probe(), lit = () => { let d = 0; for (let y = 0; y < 460; y++) for (let x = 81; x < 640; x++) if (g.fb[y * 640 + x]) d++; return d; }; g.loadFile('LZCENT'); let most = 0; for (let k = 0; k < 2600; k++) { g.turn(); most = Math.max(most, g.flock3.n); }
  ok(FILES.LZCENT.atoms.length === 7 && most === 2, `LZCENT: two of seven points: ${most}`); ok(lit() === 28, 'LZCENT: empty in the end'); g.loadFile('LOGMOIRE'); for (let k = 0; k < 5000; k++) g.turn(); ok(lit() === 28, 'LOGMOIRE: empty');
  g.loadFile('LOGZOOM'); most = 0; for (let k = 0; k < 5000; k++) { g.turn(); most = Math.max(most, g.stoplog - g.startlog); } ok(most === 20, `LOGZOOM: at most 20 dots a column: ${most}`); }
ok(Object.keys(FILES).length === 10 && FAULTS.length === 8, `counts ${Object.keys(FILES).length} ${FAULTS.length}`);
const EXPECTED = 83; console.log(`${n} checks, ${bad} failed.`); if (n !== EXPECTED) console.log(`expected ${EXPECTED} checks, ran ${n}`); process.exit(bad || n !== EXPECTED ? 1 : 0);
