// Flashing, counted at every place of the picture, without a browser: the real engines, the page's own rules for when a new picture (slower91.js) or new colours (colours91.js) are shown.
// Two counts, after WCAG 2.2, "general flash and red flash thresholds" (w3.org/TR/WCAG22):
//   light: from light to dark and back, by a tenth of full brightness or more;
//   red: to or from a colour with R/(R+G+B) of 0.8 or more (linear values), by more than 0.2 in the CIE 1976 u'v' diagram, and back. Black has no place in that diagram; we give it that of white.
//   Both are counted twice: at every place by itself, and in the mean colour of blocks of 8 by 8 places, because the eye mixes neighbouring dots (found 1 Jan: places that kept to the limit, each at its own time, and blocks that did not).
// A patch counts when its places flash in the same second: places that flash at other times do not add to it, so a longer run does not make it larger by itself.
// Our limit is stricter than theirs: no joined patch of more than one hundredth of the picture in which every place flashes three times or more in a second.
// node tests/x1991/places91.test.mjs        a choice, within two minutes
// ALL=chaos|magnets|attractors|mandelbrot|toy|forgeries node ...   every display, shape, layout, file and palette at every speed;  HZ=120: pictures in a second;  LIST=1: every line;  TSV=file: figures
// ONLY=expression: only the settings with such a name.  FEW=1: only the settings that are shown at every picture, without random and held colours, which are slowed.  PLANT=off: every picture at once, as before the limit;  PLANT=faster: the key Faster leaves Lorenz smooth;  PLANT=layout: layout 4 of the magnets at full speed;  PLANT=both: colours that move faster, as before 1 Jan, which only the blocks find;  PLANT=red: a picture that changes between dark red and blue, which the light count misses
import { Colours91, Shown91, count as sets } from '../../src/worlds/attractors/x1991/colours91.js'; import { Slower91 } from '../../src/worlds/attractors/x1991/slower91.js';
import { Dots91, PALETTE as DOTS, PRESETS, NAMES } from '../../src/worlds/chaosgame/x1991/dots91.js'; import { Magnets91 } from '../../src/worlds/pendulum/x1991/magnets91.js'; import { PALETTE as MAGS, FILES as MAGFILES } from '../../src/worlds/pendulum/x1991/data91.js';
import { Attract91 } from '../../src/worlds/attractors/x1991/attract91.js'; import { PALETTE as ATTS, FILES as ATTFILES } from '../../src/worlds/attractors/x1991/files91.js'; import { pace } from '../../src/worlds/attractors/x1991/mode91.js';
import { Mandel91, PALETTE as MANDEL } from '../../src/worlds/mandelbrot/x1991/mandel91.js'; import { Slow91 } from '../../src/worlds/toy/x1991/mode91.js'; import { FILES as TOYFILES } from '../../src/worlds/toy/x1991/toy91.js';
import { Forge, SECONDS as DRAWS, openFile } from '../../src/worlds/forgeries/x1991/mode91.js'; import { FILES as FORGED, VIEWS } from '../../src/worlds/forgeries/x1991/forge91s.js';
import { scattered } from '../../src/worlds/pendulum/x1991/mode91.js';
import { readFileSync, appendFileSync } from 'node:fs';
const PLANT = process.env.PLANT || '', OFF = PLANT === 'off', ALL = process.env.ALL || '', HZ = +process.env.HZ || 60, SECONDS = +process.env.SECONDS || 4; let ran = 0, bad = 0; const worst = { light: [0, ''], red: [0, ''], 'light in blocks': [0, ''], 'red in blocks': [0, ''] };
const SOON = ['attractors/x1991/shell91.js', 'pendulum/x1991/mode91.js'].every(f => /slower\.soon\(performance\.now\(\)\)/.test(readFileSync(new URL(`../../src/worlds/${f}`, import.meta.url), 'utf8').match(/const press = [^]*?\n[^]*?;/)[0]));      // does a colour key count as a key pressed soon after another?
const MIXED = ['attractors/x1991/shell91.js', 'pendulum/x1991/mode91.js'].every(f => readFileSync(new URL(`../../src/worlds/${f}`, import.meta.url), 'utf8').includes('slower.mixed = '));      // are random and shifted colours slowed?
const BOTH = PLANT !== 'both' && readFileSync(new URL('../../src/worlds/attractors/x1991/shell91.js', import.meta.url), 'utf8').includes('if (paints?.spin) slower.both(now); if (slower.holds(');      // are moving colours slowed?
const SCATTERED = PLANT !== 'layout' && readFileSync(new URL('../../src/worlds/pendulum/x1991/mode91.js', import.meta.url), 'utf8').includes('slower.mixed = !paints.counted || scattered(g);');      // is layout 4 of the magnets slowed?
let clock = 1e5; performance.now = () => clock;
const keysOf = f => [...readFileSync(new URL(`../../src/worlds/${f}`, import.meta.url), 'utf8').match(/(?:counted: |new Slower91\()(\[[^\]]*\])/)[1].matchAll(/'([^']*)'/g)].map(m => m[1]);
const KEYS = { attractors: keysOf('attractors/x1991/mode91.js'), chaosgame: keysOf('chaosgame/x1991/mode91.js'), magnets: keysOf('pendulum/x1991/mode91.js'), mandelbrot: 'all', toy: 'all', forgeries: [...'mMtTzZ', 'F4', 'F5', 'F6', 'F7', 'left', 'right', 'less', 'more', 'at-f', 'at-h', 'at-p', 'back', 'box0', 'box1', 'box2', 'box3', 'box4', 'planet', 'clouds', 'Restart'] };

// ----- colours: each gets a number, and a table says between which two numbers a change counts -----
const ids = new Map(), look = [], far2 = new Float32Array(1 << 22), pairs = new Uint8Array(1 << 22), BIT = 11;      // up to 2,048 colours
function number(css) {
  if (ids.has(css)) return ids.get(css); const id = look.length; if (id >= 1 << BIT) throw Error('too many colours'); ids.set(css, id);
  const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(css.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }), X = 0.4124 * r + 0.3576 * g + 0.1805 * b, Y = 0.2126 * r + 0.7152 * g + 0.0722 * b, Z = 0.0193 * r + 0.1192 * g + 0.9505 * b, D = X + 15 * Y + 3 * Z;
  const me = { Y, rgb: [r, g, b], red: r + g + b > 0 && r / (r + g + b) >= 0.8, u: D ? 4 * X / D : 0.19784, v: D ? 9 * Y / D : 0.46834 }; look.push(me);
  look.forEach((o, k) => { const d = Math.hypot(me.u - o.u, me.v - o.v), q = (me.red || o.red) && d > 0.2 ? 1 : 0; far2[id << BIT | k] = far2[k << BIT | id] = d; pairs[id << BIT | k] = pairs[k << BIT | id] = q; }); return id;
}
class Count {                                                   // one palette on one picture
  constructor(N) { this.N = N; this.first = true; this.last = new Uint16Array(N); this.ext = new Uint16Array(N); this.way = new Int8Array(N); this.rnow = new Uint16Array(N); this.rwas = new Uint16Array(N); this.at = [0, 1].map(() => new Float32Array(5 * N).fill(-1e9)); this.n = [0, 1].map(() => new Uint8Array(N)); this.over = [0, 1].map(() => new Uint8Array(N)); this.hit = [0, 1].map(() => new Float64Array(N).fill(-1e9)); this.news = [[], []]; this.most = [0, 0]; this.when = [0, 0]; this.hit5 = [0, 1].map(() => new Float64Array(this.hit[0].length).fill(-1e9)); this.news5 = [[], []]; this.most5 = [0, 0]; }
  turn(k, p, ms) { const q = 5 * p + this.n[k][p]; if (ms - this.at[k][5 * p + (this.n[k][p] + 1) % 5] < SEC) { this.hit5[k][p] = ms; this.news5[k].push(p); } this.n[k][p] = (this.n[k][p] + 1) % 5; if (ms - this.at[k][q] < SEC) { this.over[k][p] = 1; this.hit[k][p] = ms; this.news[k].push(p); } this.at[k][q] = ms; }      // the sixth turn within a second is the third flash
  // list: the places that have changed since the last picture, where they are known; otherwise every place is looked at
  show(fb, was, map, moved, ms, list) {
    const { N, last, ext, way, rnow, rwas } = this, some = list && !moved && !this.first, end = some ? list.length : N;
    for (let z = 0; z < end; z++) { const p = some ? list[z] : z;
      if (!moved && fb[p] === was[p] && !this.first) continue; const c = map[fb[p]]; if (this.first) { last[p] = ext[p] = rnow[p] = rwas[p] = c; continue; } if (c === last[p]) continue; last[p] = c;
      const d = look[c].Y - look[ext[p]].Y; if (way[p] * d > 0) ext[p] = c; else if (Math.abs(d) >= 0.1) { way[p] = d > 0 ? 1 : -1; ext[p] = c; this.turn(0, p, ms); }
      if (pairs[c << BIT | rnow[p]]) { rwas[p] = rnow[p]; rnow[p] = c; this.turn(1, p, ms); } else if (rwas[p] !== rnow[p] && far2[c << BIT | rwas[p]] > far2[rnow[p] << BIT | rwas[p]]) rnow[p] = c; else if (rwas[p] === rnow[p]) rwas[p] = rnow[p] = c;
    }
    this.first = false;
  }
}
// The mean colour of each block of SIDE by SIDE places. How many places of a block have each colour number is kept up to date, so a picture in which little changes costs little.
const SIDE = +process.env.BLOCK || 8, uv = (r, g, b) => { const X = 0.4124 * r + 0.3576 * g + 0.1805 * b, Y = 0.2126 * r + 0.7152 * g + 0.0722 * b, Z = 0.0193 * r + 0.1192 * g + 0.9505 * b, D = X + 15 * Y + 3 * Z; return D > 1e-4 ? [4 * X / D, 9 * Y / D] : [0.19784, 0.46834]; };
class Blocks {
  constructor(N, W) { const H = N / W; this.w = Math.ceil(W / SIDE); const n = this.n = this.w * Math.ceil(H / SIDE); this.of = new Uint16Array(N); this.area = new Float64Array(n); for (let p = 0; p < N; p++) this.area[this.of[p] = (p / W / SIDE | 0) * this.w + (p % W / SIDE | 0)]++; this.was = null; this.has = null; this.size = 16; this.ext = new Float64Array(n); this.way = new Int8Array(n); this.now = Array(n).fill(null); this.before = Array(n).fill(null); this.at = [0, 1].map(() => Array.from({ length: n }, () => [])); this.over = [0, 1].map(() => new Uint8Array(n)); this.hit = [0, 1].map(() => new Float64Array(n).fill(-1e9)); this.news = [[], []]; this.most = [0, 0]; this.when = [0, 0]; this.hit5 = [0, 1].map(() => new Float64Array(this.hit[0].length).fill(-1e9)); this.news5 = [[], []]; this.most5 = [0, 0]; this.touched = new Uint8Array(n); }
  turn(k, i, ms) { const t = this.at[k][i]; t.push(ms); if (t.length > 6) t.shift(); if (t.length >= 5 && ms - t.at(-5) < SEC) { this.hit5[k][i] = ms; this.news5[k].push(i); } if (t.length === 6 && ms - t[0] < SEC) { this.over[k][i] = 1; this.hit[k][i] = ms; this.news[k].push(i); } }
  show(fb, map, moved, ms, list) {
    const first = !this.was; if (first) { this.size = Math.max(16, map.length); this.has = new Int32Array(this.size * this.n); } const { of, has, touched, n, size } = this; if (first) { this.was = new Uint8Array(fb.length); for (let p = 0; p < fb.length; p++) { if (fb[p] >= size) throw Error('a colour number without a colour'); has[size * of[p] + (this.was[p] = fb[p])]++; } }
    else { const was = this.was, end = list ? list.length : fb.length; for (let z = 0; z < end; z++) { const p = list ? list[z] : z; if (fb[p] !== was[p]) { const o = size * of[p]; has[o + was[p]]--; has[o + (was[p] = fb[p])]++; touched[of[p]] = 1; } } }
    const C = map.map(c => look[c].rgb);
    for (let i = 0; i < n; i++) {
      if (!first && !moved && !touched[i]) continue; touched[i] = 0; let r = 0, g = 0, b = 0; for (let c = 0; c < C.length; c++) { const q = has[size * i + c]; if (q) { r += q * C[c][0]; g += q * C[c][1]; b += q * C[c][2]; } } const a = this.area[i]; r /= a; g /= a; b /= a;
      const Y = 0.2126 * r + 0.7152 * g + 0.0722 * b, me = [...uv(r, g, b), r + g + b > 1e-4 && r / (r + g + b) >= 0.8]; if (first) { this.ext[i] = Y; this.now[i] = this.before[i] = me; continue; }
      const d = Y - this.ext[i]; if (this.way[i] * d > 0) this.ext[i] = Y; else if (Math.abs(d) >= 0.1) { this.way[i] = d > 0 ? 1 : -1; this.ext[i] = Y; this.turn(0, i, ms); }
      const old = this.now[i], far = this.before[i], D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);      // the same rule as for a single place
      if ((me[2] || old[2]) && D(me, old) > 0.2) { this.before[i] = old; this.now[i] = me; this.turn(1, i, ms); } else if (far === old) this.before[i] = this.now[i] = me; else if (D(me, far) > D(old, far)) this.now[i] = me;
    }
  }
}
const SEC = 1000.01;      // a second, its last moment included
function patch(over, W) { const N = over.length, H = N / W; let big = 0; const seen = new Uint8Array(N); for (let p = 0; p < N; p++) if (over[p] && !seen[p]) { const s = [p]; seen[p] = 1; let c = 0; while (s.length) { const q = s.pop(), x = q % W, y = q / W | 0; c++; for (let b = Math.max(0, y - 1); b <= Math.min(H - 1, y + 1); b++) for (let a = Math.max(0, x - 1); a <= Math.min(W - 1, x + 1); a++) { const r = b * W + a; if (over[r] && !seen[r]) { seen[r] = 1; s.push(r); } } } big = Math.max(big, c); } return big; }

// The largest patch of places whose third flash came within the last second. Asked at every picture, for the peak can be short. A patch grows only where a place has just been added, so only those patches are measured.
let round = 0;
function together(c, W, ms) {
  const mark = c.mark ??= new Uint32Array(c.hit[0].length), end = mark.length;
  for (const [hit, news, most, when] of [[c.hit, c.news, c.most, c.when], [c.hit5, c.news5, c.most5, null]]) for (const k of [0, 1]) if (news[k].length) {
    const o = hit[k]; round++; for (const p of news[k]) if (mark[p] !== round) { const s = [p]; mark[p] = round; let n = 0; while (s.length) { const q = s.pop(), x = q % W; n++; for (let y = q - W; y <= q + W; y += W) if (y >= 0 && y < end) for (let d = x ? -1 : 0; d < 2 && x + d < W; d++) { const a = y + d; if (mark[a] !== round && ms - o[a] < SEC) { mark[a] = round; s.push(a); } } } if (n > most[k]) { most[k] = n; if (when) when[k] = ms; } } news[k].length = 0;
  }
}

// ----- one setting: the page's loop, with one count for each palette -----
// m: { program, make, own(g) the picture's colours, each(g), turn(g), wide }.  how: { keys, file, palettes: 'own' | 'all' | 'moving' }
function setting(name, m, speed, { keys = [], file = false, palettes = 'own', hold = null, from = 0, once = [], secs = SECONDS } = {}) {
  if (process.env.ONLY && !RegExp(process.env.ONLY).test(name)) return [];
  clock += 1e5; let g = m.make(); const s = new Slower91(KEYS[m.program] ?? null); s.begin(clock); clock += 5000; if (file) s.set(); for (const k of keys) { s.key(k, clock); m.key ? m.key(g, k) : g.key(k); clock += 1100; } s.mixed = !!m.mixed?.(g);
  const see = m.see || (g => g.fb), N = see(g).length, slow = s.slow(speed), was = new Uint8Array(N), list = [], dice = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647, add = (title, prepare = () => {}, more = {}) => { const c = new Colours91(m.program, m.own(g), dice(7 + list.length)); prepare(c); list.push({ title, c, shown: new Shown91(m.apart ?? 1000), count: new Count(N), css: null, map: null, due: 0, ...more }); const v = list.at(-1); if (c.spin && !v.s) v.s = s.twin(); };
  const held = spins => { for (const spin of spins) for (const [title, ...ks] of [['Next colours', 'Alt+A'], ['Random colours', 'Alt+B'], ['Grey', 'Alt+M'], ['One step forward', 'Alt+J'], ['One step back', 'Alt+K'], ['forward and back in turn', 'Alt+J', 'Alt+K'], ['Next and Original in turn', 'Alt+A', 'Alt+D'], ...(spin ? [['Alt Y', 'Alt+Y']] : [])]) add(`${title} held${spin ? ', colours moving ' + (spin === 1 ? 'on' : 'back') : ''}`, c => { c.spin = spin; }, { held: ks, s: SOON ? s.twin() : null }); };
  const chance = i => add(`random colours ${i}`, c => c.key('Alt+B'), { s: MIXED ? s.twin() : null });
  const A = k => c => { for (let i = 0; i < k; i++) c.key('Alt+A'); };
  if (m.program === 'forgeries') list.push({ title: 'its own colours', count: new Count(N), css: null });
  else if (palettes === 'moving') { for (let k = 0; k < sets(m.program); k++) for (const spin of [1, 2]) add(`colours ${k} moving ${spin === 1 ? 'on' : 'back'}`, c => { A(k)(c); c.spin = spin; }); for (let i = 0; i < 6; i++) add(`random colours ${i} moving`, c => { c.key('Alt+B'); c.spin = 1 + i % 2; }); add('grey moving', c => { c.key('Alt+M'); c.spin = 1; }); held([0, 1, 2]); }
  else { add('original colours'); if (palettes === 'all' && !slow) { for (let k = 1; k < sets(m.program); k++) add(`colours ${k}`, A(k)); add('grey', c => c.key('Alt+M')); if (!process.env.FEW) { for (let i = 0; i < 3; i++) chance(i); held([0]); } } }
  for (const v of list) v.blocks = new Blocks(N, m.wide || 640);
  const EVERY = Math.round(HZ / 30);                            // a held key comes 30 times a second
  const most = m.most || 5000; let b = 0, pictures = 0, base = m.own(g), f = 0; const t0 = clock;
  for (; f < secs * HZ; f++) {
    clock = t0 + f * 1000 / HZ;
    if (hold && f >= from * HZ && !(f % EVERY)) { const k = hold[f / EVERY % hold.length]; if (k === 'Restart') { s.begin(clock); g = m.make(); base = m.own(g); for (const v of list) if (v.c) v.c = new Colours91(m.program, base); } else { s.key(k, clock); for (const v of list) v.s?.key(k, clock); m.key ? m.key(g, k) : g.key(k); if (g.stopped && m.program !== 'magnets') g.turn(); } }
    if (!g.idle) { let n = 0; for (b += speed / HZ; b >= m.each(g) && n++ < most;) { b -= m.each(g); m.turn(g); } if (n >= most) b = 0; }
    for (const [k, t] of once) if (f === Math.round(t * HZ)) { if (k.startsWith('Alt+')) { for (const v of list) { v.c.key(k); v.s ??= s.twin(); v.s.soon(clock); } } else { s.key(k, clock); for (const v of list) v.s?.key(k, clock); g.key(k); if (g.stopped) g.turn(); } }
    s.mixed = !!m.mixed?.(g); const wait = s.holds(speed, clock) && !OFF; if (!wait) pictures++; const own = wait && !list.some(v => v.s) ? base : m.own(g);
    const fb = see(g); let news = null; if (!wait) { news = []; for (let p = 0; p < N; p++) if (fb[p] !== was[p]) news.push(p); }
    for (const v of list) {
      if (v.s) { if (own !== base) v.c.begin(own); if (v.held && !(f % EVERY)) { v.c.key(v.held[f / EVERY % v.held.length]); v.s.soon(clock); } v.s.mixed = MIXED && !v.c.counted || s.mixed; if (BOTH && v.c.spin) v.s.both(clock); if (v.s.holds(speed, clock) && !OFF) continue; } else if (wait) continue;
      let css = own; if (v.c) { if (own !== base && !v.s) v.c.begin(own); if (v.held && !v.s && !(f % EVERY)) v.c.key(v.held[f / EVERY % v.held.length]); const turns = (f + 1) / HZ * (speed || 30) / m.each(g); if (v.shown.at(v.c, turns - v.due >= 8, clock, m.may && (() => m.may(g)))) v.due = turns; css = v.shown.now; if (OFF) css = v.c.css; }
      const moved = css !== v.css; if (moved) { v.css = css; v.map = css.map(number); } v.count.show(fb, was, v.map, moved || !!v.s, clock, news); v.blocks.show(fb, v.map, moved, clock, v.s ? null : news);
    }
    for (const v of list) { together(v.count, m.wide || 640, clock); together(v.blocks, v.blocks.w, clock); }
    base = own; if (!wait) was.set(fb);
  }
  const rows = []; for (const v of list) for (const k of [0, 1, 2, 3]) { const o = k < 2 ? v.count.over[k] : v.blocks.over[k - 2], N = o.length, all = o.reduce((a, x) => a + x, 0), big = k < 2 ? v.count.most[k] : v.blocks.most[k - 2], kind = (k & 1 ? 'red' : 'light') + (k < 2 ? '' : ' in blocks'), title = `${name}, speed x${speed}, ${v.title}`; const src = k < 2 ? v.count : v.blocks, near = src.most5[k & 1] / N, when = src.when[k & 1] ? (src.when[k & 1] - t0) / 1000 : 0; rows.push({ near, when, kind, title: v.title, all: all / N, big: big / N }); if (big / N > worst[kind][0]) worst[kind] = [big / N, title]; if (process.env.TSV) appendFileSync(process.env.TSV, [m.program, name, speed, HZ, v.title, kind, (100 * big / N).toFixed(3), (100 * all / N).toFixed(3), slow ? 'slowed' : 'smooth', g.steps ?? '', (100 * near).toFixed(3), when.toFixed(2)].join('\t') + '\n'); }
  const wrong = rows.filter(r => r.big > 0.01), pc = x => (100 * x).toFixed(2) + '%', top = k => rows.filter(r => r.kind === k).reduce((a, r) => r.big > a.big ? r : a), l = top('light'), r = top('red'), lb = top('light in blocks'), rb = top('red in blocks'); ran++; if (wrong.length) bad++;
  if (wrong.length || !ALL || process.env.LIST) console.log(`${wrong.length ? 'FAIL' : 'ok  '} ${name}, speed x${speed}: largest patch light ${pc(l.big)} (${l.title}), red ${pc(r.big)} (${r.title}), in blocks light ${pc(lb.big)} (${lb.title}), red ${pc(rb.big)} (${rb.title}); ${list.length} palettes, ${pictures} pictures in ${secs} s${slow ? ', slowed' : ''}`);
  return rows;
}
const g1 = g => g.turn(), chaos = (i, file) => ({ program: 'chaosgame', own: () => DOTS, turn: g1, each: g => (g.real ? 0.0001 : 0.0000273) * (g.flock ? 2074 : 16), make: () => { const g = new Dots91(); if (file) g.loadFile(file); else g.go(i); g.limit = 0; return g; } });
const magnets = (layout, seed = 5, file) => ({ program: 'magnets', mixed: g => SCATTERED && scattered(g), own: () => MAGS, turn: g => g.loop(), key: (g, k) => { g.key(k); g.loop(); }, each: g => (0.65 + 0.052 * g.n) / 1000, make: () => { const g = new Magnets91({ seed }); for (let i = 1; i < layout; i++) { g.key('F3'); g.loop(); } if (file) g.loadFile(file); return g; } });
const attract = (d, file) => ({ program: 'attractors', own: () => ATTS, turn: g1, each: pace, make: () => { const g = new Attract91(); if (file) g.loadFile(file); for (let i = 0; i < d; i++) g.key('d'); return g; } });
const mandel = { program: 'mandelbrot', own: () => MANDEL, turn: g1, most: 20000, each: g => g.cubic ? 0.00015 + 0.0000142 * g.work : 0.000022 + 0.0000018 * g.work, apart: /new Shown91\(spec\.colours && !spec\.colours\.may \? 1000 : 0\)/.test(readFileSync(new URL('../../src/worlds/attractors/x1991/shell91.js', import.meta.url), 'utf8')) ? 1000 : 0, make: () => new Mandel91() };
const toy = (rule, file) => ({ program: 'toy', wide: 480, own: g => g.show(), may: g => g.may(), apart: 0, turn: g1, each: () => 0.1, make: () => { const g = new Slow91(); if (file) g.loadFile(file); else g.choose(rule); return g; } });
// Its full screen is 320 by 200, shown as large as the four boxes, so it is read on the same 640 by 480 places.
const wideView = new Uint8Array(307200), seeForge = g => { if (g.fb.length === 307200) return g.fb; for (let y = 0; y < 480; y++) for (let x = 0, a = 320 * (y * 200 / 480 | 0); x < 640; x++) wideView[640 * y + x] = g.fb[a + (x >> 1)]; return wideView; };
const forge = (view, file) => ({ see: seeForge, program: 'forgeries', own: g => g.palette, turn: g1, each: g => g.job || g.queue.length ? DRAWS[g.drawing][g.full ? 1 : 0] : 0.02, make: () => { const g = new Forge(), t = clock; Object.defineProperty(g, 'clock', { get: () => (clock - t) / 1000 }); if (file) openFile(g, file); if (view) g.render(view); return g; } });
const HOLD = { forgeries: [...'mMtTzrR', 'F4', 'F5', 'F6', 'F7', 'left', 'right', 'less', 'more', 'at-f', 'at-h', 'at-p', 'box0', 'box1', 'box2', 'box3', 'back', 'Restart'], chaosgame: ['n', 'N', 'F3', ' ', 'f', 'r', 'j', 'J', 't', 'l', 'Restart'], attractors: [...'dDntwvxyzabcoulsfNTWVXYZABCOULSF ', 'alt+i', 'Restart'], mandelbrot: [...'mjernfsluvabxcdwLUVABW ', 'i', 'fewer', 'more', 'Insert', 'Delete', 'ArrowLeft', 'ArrowDown', 'Alt+C', 'Restart'],
  toy: ['t', 'T', 'w', 'F5', ' ', 'Restart'], magnets: [...'vrs0123456789cCxXkKbBgGfFdD+-hijtTlLaeyunzZ ', 'Shift+Space', 'F3', 'Enter', 'Insert', 'Delete', 'Up', 'Left', 'Alt+R', 'Alt+V', 'Ctrl+Z', ',', '.'] };
const holdAll = (name, m, v, keys = []) => { for (const k of HOLD[m.program]) setting(`${name}, ${k === ' ' ? 'Space' : k} held`, m, v, { keys, hold: [k] }); };
const SPEEDS = [0.3, 1, 10, 60];        // the last one stands for "As fast as possible"
if (PLANT === 'red') {      // a third of the picture changes between dark red and blue 20 times a second. By light alone nothing happens: .086 and .029
  const fb = new Uint8Array(640 * 480); const rows = setting('planted red and blue', { program: 'chaosgame', own: () => ['#aa0000', '#0000aa'], each: () => 0.05, turn: g => g.fb.fill(++g.steps & 1, 0, 102400), make: () => ({ fb, steps: 0, key() {} }) }, 1); console.log(`light finds ${(100 * rows[0].big).toFixed(1)}%, red finds ${(100 * rows[1].big).toFixed(1)}%`); process.exit(rows[0].big === 0 && rows[1].big > 0.3 ? 1 : 2);
}
if (!ALL) {
  for (const v of [1, 10]) { setting('chaos Manyleg', chaos(5), v, { palettes: 'all' }); setting('chaos Sierpinski', chaos(2), v); setting('magnets layout 3', magnets(3), v, { keys: ['Enter'], palettes: 'all' }); setting('attractors, Lorenz', attract(0), v, { palettes: 'all' }); }
  setting('magnets layout 4, number 60000', magnets(4, 60000), 1, { keys: ['Enter'], palettes: 'all', secs: 11 });      // PLANT=layout shows here, in the blocks
  for (const d of [2, 3]) { setting(`attractors display ${d + 1}`, attract(d), 1, { palettes: 'all' }); setting(`attractors display ${d + 1}, Trails pressed`, attract(d), 1, { keys: ['t'] }); }
  setting('mandelbrot', mandel, 1, { palettes: 'moving', secs: 6 });      // held colour keys among them: at 4 s the fault of 1 Jan did not show
  for (const k of [[], ['.', '.']]) setting(`attractors display 8${k.length ? ', Faster pressed twice' : ''}`, attract(7), 1, { keys: k, secs: 15 });      // Lorenz again, as the others leave it: the quick one on 1 Jan
  setting('mandelbrot, zoom in held', mandel, 60, { hold: ['Insert'], from: 3.5, palettes: 'moving', secs: 6 });      // PLANT=both shows here, in the blocks
  setting('toy hodge', toy('hodge'), 10); setting('toy nluky', toy('nluky'), 10);
} else for (const v of (process.env.SPEED ? [+process.env.SPEED] : SPEEDS)) {
  const all = { palettes: 'all' };
  if (ALL === 'chaos') { PRESETS.forEach((p, i) => { for (const keys of [[], ['f']]) setting(`chaos ${p.name}${keys.length ? ', frame' : ''}`, chaos(i), v, { keys, ...all }); }); for (const n of NAMES) setting(`chaos file ${n}`, chaos(0, n), v, { file: true }); for (let c = 1; c < 9; c++) setting(`chaos Fern, colouring +${c}`, chaos(1), v, { keys: Array(c).fill('J') }); setting('chaos Fern, Trace', chaos(1), v, { keys: ['t'] }); }
  if (ALL === 'magnets') { for (let l = 1; l < 8; l++) for (const seed of l === 4 || l === 7 ? [5, 77, 4321, 60000] : [5]) for (const keys of [['Enter'], ['F3', 'Enter']]) setting(`magnets layout ${l}, number ${seed}, ${keys}`, magnets(l, seed), v, { keys, ...all }); for (const f of Object.keys(MAGFILES)) setting(`magnets file ${f}`, magnets(1, 5, f), v, { keys: ['Enter'], file: true }); for (const k of 'TLFBGCDHIJAEYU') setting(`magnets layout 3, key ${k}`, magnets(3), v, { keys: ['Enter', k] }); }
  if (ALL === 'starts') for (const n of process.env.STARTS.split(',')) setting(`magnets layout ${process.env.LAYOUT || 4}, number ${n}, Enter`, magnets(+(process.env.LAYOUT || 4), +n), v, { keys: ['Enter'], ...all });      // START numbers: where the magnets of layouts 4 and 7 go
  if (ALL === 'attractors') { for (let d = 0; d < 15; d++) for (const keys of [[], ['n'], ['n', 'n'], ['n', 'n', 'n'], ['n', 'n', 'n', 'n'], ['t'], ['t', 't'], ['v'], ['L'], ['l'], ['f'], ['A'], ['a']].filter(k => !process.env.FEW || k.every(q => q === 'n'))) setting(`attractors, D ${d} times${keys.length ? ', then ' + keys.join(' ') : ''}`, attract(d), v, { keys, ...all }); if (!process.env.FEW) for (const f of Object.keys(ATTFILES)) setting(`attractors file ${f}`, attract(0, f), v, { file: true }); }
  if (ALL === 'keys') { holdAll('chaos Fern', chaos(1), v); holdAll('chaos Manyleg', chaos(5), v); holdAll('magnets layout 3', magnets(3), v, ['Enter']); for (const d of [0, 1, 2, 3, 4, 5, 6]) holdAll(`attractors display ${d + 1}`, attract(d), v); holdAll('mandelbrot', mandel, v); holdAll('toy hodge', toy('hodge'), v); holdAll('toy tube', toy('tube'), v); }
  if (ALL === 'mandelbrot') for (const keys of [[], ['j'], ['e'], ['r'], ['n'], ['W'], ['w']]) setting(`mandelbrot${keys.length ? ', key ' + keys : ''}`, mandel, v, { keys, palettes: 'moving' });
  // Lorenz never repeats: many minutes of its two displays, plain and with 27 points
  if (ALL === 'lorenz') setting(`attractors, D ${process.env.D || 0} times${process.env.N ? ', then n' : ''}`, attract(+(process.env.D || 0)), v, { keys: process.env.N ? ['n'] : [], ...all });
  // moving colours and a drawing together: from the start, and with a key, a zoom or other colours in the middle of it
  if (ALL === 'both') for (const t of [1, 2.3, 3.6, 5]) for (const k of ['r', 'j', 'e', 'n', 'Insert', 'Delete', 'Alt+A', 'Alt+B', 'Alt+Y']) setting(`mandelbrot, ${k} pressed at ${t} s`, mandel, v, { once: [[k, t], [k, t + 0.4]], palettes: 'moving', secs: 8 });
  // zoom and arrow keys held for ten seconds while the colours move: the worst case known on 1 Jan, as fast as possible with Shift Enter
  if (ALL === 'zoom') for (const k of ['Delete', 'Insert', 'ArrowLeft', 'ArrowDown', 'r', 'W']) for (const from of [3, 3.25, 3.5, 3.75]) setting(`mandelbrot, ${k} held from ${from} s`, mandel, v, { hold: [k], from, palettes: 'moving', secs: 14 });
  if (ALL === 'still') for (const keys of [[], ['j'], ['e'], ['r'], ['n'], ['W'], ['w']]) setting(`mandelbrot still${keys.length ? ', key ' + keys : ''}`, mandel, v, { keys, ...all });
  if (ALL === 'forgeries') { for (const w of ['', ...VIEWS]) setting(`forgeries ${w || 'four boxes'}`, forge(w), v, { secs: +process.env.SECONDS || 15 }); for (const f of Object.keys(FORGED)) setting(`forgeries file ${f}`, forge('', f), v, { secs: +process.env.SECONDS || 15 }); for (const w of ['', 'planet', 'mountain']) for (const k of HOLD.forgeries) setting(`forgeries ${w || 'four boxes'}, ${k} held`, forge(w), v, { hold: [k], secs: 4 }); for (const pair of [['F4', 'F7'], ['planet', 'clouds']]) setting(`forgeries, ${pair} in turn`, { ...forge(''), key: (g, k) => VIEWS.includes(k) ? (g.full && g.back(), g.render(k)) : g.key(k) }, v, { hold: pair, secs: 4 }); }
  if (ALL === 'toy') { for (const r of ['hodge', 'eat', 'nluky', 'tube']) setting(`toy ${r}`, toy(r), v, all); for (const f of TOYFILES) setting(`toy file ${f}`, toy('', f), v, all); }
}
// The rule by itself: keys pressed one after another, and a program that was never counted
{ const s = new Slower91('all'); s.begin(0); let t = 5000, shown = 0; for (let f = 0; f < 120; f++) { t += 1000 / 60; s.key('n', t); if (!s.holds(1, t) || OFF) shown++; } const good = shown <= 12; ran++; if (!good) bad++; console.log(`${good ? 'ok  ' : 'FAIL'} a key held down: ${shown} pictures in two seconds`); }
{ const good = new Slower91().slow(1) && !new Slower91(['d']).slow(1) && new Slower91(['d']).slow(0) && new Slower91(['d']).slow(10) && !new Slower91('all').slow(10); ran++; if (!good) bad++; console.log(`${good ? 'ok  ' : 'FAIL'} a program that was never counted is slowed, a counted one only at the faster speeds`); }
// Faster in Lorenz: pressed once, twenty times or held, the page shows at most five pictures in any second after it
for (const hz of [60, 120]) for (const d of [0, 7]) for (const [how, at] of [['once', [0]], ['20 times', [...Array(20).keys()].map(i => i * 0.2)], ['held for ten seconds', [...Array(300).keys()].map(i => i / 30)]]) {
  const g = attract(d).make(), s = new Slower91(PLANT === 'faster' ? [...KEYS.attractors, '.'] : KEYS.attractors), due = at.map(t => Math.round(t * hz)), seen = []; s.begin(0);
  for (let f = -5 * hz; f < 20 * hz; f++) { const t = 1e5 + f * 1000 / hz; if (due.includes(f)) { s.key('.', t); g.key('.'); } if ((!s.holds(1, t) || OFF) && f >= 0) seen.push(t); }
  let most = 0; for (let i = 0, j = 0; i < seen.length; i++) { while (seen[i] - seen[j] >= 1000) j++; most = Math.max(most, i - j + 1); }
  const good = most <= 5 && seen.length > 80 && pace(g) === pace(attract(d).make()); ran++; if (!good) bad++; console.log(`${good ? 'ok  ' : 'FAIL'} Lorenz${d ? ' after seven D' : ''}, Faster ${how}, at ${hz}: at most ${most} pictures in a second`); }
// While the colours move, whatever is pressed and however often the picture starts again: never more than five pictures in a second, and five cannot hold three flashes
for (const hz of [60, 120]) { const s = new Slower91('all'); let t = 1e5, n = 7, most = 0; const at = [], dice = () => (n = n * 16807 % 2147483647) / 2147483647, keys = ['Insert', 'Delete', 'ArrowLeft', 'r', 'W', ' ', 'Alt+A']; s.begin(t); s.holds(1, t);
  for (let f = 0; f < 600 * hz; f++) { t += 1000 / hz; if (dice() < 0.3) { const k = keys[dice() * 7 | 0]; k === 'Alt+A' ? s.soon(t) : s.key(k, t); } if (dice() < 0.02) s.begin(t); if (BOTH) s.both(t); if (!s.holds([0, 1, 10, 60][dice() * 4 | 0], t)) at.push(t); } for (let i = 0, j = 0; i < at.length; i++) { while (at[i] - at[j] >= 1000) j++; most = Math.max(most, i - j + 1); }
  const good = most <= 5; ran++; if (!good) bad++; console.log(`${good ? 'ok  ' : 'FAIL'} moving colours, ten minutes of random keys at ${hz}: at most ${most} pictures in a second`); }
if (!ALL && ran !== 35) { bad++; console.log('FAIL wrong count'); } for (const k in worst) console.log(`largest patch, ${k}: ${(100 * worst[k][0]).toFixed(2)}% (${worst[k][1]})`); console.log(`${ran} checks, ${bad} failed`); process.exit(bad ? 1 : 0);
