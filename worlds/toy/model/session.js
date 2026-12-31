// The bed and the shared store kept in step: what a page calls. Every act goes through `make`, so everything done can be undone, stamped and linked.
import{createStore,encodeLink}from'../../shared/store.js';
import{world}from'./state.js';import{replay,advance,act,cloneBed,save,load}from'./bed.js';
export function createSession(first,o={}){const store=createStore({...world,...o},first);let bed=replay(store.state),twin=null;
 const twinOf=s=>s.log.some(e=>e.almost)?replay(s,{twin:true,until:bed.t}):null;
 store.on('change',({state,kind,label,kept})=>{if(kind==='commit'&&label!=='restore'&&label!=='link')return;bed=kept?load(kept):replay(state);twin=twinOf(state)});
 return{store,get bed(){return bed},get twin(){return twin},
  /** Run on. Nothing is written to the store: the moment is noted at the next act or link. */
  tick(n){advance(bed,n);if(twin)advance(twin,n)},
  /** One act: {do, ...} without its time. almost: true keeps the bed as it was as the untouched twin. Returns false, changing nothing, if the act is not allowed. */
  make(label,e){const ev={t:bed.t,...e},was=save(bed);try{if(!store.commit(label,s=>{s.log.push(ev);s.t=bed.t},was))return false}catch(x){if(x instanceof TypeError)return false;throw x}
   if(ev.do==='start')twin=null;if(ev.almost)twin??=cloneBed(bed);act(bed,ev);if(twin&&!ev.almost)act(twin,ev);return true},
  undo:()=>store.undo(save(bed)),redo:()=>store.redo(save(bed)),stamp:l=>store.stamp(l,save(bed)),restore:id=>store.restore(id,save(bed)),
  /** A link to this very moment. */
  link:()=>encodeLink(world,{...store.state,t:Math.max(bed.t,store.state.t)}),open:l=>store.fromLink(l,save(bed))}}
