// node tests/x1991/mode91.test.mjs      The 1991 screen in a real browser. Needs the server on port 8798.
// Cannot see: whether the sound is right, how the mouse felt in 1991, or touch on a real phone.
import { createRequire } from 'module';
import { Magnets91 } from '../../src/worlds/pendulum/x1991/magnets91.js';
import { FAULTS } from '../../src/worlds/pendulum/x1991/faults91.js';
import { PALETTE } from '../../src/worlds/pendulum/x1991/data91.js';
const { chromium } = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');
let n = 0, bad = 0; const ok = (c, what) => { n++; if (!c) { bad++; console.log('FAIL', what); } }, EXPECTED = 38;
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--mute-audio'] });
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } }), errs = [], away = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); p.on('request', r => { if (!/^(http:\/\/127\.0\.0\.1:8798|data:|blob:)/.test(r.url())) away.push(r.url()); });
  await p.goto('http://127.0.0.1:8798/app/tests/x1991/index.html?seed=28466'); await p.waitForTimeout(300);
  const E = f => p.evaluate(`(()=>{const g=mode91.engine;return ${f}})()`), key = async (...k) => { for (const q of k) await p.keyboard.press(q); await p.waitForTimeout(80); };
  const tap = t => p.getByRole('button', { name: t, exact: true }).click(), wait = ms => p.waitForTimeout(ms);
  const pixels = () => p.evaluate(() => { const c = document.querySelector('.x91 canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, o = []; for (let i = 0; i < d.length; i += 4) o.push(d[i] << 16 | d[i + 1] << 8 | d[i + 2]); return o; });
  const same = (a, g) => a.every((v, i) => v === parseInt(PALETTE[g.fb[i]].slice(1), 16));
  ok(await p.evaluate(() => document.activeElement === document.querySelector('.x91 canvas')), 'the picture has the keyboard');
  ok(await p.locator('[data-mode91-open]').count() === 1, 'open mark');
  const box = await p.locator('.x91 canvas').boundingBox(); ok(box.width === 640 && box.height === 480, 'whole pixels');
  // The page shows exactly what the tested engine holds: stop it, then run a fresh engine to the same step.
  await p.selectOption('.x91 select', '4'); await p.locator('.x91 canvas').focus(); await key('Enter'); await wait(500); await key('Space'); await wait(100);
  const at = await E('g.steps'), g = new Magnets91({ seed: 28466 }); for (let i = 1; i < 4; i++) { g.key('F3'); g.loop(); } for (let i = 0; i < 3; i++) g.loop();
  g.key('Enter'); while (g.steps < at) g.loop(); g.key(' '); g.loop(); const shot = await pixels();
  ok(at > 50 && same(shot, g), 'page and engine agree at step ' + at); g.key(' '); g.loop(); ok(!same(shot, g), 'plant: one step off is noticed');
  ok(await p.getByText('Square friction works in only two directions').first().isVisible(), 'the fault at work is named');
  await tap('One step'); await wait(80); ok(await E('g.steps') === at + 1, 'Step'); await tap('Run'); await wait(150); ok(await E('g.steps') > at + 1, 'Run'); await tap('Stop'); await wait(80); ok(await E('g.stopped'), 'Stop');
  // the mouse
  await p.selectOption('.x91 select', '1'); await wait(80); const sx = x => box.x + 151 + 9 + x, sy = y => box.y + y;
  await p.mouse.move(sx(119), sy(359)); await p.mouse.move(sx(200), sy(300), { steps: 12 }); await wait(80); const c0 = await E('[g.ballx,g.bally]'), minx = 640 - 480;
  const want = [Math.round(sx(200) - box.x - minx), 300]; ok(Math.abs(c0[0] - want[0]) < 3 && Math.abs(c0[1] - 300) < 3, 'the bob is dragged: ' + c0);
  await p.mouse.down(); await p.mouse.up(); await wait(200); ok(await E('g.clubflag===1&&g.steps>10'), 'a click lets go');
  const cl = await E('g.clubx'); await p.mouse.move(sx(230), sy(280), { steps: 5 }); await wait(80); ok(await E('g.clubx') > cl, 'the club follows'); await p.mouse.move(sx(400), sy(100), { steps: 12 }); await wait(80);
  const cc = await E('[g.cursor.x,g.cursor.y]'); ok(Math.hypot(cc[0] - 560, cc[1] - 100) < 4, 'the gap has closed: ' + cc);
  await p.mouse.down(); await p.mouse.up(); await wait(100); ok(await p.getByText('The strength of the push is the wrong way round').first().isVisible(), 'the push is named');
  // the grey column
  const spot = async (x, y, o) => { await p.mouse.click(box.x + x, box.y + y, o); await wait(80); };
  const f0 = await E('g.freq'); await spot(140, 301); ok(await E('g.freq') === f0 + 1, 'plus on Freq'); await spot(140, 301, { button: 'right' }); ok(await E('g.freq') === 2 * (f0 + 1), 'right button, bigger');
  await spot(70, 72); ok(await E('g.confignumber') === 1, 'F3 button'); await spot(85, 301); ok(await p.evaluate(() => document.activeElement.closest('label')?.textContent.startsWith('Freq')), 'a number box opens its number');
  await p.keyboard.type('77'); await p.keyboard.press('Enter'); await p.evaluate(() => document.activeElement.blur()); await wait(80);
  ok(await E('g.freq') === 77 || await E('g.freq') > 77, 'typed number: ' + await E('g.freq'));
  // switches
  const sel = (t, v) => p.getByLabel(t, { exact: true }).selectOption(v);
  await sel('Force', '1'); await sel('Method', '1'); await sel('Trace', '4'); await wait(100); ok(await E('g.forcetype===1&&g.rkflag===1&&g.tracetype===4'), 'force, method, trace');
  for (const v of ['0', '2', '1']) { await sel('Friction law', v); await wait(100); ok(await E('g.frictiontype') === +v, 'friction law ' + v); }
  await p.getByLabel('Basins', { exact: true }).check(); await wait(100); ok(await E('g.basinflag') === 1, 'basins on'); await p.getByLabel('Basins', { exact: true }).uncheck(); await wait(100); ok(await E('g.basinflag') === 0, 'basins off');
  await p.getByLabel('Starting number').fill('21286'); await p.keyboard.press('Tab'); await p.selectOption('.x91 select', '7'); await wait(80);
  { const q = new Magnets91({ seed: 21286 }); for (let i = 1; i < 7; i++) { q.key('F3'); q.loop(); } ok(JSON.stringify(q.magnet.slice(0, q.n)) === JSON.stringify(await E('g.magnet.slice(0,g.n)')), 'the clock number places Layout 7'); }
  await p.getByLabel('Speed', { exact: true }).selectOption('3'); await tap('Let go'); await wait(1200); const fast = await E('g.steps'); ok(fast > 20000, 'as fast as it will go: ' + fast);
  ok(await p.getByText('Drawing basins, pass').isVisible(), 'says what it is doing');
  // faults, keys, sound, close
  await p.locator('summary', { hasText: 'Faults of the 1991 program' }).click(); ok(await p.locator('.x91 dt').count() === FAULTS.length && !(await p.locator('.x91').textContent()).includes('[object'), 'fault list');
  await p.selectOption('.x91 select', '2'); await p.locator('.x91 canvas').focus(); await key('Alt+v', 'Enter'); await wait(150); ok(await E('g.soundflag') === 1, 'sound on'); await key('F3'); ok(await E('g.confignumber') === 2, 'F3 key');
  await key('CapsLock'); const fr = await E('g.freq'); await key('KeyG'); ok(await E('g.freq') === fr - 1, 'g'); 
  await p.setViewportSize({ width: 390, height: 844 }); await wait(150); ok(await p.evaluate(() => document.querySelector('.x91').scrollWidth <= 390 && document.querySelector('.x91 canvas').width === 480), 'fits a phone');
  await p.locator('.x91 canvas').focus(); await key('Escape'); ok(await p.locator('[data-mode91-open]').count() === 0 && await E('g') === null, 'Escape closes');
  await p.evaluate(() => { mode91.open('REPEL'); }); await wait(100); ok(await p.getByText('REPEL opens without magnets').first().isVisible(), 'opens a file by name');
  await p.evaluate(() => { mode91.dispose(); mode91.open(1); }); ok(await p.locator('.x91').count() === 0, 'dispose');
  ok(errs.length === 0, 'errors: ' + errs); ok(away.length === 0, 'requests: ' + away);
} catch (e) { bad++; console.log('FAIL', e.message); } finally { await b.close(); }
console.log(`${n} checks, ${bad} failed.`); if (n !== EXPECTED) console.log(`expected ${EXPECTED} checks, ran ${n}`);
process.exit(bad || n !== EXPECTED ? 1 : 0);
