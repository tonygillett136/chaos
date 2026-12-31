// The pendulum of the look test: one place for the numbers, used by the page and by the checks.
export const GR=.0055,N=1824,H=N*GR/2,MAG=[[0,1],[-Math.sqrt(3)/2,-.5],[Math.sqrt(3)/2,-.5]],K=.5,FR=.2,S2=.0625,STEP=.02,SPEED=1.55;
export const acc=(x,y,vx,vy)=>{let ax=-K*x-FR*vx,ay=-K*y-FR*vy;for(const[a,b]of MAG){const dx=a-x,dy=b-y,d=(dx*dx+dy*dy+S2)**-1.5;ax+=dx*d;ay+=dy*d}return[ax,ay]};
export const rk=([x,y,v,w],h=STEP)=>{const[a1,b1]=acc(x,y,v,w),v2=v+h/2*a1,w2=w+h/2*b1,[a2,b2]=acc(x+h/2*v,y+h/2*w,v2,w2),v3=v+h/2*a2,w3=w+h/2*b2,[a3,b3]=acc(x+h/2*v2,y+h/2*w2,v3,w3),v4=v+h*a3,w4=w+h*b3,[a4,b4]=acc(x+h*v3,y+h*w3,v4,w4);
 return[x+h/6*(v+2*v2+2*v3+v4),y+h/6*(w+2*w2+2*w3+w4),v+h/6*(a1+2*a2+2*a3+a4),w+h/6*(b1+2*b2+2*b3+b4)]};
export const near=s=>{let b=0,d=1e9;MAG.forEach((m,i)=>{const q=Math.hypot(m[0]-s[0],m[1]-s[1]);if(q<d){d=q;b=i}});return b};
export const V=(x,y)=>K/2*(x*x+y*y)-MAG.reduce((a,[m,n])=>a+((x-m)**2+(y-n)**2+S2)**-.5,0);
// The pass between two wells lies on the line from the centre through the midpoint of two magnets (mirror symmetry): the lowest point of V's ridge along it.
export const PASS=(()=>{let lo=1e9;for(let r=.02;r<.9;r+=.0005){const v=V(0,-r);if(v<lo)lo=v}return lo})();
export const energy=s=>.5*(s[2]**2+s[3]**2)+V(s[0],s[1]),caught=s=>energy(s)<PASS-.005;
export const run=(x,y,max=60)=>{let s=[x,y,0,0];for(let t=0;t<max;t+=STEP){s=rk(s);if(caught(s))return{m:near(s),t}}return{m:near(s),t:max}};
// Which grain is here, and where is its centre? The same whole-number hash as the shader.
const F=Math.fround,I=Math.imul,h2=(a,b)=>{let x=(I(a,1664525)+1013904223)>>>0,y=(I(b,1013904223)+1664525)>>>0;x=(x+I(y,1664525))>>>0;y=(y+I(x,1664525))>>>0;x=(x^(x>>>16))>>>0;y=(y^(y>>>16))>>>0;x=(x+I(y,1664525))>>>0;y=(y+I(x,1664525))>>>0;x=(x^(x>>>16))>>>0;y=(y^(y>>>16))>>>0;return[x/4294967295,y/4294967295]};
export const centre=(i,j)=>{const[r,q]=h2(i+100000,j+100000);return[(i+.5+(r-.5)*.86)*GR,(j+.5+(q-.5)*.86)*GR]};
export const grainAt=(x,y)=>{const a=Math.floor(x/GR),b=Math.floor(y/GR);let best=null,d=1e9;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const c=centre(a+i,b+j),q=Math.hypot(c[0]-x,c[1]-y);if(q<d){d=q;best={i:a+i,j:b+j,x:c[0],y:c[1]}}}return best};
