// The worker: everything about the land that takes longer than a picture. It keeps the ground the storm falls on; each question brings the chip's cells as they are.
import { drain, channels, moved } from './model/rivers.js'; import { twin, ridges, findEdge } from './model/almost.js'; import { ground, measureH } from './model/land.js'; import { shores, ruler } from './model/coast.js'; import { level, paint, thumbs } from './paint.js';
const smooth = (path, n, times = 14) => { let p = path.map(i => [(i % n + .5) / n, (Math.floor(i / n) + .5) / n]); for (let k = 0; k < times; k++) p = p.map((q, i) => i && i < p.length - 1 ? [(p[i - 1][0] + 2 * q[0] + p[i + 1][0]) / 4, (p[i - 1][1] + 2 * q[1] + p[i + 1][1]) / 4] : q); return p; };
const even = (p, step) => { const o = [p[0]]; let left = step; for (let i = 1; i < p.length; i++) { let [ax, ay] = p[i - 1]; const [bx, by] = p[i]; for (let l = Math.hypot(bx - ax, by - ay); l >= left; l = Math.hypot(bx - ax, by - ay)) { ax += (bx - ax) * left / l; ay += (by - ay) * left / l; o.push([ax, ay]); left = step; } left -= Math.hypot(bx - ax, by - ay); } return o; };
export const STEP = 1 / 1024, RULERS = [1 / 8, 1 / 16, 1 / 32, 1 / 64, 1 / 128];
/** Two drops side by side. at: exactly here (turn: to which side the second); here: from this place; touched: from the ridge nearest to it; otherwise from the best ridge, or the good one near `near`. */
export function part(b, n, near, touched, here) { const land = drain(b, n); let at; if (here) at = { turn: 0, ...near, size: 1 / n }; else if (touched) at = findEdge(land, b, near); else { const all = ridges(land, b, 12); at = near && all.find(r => Math.hypot(r.x - near.x, r.y - near.y) < .03) || all[0]; } if (!at) return null; const t = twin(land, b, at, at); return { at, ends: t.ends, differ: t.differ, ways: [t.a, t.b].map(q => even(smooth(q.path, n), STEP)) }; }
/** The channels as lines, for drawing: from each head down to the edge, or to a line drawn already. */
export function lines(d, m, n) { const fed = new Uint8Array(n * n), seen = new Uint8Array(n * n), all = []; for (let i = 0; i < m.length; i++) if (m[i] && d.to[i] >= 0) fed[d.to[i]] = 1; for (let i = 0; i < m.length; i++) if (m[i] && !fed[i]) { const p = []; let j = i; while (j >= 0) { p.push(j); if (seen[j]) break; seen[j] = 1; j = d.to[j]; } const e = even(smooth(p, n, 5), 1 / 200); for (let k = 1; k < e.length; k++) all.push([e[k - 1], e[k]]); } return all; }
let land = null, tilt = 0, held = null, raw = null;
const JOBS = {
  make({ n, make }) { land = ground(n, make); tilt = make.tilt; raw = null; return Float64Array.from(land); },
  part: (h, q) => part(h, q.n, q.near, q.touched, q.here),
  hold(h, { n }) { const d = drain(h, n), m = channels(d); held = { m, lines: lines(d, m, n) }; return true; },
  compare(h, { n }) { if (!held) return null; const d = drain(h, n), m = channels(d); return { moved: moved(held.m, m, n), was: held.lines, now: lines(d, m, n) }; },
  view(h, { n, show }) { const z = level(h, n, tilt); return { rgba: paint(show, z, n), middle: z.middle }; },
  thumbs: (h, { n }) => thumbs(h, n, tilt),
  shore(h, { n }) { const c = shores(level(h, n, tilt), n, 0)[0]; if (!c) return null; return RULERS.map(r => { const q = ruler(c, r); return { r, length: q.length, marks: q.marks }; }); },
  rough(h, { n, rained }) { const D = a => 3 - measureH(a, n).H; return { before: raw ??= D(land), after: rained ? D(h) : null }; },
};
if (typeof WorkerGlobalScope !== 'undefined') onmessage = e => { const { id, job, cells, n } = e.data; let r = null, wrong, h = null; try { if (job === 'make') r = JOBS.make(e.data); else { h = new Float64Array(n * n); for (let i = 0; i < h.length; i++) h[i] = Math.fround(land[i]) + cells[4 * i]; r = JOBS[job](h, e.data); } } catch (x) { wrong = x.message; } postMessage({ id, r, h, wrong }, [r?.buffer, h?.buffer].filter(b => b instanceof ArrayBuffer)); };
