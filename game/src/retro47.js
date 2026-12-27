// The supplied rigid glTFs have one embedded atlas and non-indexed float attributes.
const people47={
 Parka:'@@Parka.glb@@',Plaid:'@@Plaid.glb@@',Black:'@@Black.glb@@',Courier:'@@Courier.glb@@',Ivory:'@@Ivory.glb@@'
}
const templates47=new Map()
function person47(parent,key,x,z,seated=false){
 if(!templates47.has(key)){
  const bytes=Uint8Array.from(atob(people47[key]),c=>c.charCodeAt(0))
  const size=new DataView(bytes.buffer).getUint32(12,true),offset=28+size
  const gltf=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+size)))
  const image=gltf.bufferViews[gltf.images[0].bufferView],start=offset+(image.byteOffset||0)
  const url=URL.createObjectURL(new Blob([bytes.subarray(start,start+image.byteLength)],{type:'image/png'}))
  const map=new T.TextureLoader().load(url,()=>URL.revokeObjectURL(url))
  map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=new T.MeshStandardMaterial({map,roughness:.89,side:T.DoubleSide})
  function node(id){
   const n=gltf.nodes[id]
   let part
   if(n.mesh==null)part=new T.Group()
   else{
    const geo=new T.BufferGeometry(),attrs=gltf.meshes[n.mesh].primitives[0].attributes
    for(const [name,attr,width] of [['position','POSITION',3],['normal','NORMAL',3],['uv','TEXCOORD_0',2]]){
     const a=gltf.accessors[attrs[attr]],view=gltf.bufferViews[a.bufferView]
     geo.setAttribute(name,new T.BufferAttribute(new Float32Array(bytes.buffer,offset+(view.byteOffset||0)+(a.byteOffset||0),a.count*width),width))
    }
    part=new T.Mesh(geo,mat)
   }
   part.name=n.name;part.position.fromArray(n.translation)
   for(const child of n.children||[])part.add(node(child))
   return part
  }
  templates47.set(key,node(0))
 }
 const p=templates47.get(key).clone()
 parent.add(p);p.position.set(x,0,z)
 const get=name=>p.getObjectByName(name)
 if(seated){
  p.position.y=.535-get('ThighL').position.y
  for(const s of ['L','R']){
   get('Thigh'+s).rotation.x=-1.52;get('Shin'+s).rotation.x=1.48
   get('Arm'+s).rotation.x=-.25;get('Elbow'+s).rotation.x=-.76
  }
 }
 return p
}

// Tileable finishes, with UVs in metres rather than stretched across a whole wall.
function finishes47(){
 let seed=437
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function material(kind,base,roughness,metalness=0){
  const g=canvas2(512,512)
  const fill=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  fill(base,0,0,512,512)
  g.globalAlpha=kind==='steel'?.13:kind==='peel'?.63:.36
  for(const size of [64,16,4,1]){
   for(let i=0;i<3800;i++)fill(rand()<.5?'#190e0809':'#fffbe609',rand()*512,rand()*512,size*rand(),size*rand())
  }
  g.globalAlpha=1
  if(kind==='wood'||kind==='boards'){
   for(let j=0;j<1750;j++){
    const y=rand()*512
    g.strokeStyle=rand()<.52?'#200b0529':'#ffce821c';g.beginPath()
    for(let i=0;i<=512;i+=8)g.lineTo(i,y+2*sin(.023*i+y*.1)+3*sin(i*.043)*sin(y*.17))
    g.stroke()
   }
   if(kind==='boards')for(let j=0;j<12;j++){
    fill('#170f0ae0',0,j*512/12,512,2);fill('#ffca7455',0,j*512/12+2,512,1)
    fill('#21140ee0',(j*193)%512,j*512/12,2,43)
   }
  }else if(kind==='tile'||kind==='floor'){
   const n=kind==='tile'?64:128
   for(let i=0;i<512;i+=n)for(let j=0;j<512;j+=n){
    fill(rand()<.5?'#13241416':'#ffffe711',i,j,n,n)
    fill('#20332d9a',i,j,n,2);fill('#20332d9a',i,j,2,n)
    fill('#eefae980',i+2,j+2,n-2,1);fill('#eefae980',i+2,j+2,1,n-2)
   }
  }else if(kind==='peel'){
   for(let i=0;i<118;i++){
    let x=rand()*512,y=rand()*512
    for(let j=0;j<48;j++){
     fill(j<10?'#c1b6a768':'#312c2465',x,y,rand()*5,rand()*4)
     x+=6*rand()-3;y+=rand()*4-1.6
    }
   }
  }else if(kind==='steel'){
   for(let j=0;j<800;j++)fill('#e5fff530',rand()*512,rand()*512,rand()*110,1)
  }
  const map=new T.CanvasTexture(g.canvas)
  map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return new T.MeshStandardMaterial({map,roughness,metalness,bumpMap:map,bumpScale:kind==='peel'?.021:.005})
 }
 const oak=material('wood','#804927',.54),boards=material('boards','#805137',.4)
 const steel=material('steel','#99a8a8',.34,.46),iron=material('peel','#414342',.65,.21)
 const tile=material('tile','#91aca2',.34),floor=material('floor','#607b79',.32)
 const plaster=material('peel','#a39983',.91),jade=material('peel','#49665f',.68)
 const concrete=material('peel','#726e64',.94),enamel=material('steel','#d7d9c9',.43,.08)
 const mats=new Set([oak,boards,steel,iron,tile,floor,plaster,jade,concrete,enamel])
 function mapScene(scene){
  scene.traverse(o=>{
   if(!o.isMesh||o.geometry.type!=='BoxGeometry'||!mats.has(o.material))return
   const {position,normal,uv}=o.geometry.attributes
   for(let i=0;i<uv.count;i++){
    const u=normal.getX(i)?position.getZ(i):position.getX(i)
    const v=normal.getY(i)?position.getZ(i):position.getY(i)
    uv.setXY(i,u/1.8+.5,v/1.8+.5)
   }
  })
 }
 return {oak,boards,steel,iron,tile,floor,plaster,jade,concrete,enamel,mapScene}
}
function furnishing47(scene,m){
 const {oak,steel,iron,plaster,jade,enamel}=m
 const b=(...args)=>cube(scene,...args),r=(...args)=>rod(scene,...args)
 const lit=c=>new T.MeshBasicMaterial({color:c})
 const shadow=canvas2(128,128)
 for(let i=64;i>1;i--){shadow.fillStyle='#130e0b07';shadow.beginPath();shadow.arc(64,64,i,0,Math.PI*2);shadow.fill()}
 const ao=new T.CanvasTexture(shadow.canvas)
 function shade(x,z,w,d,y=.012){
  const mat=new T.MeshBasicMaterial({map:ao,transparent:true,opacity:.85,depthWrite:false})
  mesh(scene,new T.PlaneGeometry(w,d),mat,x,y,z).rotation.x=-Math.PI/2
 }
 for(const a of [[0,3.44,2.4,4],[1,3.2,1.3,1.7],[-1.4,4.5,2.4,1.6],[2.43,5,2.6,1.5],[3.4,-12.6,3.5,5],[-3.65,-13.1,2.7,2],[-1.2,-7,4.5,6.6],[2.3,-7.3,5.3,4.9]])shade(...a)
 for(const s of [-1,1]){
  // Two recessed windows on each side, with a distant skyline behind the glass.
  const skyline=canvas2(1024,256)
  const sky=skyline.createLinearGradient(0,0,0,215)
  sky.addColorStop(0,'#86b4cc');sky.addColorStop(.6,'#e1ebdf');sky.addColorStop(1,'#faf1d5')
  skyline.fillStyle=sky;skyline.fillRect(0,0,1024,256)
  for(let layer=0;layer<2;layer++){
   for(let j=0;j<20;j++){
    const u=j*56-30*layer,y=125+layer*55+Math.round(32*sin(7*j+layer+s))
    skyline.fillStyle=layer?'#849eaa':'#b0c5c7'
    skyline.fillRect(u,y,49,220);skyline.fillRect(u+6,y-5,17,6)
    for(let k=0;k<4;k++)for(let row=y+6;row<256;row+=9){
     skyline.fillStyle=(j+row+k)%7?'#69809366':'#f6edd399'
     skyline.fillRect(u+4+k*11,row,6,5)
    }
   }
  }
  sheet(scene,s*4.84,2,4,16,5.5,skyline.canvas).rotation.y=-s*Math.PI/2
  b(s*4.49,.62,4,.2,1.24,8,m.tile)
  b(s*4.49,3.29,4,.2,.42,8,plaster)
  for(const [z,d] of [[.42,.84],[4,1.68],[7.58,.84]]){
   b(s*4.49,1.59,z,.2,.7,d,m.tile)
   b(s*4.49,2.51,z,.2,1.14,d,plaster)
   b(s*4.391,1.94,z,.06,.073,d,steel)
  }
  const pane=new T.MeshStandardMaterial({color:0xbfe9f8,transparent:true,opacity:.18,roughness:.16,depthWrite:false})
  for(const z of [2,6]){
   b(s*4.5,2.16,z,.018,1.84,2.32,pane).name='theatre-window'
   for(const dz of [-1.12,0,1.12])b(s*4.46,2.16,z+dz,.14,1.84,.08,enamel)
   for(const y of [1.28,2.56,3.04])b(s*4.46,y,z,.14,.08,2.32,enamel)
   b(s*4.35,1.24,z,.38,.07,2.49,enamel)
   b(s*4.36,2.05,z+.05,.06,.18,.025,steel)
   for(let k=0;k<5;k++)b(s*4.345,3.04-k*.075,z,.085,.014,2.34,enamel).rotation.z=s*.48
   light47(scene,s*3.92,2.4,z,0xc0e5ff,1.65,4.7)
  }
  b(s*4.42,.82,-12.5,.1,1.64,4.94,jade)
  b(s*4.39,1.65,-12.5,.05,.067,4.94,iron)
  for(const z of [-4.6,-7.8]){
   const x=s*4.25
   b(x,2.1,z,.16,.51,.24,oak)
   egg(scene,x-.16*s,2.16,z,.11,.21,.115,lit(0xffe6a3))
   r([x,1.97,z],[x-.16*s,1.97,z],.05,iron)
  }
  // Operating theatre cabinets with recessed glass fronts.
  const x=s*2.85
  b(x,1.13,.37,2.09,2.26,.59,enamel)
  for(let j=-1;j<=1;j++){
   const a=x+j*.676
   b(a,1.584,.679,.653,1.21,.042,steel)
   b(a,1.584,.707,.579,1.12,.025,0x243633)
   for(let k=0;k<3;k++){
    const y=1.04+k*.36
    b(a,y,.745,.58,.026,.13,steel)
    for(let n=-1;n<=1;n++){
     const px=a+.167*n,h=.135+.084*Math.abs(sin(n+3*k+j))
     r([px,y, .744],[px,y+h,.744],.054,n===0?0x704126:enamel)
     r([px,y+h,.744],[px,y+h+.032,.744],.043,0x486878)
    }
   }
   b(a,1.58,.82,.59,1.12,.012,new T.MeshStandardMaterial({color:0xbfe5df,transparent:true,opacity:.2,roughness:.13}))
   b(a,.52,.692,.646,.825,.06,enamel);b(a,.81,.74,.24,.036,.05,iron)
  }
  b(s*.852,1.25,.094,.084,2.5,.12,steel)
  b(s*.852,1.25,-.094,.084,2.5,.12,oak)
 }
 b(0,2.5,.09,1.78,.09,.13,steel)
 // Sterile trolley, monitor housing, gas cylinders and flexible leads.
 for(const x of [-1.76,-1.03,1.88,2.97])for(const s of [-1,1]){
  const z=(x<0?4.47:5)+s*.24
  r([x-.056,.102,z],[x+.056,.102,z],.096,iron)
  r([x,.11,z],[x,.3,z],.032,steel)
 }
 for(let j=0;j<3;j++){
  const y=.32+.238*j
  b(2.42,y,5.36,1.29,.214,.037,enamel)
  b(2.42,y+.032,5.4,.4,.037,.06,iron)
 }
 for(let j=0;j<6;j++){
  const x=1.94+j*.18
  r([x,1.062,4.92],[x,1.14,4.92],.058,j%2?0xefcc94:enamel)
 }
 for(let j=0;j<2;j++){
  const x=-2.21-j*.32
  r([x,.08,4.1],[x,1.21,4.1],.142,j?0x428e83:0x48758d)
  egg(scene,x,1.21,4.1,.142,.112,.142,steel)
  r([x,1.26,4.1],[x,1.45,4.1],.039,steel)
  r([x,1.425,4.1],[x,1.425,4.18],.078,enamel)
  b(x,1.44,4.264,.009,.054,.005,iron).rotation.z=j?.64:-.78
 }
 for(let j=0;j<14;j++)b(-1.39,.31+j*.023,4.818,.81,.009,.015,iron)
 for(let j=0;j<3;j++){
  const path=[[-1.68+j*.2,1.29,4.55],[-1.02,.58+j*.06,4.8],[-.55,.91,4.6],[-.38,1.35,3.91+j*.15]]
  mesh(scene,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a))),23,.009,6,false),[0xe9dddd,0x385453,0xe39c4f][j],0,0,0)
 }
 // Court panelling, recessed ceiling coffers, reading lamp and wall clock.
 for(let j=0;j<7;j++){
  const z=-.6-j*1.43
  b(0,3.422,z,9,.13,.145,oak)
  if(j%2===1){
   r([0,3.45,z],[0,2.99,z],.02,iron)
   r([0,2.94,z],[0,3.12,z],.31,lit(0xffda93),.16)
  }
 }
 for(let j=0;j<10;j++){
  const x=-2.19+j*.69
  b(x,1.71,-9.897,.65,3.36,.06,oak)
  b(x,1.65,-9.854,.58,2.86,.035,0x4e2c1c)
 }
 b(2.22,2.06,-9.78,2.16,2.63,.085,0x3e241e)
 for(let j=0;j<18;j++)b(1.23+j*.117,2.06,-9.705,.055,2.55,.085,oak)
 r([2.24,2.72,-9.65],[2.24,2.72,-9.51],.344,iron)
 r([2.24,2.72,-9.51],[2.24,2.72,-9.49],.306,enamel)
 for(let j=0;j<12;j++)b(2.24+.258*sin(j*.524),2.72+.258*cos(j*.524),-9.47,.014,.052,.014,iron).rotation.z=-j*.524
 for(const a of [.84,3.87])b(2.24+.098*sin(a),2.72+.098*cos(a),-9.45,.019,.212,.025,iron).rotation.z=-a
 r([3.42,1.48,-6.5],[3.42,1.89,-6.5],.024,0xb0905a)
 egg(scene,3.42,1.91,-6.5,.223,.118,.128,0x195441)
 b(3.42,1.836,-6.47,.32,.022,.19,lit(0xffde9c))
 light47(scene,3.42,1.73,-6.29,0xffac55,.76,1.8)
 // Cell plumbing and chipped paint, bunk rails, window reveal and moonlight.
 b(0,.41,-14.86,8.86,.82,.12,jade)
 for(const s of [-1,1]){
  b(s*2.74,1.226,-14.86,3.32,.82,.12,jade)
  for(const z of [-14.45,-10.78]){
   r([3.43+s*.711,0,z],[3.43+s*.711,1.44,z],.044,iron)
   for(const y of [.53,1.32])r([2.72,y,z],[4.14,y,z],.026,iron)
  }
  b(s*1.073,1.73,-14.77,.12,1.96,.28,m.concrete)
 }
 b(0,.803,-14.65,2.4,.124,.58,m.concrete)
 for(let j=0;j<2;j++){
  const x=-4.23+j*.205
  r([x,0,-13.62],[x,3.5,-13.62],.054,iron)
  for(let k=0;k<5;k++)r([x,k*.74,-13.62],[x,k*.74+.072,-13.62],.074,steel)
 }
 light47(scene,0,2.14,-14.18,0x6aabed,3.6,5)
 for(let j=-4;j<=4;j++){
  const strip=b(j*.31,.009,-13.29,.235,.006,2.98,new T.MeshBasicMaterial({color:0x87baff,transparent:true,opacity:.105}))
  strip.rotation.y=-.19;strip.position.x+=.29
 }
}

// Turned surfaces use a radius / height profile. The wall of the bowl folds back inside.
function turned47(p,profile,mat,x=0,y=0,z=0){
 const points=profile.map(([radius,height])=>new T.Vector2(radius,height))
 return mesh(p,new T.LatheGeometry(points,40),mat,x,y,z)
}
function cellFixtures47(scene,m){
 const ceramic=new T.MeshStandardMaterial({color:0xc9c5aa,roughness:.27,side:T.DoubleSide})
 const john=group(scene,-3.63,0,-13.15)
 const bowl=turned47(john,[[.001,.01],[.184,.01],[.193,.032],[.158,.085],[.112,.21],[.142,.268],[.222,.33],[.266,.436],[.26,.485],[.214,.49],[.206,.447],[.168,.367],[.082,.275],[.001,.275]],ceramic,.075)
 bowl.scale.x=1.37
 const seat=mesh(john,new T.TorusGeometry(.244,.029,12,56),m.enamel,.075,.504,0)
 seat.rotation.x=Math.PI/2;seat.scale.x=1.39
 egg(john,.075,.309,0,.158,.008,.109,0x293d39)
 rod(john,[-.14,.32,0],[-.424,.32,0],.103,ceramic)
 rod(john,[-.424,.26,0],[-.424,.77,0],.066,m.steel)
 rod(john,[-.42,.58,0],[-.42,.61,0],.085,m.iron)
 const tank=turned47(john,[[.001,.68],[.174,.68],[.218,.71],[.236,1.112],[.229,1.132],[.209,1.132],[.195,.745],[.001,.745]],ceramic,-.408)
 tank.scale.set(.74,1,1.32)
 const lid=group(john,-.409,1.132,0)
 turned47(lid,[[.001,0],[.244,0],[.25,.019],[.231,.046],[.001,.053]],ceramic).scale.set(.75,1,1.31)
 rod(lid,[0,.05,0],[0,.068,0],.039,m.steel)
 const file=group(scene,-4.04,1.095,-13.15)
 file.rotation.y=1.57
 const handle=turned47(file,[[.001,-.237],[.025,-.23],[.034,-.204],[.031,-.155],[.022,-.108],[.025,-.089],[.001,-.089]],m.oak)
 handle.rotation.z=-Math.PI/2
 rod(file,[-.11,0,0],[-.084,0,0],.025,m.steel)
 rod(file,[-.084,0,0],[.217,0,0],.017,0x889197,.009)
 for(let i=0;i<34;i++){
  const radius=.0165-i*.00023
  const ridge=mesh(file,new T.TorusGeometry(radius,.0016,5,12),0x384041,i*.0076-.06,0,0)
  ridge.rotation.y=1.38
 }
 return {lid,file}
}
function propKnife47(scene,m){
 // Keep the exchange and finger animation anchored at the middle of the grip.
 const grip=group(scene,0,0,0),p=group(grip,0,0,0)
 grip.name='cell-knife'
 p.rotation.x=Math.PI
 turned47(p,[[.001,-.096],[.023,-.095],[.025,-.081],[.019,-.041],[.021,.038],[.016,.065],[.017,.082],[.001,.082]],m.oak).scale.z=.69
 for(const y of [-.061,.026])rod(p,[0,y,-.017],[0,y,.017],.005,m.steel)
 egg(p,0,.078,0,.037,.008,.019,m.steel)
 const blade=new T.Shape()
 blade.moveTo(-.022,.08);blade.lineTo(-.022,.281)
 blade.quadraticCurveTo(.019,.234,.024,.09);blade.lineTo(.018,.08);blade.closePath()
 mesh(p,new T.ExtrudeGeometry(blade,{depth:.003,bevelSegments:3,bevelSize:.002,bevelThickness:.001}),m.steel,0,0,0)
 const edge=new T.QuadraticBezierCurve3(new T.Vector3(-.022,.281,.004),new T.Vector3(.019,.234,.004),new T.Vector3(.024,.09,.004))
 mesh(p,new T.TubeGeometry(edge,22,.0016,6,false),0xe2e6df,0,0,0)
 grip.visible=false
 return grip
}
function propSyringe47(scene,m){
 const p=group(scene,2.44,1.069,5.18)
 const clear=new T.MeshStandardMaterial({color:0xc9ebf2,transparent:true,opacity:.43,roughness:.19,depthWrite:false})
 const cylinder=(a,b,r,mat,end=r)=>rod(p,[a,0,0],[b,0,0],r,mat,end)
 cylinder(-.103,.084,.026,clear)
 cylinder(.084,.102,.026,m.enamel,.009)
 cylinder(.102,.123,.009,0x3e97aa,.006)
 cylinder(.123,.215,.0016,m.steel,.0005)
 cylinder(-.096,-.09,.042,m.enamel)
 cylinder(-.04,.08,.021,0x8dbeb8)
 cylinder(-.053,-.04,.023,0x24414a)
 cylinder(-.163,-.053,.009,0xe8eced)
 cylinder(-.167,-.159,.032,0x368bad)
 for(let i=0;i<17;i++)cube(p,-.085+i*.0096,.005,.026,.0018,i%4?.009:.019,.001,0x172d32)
 return p
}
