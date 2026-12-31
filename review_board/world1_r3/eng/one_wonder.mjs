// node tests/whole/wonder.mjs   the visitor's own fork, fall and landing, on the real page with real presses. About a minute.
// Swings are wound forward between presses; the presses, buttons and the fall itself run at their own pace.
import { launch, DESK } from '/Volumes/SSD1/code/research/chaos/app_r3/tests/ui/lib.mjs';
const b = await launch(), URL = 'http://127.0.0.1:8798/app_r3/index.html'; let n = 0, bad = 0; const ok = (t, v, more = '') => { n++; if (!v) bad++; console.log(v ? 'ok   ' : 'FAIL ', t, more); };
const page = async () => { const p = await (await b.newContext(DESK)).newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); await p.goto(URL); await p.waitForFunction(() => window.W1?.picture.ready, null, { timeout: 20000 }); await p.waitForTimeout(500); return p; };
const starts = p => p.evaluate(() => W1.store.state.starts.length), more = (p, k) => p.waitForFunction(k => W1.store.state.starts.length > k, k, { timeout: 5000 }).then(() => true, () => false);
const press = async (p, x, y) => { const k = await starts(p); await p.mouse.click(...await p.evaluate(([x, y]) => W1.picture.project(x, y), [x, y])); return more(p, k); };
const tap = async (p, x, y) => { const k = await starts(p); await p.mouse.click(x, y); return more(p, k); };   // a place on the screen, as a hand would
const wind = p => p.evaluate(() => { let k = 0; while (k++ < 4000 && W1.sim.runs.some(r => !r.done)) W1.sim.advance(1.55 / 60); });
const button = (p, t) => p.locator('.mp').getByText(t, { exact: true }).first();
const moved = [];
/** A fresh page, one press at once, real pace: how far the offer travels in the 3 s after it can first be seen at rest. Off the screen counts as 999. */
async function steady(old, x, y) {
  const p = await page(); await press(p, x, y); const d = await p.evaluate(async () => {
    const at = () => { const e = [...document.querySelectorAll('.mp button')].find(e => e.textContent === 'Almost the same'), r = e?.getBoundingClientRect(); return e?.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) ? [r.x, r.y] : null; }, nap = t => new Promise(r => setTimeout(r, t));
    for (let k = 0; k < 400 && !W1.sim.runs.every(r => r.done); k++) await nap(100); await nap(600); const a = at(); let far = a ? 0 : 999; for (let k = 0; k < 30 && a; k++) { await nap(100); const q = at(); far = Math.max(far, q ? Math.hypot(q[0] - a[0], q[1] - a[1]) : 999); } return Math.round(far); });
  moved.push(d); await p.close(); return d;
}
async function forks() {
  const p = await page(), at = [[930, 260], [300, 250], [1010, 440], [420, 560], [700, 330], [240, 420], [900, 520], [450, 180], [640, 520], [1080, 300]]; let split = 0, told = 0; const missed = [];
  for (const [x, y] of at) {
    if (!await tap(p, x, y)) { missed.push(`press ${x},${y}`); continue; } await wind(p); await p.waitForTimeout(700); const k = await starts(p);
    if (!await button(p, 'Almost the same').click({ timeout: 4000 }).then(() => true, () => false) || !await more(p, k)) { missed.push(`offer ${x},${y}`); continue; }
    const two = await p.evaluate(() => W1.store.state.starts.slice(-2).map(s => s.id));   // the pair waits a moment before it is let go
    await p.waitForFunction(two => two.every(i => W1.sim.runs.some(r => r.id === i)), two, { timeout: 8000 }).catch(() => {}); await wind(p); await p.waitForFunction(() => /, not /.test(document.querySelector('.mp-line')?.innerText ?? ''), null, { timeout: 3000 }).catch(() => {});
    const r = await p.evaluate(two => two.map(i => W1.sim.runs.find(r => r.id === i)?.end), two), line = await p.evaluate(() => document.querySelector('.mp-line')?.innerText ?? ''); if (r.every(e => e != null) && r[0] !== r[1]) split++; else missed.push(`same ending ${x},${y}`); if (/, not /.test(line)) told++;
  }
  ok('ten scattered presses: at least 8 split', split >= 8, `${split} of 10 ${missed.join('; ')}`); ok('and the words say which ending it was not', told >= split && told > 0, `${told}`); ok('the offer stands still when it appears: under 8 px in its first 3 s', [await steady(p, 1.2, 1.4), await steady(p, -.6, -1.7)].every(d => d < 8), moved.join(' and ') + ' px'); ok('forks: no errors', !p.errs.length, p.errs[0]); await p.close();
}
async function falls() {
  const p = await page(); await press(p, 1.2, 1.4); await wind(p); await p.waitForTimeout(700); await button(p, 'The whole map').click(); await p.waitForTimeout(2500);
  await button(p, 'Fall in').click({ timeout: 8000 }); const began = await p.waitForFunction(() => W1.show.falling, null, { timeout: 8000 }).then(() => true, () => false); ok('Fall in begins a fall', began);
  const over = await p.waitForFunction(() => !W1.show.falling, null, { timeout: 30000 }).then(() => true, () => false), v = await p.evaluate(() => W1.store.state.view); ok('it ends, much closer, where it is still rich', over && v.w > 0 && v.w <= .11, JSON.stringify(v));
  await p.waitForTimeout(1500); const k = await starts(p), s = p.viewportSize(); await p.mouse.click(s.width / 2, s.height * .45); ok('a press while zoomed lets go', await more(p, k));
  const away = await p.waitForFunction(() => W1.show.landing, null, { timeout: 15000 }).then(() => true, () => false); ok('the view goes to the landing', away); await p.waitForTimeout(150); ok('no offer slides past meanwhile', await p.evaluate(() => W1.show.landing && document.querySelector('.mp-tags').classList.contains('off'))); await wind(p);
  const back = await p.waitForFunction(w => !W1.show.landing && W1.store.state.view.w === w, v.w, { timeout: 25000 }).then(() => true, () => false); ok('and comes back to the same place', back); ok('fall: no errors', !p.errs.length, p.errs[0]); await p.close();
}
for (const r of [...await Promise.allSettled([forks()]), ...await Promise.allSettled([falls()])]) if (r.status === 'rejected') ok('stopped', false, r.reason.message.split('\n')[0]);
await b.close(); const EXPECT = 11; console.log(`${n - bad} of ${n} passed (${EXPECT} expected)`); process.exit(bad || n !== EXPECT ? 1 : 0);
