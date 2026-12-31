// Random visits: thousands of random things done to the state and the land, through the shared store. Nothing may become NaN, run away, hang, or fail to undo.
import{kit}from'./kit.mjs';import{createStore,decodeLink}from'../../shared/store.js';import{world,LIMITS as L,LIVE,newLand,newStorm,without,pourAt,turnRule,letGo,letTwin,initial,check as good}from'../model/state.js';import{createPlay}from'../model/play.js';import{drain}from'../model/rivers.js';import{twin,findEdge}from'../model/almost.js';import{dice}from'../model/num.js';import{throws}from'./kit.mjs';
const{check,end}=kit(17),r=dice(2026),between=([a,b])=>a+(b-a)*(r()<.1?0:r()<.1?1:r()),pick=a=>a[Math.floor(r()*a.length)],int=a=>Math.round(between(a));
const first={...initial(),cells:32},store=createStore(world,first),play=createPlay(store.state);let bad=0,why='',threw=0,acts=0,undone=0,undoneOk=0,replays=0,replayOk=0,slow=0,maxBytes=0,kinds={};
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>Object.is(v,b[i]));
store.on('change',({state,kind,label,kept})=>{if(kind==='commit'&&label!=='restore'&&label!=='link')return;kept?play.putBack(state,kept):play.replay(state)});
const sound=()=>{const w=play.water,q=w.ledger();let m=0;for(let i=0;i<w.h.length;i++){if(!Number.isFinite(w.h[i]+w.d[i]+w.s[i]+w.X[i]+w.Y[i])||w.h[i]<0||w.s[i]<0)return'not a number, or below nothing';const x=i%w.n,y=(i-x)/w.n;if(x&&y&&x<w.n-1&&y<w.n-1){m=Math.max(m,Math.abs(w.d[i]),w.h[i])}}if(m>3)return'ran away to '+m;if(Math.abs(q.waterError)>1e-7&&w.rained>1e-9)return'water '+q.waterError;if(Math.abs(q.sandError)>1e-7&&q.sandCut>1e-9)return'sand '+q.sandError;return w.step===store.state.step?'':'step'};
const run=(label,fn)=>{const kept=play.save();store.commit(label,fn,kept);kinds[label]=(kinds[label]||0)+1};
const doing={
 rain(){const k=1+Math.floor(r()*40),s=store.state;if(s.step+k>L.step[1])return;run('rain',q=>{q.step+=k});play.go(k)},
 pour(){const x=between(L.unit),y=between(L.unit),v=between(L.pour);if(store.state.done.length>=L.done)return;run('pour',q=>{pourAt(q,x,y,v)});play.act(store.state,store.state.done.at(-1))},
 rule(){const k=pick(LIVE),v=between(L.rain[k]);if(store.state.done.length>=L.done)return;run('rule',q=>{turnRule(q,{[k]:v})});play.act(store.state,store.state.done.at(-1))},
 land(){const g={seed:int([0,99]),H:between(L.H),relief:between(L.relief),tilt:between(L.tilt),grit:between(L.grit)};run('land',q=>{newLand(q,g)});play.replay(store.state)},
 storm(){run('storm',q=>{newStorm(q,int([0,99]));for(const k of['rain','g','fric','blend','slip','base','out'])if(r()<.3)q.storm[k]=k==='base'?int(L.rain[k]):between(L.rain[k]);q.storm.drops=int([100,20000]);q.storm.steps=int([1,8000])});play.replay(store.state)},
 without(){run('without',q=>{without(q,int([0,20000]))});play.replay(store.state)},
 drop(){run('drop',q=>{letGo(q,between(L.unit),between(L.unit));q.nudge={size:between(L.nudge),turn:Math.floor(r()*8)};letTwin(q)});const h=play.water.ground(),d=drain(h,32),a=store.state.drops.at(-1),b=store.state.drops.find(z=>z.id===a.twin);const t=twin(d,h,b,store.state.nudge);if(!t.a.path.length||t.a.path.length>1024)bad++;findEdge(d,h,a)},
 view(){run('view',q=>{q.view={show:pick(['sand','planet','clouds','mountain','contour','basins']),hour:between(L.hour),season:between(L.angle),azimuth:between(L.angle),elevation:between(L.high)};q.sea=between(L.sea);q.ruler=between(L.ruler);q.held=r()<.5?null:{ground:q.ground,storm:q.storm,leftOut:q.leftOut,done:q.done,step:q.step}})},
 undo(){if(!store.canUndo)return;const before=JSON.stringify(store.state),A=play.save();undone++;store.undo(A);store.redo(play.save());if(JSON.stringify(store.state)===before&&same(play.save(),A))undoneOk++;if(r()<.6)store.undo(play.save())},
 stamp(){store.stamp('',play.save());if(r()<.5)store.restore(pick(store.stamps).id,play.save())},
 link(){if(store.state.step>1500)return;const l=store.toLink(),q=decodeLink(world,l);replays++;if(q.ok&&JSON.stringify(q.state)===JSON.stringify(store.state)&&same(createPlay(q.state).water.d,play.water.d))replayOk++}};
const names=[...Array(9).fill('rain'),'pour','pour','pour','rule','rule','rule','land','storm','without','drop','drop','view','undo','undo','undo','stamp','link'],t0=Date.now();
while(acts<6000&&Date.now()-t0<42000){acts++;const n=pick(names),t=Date.now();try{doing[n]()}catch(e){threw++;why||=n+': '+e.message}const q=sound();if(q){bad++;why||=n+': '+q;play.replay(store.state)}slow=Math.max(slow,Date.now()-t);maxBytes=Math.max(maxBytes,store.bytes)}
console.log(acts+' actions: '+JSON.stringify(kinds));
check('at least 3,000 random actions',acts>=3000,acts);check('nothing threw',threw===0,why);check('nothing became NaN, ran away or lost its books',bad===0,why);check('undo then redo gives the same land, bit for bit',undone>150&&undoneOk===undone,`${undoneOk} of ${undone}`);check('a link replays the same land, bit for bit',replays>30&&replayOk===replays,`${replayOk} of ${replays}`);check('no action hung (under 5 s)',slow<5000,slow+' ms');check('saved lands stay inside the budget',maxBytes>0&&maxBytes<=world.budget,maxBytes);
// all the way back
{let k=0;while(store.undo(play.save()))k++;check('undo runs all the way back, and what it finds is sound',k>50&&sound()==='',k);const A=play.save();play.replay(store.state);check('and the kept land is the replayed land',same(play.save().subarray(8),A.subarray(8)))}
// the checker
const s=()=>JSON.parse(JSON.stringify(first));check('the start is good and comes back equal',JSON.stringify(good(s()))===JSON.stringify(first));
check('unknown fields refused',throws(()=>good({...s(),x:1})));check('not-a-number refused',throws(()=>{const q=s();q.ground.H=NaN;good(q)}));check('out of range refused',throws(()=>{const q=s();q.storm.g=9;good(q)}));check('done out of order refused',throws(()=>{const q=s();q.step=9;q.done=[{at:5,x:0,y:0,v:0},{at:4,x:0,y:0,v:0}];good(q)}));check('a rule that may not be turned in the rain refused',throws(()=>{const q=s();q.step=9;q.done=[{at:5,set:{g:1}}];good(q)}));
// planted: a store that keeps the wrong land must be caught
{const a=createPlay(s());a.go(50);const A=a.save();a.go(1);check('planted: a land one step out is seen',!same(a.save(),A))}
{const q=createStore(world,first).toLink();check('a link to the opening is short',q.length<1200,q.length+' letters')}
end();
