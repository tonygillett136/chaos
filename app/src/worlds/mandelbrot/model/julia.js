// The other set: hold c still and let the starting point vary. One for each marker.
import{escape,FAR}from'./field.js';
/** The shore of the Julia set of c, at z. Same meaning as field.escape. */
export const juliaAt=(cx,cy,zx,zy,max=1000,far=FAR)=>escape(cx,cy,max,far,zx,zy,true);
/** The orbit of nought, as points to draw. Stops when it leaves. */
export function orbitOf(cx,cy,n=200){const o=[[0,0]];let x=0,y=0;for(let i=0;i<n;i++){const t=x*x-y*y+cx;y=2*x*y+cy;x=t;o.push([x,y]);if(x*x+y*y>1e4)break}return o}
/** The root of a+ib with a real part of nought or more. No trigonometry. */
export function root(a,b){const m=Math.sqrt(a*a+b*b);if(m===0)return[0,0];if(a>=0){const x=Math.sqrt((m+a)/2);return[x,b/(2*x)]}const y=Math.sqrt((m-a)/2)*(b<0?-1:1);return[b/(2*y),y]}
/** The fixed point that pushes away: (1+sqrt(1-4c))/2. It is always on the Julia set, so a game begun there never leaves it. */
export function outer(cx,cy){const[a,b]=root(1-4*cx,-4*cy);return[(1+a)/2,b/2]}
// ---------- the door to the Chaos Game: two rules, z -> +sqrt(z-c) and z -> -sqrt(z-c), one picked by a coin each time
/** One throw. side is 0 or 1. */
export function back(z,cx,cy,side){const r=root(z[0]-cx,z[1]-cy);return side?[-r[0],-r[1]]:r}
/** n grains of the Julia set of c. random() gives 0 to 1. */
export function game(cx,cy,n,random,z=outer(cx,cy)){const o=new Float64Array(2*n);for(let i=0;i<n;i++){z=back(z,cx,cy,random()<.5?0:1);o[2*i]=z[0];o[2*i+1]=z[1]}return o}
/** The same two rules, without going back over crowded ground: follow both roots, but leave a cell of a size-by-size grid alone once `cap` grains lie in it. Reaches in thousands what the coin does not in millions.
 *  Nought is not a grain here; the first is the outer fixed point. At most `most` grains. */
export function fill(cx,cy,size=512,cap=4,most=400000,span=4){const n=new Uint16Array(size*size),o=[],s=[outer(cx,cy)];while(s.length&&o.length<2*most){const z=s.pop();for(const side of[0,1]){const q=back(z,cx,cy,side),i=Math.floor((q[0]/span+.5)*size),j=Math.floor((q[1]/span+.5)*size);if(i<0||j<0||i>=size||j>=size)continue;if(n[j*size+i]++<cap){o.push(q[0],q[1]);s.push(q)}}}return Float64Array.from(o)}
/** The same throws for two c's, each grain of the second being the root nearest to its partner, so a grain can travel from one set to the other. {from,to,mid,most}: the middle and greatest distance moved. */
export function pairs(a,b,n,random){let p=outer(...a),q=outer(...b);const from=new Float64Array(2*n),to=new Float64Array(2*n),d=[];for(let i=0;i<n;i++){const side=random()<.5?0:1;p=back(p,a[0],a[1],side);const r=back(q,b[0],b[1],0),same=(r[0]-p[0])**2+(r[1]-p[1])**2<=(r[0]+p[0])**2+(r[1]+p[1])**2;q=same?r:[-r[0],-r[1]];from.set(p,2*i);to.set(q,2*i);d.push(Math.hypot(p[0]-q[0],p[1]-q[1]))}d.sort((x,y)=>x-y);return{from,to,mid:d[n>>1]??0,most:d[n-1]??0}}
