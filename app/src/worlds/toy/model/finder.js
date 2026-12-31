// Where to begin and where to cut. Slow; run once by tests/find.mjs, and the answers are kept in places.js.
import{OPENING,createField,cloneField,step,scatter,cut,tips,firing}from'./excitable.js';
import{dice}from'./dice.js';import{gap}from'./measure.js';
/** How good an opening a seed gives: few spirals, far apart, away from the edge of the picture, none of them lost later. null if not. */
export function tryOpening(seed,block,[W,H],{wrap=true,want=[2,3,4],rule=OPENING}={}){const f=scatter(createField(W,H,{wrap}),dice(seed),block);step(f,rule,600);const t=tips(f,rule);if(!want.includes(t.length))return null;
 let near=Infinity,edge=Infinity;t.forEach((p,i)=>{edge=Math.min(edge,p.x,W-p.x,p.y,H-p.y);t.slice(i+1).forEach(q=>{near=Math.min(near,Math.hypot(gap(p.x,q.x,W,wrap),gap(p.y,q.y,H,wrap)))})});return{seed,block,n:t.length,near,edge,score:Math.min(near,60)+Math.min(edge,30)*1.5,tips:t.map(p=>[Math.round(p.x),Math.round(p.y),p.turn])}}
export function findOpenings(size,{seeds=[1,200],blocks=[45],...o}={}){const out=[];for(const b of blocks)for(let s=seeds[0];s<=seeds[1];s++){const r=tryOpening(s,b,size,o);if(r)out.push(r)}return out.sort((a,b)=>b.score-a.score)}
/** Try lines of one length and width at random on a settled field: how many spirals each leaves `after` steps later. */
export function tryCuts(f,n,{length,width,after=1500,seed=1,rule=OPENING,margin=20,ink}={}){const r=dice(seed),o=[],base=tips(step(cloneField(f),rule,after),rule).length;for(let k=0;k<n;k++){const a=r()*Math.PI,x=margin+r()*(f.W-2*margin),y=margin+r()*(f.H-2*margin),c=Math.cos(a)*length/2,s=Math.sin(a)*length/2,g=cloneField(f),p=[x-c,y-s,x+c,y+s];cut(g,...p,width,ink);step(g,rule,after);o.push({p,tips:tips(g,rule).length,share:firing(g)})}return{base,cuts:o}}
/** The line that cuts a swimmer from nose to tail: it runs from the middle of what is firing towards the middle of its tired wake. p is one of pieces(f). */
export function splitLine(f,p,half=22){let X=0,Y=0,n=0;for(let j=-16;j<=16;j++)for(let i=-16;i<=16;i++){const x=((Math.round(p.x)+i)%f.W+f.W)%f.W,y=((Math.round(p.y)+j)%f.H+f.H)%f.H,k=(y+1)*f.P+x+1,v=f.u[k]>.5?0:f.v[k];X+=v*i;Y+=v*j;n+=v}
 const l=Math.sqrt(X*X+Y*Y)||1,dx=X/l*half,dy=Y/l*half,q=v=>Math.round(v*10)/10;return[[q(p.x-dx),q(p.y-dy)],[q(p.x+dx),q(p.y+dy)]]}
