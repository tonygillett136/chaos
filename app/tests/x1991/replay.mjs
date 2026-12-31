// Replays a DOSBox scenario (the key list that drove the real MAGNETX.EXE) on our engine and compares whole screens.
// The real program was stopped with its own space bar before every picture, so each picture is one exact step. How many
// steps ran before each stop depends on the emulated machine's speed; that one number is searched for, or given.
import fs from 'fs'; import zlib from 'zlib'; import path from 'path';
import { Magnets91 } from '../../src/worlds/pendulum/x1991/magnets91.js';
import { PALETTE } from '../../src/worlds/pendulum/x1991/data91.js';
export const HERE = import.meta.dirname, CAPS = path.join(HERE, 'captures');
const index = new Map(PALETTE.map((c, i) => [parseInt(c.slice(1), 16), i]));
export function readPng(f) {                          // the plain RGB PNGs that tools/original/chaos.mjs writes
  const b = fs.readFileSync(f), w = b.readUInt32BE(16), h = b.readUInt32BE(20), raw = zlib.inflateSync(b.subarray(41, 41 + b.readUInt32BE(33)));
  if (w !== 640 || h !== 480) throw Error(f + ' is not 640 by 480');
  const p = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = y * (w * 3 + 1) + 1 + x * 3, v = index.get(raw[o] << 16 | raw[o + 1] << 8 | raw[o + 2]); p[y * w + x] = v === undefined ? 255 : v; }
  return p;
}
export const diff = (a, b) => { let d = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++; return d; };
const same = (a, b) => Buffer.compare(a, b) === 0;
const NAMES = { enter: 'Enter', space: ' ', 'shift+space': 'Shift+Space', f3: 'F3', comma: ',', period: '.', minus: '-', '+': '+', ins: 'Insert', del: 'Delete',
  up: 'Up', down: 'Down', left: 'Left', right: 'Right', 'alt+r': 'Alt+R' };
export function parse(file) {
  const ops = [];
  for (const l of fs.readFileSync(file, 'utf8').split('\n').map(s => s.replace(/(^|\s)#.*$/, '').trim()).filter(Boolean)) {
    const [c, ...a] = l.split(/\s+/);
    if (c === 'key') for (const k of a) { const [n, m] = k.split('*'); const key = NAMES[n] || (n.startsWith('shift+') ? n[6].toUpperCase() : n); for (let i = 0; i < (+m || 1); i++) ops.push({ key }); }
    else if (c === 'load') ops.push({ load: a[0] }); else if (c === 'shot') ops.push({ shot: a[0] }); else if (c === 'wait') ops.push({ wait: +a[0] });
  }
  return ops;
}
const settle = g => { for (let i = 0; i < 3; i++) g.loop(); };
const running = g => !g.stopped && (g.rollflag || g.clubflag !== 1);
const waiting = g => !g.stopped && g.clubflag === 0 && !g.swingflag;
const turns = (g, n) => { for (let i = 0; i < n; i++) g.loop(); };
const clone = g => Object.assign(Object.create(Object.getPrototypeOf(g)), structuredClone({ ...g }));
// found: turns of the loop before each stop, in order, or null to search up to max. A bob at a turning point can stand
// still for some steps, so several stops can fit one picture: the search tries each until every later picture fits too.
export function replay(name, { seed = 0, found = null, max = 60000, dir = CAPS, make = o => new Magnets91(o), log = null } = {}) {
  const ops = parse(path.join(HERE, 'scenarios', name + '.txt')), pics = {}, g0 = make({ seed });
  for (const o of ops) if (o.shot) pics[o.shot] = readPng(path.join(dir, o.shot + '.png'));
  settle(g0);
  let deepest = [];
  const go = (g, i, rows, stops) => {
    if (rows.length > deepest.length) deepest = rows;
    for (; i < ops.length; i++) {
      const o = ops[i];
      if (o.load) { g.loadFile(o.load); settle(g); }
      if (o.shot) {
        const d = diff(pics[o.shot], g.fb); rows = [...rows, { shot: o.shot, diff: d, steps: g.steps }];
        if (rows.length > deepest.length) deepest = rows;
        if (d && !found) return null;
      }
      if (!o.key) continue;
      if (o.key === ' ' && running(g) && !waiting(g)) {      // a stop: after how many turns?
        if (found) turns(g, found[stops.length]);
        else {
          const s = ops.findIndex((q, j) => j > i && q.shot), p = pics[ops[s].shot], direct = ops.slice(i + 1, s).every(q => !q.key);
          let hit = 0;
          for (let n = 0; n <= max; n++) {
            g.stopped = true; g.SetStopSign(); const ok = !direct || same(p, g.fb); g.stopped = false; g.SetStopSign();
            if (ok) {
              if (log && !hit) log(name, ops[s].shot, 'fits after', n);
              hit++; const c = clone(g); c.key(' '); c.loop();
              const r = go(c, i + 1, rows, [...stops, n]); if (r) return r;
            } else if (hit > 40) return null;
            const st = g.steps; g.loop(); if (g.steps === st) break;
          }
          if (log && !hit) log(name, ops[s].shot, 'NO FIT');
          return null;
        }
        stops = [...stops, 0];
      }
      g.key(o.key); g.loop();
      if (o.key !== ' ' && !running(g)) settle(g);
    }
    return { rows, stops: found || stops, g };
  };
  return go(g0, 0, [], []) || { rows: deepest, stops: null, g: null };
}
if (process.argv[1] === import.meta.filename) for (const n of process.argv[3]?.split(',') || []) {
  const r = replay(n, { seed: +process.argv[2], max: +process.argv[4] || 40000, log: console.log }); console.log(n, JSON.stringify(r.stops), r.rows.map(q => q.shot + ':' + q.diff + '@' + q.steps).join(' '));
}
