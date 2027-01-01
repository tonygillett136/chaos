// What the page says when something has happened on the bed. A sentence is about the sand as it lies: whatever changes the sand takes away what was said before, and only then is something new said.
import{YOURS,HEARD,pushed}from'./words.js';
/** These change nothing on the bed, so what was said stays. Everything else, known here or not, clears it. */
const LEAVES=new Set(['pause','caught']);
/** Said every time, with how many seconds it stays. */
const ALWAYS={still:9,calm:8,replaced:7,gradual:7};
export function createReplies({say,hear,linked}){const told={};let any=false;
 return(what,how)=>{if(LEAVES.has(what))return;let t='',s=0;
  if(what==='two'){t=YOURS.two[how]??YOURS.two.yours;s=7}else if(what==='pushed'){t=pushed(how);s=8}else if(ALWAYS[what]){t=what==='replaced'&&how==='soon'?YOURS.soon:YOURS[what];s=ALWAYS[what]}
  else if(what==='cut'){const k='cut '+how;if(YOURS.cut[how]&&(!told[k]||how==='bare'||how==='closed')){told[k]=any=true;t=YOURS.cut[how];s=5}}
  else if(typeof YOURS[what]==='string'&&!told[what]){told[what]=any=true;t=YOURS[what];s=5}
  say(t,s);
  if(what==='yours'||what==='undo'||what==='redo')hear(HEARD[what]);else if(what==='show'&&(!linked()||any))hear(HEARD.show)}}
