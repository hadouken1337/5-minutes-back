// North is the balcony. Dimensions in metres, origin at the north-west corner.
function enterBedroom(wakeTime){
 if(!wakeTime)diary47.start()
 hq=true;ending=washing=-1;watchStart=null;elapsed=until=focus=0;keys.clear()
 eye.splice(0,3,1.14,1.58,1.14);yaw=2.13;pitch=-.22
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(69,1,.025,16)
 scene.add(camera)
 const dark=0x1b1b20,wood=0x793f26,white=0xe8dfce,metal=0x909096
 const box=(...args)=>cube(scene,...args),bar=(...args)=>rod(scene,...args)
 const blocks=[]
 function block(x,z,w,d){blocks.push([x,z,w/2+.21,d/2+.21])}
 function free(x,z){
  return !locked()&&x>.22&&x<4.18&&z>.22&&z<4.68&&!blocks.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)
 }
 function surface(base,pattern,u,v){
  const g=canvas2(256,256)
  g.fillStyle=base;g.fillRect(0,0,256,256)
  pattern(g)
  for(let i=0;i<6500;i++){
   g.fillStyle=i%2?'#ffffff14':'#14091512'
   g.fillRect(Math.random()*256,Math.random()*256,1,2)
  }
  const map=new T.CanvasTexture(g.canvas)
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(u,v);map.colorSpace=T.SRGBColorSpace
  return new T.MeshStandardMaterial({map,roughness:.92})
 }
 const paper=surface('#efe2c7',g=>{
  g.fillStyle='#b5957038'
  for(let x of [16,144]){
   g.fillRect(x,0,3,256);g.fillRect(x+8,0,1,256)
   for(let y of [64,192])for(let i=0;i<4;i++){
    g.beginPath();g.ellipse(x+68+11*cos(i*1.57),y+11*sin(i*1.57),11,4,i*1.57,0,7);g.fill()
   }
  }
 },8,5)
 const parquet=surface('#a2643b',g=>{
  for(let i=0;i<8;i++){
   g.fillStyle='#382114';g.fillRect(i*32,0,1,256);g.fillRect(i*32,i*97%256,32,1)
   for(let j=0;j<90;j++){g.fillStyle='#32160619';g.fillRect(i*32+Math.random()*32,Math.random()*256,1,62)}
  }
 },4,4)
 box(2.2,-.05,2.45,4.4,.1,4.9,parquet);box(2.2,2.75,2.45,4.4,.1,4.9,white)
 for(const x of [-.05,4.45]){
  box(x,1.35,2.45,.1,2.7,4.9,paper);box(x,.05,2.45,.14,.1,4.9,wood)
 }
 for(const z of [-.05,4.95]){
  box(2.2,1.35,z,4.4,2.7,.1,paper);box(2.2,.05,z,4.4,.1,.14,wood)
 }
 // Balcony door, adjacent double window and radiator.
 for(const [x,y,w,h] of [[1.53,1.15,.82,2.3],[2.67,1.56,1.46,1.48]]){
  box(x,y,.053,w,h,.1,white)
  box(x,1.59,.11,w-.12,1.29,.018,0x0b111c)
  box(x,1.59,.13,.04,1.31,.04,white)
 }
 box(1.53,.47,.12,.66,.72,.035,0xcac9be);box(1.85,1.13,.16,.03,.15,.06,metal)
 box(2.68,.82,.16,1.5,.045,.32,white)
 for(let i=0;i<13;i++)box(2.12+i*.09,.43,.12,.073,.53,.18,white)
 for(const side of [-1,1]){
  const x=2.2+side*.47
  box(x,1.08,4.85,.94,2.16,.09,wood)
  for(let i of [-1,1])for(let j of [0,1]){
   box(x+i*.19,1.11+j*.61,4.79,.325,.56,.035,0x495051)
   box(x+i*.19,.43,4.79,.325,.55,.035,0x592c1a)
  }
  box(x-side*.398,1,4.73,.12,.035,.09,0xb39763)
  box(x+side*.48,1.1,4.8,.07,2.2,.15,wood)
 }
 box(2.2,2.17,4.8,2.02,.08,.15,wood)
 // Wall unit, recessed television and drawers.
 block(.36,2.57,.72,3.14)
 box(.05,1.13,2.57,.1,2.26,3.14,wood)
 for(const z of [1.42,3.72]){
  box(.36,1.13,z,.68,2.26,.84,wood)
  for(const s of [-1,1]){
   box(.71,1.13,z+s*.21,.04,2.2,.4,0x995733)
   box(.75,1,z+s*.06,.035,.24,.02,metal)
  }
 }
 for(const y of [.31,2.01])box(.36,y,2.57,.7,.56,1.47,wood)
 for(let i=0;i<3;i++){
  box(.72,.13+i*.18,2.57,.035,.164,1.42,0x995733)
  box(.75,.13+i*.18,2.57,.04,.025,.26,metal)
 }
 box(.41,.69,2.57,.34,.18,.13,dark);box(.45,1.09,2.57,.12,.71,1.24,dark)
 box(.516,1.09,2.57,.014,.65,1.18,new T.MeshStandardMaterial({color:0x10131a,roughness:.22}))
 // Stored ironing board and vacuum cleaner.
 block(.26,.55,.52,.76)
 egg(scene,.14,.72,.41,.068,.72,.2,0x86a9ae)
 for(const s of [-1,1])bar([.22,.14,.41+s*.14],[.22,1.24,.41-s*.14],.016,metal)
 egg(scene,.31,.22,.74,.19,.23,.16,0x8e2221)
 bar([.39,.25,.72],[.27,1.27,.81],.024,metal)
 box(.27,1.27,.81,.11,.08,.32,dark)
 // Guitar and amplifier by the door.
 block(.36,4.54,.72,.6)
 box(.25,.25,4.55,.4,.5,.61,dark);box(.46,.22,4.55,.025,.37,.56,0x504941)
 for(let i=0;i<5;i++)egg(scene,.47,.445,4.37+i*.07,.016,.016,.016,metal)
 const guitar=group(scene,.61,.03,4.58);guitar.rotation.z=.17;guitar.rotation.x=-.19
 for(const s of [-1,1]){
  egg(guitar,0,.17,s*.072,.055,.16,.12,0x811716)
  egg(guitar,0,.33,s*.091,.052,.11,.071,0x811716)
 }
 cube(guitar,0,.65,0,.05,.73,.067,0x44291d);cube(guitar,0,1.04,0,.06,.17,.1,wood)
 for(let i=0;i<15;i++)cube(guitar,.029,.42+i*.037,0,.004,.004,.067,metal)
 for(let i=0;i<6;i++)rod(guitar,[.058,.16,i*.009-.023],[.033,1.09,i*.009-.023],.0016,white)
 // Desk, powered-down PC and chair.
 block(4.04,.92,.72,1.84);block(3.3,1.03,.62,.65)
 box(4.04,.76,.92,.72,.052,1.84,0xad6e42)
 for(const z of [.08,1.77])box(4.05,.37,z,.65,.74,.05,wood)
 box(4.03,.32,.32,.53,.62,.27,dark)
 for(const y of [.22,.44])bar([3.754,y,.32],[3.77,y,.32],.093,0x39383a)
 box(4.16,.82,.85,.23,.05,.34,dark);box(4.22,1,.85,.06,.39,.08,dark)
 box(4.2,1.18,.85,.06,.43,.74,dark);box(4.165,1.18,.85,.015,.39,.7,0x090b0f)
 box(3.87,.804,.84,.18,.027,.49,dark)
 for(let i=0;i<5;i++)for(let j=0;j<14;j++)box(3.8+i*.034,.823,.63+j*.032,.028,.012,.027,0x444349)
 egg(scene,3.86,.814,1.27,.064,.03,.036,dark)
 bar([3.3,.09,1.03],[3.3,.48,1.03],.043,metal)
 for(let i=0;i<5;i++){
  const x=3.3+.29*cos(i*1.257),z=1.03+.29*sin(i*1.257)
  bar([3.3,.13,1.03],[x,.07,z],.024,dark);egg(scene,x,.043,z,.044,.044,.04,dark)
 }
 egg(scene,3.3,.49,1.03,.31,.08,.3,dark);egg(scene,3.03,.85,1.03,.082,.39,.28,dark)
 for(const z of [.77,1.29]){
  box(3.3,.6,z,.05,.26,.04,metal);box(3.3,.74,z,.38,.04,.07,dark)
 }
 // Single shaded desk lamp.
 bar([4.17,.79,1.59],[4.17,.83,1.59],.13,0x343632)
 bar([4.17,.83,1.59],[4.24,1.33,1.59],.018,metal)
 const lampArm=bar([4.24,1.33,1.59],[3.91,1.46,1.59],.02,metal)
 const shade=mesh(scene,new T.CylinderGeometry(.065,.158,.17,36,1,true),new T.MeshStandardMaterial({color:0x426256,side:T.DoubleSide}),3.91,1.38,1.59)
 shade.rotation.z=-.42
 egg(scene,3.87,1.31,1.59,.06,.072,.06,new T.MeshBasicMaterial({color:0xfff0b5}))
 const lamp=new T.PointLight(0xffc583,2.3,5.9,2)
 lamp.position.set(3.84,1.262,1.59);scene.add(lamp)
 lamp.castShadow=true;lamp.shadow.mapSize.set(512,512);lamp.shadow.camera.near=.04
 lamp.shadow.normalBias=.012;lamp.shadow.autoUpdate=false;lamp.shadow.needsUpdate=true
 if(renderer.shadowMap)renderer.shadowMap.enabled=true
 // Unfolded sofa. The duvet dips at its edges and bunches toward the foot.
 block(3.22,3.25,2.3,1.8)
 box(3.22,.19,3.25,2.3,.36,1.8,0x403231);box(4.31,.52,3.25,.14,.97,1.8,0x514342)
 for(const z of [2.81,3.69]){
  box(3.17,.43,z,2.2,.17,.87,0xccc6af)
  egg(scene,3.91,.575,z,.31,.117,.393,0xeee6d4).rotation.y=z<3?-.12:.12
 }
 const linen=surface('#6c8090',g=>{
  for(const x of [14,27,128,141]){
   g.fillStyle='#e7e2d652';g.fillRect(x,0,5,256);g.fillRect(0,x,256,5)
  }
 },3,4)
 const quilt=new T.PlaneGeometry(1.72,2.06,56,66),pos=quilt.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getY(i)
  pos.setZ(i,.023*sin(10*x+3*z)+.008*cos(18*z+7*x)+.005*sin(35*x-5*z)
    -2.8*Math.max(0,Math.abs(z)-.91)-2.5*Math.max(0,-x-.74))
 }
 if(wakeTime==='04:20'){
  // Paint onto the duvet UVs so the stain follows every fold.
  const g=canvas2(768,1024)
  for(let i=0;i<3;i++)for(let j=0;j<4;j++)g.drawImage(linen.map.image,256*i,256*j)
  for(let k=0;k<110;k++){
   const r=8+32*Math.abs(cos(k*1.3))
   g.fillStyle=k%3?'#48220cc2':'#75431d9c'
   g.beginPath();g.ellipse(451+62*sin(k*2.7),477+49*cos(k*2),r,.72*r,k,0,Math.PI*2);g.fill()
  }
  for(let j=0;j<120;j++){
   g.fillStyle='#522b178a';g.fillRect(451+118*sin(j*13),477+89*cos(j*1.91),j%6+1,3)
  }
  linen.map.dispose();linen.map=new T.CanvasTexture(g.canvas);linen.map.colorSpace=T.SRGBColorSpace
 }
 quilt.computeVertexNormals();linen.side=T.DoubleSide
 mesh(scene,quilt,linen,2.78,.626,3.25).rotation.x=-Math.PI/2
 // Approximate the faint warm bounce of the lamp in the deepest shadows.
 scene.traverse(o=>{
  if(!o.isMesh||o.material.isMeshBasicMaterial)return
  o.castShadow=o!==shade&&o!==lampArm;o.receiveShadow=true
  o.material.emissive.setHex(0xffc583).multiplyScalar(o.material.map ? .003 : .001+.006*o.material.color.r)
 })
 // Phone and hand in camera space. The display stays readable while lying down.
 const hand=group(camera,0,0,0),skin=new T.MeshStandardMaterial({color:0x9c6952,emissive:0x160f11})
 hand.name='bedtime-phone';hand.visible=false
 cube(hand,0,0,0,.084,.165,.012,0x15151b)
 const lock=canvas2(400,800)
 lock.fillStyle='#182038';lock.fillRect(0,0,400,800)
 for(let i=0;i<6;i++){
  lock.fillStyle=['#273350','#334768','#386179','#29727b','#2d505f','#193545'][i]
  lock.beginPath();lock.arc(90+i*47,775+i*34,371,0,7);lock.fill()
 }
 lock.textAlign='center';lock.fillStyle='#fff'
 lock.font='108px Arial';lock.fillText(wakeTime||'02:28',200,226)
 lock.font='24px Arial';lock.fillText('Заблокировано',200,285)
 lock.fillRect(140,762,120,7);lock.fillRect(32,34,41,9);lock.strokeRect(328,29,44,19);lock.fillRect(332,33,28,11)
 sheet(hand,0,0,.0065,.078,.156,lock.canvas)
 egg(hand,.025,-.03,-.034,.051,.071,.026,skin)
 rod(hand,[.043,-.063,-.036],[.155,-.27,.065],.029,skin,.05)
 for(let i=0;i<4;i++)egg(hand,-.042,.029-i*.023,.001,.012,.01,.013,skin)
 egg(hand,.044,-.026,.009,.013,.039,.014,skin).rotation.z=.34
 const line='Надо поспать, а то вставать рано на работу ёбаную.'
 let sleep=-1,start,spoken=false
 const locked=()=>sleep>=0
 const near=()=>Math.hypot(Math.max(0,2.07-eye[0]),Math.max(0,2.35-eye[2],eye[2]-4.15))<.84
 const fade=$('fade')
 function use(){
  if(locked()||!near())return
  sleep=0;keys.clear();start={eye:eye.slice(),yaw,pitch}
  $('dot').hidden=true;fade.style.transition='none'
 }
 function tick(dt){
  // Wait for the first decoded buffer. AudioContext handles pause and resume.
  if(!spoken&&clips.bedtime47){
   speak('bedtime47')
   spoken=true
  }
  $('msg').textContent=elapsed<5||!spoken||ctx.currentTime<voiceUntil?'Константин — '+line:''
  $('help').textContent=locked()||near()?'':'Подойди к дивану, чтобы лечь спать'
  $('prompt').textContent=!locked()&&near()?'E — лечь спать':''
  if(!locked())return
  sleep+=dt
  const ease=(a,b)=>{
   const t=Math.max(0,Math.min(1,(sleep-a)/(b-a)))
   return t*t*(3-2*t)
  }
  const sit=ease(0,1.15),lie=ease(.85,2.28),raise=ease(2.22,2.96)-ease(5.35,6.1)
  const seat=[2.6,1.21,3.2],pillow=[3.88,.8,3.16]
  for(let i=0;i<3;i++)eye[i]=start.eye[i]+(seat[i]-start.eye[i])*sit+(pillow[i]-seat[i])*lie
  const turn=-Math.PI/2-start.yaw
  yaw=start.yaw+Math.atan2(sin(turn),cos(turn))*ease(.35,2.22)
  pitch=start.pitch+(-.46-start.pitch)*sit+.98*lie+.22*ease(5.56,6.55)
  hand.visible=raise>0
  hand.position.set(.13-.125*raise,-.34+.342*raise+.002*sin(sleep*3),-.29+.055*raise)
  hand.rotation.set(-.37+.31*raise,-.12,.13+.02*sin(sleep*2))
  fade.style.opacity=ease(5.6,6.68)
  if(sleep>=7.25){
   $('dot').hidden=false;$('msg').textContent=$('help').textContent=''
   scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})
   lamp.shadow.dispose()
   enterExplore(true,false,false,true)
   fade.style.background='#fff';fade.style.opacity=1
   const flat=exploration,update=flat.tick
   flat.tick=dt=>{
    update(dt)
    fade.style.opacity=Math.max(0,1-elapsed/.72)
    if(elapsed>=.72){fade.style.background='';fade.style.transition='';flat.tick=update}
   }
  }
 }
 if(wakeTime)return {scene,camera,hand,lamp,free}
 const look=shotLook47()
 exploration={
  lookAround:look.move,
  nextStage(){enterExplore(true,false,false,true)},
  title:'Комната Константина',ownAmbience:true,free,locked,tick(dt){look.tick(dt,locked());tick(dt)},
  key(k){if(k==='KeyE')use();return ['KeyE','KeyM','Tab','KeyT'].includes(k)},
  draw(w,h){
   camera.aspect=w/h;camera.updateProjectionMatrix();camera.position.fromArray(eye)
   camera.rotation.set(pitch,-yaw,locked()?.12*sin(Math.min(1,sleep/2.3)*Math.PI):0,'YXZ')
   if(locked())look.apply(camera)
   renderer.clear();renderer.render(scene,camera)
  }
 }
}
