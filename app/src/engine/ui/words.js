/** The one line of words on the page, and what is read out to those who listen. line: a button that shows it; live: an aria-live element. */
export function createWords(line, live) {
  let words = '', timer = 0, about = 'notes', queue = [], spoke = 0, speakTimer = 0, dead = false;
  const self = {
    /** what is on show, and the page of the row it belongs to */
    get text() { return words; }, get about() { return about; },
    /** Show a line ('' takes it away). ms: gone again after so long; 0: until something else is said. */
    say(t = '', topic = 'notes', ms = 0) { clearTimeout(timer); if (t !== words) { words = t; about = topic; if (t) { line.textContent = t; line.classList.add('on'); line.tabIndex = 0; } else { line.classList.remove('on'); line.tabIndex = -1; } } if (ms) timer = setTimeout(() => { if (words === t) self.say(''); }, ms); },
    /** Show it and read it out. */
    tell(t, topic, ms = 6000) { self.say(t, topic, ms); self.announce(t); },
    /** Read it out only: at most the last three, and never closer together than 1.2 s. */
    announce(t) { if (!t || queue.at(-1) === t) return; queue.push(t); queue = queue.slice(-3); if (!speakTimer) speakTimer = setTimeout(speak, Math.max(60, 1200 - (performance.now() - spoke))); },
    dispose() { dead = true; clearTimeout(timer); clearTimeout(speakTimer); },
  };
  function speak() { speakTimer = 0; if (dead || !queue.length) return; live.textContent = queue.join(' '); queue = []; spoke = performance.now(); }
  return self;
}
