// Rain drop by drop. Each drop runs downhill for up to `life` cells, picking up sand where it speeds up and leaving it where it slows.
// The kind of model behind the design's first figure (a common graphics method; rewritten here from its description).
import{hash2}from'./num.js';
export const dropRules=()=>({perCell:3.7,life:64,turn:.95,cap:8,take:.3,give:.3,floor:.0005,fade:.98,g:4});
/** Runs drops from..to. ground is changed in place. n cells; heights in cells. trace collects how much water crossed each cell. */
export function runDrops(h,n,R,{seed=1,from=0,to=Math.round(R.perCell*n*n),skip=-1,trace=null,traceFrom=0}={}){let away=0,wet=0;
 for(let k=from;k<to;k++){if(k===skip)continue;const[a,b]=hash2(k,seed);let x=a/4294967296*(n-2),y=b/4294967296*(n-2),dx=0,dy=0,v=1,w=1,s=0;
  for(let t=0;t<R.life;t++){const i=Math.floor(x),j=Math.floor(y),c=j*n+i,u=x-i,q=y-j,A=h[c],B=h[c+1],C=h[c+n],D=h[c+n+1];
   const gx=(B-A)*(1-q)+(D-C)*q,gy=(C-A)*(1-u)+(D-B)*u,H=(A*(1-u)+B*u)*(1-q)+(C*(1-u)+D*u)*q;
   dx=dx*(1-R.turn)-gx*R.turn;dy=dy*(1-R.turn)-gy*R.turn;const l=Math.sqrt(dx*dx+dy*dy);if(l<1e-12)break;dx/=l;dy/=l;const X=x+dx,Y=y+dy;if(trace&&k>=traceFrom)trace[c]+=w;
   if(X<0||Y<0||X>=n-1||Y>=n-1){away+=s;s=0;break}
   const p=Math.floor(X),r=Math.floor(Y),e=r*n+p,U=X-p,Q=Y-r,dH=(h[e]*(1-U)+h[e+1]*U)*(1-Q)+(h[e+n]*(1-U)+h[e+n+1]*U)*Q-H,cap=Math.max(-dH,R.floor)*v*w*R.cap;
   const m=dH>0?-Math.min(dH,s):s>cap?-(s-cap)*R.give:Math.min((cap-s)*R.take,-dH);s+=m;
   h[c]-=m*(1-u)*(1-q);h[c+1]-=m*u*(1-q);h[c+n]-=m*(1-u)*q;h[c+n+1]-=m*u*q;
   v=Math.sqrt(Math.max(0,v*v-dH*R.g));w*=R.fade;x=X;y=Y}
  if(s){const i=Math.floor(x),j=Math.floor(y),c=j*n+i,u=x-i,q=y-j;if(R.settle){h[c]+=s*(1-u)*(1-q);h[c+1]+=s*u*(1-q);h[c+n]+=s*(1-u)*q;h[c+n+1]+=s*u*q}else wet+=s}}
 return{away,wet}}
