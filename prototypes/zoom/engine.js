// Continuous Mandelbrot zoom: keyframes one octave apart, rendered ahead in bounded passes, reprojected in between.
import * as WG from './shaders.js';
export const LAYERS = 4;
async function mod(d, code) { const m = d.createShaderModule({ code }); const bad = (await m.getCompilationInfo()).messages.filter(x => x.type === 'error'); if (bad.length) throw new Error('WGSL ' + bad.map(b => b.lineNum + ': ' + b.message).join(' | ')); return m; }
export async function create({ W, H, q, stages, bits = 700, slots = 131072, budget = 6, format = 'rgba8unorm', salt = 0, deriv = 1 }) {
  const mark = { t0: performance.now() }; const wk = new Worker(new URL('./worker.js', import.meta.url), { type:'module' }); let id = 0; const wait = new Map();
  wk.onmessage = e => { wait.get(e.data.id)(e.data); wait.delete(e.data.id); }; wk.onerror = e => { throw new Error('worker ' + e.message); };
  const ask = m => new Promise(r => { m.id = ++id; wait.set(m.id, r); wk.postMessage(m); }); const refP = ask({ type:'init', stages, bits });
  const ad = await navigator.gpu.requestAdapter({ powerPreference:'high-performance' }); const lim = 1 << 29;
  const device = await ad.requestDevice({ requiredFeatures: ['timestamp-query'], requiredLimits: { maxStorageBufferBindingSize: lim, maxBufferSize: lim } }); mark.device = performance.now() - mark.t0;
  const errors = []; device.addEventListener('uncapturederror', e => errors.push(e.error.message)); device.lost.then(i => i.reason !== 'destroyed' && errors.push('LOST ' + i.message));
  const KW = Math.round(W * q), KH = Math.round(H * q), mips = 4, B = GPUBufferUsage, T = GPUTextureUsage;
  const buf = (size, usage) => device.createBuffer({ size, usage });
  const tag = salt ? `\n// ${salt}\nconst salt_=${salt}u;` : '';
  const [mi, mr, mm, mc] = await Promise.all([deriv ? WG.iterate : WG.iterate.replace('s.D=cm(z2+2.*s.d,s.D)+px;', ''), WG.resolve, WG.mip, WG.compose].map(c => mod(device, c + tag)));
  const C = GPUShaderStage.COMPUTE, F = GPUShaderStage.FRAGMENT, lay = e => device.createBindGroupLayout({ entries: e.map((x, i) => ({ binding: i, ...x })) });
  const li = lay(['storage', 'read-only-storage', 'read-only-storage', 'uniform', 'storage', 'storage'].map(type => ({ visibility: C, buffer: { type } })));
  const lr = lay([{ visibility: F, buffer: { type:'read-only-storage' } }, { visibility: F, buffer: { type:'uniform' } }]);
  const lm = lay([{ visibility: F, texture: {} }, { visibility: F, sampler: {} }]);
  const lc = lay([{ visibility: F, texture: { viewDimension:'2d-array' } }, { visibility: F, sampler: {} }, { visibility: F, buffer: { type:'uniform' } }]);
  const rp = (m, l, f) => device.createRenderPipelineAsync({ layout: device.createPipelineLayout({ bindGroupLayouts: [l] }), vertex: { module: m, entryPoint: 'vs' }, fragment: { module: m, entryPoint: 'fs', targets: [{ format: f }] } });
  const [pi, pr, pm, pc] = await Promise.all([device.createComputePipelineAsync({ layout: device.createPipelineLayout({ bindGroupLayouts: [li] }), compute: { module: mi, entryPoint: 'main' } }), rp(mr, lr, 'rgba16float'), rp(mm, lm, 'rgba16float'), rp(mc, lc, format)]); mark.pipelines = performance.now() - mark.t0;
  const ref = await refP; mark.reference = performance.now() - mark.t0; mark.refWorkerMs = ref.ms;
  const tex = device.createTexture({ size: [KW, KH, LAYERS], format: 'rgba16float', mipLevelCount: mips, usage: T.RENDER_ATTACHMENT | T.TEXTURE_BINDING | T.COPY_SRC });
  const view = (layer, m) => tex.createView({ dimension:'2d', baseArrayLayer: layer, arrayLayerCount: 1, baseMipLevel: m, mipLevelCount: 1 });
  const smp = device.createSampler({ magFilter:'linear', minFilter:'linear', mipmapFilter:'linear' });
  const out = buf(KW * KH * 8, B.STORAGE | B.COPY_SRC), Z = buf(ref.Z.byteLength, B.STORAGE | B.COPY_DST), Lb = buf(64 * 32, B.STORAGE | B.COPY_DST), Pu = buf(64, B.UNIFORM | B.COPY_DST), Sl = buf(slots * 32, B.STORAGE | B.COPY_DST), Ct = buf(16, B.STORAGE | B.COPY_DST | B.COPY_SRC), Ru = buf(16, B.UNIFORM | B.COPY_DST), Cu = buf(64, B.UNIFORM | B.COPY_DST);
  device.queue.writeBuffer(Z, 0, ref.Z); device.queue.writeBuffer(Ru, 0, new Uint32Array([KW, KH, 0, 0]));
  const bg = (l, rs) => device.createBindGroup({ layout: l, entries: rs.map((r, i) => ({ binding: i, resource: r })) }), b = x => ({ buffer: x });
  const gi = bg(li, [out, Z, Lb, Pu, Sl, Ct].map(b)), gr = bg(lr, [b(out), b(Ru)]), gc = bg(lc, [tex.createView({ dimension:'2d-array' }), smp, b(Cu)]);
  const gm = [...Array(LAYERS)].map((_, l) => [...Array(mips - 1)].map((_, m) => bg(lm, [view(l, m), smp])));
  const bytes = KW * KH * 8 + KW * KH * 8 * LAYERS * (1 + 1/4 + 1/16 + 1/64) + slots * 32;
  // --- telemetry: timestamps come back a few frames late, never waited for
  const RING = 6, qs = device.createQuerySet({ type:'timestamp', count: 8 * RING }), qb = buf(256 * RING, B.QUERY_RESOLVE | B.COPY_SRC), rbs = [...Array(RING)].map(() => ({ b: buf(256, B.MAP_READ | B.COPY_DST), busy: false }));
  const E = { device, errors, mark, ref, KW, KH, bytes, keys: new Map(), log: [], K: 16, budget, job: null, keyLog: [], naive: false };
  async function begin(k, span) { const j = E.job = { k, span, phase:'prepare', layer: k % LAYERS, t0: performance.now(), passes: 0, gpu: 0, worst: 0 };
    for (const [kk, v] of E.keys) if (v.layer === j.layer) E.keys.delete(kk);
    const r = await ask({ type:'key', span }); j.prep = performance.now() - j.t0; j.workerMs = r.ms; j.cap = r.max; j.probeSteps = r.probeSteps; j.rows = r.rows; j.r = r; j.phase = 'load'; }
  function load(j) { const r = j.r, U = 2 ** r.e, u = new Uint32Array(16), f = new Float32Array(u.buffer); u.set([KW, KH, r.max, ref.period, E.K, r.rows]); f[6] = 2 ** (-r.e / 2); f[7] = r.r0; f[8] = j.span; f[9] = j.span / KH / U; f[10] = j.span / U; f[11] = r.rows ? Math.sqrt(r.rLast) * 2 ** (r.e / 2) : 0; f[12] = j.span / KH; f[13] = r.e; f[14] = j.span > 1e-5 ? 1 : 0;
    j.u = u; device.queue.writeBuffer(Lb, 0, r.lad); device.queue.writeBuffer(Sl, 0, new Uint8Array(slots * 32)); device.queue.writeBuffer(Ct, 0, new Uint32Array(4)); j.phase = 'iterate'; j.band = 0; }
  // One bounded piece of background work. Returns what it did.
  E.work = (enc, ts, slot) => { const j = E.job; if (!j) return null; if (j.phase === 'load') load(j); if (j.phase === 'iterate') { j.u[4] = E.naive ? 8000 : E.K; device.queue.writeBuffer(Pu, 0, j.u); const p = enc.beginComputePass({ timestampWrites: ts }); p.setPipeline(pi); p.setBindGroup(0, gi); p.dispatchWorkgroups(slots / 64); p.end(); j.passes++; return 'iterate'; }
    if (j.phase === 'resolve') { const n = E.naive ? 1 : 4, y = Math.floor(KH * j.band / n), y1 = Math.floor(KH * (j.band + 1) / n); const p = enc.beginRenderPass({ timestampWrites: ts, colorAttachments: [{ view: view(j.layer, 0), loadOp: j.band ? 'load' : 'clear', storeOp:'store' }] }); p.setPipeline(pr); p.setBindGroup(0, gr); p.setScissorRect(0, y, KW, y1 - y); p.draw(3); p.end(); if (++j.band === n) j.phase = 'mips'; return 'resolve'; }
    if (j.phase === 'mips') { for (let m = 1; m < mips; m++) { const p = enc.beginRenderPass({ ...(m === 1 ? { timestampWrites: { querySet: ts.querySet, beginningOfPassWriteIndex: ts.beginningOfPassWriteIndex } } : m === mips - 1 ? { timestampWrites: { querySet: ts.querySet, endOfPassWriteIndex: ts.endOfPassWriteIndex } } : {}), colorAttachments: [{ view: view(j.layer, m), loadOp:'clear', storeOp:'store' }] }); p.setPipeline(pm); p.setBindGroup(0, gm[j.layer][m - 1]); p.draw(3); p.end(); }
      E.keys.set(j.k, { layer: j.layer, span: j.span, ready: performance.now() }); const { r, u, ...rec } = j; rec.total = performance.now() - j.t0; E.keyLog.push(rec); j.phase = 'done'; E.job = null; return 'mips'; } return null; };
  E.frame = (target, span, L, now, rec = {}) => { const slot = rbs.findIndex(x => !x.busy), enc = device.createCommandEncoder(); const base = Math.floor(L); let ks = [0, 1, 2].map(i => E.keys.get(base + i)); let covered = !!ks[0];
    if (!ks[0]) { for (let i = 1; i < 4 && !ks[0]; i++) ks[0] = E.keys.get(base - i); }
    const z = ks.map(k => k ? k.span / span : 1), w = ks.map((k, i) => k ? (i ? Math.min(1, (now - k.ready) / 200) : 1) : 0); const f = new Float32Array([...z, 0, ...w, 0, ...ks.map(k => k ? k.layer : 0), 0, W, H, KH, 0]); f[12] = W; device.queue.writeBuffer(Cu, 0, f);
    const q0 = Math.max(slot, 0) * 8, ts = i => ({ querySet: qs, beginningOfPassWriteIndex: q0 + i, endOfPassWriteIndex: q0 + i + 1 });
    const p = enc.beginRenderPass({ timestampWrites: ts(0), colorAttachments: [{ view: target, loadOp:'clear', storeOp:'store' }] }); p.setPipeline(pc); p.setBindGroup(0, gc); if (ks[0]) p.draw(3); p.end(); device.queue.submit([enc.finish()]); // picture first, background work second
    rec.covered = covered; rec.fine = !!ks[1];
    if (slot >= 0) { const e2 = device.createCommandEncoder(), j = E.job, did = E.work(e2, ts(2), slot); e2.copyBufferToBuffer(Ct, 0, rbs[slot].b, 64, 16); e2.resolveQuerySet(qs, q0, did ? 4 : 2, qb, slot * 256); e2.copyBufferToBuffer(qb, slot * 256, rbs[slot].b, 0, did ? 32 : 16); device.queue.submit([e2.finish()]); rec.did = did; rec.K = E.K;
      const R = rbs[slot]; R.busy = true; R.b.mapAsync(GPUMapMode.READ).then(() => { const t = new BigUint64Array(R.b.getMappedRange(0, 32).slice(0)), c = new Uint32Array(R.b.getMappedRange(64, 16).slice(0)); R.b.unmap(); R.busy = false; rec.compose = Number(t[1] - t[0]) / 1e6;
        if (did) { rec.work = Number(t[3] - t[2]) / 1e6; if (j) { j.gpu += rec.work; j.worst = Math.max(j.worst, rec.work); } }
        if (did === 'iterate') { if (rec.K === E.K && rec.work > .2 && !E.naive && c[0] < KW * KH) E.K = Math.max(4, Math.min(1024, Math.round(E.K * Math.max(.5, Math.min(1.3, E.budget / rec.work))))); if (j.phase === 'iterate') { j.done = c[1]; j.steps = c[2] * 16; j.capped = c[3]; if (c[1] >= KW * KH) j.phase = 'resolve'; } } }); }
    else rec.skipped = true; };
  E.begin = begin; E.ready = L => { let k = Math.floor(L); if (!E.keys.has(k)) return -1; while (E.keys.has(k + 1)) k++; return k; };
  E.readOut = async () => { const r = buf(out.size, B.MAP_READ | B.COPY_DST), e = device.createCommandEncoder(); e.copyBufferToBuffer(out, 0, r, 0, out.size); device.queue.submit([e.finish()]); await r.mapAsync(1); const a = r.getMappedRange().slice(0); r.destroy(); return a; };
  E.destroy = () => { wk.terminate(); device.destroy(); }; return E; }
