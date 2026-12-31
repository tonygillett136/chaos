// node tests/x1991/magnets91.test.mjs      Our 1991 engine against pictures of the real MAGNETX.EXE, whole screens, exact.
// Cannot see: speed, sound, the menus, a mouse (the real one could only be driven by keys here), a different floating-point
// chip (DOSBox works in 64 bits; a real 387 kept 80), or anything in between the pictures.
import fs from 'fs'; import path from 'path';
import { replay, readPng, diff, HERE, CAPS } from './replay.mjs';
import { Probe } from './probe.mjs';
import { findSeed } from './seed.mjs';
import { Magnets91, distance } from '../../src/worlds/pendulum/x1991/magnets91.js';
import { FILES } from '../../src/worlds/pendulum/x1991/data91.js';
import { FAULTS } from '../../src/worlds/pendulum/x1991/faults91.js';
const ROOT = path.join(HERE, '../../..'), OLD = path.join(ROOT, 'reference/captures/magnetx');
let n = 0, bad = 0; const ok = (c, what) => { n++; if (!c) { bad++; console.log('FAIL', what); } };
const EXPECTED = 175;

// 1. Every stopped picture, replayed with the step counts found once by search. seed: read off the magnets.
const RUNS = JSON.parse(fs.readFileSync(path.join(HERE, 'found.json'), 'utf8'));
let steps = 0, pics = 0;
for (const [name, r] of Object.entries(RUNS)) { const out = replay(name, r); for (const q of out.rows) { ok(q.diff === 0, `${q.shot}: ${q.diff} pixels differ`); pics++; steps = Math.max(steps, q.steps); } }

// 2. Guards must fail on planted faults: each breaks one rule, and the named replay must then differ somewhere.
const broken = (name, methods) => { class B extends Magnets91 {} Object.assign(B.prototype, methods); const r = RUNS[name]; return replay(name, { ...r, make: o => new B(o) }).rows.some(q => q.diff > 0); };
const P = Magnets91.prototype;
ok(broken('layout5', { updatespeeds() { P.updatespeeds.call(this); this.deltaxdebt = this.deltaydebt = 0; } }), 'plant: position rounding thrown away');
ok(broken('layout1', { applyFriction() { this.frictiondebtx = this.frictiondebty = 0; P.applyFriction.call(this); } }), 'plant: friction rounding thrown away');
ok(broken('layout4', { applyFriction() { this.frictiondebtx = Math.abs(this.frictiondebtx); P.applyFriction.call(this); } }), 'plant: square friction mended');
ok(broken('walls', { walls() {} }), 'plant: no walls');
ok(broken('layout2', { jxbresen(a, b, c, d, k) { P.jxbresen.call(this, c, -b, a, -d, k); } }) , 'plant: lines misdrawn');
ok(broken('file_POLY', { setuphole1(k) { this.setRad(); P.setuphole1.call(this, k); } }), 'plant: file load mends the inside radius');
ok(broken('physlin', { derivs(x, y) { const f = this.forcetype; this.forcetype = 0; const r = P.derivs.call(this, x, y); this.forcetype = f; return r; } }), 'plant: Physical with the wrong force');
ok(replay('layout2', { ...RUNS.layout2, found: [5, 2644, 13932] }).rows.some(q => q.diff > 0), 'plant: one step too many');   // unseen where the bob has stopped, as in Layout 1's last picture
ok(broken('club', { random() { return 7; } }), 'plant: other random numbers');

// 3. Basins, over up to millions of steps: the real picture must come up exactly, club, magnets, moving bob and all.
const basin = (seed, setup, caps, max, fine = false) => {
  const g = new Probe({ seed }); g.fine = fine; for (let i = 0; i < 3; i++) g.loop(); setup(g); g.watch(caps.map(f => [path.basename(f, '.png'), readPng(f)])); 
  while (!g.basinsDone && g.steps < max) { g.loop(); g.note(); } return g; };
const f3 = k => g => { for (let i = 0; i < k; i++) { g.key('F3'); g.loop(); } g.loop(); g.key('Enter'); };
const cap = f => path.join(CAPS, f + '.png');
{ const g = new Magnets91({ seed: 28531 }); for (let i = 0; i < 6; i++) { g.key('F3'); g.loop(); } g.loop(); ok(diff(g.fb, readPng(cap('b7_wait'))) === 0, 'basins, waiting'); }
{ const g = basin(28531, f3(6), ['b7_a', 'b7_b'].map(cap), 5e9); for (const c of g.caps) ok(c.best === 0, `${c.name}: ${c.best} pixels differ at best`);
  g.key(' '); g.loop(); ok(g.basinsDone && diff(g.fb, readPng(cap('b7_d'))) === 0, 'the finished basins, whole screen, all four passes'); console.log(`finished basins: ${g.steps} steps`); }
for (const c of basin(0, g => { g.loadFile('REAL'); g.loop(); g.key('Enter'); }, ['bR_a', 'bR_b'].map(cap), 1e6).caps) ok(c.best === 0, `${c.name}: ${c.best} pixels differ at best`);
// planted: a round catch instead of a square one
class Round extends Probe { captor() { for (let i = 0; i < this.n; i++) { const m = this.magnet[i]; if (m.charge > 0 && Math.hypot(this.ballx - m.x, this.bally - m.y) < this.xsection) return i; } return -1; } }
{ const g = new Round({ seed: 28531 }); for (let i = 0; i < 3; i++) g.loop(); f3(6)(g); g.watch([['b7_a', readPng(cap('b7_a'))]]); while (g.steps < 9e4) { g.loop(); g.note(); } ok(g.caps[0].best > 0, 'plant: round catch goes unnoticed'); }

// 4. The older captures were taken while the program ran, so a picture may show a half-drawn bob: at most its box, 11 by 9, twice.
const late = (prefix, k, max) => { const fsn = fs.readdirSync(OLD).filter(f => f.startsWith(prefix)).sort(); const g = basin(prefix.includes('basins') ? 22046 : 0, f3(k), fsn.map(f => path.join(OLD, f)), max, true); return g.caps; };
const timed = [...late('tl_layout1', 0, 4484), ...late('tl_layout2', 1, 84000), ...late('tl_basins', 6, 1.8e6)];
for (const c of timed) ok(c.best <= 198, `${c.name}: ${c.best} pixels differ at best, step ${c.at}`);
const exact = timed.filter(c => c.best === 0).length;

// 5. The clock number can be read off a picture, uniquely, and one number explains Layouts 4 and 7 of the same session.
const a = findSeed(readPng(path.join(OLD, 'layout_4.png')), 4), b = findSeed(readPng(path.join(OLD, 'layout_7.png')), 7, 32);
ok(a.length === 1 && b.length === 1 && a[0][0] === b[0][0], `clock numbers ${a} and ${b}`);

// 6. The shipped files were copied without slips.
for (const name in FILES) {
  const t = fs.readFileSync(path.join(ROOT, 'reference/exe/CHAOS', name + '.MFG'), 'latin1'), m = [...t.matchAll(/^Magnet \d+: (-?\d+) (-?\d+) (-?\d+)/gm)].map(q => q.slice(1).map(Number));
  const get = k => +(t.match(new RegExp('^' + k + ': *(-?[\\d.]+)', 'm')) || [])[1];
  ok(JSON.stringify(m) === JSON.stringify(FILES[name].mags) && get('Centerpull') === FILES[name].pull && get('Frequency') === FILES[name].freq && get('Friction') === FILES[name].friction && get('Capture Rad') === FILES[name].cap, name + ' data');
}

// 7. What the fault notes say, checked on the engine.
const fresh = (k = 1, o = {}) => { const g = new Magnets91(o); for (let i = 1; i < k; i++) { g.key('F3'); g.loop(); } g.loop(); return g; };
const lone = (charge = 2) => { const g = fresh(); g.n = 1; g.magnet[0] = { x: 0, y: 239, charge }; g.centerpull = 0; g.frictiontype = 0; g.clubflag = 1; return g; };
const pullAt = d => { const g = lone(); g.magnet[0].x = 0; g.ballx = d; g.bally = 239; g.lively(); return g.speedx; };
ok(pullAt(371) < 0 && pullAt(372) === 0, 'reach'); ok(distance(371, 0) === 368, 'coarse far distance');
{ const coast = s => { const g = lone(); g.n = 0; g.frictiontype = 2; g.friction = 1.4; g.speedx = s; for (let i = 0; i < 60; i++) g.applyFriction(); return Math.abs(g.speedx); }; ok(coast(3000) < 2000 && coast(-3000) === 3000, 'one-way friction'); }
{ const hit = d => { const g = lone(); g.ballx = g.bally = 200; g.clubx = 200 - d; g.cluby = 200; g.swingflag = 1; g.updatespeeds(); return g.speedx; }; ok(hit(100) === 10 * hit(10), 'push grows with distance'); }
const roundTrip = rev => { const g = fresh(2); if (!rev) { g.key('u'); g.loop(); } g.key('Enter'); while (g.steps < 3001) g.loop(); g.key('v'); g.loop(); let miss = 1e9; for (let i = 0; i < 3010; i++) { g.loop(); miss = Math.min(miss, Math.hypot(g.ballx - 119, g.bally - 359)); } return miss; };
ok(roundTrip(true) === 0, 'reversible returns'); ok(roundTrip(false) > 0, 'without the switch it misses');
{ const g = fresh(2); g.key('Enter'); g.loop(); const start = g.fb.slice(); while (g.steps < 3001) g.loop(); g.key('v'); let least = 1e9; for (let i = 0; i < 3010; i++) { g.loop(); least = Math.min(least, diff(g.fb, start)); } ok(least === 2, `going back un-draws the trace, all but one pixel at each end: ${least} left`); }
{ const g = lone(); g.n = 0; g.frictiontype = 1; g.friction = 100; g.speedx = 40000; g.applyFriction(); ok(g.speedx > 0 && Math.abs(g.speedx - 40000) > 9000, `overflow ${g.speedx}`); }
{ const g = fresh(); g.loadFile('REPEL'); ok(g.n === 0, 'REPEL empty'); g.loadFile('REAL'); ok(g.magrad3 === 13824 && g.magnetradius === 31, 'left-over radius'); }
{ const g = fresh(4); g.loadFile('SKEIN'); ok(g.frictiontype === 2, 'left-over friction law'); g.key('Enter'); for (let i = 0; i < 2000; i++) g.loop(); ok(!g.erasing, 'trace of 512 never fades'); }
{ const g = fresh(); g.setNumber('fric', 0); g.setNumber('fric', 1); ok(g.frictiontype === 0, 'friction stuck off'); g.key('F'); g.loop(); ok(g.frictiontype === 1, 'Shift F'); }
{ const g = lone(); g.rkflag = 1; g.reversibleflag = 1; g.speedx = 512; g.ballx = 100; const dx = []; for (let i = 0; i < 20; i++) { g.updatespeeds(); dx.push(g.deltax); } ok(new Set(dx).size === 1 && dx[0] === 2, 'Physical and Reversible coasts'); }
{ const g = lone(); g.rkflag = 1; g.forcetype = 1; g.magnet[0].charge = 2; const f = x => Math.abs(g.derivs(x, 239)[0]); ok(f(182) > 40 * f(181), 'far magnets count as touching'); }
{ const g = lone(); g.freq = 1000; g.magnetradius = 40; g.setRad(); g.ballx = 20; g.bally = 239; g.lively(); ok(g.speedx === 0, 'hollow magnet'); }
for (const f of FAULTS) { let e = null; try { f.near?.(fresh()); } catch (x) { e = x; } ok(!e && !/!/.test(f.name + f.text), f.id); }
{ const g = fresh(); ok(g.loadFile('nope') === false && g.setNumber('freq', 1) === false && g.setNumber('freq', NaN) === false, 'bad input refused'); }

// 8. Hammer: random keys and mouse never throw or leave the numbers. A seeded shuffle, not a proof.
{ let r = 5; const rnd = k => (r = (Math.imul(r, 1103515245) + 12345) >>> 0, (r >>> 8) % k), keys = [...'abcdefghijklnorstuvxyzABCDFGKLTX0123456789+- ,.'].concat(['Enter', 'Enter', 'Shift+Space', 'Insert', 'Delete', 'F3', 'Up', 'Left', 'Alt+R', 'Ctrl+Z']);
  let e = null; const g = new Magnets91({ seed: 9 }); try { for (let i = 0; i < 60000; i++) { if (rnd(9) === 0) g.key(keys[rnd(keys.length)], rnd(4) === 0); if (rnd(9) === 0) g.mouse(rnd(640), rnd(480)); if (rnd(30) === 0) g.click(rnd(3) === 0); g.loop(); if (![g.ballx, g.bally, g.speedx, g.fspeedx, g.friction].every(Number.isFinite) || g.n < 0 || g.n > 31 || g.n !== g.holenumber) throw Error('state at ' + i); } } catch (x) { e = x; }
  ok(!e, 'hammer ' + e); }

console.log(`${n} checks, ${bad} failed. ${pics} stopped pictures, longest run ${steps} steps; ${exact} of ${timed.length} running captures also exact.`);
if (n !== EXPECTED) { console.log(`expected ${EXPECTED} checks, ran ${n}`); process.exit(1); }
process.exit(bad ? 1 : 0);
