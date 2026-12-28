import numpy as np, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
W,H=1600,1000
def font(name,size):
    for p in (f'C:/Windows/Fonts/{name}',):
        try: return ImageFont.truetype(p,size)
        except Exception: pass
    return ImageFont.load_default()

def vgrad(size,stops):
    w,h=size;a=np.zeros((h,w,3),np.float32);ys=np.linspace(0,1,h)
    for c in range(3):
        a[:,:,c]=np.interp(ys,[s[0] for s in stops],[s[1][c] for s in stops])[:,None]
    return Image.fromarray(a.astype(np.uint8))

def abstract_cmy():
    # soft overlapping cyan/magenta/yellow ribbons on white (subtractive mix)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    base=np.ones((H,W,3),np.float32)
    def band(cy,amp,freq,ph,thick,color,soft=40):
        c=cy+amp*np.sin(xx/W*2*math.pi*freq+ph)+0.25*amp*np.sin(xx/W*2*math.pi*freq*2.3+ph*1.7)
        d=np.abs(yy-c)
        m=np.clip((thick-d)/soft,0,1)[:,:,None]
        col=np.array(color,np.float32)/255
        return m,col
    out=base.copy()
    for (cy,amp,fr,ph,th,col) in [(380,170,1.1,0.4,150,(0,169,223)),(520,190,1.3,2.2,140,(236,0,140)),(640,160,0.9,4.0,150,(255,210,0)),(260,90,1.6,5.0,50,(236,0,140))]:
        m,col=band(cy,amp,fr,ph,th,col)
        out=out*(1-0.8*m*(1-col))   # multiply blend
    # soft light background wash
    wash=vgrad((W,H),[(0,(255,255,255)),(1,(238,244,252))])
    out=out*(np.asarray(wash,np.float32)/255)
    img=Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))
    d=ImageDraw.Draw(img);f=font('arialbd.ttf',64)
    d.text((90,860),'PRINT IN COLOUR',font=f,fill=(16,19,51))
    return img

def perfume():
    img=vgrad((W,H),[(0,(32,18,34)),(.55,(86,40,66)),(1,(18,10,22))]).convert('RGB')
    d=ImageDraw.Draw(img,'RGBA')
    # soft spotlight
    sp=Image.new('L',(W,H),0);ImageDraw.Draw(sp).ellipse((350,60,1250,960),fill=140);sp=sp.filter(ImageFilter.GaussianBlur(160))
    img=Image.composite(Image.new('RGB',(W,H),(214,150,150)),img,sp.point(lambda v:int(v*.55)))
    d=ImageDraw.Draw(img,'RGBA')
    # bottle
    bx,by,bw,bh=560,360,300,470
    # glass body gradient
    body=Image.new('RGBA',(bw,bh),(0,0,0,0));bd=ImageDraw.Draw(body)
    for x in range(bw):
        t=x/bw;sh=0.55+0.45*math.sin(t*math.pi)
        col=(int(235*sh),int(170*sh),int(175*sh),235)
        bd.line((x,0,x,bh),fill=col)
    mask=Image.new('L',(bw,bh),0);ImageDraw.Draw(mask).rounded_rectangle((0,0,bw-1,bh-1),radius=46,fill=255)
    body.putalpha(ImageChops.multiply(body.getchannel('A'),mask))
    img.paste(body,(bx,by),body)
    d.rounded_rectangle((bx+30,by+40,bx+bw-30,by+bh-40),radius=28,fill=(250,205,200,70))   # liquid
    d.rounded_rectangle((bx+bw*0.15,by+30,bx+bw*0.22,by+bh-50),radius=8,fill=(255,255,255,120))  # highlight
    # label
    d.rectangle((bx+60,by+170,bx+bw-60,by+300),fill=(250,240,232,235))
    d.text((bx+bw/2,by+215),'LUMIÈRE',font=font('georgia.ttf',34),fill=(70,30,50),anchor='mm')
    d.text((bx+bw/2,by+262),'PARIS',font=font('georgia.ttf',20),fill=(120,70,80),anchor='mm')
    # neck + cap
    d.rectangle((bx+110,by-28,bx+bw-110,by+6),fill=(212,175,110,255))
    d.rounded_rectangle((bx+80,by-130,bx+bw-80,by-28),radius=14,fill=(222,186,120,255))
    d.rounded_rectangle((bx+96,by-122,bx+118,by-40),radius=6,fill=(255,240,200,160))
    # reflection / floor line
    d.ellipse((bx-80,by+bh-20,bx+bw+80,by+bh+50),fill=(0,0,0,110))
    d.text((W/2,120),'LUMIÈRE',font=font('georgia.ttf',96),fill=(238,204,160),anchor='mm')
    d.text((W/2,200),'EAU DE PARFUM',font=font('georgia.ttf',34),fill=(220,190,170),anchor='mm')
    d.text((W/2,935),'The new signature fragrance',font=font('georgiai.ttf',38),fill=(238,204,160),anchor='mm')
    return img

def forest():
    return Image.open('forest.jpg').convert('RGB').resize((W,H),Image.LANCZOS)

def gala():
    img=vgrad((W,H),[(0,(8,22,70)),(.6,(12,40,110)),(1,(6,14,48))]).convert('RGB')
    d=ImageDraw.Draw(img,'RGBA')
    gold=(222,178,84)
    # radial glow
    gl=Image.new('L',(W,H),0);ImageDraw.Draw(gl).ellipse((300,150,1300,900),fill=120);gl=gl.filter(ImageFilter.GaussianBlur(150))
    img=Image.composite(Image.new('RGB',(W,H),(40,86,190)),img,gl.point(lambda v:int(v*.5)))
    d=ImageDraw.Draw(img,'RGBA')
    for off,wd in ((40,5),(64,2)):
        d.rectangle((off,off,W-off,H-off),outline=gold+(255,),width=wd)
    for cx,cy in ((40,40),(W-40,40),(40,H-40),(W-40,H-40)):
        d.ellipse((cx-16,cy-16,cx+16,cy+16),fill=gold+(255,))
    d.text((W/2,230),'ABU DHABI  ·  2027',font=font('georgia.ttf',44),fill=gold,anchor='mm')
    d.line((W/2-260,285,W/2+260,285),fill=gold+(255,),width=3)
    d.text((W/2,440),'ANNUAL',font=font('georgia.ttf',120),fill=(245,232,200),anchor='mm')
    d.text((W/2,590),'GALA NIGHT',font=font('georgia.ttf',150),fill=gold,anchor='mm')
    d.line((W/2-260,690,W/2+260,690),fill=gold+(255,),width=3)
    d.text((W/2,770),'An evening of music, dinner and celebration',font=font('georgiai.ttf',46),fill=(232,220,190),anchor='mm')
    d.text((W/2,860),'SATURDAY · 8 PM',font=font('georgia.ttf',40),fill=gold,anchor='mm')
    return img

if __name__=='__main__':
    for n,f in (('cmy',abstract_cmy),('perfume',perfume),('forest',forest),('gala',gala)):
        f().save(f'art_{n}.png')
    # contact sheet
    s=Image.new('RGB',(1600,500),'white')
    for i,n in enumerate(('cmy','perfume','forest','gala')):
        s.paste(Image.open(f'art_{n}.png').resize((400,250)),(i*400,0))
    s.save('arts.jpg')
