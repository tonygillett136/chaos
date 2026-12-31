import { createHost } from '/app/src/engine/host.js';
window.HOST = await createHost({ first: 'pendulum', doors: true, worlds: { pendulum: { title: 'Magnets', load: () => import('/app/src/worlds/pendulum/world.js') }, tiny: { title: 'Tiny', load: () => import('./world.js') } } });
