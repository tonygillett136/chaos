// The switch for slower machines, on machines made up here: cost = fixed + sand x share^2, shown at the next beat of the screen. No browser.
const { createGauge, SHARES } = await import(`../../../${process.env.APP ?? 'app'}/src/worlds/mandelbrot/gauge.js`); let bad = 0, ran = 0;
function run(beat, cost, seconds = 60) { const g = createGauge(); let now = 1000, changes = 0, was = 0, late = 0, n = 0; while (now < 1000 + seconds * 1e3) { const c = cost(g.share, now / 1e3 - 1), gap = Math.max(1, Math.ceil(c / beat - 1e-6)) * beat; now += gap; if (g.tick(now) !== was) { changes++; was = g.tier; } if (now > 1000 + seconds * 5e2) { n++; if (gap > 17.4) late++; } } return { tier: g.tier, changes, late: late / n, locked: g.locked }; }
const say = (ok, name, r) => { ran++; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', name, JSON.stringify(r)); }, sand = (fixed, s) => share => fixed + s * share * share; let r;
r = run(16.67, sand(4, 6)); say(r.tier === 0 && !r.changes, 'a quick machine keeps the full size', r);
r = run(16.67, sand(8, 18)); say(r.tier >= 1 && r.late < .05, 'a slower one settles on a smaller size and keeps up', r);
r = run(16.67, sand(9, 24)); say(r.tier >= 2 && r.late < .1, 'slower still', r);
r = run(33.33, sand(4, 6)); say(r.tier === 0 && r.locked && r.changes <= 4, 'a screen that only beats thirty times a second is not made worse for nothing', r);
r = run(8.33, sand(3, 3)); say(r.tier === 0 && !r.changes, 'a fast screen', r);
r = run(16.67, (q, t) => t < 12 ? 6 + 20 * q * q : 4 + 6 * q * q, 90); say(r.tier === 0, 'busy at first, free later: the size comes back', r);
r = run(16.67, sand(30, 0)); say(r.tier === 0 && r.locked, 'held up by something else', r);
for (const a of [14, 17, 21]) { r = run(16.67, (q, t) => t < 8 || (t > a && t < a + 6) ? 6 + 20 * q * q : 4 + 6 * q * q, 200); say(r.tier === 0 && !r.late, `busy twice, again from ${a} s: the size still comes back`, r); }
r = run(16.67, (q, t) => t < 20 ? 30 : 8 + 18 * q * q, 200); say(r.tier >= 1 && r.late < .05, 'held up by something else at first, and by the sand later: it is tried again', r);
r = run(16.67, sand(8, 18), 600); say(r.tier === 1 && r.late < .01, 'ten minutes on a slower one: hardly a frame lost to trying again', r);
{ let all = 0; const slow = []; for (const beat of [16.67, 8.33]) for (let f = 1; f <= 16; f++) for (let s = 2; s <= 90; s += 2) { if (!SHARES.some(q => f + s * q * q <= 16.6)) continue; all++; r = run(beat, sand(f, s)); if (r.late > .3 && !(r.tier === 3 && beat < 16)) slow.push([beat, f, s, r.tier]); } say(all > 400 && !slow.length, `of ${all} machines that some size would suit, none is left slow`, slow.length + ' ' + JSON.stringify(slow.slice(0, 3))); }
// a busy spell costs nothing beyond itself: after three of them, or five, the full size is back as soon as after one
{ const back = spells => { const g = createGauge(), last = spells.at(-1) + 8, busy = t => spells.some(a => t > a && t < a + 8); let now = 1000; for (;;) { const t = now / 1e3 - 1, c = busy(t) ? 8 + 26 * g.share ** 2 : 4 + 6 * g.share ** 2; now += Math.max(1, Math.ceil(c / 16.67 - 1e-6)) * 16.67; g.tick(now); if (t > last && g.tier === 0) return Math.round(t - last); if (t > last + 3000) return Infinity; } }, one = back([5]), three = back([5, 190, 370]), five = back([5, 190, 370, 550, 730]); say(one < 60 && three <= one + 2 && five <= one + 2, 'three busy spells cost no more than one, nor do five', { one, three, five }); }
console.log(`${ran - bad} of ${ran}`); process.exit(bad || ran !== 14 ? 1 : 0);
