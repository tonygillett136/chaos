# Does coloured static become spirals in the excitable rule the cut test used? Run: uv run -q --with numpy --with scipy --with numba python r3_static_to_spirals.py
import numpy as np, numba as nb
from scipy.ndimage import label
src=open('../doors/n_heal.py').read();src=src[:src.index("N=160;")].replace('import numpy as np, numba as nb, json, re','');exec(src)
bark=nb.njit(bark) if not hasattr(bark,'py_func') else bark
for B in (1,4,10,20,40):
    o=[]
    for sd in range(6):
        r=np.random.default_rng(sd);n=160//B;k=lambda z:np.kron(z,np.ones((B,B)))
        u=k((r.random((n,n))<.5).astype(float));v=k(r.random((n,n))*.75)
        t=[]
        for _ in range(3): u,v=bark(u,v,1000);t.append(tips(u,v))
        o.append((t,'dead' if u.max()<.1 else 'live'))
    print('blocks of',B,'cells: tips after 20, 40, 60 time units:',o,flush=True)
