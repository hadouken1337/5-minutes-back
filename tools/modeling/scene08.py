"""Fitted upholstery, vaulted plaster and seated trouser patterns. Y up, metres."""
from pathlib import Path
src=Path(__file__).with_name('apartment47.py').read_text('utf-8-sig')
exec(src.split("texture('oak'")[0])
def upholstery(name,base,field):
    texture(name,base,field+weave*1.35+noise(12,9)*6,.96)
bands=np.sin(x*.098+np.sin(y*.049)*1.8+noise(14,4)*2+noise(31,9)*.6)
upholstery('tiger',[133,100,73],-68*(bands>.48)+36*(bands<-.66))
upholstery('rust',[166,94,67],damask+vines*6)
patch=noise(6,5)
upholstery('tapestry',np.stack([151+patch*21,120+patch*4,96-patch*13],2),damask+vines*8-17*(x%85<5)-14*(y%102<5))
upholstery('stripe',[181,151,117],-42*(x%16<3)+12*(x%8<2)+5*np.sin(y*.4))
upholstery('serge',[86,83,91],np.sin((x+y)*1.6)*6)
texture('leather',[65,54,49],fine*7+noise(98,86)*6,.54)
texture('oak',[81,44,31],grain,.48)
texture('plaster',[164,150,129],noise(8,9)*13+fine*11+noise(108,96)*9,.96)
texture('contact',[12,6,6],fine*.1,alpha=193*np.maximum(0,1-((x-256)/256)**2-((y-256)/256)**2)**1.5)
exec(src[src.index('names=[m'):src.index('# Cabinetry')].replace('1+.081*(1-X*X)*(1-Z*Z)','1+.18*(1-X*X)*(1-Z*Z)-.41*np.exp(-4*(X*X+Z*Z))*(Y>.9)*(h<.2)'))
def seam(cx,cy,cz,w,d,r,mat):
    path=[]
    for i in range(4):
        for a in np.linspace(i*pi/2,(i+1)*pi/2,9):
            path.append([cx+(1 if i in (0,3) else -1)*(w/2-r)+r*cos(a),cy,cz+(1 if i<2 else -1)*(d/2-r)+r*sin(a)])
    wire(path+[path[0]],.004,mat,0xaf9786)
def seat(n,m,height):
    sofa=n==3
    spacing=.703 if sofa else .674
    width=n*spacing
    box(0,.222,0,width+.1,.30,.78,m,.073,soft=True)
    ao(0,.011,0,width*.85+.22,.77)
    for s in [-1,1]:
        a=s*(width/2+.065)
        for z in [-.326,.31]:
            box(a,.068,z,.083,.131,.083,'oak',.014)
        box(a,.383,0,.165,.49,.82,m,.074,soft=True)
        box(a,.605,.018,.191,.144,.86,m,.068,soft=True)
        seam(a,.613,.018,.186,.855,.075,m)
        wire([(a,.12,.397),(a,.19,.429),(a,.49,.432),(a,.57,.45),(a,.594,.45)],.029,'oak')
        if not sofa:wire([(a,.18,.43),(a,.25,.46),(a,.53,.45)],.009,m)
    for i in range(n):
        xx=(i-(n-1)/2)*spacing
        cover='stripe' if sofa else m
        box(xx,height-.073,.066,spacing,.156,.736,cover,.06,soft=True)
        seam(xx,height-.033,.066,spacing-.018,.73,.067,cover)
        box(xx,.724,-.327,spacing+.01,.837,.24,m,.108,soft=True,tilt=-.125)
        for j in range(3):
            box(xx,.775,-.193+(j==1)*.025,spacing/3+.012,.698,.222,'tapestry' if m!='tiger' else m,.096,0xffffff if j!=1 else 0xcbb5a2,True,-.14)
            # offset the panel and its UVs for a tripartite back
            for batch in parts[(node,'tapestry' if m!='tiger' else m)][0][-6:]:batch[:,0]+=(j-1)*spacing/3
            for uv in parts[(node,'tapestry' if m!='tiger' else m)][1][-6:]:uv[:,0]+=j*.32
        for sign in (-1,1):
            wire([(xx+sign*.115,.47,-.048),(xx+sign*.115,.76,-.069),(xx+sign*.115,1.07,-.118)],.004,m,0x9a8175)
            box(xx+sign*.115,.78,-.054,.023,.023,.018,'oak',.008)
for node,n,m,h in [('sofa',3,'tapestry',.513),('chair',1,'rust',.451),('corner',1,'tiger',.48)]:seat(n,m,h)
node='vault'
for z0,z1 in [(-3,-.75),(-.75,3)]:
    for rib in [False,True]:
        def profile(t,z):
            return [3*t,2.695-.405*t*t-(.067 if rib else 0),z]
        zlist=[z0,z1] if not rib else [z0,z0+.105]
        grid([[profile(t,z) for t in np.linspace(-1,1,77)] for z in zlist],'plaster',0xd6c1ab if rib else 0xffffff,np.array([[[t*2.7,z*.85] for t in np.linspace(-1,1,77)] for z in zlist]))
        if rib:
            for z in zlist:
                grid([[[3*t,h-.405*t*t,z] for t in np.linspace(-1,1,77)] for h in [2.628,2.696]],'plaster')
for x,z,w,d in [(-1.06,-1.89,.59,.46),(1.15,-2.61,2.7,.67),(-2.39,-1.88,.8,1.36),(.12,-2.13,.53,.39),(1.52,-2.16,.61,.41)]:
    ao(x,.014,z,w,d)
for node,wide,white in [('suit',1,False),('broad',1.23,False),('trainer',1.14,True)]:
    for s in [-1,1]:
        knee=s*.15*wide
        def loop(cx,cy,cz,r,d,ang,fold):
            return [[cx+sin(a)*(r+fold*sin(3*a)),cy+cos(a)*d*cos(ang)+fold*sin(a*2),cz+cos(a)*d*sin(ang)] for a in np.linspace(0,2*pi,33)]
        rows=[]
        for t in np.linspace(0,1,19):
            rows.append(loop(s*.097*(1-t)+knee*t,.565-.049*t,.443*t,.113-.026*t,.1-.015*t,0,.005*sin(t*34)))
        for t in np.linspace(.08,1,11):
            a=pi*.5*t
            rows.append(loop(knee,.456+.06*cos(a),.443+.06*sin(a),.087,.085,a,.007*sin(19*t)))
        for t in np.linspace(.04,1,22):
            r=.079+.008*sin(6*t)-.009*t+.005*sin(46*t)*t
            rows.append(loop(knee+s*t*.029,.456-.36*t,.503+.032*t,r,r*.995,pi/2,.006*sin(t*38)))
        grid(rows,'serge',0x696978,np.array([[[u,v*2.4] for u in np.linspace(0,1,33)] for v in np.linspace(0,1,len(rows))]))
        xx=knee+s*.029
        for m,c,prof in [('leather',0x716965,[(.002,.066,.148,.58),(.028,.07,.155,.58),(.037,.069,.154,.58)]),('stripe' if white else 'leather',0xffffff if white else 0xb5acac,[(.033,.069,.153,.58),(.063,.067,.145,.58),(.084,.062,.131,.57),(.111,.055,.083,.544),(.138,.052,.064,.532)])]:
            grid([loop(xx,h,z,r,d,pi/2,0) for h,r,d,z in prof],m,c)
        for i in range(5):wire([(xx-.028,.087+i*.006,.686-i*.016),(xx,.094+i*.006,.678-i*.016),(xx+.028,.088+i*.006,.672-i*.016)],.0024,'stripe',0x998e81 if not white else 0xffffff)
        ao(xx,.009,.578,.163,.239)
exec(src[src.index("for node in ['interior'"):].replace("['interior','kettle']","dict.fromkeys(k[0] for k in parts)").replace('apartment47.glb','scene08.glb'))
