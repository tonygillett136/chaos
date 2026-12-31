// The bed of Toy Universes: the cells as heaped sand under one low lamp. LAY turns cells into a height map, one texel to a grain; SCENE draws it.
import{GRAIN,JITTER,HASH,TONE,FULLSCREEN,VIEW}from'./borrowed.js';
export const PER=6;                                         // grains to a cell
const COMMON=/* wgsl */`
const GRAIN = ${GRAIN}; const CELL = ${GRAIN*PER};
struct U {
  view: vec4f,                    // width, height; cells across, down
  cam: vec4f, tgt: vec4f,         // eye, lens; target, roughness
  lamp: vec4f,                    // elevation, azimuth, fall-off, ambient
  tune: vec4f,                    // exposure, shade in hollows, bounce light, ripple height
  bed: vec4f,                     // height of the lie of the land, blur in pixels, focus distance, share of grains that stray
  pool: vec4f,                    // where the lamp points, x and z; how far it reaches; how much light is left beyond
  mix: vec4f,                     // how far pigments stray over a border, in cells; where this bed's picture starts, down; dark grains in the bare bed; how full the cover
  pig: array<vec4f, 11>,          // 0-3 the ripples' pigments, 4-7 the darker mate of each, 8 crest, 9 bare, 10 dark
  form: vec4f,                    // how peaked a ripple stands; share of the mate at the thin end; how far on from the last step to this, 0 to 1; where this bed's picture starts, across
  was: vec4f, wasTo: vec4f,       // the camera a frame ago; and how much of that frame to keep, 0 if there was none
  diff: vec4f,                    // how far the picture has turned to showing what differs, 0 to 1; and how far it has come from the bed that was set aside to this one
};
@group(0) @binding(0) var<uniform> u: U;
`;
// What a grain wears. Every grain has its own fixed threshold: it turns to the ripple's pigment when the sand rises past it, and is bare again when the sand
// has thinned below it. Its shade of the pigment never changes meanwhile, so a grain changes twice for each ripple. Used by the picture and by the flicker test.
const WEAR=/* wgsl */`
fn cellOf(p: vec2f) -> vec2f { return vec2f(p.x / CELL, -p.y / CELL) + .5 * u.view.zw; } // far is up
fn look(p: vec2f) -> vec4f { return textureSampleLevel(bed, s, cellOf(p) / u.view.zw, 0.); } // height, sand, how far carried
fn inkAt(p: vec2f, j: vec2f) -> i32 { let n = vec2i(u.view.zw); let a = j.x * 6.28318; let c = vec2i(floor(cellOf(p) + vec2f(cos(a), sin(a)) * u.mix.x * pow(j.y, 2.5))); let q = ((c % n) + n) % n; let i = q.y * n.x + q.x; if (fract(j.x * 5.3 + j.y * 9.7) >= u.diff.y) { return i32(old[i].z); } return i32(cells[i].z); }
fn wear(spot: vec2f, at: vec2f, sand: f32) -> i32 { let r2 = hs(spot + vec2f(91., 5000.)); let r3 = hs(spot + vec2f(411., 37.));
  if (r2.x < smoothstep(.21, .52, sand) * u.mix.w || r3.y > 1. - u.bed.w) { let k = inkAt(at, r3); return select(k, k + 4, r3.x < u.form.y * (1. - smoothstep(.0, .45, r2.x)) + .04); }
  return select(9, 10, r3.y < u.mix.z); }
`;
// The cells as they stand between this step and the one before, one texel each: sand, how far carried, how deep pressed.
export const BLEND=COMMON+FULLSCREEN+/* wgsl */`
@group(0) @binding(1) var<storage, read> now: array<vec4f>; @group(0) @binding(2) var<storage, read> then: array<vec4f>;
@group(0) @binding(3) var<storage, read> carried: array<vec4f>; @group(0) @binding(4) var<storage, read> before: array<vec4f>;
@group(0) @binding(5) var<storage, read> old: array<vec4f>; @group(0) @binding(6) var<storage, read> way: array<vec4f>; // the bed that was set aside when it last changed all at once
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f { let i = i32(v.y) * i32(u.view.z) + i32(v.x); let d = mix(before[i], carried[i], u.form.z); let to = vec4f(mix(then[i].w, now[i].w, u.form.z) * 1.6, d.xyw); if (u.diff.y >= 1.) { return to; } return mix(vec4f(old[i].w * 1.6, way[i].xyw), to, u.diff.y); }`;
export const LAY=COMMON+HASH+FULLSCREEN+/* wgsl */`
@group(0) @binding(1) var bed: texture_2d<f32>; @group(0) @binding(2) var s: sampler;
fn spline(t: f32) -> vec4f { let s = 1. - t; return vec4f(s * s * s, 3. * t * t * t - 6. * t * t + 4., 3. * s * s * s - 6. * s * s + 4., t * t * t) / 6.; }
// sixteen cells in four looks: each look lands between two cells, at the point where the chip's own mixing gives the two weights
fn smoothSand(p: vec2f) -> vec4f { let q = p - .5; let b = floor(q); let f = q - b; let X = spline(f.x); let Y = spline(f.y); let gx = vec2f(X.x + X.y, X.z + X.w); let gy = vec2f(Y.x + Y.y, Y.z + Y.w);
  let x = b.x + vec2f(X.y / gx.x - .5, X.w / gx.y + 1.5); let y = b.y + vec2f(Y.y / gy.x - .5, Y.w / gy.y + 1.5); let n = u.view.zw;
  return gy.x * (gx.x * textureSampleLevel(bed, s, vec2f(x.x, y.x) / n, 0.) + gx.y * textureSampleLevel(bed, s, vec2f(x.y, y.x) / n, 0.)) + gy.y * (gx.x * textureSampleLevel(bed, s, vec2f(x.x, y.y) / n, 0.) + gx.y * textureSampleLevel(bed, s, vec2f(x.y, y.y) / n, 0.)); }
// slow swells that join up at the edges of the bed, so that no two ripples stand alike
fn swell(p: vec2f) -> f32 { let a = p / u.view.zw * 6.28318; return .5 * sin(a.x * 2. + 1.3 + sin(a.y + .4)) + .35 * sin(a.y * 2. + .7 + 1.4 * sin(a.x + 2.)) + .3 * sin(a.x * 3. - a.y * 2. + 4.); }
// even noise that joins up at the edges of the bed: n lattice points across and down it
fn soft(p: vec2f, n: vec2f, k: f32) -> f32 { let q = p * n; let i = floor(q); let f = q - i; let m = f * f * (3. - 2. * f); let a = i % n + k; let b = (i + 1.) % n + k; return mix(mix(hs(a).x, hs(vec2f(b.x, a.y)).x, m.x), mix(hs(vec2f(a.x, b.y)).x, hs(b).x, m.x), m.y); }
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f {
  let c = v.xy / ${PER}.; let m = smoothSand(c); let s = m.x; let w = swell(c);
  let at = c / u.view.zw; let rough = (soft(at, vec2f(456., 257.), 0.) - .5) * .5 + (soft(at, vec2f(166., 93.), 700.) - .5) + (soft(at, vec2f(59., 33.), 1400.) - .5) * 1.2; // sand never lies quite smooth
  let k = clamp(m.w * (1. + .25 * rough * (1. - m.w)), 0., 1.); let furrow = -.052 * k * k * (1.6 - .6 * k) + .085 * k * (1. - k) * (1. - k) * (1. + rough); // a round trough, with what was pushed out lying uneven along both sides
  return vec4f(u.tune.w * pow(max(s, 0.), u.form.x) * (1. + .35 * w) + u.bed.x * w + furrow + u.tgt.w * rough * (.35 + s), s, m.y, -m.z);
}`;
const LAMP=/* wgsl */`fn lamp() -> vec3f { let e = u.lamp.x; let a = u.lamp.y; return vec3f(cos(e) * cos(a), sin(e), cos(e) * sin(a)); }
fn ht(p: vec2f) -> f32 { return look(p).r; }
`;
// What the lamp does to the bed, worked out once for each grain and not for each pixel: how much of the lamp reaches it, how high the sand around it stands, and the slope.
export const LIGHT=COMMON+HASH+FULLSCREEN+/* wgsl */`
@group(0) @binding(2) var bed: texture_2d<f32>; @group(0) @binding(3) var s: sampler;
fn look(p: vec2f) -> vec4f { return textureSampleLevel(bed, s, vec2f(p.x / CELL, -p.y / CELL) / u.view.zw + .5, 0.); }
`+LAMP+/* wgsl */`
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f { let c = v.xy / ${PER}. - .5 * u.view.zw; let p = vec2f(c.x, -c.y) * CELL; let y = ht(p); let l = lamp(); let e = .012;
  let hx = ht(p + vec2f(e, 0)) - ht(p - vec2f(e, 0)); let hz = ht(p + vec2f(0, e)) - ht(p - vec2f(0, e)); var lit = 1.; let j = hs(floor(v.xy)).y - .5;
  for (var i = 1; i <= 16; i++) { let t = (f32(i) + j) / 16.; let d = .75 * t * t; let w = p + l.xz * (d + .010); let over = ht(w) - y - l.y * (d + .010); lit = min(lit, 1. - smoothstep(-.035 * d - .002, .035 * d + .002, over)); if (lit < .01) { break; } }
  var near = 0.; for (var i = 0; i < 8; i++) { let a = f32(i) * .7854; near += ht(p + vec2f(cos(a), sin(a)) * .11); } return vec4f(lit, near / 8., hx / (2. * e), hz / (2. * e)); }`;
export const SCENE=COMMON+HASH+TONE+FULLSCREEN+VIEW+WEAR+/* wgsl */`
@group(0) @binding(1) var<storage, read> cells: array<vec4f>;
@group(0) @binding(2) var bed: texture_2d<f32>; @group(0) @binding(3) var s: sampler;
@group(0) @binding(4) var shine: texture_2d<f32>; @group(0) @binding(5) var other: texture_2d<f32>; @group(0) @binding(6) var<storage, read> old: array<vec4f>; // and, for each cell, how far another bed differs from this one
`+LAMP+/* wgsl */`fn march(o: vec3f, d: vec3f) -> f32 {
  let top = u.tune.w * 1.5 + u.bed.x * 1.2; let low = -u.bed.x * 1.2 - .01; if (d.y >= -.01) { return 1e9; }
  let a0 = (top - o.y) / d.y; let a1 = (low - o.y) / d.y; let n = clamp(ceil((a1 - a0) * length(d.xz) / .016), 8., 90.); let st = (a1 - a0) / n; var a = a0; var ga = 1.;
  for (var i = 0; i <= i32(n); i++) { let b = a0 + st * f32(i); let p = o + d * b; let g = p.y - ht(p.xz);
    if (g < 0.) { var lo = a; var hi = b; for (var j = 0; j < 6; j++) { let m = .5 * (lo + hi); let q = o + d * m; if (q.y < ht(q.xz)) { hi = m; } else { lo = m; } } return .5 * (lo + hi); } a = b; ga = g; }
  return a1;
}
// The grain under a place, and its nearest neighbour. Where the two meet, a pixel shows some of each (part), so that a grain gliding by less than a pixel does not make pixels jump.
struct Pick { spot: vec2f, at: vec2f, off: vec2f, gap: f32, spot2: vec2f, at2: vec2f, off2: vec2f, part: f32, side: i32 };
// On a face steeper than the ripples ever are, the grains are laid on the face itself, seen from the side; laid from above they would be drawn out into bristles.
fn grainAt(p3: vec3f, px: f32, slope: vec2f) -> Pick { let p = p3.xz; let steep = abs(slope); let side = select(0, select(2, 1, steep.x > steep.y), max(steep.x, steep.y) > 1.3); let carry = look(p).zw;
  var q = p / GRAIN - carry; if (side == 1) { q = vec2f(p3.y / GRAIN + 9000., q.y); } else if (side == 2) { q = vec2f(q.x, p3.y / GRAIN + 9000.); } let b = floor(q); var bd = 9.; var b2 = 9.; var o: Pick;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let c = b + vec2f(f32(x), f32(y)); let r = c + .5 + (hs(c) - .5) * ${JITTER} - q; let dd = dot(r, r);
    if (dd < bd) { b2 = bd; o.spot2 = o.spot; o.off2 = o.off; bd = dd; o.spot = c; o.off = -r; } else if (dd < b2) { b2 = dd; o.spot2 = c; o.off2 = -r; } } }
  let flatways = select(select(vec2f(1., 0.), vec2f(0., 1.), side == 1), vec2f(1.), side == 0); o.at = p - o.off * GRAIN * flatways; o.at2 = p - o.off2 * GRAIN * flatways; o.side = side; o.gap = sqrt(b2) - sqrt(bd); o.part = clamp(.5 + (b2 - bd) / (2. * max(distance(o.off, o.off2), .1)) * GRAIN / px, .5, 1.); return o; }
struct Look { alb: vec3f, tilt: vec3f, brass: f32 };
fn lean(off: vec2f, side: i32, slope: vec2f) -> vec3f { if (side == 1) { return vec3f(0., off); } if (side == 2) { return vec3f(off, 0.); } return vec3f(off.x, dot(slope, off), off.y); } // each grain is round on the slope it lies on
fn grainLook(spot: vec2f, at: vec2f, round: vec3f) -> Look { let r = hs(spot + vec2f(7000., 300.)); let r2 = hs(spot + vec2f(91., 5000.)); let k = wear(spot, at, look(at).g); let calm = select(1., .75, k > 8); // bare bed is quieter than pigment
  var alb = u.pig[k].rgb; var brass = 0.;
  if (u.diff.x > 0.) { alb = mix(alb, u.pig[9].rgb * (.35 + 1.1 * dot(alb, vec3f(.3, .55, .15)) / dot(u.pig[9].rgb, vec3f(.3, .55, .15))), select(0., .8 * u.diff.x, k < 9)); // the pigments go quiet
    if (fract(r2.x * 7.13 + r2.y * 3.7) < textureSampleLevel(other, s, cellOf(at) / u.view.zw, 0.).r * 1.15 * u.diff.x - .04) { alb = vec3f(.50, .245, .045); brass = 1.; } }
  return Look(alb * (1. + (r2.y - .5) * .34 * calm), vec3f(r.x - .5, 0., r.y - .5) * .55 * calm + round * .75, brass); }
fn shade(p: vec3f, px: f32) -> vec3f {
  let l = lamp(); let S = textureSampleLevel(shine, s, cellOf(p.xz) / u.view.zw, 0.);
  let broad = normalize(vec3f(-S.z, 1., -S.w)); let slope = -broad.xz / broad.y; let G = grainAt(p, px, slope); let vis = clamp(GRAIN / px * .95 - .6, 0., 1.);
  let r = hs(G.spot + vec2f(7000., 300.));
  // one grain, one pigment: what the last ripple brought, thinning out behind it until the bare bed shows
  var g = grainLook(G.spot, G.at, lean(G.off, G.side, slope)); if (G.part < 1.) { let o = grainLook(G.spot2, G.at2, lean(G.off2, G.side, slope)); g.alb = mix(o.alb, g.alb, G.part); g.tilt = mix(o.tilt, g.tilt, G.part); g.brass = mix(o.brass, g.brass, G.part); }
  let close = smoothstep(3.6, 5.6, GRAIN / px); // very close, grains stand apart as beads, not cobbles
  let n = normalize(broad + g.tilt * vis * (1. + .7 * close)); let alb = g.alb * mix(1., mix(smoothstep(0., .34, G.gap) * .45 + .62, smoothstep(0., .62, G.gap) * .95 + .34, close), vis);
  let sun = max(dot(n, l), 0.); let lit = S.x; let cav = clamp(.95 + (p.y - S.y) * u.tune.y, .55, 1.15);
  let d2 = p.xz - u.pool.xy; let fall = mix(u.pool.w, 1.3, exp(-dot(d2, d2) / (u.pool.z * u.pool.z)));
  let back = u.tune.z * max(dot(broad, normalize(vec3f(-l.x, .35, -l.z))), 0.) * fall;
  let hv = normalize(l + normalize(u.cam.xyz - p)); let glint = pow(max(dot(n, hv), 0.), 70.) * step(.9, r.x) * vis; let metal = g.brass * vec3f(1., .66, .26) * (pow(max(dot(n, hv), 0.), 14.) * 2.2 * lit + .10) * fall;
  return alb * (vec3f(1., .87, .68) * 4.9 * fall * sun * lit + vec3f(.56, .68, .95) * u.lamp.w * cav * (.55 + .45 * n.y) * mix(.5, 1., min(fall, 1.)) + vec3f(.9, .6, .38) * .10 + vec3f(1., .72, .48) * back) + vec3f(1., .9, .72) * glint * lit * 1.6 * fall + metal;
}
@fragment fn fs(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let R = u.view.xy; let v = viewOf(u.cam, u.tgt); let xy = vec2f(at.x - .5 * R.x, .5 * R.y - at.y) / (.5 * R.y); let d = normalize(v.f * v.lens + v.r * xy.x + v.up * xy.y);
  let g = min(march(v.o, d), 60.); let px = g / (.5 * R.y * v.lens); let j = h2(vec2u(at.xy) + vec2u(9u, 77u)) - .5; let k = smoothstep(.22, .45, px / GRAIN);
  let p = v.o + d * g + (v.r * j.x + normalize(vec3f(d.x, 0., d.z)) * j.y / max(-d.y, .2)) * px * k;
  return vec4f(min(shade(p, px), vec3f(30.)), g);
}`;
// What a square of grains wears, for the flicker test: by the same function as the picture.
export const GRAINS=COMMON+HASH+WEAR+/* wgsl */`
@group(0) @binding(1) var<storage, read> cells: array<vec4f>;
@group(0) @binding(2) var bed: texture_2d<f32>; @group(0) @binding(3) var s: sampler;
@group(0) @binding(6) var<storage, read> old: array<vec4f>;
@group(1) @binding(0) var<storage, read_write> out: array<vec4f>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) { let spot = vec2f(id.xy) * 3. - 384.; let home = (spot + .5 + (hs(spot) - .5) * ${JITTER}) * GRAIN;
  var at = home; for (var i = 0; i < 4; i++) { at = home + look(at).zw * GRAIN; } let m = look(at); out[id.y * 256u + id.x] = vec4f(f32(wear(spot, at, m.g)), m.g, at); }`;
// Each picture is mixed with the last one, found again where the camera now sees the same sand, so that a grain gliding by less than a pixel does not twinkle.
// What the last picture says is kept within what is round about now, so nothing leaves a trail.
export const TEMPER=COMMON+FULLSCREEN+VIEW+/* wgsl */`
@group(0) @binding(1) var a: texture_2d<f32>; @group(0) @binding(2) var s: sampler; @group(0) @binding(3) var old: texture_2d<f32>;
@fragment fn fs(@builtin(position) at: vec4f) -> @location(0) vec4f { let i = vec2i(at.xy); let c = textureLoad(a, i, 0); let R = u.view.xy; if (u.wasTo.w <= 0.) { return c; }
  let v = viewOf(u.cam, u.tgt); let xy = vec2f(at.x - .5 * R.x, .5 * R.y - at.y) / (.5 * R.y); let p = v.o + normalize(v.f * v.lens + v.r * xy.x + v.up * xy.y) * c.a;
  let w = viewOf(u.was, u.wasTo); let e = p - w.o; let z = dot(e, w.f); let q = vec2f(dot(e, w.r), dot(e, w.up)) * w.lens / z; let uv = vec2f(.5 * R.x + q.x * .5 * R.y, .5 * R.y - q.y * .5 * R.y) / R; if (any(uv < vec2f(0.)) || any(uv > vec2f(1.))) { return c; }
  let m = vec2i(R) - 1; let n1 = textureLoad(a, clamp(i + vec2i(1, 0), vec2i(0), m), 0).rgb; let n2 = textureLoad(a, clamp(i - vec2i(1, 0), vec2i(0), m), 0).rgb; let n3 = textureLoad(a, clamp(i + vec2i(0, 1), vec2i(0), m), 0).rgb; let n4 = textureLoad(a, clamp(i - vec2i(0, 1), vec2i(0), m), 0).rgb;
  let lo = min(c.rgb, min(min(n1, n2), min(n3, n4))); let hi = max(c.rgb, max(max(n1, n2), max(n3, n4))); let h = clamp(textureSampleLevel(old, s, uv, 0.).rgb, lo, hi); return vec4f(mix(c.rgb, h, u.wasTo.w), c.a); }`;
export const FINISH=COMMON+HASH+TONE+FULLSCREEN+/* wgsl */`
@group(0) @binding(1) var a: texture_2d<f32>; @group(0) @binding(2) var s: sampler;
fn here(v: vec2f) -> vec2f { return (v - vec2f(u.form.w, u.mix.y)) / u.view.xy; } // this bed's own part of the picture
fn blurAt(z: f32) -> f32 { return clamp(abs(z - u.bed.z) / z * 2.2 - .25, 0., 1.) * u.bed.y; }
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f {
  let q = here(v.xy); let m = textureSampleLevel(a, s, q, 0.); let r = blurAt(m.a); var c = m.rgb; var w = 1.;
  if (r > .02) { let j = h2(vec2u(v.xy)).x * 6.283; for (var i = 0; i < 12; i++) { let k = sqrt((f32(i) + .5) / 12.) * r; let th = f32(i) * 2.39996 + j; let e = textureSampleLevel(a, s, q + vec2f(cos(th), sin(th)) * k / u.view.xy, 0.); let ok = select(0., 1., blurAt(e.a) >= k * .6); c += min(e.rgb, vec3f(6.)) * ok; w += ok; } }
  c = tone(c / w * lightAt(q)); let g = select(1.055 * pow(c, vec3f(1. / 2.4)) - .055, 12.92 * c, c < vec3f(.0031308)); return vec4f(g + (h2(vec2u(v.xy)).x - .5) / 255., 1);
}`;
