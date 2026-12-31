# Nine faults of my own, all at once, in a private copy. python3 plant.py COPY
import sys,re,glob;D=sys.argv[1];assert 'scratchpad/r7copy' in D
for f in glob.glob(D+'/app_r7/tests/**/*.mjs',recursive=True)+glob.glob(D+'/app_r7/tests/**/*.html',recursive=True):
  s=open(f).read();t=s.replace('127.0.0.1:8798','127.0.0.1:8813');open(f,'w').write(t) if t!=s else None
S=D+'/app_r7/src/'
F=[('engine/host.js',"world?.quiet(document.hidden || away)","world?.quiet(away)",'the sound goes on when the page is hidden'),
('engine/host.js',"last = now; if (gap > 25) slow++; if (away) return;","last = now; if (gap > 25) slow++;",'the sand goes on being worked out behind the 1991 screen'),
('engine/host.js',"b.textContent = BUTTON.oldMeanwhile;","b.hidden = true; b.textContent = BUTTON.oldMeanwhile;",'no way out of a start that never ends'),
('engine/gpu/keep.js',"now = null; set(null); d?.device.destroy(); }","now = null; set(null); }",'closing leaves the graphics device alive'),
('worlds/pendulum/world.js',"ui?.say(NO_MAP);","",'a map that cannot be drawn is not spoken of'),
('engine/worlds.js',"open(false); go(n); });","open(false); go(names[(i + 1) % names.length]); });",'the strip opens the world beside the one pressed'),
('engine/explain.js',"free = alone(() => shut(false));","free = null;",'the explanation stays open when More is opened'),
('engine/explain.js',"if (!/^[1-9]$/.test(e.key)) e.stopPropagation();","",'keys pressed while reading reach the picture'),
('worlds/pendulum/world.js',"sound.enable(); } }","} }",'the sound does not come back after hiding')]
for f,a,b,w in F:
  s=open(S+f).read();n=s.count(a);print('planted:' if n==1 else 'NOT PLANTED %d:'%n,w)
  if n==1:open(S+f,'w').write(s.replace(a,b))
