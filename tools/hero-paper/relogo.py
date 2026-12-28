"""Replace the generated logos on the product sprites with the original Print Hub logo.
Run from client/public/images/home/fx. Needs tools/hero-paper/sprite-originals (untouched extracts from the atlas)."""
import numpy as np, cv2, shutil
from PIL import Image
base='../../'
def logo(name):
    im=Image.open(base+name).convert('RGBA');return im.crop(im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox())
dark=logo('logo.png');light=logo('logo-light.png')
def run(p,bbox,thr,lg,center,h,rot):
    shutil.copy('../../../../../tools/hero-paper/sprite-originals/'+p+'.orig.png',p+'.png')
    im=Image.open(p+'.png').convert('RGBA');a=np.asarray(im).copy();rgb=a[...,:3]
    x0,y0,x1,y1=bbox;reg=rgb[y0:y1,x0:x1].astype(np.float32);med=np.median(reg.reshape(-1,3),axis=0)
    full=np.zeros(rgb.shape[:2],np.uint8);full[y0:y1,x0:x1]=(np.abs(reg-med).sum(2)>thr)*255
    full=cv2.dilate(full,np.ones((7,7),np.uint8));full=((full>0)&(a[...,3]>200)).astype(np.uint8)*255
    inp=cv2.cvtColor(cv2.inpaint(cv2.cvtColor(np.ascontiguousarray(rgb),cv2.COLOR_RGB2BGR),full,7,cv2.INPAINT_TELEA),cv2.COLOR_BGR2RGB)
    out=Image.fromarray(np.dstack([inp,a[...,3]]),'RGBA')
    L=lg.copy();L=L.resize((int(L.width*h/L.height),h),Image.LANCZOS).rotate(rot,expand=True,resample=Image.BICUBIC)
    layer=Image.new('RGBA',out.size);layer.paste(L,(int(center[0]-L.width/2),int(center[1]-L.height/2)),L);out.alpha_composite(layer);out.save(p+'.png')
run('gifts/lid',(95,65,300,160),60,dark,(186,108),62,-6)
run('apparel/shirt-printed',(220,50,315,112),60,light,(266,80),50,0)
run('stationery/card',(48,40,222,128),70,dark,(130,86),70,-11)
run('stationery/stack',(50,38,222,112),70,dark,(132,72),58,-8)
run('gifts/open-box',(122,88,215,150),60,light,(168,119),52,-3)
