// The 1991 screen: the same set of rules in the whole-number arithmetic of the time, with its nine colourings, on a small card.
import { createGame91, COLOURINGS, FLOCKS, WIDTH, HEIGHT } from './model/game91.js';
// The sixteen colours of the machine, as they stand in the captures under reference/captures/gamex.
const EGA = [[0, 0, 0], [0, 0, 170], [0, 170, 0], [0, 170, 170], [170, 0, 0], [170, 0, 170], [170, 85, 0], [170, 170, 170], [85, 85, 85], [85, 85, 255], [85, 255, 85], [85, 255, 255], [255, 85, 85], [255, 85, 255], [255, 255, 85], [255, 255, 255]];
const INK = new Uint32Array(EGA.map(([r, g, b]) => (255 << 24 | b << 16 | g << 8 | r) >>> 0));
export { COLOURINGS, FLOCKS };
export function createScreen91(canvas) {
  canvas.width = WIDTH; canvas.height = HEIGHT; const x = canvas.getContext('2d'), im = x.createImageData(WIDTH, HEIGHT), px = new Uint32Array(im.data.buffer); let game = null;
  const paint = () => { for (let i = 0; i < px.length; i++) px[i] = INK[game.screen[i]]; x.putImageData(im, 0, 0); };
  return { get game() { return game; }, play(preset, colouring, flock) { game = createGame91(preset, { colouring, flock }); paint(); }, tick(n) { if (!game) return; game.step(n); paint(); }, stop() { game = null; } };
}
