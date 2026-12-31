// Everything made on the chip goes through here, so that closing the world frees all of it.
import { toolkit } from './borrowed.js';
export function createScope(device, errors) {
  const held = new Set(), kit = toolkit(device, errors), keep = o => (held.add(o), o), { texture, buffer } = kit;
  return Object.assign(kit, { texture: (...a) => keep(texture(...a)), buffer: (...a) => keep(buffer(...a)), queries: (type, count) => keep(device.createQuerySet({ type, count })), drop(o) { if (held.delete(o)) o.destroy(); }, free() { for (const o of held) o.destroy(); held.clear(); }, get held() { return held.size; } });
}
