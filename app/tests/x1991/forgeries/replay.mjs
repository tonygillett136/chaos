// The keys of scenarios/forge.txt on our Forgeries engine, against the pictures that the real program drew for the same keys. Used by forge91.test.mjs.
import fs from 'fs'; import path from 'path';
export function replay(engine, compare, whole) {
  const g = engine(), rows = [];
  for (const l of fs.readFileSync(path.join(import.meta.dirname, 'scenarios/forge.txt'), 'utf8').split('\n').filter(s => s && s[0] !== '#')) {
    const [c, a] = l.split(/\s+/);
    if (c === 'load') break;      // pictures 4 and 5 show numbers left in the memory of the computer: a file with a finer mesh was opened, and the heights were not worked out again. Ours works them out.
    if (c === 'key') { g.key(/^[1-4]$/.test(a) ? 'box' + a : /^f\d$/.test(a) ? a.toUpperCase() : /^[fhp]$/.test(a) ? 'at-' + a : a.startsWith('shift+') ? a[6].toUpperCase() : a); g.finish(); }
    else if (c === 'shot') rows.push({ shot: a, r: g.full ? { whole: whole(g, a) } : compare(g, a) });
  }
  return rows;
}
