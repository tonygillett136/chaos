// Four views of one field, as in 1991: a planet, clouds, a mountain, a map. Each takes the land's own heights, levelled, and gives the colour of every grain. Pigments, not the 1991 screen colours.
import { toLinear } from './borrowed.js';
const P = Object.fromEntries(Object.entries({ deep: [.23, .045, 258], sea: [.38, .062, 252], shoal: [.60, .042, 222], chalk: [.86, .02, 90], sand: [.80, .07, 84], ochre: [.68, .085, 78], moss: [.48, .055, 118], earth: [.49, .085, 45], blood: [.36, .075, 26], dark: [.20, .015, 60], air: [.66, .04, 240] }).map(([k, v]) => [k, toLinear(v)]));
const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); return a.map((v, i) => v + (b[i] - v) * t); }, ramp = (keys, v) => { let i = 0; while (i < keys.length - 2 && v > keys[i + 1][0]) i++; const [a, p] = keys[i], [b, q] = keys[i + 1]; return mix(p, q, (v - a) / (b - a)); };
/** Heights without the table's tilt, from -1 to 1, nought where half the land lies lower. */
export function level(h, n, tilt) { const o = new Float64Array(n * n), some = []; let lo = Infinity, hi = -Infinity; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = h[y * n + x] - tilt * (1 - (y + .5) / n); o[y * n + x] = v; if (!((y * n + x) % 37)) some.push(v); } some.sort((a, b) => a - b); const mid = some[some.length >> 1]; for (const v of o) { if (v < lo) lo = v; if (v > hi) hi = v; } for (let i = 0; i < o.length; i++) o[i] = o[i] >= mid ? (o[i] - mid) / (hi - mid || 1) : (o[i] - mid) / (mid - lo || 1); o.middle = mid; return o; }
const LAND = [[-1, P.deep], [-.35, P.sea], [-.001, P.shoal], [0, P.sand], [.22, P.ochre], [.5, P.earth], [.8, P.blood], [1, P.chalk]], BALL = [[-1, P.deep], [-.35, P.sea], [-.001, P.shoal], [0, P.chalk], [.18, P.sand], [.55, P.ochre], [.88, P.earth], [1, P.chalk]], HILL = [[-1, P.deep], [-.3, P.sea], [-.001, P.shoal], [0, P.sand], [.10, P.moss], [.38, P.ochre], [.62, P.earth], [.82, P.chalk], [1, P.chalk]];
/** small: a little picture for its button, complete in itself. Otherwise colours for the shader, which makes the ball round and the clouds thin: a is how thick the cloud is. */
export function paint(show, z, n, small) {
  const o = new Uint8Array(4 * n * n), at = (x, y) => { x = Math.max(0, Math.min(n - 1.001, x)); y = Math.max(0, Math.min(n - 1.001, y)); const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, k = j * n + i; return (z[k] * (1 - u) + z[k + 1] * u) * (1 - v) + (z[k + n] * (1 - u) + z[k + n + 1] * u) * v; };
  const thick = v => Math.max(0, Math.min(1, (v + .18) / 1.02)) ** 1.25, band = v => Math.floor((v + 1) * 7.5), sun = [-.62, .38, .69];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, v = z[i]; let c, a = 0;
    if (show === 'clouds') { c = P.sea; a = thick(v); if (small) c = mix(c, P.chalk, a * a * 1.15); }
    else if (show === 'mountain') c = ramp(HILL, v);
    else if (show === 'map' && small) c = ramp(LAND, (Math.floor((v + 1) * 4) + .5) / 4 - 1); /* at this size its lines would cover the bands */
    else if (show === 'map') { const b = band(v), r = x < n - 2 ? band(z[i + 2]) : b, d = y < n - 2 ? band(z[i + 2 * n]) : b; c = b !== r || b !== d ? P.dark : ramp(LAND, (b + .5) / 7.5 - 1); }
    else if (!small) { const e = Math.min(1, Math.min(x + .5, n - .5 - x) / (n * .125)), w = .5 * (1 - e * e * (3 - 2 * e)); c = ramp(BALL, (band(v * (1 - w) + z[y * n + n - 1 - x] * w) + .5) / 7.5 - 1); } // the map's bands and colours, without its lines
    else { const X = (2 * (x + .5) / n - 1) / .94, Y = (1 - 2 * (y + .5) / n) / .94, q = X * X + Y * Y; if (q > 1) c = P.sand;
      else { const Z = Math.sqrt(1 - q), w = at((Math.atan2(X, Z) / Math.PI + .5) * (n - 1), (Math.acos(Y) / Math.PI) * (n - 1)); c = ramp(BALL, w); if (Math.abs(Y) + .10 * w > .90) c = P.chalk; const l = Math.max(0, X * sun[0] + Y * sun[1] + Z * sun[2]); c = c.map(k => k * (.05 + 1.15 * l)); } }
    for (let k = 0; k < 3; k++) o[4 * i + k] = Math.max(0, Math.min(255, Math.round(255 * Math.sqrt(c[k])))); o[4 * i + 3] = small ? 255 : Math.round(255 * a); }
  return o;
}
/** The five little pictures: the mean of sixteen heights for each dot. */
export function thumbs(h, n, tilt, m = 64) { const k = n / m, q = new Float64Array(m * m); for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { let s = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) s += h[Math.floor((y + (j + .5) / 4) * k) * n + Math.floor((x + (i + .5) / 4) * k)]; q[y * m + x] = s / 16; } const z = level(q, m, tilt), sand = new Uint8Array(4 * m * m), g = (x, y) => q[Math.min(m - 1, y) * m + Math.min(m - 1, x)];
  for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { const s = Math.max(.12, Math.min(1.1, .62 + (g(x + 1, y) - g(x, y)) * m * 1.1)); [225, 188, 128].forEach((v, i) => { sand[4 * (y * m + x) + i] = v * Math.min(1, s); }); sand[4 * (y * m + x) + 3] = 255; }
  return { m, sand, ...Object.fromEntries(['planet', 'clouds', 'mountain', 'map'].map(v => [v, paint(v, z, m, true)])) }; }
