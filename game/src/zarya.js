// Plan coordinates in metres, origin at the upper left, +Z towards entrance.
let club=null
function enterZarya(){
 hq=true;ending=washing=-1;watchStart=null;elapsed=until=focus=0;keys.clear()
 eye.splice(0,3,5.25,1.58,15.75);yaw=.34;pitch=-.06
 c.style.filter=c.style.transform='';$('fade').style.opacity=0
 $('msg').textContent=$('prompt').textContent=''
 club=buildZarya()
}
function buildZarya(){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(69,1,.04,48)
 scene.background=new T.Color(0x100c19)
 scene.fog=new T.FogExp2(0x191129,.059)
 const solids=[],gates=[],batches=new Map(),cube=new T.BoxGeometry(),dummy=new T.Object3D()
 const brass=0xb78342,black=0x19171e,seat=0x785251
 const rock=canvas2(256,512)
 rock.fillStyle='#665f60';rock.fillRect(0,0,256,512)
 for(let i=0;i<3300;i++){
  const x=Math.random()*256,y=Math.random()*512,r=2+Math.random()**5*44
  rock.fillStyle=i%2?'#15101935':'#fff4dd25'
  rock.beginPath();rock.moveTo(x,y);rock.lineTo(x+r,y-r*.8);rock.lineTo(x+r*.36,y+r*.48);rock.fill()
 }
 const relief=new T.CanvasTexture(rock.canvas);relief.colorSpace=T.SRGBColorSpace
 const stone=new T.MeshStandardMaterial({map:relief,bumpMap:relief,bumpScale:.12})
 const shadow=canvas2(128,128)
 for(let i=0;i<40;i++){shadow.fillStyle='#09030a09';shadow.beginPath();shadow.arc(64,64,64-i,0,Math.PI*2);shadow.fill()}
 const shadeMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow.canvas),transparent:true,depthWrite:false})
 function shade(x,z,w,d){
  mesh(scene,new T.PlaneGeometry(w,d),shadeMat,x,.009,z).rotation.x=-Math.PI/2
 }
 const glow=color=>new T.MeshBasicMaterial({color})
 const gold=glow(0xffcb82),blue=glow(0x54dfff),pink=glow(0xff347e),bulb=glow(0x674832)
 function block(x,y,z,w,h,d,m,solid=false){
  if(!batches.has(m))batches.set(m,[])
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.updateMatrix()
  batches.get(m).push(dummy.matrix.clone())
  if(solid)solids.push([x,z,w/2+.24,d/2+.24])
 }
 const wall=(x,z,w,d,m=black)=>block(x,1.6,z,w,3.2,d,m,true)
 function sign(label,x,y,z,angle,width,color='#ffdb95'){
  const ctx=canvas2(512,160)
  ctx.fillStyle='#16131b';ctx.fillRect(0,0,512,160)
  ctx.fillStyle=color;ctx.font='90px Georgia';ctx.textAlign='center';ctx.fillText(label,256,110,490)
  const map=new T.CanvasTexture(ctx.canvas);map.colorSpace=T.SRGBColorSpace
  mesh(scene,new T.PlaneGeometry(width,width*.3125),new T.MeshBasicMaterial({map}),x,y,z).rotation.y=angle
 }
 const half=Math.PI/2
 // Staggered oak planks with fine grain.
 const oak=canvas2(1024,1024)
 for(let row=0;row<20;row++)for(let j=-1;j<2;j++){
  const x=j*512+row*173%512,y=row*51.2
  oak.fillStyle='hsl(29,42%,'+(33+Math.random()*12)+'%)';oak.fillRect(x,y,511,51)
  for(let i=0;i<100;i++){
   oak.fillStyle=i%2?'#210e0525':'#ffd78b22';oak.fillRect(x+Math.random()*390,y+Math.random()*51,Math.random()*120,1)
  }
 }
 const map=new T.CanvasTexture(oak.canvas);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(6,4);map.colorSpace=T.SRGBColorSpace
 mesh(scene,new T.PlaneGeometry(24,16.6),new T.MeshStandardMaterial({map,roughness:.36}),12,0,8.3).rotation.x=-half
 block(12,3.24,8.3,24,.08,16.6,black)
 for(let x=0;x<24;x+=.5)block(x,3.12,8,.06,.12,16,0x353038)
 for(let z=1;z<16;z+=3){
  block(12,2.95,z,24,.22,.21,black)
  for(let x=2;x<24;x+=4)block(x,2.82,z,1.8,.04,.09,bulb)
 }
 wall(12,0,24,.2);wall(0,8,.2,16);wall(24,8,.2,16)
 wall(12,16.55,24,.2);wall(2.2,15,4.4,2.8);wall(15.1,16,18,1)
 wall(2.25,2.5,4.5,5);wall(21,1,6,2);wall(23.4,12.7,1.2,6)
 for(let x of [4.45,6.06])for(let z of [14,14.95,15.9])for(let y of [.5,1.4,2.3])
  block(x,y,z,.06,.46,.32,gold)
 for(const x of [4.48,11.45,17.8])for(const z of [4.8,10.05]){
  shade(x,z,3.8,3.8)
  wall(x,z,1.18,1.18,stone)
  block(x,1.29,z,1.24,.72,1.24,brass)
  for(let y of [.91,1.67])block(x,y,z,1.21,.035,1.21,gold)
 }
 for(let x of [3,9,19]){
  mesh(scene,new T.CylinderGeometry(.13,.13,16,24),0x47424b,x,2.77,8).rotation.x=half
  for(let z=1;z<16;z+=1.5)mesh(scene,new T.CylinderGeometry(.15,.15,.06,24),black,x,2.77,z).rotation.x=half
 }
 for(let z of [5.4,9.46])for(let x=11;x<18;x+=.85){
  block(x,2.72,z,.018,.65,.018,black)
  mesh(scene,new T.SphereGeometry(.115,16,10),brass,x,2.35,z)
  block(x,2.26,z,.13,.046,.13,gold)
 }
 function counter(x,z,w,d){
  shade(x,z,w*1.8,d*1.8)
  block(x,.55,z,w,1.1,d,brass,true)
  block(x,1.14,z,w+.14,.12,d+.14,black)
  block(x,1.04,z,w+.04,.03,d+.04,gold)
  for(let u=x-w/2;u<x+w/2;u+=.14)block(u,.5,z,.04,1,d+.02,0x583524)
 }
 counter(14,7.42,8,5.2);counter(1.05,7.7,.98,5.1)
 for(let z of [6.9,7.45,8]){
  block(14,1.7,z,5,.06,.23,black)
  block(14,1.65,z,5,.035,.23,blue)
  for(let i=0;i<27;i++){
   const x=11.7+i*.176
   block(x,1.87,z,.09,.28,.09,[0x336455,0xac5825,0x586884][i%3])
   block(x,2.06,z,.04,.11,.04,brass)
  }
 }
 for(let z of [3.95,10.9])for(let x=12.7;x<17;x+=1.2){
  shade(x,z,1.45,1.45)
  block(x,.39,z,.08,.78,.08,brass,true);block(x,.8,z,.52,.11,.52,seat,true)
  block(x,1,z+Math.sign(z-7)*.23,.52,.4,.07,seat)
 }
 counter(4.5,7.45,1.1,3.6)
 sign('З А Р Я',5.14,.63,7.45,half,2.5)
 for(let y of [.17,1])block(5.12,y,7.45,.04,.035,3.35,gold)
 for(let z of [6.4,8.5]){
  block(4.5,1.24,z,.77,.09,.82,black)
  mesh(scene,new T.CylinderGeometry(.3,.3,.04,32),blue,4.5,1.31,z)
  block(4.5,2.46,z,.65,.82,.59,black)
 }
 // Banquettes face the aisle. VIP rooms have a fixed pane and sliding leaf.
 function booth(n,x,z,dir,w){
  const side=dir===0,angle=side?-half:dir===1?0:Math.PI
  function part(u,y,v,a,b,d,m,solid=false){
   if(side)block(x-v,y,z+u,d,b,a,m,solid)
   else block(x+u,y,z+dir*v,a,b,d,m,solid)
  }
  part(0,.29,.41,w,.52,.78,seat,true)
  for(let i=0;i<12;i++)part((i-5.5)*w/12,.83,.16,w/12-.014,.66,.28,seat)
  for(let s of [-1,1]){
   part(s*(w/2-.23),.33,1.14,.46,.65,1.18,seat,true)
   part(s*(w/2-.06),.78,1.14,.12,.43,1.18,seat)
  }
  const X=side?x-1.36:x,Z=side?z:z+dir*1.36,r=Math.min(.57,w*.21)
  shade(X,Z,2.4,2.4)
  mesh(scene,new T.CylinderGeometry(r,r,.085,36),0x926947,X,.74,Z)
  block(X,.37,Z,.12,.74,.12,brass);solids.push([X,Z,r+.18,r+.18])
  part(0,2.42,.19,w*.78,.045,.08,n%2?pink:blue)
  sign((n>=5&&n<=7?'VIP  ':'')+n,side?x-.2:x,1.85,side?z:z+dir*.2,angle,1.15)
 }
 ;[6.1,9.3,12.55,15.85].forEach((x,i)=>booth(i+1,x,.12,1,3))
 ;[20.55,16.55,12.85,8.72].forEach((x,i)=>booth(i+7,x,15.48,-1,[4.1,3.5,3.4,4.5][i]))
 booth(11,3.23,13.58,-1,2.06);booth(12,1.12,13.58,-1,2)
 const glass=new T.MeshPhysicalMaterial({color:0x070810,transparent:true,opacity:.83,roughness:.14,side:T.DoubleSide})
 for(const [n,z] of [[5,3.7],[6,8.15]]){
  booth(n,23.89,z,0,2.78)
  for(let s of [-1,1])wall(22.36,z+s*1.53,3.18,.12)
  wall(20.8,z-.75,.08,1.5,glass)
  const leaf=group(scene,20.8,0,z+.75)
  function panelPart(y,u,h,d,m){mesh(leaf,new T.BoxGeometry(.09,h,d),m,0,y,u)}
  panelPart(1.56,0,3.12,1.5,glass)
  for(let u of [-.72,.72])panelPart(1.56,u,3.12,.05,brass)
  panelPart(1.21,.53,.49,.08,gold)
  block(20.8,2.68,z,.16,.46,3,black)
  sign('VIP  '+n,20.71,2.68,z,-half,1.28)
  gates.push({z,leaf,open:false,t:0})
 }
 const tape=group(scene,22.53,.84,8.15)
 mesh(tape,new T.BoxGeometry(.28,.11,.42),pink,0,0,0)
 for(let z of [-.1,.1])mesh(tape,new T.CylinderGeometry(.052,.052,.02,16),black,0,.06,z)
 for(const [m,matrices] of batches){
  const batch=new T.InstancedMesh(cube,m.isMaterial?m:new T.MeshStandardMaterial({color:m,roughness:.51}),matrices.length)
  matrices.forEach((v,i)=>batch.setMatrixAt(i,v));scene.add(batch)
 }
 const ambient=new T.HemisphereLight(0xc9bbff,0x945755,.52)
 scene.add(ambient)
 function lightAt(x,z,color,power,range){
  const l=new T.PointLight(color,power,range,1.6)
  l.position.set(x,2.37,z);scene.add(l);return l
 }
 const neon=lightAt(6,7.4,0xff176c,11,8)
 lightAt(15,4,0x267dff,15,9);lightAt(18,11,0xa346ff,10,9)
 lightAt(5.3,14,0xff9842,5,6);lightAt(22,6,0xffab68,6,7)
 const lamps=[[7,5],[14,12],[18,4],[3,10]].map(([x,z])=>lightAt(x,z,0xffbd78,0,11))
 let on=false,level=0,held=false,action=null,played=false
 function free(x,z){
  return !solids.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)
   && !gates.some(g=>Math.abs(x-20.8)<.29&&Math.abs(z-g.leaf.position.z)<.99)
 }
 function tick(dt){
  const [x,,z]=eye
  level+=(+on-level)*dt*5
  ambient.intensity=.52+level*.87
  ambient.color.setHex(0xc9bbff).lerp(new T.Color(0xffe6c6),level)
  for(let l of lamps)l.intensity=level*11
  bulb.color.setRGB(.13+level,.06+level*.76,.03+level*.44)
  neon.intensity=10+2*sin(elapsed*3)-level*6
  scene.fog.density=.059-level*.03
  action=null
  for(const g of gates){
   if(Math.abs(x-20.8)<.32&&z>g.z&&z<g.z+1.55)g.open=true
   g.t=Math.min(1,Math.max(0,g.t+(g.open?2:-2)*dt))
   g.leaf.position.z=g.z+.75-1.47*g.t
   if(Math.abs(x-20.8)<1.45&&Math.abs(z-g.z-.55)<1.05)action=g
  }
  if(!held&&x>21.13&&Math.hypot(x-22.53,z-8.15)<1.55)action='take'
  if(held&&Math.hypot(x-4.5,z-7.45)<2.05)action='play'
  $('prompt').textContent=!action?'': 'E — '+(action==='take'?'взять кассету':action==='play'?'включить запись':action.open?'закрыть дверь':'открыть дверь')
  $('help').textContent='L — '+(on?'выключить':'включить')+' свет　·　'+(held?'Включи запись за стойкой «Заря»':'Найди кассету в VIP 6')
 }
 function key(k){
  if(k==='KeyL'){on=!on;fx(1300,.12,.1);return true}
  if(k!=='KeyE')return k==='Tab'||k==='KeyT'
  if(action==='take'){held=true;tape.visible=false;fx(950,.19,.12);note('На кассете написано «Пять минут назад»')}
  else if(action==='play'){
   played=true;mix.wall.frequency.setTargetAtTime(9600,ctx.currentTime,.25);mix.music.gain.setTargetAtTime(.42,ctx.currentTime,.35);fx(600,.23,.15)
   overlay('end','<small>ЗАРЯ　 /　 МИССИЯ ВЫПОЛНЕНА</small><h1>Пять минут назад</h1><p>Запись запущена · Сначала</p>')
   document.exitPointerLock()
  }else if(action){action.open=!action.open;fx(320,.44,.11)}
  action=null
  return true
 }
 function draw(w,h,look){
  cam.aspect=w/h;cam.updateProjectionMatrix();cam.position.fromArray(eye)
  cam.lookAt(...eye.map((n,i)=>n+look[i]));renderer.clear();renderer.render(scene,cam)
 }
 return {free,tick,key,draw,get playing(){return played}}
}
