// The gauge alone: with so many late frames in a hundred, does it ever give way? 60 s, late frames spread evenly. node gaugetry.mjs
import{createGauge}from'/Volumes/SSD1/code/research/chaos/app_man2/src/worlds/mandelbrot/gauge.js';
for(const p of[.05,.1,.2,.3,.4,.45,.5,.55,.6]){const g=createGauge();let t=0,a=0,low=0,first=null;while(t<60000){a+=p;const late=a>=1;if(late)a--;t+=late?33.4:16.7;g.tick(t);if(g.tier&&first===null)first=t/1000;low=Math.max(low,g.tier)}console.log('late',p,'gave way',first===null?'never':'after '+first.toFixed(1)+' s','smallest step',low)}
