// The words that are the same in every world, decided in worlds/shared/WORDS.md. Any world may import this file; change a word here and it changes everywhere.
// index.html holds four of the page's own lines itself, since it shows them before any script runs; tests/whole/text.mjs checks that they agree.
import { num } from './ui/num.js';

/** Buttons. One thing has one name in every world. */
export const BUTTON = {
  pause: 'Pause', play: 'Play', sound: 'Sound', more: 'More', undo: 'Undo', redo: 'Redo', copyLink: 'Copy link', save: 'Save to list', savePicture: 'Save picture', saveFilm: 'Save film',
  restart: 'Restart', explain: 'What\u2019s going on here?', close: 'Close', show: 'Show me', newStory: 'Read about it', restartShow: 'Restart the show', step: 'One step', steps: 'Ten steps', slower: 'Slower', faster: 'Faster', tiny: 'Try a tiny change', old: 'Play the 1991 version',
  oldInstead: 'Play the 1991 version instead', oldMeanwhile: 'Play the 1991 version while you wait',
  hold: 'Hold to compare', swap: 'Swap', clip: 'Picture or film', makePicture: 'Make a picture', makeFilm: 'Make a film', cancel: 'Cancel', describe: 'Describe the picture', noteBefore: 'Previous note', noteNext: 'Next note', keys: 'Keys', letters: 'letter shortcuts', group: 'Save and share',
};

/** Short replies, each said once after something the visitor did. */
export const SAY = {
  undone: w => `Undone: ${w || 'the last change'}.`,
  redone: w => `Redone: ${w || 'the last change'}.`,
  nothingBack: 'There is nothing to undo.',
  before: 'Undo brings back what you had before.',
  nothingFwd: 'There is nothing to redo.',
  stamped: 'Saved to the list until you close the page.',
  saved: n => `Saved ${n}`,
  restored: 'You are back at the saved one. The one you left is in the list too.',
  linkCopied: 'Link copied.',
  linkFail: 'Copying did not work. You can copy the link from the address bar.',
  linkBox: 'Copying did not work. You can copy the link from the box.',
  lettersOff: 'Keyboard shortcuts with letters are off.',
  lettersOn: 'Keyboard shortcuts with letters are on.',
  soundOn: 'The sound is on.',
  soundOff: 'The sound is off.',
  failed: 'That did not work.',
  notNumber: 'Please type a number.',
  limit: (a, b) => `Please type a number from ${num(a)} to ${num(b)}.`,
  pictureSaved: 'The picture is in your downloads.',
  pictureFailed: 'The picture could not be saved.',
  clipStill: 'Making the picture.',
  clipFilm: p => `Making the film: ${Math.round(100 * p)}% done.`,
  clipReady: 'The file is ready. Press Save to download it. Nothing is sent anywhere.',
  clipSilent: 'The film has no sound, because the sound is off.',
  clipStopped: 'Cancelled. Nothing was saved.',
  noFilm: 'This browser cannot make a film, but you can still save a picture.',
  newStory: 'The picture is showing something else now.',
  speed: v => `${v} times the normal speed`,
  filmFile: s => s ? `Save film (${s} seconds)` : BUTTON.saveFilm,
};

/** What the page itself may have to say. */
export const PAGE = {
  loading: 'Preparing the sand.',
  notLoaded: 'The page could not be loaded. Please reload it.',
  noScript: 'This page needs JavaScript. Please switch it on in your browser.',
  noWebGPU: 'This browser cannot show these pictures, because it does not support WebGPU. Please try an up-to-date version of Chrome, Edge or Safari.',
  notSecure: 'The pictures only work at a secure address. Please open this page again at an address that starts with https.',
  noChip: 'The browser could not use the graphics chip of this device. Restarting the browser may help.',
  lost: 'The graphics chip has stopped responding. Please reload the page.',
  start: 'Something went wrong while the page was starting. Please reload it.',
  world: t => `${t} has stopped because of an error. You can still use the other worlds.`,
  missing: t => `${t} could not be opened. You can still use the other worlds.`,
  worlds: 'Worlds',
};

/** Links that cannot be opened. */
export const LINK = {
  damaged: 'This link does not work, perhaps because part of it is missing.',
  empty: 'This link does not contain anything to open.',
  other: name => `This link belongs to ${TITLE[name]?.title ?? 'another world'}. Open that world to use it.`,
  version: 'This link was made with a different version of the page and cannot be opened.',
};

/** What each world is called, and the short name on the strip. */
export const TITLE = {
  pendulum: { title: 'Magnets and a pendulum', short: 'Magnets' },
  toy: { title: 'Toy Universes', short: 'Toy Universes' },
  attractors: { title: 'Strange Attractors', short: 'Attractors' },
  mandelbrot: { title: 'The Mandelbrot Sets', short: 'Mandelbrot' },
  chaosgame: { title: 'The Chaos Game', short: 'Chaos Game' },
  forgeries: { title: 'Fractal Forgeries', short: 'Forgeries' },
};

/** "click" with a mouse, "tap" on a touch screen. */
export const click = () => globalThis.matchMedia?.('(pointer: coarse)').matches ? 'tap' : 'click';
/** A long passage as cards of a size that fits the row, cut between sentences. */
export const cards = (t, most = 165) => t.split(/(?<=\.) (?=[A-Z])/).reduce((a, s) => { if (a.length && a.at(-1).length + s.length < most) a[a.length - 1] += ' ' + s; else a.push(s); return a; }, []);
