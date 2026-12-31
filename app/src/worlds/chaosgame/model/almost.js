// Almost the same, honestly. In this world a small difference in the START dies: two grains given the same choices come together. What the picture
// remembers is the choices, and only the last few of those. So the nudge moves a grain, and a slip changes one choice; both are forgotten.
import{letter,gates,place}from'./address.js';import{stretch,put}from'./affine.js';import{live,rate,worst,seat}from'./rules.js';
/** The choices a grain is given, by the hand-played game: turn 0 first. */
const choice=(g,t,G,seed)=>letter(g,t,G,seed);
const gapOf=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
/** Two grains, the first at start and its twin moved by nudge {size, turn: eighths of a circle}. Same choices each turn.
 *  {a,b: xy after each turn, gap: apart after each turn, letters, met: the first turn after which they stay within `within`, or null} */
export function twins(rule,start,nudge,{turns=60,seed=1,grain=0,within=1e-3}={}){const G=gates(rule.maps),t=nudge.turn*Math.PI/4;let a=[...start],b=[start[0]+nudge.size*Math.cos(t),start[1]+nudge.size*Math.sin(t)];const A=[a],B=[b],gap=[gapOf(a,b)],letters=[];
 for(let k=0;k<turns;k++){const j=choice(grain,k,G,seed);letters.push(j);a=put(rule.maps[j],a);b=put(rule.maps[j],b);A.push(a);B.push(b);gap.push(gapOf(a,b))}let met=null;for(let k=gap.length-1;k>=0&&gap[k]<within;k--)met=k;return{a:A,b:B,gap,letters,met}}
/** The same start and the same choices, but one: at turn `at` the twin is given another rule. The gap opens there, and closes. */
export function slip(rule,start,at,{turns=80,seed=1,grain=0,within=1e-3}={}){const G=gates(rule.maps);let a=[...start],b=[...start];const gap=[0];for(let k=0;k<turns;k++){const j=choice(grain,k,G,seed);let i=j;if(k===at)for(let q=1;q<999&&i===j;q++)i=choice(grain^(q<<12),k,G,seed);a=put(rule.maps[j],a);b=put(rule.maps[i],b);gap.push(gapOf(a,b))}let met=null;for(let k=gap.length-1;k>at&&gap[k]<within;k--)met=k;return{gap,at,met}}
/** The control: the same start, but each grain with choices of its own. They never keep company, and yet both draw the same plant. */
export function strangers(rule,start,{turns=80,seed=1,grain=0,other=1}={}){const G=gates(rule.maps);let a=[...start],b=[...start];const gap=[0];for(let k=0;k<turns;k++){a=put(rule.maps[choice(grain,k,G,seed)],a);b=put(rule.maps[choice(other,k,G,seed)],b);gap.push(gapOf(a,b))}return{gap}}
/** How long the start is remembered: turns until twins `apart` are within `within`, over n sets of choices. {median, most: 95 in 100, never, n} */
export function memory(rule,a,b,{n=1000,within=1e-3,seed=1,limit=2000}={}){const G=gates(rule.maps),T=[];let never=0;for(let g=0;g<n;g++){let x=b[0]-a[0],y=b[1]-a[1],k=0;while(k<limit&&Math.hypot(x,y)>within){const m=rule.maps[choice(g,k,G,seed)],q=m.a*x+m.b*y;y=m.c*x+m.d*y;x=q;k++;if(!Number.isFinite(x+y))k=limit}if(k>=limit)never++;T.push(k)}T.sort((p,q)=>p-q);return{median:(T[(n-1)>>1]+T[n>>1])/2,most:T[Math.floor(.95*n)],never,n}}
/** A handful thrown anywhere: n points in a disc about p. After s turns each is on its way to the place its own choices say. Returns xy; s need not be whole. */
export function handful(rule,p,r,s,n,{seed=1,first=0,turns=60}={}){const G=gates(rule.maps),xy=new Float64Array(2*n),N=Math.min(turns,Math.floor(s)),f=s>=turns?0:s-N;for(let i=0;i<n;i++){const q=Math.sqrt((i+.5)/n)*r,t=i*2.399963229728653,x0=[p[0]+q*Math.cos(t),p[1]+q*Math.sin(t)],w=[];for(let k=0;k<N;k++)w.push(letter(first+i,k,G,seed));let x=x0;if(f>0){const y=put(rule.maps[letter(first+i,N,G,seed)],x0);x=[x0[0]+(y[0]-x0[0])*f,x0[1]+(y[1]-x0[1])*f]}x=place(rule.maps,w,x);xy[2*i]=x[0];xy[2*i+1]=x[1]}return xy}

// ---------- how far can one rule be stretched before the plant stops forgetting?
export const stretched=(rule,i,k)=>({maps:rule.maps.map((m,j)=>j===i?{...m,a:m.a*k,b:m.b*k,c:m.c*k,d:m.d*k}:m),stem:null});
/** Map i made k times as large. worst: the k at which it first stretches something, so a pair may part for a while. average: the k at which pairs stop closing on average, and the start
 *  is remembered for good. Between the two the plant still forgets, but it has no edge: now and then a grain is flung far out. error: from the scatter of the rate, carried over to k. */
export function limits(rule,i,{turns=20000,runs=16,seed=7}={}){const o={turns,runs,seed},R=k=>rate(stretched(rule,i,k),o);const first=1/stretch(rule.maps[i]);let lo=.2,hi=4;while(R(hi).rate<0&&hi<1e3)hi*=2;if(hi>=1e3)return{worst:first,average:Infinity,error:0};for(let n=0;n<24;n++){const m=(lo+hi)/2;R(m).rate<0?lo=m:hi=m}
 const k=(lo+hi)/2,e=R(k).error,s=(R(k*1.02).rate-R(k/1.02).rate)/(k*1.02-k/1.02);return{worst:first,average:k,error:e/s}}
