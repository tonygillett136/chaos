// Paper and ink, as in world 1: the line of words, a quiet row, and the strip that unrolls from More.
const el=(tag,cls,props={},...kids)=>{const e=document.createElement(tag);if(cls)e.className=cls;for(const[k,v]of Object.entries(props))k in e&&k!=='list'?e[k]=v:e.setAttribute(k,v);e.append(...kids);return e};
import{createBench}from'./bench.js';
export function createUI({root,stage,sound,signal,host}){
 const b=(text,f,props={})=>{const x=el('button','mp-b',{type:'button',...props},text);x.addEventListener('click',()=>{f(x);refresh()},{signal});return x};
 const line=el('div','mp-line mp-paper'),heard=el('div','mp-sr',{role:'status','aria-live':'polite'}),ground=el('div','mp-ground',{tabIndex:0,role:'application','aria-label':'A bed of sand in which waves run. Drag to cut them. Press for a pinch of sand. Z undoes.'});
 const pause=b('Pause',()=>stage.pause()),snd=b('Sound',()=>sound.on?sound.disable():sound.enable(),{'aria-pressed':'false'}),more=b('More',()=>open(!isOpen),{'aria-expanded':'false'}),quiet=el('div','mp-quiet mp-paper',{},pause,snd,more),page=el('div','mp-page'),fixed=el('div','mp-page mp-fixed'),left=el('button','mp-b sq mp-way',{type:'button',hidden:true,'aria-label':'Back along the row'},'\u2039'),right=el('button','mp-b sq mp-way',{type:'button',hidden:true,'aria-label':'Further along the row'},'\u203a'),strip=el('div','mp-strip mp-paper',{hidden:true,role:'group','aria-label':'More'},fixed,left,page,right);
 const almost=el('button','mp-tag mp-almost',{type:'button',hidden:true},'Almost the same');almost.addEventListener('click',()=>{stage.almost();refresh()},{signal});
 const anew=el('button','mp-tag mp-almost',{type:'button',hidden:true},'A fresh start');anew.addEventListener('click',()=>{bench.anew();say('');refresh()},{signal});
 const foot=el('div','mp-foot',{},anew,almost,strip,quiet),mp=el('div','mp',{},ground,line,foot,heard);let isOpen=false,until=0,said='';root.append(mp);
 function say(text,sec=5){until=performance.now()+sec*1000;if(text===said)return;said=text;if(text){line.textContent=text;heard.textContent=text}line.classList.toggle('on',!!text)}
 const bench=createBench({el,b,page,fixed,left,right,stage,signal,say:(t,s)=>say(t,s),host});
 function open(v){isOpen=v;strip.hidden=!v;mp.classList.toggle('open',v);refresh()}
 function refresh(){pause.textContent=stage.paused?'Go on':'Pause';mp.classList.toggle('is-paused',stage.paused);snd.setAttribute('aria-pressed',String(sound.on));more.setAttribute('aria-expanded',String(isOpen));const two=!!stage.twin;anew.hidden=!stage.still;almost.hidden=!two&&!stage.last;almost.textContent=two?'Back to the colours':'Almost the same';if(isOpen)bench.refresh()}
 return{mp,ground,bench,say,hear:t=>{heard.textContent=t},open,refresh,get isOpen(){return isOpen},tick(){if(said&&performance.now()>until)say('');refresh()},dispose(){mp.remove()}}}
