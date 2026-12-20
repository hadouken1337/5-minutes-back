const assert=require('node:assert/strict'),fs=require('fs')
process.chdir(__dirname+'/..')
const T=require('./../vendor/three.min.js'),eye=[2,1.58,24.5]
T.TextureLoader.prototype.load=()=>new T.Texture()
const canvas2=()=>new Proxy({canvas:{},createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(o,k)=>o[k]||(()=>{})})
const obj=(p,o,x,y,z)=>{p.add(o);o.position.set(x,y,z);return o}
const mesh=(p,g,m,...xyz)=>obj(p,new T.Mesh(g,m.isMaterial?m:new T.MeshStandardMaterial({color:m})),...xyz)
const cube=(p,x,y,z,w,h,d,m)=>mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)
const group=(p,...v)=>obj(p,new T.Group(),...v)
const yard=eval(fs.readFileSync('src/truby.js','utf8')+'\nbuildTruby()')
for(let z=-36.9;z<31.8;z+=.1)assert(yard.free(2,z))
for(let [x,z] of [[2,-37],[2,31.8],[0,10],[9,8],[9,19],[12,0],[-9,0]])assert(!yard.free(x,z))
for(let route of [[-16,-27,-34,-36.8],[23,27,30,31.7]]){
 let last=0
 for(let z of route){eye[2]=z;yard.tick();assert(yard.scene.fog.density>last);last=yard.scene.fog.density}
 assert(last>2)
}
console.log('Truby OK')
