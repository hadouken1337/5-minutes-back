// Plan in metres. North is -Z. The two panoramas face north and east respectively.
function buildApartment(){
 const scene=new T.Scene(),obstacles=[],half=Math.PI/2
 const cream=0xd7c5ad,wood=0x9c5e38,trim=0x472722,steel=0x868789,ink=0x201e24
 let parent=scene
 const b=(...args)=>cube(parent,...args)
 function solid(x,y,z,w,h,d,m){
  const pos=parent.localToWorld(new T.Vector3(x,0,z))
  const [width,depth]=parent.rotation.y?[d,w]:[w,d]
  obstacles.push([pos.x,pos.z,width/2+.21,depth/2+.21])
  return b(x,y,z,w,h,d,m)
 }
 const glow=color=>new T.MeshBasicMaterial({color})
 // Sample wall finishes and prints in the panoramas' 650px preview coordinates.
 function panorama(url){
  const image=new Image(),samples=[]
  image.onload=()=>{
   const scale=image.width/650
   for(const {ctx,map,x,y,w,h} of samples){
    ctx.drawImage(image,x*scale,y*scale,w*scale,h*scale,0,0,ctx.canvas.width,ctx.canvas.height)
    map.needsUpdate=true
   }
  }
  image.src=url
  return samples
 }
 const room=panorama("data:image/jpeg;base64,@@room47.jpg@@")
 const kitchen=panorama("data:image/jpeg;base64,@@kitchen47.jpg@@")
 function finish(src,x,y,w,h,u=1,v=1){
  const ctx=canvas2(w*4,h*4),map=new T.CanvasTexture(ctx.canvas)
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(u,v)
  src.push({ctx,map,x,y,w,h})
  return new T.MeshStandardMaterial({map})
 }
 function print(x,y,z,w,h,m,angle=0){
  const p=mesh(parent,new T.PlaneGeometry(w,h),m,x,y,z)
  p.rotation.y=angle;return p
 }
 const roses=finish(room,150,114,52,30,6,9),brick=finish(kitchen,58,208,88,45,5,3)
 const city=finish(room,505,7,111,183),photos=finish(room,340,78,54,46)
 const shadow=canvas2(128,128)
 for(let i=0;i<32;i++){shadow.fillStyle='#0000000a';shadow.beginPath();shadow.arc(64,64,63-i,0,Math.PI*2);shadow.fill()}
 const ao=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow.canvas),transparent:true,depthWrite:false})
 function floor(x,z,w,d,dark){
  const ctx=canvas2(1024,1024)
  for(let i=0;i<32;i++)for(let j=-1;j<4;j++){
   const a=i*32,c=j*256+(i*83)%256
   ctx.fillStyle='hsl('+(dark?19:31)+',38%,'+((dark?33:61)+Math.random()*9)+'%)'
   ctx.fillRect(a,c,32,256)
   for(let k=0;k<110;k++){
    ctx.fillStyle=k%2?'#4421131a':'#ffe6b814';ctx.fillRect(a+Math.random()*31,c+Math.random()*210,1,Math.random()*46)
   }
  }
  const map=new T.CanvasTexture(ctx.canvas);map.colorSpace=T.SRGBColorSpace
  print(x,0,z,w,d,new T.MeshStandardMaterial({map,roughness:.55})).rotation.x=-half
  b(x,2.77,z,w,.14,d,cream)
 }
 floor(3.4,3.35,6.8,6.7,false)
 floor(1.15,7.8,2.3,2.2,true)
 floor(4.55,8.35,4.5,3.3,true)
 const plaster=canvas2(256,256)
 plaster.fillStyle='#d5c6ab';plaster.fillRect(0,0,256,256)
 for(let i=0;i<24000;i++){
  plaster.fillStyle=i%2?'#4b302319':'#ffffee2a'
  plaster.fillRect(Math.random()*256,Math.random()*256,1,1+Math.random()*3)
 }
 const paper=new T.CanvasTexture(plaster.canvas)
 paper.colorSpace=T.SRGBColorSpace;paper.wrapS=paper.wrapT=T.RepeatWrapping;paper.repeat.set(5,2)
 const cloth=color=>new T.MeshStandardMaterial({color,map:paper,bumpMap:paper,bumpScale:.035,roughness:1})
 const paint=new T.MeshStandardMaterial({map:paper,bumpMap:paper,bumpScale:.011})
 function wall(x,z,w,d,m=paint){
  b(x,1.35,z,w,2.7,d,m)
  b(x,.058,z,w+.045,.116,d+.045,trim)
  b(x,2.65,z,w+.04,.1,d+.04,cream)
 }
 wall(3.4,-.05,6.9,.1);wall(-.05,4.45,.1,9)
 wall(6.85,5,.1,10.1);wall(1.15,8.95,2.4,.1)
 wall(4.55,10.05,4.6,.1,0x964934)
 wall(.5,6.7,1,.14);wall(4.5,6.7,4.6,.14)
 wall(2.3,6.9,.14,.4);wall(2.3,9.25,.14,1.5)
 // Rounded arch, clear width 1.4 m.
 const arch=new T.Shape()
 arch.moveTo(-.7,2.7);arch.lineTo(-.7,1.89)
 arch.bezierCurveTo(-.7,2.51,.7,2.51,.7,1.89)
 arch.lineTo(.7,2.7);arch.closePath()
 mesh(scene,new T.ExtrudeGeometry(arch,{depth:.14,bevelEnabled:false}),cream,2.23,0,7.8).rotation.y=half
 for(let z of [7.1,8.5])b(2.3,.95,z,.19,1.9,.06,wood)
 const rim=new T.CubicBezierCurve3(...[[7.1,1.89],[7.1,2.51],[8.5,2.51],[8.5,1.89]].map(([z,y])=>new T.Vector3(2.3,y,z)))
 mesh(scene,new T.TubeGeometry(rim,24,.035,6,false),wood,0,0,0)
 b(1.6,2.45,6.7,1.2,.5,.14,paint)
 for(let x of [1,2.2])b(x,1.1,6.7,.095,2.2,.2,trim)
 b(1.6,2.2,6.7,1.3,.09,.2,trim)
 const door=group(scene,1.05,0,6.7)
 cube(door,.55,1.09,0,1.1,2.17,.055,wood)
 for(let side of [-1,1]){
  for(let y of [.5,1.58]){
   cube(door,.55,y,.032*side,.88,.79,.015,trim)
   cube(door,.55,y,.041*side,.82,.73,.02,0xae7146)
  }
  cube(door,.97,1.03,.05*side,.07,.17,.055,trim)
  cube(door,.91,1.04,.091*side,.19,.035,.043,0xcba25f)
 }
 let open=true
 door.rotation.y=half
 function nearDoor(){
  const dx=1.6-eye[0],dz=6.7-eye[2]
  const distance=Math.hypot(dx,dz)
  return distance<1.58&&(distance<.42||dx*sin(yaw)-dz*cos(yaw)>.72*distance)
 }
 function use(){
  if(!nearDoor())return
  open=!open;fx(460,.19,.068)
 }
 // Hall coat rack and runner.
 b(.06,1.69,7.81,.1,.24,1.52,trim)
 for(let z of [7.24,7.61,7.98,8.35])b(.15,1.68,z,.14,.038,.045,0xbd9861)
 for(let z of [7.61,7.98]){
  const fabric=z<7.8?0x363338:0x544538
  egg(scene,.18,1.49,z,.13,.21,.23,fabric)
  b(.17,1.09,z,.21,.76,.35,fabric)
  b(.28,1.22,z,.11,.62,.14,fabric).rotation.z=.13
 }
 b(1.22,.009,7.83,1.72,.016,1.32,0x582e2c)
 for(let d of [0,.055,.11])for(let sign of [-1,1]){
  b(1.22,.019,7.83+sign*(.62-d),1.64-2*d,.003,.022,0xb28958)
  b(1.22+sign*(.82-d),.019,7.83,.022,.003,1.24-2*d,0xb28958)
 }
 print(.006,1.35,3.28,4.75,2.7,roses,half)
 print(6.79,1.34,5.63,2.1,2.68,city,-half)
 print(5.48,1.87,.01,1.38,1.05,photos)
 const moon=glow(0x263957),lace=new T.MeshStandardMaterial({color:0xddcbbd,transparent:true,opacity:.43,side:T.DoubleSide})
 function windowAt(x,z){
  b(x,1.61,z,1.83,1.6,.05,moon)
  for(let i=0;i<34;i++)b(x+Math.random()*1.7-.85,1+Math.random()*.61,z+.03,.043,.063,.01,glow(i%4?0x39435c:0xe69754))
  for(let u of [-.9,.26,.9])b(x+u,1.61,z+.07,.065,1.65,.08,cream)
  for(let y of [.81,2.03,2.4])b(x,y,z+.065,1.86,.06,.09,cream)
  b(x,.8,z+.13,2,.07,.28,cream)
  for(let i=0;i<12;i++)b(x-.54+i*.091,.42,z+.1,.079,.62,.18,cream)
  for(let i=0;i<32;i++){
   const side=i<5||i>26
   print(x+(i-15.5)*.068,1.6,z+.23,.104,1.91,side?(z<1?0xb95b58:0x8c4c32):lace,i%2?.82:-.82)
  }
 }
 windowAt(3.8,.02)
 parent=group(scene,6.78,0,3.36);parent.rotation.y=-half
 windowAt(0,0)
 parent=scene
 function table(x,z,w,d,h,m){
  solid(x,h,z,w,.075,d,m)
  for(let i of [-1,1])for(let j of [-1,1])b(x+i*(w/2-.069),h/2,z+j*(d/2-.069),.054,h,.054,trim)
 }
 // Sofa bed, cupboards, soft furnishings and shelves.
 solid(.58,.24,2.99,1.03,.44,2.32,cloth(0xb77b72))
 for(let z of [2.28,3,3.72]){
  b(.2,.79,z,.27,.68,.709,cloth(0xd2887c)).rotation.z=.14
  for(let u of [-.17,.17])egg(scene,.338,.79,z+u,.016,.028,.028,trim)
 }
 b(1.09,.24,3,.035,.23,2,cloth(0xb77964))
 for(let z of [1.87,4.11])b(.57,.48,z,1.05,.42,.18,0x855045)
 b(.71,.49,3,.84,.12,2,finish(room,201,187,39,19,3,7))
 for(let i of [0,1]){
  const cushion=b(.56,.74,2.26+i*1.42,.22,.46,.54,cloth(i?0xdf9585:0x433e48))
  cushion.rotation.set(.19,.12,-.45)
 }
 for(let z of [1.45,4.53]){
  solid(.3,1.19,z,.6,2.38,.64,trim)
  b(.609,1.19,z,.034,2.27,.58,cloth(0xe4b88e));b(.64,1.08,z,.045,.24,.033,0xb89154)
 }
 for(let y of [1.66,2.04,2.38]){
  b(.2,y,3,.4,.055,2.55,trim)
  for(let j=0;j<12;j++)b(.25,y+.14,1.86+j*.091,.18,.18+Math.random()*.12,.079,[wood,ink,cream,0x503737][j%4])
 }
 // Narrow table below the second window.
 table(6.23,3.36,.63,1.64,.77,wood)
 for(let i=0;i<5;i++){
  const m=b(6.19,.83+i*.037,3.77,.36,.034,.25,i%2?trim:cream)
  m.rotation.y=.17*sin(i*3)
 }
 for(let z of [2.78,2.95,3.26]){
  rod(scene,[6.31,.81,z],[6.31,1.04,z],.05,0x355444)
  rod(scene,[6.31,1.04,z],[6.31,1.14,z],.025,0x355444)
  rod(scene,[6.31,.86,z],[6.31,.98,z],.051,cream)
 }
 parent=group(scene,1.37,0,2.84)
 solid(4.94,.24,2.77,.95,.45,1.97,0x222433)
 b(5.27,.65,2.77,.27,.6,1.97,0x232433)
 for(let z of [2.3,3.24])b(4.81,.48,z,.69,.16,.9,0x303141)
 // CRT and desk.
 parent=group(scene,1.6,0,0)
 solid(2.12,.19,.59,1.13,.37,.69,wood)
 b(2.12,.71,.6,.86,.67,.55,steel);b(2.12,.72,.883,.74,.54,.035,0x131521)
 table(3.88,.51,1.8,.82,.77,wood)
 b(3.91,.92,.4,.09,.3,.1,ink);b(3.91,1.18,.4,.72,.47,.08,ink)
 const screen=glow(0x526998)
 b(3.91,1.18,.445,.66,.4,.012,screen);b(3.91,.83,.76,.53,.04,.18,ink)
 b(4.55,1.05,.46,.31,.52,.52,ink)
 solid(3.8,.49,1.39,.54,.12,.57,ink);b(3.8,.88,1.65,.56,.77,.1,ink)
 rod(parent,[3.8,.06,1.39],[3.8,.48,1.39],.05,steel)
 for(let a=0;a<6;a++)rod(parent,[3.8,.1,1.39],[3.8+.33*cos(a),.04,1.39+.33*sin(a)],.03,ink)
 // Analogue controls, cassette deck, computer peripherals.
 b(2.12,.19,.945,.94,.25,.02,trim)
 b(2.12,.24,.973,.61,.104,.08,ink)
 b(2.08,.25,1.016,.36,.012,.008,steel)
 const standby=glow(0xfe3d1c)
 b(2.36,.26,1.018,.025,.013,.01,standby)
 for(let i=0;i<6;i++)b(2.17+i*.048,.412,.881,.034,.02,.02,ink)
 b(2.49,.41,.884,.018,.014,.01,standby)
 for(let j=0;j<2;j++)b(4.55,1.14+j*.08,.728,.272,.058,.02,0x3f3c3a)
 b(4.63,.98,.726,.021,.022,.01,glow(0x87ff9a))
 egg(parent,4.29,.854,.75,.049,.036,.071,ink)
 for(let j=0;j<4;j++)for(let i=0;i<12;i++)
  b(3.69+i*.04,.854,.7+j*.037,.035,.013,.029,0x696566)
 for(let i=0;i<2;i++){
  const cable=new T.CatmullRomCurve3([[4.5,1.04,.18],[4.45,.49,.21],[4.4,.035,.34],[4.02,.024,.52+i*.22],[3.57,.026,.26],[3.7,.78,.23]].map(v=>new T.Vector3(...v)))
  mesh(parent,new T.TubeGeometry(cable,32,.009,5,false),ink,0,0,0)
 }
 // Kitchen counter, stove, extractor and fridge.
 parent=group(scene,7.8,0,1.2);parent.rotation.y=-half
 windowAt(6.99,1.02)
 print(5.58,.54,2.44,2.87,1.08,brick,half)
 print(5.59,1.65,1.85,.58,.52,finish(kitchen,219,107,27,25),half)
 solid(8.44,.46,2.54,.72,.92,3.05,wood)
 b(8.41,.94,2.55,.78,.06,3.07,steel)
 for(let z of [1.42,2.14,3.58]){
  for(let y of [.47,1.98]){
   b(8.47,y,z,.61,.8,.69,0xd3aa80);b(8.15,y,z,.04,.79,.675,0xdaba94)
   b(8.1,y,z-.24,.055,.17,.028,trim)
  }
 }
 b(8.06,.5,2.87,.09,.86,.74,steel);b(8,.46,2.87,.04,.52,.59,ink)
 for(let i=0;i<5;i++)rod(parent,[7.98,.8,2.61+i*.13],[8.02,.8,2.61+i*.13],.037,ink)
 b(7.958,.695,2.87,.053,.045,.58,steel)
 for(let i of [-1,1])for(let j of [-1,1])rod(parent,[8.4+i*.16,.97,2.87+j*.16],[8.4+i*.16,.991,2.87+j*.16],.13,ink)
 egg(parent,8.29,1.12,2.74,.146,.135,.146,steel)
 rod(parent,[8.29,1.23,2.74],[8.29,1.26,2.74],.083,ink)
 rod(parent,[8.29,1.12,2.83],[8.29,1.25,2.96],.054,steel,.032)
 mesh(parent,new T.TorusGeometry(.117,.017,8,24,Math.PI),ink,8.29,1.21,2.74).rotation.y=half
 b(8.42,1.76,2.87,.74,.12,.76,steel);b(8.61,2.13,2.87,.36,.72,.34,steel)
 b(8.38,.978,1.66,.47,.015,.6,ink)
 rod(parent,[8.66,.97,1.66],[8.66,1.26,1.66],.023,steel)
 rod(parent,[8.66,1.26,1.66],[8.4,1.26,1.66],.023,steel)
 solid(8.37,.96,4.54,.83,1.92,.87,steel)
 for(let y of [.4,1.37])b(7.93,y,4.54,.07,y<1?.76:1.13,.85,0xb7af9f)
 for(let y of [.63,1.03])b(7.87,y,4.27,.055,.27,.033,trim)
 for(let i=0;i<4;i++)b(7.888,1.41+.19*sin(i*2),4.3+i*.15,.018,.105,.109,[trim,cream,wood,0x456372][i]).rotation.x=.29*sin(i)
 table(6,2.57,.79,1.62,.76,finish(kitchen,211,206,44,12,4,8))
 for(let z of [1.5,3.62])table(6,z,.43,.42,.44,wood)
 for(let z of [2.26,2.95]){
  rod(parent,[6,.8,z],[6,.83,z],.17,cream)
  rod(parent,[5.8,.8,z+.16],[5.8,.95,z+.16],.065,0x88473b)
 }
 rod(parent,[7.35,.84,1.25],[7.35,1.04,1.25],.105,0x77412e)
 for(let i=0;i<13;i++)egg(parent,7.35+.12*sin(i),1.11+.09*cos(i),1.25,.048,.17,.054,0x42633a).rotation.z=sin(i)*-.82
 parent=scene
 for(const [x,z,w,d] of obstacles)if(w>.34)print(x,.007,z,2.8*w,2.8*d,ao).rotation.x=-half
 function hitsDoor(x,z,angle){
  const u=x-1.05,v=z-6.7
  const t=Math.max(0,Math.min(1.1,u*cos(angle)-v*sin(angle)))
  return Math.hypot(u-t*cos(angle),v+t*sin(angle))<.24
 }
 function free(x,z){
  if(x<.23||x>6.57||z<.23||z>9.77||(x<2.6&&z>8.67))return false
  if(Math.abs(z-6.7)<.3&&(x<1.27||x>1.93))return false
  if(z>6.7&&Math.abs(x-2.3)<.3&&(z<7.35||z>8.25))return false
  return !hitsDoor(x,z,door.rotation.y)&&!obstacles.some(([a,c,w,d])=>Math.abs(x-a)<w&&Math.abs(z-c)<d)
 }
 const ambient=new T.HemisphereLight(0x8697cd,0x423443,.22),lamp=glow(0x45424a)
 scene.add(ambient)
 function point(x,y,z,color,intensity,range){
  const l=new T.PointLight(color,intensity,range,1.8);l.position.set(x,y,z);scene.add(l);return l
 }
 // Cache shadows while the furniture and the ceiling lights are stationary.
 scene.traverse(o=>{
  if(!o.isMesh||o.material.transparent||o.material.isMeshBasicMaterial)return
  o.receiveShadow=true
  o.castShadow=o.parent!==door&&o.geometry.type!=='PlaneGeometry'
 })
 if(renderer.shadowMap)renderer.shadowMap.enabled=true
 const lights=[[3.25,3.33],[4.58,8.41],[1.22,7.87]].map(([x,z])=>{
  rod(scene,[x,2.69,z],[x,2.38,z],.015,trim)
  egg(scene,x,2.38,z,.18,.13,.18,lamp)
  const light=point(x,2.19,z,0xffcb91,0,6)
  if(z!==7.87){
   light.castShadow=true
   light.shadow.mapSize.set(512,512)
   light.shadow.camera.near=.08
   light.shadow.normalBias=.027
   light.shadow.bias=-.0003
   light.shadow.autoUpdate=false
   light.shadow.needsUpdate=true
  }
  return light
 })
 point(3.8,1.7,.65,0x628aff,2.2,4);point(6.2,1.7,8.18,0x609acb,1.6,4)
 point(6.26,1.72,3.34,0x7d89bc,1.9,4)
 const monitor=point(5.52,1.22,.7,0x748aff,.4,2.4)
 scene.fog=new T.FogExp2(0x080c19,.117)
 // Faint analogue grain is stronger in the unlit apartment.
 const film=new T.ShaderMaterial({
  transparent:true,depthTest:false,depthWrite:false,
  uniforms:{frame:{value:0},amount:{value:.055}},
  vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
   uniform float frame,amount;
   void main(){
    vec2 p=floor(gl_FragCoord.xy)+vec2(frame*7.,frame*13.);
    float n=fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
    float scan=mod(floor(gl_FragCoord.y),3.)==0. ? .045 : 0.;
    gl_FragColor=vec4(vec3(.58),n*amount+scan*.08);
   }`
 })
 const grain=mesh(scene,new T.PlaneGeometry(2,2),film,0,0,0)
 grain.frustumCulled=false;grain.renderOrder=10
 const warm=new T.Color(0xffe6cd)
 function tick(dt,level){
  const angle=Math.max(0,Math.min(half,door.rotation.y+(open?1:-1)*dt*2.7))
  if(hitsDoor(eye[0],eye[2],angle))open=!open
  else door.rotation.y=angle
  $('prompt').textContent=nearDoor()?'E — '+(open?'закрыть':'открыть')+' дверь':''
  film.uniforms.frame.value=Math.floor(elapsed*15)%128
  film.uniforms.amount.value=.052-level*.027
  ambient.color.setHex(0x8697cd).lerp(warm,level)
  ambient.intensity=.22+.72*level
  scene.fog.density=.117-.1*level
  monitor.intensity=(.45+.16*sin(elapsed*15)*sin(elapsed*2))*(1-level*.85)
  screen.color.setRGB(.12,.2,.28+monitor.intensity)
  lamp.color.setRGB(.04+level,.04+.85*level,.06+.57*level)
  lights.forEach((l,i)=>l.intensity=level*[6.4,4.6,1.7][i])
 }
 return {scene,free,tick,use}
}
