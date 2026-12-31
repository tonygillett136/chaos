// Which copy of the app is under test: the one this file lies in, or PAGE=app_xxx. AT: its address; src(path): a module of that same copy.
import { basename, resolve, dirname } from 'path'; import { fileURLToPath } from 'url'; const own = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const PAGE = process.env.PAGE ?? basename(own), AT = 'http://127.0.0.1:8798/' + PAGE, src = path => import(resolve(own, '..', PAGE, 'src/worlds/attractors', path)); console.log('     testing', PAGE);
// The words of the copy under test, so that no test keeps its own; older copies have them all over the code.
export const WORDS = await src('words.js').then(m => m.W, async () => (await import('./old-words.mjs')).W);
