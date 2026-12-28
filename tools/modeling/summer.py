from pathlib import Path
import sys,json
import numpy as np
from math import sin,cos,pi,exp
tools=Path(__file__).resolve().parents[1]
sys.path[:0]=[str(tools/'textures'),str(tools/'export')]
from glb import export
from fabric import atlas
yard=tools.parents[0]/'game/yard6'
parts={}
def strip(a,b,flip=False):
    for j in range(len(a)-1):
        for t in ((a[j],a[j+1],b[j]),(a[j+1],b[j+1],b[j])):
            dst.append(t[::-1] if flip else t)
def loft(profile,axis,zone,steps=20,offset=np.zeros(3),finger=0):
    # Local Y follows the limb, shared circumference UV seam at the back
    d=np.array(axis,dtype=float);d/=np.linalg.norm(d)
    x=np.cross(d,[0,0,1]);x/=np.linalg.norm(x);z=np.cross(x,d)
    prev=None
    for k,(h,r,b) in enumerate(profile):
        ring=[]
        for j in range(steps+1):
            a=2*pi*j/steps
            p=offset+h*d+r*sin(a)*x+b*cos(a)*z
            if finger: p[2]+=finger*max(0,h-.021)**2
            ring.append([*p,j/steps,zone[0]+(zone[1]-zone[0])*k/(len(profile)-1),0])
        if prev:strip(prev,ring,h<profile[k-1][0])
        prev=ring
def shirt(i,A,H):
    w,Y,_=A
    # lower hem, waist, rib cage, six rows around the armhole, trapezius, collar
    rows=[(-.061,.158,.121),(-.069,.165,.129),(-.055,.166,.129),(-.022,.162,.126),(.021,.164,.128),(.05,.16,.122),(.084,.164,.126),(.13,.16,.119),(.2,w*.91,.124)]
    rows += [(Y-.134+.18*j/6,w*(.98-.102*(j/6)**3),.132-.05*(j/6)**5) for j in range(7)]
    collar=H-.083
    rows += [(Y+.057,w*.72,.083),(collar-.012,.093,.086),(collar,.086,.079),(collar+.002,.075,.069),(collar-.012,.073,.068)]
    rings=[]
    for k,(y,r,b) in enumerate(rows):
        ring=[]
        for j in range(33):
            a=j*pi/16
            fold=.009*sin(73*y+3*sin(a*3)+i)*exp(-((y-.042)/.108)**2)+.005*sin(a*7+y*13)*sin(a)**2
            if k>15:fold=0
            h=y+.007*sin(a*3+i)*max(0,1-y*4)-(.024*max(0,cos(a))**2 if k>15 else 0)
            ring.append([(r+fold)*sin(a),h,(b+fold)*cos(a),j/32,.012+.48*k/20,0])
        if k:
            for j in range(32):
                if 10<=k<=15 and (4<=j<12 or 20<=j<28):continue
                strip(rings[-1][j:j+2],ring[j:j+2])
        rings.append(ring)
    for s in [-1,1]:
        def edge(k,j):return rings[k][j if s==1 else 32-j]
        path=[edge(9,j) for j in range(4,12)]+[edge(k,12) for k in range(9,15)]+[edge(15,j) for j in range(12,4,-1)]+[edge(k,4) for k in range(15,9,-1)]
        last=None
        for k,(f,dist,r,blend) in enumerate([(0,.03,.075,0),(.32,.048,.077,.23),(.69,.076,.073,.61),(1,.109,.068,.92),(1,.15,.066,1),(1,.164,.067,1),(1,.17,.066,1),(1,.17,.06,1),(1,.16,.059,1)]):
            ring=[]
            for j in range(29):
                a=(j-4)*pi/14
                t=np.array([s*(w+dist*.28-r*cos(a)),Y-dist-r*.22*cos(a),-r*sin(a)])
                p=(1-f)*np.array(path[j%28][:3])+f*t
                ring.append([*p,j/28,.51+.24*k/8,blend*s])
            if last:strip(last,ring,s==-1)
            last=ring
for i,num in enumerate([4,5,2,3,1]):
    raw=next(yard.glob('0%d-*.glb'%num)).read_bytes()
    nodes={n['name']:np.array(n.get('translation',[0,0,0])) for n in json.loads(raw[20:20+int.from_bytes(raw[12:16],'little')])['nodes']}
    def part(name):
        global dst
        dst=parts[str(i)+name]=[]
    skin=(.974,.994)
    part('Chest');shirt(i,nodes['ArmL'],nodes['Head'][1])
    part('Head');loft([(-.157,.068,.067),(-.113,.062,.060),(-.064,.054,.054),(-.028,.051,.052),(.027,.05,.05)],(0,1,0),skin)
    for side,s in [('L',1),('R',-1)]:
        for name,end,profile in [
            ('Arm','Elbow',[(.51,.037),(.62,.052),(.73,.05),(.95,.041),(1.05,.038),(1.13,.017),(1.15,.003)]),
            ('Elbow','Hand',[(-.13,.012),(-.07,.034),(0,.041),(.22,.047),(.57,.038),(.91,.028),(1.08,.026)]),
            ('Shin','Foot',[(-.14,.015),(-.08,.05),(0,.067),(.16,.06),(.34,.064),(.66,.043),(1,.035)])]:
            part(name+side);axis=nodes[end+side]
            loft([(t*np.linalg.norm(axis),r,r*1.04) for t,r in profile],axis,skin)
        part('Thigh'+side);axis=nodes['Shin'+side]
        loft([(-.042,.085,.09),(0,.098,.103),(.09,.097,.098),(.15,.093,.09),(.22,.082,.084),(.27,.083,.086),(.29,.084,.085),(.295,.078,.079),(.282,.076,.077)],axis,(.766,.958))
        part('Knee'+side);loft([(.23,.071,.074),(.31,.072,.077),(.38,.063,.066),(.42,.055,.06),(.45,.02,.02)],axis,skin)
        part('Hand'+side)
        loft([(-.013,.026,.023),(.024,.037,.023),(.065,.039,.018),(.081,.032,.014)],(0,-1,0),skin)
        for j in range(4):
            length=[.064,.071,.066,.052][j]
            loft([(0,.01,.011),(length*.5,.009,.009),(length,.007,.008),(length+.006,.002,.002)],((j-1.5)*.036,-1,.12+j*.03),skin,10,np.array([(j-1.5)*.018,-.069,0]),7+j*2)
        loft([(0,.017,.016),(.04,.013,.013),(.066,.01,.01),(.073,.003,.003)],(-s*.5,-1,.49),skin,12,np.array([-s*.026,-.024,0]))
export(yard/'Summer.glb',parts,atlas())
