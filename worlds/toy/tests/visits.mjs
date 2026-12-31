// Random visitors: thousands of acts on every rule, with any numbers the strip allows. Nothing may become NaN, run away, hang, or be impossible to undo.
import{ok,planted,done}from'./kit.mjs';import{createSession}from'../model/session.js';import{initial,fresh,check}from'../model/state.js';import{PRESETS,NAMES,numbersOf,statesOf,isField}from'../model/rules.js';import{act}from'../model/bed.js';import{dice}from'../model/dice.js';import{holds}from'../model/nudge.js';
const r=dice(+(process.argv[2]??2026)),pick=a=>a[r()*a.length|0],sane=b=>{if(b.f){for(let y=1;y<=b.H;y++)for(let i=y*b.f.P+1,e=i+b.W;i<e;i++)if(!(b.f.u[i]>=0&&b.f.u[i]<=1&&b.f.v[i]>=-1e-9&&b.f.v[i]<=1+1e-9))return false;return true}return b.g.c.length===(b.W+2)*(b.H+2)};
const anyRule=()=>{if(r()<.4)return{...pick(Object.values(PRESETS))};const name=pick(NAMES),o={name};for(const[k,,lo,hi,whole]of numbersOf(name)){const z=r(),v=z<.15?lo:z<.3?hi:lo+(hi-lo)*r();o[k]=whole?Math.round(v):v}return o};
let acts=0,bad=[],undone=0,replayed=0,slow=0,links=0,refused=0,kinds={};const VISITS=24,EACH=170;
for(let v=0;v<VISITS;v++){const W=pick([16,40,64,90]),H=pick([16,33,50]),s=createSession({...fresh({...initial(),size:[W,H],wrap:r()<.7},anyRule(),pick(['static','blank','1991','swimmers','square','diamond','ring','one']),1+r()*1e6|0,1+r()*90|0),view:{x:0,y:0,w:null}},{budget:v%3?3e6:2e5});
 for(let k=0;k<EACH;k++){const t0=performance.now(),z=r();let what;const X=()=>r()*W,Y=()=>r()*H;
  if(z<.16){what='rule';s.make('rule',{do:'rule',rule:anyRule(),over:r()<.5?0:r()*300|0})}else if(z<.34){what='line';s.make('cut',{do:pick(['cut','draw']),pts:Array.from({length:1+r()*5|0},()=>[-W+3*W*r(),-H+3*H*r()]),w:1+39*r()**3})}
  else if(z<.46){what='flip';s.make('flip',{do:'flip',x:X(),y:Y(),...(r()<.5?{almost:true}:{})})}else if(z<.54){what='swimmer';s.make('swimmer',{do:'swimmer',x:X(),y:Y(),turn:r()*8|0})}else if(z<.6){what='start';s.make('deal',{do:'start',how:pick(['static','blank','1991','swimmers','square','diamond','ring','one']),seed:1+r()*4e9|0,block:1+r()*90|0})}
  else if(z<.75){what='undo';for(let j=1+r()*4|0;j--;)if(s.undo())undone++}else if(z<.82){what='redo';s.redo()}else if(z<.86){what='stamp';s.stamp('x')}else if(z<.9){what='restore';const q=s.store.stamps;if(q.length)s.restore(pick(q).id)}
  else if(z<.93){what='link';const l=s.link();if(!s.open(l).ok)bad.push('link');links++}else if(z<.95){what='damaged link';const l=s.link(),i=r()*l.length|0;if(s.open(l.slice(0,i)+'!'+l.slice(i+1)).ok)bad.push('damaged link opened')}
  else{what='nonsense';if(s.make('x',pick([{do:'cut',pts:[[NaN,1]],w:4},{do:'cut',pts:[[1,1]],w:0},{do:'flip',x:1e9,y:0},{do:'rule',rule:{name:'hodge'}},{do:'swimmer',x:1,y:1,turn:9},{}])))bad.push('nonsense allowed');refused++}
  s.tick(r()<.2?r()*60|0:r()*8|0);acts++;kinds[what]=(kinds[what]||0)+1;if(!sane(s.bed)||(s.twin&&!sane(s.twin)))bad.push(`${what} left a bad cell under ${JSON.stringify(s.bed.rule)}`);const h=holds(s.bed);if(Object.values(h).some(n=>!Number.isFinite(n)))bad.push('count');slow=Math.max(slow,performance.now()-t0)}
 // and all the way back
 let n=0;while(s.undo()&&n<200)n++;try{check(s.store.state)}catch{bad.push('the state at the bottom is not valid')}if(!sane(s.bed)||n>100)bad.push('could not be undone');for(;s.redo(););if(!sane(s.bed))bad.push('redo')}
ok('no act left a cell out of range, uncounted or beyond undoing',bad.length===0,`${acts} acts by ${VISITS} visitors, ${JSON.stringify(kinds)}, ${undone} steps undone ${bad.slice(0,3).join('; ')}`);
ok('links open to a valid bed, damaged ones and nonsense are refused',!bad.length,`${links} links, ${refused} pieces of nonsense`);
ok('nothing hangs: the slowest act, replay included',slow<4000,`${slow.toFixed(0)} ms`);
{const s=createSession({...fresh({...initial(),size:[40,40]},{...PRESETS.Ripples},'static',1,10)});s.bed.f.u[50]=NaN;s.tick(3);planted('one cell that is not a number',!sane(s.bed))}
done(4);
