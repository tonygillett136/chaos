// A stand-in for the engine's `gpu` (engine/HOST.md), as much of it as this world uses. To be thrown away when the host is in.
export async function openGpu(canvas) {
  const ad = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' }); if (!ad) throw Object.assign(Error('This picture needs WebGPU, which this browser does not have.'), { reason: 'gpu' });
  const timed = ad.features.has('timestamp-query'), device = await ad.requestDevice({ requiredFeatures: timed ? ['timestamp-query'] : [] }), format = navigator.gpu.getPreferredCanvasFormat(), errors = [], context = canvas.getContext('webgpu');
  device.addEventListener('uncapturederror', e => errors.push(e.error.message)); context.configure({ device, format });
  const scope = () => { let open = true; const held = new Set(), hold = x => { if (!open) { x.destroy(); throw Error('This scope is closed.'); } held.add(x); return x; };
    return { get open() { return open; }, buffer: (size, usage) => hold(device.createBuffer({ size, usage })), texture: (w, h, format, usage) => hold(device.createTexture({ size: [w, h], format, usage })), queries: (type, count) => hold(device.createQuerySet({ type, count })), give(x) { held.delete(x); }, free() { open = false; for (const x of held) x.destroy(); held.clear(); } }; };
  return { device, format, context, timed, errors, scope };
}
