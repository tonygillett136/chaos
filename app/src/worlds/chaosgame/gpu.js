// The graphics device, checked shaders, and explicit bindings (layout 'auto' silently drops what a shader does not use).
export class PictureError extends Error { constructor(reason, message) { super(message); this.reason = reason; } }

export async function openDevice() {
  if (!navigator.gpu) throw isSecureContext
    ? new PictureError('missing', 'This browser cannot show these pictures, because it does not support WebGPU. Please try an up-to-date version of Chrome, Edge or Safari.')
    : new PictureError('insecure', 'The pictures only work at a secure address. Please open this page again at an address that starts with https.');
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
  if (!adapter) throw new PictureError('no-adapter', 'The browser could not use the graphics chip of this device. Restarting the browser may help.');
  const timed = adapter.features.has('timestamp-query');
  const device = await adapter.requestDevice({ requiredFeatures: timed ? ['timestamp-query'] : [] });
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

export function toolkit(device, errors) {
  const kit = {
    device,
    async shader(label, code) {
      const module = device.createShaderModule({ label, code });
      const bad = (await module.getCompilationInfo()).messages.filter(m => m.type === 'error');
      if (bad.length) { const text = bad.map(m => `${label}:${m.lineNum} ${m.message}\n    ${code.split('\n')[m.lineNum - 1]?.slice(0, 200)}`).join('\n'); errors.push(text); throw Error(text); }
      return module;
    },
    layout: (kinds, stage = 'draw') => device.createBindGroupLayout({ entries: kinds.map((k, i) => entry(k, i, stage)) }),
    group: (layout, items) => device.createBindGroup({ layout, entries: items.map((resource, binding) => ({ binding, resource: resource instanceof GPUBuffer ? { buffer: resource } : resource })) }),
    texture: (width, height, format, usage, extra = {}) => device.createTexture({ size: [width, height, extra.layers ?? 1], mipLevelCount: extra.mips ?? 1, format, usage, viewFormats: extra.viewFormats ?? [] }),
    buffer: (size, usage) => device.createBuffer({ size, usage }),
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
