// The height of the bed: relief (long wanderings lie lower), furrows, and the shapes pressed round the hills. Used by the height map and the scene.
export const GROUND = /* wgsl */`
const STILL = false;
@group(0) @binding(1) var s: sampler;
// Each layer is a texture of its own, so that layers can come and go without copying. The bed: colour of each grain, height in alpha, with smaller copies.
@group(0) @binding(2) var bed0: texture_2d<f32>; @group(0) @binding(3) var bed1: texture_2d<f32>; @group(0) @binding(4) var bed2: texture_2d<f32>;
@group(0) @binding(5) var groove0: texture_2d<f32>; @group(0) @binding(6) var groove1: texture_2d<f32>; @group(0) @binding(7) var fill0: texture_2d<f32>; @group(0) @binding(8) var fill1: texture_2d<f32>;
@group(0) @binding(9) var form0: texture_2d<f32>; @group(0) @binding(10) var form1: texture_2d<f32>; @group(0) @binding(11) var mark0: texture_2d<f32>; @group(0) @binding(12) var mark1: texture_2d<f32>;
fn bedAt(p: vec2f, layer: i32, lod: f32) -> vec4f { if (STILL) { return textureSampleLevel(bed0, s, uv(p), lod); } switch layer { case 0 { return textureSampleLevel(bed0, s, uv(p), lod); } case 1 { return textureSampleLevel(bed1, s, uv(p), lod); } default { return textureSampleLevel(bed2, s, uv(p), lod); } } }
fn bedGrain(c: vec2i, layer: i32) -> vec4f { if (STILL) { return textureLoad(bed0, c, 0); } switch layer { case 0 { return textureLoad(bed0, c, 0); } case 1 { return textureLoad(bed1, c, 0); } default { return textureLoad(bed2, c, 0); } } }
fn grooveAt(p: vec2f, L: i32) -> f32 { if (STILL || L == 0) { return textureSampleLevel(groove0, s, uv(p), 0.).r; } return textureSampleLevel(groove1, s, uv(p), 0.).r; }
fn fillAt(p: vec2f, L: i32) -> vec4f { if (STILL || L == 0) { return textureSampleLevel(fill0, s, uv(p), 0.); } return textureSampleLevel(fill1, s, uv(p), 0.); }
fn formAt(p: vec2f, L: i32) -> vec4f { if (STILL || L == 0) { return textureSampleLevel(form0, s, uv(p), 0.); } return textureSampleLevel(form1, s, uv(p), 0.); }
fn markAt(p: vec2f, L: i32) -> f32 { if (STILL || L == 0) { return textureSampleLevel(mark0, s, uv(p), 0.).r; } return textureSampleLevel(mark1, s, uv(p), 0.).r; }
fn uv(p: vec2f) -> vec2f { return p / (2. * H) + .5; }
// How far out a place is: from the middle of the bed or, while the view moves, from the end of the sand that is laid, whichever is nearer. A sheet is
// round and may lie to one side; the light and the colour go before it ends, just as they do at the edge of the bed.
fn farOut(p: vec2f) -> f32 {
  let r = length(p); if (STILL || u.lats.x <= 0.) { return r; } var e = -9.;
  for (var i = 0; i < 4; i++) { if (i >= i32(u.lats.x) && i < 3) { continue; } let t = u.lat[i]; e = max(e, u.latk[i].w * (5. - length(p * t.z + t.xy)) / t.z); }
  return max(r, 5. - e);
}
fn everywhere(p: vec2f) -> f32 { return u.misc.x * (1. - smoothstep(3.1 + .9 * u.eyes.w, 4.7 + .25 * u.eyes.w, farOut(p))); } // close in there is no bare rim to see: the light goes first, and the colour stays
// Nothing that lies on the bed may reach its edge: handfuls and hills thin out before it, and grooves run shallow. Beyond is bare table.
fn rim(p: vec2f) -> f32 { return 1. - smoothstep(2.8, 4.75, farOut(p)); }
fn laid(p: vec2f, L: i32) -> f32 { return min(max(everywhere(p), fillAt(p, L).r * rim(p)), .8); }
// the ground rises only where colour has landed, so bare sand keeps the secret
// The lie of the sand itself. While the view moves, the sheets' heights pass into one another smoothly.
fn covers(q: vec2f) -> f32 { return 1. - smoothstep(4.6, 5., length(q)); }
// Long swings lie lower and darker, reckoned from the middling swing of each sheet; on the move all sheets are read from one middle, which glides.
fn deep(y: f32) -> f32 { let t = clamp(-y / .16, -.97, .97); return .5 * log((1. + t) / (1. - t)) / .55; }
fn even(y: f32, k: vec4f) -> f32 { if (abs(k.x - 1.) + abs(k.y) < 1e-4) { return y; } return -.16 * tanh((deep(y) * k.x + k.y) * .55); }
fn lie(p: vec2f, L: i32, lod: f32, top: f32) -> f32 {
  let n = i32(u.lats.x); var y = 0.;
  if (STILL || n == 0 || L == 1) { y = bedAt((p), i32(u.lats[2 + L]), lod).a; }
  else {
    for (var i = 0; i < n; i++) { let t = u.lat[i]; let q = p * t.z + t.xy; let a = u.latk[i].y; var w = 1.; if (i > 0) { let b = u.latk[i - 1].y; let c = u.lat[i - 1]; w = max(clamp(b / max(b - a, 1e-3), 0., 1.) * t.w, 1. - covers(p * c.z + c.xy)) * covers(q); } if (w > 0.) { y = mix(y, even(bedAt((q), i32(u.latk[i].x), max(lod - a, 0.)).a, u.late[i]), w); } }
    let t = u.lat[3]; if (t.w > 0.) { y = mix(y, even(bedAt((p * t.z + t.xy), i32(u.latk[3].x), max(lod - u.latk[3].y, 0.)).a, u.late[3]), t.w); }
  }
  if (u.eyes.z > 0.) { return y; }
  let k = u.hill.w; let z = clamp(.5 + .5 * (top - y) / k, 0., 1.); return mix(top, y, z) - k * z * (1. - z); // hills are domes, not thorns
}
fn relief(p: vec2f, L: i32, lod: f32) -> f32 {
  let f = formAt(p, L); let g = smoothstep(0., .7, max(everywhere(p), f.r * .7 * rim(p))); let had = fillAt(p, L) * rim(p); let q = .3 * had.r;
  let known = max(u.sheet[L].a.y, 0.) * select(1., smoothstep(0., .4, max(everywhere(p), had.g)), u.sheet[L].a.x > 3.); // where hills crowd, bare sand hides the ground each would have
  return (mix(f.g, lie(p, L, lod, f.a), known) + .115) * u.misc.y * max(g, q * q * 3.) + f.b * rim(p);
}
fn furrow(p: vec2f, L: i32) -> f32 {
  let k = grooveAt(p, L); let hill = formAt(p, L).r; let mark = markAt(p, L);
  let f = -.036 * smoothstep(.40, .95, k) + .017 * smoothstep(.08, .40, k) * (1. - smoothstep(.40, .72, k));
  return (f * (1. - .8 * hill) + mark * (1. - smoothstep(.1, .5, k))) * (1. - smoothstep(4.3, 4.95, length(p)));
}
`;
/** The same for the usual case, nothing held and nothing moving: one sheet, and its bed bound first. The scene costs a quarter less so. */
export const still = code => code.replace('const STILL = false;', 'const STILL = true;');
export const HEIGHT = /* wgsl */`
@group(0) @binding(13) var<uniform> which: vec4u;            // sheet, size of the target
@fragment fn fs(@builtin(position) q: vec4f) -> @location(0) f32 { let p = q.xy / f32(which.y) * 2. * H - H; let L = i32(which.x); return relief(p, L, .3) + furrow(p, L); }
`;
