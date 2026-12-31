// The excitable bed: every cell is resting, firing or recovering (Barkley 1991), with one optional extra, the crowd it can feel.
//   u' = u(1-u)(u - (v + b + g*S)/a)/e + lap(u)/h^2      v' = u - v      S = the average of u over a round-topped patch of radius 3*r cells
// round 1 takes lap over eight neighbours, so ripples are circles, not soft squares; round 0 takes four. g = 0 is Barkley's rule exactly. Only + - * / are used, so a run replays to the last bit on any processor.
const H0=.5,DT=.02;
/** The opening: ripples and spirals. */
export const OPENING=Object.freeze({name:'ripples',a:.75,b:.06,e:.02,g:0,r:18});
/** The same rule with two numbers moved: every ripple now minds the crowd, and only swimmers of one size can live. */
export const SWIMMERS=Object.freeze({name:'ripples',a:.75,b:.07,e:.02,g:2.5,r:18});
/** Every number a visitor may set, with its plain word, least and most. All of the box is safe (tests/visits.mjs). */
export const NUMBERS=Object.freeze([['b','How hard to wake',.01,.2],['g','How much it minds a crowd',0,6],['r','How far it can feel',2,30],['a','How far a ripple carries',.4,1.1],['e','How sudden',.015,.06]]);
/** One field: W by H cells, with a border one cell wide that is filled in before every step. wrap false: nothing flows through the edge. */
export function createField(W,H,{wrap=false,real=Float64Array}={}){const P=W+2,n=P*(H+2);return{W,H,P,wrap,real,u:new real(n),v:new real(n),u2:new real(n),v2:new real(n),s:null,gen:0}}
export const cloneField=f=>({...f,u:f.u.slice(),v:f.v.slice(),u2:new f.real(f.u.length),v2:new f.real(f.u.length),s:null});
export const at=(f,x,y)=>(y+1)*f.P+x+1;
function border(a,W,H,P,wrap){
 for(let y=1;y<=H;y++){const o=y*P;a[o]=a[o+(wrap?W:1)];a[o+W+1]=a[o+(wrap?1:W)]}
 const last=(H+1)*P;for(let x=0;x<P;x++){a[x]=a[(wrap?H:1)*P+x];a[last+x]=a[(wrap?1:H)*P+x]}}
/** Weights of a box of radius r averaged three times: whole numbers over (2r+1)^3, so no exponentials. Reaches 3r cells. */
export function crowdWeights(r){let k=[1];for(let p=0;p<3;p++){const q=new Array(k.length+2*r).fill(0);k.forEach((c,i)=>{for(let j=0;j<=2*r;j++)q[i+j]+=c});k=q}const t=(2*r+1)**3;return k.map(c=>c/t)}
/** S for the whole field: the box average of radius r taken three times across and three times down, by running sums, so its cost does not depend on r. */
export function crowd(f,r){const{W,H,P,wrap,u,real}=f,R=3*r,k=1/(2*r+1),k3=k*k*k;if(!f.s){f.s=new real(u.length);f.s1=new real(u.length)}
 const a=new real(Math.max(W,H)+2*R),b=new real(a.length),fold=(i,n)=>{if(wrap){i%=n;return i<0?i+n:i}const m=2*n;i%=m;if(i<0)i+=m;return i<n?i:m-1-i};
 const pass=(from,to,n,m,step,row)=>{const N=n+2*R,pad=[];for(let i=0;i<R;i++)pad.push(fold(i-R,n)*step,fold(n+i,n)*step);
  for(let j=0;j<m;j++){const o=P+1+j*row;for(let i=0;i<n;i++)a[i+R]=from[o+i*step];for(let i=0;i<R;i++){a[i]=from[o+pad[2*i]];a[n+R+i]=from[o+pad[2*i+1]]}
   let x=a,y=b,len=N;for(let p=0;p<3;p++){let t=0;for(let i=0;i<=2*r;i++)t+=x[i];y[0]=t;len-=2*r;for(let i=1;i<len;i++){t+=x[i+2*r]-x[i-1];y[i]=t}const z=x;x=y;y=z}
   for(let i=0;i<n;i++)to[o+i*step]=x[i]*k3}};
 pass(u,f.s1,W,H,1,P);pass(f.s1,f.s,H,W,P,1);return f.s}
/** n steps. u is kept between 0 and 1, so no setting of the numbers can run away. */
export function step(f,rule,n=1){const{a,b,e,g=0,r=0,h=H0,dt=DT,round:rnd=1}=rule,{W,H,P,wrap}=f,c=dt/(h*h),c6=c/6,q=dt/e,ia=1/a,on=g!==0&&r>0;
 for(let t=0;t<n;t++){const u=f.u,v=f.v,U=f.u2,V=f.v2;border(u,W,H,P,wrap);const S=on?crowd(f,r):null;
  for(let y=1;y<=H;y++)for(let i=y*P+1,end=i+W;i<end;i++){const p=u[i],w=v[i],th=(w+b+(on?g*S[i]:0))*ia,n4=u[i-1]+u[i+1]+(u[i-P]+u[i+P]);
   const z=p+q*p*(1-p)*(p-th)+(rnd?c6*(4*n4+(u[i-P-1]+u[i-P+1]+(u[i+P-1]+u[i+P+1]))-20*p):c*(n4-4*p));U[i]=z>0?z<1?z:1:0;V[i]=w+dt*(p-w)}
  f.u=U;f.v=V;f.u2=u;f.v2=v;f.gen++}return f}
/** Empty the field and scatter coarse static: blocks of `block` cells, each firing or not, each recovered by a random amount. */
export function scatter(f,rnd,block=20,{fire=.5,tired=.75}={}){const nx=Math.ceil(f.W/block),ny=Math.ceil(f.H/block),A=[],B=[];for(let i=0;i<nx*ny;i++){A.push(rnd()<fire?1:0);B.push(rnd()*tired)}
 for(let y=0;y<f.H;y++)for(let x=0;x<f.W;x++){const k=(y/block|0)*nx+(x/block|0),i=at(f,x,y);f.u[i]=A[k];f.v[i]=B[k]}f.gen=0;return f}
/** Draw a cut from one point to another, `width` cells across: every cell under it is put to rest. Returns how many cells it touched. */
export function cut(f,x0,y0,x1,y1,width,{u=0,v=0}={}){const dx=x1-x0,dy=y1-y0,l2=dx*dx+dy*dy,w2=width*width/4;let n=0;const R=width/2+1;
 for(let y=Math.max(0,Math.floor(Math.min(y0,y1)-R));y<=Math.min(f.H-1,Math.ceil(Math.max(y0,y1)+R));y++)for(let x=Math.max(0,Math.floor(Math.min(x0,x1)-R));x<=Math.min(f.W-1,Math.ceil(Math.max(x0,x1)+R));x++){
  let t=l2?((x-x0)*dx+(y-y0)*dy)/l2:0;t=t<0?0:t>1?1:t;const p=x-x0-t*dx,q=y-y0-t*dy;if(p*p+q*q<w2){const i=at(f,x,y);f.u[i]=u;f.v[i]=v;n++}}return n}
/** Spiral tips: where the edge of the firing (u = 1/2) meets the line where a front stands still (v = a/2 - b). Each {x,y,turn}, turn +1 or -1. */
export function tips(f,{a,b}=OPENING){const{W,H,P,u,v}=f,vc=a/2-b,hit=[],on=f.wrap?0:1,far=(p,q,n)=>{let d=Math.abs(p-q);if(f.wrap&&d>n/2)d=n-d;return d<=2};border(u,W,H,P,f.wrap);border(v,W,H,P,f.wrap);for(let y=0;y<H-on;y++)for(let x=0;x<W-on;x++){const i=at(f,x,y),A=u[i]-.5,B=u[i+1]-.5,C=u[i+P]-.5,D=u[i+P+1]-.5;if((A>0)===(B>0)&&(A>0)===(C>0)&&(A>0)===(D>0))continue;
  const p=v[i]-vc,q=v[i+1]-vc,r=v[i+P]-vc,s=v[i+P+1]-vc;if((p>0)===(q>0)&&(p>0)===(r>0)&&(p>0)===(s>0))continue;const g=(B+D-A-C)*(r+s-p-q)-(C+D-A-B)*(q+s-p-r);hit.push({x:x+.5,y:y+.5,g,n:1})}
 const out=[];for(const h of hit){const o=out.find(t=>t.cells.some(c=>far(c.x,h.x,W)&&far(c.y,h.y,H)));if(o){o.cells.push(h);o.g+=h.g}else out.push({cells:[h],g:h.g})}
 const mid=(t,k,n)=>{const o=t.cells[0][k];return((o+t.cells.reduce((s,c)=>{let d=c[k]-o;if(f.wrap)d-=n*Math.round(d/n);return s+d},0)/t.cells.length)%n+n)%n};
 return out.map(t=>({x:mid(t,'x',W),y:mid(t,'y',H),turn:t.g>0?1:-1}))}
/** Share of the cells that are firing. */
export function firing(f){let n=0;for(let y=0;y<f.H;y++)for(let i=at(f,0,y),e=i+f.W;i<e;i++)if(f.u[i]>.5)n++;return n/(f.W*f.H)}
