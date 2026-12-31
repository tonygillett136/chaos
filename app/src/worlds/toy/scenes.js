// The first minute, and the ones after it. One bed each: three ridges wake, curl and meet, and are cut. Later, for whoever stays, the square mazes of 1991. Seconds; cells; the camera in the picture's own units.
import{OPENING}from'./model/excitable.js';import{rule91}from'./model/rules1991.js';
const ease=t=>t*t*(3-2*t),ripples=(seed,n)=>[{t:0,do:'rule',rule:{...OPENING},over:0},{t:0,do:'start',how:'ridges',seed,block:n}];
/** Where a finger is along a stroke, 0 to 1. */
export const along=(s,t)=>ease(Math.max(0,Math.min(1,(t-s.at)/s.takes)));
/** The camera between its places: it slows into each and out of it. */
export function showAt(S,t){const K=S.cam;let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const[a,p]=K[i],[b,q]=K[Math.min(K.length-1,i+1)],k=b>a?ease(Math.max(0,Math.min(1,(t-a)/(b-a)))):1;return{x:p.x+(q.x-p.x)*k,z:p.z+(q.z-p.z)*k,far:p.far*(q.far/p.far)**k,low:(p.low??0)+((q.low??0)-(p.low??0))*k}}
const at=(x,y,far)=>({x:(x-152)*.033,z:(85.5-y)*.033,far});
const cut=(t,a,b,takes=.9)=>({at:t,takes,pts:[a,b],w:6}),low=(x,y,far)=>({...at(x,y,far),low:1}),nearest=(a,b)=>[a[0]-304*Math.round((a[0]-b[0])/304),a[1]-171*Math.round((a[1]-b[1])/171)];
/** One minute, in one bed. h and way: where the first ridge lies and which way its wave goes; it is cut there. g: where, by 17 seconds, curls of all three pigments meet; the camera stays there, low, while the
 *  visitor is asked. If nobody touches, a finger cuts at k and the camera goes low across the bed to g2, where the three meet again, and then rises over all of it. Found by search on the processor. */
function minute({seed,n,h,way:[c,s],g,k:[a,b],g2}){const P=(o,r)=>[h[0]-s*o+c*r,h[1]+c*o+s*r],near=(o,r,far)=>at(...P(o,r),far),G=nearest(g,P(0,30)),d=[G[0]-g[0],G[1]-g[1]],K=[a,b].map(p=>[p[0]+d[0],p[1]+d[1]]),m=[(K[0][0]+K[1][0])/2,(K[0][1]+K[1][1])/2],F=nearest(g2,G);
 return{long:61,still:18,pace:40,log:ripples(seed,n),strokes:[cut(5,P(0,50),P(0,26)),cut(33,...K)],
  cam:[[0,near(-4,20,.8)],[5,near(-3,30,.8)],[10,near(-2,40,.86)],[17,low(G[0]-3,G[1]-3,.86)],[32,low(G[0]+3,G[1]-1,.8)],[35,low(m[0],m[1]-2,.68)],[39.5,low(m[0]+1,m[1]-3,.7)],[50,low(F[0],F[1]-2,.84)],[53,low(F[0]+1,F[1]-3,.86)],[61,at(F[0]*.6+G[0]*.4,F[1]*.6+G[1]*.4-8,1.7)]],
  words:[[1.6,5,'Each wave wakes the sand ahead, then has to rest.'],[6.2,10.4,'Cut one, and both its ends curl up.'],[11.6,16,'Nobody steers. Each patch of sand only watches its neighbours.'],[17,32.4,'Your turn. Draw a finger through it.'],[35,39.5,'Cut again, and it heals into more curls.']]}}
/** For whoever stays: a rule from the disk of 1991, whose waves have square corners. */
function maze(){return{long:42,still:9,run:140,pace:10,log:[{t:0,do:'rule',rule:rule91('nluky'),over:0},{t:0,do:'start',how:'1991',seed:1,block:20}],strokes:[{at:9,takes:1.2,pts:[[176,66],[132,92]],w:10}],
  cam:[[0,low(150,84,.62)],[9,low(154,80,.7)],[14,low(154,80,.72)],[28,low(196,70,.86)],[42,at(170,82,1.5)]],words:[[1.4,7,'An older rule, from 1991. The same sand builds square mazes.'],[12,16.5,'Cut a maze, and it closes over the cut.'],[18,32,'Your turn. Draw a finger through it.']]}}
const A=minute({seed:48,n:5,h:[61,76],way:[.126,.992],g:[54,138],k:[[56,113],[36,131]],g2:[240,102]}),B=minute({seed:35,n:5,h:[149,36],way:[.317,.949],g:[216,42],k:[[187,26],[213,26]],g2:[240,168]});
export const SHOWS=[A,B,maze()];
