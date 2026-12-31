// The first minute as a visitor sees it, timed: node speed.mjs [SECONDS]. Run alone: python3 tools/slot.py --alone -- node ...
import { createRequire } from 'module';
const { chromium } = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core'), size = (process.env.SIZE ?? '2560x1440').split('x').map(Number), secs = +(process.argv[2] ?? 61);
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--enable-unsafe-webgpu'] });
try { const p = await b.newPage({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: 1 }); p.on('pageerror', e => console.log('PAGE', e.message.slice(0, 900))); await p.goto('http://127.0.0.1:8798/app/mandelbrot.html?still'); await p.waitForFunction(() => window.T, null, { timeout: 20000 });
  await p.evaluate(() => { T.picture.dispose(); return T.visit(true); }); await p.waitForTimeout(secs * 1000); const s = await p.evaluate(() => T.seen), g = s.gaps.slice(60).sort((a, b) => a - b), at = q => g[Math.floor(q * (g.length - 1))].toFixed(1), col = i => s.gpu.map(x => x[i]).sort((a, b) => a - b);
  console.log(`${size.join('x')}: ${g.length} frames, gap median ${at(.5)} ms, 95% ${at(.95)}, worst ${at(1)}, over 20 ms: ${g.filter(x => x > 20).length}`);
  ['', '', 'ground', 'sand and glass', 'joining frames', 'finish', 'whole frame'].forEach((n, i) => n && console.log(n, 'median', col(i)[col(i).length >> 1].toFixed(2), '95%', col(i)[Math.floor(col(i).length * .95)].toFixed(2), 'worst', col(i).at(-1).toFixed(2), 'ms')); console.log('whole frame along the way, ms:', s.gpu.filter((_, i) => i % 20 === 0).map(x => `${x[1]}/${x[0]}:${x[6].toFixed(1)}`).join(' '));
} finally { await b.close(); }
