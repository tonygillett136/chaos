// Shows that the broken copy, which passes the smoke test, really is broken.  node broken_shown.mjs URL
import { createRequire } from 'module'; const { chromium } = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--enable-unsafe-webgpu'] }), U = process.argv[2], out = {};
let p = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); await p.goto(U); await p.waitForFunction(() => window.W1?.picture.ready); await p.waitForTimeout(800);
await p.mouse.click(...await p.evaluate(() => W1.picture.project(1.6, .8))); await p.waitForFunction(() => W1.sim.runs.length && W1.sim.runs.every(r => r.done), null, { timeout: 30000 });
await p.evaluate(() => [...document.querySelectorAll('button')].find(q => q.textContent === 'Send it elsewhere').click()); await p.waitForTimeout(2500); out.sendElsewhere = await p.evaluate(() => [document.querySelector('.mp-line').innerText, W1.store.state.starts.length]);
await p.keyboard.press('l'); await p.waitForTimeout(300); let go = 0; const find = () => p.evaluate(() => { const q = [...document.querySelectorAll('#controls button')].find(q => /1991/.test(q.textContent)); q?.click(); return !!q; });
for (let i = 0; i < 12 && !(go = await find()); i++) { await p.evaluate(i => document.querySelectorAll('#mp-strip button')[i]?.click(), i); await p.waitForTimeout(150); await p.evaluate(() => 0); }
await p.waitForTimeout(600); const was = await p.locator('.x91').isVisible(); await p.keyboard.press('Escape'); await p.waitForTimeout(300); go = [was, await p.locator('.x91').isVisible()];
const n = await p.evaluate(() => W1.picture.stats.frames); await p.waitForTimeout(800); out.framesDrawnAfterClosing1991 = [go, await p.evaluate(n => W1.picture.stats.frames - n, n)]; await p.close();
p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })).newPage(); await p.goto(U); await p.waitForTimeout(5000); out.phoneCanvas = await p.evaluate(() => { const r = document.querySelector('#bed').getBoundingClientRect(); return [r.width, r.height]; }); 
console.log(JSON.stringify(out)); await b.close();
