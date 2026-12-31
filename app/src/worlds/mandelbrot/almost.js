// Almost the same: two rules a hair apart, one either side of the shore. Each has its own Julia set, side by side in the same sand, and hops along its own orbit.
// Everything here is worked out: which side each c lies is proven (model/exact.js), the orbits are the real ones, the sets are laid grain by grain.
import * as D from './model/decimal.js'; import { deciding } from './model/exact.js'; import { juliaAt } from './model/julia.js';
export const TALL = 1.12, APART = 1.62, SCALE = 1.12, STILL = 1, WALK = 2.6, STEPS = 420, FEET = 30;       // how far each set lies from the middle, one above the other and side by side; plane to a bed unit; seconds before the second c sets out, and seconds it takes to cross; most steps for a grain
/** The highest count for one Julia set, typed or in a link: a grain that never leaves is counted to the end, in one job on the chip. */
export const MOST = 200000;
export const PAIR = { a: ['-0.737', '0.109'], b: ['-0.755', '0.117'] };
const ease = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t), HOP = .36;
/** How far the Julia set of c has gone to pieces, 0 to 1, and the smooth count at which nought leaves. One piece, or not known to be otherwise in so many steps: 0. Dust: 1, or while c is on its way, more the sooner nought leaves. */
export function crumbled([cx, cy], steps, moving = false) { let x = 0, y = 0, n = 0, q = 0; while (n < steps && q <= 1e6) { const t = x * x - y * y + cx; y = 2 * x * y + cy; x = t; q = x * x + y * y; n++; } if (q <= 1e6) return [0, 0]; const nu = n + 1 - Math.log2(.5 * Math.log(q) / Math.LN2); return [moving ? 1 - ease((Math.log(nu) / Math.log(steps) - .6) / .4) : 1, nu]; }
/** Colour borders for one Julia set as it is seen: from the counts of what is in the view. */
export function bandsAt(c, [x, y], scale, most) { most = Math.min(most, 2500); const counts = []; for (let i = 0; i < 900; i++) { const r = 1.9 * Math.sqrt((i + .5) / 900) * scale, h = i * 2.399963, q = juliaAt(...c, x + r * Math.cos(h), y + r * Math.sin(h) * .7, most); if (q.n) counts.push(Math.log2(Math.max(1, q.smooth))); } if (counts.length < 20) return [6, 7]; counts.sort((a, b) => a - b); const a = counts[Math.floor(counts.length * .62)]; return [a, Math.max(a + .04, counts[Math.floor(counts.length * .86)])]; }
export function createAlmost(pair = PAIR) {
  const [a, b] = [pair.a, pair.b].map(p => p.map(q => D.parse(q))), A = a.map(D.num), B = b.map(D.num), sides = [null, null];
  // colour borders from the first set, so that both wear the same country
  const counts = []; for (let i = 0; i < 2500; i++) { const r = 1.55 * Math.sqrt((i + .5) / 2500), h = i * 2.399963, q = juliaAt(...A, r * Math.cos(h), r * Math.sin(h) * .8, 400); if (q.n) counts.push(Math.log2(Math.max(1, q.smooth))); } counts.sort((x, y) => x - y); const bands = [counts[Math.floor(counts.length * .62)], counts[Math.floor(counts.length * .86)]];
  const balls = [{ z: [0, 0], to: [0, 0], t: 0, hops: 0 }, { z: [0, 0], to: [0, 0], t: 0, hops: 0 }], next = (z, c) => [z[0] * z[0] - z[1] * z[1] + c[0], 2 * z[0] * z[1] + c[1]]; let time = 0, tall = false; const at = i => tall ? [0, i ? -TALL : TALL] : [i ? APART : -APART, 0];
  const self = {
    /** Which side each c lies: a generator, for at the edge itself the proof is long. Until it is done the sides are null. */
    *proving() { sides[0] = yield* deciding(...a, { steps: 20000 }); sides[1] = yield* deciding(...b, { steps: 20000 }); },
    pair, A, B, sides, bands,
    /** How grey the ground of each is, 0 to 1: it follows the crumbs while the second c is on its way, and after that what is proven. Not decided: black. It never changes in less than half a second. */
    dust: [0, 0], greyer(dt) { [0, 1].forEach(i => { const to = i && self.moving() ? crumbled(self.c(), 260, true)[0] : i && time <= STILL ? (sides[0]?.is === 'out' ? 1 : 0) : sides[i] ? (sides[i].is === 'out' ? 1 : 0) : self.dust[i]; self.dust[i] += Math.sign(to - self.dust[i]) * Math.min(Math.abs(to - self.dust[i]), dt * 2); }); return [...self.dust, tall ? 1 : 0]; }, get time() { return time; }, get tall() { return tall; }, set tall(on) { tall = on; }, get gone() { return balls[1].gone; }, hops: () => balls.map(q => q.hops),
    /** The second c on its way across. */
    c: () => { const k = ease((time - STILL) / WALK); return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]; }, moving: () => time > STILL && time < STILL + WALK,
    lay: () => { const c = self.c(), m = self.moving(), steps = m ? 260 : STEPS; return { pair: { a: A, b: c, scale: SCALE, apart: tall ? TALL : APART, tall, rim: 2 ** bands[0], gone: [crumbled(A, steps), crumbled(c, steps, m)] }, steps, base: Math.round(bands[0]) }; },
    step(dt, tap) { time += dt; const cb = self.c(); balls.forEach((q, i) => { if (q.gone) return; q.t += dt / HOP; if (q.t >= 1) { q.t -= 1; (q.been ??= []).unshift([...q.to]); q.been.length = Math.min(q.been.length, FEET); q.z = q.to; q.hops++; tap?.(i ? .5 : -.5, q.hops); q.to = next(q.z, i ? cb : A); if (Math.hypot(...q.to) > 2.2) { if (Math.hypot(...q.z) > 2.2) q.gone = true; } } }); },
    /** For the picture: where each came down, on the bed, the last first. A place outside its own half is not drawn. */
    trail: () => balls.flatMap((q, i) => { const list = (q.been ?? []).slice(), [X, Y] = at(i); while (list.length < FEET) list.push([9, 9]); return list.map(([a, b]) => Math.abs(a) > (tall ? 1.9 : 1.75) || Math.abs(b) > (tall ? 1.05 : 1.9) ? [99, 99] : [a / SCALE + X, b / SCALE + Y]); }),
    /** For the picture: place and radius of each ball on the bed. */
    balls: (r = .125) => balls.map((q, i) => { if (q.gone) return [0, 9, 0, 0]; const k = q.t, x = q.z[0] + (q.to[0] - q.z[0]) * k, y = q.z[1] + (q.to[1] - q.z[1]) * k, far = Math.hypot(q.to[0] - q.z[0], q.to[1] - q.z[1]); return [x / SCALE + at(i)[0], .10 + r + (.16 + .24 * far) * 4 * k * (1 - k), y / SCALE + at(i)[1], r]; }),
  };
  return self;
}
