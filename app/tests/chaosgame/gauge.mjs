// The switch for slower machines, on machines made up here: cost = fixed + sand x share^2, shown at the next beat of the screen. No browser.
// The first nine are copied from app/tests/attractors/gauge.mjs.
const { createGauge } = await import(process.env.SRC ? 'file://' + process.env.SRC + '/gauge.js' : '../../src/worlds/chaosgame/gauge.js'); let bad = 0, ran = 0;
function run(beat, cost, seconds = 60) { const g = createGauge(); let now = 1000, changes = 0, was = 0, late = 0, n = 0; while (now < 1000 + seconds * 1e3) { const c = cost(g.share, now / 1e3 - 1), gap = Math.max(1, Math.ceil(c / beat - 1e-6)) * beat; now += gap; if (g.tick(now) !== was) { changes++; was = g.tier; } if (now > 1000 + seconds * 5e2) { n++; if (gap > 17.4) late++; } } return { tier: g.tier, changes, late: late / n, locked: g.locked }; }
const say = (ok, name, r) => { ran++; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', name, JSON.stringify(r)); }, sand = (fixed, s) => share => fixed + s * share * share; let r;
r = run(16.67, sand(4, 6)); say(r.tier === 0 && !r.changes, 'a quick machine keeps the full size', r);
r = run(16.67, sand(8, 18)); say(r.tier >= 1 && r.late < .05, 'a slower one settles on a smaller size and keeps up', r);
r = run(16.67, sand(9, 24)); say(r.tier >= 2 && r.late < .1, 'slower still', r);
r = run(33.33, sand(4, 6)); say(r.tier === 0 && r.locked && r.changes <= 4, 'a screen that only beats thirty times a second is not made worse for nothing', r);
r = run(8.33, sand(3, 3)); say(r.tier === 0 && !r.changes, 'a fast screen', r);
r = run(16.67, (q, t) => t < 12 ? 6 + 20 * q * q : 4 + 6 * q * q, 90); say(r.tier === 0, 'busy at first, free later: the size comes back', r);
r = run(16.67, sand(30, 0)); say(r.tier === 0 && r.locked, 'held up by something else', r);
r = run(16.67, (q, t) => t < 8 || (t > 21 && t < 27) ? 6 + 20 * q * q : 4 + 6 * q * q, 160); say(r.tier === 0 && !r.late, 'busy twice, the second time just as the size came back: it still comes back', r);
r = run(16.67, (q, t) => t < 20 ? 30 : 4 + 20 * q * q, 300); say(r.tier > 0 && r.late < .05, 'held up by something else for 20 s, and then by the sand: it tries again, and keeps up', r);
// Ours: the eye brought near for a minute, on machines that can and cannot bear it, and then drawn off again.
for (const [name, near, far] of [['this Mac: 12.8 ms near', 12.8, 9.4], ['half as quick again', 19.2, 14.1], ['half as quick', 25.6, 15.5]]) { const g = createGauge(); let now = 1000, was = 0, off = false, sizes = [0], late = 0, m = 0; while (now < 181e3) { const t = now / 1e3 - 1, c = 2 + ((t > 10 && t < 70 ? near : far) - 2) * g.share ** 2, gap = Math.max(1, Math.ceil(c / 16.67 - 1e-6)) * 16.67; now += gap; if (t > 70 && !off) { off = true; g.lighter(); } if (g.tick(now) !== was) sizes.push(was = g.tier); if (t > 40 && t < 70) { m++; if (gap > 21) late++; } } let turns = 0; for (let i = 2; i < sizes.length; i++) if (Math.sign(sizes[i] - sizes[i - 1]) !== Math.sign(sizes[i - 1] - sizes[i - 2])) turns++; say(g.tier === 0 && turns <= 3 && late / m < .12, 'near for a minute and off again, ' + name, { sizes: sizes.join(' '), turns, late: +(late / m).toFixed(3) }); } // one turn is down and up; one try too early while still near makes two more
console.log(`${ran - bad} of ${ran}`); process.exit(bad || ran !== 12 ? 1 : 0);
