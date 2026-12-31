// The explorer's dives: open, wait four seconds, press the same spot, wait for the landing, press again. After each landing, what is on the screen is held to the 64-bit model, dot by dot: black where the set is, sand where it is not.
// node dive.mjs X Y PRESSES [PREFIX]. Alone on the chip, through tools/slot.py. APP=app_man1 must fail.
import { launch, page, tally, truth, laidInFull } from './lib.mjs'; import fs from 'fs';
const [X, Y, N] = process.argv.slice(2, 5).map(Number), out = process.argv[5], b = await launch(), { ok, end } = tally(N + 3);
try { const { p, errs } = await page(b); await p.waitForTimeout(4000); let w = 10, slow = 0; const log = [];
  for (let i = 1; i <= N; i++) { const t0 = Date.now(); await p.mouse.click(X, Y); const landed = await p.waitForFunction(old => { const P = T.world.parts; if (P.path === window.OLD && !/deep|Nothing|No copy/.test(P.words)) return false; return !P.busy && (P.path === window.OLD || P.s >= P.path.seconds + .3); }, null, { timeout: 45000 }).then(() => true, () => false), took = (Date.now() - t0) / 1e3; slow = Math.max(slow, took);
    await laidInFull(p);
    const png = await p.screenshot(); if (out) fs.writeFileSync(`${out}_${i}.png`, png);
    const r = await truth(p, png); await p.evaluate(() => { window.OLD = T.world.parts.path; }); 
    ok(`press ${i}: the picture agrees with the model`, landed && r.agree > .85 && r.bare < .05 && r.w < w / 2, `${took.toFixed(0)} s, width ${r.w.toExponential(1)}, ${r.id} ${r.period}, black by the model ${r.set.toFixed(2)}, on the screen ${r.dark.toFixed(2)}, ${(100 * r.agree).toFixed(0)}% agree, bare ${r.bare.toFixed(2)} “${r.words}” ${landed ? '' : `not landed: ${r.s} of ${r.of}`}`); w = r.w; }
  ok('each press lands within 14 s', slow < 14, slow.toFixed(1)); ok(N < 4 ? '(too few presses to ask for 1e-9)' : 'down past 1e-9', w < 1e-9 || N < 4, w); ok('no errors', !errs.length, errs[0]);
} catch (e) { ok('stopped', false, e.message.split('\n')[0]); } finally { await b.close(); } process.exit(end());
