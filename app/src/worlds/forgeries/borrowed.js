// Everything here is copied from elsewhere, so that it can be swapped for the engine's own when that is cut out of world 1. Copied 30 December 2026.
export * from '../../engine/store.js';
export { toolkit, openDevice, PictureError } from './gpu_copy.js'; // app/src/picture/gpu.js, whole
/** OKLCH to linear light: app/src/picture/pigments.js. */
export function toLinear([L, C, h]) {
  h *= Math.PI / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
    -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(v => Math.max(v, 0));
}
/** Pigments of world 1 used here (same file). */
export const PIG = { gold: [.86, .075, 86], vermilion: [.56, .155, 35], ultramarine: [.42, .10, 258], ochre: [.734, .10, 82.5], oxblood: [.371, .09, 25.2], chalk: [.95, .011, 109], bare: [.57, .02, 60] };
/** The lamp and tone of world 1: `current` in app/src/picture/picture.js. */
export const LAMP = { height: 14, turn: 132, fall: .6, ambient: .5, exposure: .72 };
export const JITTER = .86;                                     // app/src/picture/bed.js
/** Grain hash and full-screen triangle: app/src/picture/wgsl/common.js. */
export const HASH = /* wgsl */`
fn h2(p: vec2u) -> vec2f {
  var v = p * vec2u(1664525u, 1013904223u) + vec2u(1013904223u, 1664525u);
  v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u));
  v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u));
  return vec2f(v) / 4294967295.;
}
fn hs(p: vec2f) -> vec2f { return h2(vec2u(vec2i(p) + vec2i(100000))); }
`;
export const FULLSCREEN = /* wgsl */`
@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f { return vec4f(f32(i & 1u) * 4. - 1., f32(i >> 1u) * 4. - 1., 0, 1); }
`;
/** Tone curve and exposure falling off towards the edges: same file. */
export const TONE = /* wgsl */`
fn tone(x: vec3f) -> vec3f { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), vec3f(0), vec3f(1)); }
fn lightAt(q: vec2f) -> f32 { return u.tune.x * (1. - .30 * pow(length((q - vec2f(.42, .45)) * vec2f(1.1, 1.)), 2.2)); }
`;
/** What polished metal sees when it looks up, and the two metals: app/src/picture/wgsl/scene.js. */
export const ROOM = /* wgsl */`
const STEEL = vec3f(.80, .83, .88); const BRASS = vec3f(1., .76, .5);
fn room(d: vec3f) -> vec3f {
  let k = dot(d, lamp()); var c = mix(vec3f(.34, .29, .24), vec3f(.07, .09, .14), clamp(d.y * 1.3, 0., 1.)); c += vec3f(1., .84, .62) * (smoothstep(.95, .985, k) * 9. + pow(max(k, 0.), 8.) * .35);
  let w = normalize(vec3f(-.7, .55, -.5)); return c + vec3f(.6, .75, 1.) * smoothstep(.86, .9, dot(d, w)) * .9;
}
`;
