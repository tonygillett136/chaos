// The last pass, the same for every world: a world draws its scene into `view` (rgba16float: light, and distance), and this puts it on the page.
import { FINISH } from '../wgsl/finish.js';
export function createFinish(kit, format) {
  const layout = kit.layout(['uniform', 'flat', 'sampler']), settings = kit.buffer(32, GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST), smooth = kit.sampler({ magFilter: 'linear', minFilter: 'linear', mipmapFilter: 'linear' }), data = new Float32Array(8);
  let pipe = null, texture = null, group = null;
  const self = {
    view: null, ready: kit.render('finish', FINISH, [layout], [format]).then(p => { pipe = p; }),
    /** Make the scene's texture this size. */
    resize(w, h) { texture?.destroy(); texture = kit.texture(w, h, 'rgba16float', GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING); self.view = texture.createView(); group = kit.group(layout, [settings, self.view, smooth]); data[0] = w; data[1] = h; },
    /** focus: the distance that is sharp; depth: how soon it blurs away from there; blur: the widest, in pixels; level: 1 if the scene is on the eye's scale; exposure; wipe: where the line stands, 0 to 1, or 0. Call before submitting. */
    set({ focus, depth, blur, level = 1, exposure, wipe = 0 }) { data.set([focus, depth, blur, level, exposure, wipe], 2); kit.device.queue.writeBuffer(settings, 0, data); },
    draw(e, target, stamps) { const p = e.beginRenderPass({ colorAttachments: [{ view: target, loadOp: 'clear', storeOp: 'store' }], ...(stamps ? { timestampWrites: stamps } : {}) }); p.setPipeline(pipe); p.setBindGroup(0, group); p.draw(3); p.end(); },
  };
  return self;
}
