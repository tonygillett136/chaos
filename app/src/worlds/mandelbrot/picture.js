// The picture of this world: ground carved from each grain's distance to the set; one lamp; black glass where the set is.
// Sheets of sand, each half as wide as the last, are laid ahead of the fall. What is shown depends only on where the view is; each frame is then joined to the last.
import { toLinear, GRAIN as FINE, ACROSS as MANY } from './borrowed.js';
import { LAYERS, FULL, SMALL, shaders } from './wgsl.js';
const ROWS = 64, log2 = Math.log2, rad = Math.PI / 180;
export const PIG = { gold: [.86, .075, 86], vermilion: [.56, .155, 35], ultramarine: [.40, .088, 259], quiet: [.27, .045, 262], bare: [.57, .02, 60] };
export const LOOK = { lamp: 14, turn: 132, fall: .6, ambient: .5, exposure: .72, blur: 5, plateau: .23, bank: .19, beach: .075, wall: 3.4, ripple: .0085, ripples: .15, pigments: ['ultramarine', 'vermilion', 'gold'], cover: .9, glass: .75, climb: .10, grain: 3.3, share: .8, edge: [4.6, 6.6], shutter: .85, eye: [0, 2.6, -2.6], tgt: [0, 0, -.02], lens: 2.5 };
export const FINEST = -1.35, COARSEST = 2.45, SOON = -2.7;     // octaves of grain size, against the usual: a sheet must be ready by the first, may go after the second, is begun at the third
const half = (i, b) => { let f = 1, r = 0; for (i++; i > 0; i = Math.floor(i / b)) { f /= b; r += f * (i % b); } return r - .5; };
/** A place p on the bed of view v lies at turn(p) + shift on the bed of view o: [cos, sin, shift]. */
export const across = (v, o) => { const z = v.w / o.w, a = v.turn - o.turn, c = Math.cos(o.turn), n = Math.sin(o.turn), W_ = MANY * FINE, dx = (v.ox - o.ox) / o.w * W_, dy = (v.oy - o.oy) / o.w * W_; return [Math.cos(a) * z, Math.sin(a) * z, dx * c + dy * n, -dx * n + dy * c]; };
import { leaps, costs, BANDS } from './model/leaps.js';
/** Whatever works out or draws, as a list of functions, one pipeline each. */
export function pipelines(s, format, W) {
  const L = s.layout, F = 'rgba16float', st = 'store:' + F, c = 'compute';
  const lf = L(['uniform', 'read', 'write', 'read'], c), lseed = L(['read', 'store:r32uint'], c), lflood = L(['uint', 'store:r32uint'], c), lmap = L(['exact', st], c), lground = L(['read', 'uint', st, 'uniform'], c), lgrains = L(['read', 'store:rgba8unorm', 'uniform'], c), lcomp = L(['uniform', 'layers', st], c), ld = L(['uniform', 'sampler', 'flat', 'layers'], 'draw'), l2 = L(['uniform', 'sampler', 'flat', 'flat'], 'draw');
  return { lf, lseed, lflood, lmap, lground, lgrains, lcomp, ld, l2, build: [() => s.compute('field', W.FIELD, [lf]), () => s.compute('seed', W.SEED, [lseed]), () => s.compute('ground', W.GROUND, [lground]), () => s.compute('grains', W.GRAINS, [lgrains]), () => s.compute('smooth x', W.SMOOTH_X, [lmap]), () => s.compute('smooth y', W.SMOOTH_Y, [lmap]), () => s.compute('compose', W.COMPOSE, [lcomp]), () => s.compute('shrink', W.SHRINK, [lmap]), () => s.render('scene', W.SCENE, [ld], [F]), () => s.render('join', W.JOIN, [l2], [F, 'rg16float']), () => s.render('finish', W.FINISH, [l2], [format]), ...[16, 8, 4, 2, 1].map(k => () => s.compute('flood ' + k, W.FLOOD(k), [lflood]))] };
}
/** The same list for the page to build ahead of time. It makes nothing else. */
export const prepare = (gpu, small) => { const s = gpu.scope(), { build } = pipelines(s, gpu.format, shaders(small ? SMALL : FULL)); return build; };
/** small: for a phone, the smaller ground. */
export async function createPicture(gpu, canvas, small = false) {
  const ground_ = small ? SMALL : FULL, { N, GRAIN, M } = ground_, W = shaders(ground_);
  const s = gpu.scope(), { device, format, context } = gpu, B = GPUBufferUsage, T = GPUTextureUsage, S = T.STORAGE_BINDING | T.TEXTURE_BINDING, F = 'rgba16float', D = T.RENDER_ATTACHMENT | T.TEXTURE_BINDING;
  const field = s.buffer(N * N * 8, B.STORAGE | B.COPY_SRC), uni = s.buffer(1024, B.UNIFORM | B.COPY_DST), less = s.buffer(16, B.UNIFORM | B.COPY_DST), t1 = s.texture(N, N, 'r32uint', S), t2 = s.texture(N, N, 'r32uint', S), h1 = s.texture(N / 2, N / 2, F, S), h2 = s.texture(N / 2, N / 2, F, S), bed = s.texture(M, M, F, S, { mips: 6 }), ground = s.texture(N / 2, N / 2, F, S, { layers: LAYERS }), grains = s.texture(N / 2, N, 'rgba8unorm', S, { layers: LAYERS });
  const sampler = s.sampler({ magFilter: 'linear', minFilter: 'linear', mipmapFilter: 'linear' });
  const { lf, lseed, lflood, lmap, lground, lgrains, lcomp, ld, l2, build } = pipelines(s, format, W), [pf, pseed, pground, pgrains, px, py, pcomp, ps, scene, join, finish, ...pflood] = await Promise.all(build.map(f => f()));
  const v1 = t1.createView(), v2 = t2.createView(), g1 = h1.createView(), g2 = h2.createView(), one = (t, k) => t.createView({ dimension: '2d', baseArrayLayer: k, arrayLayerCount: 1 }), all = t => t.createView({ dimension: '2d-array' }), mip = k => bed.createView({ baseMipLevel: k, mipLevelCount: 1 }), bedAll = bed.createView(), groundAll = all(ground), grainsAll = all(grains);
  const gcomp = s.group(lcomp, [uni, groundAll, mip(0)]), gmips = [1, 2, 3, 4, 5].map(i => s.group(lmap, [mip(i - 1), mip(i)])), qs = gpu.timed && s.queries('timestamp', 8), qb = qs && s.buffer(64, B.QUERY_RESOLVE | B.COPY_SRC);
  let screens = null, sheets = [], job = null, orbitOf = null, zbuf = null, rules = null, ruled = null, tbuf = null, serial = 1, before = null, beat = 0, fresh = true;
  const drop = o => o?.destroy(), run = (e, pipe, group, n) => { const p = e.beginComputePass(); p.setPipeline(pipe); p.setBindGroup(0, group); p.dispatchWorkgroups(Math.ceil(n / 8), Math.ceil(n / 8)); p.end(); };

  /** Work out some rows of the grains of view v. */
  function rows(e, v, from, count, col = 0, parts = 1) {
    if (!v.pair && ruled !== v) { ruled = v; rules = leaps(orbitOf, Math.hypot(v.ox, v.oy) + v.w * .75); tbuf?.destroy(); tbuf = s.buffer(rules.T.length * 4, B.STORAGE | B.COPY_DST); device.queue.writeBuffer(tbuf, 0, Float32Array.from(rules.T)); } if (v.pair && !tbuf) tbuf = s.buffer(256, B.STORAGE | B.COPY_DST);
    const u = device.createBuffer({ size: 80, usage: B.UNIFORM | B.COPY_DST }), a = new ArrayBuffer(80); new Float32Array(a, 0, 8).set([...(v.pair?.at ?? [v.ox, v.oy]), v.pair ? v.pair.rim : v.w / (N * GRAIN), v.w / N, ...(v.pair ? [0, 1].map(i => v.pair.gone?.[i]?.[0] ?? 0) : [Math.cos(v.turn), Math.sin(v.turn)]), ...(v.pair ? [0, 1].map(i => v.pair.gone?.[i]?.[1] ?? 0) : [rules?.levels ?? 0, v.all || !rules?.levels || (v.heavy && !v.cap) ? 0 : v.cap ?? 4000])]); new Uint32Array(a, 32).set([v.steps, orbitOf?.n ?? 0, from, v.pair ? 1 : 0]); if (v.pair) new Float32Array(a, 48, 8).set([...v.pair.a, ...v.pair.b, v.pair.scale, v.pair.apart, v.pair.scale * GRAIN, v.pair.tall ? 1 : 0]); else new Float32Array(a, 48, 4).set(v.heart ? [Math.cos(v.heart[1]) / v.heart[0], -Math.sin(v.heart[1]) / v.heart[0], 1, col] : [0, 0, 0, col]); device.queue.writeBuffer(u, 0, a);
    const p = e.beginComputePass(); p.setPipeline(pf); p.setBindGroup(0, s.group(lf, [u, zbuf, field, tbuf])); p.dispatchWorkgroups(N / 8 / parts, count / 8); p.end(); return u;
  }
  /** The grains are worked out: make of them a sheet. */
  function settle(e, layer, base) {
    device.queue.writeBuffer(less, 0, new Float32Array([base, Math.floor(2 ** base / 4096) * 4096, 0, 0])); run(e, pseed, s.group(lseed, [field, v1]), N); let a = v1, b = v2; for (const p of pflood) { run(e, p, s.group(lflood, [a, b]), N); [a, b] = [b, a]; }
    run(e, pgrains, s.group(lgrains, [field, one(grains, layer), less]), N); run(e, pground, s.group(lground, [field, a, g1, less]), N / 2); run(e, px, s.group(lmap, [g1, g2]), N / 2); run(e, py, s.group(lmap, [g2, one(ground, layer)]), N / 2);
  }
  function size(w, h, share) { const rw = Math.max(1, Math.round(w * share)), rh = Math.max(1, Math.round(h * share)); for (const t of screens?.all ?? []) drop(t); const t = f => s.texture(w, h, f, D), raw = s.texture(rw, rh, F, D), a = t(F), b = t(F), v = t('rg16float'), [r, x, y, z] = [raw, a, b, v].map(q => q.createView()); screens = { w, h, share, x: rw / w, y: rh / h, all: [raw, a, b, v], raw: r, views: [x, y], speed: z, joins: [s.group(l2, [uni, sampler, r, y]), s.group(l2, [uni, sampler, r, x])], ends: [s.group(l2, [uni, sampler, x, z]), s.group(l2, [uni, sampler, y, z])], scene: s.group(ld, [uni, sampler, bedAll, grainsAll]) }; fresh = true; }
  const self = {
    field, scope: s, N, get sheets() { return sheets; }, get job() { return job; }, forget() { fresh = true; },
    use(orbit) { orbitOf = orbit; ruled = null; drop(zbuf); zbuf = s.buffer(8 * (orbit.n + 1), B.STORAGE | B.COPY_DST); device.queue.writeBuffer(zbuf, 0, Float32Array.from(orbit.Z.subarray(0, 2 * (orbit.n + 1)))); sheets = []; job = null; fresh = true; },
    /** Another orbit to count from; the sheets stay, for they lie where they lay. shift: the old orbit's c less the new one's. */
    turnTo(orbit, [x, y]) { const old = sheets, move = v => ({ ...v, ox: v.ox + x, oy: v.oy + y }), was = before; self.use(orbit); sheets = old.map(q => ({ ...q, view: move(q.view) })); if (was) before = { ...was, v: move(was.v) }; fresh = false; },
    /** Work out every grain of one view, for tests. */
    async lay(v) { for (let r = 0; r < N; r += ROWS) { const e = device.createCommandEncoder(), u = rows(e, v, r, ROWS); device.queue.submit([e.finish()]); await device.queue.onSubmittedWorkDone(); u.destroy(); } },
    /** Which sheets does this view want? path.sheet(k) gives the k-th, each half as wide as the last. most: rows that may be worked out now. Returns true if nothing is missing. */
    // fine: the view has come to rest. Then every sheet in it that was laid in haste, with dear grains taken for black, is laid again in full; the hasty one stays until that is done.
    tend(path, v, most = Infinity, up = false, budget = Infinity, fine = false) {
      const k0 = path.octave(v), lo = Math.min(Math.ceil(-COARSEST + k0), path.last - 1), need = Math.floor(-FINEST + k0), soon = Math.min(Math.floor(-SOON + k0), path.last), want = []; for (let k = lo; k <= Math.min(need, path.last); k++) want.push(k);
      sheets = sheets.filter(q => q.k >= lo - (up ? 1 : 0) && q.k <= (up ? need : soon)); let left = most, spent = 0;
      while (left > 0 && spent < budget) {
        if (job && (job.k < lo - (up ? 1 : 0) || job.k > soon)) job = null;
        if (!job) { let k = want.find(k => !sheets.some(q => q.k === k)); if (k === undefined) { if (up) { if (!sheets.some(q => q.k === lo - 1)) k = lo - 1; } else for (let j = need + 1; j <= soon; j++) if (!fine && !sheets.some(q => q.k === j)) { k = j; break; } } if (k !== undefined) job = { k, view: path.sheet(k), row: 0, col: 0 }; if (job && budget < Infinity) job.costs ??= costs(orbitOf, job.view, N); }
        if (!job && fine) { const k = want.find(k => sheets.some(q => q.k === k && !q.view.all)); if (k !== undefined) { sheets = sheets.filter(q => q.k <= need); job = { k, view: { ...path.sheet(k), all: true }, row: 0, col: 0 }; job.costs = costs(orbitOf, job.view, N); } }
        if (!job) break; const free = [...Array(LAYERS).keys()].find(i => !sheets.some(q => q.layer === i)); if (free === undefined) break;
        // so many rows as the time allows; where even eight are too dear, a half or a quarter of eight
        const row = job.costs ? Math.max(...[0, 1].map(i => job.costs[Math.min(BANDS - 1, Math.floor(job.row / N * BANDS) + i)])) : 0, able = row ? (budget - spent) / row : Infinity, parts = job.col ? (job.col === 2 && able >= 3 ? 2 : 4) : able < 3 ? 4 : able < 6 ? 2 : 1;
        const e = device.createCommandEncoder(), n = parts > 1 ? Math.min(8, N - job.row) : Math.min(ROWS, N - job.row, Math.max(8, Math.ceil(left / 8) * 8), Math.max(8, Math.floor(able / 8) * 8)); let u = null, last = false; if (n > 0) { u = rows(e, job.view, job.row, n, job.col * N / 4, parts); spent += row * n / parts; job.col = (job.col + 4 / parts) % 4; if (!job.col) { job.row += n; left -= n; } }
        if (job.row >= N && (n <= 0 || most > N)) { settle(e, free, job.view.base); sheets = sheets.filter(q => q.k !== job.k); sheets.push({ ...job, layer: free, serial: serial++ }); sheets.sort((a, b) => a.k - b.k); job = null; last = true; } device.queue.submit([e.finish()]); u && device.queue.onSubmittedWorkDone().then(() => u.destroy()); if (last && most < N) break;
      }
      return want.every(k => sheets.some(q => q.k === k));
    },
    /** How far, in halvings of the view, the fall may still go before it wants a finer sheet than there is. Under nought: what is seen is coarser than it should be. Endless once the path's last sheet is there: no finer one will ever come, and there is nothing to wait for. */
    ahead(path, v) { let k = -Infinity; for (const q of sheets) { if (k > -Infinity && q.k !== k + 1) break; k = q.k; } return k >= path.last ? Infinity : k + 1 + FINEST - path.octave(v); },
    /** Lay two Julia sets side by side, whole, in this frame. pair: {a, b: the two c's, scale: plane to a bed unit, apart: how far each lies from the middle, tall: one above the other}. */
    lay2(pair, steps, base) { if (!zbuf) zbuf = s.buffer(16, B.STORAGE | B.COPY_DST); const e = device.createCommandEncoder(), view = { ox: 0, oy: 0, w: 1, turn: 0, steps, pair, base }, u = rows(e, view, 0, N), layer = sheets.length === 1 && sheets[0].view.pair ? (sheets[0].layer + 1) % 2 : 0; settle(e, layer, base); device.queue.submit([e.finish()]); device.queue.onSubmittedWorkDone().then(() => u.destroy()); sheets = [{ k: 0, view, layer, serial: serial++ }]; job = null; },
    /** One frame. timed: gives a promise of the milliseconds each pass took. */
    draw(v, look = {}, timed = false) {
      const k = { ...LOOK, ...look }, w = canvas.width, h = canvas.height, far = Math.hypot(...k.eye.map((x, i) => x - k.tgt[i])), U = new Float32Array(256), aspect = Math.min(1, w / h / 1.25), lens = k.lens * aspect; if (screens?.w !== w || screens?.h !== h || screens.share !== k.share) size(w, h, k.share);
      const list = []; for (const q of sheets) { if (list.length && q.k !== list.at(-1).k + 1) break; list.push(q); }      // only sheets that follow one another without a gap
      const old = fresh || !before ? { v, eye: k.eye, tgt: k.tgt, lens } : before, still = old.v.w === v.w && old.v.ox === v.ox && old.v.oy === v.oy, pig = n => [...toLinear(PIG[n]), 0]; beat++;
      U.set([w, h, k.exposure, k.focus ?? far, ...k.eye, lens, ...k.tgt, k.blur * h / 1440, k.lamp * rad, k.turn * rad, k.fall, k.ambient, k.plateau, k.bank, k.beach, k.wall, ...(k.bands ?? v.bands), k.cover, list.length, k.glass, Math.min(64, k.trail?.length ?? 0), k.each ?? 30, k.sift ?? 0, k.shutter, screens.x, screens.y, k.grain * h / 1440, ...k.edge, w / h / lens * 1.1, 0,
        ...across(v, old.v), ...old.eye, old.lens, ...old.tgt, fresh ? 1 : k.join ?? (still ? .07 : .14), k.jog === false ? 0 : half(beat % 16, 2), k.jog === false ? 0 : half(beat % 16, 3), k.ripple, k.ripples, ...pig('bare').slice(0, 3), k.climb, ...k.pigments.flatMap(pig), ...pig('quiet')]);
      (k.balls ?? []).forEach((b, i) => U.set(b, 72 + 4 * i)); (k.trail ?? []).slice(0, 64).forEach((q, i) => U.set(q, 80 + 8 * LAYERS + 2 * i)); const at = 80; list.forEach((q, i) => U.set([...across(v, q.view), q.layer, -log2(v.w / q.view.w), q.view.base, q.k + 40], at + 8 * i)); device.queue.writeBuffer(uni, 0, U); fresh = false; before = { v, eye: k.eye, tgt: k.tgt, lens };
      const e = device.createCommandEncoder(), stamp = i => timed && qs ? { timestampWrites: { querySet: qs, beginningOfPassWriteIndex: i, endOfPassWriteIndex: i + 1 } } : {}, a = beat & 1;
      { const p = e.beginComputePass(stamp(0)); p.setPipeline(pcomp); p.setBindGroup(0, gcomp); p.dispatchWorkgroups(M / 8, M / 8); p.setPipeline(ps); gmips.forEach((g, i) => { p.setBindGroup(0, g); const n = Math.ceil((M >> i + 1) / 8); p.dispatchWorkgroups(n, n); }); p.end(); }
      const pass = (views, pipe, g, i) => { const p = e.beginRenderPass({ colorAttachments: views.map(view => ({ view, loadOp: 'clear', storeOp: 'store' })), ...stamp(i) }); p.setPipeline(pipe); p.setBindGroup(0, g); p.draw(3); p.end(); };
      if (k.skip !== 'scene') pass([screens.raw], scene, screens.scene, 2); pass([screens.views[a], screens.speed], join, screens.joins[a], 4); pass([context.getCurrentTexture().createView()], finish, screens.ends[a], 6);
      let rb = null; if (timed && qs) { rb = device.createBuffer({ size: 64, usage: B.MAP_READ | B.COPY_DST }); e.resolveQuerySet(qs, 0, 8, qb, 0); e.copyBufferToBuffer(qb, 0, rb, 0, 64); } device.queue.submit([e.finish()]);
      // Passes overlap on this kind of chip: each is charged from when the one before it was done.
      return rb && rb.mapAsync(GPUMapMode.READ).then(() => { const t = [...new BigUint64Array(rb.getMappedRange().slice(0))].map(x => Number(x) / 1e6); rb.destroy(); const ends = [t[1], t[3], t[5], t[7]], out = ends.map((x, i) => Math.max(0, x - (i ? Math.max(...ends.slice(0, i)) : t[0]))); return [...out, Math.max(...ends) - t[0]]; });
    },
    async read() { const rb = s.buffer(N * N * 8, B.MAP_READ | B.COPY_DST), e = device.createCommandEncoder(); e.copyBufferToBuffer(field, 0, rb, 0, N * N * 8); device.queue.submit([e.finish()]); await rb.mapAsync(GPUMapMode.READ); const q = new Float32Array(rb.getMappedRange()), a = new Float32Array(N * N * 4); for (let i = 0; i < N * N; i++) if (q[2 * i] < 0) a[4 * i + 3] = 1; else a.set([Math.log2(q[2 * i + 1]), q[2 * i], q[2 * i + 1], 0], 4 * i); rb.destroy(); return a; },
    dispose() { s.free(); },
  };
  return self;
}
