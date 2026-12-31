// node tests/whole/speed.mjs   Headroom on the real page: draw every frame k times over and count late frames. Run it alone.
// Cannot see: a visible window, other machines. Other programs using the graphics chip count against us, so note what is open.
import { launch } from '../ui/lib.mjs';
const b = await launch(), rows = [];
for (const [name, dpr] of [['2560x1440', 2], ['1280x720 window', 1]]) {
  const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: dpr })).newPage(); await p.goto('http://127.0.0.1:8798/app/index.html'); await p.waitForFunction(() => window.W1?.show.time > 6, null, { timeout: 30000 });
  for (const k of [1, 2, 3, 4]) { const r = await p.evaluate(async k => { const P = W1.picture, real = P.frame; P.frame = f => { for (let i = 0; i < k; i++) real.call(P, i ? { ...f, dt: 0, slump: 1 } : f); };
      const gaps = []; let last = 0; await new Promise(done => { const t0 = performance.now(); const go = t => { if (last) gaps.push(t - last); last = t; t - t0 < 5500 ? requestAnimationFrame(go) : done(); }; requestAnimationFrame(go); }); P.frame = real;
      const s = gaps.slice(20).sort((a, b) => a - b); return { frames: s.length, median: s[s.length >> 1].toFixed(1), worst: s.at(-1).toFixed(0), late: s.filter(g => g > 25).length, size: P.stats.size.join('x'), at: W1.show.time.toFixed(0) }; }, k); rows.push({ window: name, times: k, ...r }); }
  await p.close();
}
await b.close(); console.table(rows);
