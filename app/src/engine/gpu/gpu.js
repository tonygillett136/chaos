// The graphics device, checked shaders, and explicit bindings (layout 'auto' silently drops what a shader does not use).
export class PictureError extends Error { constructor(reason, message) { super(message); this.reason = reason; } }

/** needs: {features, limits}, wishes: what the graphics chip has not got is left out. */
export async function openDevice({ features = [], limits = {} } = {}) {
  if (!navigator.gpu) throw isSecureContext
    ? new PictureError('missing', 'This needs a browser with WebGPU.')
    : new PictureError('insecure', 'This needs https: browsers only allow WebGPU on a secure page.');
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
  if (!adapter) throw new PictureError('no-adapter', 'This browser has WebGPU, but could not reach the graphics chip.');
  const timed = adapter.features.has('timestamp-query');
  const wanted = new Set([...(timed ? ['timestamp-query'] : []), ...features.filter(f => adapter.features.has(f))]), most = Object.fromEntries(Object.entries(limits).map(([k, v]) => [k, Math.min(v, adapter.limits[k] ?? 0)]).filter(q => q[1] > 0));
  const device = await adapter.requestDevice({ requiredFeatures: [...wanted], ...(Object.keys(most).length ? { requiredLimits: most } : {}) });
  return { device, timed };
}

const STAGE = { all: 7, compute: 4, draw: 3 };
/** One line per binding: 'uniform' 'moving' (uniform with a moving offset) 'read' 'write' (buffers) 'sampler' 'layers' (2d-array) 'flat' 'uint' (textures) 'exact' (unfilterable) or 'store:<format>'. */
function entry(kind, binding, stage) {
  const visibility = STAGE[stage];
  if (kind === 'uniform') return { binding, visibility, buffer: {} };
  if (kind === 'moving') return { binding, visibility, buffer: { hasDynamicOffset: true } };
  if (kind === 'read') return { binding, visibility, buffer: { type: 'read-only-storage' } };
  if (kind === 'write') return { binding, visibility: 4, buffer: { type: 'storage' } };
  if (kind === 'sampler') return { binding, visibility, sampler: {} };
  if (kind === 'layers') return { binding, visibility, texture: { viewDimension: '2d-array' } };
  if (kind === 'flat') return { binding, visibility, texture: {} };
  if (kind === 'exact') return { binding, visibility, texture: { sampleType: 'unfilterable-float' } };
  if (kind === 'uint') return { binding, visibility, texture: { sampleType: 'uint' } };
  if (kind.startsWith('store:')) return { binding, visibility: 4, storageTexture: { format: kind.slice(6) } };
  throw Error('unknown binding ' + kind);
}

/** Everything one owner makes on a device it shares with others, so that all of it can be given back at once. Buffers, textures and query sets are held; layouts, groups and pipelines need no freeing.
 *  open: false once freed (look at it after every await). give(thing): no longer held here; whoever takes it destroys it. free(): destroy all that is still held. */
export function createScope(device, errors = []) {
  const held = new Set(); let open = true;
  const hold = make => { if (!open) throw Error('This part of the picture has been put away.'); const t = make(), end = t.destroy; held.add(t); t.destroy = () => { held.delete(t); return end.call(t); }; return t; };
  const kit = {
    device, get open() { return open; }, get held() { return held.size; },
    give(t) { held.delete(t); return t; }, free() { open = false; for (const t of [...held]) t.destroy(); },
    async shader(label, code) {
      const module = device.createShaderModule({ label, code });
      const bad = (await module.getCompilationInfo()).messages.filter(m => m.type === 'error');
      if (bad.length) { const text = bad.map(m => `${label}:${m.lineNum} ${m.message}\n    ${code.split('\n')[m.lineNum - 1]?.slice(0, 200)}`).join('\n'); errors.push(text); throw Error(text); }
      return module;
    },
    layout: (kinds, stage = 'draw') => device.createBindGroupLayout({ entries: kinds.map((k, i) => entry(k, i, stage)) }),
    group: (layout, items) => device.createBindGroup({ layout, entries: items.map((resource, binding) => ({ binding, resource: resource instanceof GPUBuffer ? { buffer: resource } : resource })) }),
    texture: (width, height, format, usage, extra = {}) => hold(() => device.createTexture({ size: [width, height, extra.layers ?? 1], mipLevelCount: extra.mips ?? 1, format, usage })),
    buffer: (size, usage) => hold(() => device.createBuffer({ size, usage })),
    sampler: what => device.createSampler(what), queries: (type, count) => hold(() => device.createQuerySet({ type, count })),
    async compute(label, code, layouts, constants) {
      const module = await kit.shader(label, code);
      return device.createComputePipelineAsync({ label, layout: device.createPipelineLayout({ bindGroupLayouts: layouts }), compute: { module, entryPoint: 'main', constants } });
    },
    async render(label, code, layouts, targets, extra = {}) {
      const module = await kit.shader(label, code);
      return device.createRenderPipelineAsync({
        label, layout: device.createPipelineLayout({ bindGroupLayouts: layouts }),
        vertex: { module, entryPoint: 'vs', buffers: extra.buffers }, primitive: { topology: extra.strip ? 'triangle-strip' : 'triangle-list' },
        fragment: { module, entryPoint: extra.entry ?? 'fs', targets: targets.map(t => typeof t === 'string' ? { format: t } : t) },
      });
    },
  };
  return kit;
}
export const MAX_BLEND = { color: { operation: 'max', srcFactor: 'one', dstFactor: 'one' }, alpha: {} };
export const MIN_BLEND = { color: { operation: 'min', srcFactor: 'one', dstFactor: 'one' }, alpha: {} };
export const FADE_BLEND = { color: { operation: 'add', srcFactor: 'zero', dstFactor: 'constant' }, alpha: {} };
