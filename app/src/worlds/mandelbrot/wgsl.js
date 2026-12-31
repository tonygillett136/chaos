export const LAYERS = 6, REACH = 6.8;                          // sheets kept; half the width of the height map laid over the view
import { HASH, FULLSCREEN, TONE, GRAIN as FINE, ACROSS as MANY, JITTER } from './borrowed.js';
/** How fine the ground is: grains a side, a grain's width, points a side of the height map. A bed is as wide in both. For a small screen: a third fewer grains each way, and each half as wide again. */
export const FULL = { N: MANY, GRAIN: FINE, M: 1792 }, SMALL = { N: 1216, GRAIN: FINE * MANY / 1216, M: 1216 };
export const shaders = ({ N, GRAIN, M }) => {
const BED = `const GRAIN = ${GRAIN}; const N = ${N}.; const NI = ${N}; const H = ${GRAIN * N / 2};\n`;

// ---------- the shore, one grain at a time: model/deep.js `pixel32`, in the chip's own 32 bits.
// A grain's record: log2 of the smooth count, distance to the set in grains, steps, 1 if it never left.
const FIELD = BED + HASH + /* wgsl */`
struct F { at: vec4f, turn: vec4f, how: vec4u, law: vec4f, pair: vec4f };            // offset of the bed's middle from the orbit's own c, x and y; how much of the plane one bed unit is; the same for one grain. cos, sin. most steps, orbit's length, first row
// how.w odd: not the Mandelbrot set but two Julia sets side by side, from the column of half of it (without its last bit). law: their two c's; pair: plane to a bed unit, how far each lies from the middle, plane to a grain.
@group(0) @binding(0) var<uniform> f: F;
@group(0) @binding(1) var<storage, read> Z: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> o: array<vec2f>;      // what is kept of a grain: grains to the set (-1: black), its smooth count
fn record(v: vec4f) -> vec2f { return vec2f(select(v.y, -1., v.w > 0.), v.z); }
@group(0) @binding(3) var<storage, read> T: array<vec4f>;      // the leaps, as model/leaps.js lays them: heads (w: where a level begins), then two for each rule
// On a tall screen the two lie one above the other (pair.w: 1), the first on top.
fn side(p: vec2f) -> f32 { return select(p.x, -p.y, f.pair.w > 0.); }
// Each half belongs to one set; near the middle the open sand of one passes into that of the other, so that no line shows.
fn other(p: vec2f) -> vec4f { let e = side(p); let me = half(p, e > 0.); let far = abs(e) / select(.9, .35, f.pair.w > 0.); if (far >= 1. || me.w == 1.) { return me; } let you = half(p, e <= 0.); if (you.w == 1.) { return me; } let k = .5 + .5 * smoothstep(0., 1., far); return vec4f(mix(you.x, me.x, k), mix(you.y, me.y, k), me.zw); }
// Dust (turn.x, turn.y: how far the left and the right set have gone to pieces; at.z: the count at which its shore begins). Nothing in it holds to anything: the shore and all within are crumbs, the larger the nearer the set passes, and between them the bed is bare and dark.
fn crumb(p: vec2f, me: vec4f) -> vec4f {
  let right = side(p) > 0.; let gone = select(f.turn.x, f.turn.y, right); if (gone <= 0. || me.w == 1. || me.z < f.at.z) { return me; } let S = 11. * GRAIN; let b = floor(p / S);
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let c = b + vec2f(f32(x), f32(y)); let r = hs(c + vec2f(5000., 900.)); let at = (c + .5 + (r - .5) * .95) * S; let D = half(at, right); if (D.w == 1. || (D.z < f.at.z && gone >= 1.)) { continue; }
    let speck = (.20 + .26 * hs(c + vec2f(80., 7000.)).x) * clamp((60. - D.y) / 36., 0., 1.); if (distance(p, at) < S * mix(1.1, speck, gone)) { return me; } } }
  return vec4f(0., 0., 0., 1.);
}
fn half(p: vec2f, right: bool) -> vec4f {
  let c = select(f.law.xy, f.law.zw, right); let to = select(-f.pair.y, f.pair.y, right); var z = (p - select(vec2f(to, 0.), vec2f(0., -to), f.pair.w > 0.)) * f.pair.x + f.at.xy; var D = vec2f(f.pair.z, 0.); var q = dot(z, z); var kept = z;      // a point that comes back to exactly where it was goes round for ever: black, and there is no need to count to the end
  for (var n = 1u; n <= f.how.x; n++) { D = 2. * vec2f(z.x * D.x - z.y * D.y, z.x * D.y + z.y * D.x); z = vec2f(z.x * z.x - z.y * z.y, 2. * z.x * z.y) + c; q = dot(z, z); if (q > 1e6) { let l = .5 * log(q); let nu = max(f32(n) + 1. - log2(l / .69314718), 1.); return vec4f(log2(nu), 2. * sqrt(q) * l / length(D), nu, 0.); } if (all(z == kept)) { break; } if ((n & (n - 1u)) == 0u) { kept = z; } }
  return vec4f(0., 0., 0., 1.);
}
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  let row = g.y + f.how.z; let two = (f.how.w & 1u) == 1u; let col = g.x + select(u32(f.law.w), f.how.w >> 1u, two); if (col >= u32(NI) || row >= u32(NI)) { return; }
  let id = vec2f(f32(col), f32(row)) - N * .5; let p = (id + .5 + (hs(id) - .5) * ${JITTER}) * GRAIN;
  if (two) { o[row * u32(NI) + col] = record(crumb(p, other(p))); return; }
  let c = f.at.xy + vec2f(p.x * f.turn.x - p.y * f.turn.y, p.x * f.turn.y + p.y * f.turn.x) * f.at.z;
  // well inside the small copy's own heart, or the disc beside it: black, without counting (tests/heart.mjs)
  if (f.law.z > 0.) { let q = vec2f(c.x * f.law.x - c.y * f.law.y, c.x * f.law.y + c.y * f.law.x); let r = vec2f(1. - 4. * q.x, -4. * q.y); let l = length(r); let root = vec2f(sqrt(max(0., .5 * (l + r.x))), sqrt(max(0., .5 * (l - r.x)))); if (length(vec2f(1. - root.x, root.y)) < .97 || length(q + vec2f(1., 0.)) < .2425) { o[row * u32(NI) + col] = vec2f(-1., 0.); return; } }
  var d = vec2f(0.); var D = vec2f(0.); var z = vec2f(0.); var m = 0u; let end = f.how.y; let unit = f.at.w; var out = vec4f(0., 0., 0., 1.);
  var n = 0u; let levels = i32(f.turn.z); var round = 0u; var kept = vec2f(0.); var wide = 0.;
  var work = 0; let enough = i32(f.turn.w);                        // while the view moves, a grain that has cost so many leaps is taken for black: a strip lasts as long as its slowest grain
  while (n < f.how.x) {
    work++; if (enough > 0 && work > enough) { break; }
    var L = 0u; if (m > 0u) { let j = m - 1u; let big = max(abs(d.x), abs(d.y)); var l = levels; if (j > 0u) { l = min(levels, i32(countTrailingZeros(j))); }
      for (; l > 0; l--) { let long = 1u << u32(l); if (m + long > end || n + long > f.how.x) { continue; } let i = 2u * (u32(T[2 * (l - 1)].w) + (j >> u32(l))); if (big >= T[i + 1u].x) { continue; }
        let r = T[i]; d = vec2f(r.x * d.x - r.y * d.y + r.z * c.x - r.w * c.y, r.x * d.y + r.y * d.x + r.z * c.y + r.w * c.x); D = vec2f(r.x * D.x - r.y * D.y + r.z * unit, r.x * D.y + r.y * D.x + r.w * unit); L = long; break; } }
    if (L == 0u) { D = 2. * vec2f(z.x * D.x - z.y * D.y, z.x * D.y + z.y * D.x) + vec2f(unit, 0.); let a = 2. * Z[m] + d; d = vec2f(a.x * d.x - a.y * d.y, a.x * d.y + a.y * d.x) + c; L = 1u; }
    n += L; m += L; z = Z[m] + d; let q = dot(z, z);
    if (q > 1e6) { let l = .5 * log(q); let nu = max(f32(n) + 1. - log2(l / .69314718), 1.); out = vec4f(log2(nu), 2. * sqrt(q) * l / length(D), nu, 0.); break; }
    let near = q < dot(d, d); if (m == end && !near) { let last = dot(Z[end], Z[end]); if (last < 1e4 && last > 1e-6 * dot(d, d)) { break; } }      // the orbit ends here, away from nought: model/leaps.js, lost
    if (near || m == end) { d = z; m = 0u; round++; let e = abs(d); wide = max(wide, max(e.x, e.y)); let g = abs(d - kept); if (round > 2u && max(g.x, g.y) < 1e-4 * wide) { break; } if ((round & (round - 1u)) == 0u) { kept = d; } }   // come round: black
  }
  o[row * u32(NI) + col] = record(out);
}`;

// ---------- laying a sheet, once its grains are worked out: how far is each from glass (in grains, up to 40)?
// Only grains with company count as glass: a lone one would open a pit that the next sheet could not find again.
const SEED = BED + /* wgsl */`
@group(0) @binding(0) var<storage, read> f: array<vec2f>; @group(0) @binding(1) var o: texture_storage_2d<r32uint, write>;
fn glass(p: vec2i) -> f32 { let q = clamp(p, vec2i(0), vec2i(NI - 1)); return select(0., 1., f[q.y * NI + q.x].x < 0.); }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  let p = vec2i(g.xy); var n = 0.; let me = glass(p); if (me > 0.) { for (var y = -2; y <= 2; y++) { for (var x = -2; x <= 2; x++) { n += glass(p + vec2i(x, y)); } } }
  textureStore(o, p, vec4u(pack2x16float(select(vec2f(900.), vec2f(0.), n >= 8.))));
}`;
const FLOOD = step => BED + /* wgsl */`
@group(0) @binding(0) var a: texture_2d<u32>; @group(0) @binding(1) var o: texture_storage_2d<r32uint, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  let p = vec2i(g.xy); var best = vec2f(900.); var d = 1e9;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let s = vec2i(x, y) * ${step}; let q = p + s; if (any(q < vec2i(0)) || any(q >= vec2i(NI))) { continue; } let v = unpack2x16float(textureLoad(a, q, 0).r); if (v.x > 800.) { continue; } let w = v + vec2f(s); let e = dot(w, w); if (e < d) { d = e; best = w; } } }
  textureStore(o, p, vec4u(pack2x16float(best)));
}`;
// The ground a sheet knows, one point to four grains, for it is smoothed anyway: grains to the glass, grains to the set, the step count in two halves that add up to it.
const GROUND = BED + /* wgsl */`
@group(0) @binding(0) var<storage, read> f: array<vec2f>; @group(0) @binding(1) var a: texture_2d<u32>; @group(0) @binding(2) var o: texture_storage_2d<rgba16float, write>; @group(0) @binding(3) var<uniform> u: vec4f;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  var s = vec3f(0.); for (var i = 0; i < 4; i++) { let p = vec2i(g.xy) * 2 + vec2i(i & 1, i >> 1); let me = f[p.y * NI + p.x]; let d = min(length(unpack2x16float(textureLoad(a, p, 0).r)), 40.); let black = me.x < 0.; s += vec3f(select(d, -2.6, d < .5), select(min(me.x, 6e4), 0., black), select(min(me.y - u.y, 65000.), 0., black)); }
  s *= .25; let hi = quantizeToF16(s.z); textureStore(o, g.xy, vec4f(s.xy, hi, s.z - hi));
}`;
// Each grain's colour, taken from a neighbour: most from close by, a few thrown far. Two grains to a point: sixteen bits each, from -16 to 48 octaves of the count.
const GRAINS = BED + HASH + /* wgsl */`
@group(0) @binding(0) var<storage, read> f: array<vec2f>; @group(0) @binding(1) var c: texture_storage_2d<rgba8unorm, write>; @group(0) @binding(2) var<uniform> u: vec4f;
fn colour(p: vec2i) -> vec2f { let r = hs(vec2f(p) + vec2f(311., 47.)); let far = .8 + 5. * pow(r.x, 3.) + 26. * pow(r.x, 22.); let q = clamp(p + vec2i(round(far * vec2f(cos(6.2832 * r.y), sin(6.2832 * r.y)))), vec2i(0), vec2i(NI - 1)); let n = f[q.y * NI + q.x];
  let k = round(clamp((select(log2(max(n.y, 1.)) - u.x, 30., n.x < 0.) + 16.) / 64., 0., 1.) * 65535.); let high = floor(k / 256.); return vec2f(high, k - 256. * high) / 255.; }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) { let p = vec2i(i32(g.x) * 2, i32(g.y)); textureStore(c, g.xy, vec4f(colour(p), colour(p + vec2i(1, 0)))); }`;
const gauss = i => Math.exp(-i * i / .75), total = [-2, -1, 0, 1, 2].reduce((s, i) => s + gauss(i), 0);
const taps = f => [-2, -1, 0, 1, 2].map(i => `s += ${(gauss(i) / total).toFixed(9)} * ${f(i)};`).join(' ');
const smooth = f => BED + /* wgsl */`
@group(0) @binding(0) var a: texture_2d<f32>; @group(0) @binding(1) var o: texture_storage_2d<rgba16float, write>; const E = NI / 2 - 1;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) { let p = vec2i(g.xy); var s = vec4f(0.); ${taps(f)} let nu = s.z + s.w; let hi = quantizeToF16(nu); textureStore(o, p, vec4f(s.xy, hi, nu - hi)); }`;
const SMOOTH_X = smooth(i => `textureLoad(a, vec2i(clamp(p.x + ${i}, 0, E), p.y), 0)`), SMOOTH_Y = smooth(i => `textureLoad(a, vec2i(p.x, clamp(p.y + ${i}, 0, E)), 0)`);

// ---------- every frame
const COMMON = BED + HASH + /* wgsl */`const LAYERS = ${LAYERS}; const REACH = ${REACH}; const MI = ${M};
struct Sheet { turn: vec4f, how: vec4f };                   // a place p of the view is at turn(p) + zw on the sheet; how: its layer, log2 of its grains' size against the usual, what was taken from its counts, its number
struct U {
  view: vec4f,                                              // width, height, exposure, focus distance
  cam: vec4f, tgt: vec4f,                                   // eye, lens; target, blur in pixels
  lamp: vec4f,                                              // elevation, azimuth, fall-off, ambient
  land: vec4f,                                              // height of the plateau, how far the bank runs, height of the shore over the glass, how steep its wall stands
  band: vec4f,                                              // log2 of the count at which each of the two borders lies, cover, how many sheets
  glass: vec4f,                                             // reflection straight down; how many pieces of trail, how many to a ball; how long sand has been running down the walls, seconds
  hang: vec4f,                                              // how long the shutter is open, in frames; -, -; grain's width in pixels
  edge: vec4f,                                              // where the light begins to go, where it is gone, how wide the camera sees
  was: vec4f, wasCam: vec4f, wasTgt: vec4f,                 // where a place of this view lay one frame ago: turn(p) + zw; the camera then; how much of the new frame to take
  jog: vec4f,                                               // this frame's shift within a dot; height and length of the ripples
  bare: vec4f,                                              // the sand under the pigment
  pig: array<vec4f, 3>, deep: vec4f,                        // far, middle, shore; the quiet blue of the valleys. In the fourth places of pig: how far the first and the second Julia set are dust, and whether they lie one above the other
  ball: array<vec4f, 2>,                                    // two polished balls: place and radius (0: none)
  sheet: array<Sheet, ${LAYERS}>,                           // coarse to fine, each an octave finer than the last
  trail: array<vec4f, 32>,                                  // where the balls came down, two places in each, the last first (glass.y: how many places; glass.z: how many belong to one ball)
};
@group(0) @binding(0) var<uniform> u: U;
fn lamp() -> vec3f { let e = u.lamp.x; let a = u.lamp.y; return vec3f(cos(e) * cos(a), sin(e), cos(e) * sin(a)); }
fn on(i: i32, p: vec2f) -> vec2f { let t = u.sheet[i].turn; return vec2f(p.x * t.x - p.y * t.y, p.x * t.y + p.y * t.x) + t.zw; }
fn holds(q: vec2f) -> f32 { return smoothstep(4.95, 4.2, max(abs(q.x), abs(q.y))); }
`;
// The height of the ground over the view, from the two sheets whose grains are nearest the map's own. Distances are stored; heights are worked out afresh at each scale, so nothing jumps.
const COMPOSE = COMMON + /* wgsl */`
@group(0) @binding(1) var ground: texture_2d_array<f32>; @group(0) @binding(2) var o: texture_storage_2d<rgba16float, write>;
// Ripples that lie along the levels of the potential. One step of the count spans .347 of the distance to the set, so a ripple's length is known without looking round.
// Where it would grow past its size on the screen another is let in between: the fall goes on splitting them for ever.
fn ripple(nu: f32, D: f32) -> f32 {
  let x = log2(u.jog.w / (.3466 * D)); let k = floor(x); let f = x - k; let w = f * f * (3. - 2. * f); let q = 6.2832 * fract(nu * exp2(-k)); let h = 6.2832 * fract(nu * exp2(-k - 1.));
  return mix(cos(q) + .22 * cos(2. * q + .9), cos(h) + .22 * cos(2. * h + .9), w);
}
fn height(i: i32, q: vec2f) -> f32 {
  let h = u.sheet[i].how; let G = GRAIN * exp2(h.y); let at = (q / (2. * H) + .5) * N * .5 - .5; let b = floor(at); let t = at - b; let c = clamp(vec2i(b), vec2i(0), vec2i(NI / 2 - 2)); let l = i32(h.x);
  let v = mix(mix(textureLoad(ground, c, l, 0), textureLoad(ground, c + vec2i(1, 0), l, 0), t.x), mix(textureLoad(ground, c + vec2i(0, 1), l, 0), textureLoad(ground, c + vec2i(1, 1), l, 0), t.x), t.y);
  let D = max(v.y, 0.) * G; let d = v.x * G; let top = u.land.z; let wall = select(u.land.w * d, top * (1. - exp(-u.land.w * max(d, 0.) / top)), d > 0.);              // the bank: steep at the glass, easing into the level
  var y = max(wall, -.05) + u.land.x * D / (D + u.land.y) * smoothstep(0., top, wall); let far = smoothstep(.22, .75, D); if (far > 0.) { // ripples belong to the land near the shore: on wide open plains they die away
    y += u.jog.z * far * (1. - .94 * smoothstep(.8, 1.8, D)) * ripple(v.z + v.w, D); }
  // Where every grain has shore in it, distance says nothing. There the land climbs with how long numbers linger, from the outer border to past the inner one.
  let thick = 1. - smoothstep(.03, .2, D); if (thick > 0.) { let nu = v.z + v.w + floor(exp2(h.z) / 4096.) * 4096.; let t = (log2(max(nu, 1.)) - u.band.x) / max(u.band.y - u.band.x, .02); y += u.bare.w * thick * smoothstep(0., top, wall) * smoothstep(-2.2, 1.8, t); } return y;
}
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  let p = ((vec2f(g.xy) + .5) / f32(MI) * 2. - 1.) * REACH; let away = dot(vec3f(p.x, 0., p.y) - u.cam.xyz, normalize(u.tgt.xyz - u.cam.xyz)); if (away < .3 || abs(p.x) > away * u.edge.z + 1.4) { textureStore(o, g.xy, vec4f(0.)); return; } let n = i32(u.band.w); let x = u.sheet[0].how.y + .8; let A = clamp(i32(floor(x)), 0, n - 1); let f = clamp(x - f32(A), 0., 1.);
  var y = 0.; var known = false;
  var from_ = max(A - 1, 0); for (; from_ > 0; from_--) { if (holds(on(from_, p)) >= 1.) { break; } }                        // back to a sheet that covers this place whole
  for (var i = from_; i <= min(A + 1, n - 1); i++) { let q = on(i, p); var k = holds(q); if (i > A) { k *= f * f * (3. - 2. * f); } if (k <= 0.) { continue; } let e = height(i, q); y = select(e, mix(y, e, k), known); known = true; }
  // where a ball came down: a dent in the sand, or on the glass a small heap of spilt grains. The oldest fade.
  let feet = i32(u.glass.y); if (feet > 0) { var dent = 0.; var heap = 0.; for (var i = 0; i < feet; i++) { let two = u.trail[i / 2]; let f = select(two.xy, two.zw, (i & 1) == 1); let e = p - f; let q = dot(e, e); if (q > .03) { continue; } let k = 1. - smoothstep(.55, 1., f32(i % max(i32(u.glass.z), 1)) / max(u.glass.z, 1.)); dent = max(dent, k * (exp(-q / .0030) - .30 * exp(-(sqrt(q) - .10) * (sqrt(q) - .10) / .0006))); heap = max(heap, k * exp(-q / .0011)); }
    if (y > .02) { y = max(y - .036 * dent, .012); } else { y = max(y, .050 * heap - .008); } }
  textureStore(o, g.xy, vec4f(0., 0., 0., y));
}`;
const SHRINK = /* wgsl */`
@group(0) @binding(0) var a: texture_2d<f32>; @group(0) @binding(1) var o: texture_storage_2d<rgba16float, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) { let q = g.xy * 2u; textureStore(o, g.xy, .25 * (textureLoad(a, q, 0) + textureLoad(a, q + vec2u(1, 0), 0) + textureLoad(a, q + vec2u(0, 1), 0) + textureLoad(a, q + vec2u(1, 1), 0))); }`;

// ---------- the picture
const SCENE = COMMON + FULLSCREEN + /* wgsl */`
@group(0) @binding(1) var s: sampler; @group(0) @binding(2) var bed: texture_2d<f32>; @group(0) @binding(3) var grains: texture_2d_array<f32>;
fn uv(p: vec2f) -> vec2f { return p / (2. * REACH) + .5; }
fn ht(p: vec2f) -> f32 { return textureSampleLevel(bed, s, uv(p), 0.).a; }
fn low(p: vec2f, lod: f32) -> f32 { return textureSampleLevel(bed, s, uv(p), lod).a; }
fn top() -> f32 { return u.land.x + u.land.z + .01; }
// Where a ray meets the ground or the glass (level 0). Steps shrink as the ground comes near.
fn march(o: vec3f, d: vec3f, t0: f32) -> f32 {
  var t = t0; if (d.y < 0.) { t = max(t0, (top() - o.y) / d.y); } var was = t; var gap = 1.;
  let soft = .5 / (.5 * u.view.y * u.cam.w); for (var i = 0; i < 160; i++) {
    let p = o + d * t; if (p.y > top() + .001 && d.y > 0.) { return 1e9; } if (abs(p.x) > REACH || abs(p.z) > REACH) { if (d.y >= 0.) { return 1e9; } }
    gap = p.y - max(ht(p.xz), 0.); if (gap < max(.0004, t * soft)) { break; } was = t; t += max(max(.0025, t * soft), gap * .55); if (t > 30.) { return 1e9; }
  }
  var a = was; var b = t; for (var j = 0; j < 5; j++) { let m = .5 * (a + b); let p = o + d * m; if (p.y - max(ht(p.xz), 0.) < 0.) { b = m; } else { a = m; } } return .5 * (a + b);
}
const SHADE = 13;
fn shadow(p: vec3f, l: vec3f, j: f32) -> f32 {
  if (p.y >= top()) { return 1.; } var lit = 1.; let far = min((top() - p.y) / l.y, 2.4);
  for (var i = 1; i <= SHADE; i++) { let k = (f32(i) + j) / f32(SHADE); let t = far * k * k; let w = p + l * (t + .01); let over = max(ht(w.xz), 0.) - w.y; lit = min(lit, 1. - smoothstep(-.02 * t - .002, .02 * t + .002, over)); if (lit < .01) { break; } }
  return lit;
}
// The nearest ball along a ray: how far, and which (-1: none)
fn struck(o: vec3f, d: vec3f) -> vec2f { var t = 1e9; var k = -1.; for (var i = 0; i < 2; i++) { let b = u.ball[i]; if (b.w <= 0.) { continue; } let m = o - b.xyz; let h = dot(m, d); let q = h * h - dot(m, m) + b.w * b.w; if (q > 0.) { let e = -h - sqrt(q); if (e > .001 && e < t) { t = e; k = f32(i); } } } return vec2f(t, k); }
fn shade(p: vec3f, l: vec3f) -> f32 { var lit = 1.; for (var i = 0; i < 2; i++) { let b = u.ball[i]; if (b.w <= 0.) { continue; } let m = b.xyz - p; let h = dot(m, l); if (h > 0.) { lit *= smoothstep(-.06, .10, (length(m - l * h) - b.w) / b.w); } } return lit; }
fn fall(p: vec2f) -> f32 { return mix(1., 1.35 * exp(-dot(p - vec2f(-.2, .1), p - vec2f(-.2, .1)) / 9.), u.lamp.z); }
struct Pick { spot: vec2f, off: vec2f, gap: f32, i: i32, rise: f32, id: vec2f };
// The grain of sheet i nearest a place on it
fn grain(i: i32, on_: vec2f) -> Pick { let q = on_ / GRAIN; let b = floor(q); var bd = 9.; var b2 = 9.; var spot = vec2f(0); var off = vec2f(0);
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let c = b + vec2f(f32(x), f32(y)); let r = q - (c + .5 + (hs(c) - .5) * ${JITTER}); let dd = dot(r, r); if (dd < bd) { b2 = bd; bd = dd; spot = c; off = r; } else if (dd < b2) { b2 = dd; } } } return Pick(spot, off, sqrt(b2) - sqrt(bd), i, 0., spot); }
// A wall is no picture pulled down over an edge: it has grains of its own, as round and as large as those on the flat. They lie in the round, in three directions, and the wall cuts through them. Depth is told from the lip in grains, so while the view narrows they creep down; and here and there a column a grain wide is running (glass.w: seconds of it).
fn stone(i: i32, on_: vec2f, y: f32) -> Pick { let q = on_ / GRAIN; let deep = (u.land.z + u.land.x - y) / (GRAIN * exp2(u.sheet[i].how.y)); let b = floor(q); var bd = 9.; var b2 = 9.; var spot = vec2f(0); var id = vec2f(0); var off = vec3f(0);
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let c = b + vec2f(f32(x), f32(y)); let h = hs(c + vec2f(401., 1709.)); let z = deep + h.x * 7. - select(0., u.glass.w * (5. + 60. * (h.y - .93)), h.y > .93); let k0 = floor(z);
    for (var k = -1; k <= 1; k++) { let k1 = k0 + f32(k); let me = c + vec2f(k1 * 131., k1 * 57.); let j = hs(me + vec2f(17., 0.)); let j2 = hs(me + vec2f(0., 3001.)); let r = vec3f(q - (c + .5 + (j - .5) * ${JITTER}), z - (k1 + .5 + (j2.x - .5) * ${JITTER})); let dd = dot(r, r); if (dd < bd) { b2 = bd; bd = dd; spot = c; id = me; off = r; } else if (dd < b2) { b2 = dd; } } } }
  return Pick(spot, off.xy, sqrt(b2) - sqrt(bd), i, -off.z, id); }
fn either(i: i32, q: vec2f, y: f32, steep: f32) -> Pick { if (steep >= 1.) { return stone(i, q, y); } let g = grain(i, q); if (steep > 0. && hs(g.spot + vec2f(5., 907.)).x < steep) { return stone(i, q, y); } return g; }
// Which sheet's? The one whose grains look the size a grain should from here. As they grow past it they give way, one at a time, to grains half as big.
fn choose(p: vec2f, px: f32, y: f32, steep: f32) -> Pick {
  let n = i32(u.band.w); let x = u.sheet[0].how.y - log2(px * u.hang.w / GRAIN); var A = clamp(i32(floor(x)), 0, n - 1); let f = clamp(x - f32(A), 0., 1.);
  for (; A > 0; A--) { if (holds(on(A, p)) >= 1.) { break; } }
  let g = either(A, on(A, p), y, steep); if (A + 1 < n) { let q = on(A + 1, p); let gives = f * holds(q); if (hs(g.id + vec2f(1234. + 37. * u.sheet[A].how.w, 77.)).x < gives) { return either(A + 1, q, y, steep); } } return g;
}
fn sand(p: vec3f, px: f32) -> vec3f {
  let l = lamp(); let TX = 2. * REACH / f32(MI); let lod = clamp(log2(px / TX), 0., 5.); let e = max(TX, px);
  let hx = low(p.xz + vec2f(e, 0), lod) - low(p.xz - vec2f(e, 0), lod); let hz = low(p.xz + vec2f(0, e), lod) - low(p.xz - vec2f(0, e), lod);
  let broad = normalize(vec3f(-hx / (2. * e), 1., -hz / (2. * e))); var n = broad;
  let G = choose(p.xz, px, p.y, smoothstep(.10, .30, 1. - broad.y)); let S = u.sheet[G.i]; let big = exp2(S.how.y); let key = vec2f(97., 61.) * S.how.w; let r = hs(G.id + key + vec2f(7000., 300.)); let r2 = hs(G.id + key + vec2f(91., 5000.)); let r3 = hs(G.id + key + vec2f(613., 29.));
  let vis = clamp(GRAIN * big * .95 / px - 1.05, 0., 1.); let c = vec2f(S.turn.x, -S.turn.y) * big; let off = vec2f(G.off.x * c.x - G.off.y * c.y, G.off.x * c.y + G.off.y * c.x) / big; let mid = p.xz - off * GRAIN * big;
  n = normalize(n + (vec3f(r.x - .5, select(0., r3.y - .5, G.rise != 0.), r.y - .5) * .62 + vec3f(off.x, G.rise, off.y) * .85) * vis);
  // the whole grain is on a crest or in a hollow, thickly or thinly covered
  let h0 = low(mid, 1.); let rise = h0 - low(mid, 4.5); let crest = clamp(rise * 14., 0., 1.); let hollow = clamp(-rise * 11., 0., 1.); let slope = 1. - broad.y;
  let cell = clamp(vec2i(G.spot) + NI / 2, vec2i(0), vec2i(NI - 1)); let two = textureLoad(grains, vec2i(cell.x / 2, cell.y), i32(S.how.x), 0) * 255.; let mine = select(two.xy, two.zw, (cell.x & 1) == 1); let count = (mine.x * 256. + mine.y) * (64. / 65535.) - 16. + S.how.z;
  let k = select(select(2, 1, count < u.band.y), 0, count < u.band.x); var alb = u.pig[k].rgb; let far = select(.28, 1., k == 0);
  alb = mix(alb, select(alb * vec3f(.62, .55, .55), u.deep.rgb, k == 0), hollow * .85);
  let plain = smoothstep(u.land.z + .5 * u.land.x, u.land.z + .97 * u.land.x, h0); let cover = u.band.z - far * (.36 * plain + .34 * crest + .5 * clamp(slope * 2.2, 0., 1.) * (1. - hollow)); if (r2.x > cover) { alb = u.bare.rgb * (.55 + .75 * r3.x); }
  alb *= 1. + (r2.y - .5) * .5 * vis; alb *= mix(1., smoothstep(0., .34, G.gap) * .5 + .57, vis);
  alb *= mix(.45, 1., smoothstep(.004, .016, h0));                                                       // wet at the water
  let sun = max(dot(n, l), 0.); var lit = 0.; if (sun > 0.) { lit = shadow(p, l, r.y - .5) * shade(p, l); }
  let cav = clamp(.92 + (low(p.xz, 1.) - low(p.xz, 5.)) * 4., .3, 1.12);
  let glint = pow(max(dot(n, normalize(l + normalize(u.cam.xyz - p))), 0.), 70.) * step(.9, r.x) * vis;
  let w = fall(p.xz); return alb * (vec3f(1., .87, .68) * 4.9 * w * sun * lit + vec3f(.56, .68, .95) * u.lamp.w * cav * (.55 + .45 * n.y) + vec3f(.9, .6, .38) * .10) + vec3f(1., .9, .72) * glint * lit * 1.6 * w;
}
// The dim room above the pool. No lamp in it: what the glass shows is the lit wall.
fn room(d: vec3f) -> vec3f { return mix(vec3f(.030, .026, .022), vec3f(.006, .008, .013), clamp(d.y * 1.6, 0., 1.)); }
// Two polished balls, steel and brass, as in world 1. Each shows the lamp, the dim room, the sand round it and the other ball.
const STEEL = vec3f(.80, .83, .88); const BRASS = vec3f(1., .66, .30);
fn hall(d: vec3f) -> vec3f { let k = dot(d, lamp()); return mix(vec3f(.34, .29, .24), vec3f(.07, .09, .14), clamp(d.y * 1.3, 0., 1.)) + vec3f(1., .84, .62) * (smoothstep(.95, .985, k) * 9. + pow(max(k, 0.), 8.) * .35) + vec3f(.6, .75, 1.) * smoothstep(.86, .9, dot(d, normalize(vec3f(-.7, .55, -.5)))) * .9; }
fn metal(o: vec3f, d: vec3f, i: i32, px: f32) -> vec3f {
  let b = u.ball[i]; let n = normalize(o - b.xyz); let r = reflect(d, n); let m = select(STEEL, BRASS, i == 1); let fr = pow(1. - max(dot(-d, n), 0.), 5.); var c: vec3f;
  let h = struck(o + n * .002, r); if (h.x < 1e8 && i32(h.y) != i) { let q = o + r * h.x; let n2 = normalize(q - u.ball[i32(h.y)].xyz); c = hall(reflect(r, n2)) * select(STEEL, BRASS, i32(h.y) == 1); }
  else if (r.y < -.03) { let t = march(o + n * .002, r, .004); let q = o + r * min(t, 30.); if (t > 1e8) { c = hall(r); } else if (ht(q.xz) < 0.) { c = mix(hall(vec3f(r.x, -r.y, r.z)) * u.glass.x + .003, vec3f(.11), dusty(q.xz)); } else { c = sand(q, max(t * .02, .004)); } }
  else { c = hall(r); }
  let sun = smoothstep(-.1, 1., dot(n, lamp())) * shadow(o, lamp(), 0.);                                  // turned, not mirror bright: a little of the lamp lies on the metal itself
  return c * mix(m, vec3f(1.), fr) * (.82 + .18 * fr) + m * m * (vec3f(1., .87, .68) * 1.15 * sun + vec3f(.09, .10, .13));
}
// Black says one thing only: these numbers never run away. The ground between the crumbs of dust is therefore no glass but sand, dark grey, of the same grain and under the same lamp.
fn dusty(p: vec2f) -> f32 { return select(u.pig[0].w, u.pig[1].w, select(p.x, -p.y, u.pig[2].w > 0.) > 0.); }
fn grey(p: vec3f, px: f32) -> vec3f {
  let l = lamp(); let G = choose(p.xz, px, 0., 0.); let S = u.sheet[G.i]; let big = exp2(S.how.y); let key = vec2f(97., 61.) * S.how.w; let r = hs(G.id + key + vec2f(7000., 300.)); let r2 = hs(G.id + key + vec2f(91., 5000.));
  let vis = clamp(GRAIN * big * .95 / px - 1.05, 0., 1.); let n = normalize(vec3f((r.x - .5) * .62 + G.off.x * .85, 1., (r.y - .5) * .62 + G.off.y * .85) * vec3f(vis, 1., vis));
  let sun = max(dot(n, l), 0.); var lit = 0.; if (sun > 0.) { lit = shadow(p + vec3f(0., .002, 0.), l, r.y - .5) * shade(p, l); }
  let alb = .105 * (1. + (r2.y - .5) * .7 * vis) * mix(1., smoothstep(0., .34, G.gap) * .5 + .57, vis);
  return alb * (vec3f(1., .95, .88) * 4.6 * sun * lit + vec3f(.50, .52, .56)) * fall(p.xz);
}
fn pool(p: vec3f, d: vec3f, px: f32) -> vec3f {
  let dust = dusty(p.xz); if (dust >= 1.) { return grey(p, px); } let black = glassy(p, d, px); if (dust <= 0.) { return black; } return mix(black, grey(p, px), dust);
}
fn glassy(p: vec3f, d: vec3f, px: f32) -> vec3f {
  let r = vec3f(d.x, -d.y, d.z); let f = u.glass.x + (1. - u.glass.x) * pow(1. - r.y, 5.); let t = march(p + vec3f(0., .002, 0.), r, .004); var c: vec3f;
  let b = struck(p, r); if (b.x < t) { c = metal(p + r * b.x, r, i32(b.y), px) * .4; } else if (t > 1e8) { c = room(r); } else { let q = p + r * t; c = sand(q, max(px * 1.5, .002)); }
  return c * f + vec3f(.0035, .0035, .004);
}
@fragment fn fs(@builtin(position) dot_: vec4f) -> @location(0) vec4f {
  let R = u.view.xy; let at = (dot_.xy + u.jog.xy) / u.hang.yz; let xy = vec2f(at.x - .5 * R.x, .5 * R.y - at.y) / (.5 * R.y); let F = normalize(u.tgt.xyz - u.cam.xyz); let rt = normalize(cross(vec3f(0, 1, 0), F)); let up = cross(F, rt);
  let d = normalize(F * u.cam.w + rt * xy.x + up * xy.y); let t = march(u.cam.xyz, d, 0.); let g = select(t, 30., t > 30.); let p = u.cam.xyz + d * g; let px = g / (.5 * R.y * u.cam.w);
  let b = struck(u.cam.xyz, d); if (b.x < g) { return vec4f(min(metal(u.cam.xyz + d * b.x, d, i32(b.y), px), vec3f(30.)), -b.x - 100.); }                                         // a hundred more: a ball
  var c: vec3f; var still = 1.; if (ht(p.xz) < 0. && p.y < .02) { still = -1.; c = pool(vec3f(p.x, 0., p.z), d, px); } else { c = sand(p, px); }
  let edge = smoothstep(u.edge.y, u.edge.x, length(p.xz)); return vec4f(min(c * edge, vec3f(30.)), g * still);
}`;
// ---------- each frame joins the last, every dot of ground at the place it has moved to, so that no grain twinkles
const JOIN = COMMON + FULLSCREEN + /* wgsl */`
@group(0) @binding(1) var s: sampler; @group(0) @binding(2) var a: texture_2d<f32>; @group(0) @binding(3) var old: texture_2d<f32>;
struct Out { @location(0) c: vec4f, @location(1) v: vec2f };
fn squash(c: vec3f) -> vec3f { return c / (1. + max(c.r, max(c.g, c.b))); } fn open(c: vec3f) -> vec3f { return c / max(1. - max(c.r, max(c.g, c.b)), .02); }
fn frame(o: vec3f, t: vec3f) -> mat3x3f { let F = normalize(t - o); let rt = normalize(cross(vec3f(0, 1, 0), F)); return mat3x3f(rt, cross(F, rt), F); }
@fragment fn fs(@builtin(position) at: vec4f) -> Out {
  // the sand may be drawn smaller than the screen (u.hang.yz: its share): each dot of the screen takes the drawn dots near it, the nearer the more
  let R = u.view.xy; let put = at.xy * u.hang.yz - u.jog.xy; let p = vec2i(floor(put)); let top = vec2i(textureDimensions(a)) - 1; let me = textureLoad(a, clamp(p, vec2i(0), top), 0); var now = vec3f(0.); var all = 0.; var m = vec3f(0.); var q = vec3f(0.);
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let c = squash(textureLoad(a, clamp(p + vec2i(x, y), vec2i(0), top), 0).rgb); m += c; q += c * c; let e = (vec2f(p + vec2i(x, y)) + .5 - put) / u.hang.yz; let g = exp(-dot(e, e) * 1.6); now += c * g; all += g; } } now /= max(all, 1e-4); m /= 9.; let dev = sqrt(max(q / 9. - m * m, vec3f(0.))) * 1.5 + .004;
  let xy = vec2f(at.x - .5 * R.x, .5 * R.y - at.y) / (.5 * R.y); let C = frame(u.cam.xyz, u.tgt.xyz); let mine = me.a < -50.; let g = abs(me.a) - select(0., 100., mine); let w = u.cam.xyz + normalize(C * vec3f(xy, u.cam.w)) * g; var b = w.xz; if (me.a > 0.) { b = vec2f(w.x * u.was.x - w.z * u.was.y, w.x * u.was.y + w.z * u.was.x) + u.was.zw; }
  let P = frame(u.wasCam.xyz, u.wasTgt.xyz); let r = vec3f(b.x, w.y, b.y) - u.wasCam.xyz; let e = vec3f(dot(r, P[0]), dot(r, P[1]), dot(r, P[2])); let l = e.xy / max(e.z, .1) * u.wasCam.w; let came = vec2f(l.x * .5 * R.y + .5 * R.x, .5 * R.y - l.y * .5 * R.y);
  var o: Out; o.v = at.xy - came; let uv = came / R; var k = u.wasTgt.w; if (any(uv < vec2f(0.)) || any(uv > vec2f(1.))) { k = 1.; } let h = textureSampleLevel(old, s, uv, 0.); if (h.a * me.a < 0.) { k = max(k, .5); } if (mine) { k = max(k, .45); } else if (h.a < -35.) { k = 1.; } else if (me.a < 0. && u.ball[0].w > 0.) { k = max(k, .4); }             // balls hop: nothing of them may stay behind
  o.c = vec4f(open(mix(clamp(squash(h.rgb), m - dev, m + dev), now, k)), me.a); if (k >= 1.) { o.c = vec4f(open(now), me.a); } return o;
}`;
const FINISH = COMMON + FULLSCREEN + TONE + /* wgsl */`
@group(0) @binding(1) var s: sampler; @group(0) @binding(2) var a: texture_2d<f32>; @group(0) @binding(3) var speed: texture_2d<f32>;
fn away(a: f32) -> f32 { return abs(a) - select(0., 100., a < -50.); }
fn blurAt(z: f32) -> f32 { return clamp(abs(z - u.view.w) / z * 2.2 - .25, 0., 1.) * u.tgt.w; }
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f {
  let q = v.xy / u.view.xy; let m = textureLoad(a, vec2i(v.xy), 0); let z = away(m.a); let r = blurAt(z); var go = textureLoad(speed, vec2i(v.xy), 0).xy * u.hang.x; let l = length(go); go *= min(1., 60. / max(l, 1e-3)); let ex = u.view.z * (1. - .30 * pow(length((q - vec2f(.42, .45)) * vec2f(1.1, 1.)), 2.2)); var c = sqrt(tone(m.rgb * ex)); var w = 1.;
  if (r > .5 || l > 1.) { let h = h2(vec2u(v.xy) + vec2u(9u)); let j = h.x * 6.283; let n = i32(clamp(4. + max(r * 1.4, l * .8), 4., 8.)); for (var i = 0; i < n; i++) { let k = sqrt((f32(i) + .5) / f32(n)) * r; let th = f32(i) * 2.39996 + j; let e = textureSampleLevel(a, s, q + (vec2f(cos(th), sin(th)) * k + go * (fract(f32(i) * .618034 + h.y) - .5)) / u.view.xy, 0.); let ok = select(0., 1., blurAt(away(e.a)) >= k * .6 && e.a * m.a > 0.); c += sqrt(tone(e.rgb * ex)) * ok; w += ok; } }
  c /= w; c = c * c; let g = select(1.055 * pow(c, vec3f(1. / 2.4)) - .055, 12.92 * c, c < vec3f(.0031308)); return vec4f(g + (h2(vec2u(v.xy)).x - .5) / 255., 1);
}`;
return { FIELD, SEED, FLOOD, GROUND, GRAINS, SMOOTH_X, COMMON, COMPOSE, SHRINK, SCENE, JOIN, FINISH, SMOOTH_Y };
};
