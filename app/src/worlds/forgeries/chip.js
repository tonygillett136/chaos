// The water model of model/water.js on the graphics chip. Same rules, same order, same numbered drops; tests/forgeries/chip.mjs compares the two.
// Passes for one step: rain (drops add to whole-number counters, so their order cannot matter), fall (counters into the water), flux, cell.
// cell = d (sand gained or lost), h (water), s (sand in the water), w (water dried here so far, for the books).
import { waterRules, dropAt, digging, drying } from './model/water32.js';
const TICKS = 2 ** 34, BATCH = 64, SLOT = 256, POURS = 8;                   // counters: 2^-34 of a cell a tick, so a cell can take .25 in a step
const CODE = n => /* wgsl */`
struct P { g: f32, fric: f32, cap: f32, rate: f32, rest: f32, slip: f32, restD: f32, slipD: f32, creep: f32, out: f32, th: f32, tn: f32, dig: f32, n: f32, wide: i32, seed: u32, skip: i32, parts: u32, pad0: u32, pad1: u32 };
struct T { first: u32, count: u32, dry: f32, ticks: f32, at: vec2f, parts0: u32, parts: u32, more: u32, pad0: u32, digs: f32, pad2: u32 };
@group(0) @binding(0) var<uniform> p: P; @group(0) @binding(1) var<storage, read> b0: array<f32>; @group(0) @binding(2) var<storage, read_write> A: array<vec4f>; @group(0) @binding(3) var<storage, read_write> B: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> F: array<vec2f>; @group(0) @binding(5) var<storage, read_write> G: array<vec2f>; @group(0) @binding(6) var<storage, read_write> R: array<atomic<u32>>; @group(0) @binding(7) var<storage, read> stamp: array<vec4f>;
@group(1) @binding(0) var<uniform> t: T;
const N = ${n}; const L = ${n - 1};
fn hash2(a: u32, b: u32) -> vec2u { var x = a * 1664525u + 1013904223u; var y = b * 1013904223u + 1664525u; x += y * 1664525u; y += x * 1664525u; x ^= x >> 16u; y ^= y >> 16u; x += y * 1664525u; y += x * 1664525u; x ^= x >> 16u; y ^= y >> 16u; return vec2u(x, y); }
// floor(share * m) from the whole hash, without rounding: the high half of a 32 by 32 bit product
fn part(x: u32, m: u32) -> i32 { let lo = (x & 65535u) * m; return i32(((x >> 16u) * m + (lo >> 16u)) >> 16u); }
@compute @workgroup_size(16) fn rain(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= t.count) { return; } let k = t.first + g.x; if (i32(k) == p.skip) { return; } var c: vec2i;
  if (t.at.x >= 0.) { c = 1 + min(vec2i(N - 3), vec2i(floor(t.at * f32(N - 2)))); } else { let q = hash2(k, p.seed); c = 1 + vec2i(min(N - 3, part(q.x, u32(N - 2))), min(N - 3, part(q.y, u32(N - 2)))); }
  for (var i = t.parts0; i < t.parts0 + t.parts; i++) { let q = stamp[i]; let at = clamp(c + vec2i(q.xy), vec2i(1), vec2i(L - 1)); atomicAdd(&R[at.y * N + at.x], u32(q.z * t.ticks + .5)); }
}
@compute @workgroup_size(8, 8) fn fall(@builtin(global_invocation_id) g: vec3u) { let i = g.y * ${n}u + g.x; let r = atomicLoad(&R[i]); if (r > 0u) { A[i].y += f32(r) * ${1 / TICKS}; atomicStore(&R[i], 0u); } }
fn ring(c: vec2i) -> bool { return c.x == 0 || c.y == 0 || c.x == L || c.y == L; }
fn flux(q0: f32, i: i32, j: i32, ri: bool, rj: bool) -> f32 {
  if (ri && rj) { return 0.; } let a = A[i]; let c = A[j]; if (a.y < 1e-6 && c.y < 1e-6) { return 0.; }
  let bi = b0[i] + a.x; let bj = b0[j] + c.x; var dn = ((b0[i] - b0[j]) + (a.x - c.x)) + (a.y - c.y); var hf = max(bi + a.y, bj + c.y) - max(bi, bj);
  if (rj) { dn = p.out; hf = a.y; } else if (ri) { dn = -p.out; hf = c.y; }
  if (hf < 1e-6) { return 0.; } let q = (q0 + p.g * hf * dn) / (1. + p.fric * abs(q0) / (hf * hf)); let lim = .24 * select(c.y, a.y, q > 0.); let r = clamp(q, -lim, lim);
  if ((ri && r > 0.) || (rj && r < 0.)) { return 0.; } return r;
}
@compute @workgroup_size(8, 8) fn flow(@builtin(global_invocation_id) g: vec3u) {
  let c = vec2i(g.xy); let i = c.y * N + c.x; let e = ring(c); let f = F[i]; var r = vec2f(0.);
  if (c.x < L) { var q = f.x; if (c.x > 0 && c.x < L - 1) { q = p.th * f.x + p.tn * (F[i - 1].x + F[i + 1].x); } r.x = flux(q, i, i + 1, e, ring(c + vec2i(1, 0))); }
  if (c.y < L) { var q = f.y; if (c.y > 0 && c.y < L - 1) { q = p.th * f.y + p.tn * (F[i - N].y + F[i + N].y); } r.y = flux(q, i, i + N, e, ring(c + vec2i(0, 1))); }
  G[i] = r;
}
fn load(q: f32, i: i32, j: i32) -> f32 { if (q == 0.) { return 0.; } let a = A[select(j, i, q > 0.)]; return q * (a.z / max(a.y, 1e-9)); }
fn slide(i: i32, j: i32) -> f32 { let a = A[i]; let c = A[j]; let e = (b0[i] - b0[j]) + (a.x - c.x); let k = abs(e); var m = 0.; if (k > p.rest) { m = p.slip * select(k - p.rest, p.rest - k, e < 0.); } return m + p.creep * min(a.y + c.y, .02) * e; }
fn across(i: i32, j: i32) -> f32 { let e = (b0[i] - b0[j]) + (A[i].x - A[j].x); let k = abs(e); if (k > p.restD) { return p.slipD * select(k - p.restD, p.restD - k, e < 0.); } return 0.; }
fn eta(i: i32) -> f32 { return (b0[i] + A[i].x) + A[i].y; }
@compute @workgroup_size(8, 8) fn cell(@builtin(global_invocation_id) g: vec3u) {
  let c = vec2i(g.xy); let i = c.y * N + c.x; let a = A[i]; var ql = 0.; var qr = 0.; var qu = 0.; var qd = 0.; var s = 0.;
  if (c.x > 0) { ql = G[i - 1].x; s += load(ql, i - 1, i); } if (c.x < L) { qr = G[i].x; s -= load(qr, i, i + 1); } if (c.y > 0) { qu = G[i - N].y; s += load(qu, i - N, i); } if (c.y < L) { qd = G[i].y; s -= load(qd, i, i + N); }
  var h = a.y + ((ql - qr) + (qu - qd)); s = a.z + s; var d = a.x; var w = a.w;
  if (!ring(c)) {
    var dd = 0.; let l = c.x > 1; let r = c.x < L - 1; let up = c.y > 1; let dn = c.y < L - 1;
    if (l) { dd += slide(i - 1, i); } if (r) { dd -= slide(i, i + 1); } if (up) { dd += slide(i - N, i); } if (dn) { dd -= slide(i, i + N); }
    if (dn && l) { dd -= across(i, i + N - 1); } if (dn && r) { dd -= across(i, i + N + 1); } if (up && l) { dd += across(i - N - 1, i); } if (up && r) { dd += across(i - N + 1, i); }
    let qx = (ql + qr) * .5; let qy = (qu + qd) * .5; let Q = sqrt(qx * qx + qy * qy); var cp = 0.;
    if (Q > 1e-9) {
      let x1 = max(c.x - p.wide, 1); let x2 = min(c.x + p.wide, L - 1); let y1 = max(c.y - p.wide, 1); let y2 = min(c.y + p.wide, L - 1);
      let gx = (eta(c.y * N + x1) - eta(c.y * N + x2)) * p.n / f32(x2 - x1); let gy = (eta(y1 * N + c.x) - eta(y2 * N + c.x)) * p.n / f32(y2 - y1); let S = min((qx * gx + qy * gy) / Q, 1.2);
      if (S > 0.) { cp = p.cap * (sqrt(Q) * Q * S) / max(Q / max(a.y, 1e-5), .004); }
    }
    var x = (cp - s) * p.rate;
    if (x > 0.) { let o = b0[i] + a.x; let lo = min(min(b0[i - 1] + A[i - 1].x, b0[i + 1] + A[i + 1].x), min(b0[i - N] + A[i - N].x, b0[i + N] + A[i + N].x)); x = min(x, max(o - lo, 0.) * .2 + p.dig); }
    d = (a.x + dd) - x; s += x; if (t.dry > 0. && h > 0.) { let e = min(t.dry, h * .5); h -= e; w += e; }
    if (h < 1e-6) { d += s; s = 0.; }
  }
  if (t.more > 0u) { let r = atomicLoad(&R[i]); if (r > 0u) { h += f32(r) * ${1 / TICKS}; atomicStore(&R[i], 0u); } } // the next step's rain, if it follows at once
  B[i] = vec4f(d, h, s, w);
}`;
// After the rain: digging in water32.js. A pipeline of its own, so that the rain's is not compiled anew and its last bits stay.
const after = code => { const q = code.replace('if (x > 0.) { let o = b0[i] + a.x;', 'x *= t.digs; if (x > 0.) { let o = b0[i] + a.x;').replace('h -= e; w += e;', 's -= s * (e / h) * (1. - t.digs); h -= e; w += e;'); if (!q.includes('x *= t.digs') || !q.includes('(1. - t.digs)')) throw Error('the rule after the rain is missing'); return q; };
const round = R => { const c = [], k = Math.floor(R); let t = 0; for (let j = -k; j <= k; j++) for (let i = -k; i <= k; i++) { const q = 1 - (i * i + j * j) / (R * R); if (q > 0) { c.push([i, j, q, 0]); t += q; } } for (const q of c) q[2] /= t; return c; };

/** The layouts, and one function for each pipeline: createChip and the page's own preparing use the same. */
export function chipWorks(kit, n, breakIt) {
  const { device } = kit; let code = CODE(n); if (breakIt) { const was = code; code = code.replace(...breakIt); if (code === was) throw Error('nothing was broken'); }
  const l0 = kit.layout(['uniform', 'read', 'write', 'write', 'write', 'write', 'write', 'read'], 'compute'), l1 = kit.layout(['moving'], 'compute'), layout = device.createPipelineLayout({ bindGroupLayouts: [l0, l1] }); let module, late;
  return { l0, l1, build: ['rain', 'fall', 'flow', 'cell'].map(entryPoint => async () => device.createComputePipelineAsync({ label: entryPoint, layout, compute: { module: await (module ??= kit.shader('water', code)), entryPoint } })).concat(async () => device.createComputePipelineAsync({ label: 'cell after the rain', layout, compute: { module: await (late ??= kit.shader('water after the rain', after(code))), entryPoint: 'cell' } })) };
}
/** kit: toolkit() whose buffers belong to a scope. ground: n*n heights. Same meaning as createWater. */
export async function createChip(kit, ground, n, rules = waterRules(), { seed = 1, skip = -1, breakIt = '' } = {}) {
  const { device } = kit, BU = GPUBufferUsage, M = n * n, z = 1024 / n, steps = Math.max(1, Math.round(rules.steps / z)), per = rules.drops / steps, vol = rules.rain * M / rules.drops;
  const big = (bytes, use = 0) => kit.buffer(bytes, BU.STORAGE | BU.COPY_DST | BU.COPY_SRC | use);
  const P = kit.buffer(80, BU.UNIFORM | BU.COPY_DST), T = kit.buffer(SLOT * (BATCH + POURS), BU.UNIFORM | BU.COPY_DST), b0 = big(4 * M), cells = [big(16 * M), big(16 * M)], flows = [big(8 * M), big(8 * M)], R = big(4 * M);
  const drop = round(Math.min(n, Math.max(1.5, .004 * n, Math.sqrt(vol / .00785)))), finger = round(Math.max(1.5, .015 * n)), stamp = big(16 * (drop.length + finger.length));
  device.queue.writeBuffer(b0, 0, Float32Array.from(ground)); device.queue.writeBuffer(stamp, 0, new Float32Array([...drop, ...finger].flat()));
  const u = new DataView(new ArrayBuffer(80)); let rate = Math.min(.5, rules.rate * z);
  [rules.g, rules.fric * z, rules.cap, rate, rules.rest / n, rules.slip, rules.rest / n * Math.SQRT2, rules.slip / 2, Math.min(3, rules.creep / z), rules.out, rules.blend, (1 - rules.blend) / 2, 2e-7 * z, n].forEach((v, i) => u.setFloat32(4 * i, v, true));
  u.setInt32(56, Math.max(1, Math.round(rules.base / z)), true); u.setUint32(60, seed >>> 0, true); u.setInt32(64, skip, true); device.queue.writeBuffer(P, 0, u.buffer);
  const { l0, l1, build } = chipWorks(kit, n, breakIt), [rain, fall, flow, cell, settle] = await Promise.all(build.map(f => f()));
  const groups = [0, 1].map(k => kit.group(l0, [P, b0, cells[k], cells[1 - k], flows[k], flows[1 - k], R, stamp])), times = kit.group(l1, [{ buffer: T, size: 48 }]);
  const w = { n, seed, skip, vol, rules, steps, step: 0, next: 0, owed: 0, side: 0, pours: [], last: 0 /* the step at which rain last fell from a hand */, b0, get cells() { return cells[w.side]; }, get flows() { return flows[w.side]; } };
  const G8 = Math.ceil(n / 8), Q = [], over = [];
  /** Rain from a finger, before the next step: a volume v (of a map one wide and one deep) over a round patch. The same as pour in water32.js. */
  w.pour = (x, y, v) => { w.pours.push([x, y, v]); };
  /** Everything as it was before the first drop, with another storm. */
  w.reset = (storm = w.seed, leave = w.skip) => { const e = device.createCommandEncoder(); for (const b of [...cells, ...flows, R]) e.clearBuffer(b); device.queue.submit([e.finish()]); w.seed = storm; w.skip = leave; device.queue.writeBuffer(P, 60, new Uint32Array([storm >>> 0])); device.queue.writeBuffer(P, 64, new Int32Array([leave])); w.step = w.next = w.owed = w.last = 0; w.pours = []; };
  /** Takes over another one's moment, and goes on from there with its storm. Both have the same land and rules. */
  w.adopt = o => { const e = device.createCommandEncoder(); e.clearBuffer(R); e.copyBufferToBuffer(o.cells, 0, cells[w.side], 0, 16 * M); e.copyBufferToBuffer(o.flows, 0, flows[w.side], 0, 8 * M); device.queue.submit([e.finish()]); w.seed = o.seed; w.skip = o.skip; device.queue.writeBuffer(P, 60, new Uint32Array([o.seed >>> 0])); device.queue.writeBuffer(P, 64, new Int32Array([o.skip])); w.step = o.step; w.last = o.last; w.next = o.next; w.owed = o.owed; w.pours = []; };
  /** Another land under it all. Reset afterwards. */
  w.ground = g => device.queue.writeBuffer(b0, 0, Float32Array.from(g));
  /** Everything needed to go on from here: how many steps, then cells and flows as they lie. The drops fallen follow from the steps. */
  w.save = async () => { const at = w.step, last = w.last, r = device.createBuffer({ size: 24 * M, usage: BU.MAP_READ | BU.COPY_DST }), e = device.createCommandEncoder(); e.copyBufferToBuffer(cells[w.side], 0, r, 0, 16 * M); e.copyBufferToBuffer(flows[w.side], 0, r, 16 * M, 8 * M); device.queue.submit([e.finish()]); try { await r.mapAsync(1); const o = new Float32Array(3 + 6 * M); o[0] = n; o[1] = at; o[2] = last; o.set(new Float32Array(r.getMappedRange()), 3); return o; } finally { r.destroy(); } };
  w.load = o => { if (o.length !== 3 + 6 * M || o[0] !== n) throw Error('this saved land does not fit'); w.reset(); device.queue.writeBuffer(cells[w.side], 0, o, 3, 4 * M); device.queue.writeBuffer(flows[w.side], 0, o, 3 + 4 * M, 2 * M); w.step = o[1]; w.last = o[2]; for (let i = 0; i < Math.min(steps, w.step); i++) { w.owed += per; while (w.next <= w.owed - .999 && w.next < rules.drops) w.next++; } };
  /** Adds up to 64 steps to a command encoder. Nothing is waited for. */
  w.go = (enc, count = 1, timestampWrites) => {
    if (count > BATCH) throw Error('at most ' + BATCH + ' steps at once'); const t = new DataView(new ArrayBuffer(SLOT * BATCH)); const plan = [];
    for (let i = 0; i < count; i++) {
      const o = SLOT * i, first = w.next; if (!i && w.pours.length) w.last = w.step; let c = 0;
      if (w.step + i < steps) { w.owed += per; while (w.next <= w.owed - .999 && w.next < rules.drops) { w.next++; c++; } }
      t.setUint32(o, first, true); t.setUint32(o + 4, c, true); t.setFloat32(o + 8, (w.step + i < steps ? rules.dry : drying(w.step + i - steps, z, rules)) * z, true); t.setFloat32(o + 12, vol * TICKS, true); t.setFloat32(o + 16, -1, true); t.setUint32(o + 24, 0, true); t.setUint32(o + 28, drop.length, true); t.setFloat32(o + 40, digging(w.step + i - Math.max(steps, w.last), z), true); plan.push(c); if (i && c) t.setUint32(o - SLOT + 32, 1, true);
    }
    const wet = w.pours.splice(0, POURS); if (wet.length) { const p = new DataView(new ArrayBuffer(SLOT * wet.length)); wet.forEach(([x, y, v], i) => { const o = SLOT * i; p.setUint32(o, 0x7fffffff, true); p.setUint32(o + 4, 1, true); p.setFloat32(o + 12, v * M * TICKS, true); p.setFloat32(o + 16, x, true); p.setFloat32(o + 20, y, true); p.setUint32(o + 24, drop.length, true); p.setUint32(o + 28, finger.length, true); }); device.queue.writeBuffer(T, SLOT * BATCH, p.buffer); }
    device.queue.writeBuffer(T, 0, t.buffer, 0, SLOT * count);
    const q = enc.beginComputePass({ timestampWrites });
    for (let i = 0; i < count; i++) {
      q.setBindGroup(0, groups[w.side]); q.setBindGroup(1, times, [SLOT * i]);
      if (!i && (plan[i] || wet.length)) { q.setPipeline(rain); if (plan[i]) q.dispatchWorkgroups(Math.ceil(plan[i] / 16)); wet.forEach((_, j) => { q.setBindGroup(1, times, [SLOT * (BATCH + j)]); q.dispatchWorkgroups(1); }); q.setBindGroup(1, times, [0]); q.setPipeline(fall); q.dispatchWorkgroups(G8, G8); }
      q.setPipeline(flow); q.dispatchWorkgroups(G8, G8); if (plan[i + 1]) { q.setBindGroup(1, times, [SLOT * (i + 1)]); q.setPipeline(rain); q.dispatchWorkgroups(Math.ceil(plan[i + 1] / 16)); q.setBindGroup(1, times, [SLOT * i]); } q.setPipeline(w.step + i < steps ? cell : settle); q.dispatchWorkgroups(G8, G8); w.side ^= 1;
    }
    q.end(); w.step += count; return w;
  };
  /** The cells just as they lie, four numbers each (sand, water, load, dried): for the worker. */
  w.lift = async () => { const r = device.createBuffer({ size: 16 * M, usage: BU.MAP_READ | BU.COPY_DST }), e = device.createCommandEncoder(); e.copyBufferToBuffer(cells[w.side], 0, r, 0, 16 * M); device.queue.submit([e.finish()]); try { await r.mapAsync(1); return new Float32Array(r.getMappedRange().slice(0)); } finally { r.destroy(); } };
  w.read = async () => { const r = device.createBuffer({ size: 24 * M, usage: BU.MAP_READ | BU.COPY_DST }), e = device.createCommandEncoder(); e.copyBufferToBuffer(cells[w.side], 0, r, 0, 16 * M); e.copyBufferToBuffer(flows[w.side], 0, r, 16 * M, 8 * M); device.queue.submit([e.finish()]); await r.mapAsync(1); const a = new Float32Array(r.getMappedRange().slice(0)); r.destroy();
    const o = { d: new Float32Array(M), h: new Float32Array(M), s: new Float32Array(M), dried: new Float32Array(M), X: new Float32Array(M), Y: new Float32Array(M) }; for (let i = 0; i < M; i++) { o.d[i] = a[4 * i]; o.h[i] = a[4 * i + 1]; o.s[i] = a[4 * i + 2]; o.dried[i] = a[4 * i + 3]; o.X[i] = a[4 * M + 2 * i]; o.Y[i] = a[4 * M + 2 * i + 1]; } return o; };
  /** For showing a finished moment without running up to it. */
  w.put = o => { const a = new Float32Array(4 * M); for (let i = 0; i < M; i++) { a[4 * i] = o.d[i]; a[4 * i + 1] = o.h[i]; a[4 * i + 2] = o.s[i]; } device.queue.writeBuffer(cells[w.side], 0, a); };
  return w;
}
export { dropAt };
