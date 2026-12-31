// Moments of the fall: node still.mjs OUT 'JSON look' SECONDS ... ; SIZE=2560x1440, FALL=lightning. Through tools/slot.py only.
import { createRequire } from 'module'; import fs from 'fs';
const { chromium } = createRequire(process.env.PLAYWRIGHT ?? new globalThis.URL('../../../../galaxy_collisions/package.json', import.meta.url))('playwright-core');
const [, , out, look = '{}', ...times] = process.argv, size = (process.env.SIZE ?? '2560x1440').split('x').map(Number), b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--enable-unsafe-webgpu'] });
try { const p = await b.newPage({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: 1 }); p.on('pageerror', e => console.log('PAGE', e.message.slice(0, 1500))); p.on('console', m => m.type() === 'error' && console.log('CONSOLE', m.text().slice(0, 1500)));
  await p.goto(`http://127.0.0.1:${process.env.PORT ?? 8798}/${process.env.APP ?? 'app'}/mandelbrot.html?still&fall=` + (process.env.FALL ?? 'lightning')); await p.waitForFunction(() => window.T, null, { timeout: 20000 });
  for (const t of times) { const r = await p.evaluate(([t, l]) => T.moment(t, l), [+t, JSON.parse(look)]); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); fs.writeFileSync(`${out}_${t}.png`, await p.screenshot()); console.log(t, JSON.stringify(r)); }
} finally { await b.close(); }
