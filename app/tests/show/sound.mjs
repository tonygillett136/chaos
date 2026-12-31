// Renders the sound of the show offline in Chrome, from the real show and sim, and measures it.
// node tests/show/sound.mjs                     the opening, about ten seconds of work, with checks
// node tests/show/sound.mjs long OUT.wav OUT.png   the opening and ten minutes of demo mode, with a spectrogram
// Cannot hear: whether it is pleasant, whether the notes suit the hills, whether the beating is understood.
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import zlib from 'zlib';
const { chromium } = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');
const LONG = process.argv[2] == 'long', SECS = LONG ? 720 : 63, ROOT = path.resolve(import.meta.dirname, '../..'), RATE = 44100;
let n = 0, bad = 0; const EXPECT = 12, ok = (name, pass, more = '') => { n++; if (!pass) bad++; console.log(pass ? 'ok   ' : 'FAIL ', name, more); };

const sv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u == '/') { r.setHeader('content-type', 'text/html'); return r.end('<!doctype html><title>sound</title>'); } const f = path.join(ROOT, path.normalize(u)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 'text/javascript'); r.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1');
await new Promise(r => sv.once('listening', r));
const b = await chromium.launch({ channel: 'chrome', headless: true }), page = await b.newPage(), errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => m.type() == 'error' && !/404/.test(m.text()) && errs.push(m.text()));
const parts = []; await page.exposeFunction('put', s => { parts.push(Buffer.from(s, 'base64')); }); await page.goto(`http://127.0.0.1:${sv.address().port}/`);
// Off for the first second; on; off again for the last three.
const { log: marks, gaps } = await page.evaluate(async ({ SECS, RATE }) => {
  const [{ createShow }, { createSound }, { createSim }, { createStore }, { defaultRules, SPEED }] = await Promise.all(['show/show', 'show/sound', 'model/sim', 'model/store', 'model/physics'].map(f => import(`/src/worlds/pendulum/${f}.js`)));
  const ctx = new OfflineAudioContext(2, SECS * RATE, RATE), sound = createSound({ context: ctx }), store = createStore(), sim = createSim(defaultRules()), log = [], gaps = [];
  const show = createShow({ store, sim, ui: null, sound, reduced: false, root: null, picture: { setRules() {}, setCamera() {}, project: () => null } }); show.start();
  const listen = s => s.on('caught', () => log.push(+ctx.currentTime.toFixed(2))); listen(sim); let last = 0, heard = new Set();
  const turn = () => { const t = ctx.currentTime, dt = t - last; last = t; if (t > 1 && !sound.on && t < SECS - 3) sound.enable(); if (t >= SECS - 3 && sound.on) sound.disable();
    show.tick(dt); if (show.demoSim && !heard.has(show.demoSim)) { heard.add(show.demoSim); listen(show.demoSim); } sim.advance(dt * SPEED); sound.tick(show.frame().runs, show.cam); if (sound.gap < 9) gaps.push([t, sound.gap]); };
  const next = t => { if (t < SECS) ctx.suspend(t).then(() => { turn(); next(t + 1 / 50); ctx.resume(); }); };
  next(1 / 50); const a = await ctx.startRendering(), L = a.getChannelData(0), R = a.getChannelData(1), N = L.length, B = 1 << 19;
  for (let i = 0; i < N; i += B) { const m = Math.min(B, N - i), f = new Float32Array(2 * m); for (let k = 0; k < m; k++) { f[2 * k] = L[i + k]; f[2 * k + 1] = R[i + k]; } const u = new Uint8Array(f.buffer); let s = ''; for (let k = 0; k < u.length; k += 32768) s += String.fromCharCode(...u.subarray(k, k + 32768)); await put(btoa(s)); }
  return { log, gaps };
}, { SECS, RATE }).catch(e => { console.log('FAIL  no errors in the page', e.message.slice(0, 300)); process.exit(1); });
await b.close(); sv.close();
const raw = Buffer.concat(parts), x = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)), N = x.length / 2, ch = c => { const o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = x[2 * i + c]; return o; }, A = [ch(0), ch(1)];

// Loudness as ITU-R BS.1770: two filters, 400 ms blocks, gated. Coefficients worked out for 44.1 kHz from the published filter shapes.
const biquad = (s, [b0, b1, b2, a1, a2]) => { const o = new Float32Array(s.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < s.length; i++) { const v = s[i], y = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = y; o[i] = y; } return o; };
const shelf = (() => { const K = Math.tan(Math.PI * 1681.974450955533 / RATE), Q = 0.7071752369554196, V = 10 ** (3.999843853973347 / 20), W = V ** 0.4996667741545416, d = 1 + K / Q + K * K; return [(V + W * K / Q + K * K) / d, 2 * (K * K - V) / d, (V - W * K / Q + K * K) / d, 2 * (K * K - 1) / d, (1 - K / Q + K * K) / d]; })();
const high = (() => { const K = Math.tan(Math.PI * 38.13547087602444 / RATE), Q = 0.5003270373238773, d = 1 + K / Q + K * K; return [1, -2, 1, 2 * (K * K - 1) / d, (1 - K / Q + K * K) / d]; })();
const blocks = (S, len, hop) => { const o = []; for (let i = 0; i + len <= S[0].length; i += hop) { let e = 0; for (const s of S) for (let k = i; k < i + len; k++) e += s[k] * s[k]; o.push(e / len); } return o; };
const LU = e => -0.691 + 10 * Math.log10(e + 1e-20), mean = a => a.reduce((s, v) => s + v, 0) / a.length;
const loudness = S => { const e = blocks(S.map(s => biquad(biquad(s, shelf), high)), RATE * 0.4 | 0, RATE * 0.1 | 0), g = e.filter(v => LU(v) > -70); if (!g.length) return [-Infinity, e]; const r = LU(mean(g)) - 10; return [LU(mean(g.filter(v => LU(v) > r))), e]; };
{ const s = Float32Array.from({ length: RATE * 5 }, (_, i) => Math.sin(i * 2 * Math.PI * 997 / RATE)); ok('the meter is right: a full 997 Hz tone in one channel reads -3.0', Math.abs(loudness([s, new Float32Array(s.length)])[0] + 3.01) < 0.05, loudness([s, new Float32Array(s.length)])[0].toFixed(2)); }
const [I, e] = loudness(A), peakIn = (t0, t1) => { let p = 0; for (const s of A) for (let i = t0 * RATE | 0; i < Math.min(N, t1 * RATE); i++) p = Math.max(p, Math.abs(s[i])); return p; };
// Peaks between samples: four points a sample, by a windowed sinc, only near loud samples.
const true4 = () => { let p = 0; const lim = peakIn(0, SECS) * 0.7; for (const s of A) for (let i = 8; i < N - 8; i++) if (Math.abs(s[i]) > lim) for (const f of [0.25, 0.5, 0.75]) { let v = 0; for (let k = -7; k <= 8; k++) { const d = k - f; v += s[i + k] * Math.sin(Math.PI * d) / (Math.PI * d) * (0.5 + 0.5 * Math.cos(Math.PI * d / 8.5)); } p = Math.max(p, Math.abs(v)); } return Math.max(p, peakIn(0, SECS)); };
const peak = true4(), dB = v => 20 * Math.log10(v + 1e-12);
ok('no errors in the page', !errs.length, errs.join()); ok('every sample is a number', x.every(Number.isFinite)); ok('silent until asked', peakIn(0, 1) == 0);
ok('sounds once asked', peakIn(2, 6) > 0.01, dB(peakIn(2, 6)).toFixed(1) + ' dB'); ok('loudness between -32 and -20', I > -32 && I < -20, I.toFixed(1) + ' LUFS'); ok('peaks stay under -6 dB', peak < 0.5, dB(peak).toFixed(1) + ' dB true peak');
// Startling: how much louder any tenth of a second is than the half second before it, in the loudness scale, above a quiet floor of -45.
const eq = e.map(v => Math.max(LU(v), -45)); let jump = 0, jt = 0; for (let i = 12; i < eq.length; i++) { const d = eq[i] - Math.max(...eq.slice(i - 5, i)); if (d > jump) { jump = d; jt = i / 10; } } ok('nothing startles: no 0.1 s step over 9 LU', jump < 9, `${jump.toFixed(1)} at ${jt.toFixed(1)} s, up to ${eq[Math.round(jt * 10)].toFixed(0)} LUFS`);
// A click is one sample that breaks from its neighbours: the third difference against its own average over 50 ms. Noise alone reaches about 6.
const clicks = s => { const d = new Float32Array(s.length), M = RATE / 20 | 0; for (let i = 3; i < s.length; i++) d[i] = Math.abs(s[i] - 3 * s[i - 1] + 3 * s[i - 2] - s[i - 3]); let worst = 0, at = 0; for (let i = 0; i + M <= s.length; i += M) { let e = 0, m = 0, k = 0; for (let j = i; j < i + M; j++) { e += d[j] * d[j]; if (d[j] > m) { m = d[j]; k = j; } } const q = m / Math.sqrt(e / M + 1e-9); if (m > 3e-4 && q > worst) { worst = q; at = k / RATE; } } return [worst, at]; };
{ const [w, at] = clicks(A[0]), s = A[0].slice(RATE * 20, RATE * 30); for (let i = RATE * 5; i < s.length; i++) s[i] += 0.02; const [p] = clicks(s); ok('no clicks, and a planted step of 0.02 is caught', w < 8 && p > 8, `${w.toFixed(1)} at ${at.toFixed(2)} s; planted ${p.toFixed(1)}`); }
{ const g = gaps.filter(q => q[0] < 20), a = g.filter(q => q[0] < 10.5), p = g.find(q => q[1] > 0.17); ok('the twin beats slowly while the two are together, and faster as they part', a.length > 50 && a.every(q => q[1] < 0.06) && p && p[0] > 11 && p[0] < 13.5, `${a.length} ${Math.max(...a.map(q => q[1])).toFixed(3)} parted at ${p?.[0].toFixed(1)} s`); }
ok('fades out when turned off', peakIn(SECS - 1, SECS) < 0.002 && peakIn(SECS - 2.97, SECS - 2.9) >= 0, dB(peakIn(SECS - 1, SECS)).toFixed(0) + ' dB');
// Spectrum: Hann windows of 4096, both channels summed.
const W = 4096, win = Float64Array.from({ length: W }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / W));
const fft = (re, im) => { for (let i = 1, j = 0; i < W; i++) { let q = W >> 1; for (; j & q; q >>= 1) j ^= q; j ^= q; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } } for (let l = 2; l <= W; l <<= 1) { const a = -2 * Math.PI / l; for (let k = 0; k < l / 2; k++) { const c = Math.cos(a * k), s = Math.sin(a * k); for (let i = k; i < W; i += l) { const j = i + l / 2, tr = re[j] * c - im[j] * s, ti = re[j] * s + im[j] * c; re[j] = re[i] - tr; im[j] = im[i] - ti; re[i] += tr; im[i] += ti; } } } };
const cols = Math.min(1400, Math.floor(N / W)), hop = Math.floor((N - W) / cols), sum = new Float64Array(W / 2), spec = []; for (let c = 0; c < cols; c++) { const re = new Float64Array(W), im = new Float64Array(W); for (let i = 0; i < W; i++) re[i] = (A[0][c * hop + i] + A[1][c * hop + i]) / 2 * win[i]; fft(re, im); const p = new Float64Array(W / 2); for (let i = 0; i < W / 2; i++) { p[i] = re[i] ** 2 + im[i] ** 2; sum[i] += p[i]; } spec.push(p); }
const bands = [[20, 120], [120, 250], [250, 500], [500, 1000], [1000, 2000], [2000, 4000], [4000, 8000], [8000, 20000]], tot = sum.reduce((a, v) => a + v, 0), share = ([a, z]) => { let s = 0; for (let i = 0; i < W / 2; i++) { const f = i * RATE / W; if (f >= a && f < z) s += sum[i]; } return s / tot; };
ok('little above 4 kHz', share([4000, 20000]) < 0.02, bands.map(q => `${q[0]}-${q[1]}: ${(100 * share(q)).toFixed(1)}%`).join('  '));
if (LONG) {
  const min = Array.from({ length: Math.floor(SECS / 60) }, (_, i) => LU(mean(e.slice(i * 600, i * 600 + 596))).toFixed(1)); console.log('each minute, LUFS:', min.join(' ')); console.log('share of time under -50 LUFS:', (100 * e.filter(v => LU(v) < -50).length / e.length).toFixed(0) + '%', ' catches:', marks.length);
  const h = Buffer.alloc(44), pcm = Buffer.alloc(N * 4); for (let i = 0; i < 2 * N; i++) pcm.writeInt16LE(Math.round(x[i] * 32767), i * 2); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(RATE, 24); h.writeUInt32LE(RATE * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40); fs.writeFileSync(process.argv[3], Buffer.concat([h, pcm]));
  const H = 500, img = Buffer.alloc((cols + 1) * H); for (let y = 0; y < H; y++) { const f = 60 * (8000 / 60) ** (1 - y / (H - 1)), k = Math.max(1, Math.round(f * W / RATE)); for (let c = 0; c < cols; c++) img[y * (cols + 1) + 1 + c] = Math.max(0, Math.min(255, (10 * Math.log10(spec[c][k] + 1e-12) + 30) * 4)); }
  const crc = u => { let c = ~0; for (const v of u) { c ^= v; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xEDB88320 : 0); } return ~c >>> 0; }, chunk = (t, d) => { const o = Buffer.alloc(12 + d.length); o.writeUInt32BE(d.length); o.write(t, 4); d.copy(o, 8); o.writeUInt32BE(crc(o.subarray(4, 8 + d.length)), 8 + d.length); return o; }, ih = Buffer.alloc(13); ih.writeUInt32BE(cols); ih.writeUInt32BE(H, 4); ih[8] = 8; fs.writeFileSync(process.argv[4], Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(img)), chunk('IEND', Buffer.alloc(0))]));
}
console.log(`${n - bad} of ${n} passed (${EXPECT} expected)`); process.exit(bad || n != EXPECT ? 1 : 0);
