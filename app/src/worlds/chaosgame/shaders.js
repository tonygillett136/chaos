import { HASH, TONE, FULLSCREEN } from './borrowed.js'; import { AHEAD, OVER } from './into.js';
export const GRAIN = .0055;                 // as in world 1: how far apart grains lie on the bed
export const PAIRS = 20, SLOTS = 6, ROWS = PAIRS + 9 * SLOTS * SLOTS, WORDS = 65536, LETTERS = 8, PICKS = 6;
export const PLAN = 1024, PLANW = GRAIN * PLAN;             // the pile, seen from above: one cell a grain
export const LAMPW = 1792, LAMPH = 1216, LAMPT = .0042;      // what the lamp sees: cells across, down, and the width of each
export const BANK = -.15, STEEP = .30, TURN = 32 * Math.PI / 180; // where the bank begins, how it steepens, which way it rises
const U = /* wgsl */`
const GRAIN = ${GRAIN}; const PLAN = ${PLAN}; const PLANW = ${PLANW}; const LAMPW = ${LAMPW}; const LAMPH = ${LAMPH}; const LAMPT = ${LAMPT};
struct U {
  size: vec4f,       // width, height, grains, moment in seconds
  cam: vec4f, tgt: vec4f, // eye, lens; target, how near the bed the plant lies (1 on it)
  sit: vec4f,        // where the root lies on the bed (x, z), bed units for each unit of the plant, turned by
  lamp: vec4f,       // elevation, azimuth, fall-off, ambient
  light: vec4f,      // how tall a pile stands, broad share, exposure, light thrown back
  focus: vec4f,      // distance, strength, widest blur in pixels; -
  seat: vec4f,       // where every word begins (x, y); -
  thrown: vec4f,     // 1 to colour each grain by its last map; which leaf keeps the colour of its rule (1 the first rule), and how much of it (the part after the point); when the last arrives; share that is thrown again and again
  hand: vec4f,       // where a handful comes down, in the plant's units, and how wide it is; how many spent grains lie about
  range: vec4f,      // nearest and farthest a grain can be from the eye; from the lamp
  lamp2: vec4f,      // how wide the lamp is; how much one grain stops; light through a thin leaf; how far the plant has got up off the sand (radians)
  stem: vec4f,       // which map is the stalk (-1 none), which the stem goes on by; where the lamp falls brightest (x, z)
  twin: vec4f,       // a second handful: when it is let go, where it comes down (x, z on the bed), share of all grains in it (0 none)
  twin2: vec4f,      // where its plant stands beside the first (x, z); 1 if those grains were there already; how long the throw lasts
  game: vec4f,       // one grain hopping: how many grains are laid, itself the first (0: no game); how far the finished plant has changed over to the usual sand; how large its marks are, and itself
  game2: vec4f,      // how far the plant lies on the sand (1 flat, 0 up); how loosely its marks lie; the light the room gives back to the sand; how wide the lamp's pool is
  win: vec4f,        // the window the set came with: nothing outside it is shown
  turn: vec4f,       // one shape becoming another: how far (0 to 1); 1 while it goes on (0: nothing of the kind); which pack of words it starts from; when the second plant begins to fall (0 never)
  turn2: vec4f,      // 1 if that pack's grains are coloured by rule, for either pack; the share of the grains that fall; which rule's piece shows itself (1 the first), and how much of the way (the part after the point)
  stain: vec4f,      // while one grain plays, the grains that have not yet a landing lie as a stain where the plant stood: 1 if so; how far its colour has gone; the share of it that is gone again; how much of the second handful is out of sight
  deep: array<vec4f, 8>, // on the way into a leaf: the leaf's table, then the same for a grain that lay in it already. x, y, height; the fourth rows hold the height's last number, and: how many grains the leaf is given; 1 on the way, 2 at rest in a mirror image; how many of its first grains have been dealt again | how many letters its word has; how much of its pile the plant one leaves still has; whether that is a mirror image (-1)
  word: array<vec4f, 4>, // the leaf's word
  near: array<vec4f, 3>, // the plant one leaves is drawn larger about the joint it is left by: that joint, how much larger; where the joint is now, how much larger its grains; share of the grains that is dealt again to its near parts, how many parts, 1 more than the rule whose piece is shown; on a tall screen, how high the sand starts; below 0 in the opening, whose sand must land when it always did
  word2: array<vec4f, 2>, // how far along their stem those parts begin
  part: array<vec4f, 32>, // those parts: x, y, how far along, height; the last two numbers: 1 for a stalk, and up to which of the shares it goes
  trail: array<vec4f, 4>, // the line in the sand that the one grain leaves: four stretches, from (x, z) to (x, z)
  plain: vec4f,      // how plain each of them is
  pig: array<vec4f, 13>, // bare bed; then five pigments of the leaf from old to young; stalk; the odd pale grain; five for the second handful
};
@group(0) @binding(0) var<uniform> u: U;
fn lampDir() -> vec3f { let e = u.lamp.x; let a = u.lamp.y; return vec3f(cos(e) * cos(a), sin(e), cos(e) * sin(a)); }
// The plant is worked out lying down, then gets up: turned about the line through its root. up_ takes a place there to the room, down_ brings it back.
fn up_(p: vec3f) -> vec3f { let c = cos(u.lamp2.w); let s = sin(u.lamp2.w); let z = p.z - u.sit.y; return vec3f(p.x, p.y * c + z * s, u.sit.y + z * c - p.y * s); }
fn down_(p: vec3f) -> vec3f { let c = cos(u.lamp2.w); let s = sin(u.lamp2.w); let z = p.z - u.sit.y; return vec3f(p.x, p.y * c - z * s, u.sit.y + z * c + p.y * s); }
fn upn(n: vec3f) -> vec3f { let c = cos(u.lamp2.w); let s = sin(u.lamp2.w); return vec3f(n.x, n.y * c + n.z * s, n.z * c - n.y * s); }
fn downn(n: vec3f) -> vec3f { let c = cos(u.lamp2.w); let s = sin(u.lamp2.w); return vec3f(n.x, n.y * c - n.z * s, n.z * c + n.y * s); }
// The bed: flat where the plant stands, and away to the right and behind it a bank of sand that steepens for ever, so that what the lamp throws sideways lands before us.
const BANK = ${BANK}; const STEEP = ${STEEP}; const AWAY = vec2f(${Math.sin(TURN)}, ${Math.cos(TURN)});
fn ground(p: vec2f) -> f32 { let b = max(dot(p, AWAY) - BANK, 0.); return STEEP * b * b; }
fn walk(p: vec2f) -> vec2f { let a = dot(p, AWAY); let u = 2. * STEEP * max(a - BANK, 0.); return vec2f(p.x * AWAY.y - p.y * AWAY.x, min(a, BANK) + (u * sqrt(1. + u * u) + asinh(u)) / (4. * STEEP)); } // across the bank, and how far a walker has gone up it
// The second handful. What turns: x 1 if grain i belongs to it now, y seconds since it left the hand.
// The second plant falls, grain by grain, and is thrown again to the first. Seconds since this grain began to fall; below 0, not yet.
fn falling(i: u32) -> f32 { if (u.turn.w <= 0. || h2(vec2u(i, 60013u)).y >= u.turn2.z) { return -1.; } return u.size.w - u.turn.w - 5.5 * h2(vec2u(i, 31337u)).x; }
fn second(i: u32) -> vec2f { let e = h2(vec2u(i, 60013u)); if (e.y >= u.twin.w || falling(i) > 1.7) { return vec2f(0.); } let age = u.size.w - u.twin.x - u.twin2.w * e.x * e.x; return vec2f(select(u.twin2.z, 1., age >= 0.), age); }
fn rest(i: u32) -> bool { return u.stain.x > 0. && f32(i) >= u.game.x && i < u32(u.size.z); } // of the stain
fn isMark(i: u32) -> bool { return u.game.x > 0. && i < u32(u.size.z) && !rest(i) && h2(vec2u(i, 8080u)).x >= u.game.y; } // laid by the one grain
fn high(z: f32) -> f32 { return u.sit.z * z * (1. - u.game2.x); }
// The second plant may be the larger: grown about its foot by u.focus.w.
fn twinned(p: vec3f) -> vec3f { let f = vec3f(u.sit.x, 0., u.sit.y); return f + (p - f) * u.focus.w + twinAt(); }
fn untwinned(p: vec3f) -> vec3f { let f = vec3f(u.sit.x, 0., u.sit.y); return f + (p - twinAt() - f) / u.focus.w; }
fn twinAt() -> vec3f { return vec3f(u.twin2.x, ground(u.sit.xy + u.twin2.xy) - ground(u.sit.xy), u.twin2.y); }
struct View { o: vec3f, f: vec3f, r: vec3f, up: vec3f };
// Grains of the plant one leaves: 64 more in the last number of their place, 128 if they were dealt again to one of its near parts.
// It grows across and upwards; towards the eye far less, or its nearest leaf would come apart into single grains before the lens.
fn swell_() -> vec3f { return vec3f(u.near[0].w, u.near[0].w, 1. + .22 * (u.near[0].w - 1.)); }
fn nearly(p: vec3f) -> vec3f { return u.near[1].xyz + swell_() * (p - u.near[0].xyz); }
// The plant one leaves falls where it stands, front parts first: what stands before the new leaf in the last second of the way (AHEAD, in into.js), the rest once one is there. How far a grain of it has fallen. u.deep[7].z below nought: seconds since the first of it could fall; 100 more if one is coming out again, for then its sand comes down from above and settles in its place.
fn falls_(p: vec3f, r: f32) -> f32 { let v = viewOf(); let z = dot(p - v.o, v.f) / distance(u.cam.xyz, u.tgt.xyz); let d = -u.deep[7].z; if (d > 50.) { return -2.5 * max(d - 100. - ${AHEAD} - (${OVER} - .2) * clamp((z - .4) / .9, 0., 1.) - .5 * r, 0.); } let t = max(d - (${AHEAD} - .95) * clamp((z - .4) / .55, 0., 1.) - (${OVER} + .35) * clamp((z - 1.) / .3, 0., 1.) - .6 * r, 0.); return 5. * t * t; }
fn unnearly(p: vec3f) -> vec3f { return u.near[0].xyz + (p - u.near[1].xyz) / swell_(); }
fn viewOf() -> View { let f = normalize(u.tgt.xyz - u.cam.xyz); let r = normalize(cross(vec3f(0, 1, 0), f)); return View(u.cam.xyz, f, r, cross(f, r)); }
// the lamp's own view, square on: across, up, and depth towards the lamp
fn lampSees(p: vec3f) -> vec3f { let l = lampDir(); let r = normalize(cross(vec3f(0, 1, 0), l)); let t = cross(l, r); return vec3f(dot(p - u.tgt.xyz, r) / LAMPT + LAMPW * .5, dot(p, t) / LAMPT + LAMPH * .24, dot(p, l)); }
` + HASH;
const MAP = /* wgsl */`
// One shape becoming another: at each depth t the old rule a leans into the new rule b. Depths of eight and more lean together.
fn pair_(t: i32, a: u32, b: u32) -> u32 { return ${PAIRS}u + (u32(min(t, 8)) * ${SLOTS}u + a) * ${SLOTS}u + b; }
struct Map { m: mat4x4f };                 // four rows of numbers, see lift.js
fn through(k: mat4x4f, v: vec4f) -> vec4f { // v: x, y, height, how far along the stem
  return vec4f(k[0].x * v.x + k[0].y * v.y + k[1].x, k[0].z * v.x + k[0].w * v.y + k[1].y,
    k[3].y * v.x + k[3].z * v.y + k[1].z * v.z + k[1].w * v.w + k[2].x, k[2].y * v.x + k[2].z * v.y + k[2].w * v.w + k[3].x);
}
`;
// The short words themselves, dealt afresh when a weight changes: model/address.js `letter`, in the same whole numbers.
export const DEAL = /* wgsl */`
struct Deal { head: vec4u, gate: array<vec4u, 5> };  // how many rules, the first word's number, where it goes, the heaviest rule; what each rule lets through
@group(0) @binding(0) var<uniform> d: Deal; @group(0) @binding(1) var<storage, read_write> letters: array<vec2u>;
fn mixed(n0: u32) -> u32 { let n = n0 * 747796405u + 2891336453u; let w = ((n >> ((n >> 28u) + 4u)) ^ n) * 277803737u; return (w >> 22u) ^ w; }
fn letter(g: u32, t: u32) -> u32 { let a = mixed(mixed(g ^ 1u) + t); for (var k = 0u; k < 256u; k++) { let h = mixed(a + k); let j = ((h >> 20u) * d.head.x) / 4096u; if ((h & 1048575u) < d.gate[j / 4u][j % 4u]) { return j; } } return d.head.w; }
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) q: vec3u) { let g = d.head.y + q.x; var w = vec2u(0u); for (var t = 0u; t < 8u; t++) { w[t / 4u] |= letter(g, t) << ((t % 4u) * 8u); } letters[d.head.z + q.x] = w; }`;
// Every short word's maps multiplied out: the only thing that must be worked out again when the wind blows.
export const TABLE = U + MAP + /* wgsl */`
@group(0) @binding(1) var<storage, read> maps: array<mat4x4f>; @group(0) @binding(2) var<storage, read> letters: array<vec2u>; @group(0) @binding(3) var<storage, read_write> table: array<mat4x4f>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3u) {
  let turns_ = u.turn.y > 0.; let one = g.x % ${WORDS}u; let deep_ = g.x >= ${WORDS}u; let from_ = u32(u.turn.z) * ${WORDS}u; let wa = letters[one + from_]; let wb = letters[one + ${WORDS}u - from_]; // becoming: the first half holds the outer eight choices, each leaning in its turn; the second all deeper ones
  let w = letters[g.x]; var o = vec4f(0., 0., 0., 0.); var X = vec4f(1., 0., 0., 0.); var Y = vec4f(0., 1., 0., 0.); var Z = vec4f(0., 0., 1., 0.); var P = vec4f(0., 0., 0., 1.);
  for (var t = ${LETTERS - 1}; t >= 0; t--) { let sh = u32((t % 4) * 8); let k = maps[select((w[t / 4] >> sh) & 255u, pair_(select(t, 8, deep_), (wa[t / 4] >> sh) & 255u, (wb[t / 4] >> sh) & 255u), turns_)]; let c = through(k, vec4f(0.)); X = through(k, X) - c; Y = through(k, Y) - c; Z = through(k, Z) - c; P = through(k, P) - c; o = through(k, o); }
  table[g.x] = mat4x4f(vec4f(X.x, Y.x, X.y, Y.y), vec4f(o.x, o.y, Z.z, P.z), vec4f(o.z, X.w, Y.w, P.w), vec4f(o.w, X.z, Y.z, 0.));
}`;
// Each grain's place, from six table entries of its own choosing: the same dice as model/address.js, to the bit.
export const PLACE = U + MAP + /* wgsl */`
@group(0) @binding(1) var<storage, read> table: array<mat4x4f>; @group(0) @binding(2) var<storage, read_write> spot: array<vec4f>; @group(0) @binding(3) var<storage, read_write> plan: array<atomic<u32>>; @group(0) @binding(4) var<storage, read> letters: array<vec2u>; @group(0) @binding(5) var<storage, read> maps: array<mat4x4f>;
fn mixed(n0: u32) -> u32 { let n = n0 * 747796405u + 2891336453u; let w = ((n >> ((n >> 28u) + 4u)) ^ n) * 277803737u; return (w >> 22u) ^ w; }
fn count_(v: vec2f) { let c = cos(u.sit.w); let s = sin(u.sit.w); let b = u.sit.xy + u.sit.z * vec2f(c * v.x - s * v.y, s * v.x + c * v.y); let g = vec2i(floor(b / GRAIN + PLAN * .5)); if (g.x >= 0 && g.y >= 0 && g.x < PLAN && g.y < PLAN) { atomicAdd(&plan[g.y * PLAN + g.x], 1u); } }
fn outside(v: vec2f) -> bool { return v.x < u.win.x || v.y < u.win.y || v.x > u.win.z || v.y > u.win.w; }
fn letter_(a: vec2u, b: vec2u, k: i32) -> u32 { return (select(b, a, k < 8)[(k % 8) / 4] >> u32((k % 4) * 8)) & 255u; }
fn onGlass(v: vec4f, two: bool) -> bool { var p = up_(vec3f(u.sit.x + u.sit.z * v.x, u.sit.z * v.z, u.sit.y + u.sit.z * v.y)); if (two) { p = twinned(p); } p = nearly(p); if (p.y < ground(p.xz) - .03) { return false; }
  let c = viewOf(); let d = p - c.o; let z = dot(d, c.f); return z > .5 && abs(dot(d, c.r)) < u.size.x / u.size.y * z / u.cam.w * 1.06 + .1 && abs(dot(d, c.up)) < z / u.cam.w * 1.06 + .1; }
fn dice(g: u32, turn: u32, k: u32) -> u32 { return mixed(mixed(mixed(g ^ 1u) + turn) + k); }
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) q: vec3u) {
  let i = q.x + q.y * 4194240u; if (i >= u32(u.size.z)) { return; }
  if (isMark(i)) { let m = spot[i]; if (f32(i) >= u.game.x || (i > 0u && outside(m.xy))) { spot[i] = vec4f(0., 0., 0., -1.); return; } if (i > 0u && m.w >= 0.) { count_(m.xy); } return; } // hopped there by the one grain; the processor wrote it
  let still = rest(i); if (still && (h2(vec2u(i, 8181u)).x < u.stain.z || (h2(vec2u(i, 60013u)).y < fract(u.stain.w) && h2(vec2u(i, 8282u)).x < floor(u.stain.w) / 64.))) { spot[i] = vec4f(0., 0., 0., -1.); return; }
  let two = second(i); let turns_ = u.turn.y > 0.; let side = select(u.turn.z, 1. - u.turn.z, u.turn.x > .2 + .45 * h2(vec2u(i, 7171u)).x); /* it takes the new colour in its own moment */ let pack = select(0u, ${WORDS}u, select(two.x > 0., side > .5, turns_)); var byRule = select(u.thrown.x > 0., select(u.turn2.x, u.turn2.y, side > .5) > .5, turns_); // the second handful has a pack of words of its own
  // In a set's own window most of the sand may lie outside: such a grain takes other words, eight times at most, so that a close-up is not left bare.
  var j0 = i; var v = vec4f(0.); for (var again0 = 0u; again0 < 8u; again0++) { j0 = i + again0 * 1048576u; v = vec4f(u.seat.xy, 0., 0.); for (var k = ${PICKS - 1}; k >= 0; k--) { v = through(table[dice(j0, u32(k), 0xA11u) % ${WORDS}u + select(pack, select(${WORDS}u, 0u, k == 0), turns_)], v); } if (!outside(v.xy)) { break; } }
  // stalk or leaf? 0 the plant's own stalk, 1 a leaf's, 2 neither. The stalk is a line, and how thickly the game strews it depends on the plant's
  // shape; here its grains are spread evenly along the same line, so that it is a stalk from end to end. The set of points is the same.
  let word0 = letters[dice(j0, 0u, 0xA11u) % ${WORDS}u + pack]; let word1 = letters[dice(j0, 1u, 0xA11u) % ${WORDS}u + pack]; // its first sixteen letters, dealt once
  let i0 = dice(j0, 0u, 0xA11u) % ${WORDS}u; let i1 = dice(j0, 1u, 0xA11u) % ${WORDS}u; let from_ = u32(u.turn.z) * ${WORDS}u; let a0 = letters[i0 + from_]; let a1 = letters[i1 + from_]; let b0 = letters[i0 + ${WORDS}u - from_]; let b1 = letters[i1 + ${WORDS}u - from_];
  let stem = i32(u.stem.x); let main = u32(u.stem.y); var kind = 2.;
  if (stem >= 0 && turns_) { // the fern coming or going: a grain of a stalk goes from its even place on the line to where its choices put it, or back
    let first = (u.turn2.x < .5) == (u.turn.z < .5); let f0 = select(b0, a0, first); let f1 = select(b1, a1, first); var leaves = 0;
    for (var k = 0; k < 16; k++) { let l = letter_(f0, f1, k);
      if (l == u32(stem)) { if (leaves < 2) { if (!byRule) { kind = f32(leaves); } let line = through(maps[main], vec4f(0.)) * h2(vec2u(i, 4242u)).x; v = vec4f(u.seat.xy, 0., 0.); for (var p = ${PICKS - 1}; p >= 2; p--) { v = through(table[dice(j0, u32(p), 0xA11u) % ${WORDS}u + ${WORDS}u], v); }
          for (var j = 15; j >= 0; j--) { let m = maps[pair_(j, letter_(a0, a1, j), letter_(b0, b1, j))]; v = through(m, v); if (j == k) { v = mix(v, line, select(m[3].w, 1. - m[3].w, first)); } } } break; }
      if (l != main) { leaves++; if (leaves > 1) { break; } } } }
  else if (stem >= 0) { var leaves = 0; var w = array<u32, 16>();
    for (var k = 0; k < 16; k++) { let l = letter_(word0, word1, k); w[k] = l;
      if (l == u32(stem)) { if (leaves < 2) { kind = f32(leaves); let t = h2(vec2u(i, 4242u)).x; let top = through(maps[main], vec4f(0.)); v = top * t; for (var j = k - 1; j >= 0; j--) { v = through(maps[w[j]], v); } } break; }
      if (l != main) { leaves++; if (leaves > 1) { break; } } } }
  if (u.deep[3].z > 1.5) { v.x = -v.x; } // at rest in a leaf that is the mirror image
  // Thrown: down from the hand, then home by its own choices, one leap for each turn of the game, each leap shorter and quicker than the last.
let e1 = h2(vec2u(i, 991u)); let e2 = h2(vec2u(i, 555u)); let n = f32(i);
  let came = u.thrown.z * pow(n / u.size.z, .36) + .9 * e2.x * e2.x * n / u.size.z;
  // On a tall screen the opening's sand sets out half a second sooner and from beyond the top edge, and lands when it always did.
  let opens = u.near[2].w < 0.; var age = u.size.w - came; if (age < select(0., -.5, opens && e1.x >= u.thrown.w)) { spot[i] = vec4f(0., 0., 0., -1.); return; }
  let again = e1.x < u.thrown.w && (two.x == 0. || two.y > 9.); let P = 7. + 9. * e1.y; if (again) { age = age % P; } let own = two.x == 0. || two.y < 0.; if (!own && !again) { age = two.y; }
  let gone = falling(i); if (gone > 1.7 && !again) { age = min(age, gone - 1.7); }
  let high = (gone < 0. || gone > 1.7) && !again && u.near[2].w > 0.; let FLY = select(.6, 1.1, high); let LEAP = select(.30, .52, n < 300.) * (.7 + .6 * fract(e1.x * 97.)); const Q = .86; const TURNS = 15.;
  let stays = !own && !again && e1.y < .045;
  if (age < FLY + LEAP / (1. - Q) || stays) {
    let t = max(age - FLY, 0.); let turns = min(log(max(1. - t * (1. - Q) / LEAP, 1e-4)) / log(Q), TURNS + 1.);
    let a = e2.x * 6.2832; let g = sqrt(-log(1. - .99 * e2.y)) * vec2f(cos(a), sin(a)); // where it first touches the sand
    let shift = select(vec3f(0.), twinAt(), two.x > 0.); let heap0 = select(0., .085 * max(0., 1. - .42 * length(g) * (.8 + .4 * e1.y / .045)) * (.55 + .45 * fract(e2.x * 61.)), stays); let to = select(u.sit.xy + u.hand.xy + u.hand.z * g, u.twin.yz + select(.21, .062, stays) * g - u.twin2.xy, !own && !again); let w0 = downn(vec3f(to.x - u.sit.x, ground(to + shift.xz) - shift.y + heap0, to.y - u.sit.y)) / (u.sit.z * select(1., u.focus.w, two.x > 0.)); let p0 = vec4f(w0.x, w0.z, w0.y, .5);
    if (stays && age >= FLY) { spot[i] = vec4f(p0.xyz, e2.x * .9 + 6.); return; } // a few stay where they fell, to show where that was
    if (turns < TURNS) {
      let k = i32(turns); let f = fract(turns); var h0 = p0; var h1 = p0; for (var j = k; j >= 0; j--) { let l = letter_(word0, word1, j); let m = maps[select(l, pair_(j, letter_(a0, a1, j), letter_(b0, b1, j)), turns_)]; h1 = through(m, h1); if (j < k) { h0 = through(m, h0); } }
      var q = mix(h0, h1, f); let leap = distance(h0.xyz, h1.xyz); q = mix(q, v, smoothstep(6., TURNS - 1., turns)); let hop = 4. * f * (1. - f) * min(leap * .3, 1.8) * (.25 + 1.5 * fract(e2.y * 53.)) * select(1., 1.7 * exp(-1.6 * dot(g, g)), k == 0); let up1 = downn(vec3f(g.x * hop * .5, hop, g.y * hop * .3)); q += vec4f(up1.x, up1.z, up1.y, 0.);
      if (age < FLY) { let soon = opens && own && !again; let ends = h2(vec2u(i, 7331u)); let e = select(1. - age / FLY, (.6 - age) / 1.1, soon) / (1. - select(0., .136, u.near[2].w != 0. && !again) * (ends.x + ends.y)); /* on a tall screen some set out up to .3 s behind others and land with them, so that neither end of the stream is a level line */ let side = select(-1., sign(u.twin.y - u.twin2.x - u.sit.x + .001), !own && !again); let w = downn(vec3f(side * select(4.6, 8.2, opens && !own && !again) * e + (.9 * e - .5) * e * g.x * 1.6, select(9., abs(u.near[2].w), high || soon) * e * (1.45 - .45 * e), 1.2 * e)); q = vec4f(p0.x + w.x, p0.y + w.z, p0.z + w.y, .5); }
      spot[i] = vec4f(q.xyz, clamp(v.w, 0., 1.) * .99 + 6.); return;
    }
  }
  if ((again && age > P - 1.7) || (gone > 0. && gone <= 1.7)) { let t = select(age - P + 1.7, gone, gone > 0. && gone <= 1.7); let w = downn(vec3f(.9 * t + .25 * sin(5. * t + e2.x * 6.), -min(5. * t * t, 1.1 + 4.6 * t), 0.)); v += vec4f(w.x, w.z, w.y, 0.); let h = v.z * cos(u.lamp2.w) + v.y * sin(u.lamp2.w); if (h <= 0.) { spot[i] = vec4f(0., 0., 0., -1.); return; } spot[i] = vec4f(v.xyz, clamp(v.w, 0., 1.) + 6.); return; } // shaken off
  if (outside(v.xy)) { spot[i] = vec4f(0., 0., 0., -1.); return; }
  var tag = 0.; let origin_ = v; var by = word0.x & 255u;
  if (u.deep[3].z == 1.) { // Going into a leaf. The plant one leaves never thins: a grain stays with it for as long as its place there is on the glass, and only then is dealt again, to a near part of it or to the leaf.
    let e = h2(vec2u(i, 6161u)); let both = two.x > 0.; var inIt = !both; for (var k = 0; k < i32(u.deep[7].y); k++) { let l = letter_(word0, word1, k); if (f32(l) != u.word[k / 4][k % 4]) { inIt = false; break; } }
    var where_ = 0; var a = vec4f(v.x * u.deep[7].w, v.yzw);
    if (inIt) { where_ = select(1, 0, e.x < u.deep[3].w); }
    else if (both || e.x >= u.deep[3].y) { if (onGlass(a, both)) { where_ = 2; }
      else if (e.y < u.near[2].x) { for (var k = 0; k < i32(u.near[2].y); k++) { let o = 4 * k; let q = u.part[o + 3]; if (e.y >= q.w) { continue; }
        var b = v; if (q.z > 0.) { b = through(maps[u32(u.stem.y)], vec4f(0.)) * h2(vec2u(i, 4242u)).x; }
        a = vec4f((dot(u.part[o].xy, b.xy) + u.part[o].z) * u.deep[7].w, dot(u.part[o + 1].xy, b.xy) + u.part[o + 1].z, dot(u.part[o + 2], b) + q.x, dot(vec4f(u.part[o].w, u.part[o + 1].w, 0., q.y), b)); a.w += u.word2[k / 4][k % 4]; if (onGlass(a, false)) { where_ = 3; kind = select(min(kind + 1., 2.), 0., q.z > 0.); } break; } } }
    if (where_ > 1) { v = a; tag = select(64., 128., where_ == 3); if (h2(vec2u(i, 717u)).x < u.deep[7].z) { count_(v.xy); } }
    else { let o = 4 * where_; v = vec4f(dot(u.deep[o].xyz, vec3f(v.xy, 1.)), dot(u.deep[o + 1].xyz, vec3f(v.xy, 1.)), dot(u.deep[o + 2], v) + u.deep[o + 3].x, v.w);
      if (v.z * cos(u.lamp2.w) + v.y * sin(u.lamp2.w) < -.02 || dot(v.xy, v.xy) > 900.) { spot[i] = vec4f(0., 0., 0., -1.); return; } } // under the sand
  }
  let ask = u.turn2.w; if (ask > 0. && !turns_ && u32(ask) == (word0.x & 255u) + 1u) { let s = fract(ask); v.z += .9 * s; if (h2(vec2u(i, 8181u)).x < 1.1 * s) { byRule = true; kind = 2.; } } // it comes forward, in the colour of its rule
  let red = u.thrown.y; if (red > 0. && !turns_ && two.x == 0. && h2(vec2u(i, 8585u)).x < 1.03 * fract(red) && select(u32(red) == (word0.x & 255u) + 1u, tag == 0., u.deep[3].z > .5)) { byRule = true; kind = 2.; by = u32(red) - 1u; } // on the way into it every grain of the leaf is red, whatever its own choices
  if (byRule) { v.w = f32(by) / 32.; }
  spot[i] = vec4f(v.xyz, clamp(v.w, 0., 1.) + 2. * kind + select(0., 16., byRule) + tag); if (tag == 0. && (!still || h2(vec2u(i, 8383u)).x >= u.stain.y)) { count_(v.xy); } // 16 more: coloured by its rule
}`;
// The sand counted from above, smoothed at two widths: near (a few grains) and broad. One pass each way.
export const PILE = U + /* wgsl */`
@group(0) @binding(1) var<storage, read> from_: array<u32>; @group(0) @binding(2) var<storage, read_write> to: array<vec2f>; @group(0) @binding(3) var<storage, read> half_: array<vec2f>;
override down = false;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3u) {
  let k = vec2i(g.xy); if (k.x >= PLAN || k.y >= PLAN) { return; } var a = vec2f(0.); var w = vec2f(0.);
  for (var h = -9; h <= 9; h++) { let far = max(abs(h) - 4, 0); let j = sign(h) * (abs(h) + far); let share = select(1., 2., far > 0); // every cell near by, every other one farther out
    let q = select(k + vec2i(j, 0), k + vec2i(0, j), down); if (q.x < 0 || q.y < 0 || q.x >= PLAN || q.y >= PLAN) { continue; } let x = f32(j); var e = vec2f(exp(-x * x / 3.2), exp(-x * x / 72.)); e *= share; w += e; let i = q.y * PLAN + q.x;
    if (down) { a += e * half_[i]; } else { a += e * f32(from_[i]); } }
  to[k.y * PLAN + k.x] = a / w;
}`;
// How high a pile stands for its sand. Leaves are thin and stems are heaped, so height grows more slowly than sand.
const HEIGHT = /* wgsl */`
fn cellOf(x: i32, y: i32) -> vec2f { return pile[clamp(y, 0, PLAN - 1) * PLAN + clamp(x, 0, PLAN - 1)]; }
fn sandAt(p: vec2f) -> vec2f { let q = p / GRAIN + PLAN * .5 - .5; let i = vec2i(floor(q)); let f = fract(q); return mix(mix(cellOf(i.x, i.y), cellOf(i.x + 1, i.y), f.x), mix(cellOf(i.x, i.y + 1), cellOf(i.x + 1, i.y + 1), f.x), f.y); }
fn heap(p: vec2f) -> f32 { let s = sandAt(p); return u.light.x * GRAIN * (pow(s.x, .55) * 1.3 + u.light.y * pow(s.y, .8)); }
`;
// Where each grain stands on the bed and in the air, and which cells of the lamp's view it fills.
export const STAND = U + HEIGHT + /* wgsl */`
@group(0) @binding(1) var<storage, read> spot: array<vec4f>; @group(0) @binding(2) var<storage, read> pile: array<vec2f>; @group(0) @binding(3) var<storage, read_write> stand: array<vec4f>; @group(0) @binding(4) var<storage, read_write> lit: array<atomic<u32>>; @group(0) @binding(5) var<storage, read_write> thick: array<atomic<u32>>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) q: vec3u) {
  let i = q.x + q.y * 4194240u; if (i >= u32(u.size.z + u.hand.w)) { return; }
  var v = spot[i]; let left = v.w >= 64.; let again = v.w >= 128.; if (left) { v.w -= select(64., 128., again); } let ruled = v.w >= 16.; v.w -= select(0., 16., ruled); if (v.w < 0.) { stand[i] = vec4f(0.); return; } let c = cos(u.sit.w); let s = sin(u.sit.w); var b = u.sit.xy + u.sit.z * vec2f(c * v.x - s * v.y, s * v.x + c * v.y);
  let r = h2(vec2u(i, 77u)); let r2 = h2(vec2u(i, 1234u)); let r3 = h2(vec2u(i, 991u));
  let kind = floor(v.w * .5); let along = v.w - 2. * kind; var y: f32; var size = exp((r2.x - .5) * .95) * .92; // grains differ: the largest are twice the smallest
  let laid = isMark(i); let loose = select(1., u.game2.y, laid); if (laid) { size = select(size * u.game.z, u.game.w, i == 0u); }
  var weight = 1u; if (laid) { weight = u32(clamp(size, 1., 12.)); } else if (i < 300u) { weight = 8u; size = 1.35; } // the first few are the largest
  if (i >= u32(u.size.z)) { // spent: it fell once and lies where it fell
    let t = u.size.w - v.z; if (t < 0.) { stand[i] = vec4f(0.); return; } b = v.xy; y = ground(b) + GRAIN * .40 * size + max(.09 - t, 0.) * 3.; if (kind == 5.) { y += along * 8. * GRAIN; }
  } else if (kind >= 3.) { y = u.sit.z * v.z + GRAIN * .5; }
  else {
    let young = smoothstep(.35, 1., along); let h = heap(b) * (1. - .45 * young) * select(1., 1. - u.stain.y, rest(i)) * select(1., max(u.deep[7].z, 0.), left); size *= 1. - .22 * young;
    y = high(v.z) + max(h * (1. - r.x * r.x * .9) - GRAIN * .5, GRAIN * .42);
    if (kind < 2.) { let R = loose * GRAIN * select(1.1, (2.5 - 1.8 * along) * (.9 + .2 * sin(along * 70.)), kind < 1.) * (.45 + .95 * r.x); let a = r.y * 6.2832; b += R * vec2f(cos(a) * .85, .35 * cos(a)); y = high(v.z) + max(h * .4, 1.8 * GRAIN) + R * sin(a); }
    // edges fray to single grains, more so where the leaf is young
    let far = loose * GRAIN * (.3 + (.55 + .7 * young) * pow(max(r2.y, 2e-3), -.42) * step(r3.y, .55) ); let t = r3.x * 6.2832; if (kind == 2.) { b += far * vec2f(cos(t), sin(t)); y -= .3 * (far - GRAIN * .3); if (r3.y > .84) { let off = loose * GRAIN * 1.4 * pow(max(r2.y, 6e-3), -.55); let w = u.size.w * (.5 + r.x) + r.y * 40.; b += off * vec2f(cos(t + .5 * sin(w)), sin(t + .5 * sin(w * .83))); y += off * (r.x - .45) * 1.6; } }
  }
  if (rest(i)) { let g = u.stain.z * u.stain.z; b += g * vec2f(.5 + 1.5 * r.x, (r.y - .5) * .9); y += g * .3 * r2.x; } // when the game begins, the sand that lay there blows away
  var at = vec3f(b.x, y, b.y); if (i < u32(u.size.z)) { at = up_(at); if (second(i).x > 0. && !again && (left || u.deep[3].z != 1.)) { at = twinned(at); } at.y += u.game2.x * ground(at.xz); if (kind == 2. && r3.x > .985) { at.y -= loose * .16 * r2.y * r2.y; at.x += .012 * sin(u.size.w * 1.7 + r.x * 40.); } } // a few hang loose beneath
  if (left) { at = nearly(at); size *= u.near[1].w; let fell = falls_(at, r3.y); at.y -= fell; let way_ = abs(fell) / select(.15 + .3 * r.y, .7 + .4 * r.y, fell < 0.); size *= 1. - way_ * way_; /* it scatters on the way, or the high parts would come down past the new leaf */ if (fell != 0. && (way_ >= 1. || at.y < ground(at.xz))) { stand[i] = vec4f(0.); return; } }
  at.y = max(at.y, ground(at.xz) + GRAIN * .4 * size); stand[i] = vec4f(at, size);
  let e = lampSees(at); let R = min(GRAIN * .56 * size / LAMPT, 4.); let d = u32(clamp((u.range.w - e.z) / (u.range.w - u.range.z), 0., 1.) * 4294967040.);
  if (!(e.x > -R && e.y > -R && e.x < f32(LAMPW) + R && e.y < f32(LAMPH) + R)) { return; } // so far out that adding one no longer changes the number, the loop would never end, and the chip would hang
  for (var y1 = i32(ceil(e.y - R - .5)); f32(y1) + .5 <= e.y + R; y1++) { for (var x1 = i32(ceil(e.x - R - .5)); f32(x1) + .5 <= e.x + R; x1++) {
    if (x1 < 0 || y1 < 0 || x1 >= LAMPW || y1 >= LAMPH) { continue; } let o = vec2f(f32(x1), f32(y1)) + .5 - e.xy; if (dot(o, o) <= R * R) { atomicMin(&lit[y1 * LAMPW + x1], d); atomicAdd(&thick[y1 * LAMPW + x1], weight); } } }
}`;
// Which grain each pixel shows: nearness in the upper 12 bits, the grain's number in the lower 20.
// Close to the eye many grains lie hidden behind others. There every fourth team of grains is drawn first; COVER notes for each tile of 8 by 8 pixels the farthest grain still in sight; and a later grain that even at its nearest point lies behind that, in every tile it touches, is left out.
// Not a pixel changes by it (tests/chaosgame/hidden.mjs). The idea and its shape are from app/src/worlds/attractors, 31 December 2026.
const draws = part => U + /* wgsl */`
@group(0) @binding(1) var<storage, read> stand: array<vec4f>; @group(0) @binding(2) var<storage, read_write> seen: array<atomic<u32>>;${part === 'late' ? ' @group(0) @binding(3) var<storage, read> cover: array<u32>;' : ''}
@compute @workgroup_size(64) fn main(@builtin(workgroup_id) team: vec3u, @builtin(local_invocation_id) mate: vec3u) {
  let i = ${part === 'early' ? 'team.x * 4u' : part === 'late' ? '(team.x + team.x / 3u + 1u)' : 'team.x'} * 64u + mate.x; if (i >= u32(u.size.z + u.hand.w)) { return; } let p = stand[i]; if (p.w == 0.) { return; }
  let v = viewOf(); let d = p.xyz - v.o; let z = dot(d, v.f); if (z < .08) { return; } let clear = (z - .08) / .34; if (clear < 1. && h2(vec2u(i, 71u)).x > clear * clear) { return; } // what is right at the lens thins out, or a few leaves there would cover the picture many hundred times over
  let k = .5 * u.size.y * u.cam.w / z; let c = vec2f(.5 * u.size.x + dot(d, v.r) * k, .5 * u.size.y - dot(d, v.up) * k);
  let r = h2(vec2u(i, 5u)); let R = max(GRAIN * .57 * p.w * k, .72); let W = i32(u.size.x); let H = i32(u.size.y); let a = r.y * 3.1416; let ax = vec2f(cos(a), sin(a));
  if (!(c.x > -R && c.y > -R && c.x < u.size.x + R && c.y < u.size.y + R)) { return; }
${part === 'late' ? `  { let top = u32(clamp((z - GRAIN * .5 * p.w - u.range.x) / (u.range.y - u.range.x), 0., 1.) * 4094.); let key = ((max(top, 1u) - 1u) << 20u) | i; let wide = (u32(W) + 7u) / 8u; let m = vec2u(max(vec2i(floor(c - R)), vec2i(0))) / 8u; let n = vec2u(min(vec2i(ceil(c + R)), vec2i(W, H) - 1)) / 8u; var hid = true; for (var v = m.y; v <= n.y && hid; v++) { for (var h = m.x; h <= n.x; h++) { if (key <= cover[h + wide * v]) { hid = false; break; } } } if (hid) { return; } }\n` : ''}  for (var y = i32(ceil(c.y - R - .5)); f32(y) + .5 <= c.y + R; y++) { for (var x = i32(ceil(c.x - R - .5)); f32(x) + .5 <= c.x + R; x++) {
    if (x < 0 || y < 0 || x >= W || y >= H) { continue; } let o = vec2f(f32(x), f32(y)) + .5 - c; let e = vec2f(dot(o, ax), dot(o, vec2f(-ax.y, ax.x)) * 1.22); let m = dot(e, e) / (R * R); if (m > 1.) { continue; }
    let near = z - GRAIN * .5 * p.w * sqrt(1. - m); let D = u32(clamp((near - u.range.x) / (u.range.y - u.range.x), 0., 1.) * 4094.); atomicMin(&seen[y * W + x], (D << 20u) | i); } }
}`;
export const DRAW = draws(''), EARLY = draws('early'), LATE = draws('late');
export const COVER = U + /* wgsl */`
@group(0) @binding(1) var<storage, read> seen: array<u32>; @group(0) @binding(2) var<storage, read_write> cover: array<u32>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) { let size = vec2u(u.size.xy); let many = (size + 7u) / 8u; if (any(g.xy >= many)) { return; } let a = g.xy * 8u; let b = min(a + 8u, size); var far = 0u; for (var y = a.y; y < b.y && far < 0xffffffffu; y++) { for (var x = a.x; x < b.x; x++) { far = max(far, seen[x + size.x * y]); } } cover[g.x + many.x * g.y] = far; }`;
// The light. Bed and grains are lit alike, as in world 1: lamp, sky, light thrown back, and a glint on one grain in ten.
export const SCENE = U + FULLSCREEN + TONE + HEIGHT + /* wgsl */`
@group(0) @binding(1) var<storage, read> stand: array<vec4f>; @group(0) @binding(2) var<storage, read> pile: array<vec2f>; @group(0) @binding(3) var<storage, read> lit: array<u32>; @group(0) @binding(4) var<storage, read> seen: array<u32>; @group(0) @binding(5) var<storage, read> spot: array<vec4f>; @group(0) @binding(6) var<storage, read> thick: array<u32>;
// How much of the lamp reaches p. The lamp has a width, so a shadow softens with its distance from what casts it; j turns the pattern for each grain.
fn lampOn(p: vec3f, j: vec2f) -> f32 {
  let e = lampSees(p); let span = u.range.w - u.range.z; var n = 0.; var gap = 0.;
  for (var i = 0; i < 5; i++) { let t = f32(i) * 2.39996 + j.x * 6.2832; let q = vec2i(floor(e.xy + vec2f(cos(t), sin(t)) * sqrt((f32(i) + .5) / 5.) * 11.)); if (q.x < 0 || q.y < 0 || q.x >= LAMPW || q.y >= LAMPH) { continue; } let w = lit[q.y * LAMPW + q.x]; if (w == 0xffffffffu) { continue; } let g = u.range.w - f32(w) / 4294967040. * span - e.z; if (g > .012) { n += 1.; gap += g; } }
  let soft = clamp(select(.0, gap / max(n, 1.), n > 0.) * u.lamp2.x / LAMPT, .75, 16.); var c = 0.; let taps = select(8, 3, n == 0.); // nothing above: only its neighbours can shade it
  for (var i = 0; i < taps; i++) { let t = f32(i) * 2.39996 + j.y * 6.2832; let q = vec2i(floor(e.xy + vec2f(cos(t), sin(t)) * sqrt((f32(i) + .5) / f32(taps)) * soft)); if (q.x < 0 || q.y < 0 || q.x >= LAMPW || q.y >= LAMPH) { continue; } let w = lit[q.y * LAMPW + q.x]; if (w != 0xffffffffu && u.range.w - f32(w) / 4294967040. * span - e.z > .007 + soft * LAMPT * .5) { c += 1. - exp(-f32(thick[q.y * LAMPW + q.x]) * u.lamp2.y); } }
  return 1. - c / f32(taps) * mix(1., .9, clamp(gap / max(n, 1.) * .9, 0., 1.)); // from high up a shadow is paler
}
// The line in the sand: which way its sides lean at p, and how deep it is there.
fn furrow(p: vec2f) -> vec3f { var o = vec3f(0.); for (var k = 0; k < 4; k++) { let s = u.plain[k]; if (s <= 0.) { continue; } let a = u.trail[k].xy; let ab = u.trail[k].zw - a; let l = dot(ab, ab); if (l < 1e-5) { continue; } let v = (p - a - ab * clamp(dot(p - a, ab) / l, 0., 1.)) / .017; let e = dot(v, v); if (e > 6.) { continue; } let g = s * exp(-e); o = vec3f(o.xy + v * g, max(o.z, g)); } return o; }
fn swell(p: vec2f) -> f32 { let bank = smoothstep(.2, 1.4, p.y); return bank * (.022 * sin(p.x * 1.3 + p.y * 1.9 + .8 * sin(p.y * .9)) + .0035 * sin(p.y * 13. + 1.6 * sin(p.x * 1.7) + 2. * p.x)) + .0035 * sin(p.x * 2.1 + 1.3 * sin(p.y * 1.7)) + .0016 * sin(p.y * 3.7 + p.x * 1.1 + 2.) + .0007 * sin(p.x * 7.3 - p.y * 5.1 + 2. * sin(p.y * 2.3)); }
fn lightOn(p: vec3f, n: vec3f, broad: vec3f, alb: vec3f, r: vec2f, cav: f32, vis: f32, thin: f32) -> vec3f {
  let far = p - vec3f(u.stem.z, .7, u.stem.w); let fall = mix(1., 1.35 * exp(-dot(far, far) / u.game2.w), u.lamp.z); let l = lampDir(); let sun = max(dot(n, l), 0.); var on = 0.; let past = max(-dot(broad, l), 0.); if (fall > .012 && (sun > 0. || thin > 0.)) { on = lampOn(p + broad * GRAIN * .4, r); }
let hv = normalize(l + normalize(u.cam.xyz - p)); let glint = pow(max(dot(n, hv), 0.), 70.) * step(.9, r.x) * vis;
  let back = u.light.w * max(dot(broad, normalize(vec3f(-l.x, .35, -l.z))), 0.) * fall;
  return alb * (vec3f(1., .87, .68) * 6.6 * fall * sun * on + vec3f(.56, .68, .95) * u.lamp.w * cav * (.55 + .45 * n.y) + vec3f(.95, .66, .42) * (.10 + .3 * u.game2.z * cav) + vec3f(1., .72, .48) * back) + sqrt(alb) * alb * vec3f(1., .95, .42) * thin * u.lamp2.z * fall * (.15 + past * 1.6) * (.25 + .75 * on) + vec3f(1., .9, .72) * glint * on * 1.6 * fall;
}
@fragment fn fs(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let R = u.size.xy; let v = viewOf(); let d = normalize(v.f * u.cam.w + v.r * (at.x - .5 * R.x) / (.5 * R.y) + v.up * (.5 * R.y - at.y) / (.5 * R.y)); let w = seen[u32(at.y) * u32(R.x) + u32(at.x)]; var c: vec3f; var z: f32;
  if (w != 0xffffffffu) {
    let i = w & 1048575u; let q = stand[i].xyz; let o = q - v.o; let t = dot(o, d); let off = (v.o + d * t - q) / (GRAIN * .57 * stand[i].w); let m = min(dot(off, off), 1.); let ball = off - d * sqrt(1. - m); let r = h2(vec2u(i, 300u)); let r2 = h2(vec2u(i, 91u)); var s = spot[i]; let left = s.w >= 64.; let again = s.w >= 128.; if (left) { s.w -= select(64., 128., again); } let byMap = s.w >= 16.; s.w -= select(0., 16., byMap);
    let own = i < u32(u.size.z); let two = own && second(i).x > 0. && !again && (left || u.deep[3].z != 1.); let q0 = select(q, unnearly(q), left); let flat_ = select(1., max(u.deep[7].z, 0.), left); let f = select(q, down_(select(q0, untwinned(q0), two) - vec3f(0., u.game2.x * ground(q.xz), 0.)), own); let e = GRAIN * 1.5; let hx = flat_ * (heap(f.xz + vec2f(e, 0.)) - heap(f.xz - vec2f(e, 0.))); let hz = flat_ * (heap(f.xz + vec2f(0., e)) - heap(f.xz - vec2f(0., e))); var broad = normalize(vec3f(-hx / (2. * e), 1., -hz / (2. * e))); if (own) { broad = upn(broad); let up = 2. * STEEP * max(dot(q.xz, AWAY) - BANK, 0.) * u.game2.x * AWAY; broad = normalize(broad - vec3f(up.x, 0., up.y)); if (dot(broad, d) > 0.) { broad = reflect(broad, normalize(upn(vec3f(0., 1., 0.)))); } }
    let px = t / (.5 * R.y * u.cam.w); let vis = clamp(GRAIN / px * .95 - 1.1, 0., 1.);
    let leafy = select(1., .5, own); var n = normalize(broad * leafy + (vec3f(r.x - .5, 0., r.y - .5) * .55 + ball * .75) * vis); let laid = isMark(i); if (laid) { n = normalize(mix(n, normalize(ball + vec3f(0., .15, 0.)), clamp(stand[i].w * .25 - .3, 0., 1.))); }
    // colour: from old leaf to young, each grain its own mixture
    let kind = floor(s.w * .5); let along = s.w - 2. * kind; let age = clamp(along * 1.12 + (r2.x - .5) * .6, 0., .999) * 4.; var a = u32(age) + select(0u, 7u, two); if (byMap) { let j = u32(along * 32. + .5) % 9u; a = array<u32, 9>(1u, 3u, 8u, 10u, 2u, 11u, 4u, 9u, 0u)[j]; } var alb = mix(u.pig[1u + a].rgb, u.pig[2u + a].rgb, step(r.y, fract(age))); if (kind == 5.) { if (r2.x > .22) { alb = u.pig[0].rgb * .9; } } if (kind < 2. && !byMap) { alb = mix(u.pig[6].rgb * mix(.55, 1.25, r2.x * r2.x), alb, select(0., 1., r.y < .12 + .3 * kind + .35 * along)); } else if (r2.y > .965 && !laid) { alb = u.pig[7].rgb; } if (byMap && two) { alb = mix(vec3f(dot(alb, vec3f(.3, .6, .1))), alb, .3) * 1.25; } // the second handful by rule: the same colours, ashen, so that the two can be told apart
    let ask = u.turn2.w; if (own && ask > 0. && u.turn.y == 0. && !(byMap && u32(along * 32. + .5) + 1u == u32(ask))) { alb *= mix(1., .38, fract(ask)); } // the others step back while one rule's piece shows itself
    if (u.near[2].z > 0. && own && !laid) { if (byMap && abs(along * 32. + 1. - u.near[2].z) < .5) { alb *= 1.25; } else { alb = mix(vec3f(dot(alb, vec3f(.3, .6, .1))), alb, .35) * .55; } } // the piece one rule makes, and the rest gone pale
    if (laid && i == 0u) { alb *= 1.5; } if (own && rest(i)) { alb = mix(alb, u.pig[0].rgb * vec3f(.30, .27, .27), u.stain.y); }
    alb *= 1. + (r.x - .5) * .42; alb *= mix(1., .62 + .45 * smoothstep(0., .5, 1. - m), vis);
    let g = sandAt(f.xz) * flat_; var cav = 1.; var thin = 0.; if (kind < 3.) { let deep = (f.y - high(s.z)) / max(heap(f.xz), GRAIN); cav = mix(.8, clamp(.1 + .9 * deep, .06, 1.05), flat_); alb *= mix(1., clamp(.25 + .85 * deep, .2, 1.), clamp(g.x * .25, 0., 1.)); thin = exp(-g.x * .16) * smoothstep(.2, 1., along + .25) * mix(.25, 1., flat_); }
    c = lightOn(q, n, broad, alb, r, cav, vis, thin); z = t;
  } else {
    var t = select(1e9, -v.o.y / d.y, d.y < -1e-5); let da = dot(d.xz, AWAY); let oa = dot(v.o.xz, AWAY) - BANK;
    if (t > 1e8 || oa + da * t > 0.) { let A = STEEP * da * da; let B = 2. * STEEP * da * oa - d.y; let C = STEEP * oa * oa - v.o.y; let D = B * B - 4. * A * C; t = select(1e9, (-B - sqrt(max(D, 0.))) / (2. * A), D > 0. && A > 1e-9); if (t < 0. || oa + da * t < 0.) { t = select(1e9, (-B + sqrt(max(D, 0.))) / (2. * A), D > 0. && A > 1e-9); } if (t < 0. || oa + da * t < 0.) { t = 1e9; } }
    let hazy = u.pig[0].rgb * vec3f(1., .8, .6) * u.game2.z; if (t > 24.) { c = hazy; z = 40.; } else {
      let px = t / (.5 * R.y * u.cam.w); let j = (h2(vec2u(at.xy) + vec2u(9u, 77u)) - .5) * smoothstep(.22, .45, px / GRAIN) * px; var p = v.o + d * t + v.r * j.x + normalize(vec3f(d.x, 0., d.z)) * j.y / max(-d.y, .2); p.y = ground(p.xz); let way = walk(p.xz); let q = way / GRAIN; let b = floor(q); let lean = 2. * STEEP * max(dot(p.xz, AWAY) - BANK, 0.) * AWAY; var bd = 9.; var b2 = 9.; var id = vec2f(0.);
      for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let k = b + vec2f(f32(x), f32(y)); let o = k + .5 + (hs(k) - .5) * .86 - q; let dd = dot(o, o); if (dd < bd) { b2 = bd; bd = dd; id = k; } else if (dd < b2) { b2 = dd; } } }
      let off = q - (id + .5 + (hs(id) - .5) * .86); let r = hs(id + vec2f(7000., 300.)); let r2 = hs(id + vec2f(91., 5000.)); let vis = clamp(GRAIN / px * .95 - 1.1, 0., 1.);
      let e = .01; let broad = normalize(vec3f(-(swell(way + vec2f(e, 0.)) - swell(way)) / e - lean.x, 1., -(swell(way + vec2f(0., e)) - swell(way)) / e - lean.y));
      let line = furrow(p.xz); let n = normalize(broad - 1.1 * vec3f(line.x, 0., line.y) + (vec3f(r.x - .5, 0., r.y - .5) * .55 + vec3f(off.x, 0., off.y) * .75) * vis);
      var alb = u.pig[0].rgb * .92 * (1. - .42 * line.z); alb *= 1. + (r2.y - .5) * .34 * vis; alb *= mix(1., smoothstep(0., .34, sqrt(b2) - sqrt(bd)) * .45 + .62, vis);
      let g = sandAt(p.xz); let cav = 1. - .5 * clamp(g.y * .35, 0., 1.) * u.tgt.w; let centre = vec3f(p.x - off.x * GRAIN * vis, p.y, p.z - off.y * GRAIN * vis);
      c = mix(lightOn(centre, n, broad, alb, r, cav, vis, 0.) + alb * vec3f(1., .8, .6) * u.game2.z, hazy, smoothstep(6., 24., t)); z = min(t, 40.);
    }
  }
  return vec4f(sqrt(tone(c * lightAt(at.xy / R))), z);
}`;
export const UNIFORMS = U;
