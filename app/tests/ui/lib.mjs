import { createRequire } from 'module';
const { chromium } = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');
export const URL0 = process.env.UI_URL ?? 'http://127.0.0.1:8798/app/tests/ui/demo.html';
export const launch = () => chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu', '--use-angle=metal', '--enable-unsafe-webgpu'] });
export const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, DESK = { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 };
export async function open(b, opts = DESK, q = '') { const cx = await b.newContext({ permissions: ['clipboard-read', 'clipboard-write'], ...opts }); if (process.env.UI_OLD) await cx.route('**/src/worlds/pendulum/ui/*', r => { const f = `${process.env.UI_OLD}/${new URL(r.request().url()).pathname.split('/').pop()}`; return r.fulfill({ path: f, contentType: f.endsWith('css') ? 'text/css' : 'text/javascript' }); });   // to show a check failing on earlier code
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); p.on('console', m => m.type() === 'error' && p.errs.push(m.text())); await p.goto(URL0 + q); await p.waitForFunction(() => window.T, null, { timeout: 20000 }); await p.waitForTimeout(250); return p; }
export const at = (p, x, y) => p.evaluate(([x, y]) => T.picture.project(x, y), [x, y]);
// Touch through the browser's own input path, not made-up events.
export async function finger(p) { const c = await p.context().newCDPSession(p); const send = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) }); return { down: (...a) => send('touchStart', a), move: (...a) => send('touchMove', a), up: (...a) => send('touchEnd', a), cancel: () => send('touchCancel', []) }; }
