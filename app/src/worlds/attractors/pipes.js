// Every pipeline of the picture, as a list: createPicture builds them side by side, and world.prepare() gives them to the page to build beforehand. One list, so that both build the same.
import * as X from './shaders.js';
const LISTS = new WeakMap();
/** { L: the layouts, list: [[name, build]] }. build() resolves to the pipeline, or throws with the shader's name and line. */
export function pipes(device, format) {
  if (LISTS.has(device)) return LISTS.get(device);
  // written out in full, because 'auto' leaves out whatever a stage does not mention
  const C = GPUShaderStage.COMPUTE, F = GPUShaderStage.FRAGMENT, un = { buffer: { type: 'uniform' } }, rd = { buffer: { type: 'read-only-storage' } }, rw = { buffer: { type: 'storage' } }, tf = { texture: {} }, sm = { sampler: {} }, out = (viewDimension, format = 'rgba16float') => ({ storageTexture: { access: 'write-only', format, viewDimension } });
  const lay = (vis, ...e) => device.createBindGroupLayout({ entries: e.map((x, binding) => ({ binding, visibility: vis, ...x })) }), pl = l => device.createPipelineLayout({ bindGroupLayouts: [l] });
  const L = { move: lay(C, un, rw, rw, rw), drift: lay(C, un, rw, rw, out('2d')), settle: lay(C, un, tf, sm, out('2d'), out('2d')), draw: lay(C, un, rd, rw, rd), late: lay(C, un, rd, rw, rd, rd), cover: lay(C, un, rd, rw), count: lay(C, un, rd, rw, rw, rd), smooth: lay(C, un, rd, rw), sum: lay(C, un, rd, out('3d')), sx: lay(C, un, rd, out('2d')), sy: lay(C, un, tf, out('2d')), once: lay(C, un, out('2d')), chip: lay(C, un, out('2d', 'rgba8snorm')), bed: lay(F, un, tf, sm, tf, tf, tf), blur: lay(F, un, tf, tf, sm), light: lay(F, un, rd, rd, rd, { texture: { viewDimension: '3d' } }, tf, sm, tf, tf, tf, tf, tf, tf), sift: lay(F, un, tf), melt: lay(F, un, tf, tf, tf), end: lay(F, un, tf, tf, tf, sm) };
  const H16 = 'rgba16float', make = async (label, code) => { const m = device.createShaderModule({ label, code }), bad = (await m.getCompilationInfo()).messages.filter(e => e.type === 'error'); if (bad.length) throw Error(bad.map(e => `${label}:${e.lineNum} ${e.message}`).join('\n')); return m; };
  const comp = (l, n, code) => [n, async () => device.createComputePipelineAsync({ label: n, layout: pl(l), compute: { module: await make(n, code) } })];
  const draw = (l, n, code, ...f) => [n, async () => { const module = await make(n, code); return device.createRenderPipelineAsync({ label: n, layout: pl(l), vertex: { module }, fragment: { module, targets: f.map(format => ({ format })) } }); }];
  const list = [comp(L.move, 'move', X.MOVE), comp(L.drift, 'drift', X.DRIFTS), comp(L.settle, 'settle', X.SETTLE), comp(L.count, 'count', X.COUNT), comp(L.smooth, 's1', X.SMOOTH_X), comp(L.smooth, 's2', X.SMOOTH_Y), comp(L.sum, 'sum', X.SUM), comp(L.sx, 'sx', X.SOFT_X), comp(L.sy, 'sy', X.SOFT_Y), comp(L.once, 'ripples', X.RIPPLES), comp(L.chip, 'tiles', X.TILES), comp(L.draw, 'draw', X.DRAW), comp(L.draw, 'early', X.EARLY), comp(L.cover, 'cover', X.COVER), comp(L.late, 'late', X.LATE),
    draw(L.bed, 'bed', X.BED, H16, H16), draw(L.bed, 'half', X.BED_HALF, H16, H16), draw(L.blur, 'blur', X.BLUR, H16, H16), draw(L.light, 'light', X.SHADE, H16), draw(L.sift, 'sift', X.SIFT, H16, H16, H16), draw(L.melt, 'melt', X.MELT, H16, H16), draw(L.end, 'end', X.FINISH, format)];
  const made = { L, list }; LISTS.set(device, made); return made;
}
