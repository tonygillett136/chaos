// The sound of the dust, made live from its motion: no samples, off until asked.
//   five grains of the pinch are followed: each holds one note of a five-note scale, higher as the grain is higher. A whole pinch is one note; torn, it is a chord that never settles.
//   falling dust is a hiss of sand. Two grains let go almost the same sound as one, beat as they drift, and part.
import { step, STEP, defaultRules } from './model/lorenz.js';
const NOTES = [98, 110, 130.81, 146.83, 164.81, 196, 220, 261.63, 293.66, 329.63, 392, 440, 523.25];
export function createSound() {
  let ctx = null, out = null, voices = [], sand = null, on = false, timer = 0, gen = -1, grains = []; const R = defaultRules();
  const note = z => NOTES[Math.max(0, Math.min(NOTES.length - 1, Math.round((z - 6) / 40 * (NOTES.length - 1))))];
  function build() {
    ctx = new AudioContext(); const clip = ctx.createWaveShaper(), c = new Float32Array(1025); for (let i = 0; i < 1025; i++) c[i] = .6 * Math.tanh((i / 512 - 1) / .6); clip.curve = c; clip.connect(ctx.destination);
    const top = ctx.createBiquadFilter(); top.type = 'lowpass'; top.frequency.value = 2400; top.connect(clip); out = ctx.createGain(); out.gain.value = 0; out.connect(top);
    const echo = ctx.createDelay(1), back = ctx.createGain(), wet = ctx.createGain(); echo.delayTime.value = .43; back.gain.value = .42; wet.gain.value = .35; out.connect(echo); echo.connect(back); back.connect(echo); echo.connect(wet); wet.connect(top);
    voices = Array.from({ length: 7 }, () => { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), h = ctx.createGain(), p = ctx.createStereoPanner(); o.type = 'sine'; o2.type = 'triangle'; h.gain.value = .12; g.gain.value = 0; o.connect(g); o2.connect(h); h.connect(g); g.connect(p); p.connect(out); o.start(); o2.start(); return { o, o2, g, p }; });
    const b = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), d = b.getChannelData(0); let s = 11; for (let i = 0; i < d.length; i++) { s = s * 48271 % 2147483647; d[i] = s / 1073741823.5 - 1; } const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = b; n.loop = true; f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .5; g.gain.value = 0; n.connect(f); f.connect(g); g.connect(out); n.start(); sand = { f, g };
  }
  const say = (v, hz, loud, side) => { const t = ctx.currentTime; v.o.frequency.setTargetAtTime(hz, t, .07); v.o2.frequency.setTargetAtTime(hz * 2.003, t, .07); v.g.gain.setTargetAtTime(loud, t, .12); v.p.pan.setTargetAtTime(Math.max(-.7, Math.min(.7, side)), t, .1); };
  return {
    get on() { return on; }, get context() { return ctx; },
    async set(want) { on = want; clearTimeout(timer); if (want) { if (!ctx) build(); await ctx.resume(); if (on) out.gain.setTargetAtTime(.5, ctx.currentTime, .3); } else if (ctx) { out.gain.setTargetAtTime(0, ctx.currentTime, .08); timer = setTimeout(() => { if (!on) ctx.suspend(); }, 500); } },
    /** Each frame: what the tour gave the picture, how the dust is turned, and the threads. */
    tick(f, threads) {
      R.r = f.r; R.s = f.s; R.b = f.b; if (!on || !ctx) { gen = -1; return; } if (gen !== f.gen && f.age >= 0) { gen = f.gen; const { x, y, z, size } = f.pinch, k = size * .8, a = [[0, 0, 0], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1]]; grains = a.map(e => Float64Array.of(x + e[0] * k, y + e[1] * k, z + e[2] * k)); let t = 0; while (t < f.age) { for (const g of grains) step(g, R); t += STEP; } }
      const c = Math.cos(f.turn * Math.PI / 180), s = Math.sin(f.turn * Math.PI / 180), quiet = threads.length ? .35 : 1;
      grains.forEach((g, i) => { const n = Math.max(1, Math.ceil(f.h / Math.min(.006, .5 / f.r))), z = g[2]; if (f.h > 0) for (let j = 0; j < n; j++) step(g, R, f.h / n); const rush = f.h > 0 ? Math.min(1, Math.abs(g[2] - z) / f.h / 120 * f.k) : 0; say(voices[i], note(25 + (g[2] - f.mid) * f.k), f.age >= 0 && f.dt > 0 ? (.035 + .06 * rush) * quiet : 0, (c * g[0] - s * g[1]) / 26); });
      for (let i = 0; i < 2; i++) { const t = threads[i]; if (t?.going && f.dt > 0) say(voices[5 + i], 110 * 2 ** (t.q[2] / 24), .11, (c * t.q[0] - s * t.q[1]) / 26); else say(voices[5 + i], 110, 0, 0); }
      const fall = f.go >= 0 ? Math.max(0, Math.min(1, f.go / 2.2) * Math.min(1, (6.2 - f.go) / 2.6)) : 0; sand.g.gain.setTargetAtTime(f.dt > 0 ? .16 * fall : 0, ctx.currentTime, .15); sand.f.frequency.setTargetAtTime(1900 - 180 * Math.max(0, f.go), ctx.currentTime, .2);
    },
    /** One step of the number: a soft pluck, higher as the value is higher, on the same scale as the dust. */
    step(x) { if (!on || !ctx) return; const t = ctx.currentTime, o = ctx.createOscillator(), h = ctx.createOscillator(), g = ctx.createGain(), k = ctx.createGain(), hz = NOTES[Math.min(NOTES.length - 1, Math.floor(x * NOTES.length))] * 1.5; o.frequency.value = hz; h.frequency.value = hz * 3; h.type = 'triangle'; k.gain.value = .12; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .008); g.gain.setTargetAtTime(0, t + .01, .16); o.connect(g); h.connect(k); k.connect(g); g.connect(out); o.start(); h.start(); o.stop(t + 1.2); h.stop(t + 1.2); },
    stop() { if (ctx) out.gain.setTargetAtTime(0, ctx.currentTime, .06); }, start() { if (ctx && on) out.gain.setTargetAtTime(.5, ctx.currentTime, .3); }, dispose() { on = false; clearTimeout(timer); ctx?.close(); ctx = null; },
  };
}
