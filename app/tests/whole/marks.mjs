// node tests/whole/marks.mjs [--faults]   no sign pressed round a magnet is cut by the edge of the window, at 390, 740 and 900 wide
// The view of two weights depends on where they start. The starts below are the worst of 400 spread over the bed, at the usual strength; the two at 390 need a camera that steps back more than 13%.
// Known and accepted: with the magnets at full strength a sign can be cut at the edge, with two weights, and after a pair when the strength is then raised,
// because the camera makes no mound more than 15% smaller. Three such cases are measured here, and none may be cut by more than KNOWN: what it was on 31 December 2026 (34, 38 and 70 px) and 10 px more.
import { launch } from '../ui/lib.mjs'; const b = await launch(); let failed = 0, n = 0; const say = (v, t) => { n++; if (!v) failed++; console.log(v ? 'ok  ' : 'FAIL', t); };
const SIZES = { 390: [390, 844, true], 740: [740, 900, true], 900: [900, 700, false] }, OPENING = [-1.41308, .98321], KNOWN = { 390: { rest: -44, two: -48 }, 900: { rest: -80 } }, WORST = { 390: [[-.6429, -.4978], [-.7183, -.2291]], 740: [[1.3114, .025], [.7091, .8662]], 900: [[-.7453, 1.6065], [-.3926, 1.5388]] };
async function open(size, fault) {
  const [w, h, touch] = SIZES[size], p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: touch, isMobile: touch })).newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  if (fault) await p.route('**/pendulum/show/show.js', async r => { const q = await r.fetch(), t = await q.text(); if (t.split(fault[0]).length !== 2) throw Error('nothing to break: ' + fault[0]); await r.fulfill({ response: q, body: t.replace(fault[0], () => fault[1]) }); });
  await p.goto('http://127.0.0.1:8798/app/index.html'); await p.waitForFunction(() => window.HOST?.world?.ready && window.W1, null, { timeout: 40000 }); await p.mouse.click(w / 2, h * .45); await p.waitForTimeout(700); return p;
}
/** How near to the edge, in pixels, the nearest sign comes, measured to a circle round it. Below 0 it is cut. */
const near = p => p.evaluate(async () => { const { signsOf } = await import('/app/src/worlds/pendulum/show/frame.js'), o = signsOf(W1.store.state.rules).map(q => W1.picture.project(q[0], q[2])); return Math.round(Math.min(...o.map(q => q ? Math.min(q[0], innerWidth - q[0], q[1], innerHeight - q[1]) : -999))); });
/** A weight let go exactly at x, y, then "Try a tiny change". */
async function two(p, [x, y]) {
  const had = await p.evaluate(([x, y]) => { W1.sim.clear?.(); W1.store.commit('let go', s => { s.starts.push({ id: s.starts.reduce((a, q) => Math.max(a, Number(q.id) || 0), 0) + 1, x, y, vx: 0, vy: 0, r: W1.store.rulesKey(s.rules) }); }); return W1.store.state.starts.length; }, [x, y]);
  await p.keyboard.press('p'); const went = await p.waitForFunction(n => W1.store.state.starts.length === n + 1 && W1.store.state.starts.at(-1).tag?.startsWith('pair:'), had, { timeout: 9000 }).then(() => true, () => false); await p.waitForTimeout(5500); return went ? near(p) : null;
}
const strongest = p => p.evaluate(() => { W1.sim.clear?.(); W1.store.commit('strength', s => { for (const m of s.rules.magnets) m.q = 2.2; }); });
if (process.argv.includes('--faults')) {
  const NONE = ['whole(v, s.must,', '(v => v)(v, s.must,'], LESS = ['LEAST = .85', 'LEAST = .87'], NEARER = ['fits.set(s, v); }', 'fits.set(s, v = v.map((q, i) => i === 5 ? q * 1.15 : q)); }'];
  { const p = await open(390, LESS), r = []; for (const s of WORST[390]) r.push(await two(p, s)); say(r.every(v => v !== null && v < 0), `planted at 390: the camera steps back 13% at most -> ${r} px`); await p.context().close(); }
  for (const size of [390, 740, 900]) { const p = await open(size, NONE), r = []; for (const s of WORST[size]) r.push(await two(p, s)); say(r.every(v => v !== null && v < 0), `planted at ${size}: the camera does not step back -> ${r} px`); if (KNOWN[size]) { await strongest(p); await p.waitForTimeout(7500); const q = await near(p); say(q < KNOWN[size].rest, `planted at ${size}, strength raised after two pairs: the camera does not step back -> ${q} px, below ${KNOWN[size].rest}`); } await p.context().close(); }
  { const p = await open(900, NONE); await strongest(p); await p.waitForTimeout(7500); const r = await near(p); say(r < 0, `planted at 900, strongest magnets at rest: the camera does not step back -> ${r} px`); await p.context().close(); }
  { const p = await open(390, NEARER); await strongest(p); await p.waitForTimeout(7500); const r = await two(p, OPENING); say(r !== null && r < KNOWN[390].two, `planted at 390, strongest magnets, two weights from the opening's place: every view 15% nearer -> ${r} px, below ${KNOWN[390].two}`); await p.context().close(); }
} else for (const size of Object.keys(SIZES)) {
  const p = await open(size); for (const s of WORST[size]) { const r = await two(p, s); say(r !== null && r >= 0, `${size}, usual strength, two weights from ${s}: every sign is whole, nearest ${r} px`); }
  if (KNOWN[size]) {
    const known = KNOWN[size]; await strongest(p); await p.waitForTimeout(7500); { const r = await near(p); say(r >= known.rest, `${size}, known case, strength raised after two pairs: nearest ${r} px, at worst ${known.rest} allowed`); }
    const f = await open(size); await strongest(f); await f.waitForTimeout(7500); { const r = await near(f); say(r >= 0, `${size}, strongest magnets at rest on a fresh page: every sign is whole, nearest ${r} px`); }
    const r = await two(f, OPENING), least = known.two ?? 0; say(r !== null && r >= least, `${size}, strongest magnets, two weights from the opening's place${known.two ? ', known case' : ''}: nearest ${r} px, at worst ${least} allowed`); p.errs.push(...f.errs); await f.context().close();
  }
  say(!p.errs.length, `${size}: no errors ${p.errs}`); await p.context().close();
}
const due = process.argv.includes('--faults') ? 8 : 15; console.log(`${n} checks, ${failed} failed`); await b.close(); process.exit(failed || n !== due ? 1 : 0);
