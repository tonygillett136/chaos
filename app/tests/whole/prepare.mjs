// node tests/whole/prepare.mjs [--faults]   the preparer (engine/prepare.js) when the graphics device is lost at any moment of its work, and again .1 s after it is back. No browser: worlds, device and host are stand-ins, but the preparer is the real one.
// What must hold: `prepare` is never called without the living device, and nothing is reported. Cannot see: that the page comes back and other worlds open; tests/whole/worlds.mjs `losses` does that in the real page.
import { readFileSync } from 'node:fs';
const FILE = process.env.FILE ?? new URL('../../src/engine/prepare.js', import.meta.url), text = readFileSync(FILE, 'utf8'), nap = t => new Promise(r => setTimeout(r, t)); let loose = 0; process.on('unhandledRejection', () => { loose++; });
/** Lose the device at event number k (0: never). An event is the start or the end of a load, of a prepare or of a build. */
async function visit(create, k) {
  let gpu = { n: 1 }, n = 0, at = '', lost = 0; const errors = [], asked = [];
  const lose = () => { gpu = null; lost++; setTimeout(() => { gpu = { n: ++n }; if (lost === 1) setTimeout(lose, 100); }, 30); }; let e = 0; const event = what => { if (++e === k) { at = what; lose(); } };
  const world = name => ({ load: async () => { event(`${name} load begins`); await nap(2); event(`${name} load ends`); return { world: { async prepare(g) { asked.push([name, !!g, g === gpu && !!g]); event(`${name} prepare begins`); const { n } = g; await nap(2); event(`${name} prepare ends`); return [0, 1].map(i => async () => { event(`${name} build ${i} begins`); await nap(2); event(`${name} build ${i} ends`); return n; }); } } }; } });
  const names = ['a', 'b', 'c'], p = create({ worlds: Object.fromEntries(names.map(n => [n, world(n)])), skip: () => false, idle: () => true, gpu: () => gpu, late: () => 0, onError: x => errors.push(x.message), start: 5, pause: 3 });
  for (let t = 0; t < 120 && !(['done', 'stopped', 'gave up'].includes(p.state)); t++) await nap(5); if (k) await nap(200); const state = p.state; p.dispose(); await nap(10); return { k, at, state, built: p.built, events: e, bad: [...errors.map(x => `reported: ${x}`), ...asked.filter(a => !a[2]).map(a => `${a[0]} was asked with ${a[1] ? 'a lost device' : 'no device'}`)] };
}
async function check(source) { const { createPreparer } = await import('data:text/javascript,' + encodeURIComponent(source + `\n//${Math.random()}`)); loose = 0; const calm = await visit(createPreparer, 0), all = await Promise.all(Array.from({ length: calm.events }, (_, i) => visit(createPreparer, i + 1))), bad = all.filter(r => r.bad.length || !r.at); return { ok: calm.state === 'done' && calm.built === 6 && !calm.bad.length && calm.events === 24 && !bad.length && !loose, tried: all.length, bad, calm, loose }; }
const FAULTS = [['.load(); if (!await clear()) return;', '.load();', 'the device is used without looking again after the load']]; let failed = 0;
const say = (ok, t) => { if (!ok) failed++; console.log(ok ? 'ok  ' : 'FAIL', t); }, r = await check(text), show = r => r.bad.slice(0, 4).map(b => `${b.at}: ${b.bad.join(', ')}`).join('; ');
say(r.ok, `device lost twice at each of ${r.tried} moments: ${r.bad.length} went wrong. ${show(r)}`);
if (process.argv.includes('--faults')) for (const [from, to, what] of FAULTS) { if (!text.includes(from)) { say(false, `nothing to break: ${what}`); continue; } const q = await check(text.replace(from, () => to)); say(!q.ok, `planted: ${what} -> ${q.bad.length} of ${q.tried} went wrong. ${show(q)}`); }
process.exit(failed ? 1 : 0);
