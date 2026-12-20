process.chdir(require('path').join(__dirname,'../dist'))
const param=()=>({value:0,setTargetAtTime(v){this.value=v},cancelScheduledValues:noop,exponentialRampToValueAtTime:noop,linearRampToValueAtTime:noop,setValueAtTime:noop})
const starts=[]
const node=()=>({connect:noop,start(){if(this.buffer)starts.push(this.buffer)},stop:noop,gain:param(),frequency:param(),Q:param(),delayTime:param(),pan:param()})
const AudioContext=class{currentTime=1;sampleRate=48000;createGain=node;createStereoPanner=node;createBiquadFilter=node;createDelay=node;createConvolver=node;createBufferSource=node;createOscillator=node;createBuffer(){return {getChannelData:()=>new Float32Array(82000)}}decodeAudioData(b){assert(b.byteLength>3500);return {then(fn){fn({duration:1,sampleRate:48000,getChannelData:()=>new Float32Array(48000).fill(.1)});return {catch:noop}}}}}
const fs=require('fs'),assert=require('assert'),noop=()=>{},els={},window=global,document={getElementById:id=>els[id]??={style:{},getContext:()=>new Proxy({},{get:(o,k)=>()=>true})},exitPointerLock:noop},Image=class{},requestAnimationFrame=noop,innerWidth=800,innerHeight=480,setTimeout=noop
const THREE={...require('../vendor/three.min.js'),WebGLRenderer:class{render(scene){this.scene=scene} clearDepth(){} setSize(){} clear(){} capabilities={getMaxAnisotropy:()=>1}}}
const Path2D=class{};document.createElement=()=>({getContext:()=>new Proxy({},{get:(o,k)=>k==="canvas"?{}:noop}),style:{},animate:()=>({})});document.body={append:noop,animate:noop};THREE.TextureLoader.prototype.load=()=>new THREE.Texture();AudioContext.prototype.suspend=noop
const source=fs.readFileSync("dev.html","utf8").split("<script>")[1].split("</script>")[0]
for(const id of ['shtab','homeHQ','homePipes'])eval(source+`
c.requestPointerLock=noop
panel.onclick({target:{id}})
assert.equal(mode,'play')
if(id==='shtab'){assert(hq&&!returned)}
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
