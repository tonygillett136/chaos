// The 1991 module's rules, by name, for 1991 mode and for the explorer. Written from the equations; its source was read to learn what it did.
// Five sets: Mandelbrot, Julia, Cubic Mandelbrot, Cubic Julia, Rudy. Cubic: z^3 - 3k^2 z + c with k=a+ib, c=u+iv; +k and -k are its two critical points.
export const TYPES=['mandelbrot','julia','cubic mandelbrot','cubic julia','rudy'],FILLS=['blank','bullseyes','feathers'],SLICES=['UV','AB','AU','BV','BU','AV'];
export const DEFAULTS={type:'mandelbrot',fill:'blank',slice:'UV',x:0,y:0,w:5.6,steps:50,u:.3,v:.2,a:0,b:0},RATIO=4.5/5.6;
/** Its drawing: 551 by 459 dots, 88 in from the left of a 640 by 480 screen. 459 is fitted to the running program's pictures (tests/was1991.mjs); 463, read from the source, does not fit. */
export const SCREEN={left:88,wide:551,high:459};
/** Steps it gave a width. */
export const stepsFor91=(type,w)=>type.startsWith('cubic')||type==='rudy'?Math.max(20,Math.trunc(-60*Math.log10(w))):Math.max(50,Math.trunc(-120*Math.log10(w)));
export const preset=([name,type,fill,slice,x,y,w,steps,u,v,a,b])=>({name,type,fill,slice,x,y,w,steps,u,v,a,b});
/** One critical orbit, or one point's. For the cubic the start is left out of that search, as in the program (checked against its pictures). {n: steps before leaving, or max; small: least |z|^2; when: the step at which it was least, the later of equals}. */
function quadratic(zx,zy,cx,cy,max,far){let a=zx*zx,b=zy*zy,i=0,small=100,when=0;while(i<max&&a+b<far){if(a+b<=small){small=a+b;when=i}zy=2*zx*zy+cy;zx=a-b+cx;a=zx*zx;b=zy*zy;i++}return{n:i,small,when}}
function cubic(zx,zy,A,B,u,v,max,far){let a=zx*zx,b=zy*zy,i=0,small=100,when=0;while(i<max&&a+b<far){const X=a-b+A,Y=2*zx*zy+B,t=X*zx-Y*zy+u;zy=X*zy+Y*zx+v;zx=t;a=zx*zx;b=zy*zy;if(a+b<=small){small=a+b;when=i}i++}return{n:i,small,when}}
/** The count at a point of the picture: 0 is inside with a blank fill; otherwise steps and one (quadratic) or steps (cubic, as its 386 code counted), or the fill's number. */
export function count91(R,px,py){const{type,slice,steps:max}=R;let{u,v,a,b}=R;
 if(type==='mandelbrot'||type==='julia'){const q=type==='julia'?quadratic(px,py,u,v,max,8):quadratic(px,py,px,py,max,8);return q.n<max?q.n+1:type==='julia'?0:inside(R.fill,q,4096)}
 if(type==='rudy'){if(slice==='UV'||slice==='AB'){a=u=px;b=v=py}else{a=b=px;u=v=py}}
 else if(type==='cubic mandelbrot'){if(slice==='UV'){u=px;v=py}else if(slice==='AB'){a=px;b=py}else if(slice==='AU'){a=px;u=py}else if(slice==='BV'){b=px;v=py}else if(slice==='BU'){b=px;u=py}else{a=px;v=py}}
 const A=3*(b*b-a*a),B=-6*a*b;if(type==='cubic julia'){const q=cubic(px,py,A,B,u,v,max,4);return q.n<max?Math.max(1,q.n):0}
 const p=cubic(a,b,A,B,u,v,max,4),m=cubic(-a,-b,A,B,u,v,max,4),n=Math.min(p.n,m.n);return n<max?Math.max(1,n):inside(R.fill,p.small<m.small?p:m,512)}
const inside=(fill,q,scale)=>fill==='blank'?0:fill==='bullseyes'?Math.trunc(q.small*scale):q.when;
/** Its ten colours, and the bands that widen as counts rise: a hand-made logarithm. */
export const COLOURS=[2,3,5,6,9,10,11,12,13,14],PALETTE=['#000000','#0000aa','#0055aa','#0082aa','#aa0000','#79aaaa','#96ae8a','#b2b2b2','#555555','#ffe751','#ffba51','#ffa249','#fb7d30','#ff550c','#fffb00','#ffffff'];
export function band(n,width=1){if(!n)return 0;const k=Math.trunc(width*n),d=k<32?1:k<64?2:k<256?4:k<512?8:k<1024?16:k<4096?32:k<8000?64:128;return COLOURS[Math.trunc(k/d)%10]}
/** Where a dot of the picture is on the plane. */
export const spot91=(R,i,j)=>[R.x-R.w/2+i*R.w/SCREEN.wide,R.y+R.w*RATIO/2-j*R.w*RATIO/SCREEN.high];
/** How the picture arrived: four passes at 8, 4, 2 and 1. Yields [i, j, size of dot, tile, odd row]; every point comes once. */
export function*passes(W=SCREEN.wide,H=SCREEN.high){for(let y=0;y<H;y+=8)for(let x=0;x<W;x+=8)yield[x,y,2,8,false];for(const t of[4,2,1])for(let y=0,odd=false;y<H;y+=t,odd=!odd)for(let x=odd?0:t;x<W;x+=odd?t:2*t)yield[x,y,t===4?2:1,t,odd]}
