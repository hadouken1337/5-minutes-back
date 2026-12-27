// Run from any directory with Node. Test the actual Three geometry without a GPU.
const assert=require('node:assert/strict')
const THREE=require('../vendor/three.min.js')
const source=require('fs').readFileSync(require.resolve('../pep/clear.js'),'utf8')
const {retro04Clear,clearScene}=Function(source+';return {retro04Clear,clearScene}')()
for(const id of ['zarya','flat47','unlisted',null]) {
 assert.equal(retro04Clear(id),null)
 assert.equal(clearScene(THREE,null,null,id),undefined)
}
for(const id of ['start','shtab','homeHQ','truby','homePipes','midy','homeMidy','nab','homeNab','pep']){
 const profile=retro04Clear(id)
 assert.equal(profile.name,'Clear')
 assert.equal(profile.scale,1)
 assert.equal(profile.grain,0)
}
const scene=new THREE.Scene()
const material=new THREE.MeshStandardMaterial({color:0x812112})
const original=new THREE.BoxGeometry(1,.2,.3)
const furniture=new THREE.Mesh(original,material)
scene.add(furniture)
const protectedMesh=new THREE.Mesh(original,material)
const shadowMap={enabled:false,autoUpdate:true,needsUpdate:false}
const renderer={shadowMap,getDrawingBufferSize:v=>v.set(1920,1080),render(){
 assert.equal(shadowMap.enabled,true)
 throw Error('test interrupted render')
}}
const draw=clearScene(THREE,renderer,scene,'midy')
assert.notEqual(furniture.material,protectedMesh.material)
furniture.material.color.setHex(0)
assert.equal(protectedMesh.material.color.getHex(),0x812112)
assert.notEqual(furniture.geometry,protectedMesh.geometry)
assert.equal(protectedMesh.geometry.attributes.position.count,24)
assert.equal(protectedMesh.material.onBeforeCompile,THREE.Material.prototype.onBeforeCompile)
for(const name of ['position','normal','uv'])assert.ok(furniture.geometry.attributes[name].array.every(Number.isFinite))
assert.throws(()=>draw(new THREE.PerspectiveCamera()),/interrupted render/)
assert.deepEqual(shadowMap,{enabled:false,autoUpdate:true,needsUpdate:false})
console.log('PASS Clear policy, mesh isolation, bevel UVs, shadow restoration')
