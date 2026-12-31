// The arithmetic of going somewhere on a bed: between two stretches of it, down into it, and round it. Pure.
import { ACROSS, GRAIN } from '../bed/grains.js';

export const BED = ACROSS * GRAIN;                     // the whole bed
const clamp = x => Math.min(1, Math.max(0, x)), ease = x => (x = clamp(x), x * x * (3 - 2 * x));
export const plain = v => v?.w != null ? { x: v.x, y: v.y, w: v.w } : { x: 0, y: 0, w: BED };
export const stored = v => v.w >= BED * 0.999 ? { x: 0, y: 0, w: null } : { x: v.x, y: v.y, w: v.w };
export const decades = (a, b) => Math.log10(plain(a).w / plain(b).w);
// Part of the way from one view to another: the width by equal ratios, and one place on the bed kept still on the screen.
export function between(a, b, k) {
  a = plain(a); b = plain(b); if (k <= 0) return a; if (k >= 1) return b;
  const w = a.w * (b.w / a.w) ** k, m = Math.abs(b.w / a.w - 1) < 1e-6 ? k : (w - a.w) / (b.w - a.w);
  return { x: a.x + (b.x - a.x) * m, y: a.y + (b.y - a.y) * m, w };
}
// `deep` tenfolds below `from`, towards a place. It starts where it is on the screen and comes to the middle over the first tenfold and a half.
export function below(from, to, deep) {
  const a = plain(from), w = a.w * 10 ** -deep, u = 1 - ease(deep / 1.5), lim = Math.max(0, (BED - w) / 2), c = v => Math.min(lim, Math.max(-lim, v));
  return { x: c(to.x - (to.x - a.x) / a.w * u * w), y: c(to.y - (to.y - a.y) / a.w * u * w), w };
}
// The same view from `deg` degrees round.
export const lean = (c, deg) => { const a = deg * Math.PI / 180, s = Math.sin(a), k = Math.cos(a); return [c[0] * k - c[2] * s, c[1], c[0] * s + c[2] * k, c[3], c[4], c[5]]; };
