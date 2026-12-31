// node tests/x1991/chaosgame/dots91.test.mjs      Our 1991 Chaos Game against the real GAMEX.EXE, whole screens of 640 by 480.
// The real program has no pause, but it stands still while the zoom frame of its space bar is open. That frame is put on top of our picture before comparing.
// found.json: for each picture, how far the program ran before the key, whether the key fell between two steps, and how far it ran after it. Counted in steps,
// or in groups of 1,024 dots when the dots start on the frame, because keys are read once in 1,024 dots.
// Cannot see: speed, the arrow of the mouse and the 16 by 16 dots around it, the Logo flock, or the screens for changing rules.
import fs from 'fs'; import zlib from 'zlib'; import path from 'path';
import { Dots91, W, H, PALETTE, NAMES, PRESETS } from '../../../src/worlds/chaosgame/x1991/dots91.js';
import { FAULTS } from '../../../src/worlds/chaosgame/x1991/faults91.js';
const HERE = import.meta.dirname, CAPS = path.join(HERE, 'captures'), index = new Map(PALETTE.map((c, i) => [parseInt(c.slice(1), 16), i]));
let n = 0, bad = 0; const ok = (c, what) => { n++; if (!c) { bad++; console.log('FAIL', what); } };
const png = f => { const b = fs.readFileSync(f), raw = zlib.inflateSync(b.subarray(41, 41 + b.readUInt32BE(33))), p = new Uint8Array(W * H); if (b.readUInt32BE(16) !== W || b.readUInt32BE(20) !== H) throw Error(f);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const o = y * 1921 + 1 + x * 3; p[y * W + x] = index.get(raw[o] << 16 | raw[o + 1] << 8 | raw[o + 2]) ?? 255; } return p; };
const found = JSON.parse(fs.readFileSync(path.join(HERE, 'found.json'), 'utf8')), arrow = (x, y) => x > 358 && x < 375 && y > 238 && y < 255;
// The zoom frame, two dots wide: the outer line turns every colour round (15), the inner one its lower three bits (7).
const frame = new Uint8Array(W * H); { const ring = (l, t, r, b, v) => { for (let x = l; x <= r; x++) frame[t * W + x] = frame[b * W + x] = v; for (let y = t; y <= b; y++) frame[y * W + l] = frame[y * W + r] = v; }; ring(221, 120, 499, 357, 15); ring(222, 121, 498, 356, 7); }
// The original writes a file's name as it was typed, and the captures typed small letters. We write it as the list shows it, in capitals.
class Typed extends Dots91 { clear() { const t = this.title; if (this.loaded) this.title = this.loaded.toLowerCase() + '.IFS'; super.clear(); this.title = t; } }
function replay(name, Kind = Typed, notes = found[name]) {
  const g = new Kind(), rows = []; let key = null; const go = k => { for (; k > 0; k--) g.turn(g.flock ? 1024 : 1e9); };
  for (const l of fs.readFileSync(path.join(HERE, 'scenarios', name + '.txt'), 'utf8').split('\n')) {
    const [c, a] = l.split(' '); if (c === 'load') key = { file: NAMES.find(q => q.toLowerCase() === a.toLowerCase()) }; if (c === 'key' && a !== 'space' && a !== 'esc') key = { press: a.startsWith('shift+') ? a[6].toUpperCase() : a };
    if (c !== 'shot') continue;
    const q = notes[rows.length], p = png(path.join(CAPS, a + '.png')); go(q[0]);
    if (key) { if (key.press) g.key(key.press); else if (!g.loadFile(key.file)) throw Error(a + ': no such file'); if (q[1]) { g.limit = 0; g.iteration = 1; } go(q[2]); }
    let diff = 0, lit = 0; for (let i = 0; i < p.length; i++) if (!arrow(i % W, i / W | 0)) { if ((g.fb[i] ^ frame[i]) !== p[i]) diff++; if (p[i] && i % W > 80) lit++; } rows.push({ shot: a, diff, lit, real: g.real, colouring: g.colouring, title: g.title });
  }
  return rows;
}
const all = [...replay('game_a'), ...replay('game_b')]; ok(all.length === 24 && fs.readdirSync(CAPS).length === 24, `24 pictures: ${all.length}`); for (const q of all) ok(q.diff === 0, `${q.shot}: ${q.diff} dots differ`);
ok(Math.min(...all.map(q => q.lit)) > 3000, `no picture is empty: ${Math.min(...all.map(q => q.lit))}`); ok(all.some(q => q.real) && all.some(q => !q.real), 'both kinds of sum'); ok(new Set(all.map(q => q.colouring)).size === 9, 'all nine colourings');

// planted faults: each must be seen
const sees = (what, name, make) => ok(replay(name, make(Typed)).some(q => q.diff > 0), 'plant: ' + what);
{ const late = structuredClone(found.game_a); late[1][2]++; ok(replay('game_a', Typed, late)[1].diff > 0, 'plant: one step too many'); }
sees('dice without the number left over', 'game_a', K => class extends K { dice() { return super.dice(0); } });
sees('dice without the number left over, in the slower sums', 'game_b', K => class extends K { dice(dx) { return super.dice(this.real ? 0 : dx); } });
sees('dots are not rubbed out', 'game_a', K => class extends K { key(k) { if (k !== 't') super.key(k); } });
sees('a dot outside is skipped', 'game_b', K => class extends K { turn(m) { this.lastx = this.lasty = -9; return super.turn(m); } });
sees('Product remembers the last rule', 'game_a', K => class extends K { ink(m, i) { const c = super.ink(m, i); return this.colouring === 8 ? (c + 1) & 15 : c; } });
sees('the last file in small letters is another file', 'game_b', K => class extends K { loadFile(f) { return super.loadFile(f === 'Britain' ? 'Atilla' : f); } });
ok(FAULTS.length === 6 && PRESETS.length > 4, `counts ${FAULTS.length} ${PRESETS.length} ${NAMES.length}`);
ok(new Set(all.map(q => q.title)).size === 10, `four patterns and six files: ${new Set(all.map(q => q.title)).size}`);
const EXPECTED = 37; console.log(`${n} checks, ${bad} failed.`); if (n !== EXPECTED) console.log(`expected ${EXPECTED} checks, ran ${n}`); process.exit(bad || n !== EXPECTED ? 1 : 0);
