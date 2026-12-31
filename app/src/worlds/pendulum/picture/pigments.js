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
const outline = {
  triangle: () => [[-.30, -.1732], [.30, -.1732], [0, .3464]],
  square: () => [[-.24, -.24], [.24, -.24], [.24, .24], [-.24, .24]],
  cross: () => { const a = .31, b = .105; return [[a, b], [b, b], [b, a], [-b, a], [-b, b], [-a, b], [-a, -b], [-b, -b], [-b, -a], [b, -a], [b, -b], [a, -b]]; },
  star: () => turn(10, (t, i) => { const r = i & 1 ? .15 : .345; return [r * Math.sin(t), r * Math.cos(t)]; }),
  crescent: () => { // a big circle with a smaller one bitten out of its right side
    const p = [], from = .72, to = 2 * Math.PI - .72;
    for (let i = 0; i < 20; i++) { const t = from + (to - from) * i / 19; p.push([.29 * Math.cos(t) + .03, .29 * Math.sin(t)]); }
    const [ex, ey] = p[19], cx = .155, r = Math.hypot(ex - cx, ey), a = Math.atan2(ey, ex - cx);
    for (let i = 1; i < 12; i++) { const t = a - (2 * Math.PI + 2 * a) * i / 12; p.push([cx + r * Math.cos(t), r * Math.sin(t)]); }
    return p;
  },
  drop: () => [[0, .38], ...Array.from({ length: 27 }, (_, i) => { const t = 2.62 + (6.80 - 2.62) * i / 26; return [.215 * Math.cos(t), -.07 + .215 * Math.sin(t)]; })],
  diamond: () => [[.20, 0], [0, .37], [-.20, 0], [0, -.37]],
  'half-moon': () => Array.from({ length: 26 }, (_, i) => { const t = Math.PI * i / 25; return [.31 * Math.cos(t), -.14 + .31 * Math.sin(t)]; }),
  clover: () => turn(32, t => { const r = .235 + .085 * Math.cos(4 * t); return [r * Math.cos(t), r * Math.sin(t)]; }),
  arrow: () => [[0, .34], [.30, .02], [.13, .02], [.13, -.28], [-.13, -.28], [-.13, .02], [-.30, .02]],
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
