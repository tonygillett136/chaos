// Pieces taken unchanged from elsewhere, gathered here so that the engine's own can take their place.
// The store is the engine's own. gpu.js: a copy of app_r6/src/picture/gpu.js. toLinear: app_r6/src/picture/pigments.js.
// HASH, TONE, FINISH: app_r6/src/picture/wgsl/common.js and finish.js, with the uniforms they read renamed to ours.
export * from '../../engine/store.js';
export { openDevice, toolkit, PictureError } from './gpu.js';
export function toLinear([L, C, h]) {
  h *= Math.PI / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(v => Math.max(v, 0));
}
export const HASH = /* wgsl */`
fn h2(p: vec2u) -> vec2f {
  var v = p * vec2u(1664525u, 1013904223u) + vec2u(1013904223u, 1664525u);
  v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u));
  v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u));
  return vec2f(v) / 4294967295.;
}
fn hs(p: vec2f) -> vec2f { return h2(vec2u(vec2i(p) + vec2i(100000))); }
`;
export const TONE = /* wgsl */`
fn tone(x: vec3f) -> vec3f { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), vec3f(0), vec3f(1)); }
fn lightAt(q: vec2f) -> f32 { return u.light.z * (1. - .30 * pow(length((q - vec2f(.42, .45)) * vec2f(1.1, 1.)), 2.2)); }
`;
export const FULLSCREEN = /* wgsl */`
@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f { return vec4f(f32(i & 1u) * 4. - 1., f32(i >> 1u) * 4. - 1., 0, 1); }
`;
export const FINISH = FULLSCREEN + TONE + /* wgsl */`
@group(0) @binding(1) var a: texture_2d<f32>; @group(0) @binding(2) var s: sampler;
fn blurAt(z: f32) -> f32 { return clamp(abs(z - u.focus.x) / z * u.focus.y - .25, 0., 1.) * u.focus.z; }
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f {
  let q = v.xy / u.size.xy; let m = textureSampleLevel(a, s, q, 0.); let r = blurAt(m.a); var c = m.rgb; var w = 1.;
  if (r > .02) { let j = h2(vec2u(v.xy)).x * 6.283; for (var i = 0; i < 12; i++) { let k = sqrt((f32(i) + .5) / 12.) * r; let th = f32(i) * 2.39996 + j; let e = textureSampleLevel(a, s, q + vec2f(cos(th), sin(th)) * k / u.size.xy, 0.); let ok = select(0., 1., blurAt(e.a) >= k * .6); c += min(e.rgb, vec3f(6.)) * ok; w += ok; } }
  c /= w; c = c * c;
  let g = select(1.055 * pow(c, vec3f(1. / 2.4)) - .055, 12.92 * c, c < vec3f(.0031308)); return vec4f(g + (h2(vec2u(v.xy)).x - .5) / 255., 1);
}`;
