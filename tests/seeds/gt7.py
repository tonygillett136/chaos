import numpy as np,scipy.sparse as sp,scipy.sparse.linalg as sl
def spec(mask,h,k):
    idx=-np.ones(mask.shape,int);idx[mask]=np.arange(mask.sum());n=mask.sum();A=sp.lil_matrix((n,n)).tocoo();r=[];c=[]
    for d in((0,1),(1,0)):
        a=idx[:idx.shape[0]-d[0],:idx.shape[1]-d[1]];b=idx[d[0]:,d[1]:];g=(a>=0)&(b>=0);r+=[a[g],b[g]];c+=[b[g],a[g]]
    r=np.concatenate(r);c=np.concatenate(c);M=sp.csc_matrix((-np.ones(len(r)),(r,c)),shape=(n,n))+4*sp.eye(n,format='csc');return np.sort(sl.eigsh(M/h**2,k=k,sigma=0,return_eigenvectors=False))
def r(E):
    s=np.diff(E);q=np.minimum(s[1:],s[:-1])/np.maximum(s[1:],s[:-1]);return q.mean(),q.std()/len(q)**.5
m=160;h=1/m
y,x=np.mgrid[1:m,1:2*m]*h; stad=((x<=1)|((x-1)**2+y**2<1))   # quarter stadium odd-odd
print('quarter stadium <r>',r(spec(stad,h,700)[50:]))
g=(1+5**.5)/2;W=int(m*g);rect=np.ones((m-1,W-1),bool);print('rectangle <r>',r(spec(rect,h,700)[50:]))
print('GOE .5307 Poisson .3863')
