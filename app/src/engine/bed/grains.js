// Which grain is here, and where is its centre? The same whole-number hash as the shader (h2 in the picture's code).
export const GRAIN=.0055,ACROSS=1824,WHOLE=GRAIN*ACROSS;      // ACROSS grains cover whatever width is shown
const I=Math.imul;
export function hash2(a,b){let x=(I(a,1664525)+1013904223)>>>0,y=(I(b,1013904223)+1664525)>>>0;x=(x+I(y,1664525))>>>0;y=(y+I(x,1664525))>>>0;x=(x^(x>>>16))>>>0;y=(y^(y>>>16))>>>0;x=(x+I(y,1664525))>>>0;y=(y+I(x,1664525))>>>0;x=(x^(x>>>16))>>>0;y=(y^(y>>>16))>>>0;return[x,y]}
/** Grain size and the point grain (0,0) is counted from. With w null the whole bed lies round (0,0), whatever x and y say. */
export const bedOf=view=>view&&view.w!=null?{size:view.w/ACROSS,x:view.x,y:view.y}:{size:GRAIN,x:0,y:0};
/** Centre of grain (i,j), in bed units. */
export function centre(i,j,view){const b=bedOf(view),[r,q]=hash2(i+100000,j+100000);return[b.x+(i+.5+(r/4294967295-.5)*.86)*b.size,b.y+(j+.5+(q/4294967295-.5)*.86)*b.size]}
/** The grain nearest a point: {i,j,x,y}, x,y being its centre. */
export function grainAt(x,y,view){const b=bedOf(view),a=Math.floor((x-b.x)/b.size),c=Math.floor((y-b.y)/b.size);let best=null,d=Infinity;
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const[p,q]=centre(a+i,c+j,view),e=(p-x)*(p-x)+(q-y)*(q-y);if(e<d){d=e;best={i:a+i,j:c+j,x:p,y:q}}}return best}
