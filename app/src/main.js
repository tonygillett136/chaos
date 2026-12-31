// The page: which worlds there are, in the order of the keys 1 to 6, and which comes first.
import { createHost } from './engine/host.js';

const host = await createHost({ first: 'pendulum', needs: { features: ['float32-filterable'] }, worlds: {
  pendulum: { title: 'Magnets and a pendulum', short: 'Magnets', load: () => import('./worlds/pendulum/world.js') },
  toy: { title: 'Toy Universes', short: 'Toy Universes', load: () => import('./worlds/toy/world.js') },
  attractors: { title: 'Strange Attractors', short: 'Attractors', load: () => import('./worlds/attractors/world.js') },
  mandelbrot: { title: 'The Mandelbrot Sets', short: 'Mandelbrot', load: () => import('./worlds/mandelbrot/world.js') },
  chaosgame: { title: 'The Chaos Game', short: 'Chaos Game', load: () => import('./worlds/chaosgame/world.js') },
  forgeries: { title: 'Fractal Forgeries', short: 'Forgeries', load: () => import('./worlds/forgeries/world.js') },
} });
window.HOST = host; if (host.name === 'pendulum' && host.world) window.W1 = { ...host.world.parts, world: host.world, mode91: host.old, close: host.close };        // for the tests

const trying = new URLSearchParams(location.search).get('doortrial'); if (trying) { const { trial } = await import('./engine/doors/trial.js'); window.TRY = () => trial({ gpu: host.gpu, go: () => host.go('chaosgame'), world: () => host.world, mode: trying, bed: document.getElementById('bed') }); }        // a trial, met by nobody without ?doortrial= in the address
