import textwrap,io,contextlib,os
with contextlib.redirect_stdout(io.StringIO()): from look1 import *
src=open('look2.py').read(); i=src.index("    @nb.njit(parallel=True)\n    def sh("); j=src.index("    for w in (2.,2.5,3.)"); exec(textwrap.dedent(src[i:j]))
for a,w in ((12.,4.),(9.,3.)):
    x=sh(np.array([a]),w,8000,500,40,300)[0]; print("look bob, hook a",a,"w",w,"chaotic after 8000 periods %d of 40, exponent %.3f sd %.3f"%((x>.05).sum(),x[x>.05].mean(),x[x>.05].std()),flush=True)
print("  half step",sh(np.array([12.]),4.,500,1500,5,600)[0].round(3))
