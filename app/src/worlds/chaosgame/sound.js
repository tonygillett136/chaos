// Made from the picture's own motion: sand landing, leaves stirring, and the stem, whose note sinks as it bends. Off until asked. No samples.
const CEILING = .6;
export function createSound() {
  let ctx = null, on = false, veiled = false, veils = new Set(), out, sand, stir, hum = [], sleep, gone = false, next = 0, seed = 7; const run = [];
  const rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647, gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; }, to = (p, v, tau) => p.setTargetAtTime(v, ctx.currentTime, tau);
  function noise(sec) { const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0), f = Math.floor(ctx.sampleRate * .05); for (let i = 0; i < n; i++) d[i] = 2 * rnd() - 1; for (let i = 0; i < f; i++) { const k = i / f; d[i] = d[i] * Math.sqrt(k) + d[n - f + i] * Math.sqrt(1 - k); } const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = sec - .05; s.start(); run.push(s); return s; }
  function build() {
    ctx = new AudioContext({ latencyHint: 'interactive' }); const clip = ctx.createWaveShaper(), c = new Float32Array(2049); for (let i = 0; i < 2049; i++) c[i] = CEILING * Math.tanh((i / 1024 - 1) / CEILING); clip.curve = c; clip.connect(ctx.destination);
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -18; lim.ratio.value = 10; lim.connect(clip); const top = ctx.createBiquadFilter(); top.type = 'lowpass'; top.frequency.value = 5200; top.connect(lim); out = gain(0, top);
    const band = (hz, q, s) => { const g = gain(0, out), f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = q; f.connect(g); noise(s).connect(f); return { g, f }; }; sand = band(3400, .7, 5.3); stir = band(620, .9, 7.1);
    hum = [1, 1.5, 2.005].map((k, i) => { const g = gain(0, out), o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 110 * k; o.connect(g); o.start(); run.push(o); return { g, o, k, v: [.13, .05, .03][i] }; });
  }
  /** One grain landing: a very short knock, higher the smaller it is. */
  function tick(v, pan) { const t = ctx.currentTime + rnd() * .05, o = ctx.createOscillator(), g = ctx.createGain(), p = ctx.createStereoPanner(); p.pan.value = pan; o.type = 'triangle'; o.frequency.setValueAtTime(900 + 2600 * rnd() ** 2, t); o.frequency.exponentialRampToValueAtTime(420, t + .03); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .002); g.gain.exponentialRampToValueAtTime(1e-4, t + .05); o.connect(g).connect(p).connect(out); o.start(t); o.stop(t + .06); o.onended = () => p.disconnect(); }
  /** The one grain comes down: a small wooden note, one for each rule, so that the dice can be heard. */
  function hop(l) { const t = ctx.currentTime, f = 196 * [1, 1.5, 1.2, 1.8, 2, 2.4, 2.7, 3][l % 8]; for (const [k, v, s] of [[1, .22, .3], [2.76, .07, .09]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .003); g.gain.exponentialRampToValueAtTime(1e-4, t + s); o.connect(g).connect(out); o.start(t); o.stop(t + s + .01); o.onended = () => g.disconnect(); } }
  return {
    get on() { return on; }, get context() { return ctx; }, get levels() { return ctx ? { out: out.gain.value, sand: sand.g.gain.value, stir: stir.g.gain.value, hum: hum[0].g.gain.value, hz: hum[0].o.frequency.value } : null; },
    async enable() { if (gone) return; if (!ctx) build(); clearTimeout(sleep); on = true; if (veiled) return; await ctx.resume(); if (on && !veiled) { out.gain.cancelScheduledValues(ctx.currentTime); to(out.gain, .8, .4); } },
    /** A tab that nobody sees, or a page the host has quietened, is silent, and sounds again when it is looked at. */
    veil(why, v) { v ? veils.add(why) : veils.delete(why); if (veiled === veils.size > 0) return; veiled = v = veils.size > 0; if (!on || !ctx) return; clearTimeout(sleep); out.gain.cancelScheduledValues(ctx.currentTime); if (v) { to(out.gain, 0, .06); sleep = setTimeout(() => ctx?.suspend(), 500); } else ctx.resume().then(() => { if (on && !veiled && ctx) { out.gain.cancelScheduledValues(ctx.currentTime); to(out.gain, .8, .4); } }); },
    disable() { if (!on) return; on = false; out.gain.cancelScheduledValues(ctx.currentTime); to(out.gain, 0, .12); sleep = setTimeout(() => ctx.suspend(), 1000); },
    tick({ fall, move, bend, two, knock = [] }) { if (!on || veiled) return; for (const l of knock) hop(l); to(sand.g.gain, .20 * Math.max(0, fall - .12), .15); to(sand.f.frequency, 2400 + 1800 * fall, .2); to(stir.g.gain, .42 * move ** 1.3, .12); to(stir.f.frequency, 380 + 900 * move, .15);
      const hz = 146.8 * 2 ** (-Math.min(1.5, Math.abs(bend)) * .55); hum.forEach(h => { to(h.o.frequency, hz * h.k, .12); to(h.g.gain, h.v * Math.min(1, .10 + move * 1.6) * (h.k === 1.5 && !two ? 0 : 1), .25); });
      const now = ctx.currentTime; if (now > next) { next = now + .03 + .22 * rnd() * (1.15 - fall); tick(.02 + .05 * rnd() * (.4 + fall), rnd() * 1.2 - .6); } },
    dispose() { gone = true; on = false; clearTimeout(sleep); for (const r of run) r.stop(); ctx?.close().catch(() => {}); ctx = null; },
  };
}
