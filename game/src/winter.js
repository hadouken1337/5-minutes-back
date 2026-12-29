const yardBook={bits:0,bottle:false}
const labelArt='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 200"><path fill="#dbe4e577" stroke="#847e76" d="M40 9h20v20q18 17 18 42l-2 100q0 26-26 20-26 6-26-20L22 71q0-25 18-42Z"/><path fill="#570619" d="M24 108q26-5 52 0v63q0 23-26 17-26 6-26-17Z"/><path fill="none" stroke="#fff" opacity=".6" stroke-width="3" d="M39 41q-8 12-8 35v87M39 13h22M39 19h22M39 25h22M26 94q24 6 48 0M26 101q24 6 48 0M26 166q24 6 48 0"/></svg>'
const yardPics=[
 'data:image/jpeg;base64,@@yardPhoto1.jpg@@',
 'data:image/jpeg;base64,@@yardPhoto2.jpg@@',
 'data:image/jpeg;base64,@@yardPhoto3.jpg@@',
 'data:image/svg+xml,'+encodeURIComponent(labelArt)
]
function winterYard(scene,groundFree,canvas,r,world){
 const V=(...a)=>new T.Vector3(...a),pi=Math.PI,lit=color=>new T.MeshBasicMaterial({color})
 const Z=13,roofHeight=2.91
 const startObjects=scene.children.length
 const sound=winterSound(),galaxy=winterPhone(scene)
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
 const plastic=new T.MeshStandardMaterial({color:0xe1ecf5,roughness:.21,transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide})
 const juice=new T.MeshStandardMaterial({color:0x590419,roughness:.26,emissive:0x250008})
 bottle.position.y=.051
 const profile=[[0,-.045],[.039,-.049],[.046,-.036],[.046,.072],[.043,.08],[.046,.095],[.046,.15],[.041,.17],[.018,.207],[.017,.237],[.014,.237],[.014,.201]]
 mesh(bottle,new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),24),plastic,0,0,0)
 rod(bottle,[0,-.039,0],[0,.075,0],.044,juice)
 for(let i=0;i<5;i++)egg(bottle,.024*cos(i*1.257),-.038,.024*sin(i*1.257),.019,.016,.019,juice)
 for(const y of [.074,.081,.088,.148,.207,.216,.222,.228,.234]){
  mesh(bottle,new T.TorusGeometry(y>.2?.018:.045,.0019,6,24),plastic,0,y,0).rotation.x=pi/2
 }
 egg(scene,7.36,0,10.77,.32,.052,.25,0xbbc5d3)
 const glow=new T.PointLight(0xffdf99,.18,1.1);scene.add(glow)
 // A seated figure facing the footpath. Local +Z points into the yard.
 const friendZ=makeZema(scene,false),screen=friendZ.screen
 friendZ.root.position.set(.03,.852,Z);friendZ.root.rotation.y=1.38
 // Fronts use a repeating 154-pixel module on the original facade.
 const panes=[],walkers=[]
 function pane(z,y){
  const g=group(scene,-8.56,y,z);g.rotation.y=pi/2
  const glass=lit(0xffc073)
  cube(g,0,0,0,1.68,1.41,.016,glass)
  for(let x of [-.29,.29])cube(g,x,0,.064,.071,1.46,.04,0x473d35)
  const shadow=group(g,0,-.09,.033)
  egg(shadow,0,.23,0,.111,.152,.014,0x221f23)
  egg(shadow,0,-.36,0,.246,.51,.015,0x221f23)
  panes.push(g);walkers.push(shadow);g.visible=false
 }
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
  for(const s of [-1,1]){
   rod(scene,[.56,5.25,z+s*.16],[1.44,5.25,z+s*.16],.015,0x413c37)
   cube(scene,1+s*.411,5.251,z,.037,.081,.345,0x57524b)
  }
  for(let i=0;i<5;i++)rod(scene,[.66+i*.17,5.212,z-.165],[.66+i*.17,5.212,z+.165],.008,0x353330)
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
 // The picked-up model is lit independently from the winter sky.
 const inspection=new T.Scene(),lens=new T.PerspectiveCamera(36,1,.02,3)
 const pivot=group(inspection,0,0,-.68),sample=bottle.clone()
 sample.position.set(0,-.094,0);sample.rotation.set(0,0,0);pivot.add(sample)
 inspection.add(new T.HemisphereLight(0xfff6ea,0x829ccc,1.9))
 for(const [x,y,z,power] of [[-2,3,2,2.6],[2,1,-1,3.8]]){
  const light=new T.DirectionalLight(0xffffff,power)
  light.position.set(x,y,z);inspection.add(light)
 }
 function drawPickup(renderer,aspect){
  if(state!=='memory')return
  const age=elapsed-start,show=Math.min(1,age/.46,(6.25-age)/.48)
  lens.aspect=aspect;lens.updateProjectionMatrix()
  pivot.position.y=-.43*(1-show*show*(3-2*show))
  pivot.rotation.set(.12*sin(age*1.6),age*.7,.09*sin(age*1.3)-.08)
  renderer.clearDepth();renderer.render(inspection,lens)
 }
 let state='walk',action='',seatStart,from,to,start=0,after='',greetedHere=false,quest=false
 let recoilUntil=0,held=false,hits=0,flight=null,retort=0,steps=0,lastPos=V(...eye)
 const ball=egg(scene,0,0,0,.068,.064,.071,0xe3ebff)
 const splat=document.createElement('div')
 splat.style.cssText='position:fixed;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 47% 47%,#fff,#d5efffee 24%,transparent 68%)'
 $('hud').prepend(splat)
 const pov=()=>V(...eye),look=()=>V(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch))
 const dist=(x,z)=>Math.hypot(x-eye[0],z-eye[2])
 const rift=typeof pipeEpisode==='function'?pipeEpisode(scene,world,scene.children.slice(startObjects),sound,halo,groundFree):null
 function free(x,z){
  if(rift?.active)return rift.free(x,z)
  if(galaxy.status)return false
  if(state==='roof')return x>8.11&&x<11.63&&z>5.58&&z<10.42
  return state==='walk'&&groundFree(x,z)&&Math.hypot(x-.28,z-Z)>.63&&Math.hypot(x-10.7,z-4)>.37
 }
 function move(dest,next){
  start=elapsed;from=pov();to=dest;after=next;state='move'
 }
 let hint=0,idleAt=0,voiceKey='',finalLine=0
 function sayZ(key,line,duration=4){
  note('Зёма — '+line);voiceKey=key;until=elapsed+(sound.speak(key)||duration)
  idleAt=until+32
 }
 function suggest(){
  const hints=['Ты за гаражом смотрел? Там у дерева глянь.','Сходи к трансформаторной будке, я там чё-то видал.','Да пройдись ты вдоль труб, под ноги смотри.']
  for(let n=0;n<3;n++){
   const i=hint++%3
   if(!(yardBook.bits&(1<<i))){sayZ('hint'+i,hints[i]);return}
  }
 }
 function sit(end){
  seatStart=pov();move(V(.04,1.56,Z-1),end?'final':'seat')
 }
 function shoot(a,b,hit){
  flight={a,b,hit,time:elapsed,duration:Math.min(1.35,.27+a.distanceTo(b)*.045)}
  fx(1600,.3,.09)
 }
 function use(){
  if(rift?.active){rift.use();return}
  if(galaxy.status==='film'){galaxy.stop();action='';return}
  const target=action;action=''
  if(target.startsWith('photo')){
   if(target==='photo2')rift?.arm();page=2;showPic(+target.slice(-1));return
  }
  switch(target){
   case 'pick':galaxy.pick();break
   case 'film':galaxy.play();break
   case 'sit':sayZ('seat','Садись, братан. Тут тепло пиздец.');sit(false);break
   case 'up':move(seatStart,'walk');break
   case 'climb':sayZ('roof','Ты там только не ёбнись, братан.');move(V(8.67,4.49,8),'roof');fx(560,.72,.24);break
   case 'down':move(V(7.23,1.58,8),'walk');fx(460,.5,.18);break
   case 'knock':
    sound.play('clang',.73);sound.play('clang',.24,-.7,0,0,2.38)
    if(dist(.3,Z)<8)sayZ('pipe','Ты чё долбишь, блять? Щас кто-нибудь выйдет.')
    break
   case 'pack':held=true;sound.play('pack',.9,0,.62,1.35);break
   case 'throw':{
    held=false
    const origin=pov(),dir=look()
    const impact=friendZ.impact(origin,dir)
    shoot(ball.position.clone(),impact||origin.addScaledVector(dir,18),impact?'friend':'')
    break
   }
   case 'talk':
    if(yardBook.bits===7){quest=true;sayZ('quest','Помнишь, как Костян тут напился? Глянь в снегу у гаража, возле ворот.',6)}
    else suggest()
    break
   case 'take':
    sound.play('fog',.46,0,18,5.6);yardBook.bottle=true;state='memory';start=elapsed;fx(540,.7,.14)
    note('Настойка · добавлено в журнал');break
   case 'finish':sayZ('invite','Присаживайся, братан.');sit(true);break
  }
 }
 function prompt(){
  action=''
  function set(k,label){action=k;$('prompt').textContent='E — '+label}
  if(galaxy.status){if(galaxy.status==='ready')set('film','посмотреть «Блатного Пепа»');else if(galaxy.status==='film')set('stopFilm','перестать смотреть');return}
  if(state==='seat')return set('up','встать')
  if(!['walk','roof'].includes(state))return
  const dir=look(),pos=pov()
  function aim(point,radius,range){
   const v=V(...point).sub(pos),a=v.dot(dir)
   return a>0&&v.length()<range&&v.addScaledVector(dir,-a).length()<radius
  }
  if(flight?.hit||retort||elapsed<recoilUntil)return
  if(held)return set('throw','бросить снежок')
  if(state==='roof'&&aim(galaxy.device.position.toArray(),.3,2.75))return set('pick','поднять Samsung Galaxy Young')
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
 let nextBell=7,nextDog=19,nextTyping=3,nextBreath=30+10*r(),stride=0
 function ambience(t,quiet){
  if(!mix)return
  const side=(x,z)=>Math.max(-1,Math.min(1,((x-eye[0])*cos(yaw)+(z-eye[2])*sin(yaw))/Math.max(.1,dist(x,z))))
  const near=Math.abs(eye[0]+.32)<2.6||state!=='walk'&&state!=='roof'
  sound.update(state==='final',quiet,near,rift?.fade||0)
  const low=quiet||state==='final'||state==='memory'
  sound.spatial('wind','wind',low?.045:.21,0)
  sound.spatial('buzz','buzz',low?0:1.55/(1+.17*dist(9.9,19)**2),side(9.9,19))
  for(const z of [-29,32]){
   const strength=Math.max(0,1-dist(1,z)/18)
   sound.spatial('edge'+z,'fog',low?0:.61*strength**1.45*(1-(rift?.fade||0)),side(1,z),z<0?12:39)
  }
  if(low)return
  if(t>nextBreath){
   nextBreath=t+30+r()*10
   if(!near)sound.breathe()
  }
  const vol=1/(1+.19*dist(.3,Z)**2),pan=side(.3,Z)
  if(t>nextBell){nextBell=t+21+r()*10;sound.play('vk',.94*vol,pan);screen.intensity=.32}
  if(t>nextTyping){nextTyping=t+8+r()*10;sound.play('typing',3*vol,pan,r()*28,3.8)}
  if(t>nextDog){nextDog=t+28+r()*21;sound.play('dog',.105,side(-9,-12),0,3.8)}
 }
 function update(dt){
  const t=elapsed,u=t-start,d=dist(.24,Z)
  galaxy.tick();$('prompt').style.top=galaxy.status?'87%':'';$('dot').style.visibility=galaxy.status?'hidden':''
  const quiet=state==='memory'||state==='final'||!!galaxy.status
  if(rift?.tick(dt,state==='walk'&&!galaxy.status)){
   action='';lastPos.copy(pov());return
  }
  ambience(t,!!galaxy.status)
  if(voiceKey.startsWith('hint')&&(yardBook.bits&(1<<Number(voiceKey.at(-1))))){sound.speak('');voiceKey='';until=0}
  if(greetedHere&&!retort&&!flight?.hit&&d<2.8&&!quiet&&t>idleAt&&state==='walk')sayZ('idle','Ну чё молчишь-то? Рассказывай, как сам вообще?')
  if(state==='move'){
   const f=Math.min(1,u/1.12),a=f*f*(3-2*f)
   const p=from.clone().lerp(to,a);p.y+=sin(f*pi)*(Math.abs(from.y-to.y)>2?.33:-.13)
   p.toArray(eye)
   if(f===1){state=after;start=t;if(state==='final'){yaw=-1.87;pitch=.21}}
  }else if(state==='roof')eye[1]+=roofHeight
  else if(state==='seat'||state==='final')eye[1]=1.56
  if(state==='memory'){
   $('dot').style.visibility='hidden'
   if(u>=6.25){$('dot').style.visibility='';sayZ('lost','Ну и всё, блять. Человека потеряли.',5);state='walk'}
  }
  if(state==='final'){
   const lines=['Блять, хорошо же раньше было.','Помнишь, мы тут каждый день сидели?','А потом как-то в последний раз вышли гулять и даже не поняли, что в последний.']
   if(finalLine<3&&t>until+1.1){sayZ('last'+(finalLine+1),lines[finalLine],finalLine===2?7:3.5);finalLine++}
   if(finalLine===3&&t>until+1)$('fade').style.opacity=1
   if(finalLine===3&&t>until+3){
    rift?.dispose();galaxy.dispose();sound.dispose()
    splat.remove();exploration=null;rounds=1;reply=4;backHome();return
   }
  }
  if(!greetedHere&&!flight?.hit&&d<3.7){greetedHere=true;sayZ('hello','О, здарова, братан. Ты где вообще пропадал? Я тут уже хуй знает сколько сижу.',6)}
  if(state==='walk'||state==='roof'){
   steps+=Math.hypot(eye[0]-lastPos.x,eye[2]-lastPos.z)
   if(steps>.72){steps=0;sound.play('step',.81,0,[.02,.54,1.12,1.72,2.31][stride++%5],.46)}
  }
  lastPos.copy(pov())
  prints.forEach((p,i)=>p.visible=!(yardBook.bits&(1<<i)))
  bottle.visible=quest&&!yardBook.bottle
  const nearest=prints.concat(bottle).filter(p=>p.visible).sort((a,b)=>a.position.distanceTo(lastPos)-b.position.distanceTo(lastPos))[0]
  glow.visible=!!nearest
  if(nearest){glow.position.copy(nearest.position);glow.position.y+=.13;glow.intensity=.19+.08*sin(t*3)}
  friendZ.pose(t,sound.mouth(),state==='final'?'final':retort&&retort-t<.58?'windup':flight?.hit==='player'?'throw':t<recoilUntil?'recoil':screen.intensity>.09?'read':'relax')
  screen.intensity+=(.045-screen.intensity)*dt*3
  const phase=t*.34%1
  breath.position.set(.35+phase*.47,1.525+.21*phase,Z+.05);breath.material.opacity=.35*sin(phase*pi)
  const puff=(phase+.4)%1
  own.position.copy(pov()).addScaledVector(look(),.35+.46*puff);own.position.y+=puff*.17-.23;own.material.opacity=.124*sin(puff*pi)
  steam.forEach((s,i)=>{const a=(t*.38+i*.37)%1;s.position.y=.79+.84*a;s.position.x=.11+.23*sin(i+t);s.material.opacity=.085*sin(a*pi)})
  panes.forEach((g,i)=>{g.visible=t>i*3.2;const s=walkers[i];s.position.x=((t+i*6)%19)*.43-.87;s.visible=Math.abs(s.position.x)<.61})
  snow.visible=state==='final'
  if(snow.visible){for(let i=1;i<dots.length;i+=3)dots[i]=(dots[i]+12-dt*(.52+i%7*.06))%12;flakes.attributes.position.needsUpdate=true;snow.position.x=sin(t*.4)}
  ball.visible=held||!!flight
  if(held){ball.position.copy(pov()).addScaledVector(look(),.41).add(V(.19*cos(yaw),-.155,.19*sin(yaw)))}
  if(retort&&t>=retort){retort=0;shoot(V(.54,1.43,Z),pov(),'player')}
  if(flight){
   const {a,b,time,duration,hit}=flight,f=Math.min(1,(t-time)/duration)
   ball.position.copy(a).lerp(b,f);ball.position.y+=4.9*duration**2*f*(1-f)
   if(f===1){
    flight=null
    if(hit==='friend'||hit==='player')sound.play('impact',1)
    if(hit==='friend'){
     recoilUntil=t+.54;greetedHere=true
     if(++hits%2===0){sayZ('hit2','А, ну всё, сука, щас ты у меня получишь.');retort=until}
     else sayZ('hit1','Ты чё, долбоёб, блять.')
    }
    if(hit==='player'){splat.style.opacity=1;sayZ('laugh','Ха-ха-ха, на, нахуй!')}
   }
  }
  splat.style.opacity=Math.max(0,Number(splat.style.opacity)-dt*.83)
  $('help').textContent=t<8?'WASD — идти · E — действие · Tab — журнал':quiet?'':yardBook.bottle?'Вернись к Зёме и присядь рядом':quest?'Найди настойку у ворот гаража':yardBook.bits===7?'Поговори с Зёмой':''
  prompt()
 }
 return {update,free,use,drawPickup,report:rift?.report,locked:()=>rift?.locked||!!galaxy.status||state==='memory',
  pause(){sound.pause();galaxy.pause()},
  resume(){sound.start();galaxy.resume()}}
}
