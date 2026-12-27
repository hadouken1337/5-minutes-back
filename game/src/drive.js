function drive47(){
 const scene=new T.Scene(),ch=chapter47('На работу',scene)
 const music=score47('decadence47',.24)
 ch.noSteps=true
 $('fade').style.opacity=1
 const remarks=[
  [1,'alarm','Как я, блядь, умудрился проспать три будильника?!'],
  [390,'calls','Двенадцать пропущенных. Охуеть. Все от хирурга!'],
  [1110,'hurry','Давай, Фокус, не подведи, сука!']
 ]
 let next=0
 scene.background=new T.Color(0xd0d7d4);scene.fog=new T.Fog(0xd0d7d4,28,107)
 scene.add(new T.HemisphereLight(0xfffbef,0x927c74,1.52))
 const sun=new T.DirectionalLight(0xffecd3,2);sun.position.set(6,10,5);scene.add(sun)
 const b=(...v)=>cube(scene,...v),blue=0x1559ba,black=0x171a20
 const car=group(scene,0,0,0),body=(...v)=>cube(car,...v)
 car.name='blue-focus'
 body(0,.55,0,1.8,.61,4.24,blue)
 body(0,.81,.22,1.78,.23,3.54,blue)
 body(0,1.08,.12,1.59,.61,2.52,0x233440)
 body(0,1.43,.14,1.62,.105,2.2,blue)
 body(0,1.15,1.39,1.56,.63,.1,0x293d49).rotation.x=.45
 body(0,.86,1.59,1.74,.15,.6,blue)
 body(0,1.48,1.31,1.69,.06,.27,blue)
 body(0,.32,2.12,1.75,.15,.08,black)
 for(const s of [-1,1]){
  body(.797*s,1.11,.16,.06,.66,.095,black)
  body(.79*s,1.15,1.42,.09,.69,.14,blue).rotation.x=.45
  body(.94*s,1.03,-.83,.24,.14,.18,blue)
  body(.76*s,.84,2.09,.24,.32,.1,new T.MeshBasicMaterial({color:0xf63925}))
  for(const z of [-1.34,1.36]){
   rod(car,[.72*s,.34,z],[.94*s,.34,z],.342,black)
   rod(car,[.94*s,.34,z],[.952*s,.34,z],.21,0xc0c6c9)
  }
 }
 label47(car,'FOCUS',-.48,.68,2.132,.36,.078,'#124ca3')
 label47(car,'А 337 КТ  13',0,.52,2.135,.65,.14,'#eeeeea','#15171b')
 egg(car,0,.79,2.13,.094,.044,.013,0x102e6f)
 label47(car,'Ford',0,.79,2.15,.16,.05,'#082771')
 egg(car,0,.018,0,1.19,.01,2.4,0x292a30)
 const end=1350,limit=38,intro=1.8
 const timer=$('raceClock')
 $('hud').className='race47'
 timer.hidden=false
 function showTime(seconds){
  const tenths=Math.ceil(Math.max(0,seconds)*10)
  timer.textContent='00:'+String(Math.floor(tenths/10)).padStart(2,'0')+'.'+tenths%10
  timer.className=seconds<=10?'urgent':''
 }
 b(0,-.12,-680,72,.19,1440,0x777466);b(0,-.061,-680,12,.12,1440,0x484c52)
 for(let z=12;z>-end-20;z-=6)for(const x of [-3,0,3])b(x,.005,z,.106,.01,3,0xe3dfcd)
 // Repeated panel blocks share a window atlas.
 const wall=canvas2(512,512)
 wall.fillStyle='#b9ae98';wall.fillRect(0,0,512,512)
 for(let x=0;x<512;x+=64)for(let y=0;y<512;y+=64){
  wall.strokeStyle='#8c8275';wall.strokeRect(x,y,64,64)
  wall.fillStyle='#e7e1d6';wall.fillRect(x+10,y+13,42,36)
  wall.fillStyle=(x+2*y)%320?'#54606c':'#d5b879'
  for(let i=0;i<2;i++)wall.fillRect(x+13+i*19,y+16,16,30)
 }
 const map=new T.CanvasTexture(wall.canvas);map.colorSpace=T.SRGBColorSpace
 const stone=new T.MeshStandardMaterial({map})
 for(const s of [-1,1]){
  b(7.7*s,0,-680,3.4,.22,1430,0x99978c)
  b(5.77*s,.007,-680,.11,.012,1430,0xdedbc8)
  for(let i=0;i<59;i++){
   const z=5-i*24
   b(s*16,9,z,11,18,22,stone)
   b(s*10.4,2,z,.33,4,22,0x615e56)
   rod(scene,[s*6.4,0,z],[s*6.4,6,z],.075,0x555454)
   rod(scene,[s*6.4,6,z],[s*5,6.32,z],.05,0x353639)
   b(s*5,6.32,z,1,.1,.25,0xfff8d7)
   rod(scene,[s*8,.1,z-6],[s*8,3,z-6],.15,0x443028)
   egg(scene,s*8,4,z-6,1.87,2.66,1.92,i%2?0x687341:0x958343)
  }
 }
 b(0,7,-end-10,21,14,9,stone)
 label47(scene,'✚   БОЛЬНИЦА',0,5,-end-5.4,10,1.6,'#f3f5ef','#b81f22')
 b(0,1.75,-end-5.3,5,3.5,.1,0x293e47)
 const people=[],cars=[]
 // Swap one walker per third of the route without changing the race physics.
 const crossings=[2,11,20].map(start=>start+Math.floor(Math.random()*6))
 for(let i=0;i<27;i++){
  const z=-38-49*i
  for(let j=-5;j<=5;j++)b(j,.018,z,.56,.01,3.7,0xeae3cf)
  for(let j=0;j<2;j++){
   const ped=group(scene,0,0,z+j*1.1),coat=[0x94432b,0x23546b,0xbe8846,0x442f48][(i+j)%4]
   if(j===1&&crossings.includes(i)){
    ped.name='inspector-crossing-'+i
    const man=actor47(ped,'judge',0,0)
    man.scale.setScalar(1.05)
    people.push({ped,man,phase:i*3+1.5})
    continue
   }
   if(i%3===1&&j===0){
    people.push({ped,wheels:wheelchair47(ped,i),phase:i*3})
    continue
   }
   egg(ped,0,1.19,0,.24,.42,.18,coat);egg(ped,0,1.71,0,.125,.164,.13,0xc98e69)
   egg(ped,0,1.79,-.014,.131,.105,.127,black)
   const legs=[]
   for(const s of [-1,1]){
    rod(ped,[s*.18,1.42,0],[s*.27,.83,.08],.064,coat)
    const hip=group(ped,s*.098,.88,0);legs.push(hip)
    rod(hip,[0,0,0],[0,-.81,0],.082,0x242d39)
   }
   people.push({ped,legs,phase:i*3+j*1.5})
  }
 }
 // Three cars abreast, with one clear lane that shifts between groups.
 const paint=[0x772526,0xddddce,0x334962,0x525849,0xbb8937,0x353336]
 const gaps=[2,1,0,2,3,1,2,0,1,3,2,1,3,2,0,1,2,3,1,0,2,3,2,1,0,2,3,1,2,0,1,3,2,1,0]
 gaps.forEach((gap,row)=>{
  for(let lane=0;lane<4;lane++){
   if(lane===gap)continue
   const id=row*4+lane,color=paint[(id+row)%paint.length]
   const p=group(scene,lane*3-4.5,0,-32-row*36-(id%3)*1.6)
   p.userData.gap=gap
   p.name='traffic-'+row+'-'+lane
   cube(p,0,.57,0,1.84,.77,4.2,color)
   cube(p,0,1.12,0,1.6,.59,2.7,0x263344)
   cube(p,0,1.44,0,1.65,.09,2.65,color)
   cube(p,0,.52,2.12,.54,.15,.035,0xeeeadd)
   for(const s of [-1,1]){
    cube(p,.7*s,.72,2.11,.3,.2,.04,new T.MeshBasicMaterial({color:0xf83321}))
    for(const z of [-1.34,1.34])rod(p,[.73*s,.31,z],[.94*s,.31,z],.31,black)
   }
   cars.push(p)
  }
 })
 const nitro=$('nitroFill')
 let boost=1,braking=false
 function showNitro(active){
  nitro.style.transform='scaleY('+boost+')'
  nitro.className=active?'active':''
 }
 let speed=0,x=0,d=0,shake=0,engine,gain
 if(mix){
  engine=ctx.createOscillator();engine.type='triangle';gain=bus(mix.main,.04)
  engine.connect(gain);engine.start()
 }
 // Replay in place so repeated failures don't accumulate scenes or audio sources.
 const initialZ=cars.map(p=>p.position.z)
 for(const a of people)a.startZ=a.ped.position.z
 function resetRace(){
  ch.set('start')
  next=speed=x=d=shake=0;boost=1;braking=false
  ch.camera.fov=69
  car.position.set(0,0,0);car.rotation.y=0
  cars.forEach((p,i)=>{p.position.z=initialZ[i];p.visible=-initialZ[i]<112})
  for(const a of people){
   a.hit=0
   a.ped.position.set(6.9*sin(a.phase),0,a.startZ)
   a.ped.rotation.set(0,cos(a.phase)>0?Math.PI/2:-Math.PI/2,0)
   a.ped.visible=-a.startZ<114
   if(a.man){a.man.walk(0);a.man.head.rotation.y=0}
   else for(const joint of a.wheels||a.legs)joint.rotation.x=0
  }
  position47(0,6.8,0,-.27,3.37)
  $('fade').style.opacity=1
  $('prompt').textContent=''
  showTime(limit);showNitro(false)
 }
 function leaveRace(fade){
  timer.hidden=true;$('hud').className=''
  music(false,fade);engine?.stop();ward47()
 }
 ch.nextStage=()=>leaveRace(.1)
 resetRace()
 ch.update=(dt,t)=>{
  music(true)
  $('dot').hidden=true
  if(ch.stage==='timeout'){
   $('prompt').textContent='Не успел до больницы. Повторный заезд…'
   $('fade').style.opacity=.38+.62*smooth47((t-1.25)/.65)
   if(t>=1.9)resetRace()
   return
  }
  if(t<intro){
   $('fade').style.opacity=1-smooth47(t/intro)
   $('help').textContent='До больницы 1 350 м   ·   Shift — ускорение'
   position47(0,6.8,0,-.27,3.37)
   if(engine)engine.frequency.value=43+56*sin(Math.PI*t/intro)
   return
  }
  $('fade').style.opacity=0
  // Only count playable time. Clip the last physics step at the deadline.
  const remaining=Math.max(0,limit+intro-t)
  dt=Math.max(0,Math.min(dt,t-intro,limit+intro-(t-dt)))
  showTime(remaining)
  const down=(key,arrow)=>+(keys.has(key)||keys.has(arrow))
  const steer=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')
  const gas=down('KeyW','ArrowUp'),brake=down('KeyS','ArrowDown')
  const turbo=gas&&!brake&&down('ShiftLeft','ShiftRight')&&boost>0
  boost=Math.min(1,Math.max(0,boost+dt*(turbo?-.34:down('ShiftLeft','ShiftRight')?0:.065)))
  showNitro(turbo&&boost>0)
  speed=Math.min(46,Math.max(0,speed+dt*(gas*(turbo?23:speed>=36?0:11)-27*brake-1.6)))
  if(brake&&speed>20&&!braking)fx(2200,.47,.09)
  braking=brake
  ch.camera.fov+=(69+(turbo?9:0)-ch.camera.fov)*dt*4
  const previousX=x,previousD=d
  x=Math.max(-4.95,Math.min(4.95,x+steer*dt*Math.min(8,speed*.78)))
  d+=speed*dt;shake=Math.max(0,shake-dt)
  let opening=null
  for(const p of cars){
   const ahead=-p.position.z-previousD
   p.position.z-=dt*5
   if(-p.position.z>end+2){p.visible=false;continue}
   p.visible=ahead<112&&ahead> -12
   if(ahead>0&&!opening)opening={gap:p.userData.gap,meters:Math.ceil(ahead)}
   if(Math.abs(p.position.z+d)>=4.25||Math.abs(p.position.x-x)>=1.84)continue
   if(ahead>=4.249){
    d=-p.position.z-4.25
    if(speed>7){shake=.38;fx(370,.39,.29)}
    speed=Math.min(speed,5)
   }else if(ahead<=-4.249){
    p.position.z=4.25-d
   }else{
    x=previousX
    if(!shake){speed*=.72;shake=.22;fx(670,.26,.18)}
   }
  }
  if(next<remarks.length&&d>=remarks[next][0]){
   const [,id,text]=remarks[next++]
   ch.line(id,text)
  }
  car.position.set(x,0,-d);car.rotation.y=-steer*speed*.003
  if(engine)engine.frequency.value=43+speed*3.1
  for(const a of people){
   const p=a.ped,phase=t*(a.wheels?.21:.32)+a.phase
   p.visible=Math.abs(p.position.z+d)<114
   if(!p.visible)continue
   if(a.hit){
    const u=t-a.hit
    p.rotation.x=-Math.min(1.57,u*5);p.position.y=.12+Math.max(0,4*u-5*u*u)
    p.position.z-=Math.max(0,5-6*u)*dt
   }else{
    p.position.x=6.9*sin(phase);p.rotation.y=cos(phase)>0?Math.PI/2:-Math.PI/2
    if(a.man){
     a.man.walk(t,Math.abs(cos(phase)))
     // Keep walking across the zebra but turn toward the approaching Focus.
     const glance=smooth47((-p.position.z-d)/4)*smooth47((50+p.position.z+d)/24)
     a.man.head.rotation.y=-p.rotation.y*.86*glance
    }else if(a.wheels)for(const wheel of a.wheels)wheel.rotation.x+=dt*4.5*Math.abs(cos(phase))
    else{a.legs[0].rotation.x=.43*sin(8*t);a.legs[1].rotation.x=-a.legs[0].rotation.x}
    if(speed>1&&Math.abs(p.position.x-x)<1.02&&Math.abs(p.position.z+d)<2.13){
     a.hit=t;speed*=.63;shake=.28;fx(150,.35,.29)
    }
   }
  }
  position47(x*.91,6.8-d,0,-.27,3.37+shake*.19*sin(t*73))
  $('help').textContent='Больница   ·   '+Math.max(0,Math.ceil(end-d))+' м     /     '+Math.round(speed*3.6)+' км/ч'+(opening&&opening.meters<70?'   ·   Просвет '+[0,1,2,3].map(i=>i===opening.gap?'⬜':'▪').join(' ')+'  '+opening.meters+' м':'')
  $('prompt').textContent=t<5.8||speed===0?'W — газ   ·   A / D — руль   ·   S — тормоз':''
  if(d>=end){leaveRace(.8);return}
  if(remaining<=0){
   ch.set('timeout',true);showNitro(false)
   ch.line(null,'',.01)
   if(mix?.line){mix.line.stop();mix.line=null;voiceUntil=0}
   if(engine)engine.frequency.value=43
   fx(180,.58,.2,0,0,210)
  }
 }
}

function wheelchair47(p,i){
 p.name='wheelchair-'+i
 const rider=person47(p,i%2?'Ivory':'Plaid',0,0,true)
 rider.scale.setScalar(.91)
 const wheels=[],rubber=0x202126,alloy=0xc4d1da
 cube(p,0,.47,0,.52,.06,.47,rubber)
 cube(p,0,.7,-.23,.52,.48,.05,0x263953)
 for(const s of [-1,1]){
  const wheel=group(p,s*.33,.324,-.062)
  for(const [x,r,w,m] of [[0,.302,.022,rubber],[s*.036,.267,.009,alloy]]){
   mesh(wheel,new T.TorusGeometry(r,w,6,24),m,x,0,0).rotation.y=Math.PI/2
  }
  for(let n=0;n<10;n++)rod(wheel,[0,0,0],[0,.3*sin(n*.628),.3*cos(n*.628)],.004,alloy)
  wheels.push(wheel)
  rod(p,[s*.25,.26,-.23],[s*.25,1.03,-.23],.017,alloy)
  rod(p,[s*.25,1.03,-.23],[s*.25,1.03,-.38],.022,rubber)
  rod(p,[s*.25,.46,.18],[s*.22,.1,.4],.016,alloy)
  rod(p,[s*.32,.09,.28],[s*.26,.09,.28],.086,rubber)
  cube(p,s*.14,.09,.45,.21,.03,.19,rubber)
 }
 return wheels
}
