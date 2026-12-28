"""Seated character, millimetres. Input: original 960x1280 portrait."""
from pathlib import Path
import sys, numpy as np
from math import *
from PIL import Image,ImageDraw
tools=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(tools/'export'))
from glb import export
game=tools.parent/'game'
atlas=Image.new('RGB',(2048,2048))
atlas.paste(Image.open(sys.argv[1]),(0,0))
for i,col in enumerate([(76,102,128),(32,34,41),(25,20,19),(49,47,45),(198,146,119),(191,192,185)]):
 y,x=np.mgrid[:640,:512]
 f=1+.05*np.cos(x*2.7+y*.8)+.035*np.sin(y*2.4)+np.random.default_rng(i).normal(0,.036,y.shape)
 f+=.07*np.sin(23*np.sin(x*.004)+y*.071)*np.exp(-((y-490)/145)**2)
 if i==2:f+=.24*np.cos(x*.91+6*np.sin(y*.013))
 if i in (0,1):
  f[:,[3,7,504,508]]*=1.34
  f[[10,14,622,626],:]*=1.27
 atlas.paste(Image.fromarray((f[:,:,None]*col).clip(0,255).astype('uint8')),(1024+512*(i%2),640*(i//2)))
draw=ImageDraw.Draw(atlas)
for i in range(3):
 x=1290+14*i
 draw.polygon([(x,163),(x+11,163),(x+6-6*i,154-10*i),(x-4-6*i,154-10*i)],fill='#eeeeeb')
draw.text((1284,163),'adidas',fill='white')
parts={}
def loft(name,rows,mat,n=20,front=False,face=False):
 dst=parts.setdefault(name,[])
 for j,(x,y,z,w,d) in enumerate(rows):
  ring=[]
  for k in range(n+1):
   t=k/n;a=2*pi*(t-.5)
   X=w*sin(a);Z=d*cos(a);Y=y
   if face and cos(a)>0:
    Z+=exp(-(X/16)**2)*(23*exp(-((y-1255)/17)**2)+10*exp(-((y-1275)/26)**2))
    Z-=5*exp(-((abs(X)-34)/19)**2-((y-1294)/14)**2)
   u=1024+512*(mat%2)+8+496*(t if front else .59+.4*t)
   v=640*(mat//2)+9+622*(1-j/(len(rows)-1))
   if face:
    u=497+X*1.83
    v=394+(1294-y)*2.12
   ring.append(((X+x)/1000,Y/1000,(z+Z)/1000,u/2048,v/2048,0))
  if j:
   for k in range(n):dst.extend([(last[k],last[k+1],ring[k]),(ring[k],last[k+1],ring[k+1])])
  last=ring
def profile(name,rows,m,**kw):loft(name,[(0,y,z,w,d) for y,w,d,z in rows],m,**kw)
profile('Sweater',[(547,158,114,52),(577,171,126,56),(611,174,126,55),(636,183,138,52),(653,170,121,54),(672,181,137,51),(709,176,129,51),(770,173,124,49),(825,187,128,46),(890,198,128,42),(954,207,118,36),(1009,215,106,32),(1041,198,93,30),(1067,144,82,28),(1089,93,76,27),(1095,77,68,28)],0,n=36,front=True)
profile('Collar',[(1082,96,79,27),(1099,88,76,27),(1104,78,71,27)],0)
profile('Neck',[(1060,77,69,28),(1135,65,66,33),(1227,69,73,37)],4)
profile('Head',[(1163,14,29,100),(1174,43,59,76),(1190,61,79,55),(1212,73,91,46),(1232,79,96,42),(1248,84,97,40),(1257,86,98,40),(1268,87,98,40),(1282,88,99,39),(1296,89,99,38),(1312,88,102,37),(1333,87,104,35),(1360,84,99,35),(1385,72,86,35),(1405,57,65,35),(1416,16,24,35)],4,n=48,face=True)
profile('Hair',[(1323,86,103,34),(1362,94,112,29),(1390,86,103,29),(1421,63,76,29),(1438,28,40,30),(1441,2,2,30)],2,n=36)
for i in range(24):
 a=i*pi/12
 h=1330-44*(1-cos(a))+7*sin(3*a)+5*cos(7*a)
 loft('Hair',[(86*sin(a+.13),h,37+101*cos(a+.13),10,8),(86*sin(a+.08),h+26,37+101*cos(a+.08),17,18),(77*sin(a),1389,31+89*cos(a),27,29),(47*sin(a),1424,33+57*cos(a),27,32),(4*sin(a),1433,34+5*cos(a),12,12)],2,10,True)
for s in (-1,1):
 def side(name,rows,m,n=16):loft(name,[(s*x,y,z,w,d) for x,y,z,w,d in rows],m,n)
 side('Head',[(88,1241,39,4,6),(90,1254,39,10,16),(91,1287,38,12,17),(88,1300,40,6,9)],4)
 side('Frames',[(84,1293,86,3,53),(84,1298,86,3,53)],1,10)
 side('Sleeves',[(151,690,337,43,31),(160,710,305,47,39),(166,718,280,52,42),(176,724,253,56,47),(184,728,205,61,60),(203,733,138,65,87),(215,746,73,66,86),(216,780,59,61,78),(214,795,52,69,79),(210,819,46,61,71),(209,915,33,69,80),(199,983,31,71,84),(186,1025,30,58,73),(163,1049,28,30,54),(134,1055,29,12,19)],0,24)
 side('Hands',[(139,627,408,31,28),(140,650,393,43,48),(145,684,360,40,42),(152,712,325,32,28)],4)
 for j in range(5):
  x=104+17*j;z=416-abs(j-2)*6-(23 if j==0 else 0)
  side('Hands',[(x,575+abs(j-2)*8,z+13,5,6),(x,598+abs(j-2)*6,z+24,8,9),(x,628,z+22,9,10),(x,654,z-9,9,11)],4,9)
 side('Joggers',[(129,87,484,49,59),(131,119,484,57,64),(133,141,482,62,70),(135,158,480,53,58),(133,182,479,60,67),(131,302,466,68,74),(128,401,454,71,80),(127,437,446,78,90),(127,456,447,73,84),(126,494,428,79,103),(123,534,410,83,112),(122,571,416,72,89),(121,595,417,41,51)],1)
 side('Seat',[(99,497,211,45,188),(100,514,216,83,236),(102,551,222,96,257),(102,592,197,92,235),(96,626,135,81,161),(86,650,72,71,97)],1,28)
 side('Soles',[(134,2,552,57,138),(134,21,552,63,146),(134,31,552,62,145)],5)
 side('Shoes',[(134,30,552,62,145),(134,65,545,61,142),(134,77,527,58,120),(134,107,490,55,78),(134,131,482,52,65)],3)
 for i in range(4):side('Laces',[(134,80+i*7,608-i*16,34,5),(134,84+i*7,608-i*16,34,5)],5,10)
export(game/'models/Sergey.glb',parts,atlas)

# Unpowered coloured glass, moulded sockets, cable and hooks.
parts={}
palette=[(31,29,25),(67,59,48),(202,45,33),(21,142,121),(242,160,40),(59,101,181),(214,203,159)]
swatches=Image.new('RGB',(512,512))
for i,c in enumerate(palette):
 for j in range(64):
  f=.85+.16*cos(j*.12)+.12*(j in [15,16,17])
  ImageDraw.Draw(swatches).line((64*i+j,0,64*i+j,511),fill=tuple(min(255,int(v*f)) for v in c))
def sweep(key,points,axis,mat,n):
 dst=parts.setdefault(key,[])
 for j,(p,r) in enumerate(points):
  ring=[]
  for k in range(n+1):
   t=2*pi*k/n
   a,b=axis
   ring.append((*((p+r*(sin(t)*a+cos(t)*b))*.001),(64*mat+3+58*k/n)/512,.02+.96*j/len(points),0))
  if j:
   for k in range(n):dst.extend([(last[k],last[k+1],ring[k]),(ring[k],last[k+1],ring[k+1])])
  last=ring
X,Y,Z=np.eye(3)
anchors=np.array([[-2960,2440,2940],[0,2450,2940],[2920,2460,2940],[2920,2500,40],[2920,2530,-2840],[90,2690,-1800],[-2880,2540,-200],[-200,2690,1220],[2920,2460,2940]])
for j,(a,b) in enumerate(zip(anchors,anchors[1:])):
 d=b-a
 across=np.cross(Y,d);across/=np.linalg.norm(across)
 def pos(t):return a+d*t-Y*4*t*(1-t)*(96 if j<4 else 158)
 sweep('Cord',[(pos(t),5) for t in np.linspace(0,1,29)],(Y,across),0,6)
 count=round(np.linalg.norm(d)/356)
 for k in range(count):
  p=pos((k+.5)/count)
  def piece(key,profile,m):
   sweep(key,[(p+Y*h+X*h*.11*sin(k*7+j),r) for h,r in profile],(X,Z),m,12)
  piece('Sockets',[(-46,14),(-44,18),(-38,18),(-37,15),(-32,16),(-12,16),(-4,8),(3,6)],0)
  piece('Bulbs',[(-105,.4),(-102,12),(-94,21),(-81,26),(-69,24),(-57,17),(-44,13)],2+(k+j*3)%5)
  piece('Brass',[(-49,14),(-45,16),(-43,15)],1)
export(game/'models/Garland.glb',parts,swatches)
