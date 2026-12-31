// A stand-in for engine/host.js: one page, one device, the contract of engine/HOST.md. To be thrown away. ?still: frames only when a test asks. ?n=: grains.
import { world } from './world.js'; import { openGpu } from './gpu.js';
const T = window.T = { errs: [] }, q = new URLSearchParams(location.search), canvas = document.querySelector('canvas'), motion = matchMedia('(prefers-reduced-motion:reduce)');
try {
  const gpu = await openGpu(canvas); T.gpu = gpu; T.errs = gpu.errors; T.device = gpu.device; const host = { canvas, root: document.querySelector('#controls'), link: location.hash.slice(1), gpu, get calm() { return motion.matches; }, arriving: null, old: null, go() {}, onFail(w, e) { T.errs.push(w + ' ' + e); }, options: q.has('n') ? { grains: +q.get('n') } : {} };
  if (q.has('prepare')) { const t = performance.now(); for (const make of await world.prepare(gpu)) await make(); T.prepared = performance.now() - t; }
  const t0 = performance.now(), w = T.world = await world.open(host); T.opened = performance.now() - t0; w.frame(0); await gpu.device.queue.onSubmittedWorkDone(); T.took = performance.now() - t0; T.host = host; T.ready = true; if (!q.has('still')) { let was; const go = t => { if (T.stop) return; w.frame(was ? Math.min(.05, (t - was) / 1000) : 0); was = t; requestAnimationFrame(go); }; requestAnimationFrame(go); }
} catch (e) { T.errs.push(String(e.stack ?? e)); }
