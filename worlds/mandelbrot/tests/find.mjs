// The finder: does it find the three falls again, and are its finds real?
import*as D from'../model/decimal.js';import{seek,SHORES}from'../model/find.js';import{FALLS}from'../model/falls.js';import{decide}from'../model/exact.js';import{ok,done}from'./kit.mjs';
const run=(g)=>{let r;do r=g.next();while(!r.done);return r.value};let all=0,real=0,open=0;
for(const s of SHORES){const L=run(seek(s)),f=FALLS.find(f=>f.id===s.id);for(const q of L){all++;const d=decide(D.parse(q.x),D.parse(q.y));if(d.is==='in'&&d.why==='cycle'&&d.period===q.period)real++;else open++}if(f)ok(`${s.id}: found again`,L.some(q=>q.period===f.period&&q.x.slice(0,14)===f.x.slice(0,14)&&q.y.slice(0,14)===f.y.slice(0,14)),L.length+' copies of a size to fall to')}
ok('its finds are proven copies',real===all&&all>300,`${real} of ${all}`);done(4);
