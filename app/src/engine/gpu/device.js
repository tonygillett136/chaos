// The graphics device, shared by whatever is on the page: opened, watched, and opened again when it is lost.
import { openDevice, createScope } from './gpu.js';
import { createKeeper } from './keep.js';
/** furnish(gpu): called with each device, the first included, and with null when one is lost; it may take its time, and may throw, which is tried again a few times (the first time it is thrown on).
 *  onLost(info): one was lost, and why. onFail('draw', error): the graphics chip keeps refusing what it is sent. gpu: {device, format, context, timed, errors, scope()}. */
export function createDevice({ canvas, needs, errors = [], furnish, onFail, onLost }) {
  let gpu = null, configure = null, begun = false, shut = false;
  async function build() {
    const { device, timed } = await openDevice(needs); let refused = 0, since = 0;
    device.addEventListener('uncapturederror', e => { errors.push(e.error.message); const now = performance.now(); if (now - since > 5000) { since = now; refused = 0; } if (++refused <= 3) console.error(e.error.message); if (refused === 10) onFail?.('draw', e.error); });
    try {
      const format = navigator.gpu.getPreferredCanvasFormat(), context = canvas.getContext('webgpu'); configure = () => context.configure({ device, format, usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC }); configure();
      const next = { device, format, context, timed, errors, scope: () => createScope(device, errors) }; await furnish(next); return next;
    } catch (e) { device.destroy(); throw e; }
  }
  const keeper = createKeeper({ build, set(g) { gpu = g; if (!g) furnish(null); }, onLost, onError: e => errors.push(String(e.message)) });
  return {
    /** Set the canvas up again, in case the last world changed it. */ canvas() { if (gpu) configure(); },
    get gpu() { return gpu; }, start: () => keeper.start(),
    /** The device: started the first time it is asked for, waited for while a lost one is being replaced, null if it is lost for good. */
    async when() { if (!begun) { begun = true; await keeper.start(); } while (!gpu && !keeper.stopped && !shut) await new Promise(r => setTimeout(r, 30)); return gpu; }, /** a good frame, this many milliseconds after the last */ frame: ms => keeper.frame(ms),
    get lost() { return keeper.lost; }, /** lost for good */ get stopped() { return keeper.stopped; }, dispose() { shut = true; keeper.dispose(); },
  };
}
