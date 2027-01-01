// This world's one state, as engine/store.js needs it: plain data, how to start, how to check. The land itself is never in it or in a link: it is made again from the
// seeds and the list of what was done, step by step, or put back from the saved land the store keeps beside the step.
import { obj, num, one, list, no } from '../borrowed.js'; import { waterRules } from './water.js'; import { OPENING } from './best.js';
export const LIMITS = { seed: [0, 4294967295], H: [.05, 1], relief: [0, .1], tilt: [0, .5], grit: [0, .01], dune: [0, .08], low: [0, 64], wind: [0, .001], unit: [0, 1], pour: [0, 2e-5], step: [0, 60000], done: 1200, eye: [-9, 9], ruler: [0, 5],
  rain: { rain: [0, .05], drops: [100, 2e6], steps: [1, 20000], after: [0, 20000], g: [.5, 3], fric: [0, .05], blend: [.6, 1], cap: [0, 2000], rate: [0, .05], rest: [.2, 4], slip: [0, .12], creep: [0, 3], dry: [0, 1e-3], dryAfter: [0, 1e-3], base: [1, 8], out: [0, .05] } };
export const SHOWS = ['sand', 'planet', 'clouds', 'mountain', 'map'];
export const initial = () => ({ v: 1, cells: OPENING.cells, ground: { ...OPENING.ground }, storm: { seed: OPENING.storm, ...waterRules(), ...OPENING.rules }, leftOut: [], done: [], step: 0, let: null, against: null, show: 'sand', ruler: 0, eye: null });
const L = LIMITS, whole = (v, name, r) => Number.isInteger(num(v, name, r)) ? v + 0 : no(name + ' is not a whole number'), WHOLE = ['drops', 'steps', 'after', 'base'];
/** One hill pushed along: where it stood, how far, and how wide a piece of land goes with it. */
const moved = m => { const a = Array.from(list(m, 'move', 5), (v, i) => num(v, 'move', [[0, 1], [0, 1], [-.1, .1], [-.1, .1], [.05, .3]][i])); if (a.length !== 5) no('move'); return a; };
const ground = g => { const keys = ['seed', 'H', 'relief', 'tilt', 'grit', 'dune', 'wind']; if (g?.low !== undefined) keys.push('low'); const move = g?.move; obj(g, 'ground', move === undefined ? keys : [...keys, 'move']); return Object.assign(Object.fromEntries(keys.map(k => [k, (k === 'seed' ? whole : num)(g[k], k, L[k])])), move === undefined ? {} : { move: moved(move) }); };
const storm = r => { const keys = Object.keys(L.rain); obj(r, 'storm', ['seed', ...keys]); return { seed: whole(r.seed, 'storm seed', L.seed), ...Object.fromEntries(keys.map(k => [k, (WHOLE.includes(k) ? whole : num)(r[k], k, L.rain[k])])) }; };
const out = a => Array.from(list(a, 'leftOut', 1), k => whole(k, 'left out drop', [0, 2e6]));
/** Rain from the hand, in order: at which step, where, how much. Places are whole 4096ths and amounts whole 2^-28ths, so that a link holds them exactly. */
const done = a => { let last = 0; return Array.from(list(a, 'done', L.done), q => { obj(q, 'done', ['at', 'x', 'y', 'v']); const at = whole(q.at, 'step', L.step); if (at < last) no('done is out of order'); last = at; return { at, x: num(q.x, 'x', L.unit), y: num(q.y, 'y', L.unit), v: num(q.v, 'pour', L.pour) }; }); };
/** Drops let go: at which step, from where, one or two, and to which side the second lies. */
const letGo = q => { if (q === null) return null; obj(q, 'let', ['at', 'x', 'y', 'turn', 'two']); return { at: whole(q.at, 'let step', L.step), x: num(q.x, 'let x', L.unit), y: num(q.y, 'let y', L.unit), turn: whole(q.turn, 'turn', [0, 7]), two: one(q.two, 'two', [true, false]) }; };
/** A clean copy, or a TypeError saying what is wrong. Never a guess. */
export function check(s) { obj(s, 'state', ['v', 'cells', 'ground', 'storm', 'leftOut', 'done', 'step', 'let', 'against', 'show', 'ruler', 'eye']); one(s.v, 'version', [1]);
  const o = { v: 1, cells: one(s.cells, 'cells', [OPENING.cells]), ground: ground(s.ground), storm: storm(s.storm), leftOut: out(s.leftOut), done: done(s.done), step: whole(s.step, 'step', L.step), let: letGo(s.let), against: null, show: one(s.show, 'show', SHOWS), ruler: whole(s.ruler, 'ruler', L.ruler), eye: s.eye === null ? null : Array.from(list(s.eye, 'eye', 7), v => num(v, 'eye', L.eye)) };
  if (s.against !== null) { const hill = 'move' in s.against; obj(s.against, 'against', hill ? ['seed', 'leftOut', 'move'] : ['seed', 'leftOut']); o.against = { seed: whole(s.against.seed, 'against seed', L.seed), leftOut: out(s.against.leftOut), ...(hill && { move: s.against.move === null ? null : moved(s.against.move) }) }; } if (o.eye && o.eye.length !== 7) no('eye'); if ((o.done.at(-1)?.at ?? 0) > o.step || (o.let?.at ?? 0) > o.step) no('something is done after now'); return o; }
const X = 4096, V = 2 ** 28; export const exact = ({ at, x, y, v }) => ({ at, x: Math.round(x * X) / X, y: Math.round(y * X) / X, v: Math.round(v * V) / V });
// links: the storm carries only what differs from the usual rules, the hand's rain is a row of whole numbers
const pack = s => { const u = waterRules(); let was = 0; return { ...s, storm: Object.fromEntries(Object.entries(s.storm).filter(([k, v]) => k === 'seed' || u[k] !== v)), done: s.done.flatMap(q => { const d = q.at - was; was = q.at; return [d, Math.round(q.x * X), Math.round(q.y * X), Math.round(q.v * V)]; }), eye: s.eye && s.eye.map(v => Math.round(v * 1e5) / 1e5) }; };
const unpack = s => { const a = list(s.done, 'done', 4 * L.done), d = []; let at = 0; if (a.length % 4) no('done'); for (let i = 0; i < a.length; i += 4) { at += a[i]; d.push({ at, x: a[i + 1] / X, y: a[i + 2] / X, v: a[i + 3] / V }); } return { ...s, storm: { ...waterRules(), ...s.storm }, done: d }; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), share = (next, old) => { for (const k of ['ground', 'storm', 'done']) if (same(next[k], old[k])) next[k] = old[k]; return next; };
export const definition = { name: 'forgeries', version: 1, check, initial, pack, unpack, share, worth: () => false, budget: 192e6, stamps: 6 };
/** One slider from smooth dunes (0) to broken hills (1). The dunes, which are the large hills, stay as they are; made land is laid on them, without its waves longer than a sixth of the map. */
const FINE = 6;
export const roughGround = (r, seed) => ({ seed, H: Math.round((.95 - .45 * r) * 1000) / 1000, relief: Math.round(.03 * r * 1e5) / 1e5, tilt: .25, grit: 0, dune: .035, wind: Math.round(.0003 * (1 - r) * 1e6) / 1e6, ...(r > 0 && { low: FINE }) });
/** The dimension the slider asks for. Dunes alone, with nothing rough in them, ask for a smooth surface: 2. */
export const askedOf = g => g.relief ? 3 - g.H : 2;
/** The slider's place for a dimension asked for. */
export const roughFor = d => Math.max(0, Math.min(1, (d - 2.05) / .45));
export const roughOf = g => Math.max(0, Math.min(1, g.relief / .03));
