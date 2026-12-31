// What each "Show me" of worlds/toy/EXPLAIN.md does: a rule and a start, `run` steps that go by before it is shown, and then what a finger does and when, all counted in steps from the start, so that it comes out the same on every machine.
import{SHOWS,SPIRALS}from'./scenes.js';import{PRESETS}from'./model/rules.js';import{begin}from'./model/begin.js';
const ease=t=>t*t*(3-2*t),of=([a,b],k)=>a.map((v,i)=>Math.round((v+(b[i]-v)*k)*100)/100);
/** One stroke in n pieces. at, takes: steps. */
export const stroke=(at,takes,pts,w,n=12)=>Array.from({length:n},(_,j)=>({at:Math.round(at+takes*j/n),do:'cut',pts:[of(pts,ease(j/n)),of(pts,ease((j+1)/n))],w}));
const A=SPIRALS,M=SHOWS[1],wave=stroke(200,36,A.strokes[0].pts,6),first=A.cam.filter(([t])=>t<=17),wide={x:0,z:0,far:1.1},act=(k,more={})=>{const[how,seed,block,run=0]=begin(k);return{rule:PRESETS[k],how,seed,block,run,then:[],cam:[[0,wide]],...more}};
export const ACTS=Object.freeze({
 cut:act('Ripples',{then:wave,cam:first}),
 shift:act('Ripples',{then:wave,twin:true,cam:[...first.filter(([t])=>t<=5),[10,{...first[2][1],far:1.1}]]}),
 swim:act('Swimmers',{cam:null}),
 halve:act('Swimmers',{run:240,then:stroke(400,16,[[36.5,84.8],[36.5,52.8]],4,8),cam:null,near:[36.5,68]}),
 hodge:act('Hodge'),
 slow:act('Hodge',{run:200,then:[{at:216,do:'rule',rule:{...PRESETS.Hodge,i:2},over:0}]}),
 eat:act('Eat'),every:act('Eat, crisp'),
 maze:act('NLUKY',{run:200,then:stroke(230,12,M.strokes[0].pts,10,6),cam:[[0,M.cam[1][1]]]}),
 life:act('LIFE'),tube:act('Tube'),nervous:act('SQUARES')});
/** The story of worlds/toy/explain.js that belongs to a rule; none for the copier. */
export const storyOf=r=>({ripples:'spirals',hodge:'hodge',eat:'eat',nluky:'nluky',tube:'tube'})[r?.name]??null;
