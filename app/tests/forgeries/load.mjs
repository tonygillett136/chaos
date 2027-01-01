// The load of the whole computer every 5 s, with the three programs that use the processor most (names only), so that late pictures can be laid beside it.
import os from 'node:os'; import { execFile } from 'node:child_process'; const rows = [], clock = () => new Date().toTimeString().slice(0, 8);
const look = () => { const at = clock(), ms = Date.now(), load = +os.loadavg()[0].toFixed(1); execFile('/bin/ps', ['-Aceo', 'pcpu,comm', '-r'], (e, out) => { const top = e ? ['no answer from ps'] : out.trim().split('\n').slice(1, 4).map(l => l.trim().replace(/\s+/, ' ')); rows.push({ ms, at, load, top }); }); };
look(); setInterval(look, 5000).unref(); let from = 0;
/** What was seen since the last call. */
export const since = () => { const r = rows.filter(q => q.ms >= from); from = Date.now(); return { most: Math.max(0, ...r.map(q => q.load)), rows: r.map(q => [q.at, q.load, ...q.top]) }; }; export { clock };
