// Replays a DOSBox scenario (the keys that drove the real ATTRACTX.EXE) on our engine and compares whole screens, buttons and small
// pictures included. The real program was stopped with its own space bar before each picture, so each picture is one exact step.
// How many steps ran before a stop depends on the emulated machine's speed; that one number is searched for, or given.
import fs from 'fs'; import zlib from 'zlib'; import path from 'path';
import { Attract91 } from '../../../src/worlds/attractors/x1991/attract91.js';
import { PALETTE } from '../../../src/worlds/attractors/x1991/files91.js';
export const HERE = import.meta.dirname, CAPS = path.join(HERE, 'captures');
const index = new Map(PALETTE.map((c, i) => [parseInt(c.slice(1), 16), i]));
export function readPng(f) {
  const b = fs.readFileSync(f); if (b.readUInt32BE(16) !== 640 || b.readUInt32BE(20) !== 480) throw Error(f + ' is not 640 by 480');
  const raw = zlib.inflateSync(b.subarray(41, 41 + b.readUInt32BE(33))), p = new Uint8Array(640 * 480);
  for (let y = 0; y < 480; y++) for (let x = 0; x < 640; x++) { const o = y * 1921 + 1 + x * 3; p[y * 640 + x] = index.get(raw[o] << 16 | raw[o + 1] << 8 | raw[o + 2]) ?? 255; }
  return p;
}
// Two powers, taken at every step of the logistic map when its hump is moved to one side, differ from the original in their last digit. In the restless part
// (from column 576 with the hump at 0.3) that gives other dots after a few steps. So LEFT_OUT says what is not compared in the pictures after the hump was moved:
// that part, and the small pictures, because one of them shows it. 1,278 ways of working out the powers were tried, and none gave the original's dots.
const SMALL = (x, y) => x < 80 && y > 206, LEFT_OUT = { logistic_02: (x, y) => x > 575 && y < 460 || SMALL(x, y) }; for (let i = 3; i < 17; i++) LEFT_OUT['logistic_' + String(i).padStart(2, '0')] = SMALL;
LEFT_OUT.logistic_13 = LEFT_OUT.logistic_16 = (x, y) => x >= 80 && y < 460 || SMALL(x, y);       // the hump stands at 0.6 and the line never settles: only the buttons and the line of text are compared
export const NONE = 254, seen = shot => { const p = readPng(path.join(CAPS, shot + '.png')), out = LEFT_OUT[shot]; if (out) for (let i = 0; i < p.length; i++) if (out(i % 640, i / 640 | 0)) p[i] = NONE; return p; };
export const diff = (a, b) => { let d = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i] && a[i] !== NONE) d++; return d; };
// Keeps the number of differing pixels up to date as it draws, so that a search can look at every step.
export class Probe extends Attract91 {
  watch(p) { this.p = p; this.d = p ? diff(p, this.fb) : 0; }
  set(i, c) { if (this.p && this.p[i] !== NONE) this.d += (this.fb[i] === this.p[i]) - (c === this.p[i]); this.fb[i] = c; }
  dot(x, y, c) { if (x > 80 && x < 640 && y >= 0 && y <= 459) this.set(y * 640 + x, c); }
  sdot(x, y, c) { if (x > 5 && x < 74 && y > 413 && y < 471) this.set(y * 640 + x, c); }
  put(x, y, c) { if (x >= 0 && x < 640 && y >= 0 && y < 480) this.set(y * 640 + x, c); }
  rect(...a) { super.rect(...a); if (this.p) this.watch(this.p); }
}
export function parse(name) {
  const ops = [];
  for (const l of fs.readFileSync(path.join(HERE, 'scenarios', name + '.txt'), 'utf8').split('\n').filter(s => s && s[0] !== '#')) {
    const [c, ...a] = l.split(/\s+/);
    if (c === 'key') for (const k of a) { const [n, m] = k.split('*'); for (let i = 0; i < (+m || 1); i++) ops.push(n === 'space' ? { key: ' ' } : n === 'shift+space' ? { key: ' ', shift: true } : { key: n.startsWith('shift+') ? n[6].toUpperCase() : n }); }
    else if (c === 'load' || c === 'shot') ops.push({ [c]: a[0] }); else if (c === 'wait') ops.push({ wait: +a[0] });
  }
  return ops;
}
// The real program sometimes misses a key while it stands still (its status line shows it, and so do its pictures). So a scenario is played one picture at a
// time, and where the picture cannot be reached with every key, the search tries it with one key missed, then two.
// The search takes the first number of steps that gives the picture. When the points go round a closed loop, later numbers give the same picture, and only the next
// picture shows which one is right: so yorke_14 has 87 steps, not 82. What was missed is written down in found.json.
const copy = (g, p) => { const t = Object.assign(Object.create(Object.getPrototypeOf(g)), structuredClone({ ...g, p: null })); t.watch(p); return t; };
const press = (g, o) => { if (o.load) return g.loadFile(o.load); g.key(o.key, o.shift); if (g.stopped) g.turn(); }, stops = (g, o) => o.key === ' ' && !o.shift && !g.stopped;
// before: the steps that ran before a key that was pressed while the program was running.
const play = (g, ops, steps, before = 0) => { let s = 0; for (const o of ops) { if (before && !g.stopped && !o.load && o.key !== ' ') { for (; before > 0; before--) g.turn(); } if (stops(g, o)) for (let k = steps[s++]; k > 0; k--) g.turn(); press(g, o); } return g; };
function find(from, ops, pic, most) {                                     // the steps before each stop that lead to this picture
  const g = copy(from, null), i = ops.findIndex(o => { if (stops(g, o)) return true; press(g, o); return false; }); if (i < 0) return { d: diff(pic, g.fb), steps: [] };
  const rest = ops.slice(i); let d = 1e9, n = 0;
  if (rest.length === 1) { const t = copy(g, null); t.stopped = 1; t.announce(); t.stopped = 0; t.watch(pic); for (let k = 0; k <= most; k++) { if (t.d < d) { d = t.d; n = k; if (!d) break; } t.turn(); } return { d, steps: [n] }; }
  if (rest.slice(1).some((o, j) => o.key === ' ' && o.shift)) return { d, steps: [] };      // two unknown numbers: not needed so far
  for (let k = 0; k <= Math.min(most, 1500); k++) { const q = diff(pic, play(copy(g, null), rest, [0]).fb); if (q < d) { d = q; n = k; if (!d) break; } g.turn(); } return { d, steps: [n] };
}
export function replay(name, { found = null, max = 60000, engine = () => new Probe(), log = null } = {}) {
  const parts = [[]]; for (const o of parse(name)) { if (o.shot) { parts.at(-1).shot = o.shot; parts.push([]); } else if (o.wait) parts.at(-1).wait = (parts.at(-1).wait || 0) + o.wait; else parts.at(-1).push(o); } parts.pop();
  let g = engine(); const rows = [], notes = [];
  for (const part of parts) {
    const pic = seen(part.shot); let note = found?.[rows.length];
    if (!note) { const keys = part.map((o, i) => o.load ? -1 : i).filter(i => i >= 0), ways = [[], ...keys.map(i => [i]), ...keys.flatMap(i => keys.filter(j => j > i).map(j => [i, j]))]; let best = 1e9;
      for (const lost of ways) { const r = find(g, part.filter((_, i) => !lost.includes(i)), pic, max); if (r.d < 1e9) r.d = diff(pic, play(copy(g, null), part.filter((_, i) => !lost.includes(i)), r.steps).fb); if (r.d < best) { best = r.d; note = { steps: r.steps, lost }; } if (!best) break; } log?.(part.shot, 'best', best, JSON.stringify(note)); }
    play(g, part.filter((_, i) => !note.lost.includes(i)), note.steps, note.before); notes.push(note); rows.push({ shot: part.shot, diff: diff(pic, g.fb), steps: g.steps, pic, fb: g.fb.slice() }); if (!found && rows.at(-1).diff > 2000) break;
  }
  return { rows, notes, g };
}
if (process.argv[1] === import.meta.filename) for (const n of process.argv[2].split(',')) {
  const r = replay(n, { max: +process.argv[3] || 60000, log: console.log }); console.log(n, JSON.stringify(r.notes), r.rows.map(q => q.shot + ':' + q.diff).join(' '));
}
