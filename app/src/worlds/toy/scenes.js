// The first minute, and the ones after it. One bed each: three ridges wake, curl and meet, and are cut. Later, for whoever stays, the square mazes of 1991. Seconds; cells; the camera in the picture's own units.
import{SHOWN}from'./words.js';import{OPENING,SWIMMERS}from'./model/excitable.js';import{rule91}from'./model/rules1991.js';
const ease=t=>t*t*(3-2*t),ripples=(seed,n)=>[{t:0,do:'rule',rule:{...OPENING},over:0},{t:0,do:'start',how:'ridges',seed,block:n}];
/** Where a finger is along a stroke, 0 to 1. */
export const along=(s,t)=>ease(Math.max(0,Math.min(1,(t-s.at)/s.takes)));
/** The camera between its places: it slows into each and out of it. */
export function showAt(S,t){const K=S.cam;if(S.glide)return glideAt(K,t);let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const[a,p]=K[i],[b,q]=K[Math.min(K.length-1,i+1)],k=b>a?ease(Math.max(0,Math.min(1,(t-a)/(b-a)))):1;return{x:p.x+(q.x-p.x)*k,z:p.z+(q.z-p.z)*k,far:p.far*(q.far/p.far)**k,low:(p.low??0)+((q.low??0)-(p.low??0))*k}}
/** The same without a halt at each place, for an eye that goes along with something: each place is passed at the mean speed of the ways to it and from it. */
function glideAt(K,t){const T=Math.max(K[0][0],Math.min(K.at(-1)[0],t));let i=0;while(i<K.length-2&&T>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],s=(T-K[i][0])/h,o={low:0},get=(j,q)=>q==='far'?Math.log(K[j][1].far):K[j][1][q]??1,slope=(j,q)=>j===0||j===K.length-1?0:(get(j+1,q)-get(j-1,q))/(K[j+1][0]-K[j-1][0]);
 for(const q of['x','z','far','tall']){const a=get(i,q),b=get(i+1,q),m=slope(i,q)*h,n=slope(i+1,q)*h,v=a+s*(m+s*(3*(b-a)-2*m-n+s*(m+n-2*(b-a))));o[q]=q==='far'?Math.exp(v):v}return o}
const at=(x,y,far)=>({x:(x-152)*.033,z:(85.5-y)*.033,far});
const cut=(t,a,b,takes=.9)=>({at:t,takes,pts:[a,b],w:6}),low=(x,y,far)=>({...at(x,y,far),low:1}),nearest=(a,b)=>[a[0]-304*Math.round((a[0]-b[0])/304),a[1]-171*Math.round((a[1]-b[1])/171)];
/** One minute, in one bed. h and way: where the first ridge lies and which way its wave goes; it is cut there. g: where, by 17 seconds, curls of all three pigments meet; the camera stays there, low, while the
 *  visitor is asked. If nobody touches, a finger cuts at k and the camera goes low across the bed to g2, where the three meet again, and then rises over all of it. Found by search on the processor. */
function minute({seed,n,h,way:[c,s],g,k:[a,b],g2}){const P=(o,r)=>[h[0]-s*o+c*r,h[1]+c*o+s*r],near=(o,r,far)=>at(...P(o,r),far),G=nearest(g,P(0,30)),d=[G[0]-g[0],G[1]-g[1]],K=[a,b].map(p=>[p[0]+d[0],p[1]+d[1]]),m=[(K[0][0]+K[1][0])/2,(K[0][1]+K[1][1])/2],F=nearest(g2,G);
 return{long:61,still:18,pace:40,log:ripples(seed,n),strokes:[cut(5,P(0,50),P(0,26)),cut(33,...K)],
  cam:[[0,near(-4,20,.8)],[5,near(-3,30,.8)],[10,near(-2,40,.86)],[17,low(G[0]-3,G[1]-3,.86)],[32,low(G[0]+3,G[1]-1,.8)],[35,low(m[0],m[1]-2,.68)],[39.5,low(m[0]+1,m[1]-3,.7)],[50,low(F[0],F[1]-2,.84)],[53,low(F[0]+1,F[1]-3,.86)],[61,at(F[0]*.6+G[0]*.4,F[1]*.6+G[1]*.4-8,1.7)]],
  words:[[1.2,5.9,SHOWN.spirals[0]],[6.2,10.4,SHOWN.spirals[1]],[11.6,16,SHOWN.spirals[2]],[17,32.4,SHOWN.spirals[3]],[35,39.5,SHOWN.spirals[4]]]}}
/** For whoever stays: a rule from the disk of 1991, whose waves have square corners. */
function maze(){return{long:17,still:4.6,run:350,/* the maze closes a gap in four to eight steps: while it is cut and grows back, the bed goes slowly enough to be watched */pace:[[0,10],[4.8,10],[5.8,1.4],[9.2,1.4],[10.4,10],[17,10]],log:[{t:0,do:'rule',rule:rule91('nluky'),over:0},{t:0,do:'start',how:'1991',seed:29,block:20}],strokes:[{at:6,takes:.9,pts:[[200,92],[200,42]],w:16}],
  cam:[[0,low(196,68,.7)],[5.6,at(200,66,.62)],[10,at(200,66,.66)],[17,at(203,62,1)]],words:[[1.2,5,SHOWN.mazes[0]],[7,11,SHOWN.mazes[1]],[11.8,16.4,SHOWN.mazes[2]]]}}
/** How fast the bed goes at t, where that changes on the way. */
export function paceAt(S,t){return between(S.pace,t)+(S.more?between(S.more,t):0)}
function between(K,t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const[a,p]=K[i],[b,q]=K[i+1],k=ease(Math.max(0,Math.min(1,(t-a)/(b-a))));return p+(q-p)*k}
/** The first minute and a half. One long wave, alone; it is cut, and its two ends make two spirals; more cuts, and they fill the bed. Then the whole bed is pressed: too lightly, and they come back; harder, and all lies still, until one new wave crosses it. */
function storm(){return{long:64.1,still:14,pace:[[0,50],[28,44],[32.4,44],[33.6,13],[35.6,13],[36.8,44],[47,44],[52.5,112],[65,112]],/* while the visitor is asked it all goes faster, by 230 steps in all, so that the picture does not stand still and the first push still finds the same bed */more:[[0,0],[24,0],[25.5,41.8],[29.5,41.8],[31,0],[65,0]],log:[{t:0,do:'rule',rule:{...OPENING},over:0},{t:0,do:'start',how:'long',seed:1,block:20}],
 strokes:[{at:5,takes:1.1,pts:[[66,60],[66,110]],w:18},/* found by search on the processor: after these four, and a push at this moment, few pieces are left, unevenly spread, one of them alone and near the eye */{at:16.9,takes:.5,pts:[[163.4,-36.8],[130.3,-29]],w:14},{at:19.7,takes:.5,pts:[[120.2,-23],[113.9,10.4]],w:14},{at:21.3,takes:.5,pts:[[87.5,30.7],[126.9,37.9]],w:14},{at:22.6,takes:.5,pts:[[93.3,-88.9],[102.8,-50.1]],w:14}],
 then:[{at:31,do:'push',s:.34},{at:35.4,do:'tint',near:[131,99]},{at:46,do:'push',s:.7},{at:52.6,do:'wave',x:40,ink:2}],
 cam:[[0,at(52,86,1)],[5,at(64,85,.95)],[9,at(62,85,1.2)],[14.5,at(56,86,1.42)],[24,at(60,82,2)],[31,at(66,82,1.9)],[34,at(66,82,1.9)],[45,at(121,93,1.5)],[51,at(124,90,1.35)],[65,at(120,88,1.35)]],
 words:[[1,4.8,SHOWN.storm[0]],[6.4,11.5,SHOWN.storm[1]],[17.6,23,SHOWN.storm[2]],[24,30.2,SHOWN.storm[3]],[31.9,36.4,SHOWN.storm[4]],[37.4,41.9,SHOWN.storm[5]],[42.5,50,SHOWN.storm[6]],[53.2,59.2,SHOWN.storm[7]]]}}
/** Last the small waves: one of four, close by, is cut from front to back. The eye goes with the two halves until they have grown, then over to the next one that comes by. tall: how much further back it stands on an upright screen. */
function small(){const go=(x,y,far,tall=1.25)=>({...at(x,y,far),tall});return{long:20,still:14,run:480,pace:80,glide:true,log:[{t:0,do:'rule',rule:{...SWIMMERS},over:0},{t:0,do:'start',how:'swimmers',seed:1,block:4}],strokes:[{at:5,takes:.5,pts:[[112.5,40],[112.5,72]],w:4}],
 cam:[[0,go(117,86,1.75,1.4)],[2.4,go(114,75,1.05)],[5,go(113,56,.62)],[8,go(112,37,.72,1.4)],[11,go(111,22,1,1.75)],[13,go(88,11,1.05,1.7)],[15,go(52,3,.9,1.5)],[17,go(36,9,.85,1.4)],[19,go(20,28,.72)],[22,go(11,47,.62)]],
 words:[[.7,4.7,SHOWN.small[0]],[5.6,9,SHOWN.small[1]],[9.6,13.4,SHOWN.small[2]],[14,19.4,SHOWN.small[3]]]}}
export const SHOWS=[storm(),maze(),small()];
/** The lines of finger and eye that "Show me" goes by. */
export const SPIRALS=minute({seed:48,n:5,h:[61,76],way:[.126,.992],g:[54,138],k:[[56,113],[36,131]],g2:[240,102]});
