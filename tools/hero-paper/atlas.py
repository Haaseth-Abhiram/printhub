import numpy as np, cv2
from PIL import Image
import warp3 as w
CW,CH,GAP=1024,640,64          # art cell and the blank gap between prints (0.1 unit)
M=0.028                          # white margin around each print
def shade(u,v):
    return w.shade(u,v)
# --- art0: un-warp the skyline from the photo through the same sheet mesh
u=np.linspace(0.002,0.998,CW);v=np.linspace(0.002,0.998,CH)
uu,vv=np.meshgrid(u,v)
xy=w.coons(uu,vv).astype(np.float32)
photo=np.asarray(w.src,np.float32)
mapx,mapy=xy[...,0],xy[...,1]
art0=cv2.remap(photo,mapx,mapy,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
s,sheen=shade(uu.astype(np.float32),vv.astype(np.float32))
art0=np.clip((art0-sheen[...,None]*255)/s[...,None],0,255)      # remove the lighting; the shader puts it back
cells={0:Image.fromarray(art0.astype(np.uint8))}
def framed(img):
    im=img.convert('RGB').resize((int(CW*(1-2*M)),int(CH*(1-3.2*M))),Image.LANCZOS)
    cell=Image.new('RGB',(CW,CH),(246,247,250));cell.paste(im,(int(CW*M),int(CH*M*1.6)));return cell
for k,n in ((1,'cmy'),(2,'perfume'),(3,'forest'),(4,'gala')):
    cells[k]=framed(Image.open(f'art_{n}.png'))
# atlas period, top -> bottom: art4, art3, art2, art1, art0, each followed by a blank gap
atlas=Image.new('RGB',(CW,5*(CH+GAP)),(246,247,250))
for row,k in enumerate((4,3,2,1,0)):
    atlas.paste(cells[k],(0,row*(CH+GAP)))
atlas.save('atlas.webp',quality=88,method=6);print(atlas.size)
