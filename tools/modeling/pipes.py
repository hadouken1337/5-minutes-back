"""Winter field outfit, fitted to the existing red47 portrait. Hip origin, Y along spine."""
from pathlib import Path
src=Path(__file__).with_name('apartment47.py').read_text('utf-8-sig')
exec(src.split("texture('oak'")[0])
def cloth(name,c,pattern=0):
 texture(name,c,weave*1.6+fine*6+noise(17,21)*8+pattern,.94)
cloth('parka',[153,36,32],noise(5,9)*12)
cloth('rig',[101,94,63],noise(41,32)*6)
cloth('field',[93,88,67],(noise(10,12)>.21)*28-(noise(14,18)>.13)*33-17*(noise(39,44)>.39))
cloth('knit',[32,31,34],np.sin(x*.45)*9)
cloth('boot',[166,94,44],noise(21,21)*11)
cloth('patch',[212,204,186])
exec(src[src.index('names=[m'):src.index('# Cabinetry')])
def sweep(m,path,n=26,c=0xffffff,fold=.025):
 pts=np.array([p[:3] for p in path],float)
 tang=np.gradient(pts,axis=0);tang/=np.linalg.norm(tang,axis=1)[:,None]
 rings=[]
 for i,((X,Y,Z,w,d),t) in enumerate(zip(path,tang)):
  axis=np.cross(t,[0,0,1] if abs(t[2])<.98 else [0,1,0])
  axis/=np.linalg.norm(axis);b=np.cross(axis,t)
  rings.append([pts[i]+(axis*w*sin(a)+b*d*cos(a))*(1+fold*(sin(a*6+i)+.8*cos(4*a-2*i))) for a in np.linspace(0,2*pi,n+1)])
 grid(rings,m,c,rev=path[-1][1]<path[0][1])
node='chest'
sweep('parka',[(0,h,z,w,d) for h,w,d,z in [(-.14,.176,.107,0),(-.132,.214,.149,0),(-.109,.216,.153,0),(-.07,.21,.14,0),(.03,.201,.154,0),(.074,.21,.156,0),(.11,.193,.149,0),(.19,.198,.15,0),(.26,.207,.158,0),(.38,.221,.143,0),(.431,.226,.139,0),(.482,.243,.134,0),(.53,.206,.11,0),(.562,.131,.098,0),(.58,.062,.071,0)]],44)
for h in [-.06,.04,.16,.29,.405,.49]:
 box(-.021,h,.154,.023,.023,.015,'knit',.005)
wire([(.012,-.11,.151),(.015,.23,.162),(.056,.41,.154),(.09,.526,.104)],.005,'rig',0xb7af89)
sweep('parka',[(0,.46,-.04,.2,.11),(0,.534,-.013,.187,.134),(0,.561,0,.151,.146),(0,.59,0,.109,.089)],36,0xc0adad,.08)
for s in [-1,1]:
 wire([(s*.172,.345,.115),(s*.16,.257,.153)],.006,'knit')
 for y0 in [.099,.425]:box(s*.135,y0,.143,.078,.073,.028,'rig',.006,0xa89b8c)
 grid([[(s*.134+j*.033,y0,z) for j in np.linspace(-1,1,6)] for y0,z in [(.104,.152),(.25,.156),(.43,.16),(.51,.13),(.555,.073),(.552,-.05)]],'rig')
 for h in [.36,.411,.46]:box(s*.134,h,.164,.063,.01,.009,'knit')
box(0,.176,.153,.43,.128,.045,'rig',.009)
for i in [-1,0,1]:
 X=i*.132
 box(X,.192,.204,.123,.155,.09,'rig',.016,soft=True)
 box(X,.244,.245,.126,.069,.03,'rig',.012,0xdedacc,soft=True)
 box(X,.182,.255,.029,.08,.008,'rig',.003,0x948878)
 box(X,.173,.264,.04,.026,.014,'knit',.004)
node='hat'
sweep('knit',[(0,h,-.005,r,d) for h,r,d in [(.118,.099,.111),(.121,.108,.122),(.162,.108,.121),(.166,.104,.116),(.199,.096,.102),(.226,.082,.084),(.244,.052,.059),(.253,.001,.001)]],44,fold=.012)
box(.039,.145,.112,.049,.036,.009,'patch',.002)
box(.039,.145,.118,.026,.022,.005,'knit',.002)
for s in [-1,1]:
 node='glove'+str(s)
 sweep('knit',[(0,.018,0,.035,.034),(0,-.013,0,.042,.034),(0,-.066,0,.049,.029),(0,-.092,0,.04,.018)])
 for j in range(4):
  X=(j-1.5)*.021;Y=-.16+.011*abs(j-1)
  sweep('knit',[(X,-.072,0,.013,.018),(X,-.11,0,.012,.014),(X,Y,.018,.01,.011),(X,Y-.008,.021,.001,.001)],10)
 sweep('knit',[(-s*.033,-.027,0,.02,.018),(-s*.059,-.07,.02,.016,.018),(-s*.055,-.099,.033,.005,.006)],12)
 node='arm'+str(s)
 sweep('parka',[(s*X,Y,Z,w,w*.96) for X,Y,Z,w in [(.167,.505,0,.028),(.219,.476,0,.078),(.231,.44,0,.087),(.256,.362,-.013,.078),(.298,.27,-.031,.076),(.31,.23,-.032,.084),(.32,.204,-.036,.068),(.335,.172,-.04,.076),(.366,.095,-.055,.067),(.386,.014,-.072,.061),(.395,-.016,-.079,.066),(.4,-.052,-.08,.054),(.402,-.054,-.082,.031)]],28,fold=.045)
 node='legs'
 knee=np.array([s*.152,-.463,.008] if s<0 else [.39,-.255,.27])
 ankle=np.array([-.16,-.875,.003] if s<0 else [.07,-.537,.086])
 path=[]
 for i in range(27):
  t=i/13
  P=np.array([s*.101,0,0])*(1-t)+knee*t if t<=1 else knee*(2-t)+ankle*(t-1)
  w=np.interp(t,[0,.36,.91,1,1.35,1.8,1.93,2],[.106,.108,.083,.086,.084,.061,.075,.05])+.005*sin(21*t)
  path.append((*P,w,w*1.08))
 sweep('field',path,28,fold=.068)
 X,Y,Z=ankle
 for m,h,c in [('knit',-.112,0xffffff),('boot',-.075,0xffffff)]:
  box(X,Y+h,Z+.065,.141,.04 if m=='knit' else .087,.303,m,.018,c,soft=True)
 sweep('boot',[(X,Y+.084,Z,.061,.059),(X,Y+.066,Z,.069,.075),(X,Y-.055,Z+.016,.074,.09)])
 for j in range(6):
  wire([(X-.034,Y+.065-j*.017,Z+.063),(X,Y+.05-j*.017,Z+.082),(X+.034,Y+.06-j*.017,Z+.067)],.003,'knit')
exec(src[src.index("for node in ['interior'"):].replace("['interior','kettle']","dict.fromkeys(k[0] for k in parts)").replace('apartment47.glb','pipes.glb'))
