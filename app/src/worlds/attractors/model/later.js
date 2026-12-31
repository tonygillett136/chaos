// Rössler, only as far as the door to the logistic map needs. Not in the first release; nor is Hénon's area-preserving map, which waits in old1991.js.
export const ROSSLER={a:.2,b:.2,c:5.7};
export function rosslerStep(p,{a,b,c},h=.01){const f=(x,y,z)=>[-y-z,x+a*y,b+z*(x-c)],[x,y,z]=p,A=f(x,y,z),B=f(x+h/2*A[0],y+h/2*A[1],z+h/2*A[2]),C=f(x+h/2*B[0],y+h/2*B[1],z+h/2*B[2]),D=f(x+h*C[0],y+h*C[1],z+h*C[2]);for(let i=0;i<3;i++)p[i]+=h/6*(A[i]+2*(B[i]+C[i])+D[i]);return p}
/** Tops of x in turn. Each against the next lies almost on a one-humped curve: the door. */
export function rosslerPeaks(rules,n,settle=2000,h=.01){const p=[1,1,0],o=[];for(let i=0;i<settle/h;i++)rosslerStep(p,rules,h);let a=p[0],d=0;while(o.length<n){rosslerStep(p,rules,h);const e=p[0]-a;if(d>0&&e<=0)o.push(a+d*d/(d-e)/2-0*e);a=p[0];d=e}return o}
