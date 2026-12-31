# plant.py NAME[,NAME]: puts faults in the private copy; plant.py clean: takes them out. Run from the private copy.
import sys,shutil,os
D=os.getcwd();assert 'scratchpad/attcopy' in D;A=D+'/app_att1/src'
F={
'quiet_deaf':('show.js',"q ? sound.stop() : sound.start();","sound.start();",'a hidden page is not made silent'),
'sound_kept':('sound.js',"clearTimeout(timer); ctx?.close(); ctx = null;","clearTimeout(timer);",'closing the world leaves its sound running'),
'one_note':('sound.js',"say(voices[i], note(f.r > 100 ? (g[2] - 281) * .3 : g[2] * f.scale)","say(voices[i], note(20)",'the dust sings one note whatever it does'),
'wide_gap':('show.js',"b: [a[0] + GAPS, a[1], a[2]]","b: [a[0] + GAPS * 300, a[1], a[2]]",'"a thousandth apart" is .3 apart'),
'band_liar':('show.js',"one.t >= pair.band.from && one.t <= pair.band.to ?","one.t < pair.band.from ?",'the words about the band are wrong'),
'wrong_period':('show.js',"comes back every ${n} steps","comes back every ${n + 1} steps",'the words give the wrong number of steps'),
'wrong_wire':('map.js',"spot('web', k / 120, f(k / 120, r))","spot('web', k / 120, f(k / 120, r * .8))",'the brass wire is not the rule being used'),
'undo_pinch':('show.js',"else if (!same3(s.dust, old.dust)) {","else if (!same3(s.dust, old.dust) && s.dust.size !== 1.6 * 9 && !(old.dust.size === 1.6)) {",'undo of a pinch of your own does nothing'),
'threads_lost':('threads.js',"if (p && used) mark(0, used);","",'after a lost device the lines drawn so far are gone'),
'pulse_off':('map.js',"const k = runs.indexOf(q), col = (q.n % STEPS) / STEPS, p0 = spot('beat', col, q.x), p1 = spot('beat', col + 1 / STEPS, next)","const k = runs.indexOf(q), col = (q.n % STEPS) / STEPS, p0 = spot('beat', col, 1 - q.x), p1 = spot('beat', col + 1 / STEPS, 1 - next)",'the pulse is drawn upside down'),
'speed_same':('bench.js',"speed = SPEEDS[+fast.value];","",'the speed dial does nothing'),
}
shutil.rmtree(A);shutil.copytree(D+'/src_clean',A)
n=sys.argv[1]
for k in ([] if n=='clean' else n.split(',')):
  f,a,b,w=F[k];p=A+'/worlds/attractors/'+f;s=open(p).read()
  assert s.count(a)==1,(k,s.count(a));open(p,'w').write(s.replace(a,b));print('planted:',w)
