import numpy as np
from scipy.spatial import ConvexHull
def f(s): x,y,z=s; return np.array((10*(y-x),x*(28-z)-y,x*y-8/3*z))
s=np.array((1.,1,20));P=[]
for i in range(60000):
    a=f(s);b=f(s+.0025*a);c=f(s+.0025*b);d=f(s+.005*c);s=s+.005/6*(a+2*b+2*c+d)
    if i>2000:P.append(s)
P=np.array(P)[::3];P-=P.mean(0);best=[]
g=np.random.default_rng(0).standard_normal((1500,3));g/=np.linalg.norm(g,axis=1)[:,None]
for v in g:
    u=np.cross(v,[.3,.5,.8]);u/=np.linalg.norm(u);w=np.cross(v,u);Q=np.c_[P@u,P@w];c=np.linalg.eigvalsh(np.cov(Q.T));best.append((np.sqrt(c[0]/c[1]),*v))
best=np.array(best);i=best[:,0].argmin();print("thinnest Lorenz view: width/length %.2f, direction"%best[i,0],best[i,1:].round(2),"widest %.2f"%best[:,0].max())
