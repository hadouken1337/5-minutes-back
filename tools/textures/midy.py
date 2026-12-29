from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]/"game/assets/midy"
from PIL import Image, ImageDraw, ImageFont
import numpy as np,random,math
random.seed(38)
rng=np.random.default_rng(42)
def save(im,n): im.save(ROOT/(n+'Mid.webp'),quality=92)
def noise(n):
 return np.array(Image.fromarray(rng.normal(130,24,(n,n)).clip(0,255).astype('uint8')).resize((512,512)),float)-130
base=184+noise(512)*.8+noise(64)*.42+noise(17)*.5
def grey(a):return Image.fromarray(a.clip(0,255).astype('uint8')).convert('RGB')
im=grey(base);d=ImageDraw.Draw(im)
for i in range(10):
 x,y=random.randrange(512),random.randrange(512)
 for j in range(14):
  u,v=x+random.randrange(-14,21),y+random.randrange(-18,20)
  d.line((x,y,u,v),'#746e6a');x,y=u,v
save(im,'sand')
im=grey(base+31);d=ImageDraw.Draw(im)
for i in range(260):
 x,y=random.randrange(512),random.randrange(512)
 d.ellipse((x,y,x+random.randrange(6,84),y+random.randrange(2,12)),random.choice(['#393832','#82786b','#5b5550']))
save(im,'birch')
im=Image.new('RGBA',(512,512));d=ImageDraw.Draw(im)
for i in range(36):
 a=random.random()*6.28;r=random.random()*180
 x,y=256+r*math.cos(a),256+r*math.sin(a)
 d.line((256,256,x,y),'#463c27',3)
 for j in range(34):
  u,v=x+random.uniform(-48,48),y+random.uniform(-48,48)
  c=random.randrange(89,255)
  d.polygon([(u-8,v-3),(u,v-9),(u+14,v+10),(u-5,v+6)],(c,c,c))
save(im,'leaf')
im=grey(209+noise(512)*.36+noise(22)*.17);d=ImageDraw.Draw(im)
for y in range(0,550,64):
 for x in range(y%128//2,550,64):
  for i in range(8):
   a=i*.785;u=x+10*math.cos(a);v=y+10*math.sin(a)
   d.ellipse((u-3,v-4,u+3,v+4),outline='#a69f95',width=2)
  d.polygon([(x-31,y),(x,y-31),(x+31,y),(x,y+31)],outline='#bfb4ab')
save(im,'wall')
for i,col in enumerate(['#632f22','#354d36','#203956','#9f4326']):
 im=Image.new('RGB',(512,160),col);d=ImageDraw.Draw(im)
 for y in [4,10,148,154]:d.line((0,y,512,y),'#dca95e',3)
 for x in (128,384):
  d.ellipse((x-48,17,x+48,136),'#c69752',outline='#fff3c9',width=3)
  d.rectangle((x-111,51,x+111,104),col,outline='#e8cc8a',width=3)
  d.text((x,78),['ЖИГУЛИ','УРАЛ','ПОЛЮС','КВАС'][i],font=ImageFont.truetype('C:/Windows/Fonts/timesbd.ttf',33),anchor='mm',fill='#fff5cf')
 save(im,'label'+str(i))
