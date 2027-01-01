// A flight over a fine pattern flashes: stripes go by, light and dark, many times a second. So while the eye flies, each picture is the mean of what
// passed each place in the last .2 s, as a real camera would see it. In linear light, in real seconds: the same at 60 and at 120 pictures a second.
//
//   const blur = createBlur(kit, format);                 await blur.ready
//   blur.resize(w, h);                                    with the canvas
//   blur.moved(back, seconds);                            once for every picture, before it is drawn; seconds: any steady clock, pictures may come unevenly
//   draw your last pass into  blur.resting ? the canvas : blur.view     as you would write it on the canvas, tone curve and all
//   if (!blur.resting) blur.draw(encoder, canvasView);
//
// back: nine numbers, a 3 x 3 matrix row by row, or null if the eye stands. It takes a pixel of this picture (x, y, 1; from the top left) to where the same
// place was in the picture before: (X / Z, Y / Z). Only the step from one picture to the next, so it keeps its precision however deep the flight. zoomBack() makes one for a flat picture.
// kind: 'path' (usual) follows the eye and keeps no earlier picture. 'mean' mixes the pictures themselves, for what moves by itself: weights fall off by e^(-age / (seconds / 2)),
// the same mean age; it keeps one picture of 8 bytes a pixel more, shows copies of fast things, and lets go within .3 s of the eye's stop. There moved(true, seconds) says that something moves.
// The weights of 'path': a plain mean over the last `seconds` (every moment counts the same), taken along the path of each place. What moves by itself, as flying grains do, is not followed.
// It eases by itself: a flight that begins or ends, or is stopped by Pause, has a path that grows or shrinks, and .2 s after the eye stops `resting` is true and nothing is drawn or paid.
// mask: {code, data}: WGSL `fn own(at: vec2f, a: f32) -> bool`, true where something stands that must stay sharp; a is the fourth number of the texture given to masks(view), own may read `extra` (three vec4f, set by extra()). Used only while masked is true.
import { FULLSCREEN, HASH } from './wgsl/common.js';

const KNOTS = 4, MOST = 16;      // the path is straight between so many places; and so many looks along it at most
const ONE = [1, 0, 0, 0, 1, 0, 0, 0, 1];
export const times = (a, b) => ONE.map((_, i) => { const r = 3 * Math.floor(i / 3), c = i % 3; return a[r] * b[c] + a[r + 1] * b[c + 3] + a[r + 2] * b[c + 6]; });
export const inverse = m => { const [a, b, c, d, e, f, g, h, i] = m, A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, D = a * A + b * B + c * C; return [A, c * h - b * i, b * f - c * e, B, a * i - c * g, c * d - a * f, C, b * g - a * h, a * e - b * d].map(v => v / D); };
export const through = (m, x, y) => { const z = m[6] * x + m[7] * y + m[8]; return [(m[0] * x + m[1] * y + m[2]) / z, (m[3] * x + m[4] * y + m[5]) / z]; };
/** For a flat picture: this picture shows `zoom` times less of the plane than the one before (above 1 going in), and the place now at pixel x, y was at pixel X, Y. */
export const zoomBack = (zoom, x, y, X = x, Y = y) => [1 / zoom, 0, X - x / zoom, 0, 1 / zoom, Y - y / zoom, 0, 0, 1];
const unit = m => m.map(v => v / m[8]), part = (m, k) => { const u = unit(m); return ONE.map((v, i) => v + (u[i] - v) * k); };

/** The way back, without the chip: a list of steps, and where a pixel was some time ago. */
export function createPath() {
  let steps = [];                // newest first: {t: when that picture came, back, dt: how long the step took}
  return {
    forget() { steps = []; },
    add(back, t, keep) { const last = steps[0]; steps.unshift({ t, back: back && back.every(Number.isFinite) ? back : null, dt: last ? Math.max(0, t - last.t) : 0 }); let old = 0, n = 0; while (n < steps.length && old < keep) old += steps[n++].dt; steps.length = Math.max(1, n); },
    /** The matrix from a pixel now to where its place was `ago` seconds before the newest picture. */
    at(ago) { let m = ONE, left = ago; for (const s of steps) { if (left <= 0) break; if (s.dt > 0 && s.back) m = times(left >= s.dt ? unit(s.back) : part(s.back, left / s.dt), m); left -= s.dt; } return unit(m); },
    get still() { return !steps.some(s => s.back); },
  };
}

const CODE = mask => HASH + FULLSCREEN + /* wgsl */`
struct B { size: vec2f, masked: f32, dither: f32, way: array<vec4f, ${3 * KNOTS}>, extra: array<vec4f, 3> };
@group(0) @binding(0) var<uniform> b: B;
@group(0) @binding(1) var was: texture_2d<f32>; @group(0) @binding(2) var s: sampler; @group(0) @binding(3) var depth: texture_2d<f32>;
${mask ?? 'fn own(at: vec2f, a: f32) -> bool { return false; }'}
fn mine(at: vec2f) -> bool { return b.masked > 0. && own(at, textureLoad(depth, vec2i(clamp(at, vec2f(0.), b.size - 1.)), 0).a); }
fn before(k: i32, p: vec3f) -> vec2f { let q = vec3f(dot(b.way[3 * k].xyz, p), dot(b.way[3 * k + 1].xyz, p), dot(b.way[3 * k + 2].xyz, p)); return q.xy / max(q.z, .05); }
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f {
  let here = textureSampleLevel(was, s, v.xy / b.size, 0.).rgb; var at = array<vec2f, ${KNOTS + 1}>(); at[0] = v.xy; var long = 0.;
  for (var k = 0; k < ${KNOTS}; k++) { at[k + 1] = before(k, vec3f(v.xy, 1.)); long += distance(at[k], at[k + 1]); }
  var c = here; let n = clamp(ceil(long / 5.), 1., ${MOST}.);
  if (long > .5 && !mine(v.xy)) {
    c = vec3f(0.); var w = 0.; let j = h2(vec2u(v.xy)).x;
    for (var i = 0.; i < n; i += 1.) { let t = (i + j) / n * ${KNOTS}.; let k = min(i32(t), ${KNOTS - 1}); let p = mix(at[k], at[k + 1], t - f32(k)); if (any(p < vec2f(0.)) || any(p > b.size) || mine(p)) { continue; } c += textureSampleLevel(was, s, p / b.size, 0.).rgb; w += 1.; }
    c = select(here, c / max(w, 1.), w > 0.); c = mix(here, c, smoothstep(.5, 2., long));
  }
  let g = select(1.055 * pow(c, vec3f(1. / 2.4)) - .055, 12.92 * c, c < vec3f(.0031308)); return vec4f(g + (h2(vec2u(v.xy)).y - .5) / 255., 1.);
}`;

const MIX = HASH + FULLSCREEN + /* wgsl */`
@group(0) @binding(0) var was: texture_2d<f32>;
@fragment fn fs(@builtin(position) v: vec4f) -> @location(0) vec4f { return vec4f(textureLoad(was, vec2i(v.xy), 0).rgb, 1.); }`;
const SHOW = MIX.replace('return vec4f(textureLoad(was, vec2i(v.xy), 0).rgb, 1.);', 'let c = textureLoad(was, vec2i(v.xy), 0).rgb; let g = select(1.055 * pow(c, vec3f(1. / 2.4)) - .055, 12.92 * c, c < vec3f(.0031308)); return vec4f(g + (h2(vec2u(v.xy)).y - .5) / 255., 1.);');
function createMean(kit, format, { seconds = .2 } = {}) {
  const USE = GPUTextureUsage, layout = kit.layout(['flat']), MIXED = { color: { operation: 'add', srcFactor: 'constant', dstFactor: 'one-minus-constant' }, alpha: { srcFactor: 'one', dstFactor: 'zero' } }; let pipes = null, texture = null, kept = null, groups = null, size = [0, 0], t = null, dt = 0, since = Infinity, fresh = true;
  const self = {
    view: null, seconds, masked: false, ready: Promise.all([kit.render('mix', MIX, [layout], [{ format: 'rgba16float', blend: MIXED }]), kit.render('show', SHOW, [layout], [format])]).then(p => { pipes = p; }), masks() {}, extra() {},
    get resting() { return !pipes || since >= .3; }, resize(w, h) { if (w === size[0] && h === size[1]) return; size = [w, h]; self.rest(); self.forget(); }, forget() { since = Infinity; fresh = true; },
    rest() { texture?.destroy(); kept?.destroy(); texture = kept = groups = null; self.view = null; },
    moved(back, now) { dt = t === null ? 0 : Math.max(0, now - t); t = now; if (since >= .3) fresh = true; since = back ? 0 : since + dt; if (!self.resting && !texture) { const B = USE.RENDER_ATTACHMENT | USE.TEXTURE_BINDING; texture = kit.texture(...size, format, B, { viewFormats: [format + '-srgb'] }); kept = kit.texture(...size, 'rgba16float', B); self.view = texture.createView(); groups = [kit.group(layout, [texture.createView({ format: format + '-srgb' })]), kit.group(layout, [kept.createView()])]; } },
    draw(e, target, stamps) {
      const tau = self.seconds / 2 * (1 - Math.min(1, since / .3)), a = fresh || tau < 1e-3 ? 1 : 1 - Math.exp(-dt / tau), pass = (view, pipe, group, loadOp, k) => { const p = e.beginRenderPass({ colorAttachments: [{ view, loadOp, storeOp: 'store' }], ...(stamps && k ? { timestampWrites: stamps } : {}) }); p.setPipeline(pipe); p.setBindGroup(0, group); p.setBlendConstant([a, a, a, 1]); p.draw(3); p.end(); };
      pass(kept.createView(), pipes[0], groups[0], 'load', false); pass(target, pipes[1], groups[1], 'clear', true); fresh = false;
    },
  };
  return self;
}

export function createBlur(kit, format, { mask = null, seconds = .2, kind = 'path' } = {}) {
  if (kind === 'mean') return createMean(kit, format, { seconds });
  const USE = GPUTextureUsage, layout = kit.layout(['uniform', 'flat', 'sampler', 'flat']), data = new Float32Array(4 + 12 * KNOTS + 12), uniform = kit.buffer(data.byteLength, GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST), smooth = kit.sampler({ magFilter: 'linear', minFilter: 'linear' });
  const path = createPath(), none = kit.texture(1, 1, 'rgba8unorm', USE.TEXTURE_BINDING).createView(); let pipe = null, texture = null, group = null, depth = none, size = [0, 0], resting = true;
  const regroup = () => { group = texture && kit.group(layout, [uniform, texture.createView({ format: format + '-srgb' }), smooth, depth]); };
  const make = () => { if (texture || !size[0]) return; texture = kit.texture(...size, format, USE.RENDER_ATTACHMENT | USE.TEXTURE_BINDING, { viewFormats: [format + '-srgb'] }); self.view = texture.createView(); regroup(); };
  const drop = () => { texture?.destroy(); texture = group = null; self.view = null; };
  const self = {
    view: null, seconds, masked: false, ready: kit.render('blur', CODE(mask), [layout], [format]).then(p => { pipe = p; }),
    /** True while the eye has stood for `seconds`: draw straight on the canvas then. */
    get resting() { return resting || !pipe; },
    resize(w, h) { if (w === size[0] && h === size[1]) return; size = [w, h]; path.forget(); resting = true; drop(); depth = none; },
    /** The texture whose fourth number the mask reads. */
    masks(view) { depth = view ?? none; regroup(); }, extra(list) { data.set(list, 4 + 12 * KNOTS); },
    /** Forget what came before: after a cut, a lost device, or a picture of something else. */
    forget() { path.forget(); resting = true; },
    moved(back, t) { path.add(back, t, self.seconds); resting = path.still; if (!resting) make(); },
    /** Give back the one texture (a picture's size, 4 bytes a pixel). It comes again with the next flight. */
    rest: drop,
    draw(e, target, stamps) {
      data.set([...size, self.masked && depth !== none ? 1 : 0, 0]); for (let k = 0; k < KNOTS; k++) { const m = path.at(self.seconds * (k + 1) / KNOTS); for (let r = 0; r < 3; r++) data.set(m.slice(3 * r, 3 * r + 3), 4 + 12 * k + 4 * r); } kit.device.queue.writeBuffer(uniform, 0, data);
      const p = e.beginRenderPass({ colorAttachments: [{ view: target, loadOp: 'clear', storeOp: 'store' }], ...(stamps ? { timestampWrites: stamps } : {}) }); p.setPipeline(pipe); p.setBindGroup(0, group); p.draw(3); p.end();
    },
  };
  return self;
}
