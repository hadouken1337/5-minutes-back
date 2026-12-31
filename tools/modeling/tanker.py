"""Kostyan's dacha outfit. Local attachment coordinates in metres."""
import json,struct
from pathlib import Path
from math import sin,cos,pi,sqrt
import numpy as np
from collections import defaultdict
root=Path(__file__).resolve().parents[2]
source=root/'assets/tanker'
batches=defaultdict(list)
tau=2*pi
def grid(node,mat,n,m,fn,wrap=False):
    a=np.asarray([[fn(i/n,j/m) for i in range(n+1)] for j in range(m+1)],dtype=float)
    p=a[:,:,:3]
    du=np.gradient(p,axis=1)
    if wrap:du[:,0]=du[:,-1]=p[:,1]-p[:,-2]
    normals=np.cross(du,np.gradient(p,axis=0))
    normals/=np.maximum(1e-10,np.linalg.norm(normals,axis=2,keepdims=True))
    for j,i in zip(*np.where(np.linalg.norm(normals,axis=2)<.8)):
        normals[j,i]=[0,1,0]
    uv=a[:,:,3:5]/(.55/1.04 if mat==0 else .30)
    color=np.repeat(np.minimum(1,a[:,:,5:6]),3,axis=2)
    rows=np.concatenate([p,normals,uv,color],axis=2).reshape(-1,11)
    idx=[j*(n+1)+i+k for j in range(m) for i in range(n) for k in (0,1,n+1,n+1,1,n+2)]
    batches[node,mat].append((rows,idx))
def cord(node,mat,path,r,sides=4,shade=.75):
    pts=np.array(path)
    t=np.gradient(pts,axis=0)
    t/=np.linalg.norm(t,axis=1,keepdims=True)
    ref=np.eye(3)[np.argmin(np.max(abs(t),axis=0))]
    x=np.cross(t,ref);x/=np.linalg.norm(x,axis=1,keepdims=True)
    y=np.cross(t,x)
    def f(u,v):
        j=round(v*(len(pts)-1))
        p=pts[j]+r*(x[j]*cos(u*tau)+y[j]*sin(u*tau))
        return [*p,u*tau*r,v*.16,shade]
    grid(node,mat,sides,len(path)-1,f,True)
def profile(rows,v):
    a=v*(len(rows)-1);i=min(int(a),len(rows)-2)
    return np.array(rows[i])*(1-a+i)+np.array(rows[i+1])*(a-i)
C='Chest'
H='Helmet'
body=[(-.087,.188,.139,.49),(-.084,.192,.144,.78),(-.075,.193,.145,.94),(-.068,.19,.143,.64),(-.04,.188,.142,.84),(.01,.182,.137,.97),(.04,.165,.118,.63),(.06,.172,.124,.94),(.13,.166,.115,.9),(.18,.167,.118,.94),(.245,.176,.129,1),(.34,.185,.126,.98),(.397,.186,.111,.93),(.43,.177,.095,.99),(.457,.123,.082,.92),(.477,.083,.073,.74),(.482,.058,.056,.55)]
def torso(u,v):
    y,w,d,ao=profile(body,v);a=tau*(u-.5)
    y+=.011*sin(a*2+v*5)*sin(v*pi)
    wrinkle=(.004*sin(9*a+3*v)+.002*sin(17*a-v*8))*(1-v)
    return [(w+wrinkle)*sin(a),y,(d+wrinkle)*cos(a),u*.93,y,ao]
grid(C,0,40,len(body)-1,torso,True)
def front(x,y):
    w,d=[np.interp(y,np.array(body)[:,0],np.array(body)[:,k]) for k in (1,2)]
    return d*sqrt(max(.02,1-(x/w)**2))
def panel(x0,x1,y0,y1,z,style):
    def f(u,v):
        x=x0+(x1-x0)*u;y=y0+(y1-y0)*v
        if style=='flap':y-=.012*(1-v)*(1-abs(u*2-1))
        if style=='pocket':x+=(1 if u<.5 else -1)*max(0,.15-v)*.05
        ao=.45 if min(u,1-u,v,1-v)<.02 else 1.14
        if style=='pocket' and y>.267:ao=.38
        if style=='flap':ao*=1.23
        return [x,y,front(x,y)+z+.003*sin(u*pi)+.001*sin(v*4),x+.25,y,ao]
    grid(C,0,6,16 if style=='strip' else 6,f)
    if style in ['flap','pocket','strip']:
        for u in (0,1):
            def wall(a,b):
                x,y,z,_,_,_=f(u,a)
                return [x,y,z-b*.021,y,b*.021,.51]
            grid(C,0,8,1,wall)
        def lip(a,b):
            x,y,z,_,_,_=f(a,0)
            return [x,y,z-b*.021,x,b*.021,.42]
        grid(C,0,8,1,lip)
    for u in [.055,.945]:
        cord(C,3,[f(u,i/10)[:3] for i in range(11)],.00095)
    cord(C,3,[f(i/10,.047)[:3] for i in range(11)],.001)
def snap(x,y,z):
    grid(C,2,10,3,lambda u,v:[x+.006*cos(u*tau)*(1-.96*v),y+.006*sin(u*tau)*(1-.96*v),z+.003*v,u*.03,v*.01,.94],True)
panel(-.021,.021,-.078,.419,.01,'strip')
for y in [-.04,.04,.127,.208,.299,.383]:snap(0,y,front(0,y)+.014)
for s in [-1,1]:
    panel(.036*s,.144*s,.181,.323,.009,'pocket')
    panel(.033*s,.147*s,.288,.339,.016,'flap')
    snap(s*.089,.305,front(s*.089,.305)+.021)
    def collar(u,v):
        x=s*((.008+.109*u)*(1-v)+(.046+.039*u)*v)
        y=(.421-.046*u)*(1-v)+(.493+.003*u)*v
        z=(.147-.027*u)*(1-v)+(.068-.06*u)*v+.01*sin(pi*v)
        return [x,y,z,u*.106,v*.119,.71+.64*sin(pi*(.17+.7*v))]
    grid(C,0,10,8,collar)
    cord(C,3,[collar(i/10,.025)[:3] for i in range(11)],.0016)
    cord(C,3,[collar(.98,i/8)[:3] for i in range(9)],.0015)
    cord(C,3,[[.075*s,.478,0],[.128*s,.457,0],[.184*s,.419,0]],.0019)
    arm='Arm'+('L' if s>0 else 'R')
    rows=[(-.062,.006,.81),(-.056,.039,.93),(-.033,.067,.99),(.003,.084,1),(.052,.085,.89),(.082,.08,.92),(.104,.076,.66),(.117,.081,1),(.133,.073,.63),(.148,.08,1),(.156,.075,.65),(.159,.085,.9),(.168,.086,1),(.18,.083,.95),(.184,.078,.61),(.188,.084,.9),(.198,.085,1),(.211,.08,.89),(.215,.073,.65),(.21,.051,.37)]
    def sleeve(u,v):
        a=u*tau;h,r,shade=profile(rows,v)
        h+=min(1,v*6)*.006*sin(2*a+v*6)+.003*cos(a+2*v)
        r+=.002*cos(7*a-v*5)+.0015*sin(5*a+v*12)
        return [s*(.26*max(h,0)-max(0,-h)*.59)+r*sin(a),-h,-.03*h+r*.96*cos(a),u*.5,h,shade]
    grid(arm,0,28,len(rows)-1,sleeve,True)
    for k in [12,17]:
        cord(arm,3,[sleeve(i/28,k/19)[:3] for i in range(29)],.0014)
    cord(arm,3,[sleeve(.25 if s>0 else .75,i/19)[:3] for i in range(2,12)],.0016)
def band(u,v):
    a=(u-.5)*4.65
    return [.081*sin(a),.455+.046*v,-.073*cos(a),.37*u,.046*v,.7+.21*v]
grid(C,0,28,4,band)
def cap(u,v):
    a=tau*u;t=(1.97-.84*cos(a))*max(.002,v)
    return [.109*sin(a)*sin(t),.151*cos(t),.128*cos(a)*sin(t)-.012,.73*u,.31*v,.64+.26*v]
grid(H,1,36,14,cap,True)
cord(H,1,[cap(i/48,1)[:3] for i in range(49)],.004,7,.99)
for k in range(-2,3):
    def roll(u,v):
        a=(v-.5)*pi
        x=k*.039+.0178*sin(a)
        h=sqrt(max(.05,1-(x/.109)**2))
        t=-1.145+u*3.47
        r=h+.21*max(0,cos(a))**.62*min(1,u*19,(1-u)*16)
        return [x,.151*r*cos(t),-.012-.128*r*sin(t),u*.48,v*.053,.4+.7*cos(a)]
    grid(H,1,24,8,roll)
    for v in [.085,.915]:
        cord(H,3,[roll(i/24,v)[:3] for i in range(25)],.00125)
for s in [-1,1]:
    def hood(u,v):
        a=tau*u;r=.026+.042*v
        return [s*(.088+.015*sin(pi*v)),.003+r*cos(a)*1.37,-.012+r*sin(a),u*.37,v*.057,.95]
    grid(H,1,24,5,hood,True)
    rings=[(.087,.043),(.097,.058),(.108,.065),(.126,.066),(.135,.059),(.136,.05),(.132,.049),(.138,.046),(.145,.04),(.147,.025),(.147,.001)]
    def ear(u,v):
        x,r=profile(rings,v)
        return [x*s,-.011+r*cos(tau*u),-.014+r*sin(tau*u),u*.35,v*.084,.74+.26*v]
    grid(H,2,22,10,ear,True)
    cord(H,4,[ear(i/28,.61)[:3] for i in range(29)],.0016)
    strap=[[.099,-.051,-.017],[.089,-.082,.008],[.072,-.113,.036],[.042,-.139,.053],[0,-.146,.057]]
    def chin(u,v):
        x,y,z=profile(strap,u)
        return [s*x,y+.012*(v-.5),z+.02*(v-.5),u*.183,v*.023,.92]
    grid(H,1,12,4,chin)
    for v in [0,1]:cord(H,1,[chin(i/12,v)[:3] for i in range(13)],.002)
cord(H,4,[[.032,-.147,.06],[.055,-.132,.053],[.055,-.123,.067],[.032,-.138,.074],[.032,-.147,.06]],.0026,7)

doc=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[])],nodes=[],bufferViews=[],accessors=[],meshes=[],materials=[],images=[],textures=[],samplers=[dict(wrapS=10497,wrapT=10497,minFilter=9987,magFilter=9729)])
buf=bytearray()
def view(data):
    doc['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=len(data)))
    buf.extend(data);buf.extend(bytes(-len(buf)%4))
    return len(doc['bufferViews'])-1
for key in ['jacket','helmet']:
    doc['images'].append(dict(bufferView=view((source/(key+'.png')).read_bytes()),mimeType='image/png'))
    doc['textures'].append(dict(source=len(doc['textures']),sampler=0))
for i,(c,r) in enumerate([([1,1,1],.85),([1,1,1],.90),([.016,.015,.013],.73),([.132,.112,.068],.98),([.36,.32,.25],.4)]):
    mat=dict(baseColorFactor=c+[1],roughnessFactor=r,metallicFactor=.65 if i==4 else 0)
    if i<2:mat['baseColorTexture']=dict(index=i)
    doc['materials'].append(dict(doubleSided=True,pbrMetallicRoughness=mat))
def acc(values,size):
    data=np.asarray(values,dtype='<u2' if size==1 else '<f4').reshape(-1,size)
    assert np.isfinite(data).all()
    doc['accessors'].append(dict(bufferView=view(data.tobytes()),componentType=5123 if size==1 else 5126,count=len(data),type='SCALAR' if size==1 else 'VEC'+str(size),min=data.min(axis=0).tolist(),max=data.max(axis=0).tolist()))
    return len(doc['accessors'])-1
for name in [C,'ArmL','ArmR',H]:
    idx=len(doc['nodes']);doc['nodes'].append(dict(name=name,mesh=idx))
    doc['scenes'][0]['nodes'].append(idx)
    parts=[];doc['meshes'].append(dict(primitives=parts))
    for (node,m),chunks in batches.items():
        if node!=name:continue
        vs=[];ids=[]
        for verts,tri in chunks:
            ids.extend(np.asarray(tri)+len(vs));vs.extend(verts)
        v=np.asarray(vs)
        parts.append(dict(attributes=dict(POSITION=acc(v[:,:3],3),NORMAL=acc(v[:,3:6],3),TEXCOORD_0=acc(v[:,6:8],2),COLOR_0=acc(v[:,8:],3)),indices=acc(ids,1),material=m))
doc['buffers']=[dict(byteLength=len(buf))]
data=json.dumps(doc,separators=(',',':')).encode()
data+=b' '*(-len(data)%4)
out=root/'game/assets/Tanker8.glb'
out.write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(data)+len(buf),len(data),b'JSON')+data+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
print(sum(len(i)//3 for b in batches.values() for _,i in b),'triangles',len(batches),'draw calls')

