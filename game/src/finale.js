// Final dream. Chapter clocks only advance in play mode, including scripted shots.
function smooth47(t){
 t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)
}
function position47(x,z,angle=0,tilt=0,y=1.58){
 eye.splice(0,3,x,y,z);yaw=angle;pitch=tilt
}
function light47(p,x,y,z,color,intensity,reach=9){
 const l=new T.PointLight(color,intensity,reach);p.add(l);l.position.set(x,y,z);return l
}
function label47(p,text,x,y,z,w,h,bg='#13292c',fg='#ffffff'){
 const g=canvas2(768,128)
 g.fillStyle=bg;g.fillRect(0,0,768,128);g.textAlign='center'
 g.fillStyle=fg;g.font='bold 72px Arial';g.fillText(text,384,89,720)
 return sheet(p,x,y,z,w,h,g.canvas)
}
// Apply the small mouse offset only to the rendered shot, never to the tracking angles.
function shotLook47(){
 let x=0,y=0
 const clamp=v=>Math.max(-1,Math.min(1,v))
 return {
  move(dx,dy){x=clamp(x+dx/126);y=clamp(y+dy/126)},
  tick(dt,active){
   const decay=active?Math.exp(-dt*2.15):0
   x*=decay;y*=decay
  },
  apply(camera){
   const angle=Math.min(6,camera.fov*.105)*Math.PI/180
   camera.rotateY(-angle*x);camera.rotateX(-angle*y*.72)
  }
 }
}
function chapter47(title,scene,camera=new T.PerspectiveCamera(69,1,.025,130)){
 const fade=$('fade')
 keys.clear();$('shade').hidden=false;fade.style.opacity=0;fade.style.background='black';fade.style.transition='none'
 $('novel47').hidden=true
 let caption='',expires=0
 const look=shotLook47()
 const ch={title,scene,camera,lookAround:look.move,ownAmbience:true,time:0,stage:'start',fixed:false,roll:0,
  set(stage,fixed=false){
   if(fixed||ch.fixed)keys.clear()
   ch.time=0;ch.stage=stage;ch.fixed=fixed
  },
  line(id,text,duration){
   if(id)speak(id+'47')
   caption=text;expires=elapsed+(duration||clips[id+'47']?.duration+.3||4)
  },
  locked:()=>ch.fixed,
  free:(x,z)=>!ch.fixed&&!!ch.canWalk?.(x,z),
  key(k){
   if(k==='KeyE')ch.action?.()
   return ['KeyE','KeyM','KeyT','Tab'].includes(k)
  },
  click(){ch.clickAction?.()},
  tick(dt){
   ch.time+=dt
   $('dot').hidden=ch.fixed
   $('help').textContent=$('prompt').textContent=''
   look.tick(dt,ch.fixed)
   ch.update(dt,ch.time)
   if(exploration===ch)$('msg').textContent=elapsed<expires?caption:''
  },
  draw(w,h){
   camera.aspect=w/h;camera.updateProjectionMatrix();camera.position.fromArray(eye)
   camera.rotation.set(pitch,-yaw,ch.roll,'YXZ')
   if(ch.fixed)look.apply(camera)
   renderer.clear();renderer.render(scene,camera)
   ch.afterDraw?.()
  }
 }
 $('msg').textContent=$('help').textContent=$('prompt').textContent=''
 exploration=ch
 return ch
}

// The supplied portrait is 579 x 575. The rows follow its silhouette from chin to crown.
// Fit the UVs to the front of the sculpt only; the rear has its own scalp and nape.
function inspector47(p){
 const head=group(p,0,1.666,.018)
 head.name='inspector47'
 const map=new T.TextureLoader().load('data:image/png;base64,@@inspector47.png@@')
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const face=new T.MeshStandardMaterial({map,roughness:.92,side:T.DoubleSide,emissiveMap:map,emissive:0x807d7b})
 const profile=[
  [416,24,.026,.057],[408,49,.046,.048],[386,77,.069,.032],
  [347,91,.084,.014],[289,106,.102,.001],[234,113,.11,-.005],
  [196,115,.114,-.007],[145,117,.119,-.011],[78,119,.116,-.014],
  [37,119,.103,-.015],[17,94,.079,-.015],[5,68,.046,-.012],[1,1,.002,-.01]
 ]
 const hair=0x11151c
 for(const s of [-1,1]){
  const ear=egg(head,s*.086,-.013,-.009,.013,.039,.018,0xa47663)
  ear.rotation.z=-s*.12
  egg(head,s*.091,-.014,.003,.006,.023,.009,0x603e35)
 }
 function skull(u,v,front){
  const row=416-415*v
  let k=1
  while(k<profile.length-1&&row<profile[k][0])k++
  const l=profile[k-1],r=profile[k],f=(row-l[0])/(r[0]-l[0])
  const mix=i=>l[i]+(r[i]-l[i])*f
  const a=(u-.5)*Math.PI+(front?0:Math.PI),x=mix(1)*sin(a)
  const relief=(h,b,w,d)=>Math.exp(-(((Math.abs(x)-h)/w)**2+((row-b)/d)**2))
  const z=mix(3)+mix(2)*cos(a)+Math.max(0,cos(a))*(
    .03*relief(0,272,18,24)+.019*relief(0,249,16,57)-.013*relief(55,202,36,17)
    +.011*relief(58,181,41,20)+.012*relief(70,254,32,31)+.009*relief(0,343,51,13))
  return [x*.000765,(204-row)*.000723,z,(326+x)/579,1-row/575]
 }
 patch3(head,new T.MeshStandardMaterial({side:T.DoubleSide,color:hair}),44,40,(u,v)=>skull(u,v,false))
 const front=patch3(head,face,100,112,(u,v)=>skull(u,v,true))
 const rest=front.geometry.attributes.position,open=rest.clone()
 for(let i=0;i<rest.count;i++){
  const x=rest.getX(i),y=rest.getY(i),z=rest.getZ(i)
  const weight=smooth47((-y-.096)/.006)*Math.exp(-((x/.043)**2))*smooth47(z/.06)
  open.setY(i,y-.009*weight)
 }
 front.geometry.morphAttributes.position=[open];front.updateMorphTargets()
 p.head=head
 p.talk=(t,level)=>{
  head.rotation.x=.043+.024*sin(t*1.6)+.038*level
  head.rotation.y=.064*sin(t*.71)
  head.rotation.z=.034*sin(t*.51)
  front.morphTargetInfluences[0]=level
 }
}

function coach47(p){
 const head=group(p,0,1.66,.018)
 head.name='coach47';p.head=head
 const map=new T.TextureLoader().load('data:image/png;base64,@@coach47.png@@')
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const face=new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x9b8982,roughness:.88})
 // Follow the portrait from jaw to crown. Shift the UV centre with the turned face.
 const rows=[[561,708,42,.059],[540,714,88,.085],[488,720,128,.111],
  [416,729,147,.128],[315,741,152,.135],[239,746,146,.13],
  [180,752,121,.108],[135,754,80,.075],[110,756,5,.005]]
 function skull(u,v,back){
  const n=v*(rows.length-1),k=Math.min(rows.length-2,Math.floor(n))
  const at=i=>rows[k][i]+(rows[k+1][i]-rows[k][i])*(n-k)
  const a=(u-.5)*Math.PI+(back?Math.PI:0),x=at(2)*sin(a),y=at(0)
  const bump=(cx,cy,w,h)=>Math.exp(-(((x-cx)/w)**2+((y-cy)/h)**2))
  const relief=.033*bump(-26,376,32,35)+.017*bump(-22,339,18,53)
   -.012*(bump(-97,306,39,20)+bump(49,310,39,20))+.012*bump(-17,451,63,29)
  return [x*.00072,(332-y)*.00072,at(3)*cos(a)+Math.max(0,cos(a))*relief,(at(1)+x)/1454,1-y/2180]
 }
 patch3(head,face,84,80,(u,v)=>skull(u,v,false))
 patch3(head,new T.MeshStandardMaterial({color:0xb88670}),36,32,(u,v)=>skull(u,v,true))
 for(const side of [-1,1]){
  egg(head,side*.108,-.034,0,.016,.042,.024,0xb67c63)
  rod(p,[side*.084,1.48,.068],[side*.21,1.426,.078],.011,0xe6edf7)
 }
 rod(p,[0,1.48,.112],[0,.85,.132],.009,0x10243a)
}

function actor47(scene,kind,x,z){
 const p=group(scene,x,0,z),doctor=kind==='doctor',evil=kind==='evil',judge=kind==='judge'
 const coat=doctor?0x328c8b:evil?0x075eb7:0x1b2c47
 const skin=doctor?0xa9dce2:evil?0xb87b60:0xb98062
 const limbs=[],arms=[]
 tailor(p,[[.8,.185,.126],[.97,.17,.12],[1.14,.167,.119],[1.36,.222,.145],[1.45,.228,.119],[1.52,.092,.084]],new T.MeshStandardMaterial({color:coat}))
 rod(p,[0,1.46,0],[0,1.65,0],.075,skin)
 if(judge){
  inspector47(p)
  const lapel=suiting(0x263953,suitWool,weave,.31)
  for(const s of [-1,1]){
   plate(p,linen,[0,1.484,.141],[s*.093,1.506,.112],[s*.044,1.395,.153],[s*.111,1.455,.14])
   plate(p,lapel,[s*.115,1.466,.139],[s*.178,1.418,.09],[s*.026,1.167,.157],[s*.136,1.342,.132])
  }
  egg(p,0,1.458,.148,.029,.03,.021,0x311a36)
  rod(p,[0,1.48,.13],[0,1.19,.15],.024,0x321331)
  for(let i=0;i<3;i++)egg(p,0,1.16-i*.103,.13,.012,.012,.009,0xc79962)
 }else if(evil){
  coach47(p)
 }else{
  const face=group(p,0,1.66,0)
  egg(face,0,0,0,.112,.156,.116,skin)
  egg(face,0,.087,-.015,.118,.089,.123,doctor?0x368883:0x161116)
  for(const s of [-1,1]){
   egg(face,s*.046,.018,.099,.037,.024,.016,0x110e10)
   egg(face,s*.046,.018,.116,.013,.012,.008,new T.MeshBasicMaterial({color:0xc9e7ee}))
   rod(face,[s*.012,.039,.118],[s*.085,.066,.089],.012,0x241d18)
  }
  if(doctor)cube(face,0,-.055,.099,.18,.094,.048,0xc3e6ee)

 }
 for(const s of [-1,1]){
  const leg=group(p,s*.1,.89,0),arm=group(p,s*.219,1.415,0)
  limb(leg,[0,0,0],[0,-.425,.025],.092,.07,coat)
  limb(leg,[0,-.42,.025],[0,-.8,0],.07,.052,coat)
  egg(leg,0,-.83,.045,.072,.062,.141,0x11151b)
  limb(arm,[0,0,0],[s*.054,-.31,.016],.078,.057,coat)
  limb(arm,[s*.054,-.31,.016],[s*.036,-.567,.107],.057,.042,coat)
  egg(arm,s*.036,-.625,.12,.046,.09,.052,skin)
  limbs.push(leg);arms.push(arm)
 }
 p.walk=(t,weight=1)=>{
  limbs.forEach((l,i)=>{l.rotation.x=(i?1:-1)*.43*sin(t*8)*weight;arms[i].rotation.x=-l.rotation.x-(evil?1.12:0)})
  p.position.y=.024*Math.abs(sin(t*8))
 }
 p.face=()=>p.rotation.y=Math.atan2(eye[0]-p.position.x,eye[2]-p.position.z)
 p.arms=arms
 return p
}

const warning47=[
  [0.0, "Ты как, блять, сквозь окно прошёл?"],
  [3.511, "Челы три недели эту хуйню вайбкодили, чтобы ты им игру ломал?"],
  [8.677, "С одной стороны, на такую бактерию, как ты, даже ругаться жалко."],
  [14.582, "Мамаши на улицах могут детей тобой пугать вместо дворников."],
  [19.282, "Зарплата такая же, но они хотя бы высыпаются."],
  [23.891, "А в детстве всё было по-другому."],
  [26.4, "Вспомни свои амбиции, как в 15 лет ты мечтал о высоком, сидя в этой квартире на блок вверх."],
  [34.69, "Вот бы вернуться туда и всё изменить, да?"],
  [38.586, "Ближе к делу. Ты нарушил закон игры, запрещающий использовать баги."],
  [44.828, "За это ты будешь наказан. Жестоко наказан."],
  [49.199, "Знаешь, что такое насилие? Что такое боль?"],
  [53.823, "Я помещу тебя в ад, устрою резню, я заставлю тебя страдать, ублюдок."],
  [61.23, "Ты познаешь ветхозаветное отчаяние."],
  [64.827, "Мы будем обращать мужчин в зверей, портить их женщин и плевать ядом в их детей,"],
  [72.733, "перед тем как сожжём твой дом правым огнём и научим, что такое уважать богов."],
  [80.947, "И всё то, что ты любил, умрёт."],
  [85.482, "И всё то, чего ты боялся, станет правдой."]
 ]

function startFinale(glitch){
 const scene=glitch.white,ch=chapter47('Белая комната',scene)
 const overlay=$('lag47')
 ch.nextStage=()=>{overlay.hidden=true;dark47()}
 // Hold torn strips of the rendered frame while the Windows sample stutters.
 let lagDuration=0,lastSlice=-1
 ch.afterDraw=()=>{
  if(ch.stage!=='lag')return
  const slice=Math.floor(ch.time*14)
  if(slice===lastSlice)return
  lastSlice=slice
  const g=overlay.getContext('2d'),w=overlay.width,h=overlay.height
  const power=Math.sin(Math.PI*ch.time/lagDuration)
  if(slice===0||slice%4===0)g.drawImage(c,0,0,w,h)
  for(let i=0;i<16;i++){
   const y=Math.floor(Math.random()*(h-62)),height=2+Math.floor(Math.random()*60)
   const shift=Math.round((Math.random()-.5)*w*(.04+power*.33))
   g.drawImage(overlay,0,y,w,height,shift,y,w,height)
   g.fillStyle=['#06234888','#04f8ff55','#ff127744','#020521dd'][i%4]
   g.fillRect(i%3?0:w*.6,y,w,Math.max(1,height*.36))
  }
  g.fillStyle='#06112c35'
  for(let y=0;y<h;y+=4)g.fillRect(0,y,w,1)
  overlay.hidden=false
 }
 $('shade').hidden=true
 scene.add(new T.HemisphereLight(0xffffff,0xb7bdca,2.2))
 const man=actor47(scene,'judge',0,0)
 // He steps out of the blank wall beside the window, three metres above the floor.
 // Keep the window in the opening shot, then track his descent across the empty room.
 const hud=$('hud')
 const [px,py,pz]=eye,initialYaw=yaw,initialPitch=pitch
 const target=new T.Vector3()
 // Walk toward the stationary player. Leave room to pace even in a corner.
 const anchorX=px<9.5?11.8:7.8,anchorZ=8.19
 const length=Math.hypot(anchorX-px,anchorZ-pz)
 const nx=(anchorX-px)/length,nz=(anchorZ-pz)/length
 const limit=(v,min,max)=>Math.max(min,Math.min(max,v))
 const side=pz<8.19?1:-1
 hud.className='cinema47';$('dot').hidden=true
 const key=light47(scene,9,2,9,0xfff0de,1.2,4)
 const grip=group(man.arms[0],-.036,-.64,.12)
 const leather=0x352823
 for(const s of [-1,1]){
  cube(grip,.015,-.045,s*.066,.028,.095,.023,leather)
  cube(grip,.015,-.115,s*.15,.135,.04,.05,0xb69256)
 }
 cube(grip,.015,-.246,0,.137,.302,.493,leather)
 cube(grip,.016,-.215,0,.142,.017,.498,0x1b1414)
 const ramp=(t,a,b)=>smooth47((t-a)/(b-a))
 const pulse=(t,a,b,c,d)=>ramp(t,a,b)-ramp(t,c,d)
 ch.set('law',true)
 ch.noSteps=true
 let began=0,spoken=false,lastStep=0,tapped=false
 const durationFallback=92.058
 ch.update=(dt,t)=>{
  if(t>=2.1&&ch.stage==='law'){
   ch.stage='warning'
   if(mix&&clips.law47){speak('law47');began=ctx.currentTime;spoken=true}
  }
  const clock=spoken?ctx.currentTime-began:t-2.1
  const duration=spoken?clips.law47.duration:durationFallback
  const enter=ramp(t,.42,2.1),inspect=pulse(clock,.4,3.8,8.1,11.1)
  const away=ramp(clock,10,15),descend=ramp(clock,15,23)
  const pace=ramp(clock,24,28),back=ramp(clock,32,36),approach=ramp(clock,49,61)
  const distance=2.05-1.19*approach
  const offset=side*(pace-back)*1.36
  const destX=limit(px+nx*distance-Math.abs(nz)*offset,7.15,15.4)
  const destZ=limit(pz+nz*distance+Math.abs(nx)*offset,5.13,11.25)
  const wallX=6.38+1.52*enter-.53*inspect+.42*away
  const wallZ=9.76-1.08*inspect-.52*away
  const x=wallX+(destX-wallX)*descend,z=wallZ+(destZ-wallZ)*descend
  const y=-glitch.depth*descend
  const stride=enter*1.52+(ramp(clock,.4,3.8)+ramp(clock,8.1,11.1))*1.2+away*.7+descend*4+(pace+back)*1.36+approach*1.19
  const motion=Math.abs(sin(stride*5.25))
  const walking=Math.max(...[enter,inspect,away,descend,pace,back,approach].map(u=>4*u*(1-u)))
  const step=Math.floor(stride/.598)
  if(step!==lastStep){
   lastStep=step
   if(walking>.12){fx(185,.22,.115);fx(975,.08,.046,.026)}
  }
  if(clock>=5.16&&!tapped){
   tapped=true
   for(const delay of [0,.38]){fx(585,.13,.115,delay);fx(1160,.21,.048,delay,0,1240)}
  }
  man.walk(stride*.656,walking)
  man.position.set(x,y+.033*walking*motion,z)
  const toPlayer=Math.atan2(px-x,pz-z)
  const stance=Math.PI/2+2.01*inspect
  const delta=toPlayer-stance
  man.rotation.y=stance+Math.atan2(sin(delta),cos(delta))*ramp(clock,9,13)
   +side*(.84*pulse(clock,23,25,27,29)-.75*pulse(clock,31,33,35,37))
  man.talk(clock,spoken?mouthLevel():0)
  man.head.rotation.y+=.31*pulse(clock,-.4,1.5,6.6,9)-.64*pulse(clock,8,9.4,11,13)-.3*pulse(clock,24,25,27,29)
  man.head.rotation.x+=.22*pulse(clock,3,5,6,8)-.14*pulse(clock,1,2,2.5,3.2)
  const point=man.arms[1]
  const tap=pulse(clock,4.96,5.16,5.16,5.33)+pulse(clock,5.34,5.54,5.54,5.76)
  point.rotation.x-=.15*tap+1.52*pulse(clock,3.4,4.7,6.3,7.3)+.92*pulse(clock,28,29,30,31)+1.2*pulse(clock,43,45,48,49)+.88*pulse(clock,64,66,72,76)
  point.rotation.z=.14*pulse(clock,3,5,6,8)-.94*ramp(clock,80,85)
  grip.rotation.x=-man.arms[0].rotation.x*.88
  key.position.set(x+1.1,y+2.22,z+.8)
  // The frame loop resets walking height each tick. Preserve the actual landing position.
  position47(px,pz,initialYaw,initialPitch,py)
  man.head.getWorldPosition(target)
  const aim=Math.atan2(target.x-px,pz-target.z)
  const focus=ramp(t,0,1.05)
  yaw+=Math.atan2(sin(aim-yaw),cos(aim-yaw))*focus
  pitch+=(Math.atan2(target.y-py,Math.hypot(target.x-px,target.z-pz))-pitch)*focus
  if(ch.stage==='warning'){
   ch.line(null,warning47.findLast(([at])=>clock>=at)[1],1)
   if(clock>=duration){
    ch.set('lag',true);ch.line(null,'',.01)
    lagDuration=clips.windowsLag47?.duration||1.985
    playSample('windowsLag47',.55)
   }
  }else if(ch.stage==='lag'){
   $('fade').style.opacity=smooth47((t-lagDuration+.53)/.53)
   if(t>=lagDuration){
    hud.className='';overlay.hidden=true
    dark47(true)
   }
  }
 }
}

// A short grid search around furniture prevents the pursuer getting stuck on the door jamb.
function hunt47(free,foe,dt){
 const p=foe.position,step=.16
 let dx=eye[0]-p.x,dz=eye[2]-p.z
 const d=Math.hypot(dx,dz)
 if(d<.58)return true
 const visible=(x,z)=>{
  const n=Math.ceil(Math.hypot(eye[0]-x,eye[2]-z)/.1)
  for(let i=1;i<n;i++)if(!free(x+(eye[0]-x)*i/n,z+(eye[2]-z)*i/n))return false
  return true
 }
 if(!visible(p.x,p.z)){
  const queue=[[0,0]],seen=new Set(['0,0'])
  for(let i=0;i<queue.length;i++){
   const [a,b,first]=queue[i],x=p.x+a*step,z=p.z+b*step
   if(first&&visible(x,z)){[dx,dz]=first;break}
   for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const key=[a+u,b+v].join(',')
    if(seen.has(key)||!free(x+u*step,z+v*step))continue
    seen.add(key);queue.push([a+u,b+v,first||[u,v]])
   }
  }
 }
 const amount=dt*1.72/Math.hypot(dx,dz)
 p.x+=dx*amount;p.z+=dz*amount
 foe.rotation.y=Math.atan2(dx,dz)
 return false
}
function dark47(arriving=false){
 const room=buildApartment(false,true),scene=room.scene,ch=chapter47('Машиностроителей',scene)
 position47(1.69,4.35,Math.PI,-.08)
 const foe=actor47(scene,'evil',1.59,9.21)
 foe.rotation.y=Math.PI;foe.visible=false
 const red=light47(scene,1.59,1.7,8,0xff3f29,0,3)
 const lines=[
  ['panic','Костя: О нет, тренер Холкин! И его пенис надрочен!',4.09],
  ['coach','Холкин: Здарова, Костя, сегодня мы будем тренировать твой анус. На разминке пробежишь 7 кругов по аду Данте.',11.71],
  ['no','Костя: НЕЕЕЕТ!!!',1.7]
 ]
 const focus=new T.Vector3(),normalFov=ch.camera.fov
 let index=0,duration=0,fromX,fromZ,angle
 function reply(){
  const [id,text,fallback]=lines[index]
  duration=(clips[id+'47']?.duration||fallback)+.3
  $('hud').className='cinema47'
  ch.set('dialogue',true);ch.line(id,text,duration)
 }
 let cry
 function stopCry(){
  cry?.stop()
  cry=null
 }
 ch.nextStage=()=>{stopCry();room.stopTone();wake47(false)}
 if(arriving){ch.set('arrival',true);$('fade').style.opacity=1}
 ch.canWalk=room.free
 ch.action=()=>{
  if(ch.stage!=='start'||!room.nearBath())return
  fromX=eye[0];fromZ=eye[2];angle=yaw
  room.openBath();playSample('hinge',.4);ch.set('jump',true)
 }
 ch.update=(dt,t)=>{
  room.tick(dt,0,false)
  $('prompt').textContent=''
  if(ch.stage==='arrival'){
   $('fade').style.opacity=1-smooth47((t-.35)/1.6)
   if(t>1.95)ch.set('start')
  }else if(ch.stage==='start'){
   if(room.nearBath())$('prompt').textContent='E — открыть дверь ванной'
  }else if(ch.stage==='jump'){
   const align=smooth47(t/.4),rush=smooth47((t-.43)/.28)
   position47(fromX+(1.59-fromX)*align,fromZ+(7.87-fromZ)*align,
    angle+Math.atan2(sin(Math.PI-angle),cos(Math.PI-angle))*align,.1*rush)
   foe.visible=t>.4
   foe.position.z=9.21-.94*rush
   foe.head.rotation.z=.24*rush
   red.intensity=2.8*rush
   if(t>.69){playSample('scream47',.34);fx(130,.4,.32);ch.set('throw',true)}
  }else if(ch.stage==='throw'){
   const fly=smooth47(t/.66)
   position47(1.59,7.87-4.37*fly,Math.PI,.1*(1-fly)+.39*sin(fly*Math.PI))
   ch.roll=.17*sin(fly*Math.PI*2);red.intensity=1.6
   foe.position.z=8.27-1.11*fly
   red.position.z=foe.position.z-.53
   if(t>.9){ch.roll=0;reply()}
  }else if(ch.stage==='dialogue'){
   foe.head.rotation.z=.24-.22*smooth47(t/1.2+index)
   foe.head.rotation.x=index===1?.06*sin(t*5):0
   foe.head.getWorldPosition(focus)
   const dx=focus.x-eye[0],dz=eye[2]-focus.z
   yaw=Math.atan2(dx,dz);pitch=Math.atan2(focus.y-eye[1],Math.hypot(dx,dz))
   const zoom=index===0?smooth47(t/.85):index===lines.length-1?smooth47((duration-t)/.65):1
   ch.camera.fov=normalFov-(normalFov-21)*zoom
   if(t>=duration){
    if(++index<lines.length)reply()
    else{
     $('hud').className='';ch.camera.fov=normalFov
     ch.set('chase')
     if(mix&&clips.chaseCry47){
      cry=ctx.createBufferSource()
      cry.buffer=clips.chaseCry47;cry.loop=true
      cry.connect(bus(mix.voice,.59));cry.start()
     }
    }
   }
  }else if(ch.stage==='chase'){
   foe.walk(t)
   red.position.set(foe.position.x,1.65,foe.position.z-.2)
   if(hunt47(room.free,foe,dt)){
    stopCry()
    ch.set('snap',true)
    playSample('snap47',.95,false,.055)
   }
  }else{
   ch.roll=1.45*smooth47(t/.16);if(t<.2)yaw+=dt*3
   $('fade').style.opacity=smooth47((t-.12)/.08)
   if(t>2.65){room.stopTone();wake47(false)}
  }
 }
}

function wake47(final){
 const {scene,camera,hand,lamp}=enterBedroom(final?'04:20':'13:37')
 const ch=chapter47('Комната Константина',scene,camera)
 ch.set('wake',true)
 position47(3.88,3.16,-Math.PI/2,.38,.84)
 lamp.intensity=0
 if(!final){
  scene.add(new T.HemisphereLight(0xffffef,0xe5bd8c,1.25));light47(scene,2.36,2,1,0xffedc4,5)
  $('fade').style.opacity=1
  ch.nextStage=drive47
  const morning=[
   [1.85,'neck','Ух… Шея… Да я же дома.'],
   [5.1,'dream','Какой хуёвый сон, пиздец просто.'],
   [11.65,'time','Так, а сколько сейчас?'],
   [14.5,'late','13:37?! Блядь, я проспал операцию! Надо на работу!']
  ]
  let next=0
  const leaveAt=()=>Math.max(20.25,14.5+(clips.late47?.duration||0)+.18)
  hand.visible=false
  ch.action=()=>{
   if(ch.stage!=='wake'||ch.time<leaveAt())return
   ch.set('leave',true)
   ch.line('keys','Ключи, ключи… Да вот же они, блядь!')
  }
  ch.update=(dt,t)=>{
   const leaving=ch.stage==='leave'
   const rise=leaving?1:smooth47((t-1.6)/3.3)
   const phone=leaving?1-smooth47(t/.45):smooth47((t-12.5)/1.2)
   const stand=leaving?smooth47(t/1.1):0
   eye[1]=.84+.3*rise+.44*stand
   pitch=.98-.6*rise-.51*stand
   yaw=-Math.PI/2+.24*sin(t*.8)*(1-phone)*(1-stand)
   ch.roll=-.19*(1-rise)
   hand.visible=phone>0
   hand.position.set(.13-.10*phone,-.34+.33*phone,-.29+.044*phone)
   hand.rotation.set(-.37+.33*phone,-.11,.1)
   if(leaving){
    $('fade').style.opacity=smooth47((t-.4)/1.1)
    if(t>2.45&&t-dt<=2.45)fx(480,.25,.13)
    if(t>3.9)drive47()
    return
   }
   $('fade').style.opacity=1-smooth47(t/1.45)+.78*smooth47((t-1.45)/.2)*(1-smooth47((t-1.65)/.55))
   if(next<morning.length&&t>=morning[next][0]){
    const [,id,text]=morning[next++]
    ch.line(id,text)
   }
   if(t>=leaveAt())$('prompt').textContent='E — ехать на работу'
  }
  return
 }
 // Little Dark Age excerpt starts at 3:15.81 in the original recording.
 const excerptStart=195.81,creditTime=3*60+37-excerptStart
 const waking=[
  [2.4, "morning", "Бля…"],
  [8.7, "morning1", "Да ёбаный в рот…"],
  [14.4, "morning2", "Я ещё и обосрался, нахуй."],
  [17.55, "morning3", "Ладно. Надо на работу."]
 ]
 const titleSeconds=7.5,scareSeconds=.62
 let started=null,elapsedWake=0,level,remark=0,titleStart,song
 // Prepare the portrait before the cut so the first frame already has its texture.
 const nightmare=new T.Scene(),holder=new T.Group()
 coach47(holder)
 const head=holder.head
 head.position.set(0,0,0);nightmare.add(head)
 nightmare.background=new T.Color(0)
 nightmare.add(new T.HemisphereLight(0xc9dcff,0x510612,.54))
 light47(nightmare,-.25,.25,.39,0xc0e2ff,.22,1.3)
 light47(nightmare,.27,-.11,.16,0xff0a14,.36,1.3)
 function endMission(){
  ch.set('complete',true)
  ctx?.suspend()
  location.replace(location.pathname+location.search+'#after47');location.reload()
  panel.style.background='#000'
  document.exitPointerLock()
 }
 function scare(){
  ch.set('lastScare',true)
  nightmare.add(camera)
  $('novel47').hidden=true
  song?.stop()
  playSample('scream47',.36)
  fx(120,.38,.16,0,0,105)
  ch.draw=(w,h)=>{
   const t=ch.time
   head.rotation.set(.04*sin(68*t),.055*sin(48*t),-.14+.055*sin(85*t))
   camera.position.set(.007*sin(97*t),.023+.005*sin(79*t),.53-.19*smooth47(t/.14))
   camera.rotation.set(0,0,0)
   camera.aspect=w/h;camera.fov=49;camera.updateProjectionMatrix()
   renderer.clear();renderer.render(nightmare,camera)
  }
 }
 $('fade').style.opacity=1
 function credits(){
  titleStart=ctx?.currentTime
  ch.set('curtain',true);ch.line(null,'',.01)
  $('fade').style.opacity=0;$('shade').hidden=true
  $('prompt').textContent=''
  const g=canvas2(1280,720)
  g.fillStyle='black';g.fillRect(0,0,1280,720);g.textAlign='center'
  g.fillStyle='#eee';g.font='34px Georgia';g.fillText('directed by',640,316)
  g.font='66px Georgia';g.fillText('Mikhail Nikolenko',640,406)
  const canvas=$('novel47')
  canvas.getContext('2d').drawImage(g.canvas,0,0);canvas.hidden=false
  if(level)level.gain.setTargetAtTime(.42,ctx.currentTime,.25)
 }
 ch.nextStage=()=>{
  if(ch.stage==='lastScare')endMission()
  else if(ch.stage==='curtain')scare()
  else credits()
 }
 const actor=morningOutfit47(scene)
 scene.add(new T.HemisphereLight(0xb4caed,0x735147,.48))
 light47(scene,2.4,2.26,1.42,0x93bdff,2.6,4)
 const fill=light47(scene,2.97,1.66,2.99,0xffddb5,0,2.25)
 const rim=light47(scene,2.09,1.36,1.21,0xffdfbe,0,2.13)
 ch.update=(dt,t)=>{
  if(ch.stage==='curtain'){
   if((titleStart==null?t:ctx.currentTime-titleStart)>=titleSeconds)scare()
   return
  }
  if(ch.stage==='lastScare'){
   if(t>=scareSeconds)endMission()
   return
  }
  if(ch.stage==='complete')return
  if(elapsedWake===0)playSample('whimper47',.65)
  elapsedWake+=dt
  if(started===null&&mix&&clips.credits47&&elapsedWake<creditTime){
   song=ctx.createBufferSource()
   song.buffer=clips.credits47;level=bus(mix.main,0);song.connect(level)
   started=ctx.currentTime-elapsedWake
   level.gain.setTargetAtTime(.23,ctx.currentTime,.6)
   song.start(0,elapsedWake)
  }
  const clock=started===null?elapsedWake:ctx.currentTime-started
  if(clock>=creditTime){credits();return}
  const ramp=(a,b)=>smooth47((clock-a)/(b-a))
  const lift=ramp(1.48,2.69),lower=ramp(4.44,5.45),sit=ramp(4.4,6.6),rise=ramp(6.7,8.35)
  const look=ramp(6.15,9.3),focus=ramp(8.7,11.4),cut=14.2
  const blink=ramp(.72,.93)*(1-ramp(.93,1.35))
  $('fade').style.opacity=Math.max(1-ramp(0,.76),.7*blink,ramp(13.62,cut)*(1-ramp(cut,14.82)))
  const down=1-lift+lower
  hand.visible=down<1
  hand.position.set(.017+.15*down,-.006-.39*down,-.225-.073*down)
  hand.rotation.set(-.04-.6*down,-.09+.41*down,.075+.017*sin(clock*2)+.32*down)
  fill.intensity=.93*look
  if(clock>=4.4&&ch.stage==='wake'){ch.set('rise',true);fx(830,.66,.065)}
  if(clock>=9.3&&ch.stage==='rise'){
   ch.set('real',true)
  }
  if(remark<waking.length&&clock>=waking[remark][0]){
   const [,id,text]=waking[remark++]
   ch.line(id,text)
  }
  if(clock<cut){
   const x=3.88-1.16*sit,z=3.16-1.03*sit-.24*rise,y=.84+.31*sit+.47*rise
   const aim=-Math.PI-Math.atan2(2.93-x,3.18-z)
   const tilt=Math.atan2(.65-y,Math.hypot(2.93-x,3.18-z))
   position47(x,z,-Math.PI/2+(aim+Math.PI/2)*ramp(5.5,9.3),
    (.38-.64*sit)*(1-look)+tilt*look,y)
   ch.roll=-.063*sin(Math.PI*sit)-.095*(1-lift)+.018*sin(clock*12)*(1-lift)
   camera.fov=69-33*focus
  }else{
   if(ch.stage!=='pants'){ch.set('pants',true);actor.visible=true}
   const push=ramp(cut,creditTime-.35)
   rim.intensity=1.32
   actor.rotation.y=.035*sin((clock-cut)*1.3)
   position47(2.61+.11*push,.94+.27*push,Math.PI-.13*(1-push),-.165+.067*push,1.055-.072*push)
   camera.fov=50-12*push
  }
 }
}

// The reverse shot uses the same position as the end of the first-person rise.
function morningOutfit47(scene){
 const p=group(scene,2.72,0,1.89)
 p.name='morning-pajamas';p.visible=false
 const g=canvas2(512,512)
 g.fillStyle='#8495a5';g.fillRect(0,0,512,512)
 for(let i=0;i<512;i+=64){
  g.fillStyle='#22395473';g.fillRect(i,0,13,512);g.fillRect(0,i,512,13)
  g.fillStyle='#ddd7c679';g.fillRect(i+16,0,2,512);g.fillRect(0,i+16,512,2)
 }
 for(let j=0;j<90;j++){
  const r=7+22*Math.abs(sin(j*.91))
  g.fillStyle=j%3?'#46200da6':'#75461a8c'
  g.beginPath();g.ellipse(256+42*cos(j*2.7),338+56*sin(j*1.41),r,r*1.46,j*.7,0,Math.PI*2);g.fill()
 }
 for(let j=0;j<240;j++){
  g.fillStyle='#4b271496';g.fillRect(256+81*sin(j*12.7),338+108*cos(j*1.91),2+j%4,3+j%3)
 }
 g.fillStyle='#28222480';g.fillRect(255,235,3,277)
 const fabric=new T.CanvasTexture(g.canvas);fabric.colorSpace=T.SRGBColorSpace
 const pants=new T.MeshStandardMaterial({map:fabric,bumpMap:weave,bumpScale:.006,roughness:.96})
 const check=pants.clone(),plain=canvas2(512,512)
 for(let i=0;i<4;i++)plain.drawImage(g.canvas,0,0,128,512,i*128,0,128,512)
 check.map=new T.CanvasTexture(plain.canvas);check.map.colorSpace=T.SRGBColorSpace
 const shirt=suiting(0x243548,poplin,rib,.26)
 tailor(p,[[.738,.145,.096],[.78,.191,.132],[.88,.207,.158],[.952,.193,.137],[1.04,.167,.123]],pants)
 tailor(p,[[1.008,.185,.144],[1.044,.194,.151],[1.067,.181,.14],[1.15,.187,.135],[1.39,.225,.161],[1.49,.18,.13],[1.53,.1,.086]],shirt)
 for(const s of [-1,1]){
  const leg=group(p,s*.105,0,0)
  tailor(leg,[[.063,.078,.073],[.16,.071,.077],[.41,.084,.085],[.47,.091,.092],[.53,.087,.09],[.74,.098,.116],[.823,.097,.118]],check)
  limb(p,[s*.208,1.411,0],[s*.243,1.111,-.024],.077,.058,shirt)
  limb(p,[s*.243,1.111,-.024],[s*.25,.867,.075],.057,.039,0xb87e5c)
  egg(p,s*.25,.823,.077,.037,.074,.047,0xb87e5c)
  for(let i=0;i<4;i++)rod(p,[s*.25,.809,.048+i*.018],[s*.247,.736,.06+i*.018],.009,0xb87e5c)
 }
 return p
}
