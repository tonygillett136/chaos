// node tests/whole/tentimes.mjs            opens and closes the world ten times on one page, with a press, sound and a map question each time, and counts what is left. Under a minute.
// node tests/whole/tentimes.mjs --faults   leaves out one act of tidying at a time and shows that the count meant for it goes up
// It counts at the browser's own doors: buffers and textures made and destroyed, listeners, workers, sound, timers that repeat, frames asked for, elements. Cannot see: memory the browser keeps for itself; a phone.
import { launch, DESK } from '../ui/lib.mjs'; import { watch } from './watch.mjs';
const b = await launch(), URL = 'http://127.0.0.1:8798/app/index.html', ROUNDS = 10;
async function visit(edit, rounds = ROUNDS) {
  const p = await (await b.newContext(DESK)).newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); await p.addInitScript(watch);
  if (edit) await p.route(u => u.pathname.endsWith(edit[0]), async r => { const s = await r.fetch(), t = await s.text(); if (!t.includes(edit[1])) errs.push('nothing to break in ' + edit[0]); await r.fulfill({ response: s, body: t.replace(edit[1], () => edit[2]) }); });
  await p.goto(URL); await p.waitForFunction(() => window.W1?.picture.ready, null, { timeout: 20000 });
  const count = () => p.evaluate(async () => { const f = COUNT.frames; await new Promise(r => setTimeout(r, 350)); return { MB: +(COUNT.bytes / 1e6).toFixed(1), things: COUNT.things, listeners: COUNT.listeners, workers: COUNT.workers, sounds: COUNT.sounds, repeats: COUNT.repeats, frames: COUNT.frames - f, elements: document.querySelectorAll('body *').length }; });
  await p.evaluate(OPEN.first); const start = await count(), open = [], shut = [], slow = [];
  for (let i = 0; i < rounds; i++) {
    const t0 = Date.now(); await p.evaluate(OPEN.open); await p.waitForFunction(() => window.W1?.picture.ready, null, { timeout: 20000 }); slow.push(Date.now() - t0);
    await p.locator('.mp').getByText('Sound', { exact: true }).last().click(); await p.waitForTimeout(150); const k = await p.evaluate(() => W1.store.state.starts.length); await p.mouse.click(...await p.evaluate(() => W1.picture.project(1.2, 1.4))); await p.waitForFunction(k => W1.store.state.starts.length > k, k, { timeout: 5000 });
    await p.evaluate(() => { W1.experiments.precision({ x: 1.2, y: 1.4 }, W1.store.state.rules).catch(() => { }); }); await p.waitForTimeout(150 + 90 * i); open.push(await count()); await p.evaluate(OPEN.close); await p.waitForTimeout(100); shut.push(await count());
  }
  await p.context().close(); return { start, open, shut, slow, errs };
}
/** How this page opens and closes its world. */
const OPEN = {
  // One graphics device is kept throughout, as the host keeps it from world to world: were it closed each time, what a world forgot to give back would go with it, unseen.
  first: async () => { W1.close(); const { createDevice } = await import('/app/src/engine/gpu/device.js'); window.DEVICE = createDevice({ canvas: document.getElementById('bed'), furnish() { }, onFail(w, e) { console.error(w, e); } }); await DEVICE.start(); },
  open: async () => {
    const { world } = await import('/app/src/worlds/pendulum/world.js'), experiments = await import('/app/src/worlds/pendulum/model/experiments.js'), w = await world.open({ canvas: document.getElementById('bed'), root: document.getElementById('controls'), link: '', gpu: DEVICE.gpu, arriving: null, calm: false, old: null, onFail(k, e) { console.error(k, e); } });
    let on = true, last = performance.now(); const go = t => { if (!on) return; requestAnimationFrame(go); w.frame(Math.min(.05, Math.max(0, (t - last) / 1000))); last = t; }; requestAnimationFrame(go); window.W1 = { ...w.parts, experiments, stop() { on = false; w.dispose(); } };
  },
  close: () => { W1.stop(); window.W1 = null; },
};
const KINDS = { MB: 'graphics memory', things: 'buffers and textures', listeners: 'listeners on the page', workers: 'workers', sounds: 'sound', repeats: 'repeating timers', frames: 'frames asked for', elements: 'elements' };
const left = v => Object.keys(KINDS).filter(k => v.shut.some(s => s[k] > v.start[k]));
const FAULTS = [
  ['MB', ['pendulum/world.js', 'experiments.stopAll(); picture.dispose();', 'experiments.stopAll();'], 'the picture is not put away'],
  ['things', ['picture/picture.js', 'scope?.free();', ''], 'the picture stops but gives nothing back'],
  ['workers', ['pendulum/world.js', 'experiments.stopAll(); picture', 'picture'], 'the worker is left running'],
  ['sounds', ['pendulum/world.js', 'sound.dispose?.();', ''], 'the sound is left open'],
  ['listeners', ['ui/ui.js', 'ac.abort(); G.dispose()', 'G.dispose()'], 'the controls go on listening'],
  ['elements', ['ui/ui.js', 'box.remove(); css', 'css'], 'the controls stay on the page'],
  ['frames', ['ui/ui.js', 'dispose() { dead = true; stopJob(); films.dispose(); ac.abort(); G.dispose(); cancelAnimationFrame(raf);', 'dispose() { stopJob(); films.dispose(); ac.abort(); G.dispose();'], 'the controls go on asking for frames'],
];
let n = 0, bad = 0; const ok = (t, v, more = '') => { n++; if (!v) bad++; console.log(v ? 'ok   ' : 'FAIL ', t, more); }; let want;
if (process.argv.includes('--faults')) { want = FAULTS.length; for (const [k, edit, what] of FAULTS) { const v = await visit(edit, 2).catch(e => ({ errs: ['stopped: ' + e.message.slice(0, 200)], start: {}, shut: [] })), l = left(v); ok(`planted: ${what}`, l.includes(k) && !v.errs.some(e => /nothing to break|stopped/.test(e)), `left over: ${l.join(', ') || 'nothing'} ${v.errs[0] ?? ''}`); } }
else {
  want = 11; const v = await visit(), o = v.open.at(-1); console.log('before', JSON.stringify(v.start), '\nopen  ', JSON.stringify(o), '\nafter ', JSON.stringify(v.shut.at(-1)));
  ok('the case is a real one: an open world holds memory, a worker, sound, listeners and frames', o.MB > 100 && o.workers > 0 && o.sounds > 0 && o.listeners > v.start.listeners + 5 && o.frames > 10);
  for (const [k, t] of Object.entries(KINDS)) ok(`${ROUNDS} times opened and closed, back to the start each time: ${t}`, v.shut.every(s => s[k] <= v.start[k]), v.shut.map(s => s[k]).join(' '));
  ok('the last opening is about as quick as the first', v.slow.at(-1) < 1.6 * v.slow[0] + 500, v.slow.join(' ')); ok('no errors', !v.errs.length, v.errs.slice(0, 2).join(' | '));
}
await b.close(); console.log(`${n - bad} of ${n} passed (${want} expected)`); process.exit(bad || n !== want ? 1 : 0);
