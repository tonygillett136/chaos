// Almost the same: one thing changed, both runs kept, and what differs, measured.
import{replay,advance,cloneBed,act}from'./bed.js';import{differ,pieces}from'./measure.js';import{tips}from'./excitable.js';import{isField}from'./rules.js';import{dice}from'./dice.js';
/** Both runs of a state whose log has an event marked `almost`: b had it, a (the untouched twin) did not. */
export const twins=s=>({a:replay(s,{twin:true}),b:replay(s)});
export const compare=(a,b,from=null)=>{if((a.f===null)!==(b.f===null))throw new TypeError('the twins are under different kinds of rule');return differ(a.f??a.g,b.f??b.g,from)};
/** Run both on, and say how the difference goes: [{t, cells, share, reach}], reach counted from `from`. */
export function follow(a,b,steps,every,from=null){const o=[{t:0,...compare(a,b,from)}];for(let t=0;t<steps;){const n=Math.min(every,steps-t);advance(a,n);advance(b,n);t+=n;o.push({t,...compare(a,b,from)})}return o}
/** One number for the strip: what the two runs hold. Spirals and swimmers for ripples, live cells for the rest. */
export const holds=b=>b.f?{spirals:tips(b.f,b.rule??undefined).length,pieces:pieces(b.f).length}:{live:b.g.c.reduce((n,v,i)=>{const x=i%b.g.P,y=i/b.g.P|0;return n+(v&&x>0&&y>0&&x<=b.W&&y<=b.H?1:0)},0)};
/** Look for a cell that matters: changed by itself, it still tells `steps` later. Most do not. {found, tried, x, y, cells, reach}. */
export function findCell(bed,{steps=150,tries=60,seed=1,least=1}={}){const r=dice(seed),a=advance(cloneBed(bed),steps);for(let k=1;k<=tries;k++){const x=r()*bed.W|0,y=r()*bed.H|0,b=cloneBed(bed);act(b,{do:'flip',x,y});advance(b,steps);const d=compare(a,b,{x,y});if(d.cells>=least)return{found:true,tried:k,x,y,...d}}return{found:false,tried:tries}}
/** The edge of a cut: the widest that closes and the narrowest that tells, to within `grain` cells. Telling means a different number of spirals or swimmers. For ripples only. */
export function findWidth(bed,pts,{steps=1000,from=1,to=8,grain=.1}={}){if(!bed.f)throw new TypeError('only ripples have a width that closes');
 const count=w=>{const b=cloneBed(bed);if(w)act(b,{do:'cut',pts,w});advance(b,steps);const h=holds(b);return b.rule.g>0?h.pieces:h.spirals},plain=count(0);if(count(from)!==plain||count(to)===plain)return{found:false,plain};let lo=from,hi=to;while(hi-lo>grain){const m=(lo+hi)/2;if(count(m)===plain)lo=m;else hi=m}return{found:true,plain,closes:lo,tells:hi,then:count(hi)}}
