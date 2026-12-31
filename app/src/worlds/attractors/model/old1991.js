// What the 1991 program had, by name: its seven displays as rules, and its shipped and built-in presets as plain data.
// Written from the mathematics and the notes in research/01_original_a.md, not from the 1991 code. Faults are kept as notes, not reproduced.
import{step}from'./lorenz.js';
const TAU=6.283185307179586;
export const LORENZ91={rules:{s:10,r:28,b:8/3},step:.01,centre:[.49765,-4.5011,33.497695],points:9,trail:40,flocks:[1,27,64],trails:[16,32,64,128],accuracy:{Low:33,Medium:67,High:100},throwBack:1000};
/** Lorenz as 1991 stepped it. */
export const lorenz91=(p,n=1)=>{for(let i=0;i<n;i++)step(p,LORENZ91.rules,LORENZ91.step);return p};
/** Hénon's area-preserving map: a turn with a kink. `chaos` from 0 to 4; the angle is chaos times a quarter of pi. Later, not in the first release. */
export const henon=(q,chaos=4.8/Math.PI)=>{const A=chaos*Math.PI/4,c=Math.cos(A),s=Math.sin(A),d=q[1]-q[0]*q[0];return[q[0]*c-d*s,q[0]*s+d*c]};
/** Hénon's horseshoe, at the usual constants. */
export const horseshoe=q=>[1+q[1]-1.4*q[0]*q[0],.3*q[0]];
const Y={A:[[-.26813663648754,-.91067559396390,.31172026382793,-.04003977835470],[.08818611671542,-.56502889980448,.16299548727086,-.80398881978155]],B:[[.98546084298505,.50446045609351,.94707472523078,.23350105508507],[.99030722865609,.33630697012268,.29804921230971,.15506467277737]]};
/** Yorke's map of a sheet joined at its edges. world: 'torus', 'klein' (x turns over when y goes round) or 'projective' (each turns the other over). */
export function yorke([x,y],{shift=[.48566516831488,.90519373301868],chaos=.5,world='torus'}={}){const at=[x,y,x+y,x-y],T=n=>at.reduce((s,u,i)=>s+Y.A[n][i]*Math.sin(TAU*(u+Y.B[n][i])),0);
 let X=x+shift[0]+chaos/TAU*T(0),Z=y+shift[1]+chaos/TAU*T(1);const i=Math.floor(X),j=Math.floor(Z);X-=i;Z-=j;if(world!=='torus'&&j&1)X=1-X;if(world==='projective'&&i&1)Z=1-Z;return[X,Z]}
/** The 1991 "humpspot". It moves the top of the hump, but it is the logistic map in a stretched coordinate, so every doubling falls at the same r: it shows nothing universal. */
export const humpspot=(x,r,at)=>{const s=Math.log(.5)/Math.log(at),u=Math.pow(x,s);return Math.pow(r*u*(1-u),1/s)};
export const LOGISTIC91={start:.217,colours:10,range:[0,3.999],accuracy:{Low:[1,16],Medium:[20,50],High:[50,150]},later:19,pulse:{r:3.8,strips:3}};
export const DISPLAYS=['Lorenz','Yorke','Hénon','Hénon Horseshoe','Logistic Map','Logistic Pulse','Logistic Hump'];
export const YORKE_STEPS=[[.48566516831488,.90519373301868,.5],[.42,.3,.6],[.3356,.4160,.6],[.38051254310267,.83337639800084,.75],[.45921779763739,.53968253968254,.5]].map(([a,b,chaos])=>({shift:[a,b],chaos}));
/** window is [low corner, high corner]. release: 1 what the first release can open, later what waits. */
export const PRESETS=[
 {name:'BIKESEAT',display:'Hénon',chaos:1.776,points:64,window:[[-1.5,-1],[1.5,1]],release:'later',note:'1991 ignored its 64 saved points: the rows lack a release time'},
 {name:'RINGS',display:'Hénon',chaos:2.553,points:27,window:[[.345043,-.469965],[.444562,-.403619]],release:'later'},
 {name:'TRUMPETS',display:'Yorke',chaos:2,world:'klein',shift:[.485665,.905194],points:4,window:[[0,0],[1,1]],release:'later'},
 {name:'YCURVES',display:'Yorke',chaos:3.52,world:'torus',shift:[-.1547,.212985],points:1,window:[[.0513393,0],[1.05134,1]],release:'later',note:'1991 ignored its single point'},
 {name:'LZCENT',display:'Lorenz',points:7,step:.1,view:'z',window:[[-4.10494,-4.54944,-3.00461],[3.52065,4.32583,70]],release:1,note:'1991 set the step to 0.1 but left its half and sixth at their old values. Opened here with a correct step'},
 {name:'HUMP5',display:'Logistic Hump',r:3.73974,window:[[3.7161,.148148],[3.77578,.986041]],release:1},
 {name:'LOG7',display:'Logistic Map',window:[[3.6731,.211337],[3.71482,.969499]],release:1},
 {name:'LOGCLASH',display:'Logistic Map',window:[[3.74035,.655618],[3.74153,.657571]],release:1},
 {name:'LOGZOOM',display:'Logistic Map',window:[[3.57055,.826164],[3.57057,.826469]],release:1},
 {name:'LOGMOIRE',display:'Logistic Map',humpspot:.892,window:[[3.44188,.873139],[3.45412,.874379]],release:'later',note:'Blank from a fresh start in 1991: the movable hump was set but not switched on'}];
