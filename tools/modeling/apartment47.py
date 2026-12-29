"""Apartment 47. Metres, Y up. Run from any directory with numpy and Pillow."""
from pathlib import Path
import numpy as np, json,io,struct,random
from PIL import Image,ImageDraw
from math import sin,cos,pi
root=Path(__file__).resolve().parents[2]
rng=np.random.default_rng(47)
random.seed(47)
doc=dict(asset=dict(version="2.0"),bufferViews=[],accessors=[],materials=[],textures=[],images=[],nodes=[],scenes=[dict(nodes=[])],scene=0,meshes=[])
blob=bytearray()
def view(raw):
    blob.extend(bytes(-len(blob)%4))
    doc['bufferViews'].append(dict(buffer=0,byteOffset=len(blob),byteLength=len(raw)))
    blob.extend(raw)
    return len(doc['bufferViews'])-1
def acc(a,kind):
    idx=kind=='SCALAR'
    a=np.asarray(a,dtype='<u4' if idx else '<f4')
    assert np.isfinite(a).all()
    doc['accessors'].append(dict(bufferView=view(a.tobytes()),type=kind,count=len(a),componentType=5125 if idx else 5126,min=np.atleast_1d(a.min(0)).tolist(),max=np.atleast_1d(a.max(0)).tolist()))
    return len(doc['accessors'])-1
N=512
y,x=np.indices((N,N))
def noise(w,h):
    field=rng.normal(size=(h,w)).astype('f')
    # Wrap interpolation across tile boundaries without mirroring the grain.
    tiled=Image.fromarray(np.tile(field,(3,3)))
    return np.array(tiled.resize((N,N),Image.Resampling.BICUBIC,box=(w,h,2*w,2*h)))
fine=noise(N,N)
def texture(name,col,v,rough=.7,metal=0,pattern='',alpha=None):
    pic=Image.fromarray(np.clip(np.array(col)+v[:,:,None],0,255).astype('uint8'))
    d=ImageDraw.Draw(pic,'RGBA')
    if pattern=='flowers':
        rr=random.Random(137 if name=='floral' else 212)
        for t in range(10):
            # Winding stems, veins and faded bouquets on the chintz.
            path=[(t*54+13*sin(i*.058+t),i) for i in range(512)]
            d.line(path,fill=(73,53,24,85),width=2)
            for i in range(17,500,28):
                u,v=path[i]
                s=rr.choice([-1,1])
                d.polygon([(u,v),(u+6*s,v-11),(u+22*s,v-14),(u+12*s,v-3)],fill=(45,61,24,89))
                d.line([(u,v),(u+20*s,v-12)],fill=(218,170,104,144))

        for i in range(4):
            for j in range(4):
                a,b=i*128+rr.randint(48,80),j*128+rr.randint(50,76)
                for l in range(6):
                    u=a+31*sin(l*2.4);t=b+30*cos(l*2.4)
                    d.ellipse((u-8,t-16,u+8,t+16),(56,73,35,142))
                for u,t,r in [(a,b,rr.randint(12,21)),(a+26,b+15,rr.randint(7,11)),(a-22,b-19,7)]:
                    for k in range(6):
                        f=u+r*cos(k*1.047);g=t+r*sin(k*1.047)
                        d.ellipse((f-r*.73,g-r*.76,f+r*.73,g+r*.76),(191,83+9*k,74+9*k,195))
                    d.ellipse((u-r*.64,t-r*.64,u+r*.64,t+r*.64),(110,40,31,188))
                    d.arc((u-r,t-r,u+r,t+r),10,218,(250,206,149,211),3)
        p=np.array(pic).astype(float)
        pic=Image.fromarray(np.clip(p+(weave*.66+noise(24,22)*6)[:,:,None],0,255).astype('uint8'))
    if alpha is not None:pic.putalpha(Image.fromarray(np.clip(alpha,0,255).astype('uint8')))
    out=io.BytesIO();fmt='PNG' if alpha is not None else 'JPEG';pic.save(out,fmt,quality=91)
    i=len(doc['images'])
    doc['images'].append(dict(bufferView=view(out.getvalue()),mimeType='image/'+fmt.lower()))
    doc['textures'].append(dict(source=i))
    doc['materials'].append(dict(name=name,doubleSided=True,alphaMode='BLEND' if alpha is not None else 'OPAQUE',pbrMetallicRoughness=dict(baseColorTexture=dict(index=i),roughnessFactor=rough,metallicFactor=metal)))
grain=noise(95,4)*10+noise(512,6)*9+np.sin(2*pi*33/N*x+noise(8,4)*4)*4+fine*4
weave=fine*9+6*np.sin(x*2)*np.cos(y*2)+noise(70,50)*5
vines=np.cos(pi*x/32+np.sin(pi*y/32)*2)
damask=(np.cos(8*vines+np.sin(pi*y/16)*2)>0.42)*10
texture('oak',[150,89,51],grain,.39)
texture('walnut',[99,53,33],grain*.82,.42)
texture('paper',[200,179,149],fine*7+noise(25,25)*4+damask+vines*6)
for name,c in [('floor',[168,113,74]),('boards',[120,71,44])]:
    joints=(y+x//64*181)%512
    texture(name,c,grain*.77+noise(8,1)*13-(x%64==0)*47-(joints==0)*42+(x%64==1)*15,.315)
texture('tile',[151,61,44],np.where((x%128<4)|(y%128<4),-48,np.where((x%128==5)|(y%128==5),35,noise(28,30)*5+fine*4+noise(4,4)*8)),.27)
texture('floral',[164,110,79],weave,.99,pattern='flowers')
texture('oilcloth',[162,128,87],weave*.54,.28,pattern='flowers')
texture('drape',[114,29,33],weave+damask+vines*7,.98)
texture('lace',[216,219,239],weave,.91,alpha=27+damask*2+32*(x%16<2)+80*(y>390)*(np.sin(x*.16+y*.14)>.74)+50*(y>487))
texture('cloth',[235,231,227],weave+noise(7,7)*5,.99)
texture('rug',[135,85,58],weave+60*(x%128<14)-28*(x%128<6)+damask,.96)
texture('enamel',[230,219,198],fine*3+noise(16,16)*2,.29)
texture('poly',[228,222,215],fine*6+noise(10,12)*3,.54)
texture('steel',[191,184,177],noise(3,N)*7+fine*4,.31,.52)
texture('glass',[86,88,102],noise(5,6)*2,.16,.28)
texture('stone',[152,136,119],noise(230,225)*18+fine*10,.42)
texture('light',[253,251,242],fine*4,.52)
texture('contact',[12,6,6],fine*.1,alpha=155*np.maximum(0,1-((x-256)/256)**2-((y-256)/256)**2)**1.5)
names=[m['name'] for m in doc['materials']]
parts={}
node='interior'
def grid(p,m,c=0xffffff,uv=None,rev=False):
    p=np.asarray(p); h,w,_=p.shape
    if rev:p=p[:,::-1]
    if uv is None:
        u,v=np.meshgrid(np.linspace(0,1,w),np.linspace(0,1,h));uv=np.stack([u,v],2)
    a=np.arange(h*w).reshape(h,w)[:-1,:-1].ravel()
    q=parts.setdefault((node,m),[[],[],[],[],0])
    q[0].append(p.reshape(-1,3));q[1].append(uv.reshape(-1,2))
    q[2].append(np.tile((np.array([c>>16,c>>8&255,c&255])/255)**2.2,(w*h,1)))
    q[3].append(np.stack([a,a+1,a+w,a+1,a+w+1,a+w],1).ravel()+q[4]);q[4]+=w*h
def box(x,y,z,w,h,d,m='oak',r=.008,c=0xffffff,soft=False,tilt=0):
    dims=np.array([w,h,d])/2;r=min(r,dims.min()*.94)
    def axis(t):
        if not r:return [-t,t]
        if soft:return np.unique(np.r_[-t,-t+r*.34,np.linspace(-t+r,t-r,12),t-r*.34,t])
        return [-t,-t+r,t-r,t]
    for k in range(3):
        i,j=(k+1)%3,(k+2)%3
        for sign in (-1,1):
            u,v=np.meshgrid(axis(dims[i]),axis(dims[j]))
            p=np.empty((*u.shape,3));p[:,:,i]=u*sign;p[:,:,j]=v;p[:,:,k]=sign*dims[k]
            if r:
                a=np.clip(p,-dims+r,dims-r);b=p-a;p=a+b*r/np.linalg.norm(b,axis=2,keepdims=True)
            if soft:
                # Displace in object coordinates so adjoining UV islands remain welded.
                X,Y,Z=(p/dims).transpose(2,0,1)
                p[:,:,0]*=1+.048*(1-Y*Y)*(1-Z*Z)
                p[:,:,1]*=1+.081*(1-X*X)*(1-Z*Z)+.018*np.sin(12*Z+3*X)*X**6
                p[:,:,2]*=1+.065*(1-Y*Y)*(1-X*X)+.017*np.sin(14*X+2*Y)*Y**6
            if tilt:
                Y,Z=p[:,:,1].copy(),p[:,:,2].copy()
                p[:,:,1]=Y*cos(tilt)-Z*sin(tilt);p[:,:,2]=Z*cos(tilt)+Y*sin(tilt)
            a,b=(v,u) if m=="floor" or i==1 or (k==1 and w>d and m in ['oak','walnut']) else (u,v)
            scale=dict(tile=.62,paper=1.1,floor=1.38,boards=1.23,cloth=.52,floral=.69,rug=.64,oak=.78,walnut=.85).get(m,1)
            grid(p+[x,y,z],m,c,np.stack([a,b],2)/scale+[x*.76+y,z*.76])
def lathe(x,y,z,profile,m='enamel',c=0xffffff,n=32):
    grid([[(x+r*cos(a),y+t,z-r*sin(a)) for a in np.linspace(0,2*pi,n+1)] for r,t in profile],m,c)
def wire(path,r,m='steel',c=0xffffff):
    path=np.array(path);a=np.gradient(path,axis=0);a/=np.linalg.norm(a,axis=1)[:,None]
    b=np.cross(a,np.eye(3)[np.abs(a).max(0).argmin()]);b/=np.linalg.norm(b,axis=1)[:,None]
    grid([p+r*(u*np.cos(t)+v*np.sin(t)) for p,u,v in zip(path,b,np.cross(a,b)) for t in [np.linspace(0,2*pi,9)[:,None]]],m,c)
def ao(x,y,z,w,d):
    grid([[(x+i*w,y,z-j*d) for i in [-1,1]] for j in [-1,1]],'contact')
def table(x,z,w,d,y):
    box(x,y,z,w,.075,d)
    box(x,y-.07,z,w-.093,.075,d-.093,'walnut')
    for s in [-1,1]:
        for t in [-1,1]:
            a,b=x+s*(w/2-.069),z+t*(d/2-.069)
            box(a,y/2,b,.055,y,.055,'walnut');ao(a,.009,b,.125,.11)
            box(a,y+.038,b,.01,.002,.01,'steel',0)
def pad(x,y,z,w,h,d,c,rot=0,m='cloth'):
    box(x,y,z,w,h,d,m,.105,c,True,rot)
    if not rot:
        for i in [-1,1]:
            box(x,y,z+i*d*.51,w*.94,.008,.008,m,.003,c)
            box(x+i*w*.51,y,z,.008,.008,d*.92,m,.003,c)
def plate(x,y,z):
    lathe(x,y,z,[(0,0),(.09,0),(.15,.024),(.155,.032),(.152,.036),(.13,.034),(.086,.012),(0,.012)])
    lathe(x,y,z,[(.142,.035),(.145,.036)],'steel',0xe8c083)
    ao(x,y+.002,z,.21,.21)

# Cabinetry, upholstered furniture and books
dark=0x252326
for x,z,w,d in [(2.625,4.075,5.25,5.25),(1.15,7.8,2.3,2.2),(4.55,8.575,4.5,3.75)]:
    box(x,-.05,z,w,.1,d,'floor' if x>2 and z<6 else 'boards',0)
box(4.55,1.35,10.439,4.49,2.69,.019,'tile',0)
for z in [2.73,5.81]:
    box(.3,1.19,z,.6,2.38,.64,'walnut')
    box(.61,1.19,z,.04,2.28,.589)
    box(.64,1.08,z,.035,.23,.023,'steel',.007,0xd5a262)
for y in [1.66,2.04,2.38]:
    box(.2,y,4.28,.4,.055,2.55,'walnut')
    z=3.12
    while z<5.34:
        w=random.uniform(.024,.068);h=random.uniform(.187,.276)
        box(.24,y+.029+h/2,z,.2,h,w,'poly',.004,random.choice([0x843423,0x35414b,0x564137,0xeacc94,0x304943]))
        for dy in [.032,h-.011,h-.023]:box(.341,y+.029+dy,z,.002,.005,w*.8,'steel',0,0xe9c281)
        z+=w+.006
box(.58,.235,4.27,1.03,.41,2.32,'floral')
for z in [3.56,4.28,5]:
    pad(.2,.79,z,.29,.68,.699,0xb67559)
    for u in [-.17,.17]:box(.356,.79,z+u,.016,.045,.045,'walnut')
    pad(.71,.491,z,.84,.12,.697,0xffffff,0,'floral')
for z in [3.15,5.39]:box(.57,.48,z,1.05,.42,.15,'walnut',.027)
for z in [3.59,4.99]:pad(.56,.773,z,.32,.49,.59,0x43383a if z<4 else 0xb57753,.18)
box(.57,1.17,1.82,1.08,2.34,.66,'walnut')
for x in [.32,.83]:
    box(x,1.17,2.16,.495,2.26,.04)
    box(x,1.17,2.181,.463,2.22,.005,'oak',.002,0xf5ebd2)
    a=x+(.185 if x<.5 else -.185)
    wire([(a,1,2.18),(a,1,2.22),(a,1.22,2.22),(a,1.22,2.18)],.012,'steel',0xe8a951)
table(1.32,2.37,.46,.44,.47)
for x in [1.12,1.52]:box(x,.73,2.18,.047,.57,.047)
for y in [.68,.82,.96]:box(1.32,y,2.18,.42,.077,.035)
pad(1.32,.534,2.39,.38,.055,.32,0x375540)
table(4.66,3.95,.69,1.18,.765)
for i in range(4):
    box(4.66,.815+i*.027,4.34,.37,.025,.24,'poly',.004,[0x485939,0xdecfab][i%2])
    box(4.656,.815+i*.027,4.34,.369,.017,.23,'paper',.002)
for x,z,h,c in [(4.75,3.61,.34,0x925429),(4.48,3.86,.31,0x497e6d),(4.82,4.04,.27,0x883b32),(4.71,3.83,.38,0x718630)]:
    lathe(x,.804,z,[(.048,0),(.05,h*.66),(.045,h*.72),(.019,h*.81),(.019,h),(.022,h+.01),(0,h+.01)],'glass',c)
    lathe(x,.804,z,[(.051,.045),(.051,.15)],'paper')
    ao(x,.805,z,.11,.11)
for x,z,w,d in [(3.79,6.13,2.76,.98),(4.71,5.19,.92,.91)]:
    box(x,.225,z,w,.41,d,'cloth',.048,0x242025)
for x in [3.01,3.81,4.61]:
    pad(x,.485,6.015,.775,.143,.75,0x383339)
    pad(x,.739,6.49,.78,.58,.21,0x322d33,.1)
for z in [5.2,6.09]:pad(5.07,.72,z,.192,.58,.86,0x362f32)
pad(2.51,.56,6.11,.2,.39,.95,0x383136)
pad(4.66,.485,5.185,.79,.145,.88,0x383339)
for x in [2.94,4.49]:pad(x,.793,6.22,.574,.51,.28,0x987558,.28)
for a,b in [(.576,6),(.369,5.605)]:box(3.76,a,b,.66,.033 if a>.5 else .442,.78 if a>.5 else .035,'rug')
for i in range(36):
    x=3.443+i*.018
    wire([(x,.16,5.6),(x+.006,.106+.01*sin(i),5.595)],.003,'cloth',0xdeaf79)
# CRT console
for y in [.063,.35]:box(2.4,y,2.04,1.13,.052,.69)
for x in [1.91,2.89]:
    box(x,.19,2.04,.092,.29,.68,'walnut');box(x,.025,2.04,.08,.05,.6,'walnut')
box(2.4,.185,1.78,1,.28,.05,'walnut')
box(2.4,.159,2.15,.72,.135,.45,'poly',.012,dark)
box(2.36,.174,2.38,.36,.022,.015,'poly',.004,0x110e10)
for i in range(6):box(2.57+i*.028,.17,2.38,.02,.009,.012,'steel',.003)
box(2.4,.71,2.045,.86,.665,.55,'poly',.049,0x777574)
box(2.4,.72,2.322,.766,.568,.028,'poly',.013,dark)
for i in range(19):
    for x in [1.968,2.832]:box(x,.64+i*.015,2,.005,.006,.21,'poly',0,dark)
for i in range(7):box(2.36+i*.038,.407,2.327,.03,.017,.012,'poly',.004,dark)
# Workstation
table(4.16,1.96,1.8,.82,.77);table(4.715,2.85,.69,.97,.77)
for y in [1.32,1.73]:box(4.87,y,2.88,.45,.045,.86)
for z in [2.48,3.28]:box(5.03,1.28,z,.07,.95,.05,'walnut')
for i in range(6):box(4.84,1.47,2.61+i*.064,.24,.25,.056,'poly',.003,[dark,0x793939,0x46404a][i%3])
box(3.573,.918,1.94,.5,.21,.4,'poly',.023,0x393633)
box(3.573,1.04,1.94,.49,.045,.4,'poly',.012,0x878787)
box(3.573,1.118,1.765,.29,.19,.021,'enamel',.003,tilt=-.22)
box(3.573,.887,2.151,.34,.047,.047,'poly',.005,0x101010)
box(3.573,.866,2.231,.234,.006,.16,'enamel')
box(4.19,.83,1.85,.31,.043,.2,'poly',.015,dark)
box(4.19,.92,1.85,.09,.19,.09,'poly',.008,dark)
box(4.19,1.18,1.85,.72,.47,.08,'poly',.016,dark)
box(4.19,.83,2.21,.53,.04,.18,'poly',.012,dark)
box(4.83,1.07,1.91,.31,.52,.52,'poly',.014,dark)
pad(4.08,.49,2.84,.54,.12,.57,0x292426)
pad(4.08,.956,3.132,.47,.89,.124,0x262227,.12)
for side in [-1,1]:
    pad(4.08+side*.208,.953,3.136,.064,.79,.14,0x722e30,.12)
    box(4.08+side*.273,.65,2.83,.034,.29,.044,'steel')
    box(4.08+side*.273,.79,2.83,.071,.044,.32,'poly',.017,dark)
lathe(4.08,0,2.84,[(.059,.08),(.054,.22),(.031,.23),(.031,.455)],'steel')
for a in np.arange(5)*1.2566:
    x,z=4.08+.33*cos(a),2.84+.33*sin(a)
    wire([(4.08,.13,2.84),(x,.074,z)],.028,'poly',dark)
    for dx in [-.021,.021]:box(x+dx,.041,z,.037,.082,.08,'poly',.018,dark)
    ao(x,.009,z,.1,.11)
# Kitchen return, enamel stove, cooker hood, sink and doors
box(5.26,.46,10.09,3.05,.92,.699,'walnut')
box(5.25,.94,10.06,3.07,.06,.78,'stone')
for x in [6.38,5.66,4.22]:
    box(x,1.98,10.12,.7,.8,.61,'oak')
    for y,m in [(.47,'oak'),(1.98,'enamel')]:
        box(x,y,9.79 if y>1 else 9.717,.686,.79,.042,m,.012)
        z=9.772 if y>1 else 9.7
        wire([(x+.228,y-.09,z),(x+.228,y-.09,z-.047),(x+.228,y+.09,z-.047),(x+.228,y+.09,z)],.012,'steel',0x795b3e)
box(4.93,.493,9.69,.74,.925,.163,'enamel',.017)
box(4.93,.45,9.596,.63,.54,.032,'poly',.015,dark)
box(4.93,.442,9.578,.55,.44,.01,'glass')
for y in [.37,.5]:box(4.93,y,9.57,.49,.006,.004,'steel',0,0x585352)
wire([(4.64,.693,9.61),(4.64,.693,9.54),(5.22,.693,9.54),(5.22,.693,9.61)],.019)
for i in range(5):
    x=4.67+i*.13
    lathe(x,.825,9.59,[(.001,-.031),(.027,-.03),(.035,-.013),(.035,.013),(.027,.031),(0,.032)],'poly',dark)
    box(x,.843,9.554,.004,.018,.006,'enamel',0)
box(4.93,.963,10.02,.755,.028,.82,'enamel')
for x in [4.76,5.1]:
    for z in [9.814,10.196]:
        lathe(x,.978,z,[(.145,0),(.139,.014),(.12,.018),(0,.018)],'poly',dark)
box(4.93,1.76,10.07,.76,.12,.74,'steel',.019)
box(4.93,2.13,10.26,.34,.72,.36,'steel')
for i in range(4):box(5.13+i*.034,1.756,9.69,.019,.016,.026,'poly',.007,dark)
for i in range(5):plate(3.95,.971+.026*i,9.88)
box(2.75,.96,8.85,.76,1.92,.56,'enamel',.034)
for y,h in [(.4,.754),(1.37,1.139)]:
    box(3.134,y,8.85,.032,h,.554,'poly',.011,0x504b43)
    box(3.17,y,8.85,.074,h,.56,'enamel',.032)
    a=.63 if y<1 else 1.03
    wire([(3.2,a-.123,8.676),(3.25,a-.123,8.676),(3.25,a+.123,8.676),(3.2,a+.123,8.676)],.018,'steel',0x806950)
table(5.23,7.2,1.62,.79,.76)
for x in [6.3,4.18]:table(x,7.2,.42,.43,.44)
for x in [5.26,4.74]:
    plate(x,.811,7.2)
    a=x-.16
    lathe(a,.809,7,[(0,0),(.057,0),(.063,.132),(.061,.139),(.055,.138),(.052,.009),(0,.009)],'enamel',0xaa3526)
    wire([(a-.056-.039*sin(t),.882+.043*cos(t),7) for t in np.linspace(0,pi,15)],.009,'enamel',0xb43728)
    ao(a,.813,7,.108,.107)
# Cut and draped tablecloth
box(5.23,.802,7.2,1.638,.012,.807,'oilcloth',.004)
for axis,length,offset in [(0,1.638,.402),(2,.807,.818)]:
    for side in [-1,1]:
        u,v=np.meshgrid(np.linspace(-length/2,length/2,85),np.linspace(0,1,10))
        edge=(2*u/length)**8
        a=side*(offset+v*((.023+.02*np.sin(36*u))*(1-edge)+.068*edge));u=u*(1+.068*v*edge/offset*offset*2/length)
        grid(np.stack([5.23+(a if axis else u),.808-v*(.131+edge*.064+.009*np.sin(17*u)),7.2+(u if axis else a)],2),'oilcloth',uv=np.stack([u,v*.14],2))
node='kettle'
lathe(0,0,0,[(0,-.124),(.107,-.124),(.139,-.086),(.146,-.03),(.137,.046),(.095,.094),(.09,.112),(.097,.12),(.063,.136),(0,.137)])
lathe(0,0,0,[(.027,.134),(.031,.159),(0,.165)],'poly',dark)
wire([(.112*cos(t),.071+.152*sin(t),0) for t in np.linspace(0,pi,24)],.014,'poly',dark)
lathe(0,0,0,[(.094,.11),(.094,.117)],'steel',0x87623c)
for i in range(5):
    t=i*1.257
    box(.022*cos(t),.015+.022*sin(t),-.145,.024,.021,.008,'enamel',.004,0xa2332a)
wire([(-.105,0,0),(-.156,.027,0),(-.175,.083,0),(-.222,.123,0)],.034,'enamel')
node='interior'

for x,z in [(2.62,4.03),(4.58,8.41),(1.22,7.87)]:
    lathe(x,2.38,z,[(.054,.107),(.046,.154),(.026,.161),(.026,.192)],'steel',0x88603a)
    lathe(x,2.38,z,[(.042,.277),(.077,.305),(.079,.318)],'steel',0x795b3e)
# Layered blocks and crowns outside the real openings. Bright surfaces use the unlit night material.
def citypanel(side,base,u,y,w,h,t,c):
    def point(a,b):
        return (base-t,b,a) if side else (a,b,base+t)
    grid([[point(u+w*i,y+h*j) for i in [-.5,.5]] for j in [-.5,.5]],'light',c)
city=random.Random(127)
for side,base,centre in [(False,-14,2),(True,21,5)]:
    citypanel(side,base,centre,0,55,34,-4,0x263e63)
    for i in range(6):
        a=centre-20.4+i*8.15
        dep=city.uniform(-2.1,2.4)
        top=city.uniform(2.4,6.3)
        citypanel(side,base,a,top-6.5,8,13,dep,0x111f34 if i%2 else 0x18263b)
        citypanel(side,base,a-1.6,top+.19,2,.4,dep,0x111d2a)
        citypanel(side,base,a+1.23,top+.47,.045,1.2,dep,0x121f35)
        for j in range(10):
            for k in range(8):
                A=a-3.57+j*.79;B=top-.6-k*1.14
                tint=city.choice([0x293853,0x141d2e,0x0b1528,0x1e2b43,0x0b1424,0x455679,0xe6a66f,0x101d34,0xb6ac93])
                citypanel(side,base,A,B,.445,.561,dep+.025,tint)
                if tint>0x800000:citypanel(side,base,A-.064,B,.034,.561,dep+.035,0x433f43)
    for i in range(16):
        a=centre+city.uniform(-13,13)
        citypanel(side,base,a,-2.36,.097,3.8,6,0x0d1523)
        for j in range(18):
            u=a+city.uniform(-.92,.92);v=city.uniform(-1.6,-.36)
            grid([[(base-6.12,v,u) if side else (u,v,base+6.12) for t in range(10)],
                  [(base-6.12,v+.4*sin(t*.698),u+.548*cos(t*.698)) if side else (u+.548*cos(t*.698),v+.4*sin(t*.698),base+6.12) for t in range(10)]],'light',0x0c1723)
        citypanel(side,base,a,-1.28,.071,.084,6.3,0xffb771)
# Sink, corner cupboards and the return beside the fridge
for x,w in [(3.615,.51),(3.095,.51)]:
    box(x,1.98,10.23,w,.8,.42,'walnut')
    box(x,1.98,10,w,.79,.04,'enamel')
    box(x+(.19 if x>3.5 else -.19),1.85,9.962,.028,.17,.04,'steel',.008,0x614936)
box(2.565,1.98,9.575,.43,.8,.89,'walnut')
for z in [9.355,9.8]:
    box(2.801,1.98,z,.04,.79,.434,'enamel')
    box(2.841,1.85,z+(.16 if z<9.5 else -.16),.04,.17,.028,'steel',.008,0x614936)
box(3.06,.39,10.09,1.34,.78,.72,'walnut')
box(2.63,.45,9.67,.55,.9,.23,'oak')
box(2.63,.94,9.67,.55,.06,.23,'stone')
for x in [3.42,2.76]:
    box(x,.47,9.719,.636,.82,.042)
    box(x,.76,9.68,.18,.031,.033,'steel',.008,0x735237)
for z in [9.752,10.368]:box(3.06,.94,z,1.34,.06,.144,'stone')
for x in [3.64,2.68]:box(x,.94,10.06,.18 if x>3 else .58,.06,.48,'stone')
box(3.26,.791,10.06,.58,.022,.48,'steel')
for z in [9.82,10.3]:box(3.26,.87,z,.58,.16,.012,'steel')
for x in [3.55,2.97]:box(x,.87,10.06,.012,.16,.48,'steel')
box(2.72,.447,9.345,.73,.89,.427,'walnut')
box(2.72,.94,9.345,.73,.06,.43,'stone')
for y in [.167,.463,.759]:
    box(3.101,y,9.345,.035,.279,.409)
    box(3.133,y+.058,9.345,.038,.025,.186,'steel',.008,0x735237)
for x,z,side in [(2.33,1.47,False),(5.23,3.98,True),(6.78,8.19,True)]:
    def loc(u,y,t):return (x-t,y,z+u) if side else (x+u,y,z+t)
    def panel(u,y,t,w,h,d,m,c=0xffffff,r=.006):
        box(*loc(u,y,t),d if side else w,h,w if side else d,m,r,c)
    for u in [-.9,.26,.9]:panel(u,1.61,.083,.061,1.65,.065,'enamel')
    for y in [.81,2.03,2.4]:panel(0,y,.083,1.86,.06,.073,'enamel')
    panel(.224,1.47,.128,.021,.158,.039,'steel')
    panel(0,.8,.133,2,.07,.28,'enamel')
    for i in range(13):
        u=(i-6)*.091
        panel(u,.42,.12,.076,.62,.176,'enamel',0xe8dfce,.037)
        panel(u,.42,.207,.039,.517,.028,'enamel',0xd3cabc,.013)
    for y in [.171,.674]:wire([loc(-.68,y,.118),loc(.68,y,.118)],.031,'enamel')
    wire([loc(-1.11,2.568,.29),loc(1.11,2.568,.29)],.019,'walnut')
    for a,width,m in [(0,1.797,'lace'),(-.902,.409,'drape'),(.902,.409,'drape')]:
        u,v=np.meshgrid(np.linspace(0,1,145 if a==0 else 49),np.linspace(0,1,19))
        fold=np.cos(u*pi*(32 if a==0 else 10)+v*.6)
        t=(.207 if a==0 else .307)+fold*(.022 if a==0 else .041)+.016*np.sin(v*6+u*4)
        y=2.558-v*(1.708 if not a else 1.914)+v*.014*fold
        grid(np.stack(loc(a+width*(u-.5)*(1+.03*v),y,t),2),m,uv=np.stack([u*(3 if not a else 1),v],2),rev=True)
lathe(6.55,.836,8.55,[(.079,0),(.106,.184),(.113,.184),(.113,.211),(0,.211)],'oak')
for i in range(17):
    t=i*2.39
    grid([[(6.55+.163*v*sin(t)+s*.045*sin(v*pi)*cos(t),1+.324*v+.061*v*cos(i),8.55+.163*v*cos(t)-s*.045*sin(v*pi)*sin(t)) for s in [-1,0,1]] for v in np.linspace(0,1,9)],'cloth',0x51703a if i%2 else 0x375124)
# Batch by material; preserve kettle transform.
for node in ['interior','kettle']:
    prim=[]
    for (group,m),(points,uv,col,indices,count) in parts.items():
        if group!=node:continue
        pos=np.concatenate(points);idx=np.concatenate(indices)
        tri=pos[idx.reshape(-1,3)]
        n=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0])
        n/=np.maximum(1e-14,np.linalg.norm(n,axis=1,keepdims=True))
        norms=np.zeros_like(pos)
        np.add.at(norms,idx,n.repeat(3,0))
        norms[np.linalg.norm(norms,axis=1)<1e-9]=[0,1,0]
        norms/=np.linalg.norm(norms,axis=1,keepdims=True)
        assert idx.max()<count
        prim.append(dict(attributes=dict(POSITION=acc(pos,'VEC3'),NORMAL=acc(norms,'VEC3'),TEXCOORD_0=acc(np.concatenate(uv),'VEC2'),COLOR_0=acc(np.concatenate(col),'VEC3')),indices=acc(idx,'SCALAR'),material=names.index(m)))
    doc['scenes'][0]['nodes'].append(len(doc['nodes']))
    doc['nodes'].append(dict(name=node,mesh=len(doc['meshes'])))
    doc['meshes'].append(dict(primitives=prim))
blob.extend(bytes(-len(blob)%4))
doc['buffers']=[dict(byteLength=len(blob))]
js=json.dumps(doc,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
data=struct.pack('<4s4I',b'glTF',2,len(js)+len(blob)+28,len(js),0x4e4f534a)+js+struct.pack('<II',len(blob),0x004e4942)+blob
(root/'game/assets/apartment47.glb').write_bytes(data)
print(len(data),sum(p[-1] for p in parts.values()))
