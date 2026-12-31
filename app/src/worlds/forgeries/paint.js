// Four views of one field, as in 1991: a planet, clouds, a mountain, a map. Each takes the land's own heights, levelled, and gives the colour of every grain. Pigments, not the 1991 screen colours.
import { toLinear } from './borrowed.js';
const P = Object.fromEntries(Object.entries({ deep: [.23, .045, 258], sea: [.38, .062, 252], shoal: [.60, .042, 222], chalk: [.86, .02, 90], sand: [.80, .07, 84], ochre: [.68, .085, 78], moss: [.48, .055, 118], earth: [.49, .085, 45], blood: [.36, .075, 26], dark: [.20, .015, 60], air: [.66, .04, 240] }).map(([k, v]) => [k, toLinear(v)]));
const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); return a.map((v, i) => v + (b[i] - v) * t); }, ramp = (keys, v) => { let i = 0; while (i < keys.length - 2 && v > keys[i + 1][0]) i++; const [a, p] = keys[i], [b, q] = keys[i + 1]; return mix(p, q, (v - a) / (b - a)); };
/** Heights without the table's tilt, from -1 to 1, nought where half the land lies lower. */
export function level(h, n, tilt) { const o = new Float64Array(n * n), some = []; let lo = Infinity, hi = -Infinity; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = h[y * n + x] - tilt * (1 - (y + .5) / n); o[y * n + x] = v; if (!((y * n + x) % 37)) some.push(v); } some.sort((a, b) => a - b); const mid = some[some.length >> 1]; for (const v of o) { if (v < lo) lo = v; if (v > hi) hi = v; } for (let i = 0; i < o.length; i++) o[i] = o[i] >= mid ? (o[i] - mid) / (hi - mid || 1) : (o[i] - mid) / (mid - lo || 1); return o; }
const LAND = [[-1, P.deep], [-.35, P.sea], [-.001, P.shoal], [0, P.sand], [.22, P.ochre], [.5, P.earth], [.8, P.blood], [1, P.chalk]], HILL = [[-1, P.deep], [-.3, P.sea], [-.001, P.shoal], [0, P.sand], [.10, P.moss], [.38, P.ochre], [.62, P.earth], [.82, P.chalk], [1, P.chalk]];
export function paint(show, z, n) {
  const o = new Uint8Array(4 * n * n), at = (x, y) => { x = Math.max(0, Math.min(n - 1.001, x)); y = Math.max(0, Math.min(n - 1.001, y)); const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, k = j * n + i; return (z[k] * (1 - u) + z[k + 1] * u) * (1 - v) + (z[k + n] * (1 - u) + z[k + n + 1] * u) * v; };
  const band = v => Math.floor((v + 1) * 7.5), sun = [-.62, .38, .69];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, v = z[i]; let c;
    if (show === 'clouds') c = mix(mix(P.sea, P.shoal, .25 * (1 - y / n)), P.chalk, v <= -.05 ? 0 : Math.sqrt((v + .05) / .75));
    else if (show === 'mountain') c = ramp(HILL, v);
    else if (show === 'map') { const b = band(v), r = x < n - 2 ? band(z[i + 2]) : b, d = y < n - 2 ? band(z[i + 2 * n]) : b; c = b !== r || b !== d ? P.dark : ramp(LAND, (b + .5) / 7.5 - 1); }
    else { const X = (2 * (x + .5) / n - 1) / .94, Y = (1 - 2 * (y + .5) / n) / .94, q = X * X + Y * Y; if (q > 1) c = q < 1.045 ? mix(P.air, P.dark, .35 + .65 * (Math.sqrt(q) - 1) / .022) : P.dark;
      else { const Z = Math.sqrt(1 - q), w = at((Math.atan2(X, Z) / Math.PI + .5) * (n - 1), (Math.acos(Y) / Math.PI) * (n - 1)); c = ramp(LAND, w); if (Math.abs(Y) + .10 * w > .90) c = P.chalk; const l = Math.max(0, X * sun[0] + Y * sun[1] + Z * sun[2]); c = mix(c, P.air, .55 * (1 - Z) ** 3).map(k => k * (.05 + 1.15 * l)); } }
    for (let k = 0; k < 3; k++) o[4 * i + k] = Math.max(0, Math.min(255, Math.round(255 * Math.sqrt(c[k])))); o[4 * i + 3] = 255; }
  return o;
}
