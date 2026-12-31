// Pieces of world 1 kept here until the engine has them. Where each came from, 30 December 2026:
//   hash h2/hs, JITTER, GRAIN, ACROSS          worlds/pendulum/model/grains.js and picture/wgsl/common.js
//   tone, exposure falling off, sRGB, dither    picture/wgsl/common.js and finish.js
//   toLinear and the pigments                   picture/pigments.js
//   openDevice, toolkit                         picture/gpu.js (copied; to come from src/engine/ once it is there)
//   the lamp's height, turn, colours and the light on a grain   picture/wgsl/scene.js, `shade`
//   ../mandelbrot/store.js                      worlds/shared/store.js, whole
export const GRAIN = .0055, ACROSS = 1824, JITTER = .86;
export const HASH = /* wgsl */`
fn h2(p: vec2u) -> vec2f {
  var v = p * vec2u(1664525u, 1013904223u) + vec2u(1013904223u, 1664525u);
  v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u));
  v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u));
  return vec2f(v) / 4294967295.;
}
fn hs(p: vec2f) -> vec2f { return h2(vec2u(vec2i(p) + vec2i(100000))); }
`;
export const FULLSCREEN = /* wgsl */`
@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f { return vec4f(f32(i & 1u) * 4. - 1., f32(i >> 1u) * 4. - 1., 0, 1); }
`;
export const TONE = /* wgsl */`
fn tone(x: vec3f) -> vec3f { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), vec3f(0), vec3f(1)); }
`;

// ---------- worlds/pendulum/model/grains.js: the same hash as HASH, for the checks
const I = Math.imul;
export function hash2(a,b){let x=(I(a,1664525)+1013904223)>>>0,y=(I(b,1013904223)+1664525)>>>0;x=(x+I(y,1664525))>>>0;y=(y+I(x,1664525))>>>0;x=(x^(x>>>16))>>>0;y=(y^(y>>>16))>>>0;x=(x+I(y,1664525))>>>0;y=(y+I(x,1664525))>>>0;x=(x^(x>>>16))>>>0;y=(y^(y>>>16))>>>0;return[x,y]}

// ---------- worlds/pendulum/picture/pigments.js
/** OKLCH to linear light. */
export function toLinear([L, C, h]) {
  h *= Math.PI / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
    -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(v => Math.max(v, 0));
}

// ---------- worlds/pendulum/picture/gpu.js
// The graphics device, checked shaders, and explicit bindings (layout 'auto' silently drops what a shader does not use).
export class PictureError extends Error { constructor(reason, message) { super(message); this.reason = reason; } }

export async function openDevice() {
  if (!navigator.gpu) throw isSecureContext
    ? new PictureError('missing', 'This needs a browser with WebGPU.')
    : new PictureError('insecure', 'This needs https: browsers only allow WebGPU on a secure page.');
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
  if (!adapter) throw new PictureError('no-adapter', 'This browser has WebGPU, but could not reach the graphics chip.');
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
    texture: (width, height, format, usage, extra = {}) => device.createTexture({ size: [width, height, extra.layers ?? 1], mipLevelCount: extra.mips ?? 1, format, usage }),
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
