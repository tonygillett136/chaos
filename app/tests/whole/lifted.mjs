// node tests/whole/lifted.mjs   no ball, no trench: once a ball is lifted off, nothing more is ploughed along its way. Half a minute, on the real page.
// A ball is counted as finished when it can no longer leave its hill, but circles on for about 7 s. Found by Tony, 30 Dec: a press in that time lifted it, and its trench drew itself.
// It reads the pieces of furrow really sent to the graphics chip. Cannot see: how the end of such a trench looks. PAGE=app_r5 shows it failing on the copy Tony had.
import { launch, DESK } from '../ui/lib.mjs';
const b = await launch(), URL = `http://127.0.0.1:8798/${process.env.PAGE ?? 'app'}/index.html`; let n = 0, bad = 0; const ok = (t, v, more = '') => { n++; if (!v) bad++; console.log(v ? 'ok   ' : 'FAIL ', t, more); };
const p = await (await b.newContext(DESK)).newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
await p.addInitScript(() => { const was = GPUQueue.prototype.writeBuffer; window.laid = []; GPUQueue.prototype.writeBuffer = function (buf, o, d, a, len) { if (buf.size === 480000 && len % 5 === 0) { for (let i = 0; i < len; i += 5) laid.push(d[i + 2], d[i + 3]); } return was.apply(this, arguments); }; });
await p.goto(URL); await p.waitForFunction(() => window.W1?.picture.ready, null, { timeout: 20000 }); await p.waitForTimeout(500);
const press = async (x, y) => { const k = await p.evaluate(() => W1.store.state.starts.length); await p.mouse.click(...await p.evaluate(([x, y]) => W1.picture.project(x, y), [x, y])); await p.waitForFunction(k => W1.store.state.starts.length > k, k, { timeout: 5000 }); };
const wipes = () => p.evaluate(() => { laid.length = 0; });
/** Pieces laid so far on the part of the first ball's way after step `from`. */
const along = from => p.evaluate(from => { const v = W1.store.state.view, s = (v.w ?? 10.032) / 10.032, P = window.A.path, ends = new Set(); for (let i = from; i < P.length / 2; i++) ends.add(Math.fround((P[2 * i] - v.x) / s) + ',' + Math.fround((P[2 * i + 1] - v.y) / s)); let c = 0; for (let i = 0; i < laid.length; i += 2) if (ends.has(laid[i] + ',' + laid[i + 1])) c++; return c; }, from);
await press(1.2, 1.4); await p.waitForFunction(() => W1.sim.runs.length > 0 && W1.sim.runs.at(-1).start.x > .9, null, { timeout: 8000 }); await p.evaluate(() => { window.A = W1.sim.runs.at(-1); });
await p.waitForTimeout(600); const early = await along(0); ok('the test can see a ball ploughing', early > 20, `${early} pieces`);
await p.waitForFunction(() => A.done, null, { timeout: 40000 }); await p.waitForTimeout(200); const beat = await p.evaluate(() => A.path.length / 2); await p.waitForTimeout(400); ok('a finished ball still on show ploughs on as it settles', await along(beat) > 5, `${await along(beat)} pieces`);
await press(-1.4, 1.1); await press(1.5, -1.2); await p.waitForTimeout(900);             // two more: the first is lifted in 0.4 s
const from = await p.evaluate(() => A.path.length / 2 + 1), out = await p.evaluate(() => !A.still); await wipes(); await p.waitForTimeout(2500); const grew = await p.evaluate(f => A.path.length / 2 - f, from), after = await along(from), others = await p.evaluate(() => laid.length / 2);
ok('the case is a real one: lifted while still moving, and its hidden way went on', out && grew > 50, `${grew} steps`); ok('the balls on show are still ploughing', others > 50, `${others} pieces`); ok('nothing is laid along the way of the ball that was lifted', after === 0, `${after} pieces`);
// A change of view lays every furrow again: the hidden part must stay hidden then too.
await wipes(); await p.evaluate(() => { W1.picture.setView({ ...W1.store.state.view, w: 10.0320001 }); }); await p.waitForTimeout(500);
const again = await p.evaluate(f => { const P = A.path, s = 10.0320001 / 10.032, v = W1.store.state.view, hit = i => { const x = Math.fround((P[2 * i] - v.x) / s), y = Math.fround((P[2 * i + 1] - v.y) / s); for (let k = 0; k < laid.length; k += 2) if (Math.abs(laid[k] - x) < 1e-6 && Math.abs(laid[k + 1] - y) < 1e-6) return 1; return 0; }; let old = 0, hid = 0; for (let i = 10; i < 60; i++) old += hit(i); for (let i = f; i < f + 50; i++) hid += hit(i); return [old, hid]; }, from);
ok('laid again for a new view: the part it ploughed comes back', again[0] > 40, `${again[0]} of 50`); ok('and the part it never ploughed does not', again[1] === 0, `${again[1]} of 50`);
await p.screenshot({ path: '/private/tmp/claude-501/s/596039168403/scratchpad/lifted_' + (process.env.PAGE ?? 'app') + '.png' });
ok('no errors', !errs.length, errs[0]); await b.close(); console.log(`${n - bad} of ${n}`); process.exit(bad || n !== 8 ? 1 : 0);
