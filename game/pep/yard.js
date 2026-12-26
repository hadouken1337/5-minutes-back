// All dimensions in metres. X points right from the window, -Z into the courtyard.
const yard9=group(room)
for(const obj of [...windows9.children])if(obj.material===city9)windows9.remove(obj)
if(gfx9){
 const court=group(yard9,-.41,-.97,2.79)
 court.rotation.y=pi/2
 let seed=98761
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const lamps=[[-6,10.8,5.6],[6.9,14,5.1],[-19,8,5.8],[17,5,5.3]]
 const mat=color=>new T.MeshBasicMaterial({color,side:T.DoubleSide})
 const skyGeo=new T.SphereGeometry(49,42,38),skyColors=[]
 const coords=skyGeo.attributes.position
 for(let n=0;n<coords.count;n++){
  let t=Math.max(0,coords.getY(n)/49)
  skyColors.push(...new T.Color(0xf6a274).lerp(new T.Color(0x806789),Math.min(1,t*5.7)).lerp(new T.Color(0x182853),Math.min(1,t*2)).toArray())
 }
 skyGeo.setAttribute('color',new T.Float32BufferAttribute(skyColors,3))
 mesh(court,skyGeo,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide}),0,0,0)
 const solidY=group(court),steel=0x535360,black=0x192031
 const b=(x,y,d,w,h,l,c)=>box(solidY,x,y,-d,w,h,l,mat(c))
 function line(a,b,r,c,r2=r){
  const u=V(a[0],a[1],-a[2]),v=V(b[0],b[1],-b[2]),mid=u.clone().lerp(v,.5)
  const o=mesh(solidY,new T.CylinderGeometry(r2,r,u.distanceTo(v),7),mat(c),...mid.toArray())
  o.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize())
 }
 const asphalt=painted((g,w,h)=>{
  g.translate(w/2,h);g.scale(w/56,-h/32)
  function rect(x,y,l,d,c){g.fillStyle=c;g.fillRect(x,y,l,d)}
  function pool(x,y,r,color){
   const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'#0000')
   rect(x-r,y-r,r*2,r*2,grad)
  }
  rect(-28,0,56,32,'#4e503c')
  for(let i=0;i<3200;i++)pool(rnd()*56-28,rnd()*32,rnd()*.85,i%2?'#7b723c69':'#192e2488')
  rect(-28,2.1,56,3.8,'#525260');rect(-28,5.88,29,4.4,'#474853')
  rect(12,5,4,27,'#464654')
  g.beginPath();g.moveTo(-26,12);g.lineTo(-5,12);g.lineTo(3,17);g.lineTo(4,27)
  g.strokeStyle='#8c7965';g.lineWidth=.62;g.stroke()
  for(let i=0;i<140000;i++)rect(rnd()*56-28,rnd()*32,.02+rnd()*.07,.04,i%2?'#ffdab424':'#05061240')
  rect(-28,0,56,32,'#10193366')
  for(const [x,z] of lamps)pool(x,z,7,'#ffb456a2')
  for(let i=0;i<9;i++)pool(-.28-i*2.52,8.35,2.28,'#060615ed')
  for(const [x,z,r] of [[6,17,6],[-10,18,8],[0,16,5],[-10,1,6],[9,1,5]])pool(x,z,r,'#090d1bd9')
 },2048,1024)
 asphalt.colorSpace=T.SRGBColorSpace;asphalt.anisotropy=4
 flat(court,0,0,-16,56,32,new T.MeshBasicMaterial({map:asphalt}))
 for(let i=-26;i<26;i++){
  b(i,.05,2.1,.99,.14,.15,i%2?0xa29785:0x52847a)
  if(i<12||i>16)b(i,.045,i<1?10.3:5.94,.985,.12,.14,i%2?0xb1ae99:0x60988b)
 }
 // Transformer substation: blue utility doors, vents, painted fascia.
 b(-10.2,1.56,16,11,3.12,4.6,0xcac0a6)
 b(-10.2,3.18,16,11.38,.16,4.88,steel)
 b(-10.2,2.68,13.68,11,.17,.05,0x5389b5)
 for(let x of [-14,-10,-6]){
  b(x,1.39,13.64,1.42,2.78,.09,0x205d99)
  b(x,1.67,13.57,.22,.29,.02,0xffcf56)
  b(x+.56,1.1,13.55,.09,.045,.08,black)
  for(let n=0;n<6;n++)b(x,2.26+n*.075,13.58,1.24,.037,.04,black)
 }
 for(let x of [-12,-8]){
  b(x,.57,13.63,1.17,.77,.1,0x5589ac)
  for(let i=0;i<9;i++)b(x,.29+i*.069,13.56,1.06,.029,.035,black)
 }
 // Corrugated garages.
 for(let i=0;i<3;i++){
  const x=4.8+i*3.13,z=12.9+i*.65
  b(x,1.13,z+2.7,3.1,2.26,5.4,[0x868589,0x948b82,0x716966][i])
  for(let side of [-1,1]){
   b(x+side*.79,2.38,z+2.7,1.67,.09,5.69,0x663425).rotation.z=-side*.19
   b(x+side*.716,1.09,z-.049,1.41,2.16,.06,i===1?0x695343:0x575250)
   b(x+side*.12,1,z-.102,.045,.18,.07,black)
   b(x+side*.72,2.08,z-.104,1.39,.075,.05,steel);b(x+side*.04,1.08,z-.103,.074,2.16,.06,black);for(let y of [.37,1.73])b(x+side*1.35,y,z-.13,.21,.091,.08,black)
  }
  b(x,2.31,z+.1,2.18,.24,.21,steel)
  b(x,2.45,z+.1,1.2,.16,.22,steel)
 }
 for(let i=0;i<11;i++){
  const tire=mesh(solidY,new T.TorusGeometry(.273,.075,6,18),mat(0x363542),2+i%4*1.1,.072,-6.8-Math.floor(i/4)*1.3+rnd()*.45)
  tire.rotation.x=1.44+rnd()*.35
 }
 // Distant flats with scattered lit windows.
 for(const x of [-19,0,19]){
  b(x,5.45,30,18.9,10.9,3,0x535777)
  for(let f=0;f<5;f++)for(let j=0;j<10;j++){
   const k=x+j*1.86-8.37,y=1.55+f*2.11
   const lit=rnd()<.42
   b(k,y,28.44,1.14,1.39,.14,lit?(rnd()<.7?0xffbe71:0xffe6b1):black).userData.lit=lit
   b(k,y,28.34,.046,1.4,.046,steel)
   if(j%4===0&&f)b(k,y-.55,28,1.68,.78,.85,0x696874)
  }
 }
 for(const s of [-1,1])b(s*25,4,15,2,8,30,0x45495b)

 // Parked cars face the apartment. Each cross-section describes a bonnet, cabin or boot.
 for(let i=0;i<9;i++){
  const car=group(solidY,-.28-i*2.52,0,-8.12)
  car.rotation.y=.095*(rnd()-.5)
  const paint=[0x91a6b0,0x697f92,0x242b3a,0xd1cdc9,0x3c4656,0xcac7c7,0x283244,0x5b393d,0x3a516c][i]
  const trim=(x,y,z,w,h,d,c)=>box(car,x,y,z,w,h,d,mat(c))
  const rows=[[-2,.72,.72],[-1.68,.87,.96],[-1.41,.84,i%2?1.13:1.41],[-.83,.77,1.51],[.23,.76,1.49],[.99,.84,.92],[1.84,.846,.783],[2.06,.723,.62]]
  const panel=(a,b,c,d,color)=>{
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...d],3))
   geo.setIndex([0,1,2,2,1,3]);geo.computeVertexNormals()
   mesh(car,geo,mat(color),0,0,0)
  }
  for(let j=1;j<rows.length;j++){
   const [z,w,h]=rows[j-1],[Z,W,H]=rows[j],t=Math.min(.86,h-.04),T1=Math.min(.86,H-.04)
   panel([-w,h,z],[w,h,z],[-W,H,Z],[W,H,Z],j===5||j===3?0x536488:paint)
   for(let s of [-1,1]){
    panel([s*w,h,z],[s*W,H,Z],[s*.88,t,z],[s*.88,T1,Z],j>2&&j<=5?0x263850:paint)
    panel([s*.88,t,z],[s*.88,T1,Z],[s*.84,.24,z],[s*.84,.24,Z],paint)
   }
  }
  trim(0,.42,2.035,1.51,.41,.075,paint);trim(0,.49,2.085,.84,.214,.038,black)
  trim(0,.276,2.11,.48,.116,.018,0x858597)
  trim(0,.226,0,1.65,.108,3.98,black)
  for(const s of [-1,1]){
   trim(.609*s,.55,2.088,.357,.14,.027,0x978e79)
   trim(.895*s,.945,.792,.205,.117,.161,paint)
   trim(.825*s,1.15,-.31,.064,.58,.082,black)
   for(const z of [-1.34,1.34]){
    for(const [rad,x,col] of [[.323,.82,black],[.191,.929,0x898686]]){
     mesh(car,new T.CylinderGeometry(rad,rad,.19,16),mat(col),s*x,.32,z).rotation.z=pi/2
    }
   }
  }
 }
 const flare=painted(g=>{
  const c=g.createRadialGradient(256,256,1,256,256,255)
  for(const [n,col] of [[0,'#fffada'],[.09,'#ffb255b0'],[.43,'#ff8b382c'],[1,'#ff812000']])c.addColorStop(n,col)
  g.fillStyle=c;g.fillRect(0,0,512,512)
 })
 const halo=new T.SpriteMaterial({map:flare,blending:T.AdditiveBlending,depthWrite:false,transparent:true})
 for(const [x,d,h] of lamps){
  line([x,0,d],[x,h,d],.108,0x969493,.058)
  line([x,h-.41,d],[x,h,d-1],.035,steel)
  b(x,h,d-1,.27,.12,.65,0xffd482).userData.lit=true
  const glow=new T.Sprite(halo);glow.position.set(x,h-.07,-d+1.24);glow.scale.setScalar(3.88);court.add(glow)
 }
 for(let s of [-1,1]){
  line([2.4+s*.6,0,18],[2.4,6.42,18],.089,0xa5a29a)
  for(let i=0;i<24;i++){
   const pt=n=>[2.4+s*n,6.27-.61*sin(n*pi/24),18-.3*n]
   line(pt(i),pt(i+1),.018,black)
  }
 }
 // Volumetric crowns made of intersecting clusters of individually drawn leaves.
 const foliage=painted(g=>{
  for(let i=0;i<2800;i++){
   const a=rnd()*pi*2,r=Math.sqrt(rnd())*242,x=256+r*cos(a),y=256+r*sin(a)
   if(r>183&&rnd()<.58)continue
   g.fillStyle=['#354139','#253932','#536043','#747343','#344736'][i%5]
   g.beginPath();g.ellipse(x,y,5+rnd()*14,4+rnd()*5,a+rnd(),0,2*pi);g.fill()
  }
 })
 foliage.colorSpace=T.SRGBColorSpace
 const leaves=new T.MeshBasicMaterial({map:foliage,alphaTest:.47,side:T.DoubleSide})
 const crowns=new T.InstancedMesh(new T.PlaneGeometry(),leaves,1300)
 const dummy=new T.Object3D()
 let count=0
 function crown(x,y,d,s){
  for(let j=0;j<3;j++){
   dummy.position.set(x,y,-d);dummy.rotation.set(rnd()*1.3-.65,j*1.04,rnd()*pi)
   dummy.scale.set(s,s*(.84+rnd()*.4),1);dummy.updateMatrix()
   crowns.setMatrixAt(count,dummy.matrix)
   crowns.setColorAt(count,new T.Color().setRGB(.28+rnd()*.36,.36+rnd()*.37,.5+rnd()*.48))
   count++
  }
 }
 for(let i=0;i<19;i++){
  let [x,d,h]=[[-3.61,15,7.3],[1.9,20,6.6],[10,18,11],[15,11,8],[-15,12,10],[-8,2,6],[9,1,7]][i]||[-24+4*(i-7),22+rnd()*5,5+rnd()*5]
  line([x,0,d],[x,h*.86,d],.174,0x3d342f,.054)
  for(let j=0;j<13;j++){
   const k=x+(rnd()-.5)*h*.54,z=d+(rnd()-.5)*h*.52,y=h*(.41+rnd()*.56)
   line([x,y*.61,d],[k,y,z],.072,0x372d2b,.019)
   crown(k,y,z,h*.325)
  }
 }
 for(let i=0;i<38;i++)crown((i-19)*1.24,.58,20+rnd()*2,2.53)
 for(let s of [-1,1])for(let i=0;i<12;i++)crown(s*(3.28+rnd()*4),.28+rnd()*.45,1.2+rnd()*.72,1.35)
 crowns.count=count;court.add(crowns)
 // Bake static dusk lighting and batch the whole street into one indexed mesh.
 const points=[],colors=[],indices=[],point=V(),normal=V(),nm=new T.Matrix3()
 court.remove(solidY);solidY.updateMatrixWorld(true)
 solidY.traverse(o=>{
  if(!o.isMesh)return
  const geo=o.geometry,pos=geo.attributes.position,offset=points.length/3
  nm.getNormalMatrix(o.matrixWorld)
  for(let j=0;j<pos.count;j++){
   point.fromBufferAttribute(pos,j).applyMatrix4(o.matrixWorld)
   normal.fromBufferAttribute(geo.attributes.normal,j).applyMatrix3(nm)
   points.push(...point.toArray())
   const color=o.material.color.clone()
   if(!o.userData.lit){
    const sky=.17+.29*Math.max(normal.y,0)+.084*Math.max(normal.z,0)
    color.multiply(new T.Color().setRGB(sky*.73,sky*.86,sky*1.29))
    for(const [x,d,h] of lamps){
     const dist=(x-point.x)**2+(d-1+point.z)**2+(h-point.y)**2

     const f=1.1/(1+.08*dist)**2
     color.r+=f*o.material.color.r;color.g+=f*.52*o.material.color.g;color.b+=f*.17*o.material.color.b
    }
   }
   colors.push(...color.toArray())
  }
  if(geo.index)for(const k of geo.index.array)indices.push(offset+k)
  else for(let j=0;j<pos.count;j++)indices.push(offset+j)
 })
 const batch=new T.BufferGeometry()
 batch.setAttribute('position',new T.Float32BufferAttribute(points,3))
 batch.setAttribute('color',new T.Float32BufferAttribute(colors,3));batch.setIndex(indices)
 mesh(court,batch,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}),0,0,0)

 // One instanced draw for the steelwork. Bent bars stand clear of the glass.
 const metal=new T.MeshStandardMaterial({color:0x685f54,roughness:.71,metalness:.22})
 const bars=[],up=V(0,1,0)
 function bar(p,q,r=.005){
  const v=q.clone().sub(p)
  bars.push(new T.Matrix4().compose(p.clone().lerp(q,.5),new T.Quaternion().setFromUnitVectors(up,v.clone().normalize()),V(r,v.length(),r)))
 }
 const seal=new T.MeshStandardMaterial({color:0x4c4945})
 for(const z of [1.4,4.18]){
  for(let side of [-1,1]){
   const edge=z+side*1.056
   box(yard9,-.35,1.59,edge,.17,1.58,.04,seal)
   box(yard9,-.34,1.59+side*.767,z,.15,.035,2.14,seal)
   bar(V(-.458,.84,edge),V(-.458,2.35,edge),.016)
   bar(V(-.458,1.59+side*.747,z-1.06),V(-.458,1.59+side*.747,z+1.06),.016)
  }
  box(yard9,-.245,1.59,z,.102,1.52,.092,white)
  box(yard9,-.245,1.59,z+.53,.099,.057,1.06,white)
  box(yard9,-.4,.777,z,.38,.034,2.18,seal)
  for(let i=-6;i<=6;i++){
   const k=z+i*.16
   bar(V(-.455,2.34,k),V(-.455,1.18,k))
   bar(V(-.455,1.18,k),V(-.486,.98,k))
   bar(V(-.486,.98,k),V(-.455,.84,k))
   for(let s of [-1,1]){
    bar(V(-.455,2.29,k),V(-.455,1.985,k+s*.08),.0025)
    bar(V(-.455,1.985,k+s*.08),V(-.455,1.69,k),.0025)
   }
  }
 }
 const grille=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,7),metal,bars.length)
 bars.forEach((m,i)=>grille.setMatrixAt(i,m));yard9.add(grille)
}
