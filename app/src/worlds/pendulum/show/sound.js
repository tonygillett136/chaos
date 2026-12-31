// The sound of world 1, made live from the motion. No samples, no random numbers at play time, off until asked.
//   sand    noise through a band that opens as a bob goes faster
//   hills   one soft note each, all from one five-note scale; only the hill pulling hardest is heard
//   twin    a second bob let go beside an earlier one adds the same note, off by an amount that grows with the gap: the two beat, slowly, then faster, then part
//   catch   the hill's note settles, with its fifth
// The way out, the noise and the notes are engine/show/bus.js.
import { createBus } from '../../../engine/show/bus.js';
const SCALE = [196, 293.66, 246.94, 329.63, 220, 392, 146.83, 440, 164.81, 493.88, 123.47, 587.33]; // G D B E A ... any two sit well together
const VOICES = 3;

export function createSound({ context, level = 0.55 } = {}) {
  let bank = null, sim = null, given = null, twinGap = Infinity;
  let gone = false, offs = []; const seen = new Map();                       // run -> what has been noted of it

  const bus = createBus({ context, level, voices({ context: ctx, out, noise, gain, tone }) {
    const hiss = [noise(5.3, 11), noise(7.9, 29), noise(6.7, 53)];
    bank = Array.from({ length: VOICES }, (_, i) => {
      const pan = ctx.createStereoPanner(); pan.connect(out);
      const sand = gain(0, pan), band = ctx.createBiquadFilter(); band.type = 'bandpass'; band.frequency.value = 400; band.Q.value = 0.8; hiss[i].connect(band); band.connect(sand);
      const hum = gain(0, pan), notes = SCALE.map(hz => { const g = gain(0, hum); tone(hz, g); tone(hz * 2.001, gain(0.16, g)); return g; });
      const beat = gain(0, pan), twin = tone(196, beat), twin2 = tone(392, gain(0.16, beat));
      return { run: null, pan, sand, band, hum, notes, beat, twin, twin2 };
    });
  } }), { gain, tone, glide } = bus;

  const rules = () => sim?.rules ?? given;
  function catchNote(run) {
    if (!bus.on || !seen.has(run)) return;                    // finished out of sight: no sound
    const ctx = bus.context, i = rules().magnets.findIndex(m => m.id === run.end), t = ctx.currentTime, end = t + 5, pan = ctx.createStereoPanner(); pan.pan.value = side(run.s[0]); pan.connect(bus.out);
    const soft = (hz, v, rise, fall) => { const g = gain(0, pan), o = tone(hz, g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + rise); g.gain.setTargetAtTime(0, t + rise, fall); o.stop(end); return o; };
    const hz = i < 0 ? 98 : SCALE[i % SCALE.length]; const last = soft(hz, 0.085, 0.16, 0.9);
    if (i >= 0) { soft(hz * 1.5, 0.03, 0.24, 0.7); soft(hz / 2, 0.055, 0.2, 0.8); }
    last.onended = () => pan.disconnect();
  }
  const rest = r => { const me = seen.get(r); if (!r.done || !me) return 1; const now = bus.context?.currentTime ?? 0; me.end ??= now; return Math.max(0, 1 - (now - me.end) / 3); }; // once caught, a bob goes quiet over three seconds, though it still rocks a little
  const side = x => Math.max(-0.6, Math.min(0.6, x * 0.35));

  // Where the earlier of two near-identical runs was after the same time of swinging.
  function apart(me, run) {
    if (run.twin) return Math.hypot(run.twin.s[0] - run.s[0], run.twin.s[1] - run.s[1]); // let go together
    const p = me.partner; if (!p) return Infinity;
    while (me.at < p.log.length - 1 && p.log[me.at + 1][0] <= run.t) me.at++;
    const a = p.log[me.at], b = p.log[me.at + 1]; if (!b) return Infinity; const k = Math.max(0, (run.t - a[0]) / (b[0] - a[0] || 1));
    return Math.hypot(a[1] + (b[1] - a[1]) * k - run.s[0], a[2] + (b[2] - a[2]) * k - run.s[1]);
  }

  return {
    get on() { return bus.on; }, get context() { return bus.context; }, get gap() { return twinGap; }, // how far the newest bob is from where its neighbour was; Infinity when it has none
    enable: bus.enable, disable: bus.disable, stream: bus.stream,
    // Listen to a sim. The second argument is its rules, for a sim that does not carry them.
    attach(s, r) {
      if (gone) return; given = r ?? given; if (s === sim) return; sim = s; seen.clear();
      for (const off of offs.splice(0)) off?.(); offs = [s.on('caught', catchNote), s.on('none', catchNote)];   // one sim at a time
    },
    tick(runs, cam) {
      if (!sim) return;
      const M = rules()?.magnets ?? [], h2 = rules()?.h2 ?? 0.0625, held = r => r.id === 'held' || r.a !== undefined && !r.twin, moving = runs.filter(r => !held(r) && rest(r) > 0 && Math.hypot(r.s[2], r.s[3]) > 0.004);
      for (const r of runs) { if (held(r) || seen.has(r)) continue;
        const partner = 'twin' in r ? null : [...seen.values()].reverse().find(q => Math.hypot(q.x - r.start.x, q.y - r.start.y) < 0.03 && q.log.length > 5);
        seen.set(r, { x: r.start.x, y: r.start.y, log: [[0, r.start.x, r.start.y]], partner, at: 0 }); if (seen.size > 24) seen.delete(seen.keys().next().value); }
      for (const r of moving) { const l = seen.get(r)?.log; if (l && l.length < 4000 && r.t > l.at(-1)[0]) l.push([r.t, r.s[0], r.s[1]]); }
      if (!bus.on) return;                                    // notes are kept even in silence, so a twin can be heard as soon as sound is asked for
      // A voice stays with its bob; a free one takes the newest bob without a voice.
      for (const v of bank) if (v.run && !moving.includes(v.run)) v.run = null;
      for (const r of [...moving].reverse()) if (!bank.some(v => v.run === r)) { const v = bank.find(q => !q.run); if (v) v.run = r; }
      const t = bus.context.currentTime, many = 1 / Math.sqrt(Math.max(1, bank.filter(v => v.run).length)), tide = 0.72 + 0.28 * Math.sin(t / 17) * Math.sin(t / 41); // the notes ebb over minutes, so long watching has quiet in it
      twinGap = Infinity;
      for (const v of bank) {
        const r = v.run; if (!r) { glide(v.sand.gain, 0, 0.25); glide(v.hum.gain, 0, 0.5); glide(v.beat.gain, 0, 0.4); continue; }
        const calm = rest(r) * Math.min(1, 0.1 + r.t / 2.5), [x, y, a, b] = r.s, speed = Math.hypot(a, b), k = Math.min(1, speed / 2.2);
        glide(v.pan.pan, side(x - (cam?.tx ?? 0)), 0.12); glide(v.band.frequency, 260 + 1100 * k, 0.08); glide(v.sand.gain, 0.62 * k * Math.sqrt(k) * many * calm, 0.17);
        let best = -1, pull = 0; M.forEach((m, i) => { if (m.q <= 0) return; const d2 = (m.x - x) ** 2 + (m.y - y) ** 2, f = m.q * Math.sqrt(d2) / (d2 + h2) ** 1.5 + (d2 < 0.03 ? 9 : 0); if (f > pull) { pull = f; best = i; } }); // on top of a hill the pull is nil, but it is still that hill's
        const near = Math.min(1, pull / 3), loud = 0.115 * (0.25 + 0.75 * near) * Math.min(1, speed / 0.35) * tide * many * calm;
        v.notes.forEach((g, i) => glide(g.gain, i === best % SCALE.length && best >= 0 ? 1 : 0, 0.2)); glide(v.hum.gain, loud, 0.32);
        const gap = apart(seen.get(r), r); twinGap = Math.min(twinGap, gap); const hz = SCALE[Math.max(0, best) % SCALE.length] + Math.min(6, 0.25 + gap * 14);
        glide(v.twin.frequency, hz, 0.06); glide(v.twin2.frequency, hz * 2.001, 0.06); glide(v.beat.gain, gap < 0.5 ? loud * 0.85 : 0, gap < 0.5 ? 0.32 : 0.5);
      }
    },
    dispose() {
      if (gone) return; gone = true; for (const off of offs.splice(0)) off?.(); seen.clear(); sim = given = bank = null; bus.dispose();
    },
  };
}
