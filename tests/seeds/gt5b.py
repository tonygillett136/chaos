import numpy as np
N=1<<20;r=np.random.default_rng(0)
t=np.round(np.sin(2*np.pi*np.arange(4097)/4096)*7.0/(2*np.pi)*2**32).astype(np.int64)
def f(x):   # integer interpolated kick; WGSL needs a 32x20 bit mul split into halves
    X=x.astype(np.int64);i=X>>20;l=X&((1<<20)-1);return ((t[i]+(((t[i+1]-t[i])*l)>>20))&0xffffffff).astype(np.uint32)
def fw(x,p):p=p+f(x);return x+p,p
def bw(x,p):x=x-p;return x,p-f(x)
x0=(r.normal(.5,.02,N)*2**32).astype(np.int64).astype(np.uint32);p0=(r.normal(.5,.02,N)*2**32).astype(np.int64).astype(np.uint32)
for n in(10,20,40,500):
    x,p=x0,p0
    for i in range(n):x,p=fw(x,p)
    a,b=x,p;c,d=x^np.uint32(1),p
    for i in range(n):a,b=bw(a,b);c,d=bw(c,d)
    h=np.histogram2d(x/2**32,p/2**32,32,[[0,1],[0,1]])[0];g=np.histogram2d(c/2**32,d/2**32,32,[[0,1],[0,1]])[0]
    print(n,'steps: exact return',np.array_equal(a,x0)and np.array_equal(b,p0),'| after 1-bit flip, frac back within 1%:',np.mean(np.abs((c-x0).astype(np.int32).astype(float))<2**32*.01).round(4),'| fill CV fwd',(h.std()/h.mean()).round(3),'returned-with-flip',(g.std()/g.mean()).round(3))
