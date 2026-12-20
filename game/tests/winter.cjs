const assert=require('node:assert/strict'),fs=require('fs')
process.chdir(__dirname+'/..')
const T=require('../vendor/three.min.js'),{sin,cos}=Math
T.TextureLoader.prototype.load=()=>new T.Texture()
const canvas2=()=>new Proxy({canvas:{},createRadialGradient:()=>({addColorStop(){}}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(o,k)=>o[k]||(()=>{})})
const nodes={},$=id=>nodes[id]??={textContent:'',style:{},prepend(){},remove(){}},document={createElement:$}
const eye=[2,1.58,24],mix=null,suitWool=null,weave=null,suiting=()=>new T.MeshStandardMaterial(),flesh=suiting()
let mode='play',yaw,pitch,elapsed=0,page=0,inspect,until,act,photos=0,item=false,rounds=0,reply,exploration=true,home=false
const fx=()=>{},note=s=>$('msg').textContent=s,c=$('screen'),backHome=()=>home=true,play=()=>mode='play',overlay=m=>mode=m
const g=fs.readFileSync('src/game.js','utf8')
eval(g.slice(g.indexOf('function group('),g.indexOf('function canvas2('))+g.slice(g.indexOf('function rustle'),g.indexOf('function playSample'))+fs.readFileSync('src/truby.js','utf8')+fs.readFileSync('src/winter.js','utf8')+`
const area=buildTruby()
function tick(dt=.05){elapsed+=dt;eye[1]=1.58;$('prompt').textContent='';area.tick(dt)}
function use(x,z,a,b,c,prompt){
 assert(area.free(x,z),'blocked '+x+','+z)
 eye[0]=x;eye[2]=z;yaw=Math.atan2(a-x,z-c);pitch=Math.atan2(b-1.58,Math.hypot(a-x,c-z))
 tick();assert($('prompt').textContent.includes(prompt),$('prompt').textContent+' expected '+prompt);area.use()
}
for(const [x,z,a,b,c] of [[1,-13,.34,.42,-13],[9,4,10.54,1,3.98],[8.15,21.8,8.16,1.43,20.665]]){
 use(x,z,a,b,c,'фотографию');assert.equal(mode,'collect');handle('KeyE')
}
assert.equal(yardBook.bits,7);assert.equal(photos,0)
use(3,8,3,0,7.8,'слепить');tick()
use(3,8,-8.49,10.65,7.9,'бросить');tick(2)
for(let i=0;i<2;i++){
 use(2,13,2,0,12.8,'слепить');tick()
 use(2,13,.26,1.32,13,'бросить');tick(2)
}
tick(1);tick(1);assert($('div').style.opacity>0)
use(7,8,8,2,8,'залезть');tick(2);tick();assert.equal(eye[1],4.49);area.use();tick(2)
use(1.3,12,.12,.8,12,'сесть');tick(2);tick();area.use();tick(2)
use(1.7,13,.2,1.31,13,'поговорить')
use(6.6,10.77,7.36,.1,10.77,'настойку');tick(3);assert(yardBook.bottle)
use(1.7,13,.2,1.31,13,'завершить');tick(2);tick(21);assert(home)
console.log('Winter route OK')
`)
