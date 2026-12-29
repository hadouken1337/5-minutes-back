process.chdir(require('path').join(__dirname,'../dist'))
const param=()=>({value:0,setTargetAtTime(v){this.value=v},cancelScheduledValues:noop,exponentialRampToValueAtTime:noop,linearRampToValueAtTime:noop,setValueAtTime:noop})
const starts=[]
const node=()=>({connect:noop,start(){if(this.buffer)starts.push(this.buffer)},stop:noop,gain:param(),frequency:param(),Q:param(),delayTime:param(),pan:param()})
const AudioContext=class{currentTime=1;sampleRate=48000;createGain=node;createStereoPanner=node;createBiquadFilter=node;createDelay=node;createConvolver=node;createBufferSource=node;createOscillator=node;createBuffer(){return {getChannelData:()=>new Float32Array(82000)}}decodeAudioData(b){assert(b.byteLength>3500);return {then(fn){fn({duration:1,sampleRate:48000,getChannelData:()=>new Float32Array(48000).fill(.1)});return {catch:noop}}}}}
const fs=require('fs'),assert=require('assert'),noop=()=>{},els={},window=global,document={getElementById:id=>els[id]??={style:{},getContext:()=>new Proxy({},{get:(o,k)=>()=>true})},exitPointerLock:noop},Image=class{},requestAnimationFrame=noop,innerWidth=800,innerHeight=480,setTimeout=noop
const THREE={...require('../vendor/three.min.js'),WebGLRenderer:class{render(scene){this.scene=scene} clearDepth(){} setSize(){} clear(){} capabilities={getMaxAnisotropy:()=>1}}}
const Path2D=class{};document.createElement=()=>({getContext:()=>new Proxy({},{get:(o,k)=>k==="canvas"?{}:noop}),style:{},animate:()=>({})});document.body={append:noop,animate:noop};THREE.TextureLoader.prototype.load=()=>new THREE.Texture();AudioContext.prototype.suspend=noop
const media=[]
class Audio{
 constructor(src){this.src=src;this.currentTime=0;media.push(this)}
 play(){assert(this.src);this.paused=false;return Promise.resolve()}
 pause(){this.paused=true}
}
document.body.insertBefore=noop
document.createElement=()=>({remove:noop,style:{},getContext:()=>new Proxy({canvas:{},createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})})
const source=fs.readFileSync('afterYard.js','utf8')+'\n'+fs.readFileSync('../index.html','utf8').split('<script>').pop().split('</script>')[0]
const gameData=new Proxy({},{get:(o,k)=>k.endsWith('.glb')?fs.readFileSync(k+'.js','utf8').split('"')[3]:'A'.repeat(8000)})
const winterClips={}
for(const id of ['midy','empty','homeMidy'])eval(source+`
c.requestPointerLock=noop
panel.onclick({target:{id:id==='empty'?'midy':id}})
assert.equal(mode,'play')
const key=code=>window.onkeydown({code,preventDefault:noop})
function aim(x,z,X,Y,Z){
 assert(exploration.free(x,z),'blocked '+x+' '+z)
 eye.splice(0,3,x,1.58,z);yaw=Math.atan2(X-x,z-Z);pitch=Math.atan2(Y-1.58,Math.hypot(X-x,Z-z))
 exploration.tick(.02)
 if(id==="midy")console.log($("prompt").textContent)
}
if(id!=='homeMidy'){
 frame(20)
 assert.equal(midSpeech.length,54)
 if(id==='midy'){
 aim(1.43,2.65,.922,.49,2.416)
 key('KeyE');exploration.tick(.05);assert.equal(eye[1],1.207)
 key('KeyE');assert.equal(eye[1],1.58)
 aim(3.56,2.28,3.97,.884,2.23)
 key('KeyE');exploration.tick(.05)
 assert($('prompt').textContent.includes('обратно'))
 key('KeyE');exploration.tick(.05)
 assert($('prompt').textContent.includes('взять флакон'))
 aim(5.62,6.26,6.45,1.59,6.26)
 key('KeyE');assert(exploration.locked())
 for(let i=0;i<70;i++)exploration.tick(.05)
 assert(!exploration.locked());assert(eye[0]<5.5)
 for(let i=0;i<1140;i++)exploration.tick(.05)
 assert($('help').textContent.includes('шкафом'))
 aim(2.84,1.84,2.289,.704,1.84)
 key('KeyE')
 for(let i=0;i<23;i++)exploration.tick(.05)
 key('KeyE')
 for(let i=0;i<12;i++)exploration.tick(.05)
 const crunch=media.find(a=>a.src.includes('сминание'))
 assert(crunch&&crunch.paused)
 }

 if(id==='empty'){
 for(let j=0;j<6200;j++){
 for(const a of media)if(a.onended&&!a.paused&&a.src.includes('андрюха')){a.pause();a.onended()}
 exploration.tick(.05)
 if(j%40===0){
 aim(3.56,2.28,3.97,.884,2.23)
 if($('prompt').textContent.includes('взять флакон'))key('KeyE')
 aim(1.46,1.84,.77,1.066,1.94)
 if($('prompt').textContent.includes('передать'))key('KeyE')
 }
 }
 assert(media.some(a=>a.src.includes('/22.mp3')))
 }
 aim(1.14,4.23,.965,.024,3.853)
 key('KeyE');assert.equal(mode,'collect');key('KeyE')
 aim(7.21,8.85,7.181,1.399,8.019)
 key('KeyE');assert.equal(mode,'collect');key('KeyE')
 aim(2.1,1.07,2.23,.926,.206)
 key('KeyE');assert.equal(mode,'collect');key('KeyE')
 assert.equal(midBook.bits,7)
 aim(3.61,1.97,3.938,.82,1.712);key('KeyE');key('KeyE')
 assert(midBook.ticket)
 for(const i of [45,46])media.findLast(a=>a.srcKey===String(i)).onended()
 const song=media.findLast(a=>a.src.includes('музыка/'))
 assert(song.muted)
 media.findLast(a=>a.src.includes('концерт')).onended()
 assert(!song.muted)
 key('Tab');assert.equal(page,3);key('Tab')
 aim(3.61,1.24,4.22,1.26,1.31)
 aim(1.426,2.7,.96,.54,2.487);key('KeyE')
 for(let j=0;j<175&&exploration;j++){
 for(const a of media)if(a.onended&&!a.paused&&a.src.includes('андрюха')){a.pause();a.onended()}
 exploration.tick(.05)
 }
}
if(id==='empty')assert(media.some(a=>a.src.includes('/53.mp3')))
assert(midSeat&&seatedZema&&rounds===3&&targets.length===8)
frame(50);nextLine();frame(80)
console.log('OK',id)
`)
