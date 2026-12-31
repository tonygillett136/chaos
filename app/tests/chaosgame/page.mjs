// What every suite here starts from. PAGE: which copy of the page (app, or a frozen one). SRC: serve the world from another folder. FAULT: a name from faults.mjs; the browser is given the page with that one fault in it. No file is ever changed.
import * as lib from '../ui/lib.mjs'; import { FAULTS } from './faults.mjs'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url'; export * from '../ui/lib.mjs';
export const PAGE = process.env.PAGE ?? 'app', FAULT = process.env.FAULT, HERE = process.env.SRC ? pathToFileURL(process.env.SRC + '/') : new URL(`../../../${PAGE}/src/worlds/chaosgame/`, import.meta.url);
if (FAULT && !FAULTS[FAULT]) throw Error('no such fault: ' + FAULT);
/** The words of the page under test, so that a check asks for a button by the name it has there. */
export const WORDS = await import(new URL('words.js', HERE)), W = WORDS.UI;
const served = f => { const s = fs.readFileSync(new URL(f, HERE), 'utf8'); if (!FAULT || FAULTS[FAULT][0] !== f) return s; const [, a, b] = FAULTS[FAULT]; if (s.split(a).length !== 2) throw Error(`the fault ${FAULT} no longer fits ${f}`); return s.replace(a, () => b); };
if (FAULT) served(FAULTS[FAULT][0]);
export async function launch() { const b = await lib.launch(); if (!FAULT && !process.env.SRC) return b; const make = b.newContext.bind(b); b.newContext = async o => { const c = await make(o); await c.route('**/src/worlds/chaosgame/**', r => r.fulfill({ contentType: 'text/javascript', body: served(new URL(r.request().url()).pathname.split('/src/worlds/chaosgame/')[1]) })); return c; }; b.newPage = async o => (await b.newContext(o)).newPage(); return b; }
