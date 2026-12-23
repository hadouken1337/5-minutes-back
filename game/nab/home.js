// The same room, actors, audio mixer and album used by the earlier chapters.
const shoreBook={bits:0,ribbon:false}
const shorePics=[filesNab.photo0,filesNab.photo1,filesNab.photo2,filesNab.лента]
const shoreLegends=[['Когда-то эти парни думали','о спонсорстве Thrasher'],['Ленинский район —','ему похуй на закон'],['Они ещё не знали, что ждёт','их после школы']]
const nagText=['Миша — Нагец, ты чё, охуел, бля?','Нагец — А я-то чё сделал?','Миша — Да я только что, нахуй, тобой был.','Пеп — Всё, пацаны, ему больше не давайте.','Миша — Ты настоящий Нагец?','Нагец — Да заебал ты уже.']
function shoreFoley(kind){
 if(!mix)return
 const times={spark:[.09,3700,.12],gasp:[.29,1750,.24],breath:[.52,970,.09],push:[.23,320,.47]}
 const [length,hz,gain]=times[kind],t=ctx.currentTime
 const a=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),amp=ctx.createGain()
 a.buffer=mix.noise;filter.type='bandpass';filter.frequency.value=hz
 filter.frequency.exponentialRampToValueAtTime(hz*(kind==='gasp'?1.5:.52),t+length)
 amp.gain.setValueAtTime(.0001,t);amp.gain.linearRampToValueAtTime(gain,t+length*(kind==='push'?.06:.27))
 amp.gain.exponentialRampToValueAtTime(.0001,t+length)
 a.connect(filter);filter.connect(amp);amp.connect(mix.main);a.start(t);a.stop(t+length)
 if(kind==='push')fx(80,.16,.19,0,0,114)
}
function startShore(directReturn=false){
 if(shoreActive)return
 shoreActive=true;keys.clear();mode='shore';watchStart=null;exploration=null
 found=3;photos=7;item=true;yardBook.bits=midBook.bits=7;yardBook.bottle=midBook.ticket=true
 audio()
 mix.music.gain.cancelScheduledValues(ctx.currentTime);mix.music.gain.setTargetAtTime(0,ctx.currentTime,.03)
 for(const [id,b64] of Object.entries(nabVoices)){
 if(!clips[id])ctx.decodeAudioData(Uint8Array.from(atob(b64),s=>s.charCodeAt(0)).buffer).then(v=>clips[id]=v).catch(()=>{})
 }
 $('fade').style.opacity=0;$('hud').hidden=true;panel.style.display='none'
 const node=document.createElement('div')
 document.body.appendChild(node)
 const root=node.attachShadow({mode:'open'})
 const saved=[...[ 'onblur','onresize','onkeyup','onkeydown'].map(k=>[window,k,window[k]]),...['onpointerlockchange','onpointerlockerror','onmousemove'].map(k=>[document,k,document[k]])]
 let fps='',then=performance.now(),n=0
 const host={
 directReturn,
 sync(items){shoreBook.bits=[0,1,2].reduce((v,i)=>v|(Number(items.has(i))<<i),0);shoreBook.ribbon=items.has(3)},
 album(){page=4;albumView();return journalMarkup()},
 browse(code){
 if(mode==='album'&&code==='Tab'){rustle();mode='shore';return ''}
 if(mode==='album'&&page===0&&code==='KeyE')view(false,true)
 else if(mode==='replay'&&['KeyE','Tab'].includes(code))albumView()
 else handle(code)
 return journalMarkup()
 },
 foley:shoreFoley,muted:()=>muted,mute(){muted=!muted},fps(){stats=!stats},quality(){low=!low},
 pixelRatio:()=>Math.min(low?.78:1,(low?1280:1920)/innerWidth),
 perf(now){if(!stats)return '';if(++n&&now-then>=700){fps='FPS '+Math.round(n*1000/(now-then));n=0;then=now}return fps},
 finish(graduate){
 for(const [obj,k,fn] of saved)obj[k]=fn
 node.remove();shoreActive=false
 shoreBook.bits=7;shoreBook.ribbon=true
 enterReturn(3);rounds=4;page=4;reply=homeLines().length
 restoreLakeside(graduate)
 eye.splice(0,3,-.25,1.56,1.63);yaw=1.28;pitch=-.17
 play();$('fade').style.transition='none';$('fade').style.opacity=1
 requestAnimationFrame(()=>requestAnimationFrame(()=>{$('fade').style.transition='opacity 1.15s';$('fade').style.opacity=0}))
 nagLine=0;nagNext=elapsed+1.15
 if(directReturn)c.requestPointerLock()?.catch(pause)
 else if(!document.pointerLockElement)pause()
 }
 }
 function journalMarkup(){panel.style.display='none';return panel.innerHTML}
 launchShore(host,root,c)
}
function restoreLakeside(graduate){
 const set=group(home,2.44,0,-.24);set.rotation.y=-Math.PI/2
 const fabric=(url,x,y,col=0xffffff)=>{
 const map=new T.TextureLoader().load(url);map.colorSpace=T.SRGBColorSpace
 map.wrapS=map.wrapT=T.MirroredRepeatWrapping;map.repeat.set(x,y)
 return new T.MeshStandardMaterial({map,color:col,roughness:.94,bumpMap:map,bumpScale:.0018,side:T.DoubleSide})
 }
 const brown=0x47261c,side=midMat('seat',1,1,0x897278),old=midMat('oak',1,1,0xa09379)
 const cover=fabric(nabDetails.seat,2,2),mat=fabric(midyFiles.paper,1,1,0xb39472)
 const weave=canvas2(512,512)
 weave.fillStyle='#beaa90';weave.fillRect(0,0,512,512)
 for(let i=0;i<512;i++){
 weave.fillStyle=i%16===0?'#69574b':i%16===1?'#e1c4a0':'rgba(80,54,30,.085)'
 weave.fillRect(i,0,1,512);if(i%3===0)weave.fillRect(0,i,512,1)
 }
 mat.map=new T.CanvasTexture(weave.canvas);mat.map.colorSpace=T.SRGBColorSpace
 const B=(...a)=>cube(set,...a),C=(...a)=>cushion(set,...a)
 C(0,.226,0,2.39,.33,.92,side)
 for(const s of [-1,1]){
 for(const d of [-1,1])B(1.05*s,.08,d*.33,.084,.16,.084,brown)
 C(s*1.14,.42,0,.184,.41,.95,side)
 C(s*1.14,.63,0,.214,.14,.95,cover)
 rod(set,[s*1.14,.15,.46],[s*1.14,.59,.48],.049,brown,.065)
 }
 for(let i=-1;i<=1;i++){
 const u=i*.705
 const pad=C(u,.44,.078,.707,.14,.784,mat)
 const {position,uv}=pad.geometry.attributes
 for(let k=0;k<position.count;k++)uv.setXY(k,.5+(position.getX(k)-u)/.707,.5+(position.getZ(k)-.078)/.784)
 C(u,.751,-.317,.724,.792,.326,side)
 C(u,.787,-.219,.564,.671,.235,cover)
 for(const s of [-1,1])egg(set,u+.17*s,.794,-.101,.018,.018,.009,0x56493a)
 }
 B(0,.459,.468,2.11,.048,.015,0x947756)
 // Art and two canvas respirators suspended on the green door.
 B(-.29,1.56,-.52,1.13,.584,.036,0x261d18)
 sheet(set,-.29,1.56,-.499,1.1,.56,nabDetails.london)
 const poster=sheet(set,.625,1.565,-.473,.298,.396,midyFiles.posters)
 poster.rotation.z=.055
 poster.material.map.repeat.set(.328,.977);poster.material.map.offset.set(.67,.01)
 poster.material.color.setHex(0xdac6ae)
 for(const x of [.518,.748])cube(set,x,1.75,-.47,.062,.025,.002,0xb4a584).rotation.z=x>.6?-.31:.2
 const rubber=fabric(midyFiles.paper,3,2,0x928775)
 const steel=new T.MeshStandardMaterial({color:0x73695b,metalness:.39,roughness:.48})
 const glass=new T.MeshPhongMaterial({color:0x233434,specular:0x9ea797,shininess:27})
 const enamel=fabric(midyFiles.paper,2,1,0x59604a)
 for(let i=0;i<2;i++){
 const u=1.45+i*.36,y=1.59-i*.094,m=group(set,u,y,-.379)
 m.rotation.z=i?.09:-.15
 m.rotation.y=i?-.24:.12
 egg(m,0,.02,0,.119,.162,.09,rubber)
 egg(m,0,-.074,.039,.078,.099,.085,rubber)
 egg(m,0,-.02,.089,.036,.068,.04,rubber)
 for(const s of [-1,1]){
 rod(m,[0,.36,0],[s*.079,.093,0],.011,0x594432)
 cube(m,s*.079,.123,.009,.038,.024,.044,steel)
 const lens=group(m,s*.062,.031,.072);lens.rotation.y=.39*s
 for(const [z,r,material] of [[0,.061,rubber],[.019,.054,steel],[.026,.049,0x302d28],[.03,.045,steel],[.033,.041,glass]]){
 rod(lens,[0,0,z-.019],[0,0,z],r,material)
 }
 egg(lens,-.013,.018,.034,.016,.003,.001,0x697972).rotation.z=.44
 rod(m,[s*.085,-.013,.056],[s*.043,-.102,.095],.009,rubber)
 }
 rod(m,[0,-.089,.091],[0,-.174,.096],.046,steel)
 rod(m,[0,-.124,.107],[0,-.124,.15],.031,0x262721)
 for(let j=0;j<4;j++)cube(m,0,-.141+j*.011,.151,.044,.004,.005,steel)
 if(i){
 rod(m,[0,-.17,.09],[0,-.30,.09],.082,enamel)
 for(const v of [.17,.183,.254,.287,.3])rod(m,[0,-v,.09],[0,-v-.006,.09],.085,v===.3?steel:enamel)
 rod(m,[0,-.305,.09],[0,-.32,.09],.026,0x22241f)
 }else{
 const hose=j=>[.047*sin(j*.147),-.165-j*.014,.094-.001*j]
 for(let j=0;j<29;j++)rod(m,hose(j),hose(j+1),j%2?.026:.033,0x31332c)
 rod(m,hose(29),hose(31),.033,steel)
 }
 }
 const cabinet=group(set,1.627,0,.023)
 for(const s of [-1,1])cube(cabinet,s*.344,.372,0,.033,.739,.47,old)
 for(const y of [.088,.304,.514,.73])cube(cabinet,0,y,0,.71,.025,.48,old)
 cube(cabinet,0,.39,-.222,.69,.66,.024,0x46342a)
 for(let i=0;i<4;i++){
 let card=group(cabinet,-.216+i*.029,.747+i*.002,.077)
 card.rotation.y=i*.26-.3;cube(card,0,0,0,.065,.002,.092,0xe6dcc2)
 for(let j of [-1,1])egg(card,.017*j,.0015,.026*j,.006,.001,.008,i%2?0x992c24:0x19191c)
 }
 rod(cabinet,[-.063,.536,.119],[.089,.536,.091],.006,0x222954)
 egg(cabinet,.038,.37,.025,.144,.05,.123,0x171d19)
 egg(cabinet,.038,.437,.006,.17,.053,.138,0x254334)
 egg(cabinet,.038,.36,.149,.143,.014,.078,0x141519)
 egg(cabinet,.038,.403,.145,.014,.017,.007,0xd39835)
 const wine=new T.MeshPhongMaterial({color:0x810b2a,specular:0x855f5f,shininess:55})
 const bottle=group(cabinet,.102,.744,.046)
 for(const [y,Y,r,R] of [[.003,.036,.049,.057],[.036,.205,.057,.057],[.205,.288,.057,.021],[.288,.314,.021,.021]])rod(bottle,[0,y,0],[0,Y,0],r,wine,R)
 rod(bottle,[0,.314,0],[0,.334,0],.024,0xb08845)
 const label=new T.TextureLoader().load(nabDetails.label);label.colorSpace=T.SRGBColorSpace
 mesh(bottle,new T.CylinderGeometry(.058,.058,.132,32,1,true,-1.23,2.46),new T.MeshStandardMaterial({map:label}),0,.137,0)
 nagSeat=graduate;set.add(graduate)
 graduate.scale.setScalar(.94)
 graduate.rotation.x=-.14
 graduate.position.set(.713,-.249,.299)
 const rig=graduate.userData
 rig.tail.visible=false
 rig.legs.forEach((leg,i)=>{
 const sign=i?1:-1
 leg.rotation.set(.14,sign*.15,0,'XYZ')
 const [thigh,lower]=leg.children
 thigh.rotation.x=-1.42
 lower.position.set(0,-.062,.411)
 lower.scale.y=1.145
 lower.rotation.x=-.082
 })
 rig.arms.forEach((arm,i)=>{
 arm.visible=false
 const shirt=arm.children[0].material,skin=arm.children[1].material
 const shoulder=[i?.918:.51,1.055,.115]
 const elbow=i?[1.083,.772,.167]:[.428,.819,.218]
 const wrist=i?[1.103,.747,.406]:[.557,.716,.413]
 const palm=i?[1.106,.738,.471]:[.582,.706,.468]
 rod(set,shoulder,elbow,.078,shirt,.062)
 egg(set,...shoulder,.078,.073,.078,shirt)
 egg(set,...elbow,.062,.066,.062,shirt)
 rod(set,elbow,wrist,.062,shirt,.046)
 rod(set,new T.Vector3(...wrist).lerp(new T.Vector3(...elbow),.16).toArray(),wrist,.051,shirt,.049)
 const hand=group(set,...palm)
 hand.rotation.set(i?.28:.12,i?0:.32,i?-.08:.13)
 egg(hand,0,0,-.018,.042,.024,.062,skin)
 for(let j=0;j<4;j++){
 const x=(j-1.5)*.019,z=.078-.008*Math.abs(j-1.5)
 rod(hand,[x,0,.012],[x,-.013,.051],.011,skin,.009)
 rod(hand,[x,-.013,.051],[x,-.028,z],.009,skin,.008)
 egg(hand,x,-.028,z,.008,.008,.008,skin)
 }
 const s=i?-1:1
 rod(hand,[s*.025,0,-.029],[s*.055,-.018,.024],.016,skin,.012)
 })
 const face=rig.head.children[0]
 face.geometry=face.geometry.clone()
 const pos=face.geometry.attributes.position,rest=pos.array.slice()
 rig.expression=(blink,talk)=>{
 for(let j=0;j<pos.count;j++){
 const x=Math.abs(rest[j*3]),y=rest[j*3+1]
 if(rest[j*3+2]<.055)continue
 const lid=Math.exp(-(((x-.04)/.029)**2+((y-.009)/.022)**2))
 const jaw=Math.exp(-((x/.046)**2))*T.MathUtils.smoothstep(-y,.057,.082)
 pos.setY(j,y-blink*lid*(y-.009)-talk*.012*jaw)
 }
 pos.needsUpdate=true
 }
 for(const x of [.56,.86])egg(set,x,.512,.289,.147,.004,.178,0x47372e)
 const fill=new T.PointLight(0xffcc98,1.75,3.8);fill.position.set(.17,2.13,1.13);set.add(fill)
}
function tickNag(){
 const dx=2.31-eye[0],dz=.47-eye[2],dist=Math.hypot(dx,dz)
 nagNear=dist<2.1&&(dx*sin(yaw)-dz*cos(yaw))>.85*dist
 const head=nagSeat.userData.head
 const talk=nagLine===2||nagLine===6?mouthLevel():0
 const look=dist<2.35||nagLine>0
 const turn=look?T.MathUtils.clamp(Math.atan2(-dz,dx),-.84,.84):-.36+.21*sin(elapsed*.62)
 head.rotation.y+=(turn-head.rotation.y)*.09
 head.rotation.x+=((look?-.14:.08)+.022*sin(elapsed*1.7)-.06*talk-head.rotation.x)*.09
 head.rotation.z=.025*sin(elapsed*.93)
 nagSeat.scale.y=.94+.003*sin(elapsed*2)
 nagSeat.userData.expression(Math.max(0,1-Math.abs((elapsed+.37*sin(elapsed*.52))%4.17-2)/.115),talk)
 if(nagLine>=0&&elapsed>=nagNext){
 if((nagLine===4&&!nagEgg)||nagLine===6){nagLine=-1;actor=-1;$('msg').textContent=''}
 else{
 const i=nagLine++,key='nab'+(i+1),len=clips[key]?.duration||3.4
 speak(key);actor=i===3?-1:-2;note(nagText[i]);until=elapsed+len+.14;nagNext=until+.24
 }
 }
 $('help').textContent=''
 $('prompt').textContent=nagLine<0&&nagNear&&!nagEgg?'E — Ты настоящий Нагец?':''
}
if(typeof location!=='undefined'&&location.hash==='#nab'){
 window.addEventListener('load',()=>{
 panel.dataset.shore='1'
 panel.innerHTML='<small>05　/　5 МИНУТ НАЗАД</small><h1>Набережная</h1>Нажми, чтобы начать<p>WASD — идти　 E — действие　 Tab — журнал　 Esc — пауза</p>'
 window.addEventListener('keydown',e=>{if(e.code==='Enter'&&panel.dataset.shore)panel.click()})
 })
}
