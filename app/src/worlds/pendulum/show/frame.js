// What this world asks its camera to hold: the way of a bob, and the hills. The camera itself is engine/show/camera.js.
import { step } from '../model/physics.js'; import { slotOf } from '../picture/pigments.js';
import { BALL, axes, ball, onBed, safeBox } from '../../../engine/show/camera.js';
export { BALL, PICTURE_WIDENS, axes, ball, beside, bounded, fit, inBounds, onBed, safeBox, seenAt, tied } from '../../../engine/show/camera.js';

export const heightOf = (x, y) => 0.33 + Math.min(x * x + y * y, 40) / 14;
// Everywhere a bob goes, as spheres [x, height, y, radius], a few a second, until it has all but settled.
export function pathOf(start, rules, seconds = 14) {
  const o = []; let s = [start.x, start.y, start.vx ?? 0, start.vy ?? 0]; const n = seconds * 1.55 / rules.step;
  for (let i = 0; i <= n; i++) { if (i % 4 === 0) o.push([s[0], heightOf(s[0], s[1]), s[1], BALL]); s = step(s, rules); }
  return o;
}
export const hillsOf = rules => rules.magnets.map(m => [m.x, 0.04, m.y, 0.27 * Math.sqrt(Math.min(2.2, Math.max(1, Math.abs(m.q))))]); // a stronger magnet has a larger hill
/** The sign pressed into the sand round each magnet, as places along its reach. The ring, triangle and square are smaller than the other nine; a pushing magnet has ticks outside. None of them may be cut by the edge of the window. */
export const signsOf = rules => rules.magnets.flatMap(m => { const r = (m.q < 0 ? .65 : slotOf(m.id) < 3 ? .5 : .57) * Math.sqrt(Math.min(2.2, Math.max(1, Math.abs(m.q)))); return Array.from({ length: 12 }, (_, i) => [m.x + r * Math.cos(i * Math.PI / 6), 0, m.y + r * Math.sin(i * Math.PI / 6), .001]); });
/** Marks on the ground, places [x, height, y, radius], that have to be whole in the window with `spare` to go (in half heights). A view that shows them so already comes back as it is, untouched. Otherwise it slides, and stands farther back only if it must; what `must` be seen stays inside its own, narrower limits. */
export function whole(v, must, marks, shape, spare, foot = 0) {
  const GROUND = -.02; must = must.filter(onBed); marks = marks.filter(onBed); const S = safeBox(shape), sets = [[must, S.side * shape, S.top, S.foot + foot], [marks, shape - spare, 1 - spare, spare - 1]]; if (!marks.length) return v;
  const spread = (u, [list]) => { const A = axes(u), o = [99, -99, 99, -99]; for (const p of list) { const q = ball(u, p[0], p[1], p[2], p[3], A); o[0] = Math.min(o[0], q[0]); o[1] = Math.max(o[1], q[1]); o[2] = Math.min(o[2], q[2]); o[3] = Math.max(o[3], q[3]); } return o; };
  { const [l, r, b, t] = spread(v, sets[1]), [, side, top, low] = sets[1]; if (l >= -side && r <= side && b >= low && t <= top) return v; }
  const u = [...v];
  for (let turn = 0; turn < 80; turn++) {
    let x0 = -99, x1 = 99, y0 = -99, y1 = 99, big = 1; const all = sets.filter(s => s[0].length).map(s => [spread(u, s), s]);     // how far the picture may move, right and up
    for (const [[l, r, b, t], [, side, top, low]] of all) { x0 = Math.max(x0, -side - l); x1 = Math.min(x1, side - r); y0 = Math.max(y0, low - b); y1 = Math.min(y1, top - t); }
    const L = Math.min(...all.map(a => a[0][0])), R = Math.max(...all.map(a => a[0][1])), B = Math.min(...all.map(a => a[0][2])), T = Math.max(...all.map(a => a[0][3]));
    if (x0 > x1 + 1e-6) big = Math.max(big, 1 + (x0 - x1) / (R - L)); if (y0 > y1 + 1e-6) big = Math.max(big, 1 + (y0 - y1) / (T - B));
    if (big > 1) { const k = Math.min(big, 1.5) * 1.0005; u[0] = u[3] + (u[0] - u[3]) * k; u[1] = GROUND + (u[1] - GROUND) * k; u[2] = u[4] + (u[2] - u[4]) * k; continue; }
    const X = x0 > 0 ? x0 : x1 < 0 ? x1 : 0, Y = y0 > 0 ? y0 : y1 < 0 ? y1 : 0; if (Math.abs(X) + Math.abs(Y) < 1e-4) break;
    const A = axes(u), w = A.l / u[5], h = Math.hypot(A.f[0], A.f[2]), y = -Y * w / -A.f[1], x = -A.r[0] * X * w + A.f[0] / h * y, z = -A.r[2] * X * w + A.f[2] / h * y; u[0] += x; u[3] += x; u[2] += z; u[4] += z;
  }
  return u;
}
