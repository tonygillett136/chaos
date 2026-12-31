// One rule of the game: an affine map {a,b,c,d,e,f}: x' = a x + b y + e, y' = c x + d y + f. All 64-bit, no side effects.
export const IDENTITY=Object.freeze({a:1,b:0,c:0,d:1,e:0,f:0});
export const put=(m,p)=>[m.a*p[0]+m.b*p[1]+m.e,m.c*p[0]+m.d*p[1]+m.f];
/** first q, then m */
export const after=(m,q)=>({a:m.a*q.a+m.b*q.c,b:m.a*q.b+m.b*q.d,c:m.c*q.a+m.d*q.c,d:m.c*q.b+m.d*q.d,e:m.a*q.e+m.b*q.f+m.e,f:m.c*q.e+m.d*q.f+m.f});
export const det=m=>m.a*m.d-m.b*m.c;
/** The greatest stretch in any direction, and the least. Written as |u|+|v| and ||u|-|v|| with z' = u z + v conj(z). */
export const stretch=m=>Math.hypot(m.a+m.d,m.c-m.b)/2+Math.hypot(m.a-m.d,m.c+m.b)/2;
export const squeeze=m=>Math.abs(Math.hypot(m.a+m.d,m.c-m.b)-Math.hypot(m.a-m.d,m.c+m.b))/2;
/** The growth of a map repeated for ever: the larger eigenvalue in size. */
export const spin=m=>{const t=(m.a+m.d)/2,q=t*t-det(m);return q>=0?Math.abs(t)+Math.sqrt(q):Math.sqrt(det(m))};
/** The point a map leaves alone, or null. */
export const still=m=>{const p=1-m.a,q=1-m.d,D=p*q-m.b*m.c;return Math.abs(D)<1e-12?null:[(q*m.e+m.b*m.f)/D,(m.c*m.e+p*m.f)/D]};

// ---------- the two numbers u and v: z' = u z + v conj(z) + t. u turns and grows, v is the lopsided part; a mirror has |v|>|u|.
export const toUV=m=>{const ux=(m.a+m.d)/2,uy=(m.c-m.b)/2,vx=(m.a-m.d)/2,vy=(m.c+m.b)/2;return{u:Math.hypot(ux,uy),U:Math.atan2(uy,ux),v:Math.hypot(vx,vy),V:Math.atan2(vy,vx),e:m.e,f:m.f}};
export const fromUV=q=>{const ux=q.u*Math.cos(q.U),uy=q.u*Math.sin(q.U),vx=q.v*Math.cos(q.V),vy=q.v*Math.sin(q.V);return{a:ux+vx,b:vy-uy,c:uy+vy,d:ux-vx,e:q.e,f:q.f}};
const near=(from,to)=>{let d=(to-from)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d};
/** Part way from p to q. The greatest stretch on the way is never more than at the ends: |u|+|v| moves in a straight line between two values.
 *  Turning is by angle, so nothing is crushed on the way, except where a map becomes its own mirror image and is edge-on for a moment. The ends are exact. */
export function between(p,q,t){if(t<=0)return{...p};if(t>=1)return{...q};const A=toUV(p),B=toUV(q),e=1e-12,L=(x,y)=>x+(y-x)*t;
 const U0=A.u>e?A.U:B.U,U1=B.u>e?B.U:U0,V0=A.v>e?A.V:B.V,V1=B.v>e?B.V:V0;
 return fromUV({u:L(A.u,B.u),U:U0+near(U0,U1)*t,v:L(A.v,B.v),V:V0+near(V0,V1)*t,e:L(A.e,B.e),f:L(A.f,B.f)})}

// ---------- the three ways 1991 let you write a map. frame: [lox,loy,hix,hiy].
const DEG=Math.PI/180;
/** Corners 1, 2, 3 of the frame (lower left, lower right, upper left) after the map. */
export const toTriangle=(m,[x0,y0,x1,y1])=>[put(m,[x0,y0]),put(m,[x1,y0]),put(m,[x0,y1])];
export const fromTriangle=([p,q,r],[x0,y0,x1,y1])=>{const w=x1-x0,h=y1-y0,a=(q[0]-p[0])/w,c=(q[1]-p[1])/w,b=(r[0]-p[0])/h,d=(r[1]-p[1])/h;return{a,b,c,d,e:p[0]-a*x0-b*y0,f:p[1]-c*x0-d*y0}};
/** Scales and turns of the two sides. xs, ys are never negative; angles are degrees in (-180,180]. A side of no length keeps the angle 0. */
export const toAngles=m=>{const A=(y,x)=>{const g=Math.atan2(y,x)/DEG;return g===-180?180:g};return{xs:Math.hypot(m.a,m.c),xr:m.a||m.c?A(m.c,m.a):0,ys:Math.hypot(m.b,m.d),yr:m.b||m.d?A(-m.b,m.d):0,e:m.e,f:m.f}};
export const fromAngles=q=>({a:q.xs*Math.cos(q.xr*DEG),c:q.xs*Math.sin(q.xr*DEG),b:-q.ys*Math.sin(q.yr*DEG),d:q.ys*Math.cos(q.yr*DEG),e:q.e,f:q.f});
/** Change some of the numbers in one view and leave every other matrix number exactly as it was: only what the edit touches is recomputed. */
export function edit(m,view,change,frame){
 if(view==='matrix')return{...m,...change};
 if(view==='angles'){const was=toAngles(m),q={...was,...change},n=fromAngles(q),o={...m,e:q.e,f:q.f};if(q.xs!==was.xs||q.xr!==was.xr){o.a=n.a;o.c=n.c}if(q.ys!==was.ys||q.yr!==was.yr){o.b=n.b;o.d=n.d}return o}
 if(view==='triangle'){const was=toTriangle(m,frame),q=was.map((p,i)=>change[i]??p);if(q.every((p,i)=>p[0]===was[i][0]&&p[1]===was[i][1]))return{...m};const o=fromTriangle(q,frame),keep=k=>q.every((p,i)=>p[k]===was[i][k]);if(keep(0)){o.a=m.a;o.b=m.b;o.e=m.e}if(keep(1)){o.c=m.c;o.d=m.d;o.f=m.f}return o}
 throw new TypeError('no such view')}
