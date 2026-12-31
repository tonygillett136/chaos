import numpy as np, math
# exact reversible integer standard map, one-bit flip
N=1<<20;r=np.random.default_rng(0);u=np.uint32
lut=np.round(np.sin(2*np.pi*np.arange(65536)/65536)*7.0/(2*np.pi)*2**32).astype(np.int64).astype(np.uint32)
def fw(x,p):
    p=p+lut[x>>u(16)];return x+p,p
def bw(x,p):
    x=x-p;return x,p-lut[x>>u(16)]
x0=(r.normal(.5,.02,N)*2**32).astype(np.int64).astype(u);p0=(r.normal(.5,.02,N)*2**32).astype(np.int64).astype(u)
x,p=x0.copy(),p0.copy()
for i in range(500):x,p=fw(x,p)
print('coarse 32x32 fill CV after 500',np.histogram2d(x,p,32)[0].std()/np.histogram2d(x,p,32)[0].mean())
a,b=x.copy(),p.copy()
for i in range(500):a,b=bw(a,b)
print('exact return',np.array_equal(a,x0),np.array_equal(b,p0))
a,b=x^u(1),p.copy();
for i in range(500):
    a,b=bw(a,b)
print('flip lowest bit of each: fraction back within 1% of box:',np.mean(np.abs((a-x0).astype(np.int32))<2**32*.01))
a,b=x^u(1),p.copy();c,d=x.copy(),p.copy()
for i in range(40):
    a,b=bw(a,b);c,d=bw(c,d)
    if i%5==4:print(i+1,'median |dx|/box',np.median(np.abs((a-c).view(np.int32).astype(float)))/2**32)
