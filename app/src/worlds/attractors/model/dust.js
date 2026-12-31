// The dust: a pinch of grains let go together, how it tears and fills the butterfly, and the turn that makes it a blade.
import{step,stepTangent,defaultRules,STEP}from'./lorenz.js';
/** The seeded generator: whole numbers only, so the same seed gives the same grains anywhere. */
export const seeded=seed=>{let s=seed%2147483646+1;return()=>(s=s*48271%2147483647)/2147483647};
/** n grains spread evenly through a ball. Each is an exact 64-bit place; `side` says which half of the pinch it began in (1 red, 0 blue), split across `dir`. */
export function pinch(n,{x,y,z,size},seed=1,dir=[1,0,0]){const u=seeded(seed),p=new Float64Array(3*n),side=new Uint8Array(n);
 for(let i=0;i<n;i++){let a,b,c;do{a=2*u()-1;b=2*u()-1;c=2*u()-1}while(a*a+b*b+c*c>1);p[3*i]=x+size*a;p[3*i+1]=y+size*b;p[3*i+2]=z+size*c;side[i]=a*dir[0]+b*dir[1]+c*dir[2]>0?1:0}return{p,side,n}}
export const flow=(d,rules,steps,h=STEP)=>{for(let k=0;k<steps;k++)for(let i=0;i<d.n;i++)step(d.p,rules,h,3*i);return d};
/** The direction across a pinch that will be stretched most by time T: cut the two colours there and the tear pulls them apart. */
export function stretch(at,rules=defaultRules(),T=2){const q=Float64Array.of(at.x,at.y,at.z,1,0,0,0,1,0,0,0,1);for(let i=0,n=Math.round(T/STEP);i<n;i++)stepTangent(q,rules,STEP,3);
 let v=[1,1,1],m=0;for(let k=0;k<60;k++){const w=[0,1,2].map(i=>v[0]*q[3+i]+v[1]*q[6+i]+v[2]*q[9+i]),u=[0,1,2].map(j=>w[0]*q[3+3*j]+w[1]*q[4+3*j]+w[2]*q[5+3*j]);m=Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2]);v=u.map(a=>a/m)}return{dir:v,times:Math.sqrt(m)}}
// ---------- likeness to the finished butterfly: shared mass of two pictures on 2-unit cells, face on. 1 is the same, 0 has nothing in common.
export const CELLS=32;const cell=(x,y,z)=>{const u=Math.floor((x+y)*.7071067811865476/2+CELLS/2),v=Math.floor(z/50*CELLS);return u<0||v<0||u>=CELLS||v>=CELLS?-1:u+v*CELLS};
export function reference(rules=defaultRules(),n=1e6){const p=Float64Array.of(1,1,20),h=new Float64Array(CELLS*CELLS);for(let i=0;i<20000;i++)step(p,rules);for(let i=0;i<n;i++){for(let k=0;k<4;k++)step(p,rules);const c=cell(p[0],p[1],p[2]);if(c>=0)h[c]+=1/n}return h}
export function measure(d,ref,pick=null){const h=new Float64Array(CELLS*CELLS),m=[0,0,0];let v=0,right=0,n=0;for(let i=0;i<d.n;i++){if(pick&&!pick(i))continue;n++;for(let j=0;j<3;j++)m[j]+=d.p[3*i+j];right+=d.p[3*i]>0}
 for(let j=0;j<3;j++)m[j]/=n;for(let i=0;i<d.n;i++){if(pick&&!pick(i))continue;for(let j=0;j<3;j++)v+=(d.p[3*i+j]-m[j])**2/n;const c=cell(d.p[3*i],d.p[3*i+1],d.p[3*i+2]);if(c>=0)h[c]+=1/n}
 let like=0;if(ref)for(let c=0;c<h.length;c++)like+=Math.min(h[c],ref[c]);return{spread:Math.sqrt(v),right:right/n,like,cells:h}}
/** How far the two colours still keep apart: 1 when no cell holds both, 0 when every cell holds them alike. */
export const apart=d=>{const a=measure(d,null,i=>d.side[i]===1).cells,b=measure(d,null,i=>d.side[i]===0).cells;let s=0;for(let c=0;c<a.length;c++)s+=Math.min(a[c],b[c]);return 1-s};
// ---------- the turn. World axes as the look test: x across, y up, z away from the eye; the attractor's z is up. Lengths stay in Lorenz units.
export const EYE={yaw:0,down:22.5},LAMP={up:38,round:132};
const deg=Math.PI/180;
export const place=(x,y,z,turn,out)=>{const c=Math.cos(turn*deg),s=Math.sin(turn*deg);out[0]=c*x-s*y;out[1]=z-25;out[2]=s*x+c*y;return out};
/** Middle-90% length and width of a flat cloud, along and across its own long axis. */
export function sizes(X,Y){const n=X.length;let a=0,b=0;for(let i=0;i<n;i++){a+=X[i]/n;b+=Y[i]/n}let xx=0,xy=0,yy=0;for(let i=0;i<n;i++){const u=X[i]-a,v=Y[i]-b;xx+=u*u;xy+=u*v;yy+=v*v}
 const t=.5*Math.atan2(2*xy,xx-yy),c=Math.cos(t),s=Math.sin(t),A=new Float64Array(n),B=new Float64Array(n);for(let i=0;i<n;i++){A[i]=c*X[i]+s*Y[i];B[i]=c*Y[i]-s*X[i]}A.sort();B.sort();const w=q=>q[Math.floor(.95*n)]-q[Math.floor(.05*n)];return{long:w(A),thin:w(B),tilt:t/deg}}
/** The dust as the eye sees it, and its shadow on the bed, for one turn in degrees. */
export function turned(p,turn,{eye=EYE,lamp=LAMP}={}){const n=p.length/3,w=[0,0,0],E=[new Float64Array(n),new Float64Array(n)],S=[new Float64Array(n),new Float64Array(n)],cd=Math.cos(eye.down*deg),sd=Math.sin(eye.down*deg),k=1/Math.tan(lamp.up*deg),lx=Math.cos(lamp.round*deg)*k,lz=Math.sin(lamp.round*deg)*k;
 for(let i=0;i<n;i++){place(p[3*i],p[3*i+1],p[3*i+2],turn,w);E[0][i]=w[0];E[1][i]=cd*w[1]+sd*w[2];S[0][i]=w[0]-lx*w[1];S[1][i]=w[2]-lz*w[1]}return{eye:E,shadow:S}}
export const blade=(p,turn,o)=>{const t=turned(p,turn,o),e=sizes(...t.eye),s=sizes(...t.shadow);return{turn,dust:e,shadow:s}};
/** The turn that makes the dust thinnest to the eye. */
export function thinnest(p,o){let best=null;const look=t=>{const b=blade(p,t,o);if(!best||b.dust.thin<best.dust.thin)best=b};for(let t=0;t<180;t+=5)look(t);const c=best.turn;for(let t=c-5;t<=c+5;t+=.5)look(t);return best}
