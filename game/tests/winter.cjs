const assert=require('node:assert/strict'),fs=require('fs')
process.chdir(__dirname+'/..')
const T=require('../vendor/three.min.js'),{sin,cos}=Math
T.TextureLoader.prototype.load=()=>new T.Texture()
const canvas2=()=>new Proxy({canvas:{},createRadialGradient:()=>({addColorStop(){}}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(o,k)=>o[k]||(()=>{})})
const nodes={},$=id=>nodes[id]??={textContent:'',style:{},prepend(){},remove(){}},document={createElement:$}
const video={style:{},pause(){},play(){return Promise.resolve()},load(){},removeAttribute(){}}
document.body={insertBefore(){}}
document.createElement=()=>({style:{},remove(){},querySelector:()=>video})
const winterMedia={},lines=[]
const eye=[2,1.58,24],mix=null
let mode='play',yaw,pitch,elapsed=0,page=0,inspect,until,act,photos=0,item=false,rounds=0,reply,exploration=true,home=false
const fx=()=>{},note=s=>$('msg').textContent=s,c=$('screen'),backHome=()=>home=true,play=()=>mode='play',overlay=m=>mode=m
const Image=class {},friends=fs.readFileSync('src/friends.js','utf8')
const g=fs.readFileSync('src/game.js','utf8')
const scene08=fs.readFileSync('src/scene08.js','utf8')
eval(scene08.slice(scene08.indexOf('function cutSleeve08'),scene08.indexOf('function bun08'))+g.slice(g.indexOf('function group('),g.indexOf('function canvas2('))+g.slice(g.indexOf('function rustle'),g.indexOf('function playSample'))+friends.slice(0,friends.indexOf('function friend('))+fs.readFileSync('src/zema.js','utf8')+fs.readFileSync('src/truby.js','utf8')+fs.readFileSync('src/winter.js','utf8')+fs.readFileSync('src/winterMedia.js','utf8')+`
winterSound=()=>({mouth:()=>0,play(){},speak(k){lines.push(k)},dispose(){}})
const area=buildTruby()
function tick(dt=.05){elapsed+=dt;eye[1]=1.58;$('prompt').textContent='';area.tick(dt)}
function use(x,z,a,b,c,prompt){
 assert(area.free(x,z),'blocked '+x+','+z)
 eye[0]=x;eye[2]=z;yaw=Math.atan2(a-x,z-c);pitch=Math.atan2(b-1.58,Math.hypot(a-x,c-z))
 tick();assert($('prompt').textContent.includes(prompt),$('prompt').textContent+' expected '+prompt);area.use()
}
for(let bits=0;bits<7;bits++){
 yardBook.bits=bits
 for(let j=0;j<3;j++){
  use(1.7,13,.2,1.31,13,'поговорить')
  const k=lines.at(-1);assert(k.startsWith('hint'));assert(!(bits&(1<<Number(k.at(-1)))))
 }
}
yardBook.bits=0
for(const [x,z,a,b,c] of [[1,-13,.34,.42,-13],[9,4,10.54,1,3.98],[8.15,21.8,8.16,1.43,20.665]]){
 use(x,z,a,b,c,'фотографию');assert.equal(mode,'collect');handle('KeyE')
}
assert.equal(yardBook.bits,7);assert.equal(photos,0)
use(3,8,3,0,7.8,'слепить');tick()
use(3,8,-8.49,10.65,7.9,'бросить');tick(2)
for(let i=0;i<2;i++){
 use(2,13,2,0,12.8,'слепить');tick()
 use(2,13,.14,i?.51:1.75,13,'бросить');tick(.5)
 assert.equal(lines.at(-1),i?'hit2':'hit1');tick(.65)
}
tick(5);tick(.5);assert.equal(lines.at(-1),'laugh')
use(7,8,8,2,8,'залезть');tick(2);tick();assert.equal(eye[1],4.49)
use(9,8,9.81,1.58-1.571,7.77,'Samsung')
tick();assert(area.locked());area.use();assert.equal(video.style.visibility,'visible')
video.onended();tick(1);assert(!area.locked());assert.equal(video.style.visibility,'hidden')
use(9,8,7,2,8,'спуститься');tick(2)
use(1.3,12,.12,.8,12,'сесть');tick(2);tick();area.use();tick(2)
use(1.7,13,.2,1.31,13,'поговорить')
use(6.6,10.77,7.36,.1,10.77,'настойку');tick(1);assert(yardBook.bottle&&area.locked())
let draws=0
const renderer={clearDepth(){},render(scene,camera){
 draws++;scene.updateMatrixWorld(true)
 const box=new T.Box3().setFromObject(scene)
 assert(box.min.y<0&&box.max.y>0&&box.max.z<0)
}}
area.drawPickup(renderer,16/9);assert.equal(draws,1)
tick(6);area.drawPickup(renderer,16/9);assert.equal(draws,1);assert(!area.locked())
page=2
for(let i=0;i<3;i++){
 const print=printHQ(i)
 assert(print.includes('handwriting'))
 for(const line of pipesLegends[i])assert(print.includes(line))
}
use(1.7,13,.2,1.31,13,'завершить');tick(2);for(let n=0;n<40&&!home;n++)tick(1);assert(home);assert.deepEqual(lines.slice(-3),['last1','last2','last3'])
console.log('Winter route OK')
`)
