// The shore. For a point outside the set: how many steps it takes to leave, made smooth, and how far away the set is.
// d is the estimate |z| ln|z| 2/|z'|. Koebe's theorem puts the true distance between lo and hi (written out below); near the set that is from d/4 to d.
/** Leave when |z|^2 passes this. 1e6 rather than 4: the bands then join, see tests/field.mjs. */
export const FAR=1e6;
/** Steps in ordinary 64-bit arithmetic. {n:0} if it had not left after max steps, which is not proof that it never will. */
export function escape(cx,cy,max,far=FAR,zx=0,zy=0,julia=false){let dx=julia?1:0,dy=0,n=0,x2=zx*zx,y2=zy*zy;
 while(n<max){const t=2*(zx*dx-zy*dy)+(julia?0:1);dy=2*(zx*dy+zy*dx);dx=t;zy=2*zx*zy+cy;zx=x2-y2+cx;x2=zx*zx;y2=zy*zy;n++;if(x2+y2>far)return finish(n,zx,zy,dx,dy)}
 return{n:0,smooth:0,d:0,gx:0,gy:0,lo:0,hi:0}}
/** From the last value and its derivative: smooth count, distance estimate, the way uphill (a unit vector away from the set), and the bounds. */
export function finish(n,zx,zy,dx,dy,unit=1){const m=Math.sqrt(zx*zx+zy*zy),D=Math.sqrt(dx*dx+dy*dy),l=Math.log(m),d=2*m*l/D*unit;
 // the gradient of ln|z| is conj(z'/z)
 const a=(dx*zx+dy*zy),b=(dy*zx-dx*zy),h=Math.sqrt(a*a+b*b)||1,G=l*2**(1-Math.min(n,1000));
 // With g=ln|z|/2^(n-1): sinh g/(2 e^g |g'|) < distance < 2 sinh g/|g'|, and g/|g'| = d/2
 const s=G>1e-8?Math.sinh(G)/G:1;return{n,smooth:n+1-Math.log2(l/Math.LN2),d,gx:a/h,gy:-b/h,lo:d*s/(4*Math.exp(G)),hi:d*s}}
/** Steps offered for a width, unless the visitor types a number. Checked along both falls in tests/falls.mjs. */
export const stepsFor=w=>Math.round(Math.min(200000,Math.max(800,800+300*Math.max(0,-Math.log10(w/3))**1.5)));
/** Height of the carved shore, in view widths, for a distance in view widths. Flat glass at 0; a steep bank, then a level bed. It depends on
 *  d/width only, so the bank keeps its size on the screen as you fall and the relief never runs out. */
export const BANK=.012,RISE=.03;
export const height=(d,w,bank=BANK,rise=RISE)=>{const q=d/w;return rise*(1-Math.exp(-q/bank))};
