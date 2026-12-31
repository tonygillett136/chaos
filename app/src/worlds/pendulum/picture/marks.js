// What bobs leave behind: furrows along their paths, a handful of colour round each start, and the start's own grain.
import { N, HALF, scaleOf, toBed, grainAt, bedOf } from '../../../engine/bed/bed.js';
import { endCode } from './swings.js';

const MOST = 24000, STRIDE = 5;                              // furrow pieces laid in one frame; numbers a piece
export function createMarks(shared) {
  const { kit, device } = shared, V = GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST;
  const pieces = kit.buffer(MOST * STRIDE * 4, V), data = new Float32Array(MOST * STRIDE);
  let paths = new Map(), sunk = 1, due = 1, wipe = true, seen = '';  // paths: path -> {drawn, stop, marks:[[from, sunk then]]}; stop: how much of it a ball on show has ploughed
  let patchBuffer = kit.buffer(16 * 256, V), keptBuffer = kit.buffer(16 * 256, V), patchData = new Float32Array(0), keptData = new Float32Array(0);
  const grow = (b, bytes) => { if (b.size >= bytes) return b; b.destroy(); return kit.buffer(bytes * 2, V); };
  const same = (a, b) => { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };
  return {
    /** Lay new furrows; let old ones sink. Returns true if the ground changed. */
    furrows(e, target, pipes, runs, view, slump) {
      const key = `${view.x},${view.y},${view.w}`; if (key !== seen) { seen = key; wipe = true; }
      for (const r of runs) if (r.path?.length >= 4 && !paths.has(r.path)) paths.set(r.path, { drawn: 0, marks: [[0, null]], stop: r.path.length });
      for (const r of runs) if (!r.lifted && paths.has(r.path)) paths.get(r.path).stop = r.path.length; // a ball off the sand ploughs nothing, though its swing goes on unseen
      if (slump < 1) { due *= slump; if (due < .985) { sunk *= due; if (sunk < 1e-6) { sunk = 1; for (const [k, p] of paths) { p.marks = [[0, 1e30], [p.drawn, null]]; if (!runs.some(r => r.path === k)) paths.delete(k); } } } }
      const fade = due < .985 ? due : 1; if (fade < 1) due = 1;
      const s = scaleOf(view), put = (path, i, k, n) => { data[n] = (path[i] - view.x) / s; data[n + 1] = (path[i + 1] - view.y) / s; data[n + 2] = (path[i + 2] - view.x) / s; data[n + 3] = (path[i + 3] - view.y) / s; data[n + 4] = k; const R = HALF + .1, a = data; return !((a[n] > R && a[n + 2] > R) || (a[n] < -R && a[n + 2] < -R) || (a[n + 1] > R && a[n + 3] > R) || (a[n + 1] < -R && a[n + 3] < -R)); };
      if (wipe) for (const p of paths.values()) p.next = 0;
      let n = 0; const clear = wipe; wipe = false;
      for (const [path, p] of paths) {
        const end = Math.min(path.length, p.stop) / 2 - 1; let i = clear ? 0 : p.redo ?? p.drawn, m = 0;
        if (i >= end) continue; const last = p.marks.at(-1); if (last[1] === null) last[1] = sunk; else if (Math.abs(last[1] - sunk) > .01 && i >= p.drawn) p.marks.push([p.drawn, sunk]);
        for (; i < end && n < MOST; i++) { while (m + 1 < p.marks.length && p.marks[m + 1][0] <= i) m++; const k = Math.min(1, sunk / p.marks[m][1]); if (k > .02 && put(path, 2 * i, k, n * STRIDE)) n++; }
        p.redo = i < end ? i : undefined; p.drawn = Math.max(p.drawn, i);
      }
      if (paths.size > 80) for (const k of paths.keys()) { if (paths.size <= 64) break; if (!runs.some(r => r.path === k)) paths.delete(k); }
      if (!n && !clear && fade === 1) return false;
      const pass = e.beginRenderPass({ colorAttachments: [{ view: target, loadOp: clear ? 'clear' : 'load', storeOp: 'store' }] });
      if (fade < 1 && !clear) { pass.setPipeline(pipes.fade); pass.setBlendConstant([fade, fade, fade, fade]); pass.draw(3); }
      if (n) { device.queue.writeBuffer(pieces, 0, data, 0, n * STRIDE); pass.setPipeline(pipes.furrow); pass.setVertexBuffer(0, pieces); pass.draw(4, n); }
      pass.end(); return true;
    },
    /** patches: {x, y, r, a, end}. Starts of finished bobs count too, so a grain turns the moment its bob is caught.
     *  Every start's grain is covered. It takes the colour of a bob's ending only if letting go there today would be that same swing:
     *  from the grain's exact centre, at rest, under today's rules, unchanged on the way. Otherwise it keeps the map's own colour. grains: the view whose grains are on show. */
    patches(list, runs, view, rules, grains = view) {
      const s = scaleOf(view), P = [], K = [], truths = shared.truths, plain = [], sure = [], size = bedOf(grains).size;
      const add = (x, y) => { const g = grainAt(x, y, grains), i = g.i + N / 2, j = g.j + N / 2; if (i < 0 || j < 0 || i >= N || j >= N) return; const t = truths.get(x + ',' + y), own = t?.key === rules && Math.hypot(g.x - x, g.y - y) < size * 1e-6; (own ? sure : plain).push(i, j, own ? endCode(t.end) : 15, 0); };
      for (const r of runs) if (r.done && r.end !== 'moving' && r.end !== null && r.start && !r.start.vx && !r.start.vy && !r.mixed && !r.held && r.key) { const k = r.start.x + ',' + r.start.y; truths.delete(k); truths.set(k, { end: r.end, key: r.key }); if (truths.size > 400) truths.delete(truths.keys().next().value); }
      for (const p of list) { const b = toBed(p.x, p.y, view), r = p.r / s, reach = r * 1.75 + HALF; if (p.a > 0 && !p.old && Math.abs(b[0]) < reach && Math.abs(b[1]) < reach) P.push(b[0], b[1], r, p.a); if (p.end !== undefined) add(p.x, p.y); }
      for (const r of runs) if (r.done && r.start) add(r.start.x, r.start.y);
      K.push(...plain, ...sure);                             // the last laid wins
      const a = new Float32Array(P), b = new Float32Array(K), changed = { fill: !same(a, patchData), kept: !same(b, keptData) };
      if (changed.fill) { patchData = a; patchBuffer = grow(patchBuffer, a.byteLength); device.queue.writeBuffer(patchBuffer, 0, a); }
      if (changed.kept) { keptData = b; keptBuffer = grow(keptBuffer, b.byteLength); device.queue.writeBuffer(keptBuffer, 0, b); }
      return changed;
    },
    drawPatches(pass) { if (patchData.length) { pass.setVertexBuffer(0, patchBuffer); pass.draw(4, patchData.length / 4); } },
    drawKept(pass) { if (keptData.length) { pass.setVertexBuffer(0, keptBuffer); pass.draw(4, keptData.length / 4); } },
    /** Forget every furrow not belonging to the bobs still shown, and lay those again. */
    forget() { paths = new Map(); wipe = true; sunk = 1; due = 1; },
    destroy() { for (const b of [pieces, patchBuffer, keptBuffer]) b.destroy(); },
    restamp() { wipe = true; }, paths: () => paths, adopt(p) { paths = p; wipe = true; }, copy: () => new Map([...paths].map(([k, p]) => [k, { drawn: p.drawn, stop: p.stop, marks: p.marks.map(m => [m[0], m[1] === null ? null : m[1] / sunk]) }])),
  };
}
