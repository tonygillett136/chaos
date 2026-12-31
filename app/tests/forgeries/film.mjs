// Pictures along the opening. python3 tools/slot.py -- node app/tests/forgeries/film.mjs OUTDIR t,t,t [query]
import { launch, open } from './kit.mjs'; import fs from 'fs';
const [out, times, q = ''] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); const b = await launch(), p = await open(b, 'film&' + q, { view: { viewport: { width: 1280, height: 720 }, deviceScaleFactor: +(process.env.SCALE ?? 2) } });
const e = await p.evaluate(() => R.errs.slice(0, 4)); if (e.length) console.log(e.join('\n').slice(0, 2500));
else for (const t of times.split(',').map(Number)) { console.log(JSON.stringify(await p.evaluate(t => R.to(t), t))); await p.screenshot({ path: `${out}/t${String(Math.round(t * 1000)).padStart(6, '0')}.png` }); }
await b.close();
