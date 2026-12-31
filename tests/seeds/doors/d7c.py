import sys; sys.argv=['x','[]']
from d7b import shaken
import numpy as np
As=np.array([1.,2,3,4,5,6,8,10]); 
for w in (.3,.5,.85,1.2,2.,2.5,3.):
    o=shaken(As,w,.2,300,600,400); print("w",w,{float(a):[float(q) for q in np.round(x,3)] for a,x in zip(As,o) if x.max()>.01},flush=True)
