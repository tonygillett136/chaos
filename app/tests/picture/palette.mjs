// Can the twelve pigments be told apart, in colour, in grey, and with each colour-vision deficiency? Is every shape its own?
// What this cannot see: the pigments as lit on the screen, where a lamp and shadows change them; and any real person's eyes.
import { PIGMENTS, BARE, NO_MAGNET, STILL_MOVING, toLinear, toHex, slotOf, shapePoints } from '../../src/worlds/pendulum/picture/pigments.js';
import { checker } from './kit.mjs';
const { ok, end } = checker(11);
const lab = ([r, g, b]) => { const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b); return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; };
// Full-strength deficiency, after Machado, Oliveira and Fernandes (2009), in linear light.
const EYES = { usual: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], protan: [[.152286, 1.052583, -.204868], [.114503, .786281, .099216], [-.003882, -.048116, 1.051998]], deutan: [[.367322, .860646, -.227968], [.280085, .672501, .047413], [-.01182, .04294, .968881]], tritan: [[1.255528, -.076749, -.178779], [-.078411, .930809, .147602], [.004733, .691367, .3039]] };
const through = (m, c) => lab(m.map(r => Math.max(0, r[0] * c[0] + r[1] * c[1] + r[2] * c[2]))), grey = c => Math.cbrt(.2126 * c[0] + .7152 * c[1] + .0722 * c[2]), far = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
const least = (list, f) => { let best = [9]; list.forEach((a, i) => list.slice(0, i).forEach((b, j) => { const d = f(a, b); if (d < best[0]) best = [d, `${PIGMENTS[i]?.name} and ${PIGMENTS[j]?.name}`]; })); return best; }, say = b => `${b[0].toFixed(3)}, ${b[1]}`;
const C = PIGMENTS.map(p => toLinear(p.lch)), inEyes = (a, b) => Math.min(...Object.values(EYES).map(m => far(through(m, a), through(m, b)))), greys = (a, b) => Math.abs(grey(a) - grey(b));
const g5 = least(C.slice(0, 5), greys), g12 = least(C, greys), e5 = least(C.slice(0, 5), inEyes), e12 = least(C, inEyes);
ok('first five, grey: at least .12 apart', g5[0] >= .12, say(g5)); ok('all twelve, grey: at least .055 apart', g12[0] >= .055, say(g12));
ok('first five, any eyes: at least .14 apart', e5[0] >= .14, say(e5)); ok('all twelve, any eyes: at least .07 apart', e12[0] >= .07, say(e12));
const twin = [...C.slice(0, 11), toLinear([.56, .15, 40])]; ok('planted: a second vermilion is noticed', least(twin, inEyes)[0] < .07 && least(twin, greys)[0] < .055);
const grain = [toLinear(NO_MAGNET), ...STILL_MOVING.map(toLinear)]; ok('neutrals carry almost no colour, unlike any pigment but bone black and chalk', [NO_MAGNET, ...STILL_MOVING].every(n => n[1] < .01) && PIGMENTS.every(p => p.lch[1] > .06 || ['bone black', 'chalk'].includes(p.name)));
const n = Math.min(...C.flatMap(c => grain.map(q => inEyes(c, q)))); ok('neutrals at least .05 from every pigment, any eyes', n >= .05, n.toFixed(3));
ok('inside the screen\'s range', PIGMENTS.every(p => toLinear(p.lch).every(v => v <= 1)) && PIGMENTS.every(p => /^#[0-9a-f]{6}$/.test(toHex(p.lch))));
const gap = (a, b) => { let t = 0; for (let k = 0; k < 64; k++) { const at = p => { let r = 0; for (let i = 0; i < 32; i++) { const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % 32], c = Math.cos(k * Math.PI / 32), s = Math.sin(k * Math.PI / 32), d0 = x0 * -s + y0 * c, d1 = x1 * -s + y1 * c; if (d0 * d1 <= 0 && d0 !== d1) { const u = d0 / (d0 - d1); r = Math.max(r, (x0 + (x1 - x0) * u) * c + (y0 + (y1 - y0) * u) * s); } } return r; }; t = Math.max(t, Math.abs(at(a) - at(b))); } return t; };
const shapes = PIGMENTS.map((_, i) => shapePoints(i)); let near = [9]; shapes.forEach((a, i) => shapes.slice(0, i).forEach((b, j) => { const d = gap(a, b); if (d < near[0]) near = [d, `${PIGMENTS[i].shape} and ${PIGMENTS[j].shape}`]; }));
ok('outlines differ by at least .04 somewhere (ring and two rings share one, and differ by the second ring)', shapes.every((a, i) => shapes.slice(0, i).every((b, j) => (i === 6 && j === 0) || gap(a, b) >= .04)) && new Set(PIGMENTS.map(p => p.shape)).size === 12);
ok('ids 0 to 11 each get their own', new Set(Array.from({ length: 12 }, (_, i) => slotOf(i))).size === 12);
ok('planted: the same outline twice is noticed', gap(shapes[2], shapes[2]) < .04);
const bed = C.map((c, i) => [inEyes(c, toLinear(BARE)), PIGMENTS[i].name]).sort((a, b) => a[0] - b[0]); console.log('nearest to the bare bed:', bed.slice(0, 4).map(b => `${b[1]} ${b[0].toFixed(3)}`).join(', '), '(told, not judged: the shape and hill carry these)');
end();
