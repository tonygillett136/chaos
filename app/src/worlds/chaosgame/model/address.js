// Which rule each grain is given at each turn. A grain is a number; its choices are worked out from that number and the seed, never stored,
// so the same grain makes the same choices whatever the rules have become. Whole-number arithmetic only: a graphics chip gets the same bits.
/** A good 32-bit scramble (O'Neill's PCG RXS-M-XS output step, 2014). */
export const mix=n=>{n=(Math.imul(n,747796405)+2891336453)>>>0;const w=Math.imul((n>>>((n>>>28)+4))^n,277803737)>>>0;return((w>>>22)^w)>>>0};
export const dice=(grain,turn,k,seed)=>mix((mix((mix((grain^seed)>>>0)+turn)>>>0)+k)>>>0);
export const TRIES=256;
/** The weights as whole numbers, the heaviest being 2^20. */
export const gates=maps=>{let top=0;for(const m of maps)if(m.w>top)top=m.w;return maps.map(m=>top>0?Math.floor(m.w/top*1048576):1048576)};
/** The rule grain is given at a turn. Offer rules at random, and accept each as often as its weight: so raising one weight only ever moves grains TO that rule. */
export function letter(grain,turn,G,seed=1){const n=G.length;let h=0;for(let k=0;k<TRIES;k++){h=dice(grain,turn,k,seed);const j=Math.floor((h>>>20)*n/4096);if((h&1048575)<G[j])return j}let b=0;for(let i=1;i<n;i++)if(G[i]>G[b])b=i;return b}
export const word=(grain,n,G,seed=1)=>Array.from({length:n},(_,i)=>letter(grain,i,G,seed));
/** Where a word sends a point: the first letter is applied LAST, so it says which part of the plant the grain lies in. */
export function place(maps,w,p,from=0){let x=p[0],y=p[1];for(let i=w.length-1;i>=from;i--){const m=maps[w[i]],t=m.a*x+m.b*y+m.e;y=m.c*x+m.d*y+m.f;x=t}return[x,y]}
/** The other way round: the grain hops, a new rule each turn, as the game is played by hand. After n turns both ways give the same sand. */
export function hop(maps,w,p){let x=p[0],y=p[1];for(const j of w){const m=maps[j],t=m.a*x+m.b*y+m.e;y=m.c*x+m.d*y+m.f;x=t}return[x,y]}
/** A grain on its way home from where it was thrown: s turns taken, and s need not be whole. */
export function homing(maps,w,p,s){const n=Math.min(w.length,Math.floor(s)),q=s-n,head=w.slice(0,n);if(!(q>0)||n>=w.length)return place(maps,head,p);const m=maps[w[n]],x=m.a*p[0]+m.b*p[1]+m.e,y=m.c*p[0]+m.d*p[1]+m.f;return place(maps,head,[p[0]+(x-p[0])*q,p[1]+(y-p[1])*q])}
/** n grains laid out: xy pairs, and the first letter of each. start must lie on the attractor (a fixed point of one of the maps) for every grain to lie on it exactly, however short the words. */
export function lay(maps,n,{turns=40,seed=1,start,first=0,G=gates(maps)}={}){const xy=new Float64Array(2*n),who=new Uint8Array(n),L=new Uint8Array(turns),sx=start[0],sy=start[1];
 for(let i=0;i<n;i++){for(let t=0;t<turns;t++)L[t]=letter(first+i,t,G,seed);let x=sx,y=sy;for(let t=turns-1;t>=0;t--){const m=maps[L[t]],q=m.a*x+m.b*y+m.e;y=m.c*x+m.d*y+m.f;x=q}xy[2*i]=x;xy[2*i+1]=y;who[i]=L[0]}return{xy,who}}
/** The choices kept, for drawing the same grains under many rules quickly. */
export function deal(G,n,{turns=40,seed=1,first=0}={}){const L=new Uint8Array(n*turns);for(let i=0;i<n;i++)for(let t=0;t<turns;t++)L[i*turns+t]=letter(first+i,t,G,seed);return{L,n,turns}}
export function layDealt(maps,{L,n,turns},start,out=new Float64Array(2*n)){for(let i=0;i<n;i++){let x=start[0],y=start[1];for(let t=turns-1,o=i*turns;t>=0;t--){const m=maps[L[o+t]],q=m.a*x+m.b*y+m.e;y=m.c*x+m.d*y+m.f;x=q}out[2*i]=x;out[2*i+1]=y}return out}
/** Which leaf, counting up the stalk: how many times the word begins with `main`. The last to leave the stalk is the tip. */
export const rank=(w,main)=>{let n=0;while(n<w.length&&w[n]===main)n++;return n};

// ---------- for the graphics chip: long words from a table of short ones
/** `size` words of `len` letters, their maps multiplied out, in rows a,b,e,c,d,f. When the rule changes only this small table is worked out again; a grain is then a few table entries, not 40 letters. */
export function table(maps,{size=65536,len=8,seed=1,G=gates(maps),pack=0}={}){const T=new Float64Array(size*6),first=new Uint8Array(size);for(let i=0;i<size;i++){let a=1,b=0,c=0,d=1,e=0,f=0;for(let t=0;t<len;t++){const j=letter((0x40000000+pack*size+i)>>>0,t,G,seed),m=maps[j];if(!t)first[i]=j;e+=a*m.e+b*m.f;f+=c*m.e+d*m.f;const A=a*m.a+b*m.c,B=a*m.b+b*m.d,C=c*m.a+d*m.c;d=c*m.b+d*m.d;a=A;b=B;c=C}T.set([a,b,e,c,d,f],i*6)}return{T,first,size,len}}
/** Lay n grains from a table: `words` entries each, chosen by the grain's own dice. round: Math.fround to work as the chip does. */
export function layTable({T,first,size},n,start,{words=6,seed=1,from=0,round=x=>x}={}){const xy=new Float64Array(2*n),who=new Uint8Array(n),F=round,Q=round===Math.fround?Float32Array.from(T):T;for(let i=0;i<n;i++){let x=F(start[0]),y=F(start[1]),j=0;for(let k=words-1;k>=0;k--){j=dice(from+i,k,0xA11,seed)%size;const o=j*6,q=F(F(F(Q[o]*x)+F(Q[o+1]*y))+Q[o+2]);y=F(F(F(Q[o+3]*x)+F(Q[o+4]*y))+Q[o+5]);x=q}xy[2*i]=x;xy[2*i+1]=y;who[i]=first[j]}return{xy,who}}
