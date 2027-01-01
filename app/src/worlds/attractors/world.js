import { W } from './words.js';
import { old1991 } from './x1991/mode91.js';
export const world = { name: 'attractors', title: W.title, old1991, /** The text of "What's going on here?" */ explain: () => import('./explain.js'), async open(host) { const { open } = await import('./show.js'); return open(host); },
  /** For the page to build beforehand, one at a time, while another world plays. */ async prepare(gpu) { const { pipes } = await import('./pipes.js'); return pipes(gpu.device, gpu.format).list.map(([, build]) => build); } };
