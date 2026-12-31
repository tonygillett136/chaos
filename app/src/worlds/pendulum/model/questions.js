// The questions "look closer" can ask, as generators: they pause often, so a worker or the page can stop them or share the time.
// They yield nothing, or {point} for progress, and return the answer. All of them use run(), the same as the bob on the bed.
import{run,swing,MAX_TIME,rulesKey,defaultRules}from'./physics.js';
const EDGE=.5,A=Math.sqrt(6),B=Math.sqrt(2),C15=(A+B)/4,S15=(A-B)/4,C30=Math.sqrt(3)/2,q=[[1,0],[C15,S15],[C30,.5],[B/2,B/2],[.5,C30],[S15,C15]];
const DIR=[...q,...q.map(([x,y])=>[-y,x]),...q.map(([x,y])=>[-x,-y]),...q.map(([x,y])=>[y,-x])].map(([x,y])=>[x+0,y+0]);
const at=(s,d,r)=>({x:s.x+r*d[0],y:s.y+r*d[1],vx:s.vx??0,vy:s.vy??0});
/** Hunt outward in 24 directions, doubling from a millionth to 0.5, then close in to three figures.
 *  {found:true,to,size,dir,from,end}: letting go at `to` ends at `end`, not `from`. This is the smallest found, not the smallest there is.
 *  {found:false,within:.5,from}, and why:'moving' if the start itself never settles in the time allowed. */
export function*findEdge(start,rules){const from=run(start,rules).end;if(from==='moving')return{found:false,within:EDGE,from,why:'moving'};
 let best=null;const flips=(d,r)=>{const to=at(start,d,r),end=run(to,rules).end;return end!==from&&end!=='moving'?{to,end}:null};
 for(let r=1e-6,last=0;!best;){for(const d of DIR){if(best&&!flips(d,best.r)){yield;continue}
   let hit=flips(d,best?best.r:r);if(!hit){yield;continue}let hi=best?best.r:r,lo=last;
   while(hi-lo>hi*5e-4&&hi>1e-15){const m=(lo+hi)/2,h=flips(d,m);if(h){hi=m;hit=h}else lo=m;yield}
   if(!best||hi<best.r)best={r:hi,d,...hit}}
  if(r>=EDGE)break;last=r;r=r*2>EDGE?EDGE:r*2}
 if(!best)return{found:false,within:EDGE,from,why:'none'};
 const dx=best.to.x-start.x,dy=best.to.y-start.y;return{found:true,to:best.to,size:Math.sqrt(dx*dx+dy*dy),dir:best.d,from,end:best.end}}
// The laid sand: presses beyond this fall off it.
const BED=4.4;
/** The nearest place found that ends differently, however far: findEdge's hunt, then on outwards over the whole bed, then a sweep of it.
 *  {found:true,to,size,dir,from,end}, size being the true distance; every claim has been run. {found:false,from,why:'none'|'moving'} only if
 *  nothing met on the bed ends differently, or the start itself never settles. */
export function*pair(start,rules){const from=run(start,rules).end;if(from==='moving')return{found:false,from,why:'moving'};
 const v={vx:start.vx??0,vy:start.vy??0},home=Math.sqrt(start.x*start.x+start.y*start.y),rim=home>BED?home:BED;
 const flips=(d,r)=>{const to=at(start,d,r);if(r>.5&&to.x*to.x+to.y*to.y>rim*rim)return null;const end=run(to,rules).end;return end!==from&&end!=='moving'?{to,end}:null};
 let best=null;const close=function*(d,lo,hi,hit){while(hi-lo>hi*5e-4&&hi>1e-15){const m=(lo+hi)/2,h=flips(d,m);if(h){hi=m;hit=h}else lo=m;yield}if(!best||hi<best.r)best={r:hi,d,...hit}};
 for(let r=1e-6,last=0;!best&&last<home+rim;){for(const d of DIR){const hit=flips(d,best?best.r:r);if(hit)yield*close(d,last,best?best.r:r,hit);else yield}last=r;r=r<.25?r*2:r*1.25}
 if(!best){let near=Infinity,hit=null;for(let j=-20;j<=20;j++)for(let i=-20;i<=20;i++){const to={x:i*BED/20,y:j*BED/20,...v},x=to.x-start.x,y=to.y-start.y,r=Math.sqrt(x*x+y*y);if(to.x*to.x+to.y*to.y>BED*BED||!(r>0)||r>=near)continue;const end=run(to,rules).end;yield;if(end!==from&&end!=='moving'){near=r;hit={d:[x/r,y/r]}}}
  if(hit){const h=flips(hit.d,near)??flips(hit.d,near*(1-1e-15));if(h)yield*close(hit.d,0,near,h)}}
 if(!best)return{found:false,from,why:'none'};
 // the shortest way is seldom along one of 24 spokes: lean a little to either side while that is nearer
 for(let lean=.13;lean>.01;lean/=2)for(const k of[lean,-lean]){const[a,b]=best.d,x=a-k*b,y=b+k*a,l=Math.sqrt(x*x+y*y),d=[x/l,y/l],hit=flips(d,best.r*.98);yield;if(hit)yield*close(d,best.r*.5,best.r*.98,hit)}
 const dx=best.to.x-start.x,dy=best.to.y-start.y;return{found:true,to:best.to,size:Math.sqrt(dx*dx+dy*dy),dir:best.d,from,end:best.end}}

// ---------- a place worth falling towards
// Close to, most of the boundary is parallel bands, and with friction at 0.2 there are few of them: the finest structure is only so fine. A
// three-colour crossing is the same three wedges for ever. So a view is judged by how many boundaries a line across it meets, by how many endings
// it shows and how evenly, a little by whether the boundary bends, and by how little it repeats the view it was reached from.
const codeOf=e=>e==='none'?12:e==='moving'?13:e;
/** Boundaries met by a line across a view, on average over level and upright lines. Under RICH a view is a few plain shapes; five is where it still
 *  reads as a pattern, judged by eye on pictures at friction 0.2, 0.15, 0.13 and 0.12. */
export const RICH=5;
const LEAST=.055;                                            // the smallest share allowed, with a little to spare
const part=a=>{const c=new Array(14).fill(0);for(const v of a)c[v]+=1/a.length;return c},least=(s,kinds)=>s.slice(0,13).sort((x,y)=>y-x)[kinds-1];
/** What an n by n picture of endings holds: shares by code, cross (above), and bend, 0 for parallel lines and up to 1. */
export function look(a,G=Math.sqrt(a.length),i0=0,j0=0,n=G){const c=new Array(14).fill(0);let e=0,A=0,B=0,D=0;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const o=(j0+j)*G+i0+i,v=a[o];c[v]++;if(i&&a[o-1]!==v)e++;if(j&&a[o-G]!==v)e++;if(i<2||j<2||i>n-2||j>n-2)continue;
  let seen=0;for(let q=-2;q<2;q++)for(let p=-2;p<2;p++)seen|=1<<a[o+q*G+p];if(!(seen&(seen-1)))continue;
  for(let k=0;k<14;k++)if(seen>>k&1){let x=0,y=0;for(let q=-2;q<2;q++)for(let p=-2;p<2;p++)if(a[o+q*G+p]===k){x+=p<0?-1:1;y+=q<0?-1:1}A+=x*x;B+=x*y;D+=y*y}}
 const t=A+D;return{cross:e/n/2,bend:t?1-Math.sqrt((A-D)*(A-D)+4*B*B)/t:0,shares:c.map(v=>v/n/n)}}
/** How far one view is news after another: 0 the same, about 1 nothing to do with it. */
export function news(a,b){const p=part(a),q=part(b);let d=0,by=1;for(let i=0;i<a.length;i++)if(a[i]!==b[i])d++;for(let k=0;k<14;k++)by-=p[k]*q[k];return by>0?d/a.length/by:0}
const NEWS=.35,rich=(q,kinds)=>{const m=least(q.shares,kinds)/(LEAST*1.25);return(m<1?m*m:1)*q.cross*(1+(q.bend<.6?q.bend:.6))};
/** The worth of a view: kinds is how many endings it should show; before is the view it was reached from, if any. One that repeats it is worth nothing. */
export function worth(a,kinds,before){let k=1;if(before){k=(news(a,before)-NEWS)/.25;if(k>1)k=1;if(!(k>0))return 0}return k*rich(look(a),kinds)}
/** The endings in a square view, G by G, by run() and nothing else. */
export function*square(x,y,w,G,rules){const a=new Uint8Array(G*G);for(let i=0;i<a.length;i++){a[i]=codeOf(run({x:x+((i%G+.5)/G-.5)*w,y:y+((Math.floor(i/G)+.5)/G-.5)*w},rules).end);if(i%16===15)yield}return a}
// The same, sooner, for searching only: in a narrow view all swings keep company for a long time, so nine are followed and the rest are
// taken from between them (a quadratic each way) until four spare ones show that this would no longer do. Then each goes on alone.
const quick=(x,y,w,G,rules)=>w>.2?square(x,y,w,G,rules):together(x,y,w,G*G,i=>[2*(i%G+.5)/G-1,2*(Math.floor(i/G)+.5)/G-1],rules);
function*together(x,y,w,many,place,rules){
 const at=[-1,0,1],go=(u,v)=>swing({x:x+u*w/2,y:y+v*w/2},rules),nine=at.flatMap(v=>at.map(u=>go(u,v))),spare=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].map(([u,v])=>[u,v,go(u,v)]),N=Math.round(MAX_TIME/rules.step);
 const q=u=>[u*(u-1)/2,1-u*u,u*(u+1)/2],take=(S,u,v,o)=>{const a=q(u),b=q(v);for(let k=0;k<4;k++){let t=0;for(let j=0;j<3;j++)for(let i=0;i<3;i++)t+=a[i]*b[j]*S[3*j+i][k];o[k]=t}return o};
 let S=nine.map(p=>p.s.slice()),n=0;const o=[0,0,0,0];for(;n<N-10;){for(const p of nine)for(let i=0;i<10;i++)p.drift();for(const p of spare)for(let i=0;i<10;i++)p[2].drift();
  const T=nine.map(p=>p.s.slice());let wide=0,off=0;for(const p of T){const d=Math.abs(p[0]-T[4][0])+Math.abs(p[1]-T[4][1]);if(d>wide)wide=d}for(const[u,v,p]of spare){take(T,u,v,o);const d=Math.abs(p.s[0]-o[0])+Math.abs(p.s[1]-o[1]);if(d>off)off=d}if(off>.004*wide)break;S=T;n+=10;if(n%50===0)yield}
 const a=new Uint8Array(many);for(let i=0;i<many;i++){take(S,...place(i),o);const p=swing({x:o[0],y:o[1],vx:o[2],vy:o[3]},rules);p.n=n;let e=null;while(p.n<N&&(e=p.go())===null);a[i]=codeOf(e??'moving');if(i%32===31)yield}return a}
const LINES=4,ALONG=120;
/** The endings along four level and four upright lines across a view: quicker than a square, and finer along the lines. */
const along=i=>{const l=Math.floor(i/ALONG),u=2*(i%ALONG+.5)/ALONG-1,v=2*(l%LINES+.5)/LINES-1;return l<LINES?[u,v]:[v,u]};
function*lines(x,y,w,rules){const a=new Uint8Array(2*LINES*ALONG);for(let i=0;i<a.length;i++){const[u,v]=along(i);a[i]=codeOf(run({x:x+u*w/2,y:y+v*w/2},rules).end);if(i%16===15)yield}return a}
const met=a=>{let n=0;for(let i=1;i<a.length;i++)if(i%ALONG&&a[i]!==a[i-1])n++;return n/(2*LINES)};
/** The best centres found for the first layout, by hundreds of searches and then by eye. At friction 0.2 no place found is rich below .01. At SLICK's
 *  friction it stays rich to .0001, in bands that read as bands. {x,y,to,g}; dive checks them again before giving them. */
export const DEEP={x:3.3607929056745696,y:-2.502668890041925,to:.01,g:.2},SLICK={x:-1.2580019391461361,y:2.04388298398664,to:1e-4,g:.13};
// The same for the shown layouts, by rulesKey, from twenty searches each. If a layout changes its key goes stale, harmlessly: dive then searches.
const KNOWN={[rulesKey(defaultRules())]:DEEP,[rulesKey({...defaultRules(),g:SLICK.g})]:SLICK,'23d57eb828713c15':{x:2.1890169564029582,y:-2.9736130216063548},'5e262ef8814de07c':{x:.000022890154157653296,y:-3.358883882973043},'1f6b27c065c06a76':{x:-2.656751173316605,y:-1.9737266366639223},
 'e1a1fa080ab92715':{x:-.4507068982377013,y:-3.585665969738208},'ea0e1e32837b4ecf':{x:.09682305774554674,y:-1.6545134759684355},'bfbb4bdd8b31cde9':{x:-1.6060133374242984,y:2.5207504581133}};
/** Somewhere to fall towards: a centre whose view stays rich, in all the endings there are up to three, for as many tenfold steps as can be found.
 *  {found:true,x,y,to,kinds,steps:[{w,cross,shares:{ending:share}}]}. to is the narrowest width still showing RICH boundaries to a line, .1 or narrower,
 *  and may be well short of what was asked; the steps go on to what was asked, and those below to carry plain:true.
 *  {found:false,why}: 'one' ending only, 'moving' (too little settles), or 'plain' (no place found that is still rich ten times closer than one unit).
 *  near: {x,y} looks within about one unit of there first, and everywhere only if that finds nothing, so x,y may be far from it.
 *  effort: 1 takes about a second; more looks wider, and afresh. onPoint is told {share} now and then: how much of the search is done. Every step reported is by run(). */
export function*dive(rules,{near=null,from=10,to=1e-4,effort=1}={}){const o={from,to,effort},a=yield*seek(rules,{near,...o});return near&&a.why==='plain'?yield*seek(rules,{near:null,...o}):a}
const G=22,F=Math.sqrt(10),GRID=36;
function*seek(rules,{near,from,to,effort}){const give=function*(c,k,kinds){return{found:true,x:c.x,y:c.y,to:k.to,kinds,steps:yield*rest(c,k,rules,from,to)}},known=effort>1?null:KNOWN[rulesKey(rules)];
 if(known&&(!near||(known.x-near.x)*(known.x-near.x)+(known.y-near.y)*(known.y-near.y)<=1)){const kinds=Math.min(3,rules.magnets.filter(m=>m.q>0).length),k=yield*holds(known,kinds,rules,from,to);if(k)return yield*give(known,k,kinds)}
 // slow swings cost more, so fewer places are followed down
 let long=0;for(let i=0;i<64;i++){long+=run({x:(i%8-3.5)*.9,y:(Math.floor(i/8)-3.5)*.9},rules).steps/64;if(i%16===15)yield}const many=Math.max(1,Math.round(3*effort*Math.min(1,500/long))),each=many>1?2:3;
 const whole=yield*square(0,0,2*BED,GRID,rules),q=look(whole).shares,kinds=Math.min(3,q.slice(0,13).filter(v=>v>.02).length);
 if(q[13]>.3)return{found:false,why:'moving'};if(kinds<2)return{found:false,why:'one'};
 // first views, one unit wide, where the whole bed is busiest
 const first=[],ends0=[];for(let j=2;j<GRID-2;j++)for(let i=2;i<GRID-2;i++){const x=((i+.5)/GRID-.5)*2*BED,y=((j+.5)/GRID-.5)*2*BED;if(x*x+y*y>16)continue;const p=look(whole,GRID,i-2,j-2,5);let v=p.cross*(.3+least(p.shares,kinds));if(near){const d=(x-near.x)*(x-near.x)+(y-near.y)*(y-near.y);if(d>1)continue;v/=1+3*d}first.push({x,y,v})}
 first.sort((a,b)=>b.v-a.v);const apart=(c,d,n)=>{const o=[];for(const p of c){if(o.length>=n)break;if(o.every(k=>(k.x-p.x)*(k.x-p.x)+(k.y-p.y)*(k.y-p.y)>d*d))o.push(p)}return o};
 for(const p of apart(first,near?.3:.8,2*many)){const a=yield*quick(p.x,p.y,1,G,rules),v=worth(a,kinds);ends0.push({x:p.x,y:p.y,a,v,low:v})}
 // then down, root ten at a time, following the best few. All of them are kept: which is best to fall to is settled at the end.
 const rank=(a,b)=>b.v-a.v,levels=Math.max(1,Math.round(2*Math.log10(1/to)));let w=1,ends=ends0.sort(rank).slice(0,many);const all=[];
 for(let l=1;l<=levels&&ends.length;l++){const next=[],n=Math.round(G/F);w/=F;for(const p of ends){const c=[];for(let j=0;j<=G-n;j++)for(let i=0;i<=G-n;i++){const q=look(p.a,G,i,j,n);if(q.cross>0)c.push({x:p.x+((i+n/2)/G-.5)*w*F,y:p.y+((j+n/2)/G-.5)*w*F,v:rich(q,kinds)})}
   for(const k of apart(c.sort(rank),.35*w,each)){const a=yield*quick(k.x,k.y,w,G,rules),v=worth(a,kinds,p.a);if(v>0)next.push({x:k.x,y:k.y,a,v:v+.6*p.v,low:v,w})}}
  yield{point:{share:.2+.6*l/levels}};ends=next.sort(rank).slice(0,many);if(!ends.length||ends[0].low<RICH*.6)break;all.push(...ends)}
 // every view above was centred a little to one side of where the fall will end, so the deepest are judged again from the end: the narrow views
 // the quick way first, then the best of those by run() alone
 const good=[];let tries=0;for(const p of all.reverse()){if(tries++>=many+2||good.some(b=>b.k.to<to*1.5))break;const k=yield*holds(p,kinds,rules,.1,to,true);if(k)good.push({p,k})}yield{point:{share:.9}};
 good.sort((a,b)=>Math.round(Math.log10(a.k.to/b.k.to))||b.k.low-a.k.low);for(const b of good.slice(0,3)){const k=yield*holds(b.p,kinds,rules,from,to);if(k)return yield*give(b.p,k,kinds)}return{found:false,why:'plain'}}
// One tenfold step after another at one centre, by run() alone, while they stay rich, even and new. null if that is not as far as .1.
const told=(a,w,rules)=>{const s=part(a),o={w,cross:met(a),shares:{}};for(const m of rules.magnets)if(s[codeOf(m.id)]>0)o.shares[m.id]=s[codeOf(m.id)];if(s[12]>0)o.shares.none=s[12];if(s[13]>0)o.shares.moving=s[13];return o};
function*holds(c,kinds,rules,from,to,soon=false){const steps=[];let before=null,low=Infinity;
 for(let t=1,w=from;w>to*.99;t*=10,w=from/t){const a=soon?yield*together(c.x,c.y,w,2*LINES*ALONG,along,rules):yield*lines(c.x,c.y,w,rules),o=told(a,w,rules);if(o.cross<RICH||least(part(a),kinds)<.05||(before&&news(a,before)<NEWS))break;before=a;if(o.cross<low)low=o.cross;steps.push(o)}
 const last=steps.at(-1);return last&&last.w<=.101?{to:last.w,low,steps}:null}
function*rest(c,k,rules,from,to){const steps=k.steps.slice();for(let t=Math.pow(10,steps.length),w=from/t;w>to*.99;t*=10,w=from/t)steps.push({...told(yield*lines(c.x,c.y,w,rules),w,rules),plain:true});return steps}
/** n starts spread evenly inside a circle round one start, and where each ends. */
export function*ring(start,size,n,rules){const c=-.7373688780783197,s=.6754902942615238;let u=1,v=0;const points=[],counts={}; // turned by the golden angle each time
 for(let i=0;i<n;i++){const r=size*Math.sqrt((i+.5)/n),to=at(start,[u,v],r),e=run(to,rules);points.push({...to,end:e.end,t:e.t});counts[e.end]=(counts[e.end]??0)+1;const w=u*c-v*s;v=u*s+v*c;u=w;yield{point:points[i]}}
 return{counts,points,size}}
/** How far apart two starts are as they swing, until both are decided: {t,d,parted,apart,ends:[a,b],alike,rejoined}.
 *  apart: the distance that counts as parted, 0.5 or half the way between the two nearest hills with different endings, if that is less.
 *  parted: when they were first that far apart, or null. Two different endings are always a parting, at the latest when the second is decided.
 *  alike: true or false, or null if either was still moving. rejoined: when they last came back within that distance and stayed, or null. */
export function*separation(a,b,rules){const p=swing(a,rules),q=swing(b,rules),N=Math.round(MAX_TIME/rules.step),t=[],d=[],W=p.S.wells;let ea=null,eb=null,parted=null,back=null,apart=.5;
 for(const u of W)for(const v of W)if(u.end!==v.end){const x=u.x-v.x,y=u.y-v.y,g=Math.sqrt(x*x+y*y)/2;if(g<apart)apart=g}
 const gap=n=>{const x=p.s[0]-q.s[0],y=p.s[1]-q.s[1],g=Math.sqrt(x*x+y*y),T=n*rules.step;if(g>=apart){parted??=T;back=null}else if(parted!==null)back??=T;return g};let n=0;
 for(;;n++){t.push(n*rules.step);d.push(gap(n));
  if(n>=N){ea??=p.last()??'moving';eb??=q.last()??'moving'}if(ea===null){ea=p.go()}else p.drift();if(eb===null){eb=q.go()}else q.drift();
  if(ea!==null&&eb!==null)break;if(n%200===199)yield}
 const alike=ea==='moving'||eb==='moving'?null:ea===eb;if(alike===false)parted??=n*rules.step;
 if(alike&&parted!==null)for(let i=1;i<=N&&!(p.still()&&q.still());i++){p.drift();q.drift();gap(n+i);if(i%200===0)yield} // both caught, but perhaps still rocking: see whether they come to lie together
 return{t,d,parted,apart,ends:[ea,eb],alike,rejoined:alike?back:null}}
/** Seeded numbers from 0 up to 1. Whole-number arithmetic only. */
export const seeded=seed=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}};
/** Share of random starts in view whose ending changes under a nudge of each size. Each point carries counts and a 95% range (Wilson),
 *  and `enough` once 100 have changed. Of its `tries`, `skipped` were dropped because one of the two was still moving at the limit; n settled.
 *  steps: from each size to the next, `times` fewer changes for ten times finer aim, or null without enough. average, least and most of them,
 *  and slope (tens of share per ten of size, average = 10^slope), only when every point has enough. */
export function*precision(view,rules,{seed=1,sizes=[1e-1,1e-2,1e-3,1e-4,1e-5],want=100,most=400000}={}){const R=seeded(seed),W=view?.w??64/9,H=W*9/16,X=view?.w!=null?view.x:0,Y=view?.w!=null?view.y:0,points=[];
 for(const size of sizes){let n=0,flips=0,skipped=0;const tell=()=>{const p=n?flips/n:0,z=1.959964,k=n?z*z/n:0,m=(p+k/2)/(1+k),e=n?z/(1+k)*Math.sqrt(p*(1-p)/n+k/n/4):1;return{size,tries:n+skipped,n,flips,skipped,share:p,lo:n&&m-e>0?m-e:0,hi:n&&m+e<1?m+e:1,enough:flips>=want}};
  while((flips<want||n<2000)&&n+skipped<most){const s={x:X+(R()-.5)*W,y:Y+(R()-.5)*H};let a,b,l;do{a=2*R()-1;b=2*R()-1;l=a*a+b*b}while(l>1||l<.01);l=Math.sqrt(l);const e=run(s,rules).end,f=run(at(s,[a/l,b/l],size),rules).end;
   if(e==='moving'||f==='moving')skipped++;else{n++;if(e!==f)flips++}if((n+skipped)%500===0)yield{point:tell()};else yield}
  const p=tell();points.push({...p,last:true});yield{point:points.at(-1)}}
 let slope=null;if(points.length>1&&points.every(p=>p.enough)){let a=0,b=0,c=0,d=0;for(const p of points){const x=Math.log10(p.size),y=Math.log10(p.share);a+=x;b+=y;c+=x*x;d+=x*y}const m=points.length;slope=(m*d-a*b)/(m*c-a*a)}
 const steps=points.slice(1).map((q,i)=>{const p=points[i];return{from:p.size,to:q.size,times:p.enough&&q.enough?Math.pow(p.share/q.share,1/Math.log10(p.size/q.size)):null}}),all=slope===null?null:steps.map(s=>s.times);
 return{points,slope,steps,average:all&&Math.pow(10,slope),least:all&&Math.min(...all),most:all&&Math.max(...all),seed}}
/** Drive a question in short slices, letting everything else have a turn in between. */
export async function drive(gen,{stopped,onPoint=()=>{},slice=8}={}){for(;;){const t=performance.now();while(performance.now()-t<slice){const r=gen.next();if(r.done)return r.value;if(r.value?.point)onPoint(r.value.point)}
 await new Promise(f=>setTimeout(f,0));if(stopped())return{cancelled:true}}}
