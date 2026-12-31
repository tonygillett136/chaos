// Nothing in the empty parts of the picture may look like a fault: the end of the sand, the line of sharp focus, the horizon.
// End of the sand: with a view all of one colour, the steepest change of brightness over about 1% of the picture's height, in its upper half.
// Focus: the same picture with and without its blur; blurring must not change how bright a place looks. Horizon: the middle value of each row of bare table beside its neighbours'.
// What this cannot see: other colours than blue and bare sand; bobs; a camera outside the ones listed; a change so slow that it reads as light.
import { launch, open, checker } from './kit.mjs';
const { ok, end } = checker(8), browser = await launch(), J = JSON.stringify;
const SHAPES = [[1280, 720, 2], [390, 844, 2], [844, 390, 2], [2560, 800, 1], [820, 1180, 2]], CAMS = { low: [0, 1.25, -1.47, 0, .15, 1.75], middle: [0, 2.1, -1.96, 0, .1, 2], high: [0, 3.35, -2.45, 0, .06, 2.25], meet: [.12, 1, -1.34, .12, .04, 1.9], 'far, long': [0, 2.6, -3, 0, .15, 3.4], 'far, wide': [.1, 2.3, -2.8, .05, .1, 1.7], lowest: [0, .8, -1.8, 0, .3, 2] };
const look = async ([width, height, dpr], cams, wides, swap = [], set = {}) => {
  const p = await open(browser, 'app/tests/picture/demo.html?shot=1&set=' + encodeURIComponent(J(set)), { width, height, dpr, swap }); await p.waitForFunction(() => window.R?.done || window.R?.error, null, { timeout: 60000 });
  const r = await p.evaluate(async ([cams, wides]) => { const C = document.getElementById('c'), P = R.pic, out = { rim: [0], focus: [0], line: [0] };
    // brightness as shown (0 to 1), in square cells of 1/120 of the height
    const cells = () => { const q = Math.max(4, Math.round(C.height / 120)), w = Math.floor(C.width / q), h = Math.floor(C.height / q), k = new OffscreenCanvas(C.width, C.height), g = k.getContext('2d'); g.drawImage(C, 0, 0); const d = g.getImageData(0, 0, C.width, C.height).data, L = new Float64Array(w * h); for (let y = 0; y < h * q; y++) for (let x = 0; x < w * q; x++) { const i = 4 * (y * C.width + x); L[Math.floor(y / q) * w + Math.floor(x / q)] += (.2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]) / 255 / q / q; } return { L, w, h, rows: Array.from({ length: h }, (_, y) => L.slice(y * w, y * w + w).sort()[w >> 1]) }; };
    const wide = (c, x, y, n) => { let s = 0; for (let i = -n; i <= n; i++) s += c.L[y * c.w + x + i]; return s / (2 * n + 1); }, worst = (k, v, ...at) => { if (v > out[k][0]) out[k] = [+v.toFixed(3), ...at]; }, focus = P.look.focus;
    for (const [name, [x, y, z, tx, tz, lens]] of Object.entries(cams)) { P.setCamera({ eye: [x, y, z], tx, tz, lens });
      for (const w of wides) { R.pic.setMap({ show: 'drops' }); R.setView(w ? { x: .6, y: -.9, w } : { x: 0, y: 0, w: null }); const what = { runs: [], patches: w ? [{ x: .6, y: -.9, r: .84, a: 1, end: 2 }] : [], fill: 0, slump: 1, dt: 0 }; await P.settle(what); P.frame(what); const a = cells();
        if (w) { for (let y = 1; y < a.h / 2 - 2; y++) for (let x = 6; x < a.w - 6; x++) worst('rim', Math.abs(wide(a, x, y + 1, 5) - wide(a, x, y, 5)), name, w, y); }
        else for (let y = 3; y < a.h / 3; y++) worst('line', Math.abs(a.rows[y] - (a.rows[y - 2] + a.rows[y + 2]) / 2), name, y);
        if (w) { P.look.focus = 0; P.frame(what); const b = cells(); P.look.focus = focus; for (let y = Math.floor(a.h * .35); y < a.h - 6; y += 5) for (let x = 5; x < a.w - 5; x += 5) { let s = 0, t = 0; for (let j = 0; j < 5; j++) { s += wide(a, x, y + j, 4); t += wide(b, x, y + j, 4); } worst('focus', Math.abs(s / t - 1), name, w, +(y / a.h).toFixed(2)); } } } }
    return { ...out, error: P.stats.errors[0] }; }, [cams, wides]); await p.close(); if (r.error) { console.log('FAIL the picture did not draw', r.error); process.exit(1); } return r; };
export const RIM = .1, FOCUS = .05, LINE = .012;
for (const s of SHAPES) { const r = await look(s, CAMS, [null, .03]); ok(`${s[0]} by ${s[1]}: the sand ends softly, focus leaves its brightness, no line across the table`, r.rim[0] < RIM && r.focus[0] < FOCUS && r.line[0] < LINE, J(r)); }
const one = { low: CAMS.low, high: CAMS.high };
{ const r = await look(SHAPES[0], one, [.03], [['wgsl/ground.js', 'return 1. - smoothstep(2.8, 4.75, farOut(p));', 'return 1.;'], ['picture/wgsl/scene.js', 'let dim = 1. - .7 * u.eyes.w', 'let dim = 1. - 0. * u.eyes.w']]); ok('planted: handfuls that reach the edge of the bed show it', r.rim[0] >= RIM, J(r.rim)); }
{ const r = await look(SHAPES[0], one, [.03], [], { level: 0 }); ok('planted: a blur of raw light brightens what is out of focus', r.focus[0] >= FOCUS, J(r.focus)); }
{ const r = await look(SHAPES[1], one, [null], [['picture/wgsl/scene.js', 'g > FAR', 'g > 1e12']]); ok('planted: the table drawn to infinity has a line at the horizon', r.line[0] >= LINE, J(r.line)); }
await browser.close(); end();
