// The falls of the opening and the demo: where, how fast, and how long. Places came from model/find.js and the eye, and are proved in tests/falls.mjs.
import*as D from'./decimal.js';
import{heartAt}from'./copies.js';
import{stepsFor}from'./field.js';
/** x,y: the exact centre of a small copy, of the period given. size and turn: how much smaller it is than the whole, and how far round it lies.
 *  from,to: the stretch of the big heart's own edge the fall runs along first (angle of the multiplier). wide,close: the width at each end; close is in sizes of the copy.
 *  gap, lead, until: how the run along the shore gives way to the fall (see `at`).
 *  beside: where the view comes to rest, from the copy's centre, in its own upright frame and size. */
export const FALLS=[
 // The two of the opening. start: the middle of the view at first; marks: what the way bends past, and how wide the view is then; dive: how it sinks into the pool at the end.
 {id:'spirals',name:'Spirals',x:'-0.526940901640039626420335',y:'0.521691090349017012902425',period:35,size:1.5674729145609015e-9,turn:-1.8397813894901403,start:[-.5,0],wide:7,law:1.35,rest:4.6,close:7,beside:[-.5,0],seconds:34,marks:[{x:-.6,y:.66,w:.75,pull:.5,wide:1.3},{x:-.5251971629,y:.5228242401,w:.011,pull:.62,wide:1.7},{x:-.5269494553545657,y:.5216786412060127,w:3e-5,pull:.7,wide:1.7}]},
 {id:'five',name:'Five ways',x:'0.364515137024301663102225',y:'0.637801593278491008687298',period:22,size:2.9381148425105977e-9,turn:1.3976452758776792,start:[.1229,.4599],wide:.3,law:1.35,close:7,beside:[-.5,0],seconds:22},
 {id:'three',name:'Spirals in threes',x:'-0.09386782607194533682698046',y:'0.65291484203400472632150747',period:61,size:8.38e-9,turn:-1.63,from:1.56,to:2.059,gap:.0085,until:.25,lead:.2,wide:.62,close:5.2,beside:[.45,0],seconds:28},
 {id:'elephants',name:'Elephants',x:'0.29549656641625653991',y:'0.01824494791651446905',period:58,size:1.89e-8,turn:-.12,from:1.143,to:.443,gap:.0109,until:.25,lead:.2,wide:.62,close:5.2,beside:[-1.35,0],seconds:28},
 {id:'lightning',name:'Lightning',x:'-0.09828745847357397721',y:'0.9570300012261824023',period:29,size:2.4e-9,turn:2.84,from:1.374,to:2.074,gap:.45,until:.25,lead:.2,wide:.62,close:7,beside:[-.5,0],seconds:28}];
const smooth=t=>t<=0?0:t>=1?1:t*t*t*(10-15*t+6*t*t);
/** The share of the way down, in powers of ten, at a share t of the time: a slow start, an even fall, a long soft landing. */
/** The legs of the opening after `spirals`: each a copy inside the one before, down to where the chip's own numbers still serve. Exact centres, found by model/copies.js from the places of `five` and the tip of an antenna in the copy before. */
export const LEGS=[
 {x:'-0.52694090082793840856582669141600692577545141',y:'0.52169108953258406106925512862523276665400291',period:630,size:9.173763345212839e-17,turn:.19712873946746837,seconds:22},
 {x:'-0.5269409008279384481953856299290040944493877960390055',y:'0.5216910895325841574139563490577765056491408589643203',period:3780,size:6.051150558085931e-21,turn:1.1220623687217013,seconds:26,dive:{rest:3,seconds:4.5,w:.25,x:-.15,y:0}}];
/** What the turn-round begins with: the whole set, from inside its own pool. */
export const WHOLE={id:'whole',x:'0',y:'0',period:1,size:1,turn:0,start:[-.5,0],wide:7,law:1.35,close:.25,beside:[-.15,0],seconds:5};
export const EASE={start:.12,land:.3};
export function down(t){const{start:a,land:b}=EASE,v=1/(1-a/2-b/2);// speed rises over a, holds, dies away over b, each as a smoothstep; this is its integral
 const S=q=>{q=Math.max(0,Math.min(1,q));return q*q*q-q*q*q*q/2};if(t<=0)return 0;if(t>=1)return 1;if(t<a)return v*a*S(t/a);if(t<=1-b)return v*(a/2+t-a);return 1-v*b*S((1-t)/b)}
/** Where the view is at a time. {w, turn, ox, oy: the view's centre less the copy's centre (add to the exact place), steps}. Runs as well past either end: it stays put. */
export function at(fall,seconds){const T=fall.seconds,t=Math.max(0,Math.min(1,seconds/T)),end=fall.close*fall.size,w=fall.wide*(end/fall.wide)**down(t),turn=(fall.turn+(fall.spin??0))*smooth((t-.12)/.82);
 // Along the shore first. The pull towards the copy grows as the view narrows past `gap`, in such a way that the sideways distance on the screen never passes half of |shore-copy|/gap.
 const th=fall.from+(fall.to-fall.from)*smooth((t+fall.lead)/(fall.until+fall.lead)),p=heartAt(th),k=1/(1+(fall.gap/w)**2),X=+fall.x,Y=+fall.y,c=Math.cos(fall.turn)*fall.size,s=Math.sin(fall.turn)*fall.size,[a,b]=fall.beside,h=1-k;
 return{w,turn,ox:(p[0]-X)*k+(a*c-b*s)*h,oy:(p[1]-Y)*k+(a*s+b*c)*h,steps:stepsFor(w)}}
/** The same as exact text, ready for the state. */
export function place(fall,seconds){const v=at(fall,seconds),k=Math.ceil(-Math.log10(v.w))+8,f=o=>D.parse(o.toExponential(17));return{x:D.text(D.round(D.add(D.parse(fall.x),f(v.ox)),k)),y:D.text(D.round(D.add(D.parse(fall.y),f(v.oy)),k)),w:D.short(D.parse(v.w.toPrecision(6))),turn:v.turn}}
