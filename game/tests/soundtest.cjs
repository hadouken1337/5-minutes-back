process.chdir(require('path').join(__dirname,'../dist'))
const param=()=>({value:0,setTargetAtTime(v){this.value=v},cancelScheduledValues:noop,exponentialRampToValueAtTime:noop,linearRampToValueAtTime:noop,setValueAtTime:noop})
const starts=[]
const node=()=>({connect:noop,start(){if(this.buffer)starts.push(this.buffer)},stop:noop,gain:param(),frequency:param(),Q:param(),delayTime:param(),pan:param()})
const AudioContext=class{currentTime=1;sampleRate=48000;createGain=node;createStereoPanner=node;createBiquadFilter=node;createDelay=node;createConvolver=node;createBufferSource=node;createOscillator=node;createBuffer(){return {getChannelData:()=>new Float32Array(82000)}}decodeAudioData(b){assert(b.byteLength>3500);return {then(fn){fn({duration:1,sampleRate:48000,getChannelData:()=>new Float32Array(48000).fill(.1)});return {catch:noop}}}}}
const fs=require('fs'),assert=require('assert'),noop=()=>{},els={},window=global,document={getElementById:id=>els[id]??={style:{},getContext:()=>new Proxy({},{get:(o,k)=>()=>true})},exitPointerLock:noop},Image=class{},requestAnimationFrame=noop,innerWidth=800,innerHeight=480,setTimeout=noop
const THREE={...require('../vendor/three.min.js'),WebGLRenderer:class{render(scene){this.scene=scene} clearDepth(){} setSize(){} clear(){} capabilities={getMaxAnisotropy:()=>1}}}
const Path2D=class{};document.createElement=()=>({getContext:()=>new Proxy({},{get:(o,k)=>k==="canvas"?{}:noop}),style:{},animate:()=>({})});document.body={append:noop,animate:noop};THREE.TextureLoader.prototype.load=()=>new THREE.Texture();AudioContext.prototype.suspend=noop
eval(fs.readFileSync("dev.html","utf8").split("<script>")[1].split("</script>")[0]+`
fs.writeFileSync('atlas',wallMask); assert(world.children[0].geometry.drawRange.count===wristStart);play();window.onkeydown({code:'KeyT'});assert(!params.classic);
fs.writeFileSync('ao',floorAO)
fs.writeFileSync('mesh',Buffer.from(new Float32Array(verts.slice(0,wristStart*12)).buffer))
fs.writeFileSync('hq',Buffer.from(new Float32Array(verts.slice(hqStart*12)).buffer))
for(let [name,a,b] of [['watch',wristStart,puffStart],['puff',puffStart,verts.length/12]])fs.writeFileSync(name,Buffer.from(new Float32Array(verts.slice(a*12,b*12)).buffer))
audio();play();frame(0);soundFrame(.05,1);assert(walked===0);assert(!focus);window.onkeydown({code:'KeyG'});assert(low);window.onkeydown({code:'KeyF'});frame(800);assert(stats&&els.perf.textContent.includes('FPS'));window.onkeydown({code:'KeyG'});assert(!low)
for(let direction of [-1,1]){eye[0]=-2.12+direction*.65;eye[2]=-1.92;for(let k=0;k<30;k++)frame(last+20);assert(!lamp&&!found&&direction*headYaw>.35);console.log("early",headYaw)}
 assert(greeted);window.onkeydown({code:"KeyM"});frame(last+20);assert(mix.music.gain.value===0);window.onkeydown({code:"KeyM"});frame(last+20);assert(mix.music.gain.value>0);for(let i of [3,0,3,1,1,3,2,3]){
 let [x,y,z]=targets[i];eye[0]=x;eye[2]=z+1;yaw=0;pitch=Math.atan2(y-1.58,1);frame(last+20)
 window.onkeydown({code:'KeyE'});console.log(mode,focus,found,lamp)
 if(i===3)assert.strictEqual(mix.line.buffer,clips[!lamp?"bulb":!(found&1)?"frameHint":!(found&2)?"shelf":"go"])
 if(i==1&&mode==='play'){for(let j of [1,2])window.onkeydown({code:'Tab',preventDefault:noop});assert(mode==='play')}
}
assert(conversation>=0);for(let i=0;i<60;i++)frame(last+50);assert(offer===1&&focus===4);eye[0]=-1.63;eye[2]=-.66;yaw=0;pitch=Math.atan2(-.16,.9);frame(last+20);assert(focus===4);window.onkeydown({code:'KeyE'});
assert(mode==='end'&&ready());play();eye[0]=0;eye[2]=-1.92;for(let j=0;j<20;j++)frame(last+20);assert(headYaw>0&&headYaw<.51)
fs.writeFileSync('book.svg',book());view(true);window.onkeydown({code:'KeyE'});assert(mode==='replay');window.onkeydown({code:'KeyE'});assert(mode==='album')
enterHQ();play();frame(last+20);yaw=0
for(let [k,n] of [['KeyW',40],['KeyD',34],['KeyA',34]]){keys.add(k);for(let i=0;i<n;i++)frame(last+50);keys.clear();console.log(k,eye);if(k==='KeyD')assert(eye[0]>3)}
assert(eye[0]<.5&&!canWalk(-1.1,0)&&!canWalk(4.4,-2.2)&&!canWalk(3.64,1));console.log('HQ pass')
function step(n=1){while(n--)frame(last+50)}
function aimAt(x,z,X,Y,Z,id){
eye.splice(0,3,x,1.58,z);yaw=Math.atan2(X-x,z-Z);pitch=Math.atan2(Y-1.58,Math.hypot(X-x,Z-z));step();console.log(id,act);assert.equal(act,id);press()
}
function press(){window.onkeydown({code:'KeyE'})}
aimAt(3.82,-2.93,4.608,.49,-3.15,'pic2');press()
aimAt(.4,-1.1,0,1.4,-2.16,'hint');assert(els.msg.textContent.includes('кабинке'))
for(let i=0;i<6;i++){talk(i);friendsPose(0,0);assert.strictEqual(actor,[0,1,1,1,0,0][i]);assert.strictEqual(mix.line.buffer,clips["v"+i]);pair.forEach(({head},k)=>assert.strictEqual(head.children[0].morphTargetInfluences[0]>0,k===actor))}
ctx.currentTime+=2;friendsPose(0,0);assert(pair.every(({head})=>head.children[0].morphTargetInfluences[0]===0))
aimAt(3.32,0,3.31,1.65,1.33,'mirror');aimAt(3.32,0,3.65,.88,1.11,'wash1');step(60)
aimAt(3.32,0,3.31,1.53,1.31,'pic1');press()
aimAt(-.1,-.85,-1.13,1.18,-.85,'mark');aimAt(-.1,-.85,-1.13,1.18,-.85,'door1');step(20)
aimAt(-.1,.25,-1.13,1.18,.25,'door0');step(20);assert(canWalk(-1.3,.25))
aimAt(-1.4,.25,-2.396,.901,.32,'pic0');press();assert.equal(photos,7)
page=1;albumView();fs.writeFileSync('j.svg',panel.innerHTML);assert(panel.innerHTML.includes('Фотографии: 3/3'));press();assert(mode==='review'&&inspect===0);handle('ArrowLeft');assert(inspect===2);press();assert(mode==='album');play()
eye.splice(0,3,.4,1.58,-1.05);step(160)
aimAt(.4,-1.05,...cards[3].g.getWorldPosition(new THREE.Vector3()).toArray(),'bag');step(200);assert(returned&&!hq&&lamp&&found===3&&photos===7&&item)
eye.splice(0,3,1.52,1.58,-1.22);yaw=0;pitch=-.34;step();assert(focus===6);eye[0]=.12;step();press();assert(reply===0)
for(let i=1;i<=3;i++){ctx.currentTime+=2;step();assert(reply===i)}
eye.splice(0,3,-2.12,1.58,-.82);pitch=-.1;step();press();assert(conversation>=0);step(60);press();assert(mode==='end');frame(watchStart+3400);assert(params.clockSec.value===firstTime+31)
enterExplore(false);play();step()
assert(exploration.free(5.25,15.75)&&exploration.free(6.6,4.2)&&exploration.free(20,10.6)&&!exploration.free(14,7))
for(let z of [4.45,8.9]){
 eye.splice(0,3,20,1.58,z);step();assert(!exploration.free(20.8,z));press();step(12);assert(exploration.free(20.8,z))
}
function toggleLights(){
 for(const label of ['выключить','включить']){
  window.onkeydown({code:'KeyL'});step(20)
  assert.equal(els.help.textContent,'L — '+label+' свет')
 }
}
toggleLights()
for(const [x,z] of [[21.6,8.9],[6,7.45]]){
 eye.splice(0,3,x,1.58,z);step();press();step();assert(mode==='play'&&(!els.prompt.textContent||els.prompt.textContent.includes('дверь')))
}
enterExplore(true);play();step()
assert(renderer.scene.getObjectByName('radio47'))
const monitor47=renderer.scene.getObjectByName('computer-noise').material
const static47=monitor47.map
window.onkeydown({code:'KeyL'});step(2)
assert(monitor47.map!==static47&&monitor47.map.isCanvasTexture)
window.onkeydown({code:'KeyL'});step(2)
assert(monitor47.map===static47)
toggleLights()
assert(exploration.free(eye[0],eye[2])&&!exploration.free(.7,3)&&!exploration.free(6.2,3))
assert(!exploration.free(4.5,5.1)&&!exploration.free(2.65,6)&&!exploration.free(1.32,2.4))
assert(!exploration.free(2.75,8.91)&&!exploration.free(3.28,10.05)&&!exploration.free(2.74,9.34)&&exploration.free(3.6,8.65))
assert(!exploration.free(4,6.7)&&!exploration.free(1.5,9.3)&&!exploration.free(2.3,8.65))
eye[2]=5.32;yaw=Math.PI;step();press();step(16)
assert(!exploration.free(1.6,6.7))
press();step(16);assert(exploration.free(1.6,6.7))
function walk47(angle,n){yaw=angle;keys.add('KeyW');step(n);keys.clear()}
walk47(Math.PI,29);assert(eye[2]>7.7)
const tv=renderer.scene.getObjectByName('ring-tv').material.map
const pc=renderer.scene.getObjectByName('computer-noise').material.map
const versions=[tv.version,pc.version]
step(3);assert(tv.version>versions[0]&&pc.version>versions[1])
window.onkeydown({code:'KeyM'});assert(els.msg.textContent.includes('Эмбиент выключен'))
window.onkeydown({code:'KeyM'});assert(els.msg.textContent.includes('Эмбиент включён'))
const visitor=renderer.scene.getObjectByName('bathroom-visitor')
assert(!visitor.visible&&els.prompt.textContent.includes('ванной'))
assert(!starts.includes(clips.scream47));press();step(18);assert(starts.includes(clips.scream47));assert(visitor.visible&&!exploration.free(1.65,8.92))
step(53);assert(visitor.visible)
step(2);assert(!visitor.visible)
press();step(15);press();step(20);assert(!visitor.visible)
toggleLights();assert(!visitor.visible)
press();step(15);assert(!visitor.visible);assert.equal(starts.filter(b=>b===clips.scream47).length,1)
yaw=0;step();press();step(16);assert(!exploration.free(1.6,6.7))
walk47(Math.PI/2,43);assert(eye[0]>5)
walk47(-Math.PI/2,43);assert(eye[0]<1.7)
yaw=0;step();press();step(16);walk47(0,29);assert(eye[2]<5.4)
assert(mode==='play')
// A light switch interrupts the first appearance permanently.
enterExplore(true);eye.splice(0,3,1.6,1.58,7.8);yaw=Math.PI;step()
const nextVisitor=renderer.scene.getObjectByName('bathroom-visitor')
press();step(18);assert(nextVisitor.visible)
window.onkeydown({code:'KeyL'});step();assert(!nextVisitor.visible)
window.onkeydown({code:'KeyL'});step();assert(!nextVisitor.visible)
assert.equal(starts.filter(b=>b===clips.scream47).length,2)
const bathroomDoor=renderer.scene.getObjectByName('bathroom-door')
const replies=()=>starts.filter(b=>b===clips.occupied47).length
step(15);assert.equal(bathroomDoor.position.x,1.59)
assert.equal(replies(),0)
window.onkeydown({code:'KeyL'});press();step(20)
assert.equal(replies(),1);assert.equal(bathroomDoor.position.x,1.59)
press();step(20);assert.equal(replies(),1);assert.equal(bathroomDoor.position.x,1.59)
window.onkeydown({code:'KeyL'});press();step(20)
assert(bathroomDoor.position.x<1.59)
window.onkeydown({code:'KeyL'});step(20)
assert.equal(bathroomDoor.position.x,1.59)
press();step();assert.equal(replies(),1)
console.log('ALL PASS')
`)
