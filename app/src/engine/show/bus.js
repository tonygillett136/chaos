// What every world's sound goes through, and what it is made from. No samples, no random numbers at play time, off until asked.
// Everything ends in a compressor and a curve that cannot pass 0.6 of full scale.
const CEILING = 0.6;
/** voices(bus): called once, when sound is first asked for, to make whatever sounds without end; connect it to bus.out. level: how loud all of it is; brightest: nothing much above this, in Hz. */
export function createBus({ context, level, brightest = 3200, voices }) {
  let ctx = null, end = null, out = null, on = false, gone = false, sleep = null, running = [], building = false;   // running: everything that sounds without end, so that it can be stopped
  function noise(seconds, seed) {
    const n = Math.floor(ctx.sampleRate * seconds), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let s = seed;
    for (let i = 0; i < n; i++) { s = s * 48271 % 2147483647; d[i] = s / 1073741823.5 - 1; }
    const f = Math.floor(ctx.sampleRate * 0.05); for (let i = 0; i < f; i++) { const k = i / f; d[i] = d[i] * Math.sqrt(k) + d[n - f + i] * Math.sqrt(1 - k); } // no seam
    const src = ctx.createBufferSource(); src.buffer = b; src.loop = true; src.loopEnd = seconds - 0.05; src.start(); running.push(src); return src;
  }
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  const tone = (hz, to, type = 'sine') => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = hz; o.connect(to); o.start(); if (building) running.push(o); return o; };
  const told = new WeakMap(); // the last value each control was sent, so nothing is sent twice
  const glide = (p, v, tau) => { const q = told.get(p); if (q !== undefined && Math.abs(q - v) <= 1e-3 * Math.abs(q)) return; told.set(p, v); p.setTargetAtTime(v, ctx.currentTime, tau); };
  function build() {
    building = true;
    ctx = context ?? new AudioContext({ latencyHint: 'interactive' });
    const clip = ctx.createWaveShaper(), curve = new Float32Array(2049); for (let i = 0; i < 2049; i++) curve[i] = CEILING * Math.tanh((i / 1024 - 1) / CEILING); clip.curve = curve; clip.connect(ctx.destination); end = clip;
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -16; lim.knee.value = 8; lim.ratio.value = 12; lim.attack.value = 0.004; lim.release.value = 0.25; lim.connect(clip);
    const top = ctx.createBiquadFilter(); top.type = 'lowpass'; top.frequency.value = brightest; top.Q.value = 0.5; top.connect(lim); // nothing sharp
    out = gain(0, top);
    voices(bus); building = false;
  }
  const bus = {
    get on() { return on; }, get context() { return ctx; }, get out() { return out; }, noise, gain, tone, glide, build,
    // Call from a press: browsers keep sound off until then.
    async enable() {
      if (gone) return;
      if (!ctx) build(); clearTimeout(sleep); on = true; if (!context) await ctx.resume(); if (!on) return;
      const g = out.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(level, t, 0.5);
    },
    // The same sound as a stream, for a film made on this computer; null when it is off. release() lets go of it.
    stream() { if (!on || !ctx?.createMediaStreamDestination) return null; const d = ctx.createMediaStreamDestination(); end.connect(d); return { stream: d.stream, release() { try { end.disconnect(d); } catch { /* already closed */ } } }; },
    disable() { if (!on) return; on = false; const g = out.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(0, t, 0.15); if (!context) sleep = setTimeout(() => ctx.suspend(), 1200); },
    dispose() {
      if (gone) return; gone = true; on = false; clearTimeout(sleep);
      if (ctx) { end.disconnect(); for (const o of running) o.stop(); if (!context) ctx.close().catch(() => {}); } ctx = end = out = null; running = [];
    },
  };
  return bus;
}
