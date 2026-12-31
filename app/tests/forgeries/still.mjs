// python3 tools/slot.py -- node app/tests/forgeries/still.mjs OUTDIR "name|query" ...
import { launch, open } from './kit.mjs'; import fs from 'fs';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true }); const b = await launch();
for (const a of process.argv.slice(3)) { const i = a.indexOf('|'), p = await open(b, a.slice(i + 1)); await p.waitForTimeout(300); console.log(a.slice(0, i), JSON.stringify(await p.evaluate(() => R)).slice(0, 1500)); await p.screenshot({ path: `${out}/${a.slice(0, i)}.png` }); await p.close(); }
await b.close();
