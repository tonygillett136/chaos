// Made land: the roughness you get against the roughness asked for, over many seeds; no grain along the grid; same country at every size.
import{kit,f}from'./kit.mjs';import{land,ground,measureH,wander}from'../model/land.js';import{ln,exp,pow,circle,fft2,mean,spread,line,dice}from'../model/num.js';
const{check,end}=kit(14);
let e=0;for(let x=1e-6;x<700;x*=1.17)e=Math.max(e,Math.abs(ln(x)-Math.log(x))/(1+Math.abs(Math.log(x))),Math.abs(pow(x,-1.37)/Math.pow(x,-1.37)-1),Math.abs(exp(-x)/Math.exp(-x)-1));check('own ln, exp and pow agree with the browser\'s',e<1e-13,e);
const T=circle(4096);e=0;for(let k=0;k<4096;k++)e=Math.max(e,Math.abs(T.c[k]-Math.cos(Math.PI*k/2048)),Math.abs(T.s[k]-Math.sin(Math.PI*k/2048)));check('own circle agrees',e<1e-14,e);
{const n=8,re=new Float64Array(64),im=new Float64Array(64),r=dice(3),a=[];for(let i=0;i<64;i++){re[i]=r();im[i]=r()}const R=[...re],I=[...im];fft2(re,im,n);e=0;for(let y=0;y<8;y++)for(let x=0;x<8;x++){let s=0;for(let v=0;v<8;v++)for(let u=0;u<8;u++){const t=2*Math.PI*(u*x+v*y)/8;s+=R[v*8+u]*Math.cos(t)-I[v*8+u]*Math.sin(t)}e=Math.max(e,Math.abs(s-re[y*8+x]))}check('transform agrees with the slow sum',e<1e-12,e)}
// roughness, on a piece cut from the middle so that wrapping cannot help
const n=512,m=400,SEEDS=16,cut=h=>{const c=new Float64Array(m*m);for(let y=0;y<m;y++)c.set(h.subarray(y*n,y*n+m),y*m);return c},got={},asked=[.2,.35,.5,.65,.8,.95];
const lags=[8,12,16,24,32,48,64];for(const H of asked){const a=[];for(let s=0;s<SEEDS;s++)a.push(measureH(cut(land(n,H,s*17+1)),m,lags).H);got[H]=[mean(a),spread(a)]}
console.log('asked -> measured (spread over '+SEEDS+' seeds): '+asked.map(H=>`${H} -> ${f(got[H][0])} (${f(got[H][1])})`).join(', '));
check('H from .35 to .95 measured within .05',asked.slice(1).every(H=>Math.abs(got[H][0]-H)<.05),asked.map(H=>f(got[H][0]-H)).join(' '));
check('H .2 reads a little high, by less than .08 (a finite band of waves)',Math.abs(got[.2][0]-.2)<.08,f(got[.2][0]));
const l=line(asked,asked.map(H=>got[H][0]));check('the dial is straight: slope near 1',Math.abs(l.slope-1)<.1,f(l.slope));
// planted fault: a wrong exponent must be seen
{const a=[];for(let s=0;s<6;s++)a.push(measureH(cut(land(n,.65,s)),m,lags).H);check('planted: land made at .65 fails a test for .5',Math.abs(mean(a)-.5)>.1,f(mean(a)))}
// grain: spread along the axes against the diagonals, at the same distance; and the control, common lattice noise
const aniso=(make,seeds)=>{const q=[];for(let s=0;s<seeds;s++){const h=make(s),v=d=>wander(h,m,d,d>1?[4]:[4*Math.SQRT2]).length;const V=(d,r)=>{const[dx,dy]=[[1,0],[0,1],[1,1],[1,-1]][d];let a=0,c=0;for(let y=r;y<m-r;y++)for(let x=r;x<m-r;x++){const w=h[(y-r*dy)*m+x-r*dx]-2*h[y*m+x]+h[(y+r*dy)*m+x+r*dx];a+=w*w;c++}return a/c};q.push((V(0,7)+V(1,7))/(V(2,5)+V(3,5)))}return[mean(q),spread(q)/Math.sqrt(seeds)]};
const iso=aniso(s=>cut(land(n,.8,s+50)),16),want=pow(7/(5*Math.SQRT2),1.6);
const lattice=s=>{const h=new Float64Array(m*m),r=dice(s),G=new Float64Array(65*65);for(let i=0;i<G.length;i++)G[i]=r();for(let y=0;y<m;y++)for(let x=0;x<m;x++){const X=x/14,Y=y/14,i=X|0,j=Y|0,u=X-i,v=Y-j,q=(a,b)=>G[(j+b)*65+i+a];h[y*m+x]=(q(0,0)*(1-u)+q(1,0)*u)*(1-v)+(q(0,1)*(1-u)+q(1,1)*u)*v}return h},lat=aniso(lattice,16);
check('no grain: axis over diagonal within 3% of 1',Math.abs(iso[0]/want-1)<.03,`${f(iso[0]/want)} +- ${f(iso[1])}`);check('control: a square lattice of heights shows grain',Math.abs(lat[0]/want-1)>.06,f(lat[0]/want));
{const a=land(256,.8,9),b=land(512,.8,9,128);e=0;for(let y=0;y<256;y++)for(let x=0;x<256;x++)e=Math.max(e,Math.abs(a[y*256+x]-b[2*y*512+2*x]));check('the same seed is the same country at twice the detail',e<1e-12,e)}
{const a=land(256,.8,9),b=land(256,.75,9),c=land(256,.8,10),r=(p,q)=>{let s=0,u=0,v=0;for(let i=0;i<p.length;i++){s+=p[i]*q[i];u+=p[i]*p[i];v+=q[i]*q[i]}return s/Math.sqrt(u*v)};check('turning the roughness changes one country',r(a,b)>.99,f(r(a,b),4));check('control: another seed is another country',Math.abs(r(a,c))<.6,f(r(a,c)))}
{const g=ground(64,{seed:3,H:.8,relief:.03,tilt:.2,grit:1e-4}),k=ground(64,{seed:3,H:.8,relief:.03,tilt:.2,grit:1e-4});check('same seed, same bits',g.every((v,i)=>v===k[i]));check('every height is a number',g.every(Number.isFinite))}
end();
