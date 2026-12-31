// Standalone chapter 09. The packer supplies only local recordings.
function partyNight(goose,sergey){
 const pi=Math.PI,V=(...a)=>new T.Vector3(...a),clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n))
 const room=group(home,0,0,0),sofa=nagSeat.parent,stand=sofa.children.find(o=>o.position.x===1.627)
 const top=stand.children.filter(o=>o.position.y>.74)
 let kost=redHead47
 while(kost.parent.parent!==home)kost=kost.parent
 const desk=kost.parent,tableItems=desk.children.filter(o=>o!==kost)
 const names='Миша Гусь Пеп Костян Саня Дэк Андрюха Зёма Нагец Серый'.split(' ')
 const activities=['','Пульт','Рестлинг','Снять видео','Гляделки','Послушать рэп','Кольца дыма','Тир','Напёрстки','Повторяй за мной','Общее фото','Пульт','Выпить пива','Закурить']
 const spots=[null,[2.16,1.12,-.24],[-1.06,1.26,-1.92],[-2.27,1.34,-1.9],[1.52,1.07,-2.62],[.12,1.07,-2.62],[-2.34,1,1.28],[-2.36,1,2.34],[2.12,1.12,.47],[2.32,1.1,-.94],[.01,2.08,-2.9],[.82,.54,-2.69],[1.52,.11,-2.06],[-1.9,.12,.19]]
 const basic=color=>new T.MeshBasicMaterial({color})
 function print(w,h,draw){
 const g=canvas2(w,h);draw(g,w,h)
 const t=new T.CanvasTexture(g.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return new T.MeshStandardMaterial({map:t,roughness:.64})
 }
 const metal=new T.MeshStandardMaterial({color:0xbdb7a5,metalness:.28,roughness:.37})
 const rubber=new T.MeshStandardMaterial({color:0x201e20,roughness:.68})
 function ink(g,txt,x,y,size,color='#ffefcf'){
 g.font='bold '+size+'px Arial';g.fillStyle=color;g.textAlign='center';g.fillText(txt,x,y)
 }
 function grain(g,w,h){
 for(let i=0;i<w*h/35;i++){g.fillStyle=i%2?'#ffffff16':'#08040024';g.fillRect(Math.random()*w,Math.random()*h,2,1)}
 }
 const labels=['BLAZER','СТАРЫЙ МЕЛЬНИК','BUD','ВОДКА','NESCAFÉ'].map((name,i)=>print(1024,256,(g,w,h)=>{
 g.fillStyle=['#7b1028','#f4e3b2','#b20f23','#e5ebdf','#421e14'][i];g.fillRect(0,0,w,h)
 for(let j=0;j<2;j++){
 const x=256+j*512,col=i===1?'#6c2b13':i===3?'#1a3756':'#fff3d4'
 g.strokeStyle=i===3?'#477083':'#dbac61';g.lineWidth=4;g.strokeRect(x-243,10,486,236);g.strokeRect(x-239,15,478,226)
 ink(g,['• ORIGINAL •','✦  ПИВО  ✦','♛','★  ★  ★','• CLASSIC •'][i],x,67,30,col)
 ink(g,name,x,153,[86,43,91,72,78][i],col)
 ink(g,['CHERRY','ИЗ БОЧОНКА','KING OF BEERS','СЕРЕБРЯНАЯ','НАТУРАЛЬНЫЙ КОФЕ'][i],x,206,23,col)
 }
 grain(g,w,h)
 }))
 const bottles=labels.slice(0,4).map((mat,i)=>{
 const b=new T.Group(),r=[.051,.036,.034,.042][i],h=[.32,.26,.249,.29][i]
 const glass=new T.MeshPhongMaterial({color:[0x95162e,0x563119,0x492015,0x9ca9aa][i],shininess:85,specular:0xefd7a7,transparent:i===3,opacity:i===3?.61:1})
 const prof=[[0,.006],[.76,0],[.94,.008],[1,.018],[1,h*.61],[.97,h*.65],[.74,h*.71],[.44,h*.77],[.41,h-.029],[.48,h-.025],[.48,h-.02],[.4,h-.018]]
 mesh(b,new T.LatheGeometry(prof.map(([a,y])=>new T.Vector2(a*r,y)),24),glass,0,0,0)
 mesh(b,new T.CylinderGeometry(r+.0007,r+.0007,h*.42,32,1,true,-pi/2),mat,0,h*.36,0)
 rod(b,[0,h-.02,0],[0,h,0],r*.49,[0xbb8034,0xb7a04b,0xcd1724,0xe7dcb9][i])
 return b
 })
 function bottle(p,i,x,y,z){const b=bottles[i].clone();p.add(b);b.position.set(x,y,z);return b}
 const clutter=group(room,0,0,0)
 ;[[2,-2.02,0,-1.2],[1,-1.95,0,-1.31],[3,-.48,.475,-2.7],[1,1.52,0,-2.06],[2,1.38,0,-2.12],[0,2.11,0,1.73],[3,2.32,0,-1.73],[1,-1.9,0,.19],[0,-2.12,0,.23],[2,2.36,0,1.81],[1,2.24,0,1.85]].forEach(a=>bottle(clutter,...a))
 cube(clutter,-1.78,.023,.18,.064,.043,.1,labels[2])
 const deck=group(room,.825,.48,-2.69)
 const panelMat=print(1024,560,(g,w,h)=>{
 g.fillStyle='#242627';g.fillRect(0,0,w,h);grain(g,w,h)
 ink(g,'Pioneer DJ',512,37,29);ink(g,'DDJ-SB2',944,541,17)
 for(const x of [193,831]){
 ink(g,'FX 1      1       2       3      BEATS',x,48,18)
 ink(g,'HOT CUE     AUTO LOOP     MANUAL     SAMPLER',x,410,12)
 for(let j=0;j<80;j++){let a=pi*j/40;g.fillStyle='#9e9c92';g.fillRect(x+147*cos(a),237+147*sin(a),3,3)}
 }
 for(let j=0;j<4;j++)ink(g,['TRIM','HI','MID','LOW'][j],512,93+60*j,15)
 })
 cube(deck,0,.027,0,.65,.054,.36,rubber)
 mesh(deck,new T.PlaneGeometry(.646,.356),panelMat,0,.055,0).rotation.x=-pi/2
 const platters=[]
 for(const s of [-1,1]){
 const x=.201*s
 for(const [y,r,m] of [[.06,.091,metal],[.067,.086,rubber],[.069,.061,metal],[.071,.058,0x272728]])rod(deck,[x,y-.006,-.025],[x,y,-.025],r,m)
 const spin=group(deck,x,.073,-.025);platters.push(spin);cube(spin,0,0,.046,.003,.001,.016,0xe8e5de)
 for(let j=0;j<4;j++){
 cube(deck,x-.072+j*.048,.059,.111,.041,.009,.022,basic([0xff6146,0xffbd70,0x6bb2c1,0xc66338][j]))
 rod(deck,[s*.044,.055,-.122+j*.04],[s*.044,.075,-.122+j*.04],.012,rubber)
 cube(deck,s*.044,.076,-.129+j*.04,.002,.001,.009,metal)
 }
 for(const u of [s*.04,s*.298]){cube(deck,u,.056,.055,.005,.002,.112,0x050505);cube(deck,u,.064,.06,.025,.014,.013,metal)}
 for(let j=0;j<2;j++)rod(deck,[x-.074+j*.052,.055,.15],[x-.074+j*.052,.061,.15],.015,basic(j?0x5bdd87:0xff7c29))
 }
 cube(deck,0,.057,.15,.13,.003,.006,0x060607);cube(deck,0,.064,.15,.013,.012,.028,metal)
 mesh(deck,new T.TubeGeometry(new T.CatmullRomCurve3([V(0,.01,-.17),V(0,0,-.27),V(.19,-.45,-.29),V(.5,-.47,-.25)]),16,.005,6),rubber,0,0,0)

 const ui=document.createElement('div')
 ui.style='position:fixed;inset:0;pointer-events:none;z-index:11;color:#fff4db;font:18px Georgia;text-shadow:0 2px 6px black;text-align:center'
 document.body.append(ui)
 ui.innerHTML='<div style="position:absolute;inset:0;background:#000;opacity:0"></div><div style="position:absolute;left:50%;top:12%;transform:translateX(-50%);width:min(90%,650px)"></div><div style="position:absolute;bottom:7%;width:100%;font-size:clamp(17px,2vw,26px)"></div>'
 const [veil,card,sub]=ui.children
 function title(text,small=''){
 card.innerHTML=text?'<div style="display:inline-block;background:#130e09df;border:1px solid #9a764b;padding:12px 24px;line-height:1.55">'+text+(small?'<br><small style="color:#e6c594">'+small+'</small>':'')+'</div>':''
 }
 const doneSet=new Set(),albumKey='reunion09',temp=group(room,0,0,0)
 let state='intro',time=0,clock=0,cam=null,seq=null,delay=0,voice=null,who=-1,waiting=false,active=0,chosen=0,shot='',pending=null,typing=false,volume=.48,song=0,paused=false,rap=false,music=null,manual=false,photoMode=false,noteText='',finished=false
 let step=0,n=0,value=0,mark=0,offset=0,goal=0,deckIndex=0,draw=false,warp=0,force=0
 const audio=id=>new Audio('party/'+id+(typeof id==='string'&&/^\d{3}$/.test(id)?'.wav':'.mp3'))
 const run=a=>a.play().catch(e=>{if(e.name!=='AbortError')console.warn(e.message)})
 function tune(id){
 music?.pause();music=audio(id);music.volume=0
 music.onended=()=>{if(!rap&&!finished)tune('m'+(song=(song+1)%partyTracks.length))}
 if(!manual)run(music)
 }
 tune('m0')
 function line(id){
 voice?.pause();who=Number(id[0]);voice=audio(id);waiting=true;voice.volume=.92
 sub.textContent=names[who]+' — '+partyLines[id]
 delay=.23;run(voice)
 }
 function sayAll(ids,fn){
 seq=ids.split(' ');seq.push(fn);advance()
 }
 function advance(){
 const next=seq.shift()
 if(typeof next==='function'){seq=null;next()}else line(next)
 }
 function set(s){window.refreshPartyShadow=true;hud.hidden=!['film','replay'].includes(s);state=s;time=0;title('');keys.clear();$('prompt').textContent=''}
 function face(x,y,z){yaw=Math.atan2(x-eye[0],eye[2]-z);pitch=Math.atan2(y-eye[1],Math.hypot(x-eye[0],z-eye[2]))}
 function view(x,y,z,a,b,d){
 eye.splice(0,3,x,y,z);face(a,b,d);cam=[x,y,z,yaw,pitch]
 }
 let oldView,savePose=[],motions=[],overlayActors=[],outfit=null,stashed=[],locked=false
 const orig=[null,goose.root,null,kost,pair[1].p,pair[0].p,midSeat.root,seatedZema.root,nagSeat,sergey]
 const rootPoint=o=>o.getWorldPosition(V())
 const blackout=()=>{veil.style.opacity=0;veil.style.background='#000'}
 function remember(o){savePose.push([o,o.position.clone(),o.quaternion.clone(),o.scale.clone(),o.visible])}
 function hideActor(i){if(i===2)params.hidePep.value=1;else{remember(orig[i]);orig[i].visible=false}}
 // Avoid re-uploading unchanged facial geometry between lines.
 function cachePose(target,key){
 const fn=target[key];if(!fn)return
 let lastA=-1,lastB=-1
 target[key]=function(a,b){if(lastA===a&&lastB===b)return;lastA=a;lastB=b;return fn.call(this,a,b)}
 }
 cachePose(nagSeat.userData,'expression')
 for(const head of [goose.face,...pair.map(p=>p.head)])cachePose(head.userData,'speak')
 const restoreMaterials=[]
 function clean(){
 while(restoreMaterials.length)restoreMaterials.pop()()
 
 for(const [o,p,q,s,vis] of savePose.reverse()){o.position.copy(p);o.quaternion.copy(q);o.scale.copy(s);o.visible=vis}
 params.grapple.value=params.groove.value=0;savePose=[];temp.clear();overlayActors=[];motions=[];params.hidePep.value=0;photoMode=false
 for(const o of stashed)o.visible=true
 stashed=[];warp=0;blackout();$('dot').hidden=false
 }
 function finish(){
 if(active>=1&&active<=9)doneSet.add(active)
 clean();if(oldView){[eye[0],eye[1],eye[2],yaw,pitch]=oldView;oldView=null}
 cam=null;active=0;set('free')
 }
 function result(msg,ids=''){
 set('result');title(msg)
 if(ids)sayAll(ids,finish)
 }
 function loadOutfit(){
 if(!outfit){
 const hidden=new T.Group()
 outfit=Object.values(summerGuests8(hidden,()=>new T.MeshStandardMaterial(),(pts,r,m,p)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>V(...q))),8,r,6),m,0,0,0),Math.random))
 outfit[0].hat.visible=false
 }
 }
 function actorRig(i,x,y,z,a=0){
 loadOutfit()
 const v=outfit[[0,3,1,0,4,5,2,6,7,8][i]]
 if(!v.rest){v.rest=[];v.root.traverse(o=>v.rest.push([o,o.position.clone(),o.quaternion.clone()]))}
 for(const [o,p,q] of v.rest){o.position.copy(p);o.quaternion.copy(q)}
 hideActor(i);temp.add(v.root);v.root.position.set(x,y,z);v.root.rotation.set(0,a,0,'YXZ')
 overlayActors.push([v,i])
 return v
 }
 function sit(v){
 for(const s of ['L','R']){v.at('Thigh'+s).rotation.x=-1.52;v.at('Shin'+s).rotation.x=1.48;v.at('Arm'+s).rotation.x=-.48;v.at('Elbow'+s).rotation.x=-.72}
 }
 // Garland replaces the old room's individual fill lights.
 const points=[]
 home.traverse(o=>{if(o.isPointLight)points.push(o)})
 const peopleLights=points.filter(o=>o.intensity>1.8)
 for(const o of points)if(!peopleLights.includes(o))o.visible=false
 home.children.filter(o=>o.isHemisphereLight).forEach(o=>o.intensity=.55)
 // Merge repeated opaque meshes in local coordinates; animated platters stay separate.
 function batch(node){
 const byMat=new Map()
 node.updateWorldMatrix(true,true)
 const inverse=node.matrixWorld.clone().invert()
 node.traverse(o=>{
 if(!o.isMesh||o.material.transparent||o.children.length||platters.includes(o)||platters.includes(o.parent))return
 const a=byMat.get(o.material)||[];a.push(o);byMat.set(o.material,a)
 })
 for(const [mat,parts] of byMat){
 if(parts.length<2)continue
 const geo=new T.BufferGeometry(),attrs={position:[],normal:[],uv:[]}
 for(const o of parts){
 const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 g.applyMatrix4(inverse.clone().multiply(o.matrixWorld))
 for(const key in attrs)for(const v of g.attributes[key].array)attrs[key].push(v)
 g.dispose();o.removeFromParent()
 }
 for(const key in attrs)geo.setAttribute(key,new T.Float32BufferAttribute(attrs[key],key==='uv'?2:3))
 node.add(new T.Mesh(geo,mat))
 }}
 batch(deck);batch(clutter)
 sub.style.fontFamily=getComputedStyle($('msg')).fontFamily
 sub.style.fontSize=getComputedStyle($('msg')).fontSize
 sub.style.fontWeight=getComputedStyle($('msg')).fontWeight
 const hud=document.createElement('div')
 hud.style.cssText='position:absolute;inset:4%;border:2px solid #fff9;box-shadow:0 0 0 12vw #08101b45;text-align:left;padding:14px;color:white;font: bold 19px monospace;text-shadow:1px 2px black'
 hud.hidden=true;ui.append(hud)
 const pack=group(home,2.29,.749,1.252)
 const blue=print(256,416,(g,w,h)=>{
 g.fillStyle='#eee8db';g.fillRect(0,0,w,h);g.fillStyle='#173270';g.fillRect(0,0,w,245)
 g.fillStyle='#a1874c';g.fillRect(0,242,w,6);g.fillRect(0,78,w,3)
 labelBond('BOND',173,70,'white');labelBond('S T R E E T',214,23,'white');labelBond('BLUE',287,22,'#1c3465');labelBond('КУРЕНИЕ',354,30,'black');labelBond('УБИВАЕТ',390,30,'black');grain(g,w,h)
 function labelBond(t,y,n,c){g.fillStyle=c;g.textAlign='center';g.font='bold '+n+'px Georgia';g.fillText(t,128,y,244)}
 })
 cube(pack,0,.014,0,.083,.028,.13,0x203e84)
 mesh(pack,new T.PlaneGeometry(.083,.13),blue,0,.029,0).rotation.set(-pi/2,0,-pi/2)
 const blazer=top.find(o=>Math.abs(o.position.x-.102)<.001)
 top.forEach(o=>{if(o.position.y>.8)o.visible=false})
 top.push(pack)
 spots[12]=blazer.localToWorld(V(0,.15,0)).toArray();spots[13]=[2.29,.78,1.252];activities[12]='Выпить Блейзер';activities[13]='Закурить · Bond'
 
 let lampTime=0
 function dark(on){
 if(on){lampTime=5;veil.style.opacity=1}
 else{lampTime=0;blackout()}
 }
 const hitSound=()=>{fx(109,.16,.29);fx(59,.27,.25,.04)}
 function move(fn){motions.push(fn)}
 function push(x,y,z,obj){temp.add(obj);obj.position.set(x,y,z);return obj}
 const tableY=.78
 const challenges=['','Пульт','Рестлинг','Карате','Гляделки','Концерт','Кольца','Тир','Напёрстки','Повторяй']
 function start(i){
 if(savePose.length)clean()
 oldView=[...eye,yaw,pitch];active=i===11?1:i
 step=0;n=0;value=0;mark=0;offset=0;force=0;goal=0
 set('dialog')
 switch(active){
 case 1:
 view(.825,1.28,-2.14,.825,.52,-2.69)
 sayAll('103',()=>{deckIndex=song;set('dj');showDJ()});break
 case 2:
 view(-.22,1.35,-.22,1.15,1.56,-.22)
 params.grapple.value=1
 move(()=>{
 const f=state==='fall'?clamp(time/.84):0
 params.grapple.value=1+(value>=.5?f:0)
 params.groove.value=(1-f)*sin(clock*9)
 cam[0]=-.22+.055*sin(time*12)
 cam[1]=1.35-(value<.5?1.09*f:0)
 cam[4]=.19+.04*sin(time*9)+(value<.5?f*.8:-f*.59)
 })
 sayAll('202 011 203',()=>{set('wrestle');value=.5;sayAll('308 404',()=>{})});break
 case 3:karate();break
 case 4:
 view(1.48,1.32,-1.72,1.52,1.395,-2.68)
 remember(pair[1].head);sayAll('401 002',()=>{set('stare');offset=yaw;goal=pitch});break
 case 5:
 view(-.13,1.51,2.36,.06,1.19,-.89)
 sayAll('502 003 503 105',()=>{rap=true;manual=false;tune('old');set('classic')});break
 case 6:
 view(-.9,1.39,.54,-2.31,1.18,1.28)
 sayAll('601 008',()=>set('smoke'));break
 case 7:range();break
 case 8:casino();break
 case 9:
 view(.54,1.43,-.82,1.45,1.17,-.91)
 {const v=actorRig(9,1.32,0,-.91,-pi/2)
 move(()=>{const p=step<4?step:0
 v.at('ArmR').rotation.x=p===0?-2.9:p===3?-1.5:-.14
 v.at('ArmL').rotation.x=p===0?-2.9:-.19
 v.root.rotation.y=-pi/2+(p===2?time*4:0)
 v.root.position.y=step===4?.51*clamp(time/2):p===1?-.36:0
 for(const s of ['L','R']){v.at('Thigh'+s).rotation.x=p===1?-1.25:0;v.at('Shin'+s).rotation.x=p===1?1.94:0}
 if(step===4)v.at('ArmR').rotation.x=-1.5
 if(step===5){v.root.position.y=.51*Math.max(0,1-time*time*6);v.at('ArmR').rotation.x=-1.88;v.at('ArmR').rotation.z=sin(time*10)*.46}
 })}
 set('copy');break
 case 10:set('confirm');title('Сделать общую фотографию?','После фото свободное время закончится.<br>Е — сфотографировать　·　Q — ещё потусить');break
 case 12:case 13:{
 const hand=group(temp,0,0,0)
 if(i===12){remember(blazer);blazer.visible=false;const held=blazer.clone();held.children[4].visible=false;held.visible=true;held.position.set(0,-.125,0);hand.add(held)}
 else {rod(hand,[0,.02,-.102],[0,.02,.046],.005,0xf6e6c5);egg(hand,0,.02,-.103,.005,.006,.005,basic(0xff4311))}
 const skin=0xb07955
 egg(hand,.039,0,0,.039,.063,.041,skin)
 for(let j=0;j<4;j++)rod(hand,[.046,.044-j*.023,-.016],[-.021,.038-j*.023,-.026],.011,skin)
 rod(hand,[.06,0,.018],[.005,.046,.026],.014,skin)
 const forearm=rod(temp,[0,0,0],[0,1,0],.066,skin,.038)
 set('sip');move(()=>{
 const f=sin(pi*clamp(time/2.5))**2,q=new T.Quaternion().setFromEuler(new T.Euler(pitch,-yaw,0,'YXZ'))
 const point=(x,y,z)=>V(x,y,z).applyQuaternion(q).add(V(...eye))
 hand.position.copy(point(.225-.16*f,-.34+.254*f,-.42+(i===12?.137:.215)*f))
 hand.quaternion.copy(q);if(i===12)hand.rotateX(1.27*f)
 const a=point(.39,-.45,-.08),b=hand.localToWorld(V(.06,-.035,.006))
 forearm.position.copy(a).lerp(b,.5);forearm.scale.y=a.distanceTo(b);forearm.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize())
 })
 break}
 }
 }
 function showDJ(){
 title('Pioneer　·　DDJ-SB2<br>‹　'+partyTracks[deckIndex]+'　›','← → выбрать　·　Пробел — играть / пауза　·　↑ ↓ громкость '+Math.round(volume*100)+'%<br>Е — отойти')
 }

 let cups,ball,under,swap,ammo,aimAt,rig,staring,film=[],frameTime=0,photoCanvas,filter
 function place(i,x,y,z,yaw){
 const o=orig[i];remember(o)
 if(i===8){
 for(const child of sofa.children.slice(sofa.children.indexOf(nagSeat)+1)){
 if(child.isLight)break
 remember(child);child.visible=false
 }
 nagSeat.userData.arms.forEach((arm,j)=>{remember(arm);arm.visible=true;arm.rotation.z=j?.21:-.21})
 }
 o.position.copy(o.parent.worldToLocal(V(x,y,z)))
 o.quaternion.copy(o.parent.getWorldQuaternion(new T.Quaternion()).invert()).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),yaw))
 return o
 }
 function straight(o){
 for(const side of ['L','R'])for(const name of ['Thigh','Shin','Foot','Arm','Elbow']){
 const bone=o.getObjectByName(name+side)
 if(bone){remember(bone);bone.rotation.set(0,0,0)}
 }}
 function upright(i,x,z){
 const {p,torso}=pair[i===5?0:1]
 place(i,x,0,z,0);remember(torso);torso.position.set(0,0,0);torso.rotation.x=0
 for(const o of p.children)if(o!==torso){remember(o);o.visible=o!==p.children.at(-1)}
 return p
 }
 function karate(){
 view(.28,1.49,1.73,-.45,.98,-.65)
 const k=place(3,-.56,.075,-.69,.29)
 straight(k)
 const joint=name=>k.getObjectByName(name)
 const double=k.clone(),shade=basic(0x0b060a)
 double.traverse(o=>{if(o.isMesh)o.material=shade})
 temp.add(double);double.position.set(.43,.07,-1.72);double.rotation.y=-.34;double.visible=false
 const path=[];let replay=false
 move(()=>{
 if(state!=='film'&&state!=='replay')return
 const t=time,jump=clamp((t-1.42)/1.07),air=sin(pi*jump),kick=sin(pi*clamp((t-1.82)/.62)),f=clamp((t-2.65)/.75)
 const ease=f*f*(3-2*f)
 k.rotation.y=-pi/2+.29+pi*2*(1-(1-jump)**2)
 k.rotation.z=-ease*1.52+.19*kick
 k.position.y=.075+.42*air+.102*ease-.07*sin(pi*clamp((t-1)/.42))
 k.position.z=2+.23*jump+.13*f
 joint('ThighL').rotation.x=-1.87*kick
 joint('ShinL').rotation.x=.74*air*(1-kick)
 joint('ThighR').rotation.x=-.58*air
 joint('ShinR').rotation.x=1.28*air
 joint('ArmL').rotation.z=.34+air
 joint('ArmR').rotation.z=-.42-air
 if(!replay)path.push([t,yaw,pitch])
 else{const a=path.find(a=>a[0]>=t)||path.at(-1);if(a){cam[3]=a[1];cam[4]=a[2]}}
 if(state==='replay'&&!replay){replay=true;double.visible=true}
 })
 sayAll('303',()=>{set('record');title('●　КАМЕРА　　00:00','ЛКМ — начать запись')})
 }
 function range(){
 hideActor(2)
 view(-.53,1.57,-1.24,-2.44,1,-1.86)
 sayAll('701 702',()=>{
 hideActor(3)
 for(const o of tableItems){remember(o);o.visible=false}
 const board=print(512,128,(g,w,h)=>{g.fillStyle='#622817';g.fillRect(0,0,w,h);for(let i=0;i<190;i++){g.fillStyle=i%2?'#26080226':'#eb9e6030';g.fillRect(Math.random()*w,Math.random()*h,180,1)}grain(g,w,h)})
 cube(temp,-2.56,.38,-1.89,.63,.76,1.37,board)
 ammo=[0,1,2,3,4].map((j)=>{
 const b=bottle(temp,j%3,-2.39,.76,-2.39+j*.25)
 if(j%2){b.clear();rod(b,[0,0,0],[0,.14,0],.05,labels[2]);rod(b,[0,.14,0],[0,.145,0],.051,metal)}
 return b})
 const sling=group(temp,0,0,0)
 rod(sling,[0,-.2,0],[0,-.065,0],.017,board)
 for(const s of [-1,1]){
 rod(sling,[0,-.065,0],[s*.069,.023,0],.013,board)
 rod(sling,[s*.069,.023,0],[0,-.042,.14],.004,0x44332b)
 }
 egg(sling,0,-.042,.14,.012,.014,.013,0x47413c)
 move(()=>{sling.position.fromArray(eye).add(V(0,-.092,-.44).applyEuler(new T.Euler(pitch,-yaw,0,'YXZ')));sling.rotation.set(pitch,-yaw,0,'YXZ')})
 set('range')
 })
 }
 function fire(){
 const eyeV=V(...eye),dir=V(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch))
 function near(p,r){const v=p.clone().sub(eyeV),d=v.dot(dir);return d>0&&v.addScaledVector(dir,-d).length()<r}
 n++;fx(280,.13,.14)
 const b=ammo.find(o=>o.visible&&near(o.position.clone().add(V(0,.112,0)),.148))
 if(b){
 step++;b.visible=false;fx(2000,.2,.1);fx(1370,.18,.11,.08)
 const at=clock
 for(let j=0;j<10;j++){
 const shard=cube(temp,...b.position.toArray(),.018,.032,.011,j%2?metal:0x805335)
 move(()=>{const t=clock-at;shard.visible=t<.69;shard.position.set(b.position.x+t*.37,.85+t*(1+j*.21)-5*t*t,b.position.z+t*sin(j)*.41);shard.rotation.x=t*j})
 }
 }else if(near(V(0,2.145,-.1),.16)){
 dark(true);line('703')
 }else if(near(V(-2.95,1.91,.54),.245)){
 const pic=home.children.find(o=>Math.abs(o.position.y-1.91)<.005&&Math.abs(o.position.x+2.954)<.01)
 if(pic)pic.rotation.z=.38
 line('307')
 }
 }
 function casino(){
 view(1.59,1.42,1.38,2.43,.83,1.38)
 for(const o of top){remember(o);o.visible=false}
 const skin=print(512,256,(g,w,h)=>{g.fillStyle='#922529';g.fillRect(0,0,w,h);for(let y=10;y<h;y+=12){g.fillStyle='#faece22b';g.fillRect(0,y,w,3)}grain(g,w,h)})
 cups=[0,1,2].map(j=>{
 const o=group(temp,2.42,.746,1.387+(j-1)*.204)
 rod(o,[0,0,0],[0,.157,0],.065,skin,.044);rod(o,[0,0,0],[0,.008,0],.068,0xf5dfc0)
 rod(o,[0,.156,0],[0,.16,0],.045,0xffdbbb);return o})
 ball=egg(temp,2.42,.77,1.387,.022,.022,.022,0xf5bc35)
 under=1;sayAll('801',shuffle)
 }
 function shuffle(){
 set('shuffle');swap=null;offset=0
 ball.visible=true;ball.position.z=cups[under].position.z
 }
 function mixCups(){
 const speed=.63-step*.1
 if(time<1){cups[under].position.y=.746+.17*sin(pi*time);return}
 cups[under].position.y=.746
 if(!swap){
 if(offset>=3+step){set('guess');line('802');return}
 const a=Math.floor(Math.random()*3),b=(a+1+Math.floor(Math.random()*2))%3
 swap=[a,b,cups[a].position.z,cups[b].position.z,time];ball.visible=false
 }
 const [a,b,x,z,t]=swap,f=clamp((time-t)/speed)
 cups[a].position.z=x+(z-x)*f;cups[b].position.z=z+(x-z)*f
 cups[a].position.x=2.42+.14*sin(pi*f);cups[b].position.x=2.42-.14*sin(pi*f)
 if(f===1){swap=null;offset++}
 }
 function chooseCup(index){
 const id=cups.indexOf([...cups].sort((a,b)=>a.position.z-b.position.z)[index])
 set('reveal');cups[id].position.y=1.02;cups[under].position.y=1.02;ball.position.z=cups[under].position.z;ball.visible=true
 if(id===under)n++
 if(++step<3){sayAll(id===under?'803':'804',()=>{for(const o of cups)o.position.y=.746;shuffle()})}
 else{
 ball.visible=false
 const tiny=nagSeat.clone()
 temp.add(tiny);tiny.scale.setScalar(.105);tiny.rotation.set(0,-pi/2,0)
 move(()=>{tiny.position.set(2.42-time*.21,.695+.013*Math.abs(sin(time*16))-Math.min(.69,Math.max(0,time-1.1)**2*2),ball.position.z+time*.062)})
 sayAll('009 805',finish)
 }
 }
 function smokeRing(){
 const good=value>.34&&value<.7
 const o=mesh(temp,new T.TorusGeometry(.1,.014,7,28),new T.MeshBasicMaterial({color:0xe6e4dc,transparent:true,opacity:.6,depthWrite:false}),...eye)
 const at=clock,d=V(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch))
 o.quaternion.setFromUnitVectors(V(0,0,1),d)
 const p=V(...eye)
 move(()=>{const t=clock-at;o.position.copy(p).addScaledVector(d,.22+t*1.52);o.position.y+=t*.08;o.scale.setScalar(.44+t*.86);o.material.opacity=Math.max(0,.68-t*.3)})
 n++;if(good)step++
 const g=rootPoint(goose.h).sub(p)
 if(g.dot(d)>0&&g.clone().cross(d).length()<.42)line('107')
 else if(!good)line('603')
 else line('602')
 }

 const items=['Пакетик с глазом','Цена вопроса — свобода','Билет','Выпускник 2016','Старейшина Медовая','Шприц','Шлемофон Костяна','Общая фотография']
 let tin,lid,keepsake,cardPic,saveError=false
 function save(){
 try{localStorage.setItem(albumKey,JSON.stringify({photo:shot,note:noteText,stored:step,done:[...doneSet],finished}))}
 catch(e){saveError=true;console.warn(e.message)}
 }
 function photo(){
 clean();set('posing');photoMode=true
 view(-1.32,1.34,-.24,2.1,1.11,-.24)
 view(-1.75,1.32,-.22,2.1,1,-.22)
 place(1,2.23,-.382,-.21,-1.57)
 place(3,2.21,-.053,-.89,-1.3)
 place(6,1.31,.448,.115,-1.76)
 place(7,1.31,.478,-.69,-1.25)
 place(8,2.27,-.16,.65,-1.7)
 place(9,2.13,0,1.104,-1.96)
 upright(4,2.66,-.59).rotation.y=-1.47
 upright(5,2.66,.235).rotation.y=-1.72
 const board=print(512,80,(g,w,h)=>{g.fillStyle='#6d3624';g.fillRect(0,0,w,h);grain(g,w,h)})
 cube(temp,1.32,.391,-.12,.36,.078,1.54,board)
 for(const z of [-.78,.53])cube(temp,1.32,.18,z,.31,.36,.056,board)
 params.grapple.value=-1
 remember(drink);drink.visible=false;remember(goose.at('ArmL'));goose.at('ArmL').rotation.z=1.16
  sayAll('706 012 206 707 108',()=>{set('photo');title('Все в сборе','ЛКМ — сфотографировать')})
 }
 function capture(){
 if(!pending)return
 const cb=pending;pending=null
 const g=canvas2(1080,Math.round(1080*c.height/c.width))
 g.drawImage(c,0,0,g.canvas.width,g.canvas.height)
 cb(g.canvas.toDataURL('image/jpeg',.91))
 }
 function take(){
 set('exposing')
 pending=url=>{
 shot=url;step=0;save();fx(1330,.07,.17)
 set('flash');veil.style.background='white';veil.style.opacity=1
 for(const [v] of overlayActors)v.root.visible=false;params.grapple.value=0
 nagSeat.visible=false;clutter.visible=deck.visible=false
 }
 }
 function capsule(){
 clean();deck.visible=clutter.visible=true
 hideActor(3)
 for(const o of tableItems){remember(o);o.visible=false}
 set('tinIntro');view(-1.61,1.51,-1.89,-2.46,.86,-1.89)
 cube(temp,-2.56,.38,-1.89,.63,.76,1.37,print(256,256,(g,w,h)=>{g.fillStyle='#752f20';g.fillRect(0,0,w,h);grain(g,w,h)}))
 tin=group(temp,-2.48,.76,-1.89)
 mesh(tin,new T.CylinderGeometry(.162,.16,.29,48,1,true,-pi/2),labels[4],0,.145,0).rotation.y=pi/2
 rod(tin,[0,.006,0],[0,.284,0],.158,0x23170e)
 for(const y of [.006,.287])rod(tin,[0,y,0],[0,y+.006,0],.164,metal)
 lid=group(tin,0,.298,.36);rod(lid,[0,-.294,0],[0,-.27,0],.165,0x912317)
 for(let j=0;j<3;j++)mesh(lid,new T.TorusGeometry(.144-j*.009,.002,5,40),0xb84225,0,-.269,0).rotation.x=pi/2
 sayAll('604 013 309',()=>{set('tin');showItem()})
 }
 function showItem(){
 title('Капсула времени　·　'+(step+1)+' / 8','Е — положить　'+items[step])
 const sources=[pics[3],yardPics[3],midPics[3],shorePics[3],null,null,null,shot]
 keepsake=group(temp,-2.31,1.17,-1.89)
 if(sources[step]){const photo=sheet(keepsake,0,0,0,.21,.165,sources[step]);photo.rotation.set(-.35,pi/2,0,'YXZ')}
 else if(step===4)bottle(keepsake,1,0,-.135,0)
 else if(step===5){rod(keepsake,[0,-.06,0],[0,.068,0],.016,0xe5ddd7);rod(keepsake,[0,-.113,0],[0,.1,0],.004,metal);rod(keepsake,[0,.094,0],[0,.104,0],.023,0x37a4aa)}
 else {loadOutfit();const hat=outfit[0].hat.clone();keepsake.add(hat);hat.visible=true;hat.rotation.y=1.13}
 }
 function writeLetter(){
 set('note');typing=true;document.exitPointerLock()
 card.style.pointerEvents='auto'
 card.innerHTML='<div style="background:#d6bd91;color:#372317;text-shadow:none;padding:26px;box-shadow:0 12px 64px #000b;transform:rotate(-1deg)">ПОСЛАНИЕ СЕБЕ　/　ОТКРЫТЬ ЧЕРЕЗ 10 ЛЕТ<textarea maxlength="500" placeholder="Напиши себе пару слов…" style="display:block;width:100%;height:28vh;background:repeating-linear-gradient(transparent 0 29px,#795b3933 29px 30px);color:#322719;font:italic 20px/30px Georgia;border:none;resize:none;margin:20px auto"></textarea><button style="cursor:pointer;background:#60251a;color:#fff4dc;border:none;padding:14px 28px;font:18px Georgia">Сложить записку и закрыть банку</button></div>'
 const input=card.querySelector('textarea');input.focus()
 card.querySelector('button').onclick=()=>{
 noteText=input.value;save();typing=false;card.style.pointerEvents='none'
 c.requestPointerLock()?.catch(()=>{});set('close');rustle()
 }
 }
 function sleep(){
 clean();set('sleep');view(2.15,.88,-.12,-1.88,1.23,-1.48)
 sayAll('207 014 208',()=>{set('blink');manual=true;music.pause()})
 }
 function blink(){
 const cycle=Math.floor(time/2.5),k=time%2.5
 veil.style.opacity=cycle>=4?1:clamp((k-1.42)*1.5)
 if(cycle>=1){for(const i of [1,3,7,9])orig[i].visible=false}
 if(cycle>=2){for(const i of [4,5,6,8])orig[i].visible=false;orig[1].visible=true;for(const child of sofa.children.slice(sofa.children.indexOf(nagSeat)+1)){if(child.isLight)break;child.visible=false}}
 if(cycle>=3){params.hidePep.value=1;orig[1].visible=false;room.visible=false;home.children.filter(o=>o.isLight||o.isInstancedMesh||o.isSpotLight).forEach(o=>o.visible=false)}
 if(cycle>=4){set('call');title('Пеп','Входящий вызов　·　E — ответить');for(let j=0;j<5;j++)fx(630+j%2*146,.27,.12,j*.35)}
 }

 function action(k){
 if(state==='free'){
 if(k==='KeyE'&&chosen)start(chosen)
 if(k==='KeyJ'){set('journal');title('Все в сборе',challenges.slice(1).map((s,i)=>(doneSet.has(i+1)?'✓ ':'· ')+names[i+1]+' — '+s).join('<br>')+'<br>J — закрыть')}
 return
 }
 if(state==='journal'&&k==='KeyJ')finish()
 if(state==='confirm'){if(k==='KeyQ')finish();else if(k==='KeyE')photo()}
 else if(state==='dj'&&!waiting){
 if(k==='KeyE'){finish();return}
 if(k==='ArrowUp'||k==='ArrowDown')volume=clamp(volume+(k==='ArrowUp'?.1:-.1))
 if(k==='ArrowRight'||k==='ArrowLeft'){song=deckIndex=(deckIndex+partyTracks.length+(k==='ArrowRight'?1:-1))%partyTracks.length;manual=false;tune('m'+song)}
 if(k==='Space'){
 manual=!manual
 if(manual){music.pause();sayAll('104 501',showDJ)}
 else run(music)
 }
 showDJ()
 }
 else if(state==='wrestle'&&k==='Click')value=clamp(value+.042)
 else if(state==='rap'){
 if(k==='KeyQ'||k==='KeyE'&&time>10)endRap()
 if(k==='Click'||k==='RightClick'){force=.79;mark=Number(k==='RightClick')}
 if(k==='KeyE'&&time<=10){force=1;fx(464,.16,.08)}
 }
 else if(state==='record'&&k==='Click'){set('countdown');sayAll('005 304',()=>set('film'))}
 else if(state==='range'&&k==='Click'&&n<5&&!waiting&&!lampTime)fire()
 else if(state==='smoke'&&k==='Click'&&!waiting&&n<3)smokeRing()
 else if(state==='guess'&&!waiting){
 const answer=['Digit1','Digit2','Digit3'].indexOf(k)
 if(answer>=0)chooseCup(answer)
 else if(k==='Click')chooseCup(clamp(Math.round(1+(yaw-pi/2)*4.3),0,2))
 }
 else if(state==='copy'&&step<4&&['Space','KeyC','KeyR','KeyE'][step]===k){step++;time=0;fx(530+step*74,.1,.09)}
 else if(state==='photo'&&k==='Click')take()
 else if(state==='reviewPhoto'){
 if(k==='KeyE')capsule()
 if(k==='KeyJ')title('<img style="max-width:100%;max-height:53vh" src="'+shot+'">','Е — к капсуле времени')
 }
 else if(state==='tin'&&k==='KeyE'){set('drop');rustle()}
 else if(state==='bury'&&k==='KeyE'){set('buried')
 view(-.08,1.13,-.39,-.66,.25,-1.71)
 move(()=>{const f=clamp(time/1.3);tin.position.set(-.42-.26*f,.56-.55*f,-1.04-.91*f);tin.rotation.y=.4*f})
 sayAll('708 406 109',sleep)}
 else if(state==='call'&&k==='KeyE'){set('end');sayAll('209',()=>{
 finished=true;save();title('Пять минут спустя',saveError?'Не удалось сохранить записку':'Конец демоверсии　·　J — общая фотография')
 })}
 else if(finished&&k==='KeyJ')title('<img style="max-width:100%;max-height:53vh" src="'+shot+'">','Все в сборе')
 }
 
 function endRap(){
 rap=false;music.pause();force=0;set('outro')
 sayAll('506 004 507',()=>{manual=false;tune('m'+song);finish()})
 }
 // Retain original seated upper bodies, with the basement standing trouser rig.
 function standGuest(i,x,z,a){
 const o=place(i,x,i===8?.158:i===9?.42:.834,z,a)
 renderer.localClippingEnabled=true
 const plane=new T.Plane(V(0,1,0),-.992)
 const copies=new Map()
 o.traverse(m=>{
 if(!m.isMesh)return
 const prev=m.material
 if(!copies.has(prev)){
 const mat=prev.clone();mat.clippingPlanes=[plane];mat.clipShadows=true
 copies.set(prev,mat);restoreMaterials.push(()=>mat.dispose())
 }
 m.material=copies.get(prev);restoreMaterials.push(()=>m.material=prev)
 })
 const legs=group(temp,x,0,z);legs.rotation.y=a;legs.scale.y=1.105
 for(const part of pair[0].p.children.slice(1,11)){
 const clone=part.clone();clone.visible=true;legs.add(clone)
 }
 return o
 }
 function concert(){
 set('rap');tune('new')
 const mc=upright(5,.07,-1.34)
 const san=upright(4, .74,-1.89)
 const k=place(3,-1.91,.08,-1.59,.65);straight(k)
 const g=place(1,1.06,.025,.24,-1.3);straight(g)
 const sr=standGuest(9,1.31,-.62,-1.25)
 standGuest(6,-1.61,-.48,.9);standGuest(7,-1.27,.46,1.31);standGuest(8,1.46,-1.5,-1.03)
 remember(drink);drink.visible=false
  const hands=[-1,1].map(s=>{
 const arm=group(temp,0,0,0)
 rod(arm,[0,-.32,.08],[0,-.05,0],.052,0xb27b58,.039)
 egg(arm,0,0,0,.054,.072,.036,0xc18965)
 for(let j=0;j<4;j++)rod(arm,[j*.022-.033,.03,0],[j*.023-.033,.132,0],.011,0xbd8161)
 return arm})
 move(()=>{
 const b=sin(time*7.7)
 mc.position.z=-1.34+clamp(time/1.26)*.82
 mc.position.y=.068*Math.abs(b);mc.rotation.y=.35*sin(time*1.6)
 mc.rotation.z=.085*b
 san.rotation.z=.14*sin(time*4);san.position.y=.11*Math.max(0,b)
 k.rotation.x=.09+.19*sin(time*7.7)
 k.getObjectByName('ArmL').rotation.z=2.84+.22*b
 g.rotation.z=.13*sin(time*3.85);g.position.y=.045+.115*Math.abs(b)
 goose.at('ArmL').rotation.x=-1.93+.47*b
 sr.rotation.y=-1.46+.47*sin(time*3.85)
 params.groove.value=sin(time*5.77)
 orig[6].rotation.x=.12+.15*sin(time*3.85)
 orig[7].rotation.y=1.31+.46*sin(time*4)
 orig[8].rotation.z=.145*sin(time*5.31)
  for(const [j,h] of hands.entries()){
 h.visible=force>0;h.position.fromArray(eye).add(V((j?1:-1)*.24,-.17+.09*b,-.47).applyEuler(new T.Euler(pitch,-yaw,0,'YXZ')))
 h.rotation.set(pitch,-yaw,b*.2,'YXZ');h.children[3].visible=h.children[4].visible=!mark
 }
 })
 }
 function key(e){
 if(!afterDacha8||mode!=='play')return
 if(typing){e.stopImmediatePropagation();return}
 if(e.code==='Escape'||e.code==='KeyF'||e.code==='KeyG')return
 if(state==='free'&&!['KeyE','KeyJ','Tab'].includes(e.code))return
 e.preventDefault();e.stopImmediatePropagation()
 if(!e.repeat)action(e.code==='Tab'?'KeyJ':e.code)
 }
 window.addEventListener('keydown',key,true)
 window.addEventListener('mousedown',e=>{
 if(mode==='play'&&!typing&&afterDacha8&&state!=='free'){e.stopImmediatePropagation();action(e.button===2?'RightClick':'Click')}
 },true)
 window.addEventListener('contextmenu',e=>{if(afterDacha8)e.preventDefault()})
 window.addEventListener('mousemove',e=>{
 if(mode!=='play'||!afterDacha8||state==='free'||state==='range'||state==='smoke'||state==='stare'||state==='guess'||state==='film'||state==='rap')return
 e.stopImmediatePropagation()
 },true)
 function aim(){
 if(!cam||state==='free'||!afterDacha8)return
 const loose=['range','smoke','stare','guess','film','rap'].includes(state)
 if(!loose){yaw=cam[3];pitch=cam[4]}
 eye.splice(0,3,...cam.slice(0,3))
 }
 const rack=room.children.filter(o=>o.isGroup)
 const lightLevels=peopleLights.map(o=>o.intensity)
 const visor=pair[1].head
 const controls=['Пробел — поднять руки','C — присесть','R — повернуться','E — показать пальцем','Повтори движение','…']
 const scoreText=()=>doneSet.size+' / 9　·　'+(doneSet.size>=5?'P — общее фото':'До фото ещё '+(5-doneSet.size))+'　·　J — список'
 function idle(){
 chosen=0;let best=.78
 const d=V(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch))
 for(let i=1;i<spots.length;i++){
 if(i===10)continue
 const p=V(...spots[i]).sub(V(...eye)),r=p.length(),score=p.normalize().dot(d)-.035*r
 if(i>=12&&r<1.96&&score+.035*r>.994&&score+.035*r>best){best=score+.035*r;chosen=i;continue}
 if(i<12&&r<2.58&&score>best){best=score;chosen=i}
 }
 if(chosen===7&&doneSet.size>=5){$('help').textContent='E — тир　·　P — сделать общую фотографию'}
 else $('help').textContent=scoreText()
 $('prompt').textContent=chosen?'E — '+(names[chosen]?names[chosen]+' · ':'')+activities[chosen]+(doneSet.has(chosen)?' ✓':''):''
 }
 function blocked(x,z){
 if(!afterDacha8)return false
 if(pair.some(({p})=>Math.hypot(p.position.x-x,p.position.z-z)<.45))return true
 if(state!=='free')return true
 return x< -1.86&&z< -1.06||x> -1.32&&x<.08&&z< - .86||x>-.79&&z< -2.13||Math.hypot(x-1.52,z+2.06)<.24||Math.hypot(x+1.86,z-.19)<.24||x>1.46&&z> -1.55&&z<1.73
 }
 // Keep the bottle in the same hand throughout the seated animation.
 const hand=goose.at('HandR'),joints=['ElbowR','ArmR'].map(name=>goose.at(name))
 const rest=joints.map(j=>j.quaternion.clone())
 const drink=bottle(hand,2,0,0,0)
 function sipBeat(){
 const lift=clamp((sin(.71*clock)-.42)*2)
 goose.body.rotation.z=.036*sin(clock*2.35)
 joints.forEach((j,i)=>j.quaternion.copy(rest[i]))
 const mouth=goose.h.localToWorld(V(0,-.045,.108))
 if(lift){
 const dest=rootPoint(hand).lerp(goose.h.localToWorld(V(-.04,-.096,.25)),lift)
 for(let i=0;i<4;i++)for(const j of joints){
 const pos=rootPoint(j),inv=j.parent.getWorldQuaternion(new T.Quaternion()).invert()
 const dir=v=>v.sub(pos).applyQuaternion(inv).normalize()
 j.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(dir(rootPoint(hand)),dir(dest.clone())))
 }}
 const axis=V(0,1,0).lerp(mouth.sub(rootPoint(hand)).normalize(),lift).normalize()
 drink.quaternion.setFromUnitVectors(V(0,1,0),axis.applyQuaternion(hand.getWorldQuaternion(new T.Quaternion()).invert()))
 drink.position.copy(V(0,-.104,0).applyQuaternion(drink.quaternion))
 }
 let nextDance=22,nextGuest=4
 function tick(dt){
 time+=dt;clock+=dt
 $('help').textContent=$('prompt').textContent=$('msg').textContent=''
 ui.hidden=false
 if(waiting){
 delay-=dt
 if(voice.ended||voice.error||delay< -12&&voice.paused){
 who=-1;waiting=false;sub.textContent=''
 if(seq)advance()
 }}
 if(music){
 const dist=Math.hypot(.83-eye[0],-2.69-eye[2])
 music.volume=muted||manual?0:volume*(waiting?.25:1)*(rap?1:1/(1+.075*dist*dist))
 }
 for(const p of platters)if(!manual)p.rotation.y=clock*2
 const beat=manual?0:sin(clock*(rap?7.7:4.7))
 for(const [i,l] of peopleLights.entries())l.intensity=lightLevels[i]*(state==='rap'?1+.36*beat:1)
 const lips=waiting?.12+.76*Math.abs(sin(clock*14)):0
 say=who===2?lips:0;courtHead.rotation.y=-.19+.23*sin(clock*.81);redHead47.rotation.y=.17+.08*sin(clock*.84)
 redSpeech47(who===3?lips:0)
 pair.forEach(({head},i)=>{head.userData.speak(who===5-i?lips:0);head.rotation.z=.06*sin(clock*2.7+i);head.rotation.x=-.14+.052*beat})
 midSeat.pose(clock,who===6?lips:0,Math.max(0,sin(clock*.71))**6,false)
 seatedZema.pose(clock,who===7?lips:0,'relax')
 nagSeat.userData.expression?.(clock%4.5<.09?1:0,who===8?lips:0)
 goose.face.userData.speak?.(who===1?lips:0)
 goose.h.rotation.x=.08*beat;goose.h.rotation.y=.26*sin(clock*.82)
 if(!photoMode&&state!=='rap'&&goose.root.visible)sipBeat()
 if(state==='free'){
 params.groove.value=.42*beat
 sergey.rotation.z=.055*sin(clock*2.35)
 pair.forEach(({torso},i)=>torso.rotation.z=.048*sin(clock*(i?2.35:4.7)+i))
 if(clock>nextDance){
 nextDance=clock+17
 const i=nextGuest;nextGuest=i===4?5:4
 const x=spots[i][0]
 if(Math.hypot(eye[0]-x,eye[2]+1.86)>.95){
 const p=upright(i,x,-1.91),at=clock
 move(()=>{const t=clock-at;p.rotation.z=.112*sin(t*(i===5?4.7:2.35));p.rotation.y=.22*sin(t*2);p.position.y=.052*Math.abs(sin(t*4.7));if(t>6)clean()})
 }
 }
 }
 courtHead.rotation.z=.062*sin(clock*3.1)
 for(const [v,i] of overlayActors)v.face.userData.speak?.(i===5&&state==='rap'?.16+.74*Math.abs(sin(time*16)):i===who?lips:0)
 if(lampTime>0&&(lampTime-=dt)<=0)dark(false)
 force=Math.max(0,force-dt)
 if(state==='free')idle()
 if(state==='result'&&!waiting&&time>1.36)finish()
 if(state==='sip'&&time>2.5)finish()
 if(state==='stare'){
 const f=clamp(time/6)
 visor.rotation.z=f*f*pi;visor.scale.set(1+.36*f,1-.21*f,1+.12*f)
 $('help').textContent='Смотри Сане в глаза　·　'+Math.ceil(7-time)
 if(Math.hypot(yaw-offset,pitch-goal)>.24)result('Отвёл взгляд','402')
 else if(time>7)result('Саня моргнул','403')
 }
 if(state==='wrestle'){
 value=clamp(value-dt*.119)
 title('Пеп　 <meter min="0" max="1" value="'+value+'" style="width:220px"></meter>　 Миша','Быстро нажимай ЛКМ')
 if(time>8&&!waiting){set('fall');hitSound()}
 }
 if(state==='fall'&&time>1.14)result(value>=.5?'Победа':'Пеп победил',value>=.5?'204':'205')
 if(state==='classic'&&time>6){set('switch');sayAll('504 106 302 505',concert)}
 if(state==='rap'){
 $('help').textContent='ЛКМ — качать рукой　·　ПКМ — коза　·　Q — к финалу выступления'
 if(music.ended||music.error)endRap()
 }
 if(state==='film'||state==='replay')hud.innerHTML=(state==='film'?'<b style="color:#ff4747">● REC</b>':'▶ PLAY')+'　00:00:0'+Math.min(9,Math.floor(time))+'<span style="float:right">▂▄▆　▰▰▰</span><div style="position:absolute;bottom:14px">QVGA　3GP　　1.0×</div><div style="position:absolute;top:48%;left:46%;font-size:30px">[　 ]</div>'
 if(state==='film'){

 if(!waiting&&time>2.84&&step===0){step++;hitSound();line('305')}
 if(!waiting&&step&&time>4.5){set('replay')}
 }
 if(state==='replay'&&time>3.7){set('filmEnd');sayAll('006 306 007',finish)}
 if(state==='range'){
 $('help').textContent='ЛКМ — выстрел　·　Осталось '+(5-n)+'　·　Попадания '+step
 if(n>=5&&!waiting&&!lampTime)result(step+' из 5',step>=3?'704':'705')
 }
 if(state==='smoke'){
 value=.5+.5*sin(time*3.2)
 $('help').textContent='ЛКМ в центре шкалы　·　'+n+'/3'
 title('·············[　　　]·············','<meter style="width:240px" value="'+value+'"></meter>')
 if(n>=3&&!waiting)result('Колец получилось　'+step)
 }
 if(state==='shuffle')mixCups()
 if(state==='guess')$('help').textContent='Выбери стаканчик слева направо　·　1　2　3'
 if(state==='copy'){
 $('help').textContent=controls[step]
 if(step===4&&time>2.5&&!waiting){line('010');step=5;time=0}
 if(step===5&&time>1.75&&!waiting)finish()
 }
 if(state==='flash'){
 if(time>.13){veil.style.opacity=0;veil.style.background='#000'}
 if(time>.68){set('reviewPhoto');title('<img src="'+shot+'" style="width:100%;max-height:52vh;object-fit:contain">','Фото добавлено в журнал　·　Е — к капсуле времени')}
 }
 if(state==='drop'){
 const f=clamp(time/.65);keepsake.position.y=1.17-.26*f;keepsake.position.x=-2.31-.17*f;keepsake.scale.setScalar(1-.94*f)
 if(f===1){keepsake.removeFromParent();set('recall')
 const next=()=>{step++;save();if(step===8)writeLetter();else{set('tin');showItem()}}
 const voiceId={0:'508',4:'405',5:'310'}[step]
 if(voiceId)sayAll(voiceId,next);else next()}
 }
 if(state==='close'){
 const f=clamp(time/1.2);lid.position.set(0,.298+.286*f+.13*sin(pi*f),.36*(1-f))
 if(f===1){set('bury');title('Капсула закрыта','Е — спрятать за кирпичами у лавки')}
 }
 if(state==='sleep')cam[4]=.14+.025*sin(time)
 if(state==='blink')blink()
 for(const fn of motions)fn()
 }
 window.addEventListener('keydown',e=>{if(typing||mode!=='play'||state!=='free')return;if(e.code==='KeyP'&&doneSet.size>=5)start(10)},true)
 document.addEventListener('pointerlockchange',()=>{
 if(typing)return
 if(!document.pointerLockElement){voice?.pause();music?.pause();paused=true}
 else if(paused){if(waiting)run(voice);if(!manual)run(music);paused=false}
 })
 sayAll('001 101 201 102 301',finish)
 return {tick,aim,capture,blocked,get typing(){return typing},get height(){return cam?.[1]}}
}
