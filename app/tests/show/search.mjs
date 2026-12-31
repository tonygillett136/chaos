// Finds demo mode's starts and writes src/worlds/pendulum/show/starts.js. Run by hand: node tests/show/search.mjs [seconds per layout]
// A pair is two neighbouring grains. What is asked of it is written in `keep` below, and how many were tried is stored with it.
import fs from 'fs';
import { world, project } from './stand.mjs';
import { LOW, lean } from '../../src/worlds/pendulum/show/show.js';
import { LAYOUTS } from '../../src/worlds/pendulum/show/scenes.js';
import { centre, grainAt, GR } from '../../../prototypes/look3/model.mjs';

const PACE = 1.55, SECS = +process.argv[2] || 25, out = {};
let seed = 20261230; const rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647;
export const track = (w, x, y, max = 60) => { let s = [x, y, 0, 0], end = null, t = 0; const p = [s]; for (let i = 1; i <= max / 0.02; i++) { s = w.step(s); p.push(s); if (end === null) { end = w.caught(s); t = i * 0.02; } else if (i * 0.02 > t + 3) break; } return { p, end, t }; };
const apart = (a, b, d) => { for (let i = 0; i < Math.min(a.p.length, b.p.length); i++) if (Math.hypot(a.p[i][0] - b.p[i][0], a.p[i][1] - b.p[i][1]) > d) return i * 0.02; return Infinity; };
const firm = (w, g, end) => { for (let i = 0; i < 6; i++) { const a = i * 1.047; if (w.run(g.x + 1e-7 * Math.cos(a), g.y + 1e-7 * Math.sin(a)).end !== end) return false; } return w.run(g.x, g.y, 60, 0.01).end === end; };
const share = (w, g, end, r, n) => { let k = 0; for (let i = 0; i < n; i++) { const a = i * 2.39996, q = r * Math.sqrt((i + 0.5) / n); if (w.run(g.x + q * Math.cos(a), g.y + q * Math.sin(a)).end === end) k++; } return k / n; };

for (const L of LAYOUTS) {
  const w = world(L.rules), long = L.name == 'slippery', lim = long ? 15 : 9.5, T0 = Date.now(); let tried = 0, differ = 0; const good = [];
  const seenFrom = (at, x, y) => [-at, at].every(d => { const c = lean(LOW, d), q = project({ eye: c, tx: c[3], tz: c[4], lens: c[5] }, x, y, 0.33 + (x * x + y * y) / 14); return Math.abs(q[0]) < 0.9 && q[1] < 0.85 && q[1] > -0.8; });
  const hill = id => L.rules.magnets.find(m => m.id === id);
  while (Date.now() - T0 < SECS * 1000) {
    const x = rnd() * 3.2 - 1.6, y = rnd() * 2 - 0.35; if (L.rules.magnets.some(m => Math.hypot(m.x - x, m.y - y) < 0.4)) continue;
    if (!seenFrom(L.at, x, y)) continue;
    const g = grainAt(x, y), [i2, j2] = rnd() < 0.5 ? [g.i + 1, g.j] : [g.i, g.j + 1], c = centre(i2, j2), h = { i: i2, j: j2, x: c[0], y: c[1] };
    tried++; const ea = w.run(g.x, g.y), eb = w.run(h.x, h.y); if (ea.end === eb.end) continue; differ++;
    for (const [a, b] of [[g, h], [h, g]]) {
      const A = track(w, a.x, a.y), B = track(w, b.x, b.y), ta = A.t / PACE, tb = B.t / PACE, part = apart(A, B, 0.17) / PACE;
      if (typeof A.end != 'number' || typeof B.end != 'number' || ta < 3.2 || ta > lim || tb > lim + 2 || part < 2.4) continue;
      const m = hill(A.end); if (B.p.some(u => Math.hypot(u[0] - m.x, u[1] - m.y) < 0.29)) continue; // brass must not run through the resting steel
      const own = share(w, a, A.end, 0.045, 40); if (own < 0.5 || !firm(w, a, A.end) || !firm(w, b, B.end)) continue; // the first patch shows its own colour; the ending survives a nudge of 1e-7 and half the step
      good.push({ steel: { x: a.x, y: a.y, end: A.end, t: +A.t.toFixed(2) }, brass: { x: b.x, y: b.y, end: B.end, t: +B.t.toFixed(2) }, part: +part.toFixed(2), own });
    }
  }
  good.sort((a, b) => b.part + b.own - a.part - a.own);
  const pairs = []; for (const p of good) if (pairs.length < 3 && pairs.every(q => Math.hypot(q.steel.x - p.steel.x, q.steel.y - p.steel.y) > 0.4)) { delete p.own; pairs.push(p); }
  for (const p of pairs) { p.more = []; const seen = new Set();
    for (let n = 0; n < 12000 && p.more.length < 3; n++) { const a = rnd() * 6.283, r = 1 + rnd() * 0.9, g = grainAt(r * Math.cos(a), 0.1 + r * Math.sin(a) * 0.75);
      if (L.rules.magnets.some(m => Math.hypot(m.x - g.x, m.y - g.y) < 0.4) || [p.steel, ...p.more].some(q => Math.hypot(q.x - g.x, q.y - g.y) < (n < 3000 ? 0.8 : 0.4))) continue;
      const e = w.run(g.x, g.y); if (typeof e.end != 'number' || e.t / PACE < 2.5 || e.t / PACE > (long ? 13 : 8) || !firm(w, g, e.end) || (n < 6000 && seen.has(e.end))) continue; seen.add(e.end); p.more.push({ x: g.x, y: g.y, end: e.end, t: +e.t.toFixed(2) }); } }
  out[L.name] = { tried, differ, fit: good.length, pairs };
  console.log(L.name, 'wells', w.wells.map(q => q.id).join(), 'tried', tried, 'differ', differ, 'fit', good.length, JSON.stringify(pairs.map(p => [p.part, +(p.steel.t / PACE).toFixed(1), +(p.brass.t / PACE).toFixed(1), p.steel.end, p.brass.end, p.more.length, p.steel.x.toFixed(2), p.steel.y.toFixed(2)])));
}
if (process.argv[3] != 'dry') fs.writeFileSync(new URL('../../src/worlds/pendulum/show/starts.js', import.meta.url), '// Made by tests/show/search.mjs. x, y are exact grain centres; t is swing time to the catch; part is seconds on screen until the two are 0.17 apart.\n// tried: neighbouring pairs looked at; differ: how many ended on different hills; fit: how many of those also met the other conditions.\nexport const STARTS = ' + JSON.stringify(out, null, 1) + ';\n');
