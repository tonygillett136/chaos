// Shared harness: checked shader compile, explicit layouts, timestamp + wall timing.
// Explicit layouts because layout:'auto' prunes unused bindings and once produced a "benchmark" that did nothing.
export async function init() {
  const adapter = await navigator.gpu.requestAdapter({ powerPreference:'high-performance' });
  const want = ['timestamp-query','shader-f16','subgroups','atomic-vec2u-min-max'].filter(f => adapter.features.has(f));
  const L = adapter.limits;
  const device = await adapter.requestDevice({ requiredFeatures: want, requiredLimits: {
    maxStorageBufferBindingSize: Math.min(L.maxStorageBufferBindingSize, 1<<30), maxBufferSize: Math.min(L.maxBufferSize, 1<<30) } });
  const errors = []; device.addEventListener('uncapturederror', e => errors.push(e.error.message));
  device.lost.then(i => errors.push('LOST ' + i.message));
  return { adapter, device, errors, has: f => device.features.has(f) };
}
export async function pipeline(g, code, types, entry = 'main') {
  const { device } = g; const module = device.createShaderModule({ code });
  const bad = (await module.getCompilationInfo()).messages.filter(m => m.type === 'error');
  if (bad.length) throw new Error('WGSL: ' + bad.map(m => `${m.lineNum}: ${m.message}`).join(' | '));
  const bgl = device.createBindGroupLayout({ entries: types.map((t, i) => ({ binding:i, visibility:GPUShaderStage.COMPUTE, buffer:{ type:t } })) });
  const p = await device.createComputePipelineAsync({ layout: device.createPipelineLayout({ bindGroupLayouts:[bgl] }), compute:{ module, entryPoint:entry } });
  return { p, group: bufs => device.createBindGroup({ layout:bgl, entries: bufs.map((b, i) => ({ binding:i, resource:{ buffer:b } })) }) };
}
const U = () => GPUBufferUsage;
export const storage = (g, size) => g.device.createBuffer({ size, usage: U().STORAGE | U().COPY_SRC | U().COPY_DST });
export function upload(g, data, usage) { const b = g.device.createBuffer({ size: Math.max(16, data.byteLength), usage: usage ?? (U().STORAGE | U().COPY_SRC | U().COPY_DST) });
  g.device.queue.writeBuffer(b, 0, data); return b; }
export const uniform = (g, data) => upload(g, data, U().UNIFORM | U().COPY_DST);
export async function read(g, buf, T = Uint32Array) {
  const r = g.device.createBuffer({ size: buf.size, usage: U().MAP_READ | U().COPY_DST });
  const e = g.device.createCommandEncoder(); e.copyBufferToBuffer(buf, 0, r, 0, buf.size); g.device.queue.submit([e.finish()]);
  await r.mapAsync(GPUMapMode.READ); const out = new T(r.getMappedRange().slice(0)); r.destroy(); return out;
}
// Runs jobs = [{pipe, bg, x, y}] one compute pass per submit; returns GPU ms (sum of pass durations) and wall ms.
export async function run(g, jobs) {
  const { device } = g, ts = g.has('timestamp-query'), n = jobs.length;
  const qs = ts && device.createQuerySet({ type:'timestamp', count: 2*n }), qb = ts && device.createBuffer({ size:16*n, usage: U().QUERY_RESOLVE | U().COPY_SRC });
  await device.queue.onSubmittedWorkDone(); const t0 = performance.now();
  jobs.forEach((j, i) => { const e = device.createCommandEncoder();
    const c = e.beginComputePass(ts ? { timestampWrites:{ querySet:qs, beginningOfPassWriteIndex:2*i, endOfPassWriteIndex:2*i+1 } } : {});
    c.setPipeline(j.pipe.p); c.setBindGroup(0, j.bg); c.dispatchWorkgroups(j.x, j.y ?? 1); c.end();
    if (ts && i === n-1) e.resolveQuerySet(qs, 0, 2*n, qb, 0); device.queue.submit([e.finish()]); });
  await device.queue.onSubmittedWorkDone(); const wall = performance.now() - t0; let gpu = null;
  if (ts) { const q = await read(g, qb, BigUint64Array); gpu = 0; for (let i = 0; i < n; i++) gpu += Number(q[2*i+1]-q[2*i]) / 1e6; }
  return { gpu, wall };
}
export const med = a => { const s = [...a].sort((x,y)=>x-y); return s[s.length>>1]; };
