// Run each large embedded build in its own heap. Forward assertion failures.
if(process.argv[2]!=='--case'){
 const cases=process.argv.includes('--basement')?['homeHQ','homePipes']:['dacha','bedroom','shtab','homeHQ','homePipes']
 for(const id of cases) require('node:child_process').execFileSync(process.execPath,[__filename,'--case',id],{stdio:'inherit'})
 process.exit(0)
}
process.chdir(require('path').join(__dirname,'../dist'))
const param=()=>({value:0,setTargetAtTime(v){this.value=v},cancelScheduledValues:noop,exponentialRampToValueAtTime:noop,linearRampToValueAtTime(v,t){this.ramp=[v,t]},setValueAtTime:noop})
const starts=[],sources47=[]
const node=()=>({connect(dest){this.dest=dest},start(when,offset){this.offset=offset;if(this.buffer){starts.push(this.buffer);sources47.push(this)}},stop(t){this.stopAt=t},gain:param(),frequency:param(),Q:param(),delayTime:param(),pan:param()})
const AudioContext=class{currentTime=1;sampleRate=48000;createGain=node;createStereoPanner=node;createBiquadFilter=node;createDelay=node;createConvolver=node;createBufferSource=node;createOscillator=node;createBuffer(){return {getChannelData:()=>new Float32Array(82000)}}decodeAudioData(b){assert(b.byteLength>3500);return {then(fn){fn({duration:1,sampleRate:48000,getChannelData:()=>new Float32Array(48000).fill(.1)});return {catch:noop}}}}}
const fs=require('fs'),assert=require('assert'),noop=()=>{},els={},window=global,document={getElementById:id=>els[id]??={style:{},getContext:()=>new Proxy({},{get:(o,k)=>String(k).endsWith("Gradient")?()=>({addColorStop:noop}):()=>true})},exitPointerLock:noop},Image=class{},requestAnimationFrame=noop,innerWidth=800,innerHeight=480,setTimeout=noop
const THREE={...require('../vendor/three.min.js'),WebGLRenderer:class{render(scene){this.scene=scene} clearDepth(){} setSize(){} clear(){} capabilities={getMaxAnisotropy:()=>1}}}
const Path2D=class{};document.createElement=()=>({getContext:()=>new Proxy({},{get:(o,k)=>k==="canvas"?{}:k==="createImageData"?(w,h)=>({data:new Uint8ClampedArray(w*h*4)}):String(k).endsWith("Gradient")?()=>({addColorStop:noop}):noop}),style:{},animate:()=>({})});document.body={append:noop,animate:noop};THREE.TextureLoader.prototype.load=()=>new THREE.Texture();AudioContext.prototype.suspend=noop
const location={hash:'',pathname:'/game/index.html',search:'',replace(url){this.next=url},reload(){this.reloaded=true}}
document.createElementOriginal=document.createElement
document.createElement=tag=>tag==='figure'?{style:{},remove:noop}:document.createElementOriginal(tag)
const source=fs.readFileSync("dev.html","utf8").split("<script>")[1].split("</script>")[0]
for(const id of [process.argv[3]])eval(source+`
c.requestPointerLock=noop
panel.onclick({target:{id}})
assert.equal(mode,'play')
if(id==='dacha'){
 const tick=()=>frame(last+50)
 function walk(x,z){
  keys.add('KeyW')
  for(let i=0;i<240&&Math.hypot(x-eye[0],z-eye[2])>.086;i++){
   yaw=Math.atan2(x-eye[0],eye[2]-z);tick()
  }
  keys.clear();tick()
  assert(Math.hypot(x-eye[0],z-eye[2])<.1,'blocked '+eye+' toward '+x+','+z)
 }
 function use(){
  assert(els.prompt.textContent,eye.toString())
  window.onkeydown({code:'KeyE'})
  for(let i=0;i<10;i++)tick()
 }
 assert.equal(exploration.title,'Дача')
 for(const name of ['flower-lantern','house-entry','bath-entry']){
  const lamp=exploration.scene.getObjectByName(name)
  assert(lamp.isPointLight&&lamp.intensity>0&&lamp.position.y>1.9)
 }
 // Both Shift keys double speed, including diagonals. Release restores walking.
 function stride(){
  const [x,,z]=eye
  for(let i=0;i<4;i++)tick()
  return Math.hypot(eye[0]-x,eye[2]-z)
 }
 window.onkeydown({code:'KeyW'})
 const normal=stride()
 assert(normal>0)
 for(const code of ['ShiftLeft','ShiftRight']){
  window.onkeydown({code})
  assert(Math.abs(stride()-2*normal)<1e-6)
  window.onkeyup({code})
  assert(Math.abs(stride()-normal)<1e-6)
  window.onkeydown({code:'KeyD'})
 }
 keys.clear()
 // The gap is only wide enough to pass in single file.
 walk(-3,15.62);walk(14.2,15.62);walk(6.7,15.62)
 assert(!exploration.free(10,15.43)&&!exploration.free(10,15.81))
 const inside=(x,z)=>walk(x,z+2.15)
 inside(6.7,12.05);inside(9.25,12.05);use()
 for(const z of [9.46,6]){
  inside(9.25,z);inside(8.35,z)
  assert(!exploration.free(7.5,z+2.15))
  use();inside(6.67,z);use()
  assert(!exploration.free(7.5,z+2.15))
  use();inside(8.35,z);use();inside(9.25,z)
 }
 for(const item of ['dacha-bathtub','dacha-boiler','dacha-pantry','dacha-coat-rack'])assert(exploration.scene.getObjectByName(item))
 inside(9.25,7.32);inside(11.92,7.32);inside(11.92,5.32);inside(11.92,9.85)
 inside(11.92,7.32);inside(9.25,7.32)
 assert(!exploration.free(13.07,7.42+2.15)&&!exploration.free(6.17,6.707+2.15))
 assert(!exploration.free(6.42,4.65+2.15))
 // The wider living-room sofa blocks both armrests but leaves both aisles open.
 assert(exploration.scene.getObjectByName('dacha-living-sofa'))
 for(const x of [5.5,7.84])assert(!exploration.free(x,3.48+2.15))
 inside(9.25,2.4);inside(8.35,2.4);inside(8.35,3.48);inside(8.35,2.4)
 inside(5.06,2.4);inside(5.06,3.48);inside(5.06,2.4);inside(9.25,2.4)
 assert(exploration.scene.getObjectByName('dacha-kitchen-table'))
 assert(!exploration.free(1.47,1.41+2.15))
 inside(3.2,2.4);inside(3.2,2.95);inside(1.47,2.95);inside(3.2,2.95);inside(3.2,2.4);inside(9.25,2.4)
 // Both mouths face west, so ascent starts eastbound and ends westbound.
 function straight(x,dir,steps){
  yaw=dir*Math.PI/2
  const z=eye[2]
  keys.add('KeyW')
  for(let i=0;i<80&&dir*(x-eye[0])>.05;i++){
   tick()
   const facing=exploration.camera.getWorldDirection(new THREE.Vector3())
   assert(facing.x*dir>.99&&Math.abs(eye[2]-z)<.001)
  }
  keys.clear();tick()
  assert(Math.abs(eye[0]-x)<.09&&Math.abs(eye[1]-1.58-2.9*steps/16)<.06)
 }
 function winders(up){
  for(let i=1;i<=16;i++){
   const a=Math.PI*(up?i:16-i)/16
   inside(12.05+.9*Math.sin(a),2.04+.9*Math.cos(a))
   assert(Math.abs(eye[1]-1.58-2.9*(3+8*a/Math.PI)/16)<.09)
  }
 }
 inside(9.25,2.94)
 straight(12.05,1,3);winders(true);straight(7.86,-1,16)
 inside(8.9,1.14)
 for(const z of [4.32,6.08]){
  inside(8.9,z);inside(6.65,z)
  assert(!exploration.free(5.83,z+2.15))
  use();inside(4.3,z);inside(6.65,z);use();inside(8.9,z)
 }
 inside(8.9,10.32);use();inside(8.9,12.38)
 assert(eye[1]>4.4&&!exploration.free(8.9,15.01))
 inside(12,12.38);inside(6.2,12.38);inside(8.9,12.38)
 inside(8.9,10.36);inside(8.9,1.14);inside(7.93,1.14)
 straight(12.05,1,11);winders(false);straight(9.25,-1,0)
 inside(9.25,12.05);inside(-4,12.05)
 walk(-4,-3.1);walk(-12.83,-3.1);walk(-12.83,-9.41)
 use();walk(-12.61,-10.71);walk(-12.83,-3.1)
 walk(-10.31,-3.1);walk(-10.31,-5.27)
 use();walk(-10.31,-7.45);use()
 assert(els.prompt.textContent.includes('заслонку'))
 walk(-10,-9);walk(-10,-11.35);walk(-9.64,-11.35)
 assert(!exploration.free(-10.86,-10.42)&&!exploration.free(-10,-12.15))
 assert(!exploration.free(-8.85,-8.54)&&!exploration.free(-8.85,-11.35))
 use();walk(-7.98,-11.35);walk(-7.98,-6.72)
 assert(!exploration.free(-7.05,-10)&&!exploration.free(-6.3,-7))
 walk(-7.98,-11.35);walk(-9.8,-11.35)
}else if(id==='bedroom'){
 const step=n=>{while(n--)frame(last+50)}
 const press=()=>window.onkeydown({code:'KeyE'})
 const introClip=clips.bedtime47
 delete clips.bedtime47
 step(1);assert(els.msg.textContent.includes('работу ёбаную'))
 assert(!starts.includes(introClip))
 clips.bedtime47=introClip
 step(1);assert.equal(mix.line.buffer,introClip)
 step(35);assert.equal(starts.filter(b=>b===introClip).length,1)
 assert(!starts.includes(clips.tea47))
 assert(!exploration.free(3,3)&&!exploration.free(3.3,1.03))
 press();assert(!exploration.locked())
 keys.add('KeyW');step(15);keys.clear()
 assert(els.prompt.textContent.includes('лечь'))
 press();step(66)
 assert(exploration.locked()&&eye[1]<.9&&renderer.scene.getObjectByName('bedtime-phone').visible)
 press();step(72);assert.equal(els.fade.style.opacity,1)
 step(9);assert.equal(exploration.title,'47 квартира');assert.equal(els.fade.style.background,'#fff')
 step(16);assert.equal(els.fade.style.opacity,0);assert(!els.help.textContent.includes('выключить свет'))
 const monitor47=renderer.scene.getObjectByName('computer-noise').material
 const video47=monitor47.map
 const playlist=()=>sources47.filter(s=>s.buffer===clips.family47||s.buffer===clips.firstDate47)
 assert.deepEqual(playlist().map(s=>s.buffer),[clips.family47])
 const first=playlist()[0]
 assert(!first.loop&&first.dest.dest===mix.main)
 first.onended()
 assert.strictEqual(playlist()[1].buffer,clips.firstDate47)
 playlist()[1].onended()
 assert.strictEqual(playlist()[2].buffer,clips.family47)
 playlist()[2].onended()
 const current=playlist()[3]
 assert.strictEqual(current.buffer,clips.firstDate47)
 const volume=current.dest.gain.value
 assert(volume>0)
 step(50);assert(!els.msg.textContent&&els.help.textContent.includes('Подойди к компьютеру'))
 const go=(x,z)=>{assert(exploration.free(x,z));eye[0]=x;eye[2]=z;step(1)}
 const briefs=renderer.scene.getObjectByName('dasha-briefs'),resting=briefs.position.clone()
 go(3.76,4.98);yaw=Math.PI;pitch=-.77;step(1)
 assert(els.prompt.textContent.includes('трусы Даши'))
 const soundCount=starts.length
 c.onmousedown({button:0});step(15)
 assert(exploration.locked()&&briefs.position.distanceTo(resting)>.6)
 assert.equal(starts.slice(soundCount).filter(b=>b===mix.noise).length,14)
 press();step(32)
 assert(!exploration.locked()&&briefs.position.equals(resting))
 press();assert(exploration.locked());step(48)
 assert(!exploration.locked());pitch=-.12;yaw=.24
 const teaClip=clips.tea47
 delete clips.tea47
 go(3.38,3.2);assert(els.msg.textContent.includes('в школу'));assert(!starts.includes(teaClip))
 clips.tea47=teaClip;step(1);assert.equal(mix.line.buffer,teaClip)
 press();assert(!exploration.locked())
 go(1.6,6.12);step(180);go(3.38,3.2);assert(!els.msg.textContent);assert.equal(starts.filter(b=>b===teaClip).length,1)
 go(4.72,8.88);assert(els.prompt.textContent.includes('чайник'))
 press();step(10);press();assert(els.help.textContent.includes('нагревается'))
 step(24);assert(els.prompt.textContent.includes('кипяток'))
 press();step(20);assert.equal(monitor47.map,video47)
 assert.equal(current.dest.gain.value,volume)
 assert.equal(current.stopAt,undefined)
 step(14);assert.notEqual(monitor47.map,video47)
 assert.equal(current.stopAt,undefined);assert.equal(first.dest.gain.value,.21)
 step(8);assert(els.prompt.textContent.includes('взять чай'))
 press();go(3.91,8.35);press();assert.equal(diary47.bits,1)
 go(3.38,3.2);press();step(24)
 assert(exploration.locked()&&!els.novel47.hidden)
 assert.equal(playlist().length,4)
 assert.equal(current.stopAt,ctx.currentTime+.35);assert.equal(current.onended,null)
 const themes=()=>sources47.filter(s=>s.buffer===clips.summer47)
 assert.equal(themes().length,1)
 const advance=()=>c.onmousedown({button:0})
 for(let i=0;i<11;i++){advance();step(90)}
 assert(themes()[0].stopAt)
 assert(starts.includes(clips.scream47)&&playlist().length===4)
 for(let i=0;i<4;i++){advance();step(90)}
 assert(els.novel47.hidden&&!exploration.locked())
 assert.equal(mix.line.buffer,clips.dinner47);assert.equal(starts.filter(b=>b===clips.dinner47).length,1)
 assert(els.msg.textContent.includes('жалко Леночку')&&els.msg.textContent.includes('говяжьих анусов')&&exploration.free(3.38,3.2))
 const portrait=renderer.scene.getObjectByName('corner-photo')
 assert.equal(portrait.material.map.repeat.y,1)
 assert.equal(portrait.material.map.offset.y,0)
 assert(Math.abs(portrait.geometry.parameters.width/portrait.geometry.parameters.height-853/1280)<1e-6)
 const drape=renderer.scene.getObjectByName('interior-drape')
 const photoBox=new THREE.Box3().setFromObject(portrait)
 for(const x of [2.7,4.9]){
  const view=new THREE.Vector3(x,1.58,7.88)
  for(const z of [photoBox.min.z,photoBox.max.z])for(const y of [photoBox.min.y,photoBox.max.y]){
   const ray=new THREE.Vector3(portrait.position.x,y,z).sub(view)
   assert(!new THREE.Raycaster(view,ray.clone().normalize(),0,ray.length()).intersectObject(drape).length)
  }
 }
 assert(!portrait.visible&&!starts.includes(clips.corner47))
 go(2.7,7.88);assert(portrait.visible&&mix.line.buffer===clips.corner47)
 advance();assert(!exploration.locked())
 go(4.5,8);yaw=1.16;pitch=.38;go(5.2,8);assert(exploration.locked())
 const before=eye[0]
 document.pointerLockElement=c
 for(let i=1;i<=38;i++){
  if(exploration.locked())document.onmousemove({movementX:80,movementY:-70})
  step(1)
  assert.equal(yaw,1.16);assert.equal(pitch,.38)
  if(i===10)assert(eye[0]>before&&eye[0]<6.71)
  if(i===22)assert(renderer.scene.getObjectByName('window-back')&&exploration.locked())
 }
 assert(!exploration.locked()&&Math.abs(eye[1]+1.42)<.001)
 document.onmousemove({movementX:80,movementY:-70})
 assert(yaw!==1.16&&pitch!==.38)
 document.pointerLockElement=null
 assert(!exploration.free(6.7,8)&&exploration.free(11,8)&&!exploration.free(16,8))
 assert(els.shade.hidden&&els.dot.hidden&&!els.help.textContent&&!els.msg.textContent)
 assert.equal(starts.filter(b=>b===clips.corner47).length,1)
 function waitFor(test,frames,label){
  for(let i=0;i<frames&&!test();i++)step(1)
  assert(test(),label+' '+exploration.title+' '+exploration.stage+' '+eye)
 }
 function stage(s,n=240){waitFor(()=>exploration.stage===s,n,s)}
 step(175);assert(!exploration.locked())
 const playerView=eye.slice()
 stage('law',32);step(2)
 const actorRoot=renderer.scene.getObjectByName('inspector47').parent
 assert(actorRoot.position.x<6.8)
 stage('warning');assert(starts.includes(clips.law47)&&actorRoot.position.x>6.8)
 assert.equal(els.hud.className,'cinema47')
 const inspector=renderer.scene.getObjectByName('inspector47')
 assert(inspector&&exploration.locked())
 const law=fs.readFileSync('../assets/law47.wav')
 const duration=law.readUInt32LE(40)/law.readUInt32LE(28)
 clips.law47.duration=duration
 for(const [at,line] of warning47){
  ctx.currentTime=1+at+.01;step(1)
  assert.equal(els.msg.textContent,line)
  if(at>4&&at<8)assert(actorRoot.rotation.y>Math.PI)
  assert.deepStrictEqual(eye,playerView)
  assert.equal(exploration.camera.fov,69)
  const sight=inspector.getWorldPosition(new THREE.Vector3()).sub(exploration.camera.position).normalize()
  assert(exploration.camera.getWorldDirection(new THREE.Vector3()).dot(sight)>.99999)
  if(at>23)assert(Math.abs(actorRoot.position.y+3)<=.033)
 }
 const view=exploration.camera.getWorldDirection(new THREE.Vector3())
 exploration.lookAround(2000,2000);step(1)
 const angle=()=>view.angleTo(exploration.camera.getWorldDirection(new THREE.Vector3()))
 assert(angle()>.03&&angle()<.14)
 step(60);assert(angle()<.002)
 ctx.currentTime=2.2+duration;step(1)
 assert.equal(exploration.stage,'lag')
 assert(!els.lag47.hidden&&starts.includes(clips.windowsLag47))
 waitFor(()=>exploration.title==='Машиностроителей',260,'dark')
 assert.equal(els.hud.className,'')
 assert(els.lag47.hidden);stage('start');go(1.63,5.63);yaw=Math.PI;step(1);press();stage('start',0)
 assert(!els.help.textContent)
 const coachHead=exploration.scene.getObjectByName('coach47')
 assert(!coachHead.parent.visible)
 const beforeJump=starts.length
 keys.add('KeyW');step(26);keys.clear()
 assert(els.prompt.textContent.includes('открыть дверь ванной'))
 press();stage('throw')
 assert(coachHead.parent.visible&&starts.slice(beforeJump).includes(clips.scream47))
 assert(exploration.scene.getObjectByName('bathroom-door').position.x<.8)
 stage('dialogue')
 assert(eye[2]<4&&exploration.locked())
 const held=coachHead.parent.position.clone()
 for(const [key,line] of [['panic47','И его пенис надрочен'],['coach47','аду Данте'],['no47','НЕЕЕЕТ']]){
  waitFor(()=>els.msg.textContent.includes(line),210,line)
  assert.strictEqual(mix.line.buffer,clips[key])
  assert(exploration.locked()&&held.equals(coachHead.parent.position))
  assert.equal(els.hud.className,'cinema47')
  if(key==='coach47'){
   step(3)
   const cam=exploration.camera
   const aim=coachHead.getWorldPosition(new THREE.Vector3()).sub(cam.position).normalize()
   assert(cam.getWorldDirection(new THREE.Vector3()).dot(aim)>.99999&&cam.fov<30)
  }
  press()
 }
 stage('chase');assert(!exploration.locked())
 assert.equal(els.hud.className,'');assert.equal(exploration.camera.fov,69)
 const scream=sources47.find(s=>s.buffer===clips.chaseCry47)
 assert(scream&&scream.loop&&!starts.includes(clips.snap47))
 stage('snap');assert.equal(starts.filter(s=>s===clips.snap47).length,1);step(35);assert.equal(els.fade.style.opacity,1)
 stage('wake');press();step(1)
 assert.equal(themes().length,1)
 const phone47=exploration.scene.getObjectByName('bedtime-phone')
 assert(!phone47.visible&&exploration.stage==='wake')
 for(const id of ['neck47','dream47','time47','late47']){
  waitFor(()=>mix.line.buffer===clips[id],160,id)
  assert.equal(phone47.visible,id==='late47')
 }
 waitFor(()=>els.prompt.textContent.includes('ехать'),140,'work')
 press();stage('leave');step(42)
 assert.equal(els.fade.style.opacity,1);assert.strictEqual(mix.line.buffer,clips.keys47)
 waitFor(()=>exploration.title==='На работу',60,'drive')
 step(48);assert(!starts.includes(clips.alarm47))
 assert.equal(exploration.title,'На работу')
 const rock=sources47.find(s=>s.buffer===clips.decadence47)
 assert(rock&&rock.loop&&themes().length===1)
 const traffic=exploration.scene.children.filter(p=>p.name.startsWith('traffic-'))
 const focusCar=exploration.scene.getObjectByName('blue-focus')
 assert.equal(traffic.length,105)
 assert.equal(exploration.scene.children.filter(o=>o.name.startsWith('wheelchair-')).length,9)
 const inspectors=exploration.scene.children.filter(o=>o.name.startsWith('inspector-crossing-'))
 assert.equal(inspectors.length,3)
 const crossZ=inspectors.map(o=>o.position.z)
 const seen=new Set()
 const timer=els.raceClock
 assert(!timer.hidden&&timer.textContent.startsWith('00:37'))
 const firstZ=traffic[0].position.z
 const nitroLevel=()=>Number(els.nitroFill.style.transform.slice(7,-1))
 assert.equal(nitroLevel(),1)
 keys.add('KeyW');keys.add('ShiftLeft');step(24)
 const used=nitroLevel()
 assert(used>0&&used<1&&els.nitroFill.className==='active')
 assert(!els.help.textContent.includes('%'))
 keys.delete('ShiftLeft');step(24);keys.clear()
 assert(nitroLevel()>used&&!els.nitroFill.className)
 assert(focusCar.position.z<0)
 waitFor(()=>timer.className==='urgent',650,'last ten seconds')
 stage('timeout',220)
 assert.equal(timer.textContent,'00:00.0')
 assert(exploration.locked()&&traffic[0].position.z<firstZ)
 stage('start',45)
 assert.equal(timer.textContent,'00:38.0')
 assert.equal(nitroLevel(),1)
 assert(!exploration.locked()&&focusCar.position.z===0&&traffic[0].position.z>firstZ)
 assert(!rock.stopAt)
 assert.deepStrictEqual(inspectors.map(o=>o.position.z),crossZ)
 const retryStart=starts.length
 step(48)
 keys.add('ShiftLeft');keys.add('KeyW');step(8)
 assert(exploration.camera.fov>69)
 keys.add('KeyW')
 waitFor(()=>{
  if(exploration.title==='Операционная')return true
  if(nitroLevel()===0)keys.delete('ShiftLeft')
  if(nitroLevel()>.56)keys.add('ShiftLeft')
  for(const ped of inspectors){
   if(ped.visible&&Math.abs(ped.getObjectByName('inspector47').rotation.y)>1)seen.add(ped)
  }
  const next=traffic.find(p=>p.visible&&p.position.z<focusCar.position.z+4.4)
  keys.delete('KeyA');keys.delete('KeyD')
  if(next){
   const row=next.name.split('-')[1]
   const lane=[0,1,2,3].find(l=>!traffic.some(p=>p.name==='traffic-'+row+'-'+l))
   const delta=lane*3-4.5-focusCar.position.x
   if(Math.abs(delta)>.21)keys.add(delta>0?'KeyD':'KeyA')
  }
  return false
 },840,'hospital');keys.clear()
 assert(timer.hidden)
 assert.equal(seen.size,3)
 assert(rock.stopAt&&focusCar.position.z<=-1350)
 const roadLines=[clips.alarm47,clips.calls47,clips.hurry47]
 assert.deepStrictEqual(starts.slice(retryStart).filter(b=>roadLines.includes(b)),roadLines)
 // Walk the actual corridors with the normal movement/collision code.
 function walkTo(x,z){
  keys.add('KeyW')
  waitFor(()=>{
   yaw=Math.atan2(x-eye[0],eye[2]-z)
   return Math.hypot(x-eye[0],z-eye[2])<.09
  },145,'route to '+x+','+z)
  keys.clear()
 }
 assert(!els.prompt.textContent);press();assert(exploration.stage==='start')
 step(72);assert(starts.includes(clips.apology47)&&starts.includes(clips.briefing47))
 assert.equal(exploration.scene.children.filter(o=>o.name==='theatre-window').length,4)
 let machineAt
 for(const [x,z] of [[-1.3,5.4],[-1.3,5.4],[0,5.26],[-1.3,5.4],[-1.88,5.41],[-1.88,5.41],[-1.88,5.41],[2.43,5.8],[.85,5.1]]){
  walkTo(x,z);assert(els.prompt.textContent&&!els.help.textContent)
  if(els.prompt.textContent.includes('включить аппарат'))machineAt=elapsed
  if(x===-1.88)waitFor(()=>Math.abs((elapsed-machineAt)%1.65-.825)<.04,50,'rhythm')
  press();step(14)
 }
 stage('injecting');stage('alarm');step(1)
 const ecgPos=new THREE.Vector3(-1.39,1.65,4.595)
 const facing=exploration.camera.getWorldDirection(new THREE.Vector3())
 assert(facing.dot(ecgPos.sub(exploration.camera.position).normalize())>.89)
 for(const name of ['briefing','getMask','setMask','machine','rhythm','getShot'])assert(starts.includes(clips[name+'47']))
 stage('exit');step(80)
 for(const name of ['surgeon','panicDoc','blame'])assert(starts.includes(clips[name+'47']))
 walkTo(1.47,4.35);walkTo(1.66,1.58);walkTo(0,.81)
 assert(!exploration.free(0,0));press();step(18);yaw=0;keys.add('KeyW');stage('sentence');keys.clear()
 const court=exploration.scene
 assert(court.getObjectByName('court-judge').position.x>0)
 for(const name of ['court-father','court-mother','spectator-7'])assert(court.getObjectByName(name).getWorldPosition(new THREE.Vector3()).x<0)
 const speeches=['courtTime','courtLife','callClap','applause','trial2','callLaugh','laughter','trial3','trial4','trial5','trial6','trial7','trial8','trial9','verdict','lifeTerm','rest','courtFather','courtMother','courtShout','courtBoo']
 for(const name of speeches){
  waitFor(()=>mix.line.buffer===clips[name+'47'],220,name)
  if(speeches.indexOf(name)<speeches.indexOf('courtShout')){
   assert(exploration.locked()&&els.hud.className==='cinema47')
   if(name==='applause'||name==='laughter')assert(els.msg.textContent.includes('в зале'))
   if(name==='verdict')assert(els.msg.textContent.includes('1488'))
   if(name==='courtFather'){
    step(16)
    const cam=exploration.camera
    const aim=court.getObjectByName('court-father').getWorldPosition(new THREE.Vector3()).sub(cam.position).normalize()
    assert(cam.getWorldDirection(new THREE.Vector3()).dot(aim)>.995)
   }
  }
  else{
   assert(!exploration.locked()&&!els.hud.className)
   yaw=-1.31;step(1);assert.equal(yaw,-1.31)
   if(name==='courtShout')walkTo(0,-1.5)
  }
 }
 stage('release');walkTo(0,-2.08);press();assert.equal(diary47.bits,3)
 assert(!exploration.free(0,-3)&&!exploration.free(-2.51,-4)&&!exploration.free(-1.1,-5))
 walkTo(-3.33,-1.5);walkTo(-3.33,-10.9);stage('cell');step(9)
 assert(els.msg.textContent.includes('пожизненное'))
 assert(court.getObjectByName('cell-darkness').visible)
 assert(!exploration.free(-3.33,-10));assert(starts.includes(clips.cellEntry47))
 walkTo(-2.92,-13);press();step(1)
 assert.equal(exploration.stage,'cell')
 assert(!els.prompt.textContent&&!els.help.textContent.includes('бачок'))
 walkTo(2.19,-13.8);press();step(7)
 assert.equal(exploration.stage,'readingNote')
 assert(exploration.locked()&&!els.cellNote47.hidden)
 press();step(7)
 assert(els.cellNote47.hidden&&!exploration.locked())
 walkTo(-2.92,-13);press();step(1);assert.equal(exploration.stage,'file');press()
 walkTo(0,-13.68);press();stage('saw');step(4)
 const bars47=exploration.scene.children.filter(o=>o.name==='cell-window-bar')
 assert.equal(bars47.length,9)
 const heights47=bars47.map(o=>o.position.y)
 for(let i=0;i<19;i++){advance();step(3)}
 assert.equal(exploration.stage,'saw');assert(!els.help.textContent.includes('10'))
 assert(!starts.includes(clips.cellAmbient47))
 advance();stage('escape')
 step(24)
 const cellMusic=sources47.filter(s=>s.buffer===clips.cellAmbient47)
 assert.equal(cellMusic.length,1);assert.equal(cellMusic[0].stopAt,undefined)
 assert.equal(starts.indexOf(clips.cellAmbient47)+1,starts.indexOf(clips.escape47))
 assert.deepEqual(bars47.map(o=>o.position.y),heights47)
 stage('departure',2200)
 const monologue=starts.slice(starts.indexOf(clips.escape47))
 const finalLines=[clips.cellNextStage47,clips.cellTalk1347,clips.cellTalk1447,clips.cellTalk1247]
 assert(finalLines.every(Boolean))
 assert.deepEqual(monologue.slice(-4),finalLines)
 assert.deepEqual(monologue.filter(b=>[clips.cellYears47,clips.cellFate47,clips.cellTalk1247].includes(b)),[clips.cellYears47,clips.cellFate47,clips.cellTalk1247])
 assert.equal(monologue.at(-1),clips.cellTalk1247)
 step(93)
 assert.equal(cellMusic[0].stopAt,undefined)
 const lastHand=exploration.scene.getObjectByName('cell-hand')
 assert(lastHand.visible&&exploration.locked()&&els.hud.className==='cinema47')
 const sleeve=exploration.scene.getObjectByName('cell-sleeve')
 const knife47=exploration.scene.getObjectByName('cell-knife')
 assert(knife47.visible&&knife47.position.equals(lastHand.position))
 assert(new THREE.Vector3(0,1,0).applyQuaternion(knife47.children[0].quaternion).y<-.99)
 const quiet=starts.length
 step(160);assert(lastHand.visible&&sleeve.visible)
 step(142);assert(!lastHand.visible&&!sleeve.visible&&starts.length===quiet)
 step(72);assert(eye[1]<.2&&exploration.stage==='departure')
 assert.equal(cellMusic[0].stopAt,undefined)
 step(70);assert.equal(els.fade.style.background,'black');assert.equal(els.fade.style.opacity,1)
 assert(!starts.includes(clips.segaSunset47))
 stage('lake')
 const anelMusic=sources47.find(s=>s.buffer===clips.segaSunset47)
 assert.equal(anelMusic.offset,25)
 assert(cellMusic[0].stopAt)
 const silent=starts.length
 step(310);press();step(2)
 assert.equal(exploration.stage,'lake');assert.equal(themes().length,1)
 assert(!starts.slice(silent).some(b=>[clips.walk47,clips.walk147,clips.walk247].includes(b)))
 advance();step(20);advance();step(20);assert.equal(exploration.stage,'lake')
 advance();stage('sunset')
 step(420);assert(exploration.stage==='sunset'&&exploration.locked()&&!els.novel47.hidden)
 assert(!anelMusic.stopAt)
 stage('visions',30);assert(anelMusic.stopAt)
 assert.equal(starts.filter(b=>b===clips.segaSunset47).length,1)
 const visions=exploration.scene
 const firstFace=visions.getObjectByName('inspector47'),secondFace=visions.getObjectByName('coach47')
 assert(firstFace.visible&&!secondFace.visible&&els.novel47.hidden)
 assert(visions.background.isCanvasTexture)
 step(7);const size=firstFace.scale.x
 step(31);assert(!firstFace.visible&&secondFace.visible&&secondFace.scale.x>size)
 step(118);assert(visions.background.isColor&&visions.background.getHex()===0)
 stage('wake')
 const bells=sources47.filter(s=>s.buffer===clips.wakeBell47)
 assert.equal(bells.length,9)
 assert(bells.every((s,i)=>!i||s.dest.gain.value>bells[i-1].dest.gain.value))
 step(1)
 const endingOffset=sources47.find(s=>s.buffer===clips.credits47).offset
 assert(endingOffset>=0&&endingOffset<.1)
 const endStart=ctx.currentTime-endingOffset
 const finalPhone=exploration.scene.getObjectByName('bedtime-phone')
 const pajamas=exploration.scene.getObjectByName('morning-pajamas')
 assert(starts.includes(clips.credits47)&&starts.includes(clips.whimper47)&&!finalPhone.visible&&!pajamas.visible)
 for(const [second,expected] of [[1.3,'wake'],[2,'wake'],[2.7,'wake'],[6,'rise'],[10,'real'],[13,'real'],[15,'pants'],[19.8,'pants'],[20.1,'pants'],[21.18,'pants'],[21.2,'curtain']]){
  ctx.currentTime=endStart+second;step(1)
  assert.equal(exploration.stage,expected)
  assert(exploration.locked()&&!els.prompt.textContent)
  if(second===1.3||second===6)assert(!finalPhone.visible)
  if(second===2)assert(finalPhone.visible&&finalPhone.position.y<-.1)
  if(second===2.7)assert(finalPhone.visible&&finalPhone.position.y>-.01)
  if(second===10)assert(eye[1]>1.6&&mix.line.buffer===clips.morning147)
  if(expected==='pants')assert(pajamas.visible)
 }
 const titleAt=ctx.currentTime
 const scareCount=()=>starts.filter(b=>b===clips.scream47).length
 const beforeCreditsScare=scareCount()
 ctx.currentTime=titleAt+7.45;press();step(1)
 assert.equal(exploration.stage,'curtain');assert(!els.novel47.hidden)
 ctx.currentTime=titleAt+7.51;step(1)
 assert.equal(exploration.stage,'lastScare')
 assert(els.novel47.hidden&&renderer.scene.getObjectByName('coach47'))
 assert.equal(scareCount(),beforeCreditsScare+1)
 step(13);assert.equal(exploration.stage,'complete')
 assert(location.reloaded&&location.next==='/game/index.html#after47')
 play();enterBedroom()
 const skip47=()=>{window.onkeydown({code:'F8'});step(1)}
 skip47();assert.equal(exploration.title,'47 квартира')
 go(3.91,8.35);press();assert.equal(diary47.bits,1);skip47();step(24);assert(!els.novel47.hidden)
 skip47();assert(els.novel47.hidden)
 for(const title of ['Белая комната','Машиностроителей','Комната Константина','На работу','Операционная','Зал суда','Камера № 47','Бесконечное лето','Комната Константина']){
  if(title==='Камера № 47'){skip47();stage('release');position47(0,-2.08,0,-.14);step(2);press();assert.equal(diary47.bits,3)}
  skip47();assert.equal(exploration.title,title)
 }
 skip47();stage('curtain')
 console.log('Finale and F8 OK')
}else if(id==='shtab'){assert(hq&&!returned)}
else {
 const pipes=id==='homePipes'
 assert(returned&&lamp&&!hq&&item&&photos===7&&found===3)
 assert.equal(rounds,pipes?2:1);assert.equal(targets.length,pipes?7:6)
 assert.equal(yardBook.bits,pipes?7:0)
 if(pipes){
  const [x,y,z]=targets[6]
  assert(x< -2&&z>2&&cornerBlocked(x,z)&&!cornerBlocked(-2.28,-.81))
  eye[0]=x+1.32;eye[2]=z;yaw=-Math.PI/2;pitch=Math.atan2(y-1.58,1.32)
  frame(50);assert.equal(focus,7)
 }else focus=4
 window.onkeydown({code:'KeyE'});assert.equal(reply,0);assert.equal(actor,pipes?2:-1)
}
console.log('OK',id)
`)
