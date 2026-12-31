// What this world asks its camera to hold: the way of a bob, and the hills. The camera itself is engine/show/camera.js.
import { step } from '../model/physics.js';
import { BALL } from '../../../engine/show/camera.js';
export { BALL, PICTURE_WIDENS, axes, ball, bounded, fit, inBounds, onBed, safeBox, seenAt, tied } from '../../../engine/show/camera.js';

export const heightOf = (x, y) => 0.33 + Math.min(x * x + y * y, 40) / 14;
// Everywhere a bob goes, as spheres [x, height, y, radius], a few a second, until it has all but settled.
export function pathOf(start, rules, seconds = 14) {
  const o = []; let s = [start.x, start.y, start.vx ?? 0, start.vy ?? 0]; const n = seconds * 1.55 / rules.step;
  for (let i = 0; i <= n; i++) { if (i % 4 === 0) o.push([s[0], heightOf(s[0], s[1]), s[1], BALL]); s = step(s, rules); }
  return o;
}
export const hillsOf = rules => rules.magnets.map(m => [m.x, 0.04, m.y, 0.27 * Math.sqrt(Math.min(2.2, Math.max(1, Math.abs(m.q))))]); // a stronger magnet has a larger hill
