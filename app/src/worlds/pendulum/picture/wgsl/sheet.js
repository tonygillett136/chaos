import { COMMON, FULLSCREEN, RECORD } from './common.js';
export { SMOOTH_X, SMOOTH_Y, SHRINK } from '../../../../engine/wgsl/smooth.js';
import { JITTER, N, REACH } from '../../../../engine/bed/bed.js';
import { COARSE } from './swing.js';

// Old sand turns into new sand grain by grain: each grain changes once, at its own moment, never through a mixed colour.
export const TURN = COMMON.replace(/@group\(0\)[^\n]*\n/, '') + RECORD + /* wgsl */`
struct Turn { old: vec4f, goal: vec4f, how: vec4f };        // old, goal: ratio, offset x, y, is it there; how: chance, ease, frame, is the fine map there
@group(0) @binding(0) var<uniform> t: Turn;
@group(0) @binding(1) var<storage, read> was: array<u32>;
@group(0) @binding(2) var<storage, read> fine: array<u32>;
@group(0) @binding(3) var<storage, read> coarse: array<u32>;
@group(0) @binding(4) var<storage, read_write> now: array<u32>;
const Q = ${N / COARSE};
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  let id = vec2f(g.xy) - N * .5; let c = id + .5 + (hs(id) - .5) * ${JITTER}; let here = g.y * u32(NI) + g.x;
  var a = 0u; var b = 0u;
  if (t.old.w > 0.) { if (all(t.old.xyz == vec3f(1, 0, 0))) { a = was[here]; } else { let k = vec2i(floor(c * t.old.x + t.old.yz)) + NI / 2; if (all(k >= vec2i(0)) && all(k < vec2i(NI))) { a = was[k.y * NI + k.x]; } } }
  if (t.goal.w > 0.) {
    let at = c * t.goal.x + t.goal.yz; let same = all(t.goal.xyz == vec3f(1, 0, 0)); let k = select(vec2i(floor(at)) + NI / 2, vec2i(g.xy), same);
    if (all(k >= vec2i(0)) && all(k < vec2i(NI))) {
      if (t.how.w > 0.) { b = fine[k.y * NI + k.x]; }
      if (b == 0u) { let q = clamp(vec2i(floor((at + N * .5) / ${COARSE}. + (hs(id + vec2f(31., 977.)) - .5))), vec2i(0), vec2i(Q - 1)); b = coarse[q.y * Q + q.x]; }
    }
  }
  if (b == 0u) { now[here] = a; return; }
  if (a == 0u) { now[here] = b; return; }
  let turn = h2(vec2u(g.xy) + vec2u(u32(t.how.z) * 7919u, 17u)).x < t.how.x;
  let w = select(a, b, turn); now[here] = pack(endOf(w), mix(lengthOf(a), lengthOf(b), t.how.y), timeOf(w));
}`;

// Colour and height of each grain from its record.
export const PAINT = COMMON + RECORD + /* wgsl */`
@group(0) @binding(1) var<storage, read> now: array<u32>;
@group(0) @binding(2) var o: texture_storage_2d<rgba16float, write>;
@group(0) @binding(3) var<uniform> which: vec4u;             // sheet; how the swing's length is read: shift, gain
fn ramp(x: f32) -> vec3f { let k = clamp(x, 0., 1.) * 4.; let i = min(u32(k), 3u); return mix(u.ramp[i].rgb, u.ramp[i + 1u].rgb, k - f32(i)); }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  let w = now[g.y * u32(NI) + g.x]; let id = vec2f(g.xy) - N * .5; if (dot(id, id) > ${REACH * REACH}.) { textureStore(o, g.xy, vec4f(u.pig[15].rgb, 0.)); return; }
  let p = (id + .5 + (hs(id) - .5) * ${JITTER}) * GRAIN; let L = u.sheet[which.x];
  let end = endOf(w); let e = 1.3 + (lengthOf(w) - 1.3 - bitcast<f32>(which.y)) * bitcast<f32>(which.z); let dark = smoothstep(.2, 3.6, e);
  var slot = f32(end) - 1.; if (slot == L.b.y) { slot = L.b.x; }
  var c = u.pig[u32(max(slot, 0.))].rgb * mix(1. + .12 * L.a.w, 1. - .38 * L.a.w, dark);
  if (end == 13u) { c = u.pig[12].rgb; }
  if (end == 14u) { c = select(u.pig[13].rgb, u.pig[14].rgb, hs(floor(id / 3.)).x < .45); }
  if (L.a.z > 0.) { let t = timeOf(w); c = ramp(.8 * (1. - exp(-pow(t / 11., 1.3))) + .2 * log2(1. + t) / 6.); if (end == 14u) { c = select(u.pig[13].rgb, u.pig[14].rgb, hs(floor(id / 3.)).x < .45); } }
  if (end == 0u) { c = u.pig[15].rgb; }
  var y = -.16 * tanh((e - 1.3) * .55);
  if (end == 13u) { y = .25 * y - .10; }                       // sand that comes to rest at no magnet lies low and flat
  if (u.eyes.z == 0.) { textureStore(o, g.xy, vec4f(c, y)); return; } // the domes are added in ground.js, so that hills can move over the sand
  var top = u.hill.x; for (var i = 0; i < i32(L.a.x); i++) { let m = L.mag[i]; if (m.z > 0.) { let d = distance(p, m.xy); top = max(top, u.hill.x + u.hill.y * m.z * exp(-d * d / (u.hill.z * m.z))); } }
  let k = u.hill.w; let z = clamp(.5 + .5 * (top - y) / k, 0., 1.); y = mix(top, y, z) - k * z * (1. - z); // hills are domes, not thorns
  textureStore(o, g.xy, vec4f(c, y));
}`;

// The slow shapes of the ground, worked out once when a magnet moves: r where the hills are, g their domes, b the bowls of repellers, a the domes that cap the coloured ground.
export const FORM = COMMON + FULLSCREEN + /* wgsl */`
const SLOPE = .605; const TIP = .02;                       // before the relief is scaled: about 49 degrees as drawn
@group(0) @binding(1) var<uniform> which: vec4u;
@fragment fn fs(@builtin(position) q: vec4f) -> @location(0) vec4f {
  let p = q.xy / 512. * 2. * H - H; let L = u.sheet[which.x]; var hill = 0.; var dome = u.hill.x; var top = u.hill.x - select(0., .03, L.a.x > 3.); var bowl = 0.; var cone = -9.; var near = 9.; let bare = top; let close = smoothstep(0., .3, u.eyes.w);
  for (var i = 0; i < i32(L.a.x); i++) { let m = L.mag[i]; let d = distance(p, m.xy); let s = sqrt(abs(m.z));
    if (m.z > 0.) { let peak = select(u.hill.x + u.hill.y * m.z, u.hill.x - .03 + (u.hill.y + .03) * min(m.z, 1.4), L.a.x > 3.); cone = max(cone, peak - mix(SLOPE, .62 * SLOPE, close) * (sqrt(d * d + TIP * TIP) - TIP)); near = min(near, d); dome = max(dome, u.hill.x + u.hill.y * m.z * exp(-d * d / (u.hill.z * m.z))); hill = max(hill, 1. - smoothstep(.02, .42 * s, d));
      if (L.a.x > 3.) { top = max(top, u.hill.x - .03 + (u.hill.y + .03) * min(m.z, 1.4) * exp(-d * d / (.026 * m.z))); } // where hills crowd, a plain dome on bare sand, so the shapes round them lie in the open
      else { top = max(top, u.hill.x + u.hill.y * m.z * exp(-d * d / (u.hill.z * m.z))); } }
    else { bowl += s * (-.20 * exp(-pow(d / (.135 * s), 2.) * .8) + .060 * exp(-pow((d - .215 * s) / .055, 2.))); } }
  // Poured sand: from the same peak a cone at a steady slope with a small round tip, as far out as the flank that was there meets it. The look first approved kept its domes.
  if (u.eyes.z == 0.) { let out = smoothstep(.09, .16, near); let j = clamp(.5 + .5 * (cone - bare) / .02, 0., 1.); let stands = mix(bare, cone, j) + .02 * j * (1. - j);
    // Close in, the hill that was there is far wider than the cone and would stand round it as a ring: there the cone stands on level sand.
    top = mix(mix(cone, top, out), stands, close); dome = mix(mix(cone, dome, out), stands, close); }
  return vec4f(hill, top, bowl, dome);
}`;

// The sign pressed round each magnet: a shallow, soft, even line, far shallower than a weight's groove and clear of the coloured mound. A repeller's is deeper and throws out ticks.
export const MARK = COMMON + /* wgsl */`
@group(0) @binding(1) var<uniform> which: vec4u;
@group(0) @binding(2) var<storage, read> points: array<vec2f>;
struct V { @builtin(position) pos: vec4f, @location(0) p: vec2f, @location(1) @interpolate(flat) i: u32 };
@vertex fn vs(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> V {
  let m = u.sheet[which.x].mag[i]; let s = sqrt(abs(m.z)); let c = vec2f(f32(v & 1u), f32(v >> 1u)) * 2. - 1.; let p = c * (.62 * s + .06); let w = m.xy + p;
  return V(vec4f(w.x / H, -w.y / H, 0, 1), p, i);
}
fn line(p: vec2f, a: vec2f, b: vec2f) -> f32 { let e = b - a; return length(p - a - e * clamp(dot(p - a, e) / max(dot(e, e), 1e-9), 0., 1.)); }
@fragment fn fs(v: V) -> @location(0) f32 {
  let m = u.sheet[which.x].mag[v.i]; let s = sqrt(abs(m.z)); let slot = u32(m.w); let p = v.p / s; var d = 9.; let push = m.z < 0.;
  let big = select(1.3, 1.25, push); let q = p / big;       // the outlines of pigments.js, drawn larger; a repeller's leaves room for its ticks
  if (slot == 0u || slot == 6u) { d = abs(length(q) - .27); if (slot == 6u) { d = min(d, abs(length(q) - .185)); } }
  else { for (var i = 0u; i < 32u; i++) { d = min(d, line(q, points[slot * 32u + i], points[slot * 32u + (i + 1u) % 32u])); } }
  d *= big;
  if (push) { let a = atan2(p.y, p.x); let k = 6.28318 / 12.; let b = (fract(a / k) - .5) * k; let r = length(p); let along = vec2f(r * cos(b), r * sin(b)); d = min(d, line(along, vec2f(.50, 0), vec2f(.57, 0))); }
  return -.013 * (1. - smoothstep(.006, .050, d * s)) * select(1., 1.5, push);
}`;

// How far each place has filled with colour. Red: the hills first, then a ragged handful for every place a bob was let go from. Green: the handfuls alone. Blue: the ground of the signs, where grains arrive by chance and not in the rows of 1991.
export const FILL_BASE = COMMON + FULLSCREEN + /* wgsl */`
@group(0) @binding(1) var<uniform> which: vec4u; @group(0) @binding(2) var<storage, read> now: array<u32>;
@fragment fn fs(@builtin(position) q: vec4f) -> @location(0) vec4f { let p = q.xy / 256. * 2. * H - H; let L = u.sheet[which.x]; var f = 0.; var sign = 0.;
  for (var i = 0; i < i32(L.a.x); i++) { let m = L.mag[i]; { let s = sqrt(abs(m.z)); sign = max(sign, 1. - smoothstep(.62 * s, .95 * s, distance(p, m.xy))); } if (m.z > 0.) { let s = sqrt(m.z); let d = distance(p, m.xy); var k = 1.05 * (1. - smoothstep(.08 * s, .26 * s, d));
    if (k > 0. && L.a.y > 0.) {                               // a hill wears colour only where its own endings lie
      var own = 0.; for (var j = 0; j < 9; j++) { let c = vec2i(floor((p * u.rest.z + u.rest.xy) / GRAIN)) + NI / 2 + (vec2i(j % 3, j / 3) - 1) * 4; if (u.rest.w < 1. && any(clamp(c, vec2i(0), vec2i(NI - 1)) != c)) { own += 1. / 9.; continue; } let k = clamp(c, vec2i(0), vec2i(NI - 1)); own += select(0., 1. / 9., f32(now[k.y * NI + k.x] & 15u) == m.w + 1.); }
      k *= mix(1., smoothstep(.5, 1., own), L.a.y);
    }
    f = max(f, k); } } return vec4f(f, 0, sign, 0); }`;
export const FILL_PATCH = /* wgsl */`
const H = ${N * .0055 / 2};
struct V { @builtin(position) pos: vec4f, @location(0) v: vec2f, @location(1) @interpolate(flat) q: vec4f };
@vertex fn vs(@builtin(vertex_index) i: u32, @location(0) q: vec4f) -> V { let v = (vec2f(f32(i & 1u), f32(i >> 1u)) * 2. - 1.) * q.z * 1.75; let w = q.xy + v; return V(vec4f(w.x / H, -w.y / H, 0, 1), v, q); }
@fragment fn fs(x: V) -> @location(0) vec4f {
  let q = x.q; let a = atan2(x.v.y, x.v.x); let w = 1. + .22 * (sin(a * 3. + q.x * 9.) * .6 + sin(a * 7. + q.y * 13.) * .5 + sin(a * 13. + q.x * 5.) * .35);
  let d = length(x.v) / (q.z * w); let f = max(1.05 * (.80 * (1. - smoothstep(.25, .85, d)) + .25 * exp(-d * d * 1.1) - .04) * q.w, 0.); return vec4f(f, f, 0, 0);
}`;
// Grains a bob was let go from keep the colour of that bob's ending, whatever else lies there.
export const KEPT = /* wgsl */`
struct V { @builtin(position) p: vec4f, @location(0) @interpolate(flat) end: u32 };
@vertex fn vs(@builtin(vertex_index) i: u32, @location(0) q: vec4f) -> V { let c = q.xy + vec2f(f32(i & 1u), f32(i >> 1u)); return V(vec4f(c.x / ${N / 2}. - 1., 1. - c.y / ${N / 2}., 0, 1), u32(q.z)); }
@fragment fn fs(v: V) -> @location(0) vec4u { return vec4u(v.end); }`;

// Furrows: how close each place is to a path, the deepest winning; `fade` lets all of them sink a little.
export const FURROW = /* wgsl */`
struct V { @builtin(position) p: vec4f, @location(0) w: vec2f, @location(1) @interpolate(flat) s: vec4f, @location(2) @interpolate(flat) k: f32 };
const W = .085; const H = ${N * .0055 / 2};
@vertex fn vs(@builtin(vertex_index) i: u32, @location(0) s: vec4f, @location(1) k: f32) -> V { let lo = min(s.xy, s.zw) - W; let hi = max(s.xy, s.zw) + W; let w = mix(lo, hi, vec2f(f32(i & 1u), f32(i >> 1u))); return V(vec4f(w.x / H, -w.y / H, 0, 1), w, s, k); }
@fragment fn fs(v: V) -> @location(0) f32 { let e = v.s.zw - v.s.xy; let t = clamp(dot(v.w - v.s.xy, e) / max(dot(e, e), 1e-10), 0., 1.); return v.k * max(1. - length(v.w - v.s.xy - e * t) / W, 0.); }`;
export const FADE = FULLSCREEN + '@fragment fn fs() -> @location(0) f32 { return 0.; }';

// Finished sheets are kept at half the size: ending 4 bits, length 7, time 5. Before a number is cut short a chance amount is added, a grain's own, and taken off again on the way back, or the ground would show steps.
const HALVES = COMMON.replace(/@group\(0\)[^\n]*\n/, '') + RECORD + /* wgsl */`
@group(0) @binding(0) var<storage, read> src: array<u32>; @group(0) @binding(1) var<storage, read_write> dst: array<u32>;
`;
export const PACK = HALVES + /* wgsl */`
fn halve(w: u32, r: vec2f) -> u32 { return endOf(w) | (u32(clamp((lengthOf(w) + 2.) / 10. * 126. + r.x, 0., 127.)) << 4u) | (u32(clamp(sqrt(timeOf(w) / 60.) * 30. + r.y, 0., 31.)) << 11u); }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) { if (g.x >= u32(NI) / 2u) { return; } let k = g.y * u32(NI) / 2u + g.x; let c = vec2u(2u * g.x, g.y); dst[k] = halve(src[2u * k], h2(c)) | (halve(src[2u * k + 1u], h2(c + vec2u(1u, 0u))) << 16u); }`;
export const UNPACK = HALVES + /* wgsl */`
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  let k = g.y * u32(NI) + g.x; let h = (src[k / 2u] >> (16u * (k & 1u))) & 65535u; let r = h2(g.xy); let t = max(f32(h >> 11u) + .5 - r.y, 0.) / 30.;
  dst[k] = pack(h & 15u, (f32((h >> 4u) & 127u) + .5 - r.x) / 126. * 10. - 2., t * t * 60.);
}`;
