// The shared store against the pendulum's own, act for act; then saved grids and long decimals; then the same checks on copies with a fault planted.
import fs from 'fs'; import { createHash } from 'crypto';
import * as REAL from '../store.js'; import * as OLD from '../../../app_r6/src/model/store.js'; import * as P from '../../../app_r6/src/model/physics.js'; import { pendulum } from './pendulum.mjs';
const J = JSON.stringify, once = new WeakMap(), W = s => { if (!once.has(s)) once.set(s, createHash("md5").update(J(s)).digest("hex")); return once.get(s); }, seeded = s => () => (s = s * 48271 % 2147483647) / 2147483647, F = new Float64Array(1), U = new Uint32Array(F.buffer);
const bits = o => J(o, (k, v) => typeof v === 'number' ? [...new Uint8Array(new Float64Array([v]).buffer)].join() : v), attempt = f => { try { return ['gave', f()]; } catch (e) { return ['threw', e.name, e.message]; } };

function suite(M, size) { // returns [name, good, note] for each check
  const out = [], ok = (name, good, note = '') => out.push([name, !!good, note]), group = (name, f) => { try { f(); } catch (e) { ok(name + ' ran to the end', false, e.message); return; } ok(name + ' ran to the end', true); };
  const R = seeded(77), pick = a => a[Math.floor(R() * a.length)], odd = () => { for (; ;) { U[0] = R() * 2 ** 32; U[1] = R() * 2 ** 32; if (Math.abs(F[0]) < 100) return F[0]; } }, D = pendulum(M);
  const layout = n => ({ magnets: Array.from({ length: n }, (_, id) => ({ id, x: (R() - .5) * 4, y: (R() - .5) * 3, q: .2 + R() })), k: R(), g: .2, h2: .0625, step: .02 }), map = () => ({ show: pick(['drops', 'all', 'none']), by: pick(['winner', 'time']), merge: R() < .5 ? null : [1, pick([0, 2, 11])] });
  const any = (n = 40) => { const s = OLD.initialState(); s.rules = layout(Math.floor(R() * 13)); s.starts = Array.from({ length: Math.floor(R() * n) }, (_, i) => ({ id: R() < .8 ? i + 1 : 'a-' + i, x: odd(), y: odd(), vx: R() < .7 ? 0 : odd(), vy: R() < .8 ? -0 : odd(), r: P.rulesKey(R() < .5 ? s.rules : P.defaultRules()), ...(R() < .3 ? { tag: pick(['steel', 'Zoë ✓', '', '"\\']) } : {}), ...(R() < .2 ? { mixed: true } : {}) })); s.view = { x: odd(), y: odd(), w: R() < .5 ? null : 1e-4 + R() }; s.map = map(); s.nudge = { size: pick([1e-12, .0055, .1]), turn: pick([0, 3, 7]) }; s.held = R() < .5 ? null : { rules: layout(3), map: map() }; s.strip = R() < .5; s.speed = pick([.125, 1, 4]); return s; };
  group('links', () => {
    let differ = 0, back = 0; const L = [], h = createHash('md5');
    for (let i = 0; i < 40 * size; i++) { const s = any(), a = OLD.encodeLink(s), b = M.encodeLink(D, s); h.update(b); differ += a !== b; const r = M.decodeLink(D, a); back += !r.ok || bits(r.state) !== bits(OLD.checkState(s)); L.push(a); }
    ok('links are the same to the byte', differ === 0, `${40 * size} states, ${differ} differ, digest ${h.digest('hex')}`); ok('links give back the same 64 bits', back === 0, back);
    const AZ = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_.%# é'], hurt = l => { const i = Math.floor(R() * l.length), c = pick(AZ); return pick([l.slice(0, i) + c + l.slice(i + 1), l.slice(0, i), l.slice(0, i) + l.slice(i + 1), l.slice(0, i) + c + l.slice(i), l.slice(i), l + c]); };
    const odds = ['', null, undefined, 7, {}, '#x', '1.', '1..', '%%%', 'a'.repeat(3e6), 'pendulum.17.anything', 'pendulum.2.' + L[0].slice(11), M.seal('toy', 1, 'abcd'), M.seal('toy', 1, 'abcd') + 'x', ...['{}', '[]', 'null', '{"starts":[]}', '{"starts":[[],[1,0,1,1]]}', 'x'].map(t => M.seal('pendulum', 1, M.pack(t)))]; let wrong = 0, opened = 0;
    for (let i = 0; i < 400 * size + odds.length; i++) { const l = i < odds.length ? odds[i] : hurt(pick(L)), a = attempt(() => OLD.decodeLink(l)), b = attempt(() => M.decodeLink(D, l)); wrong += bits(a) !== bits(b); opened += b[1]?.ok && !L.some(q => l.trim().endsWith(q)); }
    ok('damaged links are answered alike', wrong === 0 && opened === 0, `${400 * size + odds.length} tried, ${wrong} differ, ${opened} opened`);
    const bad = [s => { s.rules.k = NaN; }, s => { s.rules.k = 99; }, s => { s.rules.magnets.push({ ...s.rules.magnets[0] }); }, s => { s.starts = [{ id: 1, x: Infinity, y: 0, r: '0'.repeat(16) }]; }, s => { s.starts = [{ id: 1, x: 1, y: 0, r: '<b>' }]; }, s => { s.extra = 1; }, s => { s.view = null; }, s => { s.v = 2; }, s => { s.map.show = 'x'; }, s => { s.starts = { length: 2 }; }, s => { s.starts = [, ,]; }, s => { delete s.speed; }, () => null, () => 7, s => { s.held = []; }, s => { s.rules.magnets = Array(13).fill({ id: 0, x: 0, y: 0, q: 1 }); }];
    const lag = bad.filter(f => { const a = OLD.createStore(), b = M.createStore(D), was = b.state; const p = attempt(() => a.commit('x', f)), q = attempt(() => b.commit('x', f)); return p[0] !== 'threw' || J(p) !== J(q) || b.state !== was || b.canUndo !== null; }).length; ok('bad states are refused in the same words, and change nothing', lag === 0, `${bad.length} kinds, ${lag} differ`);
  });
  group('acts', () => {
    let wrong = 0, acts = 0, trims = 0; const kinds = {};
    for (let round = 0; round < 3 * size; round++) {
      const a = OLD.createStore(), b = M.createStore(D), told = [[], []]; [a, b].forEach((t, i) => { t.on('change', d => told[i].push([W(d.state), d.label, d.kind, d.gone])); t.on('stamps', s => told[i].push(s.map(q => q.id))); });
      for (let i = 0; i < 160; i++) {
        const c = i === 40 || i === 44 ? 0 : R(), who = c < .35 ? 'commit' : c < .55 ? 'undo' : c < .7 ? 'redo' : c < .8 ? 'stamp' : c < .9 ? 'restore' : c < .96 ? 'link' : 'broken link'; const s = any(12), v = i === 40 ? .61 : i === 44 ? .2 : R() * .6 + (R() < .5 ? 0 : .4), id = pick(a.stamps)?.id ?? 99, l = OLD.encodeLink(s);
        const f = who === 'commit' ? t => t.commit('c' + i, v < .1 ? () => { } : v < .3 ? () => s : v < .6 ? d => { d.starts.push(OLD.newStart(d, { x: v, y: -0 }, 't')); } : v < .63 ? d => { d.starts = Array.from({ length: 4100 }, (_, k) => ({ id: k, x: v, y: 0, vx: 0, vy: 0, r: '0'.repeat(16) })); } : d => { d.nudge.size = v; }) : who === 'stamp' ? t => t.stamp('s' + i) : who === 'restore' ? t => t.restore(id) : who === 'link' ? t => t.fromLink(l) : who === 'broken link' ? t => t.fromLink(l.slice(3)) : t => t[who]();
        const x = attempt(() => f(a)), y = attempt(() => f(b)); acts++; if (x[1]) kinds[who] = (kinds[who] ?? 0) + 1; trims += who === 'commit' && v >= .6 && v < .63;
        const look = (t, z, news) => J([bits(z), W(t.state), t.stamps.map(q => [q.id, q.label, W(q.state)]), t.canUndo, t.canRedo, news]); wrong += look(a, x, told[0]) !== look(b, y, told[1]); told[0].length = told[1].length = 0;
      }
    }
    ok('every act has the same result, state, stamps and news', wrong === 0 && trims > 0 && Object.keys(kinds).length === 7, `${acts} acts, ${wrong} differ, ${trims} trimmed, ${J(kinds)}`);
    const a = OLD.createStore(), b = M.createStore(D), count = t => { for (let i = 0; i < 130; i++) t.commit('n' + i, s => { s.nudge.size = (i + 1) / 1000; }); for (let i = 0; i < 30; i++) { t.commit('m', s => { s.speed = 1 + i / 9; }); t.stamp(); } let n = 0; while (t.undo()) n++; return [n, t.stamps.length]; }; const x = count(a), y = count(b); ok('100 steps and 24 stamps', J(x) === J(y) && J(y) === '[100,24]', y);
    const nought = M.createStore(D); nought.commit('drop', d => { d.starts.push({ id: 1, x: 1, y: -0, vx: 0, vy: 0, r: '0'.repeat(16) }); }); ok('minus nought is stored as nought', Object.is(nought.state.starts[0].y, 0));
    const s = M.createStore(D); s.commit('two', d => { d.starts.push(OLD.newStart(d, { x: 1, y: 1 })); }); const first = s.state.starts[0]; s.commit('more', d => { d.starts.push(OLD.newStart(d, { x: 2, y: 1 })); }); ok('unchanged parts are shared and all is frozen', s.state.starts[0] === first && attempt(() => { 'use strict'; s.state.rules.magnets[0].x = 9; })[0] === 'threw');
  });
  // a world of cells: the state is seed and cuts, the grid moves on by itself between acts
  const T = (more = {}) => ({ name: 'cells', version: 3, budget: 1000, initial: () => ({ v: 1, x: '0.1', cuts: [] }), check: s => { M.obj(s, 'state', ['v', 'x', 'cuts']); return { v: M.one(s.v, 'v', [1]), x: M.text(s.x, 'x', /^-?\d{1,3}(\.\d{1,120})?$/), cuts: Array.from(M.list(s.cuts, 'cuts', 500), c => M.num(c, 'cut', [0, 1e9])) }; }, ...more });
  group('grids', () => {
    let over = 0, wrong = 0, back = 0, none = 0, most = 0;
    for (let round = 0; round < 2 * size; round++) { // beside it, the plainest possible keeper: every grid by hand, for ever
      let live = new Float32Array(10).fill(0), clock = 0, past = [], future = [], byStamp = new Map(), said = null; const t = M.createStore(T({ budget: 400 })); t.on('change', e => { said = e; });
      const tick = () => { live[clock % 10] = ++clock; }, settle = want => { if (said.kept) { back++; wrong += J([...said.kept]) !== J(want); } else none++; live = Float32Array.from(want); };
      for (let i = 0; i < 120; i++) { tick(); const c = R(), now = [...live]; said = null;
        if (c < .45) { t.commit('cut', s => { s.cuts.push(i); }, live); past.push(now); future = []; if (said.kept) wrong++; live.fill(-i); }
        else if (c < .65) { if (t.undo(live)) { future.push(now); settle(past.pop()); } }
        else if (c < .8) { if (t.redo(live)) { past.push(now); settle(future.pop()); } }
        else if (c < .9) byStamp.set(t.stamp('s', live), now);
        else if (t.stamps.length) { const s = pick(t.stamps), want = byStamp.get(s.id); if (!want) continue; if (t.restore(s.id, live)) { past.push(now); future = []; for (const q of t.stamps) if (!byStamp.has(q.id)) byStamp.set(q.id, now); settle(want); } }
        const b = t.bytes; most = Math.max(most, b); over += b > 400; past = past.slice(-100); } }
    ok('a grid given back is always the right one', wrong === 0 && back > 20 * size, `${back} given back, ${wrong} wrong, ${none} past the budget`); ok('the byte budget holds, and is used', over === 0 && most === 400 && none > 0, `most ${most} of 400`);
    const g = k => new Uint8Array(100).fill(k), t = M.createStore(T({ budget: 250 })), got = []; t.on('change', e => got.push(e.kept && e.kept[0])); for (let k = 1; k <= 4; k++) t.commit('c', s => { s.cuts.push(k); }, g(k)); while (t.undo()); ok('the longest-held grids go first; their steps stay', J(got.slice(4)) === '[4,3,null,null]' && t.state.cuts.length === 0, J(got));
    const m = M.createStore(T({ budget: 250 })); let last = 0; m.on('change', e => { last = e.kept; }); for (let k = 1; k <= 3; k++) { m.stamp('s' + k, g(k)); m.commit('c', s => { s.cuts.push(k); }); } ok('grids kept by stamps count too', m.bytes === 200 && m.restore(1) && last === null && m.restore(3) && last[0] === 3, m.bytes);
    const u = M.createStore(T()), mine = g(1); let kept; u.on('change', e => { kept = e.kept; }); u.stamp('a', mine); mine.fill(9); const id = u.stamps[0].id; u.commit('c', s => { s.cuts.push(1); }, g(2)); u.restore(id, g(3)); const one = kept[0]; kept.fill(8); u.commit('d', s => { s.cuts.push(2); }, g(4)); u.restore(id, g(5)); ok('nobody can change a grid behind its back', one === 1 && kept[0] === 1, [one, kept[0]]);
    const w = M.createStore(T()); w.stamp('a', g(1)); w.stamp('b', g(1)); const alone = w.stamps.length; w.stamp('c', g(2)); let n = 0; w.on('change', () => n++); ok('the same state with another grid is another stamp, and can be gone to', alone === 1 && w.stamps.length === 2 && w.restore(w.stamps[0].id, g(2)) && n === 1 && !w.restore(w.stamps[0].id, g(1)));
    const z = M.createStore(T()); z.commit('c', s => { s.cuts.push(1); }, new Uint8Array(1001)); ok('a grid over the whole budget is not kept, the step is', z.bytes === 0 && z.canUndo === 'c' && z.undo()); z.commit('c', s => { s.cuts.push(1); }, g(1)); const link = z.toLink(), shared = z.stamp('q', g(1)); ok('a grid is never in a link', !link.includes(M.pack(String.fromCharCode(1, 1, 1))) && link === M.encodeLink(T(), z.state) && shared === 1);
    const before = z.state, B = z.bytes; ok('what is not a typed array is refused, and changes nothing', [[1, 2], {}, 'x', new ArrayBuffer(8), new DataView(new ArrayBuffer(8))].every(k => ['commit', 'undo', 'stamp', 'fromLink'].every(m => attempt(() => m === 'commit' ? z.commit('x', s => { s.cuts.push(5); }, k) : m === 'undo' ? z.undo(k) : m === 'stamp' ? z.stamp('x', k) : z.fromLink(link, k))[0] === 'threw')) && z.state === before && z.bytes === B && z.stamps.length === 1);
    const q = M.createStore(T()); q.commit('c', s => { s.cuts.push(1); }, g(1)); let same = null; q.on('change', e => { same = e.kept; }); const own = q.toLink(); ok('opening a link to the state you are in still replays, if there is a grid', q.fromLink(own, g(7)).ok && same === null && q.canUndo === 'link' && q.undo(g(0)) && same[0] === 7);
  });
  group('decimals', () => {
    const X = '-0.' + '1234567890'.repeat(12), t = M.createStore(T()); t.commit('deep', s => { s.x = X; }); const l = t.toLink(), r = M.createStore(T()); r.fromLink(l); t.commit('cut', s => { s.cuts.push(1); }); const still = t.state.x === X; t.commit('one digit', s => { s.x = X.slice(0, -1) + '1'; }); ok('120 decimal places survive a link, a change and undo; the last digit counts', still && r.state.x === X && t.canUndo === 'one digit' && t.undo() && t.state.x === X && !attempt(() => t.commit('x', s => { s.x = '1e5'; })).includes('gave'));
    ok('a link longer than the world allows is refused', M.decodeLink(T({ longest: l.length }), l).ok && M.decodeLink(T({ longest: l.length - 1 }), l).why === 'damaged');
    ok('a wrong definition is refused', [{ name: 'Big' }, { version: 1.5 }, { trimm: 1 }, { check: undefined }, { pack: s => s }].every(m => { const d = T(m); if (m.check === undefined && 'check' in m) delete d.check; return attempt(() => M.createStore(d))[0] === 'threw'; }));
  });
  return out;
}
const DIGEST = '4a123770e6890d390c95415102ba7754'; // of the thousand links made by app_r6/src/model/store.js; still a proof when that file comes to use this one
let n = 0, bad = 0; const say = (name, good, note = '') => { n++; bad += !good; console.log(good ? 'ok  ' : 'FAIL', name, note); }, t0 = performance.now();
const real = suite(REAL, 25); for (const r of real) say(...r);
say('the same thousand links as on 30 December 2026', real[0][2].endsWith(DIGEST));
const src = fs.readFileSync(new URL('../../../app/src/engine/store.js', import.meta.url), 'utf8'), FAULTS = [
  ['links are the same to the byte', "o += B64[n >>> (18 - 6 * j) & 63]", "o += B64[n >>> (18 - 6 * j) & 63 ^ (i > 300)]"],
  ['minus nought is stored as nought', 'v + 0 :', 'v :'],
  ['damaged links are answered alike', '!!p && seal(m[1], m[2], p[2]) === t', '!!p'],
  ['damaged links are answered alike', "return sound ? { ...bad('world'", "return true ? { ...bad('world'"],
  ['a link longer than the world allows is refused', 't.length > longest', 'false'],
  ['bad states are refused in the same words, and change nothing', "no(name + ' has an unknown field: ' + k)", '0'],
  ['every act has the same result, state, stamps and news', 'future = []; tidy()', 'tidy()'],
  ['every act has the same result, state, stamps and news', "if (worth(state)) mark('left', leaving); return", 'return'],
  ['every act has the same result, state, stamps and news', "if (worth(state)) mark('left', leaving); step", "mark('left', leaving); step"],
  ['every act has the same result, state, stamps and news', "'commit', gone, back", "'commit', 0, back"],
  ['100 steps and 24 stamps', 'past.length > UNDO', 'past.length > UNDO + 1'],
  ['unchanged parts are shared and all is frozen', 'share(check(want), state)', 'check(want)'],
  ['unchanged parts are shared and all is frozen', 'Object.freeze(o); for', 'for'],
  ['a grid given back is always the right one', 'to.push({ state, label: e.label, grid: leaving })', 'to.push({ state, label: e.label, grid: e.grid })'],
  ['a grid given back is always the right one', 'stamps = [...stamps, s].slice(-STAMPS); if (grid) held.set(s.id, grid)', 'stamps = [...stamps, s].slice(-STAMPS); if (grid) held.set(s.id - 1, grid)'],
  ['the byte budget holds, and is used', 'bytes() - budget', 'bytes() - budget - 40'],
  ['grids kept by stamps count too', '...held.values()', ''],
  ['the longest-held grids go first; their steps stay', 'a.age - b.age', 'b.age - a.age'],
  ['nobody can change a grid behind its back', '{ data: a.slice(), age', '{ data: a, age'],
  ['nobody can change a grid behind its back', 'back && back.slice()', 'back'],
  ['the same state with another grid is another stamp, and can be gone to', '(!travel || ', '(true || '],
  ['a grid over the whole budget is not kept, the step is', 'a.byteLength > budget ?', 'a.byteLength > budget ? no("too big") :  a.byteLength < 0 ?'],
  ['what is not a typed array is refused, and changes nothing', '!ArrayBuffer.isView(a) || ', ''],
  ['120 decimal places survive a link, a change and undo; the last digit counts', "o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, thaw(v)])) : o", "o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, thaw(v)])) : typeof o === 'string' && +o ? String(+o) : o"],
];
for (const [name, from, to] of FAULTS) { const parts = src.split(from); if (parts.length !== 2) { say('planted: ' + from.slice(0, 50), false, `found ${parts.length - 1} times, wanted once`); continue; }
  let got; try { got = suite(await import('data:text/javascript,' + encodeURIComponent(parts.join(to))), 3).filter(r => !r[1]).map(r => r[0]); } catch (e) { got = ['did not load: ' + e.message]; }
  const hit = got.includes(name) || (name.startsWith('a grid over') && got.includes('grids ran to the end')); say('planted fault noticed: ' + from.slice(0, 56), hit, hit ? '' : 'instead: ' + J(got)); }
const WANT = 50; console.log(`${n - bad} of ${n} passed (${WANT} expected) in ${((performance.now() - t0) / 1000).toFixed(1)} s`); process.exit(bad || n !== WANT ? 1 : 0);
