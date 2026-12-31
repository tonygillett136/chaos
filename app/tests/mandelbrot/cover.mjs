// Do the sheets cover what is seen, all along a path? At every moment the coarsest sheet in use must reach past the edge of the lit bed. Needs no browser.
import { createPath } from '../../src/worlds/mandelbrot/path.js'; import { seek, onBed } from '../../src/worlds/mandelbrot/way.js';
const BED = 1824 * .0055, REACHES = 5.2; let ran = 0, bad = 0;
/** The least room, in bed units of the view, between the edge of the lit bed and the edge of the coarsest sheet; below nought something is missing. */
export function room(path) { let least = 1e9, at = 0; for (let s = 0; s <= path.whole + 1e-9; s += .05) { const v = path.view(s), k0 = path.octave(v), k = Math.min(Math.ceil(-2.45 + k0), path.last - 1), q = path.sheet(k), z = q.w / v.w, dx = (v.ox - q.ox) / v.w * BED, dy = (v.oy - q.oy) / v.w * BED, c = Math.cos(q.turn), n = Math.sin(q.turn), r = z * BED / 2 - Math.max(Math.abs(dx * c + dy * n), Math.abs(dy * c - dx * n)) - REACHES; if (r < least) { least = r; at = s; } } return [least, at]; }
const say = (name, [r, at]) => { ran++; if (r < 0) bad++; console.log(r < 0 ? 'FAIL' : 'ok  ', name, `least room ${r.toFixed(1)} at ${at.toFixed(1)} s`); };
if (process.argv[1].endsWith('cover.mjs')) {
  const falls = ['spirals', 'five'].map(id => createPath(id)); for (const p of falls) say(p.fall.id, room(p));
  let worst = [1e9, 0], n = 0, short = 0, far = 0; for (const p of falls) for (let s = 1; s <= p.seconds; s += 3) { const v = p.view(s), cam = p.camera(s); for (const u of [.15, .4, .62, .85]) for (const q of [.2, .5, .8]) { const spot = onBed(cam, 16 / 9, u, q); if (!spot) continue; const g = seek(() => ({ path: p, v, speed: 1.3 }), spot); let r; do r = g.next(); while (!r.done); if (!r.value) continue; n++; if (r.value.far) far++; const o = room(r.value.path); if (o[0] < 0) short++; if (o[0] < worst[0]) worst = o; } }
  say(`${n} presses, ${short} with a gap, ${far} through the dark;`, worst); if (n < 100) bad++; process.exit(bad ? 1 : 0);
}
