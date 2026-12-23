process.chdir(require('path').join(__dirname,'../dist'))
const param=()=>({value:0,setTargetAtTime(v){this.value=v},cancelScheduledValues:noop,exponentialRampToValueAtTime:noop,linearRampToValueAtTime:noop,setValueAtTime:noop})
const starts=[]
const node=()=>({connect:noop,start(){if(this.buffer)starts.push(this.buffer)},stop:noop,gain:param(),frequency:param(),Q:param(),delayTime:param(),pan:param()})
const AudioContext=class{currentTime=1;sampleRate=48000;createGain=node;createStereoPanner=node;createBiquadFilter=node;createDelay=node;createConvolver=node;createBufferSource=node;createOscillator=node;createBuffer(){return {getChannelData:()=>new Float32Array(82000)}}decodeAudioData(b){assert(b.byteLength>3500);return {then(fn){fn({duration:1,sampleRate:48000,getChannelData:()=>new Float32Array(48000).fill(.1)});return {catch:noop}}}}}
const fs=require('fs'),assert=require('assert'),noop=()=>{},els={},window=global,document={getElementById:id=>els[id]??={style:{},focus:noop,getContext:()=>new Proxy({},{get:(o,k)=>()=>true})},exitPointerLock:noop},Image=class{},requestAnimationFrame=noop,innerWidth=800,innerHeight=480,setTimeout=noop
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
const source=fs.readFileSync('../index.html','utf8').split('<script>').pop().split('</script>')[0]
const gameData=new Proxy({},{get:(o,k)=>'A'.repeat(8000)})
const winterClips={}
const rootUI={getElementById:document.getElementById,prepend:noop,querySelector:()=>({play:()=>Promise.resolve(),pause:noop})}
document.body.appendChild=noop
const create=document.createElement
document.createElement=()=>Object.assign(create(),{focus:noop,attachShadow:()=>rootUI,toDataURL:()=>''})
THREE.WebGLRenderer.prototype.setPixelRatio=noop
THREE.WebGLRenderer.prototype.dispose=noop
THREE.WebGLRenderer.prototype.domElement={style:{}}
AudioContext.prototype.resume=noop
const route=fs.readFileSync('../tests/nab.route.js','utf8')
const extra=['assets','details','runtime'].map(n=>fs.readFileSync('../nab/'+n+'.js','utf8')).join('\n').replace('requestAnimationFrame(frame);startLevel()', 'requestAnimationFrame(frame);startLevel();\n'+route)
eval(extra+'\n'+source+`
panel.dataset={}
c.requestPointerLock=()=>{document.pointerLockElement=c;document.onpointerlockchange()}
panel.onclick({target:{id:'nab'}})
assert.equal(rounds,4);assert(nagSeat&&midSeat&&seatedZema&&returned)
function run5(sec){for(let i=0;i<sec*22;i++){ctx.currentTime+=.05;frame(last+50)}}
run5(12)
assert.equal(nagLine,-1)
window.onkeydown({code:"KeyW"});run5(.62);window.onkeyup({code:"KeyW"})
assert(nagNear)
window.onkeydown({code:'KeyE'});run5(6);assert(nagEgg&&nagLine===-1)
assert.deepStrictEqual(starts.filter(v=>v===clips.nab5||v===clips.nab6),[clips.nab5,clips.nab6])
window.onkeydown({code:'Tab',preventDefault:noop})
assert.equal(page,4);assert(panel.innerHTML.includes('3/3'))
console.log('PASS school, journal, cinematics, basement, 6 voices',starts.length)
`)
