// Tiny no-store static server for the bench folder. Used by run.mjs and probe.mjs.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const types = { '.html':'text/html', '.js':'text/javascript', '.mjs':'text/javascript' };
export function serve(port = 0) {
  return new Promise(res => { const s = http.createServer((q, r) => {
    const f = path.join(root, path.normalize(decodeURIComponent(q.url.split('?')[0])));
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream', 'cache-control':'no-store' });
    fs.createReadStream(f).pipe(r); }).listen(port, '127.0.0.1', () => res({ port: s.address().port, close: () => s.close() })); });
}
