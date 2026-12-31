// node run.mjs attractor | perturb set=AB | perturb set=CD | fields   Runs one page in installed Chrome (headless, real Metal adapter) and prints JSON.
// Records what else was using the GPU before and after, so a contended number can be recognised.
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import { serve } from './serve.mjs';
const { chromium } = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');
const util = () => Array.from({ length: 6 }, () => { execSync('sleep 0.4'); return +(/"Device Utilization %"=(\d+)/.exec(execSync('ioreg -r -d 1 -c IOAccelerator').toString())?.[1] ?? -1); });
const top = () => execSync('ps -Aro pcpu,comm | head -6').toString().trim().split('\n').slice(1).map(s => s.trim().replace(/\/.*\//, ''));
const which = process.argv[2]; const s = await serve();
const before = { gpuUtilPct: util(), topCpu: top() };
const b = await chromium.launch({ channel:'chrome', headless:true }); const t0 = Date.now();
const p = await b.newPage(); p.on('console', m => console.error('[page]', m.text())); p.on('pageerror', e => console.error('[pageerror]', e.message));
await p.route('**/favicon.ico', r => r.fulfill({ status: 204 })); await p.goto(`http://127.0.0.1:${s.port}/${which}.html?${process.argv[3]||''}`); await p.waitForFunction(() => globalThis.__result, null, { timeout: 110000 });
const r = await p.evaluate(() => globalThis.__result); const chrome = b.version(); await b.close(); s.close();
const out = { bench: which, date: new Date().toISOString(), chrome, pageSeconds: (Date.now()-t0)/1000, before, after: { gpuUtilPct: util(), topCpu: top() }, ...r };
fs.mkdirSync(new URL('./results/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL(`./results/${which}${(process.argv[3]||'').replace(/\W/g,'_')}_${out.date.replace(/[:.]/g,'-')}.json`, import.meta.url), JSON.stringify(out, null, 1));
console.log(JSON.stringify({ ...out, checks: undefined, rows: undefined }));
for (const x of r.rows || []) console.log(JSON.stringify(x));
for (const c of r.checks || []) console.log(c.ok ? 'PASS' : 'FAIL', c.name, JSON.stringify(c.detail ?? ''));
const n = (r.checks || []).length, bad = (r.checks || []).filter(c => !c.ok).length;
console.log(`${n} checks ran (expected ${r.expectedChecks}), ${bad} failed`); if (r.fatal) console.log('FATAL', r.fatal);
process.exit(bad || r.fatal || n !== r.expectedChecks ? 1 : 0);
