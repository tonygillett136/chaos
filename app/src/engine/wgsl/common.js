import { GRAIN, N, HALF } from '../bed/bed.js';
// Pieces of shader every world may use. Plain text: put them before your own.
/** The lattice of a bed: a grain's width, how many a side (as a float and as a whole number), half the bed. */
export const LATTICE = /* wgsl */`const GRAIN = ${GRAIN}; const N = ${N}.; const NI = ${N}; const H = ${HALF};
`;
/** Two numbers from 0 to 1 for a pair of whole numbers: the same as hash2 in bed/grains.js. hs takes places from -100,000 up. */
export const HASH = /* wgsl */`fn h2(p: vec2u) -> vec2f {
  var v = p * vec2u(1664525u, 1013904223u) + vec2u(1013904223u, 1664525u);
  v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u));
  v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u));
  return vec2f(v) / 4294967295.;
}
fn hs(p: vec2f) -> vec2f { return h2(vec2u(vec2i(p) + vec2i(100000))); }
`;
/** How light becomes what is shown: the tone curve, and how exposure falls off towards the edges (q: 0 to 1 across the picture). */
export const TONE = /* wgsl */`
fn tone(x: vec3f) -> vec3f { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), vec3f(0), vec3f(1)); }
fn edges(q: vec2f) -> f32 { return 1. - .30 * pow(length((q - vec2f(.42, .45)) * vec2f(1.1, 1.)), 2.2); }
`;
export const FULLSCREEN = /* wgsl */`
@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f { return vec4f(f32(i & 1u) * 4. - 1., f32(i >> 1u) * 4. - 1., 0, 1); }
`;
