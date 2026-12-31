// One browser page at a time, and a counter of checks. The app and look3 are served from here, on a free port, for as long as a test runs.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import http from 'http';
const { chromium } = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');
export const HERE = import.meta.dirname, STILLS = path.join(HERE, 'stills');
const ROOTS = { app: path.join(HERE, '../..'), look3: path.join(HERE, '../../../prototypes/look3') }, KIND = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png' };
const server = http.createServer((q, r) => { const [, top, ...rest] = decodeURIComponent(q.url.split('?')[0]).split('/'), root = ROOTS[top], f = root && path.join(root, rest.join('/') || 'index.html');
  if (!f || !f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': KIND[path.extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(r); });
await new Promise(r => server.listen(0, '127.0.0.1', r)); server.unref(); export const BASE = `http://127.0.0.1:${server.address().port}/`;
export const launch = () => chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--enable-unsafe-webgpu'] });
/** swap: [[file ending, text, other text], ...] plants a fault in the source as this page receives it. */
export async function open(browser, url, { width = 1280, height = 720, dpr = 2, swap = [], before = null } = {}) {
  const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: dpr });
  p.on('pageerror', e => console.log('PAGE ERROR', e.message.slice(0, 1500))); p.on('console', m => m.type() === 'error' && console.log('CONSOLE', m.text().slice(0, 1500)));
  for (const file of new Set(swap.map(w => w[0]))) await p.route(u => u.pathname.endsWith(file), async r => { const a = await r.fetch(); let t = await a.text(); for (const [f, from, to] of swap) if (f === file) { if (!t.includes(from)) { console.log('FAIL nothing to plant in', file, from); process.exit(1); } t = t.replace(from, () => to); } await r.fulfill({ response: a, body: t }); });
  if (before) await p.addInitScript(before);                 // runs in the page before anything else
  await p.goto(BASE + url); return p;
}
export function checker(expected) {
  let n = 0, bad = 0;
  return { ok(label, pass, note = '') { n++; if (!pass) bad++; console.log(pass ? 'ok  ' : 'FAIL', label, note); return pass; }, end() { console.log(`${n - bad} of ${n} passed (${expected} expected)`); process.exitCode = bad || n !== expected ? 1 : 0; } };
}
export const save = (name, buffer) => { fs.mkdirSync(STILLS, { recursive: true }); fs.writeFileSync(path.join(STILLS, name), buffer); };
/** Compare two PNG buffers in a blank page: mean difference in levels of 255 over all channels, the 99th percentile, and the same after averaging 8 by 8 blocks. */
export async function compare(browser, a, b) {
  const p = await browser.newPage(); const r = await p.evaluate(async ([a, b]) => {
    const get = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height); };
    const A = await get(a), B = await get(b); if (A.width !== B.width || A.height !== B.height) return { size: [A.width, A.height, B.width, B.height] };
    const h = new Uint32Array(256), W = A.width, bw = W >> 3, bh = A.height >> 3, S = new Float64Array(bw * bh * 3); let sum = 0;
    for (let i = 0, k = 0; i < A.data.length; i += 4, k++) for (let c = 0; c < 3; c++) { const d = A.data[i + c] - B.data[i + c], q = Math.abs(d); h[q]++; sum += q; const x = (k % W) >> 3, y = Math.floor(k / W) >> 3; if (x < bw && y < bh) S[(y * bw + x) * 3 + c] += d / 64; }
    const n = W * A.height * 3; let acc = 0, p99 = 0; while (p99 < 255 && (acc += h[p99]) < .99 * n) p99++; const s = [...S].map(Math.abs).sort((x, y) => x - y);
    return { mean: +(sum / n).toFixed(3), p99, block: +(s.reduce((x, y) => x + y, 0) / s.length).toFixed(3), blockWorst: +s.at(-1).toFixed(2) };
  }, [a.toString('base64'), b.toString('base64')]); await p.close(); return r;
}
/** Lay pictures side by side (cropped to the same box, in shares of the picture) and return a PNG. */
export async function beside(browser, buffers, { crop = [0, 0, 1, 1], width = 1280, labels = [] } = {}) {
  const p = await browser.newPage({ viewport: { width: 200, height: 200 } }); const s = await p.evaluate(async ({ list, crop, width, labels }) => {
    const im = await Promise.all(list.map(async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); return i; })), h = Math.round(width * (im[0].height * crop[3]) / (im[0].width * crop[2])), c = document.createElement('canvas'); c.width = im.length * width + (im.length - 1) * 8; c.height = h; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, h); x.imageSmoothingQuality = 'high';
    im.forEach((i, k) => { x.drawImage(i, crop[0] * i.width, crop[1] * i.height, crop[2] * i.width, crop[3] * i.height, k * (width + 8), 0, width, h); if (labels[k]) { x.font = '24px Georgia'; x.fillStyle = '#e9e0cd'; x.fillRect(k * (width + 8) + 10, 10, x.measureText(labels[k]).width + 20, 36); x.fillStyle = '#1e1a15'; x.fillText(labels[k], k * (width + 8) + 20, 36); } }); return c.toDataURL('image/png').split(',')[1];
  }, { list: buffers.map(b => b.toString('base64')), crop, width, labels }); await p.close(); return Buffer.from(s, 'base64');
}
