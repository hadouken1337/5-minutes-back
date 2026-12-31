// Metres, north at -Z. Origin is the north-west corner of the house.
 exploration?.dispose?.()
function enterDacha(){
 hq=true;ending=washing=-1;watchStart=null;elapsed=until=focus=0
 const yard=new T.Scene(),ch=chapter47('Дача',yard),H=2.9
 // Geometry uses local coordinates. Obstacles and interactions use world Z.
 const house=group(yard,0,0,2.15) // porch at 15.25, south fence at 16
 let scene=yard
 position47(-4,14.4,-.14,-.045)
 scene.background=new T.Color(0x101a33)
 scene.fog=new T.FogExp2(0x142344,.029)
 scene.add(new T.HemisphereLight(0xd9d3cf,0xae9080,.49))
 const moon=new T.DirectionalLight(0x9dbfff,.43)
 moon.position.set(-11,13,-26);scene.add(moon)
 if(renderer.shadowMap)renderer.shadowMap.enabled=true
 moon.castShadow=true;moon.shadow.mapSize.set(2048,2048)
 Object.assign(moon.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:.1,far:70})
 moon.shadow.camera.updateProjectionMatrix()
 moon.shadow.normalBias=.025;moon.shadow.bias=-.0002
 moon.shadow.autoUpdate=false;moon.shadow.needsUpdate=true
 const skyDome=mesh(scene,new T.SphereGeometry(74,48,32),new T.ShaderMaterial({
  side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;
  float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
  void main(){
   vec3 d=normalize(v);
   float dist=length(d-normalize(vec3(-11.,13.,-26.)));
   vec3 c=mix(vec3(.026,.05,.115),vec3(.001,.002,.013),smoothstep(.0,.68,d.y));
   vec3 grid=d*145.;
   float stars=step(.982,hash(floor(grid)))*(1.-smoothstep(.025,.16,length(fract(grid)-.5)));
   c+=stars*smoothstep(.04,.38,d.y)*.65;
   c+=vec3(.24,.44,.82)*(.26*exp(-dist*9.)+.52*exp(-dist*40.));
   c+=vec3(.83,.94,1.)*(1.-smoothstep(.029,.032,dist));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`
 }),0,0,0)
 let seed=143
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function texture(base,kind,scale){
  const g=canvas2(512,512)
  g.fillStyle=base;g.fillRect(0,0,512,512)
  const boards=['oak','pine','siding','steel','tile','panel'].includes(kind)
  if(boards){
   const h=kind==='tile'?128:kind==='panel'?64:32
   for(let i=0;i<512;i+=h){
    g.fillStyle='rgba(56,24,12,'+rnd()*.12+')';g.fillRect(0,i,512,h)
    g.fillStyle='#37241526';g.fillRect(0,i,512,2)
    g.fillStyle='#ffffff23';g.fillRect(0,i+2,512,2)
    if(kind==='oak'||kind==='pine'){
     for(let j=0;j<90;j++){
      g.fillStyle=rnd()<.5?'#541e0817':'#fff0c51c'
      g.fillRect(rnd()*512,i+rnd()*h,rnd()*170,1)
     }
     g.fillStyle='#32180350';g.fillRect(rnd()*512,i,1,h)
     g.beginPath();g.ellipse(70+rnd()*370,i+16,4+rnd()*10,2,0,0,Math.PI*2);g.fill()
    }
    if(kind==='tile')for(let j=i%256?0:-64;j<512;j+=128){
     g.fillStyle='#3936359c';g.fillRect(j,i,3,h)
     g.fillStyle='#ffffff36';g.fillRect(j+3,i,2,h)
    }
   }
  }
  for(let i=0;i<36000;i++){
   g.fillStyle=rnd()<.5?'#ffffff19':'#230f0920'
   if(kind==='grass')g.fillStyle=rnd()<.5?'#36421563':'#c3c76155'
   g.fillRect(rnd()*512,rnd()*512,kind==='grass'?3:1,kind==='grass'?6:2)
  }
  const map=new T.CanvasTexture(g.canvas)
  map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const m=new T.MeshStandardMaterial({map,roughness:.82})
  m.userData={scale,vertical:['pine','steel','panel'].includes(kind)}
  return m
 }
 function weave5(base,ink,type,scale=1){
 const g=canvas2(512,512)
 g.fillStyle=base;g.fillRect(0,0,512,512)
 g.strokeStyle=ink;g.fillStyle=ink
 for(let j=0;j<512;j+=64){
 if(type==='check'){g.fillRect(j,0,6,512);g.fillRect(0,j,512,6);g.fillRect(j+10,0,1,512);g.fillRect(0,j+10,512,1)}
 if(type==='wood')for(let i=0;i<64;i++){
 g.globalAlpha=rnd()*.4;g.beginPath();for(let x=0;x<=512;x+=8)g.lineTo(x,j+i+3*sin(x*Math.PI/128+i*.08));g.stroke()}
 for(let i=0;i<512;i+=64){
 if(type==='quilt'){g.save();g.translate(i,j);g.rotate(.7854);g.strokeRect(-22.6,-22.6,45.2,45.2);g.restore()}
 if(type==='fruit'||type==='bud'){
 g.save();g.translate(i+32,j+32);g.rotate(rnd()*6)
 if(type==='fruit'){g.fillStyle=['#bc4723','#d78c33','#92943e'][Math.floor(rnd()*3)];g.beginPath();g.arc(0,0,19,0,7);g.fill();g.fillStyle='#ffedb9';g.fillRect(-10,-8,4,7)}
 for(let l=0;l<5;l++){g.rotate(1.257);g.fillStyle=type==='fruit'?'#616226':ink;g.beginPath();g.ellipse(0,type==='fruit'?20:6,3,7,.6,0,7);g.fill()}
 g.restore()}
 }}
 for(let i=0;i<512;i++){g.fillStyle=i%2?'#ffffff10':'#3927190c';g.fillRect(i,0,1,512);g.fillRect(0,i,512,1)}
 const map=new T.CanvasTexture(g.canvas);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping
 const m=new T.MeshStandardMaterial({map,roughness:type==='wood'?.48:.89})
 m.userData={scale,vertical:type==='wood'};return m
 }
 const walnut=weave5('#915734','#401c10','wood'),linen=weave5('#efe6da','#c0a88522','linen'),sage5=weave5('#9aab89','#45553977','quilt'),plaid=weave5('#9d6956','#40251888','check'),blue=weave5('#566780','#eddaba66','check'),rose=weave5('#f4dec6','#ac728888','bud'),tobacco=weave5('#ad7245','#593d2633','quilt')
 function pad5(x,y,z,w,h,d,m){
 const geo=new T.SphereGeometry(1,28,18),p=geo.attributes.position
 const sh=t=>Math.sign(t)*Math.pow(Math.abs(t),.27)
 for(let i=0;i<p.count;i++){
 const a=sh(p.getX(i)),v=sh(p.getY(i)),c=sh(p.getZ(i))
 p.setXYZ(i,a*w/2,(v-.16*(1-a*a)*(1-c*c)*Math.max(0,v))*h/2,c*d/2)}
 geo.computeVertexNormals();return mesh(scene,geo,m,x,Y+y,z)
 }
 function tube5(points,r,m,parent=scene){
 return mesh(parent,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),20,r,7,false),m,0,0,0)
 }
 function folds(parent,x,y,z,w,h,m,n=10){
 const geo=new T.PlaneGeometry(w,h,n*10,12),p=geo.attributes.position
 for(let i=0;i<p.count;i++){
 const u=p.getX(i)/w,v=p.getY(i)/h
 p.setXYZ(i,u*w*(1-.12*v),v*h+.009*sin(u*51),.038*sin(u*6.283*n+.37*v)+.008*sin(u*37+v))}
 geo.computeVertexNormals();m.side=T.DoubleSide;return mesh(parent,geo,m,x,y,z)
 }
 const curtain5=weave5('#dfbe93','#97532133','check'),lace=weave5('#fff6de','#98734faa','bud')
 lace.transparent=true;lace.opacity=.24;lace.depthWrite=false
 
 const oak=texture('#ab7950','oak',2.4),pine=texture('#db9552','pine',2),side=texture('#e6ded2','siding',2.7)
 const steel=texture('#8b9994','steel',2),panel=texture('#f2e7d8','panel',2.8),tile=texture('#999490','tile',1.65)
 const grass=texture('#759048','grass',2.8),wood=0x66371f,cream=0xf6ebd9,iron=0x373432
 const glass=new T.MeshStandardMaterial({color:0xb1deea,transparent:true,opacity:.22,roughness:.14,depthWrite:false,side:T.DoubleSide})
 const litPane=new T.MeshBasicMaterial({color:0xffcb82,transparent:true,opacity:.16,depthWrite:false,blending:T.AdditiveBlending})
 const glow=new T.MeshBasicMaterial({color:0xfff2c2})
 const blocks=[],doors=[]
 let Y=0
 function block(x,z,w,d,y=Y){blocks.push([x,z+scene.position.z,w/2+.18,d/2+.18,y])}
 const checkWall=weave5('#9cabb2','#626f7930','check'),budWall=weave5('#ead2bc','#9d735238','bud'),geoWall=weave5('#eedcc3','#bd88482c','quilt'),bathWall=texture('#dce5ed','tile',1.18)
 function b(x,y,z,w,h,d,m){
  if(m===panel)m=Y===H?(x<5.84?(z<5.25?checkWall:rose):geoWall):z>=7&&x<7.5?budWall:z>4.1&&z<7&&x<7.5?bathWall:linen
  const o=cube(scene,x,Y+y,z,w,h,d,m)
  if(m.userData?.scale){
   const uv=o.geometry.attributes.uv,{scale,vertical}=m.userData
   for(let i=0;i<24;i++){
    const u=uv.getX(i)*(i<8?d:w)/scale,v=uv.getY(i)*(i>=8&&i<16?d:h)/scale
    uv.setXY(i,vertical?v:u,vertical?u:v)
   }
  }
  return o
 }
 function solid(x,z,w,h,d,m){block(x,z,w,d);return b(x,h/2,z,w,h,d,m)}
 function bar(x,y,z,X,F,Z,r,m,r2=r){return rod(scene,[x,y+Y,z],[X,F+Y,Z],r,m,r2)}
 const halo=canvas2(128,128),gradient=halo.createRadialGradient(64,64,0,64,64,64)
 for(const [r,a] of [[0,1],[.12,.52],[.35,.15],[1,0]])gradient.addColorStop(r,'rgba(255,255,255,'+a+')')
 halo.fillStyle=gradient;halo.fillRect(0,0,128,128)
 const bloom=new T.SpriteMaterial({map:new T.CanvasTexture(halo.canvas),color:0xffb358,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 function shine(x,y,z,size){
  const sprite=new T.Sprite(bloom)
  sprite.scale.set(size,size,1);sprite.position.set(x,Y+y,z);scene.add(sprite)
 }
 const rays=canvas2(256,256)
 for(let i=0;i<256;i++)for(let j=0;j<256;j++){
 const u=i-128,v=j-128;rays.fillStyle='rgba(255,230,191,'+Math.max(0,(1-Math.hypot(u,v)/128)**3*(.36+.19*sin(Math.atan2(v,u)*27)))+')';rays.fillRect(i,j,1,1)}
 const wash=new T.MeshBasicMaterial({map:new T.CanvasTexture(rays.canvas),depthWrite:false,transparent:true,blending:T.AdditiveBlending})
 function bulb(x,z,h=2.72,power=4.4){
 egg(scene,x,Y+h,z,.23,.106,.23,glow)
 for(let i=0;i<24;i++)egg(scene,x+.197*sin(i*.2618),Y+h-.034,z+.197*cos(i*.2618),.025,.045,.025,glow)
 mesh(scene,new T.PlaneGeometry(3,3),wash,x,Y+h+.054,z).rotation.x=1.57
 bar(x,h+.035,z,x,2.8,z,.228,iron)
 light47(scene,x,Y+h-.43,z,z===5.58?0xfff6e8:0xffdeb9,power*.98,5.55)
 }
 // Glass lantern with a metal shade and corner stays.
 function lantern(name,x,z,h,power,reach){
  bar(x,h-.19,z,x,h+.15,z,.129,glow,.15)
  bar(x,h+.15,z,x,h+.29,z,.245,iron,.067)
  bar(x,h-.23,z,x,h-.18,z,.13,iron,.175)
  for(const s of [-1,1])for(const t of [-1,1])
   bar(x+s*.11,h-.19,z+t*.11,x+s*.125,h+.16,z+t*.125,.011,iron)
  shine(x,h,z,2.55)
  light47(scene,x,Y+h-.26,z,0xffbc68,power,reach).name=name
 }
 // Walls with real openings. A door swings about its jamb.
 function wall(axis,k,a,end,holes=[],m=panel,outer=false,height=2.8){
  const along=axis==='x'
  function piece(p,q,y,h,mat,th=.12,off=0){
   const c=(p+q)/2
   return along?b(c,y,k+off,q-p,h,th,mat):b(k+off,y,c,th,h,q-p,mat)
  }
  function section(p,q,lo,hi){
   if(q-p<.001)return
   piece(p,q,(hi+lo)/2,hi-lo,m)
   if(outer)piece(p,q,(hi+lo)/2,hi-lo,side,.035,outer*.077)
   if(!lo)piece(p,q,.045,.09,wood,.145)
  }
  function stop(p,q){
   if(q>p)block(along?(p+q)/2:k,along?k:(p+q)/2,along?q-p:.12,along?.12:q-p)
  }
  for(const [c,width,type,sill=.92,head=2.28] of holes){
   const l=c-width/2,r=c+width/2,win=type==='window',top=win?head:2.17,base=win?sill:0
   const middle=(top+base)/2,span=top-base
   section(a,l,0,height);stop(a,l);section(l,r,top,height)
   const frame=win?cream:wood
   if(win){
    section(l,r,0,sill);stop(l,r)
    piece(l,r,middle,span,glass,.016)
    if(outer)piece(l,r,middle,span,litPane,.012,outer*.024)
    piece(l-.06,r+.06,sill,.07,cream,.32)
    piece(c-.025,c+.025,middle,span,cream,.12)
   }
   for(const p of [l,r])piece(p-.04,p+.04,middle,span,frame,.19)
   piece(l-.04,r+.04,top,.09,frame,.19)
   if(type==='door'||type==='interior'){
    const interior=type==='interior'
    const pivot=group(scene,along?l:k,Y,along?k:l)
    const angle=along?0:-Math.PI/2
    pivot.rotation.y=angle
    cube(pivot,width/2,1.07,0,width-.06,2.14,.065,interior?0xd4c4a8:0x542a1b)
    for(const s of [-1,1]){
     for(const y of [.53,1.58])cube(pivot,width/2,y,s*.04,width-.25,.82,.025,interior?cream:wood)
     egg(pivot,width-.16,1,s*.075,.055,.05,.06,0xd3af65)
    }
    doors.push({pivot,angle,swing:interior?-1:1,x:along?c:k,z:(along?k:c)+scene.position.z,y:Y,along,width,open:false,t:0})
   }
   a=r
  }
  section(a,end,0,height);stop(a,end)
 }
 function roof(x,z,w,d,y,h){
  const len=Math.hypot(w/2,h)
  for(const s of [-1,1]){
   const angle=-s*Math.atan2(h,w/2)
   b(x+s*w/4,y+h/2,z,len+.28,.14,d+.55,0x523939).rotation.z=angle
   for(let i=-d/2;i<=d/2;i+=.42)b(x+s*w/4,y+h/2+.08,z+i,len+.22,.04,.034,0x774844).rotation.z=angle
   for(let j=0;j<14;j++)b(x,y+h*(j+.5)/14,z+s*d/2,w*(1-(j+.5)/14),h/14,.11,side)
  }
 }
 b(0,-.12,0,90,.18,90,grass)
 // Leave room for the porch and a path around the larger house.
 b(0,1,-14,32,2,.08,steel);b(0,1,16,32,2,.08,steel)
 for(const x of [-16,16])b(x,1,1,.08,2,30,steel)
 for(let i=-16;i<=16;i+=2){
  for(const z of [-14,16])b(i,1,z,.075,2.1,.12,iron)
  if(i>=-14)for(const x of [-16,16])b(x,1,i,.12,2.1,.075,iron)
 }
 // South-facing view from the bath path: pale double gates and a wicket.
 const zinc=texture('#d8dfe0','steel',2.2)
 for(const x of [-5.42,-3.22,-1.58]){
  const w=x===-1.58?1.02:2.16
  b(x,1,15.91,w,1.94,.075,zinc)
  for(const s of [-1,1]){
   const X=x+s*w/2
   b(X,1,15.85,.039,1.96,.052,0x897864)
   for(const t of [-1,1])bar(X,1+t*.66,15.81,X-s*.26,1+t*.9,15.81,.017,iron)
  }
  for(const y of [.1,1,1.9])b(x,y,15.82,w,.045,.04,cream)
 }
 b(-4.32,1,15.76,.36,.065,.09,iron)
 for(const x of [-6.56,-2.12,-1])b(x,1,15.84,.086,2.1,.1,iron)
 for(const x of [-11.3,-.5])for(const y of [.57,1.84])b(x,y,15.93,x===-.5?.95:9.4,.046,.046,cream)
 // Neighbour's brick gable beyond the gate.
 const brick=canvas2(256,256)
 brick.fillStyle='#827063';brick.fillRect(0,0,256,256)
 for(let row=0;row<16;row++)for(let j=-1;j<6;j++){
  brick.fillStyle=['#dcc6aa','#e2ceb8','#cfb99f'][(row+j+4)%3]
  brick.fillRect(48*j+24*(row%2),16*row,46,14)
 }
 const masonry=new T.CanvasTexture(brick.canvas)
 masonry.colorSpace=T.SRGBColorSpace;masonry.wrapS=masonry.wrapT=T.RepeatWrapping;masonry.repeat.set(4,3)
 b(-4.1,2.5,23,7,5,7,new T.MeshStandardMaterial({map:masonry}))
 for(const x of [-7.46,-.74])b(x,2.5,19.44,.27,5,.16,0x994e39)
 b(-4.1,3.38,19.43,7.14,.14,.18,0x8c4936)
 roof(-4.1,23,7.1,7.12,5,2.31)
 // Gravel apron narrows into a bordered strip aimed at the porch.
 const gravel=texture('#8b8987','gravel',1.45)
 const gravelCtx=gravel.map.image.getContext?.('2d')
 if(gravelCtx)for(let i=0;i<43000;i++){
  gravelCtx.fillStyle=i%2?'#362f2a66':'#e9dfd85e'
  gravelCtx.fillRect(rnd()*512,rnd()*512,1+rnd()*5,1+rnd()*4)
 }
 const pathEdges=[[-4,-10.78,-9.12],[-.35,-9.28,-7.62],[3.6,-7.8,0],[16,-7.8,0]]
 for(let i=1;i<pathEdges.length;i++){
  const [z,l,r]=pathEdges[i-1],[Z,L,R]=pathEdges[i]
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute([l,0,z,L,0,Z,R,0,Z,r,0,z],3))
  geo.setAttribute('uv',new T.Float32BufferAttribute([l,z,L,Z,R,Z,r,z].map(v=>v/1.45),2))
  geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals()
  mesh(scene,geo,gravel,0,0,0)
  for(const [a,c] of [[l,L],[r,R]]){
   if(a===0&&c===0)continue
   b((a+c)/2,.013,(z+Z)/2,.09,.078,Math.hypot(c-a,Z-z),0xd6cdbc).rotation.y=Math.atan2(c-a,Z-z)
  }
 }
 scene=house
 b(3.75,-.03,12,7.5,.06,2,tile)
 // Ground floor. Clear room dimensions have grown, furniture stays in metres.
 const W=13.5,D=11
 b(W/2,-.055,D/2,W,.11,D,oak)
 wall('x',0,0,W,[[1.47,1.78,'window'],[8.86,1.55,'window']],panel,-1)
 wall('x',D,0,W,[[3,1.76,'window'],[9.25,1.16,'door']],panel,1)
 wall('z',0,0,D,[[1.65,1.65,'window'],[5.43,1.34,'window']],panel,-1)
 wall('z',W,0,D,[[2.1,1.4,'window'],[8.95,1.7,'window']],panel,1)
 wall('x',4.1,0,W,[[9.25,1.28]])
 wall('x',7,0,7.5)
 wall('z',7.5,4.1,D,[[6,1.1,'interior'],[9.46,1.1,'interior']])
 wall('z',10.6,4.1,D,[[7.32,1.16]])
 b(10.5,-.05,12.05,6,.1,2.1,oak)
 wall('z',7.5,D,13.1,[[12.05,1.4]],side)
 wall('z',W,D,13.1,[[12.05,1.38,'window']],side)
 wall('x',13.1,7.5,W,[[10.5,4.8,'window']],side)
 b(10.5,2.69,12.15,6.45,.16,2.56,0x50342b)
 // C stair in plan: both open ends face west. Enter the short south arm
 // heading east, turn north along the east wall, leave the north arm westward.
 const cx=12.05,cz=2.04,inner=.38,outer=1.37,foot=11.15,exitX=10.55
 const lower=3,bend=8,upper=5,rise=H/(lower+bend+upper)
 const whiteFrame=0xf5ebd6
 function post(x,z,lo,hi){
  b(x,(lo+hi)/2,z,.06,hi-lo,.06,whiteFrame)
 }
 function plank([x,z],[X,Z],y,Y2,h,d,m){
  const length=Math.hypot(X-x,Z-z)
  const o=b((x+X)/2,(y+Y2)/2,(z+Z)/2,Math.hypot(length,Y2-y)+.018,h,d,m)
  o.rotation.set(0,-Math.atan2(Z-z,X-x),Math.atan2(Y2-y,length),'YXZ')
 }
 // Project radial divisions onto the two rectangular edges. The corner
 // boundaries are at 45 and 135 degrees, so no triangle is left uncovered.
 function corner(a,r){
  const u=Math.sin(a),v=Math.cos(a),k=r/Math.max(u,Math.abs(v))
  return [cx+u*k,cz+v*k]
 }
 const edges=[]
 for(let i=0;i<lower;i++){
  const x=foot+(cx-foot)*i/lower
  edges.push([[x,cz+inner],[x,cz+outer]])
 }
 for(let i=0;i<=bend;i++){
  const a=Math.PI*i/bend
  edges.push([corner(a,inner),corner(a,outer)])
 }
 for(let i=1;i<=upper;i++){
  const x=cx-(cx-exitX)*i/upper
  edges.push([[x,cz-inner],[x,cz-outer]])
 }
 for(let i=0;i<edges.length;i++){
  const [a,c]=edges[i],y=i*rise
  post(...a,Math.max(0,y-.1),y+.94)
  if(i===edges.length-1)break
  const [d,e]=edges[i+1],shape=new T.Shape()
  shape.moveTo(...a);shape.lineTo(...c);shape.lineTo(...e);shape.lineTo(...d);shape.closePath()
  const geo=new T.ExtrudeGeometry(shape,{depth:.054,bevelEnabled:false})
  const uv=geo.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)/2.4,uv.getY(j)/2.4)
  mesh(scene,geo,oak,0,y+rise,0).rotation.x=Math.PI/2
  plank(a,c,y+.066,y+.066,.143,.035,pine)
  for(const [p,q] of [[a,d],[c,e]]){
   plank(p,q,y+rise-.09,y+rise-.09,.076,.064,whiteFrame)
   post(...p,Math.max(0,y-.104),y+rise-.06)
  }
  for(const h of [.48,.87])plank(a,d,y+h,y+h+rise,.158,.052,oak)
 }
 // Outer guard on the lower run and the upstairs landing.
 function guard(p,q,y,Y2){
  post(...p,y,y+.94);post(...q,Y2,Y2+.94)
  for(const h of [.48,.87])plank(p,q,y+h,Y2+h,.16,.052,oak)
 }
 const south=cz+outer,north=cz-outer
 guard([foot,south],[cx,south],0,lower*rise)
 guard([cx,south],[cx+outer,south],lower*rise,(lower+2)*rise)
 guard([exitX,cz-inner],[exitX,south],H,H)
 guard([exitX,north],[cx,north],H,(lower+bend)*rise)
 function slab(x,z,w,d){
  b(x,H-.05,z,w,.1,d,oak)
  b(x,H-.11,z,w,.02,d,cream)
 }
 slab(exitX/2,D/2,exitX,D)
 slab((exitX+W)/2,(south+D)/2,W-exitX,D-south)
 slab((exitX+W)/2,north/2,W-exitX,north)
 block(exitX,(cz-inner+south)/2,.05,south-cz+inner,H)
 block((foot+W)/2,south,W-foot,.05,0)
 block((exitX+cx)/2,north,cx-exitX,.05,H)
 for(const y of [0,H])block((exitX+cx+inner)/2,cz,cx+inner-exitX,inner*2,y)
 // Folding airer under the high west end.
 for(const z of [ .25,.88]){
  for(const s of [-1,1])bar(11.25+s*.58,0,z,11.25-s*.49,.96,z,.014,cream)
  bar(10.61,.96,z,11.88,.96,z,.016,cream)
 }
 for(let i=0;i<8;i++){
  const x=10.68+i*.16
  bar(x,.96, .25,x,.96,.88,.009,cream)
  if(i%2)b(x,.73,.56,.038,.49,.54,[0x485d88,0xb7b9b6,0x762f2a,0x324965][(i-1)/2])
 }
 b(W,H-.05,(north+south)/2,.12,.11,south-north,panel)
 b(13.38,4.23,.47,.12,.29,.2,wood)
 egg(house,13.28,4.23,.47,.096,.156,.095,glow)
 shine(13.16,4.23,.47,.92)
 light47(house,12.95,4.14,.55,0xffd49a,2.3,4.35)
 for(const i of [lower,lower+bend/2,lower+bend]){
  post(...edges[i][0],0,i*rise)
 }
 // Porch ceiling, front door and outside of the west-facing opening.
 bulb(9.25,11.86,2.49,2.3)
 b(7.21,2.56,12.05,.63,.064,.08,iron)
 lantern('house-entry',6.99,12.05,2.27,5.8,5.7)
 bulb(3.71,5.58);bulb(12.04,7.85);bulb(9.23,2.5,2.72,2.8)
 bulb(1.54,1.14,2.7,2.7);bulb(3.8,1.82);bulb(7,2.09);bulb(9.25,7.4);bulb(3.3,8.9)
 function chair(x,z,a,plastic=false){
  const p=group(scene,x,Y,z),m=cream
  p.rotation.y=a;block(x,z,.43,.43)
  cube(p,0,.446,0,.46,.075,.46,plastic?m:0xb38a5c)
  for(const s of [-1,1]){
   for(const t of [-1,1])rod(p,[s*.22,0,t*.22],[s*.17,.44,t*.17],.026,m)
   rod(p,[s*.19,.45,-.18],[s*.19,.92,-.25],.025,m)
   if(plastic){
    rod(p,[s*.22,.48,.15],[s*.22,.66,.15],.023,m)
    cube(p,s*.22,.67,-.03,.06,.05,.44,m)
   }
  }
  for(const y of (plastic?[.81]:[.61,.73,.85]))rod(p,[-.19,y,-.232],[.19,y,-.232],.019,m)
 }
 function cabinet(x,z,w,h,d,show=false,face=1){
 solid(x,z,w,h,d,walnut)
 const f=z+face*d/2
 for(let s of [-1,1]){
 const k=show?.56:h
 b(x+s*w/4,k/2,f,w/2-.022,k-.05,.035,walnut)
 bar(x+s*.06,k*.44,f+face*.043,x+s*.06,k*.66,f+face*.043,.012,0xd4ac70)
 }
 if(!show)return
 b(x,(h+.56)/2,f,w-.07,h-.59,.025,0x382117)
 for(let s of [-1,1])b(x+s*(w/2-.024),h/2,f+.07,.05,h,.16,walnut)
 for(let j=0;j<4;j++){
 const y=.58+j*(h-.55)/4
 b(x,y,f+.08,w,.027,.165,walnut)
 for(let k=0;k<3;k++){
 const u=x+w*(k-1)/4,v=f+.083
 if((j+k)%4===0)continue
 if(k===1&&j%2)for(let l=0;l<4;l++)bar(u,y+.02+l*.026,v,u,y+.042+l*.026,v,.066,cream,.079)
 else if(j===0||j===2&&k===1)for(let l=0;l<3;l++)b(u+l*.04-.045,y+.127,v,.036,.218+.015*l,.11,[0x485849,0x823326,0xb98043][l])
 else {bar(u,y+.02,v,u,y+.114,v,.009,cream);bar(u,y+.103,v,u,y+.206,v,.024,glass,.059);bar(u,y+.02,v,u,y+.027,v,.041,cream)}
 }}
 b(x,(h+.55)/2,f+.171,w-.07,h-.59,.012,glass)
 tube5([[x-w*.41,h-.43,f+.184],[x,h-.13,f+.184],[x+w*.41,h-.43,f+.184]],.009,wood)
 }
 function bed(x,z,w,d,dir){
  solid(x,z,w,.3,d,wood)
  b(x,.38,z,w,.2,d,cream)
 const cover=Y===0?sage5:z>6?rose:x<2?plaid:blue
 pad5(x,.388,z,w,.23,d,cream)
 pad5(x-dir*.19,.488,z+(dir?0:.18),w-(dir?.32:0)+.07,.145,d-(dir?0:.32)+.06,cover)
 for(const s of (Math.min(w,d)<1.25?[0]:[-1,1]))pad5(x+(dir?dir*(w/2-.31):s*.35),.576,z+(dir?s*.35:-d/2+.28),dir?.48:.67,.19,dir?.68:.46,cream)
 b(x+(dir?dir*w*.5:0),.37,z+(dir?0:-d*.5),dir?.09:w,.74,dir?d:.09,walnut)
 }
 function sofa(x,z){
  const couch=group(scene,x,Y,z)
  couch.name='dacha-living-sofa'
  block(x,z,2.64,1.08)
  // Repeating jacquard rosettes with a flecked pile.
  const cloth=canvas2(256,256)
  cloth.fillStyle='#a77a57';cloth.fillRect(0,0,256,256)
  for(let i=0;i<=2;i++)for(let j=0;j<=2;j++){
   cloth.save();cloth.translate(i*128,j*128)
   for(let k=0;k<8;k++){
    cloth.rotate(Math.PI/4)
    cloth.fillStyle='#60351f78';cloth.beginPath();cloth.ellipse(0,30,11,25,.32,0,Math.PI*2);cloth.fill()
    cloth.fillStyle='#f6d29b88';cloth.beginPath();cloth.ellipse(2,34,5,17,.32,0,Math.PI*2);cloth.fill()
   }
   cloth.restore()
  }
  let grain=92
  for(let i=0;i<22000;i++){
   grain=Math.imul(grain,1664525)+1013904223|0
   cloth.fillStyle=grain<0?'#2812093c':'#ffe6b435'
   cloth.fillRect(grain&255,(grain>>>16)&255,1,2)
  }
  const map=new T.CanvasTexture(cloth.canvas)
  map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace
  const fabric=new T.MeshStandardMaterial({map,roughness:.96,bumpMap:map,bumpScale:.0015})
  const leather=new T.MeshStandardMaterial({color:0x502918,roughness:.46})
  // Inflate each panel, drawing the upholstery in at the buttons.
  function pad(X,y,Z,w,h,d,m,tilt=0,tuft=false){
   const geo=new T.BoxGeometry(2,2,2,tuft?40:12,tuft?24:8,10)
   const {position:p,uv,normal}=geo.attributes
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i),c=p.getZ(i)
    const r=.5/Math.pow(a**6+b**6+c**6,1/6)
    let depth=c*d*r
    if(tuft&&c<0)depth+=.05*Math.exp(-80*(Math.abs(a)-.45)**2-12*b*b)
    p.setXYZ(i,a*w*r,b*h*r,depth)
    uv.setXY(i,uv.getX(i)*(normal.getX(i)?d:w)*2.3,uv.getY(i)*(normal.getY(i)?d:h)*2.3)
   }
   geo.computeVertexNormals()
   const part=mesh(couch,geo,m,X,y,Z)
   part.rotation.x=tilt
   return part
  }
  pad(0,.2,0,2.54,.26,.93,leather)
  pad(0,.61,.37,2.37,.89,.24,leather)
  for(const s of [-1,1]){
   for(const t of [-1,1])rod(couch,[s*1.14,0,t*.38],[s*1.12,.15,t*.36],.05,wood,.066)
   pad(s*1.17,.41,-.03,.29,.57,.97,leather)
   pad(s*1.17,.69,-.04,.31,.2,.99,leather,-.11)
   pad(s*1.17,.69,-.538,.21,.115,.024,wood)
   for(let k=0;k<5;k++)egg(couch,s*1.17,.3+k*.065,-.515,.013,.013,.009,0xb8894d)
  }
  for(const X of [-.68,0,.68]){
   pad(X,.405,-.13,.683,.24,.81,fabric,.045)
   pad(X,.748,.224,.69,.58,.285,fabric,.2,true)
   pad(X,1.07,.29,.697,.31,.355,fabric,.14)
   for(const s of [-1,1])egg(couch,X+s*.153,.768,.13,.024,.024,.016,leather)
   const seam=[]
   for(let i=0;i<40;i++){
    const a=i*Math.PI/20,u=Math.cos(a),v=Math.sin(a),r=(u**6+v**6)**(-1/6)
    seam.push(new T.Vector3(X+.342*r*u,.405-.018*r*v,-.13+.405*r*v))
   }
   mesh(couch,new T.TubeGeometry(new T.CatmullRomCurve3(seam,true),48,.006,6,true),0x6a4328,0,0,0)
  }
 }
 const rug=canvas2(1536,832)
 rug.fillStyle='#9c8657';rug.fillRect(0,0,1536,832)
 function scroll5(x,y,r,n){
 rug.save();rug.translate(x,y);rug.scale(r,r)
 for(let j=0;j<n;j++){
 rug.rotate(6.283185/n);rug.beginPath();rug.moveTo(0,0);rug.bezierCurveTo(.44,.62,-.28,.65,0,1);rug.bezierCurveTo(.25,.68,-.46,.4,0,0)
 rug.fillStyle=j%2?'#685538':'#50452c';rug.fill();rug.strokeStyle='#e7c585';rug.lineWidth=.024;rug.stroke()
 rug.beginPath();rug.arc(.13,.7,.073,0,6.29);rug.stroke()
 }rug.restore()}
 for(let y=92;y<780;y+=36)for(let x=92;x<1480;x+=36)scroll5(x,y,18,6)
 for(let k=0;k<8;k++){rug.strokeStyle=['#48341e','#dbc486','#796139'][k%3];rug.lineWidth=7;let d=[4,12,19,25,66,73,81,87][k];rug.strokeRect(d,d,1536-2*d,832-2*d)}
 for(let x=46;x<1500;x+=38)for(let y of [46,786])scroll5(x,y,19,9)
 for(let y=84;y<770;y+=38)for(let x of [46,1490])scroll5(x,y,19,9)
 for(let r of [296,212,136,68])scroll5(768,416,r,24)
 for(let i=0;i<220000;i++){rug.fillStyle=i%2?'#fff5b534':'#39180826';rug.fillRect(rnd()*1536,rnd()*832,2,2)}
 const rugMap=new T.CanvasTexture(rug.canvas);rugMap.colorSpace=T.SRGBColorSpace;rugMap.anisotropy=8
 const oriental=new T.MeshStandardMaterial({map:rugMap})
 b(6.61,.009,1.98,5.67,.014,2.38,oriental)
 b(9.12,.009,7.4,4.7,.014,1.65,oriental).rotation.y=1.57
 sofa(6.67,3.48)
 for(const x of [5.55,7.79])cabinet(x,.29,.88,1.97,.46,true)
 block(6.67,.27,1.31,.42)
 b(6.67,.17,.27,1.31,.33,.42,walnut);b(6.67,.545,.27,1.34,.056,.47,walnut)
 for(let s of [-1,1])b(6.67+s*.62,.43,.27,.055,.23,.42,walnut)
 b(6.67,.385,.31,.71,.084,.33,iron)
 b(6.67,1.985,.105,.94,.52,.06,0xcf984b)
 const sky5=canvas2(300,152);sky5.fillStyle='#9facb3';sky5.fillRect(0,0,300,152)
 for(let i=0;i<300;i++){sky5.fillStyle='#495440';sky5.fillRect(i,63+sin(i*.042)*13-rnd()*19,1,63);sky5.fillStyle='#738886';sky5.fillRect(i,98+sin(i*.03)*8,1,70)}
 sheet(scene,6.67,1.985,.14,.86,.454,sky5.canvas)
 for(let j=0;j<9;j++)egg(scene,5.55+.118*sin(2.4*j),1.25+.14*cos(2.4*j),.706,.036,.052,.009,0x628345).rotation.z=j
 for(let j=0;j<2;j++)b(7.84,2.03+j*.12,.34,.34,.11,.25,j?wood:cream)
 bar(5.54,2.4,.07,5.54,2.4,.149,.209,wood);bar(5.54,2.4,.149,5.54,2.4,.16,.177,cream)
 for(let i=0;i<12;i++)b(5.54+.15*sin(i*.524),2.4+.15*cos(i*.524),.166,.013,.028,.01,iron).rotation.z=-i*.524
 bar(5.54,2.4,.17,5.62,2.5,.17,.009,iron);bar(5.54,2.4,.17,5.47,2.36,.17,.009,iron)
 const shirt5=weave5('#19181b','#111','linen')
 folds(scene,6.37,.823,3.535,.48,.51,shirt5,4)
 pad5(6.37,1.045,3.66,.48,.08,.32,shirt5)
 for(let i=0;i<3;i++)b(6.36,.92-i*.046,3.49,.18,.036,.012,[0x8e2124,cream,0x253575][i])
 b(6.67,.64,.32,.38,.16,.17,iron);b(6.67,1.1,.35,1.23,.74,.1,iron);b(6.67,1.1,.406,1.17,.68,.02,0x13181b)
 const porcelain=new T.MeshStandardMaterial({color:0xf8fcff,roughness:.22})
 const chrome=new T.MeshStandardMaterial({color:0xbac6cc,metalness:.45,roughness:.24})
 // Profiles are half-width, half-depth, corner radius and elevation.
 function molded(parent,x,z,profile,m=porcelain){
  const verts=[],faces=[],ring=36
  for(const [w,d,r,y] of profile){
   for(let corner=0;corner<4;corner++){
    const x=(corner===0||corner===3?1:-1)*(w-r),z=(corner<2?1:-1)*(d-r)
    for(let j=0;j<=8;j++){
     const a=(corner+j/8)*Math.PI/2
     verts.push(x+r*Math.cos(a),y,z+r*Math.sin(a))
    }
   }
  }
  for(let i=ring;i<verts.length/3;i++){
   const n=(i+1)%ring?i+1:i+1-ring
   faces.push(i-ring,i,n,n,n-ring,i-ring)
  }
  const center=verts.length/3
  verts.push(0,profile[profile.length-1][3],0)
  for(let j=0;j<ring;j++)faces.push(center,center-ring+(j+1)%ring,center-ring+j)
  const shell=new T.BufferGeometry()
  shell.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  shell.setIndex(faces);shell.computeVertexNormals()
  return mesh(parent,shell,m,x,0,z)
 }
 function sink(x,z,w,facing,m){
  molded(scene,x,z,[[w-.05,.18,.09,.81],[w,.235,.12,.934],[w-.01,.23,.115,.96],
   [w-.055,.187,.11,.96],[w-.08,.165,.105,.94],[w-.13,.113,.09,.837],[.09,.075,.07,.83]],m)
  bar(x,.83,z,x,.839,z,.033,chrome)
  const rear=z-facing*.26
  bar(x,.89,rear,x,1.19,rear,.023,chrome)
  bar(x,1.18,rear,x,1.18,z,.02,chrome)
  bar(x,1.18,z,x,1.132,z,.022,chrome)
  bar(x,1.02,rear,x+.093,1.06,rear,.014,chrome)
 }
 // Six kitchen units, with the fridge at the sofa end.
 const sage=0xc6cab0
 b(2.05,1.19,4.02,3.94,.61,.025,tile)
 for(let i=0;i<6;i++){
  const x=.425+i*.65
  solid(x,3.74,.646,.81,.56,wood)
  b(x,.447,3.437,.633,.788,.04,oak)
  b(x,.735,3.404,.235,.026,.037,iron)
  if(i!==2)b(x,.864,3.704,.65,.1,.66,cream)
  else for(const s of [-1,1])b(x,.864,3.704+s*.283,.65,.1,.094,cream)
  b(x,1.886,3.858,.648,.813,.34,wood)
  b(x,1.886,3.67,.63,.79,.045,sage)
  b(x,1.896,3.644,.526,.668,.014,0xa4ad91)
  b(x,1.896,3.635,.498,.639,.01,sage)
  const handle=x+(i%2?-.245:.245)
  bar(handle,1.55,3.608,handle,1.72,3.608,.012,chrome)
 }
 b(2.05,2.31,3.839,3.94,.052,.398,oak)
 b(2.05,1.47,3.78,3.89,.025,.048,glow)
 sink(1.725,3.67,.375,-1,chrome)
 b(3.025,.925,3.7,.61,.024,.56,iron)
 for(let i=0;i<4;i++){
  const x=2.88+(i%2)*.29,z=3.57+(i>>1)*.26
  bar(x,.938,z,x,.95,z,.108,chrome)
  bar(x,.95,z,x,.958,z,.092,iron)
 }
 b(3.025,.419,3.404,.565,.53,.04,iron)
 b(3.025,.401,3.38,.47,.35,.018,0x151b20)
 bar(2.79,.641,3.34,3.26,.641,3.34,.019,chrome)
 for(let i=0;i<4;i++)bar(2.83+i*.13,.773,3.41,2.83+i*.13,.773,3.36,.033,chrome)
 solid(4.41,3.705,.73,1.96,.65,0xdedbcf)
 for(const [y,h] of [[.692,1.32],[1.658,.567]]){
  b(4.41,y,3.354,.724,h,.072,cream)
  bar(4.67,Math.max(y,1.04),3.284,4.67,Math.max(y,1.04)+.24,3.284,.017,chrome)
 }
 // Round ash table, turned legs and two settings in the kitchen corner.
 const table=group(scene,1.47,Y,1.41)
 table.name='dacha-kitchen-table'
 block(1.47,1.41,1.19,1.19)
 function turned(profile,m,x=0,z=0,n=32){
  const geo=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),n)
  return mesh(table,geo,m,x,0,z)
 }
 const ash=0xdbb484
 const veneer=canvas2(512,512)
 veneer.fillStyle='#daa875';veneer.fillRect(0,0,512,512)
 for(let i=0;i<512;i++){
  veneer.strokeStyle=i%3?'#83462224':'#ffebbe4f'
  veneer.beginPath()
  for(let j=0;j<=512;j+=4)veneer.lineTo(j,i+3*Math.sin(j/58+i*.06)+6*Math.sin(i/33+j/74))
  veneer.stroke()
 }
 const finish=new T.CanvasTexture(veneer.canvas)
 finish.colorSpace=T.SRGBColorSpace
 const top=turned([[0,.71],[.62,.71],[.641,.718],[.65,.735],[.65,.752],[.642,.766],[.628,.77],[0,.77]],new T.MeshStandardMaterial({map:finish,roughness:.36}),0,0,80)
 const {position:points,uv:coords}=top.geometry.attributes
 for(let i=0;i<points.count;i++)coords.setXY(i,.5+points.getX(i)*.67,.5+points.getZ(i)*.45)
 turned([[.49,.71],[.49,.625],[.512,.617],[.525,.63],[.525,.71]],ash,0,0,64)
 for(const s of [-1,1])for(const t of [-1,1]){
  turned([[.034,0],[.044,.02],[.044,.044],[.03,.061],[.025,.11],[.043,.39],[.033,.44],[.055,.49],[.055,.515],[.037,.54],[.047,.58],[.047,.71]],ash,s*.324,t*.324,20)
 }
 const oil=weave5('#dfbe80','#bc3922','fruit',1.25)
 const clothTop=new T.CircleGeometry(.65,64)
 mesh(table,clothTop,oil,0,.774,0).rotation.x=-Math.PI/2
 mesh(table,new T.CylinderGeometry(.65,.676,.13,64,1,true),oil,0,.707,0)
 for(let i=0;i<2;i++){
 const x=.23+i*.082
 cube(table,x,.793,.24,.068,.033,.212,0x191719)
 for(let j=0;j<12;j++)cube(table,x+.018*(j%3-1),.812,.19+.024*Math.floor(j/3),.011,.006,.012,j===0?0xab3420:0x999999)}
 turned([[.082,.777],[.095,.84],[.092,1.035],[.079,1.065],[.081,1.1]],glass,-.32,-.21)
 mesh(table,new T.TorusGeometry(.074,.01,6,24),glass,-.405,.929,-.21)
 turned([[.045,.775],[.05,.926]],glass,-.266,.215);turned([[.041,.779],[.045,.865],[0,.866]],0x693011,-.266,.215)
 turned([[.054,.775],[.061,.912],[.053,.912],[.044,.788]],cream,.4,-.17)
 turned([[.053,.913],[.044,.79]],0x789244,.4,-.17)
 mesh(table,new T.TorusGeometry(.042,.009,8,24),cream,.456,.84,-.17)
 turned([[.088,.775],[.103,.949],[0,.949]],0xf8a467,.095,-.325)
 turned([[0,.776],[.15,.815]],cream)
 for(let i=0;i<3;i++)egg(table,0,.827+i*.039,0,.119,.039,.087,i%2?0xb47234:0xdfa658).rotation.y=i*.4
 for(const [x,z,a] of [[.59,1.41,1.57],[2.35,1.41,-1.57],[1.47,.56,0],[1.47,2.27,Math.PI]]){
  chair(x,z,a)
  const back=group(scene,x,Y,z)
  back.rotation.y=a
 }
 // Map above the sofa, lace curtains and radiators under the windows.
 const atlas=canvas2(512,288)
 atlas.fillStyle='#ebe3cc';atlas.fillRect(0,0,512,288)
 atlas.fillStyle='#83b7ce';atlas.fillRect(14,22,484,252)
 const lands=[
  [[26,58],[80,41],[144,57],[156,82],[117,104],[99,125],[116,144],[88,139],[53,92]],
  [[111,135],[154,146],[177,169],[143,215],[127,250],[115,197],[99,159]],
  [[194,114],[233,103],[267,130],[286,151],[258,193],[237,208],[221,162],[184,145]],
  [[207,99],[233,56],[279,66],[333,43],[466,62],[397,84],[368,117],[346,151],[325,127],[304,155],[280,116],[243,98]],
  [[386,186],[427,164],[450,202],[426,219],[392,211]],[[135,40],[189,37],[154,73]]
 ]
 for(const pts of lands){
  atlas.beginPath();for(const [x,y] of pts)atlas.lineTo(x,y)
  atlas.closePath();atlas.fillStyle='#b9bd7a';atlas.fill();atlas.strokeStyle='#967248';atlas.stroke()
  atlas.save();atlas.clip()
  for(let i=0;i<240;i++){
   atlas.fillStyle=i%2?'#63875470':'#b9814660'
   atlas.fillRect(rnd()*500,rnd()*275,10+rnd()*14,8)
  }
  atlas.restore()
 }
 atlas.fillStyle='#473628';atlas.font='bold 14px Arial';atlas.fillText('КАРТА МИРА',195,16)
 for(let i=0;i<20;i++){
  atlas.fillStyle='#ffffff48';atlas.fillRect(14+i*25,22,1,252);atlas.fillRect(14,22+i*25,484,1)
 }
 for(let j=0;j<2;j++)for(let i=0;i<25;i++)for(let k=0;k<3;k++){atlas.fillStyle=['#995142','#196491','#dfa44d','#fefaf4','#357348'][(i+k+j)%5];atlas.fillRect(9+i*20,3+j*272+k*3,15,3)}
 sheet(scene,6.67,1.74,4.024,1.89,.978,atlas.canvas).rotation.y=Math.PI
 for(const [x,z,turn] of [[.12,1.65,1.57],[1.47,.12,0],[8.86,.12,0],[3,10.88,Math.PI]]){
  const windowFrame=group(scene,x,0,z);windowFrame.rotation.y=turn
  rod(windowFrame,[-.89,2.47,.08],[.89,2.47,.08],.018,wood)
  for(let i=0;i<12;i++)cube(windowFrame,-.55+i*.1,.48,.03,.085,.58,.103,cream)
  folds(windowFrame,0,1.37,.13,1.78,2.23,lace,21)
  for(const s of [-1,1])folds(windowFrame,s*.737,1.36,.225,.49,2.24,curtain5,5)
 }
 for(const x of [5.55,7.79]){
  bar(x,1.975,.26,x,2.19,.26,.065,0x324636,.048)
  bar(x,2.19,.26,x,2.31,.26,.025,0x324636)
 }
 // Hall, bathroom and ground bedroom.
 cabinet(7.97,4.57,.63,2.19,.59,true)
 // Utility room. Keep the centre clear from the coat rack to the boiler.
 bulb(12.04,5.46,2.72,2.8)
 const rack=group(scene,13.07,0,7.42)
 rack.name='dacha-coat-rack'
 block(13.07,7.42,.66,2.09)
 for(const h of [.09,.39,2.08])cube(rack,0,h,0,.62,.047,2.06,oak)
 for(const s of [-1,1])cube(rack,0,1.055,s*1.03,.62,2.11,.048,wood)
 rod(rack,[0,1.93,-1],[0,1.93,1],.022,chrome)
 for(const [i,color] of [0x344256,0xa05035,0x59644b,0x424044,0xb1906d,0x3c545d].entries()){
  const z=(i-2.5)*.298,len=i%2?.72:.94
  rod(rack,[0,1.95,z],[0,1.8,z],.011,chrome)
  for(const s of [-1,1]){
   rod(rack,[0,1.81,z],[s*.21,1.72,z],.018,wood)
   rod(rack,[s*.18,1.65,z],[s*.253,1.04,z+.046],.081,color,.061)
   egg(rack,s*.18,1.65,z,.093,.112,.083,color)
  }
  rod(rack,[0,1.71-len,z],[0,1.69,z],.238,color,.19).scale.z=.45
  egg(rack,0,1.69,z,.215,.082,.09,color)
  egg(rack,0,1.756,z,.103,.046,.078,color)
  const shoe=egg(rack,-.05,.184,z,.195,.074,.091,i<4?iron:wood)
  shoe.rotation.y=.08
  egg(rack,.046,.245,z,.095,.071,.089,i<4?iron:wood)
 }
 // Boiler, flue, pressure dial and hot/cold lines.
 block(12,4.52,2.32,.68)
 b(11.76,1.55,4.445,.75,1.08,.51,porcelain).name='dacha-boiler'
 b(11.76,1.24,4.709,.67,.196,.03,iron)
 b(11.76,1.24,4.729,.19,.076,.014,new T.MeshBasicMaterial({color:0x84cdad}))
 for(let i=0;i<8;i++)b(11.76,1.69+i*.036,4.704,.54,.014,.01,iron)
 bar(11.76,2.09,4.45,11.76,2.8,4.45,.113,chrome)
 for(const s of [-1,1]){
  const x=11.76+s*.21
  bar(x,1.24,4.737,x,1.24,4.78,.056,cream)
  bar(x,.01,4.44,x,1.02,4.44,.032,chrome)
  bar(x,.73,4.44,x,.73,4.55,.043,chrome)
  b(x,.73,4.57,.196,.039,.037,s<0?0xc44030:0x346798)
  bar(x,.34+s*.07,4.44,13.42,.34+s*.07,4.44,.026,chrome)
 }
 bar(12.81,.42,4.56,12.81,1.8,4.56,.281,porcelain)
 for(const h of [.42,1.8])egg(scene,12.81,h,4.56,.281,.107,.281,porcelain)
 bar(12.81,0,4.56,12.81,.42,4.56,.047,chrome)
 bar(12.81,1.21,4.83,12.81,1.21,4.871,.091,iron)
 bar(12.81,1.21,4.871,12.81,1.21,4.879,.075,cream)
 bar(12.81,1.21,4.883,12.851,1.254,4.883,.006,iron)
 // Pantry shelves and preserves.
 block(12.03,10.64,2.48,.57)
 for(const x of [10.82,12.03,13.24])for(const z of [10.39,10.89])bar(x,0,z,x,2.27,z,.025,iron)
 for(let row=0;row<5;row++){
  const y=.12+row*.508
  b(12.03,y,10.64,2.52,.05,.57,oak).name='dacha-pantry'
  if(row===0||row===4){
   for(const x of [11.15,11.69,12.5]){
    b(x,y+.205,10.63,.465,.36,.423,0xb58a5b)
    b(x,y+.209,10.63,.064,.361,.426,0xdfc79c)
   }
  }else for(let j=0;j<9;j++){
   if((j+row*2)%7===0)continue
   const x=10.996+j*.254,h=y+.223+rnd()*.115
   bar(x,y+.03,10.57,x,h,10.57,.097,[0x723a29,0x68733f,0xc38932][(j+row)%3])
   bar(x,h,10.57,x,h+.037,10.57,.097,0x918a5c,.072)
   bar(x,h+.037,10.57,x,h+.064,10.57,.08,0xc5ac69)
   b(x,y+.15,10.475,.122,.073,.009,cream)
  }
 }
 b(3.75,.004,5.55,7.34,.007,2.74,tile)
 b(12.04,.004,7.56,2.72,.007,6.68,weave5('#ad9580','#735b4a66','quilt'))
 b(4.4,.02,5.61,1.72,.022,.78,oriental)
 tube5([[6.1,.68,4.23],[6.36,.47,4.24],[6.57,1.99,4.25],[6.52,2.08,4.35]],.018,chrome)
 egg(scene,6.51,2.07,4.36,.074,.032,.087,chrome)
 folds(scene,4.11,1.24,4.22,.49,.81,blue,4)
 b(3.75,1.57,4.171,7.34,.066,.015,blue)
 for(let z of [7.78,10.36]){
 cabinet(.48,z,.65,.49,.57)
 egg(scene,.227,1.34,z,.154,.134,.138,glow)}
 for(let z of [5.26,8.73])b(7.59,1.2,z,.046,.15,.113,cream)
 b(8.43,.018,12.05,1.43,.032,.91,iron)
 for(let j=0;j<4;j++)bar(11+j*.23,1.68,11.06,11+j*.23,1.58,11.21,.021,iron)
 b(11.4,.34,11.28,1.22,.05,.38,walnut)
 for(let x of [10.86,11.94])b(x,.17,11.28,.054,.34,.38,walnut)
 bed(1.17,9.1,2,1.63,-1);cabinet(6.16,7.38,2.02,2.26,.55)
 cabinet(6.55,10.73,1.36,.71,.36)
 function toilet(x,z){
  const wc=group(scene,x,Y,z)
  wc.name='dacha-toilet'
  block(x,z,.49,.82)
  // Continuous oval profile from pedestal through the rim to the trap.
  const bowl=[[.155,0],[.16,.024],[.137,.057],[.117,.135],[.125,.19],
   [.168,.243],[.204,.281],[.226,.344],[.228,.406],[.219,.419],
   [.182,.419],[.17,.399],[.157,.339],[.092,.261],[.06,.234],[0,.234]]
  mesh(wc,new T.LatheGeometry(bowl.map(v=>new T.Vector2(...v)),48),porcelain,0,0,.104).scale.z=1.29
  egg(wc,0,.269,.104,.099,.009,.127,0x759ca5)
  const seat=mesh(wc,new T.TorusGeometry(.194,.034,12,56),0xf7eedb,0,.442,.104)
  seat.rotation.x=Math.PI/2;seat.scale.set(1,1.29,.62)
  molded(wc,0,-.254,[[.146,.116,.085,0],[.114,.106,.08,.23],[.212,.127,.056,.39],[.212,.127,.056,.425]])
  molded(wc,0,-.289,[[.185,.089,.056,.41],[.228,.101,.063,.76],[.224,.1,.06,.802]])
  molded(wc,0,-.289,[[.228,.106,.061,.806],[.234,.109,.066,.829],[.216,.099,.056,.843]])
  rod(wc,[0,.843,-.289],[0,.854,-.289],.039,chrome)
  for(const s of [-1,1])rod(wc,[s*.065,.44,-.149],[s*.128,.44,-.149],.016,chrome)
 }
 toilet(.83,4.68)
 cabinet(2.11,4.498,1.43,.804,.647)
 sink(2.11,4.55,.697,1,porcelain)
 b(2.11,1.66,4.193,1.39,.936,.05,oak)
 b(2.11,1.66,4.225,1.327,.875,.024,0x99adba)
 // Linen cupboard opposite the tub, clear of the door swing.
 cabinet(6.17,6.707,1.42,2.22,.44,false,-1)
 solid(.44,6.49,.66,.86,.65,cream)
 bar(.77,.44,6.49,.8,.44,6.49,.23,iron)
 // Enamel tub. Nested rounded rectangles form the skirt, rim and sloping basin.
 const tub=group(scene,6.42,0,4.65)
 tub.name='dacha-bathtub'
 block(6.42,4.65,1.86,.86)
 const profile=[
  [.88,.38,.09,.015],[.92,.42,.12,.535],[.93,.43,.13,.56],
  [.93,.43,.13,.585],[.918,.418,.13,.6],[.82,.335,.16,.6],
  [.792,.312,.17,.58],[.765,.295,.18,.51],[.654,.238,.16,.19],
  [.615,.207,.15,.148],[.572,.172,.12,.138]
 ]
 molded(tub,0,0,profile)
 rod(tub,[.46,.138,0],[.46,.145,0],.045,chrome)
 for(let i=0;i<6;i++)egg(tub,.025*Math.cos(i*Math.PI/3)+.46,.146,.025*Math.sin(i*Math.PI/3),.006,.002,.006,iron)
 for(const s of [-1,1]){
  rod(tub,[.39+s*.14,.83,-.49],[.39+s*.14,.83,-.32],.034,chrome)
  rod(tub,[.39+s*.14,.83,-.32],[.39+s*.14,.91,-.32],.024,chrome)
  egg(tub,.39+s*.14,.918,-.32,.031,.013,.031,s===1?0x276eab:0xa93629)
 }
 rod(tub,[.25,.83,-.32],[.53,.83,-.32],.039,chrome)
 rod(tub,[.39,.83,-.32],[.39,.83,-.044],.024,chrome)
 rod(tub,[.39,.83,-.044],[.39,.775,-.044],.026,chrome)
 // Second floor. South is at the top of the reference plan.
 Y=H
 const bedroomWall=5.83,balconyX=9.2,balconyWidth=6.74,balconyDepth=1.86
 wall('x',0,0,W,[[2.9,2.1,'window'],[8.15,2.1,'window'],[11.67,2.1,'window']],panel,-1)
 wall('x',D,0,W,[[2.9,2.1,'window'],[7.62,1.12,'window',.16,2.17],[8.9,1.28,'door'],[10.18,1.12,'window',.16,2.17]],panel,1)
 wall('z',0,0,D,[[9.43,1.56,'window']],panel,-1)
 wall('z',W,0,D,[],panel,1)
 wall('z',bedroomWall,0,D,[[4.32,1.2,'interior'],[6.08,1.2,'interior']])
 wall('x',5.25,0,bedroomWall)
 wall('x',south,exitX,W)
 // Paired bedrooms with the wardrobes back to back.
 for(const s of [-1,1]){
  const z=s<0?2.29:8.32
  if(s<0){
   bed(4.5,1.43,1.24,2.48,0);bed(1.42,3.98,2.48,1.12,-1)
   cabinet(1.16,.41,.83,.5,.61)
   pad5(1.16,.83,.45,.69,.59,.56,iron)
   pad5(1.13,.85,.725,.53,.399,.087,0x39464b)
   for(let j=0;j<4;j++)bar(1.45,.75+j*.06,.699,1.45,.75+j*.06,.735,.017,cream)
  }else{
   bed(4.44,z,2.48,1.78,1);cabinet(1.23,5.25+s*.42,2.16,2.2,.64,false,s)
   folds(scene,2.9,Y+1.4,10.82,2.42,2.28,lace,20)
   for(let t of [-1,1])folds(scene,2.9+t*.97,Y+1.4,10.73,.54,2.28,plaid,6)
   for(let j=0;j<4;j++)b(.4,.85+j*.04,z-.24,.26,.038,.18,[iron,wood,cream,walnut][j])
   pad5(.26,1.14,z+.11,.057,.59,.44,chrome)
   for(let [y,r] of [[.62,.14],[.82,.11]])pad5(5.2,y,z,r*2,r*2,r*2,tobacco)
   for(let t of [-1,1])egg(scene,5.2,Y+.91,z+t*.09,.05,.05,.05,tobacco)
  }
  solid(.4,z,.6,.77,.94,wood)
  b(.4,.8,z,.66,.06,.99,oak)
  for(const y of [.16,.4,.64]){
   b(.71,y,z,.04,.22,.89,oak)
   bar(.76,y,z-.1,.76,y,z+.1,.015,iron)
  }
 }
 // Folding chair on the west wall, facing the exercise bike
 block(6.53,9.73,1.12,1.09)
 b(6.52,.19,9.73,1.04,.28,1.06,walnut)
 pad5(6.15,.68,9.73,.31,.98,1.03,tobacco).rotation.z=.15
 pad5(6.64,.456,9.73,.85,.255,.91,tobacco)
 b(7.05,.23,9.73,.08,.23,.84,tobacco)
 for(const t of [-1,1]){
 const z=9.73+t*.5
 tube5([[6.16,Y+.71,z],[6.91,Y+.635,z],[6.94,Y+.24,z]],.053,walnut)
 }
 
 // Extended sofa, two upholstered sections and a throw over the foot.
 solid(12.04,5.24,2.68,.29,3.38,0x594138)
 b(13.23,.59,5.24,.27,1.02,3.38,0x765040)
 for(const s of [-1,1]){
  b(12.04,.47,5.24+s*.79,2.65,.32,1.56,0xb89473)
  b(12.63,.49,5.24+s*1.6,1.43,.57,.18,0x805941)
  egg(scene,12.83,Y+.69,5.24+s*.71,.33,.16,.56,cream)
 }
 b(11.25,.64,5.24,1.13,.052,3.14,0x61766e)
 for(const x of [10.8,10.87,11.63,11.7])b(x,.67,5.24,.032,.012,3.14,cream)
 // Stationary bike facing the balcony.
 const bike=group(scene,11.94,Y,9.72)
 block(11.94,9.72,1.52,.68)
 for(const s of [-1,1]){
  rod(bike,[s*.57,.06,-.31],[s*.57,.06,.31],.053,iron)
  rod(bike,[.03,.37,s*.12],[.03+s*.14,.37+s*.11,s*.15],.018,iron)
  cube(bike,.03+s*.14,.37+s*.11,s*.21,.19,.04,.12,iron)
  rod(bike,[-.42,1.16,s*.24],[-.59,1.32,s*.24],.032,iron)
 }
 rod(bike,[-.57,.1,0],[.57,.1,0],.052,cream)
 rod(bike,[-.42,.1,0],[.27,.91,0],.056,cream)
 rod(bike,[.52,.1,0],[-.38,.69,0],.051,0xb83f29)
 rod(bike,[-.29,.13,0],[-.42,1.16,0],.05,cream)
 rod(bike,[-.42,1.16,-.25],[-.42,1.16,.25],.028,iron)
 rod(bike,[-.34,.38,-.09],[-.34,.38,.09],.24,iron)
 mesh(bike,new T.TorusGeometry(.24,.025,8,32),0xcb4826,-.34,.38,.09)
 egg(bike,.27,.94,0,.2,.068,.14,iron)
 cube(bike,-.42,1.25,0,.08,.15,.23,iron).rotation.z=.39
 bulb(10.24,8.35);bulb(7.5,5.26);bulb(2.53,2.6);bulb(2.46,7.64);bulb(11.36,2.06)
 b(W/2,2.85,D/2,W+.08,.11,D+.12,cream)
 roof(W/2,D/2,W+.1,D+.12,2.91,2.47)
 const midZ=D+balconyDepth/2,endZ=D+balconyDepth
 b(balconyX,-.07,midZ,balconyWidth,.14,balconyDepth,oak)
 for(const x of [bedroomWall,bedroomWall+balconyWidth]){
  block(x,midZ,.09,balconyDepth)
  for(let i=0;i<10;i++)b(x,.49,D+i*balconyDepth/10,.046,.99,.046,iron)
  b(x,1,midZ,.08,.076,balconyDepth,oak)
 }
 block(balconyX,endZ,balconyWidth,.07)
 for(let i=0;i<=34;i++)b(bedroomWall+i*balconyWidth/34,.49,endZ,.046,.99,.046,iron)
 b(balconyX,1,endZ,balconyWidth+.06,.076,.08,oak)
 Y=0
 scene=yard
 // Bathhouse, covered porch and outdoor toilet.
 b(-8.5,-.05,-8.25,5.4,.1,8.5,oak)
 wall('x',-12.5,-11.2,-5.8,[[-10.02,1.2,'window']],pine,-1)
 wall('z',-11.2,-12.5,-6,[],pine,-1);wall('z',-5.8,-12.5,-6,[[-11.26,.78,'window',1.64,2.19]],pine,1)
 wall('x',-6,-11.2,-5.8,[[-10.33,1.05,'door'],[-9.33,.68,'window']],pine,1)
 const partition=-8.85
 wall('z',partition,-12.5,-6,[[-11.35,1,'door']],pine)
 b(-8.5,2.84,-8.25,5.45,.1,8.57,pine);roof(-8.5,-8.25,5.48,8.56,2.9,2.48)
 for(const x of [-11.06,-5.94])solid(x,-4.19,.15,2.8,.15,oak)
 // Attic hatch, fascia and a camouflage screen on the right half of the porch.
 b(-8.5,3.87,-3.89,.83,1.56,.075,iron)
 b(-8.5,3.87,-3.84,.75,1.46,.04,side)
 egg(scene,-8.19,3.9,-3.79,.035,.038,.045,iron)
 b(-8.5,2.83,-3.92,5.64,.24,.14,side)
 for(let j=0;j<7;j++)b(-11.1+j*.87,2.86,-3.83,.046,.17,.13,iron)
 for(const s of [-1,1])b(-8.5+s*1.37,4.14,-3.77,3.92,.115,.14,iron).rotation.z=-s*Math.atan2(2.48,2.74)
 b(-8.5,.018,-4.99,5.42,.045,2.06,oak)
 b(-8.5,.02,-3.97,5.44,.07,.07,wood)
 const net=canvas2(512,384)
 for(let i=0;i<512;i+=9){
  net.fillStyle='#4a4b34';net.fillRect(i,0,1,384);net.fillRect(0,i,512,1)
 }
 for(let i=0;i<2950;i++){
  net.fillStyle=['#4f5736','#92866b','#313925','#666543'][i%4]
  net.beginPath();net.ellipse(rnd()*512,rnd()*384,2+rnd()*5,2+rnd()*3,rnd()*3,0,Math.PI*2);net.fill()
 }
 const weave=new T.CanvasTexture(net.canvas);weave.colorSpace=T.SRGBColorSpace
 const camo=new T.MeshStandardMaterial({map:weave,side:T.DoubleSide,transparent:true,opacity:.84,depthWrite:false})
 mesh(scene,new T.PlaneGeometry(3.21,2.51),camo,-7.56,1.43,-4.12)
 block(-7.56,-4.12,3.21,.04)
 b(-7.56,2.7,-4.12,3.29,.046,.046,iron)
 solid(-7.73,-5.27,1.34,.73,.61,oak)
 chair(-6.64,-4.72,-.55,true);chair(-9.19,-4.72,.44,true)
 b(partition+.26,4.27,-7.34,.24,2.88,.24,iron)
 wall('x',-12.5,-14.5,-11.2,[],oak);wall('x',-10.12,-14.5,-11.2,[[-12.6,1,'door']],oak)
 wall('z',-14.5,-12.5,-10.12,[],oak)
 b(-12.85,2.93,-11.33,3.63,.105,2.93,0x443938).rotation.x=.075
 for(const x of [-14.45,-13.21,-11.98,-11.26])b(x,1.38,-10.03,.095,2.76,.11,wood)
 b(-12.85,-.046,-11.31,3.3,.1,2.38,oak)
 b(-12.86,2.85,-11.33,3.52,.15,2.65,wood);toilet(-12.61,-11.9)
 bulb(-12.72,-11.28,2.72,1.8)
 b(-10.33,2.62,-5.75,.065,.065,.61,iron)
 lantern('bath-entry',-10.33,-5.48,2.33,4.6,5.8)
 bulb(-10,-9);bulb(-7.42,-10.44);bulb(-7.42,-7.53,2.72,2.6)
 for(let i=0;i<3;i++){
  const x=-9.53+i*.2
  bar(x,.97,-6.11,x,1.12,-6.11,.05,i===1?0x254930:cream)
 }
 b(-10.06,.017,-7.51,1.1,.03,.87,0x2a6081)
 b(partition-.1,1.56,-9.51,.05,.62,1.41,0x80776a)
 b(-11.08,1.85,-7.3,.12,.1,1.54,wood)
 for(let i=0;i<4;i++){
 const z=-6.75-i*.34
 pad5(-10.92,1.58,z,.26,.34+i*.028,.311,i%2?cream:tobacco)
 mesh(scene,new T.TorusGeometry(.05,.009,6,18),wood,-10.92,1.79+i*.013,z).rotation.y=1.57}
 pad5(-10,.91,-12.33,.53,.112,.228,sage5)
 for(let i=0;i<43;i++)b(-8.02,.022,-12.31+i*.144,1.29,.041,.129,pine)
 bar(-6.34,1.035,-9,-6.34,1.33,-9,.15,pine,.185)
 for(let y of [1.09,1.28])bar(-6.34,y,-9,-6.34,y+.024,-9,.181,iron)
 bar(-6.3,1.06,-9.41,-6.68,1.13,-9.52,.022,wood)
 egg(scene,-6.32,1.09,-9.43,.094,.069,.094,iron)
 for(let j=0;j<18;j++)egg(scene,-6.37+rnd()*.23,1.056+rnd()*.06,-8.59+rnd()*.38,.088,.034,.149,0x596136)
 for(let j=0;j<6;j++)b(-7.74+j*.092,2.49,-12.19,.047,.55,.04,pine)
 // Slatted benches with cross rails and recessed supports.
 function bench(x,z,length,width,h,alongX=false){
  function plank(u,y,v,l,t,d,m){
   if(alongX)return b(x+u,y,z+v,l,t,d,m)
   const board=b(x+v,y,z+u,l,t,d,m)
   board.rotation.y=Math.PI/2
   return board
  }
  block(x,z,alongX?length:width,alongX?width:length)
  const n=Math.round(width/.105),spacing=width/n
  for(let i=0;i<n;i++)plank(0,h-.024,(i+.5)*spacing-width/2,length,.048,spacing-.009,oak)
  for(const s of [-1,1])plank(0,h-.109,s*(width/2-.053),length-.04,.104,.056,wood)
  const spans=Math.ceil(length/1.26)
  for(let i=0;i<=spans;i++){
   const u=(length-.19)*(i/spans-.5)
   plank(u,h-.083,0,.074,.07,width-.03,oak)
   for(const s of [-1,1])plank(u,(h-.12)/2,s*(width/2-.085),.075,h-.12,.075,oak)
  }
 }
 // L-shaped seat against the north and west walls of the changing room.
 bench(-10.22,-12.15,1.79,.51,.47,true)
 bench(-10.86,-10.65,2.48,.51,.47)
 for(const h of [.72,.88]){
  b(-10.22,h,-12.37,1.79,.125,.05,oak)
  b(-11.08,h,-10.65,.05,.125,2.48,oak)
 }
 // Two continuous platforms down the east wall, leaving the stove aisle free.
 bench(-6.31,-9.25,6.12,.84,1.02)
 bench(-7.04,-9.25,6.12,.59,.51)
 for(const h of [1.23,1.41])b(-5.93,h,-9.25,.06,.12,6.12,oak)
 for(let i=0;i<6;i++)for(let j=0;j<3;j++)b(partition,.075+i*.15,-7.77+j*.32,.57,.14,.302,0x934626)
 block(partition,-7.45,.64,1)
 b(partition-.31,.38,-7.45,.12,.54,.63,iron)
 const fire=b(partition-.38,.38,-7.45,.02,.36,.48,new T.MeshBasicMaterial({color:0x231914}))
 for(let i=0;i<10;i++)egg(scene,partition+.1+rnd()*.37,.92+rnd()*.08,-7.78+rnd()*.65,.12,.11,.13,iron)
 bar(partition+.26,.94,-7.34,partition+.26,2.83,-7.34,.12,iron)
 const flame=light47(scene,partition-.73,.54,-7.45,0xff6a20,0,3)
 // Garden and orchard. Batch the foliage in a handful of draw calls.
 const leafShape=new T.IcosahedronGeometry(1,0),batches=new Map()
 function leaf(x,y,z,w,h,d,color){
  if(!batches.has(color))batches.set(color,[])
  const o=new T.Object3D()
  o.position.set(x,y,z);o.rotation.set(rnd()*.45,rnd()*6,rnd()*.35)
  o.scale.set(w,h,d);o.updateMatrix();batches.get(color).push(o.matrix)
 }
 function bush(x,y,z,r){
  if(x+r*1.6>-11.4&&x-r*1.6<-5.65&&z+r*1.6>-11.8&&z-r*1.6<-5.1)return
  for(let i=0;i<34;i++){
   const a=rnd()*Math.PI*2,t=rnd()*1.55,u=r*Math.sin(t)
   leaf(x+u*Math.cos(a),y+r*Math.cos(t),z+u*Math.sin(a),r*.44,r*.46,r*.39,[0x395729,0x587831,0x728c34,0x47692d][i%4])
  }
 }
 function tree(x,z,h){
  bar(x,0,z,x+.14,h*.78,z,.16,0x52402d,.072);block(x,z,.35,.35)
  for(let i=0;i<5;i++){
   const a=i*2.4,X=x+Math.sin(a)*h*.21,Z=z+Math.cos(a)*h*.21
   bar(x,h*.37,z,X,h*.65,Z,.07,wood,.025)
   bush(X,h*(.56+.06*i),Z,h*.23)
  }
 }
 for(let i=0;i<22;i++){
  const p=-21+rnd()*39
  tree(p,-16-rnd()*4,5+rnd()*5)
  tree(i%2?-19:19,p,4+rnd()*5)
 }
 for(const x of [-4,-1.7,.64,3.8])tree(x,-11.65,4+rnd()*2)
 for(let i=0;i<15;i++)bush(-4+rnd()*8,.12,-11+rnd()*1.13,.46+rnd()*.41)
 for(const z of [-2,3.2,9.3])tree(-14,z,5)
 for(let i=0;i<23;i++){
  const z=-8.55+i*1.05
  bush(-14.76,.18,z,1.05+rnd()*.41)
  bush(-14.91,.83,z,.78+rnd()*.37)
 }
 for(let i=0;i<6;i++)bush(-14.4+i*.99,.28,14.95,.77+rnd()*.4)
 for(let i=0;i<12;i++)tree(i<6?-15+i*1.26:1+(i-6)*1.6,19.5+rnd()*3,4+rnd()*2.2)
 function flower(x,z){
  const y=.18+rnd()*.33,col=[0xda4537,0xf5c430,0xf6ebe3,0xa05bb1][Math.floor(rnd()*4)]
  leaf(x,y*.43,z,.08,y*.67,.08,0x426720)
  for(let j=0;j<5;j++)leaf(x+.058*Math.cos(j*1.26),y,z+.058*Math.sin(j*1.26),.056,.036,.05,col)
  leaf(x,y+.027,z,.039,.037,.039,0xf1ae29)
 }
 for(let i=0;i<65;i++)flower(-13.93+rnd()*.86,-1.55+rnd()*14.8)
 for(let i=0;i<38;i++)flower(-8.31+rnd()*.38,3.75+rnd()*9.8)
 for(let i=0;i<1800;i++){
  const x=-15+rnd()*26,z=-13+rnd()*26
  if(x< -10.96&&z>-3.7||x>-.5&&x<5&&z< -2)leaf(x,0,z,.037,.067+rnd()*.065,.035,0x628235)
 }
 // Raised vegetable beds and open-ended polycarbonate greenhouse.
 function row(x,z,d){
  solid(x,z,.85,.19,d,0x513824)
  for(const s of [-1,1])b(x+s*.43,.105,z,.045,.21,d,oak)
  for(let j=0;j<d-.2;j+=.36){
   const Z=z-d/2+.24+j
   for(let l=0;l<7;l++)leaf(x+rnd()*.38-.19,.28,Z,.15,.13,.17,l%2?0x47702e:0x809747)
   leaf(x+.09,.398,Z,.062,.07,.07,0xc34024)
  }
 }
 for(let i=0;i<4;i++)row(-.92+1.6*i,-6.5,5)
 for(const x of [6.36,8.52])row(x,-9.41,4.52)
 const cover=mesh(scene,new T.CylinderGeometry(1.65,1.65,5,24,1,true,Math.PI/2,Math.PI),glass,7.44,1,-9.42)
 cover.rotation.x=Math.PI/2
 for(const x of [5.79,9.09])solid(x,-9.42,.045,1,5,glass)
 for(let i=0;i<=6;i++){
  const z=-11.92+5*i/6
  mesh(scene,new T.TorusGeometry(1.65,.029,6,24,Math.PI),cream,7.44,1,z)
  for(const x of [5.79,9.09])bar(x,0,z,x,1,z,.028,cream)
 }
 for(const x of [6.68,8.54])for(const z of [-5.2,-3.3])solid(x,z,.12,3,.12,iron)
 b(7.61,2.84,-4.25,2.23,.17,2.28,iron)
 bar(7.61,2.93,-4.25,7.61,4.59,-4.25,1.02,0x344946)
 for(let i=0;i<4;i++)bar(7.61,3+i*.5,-4.25,7.61,3.058+i*.5,-4.25,1.046,iron)
 bar(7.6,2.86,-3.18,7.6,.59,-3.18,.039,iron)
 bar(7.6,.59,-3.18,7.6,.59,-2.86,.043,iron)
 // Cast a warm pool over the flower border and the paved path.
 block(-8.57,7.75,.29,.29)
 bar(-8.57,0,7.75,-8.57,.42,7.75,.18,iron,.116)
 bar(-8.57,.42,7.75,-8.57,3.54,7.75,.083,iron,.045)
 bar(-8.57,2.85,7.75,-8.01,3.4,7.75,.027,iron)
 bar(-8.57,3.4,7.75,-7.76,3.4,7.75,.042,iron)
 lantern('flower-lantern',-7.76,7.75,3.11,14,8.8)
 // Low planting along the path and the shaded side of the bath.
 for(const x of [-12.46,-4.66,-3.86])bush(x,.18,-5.91,.73)
 tree(-3.52,-6.8,5.35)
 const gardenPots=[]
 function flowerPot(x,z,shape){
 const pot=group(yard,x,0,z);gardenPots.push(pot)
 if(shape===2)cube(pot,0,.15,0,.36,.29,.36,0x954926)
 else if(shape===1){
 rod(pot,[0,.01,0],[0,.31,0],.125,cream,.17)
 rod(pot,[0,.31,0],[0,.318,0],.15,wood)
 }else{
 rod(pot,[0,.01,0],[0,.29,0],.146,0x9e4f31,.213)
 rod(pot,[0,.26,0],[0,.31,0],.225,0xb56442)
 }
 if(shape===1)return
 const stems=new T.InstancedMesh(leafShape,new T.MeshStandardMaterial({vertexColors:false,flatShading:true}),shape===2?36:28)
 const o=new T.Object3D()
 for(let j=0;j<stems.count;j+=2){
 const a=rnd()*.35-.17,b=rnd()*.35-.17
 for(let k=0;k<2;k++){
 o.position.set(a,k?.51+rnd()*.09:.35,b);o.rotation.set(rnd()*.45,rnd()*6,rnd()*.35)
 o.scale.set(...(k?[.061,.05,.058]:[.124,.18,.094]));o.updateMatrix()
 stems.setMatrixAt(j+k,o.matrix);stems.setColorAt(j+k,new T.Color(k?(j%3?0xffefe3:shape===2?0x95418f:0x9e4093):0x466428))
 }}
 pot.add(stems)
 }
 ch.gardenPots=gardenPots
 for(const [x,z] of [[-9.08,-3.89],[-9.06,.04],[-7.61,5.51],[-7.35,12.55]]){
  flowerPot(x,z,0)
 }
 bush(-10.98,.12,-1.54,.63)
 bush(-6.42,.08,-1.75,.34)
 for(let i=0;i<50;i++)leaf(-10.98+rnd()*.86-.43,.55+rnd()*.47,-1.54+rnd()*.86-.43,.24,.21,.23,0xb7b058)
 flowerPot(-7.12,5.45,1)
 for(const x of [-7.87,-7.13])flowerPot(x,12.89,2)
 const lid=0x5c6262
 bar(-4.7,0,5.46,-4.7,.016,5.46,.39,lid)
 for(const r of [.22,.34,.382])mesh(yard,new T.TorusGeometry(r,.008,5,40),iron,-4.7,.02,5.46).rotation.x=Math.PI/2
 for(let j=0;j<20;j++){
  const a=j*Math.PI/10
  b(-4.7+.28*Math.sin(a),.019,5.46+.28*Math.cos(a),.014,.01,.095,iron).rotation.y=a
 }
 // Cross-braced timber canopy posts and gutters.
 for(const x of [-11.06,-5.94]){
  const s=x< -8?1:-1
  bar(x,2.08,-4.19,x+s*.68,2.78,-4.19,.061,wood)
  bar(x,2.08,-4.19,x,2.78,-4.94,.061,wood)
 }
 b(-8.5,2.74,-4.19,5.4,.15,.15,wood)
 scene=house
 bar(-.19,5.82,-.06,-.19,5.82,11.11,.064,cream)
 bar(-.19,.13,.14,-.19,5.82,.14,.05,cream)
 bar(-.19,.13,.14,-.48,.06,.14,.05,cream)
 for(const y of [2.85,5.7]){
  b(-.08,y,D/2,.05,.11,D,cream);b(W/2,y,D+.08,W+.1,.11,.05,cream)
 }
 scene=yard
 for(const [color,matrices] of batches){
  const set=new T.InstancedMesh(leafShape,new T.MeshStandardMaterial({color,flatShading:true}),matrices.length)
  matrices.forEach((v,i)=>set.setMatrixAt(i,v));scene.add(set)
 }
 scene=house
 // Outdoor furniture, rain barrel, tap and coiled hose.
 for(let i=0;i<3;i++)chair(-2.08-.12*i,4.95+.85*i,-1.22+i*.14,true)
 chair(-2.96,7.58,-.39,true)
 b(-2.98,.57,7.55,.37,.18,.17,iron)
 b(-2.98,.58,7.46,.064,.053,.012,0xdd4e27)
 b(-.116,.38,D/2,.055,.76,D,0xdbc391)
 for(let i=0;i<16;i++)b(-.149,.38,.35+i*.68,.013,.73,.011,0x896647)
 bar(-.19,1.06,5.08,-.19,1.06,10.94,.027,cream)
 bar(-.19,1.06,5.08,-.19,2.14,5.08,.027,cream)
 block(-.52,4.41,.84,1)
 b(-.52,.32,4.41,.84,.55,.97,0x796457)
 egg(scene,-.21,.67,4.41,.2,.55,.52,0xa48d76)
 for(const z of [3.96,4.86])egg(scene,-.6,.57,z,.47,.21,.128,0x927c6c)
 bar(-.61,0,10.4,-.61,1,10.4,.39,0x717977);block(-.61,10.4,.78,.78)
 for(const y of [.05,.38,.72,.99])bar(-.61,y,10.4,-.61,y+.04,10.4,.402,iron)
 bar(-.61,1.03,10.4,-.61,1.04,10.4,.365,0x304644)
 bar(1,.03,11.5,1,.34,11.5,.14,0xe6a525,.18)
 bar(1,.35,11.5,1,.36,11.5,.15,wood)
 bar(1,1,11.02,1,1,11.32,.029,iron)
 const hose=[[1,1,11.32],[1.3,.08,11.74],[.44,.05,12.12],[-1.31,.04,11.66],[-1.81,.04,9.31],[-1.32,.04,9.84],[-2.13,.052,11.53],[-1.91,.042,12.67],[-.65,.04,12.34],[-1.68,.041,11.51],[-2.8,.04,11.76]]
 mesh(scene,new T.TubeGeometry(new T.CatmullRomCurve3(hose.map(p=>new T.Vector3(...p))),120,.019,7,false),0xe57d21,0,0,0)
 scene=yard
 // Batch by spatial cell, retaining all moving pivots and interactive meshes.
 const bins=new Map(),moving=new Set([...gardenPots,fire,skyDome,...doors.map(v=>v.pivot)]),lamps=[]
 yard.updateMatrixWorld(true)
 yard.traverse(o=>{
 if(o.isPointLight)lamps.push({o,p:o.getWorldPosition(new T.Vector3())})
 if(!o.isMesh||o.isInstancedMesh||o.children.length||o.name||o.material.transparent||!o.material.isMeshStandardMaterial)return
 for(let k=o;k;k=k.parent)if(moving.has(k))return
 const p=o.getWorldPosition(new T.Vector3()),key=[Math.floor(p.x/6),Math.floor(p.z/6),Math.floor(p.y/H),o.material.map?.uuid||'flat'].join('/')
 if(!bins.has(key))bins.set(key,[])
 bins.get(key).push(o)
 })
 for(const list of bins.values()){
 if(list.length<2)continue
 const n=list.reduce((s,o)=>s+o.geometry.attributes.position.count,0)
 const pos=new Float32Array(n*3),norm=new Float32Array(n*3),uv=new Float32Array(n*2),rgb=new Float32Array(n*3),idx=[]
 let off=0
 for(const o of list){
 const g=o.geometry.clone().applyMatrix4(o.matrixWorld),a=g.attributes,p=a.position
 pos.set(p.array,off*3);norm.set(a.normal.array,off*3);if(a.uv)uv.set(a.uv.array,off*2)
 for(let i=0;i<p.count;i++)o.material.color.toArray(rgb,(off+i)*3)
 for(let i=0;i<(g.index?.count||p.count);i++)idx.push(off+(g.index?g.index.getX(i):i))
 off+=p.count;o.parent.remove(o);o.geometry.dispose();g.dispose()
 }
 const g=new T.BufferGeometry()
 for(const [k,v] of Object.entries({position:pos,normal:norm,uv,color:rgb}))g.setAttribute(k,new T.BufferAttribute(v,k==='uv'?2:3))
 g.setIndex(idx)
 const m=list[0].material.clone();m.vertexColors=true;m.color.set(0xffffff)
 mesh(yard,g,m,0,0,0)
 }
 yard.traverse(o=>{if(o.isMesh&&o!==skyDome&&!o.material.transparent)o.receiveShadow=o.castShadow=true})
 function limitLights(){
 const v=new T.Vector3(...eye)
 lamps.sort((a,b)=>a.p.distanceToSquared(v)-b.p.distanceToSquared(v))
 lamps.forEach(({o},i)=>o.visible=i<6)
 }
 limitLights()
 yard.onBeforeRender=limitLights; ch.dispose=()=>{
 const set=new Set()
 yard.traverse(o=>{if(o.geometry)set.add(o.geometry);if(o.material){set.add(o.material);if(o.material.map)set.add(o.material.map)}if(o.isInstancedMesh)set.add(o)})
 set.forEach(o=>o.dispose());moon.shadow.dispose()
 }
 // Use the same angle and arm lengths as the mesh for continuous elevation.
 function stair(x,z){
  const local=z-house.position.z
  if(x<exitX||x>W||local<north||local>south)return null
  const dz=local-cz
  if(x<cx){
   if(dz>=inner)return x<foot?null:rise*lower*(x-foot)/(cx-foot)
   if(dz<=-inner)return H-rise*upper*(x-exitX)/(cx-exitX)
   return null
  }
  return rise*(lower+bend*Math.atan2(x-cx,dz)/Math.PI)
 }
 const within=(x,z,a,c,w,d)=>Math.abs(x-a)<w&&Math.abs(z-c)<d
 ch.canWalk=(x,z)=>{
  if(Math.abs(x)>15.75||z< -13.75||z>15.75)return false
  const y=stair(x,z),floor=level>H/2?H:0
  if(Math.abs((y??floor)-level)>.21)return false
  if(floor&&!within(x,z,W/2,house.position.z+D/2,W/2,D/2)&&!within(x,z,balconyX,house.position.z+midZ,balconyWidth/2,balconyDepth/2+.01))return false
  if(blocks.some(([a,c,w,d,y])=>floor===y&&within(x,z,a,c,w,d)))return false
  return !doors.some(o=>o.y===floor&&o.t<.8&&within(x,z,o.x,o.z,o.along?o.width/2:.23,o.along?.23:o.width/2))
 }
 let burning=false,level=0
 function interaction(){
  const [x,,z]=eye
  const door=doors.find(o=>o.y===level&&Math.hypot(x-o.x,z-o.z)<1.17)
  if(door&&!ch.fixed)return [door.open?'Закрыть дверь':'Открыть дверь',()=>{
   if(door.open&&Math.hypot(x-door.x,z-door.z)<.43)return
   door.open=!door.open;playSample('hinge',.27)
  }]
  if(!level&&x<partition&&Math.hypot(x-fire.position.x,z-fire.position.z)<1.15)return [burning?'Прикрыть заслонку':'Растопить печь',()=>{
   burning=!burning;fire.material.color.setHex(burning?0xff9b32:0x231914)
  }]
 }
 block(-5,7,1.04,.5,0)
 const cast=summerGuests8(yard,weave5,tube5,rnd)
 const story=dachaStory(ch,cast,doors,house,weave5,(x,z)=>Math.abs(x)<13&&z>-12&&z<14&&!(x>-.32&&z>1.82)&&!blocks.some(([a,c,w,d,y])=>!y&&within(x,z,a,c,w,d)),()=>{burning=true;fire.material.color.setHex(0xff9b32)})
 ch.action=()=>{if(!story.use())interaction()?.[1]()}
 ch.update=(dt,t)=>{
  limitLights()
  const [x,,z]=eye
  skyDome.position.set(x,eye[1],z)
  level=stair(x,z)??(level>H/2?H:0)
  eye[1]=1.58+level+Math.max(-.017,Math.min(.017,eye[1]-1.58))
  for(const o of doors){
   o.t=Math.max(0,Math.min(1,o.t+(o.open?1:-1)*dt*2.6))
   o.pivot.rotation.y=o.angle+o.swing*smooth47(o.t)*Math.PI/2
  }
  flame.intensity=burning?2+.22*Math.sin(t*19)+.18*Math.sin(t*27):0
  const action=interaction()
  $('prompt').textContent=action?'E — '+action[0]:''
  story.tick(dt)
 }
}



