// The one state of a world: plain, frozen, checked. Undo, stamps and links carry exactly this. The same store serves every world; a world supplies its definition.
//
//   import { createStore, obj, num, list, text } from '../../shared/store.js';
//   const DECIMAL = /^-?\d{1,3}(\.\d{1,120})?$/;                       // a place kept as text, so it can have more digits than a number holds
//   export const world = {
//     name: 'toy', version: 1, budget: 64e6,                           // budget: bytes of saved grids, over undo, redo and stamps together
//     initial: () => ({ v: 1, seed: 7, x: '0.25', cuts: [] }),
//     check: s => { obj(s, 'state', ['v', 'seed', 'x', 'cuts']);       // builds a FRESH copy from known fields, or throws
//       return { v: 1, seed: num(s.seed, 'seed', [0, 1e9]), x: text(s.x, 'x', DECIMAL), cuts: Array.from(list(s.cuts, 'cuts', 500), c => (obj(c, 'cut', ['step', 'at']), { step: num(c.step, 'step', [0, 1e9]), at: num(c.at, 'at', [0, 1]) })) }; } };
//   const store = createStore(world);
//   store.commit('cut', s => { s.cuts.push({ step: 90, at: .5 }); }, gridBeforeTheCut);   // the grid is optional
//   store.on('change', ({ state, kind, label, kept }) => { if (kind !== 'commit' || label === 'restore' || label === 'link') kept ? putBack(kept) : replay(state); });
//
// A definition: name, version, check, initial; and, only if wanted,
//   pack(state) -> a shorter plain value for the link (it may change the copy it is given); unpack(value) -> the state again, still to be checked
//   trim(draft) -> {state, gone}: throw out the oldest when a list is too long, before the check; the draft may be anything at all
//   share(next, old) -> next, reusing the parts of old that did not change, so that many steps stay small
//   worth(state) -> false if there is no work to stamp before a stamp or a link replaces it (always worth it, if left out)
//   undo (100 steps), stamps (24), longest (2e6 letters in a link), budget (0 bytes: no grids are kept)
//
// Saved grids. `kept` is one typed array saying how the world stands as you LEAVE it: before a cut, or at the moment of undo. The store never looks inside, takes its
// own copy, and gives a copy back. It is never in a link. Past the budget the longest-held grids go first; their steps stay, and come back with kept null, to be replayed.
// Reading a grid back from the graphics chip takes some frames, so ask for it at the press and commit at the release.

// ---------- checking: anything unknown or out of range is an error, never a guess
import { LINK } from './text.js';
export const no = m => { throw new TypeError(m); };
export const obj = (o, name, keys) => { if (o === null || typeof o !== 'object' || Array.isArray(o)) no(name + ' is not an object'); for (const k of Object.keys(o)) if (!keys.includes(k)) no(name + ' has an unknown field: ' + k); return o; };
export const num = (v, name, [a, b]) => typeof v === 'number' && v >= a && v <= b ? v + 0 : no(name + ' is out of range'); // + 0 turns minus nought into nought
export const one = (v, name, choices) => choices.includes(v) ? v : no(name + ' is not one of its choices');
export const list = (v, name, max) => Array.isArray(v) && v.length <= max ? v : no(name + ' is not a list of at most ' + max);
export const text = (v, name, re) => typeof v === 'string' && re.test(v) ? v : no(name + ' is not valid');
export const unique = (a, name) => new Set(a).size === a.length || no(name + ' appear twice');

export const freeze = o => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); for (const k of Object.keys(o)) freeze(o[k]); } return o; };
export const thaw = o => Array.isArray(o) ? o.map(thaw) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, thaw(v)])) : o;

// ---------- links: world.version.checksum.state, the checksum covering all the rest, the name too. A number in JSON reads back to the same 64 bits.
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', NAME = /^[a-z][a-z0-9-]{0,23}$/;
export const pack = s => { const b = new TextEncoder().encode(s); let o = ''; for (let i = 0; i < b.length; i += 3) { const n = b[i] << 16 | (b[i + 1] ?? 0) << 8 | (b[i + 2] ?? 0), k = Math.min(3, b.length - i) + 1; for (let j = 0; j < k; j++) o += B64[n >>> (18 - 6 * j) & 63]; } return o; };
export const unpack = t => { if (t.length % 4 === 1) no('length'); const o = []; for (let i = 0; i < t.length; i += 4) { let n = 0; const k = Math.min(4, t.length - i); for (let j = 0; j < 4; j++) { const v = j < k ? B64.indexOf(t[i + j]) : 0; if (v < 0) no('letter'); n = n << 6 | v; } for (let j = 0; j < k - 1; j++) o.push(n >>> (16 - 8 * j) & 255); } return new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(o)); };
export const sum = t => { let a = 0x811C9DC5, b = 0x1B873593; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b ^ c, 0x85EBCA6B); b ^= b >>> 13; } return (a >>> 0).toString(36).padStart(7, '0') + (b >>> 0).toString(36).padStart(7, '0'); };
export const seal = (name, version, body) => `${name}.${version}.${sum(`${name}.${version}.${body}`)}.${body}`;

const NEED = ['name', 'version', 'check', 'initial'], MAY = ['pack', 'unpack', 'trim', 'share', 'worth', 'undo', 'stamps', 'longest', 'budget'];
const whole = d => { obj(d, 'definition', [...NEED, ...MAY]); for (const k of NEED) if (!(k in d)) no('definition lacks ' + k); text(d.name, 'name', NAME); if (!Number.isInteger(d.version) || d.version < 0 || d.version > 999999) no('version is not a whole number'); if (!d.pack !== !d.unpack) no('pack and unpack go together'); return d; };
export function encodeLink(world, state) { const { name, version, check, pack: short = s => s } = whole(world); return seal(name, version, pack(JSON.stringify(short(check(state))))); }
/** Never throws over a link. {ok:true,state} or {ok:false,why:'empty'|'world'|'version'|'damaged',say}; with 'world', also world: the name of the one it belongs to. */
export function decodeLink(world, link) {
  const { name, version, check, unpack: long = s => s, longest = 2e6 } = whole(world), bad = (why, say) => ({ ok: false, why, say }), damaged = bad('damaged', LINK.damaged);
  try {
    let t = typeof link === 'string' ? link.trim() : ''; const h = t.indexOf('#'); if (h >= 0) t = t.slice(h + 1);
    if (!t) return bad('empty', LINK.empty); if (t.length > longest) return damaged;
    const m = /^([a-z][a-z0-9-]{0,23})\.(\d{1,6})\.(.*)$/s.exec(t); if (!m) return damaged;
    const p = /^([0-9a-z]{14})\.([\w-]+)$/.exec(m[3]), sound = !!p && seal(m[1], m[2], p[2]) === t;
    if (m[1] !== name) return sound ? { ...bad('world', LINK.other(m[1])), world: m[1] } : damaged;
    if (m[2] !== String(version)) return bad('version', LINK.version);
    return sound ? { ok: true, state: check(long(JSON.parse(unpack(p[2])))) } : damaged;
  } catch { return damaged; }
}

// ---------- the store
const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
const bytesOf = a => new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
const alike = (a, b) => { if (a.constructor !== b.constructor || a.byteLength !== b.byteLength) return false; const p = bytesOf(a), q = bytesOf(b); for (let i = 0; i < p.length; i++) if (p[i] !== q[i]) return false; return true; };

/** commit(label, fn, kept): fn changes the draft it is given, or returns a whole new state. A state that does not check out throws and changes nothing.
 *  Returns true if anything changed. Stamps are kept when you undo; states are what undo moves between. */
export function createStore(world, first, was) {          // was: the memory() of an earlier store of this world, whose steps and stamps go on here
  const { check, initial, trim = s => ({ state: s, gone: 0 }), share = s => s, worth = () => true, undo: UNDO = 100, stamps: STAMPS = 24, budget = 0 } = whole(world);
  let state = freeze(check(first ?? initial())), past = [...was?.past ?? []], future = [...was?.future ?? []], stamps = was?.stamps ?? [], n = was?.n ?? 1, age = was?.age ?? 0; const hear = {}, held = new Map(was?.held); // held: stamp id -> its grid. A grid is {data, age}; one grid may serve a step and a stamp
  const emit = (e, d) => { for (const f of [...(hear[e] ?? [])]) f(d); };
  const go = (next, label, kind, gone = 0, back = null) => { state = next; emit('change', { state, label, kind, gone, kept: back && back.slice() }); };

  const grids = () => [...new Set([...past.map(e => e.grid), ...future.map(e => e.grid), ...held.values()])].filter(g => g?.data);
  const bytes = () => grids().reduce((a, g) => a + g.data.byteLength, 0);
  const tidy = () => { for (const id of held.keys()) if (!stamps.some(s => s.id === id)) held.delete(id); let over = bytes() - budget; if (over > 0) for (const g of grids().sort((a, b) => a.age - b.age)) { if (over <= 0) break; over -= g.data.byteLength; g.data = null; } };
  const take = a => { if (a === undefined || a === null) return null; if (!ArrayBuffer.isView(a) || a instanceof DataView) no('a saved grid is not a typed array'); return a.byteLength > budget ? { data: null, age: age++ } : { data: a.slice(), age: age++ }; };

  const mark = (label, grid) => { const old = stamps.find(q => same(q.state, state) && (!grid || (held.get(q.id)?.data && grid.data && alike(held.get(q.id).data, grid.data)))); if (old) return old.id; const s = Object.freeze({ id: n++, label: String(label), state }); stamps = [...stamps, s].slice(-STAMPS); if (grid) held.set(s.id, grid); tidy(); emit('stamps', stamps); return s.id; };
  /** travel: going to a stamp or a link, where the same state may still mean another grid. */
  const step = (label, fn, leaving, travel = false, back = null) => {
    const draft = thaw(state), out = fn(draft), { state: want, gone } = trim(out === undefined ? draft : out), next = freeze(share(check(want), state));
    if (same(next, state) && (!travel || (!leaving && !back) || (leaving?.data && back && alike(leaving.data, back)))) return false;
    past.push({ state, label, grid: leaving }); if (past.length > UNDO) past.shift(); future = []; tidy(); go(next, label, 'commit', gone, back); return true;
  };
  const move = (from, to, kind, kept) => { if (!from.length) return false; const leaving = take(kept), e = from.pop(), back = e.grid?.data; to.push({ state, label: e.label, grid: leaving }); tidy(); go(e.state, e.label, kind, 0, back); return true; };
  return {
    get state() { return state; }, get stamps() { return stamps; }, get canUndo() { return past.at(-1)?.label ?? null; }, get canRedo() { return future.at(-1)?.label ?? null; },
    /** The labels of all that undo can take back, the oldest first. */
    /** Everything but the state and the listeners, for a later store. */
    memory: () => ({ past: [...past], future: [...future], stamps, n, age, held: [...held] }),
    get trail() { return past.map(e => e.label); },
    /** Bytes of saved grids held now; never above the budget. */
    get bytes() { return bytes(); },
    commit: (label, fn, kept) => step(label, fn, take(kept)),
    /** Change the state as part of the last step, so that one undo takes back both. */
    amend(fn) { const draft = thaw(state), out = fn(draft), next = freeze(share(check(trim(out === undefined ? draft : out).state), state)); if (!past.length || same(next, state)) return false; future = []; go(next, past.at(-1).label, 'commit'); return true; },
    stamp: (label = '', kept) => mark(label, take(kept)),
    undo: kept => move(past, future, 'undo', kept), redo: kept => move(future, past, 'redo', kept),
    /** Go to a stamp. What you leave becomes a stamp itself, if it is worth it. */
    restore(id, kept) { const s = stamps.find(q => q.id === id); if (!s) return false; const leaving = take(kept), back = held.get(id)?.data ?? null; if (worth(state)) mark('left', leaving); return step('restore', () => s.state, leaving, true, back); },
    toLink: () => encodeLink(world, state),
    /** Open a link. Your own work is stamped first, and undo brings it back. {ok,state} or {ok:false,why,say}. */
    fromLink(link, kept) { const leaving = take(kept), r = decodeLink(world, link); if (r.ok) { if (worth(state)) mark('left', leaving); step('link', () => r.state, leaving, true); } return r; },
    on(e, f) { (hear[e] ??= []).push(f); return () => { hear[e] = hear[e].filter(g => g !== f); }; },
  };
}
