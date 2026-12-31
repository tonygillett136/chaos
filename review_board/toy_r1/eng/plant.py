# plant.py NAME: puts one fault in the private copy; plant.py clean: takes it out
import sys,shutil,os
D=os.path.dirname(os.path.abspath(__file__));A=D+'/app_toy1/src'
F={
'twin_same':('stage.js',"by:[1,0]","by:[0,0]",'the second cut is not moved at all'),
'twin_deaf':('stage.js',"if(twin)B.act(structuredClone(e))","",'a stroke while two are shown marks only one bed'),
'words_swapped':('words.js',"${name(d.a,d.what)} here, ${d.b} there.","${name(d.b,d.what)} here, ${d.a} there.",'the words name the wrong bed'),
'no_comeback':('stage.js',"if(kind==='undo'&&yours)return comeBack();","",'after Start again, Undo does not bring the bed back'),
'link_forgets_turning':('model/state.js',"o.over=whole(e.over??0,'over',LIMITS.over)","o.over=0",'a link and undo forget that a rule was turned slowly'),
'keys_stay':('world.js',"ui.refresh()},{signal});\n  /** the keyboard","ui.refresh()});\n  /** the keyboard",'the key listener outlives the world'),
'kept_leak':('stage.js',"dispose(){if(gear)forget();","dispose(){",'beds kept for undo are not freed'),
'nluky':('model/rules1991.js','(within(r.l,r.u)?1:0)','(within(r.l,r.u+1)?1:0)','NLUKY counts one neighbour too many'),
'never_softer':('world.js',"if(m>.0215)","if(m>9)",'the picture is never made smaller on a slow machine'),
'sound_by_clock':('sound.js',"tick(now,scrape,moving){","tick(now,scrape,moving){now=now.map((v,i)=>((performance.now()/600|0)%5)===i);",'notes come from a clock, not from the waves'),
'kept_after_loss':('stage.js',"}else{kept.clear();if(yours)yours=null;","}else{if(yours)yours=null;",'undo beds of the lost device are still used'),
}
shutil.rmtree(A);shutil.copytree(D+'/src_clean',A)
n=sys.argv[1]
for k in ([] if n=='clean' else n.split(',')):
  f,a,b,w=F[k];p=A+'/worlds/toy/'+f;s=open(p).read()
  assert s.count(a)==1,(k,s.count(a));open(p,'w').write(s.replace(a,b));print('planted:',w)
