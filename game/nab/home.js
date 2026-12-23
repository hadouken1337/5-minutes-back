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
 const cover=fabric(nabDetails.seat,2,2),mat=fabric(nabDetails.strip,5,2)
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
 C(u,.44,.078,.707,.14,.784,mat)
 C(u,.751,-.317,.724,.792,.326,side)
 C(u,.787,-.219,.564,.671,.235,cover)
 for(const s of [-1,1])egg(set,u+.17*s,.794,-.101,.018,.018,.009,0x56493a)
 }
 B(0,.459,.468,2.11,.048,.015,0x947756)
 // Art and two canvas respirators suspended on the green door.
 B(-.29,1.56,-.52,1.13,.584,.036,0x261d18)
 sheet(set,-.29,1.56,-.499,1.1,.56,nabDetails.london)
 sheet(set,.625,1.565,-.473,.298,.396,retroPrint()).rotation.z=.055
 for(let i=0;i<2;i++){
 const u=1.45+i*.36,y=1.59-i*.094,m=group(set,u,y,-.379)
 m.rotation.z=i?.09:-.15
 for(let s of [-1,1]){
 rod(m,[0,.36,0],[s*.079,.093,0],.011,0x594432)
 }
 egg(m,0,0,0,.115,.163,.098,0x837864)
 for(let s of [-1,1]){
 rod(m,[s*.064,.032,.063],[s*.066,.035,.114],.052,0x433c33)
 rod(m,[s*.066,.035,.114],[s*.066,.035,.12],.042,0x1b201d)
 }
 rod(m,[0,-.089,.081],[0,-.173,.096],.046,0x2d3025)
 if(i)rod(m,[0,-.17,.09],[0,-.30,.09],.082,0x454933)
 else for(let j=0;j<29;j++)rod(m,[0,-.165-j*.014,.09],[0,-.18-j*.014,.09],j%2?.026:.033,0x31332c)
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
 const bottle=group(cabinet,.102,.744,.046)
 for(const [y,Y,r,R] of [[.003,.036,.049,.057],[.036,.205,.057,.057],[.205,.288,.057,.021],[.288,.314,.021,.021]])rod(bottle,[0,y,0],[0,Y,0],r,0x6a081e,R)
 rod(bottle,[0,.314,0],[0,.334,0],.024,0xb08845)
 const label=new T.TextureLoader().load(nabDetails.label);label.colorSpace=T.SRGBColorSpace
 mesh(bottle,new T.CylinderGeometry(.058,.058,.132,32,1,true,-1.23,2.46),new T.MeshStandardMaterial({map:label}),0,.137,0)
 nagSeat=graduate;set.add(graduate)
 graduate.scale.setScalar(.94);graduate.position.set(.713,-.238,.012)
 graduate.userData.legs.forEach(leg=>{leg.children[0].rotation.x=-1.24;leg.children[1].position.set(0,-.135,.391)})
 graduate.userData.arms.forEach((a,i)=>{a.rotation.x=-1.05;a.rotation.z=(i?1:-1)*.12})
 const fill=new T.PointLight(0xffcc98,1.75,3.8);fill.position.set(.17,2.13,1.13);set.add(fill)
}
function tickNag(){
 const dx=2.39-eye[0],dz=.47-eye[2],dist=Math.hypot(dx,dz)
 nagNear=dist<2.1&&(dx*sin(yaw)-dz*cos(yaw))>.85*dist
 const head=nagSeat.userData.head
 head.rotation.y=T.MathUtils.clamp(Math.atan2(dz,dx),-.72,.72)
 head.rotation.x=.04+.022*sin(elapsed*1.7)-(nagLine===2||nagLine===6?.09*mouthLevel():0)
 if(nagLine>=0&&elapsed>=nagNext){
 if(nagLine===4||nagLine===6){nagLine=-1;actor=-1;$('msg').textContent=''}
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
// Painted vintage beach poster.
function retroPrint(){
 const poster=document.createElement('canvas');poster.width=240;poster.height=320
 const c=poster.getContext('2d')
 c.fillStyle='#d5af95';c.fillRect(0,0,240,320)
 c.fillStyle='#ba6d54';c.beginPath();c.arc(110,145,98,0,Math.PI*2);c.fill()
 c.fillStyle='#4b7879';c.fillRect(0,225,240,95)
 c.fillStyle='#47252a';c.font='bold 26px Georgia';c.fillText('RIVIERA',16,33)
 const path=(color,points)=>{c.fillStyle=color;c.fill(new Path2D(points))}
 path('#362229','M120 89 Q74 46 132 46 Q166 48 162 89 L185 123 L116 134 Z')
 path('#edb18a','M125 71 Q155 54 151 92 L177 113 L199 188 L186 191 L157 138 L142 166 L161 204 L156 310 L136 310 L129 226 L98 311 L76 311 L96 204 L110 159 L100 121 L54 192 L42 183 L87 104 L124 94 Z')
 path('#881f39','M101 103 L112 101 L131 137 L150 98 L159 103 Q138 164 161 201 L133 222 L96 204 Q122 171 101 103')
 return poster
}
