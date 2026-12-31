// How long does a sheet take to lay, along every leg of the opening? Budget: at 1.3 sheets a second and a quarter of the chip, .2 s. Run alone.
import { createRequire } from 'module';
const { chromium } = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core'), b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--enable-unsafe-webgpu'] });
try { const p = await b.newPage({ viewport: { width: 320, height: 180 } }); p.on('pageerror', e => console.log('PAGE', e.message.slice(0, 900))); await p.goto('http://127.0.0.1:8798/app/mandelbrot.html?still'); await p.waitForFunction(() => window.T, null, { timeout: 20000 });
  for (const n of [0, 1, 2]) console.log('leg', n, await p.evaluate(async n => { const q = T.leg(n), out = []; T.use(q); await T.picture.lay(q.view(0)); const a = Math.ceil(q.octave(q.view(0)) - 2.4); for (let k = a; k <= q.last; k += 2) { const v = q.sheet(k), t = performance.now(); await T.picture.lay(v); out.push(`${k}: ${(performance.now() - t).toFixed(0)}`); } return out.join('  ') + ' ms'; }, n));
} finally { await b.close(); }
