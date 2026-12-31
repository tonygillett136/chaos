// What the pigments mean here: the endings that are not hills, the colours of time, and the shape pressed round each hill.
import { PIGMENTS } from '../../../engine/colour.js';
export { PIGMENTS, BARE, toLinear, toHex } from '../../../engine/colour.js';
export const NO_MAGNET = [.76, .006, 250];                // came to rest at no magnet: pale ash
export const STILL_MOVING = [[.40, .006, 250], [.76, .006, 250]];   // never settled: two ashes, speckled
export const TIME_RAMP = [[.90, .05, 92], [.78, .10, 78], [.60, .125, 52], [.42, .10, 28], [.24, .03, 20]]; // quick to slow

/** Which pigment an id wears. Whole numbers count round the twelve; anything else is spread by its letters. */
export function slotOf(id) {
  if (Number.isInteger(id)) return ((id % 12) + 12) % 12;
  if (/^\d+$/.test(id)) return +id % 12;
  let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 12;
}

// ---- shapes: closed outlines, in units where the ring has radius .27. Also handy for small icons.
export const SHAPE_POINTS = 32;
const turn = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * 2 * Math.PI, i));
/** Corners taken off by a curve that begins t before each and ends t after it. A sign pressed by hand has no sharp ones. */
const soft = (p, t) => { const m = Math.floor(SHAPE_POINTS / p.length); return p.flatMap(([x, y], i) => { const to = ([a, b]) => { const l = Math.hypot(a - x, b - y), k = Math.min(t, l * .48) / l; return [x + (a - x) * k, y + (b - y) * k]; }, a = to(p.at(i - 1)), b = to(p[(i + 1) % p.length]);
  return Array.from({ length: m }, (_, j) => { const u = j / (m - 1), v = 1 - u; return [v * v * a[0] + 2 * u * v * x + u * u * b[0], v * v * a[1] + 2 * u * v * y + u * u * b[1]]; }); }); };
/** The same for outlines already made of curves: every place moved to the middle of the stretch w long round it, twice. */
const worn = (p, w, m = SHAPE_POINTS) => { const at = [0]; p.forEach(([x, y], i) => { const [X, Y] = p[(i + 1) % p.length]; at.push(at[i] + Math.hypot(X - x, Y - y)); }); const all = at.at(-1), n = 256, h = Math.round(w / all * n / 2);
  let q = Array.from({ length: n }, (_, k) => { const s = k / n * all, i = at.findIndex((v, j) => v <= s && at[j + 1] > s), u = (s - at[i]) / (at[i + 1] - at[i]), a = p[i], b = p[(i + 1) % p.length]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; });
  for (let t = 0; t < 2; t++) q = q.map((_, k) => { let x = 0, y = 0; for (let j = -h; j <= h; j++) { const c = q[(k + j + n) % n]; x += c[0]; y += c[1]; } return [x / (2 * h + 1), y / (2 * h + 1)]; });
  return Array.from({ length: m }, (_, i) => q[Math.round(i * n / m)]); };
const outline = {
  triangle: () => soft([[-.3464, -.20], [.3464, -.20], [0, .40]], .17),
  square: () => soft([[-.25, -.25], [.25, -.25], [.25, .25], [-.25, .25]], .10),
  cross: () => { const a = .33, b = .14; return soft([[a, b], [b, b], [b, a], [-b, a], [-b, b], [-a, b], [-a, -b], [-b, -b], [-b, -a], [b, -a], [b, -b], [a, -b]], .06); },
  star: () => worn(turn(10, (t, i) => { const r = i & 1 ? .20 : .43; return [r * Math.sin(t), r * Math.cos(t)]; }), .22, 30),
  crescent: () => { // a big circle with a smaller one bitten out of its right side
    const p = [], from = .72, to = 2 * Math.PI - .72, R = .33;
    for (let i = 0; i < 20; i++) { const t = from + (to - from) * i / 19; p.push([R * Math.cos(t) + .05, R * Math.sin(t)]); }
    const [ex, ey] = p[19], cx = .42, r = Math.hypot(ex - cx, ey), a = Math.atan2(ey, ex - cx);
    for (let i = 1; i < 12; i++) { const t = a - (2 * Math.PI + 2 * a) * i / 12; p.push([cx + r * Math.cos(t), r * Math.sin(t)]); }
    return worn(p, .07);
  },
  drop: () => worn([[0, .42], ...Array.from({ length: 27 }, (_, i) => { const t = 2.62 + (6.80 - 2.62) * i / 26; return [.215 * Math.cos(t), -.07 + .215 * Math.sin(t)]; })], .08),
  diamond: () => soft([[.24, 0], [0, .40], [-.24, 0], [0, -.40]], .09),
  'half-moon': () => worn(Array.from({ length: 26 }, (_, i) => { const t = Math.PI * i / 25; return [.38 * Math.cos(t), -.19 + .38 * Math.sin(t)]; }), .10),
  clover: () => turn(32, t => { const r = .27 + .065 * Math.cos(4 * t); return [r * Math.cos(t), r * Math.sin(t)]; }),
  arrow: () => soft([[0, .37], [.35, .02], [.17, .02], [.17, -.28], [-.17, -.28], [-.17, .02], [-.35, .02]], .11),
};
/** Exactly SHAPE_POINTS points round the outline; short outlines repeat their last point. Rings are drawn as true circles. */
export function shapePoints(slot) {
  const make = outline[PIGMENTS[slot].shape];
  const p = make ? make() : turn(SHAPE_POINTS, t => [.27 * Math.cos(t), .27 * Math.sin(t)]);
  while (p.length < SHAPE_POINTS) p.push(p.at(-1));
  return p;
}
/** The same outline as an SVG path, for buttons and labels; y grows downwards. */
export const shapePath = (slot, size = 24) => shapePoints(slot).map(([x, y], i) => `${i ? 'L' : 'M'}${(size / 2 + x / .4 * size / 2).toFixed(2)} ${(size / 2 - y / .4 * size / 2).toFixed(2)}`).join('') + 'Z';
