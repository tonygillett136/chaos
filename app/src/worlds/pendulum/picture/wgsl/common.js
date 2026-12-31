import { LATTICE, HASH, TONE as CURVE } from '../../../../engine/wgsl/common.js';
export { FULLSCREEN } from '../../../../engine/wgsl/common.js';
// Shared by every shader of this world. The one uniform block is filled in by picture.js; keep the two in step.
export const COMMON = /* wgsl */`
${LATTICE}struct Layer {                    // one sheet of sand: the visitor's, or the one being held
  mag: array<vec4f, 12>,          // x, y on the bed; strength (below 0 repels); pigment slot
  a: vec4f,                       // how many magnets; map ready 0..1; coloured by time; how much time darkens
  b: vec4f,                       // two slots painted alike (-1 none); how the swing's length is read: shift, gain
};
struct U {
  pig: array<vec4f, 16>,          // 0-11 pigments, 12 no magnet, 13 and 14 still moving, 15 bare sand
  ramp: array<vec4f, 5>,
  view: vec4f,                    // width, height; far sand read a little off centre (0 or 1); pixels drawn for each one shown
  cam: vec4f, tgt: vec4f,         // eye, lens; target, how large a clump one grain may stand for
  lamp: vec4f,                    // elevation, azimuth, fall-off, ambient
  misc: vec4f,                    // fill, relief, focus distance, depth of field
  hill: vec4f,                    // cap, dome height, dome width, shoulder smoothing
  tune: vec4f,                    // exposure, shade in hollows, far grain size, bounce light
  ring: vec4f,                    // x, y, radius, strength
  wipe: vec4f,                    // where the held sheet ends (0..1 of the width; 0 none), bobs drawn, frame number, -
  bob: array<vec4f, 8>,           // x, height, z, presence
  kind: array<vec4f, 8>,          // -, -, -, metal: 0 steel 1 brass, 2 more on the held sheet
  sheet: array<Layer, 2>,
  eyes: vec4f,                    // widest blur in pixels; brightness kept level through the blur (0 or 1); hills painted into the bed (0 or 1); -
  // While the view moves (fall.js): up to three sheets of sand, coarse to fine, and a fourth, the exact one, taking over at the end.
  lat: array<vec4f, 4>,           // a place p on the bed is at p * z + xy on the sheet; w: how far it is let in
  latk: array<vec4f, 4>,          // layer of the bed; how many octaves larger than usual its grains are; its own number; how far its reach is let in
  lats: vec4f,                    // how many (0: at rest); the one nearest its natural size; layers of the two sheets at rest
  late: array<vec4f, 4>,          // how each sheet reads as deep as the others: times x, plus y
  rest: vec4f,                    // from this view to the sheet at rest: as lat, w 1 if it is this view
};
@group(0) @binding(0) var<uniform> u: U;
${HASH}`;
// How light becomes what is shown: the tone curve, and exposure falling off towards the edges.
export const TONE = CURVE + /* wgsl */`
fn lightAt(q: vec2f) -> f32 { return u.tune.x * edges(q); }
`;
// A grain's record: ending (4 bits: 0 unknown, 1-12 pigment slot + 1, 13 no magnet, 14 still moving), swing length as a log (16), time (12).
export const RECORD = /* wgsl */`
fn pack(end: u32, e: f32, t: f32) -> u32 { return end | (u32(clamp((e + 2.) * 6553.5, 0., 65535.)) << 4u) | (u32(clamp(t / 60., 0., 1.) * 4095. + .5) << 20u); }
fn endOf(w: u32) -> u32 { return w & 15u; }
fn lengthOf(w: u32) -> f32 { return f32((w >> 4u) & 65535u) / 6553.5 - 2.; }
fn timeOf(w: u32) -> f32 { return f32(w >> 20u) / 4095. * 60.; }
`;
