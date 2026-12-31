import { HASH, FULLSCREEN, TONE } from './common.js';
// Focus, tone, edges falling off, a line where a second picture beside the first ends, and a grain of noise so that slow shades do not band.
// It reads light in rgb and distance in a. If f.level is 1 the light is already on the eye's bent scale: sqrt(tone(light * exposure * edges(q))).
export const FINISH = HASH + FULLSCREEN + TONE + /* wgsl */`
struct F { size: vec2f, focus: f32, depth: f32, blur: f32, level: f32, exposure: f32, wipe: f32 };
@group(0) @binding(0) var<uniform> f: F;
@group(0) @binding(1) var a: texture_2d<f32>; @group(0) @binding(2) var s: sampler;
fn blurAt(z: f32) -> f32 { return clamp(abs(z - f.focus) / z * f.depth - .25, 0., 1.) * f.blur; }
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f {
  let q = v.xy / f.size; let m = textureSampleLevel(a, s, q, 0.); let r = blurAt(m.a); var c = m.rgb; var w = 1.; let level = f.level > 0.;
  if (r > .02) { let j = h2(vec2u(v.xy)).x * 6.283; for (var i = 0; i < 12; i++) { let k = sqrt((f32(i) + .5) / 12.) * r; let th = f32(i) * 2.39996 + j; let e = textureSampleLevel(a, s, q + vec2f(cos(th), sin(th)) * k / f.size, 0.); let ok = select(0., 1., blurAt(e.a) >= k * .6); c += min(e.rgb, vec3f(6.)) * ok; w += ok; } }
  c /= w; if (level) { c = c * c; } else { c = tone(c * (f.exposure * edges(q))); }
  if (f.wipe > 0. && f.wipe < 1.) { let d = abs(v.x - f.wipe * f.size.x) * 1440. / f.size.y; c = mix(c, vec3f(.90, .85, .72), .85 * (1. - smoothstep(1., 2.2, d))); }
  let g = select(1.055 * pow(c, vec3f(1. / 2.4)) - .055, 12.92 * c, c < vec3f(.0031308)); return vec4f(g + (h2(vec2u(v.xy)).x - .5) / 255., 1);
}`;
