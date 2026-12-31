// All high-precision work happens here: target, orbit, per-keyframe ladder, and a small CPU probe that sets the iteration cap.
import { target, ladder, cpuPixel } from './reference.js'; let T;
onmessage = ({ data: q }) => { const t0 = performance.now();
  if (q.type === 'init') { T = target(q.stages, q.bits); const Z = new Float32Array(T.Z); postMessage({ type:'init', id:q.id, Z, period:T.period, size:T.size, trace:T.trace, orbitMs:T.orbitMs, ms:performance.now()-t0 }, [Z.buffer]); }
  else { const L = ladder(T.Z, T.period, q.span * 1.03), a = new Float32Array(L.rows.length * 8 + 8); L.rows.forEach((r, i) => a.set([...r.P, ...r.Q, ...r.raw, r.M, 0], i * 8));
    let mx = 0, st = 0; for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) { const r = cpuPixel(T, L, ((i+.5)/16-.5)*16/9*q.span, ((j+.5)/9-.5)*q.span, 60000); if (r.n < 60000) mx = Math.max(mx, r.n); st += r.steps; }
    postMessage({ type:'key', id:q.id, e:L.e, rows:L.rows.length, r0:L.rows[0]?.log ?? 0, rLast:L.rows.at(-1)?.r ?? 0, lad:a, max:q.span > 1e-5 ? mx * 4 + 500 : mx * 4 + 2000, probeSteps:st / 144, ms:performance.now()-t0 }, [a.buffer]); } };
