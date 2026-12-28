// The supplied GLBs contain rigid nodes, non-interleaved float attributes and a single PNG atlas.
function readPal(bytes){
 const size=new DataView(bytes.buffer).getUint32(12,true)
 const doc=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+size)))
 function view(i){const v=doc.bufferViews[i],p=28+size+(v.byteOffset||0);return bytes.subarray(p,p+v.byteLength)}
 function values(i){const a=doc.accessors[i],b=view(a.bufferView);return new Float32Array(b.buffer,b.byteOffset+(a.byteOffset||0),a.count*({VEC2:2,VEC3:3,VEC4:4,SCALAR:1})[a.type])}
 const url=URL.createObjectURL(new Blob([view(doc.images[0].bufferView)],{type:'image/png'}))
 const atlas=new T.TextureLoader().load(url,()=>URL.revokeObjectURL(url))
 atlas.flipY=false;atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=8
 const mat=new T.MeshStandardMaterial({map:atlas,roughness:.91,side:T.DoubleSide})
 const nodes=doc.nodes.map(n=>{
 let o=new T.Group();o.name=n.name;if(n.translation)o.position.fromArray(n.translation);if(n.rotation)o.quaternion.fromArray(n.rotation)
 if(n.mesh!=null)for(let pr of doc.meshes[n.mesh].primitives){
 let geo=new T.BufferGeometry()
 for(let [k,id] of Object.entries(pr.attributes))geo.setAttribute(({POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv',_BLEND:'blend'})[k],new T.BufferAttribute(values(id),k==='TEXCOORD_0'?2:k==='_BLEND'?1:3))
 let part=mesh(o,geo,mat);part.castShadow=part.receiveShadow=true
 }
 return o})
 doc.nodes.forEach((n,i)=>n.children?.forEach(j=>nodes[i].add(nodes[j])))
 const clips=(doc.animations||[]).map(a=>new T.AnimationClip(a.name,-1,a.channels.map(c=>{
 let s=a.samplers[c.sampler],rot=c.target.path==='rotation',Track=rot?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack
 return new Track(nodes[c.target.node].name+(rot?'.quaternion':'.position'),values(s.input),values(s.output))
 })))
 return {root:nodes[0],clips}
}
const pals=(palBytes||window.loadedPals).map(readPal)
function pal(index,parent=stuff){
 let g=group(parent),{root,clips}=pals[index],model=root.clone()
 g.add(model);shadow(g,0,.15,1.26,1.03,.026)
 const mixer=new T.AnimationMixer(g),at=k=>model.getObjectByName(k)
 const actions=Object.fromEntries(clips.map(c=>[c.name,mixer.clipAction(c)]))
 let limbs=['R','L'].map((k,i)=>({s:i*2-1,arm:at('Arm'+k),lower:at('Elbow'+k),hand:at('Hand'+k),leg:at('Thigh'+k),shin:at('Shin'+k)}))
 const d=g.userData={model,mixer,actions,limbs,h:at('Head'),body:at('Chest'),index}
 d.play=(name,fade=.21)=>{
 if(d.current===name)return
 let last=actions[d.current];if(last)last.fadeOut(fade)
 let a=actions[name].reset().play()
 if(last&&fade)a.fadeIn(fade)
 d.current=name;mixer.update(0)
 }
 return g
}
function seated(g){
 const d=g.userData
 d.play('Bench',0)
 if(d.index===0||d.index===4){
 d.model.position.y=-.396
 for(let l of d.limbs){l.leg.rotation.x=-1.52;l.shin.rotation.x=1.53;l.lower.rotation.x=-1.18}
 }
}
const wardrobeSlots=['summer','autumn','winter','indoor']
function dress(g,slot){
 const d=g.userData
 if(!wardrobeSlots.includes(slot))throw Error(slot)
 d.hats.visible=slot!=='summer'&&slot!=='indoor'
 for(const change of d.summer)change(slot==='summer')
}
function summerShirt(g,i){
 const d=g.userData,at=k=>d.model.getObjectByName(k)
 const material=color=>{const m=pals[12].root.children[0].children[0].material.clone();m.color.setHex(color);return m}
 const skin=material(0xd79c7a),shirt=material([0x29272b,0x405e60,0x933735,0xf6e4c4,0x27262b][i])
 const shorts=material([0x343338,0x547098,0x41454a,0x465577,0x686459][i])
 const neck=d.h.children.find(o=>o.isMesh&&o!==d.face)
 // Anchor the existing portrait's lowest rows inside the collar in chest space.
 if(i!==2){
 const portrait=d.face.children.find(o=>o.children[0]?.geometry?.index&&o.children[0].geometry.attributes.position.count>10000)
 if(!portrait)throw Error('Missing portrait '+i)
 const surface=portrait.children[0],geo=surface.geometry,pos=geo.attributes.position
 const stride=i===0?161:209,rows=i===0?19:18,rest=pos.clone(),normal=geo.attributes.normal.clone()
 const v=V(),base=V(),inv=new T.Matrix4(),matrix=new T.Matrix4()
 d.fitSummer=()=>{
 d.h.updateMatrix();d.face.updateMatrix();portrait.updateMatrix();surface.updateMatrix()
 matrix.copy(d.h.matrix).multiply(d.face.matrix).multiply(portrait.matrix).multiply(surface.matrix)
 inv.copy(matrix).invert()
 for(let col=0;col<stride;col++){
 const a=(col/(stride-1)-.5)*Math.PI*2
 base.set(.066*Math.sin(a),d.h.position.y-.134,.064*Math.cos(a)).applyMatrix4(inv)
 for(let row=0;row<rows;row++){
 const k=row*stride+col
 v.fromBufferAttribute(rest,k).lerp(base,1-T.MathUtils.smoothstep(row,0,rows))
 pos.setXYZ(k,v.x,v.y,v.z)
 }
 }
 pos.needsUpdate=true
 }
 d.summer.push(s=>{
 if(s){d.fitSummer();geo.computeVertexNormals()}
 else {pos.copyArray(rest.array);pos.needsUpdate=true;geo.attributes.normal.copyArray(normal.array);geo.attributes.normal.needsUpdate=true}
 })
 }
 const hip=at('Pelvis').children[0],base=hip.material
 d.summer.push(s=>{if(neck)neck.visible=!s;hip.material=s?shorts:base})
 for(const node of pals[12].root.children){
 if(node.name[0]!==String(i))continue
 const name=node.name.slice(1),joint=at(name.replace('Knee','Thigh')),geo=node.children[0].geometry
 if(name==="Head"&&d.fitSummer)continue
 const old=joint.children.find(o=>o.isMesh)
 let part
 if(name==='Chest'){
 const a=geo.attributes.blend.array,ids=[],weights=[]
 for(const v of a){ids.push(0,v<0?1:2,0,0);weights.push(1-Math.abs(v),Math.abs(v),0,0)}
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4))
 geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 part=new T.SkinnedMesh(geo,shirt)
 const bones=[joint,at('ArmR'),at('ArmL')]
 part.bind(new T.Skeleton(bones,bones.map((b,k)=>new T.Matrix4().makeTranslation(...(k?b.position.clone().negate().toArray():[0,0,0])))),new T.Matrix4())
 part.frustumCulled=false
 }else part=new T.Mesh(geo,name.startsWith('Thigh')?shorts:skin)
 joint.add(part);part.castShadow=part.receiveShadow=true
 d.summer.push(s=>{if(old&&name!=='Head'&&!name.startsWith('Knee'))old.visible=!s;part.visible=s})
 }
}
