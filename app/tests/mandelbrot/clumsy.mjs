// An impatient visitor: random presses, buttons, keys, pages and typing, on a desktop and a phone. The picture must come back lit, nothing may throw, no number may go bad. node clumsy.mjs [seed] [seconds]. Through tools/slot.py.
import { launch, page, tally, lit, DESK, PHONE } from './lib.mjs';
const seed = +(process.argv[2] ?? 1), LONG = +(process.argv[3] ?? 40) * 1e3, b = await launch(), { ok, end } = tally(6), dice = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
async function visit(name, opts, s) {
  const { p, errs, c } = await page(b, opts), R = dice(s), v = opts.viewport, touch = !!opts.hasTouch, acts = [], seen = new Set(), t0 = Date.now(); let off = null, deepest = 9;
  while (Date.now() - t0 < LONG && !off) {
    const k = R(), x = 20 + R() * (v.width - 40), y = 20 + R() * (v.height - 40); let a;
    if (k < .4) { a = `press ${x | 0},${y | 0}`; await (touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y)); }
    else if (k < .72) { if (!touch) await p.mouse.move(x, y); const B = p.locator('.md button:visible:enabled'), i = Math.floor(R() * await B.count()), q = B.nth(i); a = 'button ' + await q.innerText({ timeout: 400 }).catch(() => '?'); await (touch ? q.tap({ timeout: 700 }) : q.click({ timeout: 700 })).catch(() => { }); }
    else if (k < .82) { a = 'page'; await p.locator('.md select:visible').first().selectOption({ index: R() * 4 | 0 }, { timeout: 400 }).catch(() => { }); }
    else if (k < .9) { const F = p.locator('.md input:visible'), n = await F.count(), i = R() * n | 0, t = ['0.3', '-1.75', '1e-9', 'x', '', '9e99', '-0.1', '500'][R() * 8 | 0]; a = `type ${t} into ${i}`; if (n) { await F.nth(i).fill(t, { timeout: 400 }).catch(() => { }); await p.keyboard.press('Enter'); } }
    else { const q = ['Escape', ' ', 'ArrowUp', 'Meta+z', 'Meta+Shift+z', 'Tab'][R() * 6 | 0]; a = 'key ' + q; await p.keyboard.press(q); }
    acts.push(a); await p.waitForTimeout(80 + R() * 900); const q = await p.evaluate(() => { const q = T.world.parts, v = q.path.view(q.s); return { good: [v.w, v.ox, v.oy, ...v.bands, q.s, q.dim].every(Number.isFinite), w: v.w, mode: q.mode }; }); seen.add(q.mode); deepest = Math.min(deepest, q.w); if (!q.good) off = 'a number went bad';
  }
  ok(`${name}: ${acts.length} acts, every number sound`, !off && acts.length > 20, `seed ${s}, deepest ${deepest.toExponential(1)}, saw ${[...seen]}${off ? ` ${off} after ${acts.slice(-8).join(' | ')}` : ''}`);
  await p.keyboard.press('Escape'); await p.evaluate(() => T.world.parts.dipTo(T.world.parts.begin)); await p.waitForTimeout(2500); const l = await lit(p); ok(`${name}: From the start brings the picture back`, l.mean > 20 && l.vary > 12, JSON.stringify(l) + (l.vary > 12 ? '' : ' after ' + acts.slice(-10).join(' | '))); ok(`${name}: no errors`, !errs.length, errs[0]); await c.close();
}
for (const [n, o, s] of [['desktop', DESK, seed], ['phone', PHONE, seed + 1000]]) await visit(n, o, s).catch(e => ok('stopped', false, e.message.split('\n')[0])); await b.close(); process.exit(end());
