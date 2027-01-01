import { IN_BAND } from '../../engine/band.js'; import { HASH, FULL, FINISH as END, SIFT as SIFTS, MELT as MELTS, TONE, BED_BLUR, GRAIN, JITTER } from './borrowed.js';
// Lamp space: x and y across the light, z towards the lamp. GX boxes a side hold the dust; SN by SN texels hold its shadow.
export const GX = 128, SN = 512, GROUP = 256, DRIFT = 768, RIPPLE = 1024, TILE = 2048, MOST = 2 ** 21 - 1;  // a grain's number has 21 bits, its depth 11
const U = /* wgsl */`
struct U { pig: array<vec4f, 4>,  // red, blue, gold, bare
  view: vec4f,                    // width, height, grains (float), grain radius in world units
  cam: vec4f, tgt: vec4f,         // eye, lens; target, how round the edges of the ribbons are
  lamp: vec4f,                    // elevation, azimuth, reach of the lamp's pool, ambient
  turn: vec4f,                    // cos, sin of the turn; lift; half-width of lamp space
  thick: vec4f,                   // how much light the dust stops: in itself, on the bed; light through it; how much smaller than the butterfly this rule is drawn
  look: vec4f,                    // exposure, focus distance, depth of field, relief of the bed
  more: vec4f,                    // steps this frame, grain count (as float), hollows, depth kept sharp round the focus
  rule: vec4f, rule2: vec4f, look2: vec4f,
  life: vec4f,                    // seconds since the old dust began to let go; seconds in this frame; the old dust's step; the number of the present pinch
  pinch: vec4f, cut: vec4f,       // the present pinch: middle and size; the way its colours are cut, and how far it has come
  loose: vec4f, box: vec4f,
  sand: vec4f,                    // how far the bed is a table of sand (0 to 1); over how long a pinch is let go, model units; 1: the dust is drawn as a cord; the share of its grains that need be drawn
  hand: vec4f, seat: vec4f, deck: vec4f, hush: vec4f };   // deck: how far the dust hangs to the right; how much deeper sand must lie before its height gives out; how much larger, less one, and how much higher a falling grain's place must be read since the shape was drawn at another size
     // hush: how far the light is held in a narrow band while a hand moves the picture quickly (engine/band.js)
     // seat: how far back the dust hangs; 1: threads and beads are placed in the room, not in the model; while the dial turns, a number that changes with each picture; how wide a breath moves a grain, model units
                  // the hand that smooths the bed: how far it has come, whether it is there; the share of a young pinch that is counted for its shadow; the share of the old dust that stays standing    // box: the middle of lamp space, and how many times denser its cells are counted than the widest box's
                 // places for threads and beads; how much of the resting dust may rise into the pinch; half the drift's width; how much of the old drift stays
            // the bed's paleness; how far a grain's own rank may move it to the front, in world units; roughness of a grain; the share of the present pinch that need be drawn                  // s, r, b, h
@group(0) @binding(0) var<uniform> u: U;
const S = .041; const BEAD = .021; const THREAD = .0042; const GRAIN = ${GRAIN};` + HASH + /* wgsl */`
fn lamp() -> vec3f { let e = u.lamp.x; let a = u.lamp.y; return vec3f(cos(e) * cos(a), sin(e), cos(e) * sin(a)); }
fn spin(v: vec3f) -> vec3f { return vec3f(u.turn.x * v.x - u.turn.y * v.y, v.z, u.turn.y * v.x + u.turn.x * v.y); }  // Lorenz axes to the room's: its z is up
fn place(q: vec3f) -> vec3f { return spin(q) * S * u.thick.w + vec3f(u.deck.x, u.turn.z, u.seat.x); }
fn inroom(i: u32, q: vec3f, is: f32) -> vec3f { return select(place(q), q, is == 4. || (u.seat.y > 0. && i >= u32(u.more.y))); }   // what is poured by hand is placed in the room itself
fn toLamp(p: vec3f) -> vec3f { let l = lamp(); let a = normalize(cross(vec3f(0, 1, 0), l)); let b = cross(l, a); let q = p - u.box.xyz; return vec3f(dot(q, a), dot(q, b), dot(q, l)) / u.turn.w * .5 + .5; }
fn rate(q: vec3f) -> vec3f { return vec3f(u.rule.x * (q.y - q.x), q.x * (u.rule.y - q.z) - q.y, q.x * q.y - u.rule.z * q.z); }
struct View { o: vec3f, f: vec3f, r: vec3f, up: vec3f };
const NEAR = 1.35; // the dust lies within this of the middle, before and behind
fn eye() -> View { let f = normalize(u.tgt.xyz - u.cam.xyz); let r = normalize(cross(vec3f(0, 1, 0), f)); return View(u.cam.xyz, f, r, cross(f, r)); }
`;
// One grain is two vec4: place and layer (-1..1 through the pinch); the arrow it is stretched along, unit length, and the log of the stretch.
// The same RK4 as model/lorenz.js, and the exact derivative of that step for the arrow.
// One grain is two vec4: its place, and how far through the pinch it lay (-1..1; 2 is steel, 3 brass); then an arrow of unit length and what it is doing:
//   10 and up  flying, in the pinch of that number: the arrow is the way it has been stretched      0  resting, not drawn
//   1  falling: the arrow is its velocity, model units a second                                     2  part of a thread, 3  a bead: these are set from outside
// The flight is the same RK4 as model/lorenz.js, with the exact derivative of that step for the arrow.
const LIFT_DUNE = /* wgsl */`fn dune(p: vec2f) -> f32 { let a = p + .22 * vec2f(sin(p.y * 1.7 + 1.), sin(p.x * 1.3)); let k = a.x * 13. + a.y * 5. + 1.6 * sin(a.y * 2.1 + .7 * sin(a.x * 1.9)); return u.look.w * (.011 * (sin(k) + .28 * sin(2. * k + .8)) * (.55 + .45 * sin(a.x * 1.1 - a.y * 1.6)) + .03 * sin(p.x * 1.1 + 2. * sin(p.y * .7))); }`;
export const MOVE = U + /* wgsl */`
@group(0) @binding(1) var<storage, read_write> p: array<vec4f>; @group(0) @binding(2) var<storage, read_write> w: array<vec4f>; @group(0) @binding(3) var<storage, read_write> fell: array<atomic<u32>>;
fn push(q: vec3f, v: vec3f) -> vec3f { return vec3f(u.rule.x * (v.y - v.x), v.x * (u.rule.y - q.z) - q.x * v.z - v.y, v.x * q.y + q.x * v.y - u.rule.z * v.z); }
struct Two { q: vec3f, v: vec3f };
fn fly(q0: vec3f, v0: vec3f, n: i32, h: f32) -> Two { var q = q0; var v = v0; let m = .5 * h;
  for (var i = 0; i < n; i++) {
    let a = rate(q); let A = push(q, v); let q2 = q + m * a; let v2 = v + m * A; let b = rate(q2); let B = push(q2, v2);
    let q3 = q + m * b; let v3 = v + m * B; let c = rate(q3); let C = push(q3, v3); let q4 = q + h * c; let v4 = v + h * C; let d = rate(q4); let D = push(q4, v4);
    q += h / 6. * (a + 2. * (b + c) + d); v += h / 6. * (A + 2. * (B + C) + D); v /= max(length(v), 1e-20);
  } return Two(q, v); }
// A grain's own place in every pinch: evenly through a ball. Then it is carried to where the pinch is by now.
fn wait(i: u32) -> f32 { return h2(vec2u(i, 131u)).x * u.sand.y; }
fn born(i: u32) { let a = h2(vec2u(i, 101u)); let c = 2. * a.x - 1.; let t = 6.2831853 * a.y; let e = sqrt(max(1. - c * c, 0.)); let way = vec3f(e * cos(t), e * sin(t), c); let m = h2(vec2u(i, 103u)); var b = way * pow(m.x, 1. / 3.);
  if (m.y < .66) { let k = u32(h2(vec2u(i, 113u)).x * 46.); let j = h2(vec2u(k, 211u)); let j2 = h2(vec2u(k, 223u)); let cc = 2. * j.x - 1.; let ce = sqrt(max(1. - cc * cc, 0.)); b = vec3f(ce * cos(6.2831853 * j.y), ce * sin(6.2831853 * j.y), cc) * (.25 + .62 * sqrt(j2.x)) + b * (.13 + .24 * j2.y); }   // 46 crumbs
  else if (m.y < .92) { b *= .8; } else { b = way * (.8 + .7 * m.x * m.x); }
  let far = max(u.cut.w - wait(i), 0.); let n = i32(ceil(far / (.01 * min(1., 60. / u.rule.y)))); let o = fly(u.pinch.xyz + u.pinch.w * b, u.cut.xyz, n, far / max(f32(n), 1.)); p[i] = vec4f(o.q, clamp(dot(b, u.cut.xyz), -1., 1.)); w[i] = vec4f(o.v, u.life.w); }
@compute @workgroup_size(${GROUP}) fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x + u32(u.look2.z); if (i >= u32(u.more.y + u.loose.x)) { return; } let me = w[i]; if (me.w == 2. || me.w == 3. || (me.w == 0. && i >= u32(u.more.y))) { return; } let r = h2(vec2u(i, 107u)); let dt = u.life.y;
  if (me.w == 0.) { if (u.cut.w >= 0. && r.x < u.loose.y) { born(i); } return; }
  // poured by hand: it falls towards the place it is meant for (x and z of the room, in its arrow, with its speed upwards), and lies exactly there
  if (me.w == 4.) { let G = 3.7; let q0 = p[i].xyz; let dt4 = u.life.y; let left = (me.z + sqrt(max(me.z * me.z + 2. * G * max(q0.y, 0.), 0.))) / G; let v4 = me.z - G * dt4; let y4 = q0.y + v4 * dt4; if (y4 > 0. && left > dt4) { p[i] = vec4f(q0.x + (me.x - q0.x) * dt4 / left, y4, q0.z + (me.y - q0.z) * dt4 / left, p[i].w); w[i] = vec4f(me.xy, v4, 4.); return; } let at = vec3f(me.x, 0., me.y);
    let c = (at.xz / u.loose.z * .5 + .5) * ${DRIFT}.; if (all(c >= vec2f(0.)) && all(c < vec2f(${DRIFT}.))) { let m = vec2u(c); atomicAdd(&fell[2u * (m.x + ${DRIFT}u * m.y) + select(0u, 1u, p[i].w > 0.)], u32(round(u.more.y / 1e6 * abs(p[i].w) * 160.))); } w[i] = vec4f(0.); return; }
  if (me.w == 1.) { let k0 = 1. + u.deck.z; var q = p[i].xyz * k0 + vec3f(0., 0., u.deck.w); var v = me.xyz * k0; /* it falls in the room: when the shape is drawn at another size it does not go along */ q += v * dt; let k = exp(-1.7 * dt); let g2 = h2(vec2u(i, 109u)); let swirl = sqrt(-2. * log(max(g2.x, 1e-6))) * 5.2 / u.thick.w * vec2f(cos(6.2831853 * g2.y), sin(6.2831853 * g2.y)); v = vec3f(swirl + (v.xy - swirl) * k, -30. / u.thick.w + (v.z + 30. / u.thick.w) * exp(-2.2 * dt));
    let at = place(q); if (at.y > 0.) { p[i] = vec4f(q, p[i].w); w[i] = vec4f(v, 1.); return; }
    let c = (at.xz / u.loose.z * .5 + .5) * ${DRIFT}.; if (all(c >= vec2f(0.)) && all(c < vec2f(${DRIFT}.))) { let m = vec2u(c); atomicAdd(&fell[2u * (m.x + ${DRIFT}u * m.y) + select(0u, 1u, p[i].w > 0.)], 16u); }
    if (u.cut.w >= 0.) { born(i); } else { w[i] = vec4f(0.); } return; }
  let old = me.w != u.life.w; var q = p[i].xyz;
  if (old && u.life.x > 2.3 * sqrt(r.y) && h2(vec2u(i, 149u)).x >= u.hand.w) { w[i] = vec4f(rate(q) * u.life.z * u.more.x / max(dt, 1e-4) * .7, 1.); return; }                          // it loses its hold, and keeps most of its way
  var h = select(u.rule.w, u.life.z, old); if (!old && u.sand.y > 0.) { h = clamp(u.cut.w - wait(i), 0., h * u.more.x) / u.more.x; if (h <= 0.) { return; } }   // its turn to be let go has not come
  if (u.seat.z > 0. && dt > 0.) { let b = h2(vec2u(i, u32(u.seat.z))); if (b.x < dt * .8) { let c = h2(vec2u(i, u32(u.seat.z) + 7u)); q += (vec3f(b.y, c) - .5) * u.seat.w; } }   // while the dial turns: a breath now and then, or dust that has once run together into a loop could never spread again
  let o = fly(q, me.xyz, i32(u.more.x), h); p[i] = vec4f(o.q, p[i].w); w[i] = vec4f(o.v, me.w);
}`;
// Hénon's bed: for each cell, where its sand lay at the start (model/stir.js, sandAt, in 32 bits). Nothing falls: the bed itself is stirred. much: how much of the new picture is taken at once.
// To trace a cell back costs as many steps as have been done. So each picture that is shown for a while is traced once and held (TRACE: four places to a cell, two bits each: 0 bare, 1 green, 2 gold), and a frame between two of them only looks up where its grains come from.
const STIRS = /* wgsl */`struct Q { c: f32, s: f32, ct: f32, st: f32, bend: f32, n: u32, stride: u32, slide: f32, much: f32, now: i32, to: i32, row: u32 }; @group(0) @binding(0) var<uniform> q: Q; @group(0) @binding(1) var<storage, read_write> o: array<vec2f>; @group(0) @binding(2) var<storage, read_write> kept: array<u32>;
fn lot(c: vec2u) -> f32 { var h = (c.x * 73856093u) ^ (c.y * 19349663u); h = (h ^ (h >> 13u)) * 1274126177u; return f32((h ^ (h >> 16u)) & 65535u) / 65536.; }
fn far(p: vec2f) -> bool { return abs(p.x) > 9. || abs(p.y) > 9.; }
fn back(a: vec2f, n: u32) -> vec2f { var p = a; for (var i = 0u; i < n; i++) { if (far(p)) { break; } let x = p.x * q.c + p.y * q.s; p = vec2f(x, p.y * q.c - p.x * q.s + x * x); } return p; }
fn kind(p: vec2f) -> u32 { return select(0u, select(1u, 2u, p.x < 0.), abs(p.x) < 1.05 && abs(p.y) < 1.05); }
fn place(g: vec2u, k: u32) -> vec2f { return (vec2f(g) + (vec2f(f32(k % 2u), f32(k / 2u)) + .5) / 2. - ${DRIFT / 2}.) / ${DRIFT / 3}.; }`;
export const TRACE = STIRS + /* wgsl */`
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) a: vec3u) { let g = vec2u(a.x, a.y + q.row); var w = 0u; for (var k = 0u; k < 4u; k++) { w |= kind(back(place(g, k), q.n)) << (2u * k); } kept[u32(q.to) * ${DRIFT * DRIFT}u + g.x + ${DRIFT}u * g.y] = w; }`;
export const STIR = STIRS + /* wgsl */`
fn sand(k: u32, m: f32) -> vec2f { return m * vec2f(select(0., 1., k == 1u), select(0., 1., k == 2u)); }
fn held(p: vec2f, which: i32) -> u32 { let c = floor((p * ${DRIFT / 3}. + ${DRIFT / 2}.) * 2.); if (any(c < vec2f(0.)) || any(c >= vec2f(${2 * DRIFT}.))) { return 0u; } let m = vec2u(c); return (kept[u32(which) * ${DRIFT * DRIFT}u + m.x / 2u + ${DRIFT}u * (m.y / 2u)] >> (2u * (m.x % 2u + 2u * (m.y % 2u)))) & 3u; }
fn lies(a: vec2f, n: u32, m: f32, which: i32) -> vec2f { if (m <= 0.) { return vec2f(0.); } if (which >= 0) { return sand(held(a, which), m); } let h = a.x * q.ct + a.y * q.st; return sand(kind(back(vec2f(h, a.y * q.ct - a.x * q.st + q.bend * h * h), n)), m); }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) { var sum = vec2f(0.); let keep = 1. - smoothstep(1.28, 1.48, max(abs(place(g.xy, 0u).x), abs(place(g.xy, 0u).y))); if (lot(g.xy) < keep * keep) { for (var k = 0u; k < 4u; k++) { let p = place(g.xy, k); if (q.slide <= 0.) { sum += lies(p, q.n, 1., q.now); continue; }
  let b = back(p, q.stride); let w = smoothstep(.15, .3, length(b - p)); sum += lies(p + q.slide * (b - p), q.n, 1. - w, q.now) + lies(p, q.n, w * (1. - q.slide), q.now) + lies(p, q.n + q.stride, w * q.slide, q.to); } } let i = g.x + ${DRIFT}u * g.y; o[i] = mix(o[i], sum / 4. * vec2f(24., 40.), q.much); }`;
// What has fallen since the last picture joins the drift, and a little of the old drift sinks into the sand.
// The hand goes from left to right with a curved front; `palm` is how far along its way a place lies.
const PALM = /* wgsl */`fn palm(p: vec2f) -> f32 { return p.x + .16 * (p.y - .1) * (p.y - .1) + .05 * sin(p.y * 2.3 + .6); }`;
export const DRIFTS = U + PALM + /* wgsl */`
@group(0) @binding(1) var<storage, read_write> fell: array<atomic<u32>>; @group(0) @binding(2) var<storage, read_write> lies: array<vec2f>; @group(0) @binding(3) var o: texture_storage_2d<rgba16float, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) q: vec3u) { let i = q.x + ${DRIFT}u * q.y; let n = vec2f(f32(atomicExchange(&fell[2u * i], 0u)), f32(atomicExchange(&fell[2u * i + 1u], 0u))) * 1e6 / u.more.y / 16.; var a = lies[i] * u.loose.w + n;
  if (u.hand.y > 0.) { let b = u.hand.x - palm((vec2f(q.xy) + .5) / ${DRIFT}. * 2. * u.loose.z - u.loose.z); if (b > 0. && b < .5) { a *= 1. - smoothstep(0., .1, b); } } lies[i] = a; textureStore(o, q.xy, vec4f(min(a, vec2f(6e4)), 0., 1.)); }`;
// For the bed to draw from: how much of each colour lies here, which way the heap slopes, and what its own ridges shade.
// On the table the heap is as high as the sand is deep there: deeper always stands higher, though less and less so.
export const SETTLE = U + PALM + /* wgsl */`
@group(0) @binding(1) var a: texture_2d<f32>; @group(0) @binding(2) var s: sampler; @group(0) @binding(3) var o: texture_storage_2d<rgba16float, write>; @group(0) @binding(4) var o2: texture_storage_2d<rgba16float, write>;
fn at(q: vec2f) -> vec2f { return textureSampleLevel(a, s, q / ${DRIFT}., 0.).rg; }
const HIGH = .062; const DEEP = 13.;
fn high(q: vec2f) -> f32 { let t = .25 * (at(q + vec2f(.7, .3)) + at(q + vec2f(-.3, .7)) + at(q - vec2f(.7, .3)) + at(q - vec2f(-.3, .7))); return HIGH * u.deck.y * (1. - exp(-(t.x + t.y) / (DEEP * u.deck.y))); }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) q: vec3u) { let c = vec2f(q.xy) + .5; let T = u.sand.x; let gap = mix(3.6, 1., T); var n = 0.; var g = vec2f(0.); var w = 0.; for (var y = -2; y <= 2; y++) { for (var x = -2; x <= 2; x++) { let e = vec2f(f32(x), f32(y)); let k = exp(-dot(e, e) / 2.6); let t = at(c + e * gap); n += (t.x + t.y) * k; g += e * (t.x + t.y) * k; w += k; } }
  let near = .4 * at(c) + .15 * (at(c + vec2f(1.3, .4)) + at(c + vec2f(-.4, 1.3)) + at(c - vec2f(1.3, .4)) + at(c - vec2f(-.4, 1.3))); let per = f32(${DRIFT}) / (2. * u.loose.z); let m = n / w; let steep = mix(.07 * .022 * exp(-m * .022), HIGH / DEEP * exp(-m / (DEEP * u.deck.y)), T);
  var slope = steep * g / w * 2. / 2.6 / gap * per; var shade = 1.;
  if (T > 0.) { let l = lamp(); let way = normalize(l.xz); let up = l.y / length(l.xz) / per; let h0 = high(c); var d = 1.3; var over = 0.; for (var i = 0; i < 15; i++) { over = max(over, (high(c + way * d) - h0 - up * d) / (.008 + .0016 * d) * (1. - smoothstep(8., 16.7, d))); d *= 1.2; } /* the search ends 16.7 cells away: without the fading a long shadow was cut off there, in stairs one cell high */ shade = 1. - T * clamp(over, 0., 1.); }
  if (u.hand.y > 0.) { let p = c / per - u.loose.z; let b = u.hand.x - palm(p); let e = b / .075; slope += vec2f(1., .32 * (p.y - .1)) * u.hand.y * .05 * 2. / .075 * e * exp(-e * e); if (b > 0.) { slope.y += u.hand.y * (1. - smoothstep(.6, 1.9, u.hand.x)) /* its grooves go before it leaves the table, or they stay behind alone as level stripes */ * .24 * sin(p.y * 62. + 2. * sin(p.y * 9.)) * exp(-b / .55) * smoothstep(0., .1, b); } }
  textureStore(o, q.xy, vec4f(near, slope)); textureStore(o2, q.xy, vec4f(shade, 0., 0., 1.)); }`;
// Drawn once: the slope of the bed's ripples, over 12 units; and a tile of 256 by 256 grains, saying at each point which grain is nearest and how near the next one is.
export const RIPPLES = U + LIFT_DUNE + /* wgsl */`
@group(0) @binding(1) var o: texture_storage_2d<rgba16float, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) q: vec3u) { let p = ((vec2f(q.xy) + .5) / ${RIPPLE}. - .5) * 12.; let e = .006; textureStore(o, q.xy, vec4f(dune(p + vec2f(e, 0.)) - dune(p - vec2f(e, 0.)), dune(p + vec2f(0., e)) - dune(p - vec2f(0., e)), 0., 0.) / (2. * e)); }`;
export const TILES = U + /* wgsl */`
@group(0) @binding(1) var o: texture_storage_2d<rgba8snorm, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) q: vec3u) { let g = (vec2f(q.xy) + .5) / ${TILE / 256}.; let b = floor(g); var bd = 9.; var b2 = 9.; var id = vec2f(0.);
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let c = b + vec2f(f32(x), f32(y)); let w = c - 256. * floor(c / 256.); let r = c + .5 + (hs(w) - .5) * ${JITTER} - g; let dd = dot(r, r); if (dd < bd) { b2 = bd; bd = dd; id = c - b; } else if (dd < b2) { b2 = dd; } } } textureStore(o, q.xy, vec4f(id, sqrt(b2) - sqrt(bd), 0.)); }`;
export const COUNT = U + /* wgsl */`
@group(0) @binding(1) var<storage, read> p: array<vec4f>; @group(0) @binding(2) var<storage, read_write> g: array<atomic<u32>>; @group(0) @binding(3) var<storage, read_write> s: array<atomic<u32>>;
@group(0) @binding(4) var<storage, read> w: array<vec4f>;
fn mark(l: vec2f, n: u32) { let d = vec2u(clamp(l, vec2f(0.), vec2f(.999)) * ${SN}.); atomicAdd(&s[d.x + ${SN}u * d.y], n); }
@compute @workgroup_size(${GROUP}) fn main(@builtin(global_invocation_id) i0: vec3u) {
  let i = vec3u(i0.x + u32(u.look2.z), i0.yz); if (i.x >= u32(u.more.y + u.loose.x)) { return; } let is = w[i.x].w; if (is == 0.) { return; } let l = toLamp(inroom(i.x, p[i.x].xyz, is)); if (any(l <= vec3f(0.)) || any(l >= vec3f(1.))) { return; }
  if (is == 2.) { mark(l.xy, u32(18. * u.more.y / 1e6)); return; }
  if (is == 3.) { for (var k = 0u; k < 160u; k++) { let t = f32(k) * 2.39996; mark(l.xy + vec2f(cos(t), sin(t)) * sqrt(f32(k) / 160.) * BEAD * .5 / u.turn.w, u32(16. * u.more.y / 1e6)); } return; }
  var many = 1u; if (is == u.life.w && u.hand.z < 1.) { many = u32(round(1. / u.hand.z)); if (i.x % many != 0u) { return; } }   // so many grains in so few cells: one in a few speaks for the rest
  let r = vec3f(h2(vec2u(i.x, 5u)), h2(vec2u(i.x, 23u)).x) - .5; let c = vec3u(clamp(l * ${GX}. + r, vec3f(0.), vec3f(${GX - 1}.)));   // a little off its place, always the same way
  atomicAdd(&g[c.x + ${GX}u * (c.y + ${GX}u * c.z)], many); let d = vec2u(l.xy * ${SN}.); atomicAdd(&s[d.x + ${SN}u * d.y], many);
}`;
// The boxes smoothed across the lamp, one way and then the other; the third way is done with the sum.
const smooth = (T, by) => U + /* wgsl */`
@group(0) @binding(1) var<storage, read> a: array<${T}>; @group(0) @binding(2) var<storage, read_write> b: array<f32>;
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) q: vec3u) { let i = q.x + ${GX}u * (q.y + ${GX}u * q.z); let c = ${by === 1 ? 'q.x' : 'q.y'}; b[i] = .5 * f32(a[i]) + .25 * f32(a[select(i - ${by}u, i, c == 0u)]) + .25 * f32(a[select(i + ${by}u, i, c == ${GX - 1}u)]); }`;
export const SMOOTH_X = smooth('u32', 1), SMOOTH_Y = smooth('f32', GX);
// Down each column from the lamp: how much dust the light has already met (r), and how much is here (g).
export const SUM = U + /* wgsl */`
@group(0) @binding(1) var<storage, read> g: array<f32>; @group(0) @binding(2) var o: texture_storage_3d<rgba16float, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) q: vec3u) { let k = .25e6 / u.more.y * u.box.w; let s = q.x + ${GX}u * q.y; var a = 0.; var up = 0.; var me = g[s + ${GX * GX * (GX - 1)}u];
  for (var z = ${GX - 1}; z >= 0; z--) { var dn = 0.; if (z > 0) { dn = g[s + ${GX * GX}u * u32(z - 1)]; } let n = (.25 * up + .5 * me + .25 * dn) * k; textureStore(o, vec3u(q.xy, u32(z)), min(vec4f(a, n, 0., 0.), vec4f(6e4))); a += n; up = me; me = dn; } }`;
const soft = (read, dir) => U + /* wgsl */`
${read} @group(0) @binding(2) var o: texture_storage_2d<rgba16float, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) q: vec3u) { var a = vec2f(0.); var w = vec2f(0.); for (var i = -11; i <= 11; i++) { let c = clamp(vec2i(q.xy) + vec2i(${dir}) * i, vec2i(0), vec2i(${SN - 1})); let r = f32(i * i); let k = vec2f(exp(-r / 1.1), exp(-r / 37.5)); a += k * at(c); w += k; } textureStore(o, q.xy, vec4f(min(a / w, vec2f(6e4)), 0., 1.)); }`;
export const SOFT_X = soft(`@group(0) @binding(1) var<storage, read> s: array<u32>; fn at(c: vec2i) -> vec2f { return vec2f(f32(s[u32(c.x + ${SN} * c.y)]) * .25e6 / u.more.y * u.box.w); }`, '1, 0');
export const SOFT_Y = soft('@group(0) @binding(1) var s: texture_2d<f32>; fn at(c: vec2i) -> vec2f { return textureLoad(s, c, 0).rg; }', '0, 1');
// Each grain is a small disc, written straight into a buffer of pixels: nearness in the top 11 bits, the grain's number in the rest, and the greatest wins.
// Close to the eye many grains lie hidden behind others. So there every fourth team of grains is drawn first; COVER notes for each tile of 8 by 8 pixels the furthest grain still in sight; and a later grain that lies behind that in every tile it touches is left out.
// Not a pixel changes by it (tests/attractors/hidden.mjs).
const draws = (part) => U + /* wgsl */`
@group(0) @binding(1) var<storage, read> p: array<vec4f>; @group(0) @binding(2) var<storage, read_write> o: array<atomic<u32>>; @group(0) @binding(3) var<storage, read> w: array<vec4f>;${part === 'late' ? ' @group(0) @binding(4) var<storage, read> behind: array<u32>;' : ''}
@compute @workgroup_size(${GROUP}) fn main(@builtin(workgroup_id) team: vec3u, @builtin(local_invocation_id) mate: vec3u) {
  let g = vec3u(${part === 'early' ? 'team.x * 4u' : part === 'late' ? '(team.x + team.x / 3u + 1u)' : 'team.x'} * ${GROUP}u + mate.x + u32(u.look2.z), 0u, 0u); if (g.x >= u32(u.more.y + u.loose.x)) { return; } let is = w[g.x].w; if (is == 0.) { return; } let solid = is == 2. || is == 3.; let some = h2(vec2u(g.x, 47u)).x; if ((is == u.life.w && some > u.rule2.w) || (!solid && is != 4. && some > u.sand.w)) { return; } let e = eye(); let q = inroom(g.x, p[g.x].xyz, is) - e.o; let z = dot(q, e.f); if (z < .2 || (is == 1. && h2(vec2u(g.x, 43u)).x > (z - .75) * 1.6)) { return; } let f = .5 * u.view.y * u.cam.w / z;
  let c = vec2f(dot(q, e.r) * f + .5 * u.view.x, .5 * u.view.y - dot(q, e.up) * f); let r = select(clamp(u.view.w * (.8 + .4 * h2(vec2u(g.x, 17u)).x) * f * mix(1., smoothstep(.6, 1.7, z), select(u.sand.z, 1., is == 1.)) * mix(1., pow(min(1., z / u.look.y), 2.), u.sand.z), .75, 16.), clamp(select(THREAD * select(1.5, 1.9, u.hand.w > 0.) * length(w[g.x].xyz), BEAD, is == 3.) * f, 1.2, 60.), solid);
  let a = max(vec2i(ceil(c - r - .5)), vec2i(0)); let b = min(vec2i(floor(c + r - .5)), vec2i(u.view.xy) - 1); if (any(a > b)) { return; }
  // Folded dust is far thinner than a grain, so which grain is in front means nothing there: each keeps one rank for good, and the picture does not boil.
  let key = ((u32(clamp((u.look.y + NEAR - z + select((h2(vec2u(g.x, 41u)).y - .5) * u.rule2.y, .004, solid)) / (2. * NEAR), 0., 1.) * 2046.) + 1u) << 21u) | g.x;
${part === 'late' ? `  { let m = vec2u(a) / 8u; let n = vec2u(b) / 8u; let wide = (u32(u.view.x) + 7u) / 8u; var hid = true; for (var v = m.y; v <= n.y && hid; v++) { for (var h = m.x; h <= n.x; h++) { if (key >= behind[h + wide * v]) { hid = false; break; } } } if (hid) { return; } }\n` : ''}  for (var y = a.y; y <= b.y; y++) { let dy = f32(y) + .5 - c.y; for (var x = a.x; x <= b.x; x++) { let dx = f32(x) + .5 - c.x; if (dx * dx + dy * dy <= r * r) { let i = u32(x) + u32(u.view.x) * u32(y); atomicMax(&o[i], key); } } }
}`;
export const DRAW = draws(''), EARLY = draws('early'), LATE = draws('late');
export const COVER = U + /* wgsl */`
@group(0) @binding(1) var<storage, read> o: array<u32>; @group(0) @binding(2) var<storage, read_write> behind: array<u32>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) { let size = vec2u(u.view.xy); let many = (size + 7u) / 8u; if (any(g.xy >= many)) { return; } let a = g.xy * 8u; let b = min(a + 8u, size); var least = 0xffffffffu; for (var y = a.y; y < b.y && least > 0u; y++) { for (var x = a.x; x < b.x; x++) { least = min(least, o[x + size.x * y]); } } behind[g.x + many.x * g.y] = least; }`;
const LIGHT = /* wgsl */`const SUN = vec3f(1., .87, .68) * 4.9; const SKY = vec3f(.56, .68, .95); const WARM = vec3f(.9, .6, .38) * .10;
fn ray(v: View, at: vec2f) -> vec3f { let xy = vec2f(at.x - .5 * u.view.x, .5 * u.view.y - at.y) / (.5 * u.view.y); return normalize(v.f * u.cam.w + v.r * xy.x + v.up * xy.y); }
fn pool(p: vec2f) -> f32 { let d = p - vec2f(.2, .5); return mix(1., 1.3 * exp(-dot(d, d) / u.lamp.z), .87); }                            // the lamp lights a pool, not a plain
`;
// The bed, in two parts: what the dust's shadow cannot touch, and what it can. Drawn once, and again only when the view or the lamp changes.
export const BED = U + LIGHT + FULL + /* wgsl */`
@group(0) @binding(1) var lies: texture_2d<f32>; @group(0) @binding(2) var s: sampler; @group(0) @binding(3) var ripple: texture_2d<f32>; @group(0) @binding(4) var tile: texture_2d<f32>; @group(0) @binding(5) var shades: texture_2d<f32>;
// The sand, its slope and its shadow are kept in cells about 5 thousandths wide. They are read through a smooth curve between the cells, so that no cell can be seen from close by.
fn soft4(t: texture_2d<f32>, p: vec2f) -> vec4f { let c = (p / u.loose.z * .5 + .5) * ${DRIFT}. - .5; let i = floor(c); let f = c - i; let w0 = (1. - f) * (1. - f) * (1. - f) / 6.; let w1 = 2. / 3. - .5 * f * f * (2. - f); let w3 = f * f * f / 6.; let w2 = 1. - w0 - w1 - w3; let g0 = w0 + w1; let g1 = w2 + w3; let a = (i - .5 + w1 / g0) / ${DRIFT}.; let b = (i + 1.5 + w3 / g1) / ${DRIFT}.;
  return g0.y * (g0.x * textureSampleLevel(t, s, a, 0.) + g1.x * textureSampleLevel(t, s, vec2f(b.x, a.y), 0.)) + g1.y * (g0.x * textureSampleLevel(t, s, vec2f(a.x, b.y), 0.) + g1.x * textureSampleLevel(t, s, b, 0.)); }
fn rim(p: vec2f) -> f32 { return 1. - smoothstep(.955, .998, max(abs(p.x), abs(p.y)) / u.loose.z); }
fn drift(p: vec2f) -> vec4f { return soft4(lies, p) * mix(1. - smoothstep(.52, .97, length(p) / u.loose.z), rim(p), u.sand.x); }   // dust thins out towards the rim of the drift; it never ends at an edge
struct Two { @location(0) a: vec4f, @location(1) b: vec4f };
fn bed(o: vec3f, d: vec3f, t: f32) -> Two {
  let q = o + d * t; let px = t / (.5 * u.view.y * u.cam.w); let l = lamp(); let ease = 1. - smoothstep(4.5, 9., t);
  let here = drift(q.xz); let slope = textureSampleLevel(ripple, s, q.xz / 12. + .5, 0.).rg * ease + here.zw; var n = normalize(vec3f(-slope.x, 1., -slope.y));
  let g = q.xz / GRAIN; let b = floor(g); let k = (g / 256. - floor(g / 256.)); let vs = clamp((GRAIN / px - 2.) / 3., 0., 1.); /* a grain of two or three pixels has no light and dark side of its own: drawn so, the floor becomes a woven cloth */
  var id = b; var edge = 0.; var r = vec2f(0.); var r2 = vec2f(.5); if (vs > 0.) { id = b + round(textureLoad(tile, vec2i(k * ${TILE}.), 0).xy); edge = textureSampleLevel(tile, s, k, 0.).z; r = hs(id + vec2f(7000., 300.)); r2 = hs(id + vec2f(91., 5000.)); let off = (g - (id + .5 + (hs(id - 256. * floor(id / 256.)) - .5) * ${JITTER})); n = normalize(n + (vec3f(r.x - .5, 0., r.y - .5) * .55 + vec3f(off.x, 0., off.y) * .75) * vs); }
  var alb = u.pig[3].rgb * u.rule2.x; let fallen = drift((id + .5) * GRAIN).xy; let own = 1. - u.sand.x * rim(q.xz) * (1. - soft4(shades, q.xz).r); /* beyond the rim the last cells would be repeated for ever, as level stripes */ let deep = fallen.x + fallen.y; if (deep > .001) { let pick = hs(id + vec2f(400., 9100.)); if (pick.x < 1. - exp(-deep * mix(.28, .15, u.sand.x))) { let c = select(u.pig[1].rgb, u.pig[0].rgb, pick.y * deep < fallen.y); alb = mix(c, vec3f(dot(c, vec3f(.3, .5, .2))), .22) * .46; } } alb *= 1. + (r2.y - .5) * .34 * vs; alb *= mix(1., smoothstep(0., .34, edge) * .45 + .62, vs);
  let f = pool(q.xz); let hv = normalize(l - d); let gl = pow(max(dot(n, hv), 0.), 70.) * step(.9, r.x) * vs;
  let sky = SKY * u.lamp.w * (.35 + .65 * f) * (.55 + .45 * n.y);
  return Two(vec4f(alb * (sky * .6 + WARM * f), t), vec4f(min(alb * (SUN * f * max(dot(n, l), 0.) * own + sky * .4) + vec3f(1., .9, .72) * gl * 1.1 * f * own, vec3f(30.)), 1.));
}
@fragment fn fs(@builtin(position) at: vec4f) -> Two { let v = eye(); let d = ray(v, at.xy); return bed(v.o, d, min(v.o.y / max(-d.y, 1e-3), 40.)); }`;
// The same bed at half fineness, for while the eye moves or dust lands.
export const BED_HALF = BED.replace('ray(v, at.xy)', 'ray(v, at.xy * 2.)').replace('let px = t', 'let px = 2. * t').replace('clamp((GRAIN / px - 2.) / 3., 0., 1.)', 'clamp(GRAIN / px * .95 - 1.05, 0., 1.)');
// Over the table: in full only where sand lies, where a shadow falls, or where the eye is so near that a grain is wider than 3.2 pixels. Everywhere else the bare floor at half fineness is as good, and calmer (SHADE takes it by the share given here in b.a; between 3.2 and 4.4 pixels the one goes over into the other).
export const BED_SAND = BED.replace('let here = drift(q.xz);', 'let here = drift(q.xz);').replace('let slope =', 'let dark = soft4(shades, q.xz).r; if (here.x + here.y < 1e-4 && dark > .995 && GRAIN / px < 4.5) { return Two(vec4f(0.), vec4f(0.)); } let much = select(1., smoothstep(4.5, 5.7, GRAIN / px), here.x + here.y < 1e-4 && dark > .995); let slope =').replace(', vec3f(30.)), 1.));', ', vec3f(30.)), much));').replace('(1. - soft4(shades, q.xz).r)', '(1. - dark)');
export const BLUR = U + FULL + BED_BLUR;
export const SHADE = U + LIGHT + FULL + /* wgsl */`
@group(0) @binding(1) var<storage, read> p: array<vec4f>; @group(0) @binding(2) var<storage, read> w: array<vec4f>; @group(0) @binding(3) var<storage, read> vis: array<u32>;
@group(0) @binding(4) var vol: texture_3d<f32>; @group(0) @binding(5) var flat2: texture_2d<f32>; @group(0) @binding(6) var s: sampler; @group(0) @binding(7) var bedA: texture_2d<f32>; @group(0) @binding(8) var bedB: texture_2d<f32>; @group(0) @binding(9) var softA: texture_2d<f32>; @group(0) @binding(10) var softB: texture_2d<f32>; @group(0) @binding(11) var halfA: texture_2d<f32>; @group(0) @binding(12) var halfB: texture_2d<f32>;
fn blurAt(z: f32) -> f32 { return clamp((abs(z - u.look.y) - u.more.w) / z * u.look.z, 0., 1.) * 9. * u.view.y / 1440.; }
fn here(l: vec3f) -> f32 { return log(1. + .6 * textureSampleLevel(vol, s, l, 0.).g); }
// rounded edges, from the dust's own density: the way out of the thick
fn outward(l: vec3f, k: f32) -> vec3f { let e = vec3f(k / 256., 0., k / 256.); let g = vec3f(here(l - e.xyy) - here(l + e.xyy), here(l - e.yxy) - here(l + e.yxy), here(l - e.yyz) - here(l + e.yyz)); let L = lamp(); let a = normalize(cross(vec3f(0, 1, 0), L)); return a * g.x + cross(L, a) * g.y + L * g.z; }
fn t0(q: vec3f, v: View, d: vec3f) -> f32 { return dot(q - v.o, d); }
fn above(l: vec3f) -> f32 { return textureSampleLevel(vol, s, l, 0.).r; }
fn shadowAt(q: vec3f) -> f32 { let c = toLamp(q); if (any(c.xy <= vec2f(.002)) || any(c.xy >= vec2f(.998))) { return 1.; } let k = textureSampleLevel(flat2, s, c.xy, 0.).rg; let e = min(min(c.x, c.y), min(1. - c.x, 1. - c.y)); return exp(-mix(k.x, k.y, clamp((.42 - c.z) * .9, 0., .6)) * u.thick.y * smoothstep(.002, .07, e)); }   // it fades out where lamp space ends, and is never cut off
@fragment fn fs(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let v = eye(); let d = ray(v, at.xy); let k = vis[u32(at.x) + u32(u.view.x) * u32(at.y)];
  if (k == 0u) { let q = vec2i(at.xy); let w = at.xy / u.view.xy; let fine = u.look2.w; var much = 1.; var A = vec4f(0.); var b = vec3f(0.); if (fine > 0.) { A = textureLoad(bedA, q, 0); let B = textureLoad(bedB, q, 0); b = B.rgb; much = B.a; } if (fine < 1. || much < 1.) { let k1 = min(fine, much); A = mix(textureSampleLevel(halfA, s, w, 0.), A, k1); b = mix(textureSampleLevel(halfB, s, w, 0.).rgb, b, k1); } let m = smoothstep(.4, 2.4, blurAt(A.a)); var a = A.rgb; if (m > 0.) { a = mix(a, textureSampleLevel(softA, s, w, 0.).rgb, m); b = mix(b, textureSampleLevel(softB, s, w, 0.).rgb, m); } return vec4f(a + b * shadowAt(v.o + d * A.a), 0.); }
  let id = k & ${MOST}u; let a = p[id]; let q = inroom(id, a.xyz, w[id].w); let l = lamp(); let r = h2(vec2u(id, 71u)); let r2 = h2(vec2u(id, 313u));
  if (a.w > 1.5) { let e = q - v.o; let z = dot(e, v.f); let g = .5 * u.view.y * u.cam.w / z; let is = w[id].w; let rr = clamp(select(THREAD * select(1.5, 1.9, u.hand.w > 0.) * length(w[id].xyz), BEAD, is == 3.) * g, 1.2, 60.); let o2 = vec2f(at.x - .5 * u.view.x - dot(e, v.r) * g, .5 * u.view.y - at.y - dot(e, v.up) * g) / rr;
    var n = v.r * o2.x + v.up * o2.y - v.f * sqrt(max(1. - dot(o2, o2), 0.)); if (is == 2.) { let along = normalize(select(spin(w[id].xyz), w[id].xyz, u.seat.y > 0. && id >= u32(u.more.y))); n = normalize(n - along * dot(n, along)); }
    let m = reflect(d, n); let lit = exp(-above(toLamp(q) + vec3f(0., 0., 3.6 / 128.)) * u.thick.x); let sky = mix(vec3f(.16, .11, .07), vec3f(.30, .30, .32), smoothstep(-.3, .6, m.y)) + vec3f(.5, .36, .22) * smoothstep(.1, -.7, m.y);
    let f0 = select(vec3f(.62, .64, .68), vec3f(.80, .50, .16), a.w > 2.5); return vec4f(f0 * (sky + SUN * lit * (.22 * max(dot(n, l), 0.) + 1.1 * pow(max(dot(m, l), 0.), 26.))), t0(q, v, d)); }
  // The dust lies in sheets, spanned by the way it is going and the way it has been stretched: so each grain knows which way its sheet faces.
  let f = rate(a.xyz); let c = cross(normalize(f), w[id].xyz); var n = spin(c) / max(length(c), 1e-4); if (w[id].w == 1. || w[id].w == 4.) { n = normalize(vec3f(r.x - .5, r.y, r2.x - .5)); } if (dot(n, d) > 0.) { n = -n; } let c0 = toLamp(q); let falls = w[id].w == 1. || w[id].w == 4.; var go = vec3f(0.); if (!falls) { go = 1.7 * outward(c0, 4.); }
  if (w[id].w == u.life.w) { let young = 1. - smoothstep(.2, .85, u.cut.w); if (young > 0.) { n = normalize(mix(n, normalize(go * 1.4 - d * .5 + vec3f(r.x - .5, r.y - .2, r2.x - .5) * .8), young)); } } let sheet = n;   // a pinch is a heap of grains before it is a cloth
  let t = dot(q - v.o, d); let off = (v.o + d * t - q) / u.view.w; n = normalize(n + (off * mix(.45, 1.25, smoothstep(2.5, 7., u.view.w * .5 * u.view.y * u.cam.w / t)) + vec3f(r.x - .5, r.y - .5, r2.x - .5) * u.rule2.z));
  let round = go - sheet * dot(go, sheet); n = normalize(n + round * u.tgt.w); let c3 = c0 + vec3f(r - .5, r2.x - .5) / ${GX}.; let deep = above(c3 + vec3f(0., 0., 3.6 / 128.)); let lit = exp(-deep * u.thick.x);
  // hollows: how much dust stands between here and the open air above and before it
  var hid = 0.; if (!falls) { let up = normalize(vec3f(0., 1., 0.) + sheet * 1.2); var h = .035; for (var i = 0; i < 4; i++) { hid += textureSampleLevel(vol, s, toLamp(q + up * h), 0.).g * h * 1.3; h *= 1.95; } } let open = max(1. / (1. + hid * u.more.z), .3);
  var alb = select(u.pig[1].rgb, u.pig[0].rgb, a.w > 0.); alb = mix(alb, vec3f(dot(alb, vec3f(.3, .5, .2))), .10) * (.8 + .24 * r2.y);
  let face = dot(normalize(sheet + round * u.tgt.w), l); let fl = pool(q.xz * .55); let front = max((dot(n, l) + .1) / 1.1, 0.); let through = u.thick.z * max(-face, 0.) * lit;              // light that comes through the cloth from behind: the pigment, twice over
  let col = alb * (SUN * fl * front * lit + SKY * u.lamp.w * open * (.6 + .4 * n.y) + WARM * open + vec3f(1., .72, .48) * .42 * open * max(.4 - n.y, 0.)) + mix(alb * alb, alb * .4, .5) * SUN * through;
  return vec4f(min(col, vec3f(30.)), t);
}`;
// The mean light of the finished picture, for the band: taken from the boxes of SIFT, smoothed a little from picture to picture, and left standing while the band is on.
export const MEAN = U + TONE + /* wgsl */`
@group(0) @binding(1) var a: texture_2d<f32>; @group(0) @binding(2) var b: texture_2d<f32>; @group(0) @binding(3) var<storage, read_write> mean: array<f32>;
@compute @workgroup_size(1) fn main() { let size = vec2f(textureDimensions(a)); var sum = 0.; for (var y = 0; y < 27; y++) { for (var x = 0; x < 48; x++) { let q = (vec2f(f32(x), f32(y)) + .5) / vec2f(48., 27.); let i = vec2i(q * size); sum += dot(shown(textureLoad(a, i, 0).rgb + textureLoad(b, i, 0).rgb, q), vec3f(.2126, .7152, .0722)); } }
  let now = sum / 1296.; mean[0] = select(mix(mean[0], now, .12), now, mean[0] <= 0.); }`;
export const FINISH = U + FULL + IN_BAND + END, SIFT = U + FULL + SIFTS, MELT = U + FULL + MELTS;
