# My own five faults, all at once, in a private copy given as the argument.
import sys
A=sys.argv[1]+'/app_toy2/src/worlds/toy/'
F={'foot_nowrap':('style.js','.mp-foot{flex-wrap:wrap;','.mp-foot{','on a phone the buttons at the foot run off the edge of the screen'),
'ghost_button':('style.js','.mp-almost{order:0;','.mp-almost{opacity:0;order:0;','Try a tiny change and New pattern cannot be seen'),
'link_empty':('bench.js','#${stage.link()}`','#`','Copy link copies an address with nothing in it'),
'pattern_deaf':('bench.js',"if(v)go(v)","if(v)go('ridge')",'every starting pattern gives one long wave'),
'sound_mark':('ui.js',"String(sound.on)","'false'",'the Sound button never shows that sound is on')}
for k,(f,a,b,w) in F.items():
  s=open(A+f).read();assert s.count(a)==1,(k,s.count(a));open(A+f,'w').write(s.replace(a,b));print('planted',k+':',w)
