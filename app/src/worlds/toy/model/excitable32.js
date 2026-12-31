// The same step in 32-bit arithmetic, every operation rounded: what the graphics chip will do. Give it fields made with real: Float32Array.
// The crowd is added up directly, box by box (three across, three down), because running sums lose digits in 32 bits.
import{at}from'./excitable.js';
const F=Math.fround;
export function step32(f,rule,n=1){const{W,H,P}=f,a=F(rule.a),b=F(rule.b),e=F(rule.e),g=F(rule.g),r=rule.r,dt=F(.02),c6=F(F(dt*4)/6),q=F(dt/e),ia=F(1/a),k=F(1/(2*r+1)),on=g!==0;
 const M=(i,n)=>f.wrap?(i+n)%n:i<0?-1-i:i>=n?2*n-1-i:i;
 for(let t=0;t<n;t++){const u=f.u,v=f.v,U=f.u2,V=f.v2;let S=null;
  if(on){let x=new Float32Array(W*H),y=new Float32Array(W*H);const line=new Float32Array(Math.max(W,H)+2*r);for(let j=0;j<H;j++)for(let i=0;i<W;i++)x[j*W+i]=u[at(f,i,j)];
   for(let p=0;p<6;p++){const across=p<3,N=across?W:H,L=across?H:W,d=across?1:W,o=across?W:1;for(let j=0;j<L;j++){for(let i=-r;i<N+r;i++)line[i+r]=x[j*o+M(i,N)*d];for(let i=0;i<N;i++){let s=0;for(let z=i;z<=i+2*r;z++)s=F(s+line[z]);y[j*o+i*d]=F(s*k)}}[x,y]=[y,x]}S=x}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=at(f,x,y),U_=at(f,x,M(y-1,H)),D=at(f,x,M(y+1,H)),l=M(x-1,W)-x,m=M(x+1,W)-x,p=u[i],w=v[i];
   const th=F(F(F(w+b)+(on?F(g*S[y*W+x]):0))*ia),n4=F(F(u[i+l]+u[i+m])+F(u[U_]+u[D])),n8=F(F(u[U_+l]+u[U_+m])+F(u[D+l]+u[D+m]));
   const z=F(F(p+F(F(F(q*p)*F(1-p))*F(p-th)))+F(c6*F(F(F(4*n4)+n8)-F(20*p))));U[i]=z>0?z<1?z:1:0;V[i]=F(w+F(dt*F(p-w)))}
  f.u=U;f.v=V;f.u2=u;f.v2=v;f.gen++}return f}
