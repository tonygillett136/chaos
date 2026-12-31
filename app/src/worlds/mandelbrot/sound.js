// The sound of the fall, made from the motion: a tone that sinks for ever (each voice an octave below the last, fading in at the top and out at the bottom, one octave for every four times narrower),
// and sand running, louder the faster it goes. Off until asked.
export function createSound() {
  const A = new (globalThis.AudioContext ?? globalThis.webkitAudioContext)(), out = A.createGain(), low = A.createBiquadFilter(); out.gain.value = 0; low.type = 'lowpass'; low.frequency.value = 900; low.connect(out); out.connect(A.destination);
  const VOICES = 8, voices = Array.from({ length: VOICES }, (_, i) => { const o = A.createOscillator(), g = A.createGain(), p = A.createStereoPanner(); o.type = i % 2 ? 'triangle' : 'sine'; g.gain.value = 0; p.pan.value = (i % 3 - 1) * .4; o.connect(g); g.connect(p); p.connect(low); o.start(); return { o, g }; });
  const noise = A.createBufferSource(), b = A.createBuffer(1, A.sampleRate * 4, A.sampleRate), d = b.getChannelData(0); let last = 0; for (let i = 0; i < d.length; i++) { last = .86 * last + .14 * (Math.random() * 2 - 1); d[i] = last * 2.2; } for (let i = 0; i < 2000; i++) d[i] = d[i] * i / 2000 + d[d.length - 2000 + i] * (1 - i / 2000); noise.buffer = b; noise.loop = true; noise.loopEnd = 4 - 2000 / A.sampleRate; const band = A.createBiquadFilter(), run = A.createGain(); band.type = 'bandpass'; band.Q.value = .6; run.gain.value = 0; noise.connect(band); band.connect(run); run.connect(out); noise.start();
  let on = false, muted = false, still = false; const level = tau => out.gain.setTargetAtTime(on && !muted && !still ? .22 : 0, A.currentTime, tau);
  return {
    get on() { return on; }, context: A,
    set(want) { on = want; if (on) A.resume(); level(.25); },
    quiet(q) { muted = q; level(.1); },
    /** Paused: silent within half a second, and back again when it goes on. Told every frame. */
    rest(q) { if (q !== still) { still = q; level(q ? .06 : .15); } },
    /** octaves: how many times the view has halved; speed: how many a second. */
    follow(octaves, speed) { if (!on) return; const t = A.currentTime, move = Math.min(1, Math.abs(speed) / 1.3); voices.forEach(({ o, g }, i) => { const x = (((i - octaves / 2) % VOICES) + VOICES) % VOICES, bell = Math.exp(-(((x - 3.2) / 1.5) ** 2)); if (bell < 1e-3) o.frequency.setValueAtTime(27.5 * 2 ** x, t); else o.frequency.setTargetAtTime(27.5 * 2 ** x, t, .03); g.gain.setTargetAtTime(bell * (.10 + .20 * move), t, .08); }); run.gain.setTargetAtTime(.05 + .75 * move ** 1.5, t, .12); band.frequency.setTargetAtTime(350 + 1500 * move, t, .15); },
    /** A ball touches the sand. */
    tap(side, hard = 1) { if (!on || muted || still) return; const t = A.currentTime, o = A.createOscillator(), g = A.createGain(), p = A.createStereoPanner(); p.pan.value = side; o.frequency.setValueAtTime(side < 0 ? 196 : 233, t); o.frequency.exponentialRampToValueAtTime(side < 0 ? 98 : 116, t + .12); g.gain.setValueAtTime(.5 * hard, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g); g.connect(p); p.connect(out); o.start(t); o.stop(t + .32); },
    dispose() { on = false; A.close(); },
  };
}
