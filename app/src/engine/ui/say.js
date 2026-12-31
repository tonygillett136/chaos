// What the controls of any world may have to say. Short and plain; no praise, no exclamation marks.
import { num } from './num.js';
export const SAY = {
  undone: w => `Undone: ${w || 'the last change'}.`,
  redone: w => `Back again: ${w || 'the last change'}.`,
  nothingBack: 'Nothing left to undo.',
  nothingFwd: 'Nothing to bring back.',
  stamped: 'Stamped.',
  restored: 'Back to that stamp. Where you were is a stamp too.',
  linkCopied: 'Link copied.',
  linkFail: 'The link is in the address bar.',
  lettersOff: 'Letter keys are off.',
  lettersOn: 'Letter keys are on.',
  soundOn: 'Sound on.',
  soundOff: 'Sound off.',
  failed: 'That did not work here.',
  notNumber: 'That is not a number.',
  limit: (a, b) => `It can be ${num(a)} to ${num(b)}.`,
  clipStill: 'Making the picture.',
  clipFilm: p => `Making the film, ${Math.round(100 * p)}%.`,
  clipReady: 'Ready. Save puts it on this computer; nothing is sent.',
  clipSilent: 'It is silent, because Sound is off.',
  clipStopped: 'Stopped. Nothing was made.',
  noFilm: 'This browser cannot make a film. A picture still works.',
};
// A long passage as cards of a size that fits the row, cut between sentences.
export const cards = (t, most = 165) => t.split(/(?<=\.) (?=[A-Z])/).reduce((a, s) => { if (a.length && a.at(-1).length + s.length < most) a[a.length - 1] += ' ' + s; else a.push(s); return a; }, []);
