// CPU survey of candidate paths: how many iterations and how many shader steps a pixel costs, and does the ladder agree with BigInt?
import { target, ladder, cpuPixel } from './reference.js'; import { escape } from '../../bench/bigmandel.js';
const sets = { b:[[1e-22,.4]], c:[[1e-6,.4],[1e-9,1]], d:[[1e-8,.4],[1e-12,1],[1e-18,2]], e:[[1e-5,.4],[1e-7,1],[1e-11,2],[1e-17,.5]], f:[[1e-12,.4],[1e-18,1.3]], g:[[1e-14,.4],[1e-21,1.3],[1e-32,.7]] };
const sel = process.argv[2]?.split('') ?? Object.keys(sets);
for (const k of sel) { let T; try { T = target(sets[k], 700); } catch (e) { console.log(k, e.message); continue; }
  console.log(`\n${k} periods ${T.trace} size ${T.size.toExponential(1)} closes ${T.closes.toExponential(1)} orbit ${T.orbitMs.toFixed(1)}ms`);
  for (const lg of [-3,-10,-20,-27,-30,-33,-38,-41,-45]) { const s = 10**lg; if (s < T.size*3) break; const L = ladder(T.Z, T.period, s*1.03); const N = [], S = []; const max = 100000; let ex = 0, near = 0, tot = 0;
    for (let j=0;j<18;j++) for (let i=0;i<32;i++) { const x = ((i+.5)/32-.5)*16/9*s, y = ((j+.5)/18-.5)*s, r = cpuPixel(T, L, x, y, max); N.push(r.n); S.push(r.steps);
      if ((j*32+i) % 19 === 0) { const t = escape(T.F, [T.c[0]+T.F.from(x), T.c[1]+T.F.from(y)], max, 1e4); tot++; if (t === r.n) ex++; else if (Math.abs(t-r.n) < 3) near++; } }
    const m = a => a.reduce((x,y)=>x+y)/a.length, q = (a,f) => [...a].sort((x,y)=>x-y)[Math.floor(f*(a.length-1))];
    console.log(`1e${lg} n mean ${m(N).toFixed(0)} p99 ${q(N,.99)} max ${q(N,1)} | steps mean ${m(S).toFixed(0)} p99 ${q(S,.99)} max ${q(S,1)} | ladder ${L.rows.length} M0 ${L.rows[0]?.M} | BigInt exact ${ex}/${tot} near ${near}`); } }
