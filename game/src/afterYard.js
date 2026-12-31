// The return uses the restored shore room. Only the new props and dialogue are added here.
let afterDacha8=globalThis.location?.hash==='#afterDacha'||location.pathname.endsWith('/Reunion.html')
let back47=afterDacha8||globalThis.location?.hash==='#after47'
const lines47=[
 ['back47a','Миша — Костян, я щас видел всё твоими глазами.',-2],
 ['back47b','Костян — Ты тоже это видел?',-3],
 ['back47c','Миша — В смысле тоже?',-2],
 ['back47d','Костян — Да мне эта хуйня уже который год снится.',-3],
 ['back47e','Пеп — Пацаны, а Гусь-то где?',-1]
]
let redHead47,redSpeech47
let afterCourt=false,courtReady=false,courtHead,courtStart=0,courtTurn=0
const courtLines=[
 ['court0','Миша — Ебать, Саня… Я теперь понял, как тебе тогда страшно было.',-2],
 ['court1','Саня — А вы, суки, ещё и на телефон снимали.',1],
 ['court2','Пеп — Да мы тебя поймать не могли!',-1],
 ['court3','Дэк — А нехуй было столько хуярить.',0],
 ['court4','Зёма — Сказал, блять, трезвенник.',2]
]
function courtModel(encoded,parent){
 const data=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)),length=new DataView(data.buffer).getUint32(12,true)
 const doc=JSON.parse(new TextDecoder().decode(data.subarray(20,20+length)))
 function bytes(i){const v=doc.bufferViews[i],o=28+length+v.byteOffset;return data.subarray(o,o+v.byteLength)}
 const url=URL.createObjectURL(new Blob([bytes(doc.images[0].bufferView)],{type:'image/png'}))
 const map=new T.TextureLoader().load(url,()=>URL.revokeObjectURL(url))
 map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const face=group(parent,0,1.148,.036)
 for(const node of doc.nodes.slice(1)){
  const g=new T.BufferGeometry(),head=['Head','Hair','Frames'].includes(node.name)
  const attr=doc.meshes[node.mesh].primitives[0].attributes
  for(const [key,name] of [['POSITION','position'],['NORMAL','normal'],['TEXCOORD_0','uv']]){
   const b=bytes(doc.accessors[attr[key]].bufferView)
   g.setAttribute(name,new T.BufferAttribute(new Float32Array(b.buffer,b.byteOffset,b.byteLength/4),key==='TEXCOORD_0'?2:3))
  }
  if(head)g.translate(0,-1.148,-.036)
  const mat=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:node.name==='Bulbs'?.29:.89})
  if(['Bulbs','Cord','Sockets','Brass'].includes(node.name)){
   const v=g.attributes.position
   for(let i=0;i<v.count;i++)v.setY(i,v.getY(i)-.12-.21*(v.getX(i)/3)**2)
  }
  if(node.name==='Bulbs'){
   mat.emissiveMap=map;mat.emissive.setHex(0xffffff);mat.emissiveIntensity=1.35
  }
  if(node.name==='Sweater'||node.name==='Sleeves'){
   mat.normalMap=rib;mat.normalScale=new T.Vector2(.29,.29)
   const v=g.attributes.position
   for(let i=0;i<v.count;i++){
    const x=v.getX(i),y=v.getY(i),z=v.getZ(i),sleeve=node.name==='Sleeves'
    const fold=Math.sin(93*y+22*x+13*z)*Math.exp(-(((y-(sleeve?.79:.69))/.093)**2))
    v.setZ(i,z+.005*fold);v.setX(i,x+Math.sign(x)*(.003*fold-(sleeve?.012:0)*T.MathUtils.smoothstep(y,.88,1.04)))
   }
   g.computeVertexNormals()
  }
  const obj=mesh(head?face:parent,g,mat,0,0,0);obj.name=node.name
 }
 return face
}
function startCourtReturn(){
 afterCourt=true
 startShore(true)
 nagLine=-1;nagEgg=true;rounds=5;reply=-1;actor=-1
 const man=group(home,2.32,0,-.94)
 man.scale.set(1.09,1,1);man.rotation.y=-1.54
 courtHead=courtModel(courtMedia[0],man)
 courtModel(courtMedia[1],home)
 eye.splice(0,3,-.15,1.51,.67);yaw=1.09;pitch=-.11
 if(back47){
  rounds=6;diary47.start();diary47.bits=3;diary47.syringe=true
  redHead47=restore47();redSpeech47=mouth08(redHead47)
  eye.splice(0,3,.04,1.51,.33);yaw=-.86;pitch=-.14
 }
 if(afterDacha8){
  reply=homeLines().length
  reunion08()
  return
 }
 Promise.all(homeLines().map(async ([key],i)=>{
  clips[key]=await ctx.decodeAudioData(Uint8Array.from(atob(courtMedia[i+(back47?7:2)]),c=>c.charCodeAt(0)).buffer)
 })).then(()=>{courtReady=true;nextReply=ctx.currentTime+.85})
}
function courtTick(){
 if(courtReady&&reply<0&&ctx.currentTime>=nextReply)nextLine()
 homeTick()
 const h=nagSeat.userData.head
 nagSeat.userData.expression?.(elapsed%4.3<.095?1:0,0)
 h.rotation.y=-.45+.06*Math.sin(elapsed*.67)
 h.rotation.x=.06+.025*Math.sin(elapsed*1.6)
 const u=ctx.currentTime-courtStart
 if(redHead47){
  const level=actor===-3?mouthLevel():0
  redSpeech47(level)
  const arm08=redHead47.parent.parent.getObjectByName('ElbowR')
  if(arm08){
   arm08.userData.rest08??=arm08.rotation.x
   arm08.rotation.x=arm08.userData.rest08+.14+.025*Math.sin(elapsed*1.6)-.16*level
  }
  redHead47.rotation.y=.17+.08*Math.sin(elapsed*.84)
  redHead47.rotation.x=.04+(actor===-3?.045:.012)*Math.sin(elapsed*6)
 }
 const nod=u>.38&&u<1.33?Math.sin((u-.38)*Math.PI/.95)**2:0
 courtHead.rotation.x=.04+.205*nod+.012*Math.sin(elapsed*1.9)
 courtHead.rotation.y+=(courtTurn-courtHead.rotation.y)*.055
 $('help').textContent=''
 if(reply<0)$('prompt').textContent=''
 if(back47&&!afterDacha8&&reply===homeLines().length)$('prompt').textContent='E — на дачу Костяна'
}

function enterKostya(){ location.replace(location.pathname+location.search+'#kostya');location.reload() }

function reunion08(){
 const sofa=nagSeat.parent
 const goose=summerGuests8(sofa,()=>new T.MeshStandardMaterial(),()=>{},Math.random,true)['гусь']
 goose.root.position.set(0,-.415,.19)
 for(const s of ['L','R']){
 const sign=s==='L'?1:-1
 goose.at('Thigh'+s).rotation.set(-1.51,0,sign*.15)
 goose.at('Shin'+s).rotation.x=1.48
 goose.at('Arm'+s).rotation.set(-.24,0,-sign*.04)
 goose.at('Elbow'+s).rotation.x=-.83
 }
 goose.body.rotation.x=.055
 goose.h.rotation.y=-.16
 eye.splice(0,3,-.25,1.56,2.29);yaw=.22;pitch=-.045
 home.traverse(o=>{
 if(['Bulbs','Cord','Sockets','Brass'].includes(o.name))o.visible=false
 if(o.isHemisphereLight){o.intensity=.44;o.color.setHex(0xffddd0)}
 if(o.isPointLight)o.intensity*=o.parent===home&&o.position.y===2.14?.035:.32
 })
 const glow=canvas2(128,128),g=glow.createRadialGradient(64,64,0,64,64,64)
 for(const [k,a] of [[0,1],[.14,.72],[.33,.24],[.65,.054],[1,0]])g.addColorStop(k,'rgba(255,255,255,'+a+')')
 glow.fillStyle=g;glow.fillRect(0,0,128,128)
 const map=new T.CanvasTexture(glow.canvas)
 const colors=[0xff2412,0xffa034,0xff132b,0xff4320,0xff1844,0xffb550,0x68dbe5,0xff1a16]
 const cable=new T.MeshStandardMaterial({color:0x231815})
 const anchors=[[-2.81,-2.81],[0,-2.81],[2.81,-2.81],[2.81,0],[2.81,2.31],[0,2.31],[-2.81,2.31],[-2.81,0]]
 const bulbs=new T.InstancedMesh(new T.SphereGeometry(.022,10,7),new T.MeshBasicMaterial(),88)
 const caps=new T.InstancedMesh(new T.CylinderGeometry(.013,.017,.041,8),cable,88)
 const halos=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),88)
 const m=new T.Matrix4(),ink=new T.Color()
 home.add(bulbs,caps,halos)
 anchors.forEach(([x,z],i)=>{
 const [u,w]=anchors[(i+1)%8]
 const path=t=>new T.Vector3(x+t*(u-x),2.29-.14*4*t*(1-t)-.09*Math.abs((x+t*(u-x))/2.81),z+t*(w-z))
 const line=new T.CatmullRomCurve3([0,.25,.5,.75,1].map(path))
 mesh(home,new T.TubeGeometry(line,18,.005,5,false),cable,0,0,0)
 for(let j=0;j<11;j++){
 const k=i*11+j,p=path((j+.5)/11)
 ink.setHex(colors[k%8]);caps.setMatrixAt(k,m.makeTranslation(p.x,p.y-.018,p.z))
 p.y-=.052
 bulbs.setMatrixAt(k,m.makeTranslation(p.x,p.y,p.z))
 bulbs.setColorAt(k,ink.clone().lerp(new T.Color(0xffffff),.69))
 halos.setMatrixAt(k,m.makeRotationY(x===u?Math.PI/2:0).scale(new T.Vector3(.37,.37,.37)).setPosition(p))
 halos.setColorAt(k,ink)
 }
 })
 for(const [x,z,c,power] of [[-2.38,-1.7,0xffb271,2.9],[-.65,-2.43,0xff5029,2.2],[1.68,-2.46,0xff2812,3.8],[2.37,-.43,0xff4025,2.8],[1.85,1.93,0xff622a,2.1],[-1.85,1.86,0xff7642,1.85]]){
 const l=new T.PointLight(c,power,4.35,1.65);l.position.set(x,2.015,z);home.add(l)
 }
}

