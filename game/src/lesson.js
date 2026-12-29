// Classmates use the original rigid-node outfits. All desks face the board.
function lessonPupil(encoded){
 const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)),n=new DataView(bytes.buffer).getUint32(12,true)
 const doc=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+n)))
 function view(i){const v=doc.bufferViews[i],p=28+n+(v.byteOffset||0);return bytes.subarray(p,p+v.byteLength)}
 const url=URL.createObjectURL(new Blob([view(doc.images[0].bufferView)],{type:doc.images[0].mimeType}))
 const release=()=>URL.revokeObjectURL(url),map=new T.TextureLoader().load(url,release,undefined,release)
 map.flipY=false;map.colorSpace=T.SRGBColorSpace
 const mat=new T.MeshStandardMaterial({map,roughness:.88,side:T.DoubleSide})
 function attr(i){
 const a=doc.accessors[i],b=view(a.bufferView),size={SCALAR:1,VEC2:2,VEC3:3}[a.type]
 const Type={5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType]
 return new T.BufferAttribute(new Type(b.buffer,b.byteOffset+(a.byteOffset||0),size*a.count),size)
 }
 const nodes=doc.nodes.map(node=>{
 const o=new T.Group();o.name=node.name
 if(!doc.skins&&node.translation)o.position.fromArray(node.translation)
 if(!doc.skins&&node.rotation)o.quaternion.fromArray(node.rotation)
 if(node.mesh!=null)for(const p of doc.meshes[node.mesh].primitives){
 const g=new T.BufferGeometry()
 for(const [key,name] of [['position','POSITION'],['normal','NORMAL'],['uv','TEXCOORD_0']])g.setAttribute(key,attr(p.attributes[name]))
 if(p.indices!=null)g.setIndex(attr(p.indices))
 mesh(o,g,mat,0,0,0)
 }
 return o})
 const root=new T.Group()
 if(doc.skins){
 nodes.forEach(o=>{if(o.children.length)root.add(o)})
 }else{
 doc.nodes.forEach((v,i)=>v.children?.forEach(j=>nodes[i].add(nodes[j])))
 root.add(nodes[0])
 }
 for(const o of nodes){
 if(/^Thigh/.test(o.name))o.rotation.x=-1.52
 if(/^Shin/.test(o.name))o.rotation.x=1.48
 if(/^Arm/.test(o.name)&&!doc.skins)o.rotation.x=-.35
 if(/^Elbow/.test(o.name))o.rotation.x=-1.04
 if(o.name==='Bag')o.visible=false
 if(/^Leg/.test(o.name))o.traverse(m=>{
 if(!m.geometry)return
 const p=m.geometry.attributes.position
 for(let i=0;i<p.count;i++){
 const y=p.getY(i),shift=Math.min(.39,Math.max(0,(doc.skins?.94:0)-y))
 p.setXYZ(i,p.getX(i),y+shift*.95,p.getZ(i)+shift)
 }
 m.geometry.computeVertexNormals()})
 }
 return root
}
function seatClass(scene){
 const row=group(scene,0,0,0)
 const files=["@@Nurse.glb@@","@@Black.glb@@","@@Courier.glb@@","@@Parka.glb@@","@@Right.glb@@","@@Left.glb@@",
 "@@Ivory.glb@@","@@04-Track.glb@@","@@03-Cap.glb@@","@@05-Denim.glb@@","@@Plaid.glb@@","@@Grandma.glb@@",
 "@@Pep.glb@@","@@01-Shades.glb@@","@@02-Red.glb@@"]
 const seats=[-1.54,-.12,1.30,2.72].flatMap(z=>[-2.675,-1.865,-.405,.405,1.865,2.675].map(x=>[x,z]))
 function seat(o,i,y){
 const [x,z]=seats[i];row.add(o);o.position.set(x,y,z);o.rotation.y=Math.PI
 }
 files.forEach((src,i)=>{
 const o=lessonPupil(src)
 const height=new T.Box3().setFromObject(o).max.y
 seat(o,i,1.31+.048*sin(i*7)-height)
 })
 const ser=group(row,0,0,0);courtModel(courtMedia[0],ser);seat(ser,15,0)
 seat(makeZema(row,true).root,18,.46)
 const a=andrew(row,0,.448,0);seat(a.root,22,.448)
 const pupil=schoolCast(row)
 seat(pupil(true,'nag'),16,-.402)
 seat(pupil(true,'java'),17,-.402)
 seat(pupil(true),19,-.402)
 seat(pupil(true),23,-.402)
 const teacher=pupil(false,'teacher')
 teacher.position.set(-.84,0,-4.21);teacher.rotation.y=Math.PI
 teacher.userData.arms[1].rotation.x=-1.87
 teacher.children.slice(-3).forEach(o=>o.visible=false)
 row.userData.teacher=teacher
 return row
}
function lessonProps(lab,head,dek){
 const scene=lab.scene,pupils=seatClass(scene)
 const notebook=canvas2(1024,720),eyePrint=new Image()
 const paper=sheet(scene,-.32,.798,3.62,.321,.224,notebook.canvas)
 paper.rotation.x=-Math.PI/2
 const mask=group(head,0,.064,.022)

 const eyeTex=canvas2(512,256)
 const print=new T.CanvasTexture(eyeTex.canvas);print.colorSpace=T.SRGBColorSpace
 const eyeMat=new T.MeshStandardMaterial({map:print,roughness:.36,emissiveMap:print,emissive:0x55474a})
 const globe=egg(mask,0,-.055,0,.151,.139,.148,eyeMat)
 const uv=globe.geometry.attributes.uv,v=globe.geometry.attributes.position
 for(let i=0;i<v.count;i++)uv.setXY(i,.5+.51*v.getX(i),.5+.78*v.getY(i))
 mask.visible=false
 const hidden=head.children.filter(o=>o!==mask&&o.visible)
 function monster(on){mask.visible=on;for(const o of hidden)o.visible=!on}
 function write(bad){
 const a=notebook
 a.fillStyle='#efeada';a.fillRect(0,0,1024,720)
 a.fillStyle='#94adc655'
 for(let i=0;i<1024;i+=23){a.fillRect(i,0,2,720);a.fillRect(0,i,1024,2)}
 a.fillStyle='#68462c33';a.fillRect(502,0,16,720)
 for(let side of [0,512]){
 a.fillStyle='#c47c78';a.fillRect(side+455,0,2,720)
 a.fillStyle='#223964';a.font='italic 31px Georgia'
 const lines=['Классная работа','Реакция нейтрализации','HCl + NaOH → NaCl + H₂O','H⁺ + OH⁻ → H₂O','n = m / M','H₂SO₄ + 2NaOH →','→ Na₂SO₄ + 2H₂O']
 for(let j=0;j<(bad?13:7);j++)a.fillText(bad?'ГЛАВНОЕ НЕ ПАЛИСЬ':lines[(j+side/128)%7],side+31+8*sin(j),60+j*49,415)
 }
 if(bad)a.drawImage(eyeTex.canvas,347,247,330,165)
 paper.material.map.needsUpdate=true
 }
 eyePrint.onload=()=>{
 eyeTex.fillStyle='#cec8b6';eyeTex.fillRect(0,0,512,256)
 eyeTex.drawImage(eyePrint,eyePrint.width*.286,eyePrint.height*.316,eyePrint.width*.485,eyePrint.height*.193,0,0,512,256)
 print.needsUpdate=true
 }
 eyePrint.src=pics[3];write(false)
 const hand=group(scene,0,0,0)
 sleeve(hand,[0,0,0],[.008,-.25,0],[0,-.52,0])
 fingers(hand,[0,-.52,0],1,0,'sill');hand.visible=false
 const moon=new T.PointLight(0x75a5ff,0,5);moon.position.set(.13,1.69,3.29);scene.add(moon)
 return {pupils,write,monster,hand,moon,mask}
}
function playLesson(lab,dek,san,head,arms,bag,finish){
 const props=lessonProps(lab,head,dek)
 const lines=['Миш, ты тоже нихуя не понимаешь?','Бля, главное не пались.','Миш, потрогай меня.','У меня сердце, блядь, не бьётся!','А у тебя?','Бля, ну чё, отпустило?','Тогда ещё по одной?','Я вообще не помню, как мы сюда пришли.','Чего?','Вроде да.']
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
 // The upper HUD line stays clear of the dialogue between the two desk mates.
 const teacherCues=[
 [3.55,6.18,'Так, ребята. Смотрим на доску.'],
 [6.4,10.56,'Что у нас получается при взаимодействии кислоты и щёлочи?'],
 [10.56,13.35,'Соль и вода. Правильно.'],
 [13.35,17.4,'Обратите внимание на коэффициент перед формулой воды.'],
 [17.5,21,'На последней парте, вы меня вообще слышите?']
 ]
 let teacherStart
 let stage='start',time=0,last=-1,ready=false
 function enter(s){stage=s;time=0;last=-1;ready=false;$('prompt').textContent=''}
 function use(){
 if(!ready)return
 playSample('pages',.47)
 enter(stage==='start'?'book':'pulse')
 }
 function tick(dt){
 const t=time+=dt,at=n=>last<n&&t>=n
 const blink=(n,d=.48)=>ease((t-n)/(.4*d))*ease((n+d-t)/(.4*d))
 props.pupils.userData.teacher.userData.arms[1].rotation.z=.22*sin(8*t)
 let dark=0,tilt=.004*sin(elapsed*3),blur=0
 function say(n){
 const key='lesson'+n
 speak(key);actor=n<7?0:-1
 note((n<7?'Дэк':'Миша')+' — '+lines[n])
 until=elapsed+Math.max(1.42,(clips[key]?.duration||1)+.26)
 if(n===4&&clips[key]&&mix){
 for(let i=0;i<4;i++){
 const echo=ctx.createBufferSource();echo.buffer=clips[key]
 echo.playbackRate.value=.74-i*.065;echo.connect(bus(mix.main,.31-i*.062))
 echo.start(ctx.currentTime+.12+i*.16)}
 }
 }
 function aim(a,b){
 yaw+=Math.atan2(sin(a-yaw),cos(a-yaw))*Math.min(1,dt*6)
 pitch+=(b-pitch)*Math.min(1,dt*6)
 }
 function prompt(msg){ready=true;$('prompt').textContent='E — '+msg}
 eye[1]=1.20+.008*sin(elapsed*2)
 head.rotation.y=.96+.11*sin(elapsed*1.3);head.rotation.x=.16+.073*sin(elapsed*2)
 lab.lights.intensity=5+.45*sin(elapsed*3)
 if(stage==='start'){
 dark=1-ease(t/1.76)
 if(at(0)){
 teacherStart=ctx?.currentTime
 playSample('teacher',.31)
 }
 const seconds=teacherStart==null?t:ctx.currentTime-teacherStart
 const cue=teacherCues.find(([from,to])=>seconds>=from&&seconds<to)
 $('help').textContent=cue?'Учительница — '+cue[2]:''
 if(at(1))playSample('pages',.49)
 if(at(5.1))say(0)
 if(at(8.7))say(7)
 if(at(14.1))say(1)
 if(at(16.6))playSample('giggle',.84)
 if(t>21.3)prompt('посмотреть в тетрадь')
 }else if(stage==='book'){
 for(const [a,i] of [[10,2],[13,8],[14.72,3]])if(at(a))say(i)
 if(t<6.4){
 const v=ease(t/1.3)*ease((6.4-t)/1.4)
 eye[1]-=.111*v;eye[2]=4.14-.365*v;aim(.39,-1.045)
 }else if(t<9)aim(0,-.04)
 dark=blink(2.6)+blink(6.32)+blink(8.53)
 if(at(2.84))props.write(true)
 if(at(6.56))props.pupils.children.forEach(o=>o.rotation.z=.09)
 if(at(8.77)){props.pupils.children.forEach(o=>o.rotation.z=0);props.write(false)}
 if(t>=10&&t<12)aim(1.56,-.11)
 tilt+=.028*sin(3*t)
 if(t>17.55)prompt('проверить пульс Дэка')
 }else if(stage==='pulse'){
 const reach=ease(t/1.4)*ease((9.6-t)/1.3)
 const lift=ease((t-8.3)/1.55)
 aim(1.14+.43*lift,-.47+.47*lift)
 arms[1].rotation.x=-.42-.77*reach;arms[1].rotation.z=.1+.68*reach
 const h=props.hand;h.visible=reach>.02
 const wrist=arms[1].localToWorld(new T.Vector3(0,-.55,.09))
 h.position.set(eye[0]-.12,eye[1]-.23,eye[2]+.32)
 const delta=wrist.sub(h.position)
 h.scale.y=reach*delta.length()/.57
 h.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),delta.normalize())
 if(t<8.42&&Math.floor(1.35*t+.12*t*t)!==Math.floor(1.35*last+.12*last*last)){
 fx(82,.29,.39);fx(117,.21,.23,.123)}
 if(at(6.48))playSample('drain',.59)
 dark=blink(9.7)+blink(12.41)+blink(13.02)+ease((t-13.55)/.49)
 if(at(9.94)){props.monster(true);dek.rotation.y=Math.PI+.55;head.rotation.y=1.02}
 if(at(10.27))say(4)
 if(at(12.65))props.monster(false)
 if(t>9.9)head.rotation.y=1.02
 tilt+=.041*sin(t*4)
 if(t>=14.32){
 props.pupils.visible=san.visible=false
 lab.scene.children.filter(o=>o.isHemisphereLight||o.isDirectionalLight).forEach(o=>{o.color.setHex(0x7291c5);o.intensity=.22})
 props.moon.intensity=2.3
 enter('night');return
 }
 }else{
 dark=1-ease(t/1.9)+ease((t-14.1)/.82)
 lab.lights.intensity=.12
 if(t<2.2)aim(.08,-.06)
 if(t>3.1&&t<5.4)aim(1.56,-.09)
 if(at(3.75))say(5)
 if(at(7.46))say(9)
 if(t>9&&t<12.5)aim(1.055,-.155)
 if(at(9.14)){arms[1].add(bag);bag.visible=true;bag.position.set(.03,-.671,.14);bag.rotation.set(-1.3,0,.12);rustle()}
 arms[1].rotation.x=-.28-1.28*ease((t-9.14)/1.62)
 arms[1].rotation.z=.1+.045*ease((t-9.14)/1.62)
 if(bag.visible)bag.lookAt(...eye)
 if(at(10.99))say(6)
 if(at(13.86))playSample('drain',.73)
 if(t>16.5){bag.visible=false;props.mask.removeFromParent();finish();return}
 }
 $('fade').style.opacity=dark
 c.style.transform='scale(1.06) rotate('+tilt+'rad)'
 c.style.filter='blur('+(blur+.77*(1+sin(elapsed*2.7)))+'px)'
 last=t
 }
 return {tick,use}
}
