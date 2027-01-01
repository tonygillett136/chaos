// Paper and ink, as in world 1: the line of words, a quiet row, and the panel that More opens.
const el=(tag,cls,props={},...kids)=>{const e=document.createElement(tag);if(cls)e.className=cls;for(const[k,v]of Object.entries(props))k in e&&k!=='list'?e[k]=v:e.setAttribute(k,v);e.append(...kids);return e};
import{makeGate}from'../../engine/hold.js';import{createBench}from'./bench.js';import{LABEL}from'./words.js';
export function createUI({root,stage,sound,signal,host}){
 const b=(text,f,props={})=>{const x=el('button','mp-b',{type:'button',...props},text);x.addEventListener('click',()=>{f(x);refresh()},{signal});return x};
 const line=el('div','mp-line mp-paper'),heard=el('div','mp-sr',{role:'status','aria-live':'polite'}),ground=el('div','mp-ground',{tabIndex:0,role:'application','aria-label':LABEL.picture});
 const pause=b(LABEL.pause,()=>stage.pause()),snd=b(LABEL.sound,()=>sound.on?sound.disable():sound.enable(),{'aria-pressed':'false'}),more=b(LABEL.more,()=>turn(!isOpen),{'aria-expanded':'false'}),quiet=el('div','mp-quiet mp-paper',{},pause,snd,more),strip=el('div','mp-panel mp-paper',{hidden:true,role:'group','aria-label':LABEL.more}),undo=b(LABEL.undo,()=>stage.undo(),{className:'mp-tag mp-undo',hidden:true});
 const almost=el('button','mp-tag mp-almost',{type:'button',hidden:true},LABEL.try);almost.addEventListener('click',()=>{stage.almost();refresh()},{signal});
 const anew=el('button','mp-tag mp-almost',{type:'button',hidden:true},LABEL.anew);anew.addEventListener('click',()=>{bench.anew();say('');refresh()},{signal});
 const shake=el('button','mp-tag mp-shake',{type:'button',hidden:true},LABEL.shake);shake.addEventListener('click',()=>{stage.shake();refresh()},{signal});
 const foot=el('div','mp-foot',{},anew,shake,almost,undo,quiet),mp=el('div','mp',{},ground,line,strip,foot,heard);const alone=host?.alone??(()=>()=>{});let cover={right:0,bottom:0},others=null,isOpen=false,until=0,said='';root.append(mp);
 function say(text,sec=5){until=performance.now()+sec*1000;if(text===said)return;said=text;if(text){line.textContent=text;heard.textContent=text}line.classList.toggle('on',!!text)}
 const bench=createBench({el,b,panel:strip,stage,signal,say:(t,s)=>say(t,s)});
 /** The picture moves over to the middle of what the panel leaves free: beside it, or above the slip on a phone. */
 /** Read where the panel comes to rest, not where its opening movement has it; and how high the buttons at the foot stand, which on a phone may be two rows. */
 function aside(){const W=innerWidth,H=innerHeight,{right:R,bottom:B}=cover;mp.style.right=R+'px';mp.style.bottom=B+'px';mp.classList.toggle('slim',W-R<=960);mp.style.setProperty('--foot',`${foot.offsetHeight}px`);const r=isOpen?{left:strip.offsetLeft,top:strip.offsetTop,width:strip.offsetWidth}:null,h=innerHeight;if(!r)R||B?stage.aside((W-R)/2/W,(H-B)/2/H,W,H):stage.aside();else if(r.width>innerWidth*.6)stage.aside(.5,r.top/2/h,innerWidth,h);else stage.aside(r.left/2/innerWidth,.5,innerWidth,h);mp.style.setProperty('--slip',`${r?Math.round(h-r.top):0}px`)}
 addEventListener('resize',aside,{signal});const feet=new ResizeObserver(aside);feet.observe(foot);signal?.addEventListener('abort',()=>feet.disconnect());
 /** What the page's own panel covers, in pixels at the right and at the foot: the words, the buttons and the middle of the picture keep to the rest. */
 function inset({right=0,bottom=0}={}){cover={right,bottom};aside()}
 /* the panel is light paper over a third of the window: by button or key it turns no more often than the gate lets it, or it flashes itself */const may=makeGate();function turn(v){if(v!==isOpen&&may(performance.now()/1000))open(v)}
 function open(v){if(v&&!isOpen)others=alone(()=>open(false));else if(!v&&isOpen){const f=others;others=null;f?.()}isOpen=v;strip.hidden=!v;mp.classList.toggle('open',v);refresh();aside()}
 function refresh(){pause.textContent=stage.paused?LABEL.play:LABEL.pause;mp.classList.toggle('is-paused',stage.paused);snd.setAttribute('aria-pressed',String(sound.on));more.setAttribute('aria-expanded',String(isOpen));const two=!!stage.twin;anew.hidden=!stage.still;shake.hidden=!stage.full;undo.hidden=!(stage.mode==='yours'&&stage.canUndo);almost.hidden=!two&&!stage.last;almost.textContent=two?LABEL.stop:LABEL.try;if(isOpen)bench.refresh()}
 return{mp,ground,bench,say,hear:t=>{heard.textContent=t},open,turn,inset,refresh,get isOpen(){return isOpen},tick(){if(said&&performance.now()>until)say('');refresh()},dispose(){mp.remove()}}}
