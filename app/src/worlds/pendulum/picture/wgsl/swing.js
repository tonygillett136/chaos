import { COMMON, RECORD } from './common.js';
import { JITTER, N, REACH } from '../../../../engine/bed/bed.js';
// The map: one swing per grain, let go from that grain's own centre, with the bob's own step and method.
// Near: place and speed are kept as whole numbers of 1/2^26, which round some ten times less than 32-bit floats do. Deep: a 64-bit swing from the middle of the view is worked out on the processor, and each grain
// follows only its difference from it (perturbation, as used for deep Mandelbrot zooms), so starts closer than 32 bits can tell apart stay apart.
export const COARSE = 4;                                    // while things move, one swing stands for 4 by 4 grains
export const swingShader = ({ magnets, deep }) => COMMON.replace(/@group\(0\)[^\n]*\n/, '') + RECORD + /* wgsl */`
struct Job {
  mag: array<vec4f, 12>,          // x, y, strength
  well: array<vec4f, 16>,         // resting place x, y; energy below which it cannot leave; ending + radius of its bowl
  rule: vec4f,                    // spring, friction, softening squared, step
  place: vec4f,                   // view centre x, y; world units per grain spacing; highest of the wells' energies
  count: vec4u,                   // wells, least steps, most steps, grain stride
  rows: vec4u,                    // first row; stop as soon as caught, -, -
  fix: vec4i,                     // in 1/2^26: view centre x, y; grain spacing, whole part; 1024ths of the rest
};
@group(0) @binding(0) var<uniform> job: Job;
@group(0) @binding(1) var<storage, read_write> out: array<u32>;
@group(0) @binding(2) var<storage, read> lead: array<vec4f>; // the 64-bit swing: four stage positions a step, two to a vec4
const M = ${magnets};
fn pull(p: vec2f, v: vec2f) -> vec2f {
  var a = -job.rule.x * p - job.rule.y * v;
  for (var i = 0; i < M; i++) { let m = job.mag[i]; let d = m.xy - p; let r = dot(d, d) + job.rule.z; a += m.z * d / (r * sqrt(r)); }
  return a;
}
// pull at (lead + d) less pull at lead, without subtracting nearly equal numbers
fn pullDiff(P: vec2f, d: vec2f, v: vec2f) -> vec2f {
  var a = -job.rule.x * d - job.rule.y * v;
  for (var i = 0; i < M; i++) {
    let m = job.mag[i]; let D = m.xy - P; let E = D - d; let r0 = dot(D, D) + job.rule.z; let r1 = dot(E, E) + job.rule.z;
    let s0 = r0 * sqrt(r0); let s1 = r1 * sqrt(r1); let e = dot(d, d - 2. * D);
    a += m.z * (-D * e * (r0 * r0 + r0 * r1 + r1 * r1) / (s0 * s1 * (s0 + s1)) - d / s1);
  }
  return a;
}
fn height(p: vec2f) -> f32 { var e = .5 * job.rule.x * dot(p, p); for (var i = 0; i < M; i++) { let m = job.mag[i]; let d = m.xy - p; e -= m.z / sqrt(dot(d, d) + job.rule.z); } return e; }
// Which resting place is downhill from here? Never uphill, as in the model's slide(): the nearest is often not the one. -1 if unsure.
fn downhill(start: vec2f) -> i32 {
  var p = start;
  for (var t = 0; t < 600; t++) {
    for (var i = 0; i < i32(job.count.x); i++) { if (distance(p, job.well[i].xy) < fract(job.well[i].w)) { return i; } }
    var g = job.rule.x * p; var bend = job.rule.x;
    for (var i = 0; i < M; i++) { let m = job.mag[i]; let d = p - m.xy; let r = dot(d, d) + job.rule.z; g += m.z * d / (r * sqrt(r)); let near = max(length(d) - .15, 0.); let q = near * near + job.rule.z; bend += 2. * abs(m.z) / (q * sqrt(q)); }
    p -= g * min(1. / bend, .15 / max(length(g), 1e-9));
  }
  return -1;
}
const ONE = 67108864.;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) q: vec3u) {
  let stride = job.count.w; let cell = vec2u(q.x, q.y + job.rows.x); if (cell.x >= ${N}u / stride || cell.y >= ${N}u / stride) { return; }
  let g = vec2f(cell * stride + vec2u(stride / 2u)) - N * .5;
  if (dot(g, g) > ${REACH * REACH}.) { out[cell.y * (${N}u / stride) + cell.x] = 0u; return; }
  let off = (g + .5 + (hs(g) - .5) * ${JITTER}) * job.place.z;
  let h = job.rule.w; var v = vec2f(0); var far = 0.; var caught = -1.; var left = 0.; var n = 0u;
  let origin = off + job.place.xy;
  ${deep ? 'var p = off; var at = origin;' : /* wgsl */`var P = job.fix.xy + vec2i(g) * job.fix.z + vec2i(round(g * f32(job.fix.w) / 1024. + (.5 + (hs(g) - .5) * ${JITTER}) * job.place.z * ONE)); var V = vec2i(0); var at = vec2f(P) / ONE;`}
  var vel = vec2f(0); var home = 0; var gate = job.place.w;
  loop {
    if (n >= job.count.z) { break; }
    if ((n & 15u) == 0u) {
      if (caught < 0.) { let e = .5 * dot(vel, vel) + height(at); if (e < gate) { home = downhill(at); if (home < 0) { gate = e - .002; } else { let w = job.well[home]; if (e < w.z) { caught = f32(n) * h; left = e - height(w.xy); } else { gate = e - .02; for (var i = 0; i < i32(job.count.x); i++) { let b = job.well[i].z; if (b <= e && b > gate) { gate = b; } } } } } }
      if (caught >= 0. && (n >= job.count.y || job.rows.y > 0u)) { break; }
    }
    ${deep ? /* wgsl */`
    let A = lead[3u * n]; let B = lead[3u * n + 1u]; let k1 = pullDiff(A.xy, p, v); let v2 = v + .5 * h * k1;
    let k2 = pullDiff(A.zw, p + .5 * h * v, v2); let v3 = v + .5 * h * k2; let k3 = pullDiff(B.xy, p + .5 * h * v2, v3); let v4 = v + h * k3; let k4 = pullDiff(B.zw, p + h * v3, v4);
    p += h / 6. * (v + 2. * v2 + 2. * v3 + v4); v += h / 6. * (k1 + 2. * k2 + 2. * k3 + k4);
    let C = lead[3u * n + 2u]; at = p + C.xy; vel = v + C.zw;` : /* wgsl */`
    let p = at; v = vel; let k1 = pull(p, v); let v2 = v + .5 * h * k1; let k2 = pull(p + .5 * h * v, v2); let v3 = v + .5 * h * k2; let k3 = pull(p + .5 * h * v2, v3); let v4 = v + h * k3; let k4 = pull(p + h * v3, v4);
    P += vec2i(round(h / 6. * (v + 2. * v2 + 2. * v3 + v4) * ONE)); V += vec2i(round(h / 6. * (k1 + 2. * k2 + 2. * k3 + k4) * ONE)); at = vec2f(P) / ONE; vel = vec2f(V) / ONE;`}
    far += length(vel) * h; n++;
  }
  var end = 14u; if (caught >= 0.) { end = u32(job.well[home].w); }
  // caught early: what is left of the swing dies away with friction, so its length can be added without following it
  if (caught >= 0. && n < job.count.y) { let c = .5 * job.rule.y; far += .675 * sqrt(2. * max(left, 0.)) * (1. - exp(-c * f32(job.count.y - n) * h)) / max(c, 1e-3); }
  let more = far - length(origin) * .9 + .4; let e = log2(.5 * (more + sqrt(more * more + 1.2)) + .3);
  out[cell.y * (${N}u / stride) + cell.x] = pack(end, e, select(caught, 60., caught < 0.));
}`;
