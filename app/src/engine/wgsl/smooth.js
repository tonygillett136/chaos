import { N } from '../bed/bed.js';
// A bed is colour in rgb and height in a, one texel to a grain.
// The height alone is smoothed (7 by 7, in two passes); the colours are left one to a grain. SHRINK makes the next smaller copy.
const gauss = i => Math.exp(-i * i / 3.5), total = [-3, -2, -1, 0, 1, 2, 3].reduce((s, i) => s + gauss(i), 0);
const taps = f => [-3, -2, -1, 0, 1, 2, 3].map(i => `s += ${(gauss(i) / total).toFixed(9)} * ${f(i)};`).join(' ');
export const SMOOTH_X = /* wgsl */`
@group(0) @binding(0) var o: texture_storage_2d<r32float, write>; @group(0) @binding(1) var a: texture_2d<f32>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) { let p = vec2i(g.xy); var s = 0.; ${taps(i => `textureLoad(a, vec2i(clamp(p.x + ${i}, 0, ${N - 1}), p.y), 0).a`)} textureStore(o, g.xy, vec4f(s)); }`;
export const SMOOTH_Y = /* wgsl */`
@group(0) @binding(0) var o: texture_storage_2d<rgba16float, write>; @group(0) @binding(1) var a: texture_2d<f32>; @group(0) @binding(2) var b: texture_2d<f32>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) { let p = vec2i(g.xy); var s = 0.; ${taps(i => `textureLoad(b, vec2i(p.x, clamp(p.y + ${i}, 0, ${N - 1})), 0).r`)} textureStore(o, g.xy, vec4f(textureLoad(a, p, 0).rgb, s)); }`;
export const SHRINK = /* wgsl */`
@group(0) @binding(0) var o: texture_storage_2d<rgba16float, write>; @group(0) @binding(1) var a: texture_2d<f32>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) { let q = g.xy * 2u; textureStore(o, g.xy, .25 * (textureLoad(a, q, 0) + textureLoad(a, q + vec2u(1, 0), 0) + textureLoad(a, q + vec2u(0, 1), 0) + textureLoad(a, q + vec2u(1, 1), 0))); }`;
