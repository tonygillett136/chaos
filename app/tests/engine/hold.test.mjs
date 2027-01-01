import { makeHold, makeGate } from '../../src/engine/hold.js';
let n = 0, bad = 0;
const ok = (c, t) => { n++; if (!c) { bad++; console.log('FAIL ' + t); } };
// plays presses (the seconds at which the panel turns over) at a given picture rate
const play = (presses, rate, end, make = () => makeHold(0)) => {
  const h = make(), moves = []; let last = 0;
  for (let i = 0; i <= end * rate; i++) {
    const t = i / rate, open = presses.filter(p => p <= t + 1e-9).length % 2, v = h(open, t);
    if (v !== last) { moves.push(t); last = v; }
  }
  return { moves, last };
};
const least = m => Math.min(Infinity, ...m.slice(1).map((t, i) => t - m[i]));
const every = (d, s) => Array.from({ length: Math.floor(s / d) }, (_, i) => 1 + i * d);
for (const rate of [20, 60, 120]) {
  const one = play([1], rate, 4);
  ok(one.moves.length === 1 && Math.abs(one.moves[0] - 1) < 1e-6, 'opened once: moves at once');
  const slow = play([1, 4], rate, 8);
  ok(slow.moves.length === 2 && Math.abs(slow.moves[1] - 4) < 1e-6, 'shut three seconds later: at once');
  for (const d of [.05, .1, .2, .5, .9]) {
    const p = every(d, 20), r = play(p, rate, 26);
    ok(r.moves.length <= 2, `every ${d} s at ${rate}: held while it goes on (${r.moves.length} moves)`);
    ok(r.last === p.length % 2, `every ${d} s at ${rate}: right in the end`);
  }
  for (const d of [1, 1.05, 1.5]) ok(least(play(every(d, 20), rate, 26).moves) >= 1 - 1e-6, `every ${d} s at ${rate}: a second between moves`);
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let k = 0; k < 100; k++) {
    const p = []; let t = 1; while (t < 20) { p.push(t); t += rnd() * 2; }
    const r = play(p, rate, 24);
    ok(least(r.moves) >= 1 - 1e-6, `random presses at ${rate}: a second between moves`);
    ok(r.last === p.length % 2, `random presses at ${rate}: right in the end`);
  }
}
// lists: one changed in place is seen as a change and does not slip past
{ const h = makeHold([0, 0]), v = [0, 0]; h(v, 0); v[0] = 1; ok(h(v, .1)[0] === 1, 'list: first change at once');
  v[0] = 0; ok(h(v, .2)[0] === 1, 'list changed in place: held'); ok(h([0, 0], .9)[0] === 1, 'list: still held');
  ok(h([0, 0], 1.3)[0] === 0, 'list: follows after a second'); ok(makeHold([0, 0])([0, 5], 1)[1] === 5, 'a fresh list moves the picture'); }
// the gate: never more than four changes in any second, and a calm press always counts
for (const d of [.01, .033, .1, .2, .25, .29]) { const g = makeGate(), t = []; for (let x = 0; x < 20; x += d) if (g(x)) t.push(x);
  ok(t.every(a => t.filter(b => b >= a && b < a + 1).length <= 4), `gate: presses every ${d} s`); ok(least(t) >= .3 - 1e-9, `gate: .3 s apart at ${d}`); }
{ const g = makeGate(); ok([0, .5, 1, 1.5].every(x => g(x)), 'gate: every half second all count'); }
// planted: without the hold the same measure must see moves too close together
ok(least(play(every(.5, 20), 60, 26, () => v => v).moves) < 1, 'planted: no hold is caught');
console.log(`${n - bad} of ${n} passed`);
process.exit(bad ? 1 : 0);
