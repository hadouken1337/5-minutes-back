// Both windows sample one courtyard. Their original wall normals are opposite,
// so move the exterior between local window frames, never the player.
function midCourt(scene){
 const yard=group(scene,0,-3.45,0),batches=new Map(),tmp=new T.Object3D()
 let seed=812
 function rand(){return (seed=seed*16807%2147483647)/2147483647}
 const basic=(color,map)=>new T.MeshBasicMaterial({color,map:map||null,side:T.DoubleSide})
 const unit=new T.BoxGeometry(),pole=new T.CylinderGeometry(.74,1,1,8),leaf=new T.PlaneGeometry()
 function put(geo,mat,x,y,z,w,h,d,a=0,b=0,c=0){
  if(!batches.has(geo))batches.set(geo,new Map())
  const batch=batches.get(geo)
  if(!batch.has(mat))batch.set(mat,[])
  tmp.position.set(x,y,z);tmp.rotation.set(b,a,c);tmp.scale.set(w,h,d);tmp.updateMatrix()
  batch.get(mat).push(tmp.matrix.clone())
 }
 function box(...args){put(unit,...args)}
 function branch(m,a,b,r){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A)
  tmp.position.copy(A).lerp(B,.5);tmp.scale.set(r,v.length(),r)
  tmp.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());tmp.updateMatrix()
  if(!batches.has(pole))batches.set(pole,new Map())
  const batch=batches.get(pole);if(!batch.has(m))batch.set(m,[]);batch.get(m).push(tmp.matrix.clone())
 }
 const tex=(name,x,y)=>midMat(name,x,y).map
 const lawn=basic(0x697543,tex('sandMid',26,18)),road=basic(0x77747a,tex('sandMid',16,2)),path=basic(0xb19778,tex('sandMid',5,9))
 const panel=basic(0xa89888,tex('sandMid',1,1)),edge=basic(0x524f50),trim=basic(0x938e86),iron=basic(0x343a42),lit=basic(0xffc780),glass=[0x33394a,0x44495a,0x252838,0x555769].map(v=>basic(v))
 const wood=basic(0x985e3e),green=basic(0x26554c)
 box(lawn,0,-.11,-19,100,.2,48)
 for(let z of [-5,-23]){
 box(road,0,0,z,84,.05,5)
 for(let s of [-1,1])box(trim,0,.07,z+s*2.52,84,.14,.12)}
 for(let x of [-14,0,14])box(path,x,.02,-14,1.53,.036,13)
 box(path,0,.018,-11,52,.034,1.4)
 for(let k of [-1,0,1]){
 const X=(x,z)=>k?k*(25+z):x,Z=(x,z)=>k?x-15:z-29
 function block(m,x,y,z,w,h,d){box(m,X(x,z),y,Z(x,z),k?d:w,h,k?w:d)}
 for(let i=-10;i<=10;i++){
 let x=i*3.23
 for(let j=0;j<5;j++){
 let y=2.06+j*2.94
 block(panel,x,y,-.15,3.21,2.918,.3)
 block(edge,x,y,-.37,3.25,2.96,.12)
 block(trim,x,y,.045,1.81,1.58,.11)
 for(let s of [-1,1])block(rand()<.115?lit:glass[Math.floor(rand()*4)],x+.41*s,y,.107,.77,1.42,.022)
 block(trim,x,y-.8,.12,1.96,.075,.22)
 if(j&&i%3===1){
 block(edge,x,y-1.08,.56,2.97,.17,1.24)
 block(rand()<.6?trim:green,x,y-.62,1.12,2.88,.86,.12)
 for(let s of [-1,1])block(trim,x+1.4*s,y-.62,.56,.07,.86,1.1)
 if(rand()<.76){for(let h=-2;h<=2;h++)block(glass[(i+j+15)%4],x+h*.563,y+.56,1.12,.53,1.41,.044)
 block(trim,x,y+1.32,.56,2.92,.1,1.21)}
 }}
 block(edge,x,.29,0,3.23,.59,.22)
 if(i%5===0){block(green,x,1.17,.21,1.72,2.34,.23);block(trim,x,2.42,.72,2.5,.18,1.71);block(lit,x,2.18,.37,.31,.16,.09);block(trim,x,.09,.67,2.38,.18,1.39)}
 }}
 for(let [i,x] of [-14,-9,-4,2,8,14].entries()){
 let z=i%3===0?-22:-4.13,m=basic([0x763a35,0x5d6371,0xb7af9b,0x4e6378,0x814642,0x576453][i])
 box(m,x,.64,z,4.21,.68,1.73);box(glass[1],x+.1,1.14,z,2.39,.56,1.64)
 for(let q of [-1,1]){
 box(trim,x,.94,z+q*.87,3.98,.034,.036)
 box(m,x+.05,1.17,z+q*.841,.113,.52,.042)
 box(iron,x-.95,1.09,z+q*.927,.235,.094,.164)
 for(let a of [-1,1]){
 box(iron,x+a*.96,.69,z+q*.871,.032,.49,.018)
 box(trim,x+.65*a,.845,z+q*.887,.24,.048,.045)
 box(a===1?lit:wood,x+a*2.114,.765,z+q*.58,.076,.148,.326)}
 box(iron,x+.1,1.53,z+q*.691,2.18,.042,.044)};box(m,x+.1,1.46,z,2.42,.12,1.7)
 for(let s of [-1,1]){
 box(m,x+.13,1.16,z+s*.83,.09,.59,.04);box(iron,x+2.1*s,.43,z,.09,.18,1.75)
 for(let q of [-1,1]){box(trim,x+2.112*s,.76,z+q*.58,.07,.17,.39);put(pole,iron,x+s*1.32,.36,z+q*.816,.36,.25,.36,0,1.57)}}
 box(edge,x,.047,z,4.16,.012,1.82)}
 for(let x of [-6,3,11]){
 for(let j=0;j<6;j++)box(wood,x,j<3?.46:.64+(j-3)*.125,-9.6+(j<3?j*.15:0),2.2,.1,.127)
 for(let s of [-1,1])box(iron,x+s*.86,.31,-9.5,.072,.63,.36)
 put(pole,green,x+1.56,.36,-9.47,.26,.7,.26)
 branch(iron,[x,0,-12],[x,4.3,-12],.059);box(lit,x,4.28,-12,.34,.21,.33)}
 for(let s of [-1,1]){
 box(wood,-2+s*1.45,.19,-15,.14,.38,3);box(wood,-2,.19,-15+s*1.45,3,.38,.14)
 for(let q of [-1,1])branch(green,[3+s*1.48,0,-15+q],[3+s*1.48,2.6,-15],.063)
 branch(iron,[3+s*.39,2.6,-15],[3+s*.39,.55,-15],.022)}
 box(wood,3,.52,-15,.96,.12,.43);box(green,3,2.6,-15,3.18,.12,.125);box(path,-2,.26,-15,2.85,.13,2.85)
 const bark=basic(0xb3ada1,tex('birchMid',1,2)),brown=basic(0x493d36)
 const leaves=[0x80995b,0x475c35,0x50663c,0x344c31].map(c=>{let m=basic(c,tex('leafMid',1,1));m.alphaTest=.44;return m})
 function bush(x,y,z,d,n){for(let i=0;i<n;i++)put(leaf,leaves[i%4],x+(rand()-.5)*d,y+(rand()-.5)*d,z+(rand()-.5)*d,d*.92,d*.85,1,rand()*3,rand()*1.8-1,rand()*6)}
 for(let [i,x] of [-18,-11,-6,-2.36,3.7,8,14,20,-8,6,16,-14].entries()){
 let z=i<8?-8-rand():-19,mat=i%2?bark:brown
 branch(mat,[x,0,z],[x+.42,11,z],.234)
 for(let j=0;j<22;j++){
 let y=2.1+rand()*8,a=rand()*6.28,dx=cos(a)*(1+rand()*1.6),dz=sin(a)*2
 branch(mat,[x+.04*y,y,z],[x+dx,y+1.54+(i===4?1.84:0),z+dz],.066)
 bush(x+dx,y+1.72+(i===4?1.84:0),z+dz,1.65,9)}
 }
 for(let i=0;i<42;i++)bush(rand()*40-20,.69,-19-rand(),1.24,9)
 const halo=canvas2(128,128),grad=halo.createRadialGradient(64,64,1,64,64,64)
 grad.addColorStop(0,'#fff');grad.addColorStop(.33,'#ffffff82');grad.addColorStop(1,'#ffffff00')
 halo.fillStyle=grad;halo.fillRect(0,0,128,128)
 const map=new T.CanvasTexture(halo.canvas)
 for(let [x,z,w,d] of [[-6,-12,6,6],[3,-12,6,6],[11,-12,6,6],[-4,-4.13,7,3.4],[2,-22,7,3.4],[8,-4.13,7,3.4],[-6,-9.6,4,1.8],[3,-9.6,4,1.8],[11,-9.6,4,1.8]]){
 const lamp=z===-12
 const mat=new T.MeshBasicMaterial({map,transparent:true,opacity:lamp?.36:.9,depthWrite:false,color:lamp?0xffb665:0x100e13})
 if(lamp){const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,opacity:.38,color:0xffbe64,depthWrite:false,blending:T.AdditiveBlending}));sprite.position.set(x,4.29,z);sprite.scale.set(2,2,1);yard.add(sprite)}
 mesh(yard,new T.PlaneGeometry(w,d),mat,x,.058,z).rotation.x=-Math.PI/2}
 const shadowMat=new T.MeshBasicMaterial({map,transparent:true,opacity:.6,depthWrite:false,color:0x15151c})
 for(let x of [-18,-11,-6,-2.36,3.7,8,14,20])mesh(yard,new T.PlaneGeometry(7,5),shadowMat,x,.063,-8.6).rotation.x=-Math.PI/2
 for(let x of [-14,-9,-4,2,8,14])for(let q of [-1,1]){
 let z=x===-14||x===2?-22:-4.13
 box(iron,x+q*1.41,1.204,z,.54,.041,1.69,0,0,-q*.85)
 box(glass[1],x+q*1.41,1.225,z,.49,.038,1.59,0,0,-q*.85)
 for(let side of [-1,1])box(trim,x+q*1.41,1.245,z+side*.8,.58,.066,.059,0,0,-q*.85)}
 const wind=[]
 for(const [geo,batch] of batches)for(const [mat,items] of batch){
 const obj=new T.InstancedMesh(geo,mat,items.length)
 items.forEach((v,i)=>obj.setMatrixAt(i,v));yard.add(obj);if(geo===leaf)wind.push(obj)}
 const sky=new T.Mesh(new T.SphereGeometry(64,24,16),basic(0xffffff));yard.add(sky)
 const dome=sky.geometry.attributes.position,colors=[],horizon=new T.Color(0xffbb95),upper=new T.Color(0x788cba)
 for(let i=0;i<dome.count;i++){
 const h=Math.min(1,Math.max(0,(dome.getY(i)/64-.07)*2.65))
 horizon.clone().lerp(upper,h).toArray(colors,i*3)
 }
 sky.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 sky.material.vertexColors=true
 const evening=new T.Color(0xffdbc9),night=new T.Color(0x829ecf),tint=new T.Color()
 return (k,t,f)=>{yard.visible=f!==-1;yard.rotation.y=k?Math.PI:0;yard.position.set(k?14.72:0,-3.45,k?10.6:0)
 wind.forEach((o,i)=>o.position.x=.042*sin(t*1.75+i))
 tint.copy(evening).lerp(night,f)
 for(let batch of batches.values())for(let m of batch.keys()){m.userData.day??=m.color.clone();m.color.copy(m.userData.day);if(m!==lit)m.color.multiply(tint).multiplyScalar(.77-f*.51)}
 sky.material.color.set(0xffffff).lerp(night,f).multiplyScalar(.9-.69*f)}
}

// Merge only direct fixed meshes after the level finish pass has bevelled them.
// Keep animated hierarchies, shadows on cards, triggers and pickups independent.
function midStatic(scene,exclude){
 const batches=new Map()
 for(const o of scene.children){
 if(!o.isMesh||o.children.length||exclude.has(o)||o.isInstancedMesh||!o.visible)continue
 const m=o.material,g=o.geometry
 if(!m.isMeshStandardMaterial||m.transparent||m.emissive.getHex()||m.vertexColors||!g.index||!g.attributes.uv||g.morphAttributes.position)continue
 const k=[o.position.x<4.8?0:o.position.z<7?1:2,m.color.getHex(),m.map?.uuid,m.bumpMap?.uuid,m.roughness,m.metalness,m.side,+o.castShadow].join('/')
 if(!batches.has(k))batches.set(k,[])
 batches.get(k).push(o)
 }
 for(const items of batches.values()){
 if(items.length<3)continue
 const pos=[],norm=[],uv=[],index=[],v=new T.Vector3(),mat=new T.Matrix3()
 for(const o of items){
 o.updateMatrix();mat.getNormalMatrix(o.matrix)
 const g=o.geometry,a=g.attributes,offset=pos.length/3
 for(let i=0;i<a.position.count;i++){
 v.fromBufferAttribute(a.position,i).applyMatrix4(o.matrix).toArray(pos,pos.length)
 v.fromBufferAttribute(a.normal,i).applyNormalMatrix(mat).toArray(norm,norm.length)
 uv.push(a.uv.getX(i),a.uv.getY(i))}
 for(let i of g.index.array)index.push(i+offset)
 scene.remove(o)}
 const merged=new T.BufferGeometry()
 for(const [k,a,n] of [['position',pos,3],['normal',norm,3],['uv',uv,2]])merged.setAttribute(k,new T.Float32BufferAttribute(a,n))
 merged.setIndex(index)
 const o=new T.Mesh(merged,items[0].material)
 o.castShadow=items[0].castShadow;o.receiveShadow=true
 scene.add(o)
 }
}
