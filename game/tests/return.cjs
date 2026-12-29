const assert=require('node:assert/strict'),fs=require('fs')
process.chdir(__dirname+'/..')
const T=require('../vendor/three.min.js'),{sin,cos}=Math
T.TextureLoader.prototype.load=()=>new T.Texture()
const canvas2=()=>new Proxy({canvas:{},createRadialGradient:()=>({addColorStop(){}}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(o,k)=>o[k]||(()=>{})})
const g=fs.readFileSync('src/game.js','utf8'),friends=fs.readFileSync('src/friends.js','utf8')
const Image=class{},eye=[0,1.58,1],ctx={currentTime:0},clips={},notes=[],parts={}
const $=s=>parts[s]??={},note=s=>notes.push(s),mouthLevel=()=>.4,friendsPose=()=>{}
let midSeat,actor=-1,elapsed=0,until,conversation=-1,say,focus=7,voiceUntil
const speak=k=>{voiceUntil=ctx.currentTime+3}
const back47=false,afterCourt=false
const wardrobe=fs.readFileSync('src/scene08.js','utf8').replace('@@scene08.glb@@',fs.readFileSync('assets/scene08.glb').toString('base64'))
const loader=fs.readFileSync('src/furnishing47.js','utf8').split('function keepsake47')[0]
eval(loader+wardrobe.slice(0,wardrobe.indexOf('function ceiling08'))+wardrobe.slice(wardrobe.indexOf('function cutSleeve08'),wardrobe.indexOf('function bun08'))+g.slice(g.indexOf('function group('),g.indexOf('function canvas2('))+friends.slice(0,friends.indexOf('function friend('))+fs.readFileSync('src/zema.js','utf8')+fs.readFileSync('src/return.js','utf8')+`
rounds=2
seatedZema=restoreCorner(home)
homeTick();assert.equal($('prompt').textContent,'E — поговорить')
nextLine()
for(const who of [2,-1,0,1]){
 assert.equal(actor,who);ctx.currentTime+=5;elapsed+=5;homeTick()
}
assert.equal(notes.length,4)
focus=4;homeTick();assert.equal($('prompt').textContent,'E — поговорить с Пепом')
const box=new T.Box3().setFromObject(seatedZema.root)
assert(box.min.y>-.025&&box.min.y<.03&&box.max.y>1.3&&box.max.y<1.6,JSON.stringify(box))
console.log('Return OK',box)
`)
