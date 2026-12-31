import { JITTER } from '../../../../engine/bed/bed.js';
import { LAMP, VIEW, SOLIDS, CLUMP } from '../../../../engine/wgsl/scene.js';
// The picture: sand under one low lamp, with the bobs hanging over it. Group 0 as in ground.js; group 1 is only for the scene.
export const SCENE = LAMP + VIEW + SOLIDS + CLUMP + /* wgsl */`
@group(1) @binding(0) var height0: texture_2d<f32>; @group(1) @binding(1) var height1: texture_2d<f32>; // relief and furrows together
@group(1) @binding(2) var kept: texture_2d<u32>;            // grains let go from: their ending, or 0
const LOW = -.42; const PLAIN = .04; const CLOSE = .11;                          // the lowest ground; the highest with no hill or pit by it (measured: .017), and the same close in, where level sand stands higher (.076 and a furrow's bank)
const SHADOW_STEPS = 14; const VIEW_STEPS = 220; const STRIDE = .045;
const FAR = 60.; const BR = .15; const PIVOT = 7.;                           // bob radius, height of the hook
const STEEL = vec3f(.80, .83, .88); const BRASS = vec3f(1., .76, .5);
fn ht(p: vec2f, L: i32) -> f32 { if (STILL || L == 0) { return textureSampleLevel(height0, s, uv(p), 0.).r; } return textureSampleLevel(height1, s, uv(p), 0.).r; }
fn lamp() -> vec3f { return lampAt(u.lamp.x, u.lamp.y); }
fn metal(i: i32) -> vec3f { return mix(STEEL, BRASS, u.kind[i].w % 2.); }
fn here(i: i32, L: i32) -> bool { return (u.kind[i].w >= 2.) == (L == 1); } // a bob swings over its own sheet only
fn bobs() -> i32 { return i32(u.wipe.y); }

fn sheetAt(x: f32) -> i32 { return select(0, 1, x < u.wipe.x); } // x as a share of the width

// The highest the ground can be over this stretch (from p, along the level direction d, so far): a hill's top if it passes one, or else next to nothing.
fn ceiling(p: vec2f, d: vec2f, far: f32, L: i32) -> f32 {
  for (var i = 0; i < i32(u.sheet[L].a.x); i++) { let m = u.sheet[L].mag[i]; let q = m.xy - p; let c = q - d * clamp(dot(q, d), 0., far); if (dot(c, c) < .27 * abs(m.z)) { return u.wipe.w; } } return select(PLAIN, CLOSE, u.eyes.w > 0.);
}
// Walk along a ray, then close in on the crossing. Steps are short enough, measured along the ground, not to pass through a hill; so a low view
// takes more of them. Where the ray comes nearest the ground between two steps it is looked at once more, which keeps outlines true.
fn march(o: vec3f, d: vec3f, L: i32) -> f32 {
  if (d.y >= -.002) { return 1e9; }
  let flat = length(d.xz); let way = d.xz / max(flat, 1e-6); let t2 = (LOW - o.y) / d.y; let t1 = max((u.wipe.w - o.y) / d.y, 0.);
  let top = ceiling(o.xz + d.xz * t1, way, flat * max((-.05 - o.y) / d.y - t1, 0.), L); let t0 = max((top - o.y) / d.y, 0.); let end = min(t2, t0 + 9.);
  var a = t0; let first = o + d * a; var ga = first.y - ht(first.xz, L); var gz = -1e9; var was = a;
  for (var i = 0; i < VIEW_STEPS && a < end; i++) {
    let st = min(-.041 / d.y, max(STRIDE, a * .035 / u.cam.w) / max(flat, 1e-6)); let b = a + st; let p = o + d * b; let gb = p.y - ht(p.xz, L); var hi = 0.; var gh = 0.; var lo = a; var gl = ga;
    if (gb < 0.) { hi = b; gh = gb; }
    else if (ga <= gz && ga < gb && ga < .1) {
      var m = a + .5 * st * (gz - gb) / max(gz - 2. * ga + gb, 1e-6); var r = o + d * m; var g = r.y - ht(r.xz, L);
      if (g >= 0. && g < .02) { let e = .12 * st; let x = o + d * (m - e); let y = o + d * (m + e); let gx = x.y - ht(x.xz, L); let gy = y.y - ht(y.xz, L); m += clamp(.5 * e * (gx - gy) / max(gx - 2. * g + gy, 1e-6), -2. * e, 2. * e); r = o + d * m; g = r.y - ht(r.xz, L); }
      if (g < 0.) { hi = m; gh = g; lo = was; gl = gz; }
    }
    if (hi > 0.) {
      for (var j = 0; j < 5; j++) { let m = mix(lo, hi, clamp(gl / (gl - gh), .04, .96)); let r = o + d * m; let g = r.y - ht(r.xz, L); if (abs(g) < 1e-5) { return m; } if (g < 0.) { hi = m; gh = g; gl *= .6; } else { lo = m; gl = g; gh *= .6; } }
      return mix(lo, hi, clamp(gl / (gl - gh), 0., 1.));
    }
    was = a; a = b; gz = ga; ga = gb;
  }
  return -o.y / d.y;
}
// Has this grain been covered? Sparse grains first, at spacings 16, 8, 4, 2, 1, as pictures arrived in 1991; round the magnets by chance alone, for there the rows would read as a drawn edge. Never quite full: bare sand always shows.
fn landed(id: vec2f, p: vec2f, r: f32, vis: f32, L: i32) -> f32 {
  let i = vec2i(id) + vec2i(100000); let m = i.x | i.y; var lv = 4.; if (m % 16 == 0) { lv = 0.; } else if (m % 8 == 0) { lv = 1.; } else if (m % 4 == 0) { lv = 2.; } else if (m % 2 == 0) { lv = 3.; }
  let had = fillAt(p, L); let k = mix(select((1. + 3. * r) * pow(4., lv - 1.) / 256., r / 256., lv < .5), r, had.b); let f = laid(p, had.r); return mix(f, select(0., 1., k < f), vis);
}
fn cell(id: vec2f) -> vec2i { return clamp(vec2i(id) + NI / 2, vec2i(0), vec2i(NI - 1)); }

// the small grains that fill the place of a large one keep to its outline, for as long as it has large neighbours (gone: the share of them that have given way)
fn within(g: Pick, small: Pick, big: f32, gone: f32) -> Pick { var f = small; f.big = big; f.gap = min(f.gap, g.gap * g.size * g.big / (f.size * big * max(1. - gone, 1e-3))); return f; }
fn grainAt(p: vec2f, px: f32, L: i32) -> Pick {
  let shown = px * u.view.w;                                 // a pixel's width as finally seen
  let many = log2(clamp(shown * 2.1 / sqrt(u.view.w) / GRAIN, 1., u.tgt.w)); let n = i32(u.lats.x);
  if (STILL || n == 0 || L == 1) { var g = clump(p, many); g.wide = exp2(many); g.layer = i32(u.lats[2 + L]); return g; }
  // Moving: a grain that has grown too large gives way, whole, to the smaller grains of the next sheet, each at its own moment.
  var i = 0; var t = u.lat[0]; var k = u.latk[0]; var g = clump(p * t.z + t.xy, max(many - k.y, 0.)); g.big = 1. / t.z; g.layer = i32(k.x); g.key = k.z;
  loop {
    if (i + 1 >= n || (k.y <= many && covers(p * t.z + t.xy) >= 1.)) { break; } t = u.lat[i + 1]; let next = u.latk[i + 1]; let q = p * t.z + t.xy;
    let c = u.lat[i]; let gives = max(clamp((k.y - many) / max(k.y - next.y, 1e-3), 0., 1.) * t.w, 1. - covers(p * c.z + c.xy)) * covers(q); if (hs(g.spot + vec2f(1234. + 37. * k.z, 77.)).x >= gives) { break; }
    i++; k = next; g = within(g, clump(q, 0.), 1. / t.z, gives); g.layer = i32(k.x); g.key = k.z; g.lat = i;
  }
  let o = u.lat[3]; if (o.w > 0. && hs(g.spot + vec2f(555., 91. + 37. * g.key)).x < o.w) { let c = u.latk[3]; g = within(g, clump(p * o.z + o.xy, max(many - c.y, 0.)), 1. / o.z, o.w); g.layer = i32(c.x); g.key = c.z; g.lat = 3; }
  g.wide = exp2(many); return g; // large and small are drawn as plainly as each other, or the light would beat as one passes into the other
}
// The place on the sand that a pixel shows. Far off, rows of grains and rows of pixels beat against each other and draw faint curves;
// reading each pixel a little to one side, always the same side, breaks them up. A press goes through here too, so it finds the grain that is drawn.
fn placeOf(at: vec2f, v: View, d: vec3f, g: f32, px: f32) -> vec3f {
  let k = u.view.z * smoothstep(.22, .45, px / GRAIN); let j = h2(vec2u(at) + vec2u(9u, 77u)) - .5;
  return v.o + d * g + (v.r * j.x + normalize(vec3f(d.x, 0., d.z)) * j.y / max(-d.y, .2)) * px * k;
}
fn shade(p: vec3f, px: f32, L: i32) -> vec3f {
  let l = lamp(); let lod = clamp(log2(px / (2. * H / N)), 0., 5.); let e = max(.0045, px); let E = max(.022, px * 2.);
  let hx = (relief(p.xz + vec2f(E, 0), L, lod) - relief(p.xz - vec2f(E, 0), L, lod)) * e / E + furrow(p.xz + vec2f(e, 0), L) - furrow(p.xz - vec2f(e, 0), L);
  let hz = (relief(p.xz + vec2f(0, E), L, lod) - relief(p.xz - vec2f(0, E), L, lod)) * e / E + furrow(p.xz + vec2f(0, e), L) - furrow(p.xz - vec2f(0, e), L);
  let broad = normalize(vec3f(-hx / (2. * e), 1., -hz / (2. * e))); var n = broad;
  let G = grainAt(p.xz, px, L); let size = G.size; let spot = G.spot; let id = G.id;
  let r = hs(spot + vec2f(7000., 300.)); let r2 = hs(spot + vec2f(91., 5000.)); let vis = clamp(min(G.wide / px, u.tgt.w / (px * u.view.w)) * GRAIN * .95 - u.tune.z, 0., 1.); // grains are drawn only where they are wide enough on screen
  let off = G.at - (spot + .5 + (hs(spot) - .5) * ${JITTER}) * GRAIN * size; let gc = p.xz - off * G.big;
  n = normalize(n + (vec3f(r.x - .5, 0., r.y - .5) * .55 + vec3f(off.x, 0., off.y) / (GRAIN * size) * .75) * vis);
  // its colour: its own ending, never blended with its neighbours' where grains can be seen
  let ready = max(u.sheet[L].a.y, 0.);
  var alb = mix(bedAt((G.at), G.layer, clamp(lod - log2(G.big), 0., 5.)).rgb, bedGrain(cell(id), G.layer).rgb, vis);
  if (!STILL && u.lats.x > 0. && L == 0 && u.sheet[0].a.z == 0.) { let k = u.late[G.lat]; let e = deep(bedAt((G.at), G.layer, 0.).a); let w = u.sheet[0].a.w; alb *= mix(1. + .12 * w, 1. - .38 * w, smoothstep(.2, 3.6, 1.3 + e * k.x + k.y)) / mix(1. + .12 * w, 1. - .38 * w, smoothstep(.2, 3.6, 1.3 + e)); }
  if (ready < 1.) { var c = u.pig[15].rgb; var near = 1e9; for (var i = 0; i < i32(u.sheet[L].a.x); i++) { let m = u.sheet[L].mag[i]; let d = distance(p.xz, m.xy); if (m.z > 0. && d < near) { near = d; c = u.pig[u32(m.w)].rgb * 1.1; } } if (u.sheet[L].a.y < 0.) { c = u.pig[15].rgb * .92; } alb = mix(c, alb, ready); }
  var up = landed(spot, mix(p.xz, gc, vis), r2.x, vis, L);
  let own = textureLoad(kept, cell(id), 0).r; if (own > 0u && L == 0 && (u.lats.x == 0. || G.lat == i32(u.lats.y))) { // let go from: always covered, and in its bob's colour where that bob speaks for it (15: it does not, so the map's)
    up = max(up, vis); if (own < 15u && u.sheet[0].a.z <= 0.) { var slot = f32(own) - 1.; if (slot == u.sheet[0].b.y) { slot = u.sheet[0].b.x; } alb = mix(alb, u.pig[u32(slot)].rgb, vis); }
  }
  alb = mix(u.pig[15].rgb * .92, alb, up);
  alb *= 1. + (r2.y - .5) * .34 * vis; alb *= mix(1., smoothstep(0., .34, G.gap) * .45 + .62, vis);
  // the ring where a start can be nudged: a line of pale chalk
  if (u.ring.w > 0.) { let d = abs(distance(p.xz, u.ring.xy) - u.ring.z); alb = mix(alb, vec3f(.86, .82, .72), u.ring.w * (1. - smoothstep(.6, 1.6, d / max(px, GRAIN * .5)))); }
  // the lamp, and what stands in its way: the ground, then each bob with its stylus
  let sun = max(dot(n, l), 0.); var lit = 1.;
  if (sun > 0.) { let j = r.y - .5; let top = ceiling(p.xz, normalize(l.xz), 1.2, L); for (var i = 1; i <= SHADOW_STEPS; i++) { let k = (f32(i) + j) / f32(SHADOW_STEPS); let s1 = 1.1 * k * k; let w = p + l * (s1 + .012); if (w.y > top + .03 * s1 + .002) { break; } let over = ht(w.xz, L) - w.y; lit = min(lit, 1. - smoothstep(-.03 * s1 - .002, .03 * s1 + .002, over)); if (lit < .01) { break; } } }
  var open = 1.;
  for (var i = 0; i < bobs(); i++) {
    let bb = u.bob[i]; if (bb.w <= 0. || !here(i, L)) { continue; } let c = bb.xyz; let o = p - c; let k = dot(o, l); let dd = sqrt(max(dot(o, o) - k * k, 0.)); let pen = .012 + .045 * max(-k, 0.);
    if (k < 0.) { lit *= mix(1., smoothstep(BR - pen, BR + pen, dd), bb.w); }
    let tip = vec3f(c.x, ht(c.xz, L), c.z); let sg = rod(p, l, tip, c); let wd = .004 + .016 * clamp(length(p + l * sg.y - tip) / .3, 0., 1.); let pn = .004 + .03 * sg.y; lit *= mix(1., smoothstep(max(wd - pn, 0.), wd + pn, sg.x), bb.w * wd / (wd + pn));
    open *= 1. - .55 * bb.w * exp(-dot(o, o) / (BR * BR * 3.2));
  }
  let cav = clamp(.92 + (relief(p.xz, L, 0.) - relief(p.xz, L, 5.)) * u.tune.y, .45, 1.12);
  let hv = normalize(l + normalize(u.cam.xyz - p)); let glint = pow(max(dot(n, hv), 0.), 70.) * step(.9, r.x) * vis;
  let fall = mix(1., 1.35 * exp(-dot(p.xz - vec2f(-.2, .1), p.xz - vec2f(-.2, .1)) / 9.), u.lamp.z);
  // light thrown back from sunlit sand onto slopes that face away from the lamp
  let back = u.tune.w * max(dot(broad, normalize(vec3f(-l.x, .35, -l.z))), 0.) * open * fall;
  let dim = 1. - .7 * u.eyes.w * smoothstep(2.6, 5.2, farOut(p.xz)); // close in, the lamp's reach ends before the sand does
  return dim * (alb * (SUN * 4.9 * fall * sun * lit + SKY * u.lamp.w * open * cav * (.55 + .45 * n.y) + TABLE * .10 + vec3f(1., .72, .48) * back) + GLINT * glint * lit * 1.6 * fall);
}
fn room(d: vec3f) -> vec3f { // what polished metal sees when it looks up
  let k = dot(d, lamp()); var c = mix(vec3f(.34, .29, .24), vec3f(.07, .09, .14), clamp(d.y * 1.3, 0., 1.)); c += vec3f(1., .84, .62) * (smoothstep(.95, .985, k) * 9. + pow(max(k, 0.), 8.) * .35);
  let w = normalize(vec3f(-.7, .55, -.5)); return c + vec3f(.6, .75, 1.) * smoothstep(.86, .9, dot(d, w)) * .9;
}
@fragment fn fs(@builtin(position) at: vec4f) -> @location(0) vec4f { // light, and distance
  let R = u.view.xy; let xy = vec2f(at.x - .5 * R.x, .5 * R.y - at.y) / (.5 * R.y); let v = viewOf(u.cam, u.tgt); let o = v.o; let d = normalize(v.f * v.lens + v.r * xy.x + v.up * xy.y); let L = sheetAt(at.x / R.x);
  let pxa = 1. / (.5 * R.y * v.lens); var best = 1e9; var hit = -1;
  for (var i = 0; i < bobs(); i++) { let b = u.bob[i]; if (b.w <= .02 || !here(i, L)) { continue; } let h = sphere(o, d, b.xyz, BR * b.w); if (h < best) { best = h; hit = i; } }
  let g = march(o, d, L); var c: vec3f; var z = g;
  if (hit >= 0 && best < g) {
    let bb = u.bob[hit]; let p = o + d * best; let n = normalize(p - bb.xyz); let rd = reflect(d, n); let fr = pow(1. - max(dot(-d, n), 0.), 5.); var rc: vec3f;
    var so = 1e9; var other = -1; for (var i = 0; i < bobs(); i++) { let q = u.bob[i]; if (i == hit || q.w <= .5 || !here(i, L) || length(q.xyz - bb.xyz) <= BR) { continue; } let h = sphere(p, rd, q.xyz, BR); if (h < so) { so = h; other = i; } }
    if (other >= 0) { let n2 = normalize(p + rd * so - u.bob[other].xyz); rc = room(reflect(rd, n2)) * metal(other); }
    else if (rd.y < -.03) { let m = march(p, rd, L); rc = shade(p + rd * m, max(m * .02, .004), L); } else { rc = room(rd); }
    c = rc * mix(metal(hit), vec3f(1), fr) * (.82 + .18 * fr); z = best;
  } else if (g > FAR) { c = shade(vec3f(FAR, 0., FAR), 1., L); z = FAR; // the table goes on level to its end, and past the horizon the same
  } else {
    let px = g * pxa; c = shade(placeOf(at.xy, v, d, g, px), px, L);
  }
  // thread and stylus, drawn by how much of the pixel they cover
  for (var i = 0; i < bobs(); i++) {
    let b = u.bob[i]; if (b.w < .5 || !here(i, L)) { continue; }
    let hook = vec3f(0, PIVOT, 0); let a = b.xyz + normalize(hook - b.xyz) * BR; let q = rod(o, d, a, hook);
    if (q.y < z) { let w = .0045; let cv = clamp((w - q.x) / (q.y * pxa) + .5, 0., 1.); c = mix(c, vec3f(.05, .045, .04), cv); }
    let tip = vec3f(b.x, ht(b.xz, L) - .03, b.z); let s2 = rod(o, d, tip, b.xyz - vec3f(0, BR * .96, 0));
    if (s2.y < z + .02) { let k = clamp((o + d * s2.y).y - tip.y, 0., .4) / .3; let w = .003 + .016 * k; let cv = clamp((w - s2.x) / (s2.y * pxa) + .5, 0., 1.); let sd = mix(vec3f(.34, .35, .38), vec3f(.5, .33, .13), u.kind[i].w % 2.); c = mix(c, sd * (1.4 - 1.1 * s2.x / w), cv); }
  }
  // Eyes judge brightness on a bent scale, so a mean of raw light makes blurred sand look brighter than sharp sand. Handing over what will
  // be shown, on that scale, keeps the two level when finish.js blurs it.
  if (u.eyes.y > 0.) { return vec4f(sqrt(tone(c * lightAt(at.xy / R))), z); }
  return vec4f(min(c, vec3f(30.)), z);
}
`;
// Which grain is drawn under a place on the screen: the same ray, march and choice of grain as the picture's own pixel.
export const TOUCH = /* wgsl */`
@group(2) @binding(0) var<uniform> press: vec4f;            // the pixel, from the top left
@fragment fn touch(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let R = u.view.xy; let q = floor(press.xy) + .5; let v = viewOf(u.cam, u.tgt); let d = normalize(v.f * v.lens + v.r * (q.x - .5 * R.x) / (.5 * R.y) + v.up * (.5 * R.y - q.y) / (.5 * R.y));
  let g = march(v.o, d, sheetAt(q.x / R.x)); if (g > FAR) { return vec4f(1e9); } let px = g / (.5 * R.y * v.lens); let p = placeOf(q, v, d, g, px); let G = grainAt(p.xz, px, sheetAt(q.x / R.x)); return vec4f(p.xz, G.id + vec2f(8192. * f32(G.lat), 0.));
}
`;
// The grains themselves, handed over: one for every few, each as it is drawn. Place on the bed with its height, and width; colour before the lamp.
export const GRAINS = /* wgsl */`
@group(2) @binding(0) var<uniform> want: vec4u;             // a grain for every so many, both ways; how many along a side
@group(2) @binding(1) var<storage, read_write> out: array<vec4f>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= want.y || g.y >= want.y) { return; } let k = 2u * (g.y * want.y + g.x); let at = vec2f(g.xy); let id = min((at + hs(at + vec2f(5., 9.))) * f32(want.x), vec2f(N - 1.)) - N * .5; let i = floor(id);
  let m = select(0, i32(u.lats.y), u.lats.x > 0.); let layer = select(i32(u.lats.z), i32(u.latk[m].x), u.lats.x > 0.); let t = select(vec4f(0., 0., 1., 1.), u.lat[m], u.lats.x > 0.);
  let q = (i + .5 + (hs(i) - .5) * ${JITTER}) * GRAIN; let p = (q - t.xy) / t.z; if (length(p) > 5.06 || length(q) > 5.06) { out[k] = vec4f(0.); out[k + 1u] = vec4f(0.); return; }
  let r = hs(i + vec2f(91., 5000.)); var c = bedGrain(cell(i), layer).rgb; if (u.sheet[0].a.y < 0.) { c = u.pig[15].rgb * .92; } var up = landed(i, p, r.x, 1., 0);
  let own = textureLoad(kept, cell(i), 0).r; if (own > 0u) { up = 1.; if (own < 15u && u.sheet[0].a.z <= 0.) { var slot = f32(own) - 1.; if (slot == u.sheet[0].b.y) { slot = u.sheet[0].b.x; } c = u.pig[u32(slot)].rgb; } }
  out[k] = vec4f(p.x, ht(p, 0), p.y, GRAIN * f32(want.x) / t.z); out[k + 1u] = vec4f(mix(u.pig[15].rgb * .92, c, up) * (1. + (r.y - .5) * .34), 1.);
}`;
