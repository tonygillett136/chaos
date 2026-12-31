import { JITTER } from '../bed/bed.js';
// Pieces of a scene: the lamp, the eye, simple solids, and which grain a place shows. Take what you need; CLUMP wants LATTICE and HASH before it.
/** One low lamp. Its light, the sky's, the table's, and the glint on a grain; and where it stands (radians). In use: a * (SUN * 4.9 * sun * lit + SKY * .5 * open + TABLE * .1) + GLINT * glint * 1.6. */
export const LAMP = /* wgsl */`
const SUN = vec3f(1., .87, .68); const SKY = vec3f(.56, .68, .95); const TABLE = vec3f(.9, .6, .38); const GLINT = vec3f(1., .9, .72);
fn lampAt(e: f32, a: f32) -> vec3f { return vec3f(cos(e) * cos(a), sin(e), cos(e) * sin(a)); }
`;
/** The eye: cam is eye and lens, tgt what it looks at. */
export const VIEW = /* wgsl */`
struct View { o: vec3f, f: vec3f, r: vec3f, up: vec3f, lens: f32 };
fn viewOf(cam: vec4f, tgt: vec4f) -> View { let f = normalize(tgt.xyz - cam.xyz); let r = normalize(cross(vec3f(0, 1, 0), f)); return View(cam.xyz, f, r, cross(f, r), cam.w); }
`;
/** How far along a ray a sphere is met; and how near a ray passes to a rod. */
export const SOLIDS = /* wgsl */`
fn sphere(o: vec3f, d: vec3f, c: vec3f, r: f32) -> f32 { let q = o - c; let b = dot(q, d); let k = b * b - dot(q, q) + r * r; if (k < 0.) { return 1e9; } let h = -b - sqrt(k); return select(1e9, h, h > 0.); }
// Where a ray passes closest to a rod: distance, and how far along the ray.
fn rod(p: vec3f, l: vec3f, a: vec3f, b: vec3f) -> vec2f {
  let e = b - a; let w = p - a; let be = dot(l, e); let ee = dot(e, e); let q = ee - be * be; let t = clamp((dot(w, e) - dot(w, l) * be) / max(q, 1e-6), 0., 1.); let c = a + e * t; let along = max(dot(c - p, l), 0.); return vec2f(length(p + l * along - c), along);
}
`;
export const CLUMP = /* wgsl */`
// Which grain is this, and how near its edge? at: the place on the grain's own sheet; spot, size: the clump and how many grains across;
// id: the grain drawn for it; big: a grain's width against the usual; wide: how wide to reckon it when judging whether it can be seen; key: the sheet's number; lat: which of the moving sheets.
struct Pick { at: vec2f, spot: vec2f, size: f32, id: vec2f, gap: f32, big: f32, wide: f32, layer: i32, key: f32, lat: i32 };
// On a screen too coarse for single grains, one real grain stands for its clump of 2 by 2, 4 by 4 and so on, so that sand still
// looks like sand. At 1440 lines and above, every grain is itself. many: the size wanted, in octaves.
fn clump(at: vec2f, many: f32) -> Pick {
  var size = exp2(floor(many));
  { let big = floor(at / (GRAIN * size * 2.)); if (hs(big + vec2f(size * 37., 411.)).x < fract(many)) { size *= 2.; } }
  let q = at / (GRAIN * size); let b = floor(q); var bd = 9.; var b2 = 9.; var spot = vec2f(0);
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let c = b + vec2f(f32(x), f32(y)); let r = c + .5 + (hs(c) - .5) * ${JITTER} - q; let dd = dot(r, r); if (dd < bd) { b2 = bd; bd = dd; spot = c; } else if (dd < b2) { b2 = dd; } } }
  let id = select(spot * size + floor(hs(spot + vec2f(17., 29.)) * size), spot, size < 1.5);
  return Pick(at, spot, size, id, sqrt(b2) - sqrt(bd), 1., size, 0, 0., 0);
}
`;
