// The 1991 Fractal Forgeries pictures: one field of heights seen as a planet, clouds, mountains or a contour map, in the four small
// boxes in 16 colours and full screen in 256, with the line graph above them. The 1991 buttons and sliders are left out.
//
// Follows "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, released by
// them under the GNU GPL version 3 (github.com/rudyrucker/chaos). This file is a derived work under the same licence.
// Source files followed, in Fractal_Landscapes: MAIN.C (keys, the four boxes), SYNTH.C (the field), JMTNLINE.C (the line graph),
// PLANET.C, CLOUDS.C, PURE.C and MOUNTS.C (the pictures, by John Walker with Josh Gordon), DITHER.C, SLIDER.C, FILES.C, RENDER.C.
//
// How fill.js came about: the polygons of the mountains are filled by a function of our own. It was written by someone who worked only from a
// description of the task and from pixels of the running program, and who did not see ZASTER.C, the file that does this in the original. A first
// version of ours did follow ZASTER.C, and it has been taken out completely.
//
// On the rights: SourceReadMe.txt in that repository, by Rudy Rucker (1998 and 2017), says that Autodesk transferred its rights in the product to
// James Gleick when it went out of print, in about 1992, that Gleick agreed to a free release under a GNU licence, and that the code is released under
// the GNU General Public License, version 3. Some of the old files still begin with Autodesk's notice of 1990; the release came after it.
import { sin, cos } from '../../attractors/x1991/sine91.js';
import { FILES } from '../model/forge91.js';
import { fill } from './fill.js';
export { FILES };

const int = Math.trunc, f32 = Math.fround, PI2 = 2 * Math.PI;
export const LEFT = 279, W = 361, H = 480;                       // the right-hand part of the 640 by 480 screen
export const BOXES = [[279, 120, 458, 298], [459, 120, 639, 298], [279, 299, 458, 479], [459, 299, 639, 479]];
export const VIEWS = ['planet', 'clouds', 'mountain', 'contour'], MESH = [8, 16, 32, 64], TERMS = [2, 4, 8, 16, 32, 64];
const hex = s => Array.from({ length: s.length / 6 }, (_, i) => [0, 2, 4].map(k => parseInt(s.slice(6 * i + k, 6 * i + k + 2), 16)));
const css = c => '#' + c.map(v => (v << 2 | v >> 4).toString(16).padStart(2, '0')).join('');     // six bits a channel, as the screen showed them
// The sixteen colours of the panel, and the colours of the mountains, which are a table in the original.
export const PALETTE = ['#000000', '#ff5555', '#ffff55', '#55ff55', '#55ffff', '#5555ff', '#ff55ff', '#ffffff', '#555555', '#aa0000', '#aaaa00', '#00aa00', '#00aaaa', '#0000aa', '#aa00aa', '#aaaaaa'];
const MOUNTAIN = hex('00000000003f01013f02023f03033f04043f05053f06063f07073f08083f09093f0a0a3f0b0b3f0c0c3f0d0d3f0e0e3f0f0f3f10103f11113f12123f13133f14143f15153f16163f17173f' +
  '18183f19193f1a1a3f1b1b3f1c1c3f1d1d3f1e1e3f1f1f3f20203f21213f22223f23233f24243f25253f26263f27273f28283f29293f2a2a3f2b2b3f2c2c3f2d2d3f2e2e3f2f2f3f30303f' +
  '31313f32323f33333f34343f35353f36363f37373f38383f39393f3a3a3f3b3b3f3c3c3f3d3d3f3e3e3f3f3f3f0000000000000000000000001a10072014090a0f2d060c06080f07091308' +
  '0c17080e1b080f1e081221091324090b0e020d1104101604111a04121d051320051524051527050f10030f1305111805141c051521051723051727051b2a050f1005121505131a05151d05' +
  '1721051923051b27051d2a05110e051313051420051724051a27061a29061d2d06203106111805141d051522051726061b28061b2c061f30061f3306111805151d051722051825061b2906' +
  '1c2c062030062133060f1604131a051420051825051929051b2b061f2e062031060f1603131b04141f041724051929051d2c061e3006213207101b05121e061423061826061a2a061f2e06' +
  '203206213207101a05121e06152306172706192b061a2e061c3107223307111d06122206142706192b07192f071d32071f33072334070e1a07131f06142306172706172b061a2f061e3206' +
  '2035060d17060e1c061421061725061728061a2d061e2f062133061c28101a29111e2a131f2c14232c18232d19242f1b2a301c202819222b1a252c1c282e1f2a2f212f3124333125343125' +
  '2a1f1a2c211b2d241d2f261f302821322b24342d26352f281f1a19241d1c28221f2a26232d28262f2b28322e2b332f2d23211f2826242d2b28312f2c35322f3836323c39353f3c38232323' +
  '2828282d2d2d3131313535353838383c3c3c3f3f3f000000000000000000000000000000000000000000000000003c3c00393b00373b00353b00323a002f3a002d3a002a39002739002439' +
  '002138001d38001938001437000e37000037');
const CLOUD = Array.from({ length: 256 }, (_, i) => i > 0 && i < 65 ? [i - 1, i - 1, 63] : [0, 0, 0]);
const CONTOUR = [7, 6, 5, 1, 4, 3, 8, 2, 9, 12, 13, 10, 11, 14, 15];                               // meant to run from dark to light; see the faults
const MIX = [0, 1, 3, 2, 5, 6, 4, 7], DOTS = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const rainbow = i => {                                           // hue from red to blue
  const lh = int(int(i * 24000 / 255) * 10000 / 6000), k = int(lh / 10000), f = lh % 10000, q = int(10000 * (10000 - f) / 10000), t = int(10000 * (10000 - (10000 - f)) / 10000);
  return [[10000, t, 0], [q, 10000, 0], [0, 10000, t], [0, q, 10000], [t, 0, 10000]][k].map(v => int(0.5 + 63 * Math.pow(v / 10000, 1 / 1.75)));
};
// The six by six by six colour cube of the full-screen planet, with its 16 by 16 pattern of thresholds.
const CUBE = (() => {
  const n = 51, gamma = v => int(0.5 + 255 * Math.pow(v / 255, 1 / 1.75)), D = [[0, 14, 3, 13], [11, 5, 8, 6], [12, 2, 15, 1], [7, 9, 4, 10]], order = [], fact = (n - 2) / 16;
  const pal = Array.from({ length: 256 }, (_, i) => i >= 250 ? [0, 0, 0].fill(int(63 * (i - 250) / 5)) : i < 216 ? [i % 6, int(i / 6) % 6, int(i / 36) % 6].map(k => int(gamma(k * n) * 63 / 255)) : [0, 0, 0]);
  for (let y = 0; y < 16; y++) order.push(Array.from({ length: 16 }, (_, x) => int(0.5 + D[y & 3][x & 3] * fact + D[y >> 2][x >> 2] / 16 * fact)));
  return { pal, order, level: (v, d) => int(v / n) + (v % n > d ? 1 : 0) };
})();
export const FULL = { planet: CUBE.pal.map(css), clouds: CLOUD.map(css), mountain: MOUNTAIN.map(css), contour: Array.from({ length: 256 }, (_, i) => css(i ? rainbow(i - 1) : [0, 0, 0])) };
const dither = ([r, g, b], x, y) => { const d = DOTS[x & 3][y & 3], on = v => int(15 * v / 255) > d; return MIX[(on(r) ? 1 : 0) | (on(g) ? 2 : 0) | (on(b) ? 4 : 0)]; };

class Dice {
  constructor(seed) { this.s = seed >>> 0; }
  next() { this.s = (Math.imul(this.s, 0x015A4E35) + 1) >>> 0; return (this.s >>> 16) & 0x7fff; }
  bell() { const a = Math.sqrt(12), t = this.next() + this.next() + this.next() + this.next(); return 2 * a / (4 * 32767) * t - a; }
}
// The Fourier transform of Numerical Recipes, as the original calls it. d: pairs of numbers, one after another; stride and count of each row.
function fourier(d, n, rows, single) {
  const put = single ? f32 : v => v;
  for (const [step, starts] of rows) for (const s of starts) {
    for (let i = 0, j = 0; i < n; i++) { if (j > i) for (const k of [0, 1]) { const a = s + i * step + k, b = s + j * step + k, t = d[a]; d[a] = d[b]; d[b] = t; } let m = n >> 1; while (m >= 1 && j & m) { j ^= m; m >>= 1; } j |= m; }
  }
  for (const [step, starts] of rows) for (let half = 1; half < n; half *= 2) {
    const th = -6.28318530717959 / (2 * half), w = sin(0.5 * th), pr = -2 * w * w, pi = sin(th); let wr = 1, wi = 0;
    for (let m = 0; m < half; m++) {
      for (const s of starts) for (let i = m; i < n; i += 2 * half) {
        const a = s + i * step, b = a + half * step, tr = put(wr * d[b] - wi * d[b + 1]), ti = put(wr * d[b + 1] + wi * d[b]);
        d[b] = d[a] - tr; d[b + 1] = d[a + 1] - ti; d[a] += tr; d[a + 1] += ti;
      }
      const t = wr; wr = t * pr - wi * pi + wr; wi = wi * pr + t * pi + wi;
    }
  }
}
// The field of heights, n by n, from -1 to 1. p: dimension, power (the exponent itself), n, terms, seed.
export function field({ dimension, power, n, terms, seed }) {
  const a = new Float32Array(2 * n * n), h = 3 - dimension, e = f32(-(h + 1) / 2), dice = new Dice(seed), start = terms / 2, stop = n - start;
  const wave = (i, j) => {
    const phase = PI2 * (dice.next() / 32767), g = dice.bell(), q = i * i + j * j;
    if ((i > start && i < stop) || (j > start && j < stop)) return null;
    const r = !q ? 0 : h === 1 ? g / q : h === 0 ? g / Math.sqrt(q) : Math.pow(q, e) * g;
    return [f32(r * cos(phase)), f32(r * sin(phase))];
  };
  for (let i = 0; i <= n / 2; i++) for (let j = 0; j <= n / 2; j++) {   // the cosine of the first place is written over at once, as in 1991
    const w = wave(i, j); if (!w) continue;
    const o = (((n - i) % n) * n + (n - j) % n) * 2, q = (i * n + j) * 2; a[o] = a[q + 1] = w[0]; a[q + 1] = w[1]; a[o + 1] = -w[1];
  }
  a[n * n + 1] = a[n + 1] = a[n * n + n + 1] = 0;
  for (let i = 1; i < n / 2; i++) for (let j = 1; j < n / 2; j++) {
    const w = wave(i, j); if (!w) continue;
    const o = ((n - i) * n + j) * 2, q = (i * n + n - j) * 2; a[o] = a[q] = w[0]; a[q + 1] = w[1]; a[o + 1] = -w[1];
  }
  const line = Array.from({ length: n }, (_, i) => i);
  fourier(a, n, [[2, line.map(i => 2 * n * i)]], true); fourier(a, n, [[2 * n, line.map(i => 2 * i)]], true);
  const z = new Float32Array(n * n); let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < z.length; i++) { let v = a[2 * i]; if (power !== 1 && v > 0) v = f32(Math.pow(v, power)); z[i] = v; if (v < lo) lo = v; if (v > hi) hi = v; }
  const mean = (lo + hi) / 2, range = (hi - lo) / 2;
  for (let i = 0; i < z.length; i++) z[i] = (z[i] - mean) / range;
  return z;
}
// The line graph: a profile of its own from the same seed, not a cut through the land.
export function profile({ dimension, power, height, n, terms, seed }) {
  const a = new Float64Array(2 * n), dice = new Dice(seed), beta = 2 * (3 - dimension) + 1;
  for (let i = 0, j = 0; i < n / 2; i++) {
    const phase = PI2 * (dice.next() / 32767), g = dice.bell(); if (i >= terms / 2) continue;
    const r = Math.pow(i + 1, -beta / 2) * g; a[j++] = r * cos(phase); a[j++] = r * sin(phase);
  }
  fourier(a, n, [[2, [0]]], false);
  let top = -1e50; const v = Array.from({ length: n }, (_, i) => { let c = -a[2 * i]; if (power !== 1 && c > 0) c = Math.pow(c, power); if (c > top) top = c; return c; });
  return v.map((c, i) => [280 + int(i * 537 / (n - 1)), int(116 - (c < 0 ? 0 : 57 * (c / top)) * height)]);
}

// Each picture is a generator: it paints one row, or a few tiles, and yields. s: { z, n, height, hour, season, turn, down, seed }, all angles
// in radians but turn and down. put(x, y, colour), x and y from the corner of the box. big: full screen in 256 colours.
const blend = (n, size) => Array.from({ length: size }, (_, j) => { const b = (n - 1) * (j / size), f = Math.floor(b); return [f, f + 1 > n - 1 ? 0 : f + 1, b - f]; });
function* smooth(grid, n, w, h, put) {                           // a small grid of numbers, stretched over the picture
  const X = blend(n, w), Y = blend(n, h);
  for (let y = 0; y < h; y++) {
    const [a, b, t] = Y[y], t1 = 1 - t;
    for (let x = 0; x < w; x++) { const [c, d, u] = X[x], u1 = 1 - u; put(x, y, Math.floor(t1 * u1 * grid[a * n + c] + t * u1 * grid[b * n + c] + t * u * grid[b * n + d] + t1 * u * grid[a * n + d] + 0.5)); }
    yield;
  }
}
function* clouds({ z, n, height }, w, h, put, big) {
  const from = -1 + (1 - height / 2) * 2, range = 1 - from, grid = Uint8Array.from(z, r => r < from ? 1 : range !== 0 ? 2 + 62 * ((r - from) / range) : 63);
  yield* smooth(grid, n, w, h, big ? put : (x, y, c) => put(x, y, dither(CLOUD[c], x, y)));
}
function* contour({ z, n }, w, h, put, big) {
  let lo = Infinity, hi = -Infinity; for (const v of z) { if (v < lo) lo = v; if (v > hi) hi = v; }
  yield* smooth(Uint8Array.from(z, r => (r - lo) / (hi - lo) * (big ? 254 : 14)), n, w, h, (x, y, c) => put(x, y, big ? c + 1 : CONTOUR[c]));
}
function groundColours(height) {
  let sea = int((2 - height) * 128); const land = Math.max(255 - sea, 2), half = int(land / 2); sea = Math.max(sea, 2);
  return [sea, Array.from({ length: 256 }, (_, i) => {
    const v = i - sea;
    if (v >= 0) return (v < int(land / 8) ? [255 - v / (land / 8) * 192, 255 - v / (land / 8) * 128, 255 - v / (land / 8) * 255] : v < half ? [v / (land / 2) * 255, 128, 0]
      : [255 - (v - half) / half * 126, 128 - (v - half) / half * 50, 0]).map(q => int(q) & 255);
    const hs = int(sea / 2), c = i > hs ? int((i - hs) / hs * 255) & 255 : 0; return [c, c, int(64 + i / sea * 191)];
  })];
}
function* planet({ z, n, height, hour, season, seed, old }, w, h, put, big) {
  const [sea, colour] = groundColours(height), wide = big ? 1.2 : 1, grid = Uint8Array.from(z, r => 1 + 254 * (r + 1) / 2), dice = new Dice(seed), thick = Math.sqrt(1.03 * 1.03 - 1);
  const sun = [sin(hour) * cos(season), old ? sin(season) : sin(hour) * sin(season), cos(hour) * cos(season)], cx = int(w / 2), cy = int(h / 2);
  const X = Array.from({ length: w }, (_, j) => { const b = n * (j / (w * wide - 1)); let f = Math.floor(b); if (f > n - 1) f = 0; return [f, f + 1 > n - 1 ? 0 : f + 1, b - f]; });
  if (old) for (let i = 0; i < 10250; i++) dice.next();           // the stored picture had its stars after the field had used the dice
  for (let i = 0; i < h; i++) {
    const by = (n - 1) * (i / (h - 1)), a = Math.floor(by), b = a + 1, t = by - a, t1 = 1 - t, dy = 2 * ((cy - i) / h), sy = sun[1] * dy, sz = sun[2] * Math.sqrt(1 - dy * dy);
    const ice = 15 * (Math.abs(i / (h - 1) - 0.5) - 0.4), reach = int(cy * Math.abs(cos(Math.asin(i / (h - 1) * 2 - 1))) * wide);
    for (let j = Math.max(0, cx - reach); j < Math.min(w, cx + reach + 1); j++) {
      const [c, d, u] = X[j], u1 = 1 - u, r = t1 * u1 * grid[a * n + c] + (t ? t * u1 * grid[b * n + c] + t * u * grid[b * n + d] : 0) + t1 * u * grid[a * n + d];
      let rgb = colour[int(r)] || [0, 0, 0]; if (1 - Math.max(0, ice + (r - sea) / sea) < 0.866) rgb = [255, 255, 255];
      const dx = 2 * ((cx - j) / (h * wide)); let light = sun[0] * dx + sy + sz * Math.sqrt(1 - dx * dx); if (light < 0) continue;
      light = Math.min(1, light); const s = Math.min(1, Math.sqrt(dx * dx + dy * dy)), q = s * s, air = (Math.sqrt(1.03 * 1.03 - q) - Math.sqrt(1 - q)) / thick;
      rgb = rgb.map((v, k) => int(int(v * (1 - air) + (k < 2 ? 127 : 255) * air) * light));
      put(j, i, big ? CUBE.level(rgb[0], CUBE.order[j & 15][i & 15]) + 6 * CUBE.level(rgb[1], CUBE.order[j & 15][i & 15]) + 36 * CUBE.level(rgb[2], CUBE.order[j & 15][i & 15]) : dither(rgb, j, i));
    }
    const star = j => { if (STAR(dice) < 3) put(j, i, big ? 250 + dice.next() % 6 : 7); };
    for (let j = 0; j < cx - (reach + 10); j++) star(j);
    for (let j = cx + reach + 10; j < w; j++) star(j);
    yield;
  }
}
const STAR = dice => int(dice.next() * 1000 / 32768);

// Mountains: every square of the mesh as two triangles, and then two cut walls, painted into a buffer of depths.
const times = (a, b) => a.map(r => [0, 1, 2, 3].map(k => { let s = 0; for (let j = 0; j < 4; j++) s += r[j] * b[j][k]; return s; }));
const same = () => [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => +(i === j))), move = (x, y, z) => { const m = same(); m[3] = [x, y, z, 1]; return m; };
const spin = (deg, p, q) => { const m = same(), t = deg * (Math.PI / 180); m[p][p] = m[q][q] = cos(t); m[p][q] = -sin(t); m[q][p] = sin(t); return m; };
const through = (v, m) => { const o = [0, 1, 2, 3].map(i => { let s = 0; for (let j = 0; j < 4; j++) s += v[j] * m[j][i]; return s; }); return [o[0] / o[3], o[1] / o[3], o[2] / o[3]]; };
function* mountain({ z, n, height, turn, down, shift }, w, h, put, big) {
  const tall = int(0.75 * (big ? 200 : h)), at = (i, j) => { const v = z[i * n + j]; return v > 0 ? v * height : v; }, U = i => i / (n - 1);
  let m = times(move(0.5, 0.5, 0), same()); m = times(spin(down, 1, 2), m); m = times(spin(turn, 0, 1), m); m = times(move(-0.5, -0.5, 0), m);
  const lo = [1e50, 1e50, 1e50], hi = [-1e50, -1e50, -1e50], grow = p => p.forEach((v, k) => { if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; });
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) grow(through([U(i), U(j), Math.max(0, at(i, j)), 1], m));
  const corners = [[0, 0], [0, 1], [1, 0], [1, 1]]; for (const [i, j] of corners) grow(through([i, j, 0, 1], m));
  const sx = (w - 1) / (hi[0] - lo[0]), sy = (tall - 1) / (hi[1] - lo[1]), sz = 65000 / (hi[2] - lo[2]), scale = Math.min(sx, sy), size = same(); size[0][0] = sx; size[1][1] = sy; size[2][2] = sz;
  m = times(m, times(move(-lo[0], -lo[1], -lo[2]), size));
  const base = corners.map(([i, j]) => through([i, j, 0, 1], m)[2]), near = base.indexOf(Math.max(...base)), depth = new Int32Array(w * tall).fill(-1), ink = new Uint8Array(w * tall);
  const flat = big ? (x, y, c) => put(x, 199 - y, c) : (x, y, c) => { ink[y * w + x] = c; };
  const tile = (four, wall) => {
    const under = four.map(p => p[2] < 0 ? p[2] : 0), up = four.map(p => [p[0], p[1], p[2] < 0 ? 0 : p[2]]), P = up.map(p => through([...p, 1], m)); let c = wall;
    if (!wall) {
      const e = 20 * (up[0][2] + up[1][2] + up[2][2] + up[3][2]) / 4;
      if (e === 0) c = int(240 - 15 * ((under[0] + under[1] + under[2] + under[3]) / 4));
      else { const q = [scale, scale, sz], a = P[0].map((v, k) => (v - P[1][k]) / q[k]), b = P[2].map((v, k) => (v - P[1][k]) / q[k]), nx = a[1] * b[2] - a[2] * b[1], ny = a[2] * b[0] - a[0] * b[2], nz = a[0] * b[1] - a[1] * b[0];
        c = Math.min(231, Math.max(72, 72 + Math.floor(e) * 8 + Math.floor(7 * Math.abs(nz * (1 / Math.sqrt(nx * nx + ny * ny + nz * nz))) + 0.5))); }
    }
    const p = P.map(q => [int(q[0]), int(q[1]), wall ? 65535 : int(q[2])]);
    if (!wall) { fill(p.slice(0, 3), c, depth, w, tall, flat); fill([p[0], p[2], p[3]], c, depth, w, tall, flat); }
    else if (p[1][0] === p[2][0] && p[1][1] === p[2][1]) fill([p[0], p[1], p[3]], c, depth, w, tall, flat); else fill(p, c, depth, w, tall, flat);
  };
  let count = 0;
  for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) { tile([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]].map(([i, j]) => [U(i), U(j), at(i, j)])); if (big && !(++count & 15)) yield; }
  const cut = (i, j, a, b, c) => tile([[U(i), U(j), 0], [U(a), U(b), 0], [U(a), U(b), at(a, b)], [U(i), U(j), at(i, j)]], c), L = n - 1; let dark = 0;
  if (near === 0 || near === 2) for (let x = 0; x < L; x++) cut(x, 0, x + 1, 0, 70);
  if (near === 1 || near === 3) { dark++; for (let x = 0; x < L; x++) cut(x, L, x + 1, L, 70 - dark); }
  if (near === 0 || near === 1) { dark++; for (let y = 0; y < L; y++) cut(0, y, 0, y + 1, 70 - dark); }
  dark++; if (near === 2 || near === 3) for (let y = 0; y < L; y++) cut(L, y, L, y + 1, 70 - dark);
  if (big) return;
  for (let y = 0; y < tall; y++) { for (let x = 0; x < w; x++) { const c = ink[y * w + x]; if (c) put(x, h - 1 - y, dither(MOUNTAIN[c], x + shift, y)); } yield; }   // the dots count from the edge of the screen
}
const PAINT = { planet, clouds, mountain, contour };
const round2 = (v, lo, hi) => int((Math.min(hi, Math.max(lo, v)) + 0.0005) * 100) / 100;         // a slider holds two decimals, cut off
const SLIDERS = { dimension: [2, 3], height: [0, 2], power: [0, 2] };

// The numbers the program starts with, written out in MAIN.C with six digits.
const OPENING = { dimension: 2.6, height: 1, power: 0.822119, mesh: 3, terms: 3, seed: 25712, hour: 0.785398, season: 0.331613, turn_: 30, down: 30 };

export class Forge91 {
  // ready: paint the four pictures of the opening screen at once, as the original read them from a file
  constructor(ready = true) {
    this.size = [W, H]; this.fb = this.small = new Uint8Array(W * H); this.palette = PALETTE; this.stopped = false; this.box = 0; this.changed = true; this.clock = 0;
    this.sliders = { dimension: 2.6, height: 1, power: 0.6 }; this.held = [0, 0, 0, 0].map(() => ({ ...OPENING })); this.loaded = null; this.job = null; this.full = null; this.at = 'dimension'; this.thing = 'clouds';
    Object.assign(this, OPENING); this.rect(279, 0, 639, 119, 8); this.frames(); this.graph();
    if (ready) { VIEWS.forEach((v, i) => { this.box = i; this.show(v, true); this.finish(); }); this.box = 0; this.frames(); this.views = [...VIEWS]; }
  }
  numbers(f) { return { dimension: f.dimension, height: f.height, power: Math.exp(f.power) - 1, mesh: MESH.indexOf(f.mesh), terms: TERMS.indexOf(f.terms), seed: f.seed, hour: f.hour * PI2 / 24, season: f.season * PI2 / 360, turn_: f.azimuth, down: 90 - f.elevation }; }
  get now() { return { dimension: this.dimension, height: this.height, power: this.power, n: MESH[this.mesh], terms: TERMS[this.terms], seed: this.seed, hour: this.hour, season: this.season, turn: this.turn_, down: this.down }; }
  dot(x, y, c) { if (x >= LEFT && x < 640 && y >= 0 && y < 480) this.small[y * W + x - LEFT] = c; }
  rect(x0, y0, x1, y1, c) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) this.dot(x, y, c); }
  frames() { BOXES.forEach(([a, b, c, d], i) => { const k = i === this.box ? 7 : 8; this.rect(a, b, c, b, k); this.rect(a, d, c, d, k); this.rect(a, b, a, d, k); this.rect(c, b, c, d, k); }); }
  graph() {
    this.rect(279, 0, 639, 119, 8); const p = profile(this.now);
    for (let i = 1; i < p.length; i++) {
      const down = p[i][1] > p[i - 1][1]; let [x, y] = p[down ? i - 1 : i]; const [u, v] = p[down ? i : i - 1], dx = Math.abs(u - x), dy = Math.abs(v - y), sx = Math.sign(u - x), sy = Math.sign(v - y); let e = dx > dy ? 2 * dy - dx : 2 * dx - dy;
      for (;;) { if (y < 120) this.dot(x, y, 11); if (x === u && y === v) break; if (dx > dy) { if (e > 0) { y += sy; e -= 2 * dx; } x += sx; e += 2 * dy; } else { if (e > 0) { x += sx; e -= 2 * dy; } y += sy; e += 2 * dx; } }
    }
  }
  heights() { if (this.changed) { this.z = field(this.now); this.zn = MESH[this.mesh]; } this.changed = false; return this.z; }
  // F4 to F7: a picture in the chosen box, from the numbers of now. The heights are worked out again only when the program noticed a change.
  show(view, old = false) {
    const [a, b, c, d] = BOXES[this.box]; this.rect(a, b, c, d, 0); this.frames(); this.held[this.box] = this.keep();
    this.job = PAINT[view]({ ...this.now, z: this.heights(), shift: a + 1, old }, c - a - 1, d - b - 1, (x, y, k) => this.dot(a + 1 + x, b + 1 + y, k), false); this.drawing = view; if (this.views) this.views[this.box] = view;
  }
  render(view) {
    this.size = [320, 200]; this.tall = true; this.fb = this.full = new Uint8Array(64000); this.palette = FULL[view]; this.drawing = this.thing = view;
    this.job = PAINT[view]({ ...this.now, z: this.heights(), }, 320, 200, (x, y, c) => { if (y >= 0) this.full[y * 320 + x] = c; }, true);
  }
  back() { this.size = [W, H]; this.tall = false; this.fb = this.small; this.palette = PALETTE; this.full = null; this.job = null; }
  keep() { const { dimension, height, power, mesh, terms, seed, hour, season, turn_, down } = this; return { dimension, height, power, mesh, terms, seed, hour, season, turn_, down }; }
  // which box, if any, a place on the picture belongs to
  spot(x, y) { return this.full ? null : 1 + BOXES.findIndex(([a, b, c, d]) => x + LEFT >= a && x + LEFT <= c && y >= b && y <= d) || null; }
  turn() { if (!this.job) return; if (this.job.next().done) this.job = null; }
  finish() { while (this.job) this.turn(); }
  read() { this.dimension = this.sliders.dimension; this.height = this.sliders.height; this.power = Math.exp(this.sliders.power) - 1; this.graph(); }
  slide(name, by) { this.sliders[name] = round2(this.sliders[name] + by, ...SLIDERS[name]); this.at = name; }
  loadFile(name) {                                               // the program does not notice that the heights must be worked out again
    const f = FILES[name]; if (!f) return false; Object.assign(this, this.numbers(f)); this.loaded = name;
    for (const k in SLIDERS) this.sliders[k] = round2(f[k], ...SLIDERS[k]); this.graph(); return true;
  }
  // An arrow key on a slider moves it, and the graph, but does not count as a change. The buttons under the slider do.
  key(k) {
    const cut = !!this.job; this.job = null; if (cut) this.changed = true;                       // any key breaks a picture off
    if (this.full) { this.back(); return; }
    if (k === 'F4' || k === 'F5' || k === 'F6' || k === 'F7') return this.show(VIEWS[k[1] - 4]);
    if (k === 'm' || k === 'M') { this.mesh = (this.mesh + (k === 'M' ? 1 : 3)) & 3; this.changed = true; return this.read(); }
    if (k === 't' || k === 'T') { this.terms = (this.terms + (k === 'T' ? 1 : 5)) % 6; this.changed = true; return this.read(); }
    if (k === 'z' || k === 'Z') { const d = new Dice(Math.imul(int(this.clock * 18.2), 0xF37C) & 0xffff); for (let i = 0; i < 7; i++) d.next(); this.seed = d.next(); this.changed = true; return this.read(); }
    if (k === 'left' || k === 'right') { this.slide(this.at, k === 'left' ? -0.01 : 0.01); return this.read(); }
    if (k === 'less' || k === 'more') { this.slide(this.at, k === 'less' ? -0.1 : 0.1); this.changed = true; return this.read(); }
    if (k === 'at-f' || k === 'at-h' || k === 'at-p') { this.at = { f: 'dimension', h: 'height', p: 'power' }[k[3]]; return; }
    if (k === 'r' || k === 'R') return this.render(this.thing);
    if (/^box[1-4]$/.test(k)) { this.box = k[3] - 1; return this.frames(); }
  }
}
