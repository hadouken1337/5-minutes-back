function summerGuests8(yard,weave,curve,random,onlyGoose=false){
 const pi=Math.PI,clamp=(v,l,h)=>Math.max(l,Math.min(v,h))
 // PORTRAITS
 assets['нагец лицо']=nabDetails.portrait
 assets.andrew='data:image/webp;base64,@@andrew.webp@@';assets.class=classPhoto
 // IMPORT RIG
 const load=s=>readPal(Uint8Array.from(atob(s),c=>c.charCodeAt(0))).root
 const pals={12:{root:load('@@Summer.glb@@')}}
 const models=['@@04-Track.glb@@','@@05-Denim.glb@@','@@02-Red.glb@@','@@03-Cap.glb@@','@@01-Shades.glb@@'].map((model,index)=>onlyGoose&&index!==1?null:load(model))
 // Tanker8.glb contains four rigid attachments in joint-local coordinates.
 function equipTanker(at,face){
 const cache=summerGuests8.uniform8??=(()=>{
 const bytes=Uint8Array.from(atob("@@Tanker8.glb@@"),c=>c.charCodeAt(0))
 const size=new DataView(bytes.buffer).getUint32(12,true)
 const doc=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+size)))
 function view(i){
 const b=doc.bufferViews[i],p=28+size+b.byteOffset
 return bytes.subarray(p,p+b.byteLength)
 }
 function attribute(i){
 const a=doc.accessors[i],data=view(a.bufferView).slice()
 const array=a.componentType===5123?new Uint16Array(data.buffer):new Float32Array(data.buffer)
 return new T.BufferAttribute(array,{VEC3:3,VEC2:2,SCALAR:1}[a.type])
 }
 const maps=doc.images.map(img=>{
 const url=URL.createObjectURL(new Blob([view(img.bufferView)],{type:img.mimeType}))
 const done=()=>URL.revokeObjectURL(url)
 const map=new T.TextureLoader().load(url,done,undefined,done)
 map.colorSpace=T.SRGBColorSpace;map.flipY=false;map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=4
 return map
 })
 const materials=doc.materials.map(({pbrMetallicRoughness:m})=>new T.MeshStandardMaterial({
 color:new T.Color().fromArray(m.baseColorFactor),map:maps[m.baseColorTexture?.index]||null,
 roughness:m.roughnessFactor,metalness:m.metallicFactor,side:T.DoubleSide,vertexColors:true}))
 materials[0].color.multiplyScalar(1.24);materials[1].color.multiplyScalar(1.34)
 const layers=[]
 for(const node of doc.nodes)for(const part of doc.meshes[node.mesh].primitives){
 const geo=new T.BufferGeometry()
 for(const [key,i] of Object.entries(part.attributes))geo.setAttribute(({POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv',COLOR_0:'color'})[key],attribute(i))
 geo.setIndex(attribute(part.indices))
 layers.push({name:node.name,geo,mat:materials[part.material]})
 }
 const rubber=materials[2].clone();rubber.vertexColors=false;rubber.roughness=.97;rubber.color.setHex(0x101010)
 return {layers,rubber}
 })()
 const hat=group(face,0,.094,.003)
 for(const name of ['Chest','ArmL','ArmR','Helmet']){
 const joint=name==='Helmet'?hat:at(name)
 if(joint!==hat)for(const child of [...joint.children])if(child.isMesh&&child.name!=='neck8')child.removeFromParent()
 for(const layer of cache.layers.filter(part=>part.name===name)){
 const item=mesh(joint,layer.geo,layer.mat,0,0,0)
 item.name='Tanker8 '+name;item.castShadow=item.receiveShadow=true
 }}
 const chest=at('Chest'),lead=new T.CatmullRomCurve3(Array.from({length:6},(_,i)=>new T.Vector3(-.12,.64-i*.06,.022)))
 const wire=mesh(chest,new T.TubeGeometry(lead,18,.0026,5,false),cache.rubber,0,0,0)
 wire.frustumCulled=false
 const path=lead.points,up=new T.Vector3(1,0,0),b=new T.Vector3(),n=new T.Vector3(),d=new T.Vector3()
 const {position,normal}=wire.geometry.attributes
 hat.userData.updateLead=()=>{
 wire.visible=hat.parent===face
 if(!wire.visible)return
 chest.worldToLocal(hat.localToWorld(path[0].set(-.129,-.039,-.012)))
 const start=path[0]
 path[1].copy(start);path[1].x-=.013;path[1].y-=.068;path[1].z+=.048
 path[2].set(-.138,.476,.106);path[3].set(-.127,.356,.137)
 path[4].set(-.084,.294,.141);path[5].set(-.066,.329,.135)
 for(let i=0;i<=18;i++){
 const a=lead.getPoint(i/18),t=lead.getTangent(i/18)
 n.crossVectors(t,up).normalize();b.crossVectors(t,n)
 for(let j=0;j<=5;j++){
 const angle=j*pi*.4,k=i*6+j
 d.copy(n).multiplyScalar(cos(angle)).addScaledVector(b,sin(angle))
 normal.setXYZ(k,d.x,d.y,d.z);position.setXYZ(k,a.x+.0026*d.x,a.y+.0026*d.y,a.z+.0026*d.z)
 }}
 position.needsUpdate=normal.needsUpdate=true
 }
 return hat
 }

 const guests={}
 for(const [j,name] of ['костян','пеп','андрюха','гусь','саня','дэк','зёма','нагец','серёга'].entries()){
 if(onlyGoose&&j!==3)continue
 const slot=[2,0,4,1,3,4,0,3,1][j],body=models[slot].clone(),at=n=>body.getObjectByName(n)
 const root=group(yard,0,0,0);root.add(body)
 const h=at('Head');h.clear()
 const skin=summerShirt({userData:{model:body,h,summer:[]}},slot)
 skin.shirt.color.setHex([0xffffff,0x434956,0x9e5947,0x446958,0xebd2a0,0x424355,0x918c78,0xb7bdca,0x587590][j])
 at('Pelvis').children[0].material=skin.shorts
 let face
 if(j===0){
 face=group(h,0,0,0)
 const map=new T.TextureLoader().load(assets.red[0]);map.flipY=false;map.colorSpace=T.SRGBColorSpace
 const geo=new T.BufferGeometry()
 for(const [key,value] of Object.entries(assets.red[1])){
 const bytes=Uint8Array.from(atob(value),c=>c.charCodeAt(0))
 geo.setAttribute(({POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv'})[key],new T.BufferAttribute(new Float32Array(bytes.buffer),key==='TEXCOORD_0'?2:3))}
 mesh(face,geo,new T.MeshStandardMaterial({map,roughness:.79}),-.009,0,0)
 face.userData.speak=mouth08(face)
 }
 else if(j===8){face=courtModel(courtMedia[0],new T.Group());h.add(face)}
 else if(j===1){face=originalHead(h);face.children[0].position.x-=pepShift;face.children[0].material.map.colorSpace=T.SRGBColorSpace}
 else if(j===6)face=globalPortrait8(h,false,true)
 else face=portrait3(h,false,j===2?4:false,name)
 face.position.set(0,j===1?.033:j===8?-.097:.018,.006)
 if(j===1){face.rotation.y=-.32;face.position.x=-.018;face.children[0].material.roughness=.95}
 if(j===0)face.rotation.y=.095
  // Neck start
 const neckSkin=new T.MeshStandardMaterial({color:j===2?0x935e47:0xa87558,roughness:.89})
 // Let the collar end follow the chest, independently of head pitch.
 const neck=egg(h.parent,h.position.x,h.position.y-.081,h.position.z,.061,.095,.057,neckSkin)
 if(j===2){h.position.y+=.023;face.position.y+=.012}
 if(j===3)h.position.y+=.008
 if(j===8)face.position.y+=.013
 // Neck end
 if(j===2){
 for(let s of [-1,1]){
 const ring=mesh(face,new T.TorusGeometry(.034,.0028,6,26),0x241d19,.039*s,0,.098)
 ring.scale.y=.74;ring.rotation.y=.27*s
 rod(face,[.072*s,0,.086],[s*.086,0,-.021],.003,0x201c15)}
 rod(face,[-.008,0,.108],[.008,0,.108],.003,0x241e1b)}
 if(!j){neck.name='neck8';skin.shorts.color.setHex(0x161718)}
 for(const side of ['L','R']){
 const f=at('Foot'+side)
 f.clear()
 rod(f,[0,.06,0],[0,-.094,.008],.045,new T.MeshStandardMaterial({color:0xb48060,roughness:.95}),.042)
 const sole=j?0x272531:0xe9e6da
 egg(f,0,-.128,.041,.070,.022,.146,sole)
 egg(f,0,-.084,.038,.063,.048,.132,j?skin.skin:0xffffff)
 if(j)curve([[-.057,-.115,.056],[0,-.044,.076],[.057,-.115,.056]],.018,skin.shirt,f)
 else for(let k=0;k<4;k++)cube(f,0,-.037,.018+k*.018,.082,.009,.009,0xd4cdc3)
 }
 body.position.y-=.036
 root.name=name;root.scale.setScalar([1.04,1.08,1.075,1.06,1.07,1.055,1.083,1.072,1.045][j])
 guests[name]={root,body,face,at,h,hat:j===0?equipTanker(at,face):null}
 }
 return guests
}
function globalPortrait8(p,b,z){return portrait3(p,b,z)}

