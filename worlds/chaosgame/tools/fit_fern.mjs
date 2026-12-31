// Our own fern. A frond is drawn leaf by leaf from a few measurements of our choosing (no iterated maps, no numbers of Barnsley's), and four maps are then
// fitted to the drawing from a random start. That four maps can do it is Barnsley's discovery (collage theorem, 1985 to 1988); these numbers are ours.
// node tools/fit_fern.mjs [starts] [seed]   about 5 s a start; the same numbers every time; prints the maps and writes evidence/fit_fern.png
import{gates,deal,layDealt}from'../model/address.js';import{rule,tie,evenWeights,box,seat}from'../model/rules.js';import{fromAngles}from'../model/affine.js';import{sheet}from'./draw.mjs';
const starts=+(process.argv[2]??12),seed=+(process.argv[3]??5);let q=seed*7919+1;const R=()=>(q=q*48271%2147483647)/2147483647,N=()=>Math.sqrt(-2*Math.log(R()))*Math.cos(2*Math.PI*R());
// ---------- the drawing: height 10, leaves set alternately with clear bed between them, each with separate leaflets
const W=120,H=170,V=[-4.6,-.4,4.4,12.35],S=W/(V[2]-V[0]);
export const drawing=[];
{const RATIO=.862,spine=h=>[-1.15*(h/10)**2.2,h],dir=h=>Math.atan2(1,-1.15*2.2*(h/10)**1.2/10),line=(p,a,L,bend,f)=>{let x=p[0],y=p[1];const n=Math.ceil(L/.03);for(let i=0;i<n;i++){const t=i/n,b=a+bend*t;f?.(x,y,b,t);drawing.push(x,y);x+=Math.cos(b)*L/n;y+=Math.sin(b)*L/n}};
 for(let k=0;k<400;k++)drawing.push(...spine(k/40));
 for(let k=0;k<44;k++){const s=k%2?1:-1,h=10*(1-Math.pow(RATIO,k*.5+.85)),L=3.35*Math.pow(1-h/10,.92)*(k<2?.92:1),gap=L*.062;if(L<.15)continue;let next=gap*.8,went=0; // one leaf: a midrib turning up to the tip; leaflets every `gap`, each a thin blade
  line(spine(h),dir(h)-s*1.12,L,s*.5,(x,y,b,t)=>{went+=.03;if(went<next)return;next+=gap*Math.max(.35,1-t);const half=L*.2*Math.pow(1-t,.8);for(const q of[-1,1])for(const o of[-.25,0,.25])line([x+Math.cos(b)*o*gap,y+Math.sin(b)*o*gap],b+q*1.05,half*(1-Math.abs(o)),-q*.35)})}}
const grid=xy=>{const c=new Float32Array(W*H);for(let i=0;i<xy.length;i+=2){const x=Math.floor((xy[i]-V[0])*S),y=Math.floor((xy[i+1]-V[1])*S);if(x>=0&&y>=0&&x<W&&y<H)c[y*W+x]++}return c};
const blur=(a,r)=>{const t=new Float32Array(W*H),o=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let k=-r;k<=r;k++)if(x+k>=0&&x+k<W)s+=a[y*W+x+k];t[y*W+x]=s/(2*r+1)}for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let k=-r;k<=r;k++)if(y+k>=0&&y+k<H)s+=t[(y+k)*W+x];o[y*W+x]=s/(2*r+1)}return o};
const ink=(c,m)=>c.map(v=>v>m?1:v/m),layers=c=>[c,blur(c,1),blur(c,3),blur(blur(c,5),5)],goal=layers(ink(grid(drawing),1)),MIX=[1,3,4,8];
// ---------- the four maps by their joints: 15 numbers. Leaves are joined to the stalk, so nothing ever comes apart.
const make=p=>{const[tx,ty,s,th,lop,h3,x3,y3,a3,b3,h4,x4,y4,a4,b4]=p,L=(h,xs,ys,xr,yr)=>{const m=fromAngles({xs,ys,xr,yr,e:tx*h,f:ty*h});return[m.a,m.b,m.c,m.d,m.e,m.f]};return tie(rule([[0,0,0,.1,0,0,.02],[...L(1,s*(1+lop),s,th,th),.74],[...L(h3,x3,y3,a3,b3),.12],[...L(h4,x4,y4,a4,b4),.12]],{map:0,to:1}),1e-3)};
const D=deal(gates([.02,.74,.12,.12].map(w=>({w}))),14000,{turns:30,seed:3});
const loss=p=>{let r;if(!(p[2]>.6&&p[2]*(1+Math.abs(p[4]))<.93&&p[5]>.05&&p[5]<=1&&p[10]>.05&&p[10]<=1&&Math.max(...[6,7,11,12].map(i=>Math.abs(p[i])))<.6))return 1e9;try{r=make(p)}catch{return 1e9}const st=seat(r);if(!st)return 1e9;const L=layers(ink(grid(layDealt(r.maps,D,st)),1.5));let e=0;L.forEach((a,k)=>{let s=0;const g=goal[k];for(let i=0;i<a.length;i++)s+=(a[i]-g[i])**2;e+=MIX[k]*s/a.length});return e};
// ---------- evolution strategy with a learned shape (after Hansen's CMA-ES, simplified: diagonal), several random starts, the best goes on
const n=15,mid=[0,1.2,.8,0,0,.7,.3,.3,60,60,.5,.3,.3,-60,-60],wide=[.5,.6,.08,10,.05,.2,.1,.1,40,40,.2,.1,.1,40,40];
const run=(x,sig,rounds)=>{let c=[...x],s=wide.map(v=>v*sig),best=loss(c),bx=[...c];for(let g=0;g<rounds;g++){const P=Array.from({length:18},()=>{const y=c.map((v,i)=>v+s[i]*N());return[loss(y),y]}).sort((a,b)=>a[0]-b[0]).slice(0,5);if(P[0][0]<best){best=P[0][0];bx=[...P[0][1]]}const m=c.map((_,i)=>P.reduce((a,p)=>a+p[1][i],0)/5);s=s.map((v,i)=>.82*v+.18*Math.sqrt(P.reduce((a,p)=>a+(p[1][i]-c[i])**2,0)/5)*1.08);c=m}return[best,bx]};
// The start of the fern we use, FERN in model/presets.js: the best of 12 random starts in a run that was stopped by the clock (30 Dec 2026), so that run cannot be repeated to the digit. From here on it can: 'polish 5' gives FERN exactly.
const FOUND=[-.0973,1.391,.8623,.3203,.0266,.6633,.2608,.2684,23.5144,42.9958,.9352,-.2498,.315,-23.5324,-37.3641];
const tries=[];if(process.argv[2]==='polish')tries.push([loss(FOUND),FOUND]);while(tries.length<starts){const x=mid.map((v,i)=>v+wide[i]*N()*.9);if(R()<.5)x[11]*=-1;else x[6]*=-1;const l=loss(x);if(l<1e8)tries.push(run(x,.45,60))}
tries.sort((a,b)=>a[0]-b[0]);let best=tries[0];const top=[0,1,2].map(i=>tries[i]??tries[0]);if(tries.length===1)console.log('from',best[0]);for(let k=0;k<8;k++){const f=k<3?top[k]:best,z=run(f[1],k<3&&tries.length>1?.18:.05/(1+k%4),110);if(z[0]<best[0])best=z}
console.log('starts',tries.length,'losses',tries.slice(0,6).map(t=>t[0].toFixed(3)).join(' '),'best',best[0].toFixed(4),'an empty bed',(goal.reduce((e,g,k)=>e+MIX[k]*g.reduce((a,v)=>a+v*v,0)/g.length,0)).toFixed(3));
console.log(best[1].map(v=>+v.toFixed(4)).join(','));const r=evenWeights(make(best[1]));for(const m of r.maps)console.log(['a','b','c','d','e','f','w'].map(k=>+m[k].toFixed(5)).join(', '));console.log('box',box(r).join(' '));
const xy=Float64Array.from(drawing);console.log('drawing',xy.length,xy.slice(0,4),xy.slice(5000,5004));sheet(new URL(`../evidence/fit_fern_${seed}.png`,import.meta.url).pathname,[[{rule:r,xy,view:V},{rule:r,view:V,n:90000}]],420,560);
