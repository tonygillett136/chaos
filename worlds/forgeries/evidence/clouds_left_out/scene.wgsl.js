// The picture of this world. Place on the map (0..1, y down the map) is x = p.x + .5, y = .5 - p.z, so the camera looks up the hills from their foot.
import { HASH, FULLSCREEN, TONE, ROOM, JITTER } from './borrowed.js';
export const UNI = /* wgsl */`
struct U {
  view: vec4f,      // width, height, blur at most in pixels, height scale
  cam: vec4f,       // eye, lens
  tgt: vec4f,       // where it looks, table level
  lamp: vec4f,      // towards the lamp, brightness
  tune: vec4f,      // exposure, ambient, focus distance, depth of field
  look: vec4f,      // grain width, bump, steps of water since the last picture, how far wet sand dries in that time
  soil: vec4f,      // how deep the skin goes, thickness of the beds, width of the mixing, wet darkness
  rain: vec4f,      // drops fallen so far, drops for one map width of fall, seed, how bright a falling drop is
  bead: array<vec4f, 2>, // place on the map, radius (0: none), height above its resting place
  time: vec4f,      // seconds, picture number, seconds since the last, how much lower than the model a full river is drawn
  hand: vec4f,      // where on the screen the hand points (0..1, y down; -1: nowhere), how many falling drops are the hand's, how damp all the sand is by now
  under: vec4f,     // where on the map the hand rains, how many new drops, brightness of the whole picture
  pig: array<vec4f, 8>,  // the first one's w: pictures between two workings-out of the land, in pairs
  // skin 0, beds 1-4, laid-down sand 5, table 6, -. The others' w: picture moved right (1) and up (2) in half heights, how much of the land is painted over by a view (3), whether the land has an edge (4), how large the ball is (5), the table's tilt (6), the middle height (7)
  more: vec4f,      // how long ball and clouds have been moving, 1: clouds, -1: a ruler lies on the land, how far the land is bent into a ball (0..1), how far the ball is turned
  sea: vec4f,       // how high a sea stands on the land (-9: none), how much higher than their place the falling drops still are, how steep the sand stands, higher than any of it
};
@group(0) @binding(0) var<uniform> u: U;
`;
const HASH2 = /* wgsl */`
fn hash2(a: u32, b: u32) -> vec2u { var x = a * 1664525u + 1013904223u; var y = b * 1013904223u + 1664525u; x += y * 1664525u; y += x * 1664525u; x ^= x >> 16u; y ^= y >> 16u; x += y * 1664525u; y += x * 1664525u; x ^= x >> 16u; y ^= y >> 16u; return vec2u(x, y); }
fn bigger(k: u32) -> f32 { return 1. + 1.5 * smoothstep(420., 60., f32(k)); }
`;
/** The water's surface, evened out along rows: waves about 10 cells long run down steep channels in the model, and drawn as they are they look like the rungs of a ladder. */
const REACH = n => Math.round(9 * n / 1024), FALLS = n => (.028 * (1024 / n) ** 2).toFixed(5);
// How deep the river is hereabouts: the greatest depth near by, less a little for every cell between. It spreads a few cells at each working-out.
const AWAY = n => (.23 / n).toFixed(6);
export const LEVEL = n => UNI + /* wgsl */`
@group(1) @binding(0) var<storage, read> b0: array<f32>; @group(1) @binding(1) var<storage, read> A: array<vec4f>; @group(1) @binding(2) var<storage, read_write> row: array<vec4f>; @group(1) @binding(3) var<storage, read> wet: array<vec4f>; @group(1) @binding(4) var<storage, read> swell: array<vec2f>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3u) {
  let y = i32(id.y); let x = i32(id.x); var e = 0.; var w = 0.; var most = 0.; var mean = 0.; var sum = 0.;
  for (var k = -${REACH(n)}; k <= ${REACH(n)}; k++) { let i = y * ${n} + clamp(x + k, 1, ${n - 2}); let a = A[i]; let h = wet[i].z; let z = exp(-f32(k * k) * ${FALLS(n)}); let v = swell[i].x; most = max(most, v - ${AWAY(n)} * f32(abs(k))); mean += z * v; sum += z; if (h < .0021) { continue; } let m = z * smoothstep(.0021, .0048, h) * smoothstep(.0, .2, swell[i].y); e += m * (b0[i] + a.x + h); w += m; }
  row[y * ${n} + x] = vec4f(e, w, most, mean / sum);
}`;
/** The mark each drop leaves: small, soft at its edge, gone in a second and a half. The first few drops are large. */
export const MARK = n => UNI + HASH2 + /* wgsl */`
@group(1) @binding(0) var<storage, read_write> wet: array<vec4f>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= u32(u.under.z)) { return; } let k = u32(u.rain.x) - 1u - id.x; let h = hash2(k, u32(u.rain.z)); let c = vec2i(1. + floor(vec2f(h) / 4294967296. * ${n - 2}.)); let r = ${(n / 768).toFixed(4)} * (1.2 + 1.2 * fract(f32(h.x & 1023u) * .137)) * bigger(k); let m = i32(ceil(r)) + 1;
  for (var y = -m; y <= m; y++) { for (var x = -m; x <= m; x++) { let q = c + vec2i(x, y); if (min(q.x, q.y) < 1 || max(q.x, q.y) > ${n - 2}) { continue; } let i = q.y * ${n} + q.x; wet[i].w = max(wet[i].w, 1. - smoothstep(.3 * r, 1.25 * r, length(vec2f(f32(x), f32(y))))); } }
}`;
/** Cells to textures: ground, water surface, depth, wetness; then cut depth and flow. */
export const SURFACE = n => UNI + /* wgsl */`
@group(1) @binding(0) var<storage, read> b0: array<f32>; @group(1) @binding(1) var<storage, read> A: array<vec4f>; @group(1) @binding(2) var<storage, read> F: array<vec2f>; @group(1) @binding(3) var<storage, read_write> wet: array<vec4f>; @group(1) @binding(4) var<storage, read> row: array<vec4f>;
@group(1) @binding(5) var land: texture_storage_2d<r32float, write>; @group(1) @binding(6) var soil: texture_storage_2d<rgba16float, write>; @group(1) @binding(7) var top: texture_storage_2d<r32float, write>; @group(1) @binding(8) var film: texture_storage_2d<rgba16float, write>; @group(1) @binding(9) var<storage, read_write> swell: array<vec2f>; // x: greatest depth near by; y: joined to a river, 1 at deep water and a little less for every cell of water between
const N = ${n}; const SLANT = array<f32, 5>(-1., -2., 0., 2., 1.); const EVEN = array<f32, 5>(0., 1., 2., 1., 0.);
fn at(c: vec2i) -> i32 { let q = clamp(c, vec2i(1), vec2i(N - 2)); return q.y * N + q.x; }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  let c = vec2i(id.xy); var g = 0.; var h = 0.; var q = vec2f(0.); var d = 0.; var lean = vec2f(0.); var flat5 = 0.; var joined = 0.; // lean: the slope of the evened ground, made here once so that the picture need not feel for it at every pixel
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let i = at(c + vec2i(x, y)); let k = f32((2 - abs(x)) * (2 - abs(y))) * .0625; let a = A[i]; g += k * (b0[i] + a.x); h += k * a.y; d += k * a.x; q += k * F[i]; } }
  for (var y = -2; y <= 2; y++) { for (var x = -2; x <= 2; x++) { let i = at(c + vec2i(x, y)); let v = b0[i] + A[i].x; joined = max(joined, swell[i].y); flat5 += v * f32((3 - abs(x)) * (3 - abs(y))) / 81.; let e = v * f32(N) * .03125; lean += e * vec2f(SLANT[x + 2] * EVEN[y + 2], SLANT[y + 2] * EVEN[x + 2]); } }
  var e = 0.; var w = 0.; var most = 0.; var mean = 0.; var sum = 0.; for (var k = -${REACH(n)}; k <= ${REACH(n)}; k++) { let r = row[at(c + vec2i(0, k))]; let m = exp(-f32(k * k) * ${FALLS(n)}); e += m * r.x; w += m * r.y; most = max(most, r.z - ${AWAY(n)} * f32(abs(k))); mean += m * r.w; sum += m; }
  // A river that has filled its valley is drawn lower than the model has it: only its deepest part, so that it stays a thread with banks. Shallow streams keep their level.
  let sunk = u.time.w * max(mean / sum - .0105, 0.);
  // what is drawn is the water that lasts: a drop of the model lands as a wide thin patch that is gone again in a moment, and those are no pools
  let i = at(c); let old = wet[i]; swell[i].x = max(select(0., old.z, old.z > .0021), most - .00004); let raw = h; h = max(select(mix(old.z, raw, 1. - exp(-u.time.z * 1.5 * u.pig[0].w)), raw, old.y == 0.), raw * smoothstep(.005, .010, raw));
  // Water that leads nowhere yet only darkens the sand. It is drawn as water once other water joins it to a river: the news runs along the wet cells, two at a time.
  joined = select(0., select(max(joined - .004, 0.), 1., h > .0052), h > .0019); swell[i].y = joined; let own = h * smoothstep(0., .2, joined);
  // the water's level goes on past the bank, under the sand, so that water and sand meet where the level cuts the grains, in one sharp line; but never far from real water
  var s = g + own * smoothstep(.0021, .0032, own) - .0012; /* measured: patches that lead nowhere are .0020 to .0025 deep, threads and rivers deeper */ var bank = 0.; if (w > .05) { s = max(s, mix(s, min(e / w, g + 3. * own + .0006), smoothstep(.05, .5, w))); /* never lower than the water that is here, or a line of dry sand shows inside the bank */ bank = smoothstep(-.0014, -.0006, s - g); }
  let now = max(smoothstep(.0026, .0044, h), bank * smoothstep(.4, 2.5, w)); let damp = u.hand.w; let was = old.y; if (was != 0. && h > .0004) { s = mix(was, s, .25); } let mark = max(old.w - u.time.z * 1.35 * u.pig[0].w, 0.); wet[i] = vec4f(max(max(now, damp), old.x - u.look.w), s, h, mark); // the surface that is drawn follows the true one with a short delay, or thin films flicker
  s = s - sunk; let deep = clamp(s - mix(g, flat5, smoothstep(.05, .5, w)), -.02, .2); /* ribs a cell or two wide in the bed would make hairs along the bank */ let sea = u.sea.x; /* a sea lies level, whatever is under it */ if (g < sea) { lean = vec2f(0.); } textureStore(land, c, vec4f(max(g, sea))); textureStore(top, c, vec4f(max(max(g, s), sea))); textureStore(film, c, vec4f(select(deep, -.02, g < sea), max(wet[i].x, .85 * mark), lean)); textureStore(soil, c, vec4f(d, q / max(raw, .0003), bank));
}`;
// filtered: the chip can blend 32-bit textures itself. If not, the four nearest cells are read and blended here.
const GROUND = (n, filtered, more = 9) => /* wgsl */`
@group(1) @binding(0) var smp: sampler; @group(1) @binding(1) var land: texture_2d<f32>; @group(1) @binding(2) var soil: texture_2d<f32>; @group(1) @binding(${more}) var top: texture_2d<f32>; @group(1) @binding(${more + 1}) var film: texture_2d<f32>;
const N = ${n}.; const C = ${1 / n};
fn uv(p: vec2f) -> vec2f { return vec2f(p.x + .5, .5 - p.y); }
fn out(p: vec2f) -> f32 { if (max(abs(p.x), abs(p.y)) < .445) { return 0.; } let q = max(abs(p) - .470 - .014 * sin(p.yx * 17. + 2. * sin(p.yx * 9.) + p.xy * 4.) - .004 * sin(p.yx * 61. + 3. * sin(p.yx * 23.)), vec2f(0.)); return length(q) * u.pig[4].w; } // the heap's edge wanders
fn on(p: vec2f) -> vec2f { return .992 - abs(.992 - (.008 + abs(uv(p) - .008))); } // past the edge the land goes on as its own mirror image
fn groundAt(p: vec2f) -> f32 { let q = on(p); ${filtered ? 'return textureSampleLevel(land, smp, q, 0.).r;' : 'let a = q * N - .5; let b = floor(a); let f = a - b; let i = vec2i(b); return mix(mix(textureLoad(land, i, 0).r, textureLoad(land, i + vec2i(1, 0), 0).r, f.x), mix(textureLoad(land, i + vec2i(0, 1), 0).r, textureLoad(land, i + vec2i(1, 1), 0).r, f.x), f.y);'} }
fn topAt(p: vec2f) -> f32 { let q = on(p); ${filtered ? 'return textureSampleLevel(top, smp, q, 0.).r;' : 'let a = q * N - .5; let b = floor(a); let f = a - b; let i = vec2i(b); return mix(mix(textureLoad(top, i, 0).r, textureLoad(top, i + vec2i(1, 0), 0).r, f.x), mix(textureLoad(top, i + vec2i(0, 1), 0).r, textureLoad(top, i + vec2i(1, 1), 0).r, f.x), f.y);'} }
// ground, top of whatever is there, depth of water, wetness
fn landAt(p: vec2f) -> vec4f { return vec4f(groundAt(p), topAt(p), textureSampleLevel(film, smp, on(p), 0.).rg); }
// the water's level, also where it is under the sand
fn levelAt(p: vec2f) -> vec2f { let d = textureSampleLevel(film, smp, on(p), 0.).r; return vec2f(groundAt(p) + d, d); } // and the depth there
// past the edge the sand has slid down to the table in uneven tongues, as a broken heap does
fn fallen(p: vec2f, h: f32, o: f32) -> f32 { return h - .72 * o - .004 * min(1., o * 24.) * (1. + sin(p.x * 23. + 2.6 * sin(p.y * 17.)) * sin(p.y * 19. + 2.2 * sin(p.x * 13.))); }
fn high(p: vec2f) -> f32 { let o = out(p); let h = groundAt(p) * u.view.w; if (o <= 0.) { return h; } return max(fallen(p, h, o), u.tgt.w); }
fn lamp() -> vec3f { return u.lamp.xyz; }
const BALL = vec3f(-.05, .36, .04); fn ballR() -> f32 { return .27 * u.pig[5].w; }
fn moved() -> vec2f { return vec2f(u.pig[1].w, u.pig[2].w); }
`;
/** Light on the land: how much of the lamp reaches each place, and how open it is to the room. The upper and the lower half take turns. */
export const LIGHT = (n, filtered) => UNI + GROUND(n, filtered, 4) + /* wgsl */`
@group(1) @binding(3) var made: texture_storage_2d<rgba16float, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  let size = vec2f(textureDimensions(made)); let spot = id.xy + vec2u(0u, u32(u.hand.z)); let q = (vec2f(spot) + .5) / size; let p = vec2f(q.x - .5, .5 - q.y) * 1.3; let y = high(p); let l = lamp(); let way = normalize(l.xz); let rise = l.y / length(l.xz);
  var lit = 1.; var s = C * 1.2; for (var i = 0; i < 40; i++) { if (y + rise * s > u.sea.w * u.view.w) { break; } let h = high(p + way * s) - (y + rise * s); let pen = .035 * s + .30 * s * s + .0008; /* a long shadow ends softly, softer than from a real lamp of this size: a choice */ lit = min(lit, 1. - smoothstep(-pen, pen, h)); if (lit < .004 || s > .75) { break; } s += max(C * 1.3, s * .125); /* 40 steps reach half the land */ }
  var open = 0.; for (var k = 0; k < 6; k++) { let a = f32(k) * 1.0472 + .3; let d = vec2f(cos(a), sin(a)); var m = 0.; for (var j = 1; j <= 4; j++) { let r = .005 * f32(j * j); m = max(m, (high(p + d * r) - y) / r); } open += 1. - m / sqrt(1. + m * m); }
  textureStore(made, spot, vec4f(lit, open / 6., 0., 0.));
}`;
/** Where the beads rest on the land as it now is, water included. */
export const REST = (n, filtered) => UNI + GROUND(n, filtered, 4) + /* wgsl */`
@group(1) @binding(3) var<storage, read_write> bd: array<vec4f>;
@compute @workgroup_size(1) fn main() { for (var i = 0; i < 2; i++) { let b = u.bead[i]; let p = vec2f(b.x - .5, .5 - b.y); var y = 0.; for (var k = 0; k < 9; k++) { let a = landAt(p + vec2f(f32(k % 3) - 1., f32(k / 3) - 1.) * b.z * .5); y += max(a.x, select(a.x, a.y, a.z > .0012)); }
  let to = y / 9. * u.view.w + b.z * .9 + b.w; let was = bd[i].y; bd[i] = vec4f(p.x, select(mix(was, to, .35), to, bd[i].w <= 0. || b.w > 0.), p.y, b.z); } }`;
/** Grains carried by the water: each goes where the model's flow goes. xy place on the map, z age in seconds, w its own number. */
export const DRIFT = n => UNI + HASH + /* wgsl */`
@group(1) @binding(0) var<storage, read> A: array<vec4f>; @group(1) @binding(1) var<storage, read> F: array<vec2f>; @group(1) @binding(2) var<storage, read_write> g: array<vec4f>;
const N = ${n};
fn cell(p: vec2f) -> i32 { let c = clamp(vec2i(p * ${n}.), vec2i(1), vec2i(N - 2)); return c.y * N + c.x; }
fn flow(p: vec2f) -> vec2f { let i = cell(p); let q = vec2f(F[i].x + F[i - 1].x, F[i].y + F[i - N].y) * .5; return q / max(A[i].y, .002) / ${n}.; }
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3u) {
  var a = g[id.x]; let r = h2(vec2u(id.x, u32(u.time.y) * 7919u + 13u)); let dt = u.time.z;
  if (a.z < 0.) { a.z = min(a.z + dt, 0.); g[id.x] = a; return; } // it had landed on dry sand: it waits, so that a little water does not gather all the grains
  if (a.z == 0. || a.z > 3. + 5. * a.w || A[cell(a.xy)].y < .0022 || min(a.x, a.y) < .004 || max(a.x, a.y) > .996) { a = vec4f(r, 0., h2(vec2u(id.x, u32(u.time.y))).x); a.z = select(-1. - 3. * a.w, .001, A[cell(r)].y > .0032); }
  else { let k = u.look.z; let v = flow(a.xy); let m = flow(a.xy + v * k * .5); a = vec4f(a.xy + m * k, a.z + dt, a.w); }
  g[id.x] = a;
}`;
const SHARED = (n, filtered) => UNI + HASH + GROUND(n, filtered) + ROOM + /* wgsl */`
@group(1) @binding(3) var light: texture_2d<f32>; @group(1) @binding(4) var track: texture_2d<f32>; @group(1) @binding(5) var<storage, read> bd: array<vec4f>;
@group(1) @binding(6) var atlas: texture_2d<f32>; @group(1) @binding(7) var noise: texture_2d<f32>; @group(1) @binding(8) var again: sampler;
const WARM = vec3f(1., .87, .68); const COOL = vec3f(.56, .68, .95);
fn lightOn(p: vec2f) -> vec4f { let e = max(abs(p.x), abs(p.y)); let L = textureSampleLevel(light, smp, uv(p / 1.3), 0.); return mix(L, vec4f(1.), smoothstep(.56, .64, e)); } // beyond the map of light lies open table
fn fallAt(p: vec2f) -> f32 { let q = p - vec2f(-.12, .02); return mix(1., 1.5 * exp(-dot(q, q) / .34), .8) * mix(exp(-2.1 * max(length(q) - .55, 0.)), 1., .35); }
fn beadShade(p: vec3f) -> f32 { var lit = 1.; for (var i = 0; i < 2; i++) { let b = bd[i]; if (b.w <= 0.) { continue; } let o = p - b.xyz; let k = dot(o, lamp()); if (k < 0.) { let q = sqrt(max(dot(o, o) - k * k, 0.)); let pen = .0008 - .05 * k; lit *= smoothstep(b.w - pen, b.w + pen, q); } } return lit; }
struct Eye { o: vec3f, f: vec3f, r: vec3f, up: vec3f };
fn eye() -> Eye { let f = normalize(u.tgt.xyz - u.cam.xyz); let r = normalize(cross(vec3f(0., 1., 0.), f)); return Eye(u.cam.xyz, f, r, cross(f, r)); }
const NEAR = .02; const FAR = 8.;
fn depthOf(z: f32) -> f32 { return NEAR / max(z, NEAR); } // z along the view; nearer is greater
`;
/** Made once: a patch of 64 by 64 grains that repeats (where each is, how near its edge, its dome), and slow noise. Each grain's colour and tilt come from its own number, so the repeat does not show. */
export const BAKE = HASH + /* wgsl */`
@group(0) @binding(0) var atlas: texture_storage_2d<rgba16float, write>; @group(0) @binding(1) var noise: texture_storage_2d<rgba8unorm, write>;
struct Grain { id: vec2f, off: vec2f, gap: f32, dome: f32 };
fn round64(c: vec2f) -> vec2f { return c - 64. * floor(c / 64.); }
fn grain(p: vec2f) -> Grain {
  let q = p; let b = floor(q); var bd1 = 9.; var b2 = 9.; var g: Grain;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let c = b + vec2f(f32(x), f32(y)); let h = hs(round64(c)); let r = c + .5 + (h - .5) * ${JITTER} - q; let dd = length(r) - .26 * fract(h.x * 57. + h.y * 31.); if (dd < bd1) { b2 = bd1; bd1 = dd; g.id = c; g.off = -r; } else if (dd < b2) { b2 = dd; } } } // grains of unequal size
  g.gap = b2 - bd1; let e = max(bd1 + .13, 0.); let s = .75 + .5 * hs(round64(g.id) + vec2f(311., 9.)).y; g.dome = s * sqrt(max(1. - e * e * 1.7, 0.)) * smoothstep(0., .22, g.gap); return g; // a small dome, lower where it meets the next
}
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  let g = grain((vec2f(id.xy) + .5) / 16.); textureStore(atlas, id.xy, vec4f(g.off, g.gap, g.dome));
  if (id.x < 512u && id.y < 512u) { let q = (vec2f(id.xy) + .5) / 8.; let b = floor(q); let f = q - b; let s = f * f * (3. - 2. * f); let v = mix(mix(hs(round64(b)).x, hs(round64(b + vec2f(1., 0.))).x, s.x), mix(hs(round64(b + vec2f(0., 1.))).x, hs(round64(b + vec2f(1., 1.))).x, s.x), s.y); textureStore(noise, id.xy, vec4f(v)); }
}`;
/** How far every ray in a block of 8 by 8 pixels may go before any of them can meet the land. */
const WALK = /* wgsl */`
// how steep the sand stands says how far a ray may safely go for a given gap to the ground. Smooth dunes and rained-on sand: about 1 in 1. Made rough land is much steeper before it slumps, and a block of rays that trusts too low a figure starts behind a ridge: that was the checkerboard
fn walk(o: vec3f, d: vec3f, start: f32, far: f32, steps: i32, slack: f32, wet: bool) -> f32 {
  var t = start; let safe = 1. / (u.sea.z * u.view.w * length(d.xz) + abs(d.y));
  for (var i = 0; i < steps; i++) { let p = o + d * t; let e = out(p.xz); var h: f32; if (wet) { h = topAt(p.xz); } else { h = groundAt(p.xz); } h *= u.view.w; if (e > 0.) { h = max(fallen(p.xz, h, e), u.tgt.w); } let gap = p.y - h; if (gap < slack * t + .00002) { return t; } t += gap * safe; if (t > far || (d.y > 0. && p.y > u.sea.w * u.view.w)) { return 1e9; } }
  return t;
}
fn startOf(o: vec3f, d: vec3f) -> f32 { let top = u.sea.w * u.view.w; return select(0., (top - o.y) / d.y, o.y > top && d.y < 0.); }
`;
export const AHEAD = (n, filtered) => UNI + GROUND(n, filtered, 4) + WALK + /* wgsl */`
@group(1) @binding(3) var made: texture_storage_2d<r32float, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  let R = u.view.xy; let xy = (vec2f(id.xy) * 8. + 4. - .5 * R) * vec2f(1., -1.) / (.5 * R.y) - moved(); let f = normalize(u.tgt.xyz - u.cam.xyz); let r = normalize(cross(vec3f(0., 1., 0.), f)); let d = normalize(f * u.cam.w + r * xy.x + cross(f, r) * xy.y);
  var t = 1e9; if (d.y < .32) { t = walk(u.cam.xyz, d, max(startOf(u.cam.xyz, d) - .06, 0.), 7., 60 + i32(min(40. * (u.sea.z - 1.15), 160.)), 8. / (.5 * R.y * u.cam.w) * 1.8, true); }
  textureStore(made, id.xy, vec4f(min(t, 7.)));
}`;
/** What the hand points at (place on the map, -1: not the land), and how much water runs in the left, middle and right third of the map, for the ear. */
export const FEEL = (n, filtered) => UNI + GROUND(n, filtered, 4) + WALK + /* wgsl */`
@group(1) @binding(3) var<storage, read_write> o: array<vec4f>; @group(1) @binding(6) var<storage, read> A: array<vec4f>; @group(1) @binding(7) var<storage, read> F: array<vec2f>;
@compute @workgroup_size(1) fn main() {
  o[0] = vec4f(-1.); if (u.hand.x >= 0.) { let xy = (u.hand.xy - .5) * vec2f(2., -2.) * vec2f(u.view.x / u.view.y, 1.) - moved(); let f = normalize(u.tgt.xyz - u.cam.xyz); let r = normalize(cross(vec3f(0., 1., 0.), f)); let d = normalize(f * u.cam.w + r * xy.x + cross(f, r) * xy.y);
    let t = walk(u.cam.xyz, d, startOf(u.cam.xyz, d), 4., 160, .0004, true); let p = u.cam.xyz + d * t; let m = uv(p.xz); if (t < 4. && min(m.x, m.y) > .02 && max(m.x, m.y) < .98) { o[0] = vec4f(m, t, 1.); } }
  var s = vec3f(0.); for (var y = 0; y < 48; y++) { for (var x = 0; x < 48; x++) { let c = vec2i(vec2f(f32(x) + .5, f32(y) + .5) / 48. * N); let i = c.y * i32(N) + c.x; let k = x / 16; s[k] += length(F[i]); } } o[1] = vec4f(s / 768., A[0].y);
}`;
/** The land bent into a ball. A sheet one wide is laid on a ball whose girth is 2 / bend, so it covers more and more of it, and half of it in the end; past its sides it goes on as its own mirror image, and its low edge
 *  goes under the sea. A place in the room is turned into a place over the flat map; there the sand, the water and the two ways are drawn as ever, with the eye's ray and the lamp turned the same way. */
const BEND = /* wgsl */`
var<private> LAMP: vec3f; fn lamp() -> vec3f { return LAMP; }
struct Bent { p: vec2f, alt: f32, n: vec3f, east: vec3f, north: vec3f };
fn girth() -> f32 { return .31830989 / u.more.z; }
fn tall() -> f32 { let b = u.more.z; return mix(1., .16, b * b * (3. - 2. * b)); }
fn seaNow() -> f32 { return mix(-.16, u.pig[7].w, smoothstep(.30, .95, u.more.z)); }
fn bent(X: vec3f) -> Bent {
  let b = u.more.z; let R = girth(); let y = X.y; let r = sqrt(X.x * X.x + X.z * X.z + (R + y) * (R + y)); let alt = (X.x * X.x + X.z * X.z + 2. * R * y + y * y) / (r + R); let n = vec3f(X.x, R + y, X.z) / r; // exact also where the ball is still very large
  let th = .62 * b * b * b; let c = cos(th); let s = sin(th); let m = vec3f(n.x, n.y * c - n.z * s, n.z * c + n.y * s); let f = .305 * b; let cf = cos(f); let sf = sin(f); let up = clamp(m.y * sf + m.z * cf, -1., 1.); let fore = m.y * cf - m.z * sf;
  var lon = atan2(m.x, fore) - u.more.w; if (lon > 3.14159265) { lon -= 6.2831853; } if (lon < -3.14159265) { lon += 6.2831853; } let wide = 3.14159265 * b; let high0 = wide * (1. - .4165 * b * b);
  let A = vec3f(0., sf * c + cf * s, cf * c - sf * s); let E0 = cross(n, A); let el = max(length(E0), 1e-5); let east = E0 / el; let north = cross(east, n); // A: where the pole points, in the room
  return Bent(vec2f(clamp(lon / wide, -1.45, 1.45), clamp((asin(up) - f) / high0, -1.4, 1.4)), alt, n, east, north); }
fn stands(p: vec2f) -> f32 { let e = out(p); var h = topAt(vec2f(p.x, max(p.y, -.496))) * u.view.w; if (e > 0.) { h = max(fallen(p, h, e), u.tgt.w); } return h - max(-.496 - p.y, 0.) * .5 * u.more.z; }
fn bentWalk(o: vec3f, d: vec3f, start: f32, far: f32, steps: i32, slack: f32) -> f32 {
  let k = tall(); let sea = seaNow(); let R = girth(); let c = vec3f(0., -R, 0.); let q = o - c; let g = dot(q, d); let top = R + (u.sea.w + .02) * k; let w = g * g - dot(q, q) + top * top; if (w < -.02 * top) { return 1e9; } var t = max(start, -g - sqrt(max(w, 0.)) - .01); if (length(q) < top + .02) { t = start; }
  for (var i = 0; i < steps; i++) { let B = bent(o + d * t); let gap = B.alt - max(stands(B.p), sea) * k; if (gap < slack * t + .00002) { return t; } let dn = dot(d, B.n); if (t > far || (dn > 0. && B.alt > (u.sea.w + .03) * k)) { return 1e9; } t += max(gap / ((u.sea.z + .1) * k + abs(dn)), slack * t * .5); }
  return t; }
`;
/** The scene's shader, or its first pass, made to walk over the bent land. */
const bend = code => { const swap = (a, b) => { if (!code.includes(a)) throw Error('nothing to bend: ' + a); code = code.replace(a, b); }; swap('fn lamp() -> vec3f { return u.lamp.xyz; }', ''); swap('fn moved() ->', BEND + 'fn moved() ->'); return { swap, get code() { return code; } }; };
export const AHEAD_BENT = (n, filtered) => { const c = bend(AHEAD(n, filtered)); c.swap('if (d.y < .32) { t = walk(u.cam.xyz, d, max(startOf(u.cam.xyz, d) - .06, 0.), 7., 60 + i32(min(40. * (u.sea.z - 1.15), 160.)), 8. / (.5 * R.y * u.cam.w) * 1.8, true); }', 't = bentWalk(u.cam.xyz, d, 0., 7., 60, 8. / (.5 * R.y * u.cam.w) * 1.8);'); return c.code; };
export const SCENE_BENT = (n, filtered) => { const c = bend(SCENE(n, filtered)), i = (c.swap('let calm = smoothstep(.0005, .006, depth);', 'let calm = smoothstep(.0005, .006, depth) * (1. - .8 * u.more.z);'), c.swap('900.) * 14. * lit', 'mix(900., 260., u.more.z)) * mix(14., 3., u.more.z) * lit'), c.swap('pow(k, 60.) * 1.6 + smoothstep(.9965, .9985, k) * 30.)', 'pow(k, 60.) * mix(1.6, .25, u.more.z) + smoothstep(.9965, .9985, k) * mix(30., .4, u.more.z))'), c.code.indexOf('@fragment fn fs(')); /* from afar the lamp's image on a river breaks into beads, so on the ball it is wider and weaker */
  c.swap(c.code.slice(i), /* wgsl */`fn water(n: vec3f, east: vec3f, north: vec3f, d: vec3f, l: vec3f, depth: f32, p: vec2f) -> vec3f { let r = (vec2f(dust(p * 40.), dust(p * 40. + 31.)) - .5) * .030; let m = normalize(n + east * r.x + north * r.y); let hv = normalize(l - d); let day = smoothstep(-.04, .18, dot(n, l)); let fr = .03 + .6 * pow(1. - max(dot(-d, m), 0.), 5.);
  let body = mix(vec3f(.085, .150, .160), vec3f(.010, .028, .045), smoothstep(0., .06, depth)); return body * (WARM * u.lamp.w * .55 * max(dot(n, l), 0.) + COOL * u.tune.y * .35) + WARM * u.lamp.w * day * (.35 * pow(max(dot(m, hv), 0.), 420.) + .030 * pow(max(dot(n, hv), 0.), 18.)) + vec3f(.05, .055, .065) * fr; }
// dark sand far below, once the ball is nearly whole: a pool of the lamp's light, and in it the ball's own soft shadow
fn floorAt(o: vec3f, d: vec3f) -> vec4f { let k = smoothstep(.72, 1., u.more.z); let R = .31831 + .16 * max(u.pig[7].w, 0.); let y = -.31831 - R; /* it rests on the floor */ if (k <= 0. || d.y > -.02) { return vec4f(GLOOM, 6.); } let t = (y - o.y) / d.y; let p = o + d * t; let l = u.lamp.xyz; let c = vec3f(0., -.3183, 0.); let q = c - p; let s = dot(q, l); let m = length(q - l * s) / R; let soft = clamp(s * .9, .10, .34); let shade = mix(1., smoothstep(1. - soft, 1. + soft, m), step(0., s)); let foot = 1. - .95 * exp(-dot(p.xz, p.xz) * 17.);
  let pool = exp(-dot(p.xz, p.xz) * .55); let g = .80 + .4 * dust(p.xz * 60.); return vec4f(GLOOM + k * pool * g * foot * vec3f(.20, .135, .080) * (.10 + .55 * shade * l.y), min(t, 6.)); }
@fragment fn fs(@builtin(position) at: vec4f) -> Seen {
  let R = u.view.xy; let xy = vec2f(at.x - .5 * R.x, .5 * R.y - at.y) / (.5 * R.y) - moved(); let E = eye(); let o = E.o; let d = normalize(E.f * u.cam.w + E.r * xy.x + E.up * xy.y); let along = dot(d, E.f); let pxa = 1. / (.5 * R.y * u.cam.w);
  let near = textureLoad(ahead, vec2i(at.xy) / 8, 0).r; var t = 1e9; if (near < 6.99) { t = bentWalk(o, d, near * .998, 7., 70, pxa * .6); } if (t > 6.9) { let f = floorAt(o, d); return Seen(vec4f(f.rgb, f.a), depthOf(f.a * along)); }
  let b = u.more.z; let B = bent(o + d * t); let turn = u.lamp.xyz; let ld = vec3f(dot(turn, B.east), dot(turn, B.n), dot(turn, B.north)); let dd = vec3f(dot(d, B.east), dot(d, B.n), dot(d, B.north)); LAMP = ld; let h = stands(B.p); let sea = seaNow();
  var c = min(sand(vec3f(B.p.x, h, B.p.y), dd, t * pxa * mix(1., 1.5, b)), vec3f(30.)); if (h < sea) { c = mix(c, water(B.n, B.east, B.north, d, turn, sea - h, B.p), smoothstep(0., .0016, sea - h) * (1. - step(u.more.y, -.5) * smoothstep(.45, .62, textureSampleLevel(track, smp, uv(B.p), 0.).y))); } /* a ruler's line lies on the water */
  return Seen(vec4f(mix(c, GLOOM, smoothstep(.7, 4., t) * step(.5, out(B.p)) ), t), depthOf(t * along)); }`);
  c.swap('broad = sloped(p.xz); }\n', 'broad = sloped(p.xz); } broad = normalize(broad / max(broad.y, .2) + vec3f(0., 0., u.pig[6].w * u.more.z));\n');
  c.swap('let R = lightOn(p.xz); var lit = R.x', 'let R0 = lightOn(p.xz); let R = vec4f(mix(R0.x, 1., .55 * u.more.z), R0.yzw); var lit = smoothstep(-.10, .10, l.y + .25 * (1. - u.more.z)) * R.x');
  c.swap('let fall = fallAt(p.xz);', 'let fall = mix(fallAt(p.xz), .95, u.more.z);'); return c.code; };
const SEEN = '2.3'; // pixels across the smallest grain that is drawn
export const SCENE = (n, filtered) => SHARED(n, filtered) + FULLSCREEN + WALK + /* wgsl */`
@group(1) @binding(11) var ahead: texture_2d<f32>; @group(1) @binding(12) var painting: texture_2d<f32>;
struct Grain { id: vec2f, off: vec2f, gap: f32, dome: f32 };
fn grainOf(p: vec2f, w: f32) -> Grain { let q = p / w; let t = textureLoad(atlas, vec2i(fract(q / 64.) * 1024.), 0); return Grain(floor(q - t.xy), t.xy, t.z, t.w); } // from the baked pattern; a grain's own number is still its own
fn grain(p: vec2f) -> Grain { return grainOf(p, u.look.x); }
// Sand must look like sand from any distance. Where a grain would be smaller than about two pixels it gives way to one twice as wide, grain by whole grain, so that nothing fades and no line shows.
struct Lot { g: Grain, w: f32 };
fn lot(p: vec2f, px: f32) -> Lot { let k = max(log2(${SEEN} * px / u.look.x), 0.); let w = u.look.x * exp2(floor(k)); if (k > 0.) { let big = grainOf(p, 2. * w); if (hs(big.id + vec2f(57., 1300.)).x < fract(k)) { return Lot(big, 2. * w); } } return Lot(grainOf(p, w), w); }
// Loose grains lying on the others, thickest along the banks. xy: from its middle, in its own radii; z: its number; w: how high it stands here (0: none)
fn loose(p: vec2f, thick: f32) -> vec4f { let w = u.look.x * 2.3; let q = p / w; let b = floor(q); let h = hs(b + vec2f(919., 77.)); if (h.x > thick) { return vec4f(0.); } let k = hs(b + vec2f(19., 477.)); let r = .19 + .12 * k.x; let o = (q - b - mix(vec2f(r), vec2f(1. - r), k)) / r; let d = dot(o, o); if (d >= 1.) { return vec4f(0.); } return vec4f(o, h.x / max(thick, 1e-4), sqrt(1. - d) * r * 2.3); }
fn sloped(p: vec2f) -> vec3f { let s = textureSampleLevel(film, smp, on(p), 0.).ba * u.view.w; return normalize(vec3f(-s.x, 1., s.y)); } // on the map only: beyond it use normalAt
fn way(p: vec2f) -> f32 { let t = textureSampleLevel(track, smp, uv(p), 0.); return max(t.x, t.y); }
fn normalAt(p: vec2f, e: f32) -> vec3f { return normalize(vec3f(high(p - vec2f(e, 0.)) - high(p + vec2f(e, 0.)), 2. * e, high(p - vec2f(0., e)) - high(p + vec2f(0., e)))); }
fn sphere(o: vec3f, d: vec3f, c: vec3f, r: f32) -> f32 { let q = o - c; let b = dot(q, d); let k = b * b - dot(q, q) + r * r; if (k < 0.) { return 1e9; } let h = -b - sqrt(k); return select(1e9, h, h > 0.); }
fn dust(p: vec2f) -> f32 { return textureSampleLevel(noise, again, p * 9. / 64., 0.).r; }
// A skin of ochre over a few broad, uneven beds, as sand is laid by hand: they show only where water has cut through the skin.
// place: height above the tilted table the land was made on; cut: sand gained or lost here; r, r2: this grain's own numbers.
fn layer(p: vec2f, high0: f32, cut: f32, r: f32, r2: f32) -> vec3f {
  if (cut > .004 + r * .006) { return u.pig[5].rgb; } let skin = u.soil.x * (.7 + .7 * dust(p * .8 + 4.)) + (r - .5) * u.soil.z; if (-cut < skin) { return u.pig[0].rgb; }
  // the beds lie almost level, so on a slope each is a thin band that follows it; uneven in thickness, some missing, and ragged by whole grains
  let x = (high0 / u.view.w - .2 * (.5 + p.y) + .5 + (dust(p * .4) - .5) * .03 + (dust(p * 1.7) - .5) * .006 + (r2 - .5) * .0032) / u.soil.y; let k = floor(x); let f = x - k; let h = hs(vec2f(k, 37.));
  if (f < .16 + .34 * h.x && h.y > .22) { return u.pig[3].rgb; } if (f > .66 && f < .66 + .16 * h.x && h.y < .55) { return u.pig[4].rgb; } return mix(u.pig[2].rgb, u.pig[1].rgb, .55 * step(.5, h.y));
}
// far-off sand, for mirrors: no grains
// ---- the planet: a ball over the sand. Its hills are the land's own heights, levelled; the map goes twice round, and near its two sides, an eighth of its width, each height is mixed with the one across the join, as paint.js does for the colours
fn levelled(q: vec2f) -> f32 { return groundAt(vec2f(q.x - .5, .5 - q.y)) - u.pig[6].w * (1. - q.y) - u.pig[7].w; }
fn bodyOf(n: vec3f) -> vec3f { let a = u.more.x * .11; let v = vec3f(n.x, n.y * .90 + n.z * .436, n.z * .90 - n.y * .436); return vec3f(v.x * cos(a) - v.z * sin(a), v.y, v.x * sin(a) + v.z * cos(a)); }
fn placeOn(b: vec3f) -> vec2f { return vec2f(fract(atan2(b.x, b.z) / 3.14159265), acos(clamp(b.y, -1., 1.)) / 3.14159265); }
fn swellAt(b: vec3f) -> f32 { let q = placeOn(b); var h = levelled(q); let w = .5 * (1. - smoothstep(0., .125, min(q.x, 1. - q.x))); if (w > 0.) { h = mix(h, levelled(vec2f(1. - q.x, q.y)), w); } return max(h, 0.) * smoothstep(0., .16, min(q.y, 1. - q.y)); }
fn radius(n: vec3f) -> f32 { return ballR() * (1. + min(.16 * swellAt(bodyOf(n)), .022)); }
fn ballHit(o: vec3f, d: vec3f) -> f32 { let R = ballR(); if (R < .002) { return 1e9; } var t = sphere(o, d, BALL, R * 1.03); if (t > 1e8) { return 1e9; } for (var i = 0; i < 64; i++) { let q = o + d * t - BALL; let l = length(q); if (l > R * 1.04) { return 1e9; } let g = l - radius(q / l); if (g < .0003) { return t; } t += max(g * .5, .0004); } return 1e9; }
fn ballShade(p: vec3f) -> f32 { let R = ballR(); if (R < .002) { return 1.; } let o = p - BALL; let k = dot(o, lamp()); if (k > 0.) { return 1.; } let q = sqrt(max(dot(o, o) - k * k, 0.)); let pen = .012 - .06 * k; return smoothstep(R * 1.03 - pen, R * 1.03 + pen, q); }
fn ball(p: vec3f, d: vec3f, px: f32) -> vec3f {
  let R = ballR(); let n0 = normalize(p - BALL); let b = bodyOf(n0); let a = abs(b); var f: vec2f; if (a.y > a.x && a.y > a.z) { f = b.xz; } else if (a.x > a.z) { f = b.zy; } else { f = b.xy; }
  let L = lot(f * R, px); let r = hs(L.g.id + vec2f(7000., 300.)); let vis = clamp(L.w / px * .62 - .55, 0., 1.); let c2 = f - L.g.off * L.w / R * vis; var m = b; if (a.y > a.x && a.y > a.z) { m = vec3f(c2.x, b.y, c2.y); } else if (a.x > a.z) { m = vec3f(b.x, c2.y, c2.x); } else { m = vec3f(c2, b.z); } m = normalize(m);
  let q = placeOn(m); let s = textureSampleLevel(painting, smp, q, 0.).rgb; var alb = s * s; let h = swellAt(m); if (min(q.y, 1. - q.y) < .080 + (r.y - .5) * .02 + .25 * h) { alb = u.pig[4].rgb; } alb *= (1. + (r.x - .5) * .45 * vis) * mix(1., .5 + .56 * smoothstep(0., .34, L.g.gap), vis);
  let t1 = normalize(cross(vec3f(0., 1., 0.02), n0)); let t2 = cross(n0, t1); let e = max(.008, 1.5 * px / R); let g = vec2f(radius(normalize(n0 + t1 * e)) - radius(normalize(n0 - t1 * e)), radius(normalize(n0 + t2 * e)) - radius(normalize(n0 - t2 * e))) / (2. * e * R); let broad = normalize(n0 - 5. * (t1 * g.x + t2 * g.y));
  let n = normalize(broad + (t1 * (L.g.off.x + r.x - .5) + t2 * (L.g.off.y + r.y - .5)) * .7 * vis); let l = lamp(); let sun = max(dot(n, l), 0.) * smoothstep(-.03, .16, dot(n0, l));
  return alb * (WARM * u.lamp.w * .9 * sun + COOL * u.tune.y * .30 * (.5 + .5 * n.y) + vec3f(.9, .6, .38) * .30 * max(-n0.y, 0.) * smoothstep(1., -.4, n0.x)); // the night side has the room's faint light and a little from the sand
}
// The clouds: the land once, twice as large as itself, so that nothing is seen twice; it sways a little. Heaps of white (paint.js) float over blue sand: x how much is covered, y how high it stands.
fn cloudAt(p: vec2f) -> vec2f { let q = .5 + (uv(p) - .5) * .5 + vec2f(.018 * sin(u.more.x * .05), .014 * sin(u.more.x * .037)); let t = textureSampleLevel(painting, smp, clamp(q, vec2f(.002), vec2f(.998)), 0.); return vec2f(t.r, t.a); }
fn heap(p: vec2f) -> f32 { return .50 * cloudAt(p).y; }
// how much of a cloud covers this place, its edge frayed to threads and single grains
fn white(p: vec2f) -> f32 { let k = cloudAt(p).x; return smoothstep(.22, .80, k + ((dust(p * 26.) - .5) * .9 + (dust(p * 70. + 5.) - .5) * .6) * smoothstep(.0, .25, k) * smoothstep(1., .6, k)); }
// the clouds float: their soft shadow lies on the sand well to one side of them
fn cloudShadow(p: vec2f) -> f32 { let l = lamp(); let way = normalize(l.xz); let c = p + way * .21; let e = .016; return .25 * (cloudAt(c + vec2f(e, 0.)).x + cloudAt(c - vec2f(e, 0.)).x + cloudAt(c + vec2f(0., e)).x + cloudAt(c - vec2f(0., e)).x); }
fn heapShade(p: vec2f) -> f32 { let l = lamp(); let way = normalize(l.xz); let rise = l.y / length(l.xz); let h = heap(p); var lit = 1.; for (var i = 1; i < 11; i++) { let s = .0040 * f32(i * i) + .006; let over = heap(p + way * s) - h - rise * s; lit = min(lit, 1. - .80 * smoothstep(-.10 * s - .001, .16 * s + .001, over)); } return lit; }
fn plain(p: vec3f) -> vec3f {
  if (out(p.xz) > .2) { return vec3f(.02, .017, .014); } var n: vec3f; if (out(p.xz) > 0.) { n = normalAt(p.xz, C * 1.5); } else { n = sloped(p.xz); } let L = lightOn(p.xz); let a = landAt(p.xz); let alb = layer(p.xz, a.x * u.view.w, textureSampleLevel(soil, smp, uv(p.xz), 0.).x, .5, .5) * mix(1., u.soil.w, a.w);
  return alb * (WARM * u.lamp.w * fallAt(p.xz) * max(dot(n, lamp()), 0.) * L.x + COOL * u.tune.y * L.y);
}
fn sky(d: vec3f) -> vec3f { // the dark room, with the lamp's glow low on its own side
  let l = lamp(); let k = max(dot(d, l), 0.); return mix(vec3f(.050, .044, .040), vec3f(.012, .015, .022), clamp(d.y * 1.6, 0., 1.)) + vec3f(1., .80, .55) * (pow(k, 6.) * .22 + pow(k, 60.) * 1.6 + smoothstep(.9965, .9985, k) * 30.)
    + vec3f(.80, .82, .88) * (1.0 * exp(-pow((d.y - .36) / .10, 2.)) + .85 * exp(-pow((d.y - .60) / .20, 2.))) * exp(-pow((d.x + .10) / .50, 2.)) * step(0., d.z) * .22; // and the faintest light from beyond the hills: the water is black, and shows the lit slopes
}
const SILT = vec3f(.070, .044, .025);
fn glass(p: vec3f, d: vec3f, n: vec3f, under: vec3f, depth: f32) -> vec3f {
  let r = reflect(d, n); let rd = normalize(vec3f(r.x, max(r.y, .004), r.z)); let fr = .05 + .95 * pow(1. - max(dot(-d, n), 0.), 5.);
  let film = smoothstep(.0012, .006, depth); /* a film is wet sand; only deeper water is a mirror */ let clear = fr * film; var t = .6; if (clear > .045) { t = walk(p + vec3f(0., .0004, 0.), rd, .004, .6, 24, .003, false); if (t < .014) { t = .6; /* the pool's own ripples, not a shore */ } } // looked at from above, water mirrors too little for the land in it to be seen
  var c: vec3f; if (clear <= .045) { c = mix(sky(rd), vec3f(.03), .6); } else if (t < .6) { c = min(plain(p + rd * t) * .45, vec3f(.16)); /* moving water blurs what it mirrors: a sunlit crest seen whole is a hard gold line */ } else { c = sky(rd); }
  for (var i = 0; i < 2; i++) { let b = bd[i]; if (b.w > 0.) { let h = sphere(p, rd, b.xyz, b.w); if (h < 1e8) { let m = normalize(p + rd * h - b.xyz); c = (max(room(reflect(rd, m)), vec3f(.3) * (.4 + m.y * m.y)) + WARM * pow(max(dot(m, lamp()), 0.), 3.) * 1.2) * select(STEEL, BRASS, i == 0) * 1.6; } } }
  return under * mix(.84, .46, smoothstep(.0010, .0019, depth)) * exp(-depth * vec3f(210., 270., 340.)) * (1. - fr * film) + c * fr * film + SILT * mix(1., .17, smoothstep(.0006, .0085, depth)) * (.45 + clamp(.55 - 7. * dot(n.xz, normalize(lamp().xz)) * -1., 0., 1.6)) * (1. - exp(-depth * 420.)); // brown with what it carries, darker where it is deep
}
fn sand(at: vec3f, d: vec3f, px: f32) -> vec3f {
  let p = at; let l = lamp(); let gw = u.look.x; let own = clamp(gw / px * .62 - .55, 0., 1.); /* how well the true grains can be seen */ let picked = lot(p.xz, px); let G = picked.g; let vis = clamp(picked.w / px * .62 - .55, 0., 1.); let r = hs(G.id + vec2f(7000., 300.)); let r2 = hs(G.id + vec2f(91., 5000.)); let L = landAt(p.xz); let o = out(p.xz); var broad: vec3f; if (o > 0.) { broad = normalAt(p.xz, max(C * 1.2, px)); } else { broad = sloped(p.xz); }
  let away = step(1e-5, o); let S = textureSampleLevel(soil, smp, on(p.xz), 0.); let mid = mix(p.xz, p.xz - G.off * picked.w, vis);
  // a bead's way: a groove with a soft bank, its floor dusted with the bead's own metal. trod: 0 outside, 1 along the middle
  let mine = textureSampleLevel(track, smp, uv(p.xz - G.off * picked.w * .3 * vis), 0.).xy * (1. - away) * (1. - u.pig[5].w) * step(max(abs(p.x), abs(p.z)), .5) * max(step(u.sea.x + .00005, L.x), step(u.more.y, -.5)) /* a way ends at the sea, a ruler's line does not */ * (1. - step(1.5, u.more.y) * u.pig[3].w) /* no ways among clouds */; let trod = max(mine.x, mine.y); let sky0 = clamp(u.more.y, 0., 1.) * u.pig[3].w; if (sky0 > 0.) { let e = .007; let g = vec2f(heap(p.xz + vec2f(e, 0.)) - heap(p.xz - vec2f(e, 0.)), heap(p.xz + vec2f(0., e)) - heap(p.xz - vec2f(0., e))) / (2. * e); broad = normalize(broad - vec3f(g.x, 0., g.y) * sky0 * smoothstep(.3, .7, cloudAt(p.xz).x)); } 
  if (trod > .004) { let e = max(.0007, .7 * px); let g = vec2f(way(p.xz + vec2f(e, 0.)) - way(p.xz - vec2f(e, 0.)), way(p.xz + vec2f(0., e)) - way(p.xz - vec2f(0., e))) / (2. * e); let rise = g * mix(.0034, -.0030, smoothstep(.16, .40, trod)); broad = normalize(vec3f(broad.x / broad.y - rise.x, 1., broad.z / broad.y - rise.y)); }
  let thick = (.05 + .5 * S.w) * (1. - away) * own; let big = loose(p.xz, thick); let on = big.w > 0.;
  var n = normalize(broad + (vec3f(G.off.x, 0., G.off.y) * .95 + vec3f(r.x - .5, 0., r.y - .5) * .85) * vis); if (on) { n = normalize(broad * (sqrt(max(1. - dot(big.xy, big.xy), 0.)) + .15) + vec3f(big.x, 0., big.y)); }
  let table = o > .5 || (o > 0. && at.y < u.tgt.w + .0006); var alb = layer(p.xz, L.x * u.view.w - .72 * o, S.x - .72 * o, /* the side of the land shows its beds, as a cut does */ mix(.5, r2.x, vis), mix(.5, r.y, vis)); if (table) { alb = u.pig[6].rgb; }
  var puff = 0.; let over0 = u.pig[3].w * (1. - away * (1. - step(.5, u.more.y))); /* clouds do not end where the land does */ if (over0 > 0.) { let q = textureSampleLevel(painting, smp, uv(mid), 0.).rgb; var c = q * q;
    if (u.more.y > 0.) { let few = white(mid); puff = mix(few, step(r.x, few * 1.002), vis); c = mix(vec3f(.016, .062, .165) * (.8 + .4 * dust(mid * 2.)), vec3f(.60, .59, .575), puff); } // white grains lie thinner and thinner towards a cloud's edge
    alb = mix(alb, c, mix(over0, step(r2.x, over0 * 1.001), vis)); }
  if (u.pig[5].w > 0.) { alb = mix(alb, u.pig[0].rgb, u.pig[5].w); } // one of the four views, laid grain by grain
  alb *= .92 + .16 * dust(p.xz * 7. + 3.); if (on) { alb = mix(u.pig[0].rgb, u.pig[5].rgb, big.z) * (.8 + .4 * fract(big.z * 17.)); } else { alb *= (1. + (r2.y - .5) * .5 * vis) * mix(1., .5 + .56 * smoothstep(0., .34, G.gap), vis); }
  let brass = mine.x > mine.y; let leaf = select(STEEL, BRASS, brass); let soft = max(.09, px / .0052 * .7); let rim = select(.62, .55, brass); let gilt = smoothstep(rim - soft, rim + soft, trod + (r.y - .5) * .12 * vis); alb *= mix(1., .55, smoothstep(.10, .45, trod));
  // a grain is wet or it is not: each darkens at its own moment
  let soaked = max(select(L.w, 0., table), .95 * smoothstep(.03, .22, trod)) * (1. - over0) * (1. - u.pig[5].w); let wet = mix(soaked, smoothstep(-.12, .12, soaked - (.12 + .7 * r.x)), vis); let depth = L.z * u.view.w * select(1., 0., table) * (1. - over0); /* the rivers run on over the cut side of the land */
  alb = pow(alb, vec3f(mix(1., 1.15, wet))) * mix(1., u.soil.w, wet);
  let R = lightOn(p.xz); var lit = R.x * beadShade(at) * ballShade(at) * mix(1., .10, smoothstep(0., .06, o)); if (sky0 > 0.) { lit *= mix(1., mix(1. - .72 * cloudShadow(p.xz), heapShade(p.xz), puff), sky0); } let sun = max(dot(n, l), 0.) * smoothstep(-.02, .10, dot(broad, l)); let fall = fallAt(p.xz);
  if (!on && thick > .02) { let toward = normalize(l.xz); lit *= 1. - .75 * step(.02, loose(p.xz + toward * gw * .8, thick).w); } // loose grains throw shadows
  let hv = normalize(l - d); let nh = max(dot(n, hv), 0.); let sheen = mix(pow(nh, 60.) * step(.93, r.x) * 1.5, pow(nh, 160.) * 1.4, wet) * vis * (1. - away);
  let bounce = vec3f(.9, .6, .38) * .16 * R.y + vec3f(.55, .62, .78) * puff * sky0 * .42; var c = alb * (WARM * u.lamp.w * fall * sun * lit + COOL * u.tune.y * R.y * (exp(-14. * o) * .88 + .12) * (.5 + .5 * n.y) + bounce * exp(-14. * o)) + vec3f(1., .9, .72) * sheen * lit * fall;
  let fw = wet * (.02 + .5 * pow(1. - max(dot(-d, n), 0.), 5.)); c += sky(reflect(d, n)) * fw * R.y * (1. - away); // wet grains mirror a little of the room
  if (gilt > 0.) { let m = normalize(broad + vec3f(r.x - .5, 0., r.y - .5) * .9 * vis + vec3f(G.off.x, 0., G.off.y) * .8 * vis); /* polished brass on lit sand would be cream on cream, so it is deep gold there and bright in the shade; steel is pale everywhere */
    let metal = 1.9 * select(leaf * leaf, vec3f(1., .40, .08), brass) * (WARM * u.lamp.w * fall * lit * (select(.55, .22, brass) * max(dot(m, l), 0.) + select(2.6, 1.5, brass) * pow(max(dot(m, hv), 0.), 24.)) + vec3f(.86, .84, .84) * u.tune.y * R.y * select(.9, 1.5, brass)) * mix(1., .45 + .55 * smoothstep(0., .3, G.gap), vis); c = mix(c, metal, gilt); }
  if (table) { return c; }
  // water stands between the grains first, then over them
  let over = depth - .0009 - max(G.dome * u.look.y * vis, big.w * own) * gw; let cover = smoothstep(-.0001, .00018, over) * (1. - gilt * .9);
  if (cover > 0.) { let k = C * 2.; let a = levelAt(p.xz + vec2f(k, 0.)); let b = levelAt(p.xz - vec2f(k, 0.)); let y1 = levelAt(p.xz + vec2f(0., k)); let y2 = levelAt(p.xz - vec2f(0., k));
    // fine creases that travel with the flow: two copies of one pattern, each carried for a while and then begun again
    let v = vec2f(S.y, -S.z) * C * 60.; let t = u.time.x * .5; let f0 = fract(t); let f1 = fract(t + .5); let m0 = p.xz - v * f0; let m1 = p.xz - v * f1; let w0 = 1. - abs(2. * f0 - 1.);
    let crease = (vec2f(dust(m0 * 11. + floor(t) * 3.), dust(m0 * 11. + 40.)) * w0 + vec2f(dust(m1 * 11. + 9.), dust(m1 * 11. + 70. + floor(t + .5) * 3.)) * (1. - w0) - .5) * min(length(v) * 7., .030);
    var g0 = 0.; var g1 = 0.; let run = length(v); if (run > .0006 && px < .0011) { let way = v / run * .0013; for (var i = 0; i < 6; i++) { let q = way * (f32(i) - 2.5); g0 += dust((m0 + q) * 96.); g1 += dust((m1 + q) * 96. + 31.); } } let streak = smoothstep(.60, .80, g0 / 6.) * w0 + smoothstep(.60, .80, g1 / 6.) * (1. - w0); // fine noise smeared along the flow: threads of light
    let calm = smoothstep(.0005, .006, depth); let wn = normalize(vec3f(((b.x - a.x) * u.view.w / (2. * k) + crease.x) * calm, 1., ((y2.x - y1.x) * u.view.w / (2. * k) + crease.y) * calm)); let men = smoothstep(.0009, 0., over) * .25; let nn = normalize(wn + vec3f(G.off.x, 0., G.off.y) * men);
    // the lamp catches the water's edge along the bank that faces it, as one thin line
    let deeper = vec2f(a.y - b.y, y1.y - y2.y); let facing = smoothstep(.25, .8, dot(deeper / max(length(deeper), 1e-7), normalize(l.xz))); let rimlight = facing * smoothstep(.0001, .0005, over) * (1. - smoothstep(.0008, .0030, over)) * smoothstep(.002, .006, max(max(a.y, b.y), max(y1.y, y2.y))) * (.35 + .9 * dust(p.xz * 40.));
    c = mix(c, WARM * u.lamp.w * fall * rimlight * (.035 + .16 * lit) + glass(vec3f(p.x, max(at.y, L.y * u.view.w), p.z), d, nn, c * .7, max(over, 0.)) + WARM * pow(max(dot(nn, hv), 0.), 900.) * 14. * lit * fall
      + smoothstep(.0006, .0026, run) * smoothstep(.0, .0010, over) * streak * (WARM * u.lamp.w * lit * fall * .10 + vec3f(.62, .70, .86) * u.tune.y * R.y * .42), cover); } // running water glints, in short streaks that go with it
  return c;
}
const GLOOM = vec3f(.040, .032, .027); // the table fades into the dark: no horizon
struct Seen { @location(0) light: vec4f, @builtin(frag_depth) z: f32 };
@fragment fn fs(@builtin(position) at: vec4f) -> Seen {
  let R = u.view.xy; let xy = vec2f(at.x - .5 * R.x, .5 * R.y - at.y) / (.5 * R.y) - moved(); let E = eye(); let o = E.o; let d = normalize(E.f * u.cam.w + E.r * xy.x + E.up * xy.y); let along = dot(d, E.f);
  let pxa = 1. / (.5 * R.y * u.cam.w); var best = 1e9; var hit = -1; for (var i = 0; i < 2; i++) { let b = bd[i]; if (b.w > 0.) { let h = sphere(o, d, b.xyz, b.w); if (h < best) { best = h; hit = i; } } }
  var t = 1e9; if (d.y < .3) { let near = textureLoad(ahead, vec2i(at.xy) / 8, 0).r; if (near < 6.99) { t = walk(o, d, max(near * .998, startOf(o, d)), 7., 60 + i32(min(40. * (u.sea.z - 1.15), 160.)), pxa * .6, true); if (t < 7.) { let q = o + d * t; if (out(q.xz) <= 0.) { let s = textureSampleLevel(film, smp, on(q.xz), 0.); if (s.x <= 0.) { t += clamp((q.y - topAt(q.xz) * u.view.w) / max(u.view.w * dot(vec2f(s.z, -s.w), d.xz) - d.y, .08), 0., 6. * pxa * t); } } } } }
  if (hit >= 0 && best < t) { let b = bd[hit]; let p = o + d * best; let n = normalize(p - b.xyz); let rd = reflect(d, n); let m = select(STEEL, BRASS, hit == 0); let fr = pow(1. - max(dot(-d, n), 0.), 5.); var c = room(rd); let h = walk(p, rd, .001, .7, 26, .004, false); if (h < .7) { c = plain(p + rd * h) * 1.3; } return Seen(vec4f(min(c * mix(m, vec3f(1.), fr), vec3f(30.)), best), depthOf(best * along)); }
  if (u.pig[5].w > .001) { let h = ballHit(o, d); if (h < t) { return Seen(vec4f(min(ball(o + d * h, d, h * pxa), vec3f(30.)), h), depthOf(h * along)); } }
  if (t > 6.9) { return Seen(vec4f(GLOOM, 6.), 0.); }
  // the last part of the way is over single grains: their domes are real, so they stand against each other at a low view
  let px = t * pxa; var p = o + d * t; let gw = u.look.x; let vis = clamp(gw / px * .62 - .55, 0., 1.); let L = landAt(p.xz);
  let near = smoothstep(.35, .6, vis); // only where a grain is wide enough for its height to show
  if (near > 0. && L.z * u.view.w < .0022) { let thick = (.05 + .5 * textureSampleLevel(soil, smp, uv(p.xz), 0.).w * step(out(p.xz), 0.)) * vis; let amp = gw * vis * near; let heaped = thick > .08; let run = amp * u.look.y / max(-d.y, .12); let ny = high(p.xz); var n3: vec3f; if (out(p.xz) > 0.) { n3 = normalAt(p.xz, C); } else { n3 = sloped(p.xz); } let slope = -n3.xz / n3.y;
    var a = t - run; var was = 1.; for (var i = 0; i < 3; i++) { let q = o + d * a; let base = ny + dot(slope, q.xz - p.xz); let gap = q.y - base - max(grain(q.xz).dome * u.look.y, select(0., loose(q.xz, thick).w, heaped)) * amp; if (gap < 0.) { a -= run / 2.5 * clamp(-gap / max(was - gap, 1e-7), 0., 1.); break; } was = gap; a += run / 2.5; } t = min(a, t); p = o + d * t; }
  return Seen(vec4f(mix(min(sand(p, d, px), vec3f(30.)), GLOOM, max(smoothstep(.7, 4., t) * step(.5, out(p.xz)), (1. - u.pig[4].w) * smoothstep(1.3, 3., t))), t), depthOf(t * along));
}`;
/** Carried grains, and rain on its way down: little cards facing the eye. Drop k comes down exactly where, and when, the model lets drop k fall. */
export const BITS = (n, filtered) => SHARED(n, filtered) + HASH2 + /* wgsl */`
@group(2) @binding(0) var<storage, read> g: array<vec4f>;
struct V { @builtin(position) at: vec4f, @location(0) q: vec2f, @location(1) @interpolate(flat) c: vec4f, @location(2) @interpolate(flat) k: vec2f };
fn put(p: vec3f, half0: vec2f, q: vec2f) -> vec4f { let E = eye(); let v = p - E.o; let z = dot(v, E.f); let R = u.view.xy; let s = vec2f(dot(v, E.r), dot(v, E.up)) * u.cam.w / z + moved() + q * half0 * 2. / R.y; return vec4f(s.x * R.y / R.x, s.y, 0., 1.) * vec4f(z, z, 0., z) + vec4f(0., 0., NEAR * 1.0015, 0.) * step(NEAR, z); }
@vertex fn carried(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> V {
  let a = g[i]; let q = vec2f(f32(v & 1u), f32(v >> 1u)) * 2. - 1.; let p = vec2f(a.x - .5, .5 - a.y); if (a.z <= 0.) { return V(vec4f(0., 0., -1., 1.), q, vec4f(0.), vec2f(0.)); }
  let L = landAt(p); let E = eye(); let at = vec3f(p.x, L.y * u.view.w + u.look.x * .12, p.y); let z = max(dot(at - E.o, E.f), NEAR); let size = u.look.x * (.34 + .26 * fract(a.w * 91.)) * .5 * u.view.y * u.cam.w / z; let r = max(size, .9);
  let R = lightOn(p); let kind = fract(a.w * 37.); let c = mix(mix(u.pig[0].rgb, u.pig[5].rgb, smoothstep(.3, .9, kind)), u.pig[1].rgb, step(.82, kind));
  let shown = smoothstep(0., .5, a.z) * (1. - smoothstep(2.5 + 5. * a.w, 3. + 5. * a.w, a.z)) * min(1., size / .9) * step(.0012, L.z) * (1. - u.pig[3].w) * (1. - u.pig[5].w);
  return V(put(at, vec2f(r), q), q, vec4f(c * .8, shown), vec2f(R.x * beadShade(at) * fallAt(p), R.y));
}
@fragment fn grainOf(v: V) -> @location(0) vec4f { let d = dot(v.q, v.q); if (d > 1.) { discard; } let E = eye(); let n = normalize(E.r * v.q.x + E.up * v.q.y - E.f * sqrt(1. - d)); return vec4f(v.c.rgb * (WARM * u.lamp.w * v.k.x * max(dot(n, lamp()), 0.) + COOL * u.tune.y * v.k.y * .8 + .05), v.c.a * (1. - smoothstep(.6, 1., d))); }
fn fromHand(i: u32, q: vec2f) -> V { let r = h2(vec2u(i, 77u)); let turn = fract(u.time.x * 1.7 + r.x); let c = h2(vec2u(i, u32(floor(u.time.x * 1.7 + r.x)))); let a = c.x * 6.283; let p = vec2f(u.under.x - .5, .5 - u.under.y) + vec2f(cos(a), sin(a)) * sqrt(c.y) * .015; let up = (1. - turn) * .10;
  let at = vec3f(p.x, high(p) + up, p.y); let E = eye(); let z = max(dot(at - E.o, E.f), NEAR); let s = .5 * u.view.y * u.cam.w / z; let wide = max(.0009 * s, .7); let long = max(wide, .0045 * s); return V(put(at, vec2f(wide, long), q), q, vec4f(1., .93, .82, min(.0009 * s / 1.6, 1.) * (1. - smoothstep(.06, .10, up))), vec2f(1., wide / long)); }
@vertex fn falling(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> V {
  let q = vec2f(f32(v & 1u), f32(v >> 1u)) * 2. - 1.; let k = u32(u.rain.x) + i; if (i >= 100000u) { return fromHand(i - 100000u, q); } let h = hash2(k, u32(u.rain.z)); let m = (1.5 + floor(vec2f(h) / 4294967296. * ${n - 2}.)) / ${n}.; let p = vec2f(m.x - .5, .5 - m.y);
  let up = (f32(i) + 1. - fract(u.rain.x)) / u.rain.y + u.sea.y; let seen = 1. + 4. * smoothstep(900., 200., f32(k)); /* the first drops are seen from high up, one by one */ let at = vec3f(p.x, high(p) + up, p.y); let E = eye(); let z = max(dot(at - E.o, E.f), NEAR); let s = .5 * u.view.y * u.cam.w / z; let wide = max(.0009 * bigger(k) * s, .7); let long = max(wide, u.rain.w * s);
  return V(put(at, vec2f(wide, long), q), q, vec4f(1., .93, .82, min(.0009 * s / 1.6, 1.) * (1. - smoothstep(.025 * seen, .055 * seen, up)) * (1. - smoothstep(.10, .30, z - u.tune.z))), vec2f(fallAt(p) * 1., wide / long));
}
@fragment fn dropOf(v: V) -> @location(0) vec4f { let d = dot(v.q, v.q); if (d > 1.) { discard; } let core = pow(max(1. - length(v.q - vec2f(-.35, .3)) * 1.6, 0.), 2.); let edge = smoothstep(.45, 1., d) * .5; return vec4f(v.c.rgb * v.k.x * (.12 + 3.2 * core + .5 * edge), v.c.a * (.30 + .7 * core + .3 * edge) * (1. - smoothstep(.8, 1., d))); }
`;
/** A bead's way, laid into the track as it goes. */
export const STROKE = /* wgsl */`
struct V { @builtin(position) at: vec4f, @location(0) p: vec2f, @location(1) @interpolate(flat) s: vec4f, @location(2) @interpolate(flat) w: vec2f };
@vertex fn vs(@builtin(vertex_index) i: u32, @location(0) s: vec4f, @location(1) w: vec2f) -> V { let lo = min(s.xy, s.zw) - w.x; let hi = max(s.xy, s.zw) + w.x; let p = mix(lo, hi, vec2f(f32(i & 1u), f32(i >> 1u))); return V(vec4f(p.x * 2. - 1., 1. - p.y * 2., 0., 1.), p, s, w); }
@fragment fn fs(v: V) -> @location(0) vec4f { let e = v.s.zw - v.s.xy; let t = clamp(dot(v.p - v.s.xy, e) / max(dot(e, e), 1e-12), 0., 1.); let k = clamp(1.15 - length(v.p - v.s.xy - e * t) / v.w.x, 0., 1.); return vec4f(k * (1. - v.w.y), k * v.w.y, 0., 0.); }`;
export const FINISH = UNI + HASH + FULLSCREEN + TONE + /* wgsl */`
@group(1) @binding(0) var smp: sampler; @group(1) @binding(1) var a: texture_2d<f32>;
fn blurAt(z: f32) -> f32 { return clamp(abs(z - u.tune.z) / z * u.tune.w - .10, 0., 1.) * u.view.z; }
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f {
  let q = v.xy / u.view.xy; let m = textureSampleLevel(a, smp, q, 0.); let r = blurAt(m.a); var c = m.rgb; var w = 1.;
  if (r > .4) { let j = h2(vec2u(v.xy)).x * 6.283; let many = clamp(i32(4. + r * 1.8), 5, 18); for (var i = 0; i < many; i++) { let k = sqrt((f32(i) + .5) / f32(many)) * r; let th = f32(i) * 2.39996 + j; let e = textureSampleLevel(a, smp, q + vec2f(cos(th), sin(th)) * k / u.view.xy, 0.); let ok = select(0., 1., blurAt(e.a) >= k * .6); c += min(e.rgb, vec3f(6.)) * ok; w += ok; } }
  c = tone(c / w * lightAt(q)) * u.under.w; let g = select(1.055 * pow(c, vec3f(1. / 2.4)) - .055, 12.92 * c, c < vec3f(.0031308)); return vec4f(g + (h2(vec2u(v.xy)).x - .5) / 255., 1.);
}`;
