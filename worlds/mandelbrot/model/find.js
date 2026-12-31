// Finding places worth falling to: small whole copies in a stretch of shore. What a search cannot say is which is beautiful; the three in falls.js were picked by eye from sheets of these.
import*as D from'./decimal.js';
import{copyNear}from'./copies.js';
/** Stretches of shore, and what lives there. */
export const SHORES=[{id:'three',x:-.09,y:.6545,box:.008,seed:21,what:'spirals of three arms, a shore on either side'},{id:'elephants',x:.2925,y:.0149,box:.01,seed:12,what:'trunks and double spirals'},{id:'lightning',x:-.101,y:.956,box:.01,seed:22,what:'bare branches, no spirals'},{id:'seahorses',x:-.7455,y:.1125,box:.006,seed:11,what:'the famous spirals'}];
/** Throw `tries` darts and take the copy nearest each, if its size lies in range. Sorted by period: a low one is quick to draw and has the clearest spokes. A generator, so it can be stopped: yields the share done, returns the list. */
export function*seek({x,y,box,seed},{tries=1500,reach=3e-5,small=1e-9,big=3e-8,longest=3000}={}){let s=seed;const rnd=()=>(s=s*48271%2147483647)/2147483647,seen=new Map();
 for(let i=0;i<tries;i++){const X=D.parse((x+(rnd()-.5)*box).toFixed(12)),Y=D.parse((y+(rnd()-.5)*box).toFixed(12)),q=copyNear(X,Y,reach,{max:longest,P:192});if(q&&q.off<=3*reach&&q.size>small&&q.size<big)seen.set(D.text(D.round(q.x,14))+','+D.text(D.round(q.y,14)),{x:D.text(D.round(q.x,24)),y:D.text(D.round(q.y,24)),period:q.period,size:q.size,turn:q.turn});if(i%50===49)yield(i+1)/tries}
 return[...seen.values()].sort((a,b)=>a.period-b.period||a.size-b.size)}
