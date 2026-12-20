const yardBook={bits:0,bottle:false}
const labelArt='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 180"><path fill="#372218" d="M40 8h20v48q1 12 16 19v92H24V75q15-7 16-19Z"/><path fill="#9d3925" d="M39 6h22v18H39z"/><path fill="#e1c98b" d="M25 92h50v50H25z"/><text x="50" y="119" font-size="7" text-anchor="middle">НАСТОЙКА</text></svg>'
const yardPics=[
 'data:image/jpeg;base64,@@yardPhoto1.jpg@@',
 'data:image/jpeg;base64,@@yardPhoto2.jpg@@',
 'data:image/jpeg;base64,@@yardPhoto3.jpg@@',
 'data:image/svg+xml,'+encodeURIComponent(labelArt)
]
function winterYard(scene,groundFree,canvas,r){
 const V=(...a)=>new T.Vector3(...a),pi=Math.PI,lit=color=>new T.MeshBasicMaterial({color})
 const Z=13,roofHeight=2.91,windowPos=V(-8.49,10.65,7.9)
 const snapshots=[[10.54,1.05,3.98],[8.16,1.43,20.665],[.341,.42,-13]]
 rod(scene,[10.7,0,4],[10.7,3,4],.143,0x423731,.088)
 for(let s of [-1,1])rod(scene,[10.7,1.6,4],[10.8+s,4.7,4.3],.067,0x453731,.009)
 const prints=snapshots.map(([x,y,z],i)=>{
  let p=group(scene,x,y,z)
  p.rotation.y=[-1.6,0,pi/2][i];p.rotation.x=i===2?-pi/2:0
  if(i===2)p.rotation.set(-pi/2,0,.24)
  p.rotateZ(-.09)
  cube(p,0,0,0,.127,.144,.003,lit(0xc5b290))
  sheet(p,0,.009,.003,.117,.11,yardPics[i]).material.color.set(0xa6a098)
  return p
 })
 const bottle=group(scene,7.36,.015,10.77)
 bottle.rotation.z=.55
 rod(bottle,[0,-.11,0],[0,.12,0],.047,0x542a0d)
 rod(bottle,[0,.12,0],[0,.16,0],.047,0x55290c,.019)
 rod(bottle,[0,.16,0],[0,.237,0],.019,0x553110)
 rod(bottle,[0,.222,0],[0,.25,0],.021,0xb73823)
 rod(bottle,[0,.024,0],[0,.1,0],.048,lit(0xc8ae77))
 egg(scene,7.36,0,10.77,.32,.052,.25,0xbbc5d3)
 const glow=new T.PointLight(0xffdf99,.18,1.1);scene.add(glow)
 // A seated figure facing the footpath. Local +Z points into the yard.
 const guy=group(scene,.06,.858,Z);guy.rotation.y=1.38
 const navy=suiting(0x263244,suitWool,weave,.3),denim=suiting(0x384459,suitWool,weave,.3)
 const torso=group(guy,0,0,0),head=group(torso,0,.662,.025),arms=[]
 egg(torso,0,.29,0,.225,.34,.166,navy)
 for(let i=0;i<5;i++)egg(torso,0,.12+i*.083,0,.206+i*.006,.105,.174,navy)
 rod(torso,[0,.06,.168],[0,.534,.17],.006,0x858889)
 egg(torso,0,.525,-.05,.245,.113,.195,navy)
 egg(head,0,0,0,.097,.128,.109,flesh)
 egg(head,0,.077,-.012,.115,.104,.128,0x202129)
 rod(head,[0,.032,0],[0,.087,0],.119,0x343744)
 egg(head,0,-.018,.107,.016,.026,.018,flesh)
 const mouth=egg(head,0,-.063,.092,.026,.004,.006,0x502c27)
 for(const s of [-1,1]){
  egg(head,s*.037,.002,.101,.012,.005,.006,0x261d1a)
  rod(head,[s*.017,.018,.104],[s*.062,.023,.09],.005,0x302320)
  const knee=[s*.16,.015,.405]
  rod(guy,[s*.107,.036,0],knee,.114,denim,.091)
  egg(guy,...knee,.095,.092,.095,denim)
  rod(guy,knee,[s*.175,-.44,.36],.088,denim,.062)
  egg(guy,s*.175,-.465,.413,.085,.081,.153,0x1e1d21)
  const arm=group(torso,s*.174,.45,.012);arms.push(arm)
  rod(arm,[0,0,0],[s*.034,-.26,.196],.095,navy,.077)
  egg(arm,s*.034,-.26,.196,.08,.08,.08,navy)
  rod(arm,[s*.034,-.26,.196],[-s*.119,-.192,.373],.082,navy,.059)
  egg(arm,-s*.13,-.186,.394,.048,.045,.073,0x403e42)
 }
 const phone=group(torso,0,.28,.414);phone.rotation.x=-1.05
 cube(phone,0,0,0,.08,.14,.012,0x13161a)
 cube(phone,0,0,-.008,.07,.116,.002,lit(0x99d1f6))
 const screen=new T.PointLight(0x8bcaff,.045,.63);phone.add(screen)
 // Fronts use a repeating 154-pixel module on the original facade.
 const panes=[],walkers=[]
 function pane(z,y,watch=false){
  const g=group(scene,-8.56,y,z);g.rotation.y=pi/2
  const glass=lit(0xffc073)
  cube(g,0,0,0,1.68,1.41,.016,glass)
  for(let x of [-.29,.29])cube(g,x,0,.064,.071,1.46,.04,0x473d35)
  const shadow=group(g,0,-.09,.033)
  egg(shadow,0,.23,0,.111,.152,.014,0x221f23)
  egg(shadow,0,-.36,0,.246,.51,.015,0x221f23)
  if(watch)egg(shadow,0,.12,0,.142,.216,.013,0x29232a)
  else {panes.push(g);walkers.push(shadow);g.visible=false}
  return {glass,shadow}
 }
 const woman=pane(windowPos.z,windowPos.y,true)
 for(let i=0;i<12;i++)pane(22.94-i*3.008,1.63+3*((i*3)%5))
 const lamps=[]
 const halo=canvas(128,128,a=>{
  let f=a.createRadialGradient(64,64,0,64,64,64)
  f.addColorStop(0,'#fff');f.addColorStop(.24,'#ffffff60');f.addColorStop(1,'#ffffff00')
  a.fillStyle=f;a.fillRect(0,0,128,128)
 })
 function mist(p,x,y,z,w,h,color,opacity){
  const sp=new T.Sprite(new T.SpriteMaterial({map:halo,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  p.add(sp);sp.position.set(x,y,z);sp.scale.set(w,h,1);return sp
 }
 for(let z of [-10,5,20]){
  rod(scene,[-1.7,4.9,z],[.95,5.34,z],.042,0x333139)
  cube(scene,1,5.34,z,.87,.146,.39,0x383435)
  cube(scene,1,5.25,z,.72,.066,.31,lit(0xffdea1))
  const light=new T.PointLight(0xff942e,28,12);light.position.set(1,5.01,z);scene.add(light)
  const aura=mist(scene,1,5.12,z,4,3,0xff9637,.64)
  const pool=sheet(scene,1,.009,z,12,15,halo.image,.34);pool.rotation.x=-pi/2
  pool.material.color.set(0xff9a47);pool.material.blending=T.AdditiveBlending;pool.material.depthWrite=false
  lamps.push({light,aura,pool})
 }
 const steam=Array.from({length:80},(_,i)=>mist(scene,.1,1,i*.6-21,1,1.6,0xbed0dd,.08))
 const breath=mist(scene,0,0,0,.45,.31,0xc3e6ff,.2),own=mist(scene,0,0,0,.48,.33,0xc3e6ff,.1)
 const flakes=new T.BufferGeometry(),dots=new Float32Array(3600)
 for(let i=0;i<dots.length;i+=3){dots[i]=r()*30-12;dots[i+1]=r()*12;dots[i+2]=r()*60-29}
 flakes.setAttribute('position',new T.BufferAttribute(dots,3))
 const snow=new T.Points(flakes,new T.PointsMaterial({color:0xe6edf7,size:.033,transparent:true,opacity:.75}))
 scene.add(snow)
 let state='walk',action='',seatStart,from,to,start=0,after='',greetedHere=false,quest=false
 let held=false,hits=0,dark=false,flight=null,retort=0,flash=0,steps=0,lastPos=V(...eye)
 const ball=egg(scene,0,0,0,.068,.064,.071,0xe3ebff)
 const splat=document.createElement('div')
 splat.style.cssText='position:fixed;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 47% 47%,#fff,#d5efffee 24%,transparent 68%)'
 $('hud').prepend(splat)
 const pov=()=>V(...eye),look=()=>V(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch))
 const dist=(x,z)=>Math.hypot(x-eye[0],z-eye[2])
 function free(x,z){
  if(state==='roof')return x>8.11&&x<11.63&&z>5.58&&z<10.42
  return state==='walk'&&groundFree(x,z)&&Math.hypot(x-.28,z-Z)>.63&&Math.hypot(x-10.7,z-4)>.37
 }
 function move(dest,next){
  start=elapsed;from=pov();to=dest;after=next;state='move'
 }
 function sayZ(line,duration=4){
  note('Зёма — '+line);until=elapsed+duration
 }
 function sit(end){
  seatStart=pov();move(V(.04,1.56,Z-1),end?'final':'seat')
 }
 function shoot(a,b,hit){
  flight={a,b,hit,time:elapsed,duration:Math.min(1.35,.27+a.distanceTo(b)*.045)}
  fx(1600,.3,.09)
 }
 function use(){
  const target=action;action=''
  if(target.startsWith('photo')){
   page=2;showPic(+target.slice(-1));return
  }
  switch(target){
   case 'sit':sit(false);break
   case 'up':move(seatStart,'walk');break
   case 'climb':move(V(8.67,4.49,8),'roof');fx(560,.72,.24);break
   case 'down':move(V(7.23,1.58,8),'walk');fx(460,.5,.18);break
   case 'knock':
    for(let f of [365,738,1103]){
     fx(f,1.65,.12,0,0,f);fx(f,1.8,.044,2.38,-.72,f*.96)
    }
    fx(1400,.14,.12);break
   case 'pack':held=true;fx(3700,.48,.16);break
   case 'throw':{
    held=false
    const a=ball.position.clone(),b=pov().addScaledVector(look(),18)
    let hit=''
    for(const [spot,key,radius] of [[windowPos,'window',.88],[V(.26,1.32,Z),'friend',.43]]){
     const d=spot.clone().sub(pov()),along=d.dot(look())
     if(along>0&&along<26&&d.addScaledVector(look(),-along).length()<radius){
      b.copy(spot);hit=key;break
     }
    }
    shoot(a,b,hit);break
   }
   case 'talk':
    if(yardBook.bits===7){quest=true;sayZ('Помнишь, как Костян тут напился? Глянь в снегу у гаража, возле ворот.',6)}
    else sayZ('О, здарова, братан. Ты где вообще пропадал? Я тут уже хуй знает сколько сижу.',6)
    break
   case 'take':
    yardBook.bottle=true;state='memory';start=elapsed;fx(540,.7,.14)
    note('Настойка · добавлено в журнал');break
   case 'finish':sayZ('Присядь, братан.');sit(true);break
  }
 }
 function prompt(){
  action=''
  function set(k,label){action=k;$('prompt').textContent='E — '+label}
  if(state==='seat')return set('up','встать')
  if(!['walk','roof'].includes(state))return
  const dir=look(),pos=pov()
  function aim(point,radius,range){
   const v=V(...point).sub(pos),a=v.dot(dir)
   return a>0&&v.length()<range&&v.addScaledVector(dir,-a).length()<radius
  }
  if(held)return set('throw','бросить снежок')
  if(state==='roof')return set('down','спуститься с гаража')
  for(let i=0;i<3;i++)if(prints[i].visible&&aim(snapshots[i],.24,2.35))return set('photo'+i,'рассмотреть фотографию')
  if(bottle.visible&&aim([7.34,.14,10.77],.31,2.45))return set('take','поднять настойку')
  if(aim([.32,1.31,Z],.56,2.6))return yardBook.bottle?set('finish','присесть с Зёмой · завершить вечер'):set('talk','поговорить с Зёмой')
  if(aim([.12,.8,Z-1],.54,2.1))return yardBook.bottle?set('finish','присесть с Зёмой · завершить вечер'):set('sit','сесть рядом с Зёмой')
  if(eye[0]>6.3&&eye[0]<8&&Math.abs(eye[2]-8)<2&&dir.x>.48&&pitch>-.47)return set('climb','залезть на гараж')
  if(dir.y<-.05){
   const p=pos.clone().addScaledVector(dir,(.67-pos.y)/dir.y)
   if(Math.abs(p.x)<.39&&p.distanceTo(pos)<2.3)return set('knock','постучать по трубе')
  }
  if(pitch<-.67&&!flight&&!retort)return set('pack','слепить снежок')
 }
 let hum,pan,nextBell=7,nextClick=11,nextStreet=3,street=0
 function ambience(t,quiet){
  if(!mix)return
  const balance=(x,z)=>Math.max(-1,Math.min(1,((x-eye[0])*cos(yaw)+(z-eye[2])*sin(yaw))/Math.max(.1,dist(x,z))))
  if(!hum){
   pan=ctx.createStereoPanner();pan.connect(mix.main);hum=bus(pan,0)
   for(let f of [50,100,101,200]){
    const osc=ctx.createOscillator();osc.frequency.value=f;osc.connect(bus(hum,f===200?.14:.45));osc.start()
   }
  }
  hum.gain.setTargetAtTime(quiet?0:.18/(1+.17*dist(9.9,19)**2),ctx.currentTime,.12)
  pan.pan.value=balance(9.9,19)
  if(quiet)return
  if(t>nextClick){
   nextClick=t+13+r()*10;flash=t+.29
   fx(780,.24,.49/(1+dist(9.9,19)),0,pan.pan.value)
  }
  if(t>nextBell){
   nextBell=t+21+r()*10
   for(let [f,l] of [[880,0],[1320,.104]])fx(f,.3,.32/(1+dist(.3,Z)),l,balance(.3,Z),f)
   screen.intensity=.32
  }
  if(t>nextStreet){
   nextStreet=t+5+r()*4
   switch(street++%4){
    case 0:for(let i=0;i<8;i++)fx(380+i*46,1.64,.043,i*.38,i*.24-.84);break
    case 1:for(let i of [0,.28,.96]){fx(430,.28,.036,i,.83,350);fx(830,.17,.028,i,.83)}break
    case 2:fx(140,.72,.27,0,-.8);fx(1350,.23,.053,.05,-.8);break
    case 3:for(let i=0;i<6;i++)fx(1020,.67,.011,i*.39,-.49,650+r()*310);break
   }
  }
 }
 function update(dt){
  const t=elapsed,u=t-start,d=dist(.24,Z)
  let quiet=state==='memory'||state==='final'
  ambience(t,quiet)
  if(state==='move'){
   const f=Math.min(1,u/1.12),a=f*f*(3-2*f)
   const p=from.clone().lerp(to,a);p.y+=sin(f*pi)*(Math.abs(from.y-to.y)>2?.33:-.13)
   p.toArray(eye)
   if(f===1){state=after;start=t;if(state==='final'){yaw=-1.87;pitch=.21;sayZ('Блять, хорошо же раньше было.',3.8)}}
  }else if(state==='roof')eye[1]+=roofHeight
  else if(state==='seat'||state==='final')eye[1]=1.56
  if(state==='memory'){
   c.style.filter='saturate(.34) blur('+Math.max(0,2.2-u)+'px)'
   if(u>2.6){c.style.filter='';sayZ('Ну и всё, блять. Человека потеряли.',5);state='walk'}
  }
  if(state==='final'){
   if(u>=4.5&&u<9)sayZ('Помнишь, мы тут каждый день сидели?',.1)
   if(u>=10&&u<18)sayZ('А потом как-то в последний раз вышли гулять и даже не поняли, что в последний.',.1)
   if(u>18)$('fade').style.opacity=1
   if(u>20){
    splat.remove();exploration=null;rounds=1;reply=4;backHome();return
   }
  }
  if(!greetedHere&&d<3.7){greetedHere=true;sayZ('О, здарова, братан. Ты где вообще пропадал? Я тут уже хуй знает сколько сижу.',6)}
  if(state==='walk'||state==='roof'){
   steps+=Math.hypot(eye[0]-lastPos.x,eye[2]-lastPos.z)
   if(steps>.72){steps=0;fx(320,.31,.18);fx(3200,.29,.092,.03);fx(5500,.16,.036,.13)}
  }
  lastPos.copy(pov())
  prints.forEach((p,i)=>p.visible=!(yardBook.bits&(1<<i)))
  bottle.visible=quest&&!yardBook.bottle
  const nearest=prints.concat(bottle).filter(p=>p.visible).sort((a,b)=>a.position.distanceTo(lastPos)-b.position.distanceTo(lastPos))[0]
  glow.visible=!!nearest
  if(nearest){glow.position.copy(nearest.position);glow.position.y+=.13;glow.intensity=.19+.08*sin(t*3)}
  torso.rotation.x=.22+.035*sin(t*1.6)
  head.rotation.x=d<3?-.25:.28+.14*sin(t*.71)
  head.rotation.y=d<3?Math.max(-.95,Math.min(.95,Math.atan2(eye[0],eye[2]-Z)-1.38)):.1*sin(t)
  mouth.scale.y=$('msg').textContent.startsWith('Зёма')?.004+.009*sin(18*t)**2:.004
  arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*.07*sin(9*t)*Math.max(0,sin(.8*t)))
  guy.children[4].rotation.x=.08*sin(t*2)
  screen.intensity+=(.045-screen.intensity)*dt*3
  const phase=t*.34%1
  breath.position.set(.35+phase*.47,1.47+.21*phase,Z+.05);breath.material.opacity=.35*sin(phase*pi)
  const puff=(phase+.4)%1
  own.position.copy(pov()).addScaledVector(look(),.35+.46*puff);own.position.y+=puff*.17-.23;own.material.opacity=.124*sin(puff*pi)
  steam.forEach((s,i)=>{const a=(t*.38+i*.37)%1;s.position.y=.79+.84*a;s.position.x=.11+.23*sin(i+t);s.material.opacity=.085*sin(a*pi)})
  panes.forEach((g,i)=>{g.visible=t>i*3.2;const s=walkers[i];s.position.x=((t+i*6)%19)*.43-.87;s.visible=Math.abs(s.position.x)<.61})
  const flicker=t<flash&&sin(t*60)>.05
  for(const l of lamps){l.light.intensity=flicker?2:28;l.aura.visible=l.pool.visible=!flicker}
  snow.visible=state==='final'
  if(snow.visible){for(let i=1;i<dots.length;i+=3)dots[i]=(dots[i]+12-dt*(.52+i%7*.06))%12;flakes.attributes.position.needsUpdate=true;snow.position.x=sin(t*.4)}
  ball.visible=held||!!flight
  if(held){ball.position.copy(pov()).addScaledVector(look(),.41).add(V(.19*cos(yaw),-.155,.19*sin(yaw)))}
  if(retort&&t>=retort){retort=0;shoot(V(.54,1.43,Z),pov(),'player')}
  if(flight){
   const {a,b,time,duration,hit}=flight,f=Math.min(1,(t-time)/duration)
   ball.position.copy(a).lerp(b,f);ball.position.y+=4.9*duration**2*f*(1-f)
   if(f===1){
    flight=null;fx(1200,.3,.18)
    if(hit==='window'&&!dark){dark=true;woman.glass.color.set(0x171e29);woman.shadow.visible=false}
    if(hit==='friend'){sayZ('Эй!');if(++hits%2===0)retort=t+.62}
    if(hit==='player')splat.style.opacity=1
   }
  }
  splat.style.opacity=Math.max(0,Number(splat.style.opacity)-dt*.83)
  $('help').textContent=t<8?'WASD — идти · E — действие · Tab — журнал':quiet?'':yardBook.bottle?'Вернись к Зёме и присядь рядом':quest?'Найди настойку у ворот гаража':yardBook.bits===7?'Поговори с Зёмой':''
  prompt()
 }
 return {update,free,use}
}
