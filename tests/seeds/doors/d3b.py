import numpy as np
from d3_lorenz import maxima
for nm,p,k,h in (("Lorenz",28.,0,.005),("Rossler",5.7,1,.01)):
    m=maxima(p,k,60000,h);x,y=m[:-1],m[1:];R=np.ptp(x);o=np.argsort(x);x,y=x[o],y[o];tip=x[np.argmax(y)]
    for d in (.2,.1,.05,.02,.01):
        q=abs(x-tip-d*R)<.1*d*R; print(nm,"distance from tip",d,"slope %.2f"%np.polyfit(x[q],y[q],1)[0] if q.sum()>3 else "few")
