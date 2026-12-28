import numpy as np, math, json
from PIL import Image, ImageDraw, ImageFilter
import sys
sys.path.insert(0,'.')
HW,HH=1217,590
SS=3
src=Image.open('scene_full.png').convert('RGB')

# traced outline (strip coordinates)
TOP=[(350,206),(500,192),(714,186),(846,181)]
RIGHT=[(846,181),(821,201),(800,229),(782,265),(768,308),(757,344),(746,379),(732,409),(714,420)]
BOTTOM=[(0,490),(71,487),(143,485),(214,482),(286,478),(357,469),(407,460),(457,452),(500,458),(543,461),(607,454),(679,439),(714,420)]
LEFT=[(350,206),(307,233),(271,258),(236,288),(211,319),(196,347),(155,372),(103,392),(52,416),(10,440),(0,449),(0,490)]
OCC=[]

def curve(pts):
    p=np.array(pts,float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];d/=d[-1]
    def f(t):
        t=np.clip(t,0,1);return np.stack([np.interp(t,d,p[:,0]),np.interp(t,d,p[:,1])],-1)
    return f
T,R,B,L=map(curve,(TOP,RIGHT,BOTTOM,LEFT))
P00,P10,P01,P11=map(np.array,((350,206),(846,181),(0,490),(714,420)))
def coons(u,v):
    u=u[...,None];v=v[...,None]
    return ((1-v)*T(u[...,0])+v*B(u[...,0])+(1-u)*L(v[...,0])+u*R(v[...,0])
            -((1-u)*(1-v)*P00+u*(1-v)*P10+(1-u)*v*P01+u*v*P11))

def outline_poly():
    pts=[tuple(p) for p in T(np.linspace(0,1,40))]
    pts+=[tuple(p) for p in R(np.linspace(0,1,60))]
    pts+=[tuple(p) for p in B(np.linspace(1,0,60))]
    pts+=[tuple(p) for p in L(np.linspace(1,0,60))]
    return pts

def mask_alpha(feather=0.0):
    big=Image.new('L',(HW*SS,HH*SS),0)
    d=ImageDraw.Draw(big)
    d.polygon([(x*SS,y*SS) for x,y in outline_poly()],fill=255)
    return big.resize((HW,HH),Image.LANCZOS)

def shade(u,v):
    s=np.ones_like(u)
    s*=1-0.38*np.clip(1-v/0.10,0,1)                 # shadow just under the rollers
    s*=1-0.28*np.clip((u-0.82)/0.18,0,1)*np.clip(v*1.6,0,1)  # curl on the right edge
    s*=1-0.10*np.clip((v-0.75)/0.25,0,1)
    sheen=0.20*np.exp(-((v-0.28-0.32*u)/0.075)**2)  # glossy highlight band
    return s,sheen

def warp(art,border=0.028):
    A=np.asarray(art.convert('RGB').resize((1600,1000),Image.LANCZOS),np.float32)
    h,w=A.shape[:2]
    uu,vv=np.meshgrid(np.linspace(0,1,w),np.linspace(0,1,h))
    xy=coons(uu,vv)                 # h,w,2
    s,sheen=shade(uu,vv)
    # white margin around the artwork
    inner=(uu>border)&(uu<1-border*0.9)&(vv>border*1.6)&(vv<1-border*1.6)
    base=np.where(inner[...,None],A,np.array([246,247,250],np.float32))
    col=np.clip(base*s[...,None]+sheen[...,None]*255,0,255)
    X=np.round(xy[...,0]*SS).astype(int);Y=np.round(xy[...,1]*SS).astype(int)
    ok=(X>=0)&(X<HW*SS)&(Y>=0)&(Y<HH*SS)
    canvas=np.zeros((HH*SS,HW*SS,3),np.uint8);cov=np.zeros((HH*SS,HW*SS),np.uint8)
    canvas[Y[ok],X[ok]]=col[ok].astype(np.uint8);cov[Y[ok],X[ok]]=255
    ci=Image.fromarray(canvas);cv=Image.fromarray(cov).filter(ImageFilter.MaxFilter(5))
    # fill holes: dilate colours by blurring where covered
    arr=np.asarray(ci,np.float32);m=(np.asarray(cv)>0).astype(np.float32)
    from PIL import ImageChops
    k=np.asarray(Image.fromarray((arr).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)),np.float32)
    arr=np.where((np.asarray(Image.fromarray(cov))>0)[...,None],arr,k)
    out=Image.fromarray(arr.astype(np.uint8)).resize((HW,HH),Image.LANCZOS)
    return out

def with_alpha(rgb):
    a=mask_alpha()
    o=rgb.convert('RGBA');o.putalpha(a);return o

if __name__=='__main__':
    import os
    out='out3';os.makedirs(out,exist_ok=True)
    arts={'cmy':'art_cmy.png','perfume':'art_perfume.png','forest':'art_forest.png','gala':'art_gala.png'}
    # 0: original cutout
    L0=src.convert('RGBA');L0.putalpha(mask_alpha());L0.save(f'{out}/p0.webp',quality=92,method=6)
    # blank paper
    blank=Image.new('RGB',(1600,1000),(246,247,250));warp(blank,border=0).convert('RGBA')
    b=warp(blank,border=0);with_alpha(b).save(f'{out}/blank.webp',quality=92,method=6)
    for i,(k,f) in enumerate(arts.items(),1):
        with_alpha(warp(Image.open(f))).save(f'{out}/p{i}.webp',quality=90,method=6)
    print('ok')
