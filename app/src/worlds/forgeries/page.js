// A stand-in for engine/host.js, to the contract of app/src/engine/HOST.md: one page, one device. To be thrown away when the host is in.
// ?film: nothing moves until R.to(seconds) is called. ?plain: as if the chip could not blend 32-bit textures. ?fewer=.7: fewer pixels. ?calm: less motion.
import { world } from './world.js'; import { createScope } from './scope.js';
const Q = new URLSearchParams(location.search), R = window.R = { errs: [], gaps: [] }, canvas = document.getElementById('c'), root = document.getElementById('controls'), motion = matchMedia('(prefers-reduced-motion: reduce)');
const make = async () => { const adapter = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' }); if (!adapter) throw Error('This needs a browser with WebGPU.');
  const device = await adapter.requestDevice({ requiredFeatures: ['float32-filterable', 'timestamp-query'].filter(f => adapter.features.has(f) && !(f[0] === 'f' && Q.has('plain'))) }), format = navigator.gpu.getPreferredCanvasFormat(), context = canvas.getContext('webgpu'); device.addEventListener('uncapturederror', e => R.errs.push(e.error.message)); context.configure({ device, format });
  const gpu = { device, format, context, timed: device.features.has('timestamp-query'), errors: R.errs, scope: () => createScope(device, R.errs) }; device.lost.then(async () => { if (R.gpu !== gpu) return; await R.w.furnish(null); R.gpu = await make(); R.device = R.gpu.device; await R.w.furnish(R.gpu); R.back = (R.back ?? 0) + 1; }); return gpu; };
try {
  R.gpu = await make(); R.device = R.gpu.device; const host = { canvas, root, link: location.hash.slice(1), get gpu() { return R.gpu; }, get calm() { return motion.matches || Q.has('calm'); }, arriving: null, old: null, go() {}, onFail(w, e) { R.errs.push(w + ' ' + e); }, film: Q.has('film'), fewer: +(Q.get('fewer') ?? 1), look: JSON.parse(Q.get('look') ?? '{}'), options: { quality: +(Q.get('quality') ?? 1), cut: JSON.parse(Q.get('cut') ?? '[]') } };
  R.open = () => world.open(host); const w = R.w = await R.open(), s = w.parts.s;
  if (Q.has('film')) R.to = async t => { const e = s.epoch; while (s.epoch === e && s.t < t - 1e-6) { // stops where the show begins again
     w.frame(1 / 60); if (s.asking) await s.asking; if (Math.round(s.t * 60) % 6 === 0) await R.device.queue.onSubmittedWorkDone(); } await R.device.queue.onSubmittedWorkDone(); return { t: +s.t.toFixed(3), step: w.parts.chip.step, gap: +s.gap.toFixed(3), found: s.found && [s.found.at.x, s.found.at.y, s.found.ends, s.found.differ], let: s.let, said: w.parts.ui.said, errs: R.errs.slice(0, 3) }; };
  else { let last; const loop = t => { if (R.stop) return; const gap = last ? t - last : 0; last = t; if (R.gaps.length < 9000) R.gaps.push([gap, s.t, canvas.width]); R.w.frame(Math.min(.05, gap / 1000)); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  R.ready = true;
} catch (e) { R.errs.push(e.stack ?? e.message); }
