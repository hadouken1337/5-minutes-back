// Decode the embedded, indexed GLB produced by tools/modeling/apartment47.py.
// No fetch: the desktop build also runs from file://.
function loadFlatGLB47(scene,kettle,raw=atob("@@apartment47.glb@@"),groups=null){
 const bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 const n=new DataView(bytes.buffer).getUint32(12,true)
 const doc=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+n)))
 const offset=28+n
 function attribute(i){
  const a=doc.accessors[i],v=doc.bufferViews[a.bufferView],size={VEC2:2,VEC3:3,SCALAR:1}[a.type]
  const ArrayType=a.componentType===5125?Uint32Array:Float32Array
  return new T.BufferAttribute(new ArrayType(bytes.buffer,offset+v.byteOffset,a.count*size),size)
 }
 const mats={}
 const materials=doc.materials.map(({name,pbrMetallicRoughness:p})=>{
  const img=doc.images[doc.textures[p.baseColorTexture.index].source],v=doc.bufferViews[img.bufferView]
  const url=URL.createObjectURL(new Blob([bytes.subarray(offset+v.byteOffset,offset+v.byteOffset+v.byteLength)],{type:img.mimeType}))
  const release=()=>URL.revokeObjectURL(url)
  const map=new T.TextureLoader().load(url,release,undefined,release)
  map.wrapS=map.wrapT=T.RepeatWrapping;map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const opts={map,vertexColors:true,side:T.DoubleSide}
  if(['contact','lace'].includes(name))Object.assign(opts,{transparent:true,depthWrite:false})
  if(['contact','light'].includes(name))return mats[name]=new T.MeshBasicMaterial(opts)
  const mat=new T.MeshStandardMaterial({...opts,roughness:p.roughnessFactor,metalness:p.metallicFactor})
  if(groups&&['rust','stripe','tapestry','tiger','serge','plaster'].includes(name)){
   mat.bumpMap=map;mat.bumpScale=.009
   if(name!=='plaster'){mat.normalMap=weave;mat.normalScale=new T.Vector2(.41,.41)}
  }
  if(['paper','floor','boards','tile','oilcloth','cloth','oak','walnut','drape'].includes(name)){
   mat.bumpMap=map;mat.bumpScale=name==='tile'?.018:.005
  }
  return mats[name]=mat
 })
 for(const node of doc.nodes)for(const part of doc.meshes[node.mesh].primitives){
  const a=part.attributes,g=new T.BufferGeometry()
  for(const [key,i] of Object.entries({position:a.POSITION,normal:a.NORMAL,uv:a.TEXCOORD_0,color:a.COLOR_0}))g.setAttribute(key,attribute(i))
  g.setIndex(attribute(part.indices))
  const target=groups?(groups[node.name]??=new T.Group()):node.name==='kettle'?kettle:scene;const mat=materials[part.material],o=mesh(target,g,mat,0,0,0)
  o.name=node.name+'-'+doc.materials[part.material].name
  if(mat===mats.contact)o.renderOrder=1
 }
 return mats
}

function keepsake47(scene,index,x,y,z,angle){
 const card=group(scene,x,y,z)
 card.name='keepsake47-'+index;card.rotation.y=angle
 let taken=false
 card.visible=index===1
 const map=new T.TextureLoader().load(diary47.photos[index-1])
 map.colorSpace=T.SRGBColorSpace
 const w=index===1?.24:.167,h=index===1?.18:.223
 card.rotation.z=.066
 mesh(card,new T.PlaneGeometry(w+.018,h+.024),new T.MeshBasicMaterial({color:0xffefd6}),0,-.003,0)
 mesh(card,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),0,0,.001)
 return {
  get taken(){return taken},
  show(){card.visible=!taken},
  take(){
   if(taken||!card.visible)return
   taken=true;card.visible=false;rustle();diary47.collect(index-1)
  }
 }
}
