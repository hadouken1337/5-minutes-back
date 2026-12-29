"""Shared school furniture, school lab and enamel ceiling fittings."""
from pathlib import Path
src=Path(__file__).with_name('apartment47.py').read_text('utf-8-sig')
exec(src.split("texture('oak'")[0])
texture('oak',[183,124,69],grain,.48)
texture('wall',[208,203,177],fine*7+noise(17,21)*6)
texture('rail',[68,77,75],fine*7,.46,.32)
texture('slate',[37,68,57],noise(8,21)*8+fine*6)
texture('white',[238,232,204],fine*4,.42)
exec(src[src.index('names=[m'):src.index('# Cabinetry')])
node='lab'
for j in range(24):
 box(0,-.045,j*.42-5,8,.09,.418,'oak',.002,0xb79f91)
box(0,3.28,0,8,.16,10.6,'wall')
for s in [-1,1]:
 for y,h,c in [(.65,1.3,0x82c9bb),(2.25,1.9,0xffffff)]:
  box(0,y,s*5,8,h,.13,'wall',.002,c)
  box(s*4,y,0,.13,h,10,'wall',.002,c)
 for z in [-3,0,3]:
  box(s*1.6,3.14,z,.42,.09,1.6,'rail')
  for i in [-1,1]:box(s*1.6+i*.09,3.08,z,.06,.05,1.5,'white')
  box(-3.89,1.9,z,.14,2.24,2.56,'white')
  for y in [1.73,2.73]:
   for i in [-1,0,1]:box(-3.81,y,z+i*.81,.04,1.59 if y<2 else .32,.75,'white',.003,0xb5d5eb)
  box(-3.78,.82,z,.36,.065,2.7,'white')
  for i in range(13):box(-3.79,.4,z-.96+.16*i,.21,.6,.11,'wall',.026)
for x in [-1.4,0,1.4]:
 box(x,1.62,-4.83,1.4,1.38,.13,'rail')
 box(x,1.62,-4.76,1.35,1.33,.034,'slate')
box(0,.91,-4.71,4.24,.05,.22,'oak')
for i in range(4):box(.32+i*.09,.95,-4.67,.065,.016,.018,'white')
# Demonstration bench and reagent rack
box(0,.42,-3.49,3.8,.84,.68,'oak')
box(0,.87,-3.49,3.9,.062,.76,'rail')
for i in range(6):
 x=-1.56+i*.625
 box(x,.438,-3.14,.607,.755,.028,'oak',.006,0xd3beaa)
 box(x+.216,.721,-3.112,.093,.017,.041,'rail')
for i in range(11):
 x=-1.59+i*.265;z=-3.37-.22*(i%2)
 lathe(x,.901,z,[(0,0),(.056,0),(.06,.013),(.06,.15),(.028,.178),(.028,.212),(0,.212)],'oak',[0x693d24,0x405441,0x7d4929][i%3])
 lathe(x,.901,z,[(.061,.042),(.061,.115)],'white')
 lathe(x,.901,z,[(.032,.201),(.032,.233),(0,.233)],'rail')
for x in [-1.14,1.35]:
 box(x,.92,-3.46,.21,.038,.25,'rail')
 lathe(x,.94,-3.46,[(.009,0),(.009,.623),(0,.623)],'rail')
 box(x+.094,1.38,-3.46,.217,.024,.026,'rail')
 lathe(x+.19,1.06,-3.46,[(0,0),(.09,.01),(.091,.027),(.021,.19),(.018,.343),(.024,.35)],'white',0x84bccc)
for i in range(6):
 z=-4+i*1.63
 box(3.84,1.086,z,.18,2.17,1.57,'oak')
 for j in range(5):box(3.62,.24+j*.42,z,.48,.034,1.56,'oak')
 for side in [-1,1]:box(3.61,1.09,z+side*.78,.47,2.18,.043,'oak')
 for j in range(3):
  for k in range(9):box(3.59,.817+j*.42,z-.54+.128*k,.269,.274+.013*(k%4),.112,'wall',.003,[0x88392c,0x374443,0x41596a,0xac9458][(k+j+i)%4])
node='desk'
box(0,.75,0,1.66,.054,.618,'oak',.012)
box(0,.718,0,1.64,.018,.605,'rail')
box(0,.51,-.238,1.45,.31,.028,'oak')
for s in [-1,1]:
 for z in [-.218,.218]:box(.74*s,.37,z,.037,.7,.038,'rail')
 box(.74*s,.033,0,.05,.052,.59,'rail')
 X=.405*s
 box(X,.446,.559,.405,.036,.382,'oak',.016)
 box(X,.78,.755,.398,.157,.028,'oak',.012)
 for d in [-1,1]:
  box(X+.164*d,.407,.734,.025,.805,.025,'rail')
  box(X+.164*d,.216,.416,.025,.43,.025,'rail')
  box(X+.164*d,.406,.568,.032,.032,.36,'rail')
box(-.32,.785,.04,.32,.014,.225,'white',.003)
box(-.32,.795,.04,.004,.004,.22,'rail',.001)
box(-.05,.785,.07,.012,.013,.155,'rail',.005)
exec(src[src.index("for node in ['interior'"):].replace("['interior','kettle']","['lab','desk']").replace('apartment47.glb','chemistry.glb'))
