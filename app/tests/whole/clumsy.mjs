// node tests/whole/clumsy.mjs [seed]   an impatient visitor on the real page: random presses, buttons, wheel, keys and drags for 45 s, on a desktop and a phone.
// The table must stay in view and lit, nothing may throw, and Start again must bring back a good bed. Prints the seed and the last acts on failure.
import { launch, DESK, PHONE } from '../ui/lib.mjs';
const seed = +(process.argv[2] ?? 1), b = await launch(); let n = 0, bad = 0; const ok = (t, v, m = '') => { n++; if (!v) bad++; console.log(v ? 'ok   ' : 'FAIL ', t, m); };
const dice = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const NO = /1991|Picture|Film|Save|Copy link|Start again|Cancel/;
async function visit(name, opts, s) {
  const p = await (await b.newContext(opts)).newPage(), R = dice(s), acts = [], errs = [], v = opts.viewport, touch = !!opts.hasTouch; p.on('pageerror', e => errs.push(e.message)); await p.goto('http://127.0.0.1:8798/app/index.html'); await p.waitForFunction(() => window.W1?.picture.ready, null, { timeout: 20000 });
  const lit = async () => { const png = 'data:image/png;base64,' + (await p.screenshot({ scale: 'css' })).toString('base64'); return p.evaluate(async s => { const i = await createImageBitmap(await (await fetch(s)).blob()), c = new OffscreenCanvas(64, 36), g = c.getContext('2d'); g.drawImage(i, 0, 0, 64, 36); const d = g.getImageData(0, 0, 64, 36).data; let t = 0; for (let k = 0; k < d.length; k += 4) t += Math.max(d[k], d[k + 1], d[k + 2]); return t / (64 * 36); }, png); };
  const cam = () => p.evaluate(() => { const c = W1.show.cam; return [...c.eye, c.tx, c.tz, c.lens].every(Number.isFinite) && Math.abs(c.tx) < 12 && Math.abs(c.tz) < 12 && Math.hypot(...c.eye) < 60; }); let worst = 999, off = null; const t0 = Date.now();
  while (Date.now() - t0 < 45000 && !off) {
    const x = 20 + R() * (v.width - 40), y = 20 + R() * (v.height - 40), k = R(); let a = ''; { const q = await p.locator('.worlds').boundingBox().catch(() => null); if (q && x > q.x - 4 && y < q.y + q.height + 4) continue; }          // the names of the other worlds: a press there rightly leaves this one
    if (k < .34) { a = `press ${x | 0},${y | 0}`; await (touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y)); }
    else if (k < .68) { const B = p.locator('.mp button:visible'), N = await B.count(), i = Math.floor(R() * N), t = N ? (await B.nth(i).innerText({ timeout: 500 }).catch(() => '')).trim() : ''; if (!t || NO.test(t)) continue; a = `button ${t}`; const q = await B.nth(i).boundingBox({ timeout: 500 }).catch(() => null); if (q) await (touch ? p.touchscreen.tap(q.x + q.width / 2, q.y + q.height / 2) : p.mouse.click(q.x + q.width / 2, q.y + q.height / 2)); }
    else if (k < .86 && !touch) { const d = R() < .6 ? -400 : 400, m = 1 + (R() * 8 | 0); a = `wheel ${d} x${m}`; await p.mouse.move(x, y); for (let j = 0; j < m; j++) await p.mouse.wheel(0, d); }
    else { const key = ['n', 'e', 'p', 'm', 'z', ' ', 'Escape'][R() * 7 | 0]; a = `key ${key}`; await p.keyboard.press(key); }
    acts.push(a); await p.waitForTimeout(80 + R() * 700); if (!await cam()) off = 'camera'; if (acts.length % 6 === 0) { const l = await lit(); worst = Math.min(worst, l); if (l < 30) { await p.waitForTimeout(2500); if (await lit() < 30) off = `dark ${l.toFixed(0)}`; } }
  }
  ok(`${name}: ${acts.length} acts, the table stays in view and lit`, !off && acts.length > 25, `darkest ${worst.toFixed(0)} seed ${s}${off ? ` ${off} after: ${acts.slice(-8).join(' | ')}` : ''}`); if (off) await p.screenshot({ path: `${process.argv[3] ?? '/tmp'}/clumsy_${name}.png` });
  await p.evaluate(() => W1.mode91?.close?.()).catch(() => {}); await p.keyboard.press('Escape'); await p.keyboard.press('0'); await p.waitForTimeout(3500); const l = await lit(); ok(`${name}: Start again gives a good bed`, l > 60 && await cam(), l.toFixed(0)); ok(`${name}: no errors`, !errs.length, errs[0]); await p.close();
}
for (const r of await Promise.allSettled([visit('desktop', DESK, seed), visit('phone', PHONE, seed + 1000)])) if (r.status === 'rejected') ok('stopped', false, r.reason.message.split('\n')[0]);
await b.close(); console.log(`${n - bad} of ${n} passed (6 expected)`); process.exit(bad || n !== 6 ? 1 : 0);
