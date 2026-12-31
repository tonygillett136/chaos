import sys; sys.argv=['x','[]']
from d7b import shaken
import numpy as np
for N in (400,800): print("N",N,"A=6 w=3 g=.2 k=.5, 3 starts, after 3000 periods, over 20000:",shaken(np.array([6.]),3.,.2,3000,20000,N)[0],flush=True)
