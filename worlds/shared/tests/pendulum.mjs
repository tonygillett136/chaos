// The pendulum's state, written again as a definition for the shared store. Its checks use the shared checkers, so this proves those too.
import { defaultRules, MAX_MAGNETS } from '../../../app_r6/src/model/physics.js';
const L = { k: [0, 5], g: [0, 20], h2: [.04, 1], step: [.0025, .04], q: [-5, 5], magnet: [-5, 5], start: [-100, 100], speed: [0, 16], nudge: [1e-16, 1], width: [1e-15, 100], starts: 4096, ids: MAX_MAGNETS };
export const pendulum = ({ no, obj, num, one, list, text, unique }) => {
  const mid = (v, name) => Number.isInteger(v) && v >= 0 && v < L.ids ? v + 0 : no(name + ' is not a magnet number');
  const rules = (r, name = 'rules') => { obj(r, name, ['magnets', 'k', 'g', 'h2', 'step']); const magnets = Array.from(list(r.magnets, name + '.magnets', MAX_MAGNETS), m => { obj(m, 'magnet', ['id', 'x', 'y', 'q']); return { id: mid(m.id, 'magnet id'), x: num(m.x, 'magnet x', L.magnet), y: num(m.y, 'magnet y', L.magnet), q: num(m.q, 'magnet strength', L.q) }; }); unique(magnets.map(m => m.id), 'magnet ids'); return { magnets, k: num(r.k, 'pull', L.k), g: num(r.g, 'friction', L.g), h2: num(r.h2, 'softening', L.h2), step: num(r.step, 'step', L.step) }; };
  const map = (m, name) => { obj(m, name, ['show', 'by', 'merge']); let g = null; if (m.merge !== null) { if (!Array.isArray(m.merge) || m.merge.length !== 2) no('merge is not a pair'); g = [mid(m.merge[0], 'merge'), mid(m.merge[1], 'merge')]; unique(g, 'merged colours'); } return { show: one(m.show, 'map.show', ['drops', 'all', 'none']), by: one(m.by, 'map.by', ['winner', 'time']), merge: g }; };
  const start = s => { obj(s, 'start', ['id', 'x', 'y', 'vx', 'vy', 'r', 'tag', 'mixed']); const o = { id: Number.isSafeInteger(s.id) && s.id >= 0 ? s.id + 0 : text(s.id, 'start id', /^[\w-]{1,24}$/), x: num(s.x, 'start x', L.start), y: num(s.y, 'start y', L.start), vx: num(s.vx ?? 0, 'start vx', L.start), vy: num(s.vy ?? 0, 'start vy', L.start), r: text(s.r, 'start rules', /^[0-9a-f]{16}$/) }; if (s.tag !== undefined) o.tag = text(s.tag, 'tag', /^[^\u0000-\u001f\u007f<>]{0,40}$/); if (s.mixed !== undefined && one(s.mixed, 'mixed', [true, false])) o.mixed = true; return o; };
  return {
    name: 'pendulum', version: 1,
    initial: () => ({ v: 1, rules: defaultRules(), starts: [], view: { x: 0, y: 0, w: null }, map: { show: 'drops', by: 'winner', merge: null }, nudge: { size: .0055, turn: 0 }, held: null, strip: false, speed: 1 }),
    check(s) {
      obj(s, 'state', ['v', 'rules', 'starts', 'view', 'map', 'nudge', 'held', 'strip', 'speed']); one(s.v, 'version', [1]); const r = rules(s.rules), starts = Array.from(list(s.starts, 'starts', L.starts), start); unique(starts.map(q => q.id), 'start ids');
      obj(s.view, 'view', ['x', 'y', 'w']); obj(s.nudge, 'nudge', ['size', 'turn']); if (s.held !== null) obj(s.held, 'held', ['rules', 'map']);
      return { v: 1, rules: r, starts, view: { x: num(s.view.x, 'view x', L.start), y: num(s.view.y, 'view y', L.start), w: s.view.w === null ? null : num(s.view.w, 'view width', L.width) }, map: map(s.map, 'map'),
        nudge: { size: num(s.nudge.size, 'nudge size', L.nudge), turn: one(s.nudge.turn, 'nudge turn', [0, 1, 2, 3, 4, 5, 6, 7]) + 0 }, held: s.held === null ? null : { rules: rules(s.held.rules, 'held.rules'), map: map(s.held.map, 'held.map') }, strip: one(s.strip, 'strip', [true, false]), speed: num(s.speed, 'speed', L.speed) };
    },
    pack(s) { const keys = [...new Set(s.starts.map(q => q.r))]; s.starts = [keys, ...s.starts.map(q => { const a = [q.id, keys.indexOf(q.r), q.x, q.y]; if (q.vx || q.vy || q.tag !== undefined || q.mixed) a.push(q.vx, q.vy); if (q.tag !== undefined || q.mixed) a.push(q.tag ?? null); if (q.mixed) a.push(1); return a; })]; return s; },
    unpack(s) { const [keys, ...rows] = s.starts; s.starts = rows.map(([id, k, x, y, vx = 0, vy = 0, tag, mixed]) => ({ id, x, y, vx, vy, r: keys[k], ...(tag === undefined || (tag === null && mixed === 1) ? {} : { tag }), ...(mixed === undefined ? {} : { mixed: mixed === 1 || no('mixed') }) })); return s; },
    trim(s) { const gone = Array.isArray(s?.starts) ? Math.max(0, s.starts.length - L.starts) : 0; return { state: gone ? { ...s, starts: s.starts.slice(gone) } : s, gone }; },
    share(next, now) { const old = new Map(now.starts.map(s => [s.id, s])); next.starts = next.starts.map(s => { const o = old.get(s.id); return o && o.x === s.x && o.y === s.y && o.vx === s.vx && o.vy === s.vy && o.r === s.r && o.tag === s.tag && o.mixed === s.mixed ? o : s; }); return next; },
    worth: s => s.starts.length > 0,
  };
};
