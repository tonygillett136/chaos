// Where a fork is best seen, and how fast a fall goes. The arithmetic of going there is engine/show/travel.js. Pure.
import { BALL, axes, ball, fit, hillsOf } from './frame.js';
import { lean } from '../../../engine/show/travel.js';
export { BED, plain, stored, decades, between, below, lean } from '../../../engine/show/travel.js';

export const TENFOLD = 4;                             // seconds for a tenfold step of a fall
const clamp = x => Math.min(1, Math.max(0, x));
// Two paths let go together, point for point: the first place in the list where they are a ball's width apart.
export function forkOf(a, b) { const n = Math.min(a.length, b.length); for (let i = 0; i < n; i++) if (Math.hypot(a[i][0] - b[i][0], a[i][2] - b[i][2]) > 2 * BALL) return i; return -1; }
// How well a view shows a fork, 0 to about 2: neither ball behind the other once they have parted, and both large.
export function shows(v, a, b, fork, shape) {
  const A = axes(v); let clear = 0, n = 0, size = 0; if (fork < 0) return 0;
  for (let i = fork; i < Math.min(a.length, b.length); i += 2) {
    const p = ball(v, a[i][0], a[i][1], a[i][2], BALL, A), q = ball(v, b[i][0], b[i][1], b[i][2], BALL, A), r = (p[1] - p[0] + q[1] - q[0]) / 4;
    clear += clamp((Math.hypot((p[0] + p[1] - q[0] - q[1]) / 2, (p[2] + p[3] - q[2] - q[3]) / 2) / r - 0.7) / 1.5); size += r; n++;
  }
  return clear / n + 6 * size / n / Math.min(1, shape);
}
// The best of a few directions for these two, the present one preferred when there is little in it.
export function viewOfFork(view, a, b, rules, shape, turns = [0, -13, 13, -26, 26, -38, 38]) {
  const some = p => p.filter((_, i) => i % 3 === 0), must = [...hillsOf(rules), ...some(a), ...some(b)], fork = forkOf(a, b); let best = null;
  for (const deg of turns) { const v = lean(view, deg), s = shows(fit(v, must, shape), a, b, fork, shape) - Math.abs(deg) / 260; if (!best || s > best.s) best = { s, v, deg }; }
  return { view: best.v, deg: best.deg, fork, must: [...hillsOf(rules), ...a, ...b] };
}
