// Every word a visitor can read or hear in this world, in one place. The list with the old words beside them: worlds/toy/WORDS.md; the rules for them: design/WORDS.md; buttons that all worlds share: worlds/shared/WORDS.md.
/** What stands on buttons, headings and menus. */
export const LABEL={pause:'Pause',play:'Play',sound:'Sound',more:'More',undo:'Undo',redo:'Redo',try:'Try a tiny change',stop:'Stop comparing',anew:'New pattern',step:'One step',slower:'Slower',faster:'Faster',link:'Copy link',copied:'Copied',inBar:'Now in the address bar',show:'Restart the show',
 rules:'Choose a rule',moreRules:'More rules from 1991',files:'Files and settings of 1991',own:'Your own rule',ownOf:t=>`Your own ${t} rule`,numbers:'Change the rule',starts:'Starting pattern',startWith:'Start with',chooseStart:'Choose a pattern',speed:'Speed',yours:'Save and share',
 note:'Choose a number to see what it does.',picture:'Coloured waves moving through sand. Drag across a wave to cut it, or press to start a new wave. Press Z to undo.'};
/** The one rule that goes by another name on the page than in the code. */
export const TITLE={Ripples:'Spirals'};
export const STARTS=[['ridge','One long wave'],['handful','A few short waves'],['static','Random patches'],['1991','Random (1991)'],['swimmers','Swimmers'],['square','Square'],['diamond','Diamond'],['ring','Ring'],['one','One cell']];
/** The captions of the shows, in order. */
export const SHOWN={spirals:['Each wave sets off the sand in front of it. The sand behind then has to rest.','When a wave is cut, both of the cut ends curl up.','Nothing directs these spirals. Each patch of sand only reacts to its neighbours.','Your turn. Drag across a wave to cut it.','After another cut, the ends curl up and make more spirals.'],
 mazes:['This rule from the 1991 program builds mazes with square corners.','When the maze is cut, the pattern grows back over the gap.','Your turn. Drag across the maze to cut it.']};
/** Said after something has just happened. */
export const YOURS={cut:{wave:'You cut a wave. Watch what the two ends do.',creature:'If you cut one from front to back, both halves can survive.',bare:'There was no wave there. Drag across a raised part to cut it.'},
 halves:'Both halves have grown to full size, so there are two small waves instead of one.',swim:'These small waves travel on their own. Try cutting one from front to back.',ring:'You started a new wave, which spreads out as a ring.',spent:'Your wave died out. Try a place where the sand is flat.',still:'Everything has stopped moving. Press New pattern to start again.',swimmer:'You added another one. If two of them meet, one may disappear.',
 two:'The same cut was made again, slightly to one side. Gold marks what is different.',link:'Opening the link. The pattern runs again from the beginning.',gradual:'This change takes effect gradually.',notNumber:'Please type a number.'};
/** Why a link was not opened, by the store's own names for the causes; the words are those of every world. */
export const LINK={damaged:'This link does not work, perhaps because part of it is missing.',empty:'This link does not contain anything to open.',version:'This link was made with a different version of the page and cannot be opened.'},refused=r=>r.why==='world'?`This link belongs to ${r.world[0].toUpperCase()+r.world.slice(1)}. Open that world to use it.`:LINK[r.why]??LINK.damaged;
/** For screen readers only. */
export const HEARD={yours:'The show has stopped. You can change this pattern now.',show:'The show has started again. Undo brings your own pattern back.',undo:'Undone.',redo:'Redone.'};
const NAMES={curls:['spiral','spirals'],creatures:['small wave','small waves'],cells:['active cell','active cells']};
/** How many of what, in words. what: as holds() in stage.js names it. */
export const counted=(n,what)=>`${n} ${NAMES[what][n===1?0:1]}`;
/** How much differs, with its time. d: stage.verdict(). a is the bed on the screen, with the visitor's own cut. */
export function differs(d){const when=`After ${d.secs} seconds`,per=v=>Math.round(v*100)<1?'less than 1%':`${Math.round(v*100)}%`;if(d.kind==='healed')return`${when}, both versions look the same everywhere.`;
 if(d.what!=='cells'&&d.a!==d.b)return`${when} there ${d.a===1?'is':'are'} ${counted(d.a,d.what)} with this cut and ${d.b} with the shifted one.`;return`${when}, ${per(d.share)} of the pattern is different.${d.was!==undefined&&per(d.was)!==per(d.share)?` Earlier it was ${per(d.was)}.`:''}`}
export const NUMBER={b:'threshold',g:'crowding',r:'range',a:'wave width',e:'delay'};
/** What each number does, said when it is touched. The five of the spirals were measured on the processor (worlds/toy/DESIGN.md); the rest are read off the rules. */
export const DOES={ripples:{b:'How strong a push starts the sand moving. Higher values make thinner, slower waves.',g:'How much waves hold each other back. At high values only small waves survive.',r:'How far crowding reaches. Higher values make bigger swimmers. At crowding 0 it does nothing.',a:'How long the sand stays raised. Higher values make broader waves.',e:'How slowly the sand reacts. Higher values make slower waves.'},
 hodge:{n:'The highest level a cell can reach. After that it drops back to rest.',i:'How far each cell rises above the average of its neighbours at every step.'},
 eat:{m:'How many kinds of cell there are. Each kind is eaten by the next one.',every:'0: only one neighbour, picked at random, can eat a cell. 1: any of the eight can.'},
 nluky:{n:'How many steps a cell rests after it has been active.',l:'The fewest active neighbours that switch a cell on.',u:'The most active neighbours that still switch a cell on.',k:'The fewest active neighbours that keep a cell on.',y:'The most active neighbours that still keep a cell on.'},
 tube:{e:'Each cell is a worm in a tube. This is how many steps it stays hidden.',o:'How many steps an alarmed worm takes to hide.',a:'How many neighbouring worms must be out before a worm takes alarm.',jazz:'At 1, a worm stays calm when there is exactly one more worm out than the Alarm number.'}};
