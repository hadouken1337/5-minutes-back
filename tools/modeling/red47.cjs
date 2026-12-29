module.exports=async p=>{
await p.waitForFunction(()=>typeof guys!='undefined'&&guys[2].userData.face)
const data=await p.evaluate(()=>{
 const g=guys[2],d=g.userData
 dress(g,'autumn');d.mixer.stopAllAction();d.current=null
 for(let [o,v,q] of d.base){o.position.copy(v);o.quaternion.copy(q)}
 d.play('Bench',0);d.mixer.update(.22)

 const root=d.model.clone()
 root.traverse(o=>{o.userData={}})
 root.updateMatrixWorld(true)
 const box=n=>new T.Box3().setFromObject(root.getObjectByName(n))
 let bounds=['Head','Pelvis','ThighL','FootR'].map(box)
 const hidden=[]
 root.traverse(o=>{if(!o.visible)hidden.push(o)})
 hidden.forEach(o=>o.removeFromParent())
 return [bounds,root.toJSON()]
})
console.log(JSON.stringify(data[0]),data[1].images.length)
require('fs').writeFileSync('assets/red47.json',JSON.stringify(data[1]))
}
