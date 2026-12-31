// The grey-on-blue column at the left of the 1991 Magnets and Pendulum screen, pixel for pixel, and where its buttons are.
//
// Follows "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, released by
// them under the GNU GPL version 3 (github.com/rudyrucker/chaos). This file is a derived work under the same licence.
// Source files followed: Pendulum_Magnets/NEWMAGS.C (setupcontrols), BUTTON.C (buttons and number boxes), UTILS.C (DrawString).
import { glyphRow, FONT_H, BLACK, BLUE, RED, DARKGRAY, WHITE } from './data91.js';

export function drawText(g, s, x, y, fg, bg) {
  for (const ch of s) {
    for (let r = 0; r < FONT_H; r++) { const b = glyphRow(ch, r); for (let i = 0; i < 8; i++) g.put(x + i, y + r, b & (128 >> i) ? fg : bg, false); }
    x += 8;
  }
}
const edge = (g, [x0, y0, x1, y1], a, b) => {        // BUTTON.C PushButton: top and left first, then bottom and right
  g.rect(x0, y0, x1, y0, a); g.rect(x0, y0, x0, y1, a); g.rect(x0, y1, x1, y1, b); g.rect(x1, y0, x1, y1, b);
};
export function button(g, r, text, on = false) {
  g.rect(...r, on ? RED : DARKGRAY); edge(g, r, on ? BLACK : WHITE, on ? WHITE : BLACK);
  if (text) drawText(g, text, r[0] + ((r[2] - r[0]) >> 1) - text.length * 4, r[1] + ((r[3] - r[1]) >> 1) - 9, WHITE, on ? RED : DARKGRAY);
}

const row = i => [4, 4 + 28 * i, 146, 27 + 28 * i];
export const RSS = [[4, 451, 44, 474], [52, 451, 92, 474], [100, 451, 146, 474]];
const TOOLS = [['Charge', 'c', 'charge'], ['Cap', 'x', 'cap'], ['Rad', 'k', 'rad'], ['Pull', 'b', 'pull'], ['Freq', 'g', 'freq'], ['Fric', 'f', 'fric']];

// Everything that can be clicked: a rectangle and the key it stands for. F1, F2, F4 and Alt+X go to the page.
export const HOTSPOTS = [
  ...['F1', 'F2', 'F3', 'F4'].map((key, i) => ({ r: row(i), key })), { r: [4, 116, 146, 158], key: 'Alt+X' },
  ...TOOLS.flatMap(([, k, what], i) => { const y = 177 + 28 * i; return [
    { r: [56, y, 114, y + 23], what }, { r: [118, y + 1, 131, y + 22], key: k, tool: i }, { r: [133, y + 1, 146, y + 22], key: k.toUpperCase(), tool: i }]; }),
  { r: [4, 395, 146, 418], key: 'h' }, { r: [4, 423, 146, 446], key: 'i' }, ...['Run', 'Stop', 'Step'].map((key, i) => ({ r: RSS[i], key }))];
export const hotspotAt = (x, y) => HOTSPOTS.find(({ r }) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) || null;

export function drawPanel(g) {
  const all = [0, 0, 150, 479];
  g.rect(...all, BLUE); edge(g, all, WHITE, WHITE);
  ['F1 for Help', 'F2 File    ', 'F3 Layout  ', 'F4 Options '].forEach((t, i) => button(g, row(i), t));
  const quit = [4, 116, 146, 158];
  button(g, quit, ''); edge(g, [3, 115, 147, 159], WHITE, BLACK);
  drawText(g, 'Alt-X', 75 - 20, 120, WHITE, DARKGRAY); drawText(g, 'to Exit', 75 - 28, 139, WHITE, DARKGRAY);
  const values = [g.chargeunit, g.xsection, g.magnetradius, g.centerpull, g.freq, g.friction.toFixed(2)];
  TOOLS.forEach(([name], i) => {
    const y = 177 + 28 * i;
    if (i === 0 && g.samecharges === false) { g.rect(2, y, 148, y + 23, BLUE); return button(g, [4, y, 146, y + 23], 'F5 Charges '); }
    drawText(g, name, 54 - name.length * 8, y + 2, WHITE, BLUE);
    g.rect(56, y, 114, y + 23, DARKGRAY); edge(g, [56, y, 114, y + 23], BLACK, WHITE);
    drawText(g, (v => v[0] === '-' ? v : ' ' + v)(String(values[i])).slice(0, 7), 58, y + 3, WHITE, DARKGRAY);
    button(g, [133, y + 1, 146, y + 22], ''); g.rect(137, y + 11, 143, y + 11, WHITE); g.rect(140, y + 8, 140, y + 14, WHITE);
    button(g, [118, y + 1, 131, y + 22], ''); g.rect(122, y + 11, 128, y + 11, WHITE);
  });
  button(g, [4, 395, 146, 418], 'Random Positions'); button(g, [4, 423, 146, 446], 'Random Charges');
  button(g, RSS[0], 'Run', !g.stopped); button(g, RSS[1], 'Stop', g.stopped); button(g, RSS[2], 'Step');
}
