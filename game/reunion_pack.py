from pathlib import Path as P
import shutil,json,sys,re
root=P(__file__).parent
out=P(sys.argv[1]) if len(sys.argv)>1 else root
src=root/'src'
manifest=json.loads((root/'party/manifest.json').read_text('utf8'))
lines,tracks=manifest['lines'],manifest['tracks']
assert len(lines)==73
for key in [*(i+'.wav' for i in lines),'old.mp3','new.mp3',*('m%d.mp3'%i for i in range(len(tracks)))]:
    assert (root/'party'/key).is_file(),key
if out.resolve()!=root.resolve():
    shutil.copytree(root/'party',out/'party',dirs_exist_ok=True)
(out/'dist').mkdir(parents=True,exist_ok=True)
def read(p):return p.read_text('utf-8-sig')
def write(p,s):p.write_text(s,'utf8')
base=html=read(root/'index.html')
if 'dist/partyRoom.js' in base: raise SystemExit('Run build.py to regenerate the base page first')
html=re.sub(r'const pepShift=.*','const pepShift=1.06',html,count=1).replace('if(kind==4.||kind==9.||(kind>=12.&&kind<=15.)){','if(kind==4.||kind==9.||(kind>=12.&&kind<=15.)){if(hidePep>.5&&distance(position.xz,vec2(-2.12+${pepShift.toFixed(2)},-1.92))<.8){gl_Position=vec4(3.,3.,3.,1.);return;}')
html=html.replace('dist/afterYard.js','dist/partyRoom.js').replace("if(kind>=100.&&kind<200.){","if(kind>=100.&&kind<200.){if(sceneRound>6.5 && hidePep>.5){gl_Position=vec4(3.,3.,3.,1.);return;}")
html=html.replace('p=position;n=norm;col=color;k=kind;st=uv;', 'p=position;n=norm;col=color;k=kind;st=uv;').replace('if(sceneRound>6.5 && hidePep>.5)','if(hidePep>.5)')
a=html.index('out vec3 p,n,col;out float k;out vec2 st;')
html=html[:a]+'uniform float hidePep;\n'+html[a:]
html=html.replace('found bright sceneRound\'.split','found bright sceneRound hidePep\'.split').replace('muted||hq?0:.45','muted||hq||afterDacha8?0:.45')
html=html.replace('function free(x,z){if(exploration)',"function free(x,z){if(window.partyRoom?.blocked(x,z))return false;if(exploration)").replace('if(afterCourt)courtTick();','if(afterCourt){courtTick();window.partyRoom?.tick(dt)}').replace('else if(returned)drawHome(w,h,look)','else if(returned){drawHome(w,h,look);window.partyRoom?.capture()}')
html=html.replace('let a=sin(yaw),b=cos(yaw)','window.partyRoom?.aim();let a=sin(yaw),b=cos(yaw)').replace('eye[1]=1.58+((f||r)', 'eye[1]=window.partyRoom?.height??1.58+((f||r)')
html=html.replace("if(!document.pointerLockElement&&!midPC)pause()", "if(!document.pointerLockElement&&!midPC&&!window.partyRoom?.typing)pause()")
html=html.replace('08 / ДАЧА КОСТЯНА','09 / ВСЕ В СБОРЕ').replace('Нажми, чтобы вернуться в подвал','Нажми, чтобы войти в подвал')
# The basement has a fixed key light. Refresh shadows at scene changes.
html=html.replace('if(shadow.needsUpdate)next=t+80','if(shadow.needsUpdate)next=t+350').replace('shadow.needsUpdate=t>=next','shadow.needsUpdate=t>=next||!!window.refreshPartyShadow;window.refreshPartyShadow=false')
html=html.replace('uniform float hidePep;', 'uniform float hidePep,grapple,groove;').replace("sceneRound hidePep'.split","sceneRound hidePep grapple groove'.split")
html=html.replace(' if(kind==19.){',''' if((kind>=100.&&kind<200.)||kind==4.||kind==9.||(kind>=12.&&kind<=15.)){
 vec3 base=vec3(-1.06,0.,-1.92);
 vec3 a=p-base;
 if(length(a.xz)<.83){
 float turnP=(grapple<0.?-1.6:-2.03)*abs(grapple)+.16*groove;
 mat2 rotP=mat2(cos(turnP),-sin(turnP),sin(turnP),cos(turnP));
 a.xz=rotP*a.xz;n.xz=rotP*n.xz;
 float fallP=max(0.,grapple-1.)*1.52;
 a.xy=mat2(cos(fallP),-sin(fallP),sin(fallP),cos(fallP))*a.xy;
 p=base+a+vec3(2.16,-.06*abs(groove),1.7)*min(1.,abs(grapple));
 p.y+=.17*fallP-.09*abs(groove);
 p.x+=groove*.1*a.y;
 if(grapple<0.)p+=vec3(.80,0.,-1.27);
 }}
 if(kind==19.){''')
# Keep the dacha banks loaded and enter the party in the same document.
combined=html.replace('/Dacha-Retro05.html','/Dacha-and-Friends.html')
assert 'clearHits8()' in combined and 'strike8(v,y)' in combined and 'stage(17,true)' in combined
combined=combined.replace("startCourtReturn()\n })","startCourtReturn()\n $('fade').style.opacity=0\n })")
write(out/'Dacha-and-Friends.html',combined)
if out.resolve()==root.resolve():
    # Keep normal entry and earlier returns unchanged.
    main=html.replace('const pepShift=1.06',re.search(r'const pepShift=.*',base)[0])
    main=main.replace('09 / ВСЕ В СБОРЕ','08 / ДАЧА КОСТЯНА')
    main=main.replace("startCourtReturn()\n })","startCourtReturn()\n $('fade').style.opacity=0\n })")
    write(root/'index.html',main)
# The standalone room streams its own playlist. Never decode unrelated audio banks.
html=html.replace('for(const [name,encoded] of Object.entries(tracks)){','for(const [name,encoded] of Object.entries(tracks)){if(afterDacha8)break;')
html=re.sub(r'<script src="dist/(?:[^"]+\.(?:wav|m4a|mp3|ogg)|(?:apartment47|chemistry|Nurse|Grandma)\.glb)\.js"></script>','',html)
write(out/'AllFriends.html',html)
js=read(root/'dist/afterYard.js').replace('/Reunion.html','/AllFriends.html').replace('  reunion08()','  const guest=reunion08();window.partyRoom=partyNight(guest,man)').rstrip()
# Night owns all face/pose updates, skip the earlier chapter's second pass.
js=js.replace('function courtTick(){','function courtTick(){if(window.partyRoom)return;')
assert js.endswith('}')
js=js[:-1]+' return goose\n}\n'+read(src/'partyNight.js')+'\nconst partyLines='+json.dumps(lines,ensure_ascii=False)+',partyTracks='+json.dumps(tracks,ensure_ascii=False)+';'
write(out/'dist/partyRoom.js',js)
print(len(lines),len(tracks))

