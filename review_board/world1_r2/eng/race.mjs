// Disposed while the picture is rebuilding after a lost device: does a device come back to life?
import { createRequire } from 'module'; const { chromium } = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--enable-unsafe-webgpu'] }), p = await b.newPage();
await p.addInitScript(() => { const r = GPUAdapter.prototype.requestDevice; GPUAdapter.prototype.requestDevice = async function (d) { if (window.SLOW) await new Promise(q => setTimeout(q, 1500)); return r.call(this, d); }; });
await p.goto('http://127.0.0.1:8798/app_r2/index.html'); await p.waitForFunction(() => window.W1?.picture.ready);
await p.evaluate(() => { window.SLOW = true; W1.picture.debug().device.destroy(); }); await p.waitForTimeout(900); await p.evaluate(() => W1.picture.dispose()); await p.waitForTimeout(4000);
console.log(JSON.stringify(await p.evaluate(() => ({ deviceHeldAfterDispose: !!W1.picture.debug(), lostAgain: W1.picture.lost })))); await b.close();
