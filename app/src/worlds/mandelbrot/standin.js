// A stand-in for engine/host.js until it is there: the `gpu` of HOST.md on a device of our own. To be thrown away.
import { openDevice, toolkit } from './borrowed.js';
export async function standinGpu(canvas) {
  const { device, timed } = await openDevice(), errors = [], format = navigator.gpu.getPreferredCanvasFormat(), context = canvas.getContext('webgpu'); context.configure({ device, format });
  device.addEventListener('uncapturederror', e => { errors.push(e.error.message); console.error(e.error.message); });
  return { device, format, context, timed, errors, scope() { const kit = toolkit(device, errors), held = new Set(), s = { open: true }, keep = o => { if (!s.open) { o.destroy(); throw Error('this scope is closed'); } held.add(o); return o; };
    return Object.assign(s, { buffer: (n, u) => keep(kit.buffer(n, u)), texture: (w, h, f, u, x) => keep(kit.texture(w, h, f, u, x)), queries: (type, count) => keep(device.createQuerySet({ type, count })), sampler: w => device.createSampler(w), layout: kit.layout, group: kit.group, shader: kit.shader, compute: kit.compute, render: kit.render, give: b => (held.delete(b), b), drop: o => { held.delete(o); o?.destroy(); }, free() { s.open = false; for (const o of held) o.destroy(); held.clear(); }, get held() { return held.size; } }); } };
}
