// Shows that the checks can fail: each line plants one fault in a copy of the show and names the check that must notice.
// node tests/show/guards.mjs          the fast ones, about a minute     node tests/show/guards.mjs sound   the sound ones, about a minute
import fs from 'fs'; import os from 'os'; import path from 'path'; import { spawn } from 'child_process';
const APP = path.resolve(import.meta.dirname, '../..'), LOOK = path.resolve(APP, '../prototypes/look3'), SOUND = process.argv[2] == 'sound', TEST = SOUND ? 'sound' : 'show';
const F = SOUND ? [
  ['sound', "out = gain(0, top);", "out = gain(0.4, top);", 'silent until asked', ['if (!bus.on) return;             ', 'if (!bus.context) bus.build();   ']],
  ['sound', 'level = 0.55 }', 'level = 4 }', 'loudness between'],
  ['sound', 'level = 0.55 }', 'level = 0.005 }', 'sounds once asked'],
  ['sound', 'curve[i] = CEILING * Math.tanh((i / 1024 - 1) / CEILING)', 'curve[i] = 4 * (i / 1024 - 1)', 'peaks stay under'],
  ['sound', 'soft(hz, 0.085, 0.16, 0.9)', 'soft(hz, 0.9, 0.004, 0.9)', 'nothing startles'],
  ['sound', 'g.setTargetAtTime(0, t, 0.15);', '', 'fades out'],
  ['sound', '[r.t, r.s[0], r.s[1]]', '[r.t * 1.3, r.s[0], r.s[1]]', 'the twin beats slowly'],
  ['sound', "top.frequency.value = brightest", "top.frequency.value = 20000", 'little above 4 kHz', ['band.Q.value = 0.8', "band.Q.value = 0.8; band.type = 'highpass'"]],
  ['sound', 'glide(v.pan.pan, side(', 'glide(v.pan.pan, sideways(', 'no errors in the page'],
] : [
  ['show', '[33, () =>', '[34, () =>', "lines come when look3's do"],
  ['show', 'at(-1.6479771807724894,', 'at(-1.6579771807724894,', "bobs stop when look3's do"],
  ['show', 'at(1.349821122726385,', 'at(1.349821122726,', 'the opening starts are the grains'],
  ['show', 'say(OPENING.side, done(brass, 2.5))', 'say(OPENING.side, after(16))', 'no line outstays its event'],
  ['show', 's.fill + dt * 0.055', 's.fill + dt * 0.07', "the map fills as look3's does"],
  ['show', 'HIGH = [0, 3.35, -2.45, 0, 0.06', 'HIGH = [0, 3.35, -2.45, 0, 0.9', 'hills stand near where they were approved'],
  ['show', '[0, () => { steel =', "[0, () => { store.commit('x', d => { d.speed = 2; }); steel =", 'nothing is written to the history'],
  ['show', "steel = place(OPEN.pair[0], 'steel', 0);", "steel = place(OPEN.pair[0], 'steel', 1);", 'a bob is falling at once'],
  ['show', 'if (!begin()) say', 'if (0) say', 'demo mode follows by itself'],
  ['show', 'SCENES[n % SCENES.length]', 'SCENES[n % 4]', 'none twice until all are done'],
  ['show', "place(pair.more[i], i & 1", "place(pair.more[0], i & 1", 'no start is used twice'],
  ['show', 'yield after(3); }   // the whole way in, and out again\n  }', '} yield after(40);\n  }', 'scenes last 45 to 80 s'],
  ['show', 'yield after(3); }   // the whole way in, and out again\n  }', '} yield after(18);\n  }', 'something new at least every 12 s'],
  ['show', 'say(second, done(b, 0.4))', 'say(second, after(30))', 'no line outstays its event in demo mode'],
  ['show', "    S.want = FULL; goto(", "    say('More.', after(1)); S.want = FULL; goto(", 'one or two lines a scene'],
  ['show', 'dt * (s.fast ? FULL / 2', 'dt * (s.fast ? FULL / 5', 'swept in two seconds'],
  ['show', 'yield after(3); }   // the whole way in, and out again\n  }', "} place(pair.steel, 'steel', 0);\n  }", 'no scene begins with a bob still swinging'],
  ['show', "const b = place(pair.brass,", "const b = place(pair.steel,", 'each scene has neighbours that part'],
  ['show', "goto(spec(lean(LOW, side), s.rules, [pair.steel, pair.brass], 'demo'), 7)", "goto(spec([0, 0.8, -1, 0, 0.15, 6], HOME, [], 'demo'), 7)", 'every bob is let go inside the picture'],
  ['show', "goto(spec(lean(LOW, side), s.rules, [pair.steel, pair.brass], 'demo'), 7)", "goto(spec(lean(LOW, side), HOME, [], 'demo'), 7)", 'every hill is whole in the low view'],
  ['show', 'alongside(base, speed, c, Math.max(least, dur), m)', 'alongside(base, speed, c, 1.5, m)', 'the camera is slow and never jerks'],
  ['show', 'Math.max(-1.5 * dt, Math.min(1.5 * dt, to - seenFill))', 'to - seenFill', 'nor as the demo ends'],
  ['show', "s.on(e, r => patch(demo.sheet, r))", "s.on(e, r => patch(mine, r))", "the visitor's state, bobs and patches are as they were"],
  ['show', 'relay = true;', '', "the visitor's state, bobs and patches are as they were"],
  ['show', 'letGo(); later = []; mine', 'waiting = []; later = []; mine', 'nothing let go is lost'],
  ['show', 'here = true; mode = null; glide', 'here = true; glide', 'the show says and does nothing after a touch'],
  ['show', 'LAG = 3;', 'LAG = 1;', "the map waits for the visitor's bob"],
  ['show', 'if (busy()) return false; asked', 'asked', 'demo mode waits for a swinging bob'],
  ['show', 'idle() { asked = true; }', 'idle() {}', 'and starts when it has stopped'],
  ['show', "(show.leave(), 'back')", "(show.leave(), 'gone')", 'a touch gives the visitor back their sand'],
  ['show', 'if (!here) return; const s = store.state, keep', 'return; const s = store.state, keep', 'undo and redo carry the patches'],
  ['show', '!store.state.strip && ', '', 'never over an open bench'],
  ['show', 'sim.advance((time(i)', 'sim.advance(0.5 * (time(i)', 'a visitor takes over the scene'],
  ['show', 'else patch(mine, r);', 'else if (T < 100) patch(mine, r);', 'its catch leaves a patch'],
  ['show', 'holdMap = full > 0.05;', "store.commit('x', d => { d.speed = 2; }); holdMap = full > 0.05;", 'one undo brings'],
  ['show', 'base = b && !calm() ? mix', 'base = b ? mix', 'reduced motion: the camera only cuts'],
  ['show', "demo.sim.finish(place(p, p === pair.steel ? 'steel' : 'brass', 0)())", "place(p, 'steel', 0)", 'reduced motion: demo stills'],
  ['show', "x: p.x, y: p.y, vx", "x: p.x + clock % 0.01, y: p.y, vx", 'the opening ends the same at 30, 60 and 144'],
  ['show', 'const fitted = s => {', 'const fitted = s => { wide = 16 / 9;', '390 by 844: every bob whole'],
  ['show', 'v = fit(s.view, s.must, wide, film ? 0.05 : 0)', 'v = s.view', '1280 by 720: every bob whole'],
  ['frame', 'if (egg > ROUND)', 'if (egg > 9)', '1280 by 720: no bob over 1.12'],
  ['frame', 'return [L * (q * Z - w) / n', 'return [L * (q * Z - 0.5 * w) / n', 'the ball measure agrees with a sphere'],
  ['show', 'if (fresh.length) follow();', '', "a visitor's first bob is never cut"],
  ['show', 'LOW = [0, 1.25', 'LOW = [0, 0.3', 'hills stand near where they were approved'],
  ['show', 'showing = store.state.map.show; mine.quick = true;', 'showing = store.state.map.show;', 'the whole map is over half laid in 1 s'], ['show', 'showing = store.state.map.show; mine.quick = true;', "showing = store.state.map.show; mine.quick = showing === 'all';", 'and goes as quickly'], ['show', '* 1.1 + 0.06)) : Math.max', '* 9 + 0.06)) : Math.max', 'one way only, at under 1 a second'],
  ['show', "[34, () => { proof = last = reach(OPEN.here, 'brass'); }],", '', 'something is always moving in the opening'], ['show', 'mine.want = 0; mine.comb = 6;', 'mine.want = 0;', 'old furrows are nearly smooth'],
  ['show', '[0, S_CLOSE], [1.6, S_CLOSE]', '[0, S_LOW], [1.6, S_LOW]', 'starts low and close'], ['show', 'at(-1.4064880354065712, 0.9795433047617409)', 'at(-1.4130757709479542, 0.9832085226501718)', 'ends on the split'], ['show', ': OPEN.fall, false); }', ': { ...OPEN.fall, to: 1 }, false); }', 'the opening falls into the edge'], ['show', 'y: SLICK.y, to: 0.25', 'y: SLICK.y, to: 0.001', 'stops while a curve still shows'], ['show', 'WHOLE = 4;', 'WHOLE = 0.5;', 'it ends on the whole shattered map'], ['show', 'fall: { x: SLICK.x, y: SLICK.y', 'fall: { x: 0, y: 1', "three endings at every tenfold step of the opening's fall"],
  ['show', 'paces(rest - 0.3), marks, m)', 'paces(rest + 4).slice(0, 1), marks, m)', 'an offer stands still'], ['show', '{ quiet = 0; raise = true; }', '{ quiet = 0; raise = true; goto({ ...up(), view: MID }, 6); }', 'an offer stands still'], ['show', 'return m.m && x < 1 ?', 'return 0 ?', 'its start never leaves the screen'], ['show', 'BACK = 0.8', 'BACK = 4', 'a landing is back within'], ['show', '(picture.behind ?? 0)', '0', 'the fall eases when the picture falls behind'],
  ['show', 'ease(slip.t / 6)', 'ease(slip.t * 9)', 'the table turns slippery while one watches'], ['show', 'note = null; thaw();', 'note = null;', 'a touch while it turns gives the visitor'], ['scenes', 'y: -1.9737266366639223, to: 1e-4', 'y: -1.9737266366639223, to: 1e-3', 'one scene falls the whole way in'], ['show', 'twins = dive = null; if (away) away = null;', 'twins = null;', "a touch in the demo's fall brings back"], ['show', 'if (left <= 1e-4) { d.at.w = d.to;', 'if (left <= 0.05) {', 'a fall ends exactly where it is told to'], ['show', 'hillsWere = M; if (here', 'hillsWere = M; if (0 && here', 'twelve magnets, and every layout, whole'], ['show', "if (!whole || (aim.name === 'high' || aim.name === 'wide') &&", 'if (!whole || false &&', 'twelve magnets, and every layout, whole'],
  ['show', "s = { view: f.view, name: 'fork', must: [...f.must, ...marks] }", "s = { view: f.view, name: 'fork', must: hillsOf(rules) }", "the visitor's fork: both whole"], ['show', 'FORK = [0, 1.5, -1.6', 'FORK = [0, 0.2, -1.6', 'once parted, neither hides the other'], ['show', "w(b, 'brass', {", "w(b, 'brass', { left: SET + 0.5,", 'let go at the same moment'], ['show', 'r.a = 0.98; joined = r;', 'joined = null;', 'the brass is a hair smaller'], ['show', 'side: [px * side, py * side], ', '', 'it slides in from beside'], ['show', 'mine.sink = SET;', '', 'old furrows are smoothed first'], ['show', 'if (had) had.end = r.end; else patch', 'patch', 'colours kept once each'], ['show', 'if (mode === null && twins && waiting.length) letGo();', '', 'a touch while two are being set down'],
  ['show', 'fresh.push(r); if (!r.held) twins = null; out();', 'fresh.push(r); if (!r.held) twins = null;', 'let go while zoomed in'], ['show', 'if (k >= 1) { const v = away.home ?? store.state.view; away = null; picture.setView?.(v.w >= BED ? stored(v) : v); } return; }', 'if (k >= 1) away = null; return; }', 'returns to exactly where it was', [': ease(k)); picture', ': 0.999 * ease(k)); picture']], ['show', 'if (away) away.hurry = clock + 0.6;', '', 'a touch ends it early'], ['show', 'away = { phase: \'out\', at, saw: JSON.stringify(store.state.view), hurry: null };', "away = { phase: 'out', at, saw: JSON.stringify(store.state.view), hurry: away?.hurry ?? null };", 'but not if something is let go by it'],
  ['travel', 'TENFOLD = 4', 'TENFOLD = 3', 'a tenfold step every four seconds'], ['travel', 'const a = plain(from), w = a.w * 10 ** -deep, u = 1 - ease(deep / 1.5)', 'const a = plain(from), w = a.w * 10 ** -deep, u = 1', 'the place comes to the middle'], ['show', 'if (d.own) return land();', '', 'the view is written once'], ['show', "if (dive?.own) { land(); return 'back'; }", '', 'any touch stops the fall'], ['show', 'if (dive || away) { const at = view(); dive = null;', 'if (0) { const at = view(); dive = null;', "pressed during the opening's own fall"],
  ['show', 'film?.shape ?? shape', 'shape', 'a film in each shape'], ['frame', 'S.foot += foot;', '', 'a film keeps a strip at the foot free'], ['show', 'yield () => demo.go; ', '', 'it runs from letting go to rest'], ['show', 'if (demo?.film) { close(); restore(); }', 'if (demo?.film) { close(); sim.clear(); }', 'the visitor has everything back'], ['clip', 'const RATE', 'TYPES.reverse(); const RATE', 'mp4 where it is offered'], ['clip', 'Math.min(W / w, H / h)', 'Math.max(W / w, H / h)', 'each shape fits the window whole'],
  ['show', 'for (const off of offs.splice(0)) off?.(); deaf(); hand', 'deaf(); hand', 'nothing is left listening'], ['show', 'off?.(); deaf(); hand.dispose();', 'off?.(); hand.dispose();', 'nothing is left listening'], ['sound', 'clearTimeout(sleep);\n', '\n', 'nothing is left listening'], ['sound', 'for (const o of running) o.stop();', '', 'nothing is left listening'], ['sound', 'if (!context) ctx.close().catch(() => {});', '', 'nothing is left listening'], ['hand', 'e.remove();', '', 'nothing is left listening'], ['show', 'tick(seconds) { if (gone) return;', 'tick(seconds) {', 'after dispose the show stands still'],
  ['starts', '"end": 0', '"end": 1', 'every stored ending is right'], ['starts', /"t": \d/, '"t": 2', 'every stored catch time is right'], ['starts', /"part": \d/, '"part": 9', 'pairs stay together'], ['starts', /"x": (-?\d\.\d{6})/, '"x": $19', 'every stored start is an exact grain centre'],
  ['starts', /"tried": \d+/, '"tried": 3', 'the numbers given to look closer'],
  ['scenes', 'rules(ring(6, 1.25))', 'rules(ring(5, 1.25))', 'counts in words are true'], ['scenes', '1.02]])', '1.2]])', 'one pulls harder; the middle one pushes'], ['scenes', 'g: 0.7', 'g: 0.2', 'the map with more friction is calmer'], ['scenes', 'g: 0.09', 'g: 0.25', 'less friction does take longer'],
  ['show', '() => picture.exact !== false || T >= 101]', '() => true]', 'waits until the whole map is right'],
  ['show', 'w < 1.7 ? 0.6 : 1.7', '1.7', 'no faster than the picture can lay'],
  // the runaway camera: the cause alone, with the limits taken away; and each limit alone
  ['show', '...(c && onBed(c) ? [c] : [])', '...(c ? [c] : [])', 'the camera never leaves the bed', ['v = inBounds(v = fit(s.view, s.must, wide, film ? 0.05 : 0)) ? v : fit(HIGH, hillsOf(HOME), wide)', 'v = fit(s.view, s.must, wide, film ? 0.05 : 0)'], ['if (!base.every(Number.isFinite))', 'if (1); else if (0)'], ['must = must.filter(onBed); ', '', 'frame']],
  ['show', "e.kind === 'commit' && here && mode === null && !film) afresh();", 'false) afresh();', 'Start again always restores'], ['show', 'S.want = FULL; S.quick = true; yield () => S.fill >= FULL;', '', 'a film ends on the whole map'], ['words', 'w < GRAIN ?', 'w < 0 ?', 'closer than one grain'],
  ['words', "almost the same place.',\n  map", "almost the same place!',\n  map", 'lines are short and plain'],
].filter(f => !process.argv[2] || SOUND || f[3].includes(process.argv[2]));   // or only the faults whose check has these words in its name
/** The file that holds a piece of a part: the show's own, or the engine's half of it. */
const HALF = { frame: 'camera', travel: 'travel', sound: 'bus', hand: 'hand', clip: 'clip' }, home = (app, part, text) => [`${app}/src/worlds/pendulum/show/${part}.js`, ...(HALF[part] ? [`${app}/src/engine/show/${HALF[part]}.js`] : [])].find(p => { if (!fs.existsSync(p)) return false; const s = fs.readFileSync(p, 'utf8'); return typeof text === 'string' ? s.includes(text) : text.test(s); }) ?? `${app}/src/worlds/pendulum/show/${part}.js`;
const run = async (f, i) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'show-guard-')); const app = dir + '/a/app';
  for (const d of ['src/engine', 'src/worlds/pendulum', 'tests/show']) if (fs.existsSync(`${APP}/${d}`)) fs.cpSync(`${APP}/${d}`, `${app}/${d}`, { recursive: true }); fs.cpSync(LOOK, dir + '/a/prototypes/look3', { recursive: true, filter: s => !s.includes('stills') });
  const put = (a, b, part = f[0]) => { const p = home(app, part, a), s = fs.readFileSync(p, 'utf8'), q = s.replace(a, b); if (q === s) throw Error(`guard ${i}: nothing to change for ${a}`); fs.writeFileSync(p, q); }; put(f[1], f[2]); for (const more of f.slice(4)) put(...more);
  const text = await new Promise(r => { let o = ''; const c = spawn(process.execPath, [`${app}/tests/show/${TEST}.mjs`, 'real']); c.stdout.on('data', d => o += d); c.stderr.on('data', d => o += d); const kill = setTimeout(() => c.kill(), 200000); c.on('close', () => { clearTimeout(kill); r(o); }); });
  fs.rmSync(dir, { recursive: true, force: true }); return text.split('\n').some(l => l.startsWith('FAIL') && l.includes(f[3])) ? null : text.slice(0, 600);
};
if (os.getPriority() < 10) os.setPriority(10);          // at most three at once and behind everything else, whoever starts it (worlds/BUILD.md, Work on the processor)
let good = 0, next = 0; await Promise.all(Array.from({ length: Math.min(3, +process.env.JOBS || (SOUND ? 2 : 3)) }, async () => { while (next < F.length) { const i = next++, r = await run(F[i], i).catch(e => e.message); if (r === null) good++; else console.log('NOT CAUGHT ', F[i][3], '|', r); } }));
console.log(`${good} of ${F.length} planted faults were caught by the check meant for them`); process.exit(good == F.length ? 0 : 1);
