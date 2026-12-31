// The two doors: one exact, one measured.
import{kit,f}from'./kit.mjs';import{MOUNTAIN,mapsOf,outline,outlineDimension,throwOne,agreement,downhill}from'../model/doors.js';import{dice,line}from'../model/num.js';import*as physics from'../../../app/src/worlds/pendulum/model/physics.js';
const{check,end}=kit(11);
const M=mapsOf(MOUNTAIN),P=outline(MOUNTAIN,6),X=MOUNTAIN.x,Y=MOUNTAIN.y;
check('4 maps, depth 6: 4097 points, left to right',P.length===4097&&P.every((p,i)=>!i||p[0]>P[i-1][0]));check('passes through the chosen points exactly',X.every((x,i)=>{const p=P[i*1024];return p[0]===x&&p[1]===Y[i]}));
{const at=new Map(outline(MOUNTAIN,7).map(p=>[p[0],p[1]]));let ok=0,c=0;for(const p of P)for(let i=0;i<4;i++){const[x,y]=throwOne(M,i,p);c++;if(at.get(x)===y)ok++}check('every map throws the outline onto itself, exactly (all numbers are short in binary)',ok===c&&c===16388,`${ok} of ${c}`)
 const r=dice(5);let p=[0,0],far=0;ok=0;c=0;for(let k=0;k<200000;k++){if(k%7===0)p=[0,0];p=throwOne(M,Math.floor(r()*4),p);c++;if(at.get(p[0])===p[1])ok++}check('200,000 throws of the chaos game all land exactly on the outline',ok===c,`${ok} of ${c}`);
 p=[.37,5];for(let k=0;k<200000;k++){p=throwOne(M,Math.floor(r()*4),p);if(k>60){const i=Math.min(4096,Math.max(1,Math.ceil(p[0]*4096))),a=P[i-1][1],b=P[i][1];far=Math.max(far,Math.min(a,b)-p[1],p[1]-Math.max(a,b))}}check('from anywhere else it is on it too, after 60 throws',far<.06,far);
 const bad=mapsOf({...MOUNTAIN,d:[.5,-.375,.5,.5]});check('planted: one map altered, and points leave the outline',P.some(q=>{const[x,y]=throwOne(bad,3,q);return at.get(x)!==y}))}
{const Q=outline(MOUNTAIN,10),N=Q.length-1,xs=[],ys=[];for(let k=2;k<=8;k++){const b=4**k,w=N/b;let c=0;for(let i=0;i<b;i++){let lo=9,hi=-9;for(let j=i*w;j<=(i+1)*w;j+=w/16){lo=Math.min(lo,Q[j][1]);hi=Math.max(hi,Q[j][1])}c+=(hi-lo)*b}xs.push(k*Math.log(4));ys.push(Math.log(c))}const D=line(xs.slice(-3),ys.slice(-3)).slope,want=outlineDimension(MOUNTAIN);check('its dimension is 1 + log(sum |d|)/log 4',Math.abs(D-want)<.03,`${f(D)} against ${f(want)}`)}
// the pendulum and the water
const r=dice(11),starts=[];while(starts.length<1500){const x=6*r()-3,y=6*r()-3;if(x*x+y*y<9)starts.push([x,y])}
const got={};for(const g of[.2,1,3,10]){const q=agreement(physics,{...physics.defaultRules(),g,step:g>5?.01:.02},starts);got[g]=q;console.log(`friction ${g}: ${f(100*q.share,1)}% of ${q.decided} starts end where water would`)}
check('nearly every start was decided',[.2,1,3,10].every(g=>got[g].decided>1480));check('friction 3 and 10: at least 98% agree',got[3].share>.98&&got[10].share>.98);check('control: at friction .2 they do not (chance is a third)',got[.2].share<.75);
{const W=physics.defaultRules();check('by symmetry, straight out from a magnet runs to it',[0,1,2].every(k=>{const m=W.magnets[k];return downhill(physics,W,2*m.x,2*m.y)===m.id}))}
end();
