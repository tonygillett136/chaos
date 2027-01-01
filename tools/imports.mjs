// Will the pages of a copy start, as far as their modules go? Does every file that is imported exist, does it parse, and does it have every name that is taken from it? No browser, a second or two: run it before you queue.
//   node tools/imports.mjs ROOT [WORD]     ROOT: the folder that holds app/, or app itself. WORD: only pages whose file name has this in it, e.g. mandelbrot
// Exit 0: nothing missing. 1: something is, and each line says which file wants which name from where. 2: nothing was checked.
// Starts from the module scripts of every .html there and follows import ... from, and import('a fixed name'). It does not see: names taken out of an import('...') afterwards, file names put together while running, names used before they are made, shaders. So a page that passes must still be opened once.
import fs from 'fs'; import path from 'path'; import vm from 'vm'; import { spawnSync } from 'child_process'; import { fileURLToPath } from 'url';
if (!vm.SourceTextModule) { const r = spawnSync(process.execPath, ['--no-warnings', '--experimental-vm-modules', fileURLToPath(import.meta.url), ...process.argv.slice(2)], { stdio: 'inherit' }); process.exit(r.status ?? 2); }
const [, , root, word = ''] = process.argv; if (!root) { console.log('node tools/imports.mjs ROOT [WORD]'); process.exit(2); }
const app = fs.existsSync(path.join(root, 'app')) ? path.resolve(root, 'app') : path.resolve(root); if (!fs.existsSync(app)) { console.log('no such folder', app); process.exit(2); }
const short = f => path.relative(app, f), faults = new Set(), ctx = vm.createContext({}), text = new Map();
const aim = (s, from) => { if (/^(https?:|data:|blob:)/.test(s)) return null; if (!/^[./]/.test(s)) throw new Error(`'${s}' is no path, and no browser can find it`); s = s.replace(/[?#].*$/, ''); return s[0] === '/' ? path.join(path.dirname(app), s) : path.resolve(path.dirname(from), s); };
const read = (f, from) => { if (!text.has(f)) { if (!fs.existsSync(f)) throw new Error(`${short(f)} does not exist, wanted by ${short(from)}`); text.set(f, fs.readFileSync(f, 'utf8')); } return text.get(f); };
const todo = []; let pages = 0;
for (const h of fs.readdirSync(app).filter(f => f.endsWith('.html') && f.includes(word))) { const t = fs.readFileSync(path.join(app, h), 'utf8'), f = path.join(app, h); let n = 0; pages++;
  for (const [, head, body] of t.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) { if (!/type\s*=\s*["']?module/.test(head)) continue; const src = head.match(/src\s*=\s*["']([^"']+)/)?.[1]; try { if (src) { const q = aim(/^(https?:|data:|[./])/.test(src) ? src : './' + src, f); if (q) todo.push([q, f]); } else { const me = `${f}#${++n}`; text.set(me, body); todo.push([me, f]); } } catch (e) { faults.add(`${h}: ${e.message}`); } } }
if (!todo.length) { console.log('no page with a module found in', app); process.exit(2); }
const seen = new Set(), said = new Map(), wants = new Map();
for (const [f, from] of todo) { if (seen.has(f)) continue; seen.add(f);                         // each file is linked by itself: then one fault does not hide the next
  const made = new Map(), load = (g, by) => { if (!made.has(g)) { let m; const t = read(g, by); try { m = new vm.SourceTextModule(t, { identifier: g, context: ctx }); } catch (e) { const line = String(e.stack).split('\n')[0].match(/:(\d+)$/)?.[1]; throw new Error(`${short(g)}${line ? ':' + line : ''} ${e.message}`); } made.set(g, m); } return made.get(g); }, empty = s => new vm.SourceTextModule('', { identifier: s, context: ctx });
  try { await load(f, from).link((s, by) => { const g = aim(s, by.identifier); if (!g) return empty(s); if (by.identifier === f) wants.set(f, [...(wants.get(f) ?? []), g]); if (!seen.has(g)) todo.push([g, by.identifier]); return load(g, by.identifier); }); } catch (e) { said.set(f, e.message); }
  const t = text.get(f); if (t) for (const [, s] of t.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\bimport\(\s*['"`]([^'"`$]+)['"`]\s*\)/g)) try { const g = aim(s, f); if (g) todo.push([g, f]); } catch (e) { faults.add(`${short(f)}: ${e.message}`); } }
// what is wrong in a file also stops every file above it: named is only the lowest one that says so
for (const [f, m] of said) if (!(wants.get(f) ?? []).some(g => said.get(g) === m)) faults.add(/^The requested|ambiguous/.test(m) ? `${short(f)}: ${m}` : m);
for (const x of faults) console.log('FAIL', x); console.log(`${pages} pages, ${seen.size} files, ${faults.size} faults in ${app}`); process.exit(faults.size ? 1 : 0);
