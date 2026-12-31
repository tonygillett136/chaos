// Sound made from the motion, off until asked. Rain: a hiss as strong as the number of drops falling now. Rivers: three low murmurs, left, middle and right, each as
// strong as the model's flow there. Beads: a soft tone each, higher the faster it rolls. No samples.
export function createSound() {
  let cx = null, on = false, hushed = false, out, rain, rivers = [], beads = [], live = [], sleep, gone = false; const to = (p, v, tau) => p.setTargetAtTime(v, cx.currentTime, tau);
  function build() {
    cx = new AudioContext({ latencyHint: 'interactive' }); const soft = cx.createWaveShaper(), curve = new Float32Array(2049); for (let i = 0; i < 2049; i++) curve[i] = .6 * Math.tanh((i / 1024 - 1) / .6); soft.curve = curve; soft.connect(cx.destination); out = cx.createGain(); out.gain.value = 0; out.connect(soft);
    const n = cx.sampleRate * 6, b = cx.createBuffer(1, n, cx.sampleRate), d = b.getChannelData(0); let s = 11; for (let i = 0; i < n; i++) { s = s * 48271 % 2147483647; d[i] = s / 1073741823.5 - 1; } const f = cx.sampleRate * .1 | 0; for (let i = 0; i < f; i++) { const k = i / f; d[i] = d[i] * Math.sqrt(k) + d[n - f + i] * Math.sqrt(1 - k); }
    const band = (type, hz, q, pan, rate, start) => { const src = cx.createBufferSource(), w = cx.createBiquadFilter(), g = cx.createGain(), p = cx.createStereoPanner(); src.buffer = b; src.loop = true; src.loopEnd = 5.9; src.playbackRate.value = rate; w.type = type; w.frequency.value = hz; w.Q.value = q; g.gain.value = 0; p.pan.value = pan; src.connect(w); w.connect(g); g.connect(p); p.connect(out); src.start(0, start); live.push(src); return { w, g }; };
    rain = band('bandpass', 3400, .5, 0, 1, 0); rivers = [-.7, 0, .7].map((pan, i) => band('bandpass', [230, 175, 260][i], .9, pan, .6, i));
    beads = [196, 246.94].map((hz, i) => { const o = cx.createOscillator(), g = cx.createGain(), p = cx.createStereoPanner(); o.frequency.value = hz; g.gain.value = 0; o.connect(g); g.connect(p); p.connect(out); o.start(); live.push(o); return { o, g, p, hz }; });
  }
  // Built at once, asleep: a browser may take a tenth of a second over it, and nobody sees that while the world is still opening. The press only wakes it.
  try { build(); cx.suspend(); } catch { cx = null; }
  return { get on() { return on; }, get levels() { return cx && { out: out.gain.value, rain: rain.g.gain.value, rivers: rivers.map(r => r.g.gain.value), beads: beads.map(r => r.g.gain.value) }; },
    async enable() { if (gone) return; if (!cx) build(); clearTimeout(sleep); on = true; if (hushed) return; await cx.resume(); if (on && cx && !hushed) to(out.gain, .8, .4); else if (hushed) cx?.suspend(); },
    /** Hidden, or behind another screen: silent at once, and as before afterwards. */
    hush(v) { if (hushed === !!v) return; hushed = !!v; if (!cx || gone) return; if (v) { clearTimeout(sleep); out.gain.cancelScheduledValues(0); out.gain.value = 0; cx.suspend(); } else if (on) this.enable(); },
    get state() { return cx?.state ?? 'none'; },
    disable() { if (!on) return; on = false; to(out.gain, 0, .1); sleep = setTimeout(() => cx?.suspend(), 900); },
    /** drops: falling a second; flow: three shares, 0 to 1; roll: for each bead its speed in map widths a second, and its place -1 to 1; moving: false while paused. */
    tick({ drops, flow, roll, moving }) { if (!on || hushed) return; const m = moving ? 1 : 0; to(rain.g.gain, m * .22 * Math.min(1, Math.sqrt(drops / 10000)), .3); rivers.forEach((r, i) => { const v = Math.min(1, flow[i]); to(r.g.gain, m * .9 * v, .5); to(r.w.frequency, [230, 175, 260][i] * (1 + .6 * v), .5); }); beads.forEach((q, i) => { const [v, x] = roll[i]; to(q.g.gain, m * Math.min(.09, v * 1.1), .12); to(q.o.frequency, q.hz * (1 + 2 * v), .1); to(q.p.pan, Math.max(-1, Math.min(1, x)), .1); }); },
    dispose() { gone = true; on = false; clearTimeout(sleep); for (const s of live) s.stop(); cx?.close().catch(() => {}); cx = null; } };
}
