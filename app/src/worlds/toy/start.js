// A bed made ready: static that has settled on the processor for a moment, with one pigment for each ripple, then handed to the graphics chip.
import{createField,scatter,step,at,OPENING}from'./model/excitable.js';import{dice}from'./model/dice.js';import{putSwimmer}from'./model/bed.js';
/** Each separate ripple has a pigment, and so has all the sand nearest to it. Later the rule carries the pigments on: a cell takes the pigment of whichever neighbour woke it. So colours meet only where ripples do.
 *  inks: a pigment for each ripple, largest first, going round again when they run out. */
const gap=(a,b,n)=>{const d=Math.abs(a-b);return Math.min(d,n-d)};
export function settle({W,H,seed,block,from=120,inks=[0,1,2]}){const f=step(scatter(createField(W,H,{wrap:true}),dice(seed),block),OPENING,from),n=W*H,own=new Int32Array(n).fill(-1),size=[],on=(x,y)=>f.u[at(f,x,y)]>.3,near=k=>{const x=k%W,y=k/W|0;return[y*W+(x+1)%W,y*W+(x+W-1)%W,(y+1)%H*W+x,(y+H-1)%H*W+x]};
 for(let k=0;k<n;k++){if(own[k]>=0||!on(k%W,k/W|0))continue;const c=size.length,q=[k];own[k]=c;for(let i=0;i<q.length;i++)for(const m of near(q[i]))if(own[m]<0&&on(m%W,m/W|0)){own[m]=c;q.push(m)}size.push(q.length)}
 const q=[];for(let k=0;k<n;k++)if(own[k]>=0)q.push(k);for(let i=0;i<q.length;i++)for(const m of near(q[i]))if(own[m]<0){own[m]=own[q[i]];q.push(m)}
 const order=size.map((s,i)=>i).sort((a,b)=>size[b]-size[a]),ink=[];order.forEach((c,i)=>ink[c]=inks[i%inks.length]);return{field:f,ink:Uint8Array.from(own,c=>c<0?0:ink[c]),ripples:order.map(c=>[size[c],ink[c]])}}
/** A bed laid by hand: broken pieces of ripple, each let go at its own moment. Both ends of a piece curl up. waves: {from:[x,y], to:[x,y], way:1|-1 (which side it travels to), bow, at: step, ink}.
 *  Runs up to the last piece; the graphics chip goes on from there. */
export function lay({W,H,waves}){const f=createField(W,H,{wrap:true}),mid=waves.map(w=>[(w.from[0]+w.to[0])/2,(w.from[1]+w.to[1])/2]),s=[...waves].sort((a,b)=>a.at-b.at),side=(w,x,y)=>{const dx=w.to[0]-w.from[0],dy=w.to[1]-w.from[1],L=Math.hypot(dx,dy),p=x-w.from[0],q=y-w.from[1],t=(p*dx+q*dy)/L/L;return[t,(p*dy-q*dx)/L*-w.way-(w.bow??0)*4*t*(1-t)]};
 let now=0;for(const w of s){step(f,OPENING,w.at-now);now=w.at;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const[t,d]=side(w,x,y);if(t<0||t>1||Math.abs(d)>6)continue;const i=at(f,x,y);f.u[i]=d>0?1:0;f.v[i]=d>0?0:.5}}
 const ink=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let b=1e9;waves.forEach((w,i)=>{const[t,d]=side(w,x,y),g=t>=0&&t<=1?Math.abs(d):1e3,h=Math.min(g,Math.hypot(gap(x,mid[i][0],W),gap(y,mid[i][1],H)));if(h<b){b=h;ink[y*W+x]=w.ink}})}return{field:f,ink}}
/** One young swimmer on bare sand. It takes about 1,500 steps to reach its own size. */
export function swimmer({W,H,x,y,turn=0,ink=0}){const f=createField(W,H,{wrap:true});putSwimmer(f,x,y,turn);return{field:f,ink:new Uint8Array(W*H).fill(ink)}}
