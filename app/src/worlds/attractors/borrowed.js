// Pieces of world 1 and the shared store, copied so that they can be swapped for the engine's in one place.
// h2, hs: picture/wgsl/common.js. tone, edge fall-off, focus and dither: picture/wgsl/common.js (TONE) and finish.js. toLinear and the pigments: picture/pigments.js.
// The choice of the nearest jittered grain and its tilt: picture/wgsl/scene.js (clump, shade).
export const GRAIN = .0055, JITTER = .86;
export function toLinear([L, C, h]) {
  h *= Math.PI / 180; const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(v => Math.max(v, 0));
}
export const PIG = { gold: [.86, .075, 86], red: [.56, .155, 35], blue: [.42, .10, 258], bare: [.57, .02, 60], verdigris: [.659, .085, 196], oxblood: [.371, .09, 25.2], ochre: [.734, .10, 82.5], plum: [.312, .116, 311], smalt: [.795, .083, 259], madder: [.488, .073, 356.3], malachite: [.602, .077, 155.8],
  sun: [.70, .108, 78], mineral: [.505, .060, 180] };   // this world's own two: ochre and verdigris a little deeper, so that full lamplight leaves them matt and not minty
export const HASH = /* wgsl */`
fn h2(p: vec2u) -> vec2f { var v = p * vec2u(1664525u, 1013904223u) + vec2u(1013904223u, 1664525u); v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u)); v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u)); return vec2f(v) / 4294967295.; }
fn hs(p: vec2f) -> vec2f { return h2(vec2u(vec2i(p) + vec2i(100000))); }`;
export const FULL = /* wgsl */`@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f { return vec4f(f32(i & 1u) * 4. - 1., f32(i >> 1u) * 4. - 1., 0, 1); }`;
export const BED_BLUR = /* wgsl */`
@group(0) @binding(1) var a: texture_2d<f32>; @group(0) @binding(2) var b: texture_2d<f32>; @group(0) @binding(3) var s: sampler; struct Two { @location(0) a: vec4f, @location(1) b: vec4f };
fn blurAt(z: f32) -> f32 { return clamp((abs(z - u.look.y) - u.more.w) / z * u.look.z, 0., 1.) * 9. * u.view.y / 1440.; }
@fragment fn fs(@builtin(position) v: vec4f) -> Two {
  let q = v.xy * 2. / u.view.xy; let m = textureSampleLevel(a, s, q, 0.); let r = blurAt(m.a); var c = m.rgb; var d = textureSampleLevel(b, s, q, 0.).rgb; var w = 1.;
  if (r > .3) { /* SHADE takes this picture only from a spot of .4 on */ let j = h2(vec2u(v.xy)).x * 6.283; for (var i = 0; i < 14; i++) { let k = sqrt((f32(i) + .5) / 14.) * r; let th = f32(i) * 2.39996 + j; let t = q + vec2f(cos(th), sin(th)) * k / u.view.xy; let e = textureSampleLevel(a, s, t, 0.); if (blurAt(e.a) >= k * .6) { c += e.rgb; d += min(textureSampleLevel(b, s, t, 0.).rgb, vec3f(6.)); w += 1.; } } }
  return Two(vec4f(c / w, m.a), vec4f(d / w, 1.));
}`;
// Dust out of focus. Every dusty pixel is part sharp and part soft, by how far it is out of focus. The soft parts are gathered in boxes of 4 by 4 pixels (SIFT), then each box is spread evenly over
// one round spot that thins as it widens (MELT); FINISH lays that veil over the sharp picture. No pixel picks its samples by chance, so there is no speckle.
const SOFT = /* wgsl */`fn blurAt(z: f32) -> f32 { return clamp((abs(z - u.look.y) - u.look2.x) / z * u.look2.y, 0., 1.) * 14. * u.view.y / 1440.; }
fn share(t: vec4f) -> f32 { if (t.a <= 0.) { return 0.; } let k = u.view.y / 1440.; return smoothstep(3. * k, 9. * k, blurAt(t.a)); }   // up to a spot of 3 pixels a grain is softened where it lies (FINISH, near); from there to 9 the veil takes over, and there both are equally soft`;
export const SIFT = SOFT + /* wgsl */`
@group(0) @binding(1) var a: texture_2d<f32>;
struct Three { @location(0) veil: vec4f, @location(1) how: vec4f, @location(2) rest: vec4f };
@fragment fn fs(@builtin(position) v: vec4f) -> Three { let o = vec2i(v.xy) * 4; let top = vec2i(u.view.xy) - 1; var c = vec4f(0.); var h = vec2f(0.); var r = vec4f(0.);
  for (var y = 0; y < 4; y++) { for (var x = 0; x < 4; x++) { let t = textureLoad(a, min(o + vec2i(x, y), top), 0); let k = share(t); c += vec4f(t.rgb, 1.) * k; h += vec2f(blurAt(max(t.a, .01)), t.a) * k; r += vec4f(t.rgb, 1.) * (1. - k); } }
  return Three(c / 16., vec4f(h / max(c.a, 1e-4), 0., 1.), r / 16.); }`;
export const MELT = SOFT + /* wgsl */`
@group(0) @binding(1) var veil: texture_2d<f32>; @group(0) @binding(2) var how: texture_2d<f32>; @group(0) @binding(3) var rest: texture_2d<f32>;
struct Two { @location(0) a: vec4f, @location(1) b: vec4f };
@fragment fn fs(@builtin(position) v: vec4f) -> Two { let q = vec2i(v.xy); let top = vec2i(textureDimensions(veil)) - 1; var c = vec4f(0.); var z = 0.; var w = 0.; var r = vec4f(0.);
  for (var y = -4; y <= 4; y++) { for (var x = -4; x <= 4; x++) { let d = length(vec2f(f32(x), f32(y))); if (d > 4.3) { continue; } let t = clamp(q + vec2i(x, y), vec2i(0), top); r += textureLoad(rest, t, 0) * exp(-d * d / 3.); let e = textureLoad(veil, t, 0); if (e.a <= 0.) { continue; }
    let h = textureLoad(how, t, 0); let wide = max(h.x * .25, .75); let k = (1. - smoothstep(.55, 1.15, d / wide)) / (2.27 * wide * wide); c += e * k; z += h.y * e.a * k; w += e.a * k; } }
  return Two(c, vec4f(r.rgb / max(r.a, 1e-4), select(99., z / max(w, 1e-5), w > 1e-5))); }`;
export const TONE = /* wgsl */`fn tone(x: vec3f) -> vec3f { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), vec3f(0), vec3f(1)); }
fn shown(c: vec3f, q: vec2f) -> vec3f { return tone(c * u.look.x * (1. - .32 * pow(length((q - vec2f(.46, .45)) * vec2f(1.1, 1.)), 2.2))); }`;
export const FINISH = TONE + SOFT + /* wgsl */`
@group(0) @binding(1) var a: texture_2d<f32>; @group(0) @binding(2) var veil: texture_2d<f32>; @group(0) @binding(3) var rest: texture_2d<f32>; @group(0) @binding(4) var s: sampler; @group(0) @binding(5) var<storage, read> mean: array<f32>;
fn at(q: vec2i) -> vec4f { return textureLoad(a, clamp(q, vec2i(0), vec2i(u.view.xy) - 1), 0); }
// a pixel softened over its own spot, pixel by pixel: this grows from nothing, as a lens does, where the veil cannot be thinner than its boxes. What is sharper than its distance from here stays out, and the weights are divided by their sum.
fn near(i: vec2i, m: vec4f, c: vec3f) -> vec3f { let r = min(blurAt(m.a), 9. * u.view.y / 1440.); if (m.a <= 0. || r < .4) { return c; } var s = vec4f(c, 1.);
  for (var n = 0; n < 20; n++) { let d = sqrt((f32(n) + .5) / 20.) * r; let h = f32(n) * 2.39996; let t = at(i + vec2i(round(vec2f(cos(h), sin(h)) * d))); let k = select(clamp(blurAt(t.a) - d + 1., 0., 1.), 1., t.a <= 0.); s += vec4f(t.rgb, 1.) * k; } return s.rgb / s.a; }
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f {
  let q = v.xy / u.view.xy; let i = vec2i(v.xy); let m = at(i); let e = at(i + vec2i(1, 0)) + at(i - vec2i(1, 0)) + at(i + vec2i(0, 1)) + at(i - vec2i(0, 1));
  var c = select(m.rgb, m.rgb * .5 + e.rgb * .125, m.a + e.a > 0.);                                             // grains have no edges of their own: each pixel leans on its neighbours, where there is dust
  if (u.look2.y > 0.) { c = near(i, m, c); let k4 = vec2f(textureDimensions(veil)) * 4.; let w = v.xy / k4; let f = textureSampleLevel(veil, s, w, 0.); let g = textureSampleLevel(rest, s, w, 0.); let k = share(m); let T = clamp(f.a * 1.06, 0., 1.); let v = f.rgb / max(f.a, 1e-4);
    // the sharp part of this pixel and the soft part of its own sheet make one whole; only what is wanting then is filled with what lies behind. What the veil has beyond that lies in front of it.
    let own = min(T, k); c = c * (1. - k) + v * own + g.rgb * (k - own); let front = select(1. - smoothstep(.04, .16, g.a - m.a), 1., m.a <= 0.); c = mix(c, v, (T - own) / max(1. - own, 1e-4) * front); }
  c = shown(c, q); if (u.hush.x > 0.) { c = inBand(c, mean[0], u.hush.x); }
  let g = select(1.055 * pow(c, vec3f(1. / 2.4)) - .055, 12.92 * c, c < vec3f(.0031308)); return vec4f(g + (h2(vec2u(v.xy)).x - .5) / 255., 1);
}`;
