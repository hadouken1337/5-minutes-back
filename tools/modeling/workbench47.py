"""Shared apartment material library and batched glTF writer."""
from pathlib import Path
src=Path(__file__).with_name('apartment47.py').read_text('utf-8-sig')
exec(src.split('# Cabinetry')[0])
def wood(x,y,z,w,h,d):
    box(x,y,z,w,h,d,'walnut',.005,0xffa19a)
wood(0,.70,0,1.56,.04,.65)
wood(0,.365,-.297,1.48,.63,.018)
for x in [-.747,.747]:
    wood(x,.352,0,.03,.69,.61)
    for y in [.095,.378,.66]:
        for z in [-.22,.22]:box(x*1.022,y,z,.004,.012,.012,'steel',.002)
for y in [.07,.365]:wood(0,y,0,1.47,.028,.60)
wood(-.17,.213,0,.024,.26,.58)
ao(0,.012,0,1.17,.61)
ao(.034,.722,.17,.42,.26)
ao(-.43,.723,.05,.41,.29)
for y,h,w in [(.798,.153,.46),(.908,.061,.47)]:
    box(-.43,y,.04,w,h,.28,'poly',.013,0x405045)
for x in [-.625,-.235]:
    box(x,.835,.04,.018,.212,.29,'poly',.004,0x26312c)
    box(x,.87,.193,.05,.072,.012,'steel',.004,0x89857a)
    box(x,.869,.203,.029,.037,.01,'steel',.003)
wire([(-.52,.933,.04),(-.52,.986,.04),(-.34,.986,.04),(-.34,.933,.04)],.011,'poly',0x232524)
for i in range(4):
    wire([(-.12+.099*cos(t*.2),.73+.009*i,-.126+.078*sin(t*.2)) for t in range(33)],.005,'poly',0x191b1d)
for s in [-1,1]:
    wire([(.42,.731,.14+s*.037),(.534,.731,.14+s*.012)],.011,'poly',0xa13722)
    wire([(.534,.731,.14+s*.012),(.565,.731,.14),(.613,.731,.14-s*.01)],.007)
for i in range(3):box(.32,.107+i*.038,.02,.312,.036,.34,'paper',.003,0xb69b77)
for i in range(6):lathe(-.55+i*.035,.38,.16,[(.014,0),(.014,.028),(.011,.033)],'steel')
exec(src[src.index("for node in ['interior'"):].replace("['interior','kettle']","['interior']").replace('apartment47.glb','workbench47.glb'))
