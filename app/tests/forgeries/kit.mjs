// Opens this world's own page. PAGE=app_xxx: a frozen copy instead of app; everything then comes from that copy, tests included.
// FAULT=name: plant that fault of faults.mjs as the file is served. SRC=folder: take src/worlds/forgeries from there instead (an earlier version, to compare). open(b, q, { change: [[file, was, is]] }): plant a fault as the file is served.
import { launch } from '../ui/lib.mjs'; import fs from 'node:fs';
import { FAULTS } from './faults.mjs';
export { launch }; export const PAGE = process.env.PAGE ?? 'app', BASE = `http://127.0.0.1:8798/${PAGE}/`;
export const DESK = { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 };
export async function open(b, q = '', { view = DESK, src = process.env.SRC, change = [], page = 'forgeries.html', ready = true } = {}) {
  if (process.env.FAULT) { const f = FAULTS[process.env.FAULT]; if (!f) throw Error('no such fault: ' + process.env.FAULT); change = [...change, f.slice(0, 3)]; }
  const cx = await b.newContext(view), p = await cx.newPage(); p.errs = []; p.on('pageerror', e => { p.errs.push(e.message); console.log('PAGE', e.message.slice(0, 600)); }); p.on('console', m => { if (m.type() === 'error') { p.errs.push(m.text()); console.log('CON', m.text().slice(0, 400)); } });
  p.planted = 0; if (src || change.length) await cx.route('**/src/worlds/forgeries/**', async r => { const name = new URL(r.request().url()).pathname.split('/src/worlds/forgeries/')[1]; let t; if (src) { try { t = fs.readFileSync(`${src}/${name}`, 'utf8'); } catch { return r.fulfill({ status: 404 }); } } else t = await (await r.fetch()).text(); for (const [file, was, is] of change) if (file === name) { if (!t.includes(was)) throw Error(`nothing to break in ${file}: ${was}`); t = t.replace(was, is); p.planted++; } await r.fulfill({ body: t, contentType: 'text/javascript' }); });
  await p.goto(BASE + page + (q ? '?' + q : '')); if (ready) { await p.waitForFunction(() => window.R?.ready || window.R?.errs.length, null, { timeout: 60000 }); const e = await p.evaluate(() => R.errs.slice(0, 3)); if (e.length) console.log(e.join('\n').slice(0, 2500)); } return p;
}
