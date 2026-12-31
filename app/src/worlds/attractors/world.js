export const world = { name: 'attractors', title: 'Strange Attractors', async open(host) { const { open } = await import('./show.js'); return open(host); },
  /** For the page to build beforehand, one at a time, while another world plays. */ async prepare(gpu) { const { pipes } = await import('./pipes.js'); return pipes(gpu.device, gpu.format).list.map(([, build]) => build); } };
