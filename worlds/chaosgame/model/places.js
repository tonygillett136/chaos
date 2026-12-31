// Where to begin, what to throw, where to fall. Each constant was found by the search beside it and looked at.
import{after,IDENTITY,still,det}from'./affine.js';import{word,gates,place,letter}from'./address.js';import{box,seat,cover}from'./rules.js';import{pieces,deal}from'./zoom.js';import{twins,handful}from'./almost.js';
/** An endless fall: the rest point of a whole word of maps. Every time the view has shrunk by `by` it has the same plant before it, turned by `turn` degrees. alike: 1 if the return is a true copy,
 *  less if each return is more squeezed than the last (the word shrinks one way faster than the other); only alike > .97 is offered as endless. */
export function fall(rule,w){const m=w.reduce((a,i)=>after(a,rule.maps[i]),IDENTITY),at=still(m),D=det(m),t=(m.a+m.d)/2,q=t*t-D;if(!at||!(Math.abs(D)>1e-12))return null;const by=Math.sqrt(Math.abs(D)),alike=q<0?1:Math.min(Math.abs(Math.abs(t)-Math.sqrt(q)),Math.abs(t)+Math.sqrt(q))/(Math.abs(t)+Math.sqrt(q));return{x:at[0],y:at[1],by,turn:q<0?Math.atan2(Math.sqrt(-q),t)*180/Math.PI:D<0?0:t<0?180:0,alike,word:w}}
/** How good a view is to look at: how much of it holds sand, how evenly, neither bare nor choked. 0 to 1. */
export function worth(rule,v,n=6000){const P=pieces(rule,v,{most:200});if(!P||!P.pieces.length)return 0;const g=deal(rule,v,P,n);if(g.hit<.05)return 0;const c=cover(g.xy,[-.5,-v.h/v.w/2,.5,v.h/v.w/2],40);return c.even*Math.max(0,1-Math.abs(c.fill-.42)/.42)}
/** Words of up to `long` letters worth falling into for ever, best first. */
export function falls(rule,{long=5,keep=8,aspect=.6}={}){const n=rule.maps.length,out=[],b=box(rule),W=b[2]-b[0];const go=w=>{if(w.length){const f=fall(rule,w);if(f&&f.alike>.97&&f.by<.9){let s=1;for(const k of[.5,.2,.08])s=Math.min(s,worth(rule,{x:f.x,y:f.y,w:W*k,h:W*k*aspect},2500));out.push({...f,score:s})}}if(w.length<long)for(let i=0;i<n;i++)if(rule.maps[i].w>0&&!(rule.stem&&rule.stem.map===i))go([...w,i])};go([]);return out.sort((a,b)=>b.score-a.score).filter((f,i,a)=>a.findIndex(g=>Math.hypot(g.x-f.x,g.y-f.y)<1e-6)===i).slice(0,keep)}
/** A grain for the twins: both stay in sight, hop often enough to follow, and the gap can be seen closing for several turns. */
export function pairs(rule,start,nudge,{n=4000,seed=1}={}){const main=rule.stem?.to??0,out=[];for(let g=0;g<n;g++){const t=twins(rule,start,nudge,{grain:g,seed,turns:40}),k=t.gap.findIndex(x=>x<.1);let leaves=0;for(let i=0;i<k;i++)if(t.letters[i]!==main)leaves++;out.push({grain:g,met:k,leaves})}return out.filter(p=>p.leaves>=1&&p.leaves<=3).sort((a,b)=>b.met-a.met)}
/** The share of a handful that lies within `near` of its place in the plant, after each turn. */
export function landing(rule,p,r,{n=2000,near=.05,turns=40}={}){const end=handful(rule,p,r,200,n,{turns:200}),out=[];for(let s=0;s<=turns;s++){const xy=handful(rule,p,r,s,n);let c=0;for(let i=0;i<n;i++)if(Math.hypot(xy[2*i]-end[2*i],xy[2*i+1]-end[2*i+1])<near)c++;out.push(c/n)}return out}

// ---------- the constants, for FERN, seed 1. tests/places.mjs finds them again.
/** Two single grains let go side by side, given the same choices. They hop together, and are one after `met` turns. */
export const PAIR={start:[5,9],nudge:{size:1.5,turn:0},grain:199,met:22};
/** The handful: a disc on the wrong side of the bed, clear of the fern and of every wind. */
export const HANDFUL={at:[6.5,8.5],r:1};
/** Endless falls in the fern: a word, and what each round does. */
export const FALLS=[{word:[3,3,2],by:.0191,turn:29},{word:[2,1,1,1,1],by:.150,turn:30}];
