import numpy as np
from fractions import Fraction as F
import random
bad=0
for _ in range(2000):
    r=F(random.randint(-200,400),100); x=F(random.randint(-99,199),101)
    c=r/2-r*r/4; z=r*(F(1,2)-x)
    z1=z*z+c; x1=r*x*(1-x); bad+= z1!=r*(F(1,2)-x1)
print("exact rational conjugacy failures of 2000:",bad)
for r in (-2,0,1,2,3,1+6**.5,1+8**.5,4): print("r=%.4f c=%.6f"%(r,r/2-r*r/4))
