// Plan in metres. North is -Z. The two panoramas face north and east respectively.
function buildApartment(night=false,nightmare=false){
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
 floor(2.625,4.075,5.25,5.25,false)
 floor(1.15,7.8,2.3,2.2,true)
 floor(4.55,8.575,4.5,3.75,true)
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
 wall(2.625,1.4,5.35,.1);wall(-.05,5.2,.1,7.5)
 wall(5.3,4.075,.1,5.25);wall(6.85,8.575,.1,3.85)
 wall(.53,8.95,1.16,.1);wall(2.21,8.95,.28,.1)
 wall(4.55,10.5,4.6,.1,0x964934)
 wall(.5,6.7,1,.14);wall(4.5,6.7,4.6,.14)
 wall(2.3,6.9,.14,.4);wall(2.3,9.475,.14,1.95)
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
 door.rotation.y=open?half:0
 function nearDoor(){
  const dx=1.6-eye[0],dz=6.7-eye[2]
  const distance=Math.hypot(dx,dz)
  return distance<1.58&&(distance<.42||dx*sin(yaw)-dz*cos(yaw)>.72*distance)
 }
 // The bathroom door only travels a handspan into its pocket.
 const bath=group(scene,1.59,0,8.969)
 bath.name="bathroom-door"
 const voidMat=glow(0x020204)
 b(1.59,2.4,8.95,.96,.6,.1,paint)
 b(1.59,1.05,9.42,1.1,2.12,.06,voidMat)
 for(let x of [1.11,2.07]){
  b(x,1.05,8.889,.066,2.1,.08,trim)
  b(x,1.05,9.216,.035,2.1,.43,voidMat)
 }
 for(let y of [0,2.1])b(1.59,y,9.17,1,.04,.58,voidMat)
 b(1.59,2.106,8.889,1.027,.084,.08,trim)
 cube(bath,0,1.05,0,.96,2.1,.042,0x776451)
 for(let y of [.53,1.55]){
  cube(bath,0,y,-.027,.793,.84,.019,trim)
  cube(bath,0,y,-.039,.738,.79,.014,cloth(0xb4a68c))
 }
 cube(bath,.373,1.02,-.054,.067,.25,.02,trim)
 cube(bath,.373,1.02,-.082,.036,.191,.043,steel)
 const face=group(scene,1.948,1.57,9.17)
 face.name='bathroom-visitor'
 // Keep the visitor in half-shadow, independent of the lights in the hall.
 const pale=new T.ShaderMaterial({
  vertexShader:`varying vec3 n;
   void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 n;
   void main(){
    float key=max(0.,dot(normalize(n),normalize(vec3(-.72,.34,.52))));
    float dust=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.3,36.1)))*43758.);
    gl_FragColor=vec4(vec3(.48,.5,.46)*(.08+.92*key)*(.73+.27*dust),1.);
   }`
 })
 const bone=glow(0x988b74),hollow=glow(0x060507),bruise=glow(0x201e23)
 egg(face,0,.022,0,.119,.172,.1,bruise)
 egg(face,0,.034,-.025,.105,.15,.089,pale)
 egg(face,0,-.061,-.026,.082,.096,.073,pale)
 for(let side of [-1,1]){
  const x=side*.044
  egg(face,x,.027,-.105,.041,.035,.017,bruise).rotation.z=side*.27
  egg(face,x,.026,-.114,.035,.026,.016,hollow)
  egg(face,x,.025,-.13,.009,.01,.004,glow(0xf6f5d9))
  egg(face,x,.025,-.134,.003,.006,.003,hollow)
  for(let i=0;i<3;i++)egg(face,x+side*i*.009,-.009,-.103+i*.004,.002,.025-i*.005,.004,bruise)
  egg(face,side*.012,-.018,-.119,.007,.004,.004,hollow)
  for(let i=0;i<6;i++)egg(face,side*(.097+i*.006),-.012,0,.012,.22-.013*i,.07,hollow)
 }
 egg(face,0,.005,-.107,.013,.028,.017,pale)
 egg(face,0,-.079,-.096,.061,.042,.018,hollow)
 for(let i=-6;i<=6;i++){
  const x=i*.009,y=-.059+.00049*i*i
  egg(face,x,y,-.112+.00034*i*i,.004,.009+.003*sin(i),.004,bone)
  egg(face,x,-.106+.00075*i*i,-.107+.00034*i*i,.004,.006,.003,bone)
 }
 // Start lazily: the menu creates the scene before the first audio gesture.
 let ambience=null,quiet=false
 const toneSources=[]
 function stopTone(){for(const source of toneSources.splice(0))source.stop()}
 function toggleAmbience(){
  quiet=!quiet
  note(quiet?'Эмбиент выключен':'Эмбиент включён')
 }
 function roomTone(){
  const output=bus(mix.main,0)
  output.connect(bus(mix.room,.55))
  function tone(hz,level,side){
   const osc=ctx.createOscillator(),pan=ctx.createStereoPanner()
   pan.pan.value=side;pan.connect(output)
   osc.frequency.value=hz;osc.connect(bus(pan,level));osc.start()
   toneSources.push(osc);return osc
  }
  tone(67,.036,-.32)
  const hum=tone(67.49,.032,.32)
  const overtone=tone(134,.014,.1)
  const air=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
  air.buffer=mix.noise;air.loop=true
  filter.type='bandpass';filter.Q.value=2.7
  air.connect(filter);filter.connect(bus(output,.094));air.start();toneSources.push(air)
  let next=4
  return (t,level)=>{
   const now=ctx.currentTime
   // In the final panel deepen the drone, increase beating and bring the creaks closer.
   const dread=story?.dread()
   const volume=dread?1.86+.26*sin(t*1.7):(1-.68*level)*(.78+.14*sin(t*.39))
   output.gain.setTargetAtTime(quiet||story?.outside()?0:volume,now,.28)
   hum.frequency.setTargetAtTime(dread?69.6+.7*sin(.73*t):67.49,now,.25)
   overtone.frequency.setTargetAtTime(134+1.6*sin(.27*t)+.64*sin(.53*t),now,.18)
   filter.frequency.setTargetAtTime(dread?265+145*sin(t*1.24):460+160*sin(t*.31)+100*cos(t*.81),now,.2)
   if(dread&&next-t>4)next=t+.42
   if(t<next)return
   next=t+(dread?2.5+Math.random():8+Math.random()*10)
   const pan=ctx.createStereoPanner()
   pan.pan.value=Math.random()*1.7-.85;pan.connect(output)
   const base=185+Math.random()*105
   for(const [ratio,volume] of [[1,.019],[1.51,.01],[2.03,.005]]){
    const src=ctx.createOscillator(),gain=bus(pan,0)
    src.frequency.setValueAtTime(base*ratio,now)
    src.frequency.exponentialRampToValueAtTime(base*1.14*ratio,now+.65)
    src.frequency.exponentialRampToValueAtTime(base*.93*ratio,now+2.7)
    gain.gain.linearRampToValueAtTime(volume,now+.55)
    gain.gain.exponentialRampToValueAtTime(.0001,now+3.1)
    src.connect(gain);src.start();src.stop(now+3.2)
   }
  }
 }
 function bathroomScream(){
  if(!mix||!clips.scream47)return
  const src=ctx.createBufferSource(),gain=bus(mix.main,0),now=ctx.currentTime
  src.buffer=clips.scream47
  gain.connect(bus(mix.room,.4))
  gain.gain.setValueAtTime(0,now)
  gain.gain.linearRampToValueAtTime(.32,now+.055)
  gain.gain.setValueAtTime(.32,now+.86)
  gain.gain.exponentialRampToValueAtTime(.0001,now+1.31)
  src.connect(gain);src.start(now);src.stop(now+1.32)
 }
 let ajar=false,gap=0,occupiedPlayed=false,scareUsed=false,faceUntil=0
 face.visible=false
 function nearBath(){
  const dx=1.59-eye[0],dz=8.93-eye[2]
  return eye[2]>7.16&&eye[0]<2.27&&dx*sin(yaw)-dz*cos(yaw)>.6*Math.hypot(dx,dz)
 }
 function use(lightOn){
  if(briefs?.use())return
  if(story?.use())return
  if(nearBath()){
   if(lightOn){
    if(!occupiedPlayed&&clips.occupied47){
     speak('occupied47')
     occupiedPlayed=true
    }
    return
   }
   ajar=!ajar;fx(183,.49,.078);fx(742,.24,.032,.16)
  }else if(nearDoor()){open=!open;fx(460,.19,.068)}
 }
 // Hand-painted «нет пути 1337» on the plaster opposite the kitchen arch.
 const graffiti=canvas2(1024,512)
 graffiti.strokeStyle=graffiti.fillStyle='#080706'
 graffiti.lineJoin='round';graffiti.lineCap='round'
 const strokes=[
  'M77 88L66 213M67 154L147 137M151 76L141 205',
  'M191 151Q279 141 259 99C229 47 157 166 205 194Q235 211 271 176',
  'M292 89L391 75M349 84L331 199',
  'M463 195L476 82L551 69L539 186',
  'M584 76Q583 252 662 96M671 65Q652 250 594 240',
  'M712 70L811 57M766 67L749 184',
  'M843 64Q827 289 927 52L919 173',
  'M246 335L310 277L299 445',
  'M371 297Q521 226 402 350C522 316 452 461 356 434',
  'M515 289Q675 216 550 342C672 309 603 457 499 427',
  'M654 278L799 260L691 433M674 349L767 338'
 ]
 strokes.forEach((path,i)=>{
  graffiti.lineWidth=i<7?19:25
  graffiti.stroke(new Path2D(path))
 })
 for(const [x,y,length] of [[66,211,37],[143,202,15],[539,183,48],[920,170,26],[300,441,42],[694,427,18]]){
  graffiti.fillRect(x-2,y,4,length)
  graffiti.beginPath();graffiti.arc(x,y+length,3,0,Math.PI*2);graffiti.fill()
 }
 const lettering=new T.MeshStandardMaterial({map:new T.CanvasTexture(graffiti.canvas),transparent:true,depthWrite:false,roughness:1})
 print(.004,1.53,7.83,1.92,.96,lettering,half)
 print(.006,1.35,4.12,3.97,2.7,roses,half)
 // One road and skyline, with continuous UVs around the sofa corner.
 const corner=1.42/(1.42+2.89)
 function mural(x,z,width,angle,start,end){
  const panel=print(x,1.34,z,width,2.68,city,angle)
  const uv=panel.geometry.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setX(i,start+(end-start)*uv.getX(i))
 }
 mural(5.244,5.914,1.42,-half,0,corner)
 mural(3.799,6.624,2.89,Math.PI,corner,1)
 print(4.21,1.87,1.46,1.38,1.05,photos)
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
   print(x+(i-15.5)*.068,1.6,z+.23,.104,1.91,side?(x<5?0xb95b58:0x8c4c32):lace,i%2?.82:-.82)
  }
 }
 windowAt(2.33,1.47)
 parent=group(scene,5.23,0,3.98);parent.rotation.y=-half;parent.scale.x=.84
 windowAt(0,0)
 parent=scene
 function table(x,z,w,d,h,m){
  solid(x,h,z,w,.075,d,m)
  for(let i of [-1,1])for(let j of [-1,1])b(x+i*(w/2-.069),h/2,z+j*(d/2-.069),.054,h,.054,trim)
 }
 // Inflated cloth surfaces with a pinched seam and soft corners.
 function pillow(x,y,z,w,h,d,m){
  const geo=new T.SphereGeometry(1,40,28),pos=geo.attributes.position
  const soft=v=>Math.sign(v)*Math.pow(Math.abs(v),.61)
  for(let i=0;i<pos.count;i++){
   const u=soft(pos.getX(i)),v=soft(pos.getY(i)),t=pos.getZ(i)
   const puff=t*(1+.08*cos(8*u)*cos(5*v))
   pos.setXYZ(i,u*w*.5,v*h*.5,d*.5*(puff+.19*u*v-.08*v*v))
  }
  geo.computeVertexNormals()
  return mesh(parent,geo,m,x,y,z)
 }
 // Sofa bed, cupboards, soft furnishings and shelves.
 parent=group(scene,0,0,1.28)
 solid(.58,.24,2.99,1.03,.44,2.32,cloth(0xb77b72))
 for(let z of [2.28,3,3.72]){
  b(.2,.79,z,.27,.68,.709,cloth(0xd2887c)).rotation.z=.14
  for(let u of [-.17,.17])egg(parent,.338,.79,z+u,.016,.028,.028,trim)
 }
 b(1.09,.24,3,.035,.23,2,cloth(0xb77964))
 for(let z of [1.87,4.11])b(.57,.48,z,1.05,.42,.18,0x855045)
 b(.71,.49,3,.84,.12,2,finish(room,201,187,39,19,3,7))
 for(let i of [0,1]){
  const cushion=pillow(.56,.74,2.26+i*1.42,.62,.49,.28,cloth(i?0xdf9585:0x433e48))
  cushion.rotation.set(.05,half-.1,-.45)
 }
 for(let z of [1.45,4.53]){
  solid(.3,1.19,z,.6,2.38,.64,trim)
  b(.609,1.19,z,.034,2.27,.58,cloth(0xe4b88e));b(.64,1.08,z,.045,.24,.033,0xb89154)
 }
 for(let y of [1.66,2.04,2.38]){
  b(.2,y,3,.4,.055,2.55,trim)
  for(let j=0;j<12;j++)b(.25,y+.14,1.86+j*.091,.18,.18+Math.random()*.12,.079,[wood,ink,cream,0x503737][j%4])
 }
 // The tall corner wardrobe and the slatted chair beside the television.
 parent=scene
 solid(.57,1.17,1.82,1.08,2.34,.66,trim)
 for(let x of [.32,.83]){
  b(x,1.17,2.16,.49,2.26,.04,cloth(0xe9c098))
  b(x+(x<.5?.185:-.185),1.03,2.202,.024,.22,.035,0x89643b)
 }
 for(let i=0;i<8;i++)b(.72+.18*sin(i),1.45+.071*i,2.19,.065,.052,.009,[ink,trim,wood][i%3]).rotation.z=i
 for(let x of [.26,.72])b(x,2.45,1.87,.4,.21,.45,x<.5?ink:0x684d40)
 table(1.32,2.37,.46,.44,.47,0x8c4231)
 for(let dx of [-.2,.2])b(1.32+dx,.73,2.18,.047,.57,.047,wood)
 for(let y of [.68,.82,.96])b(1.32,y,2.18,.42,.077,.035,wood)
 b(1.32,.526,2.39,.33,.045,.23,0x326443).rotation.y=.19
 // Small table next to the return of the computer desk.
 table(4.66,3.95,.69,1.18,.765,wood)
 for(let i=0;i<4;i++)b(4.66,.814+i*.025,4.34,.37,.023,.24,i%2?0x395c44:cream).rotation.y=.11*i
 function bottle(x,z,h,color,label){
  rod(scene,[x,.804,z],[x,.804+h*.7,z],.05,color)
  rod(scene,[x,.804+h*.7,z],[x,.804+h*.82,z],.05,color,.021)
  rod(scene,[x,.804+h*.82,z],[x,.804+h,z],.021,color)
  rod(scene,[x,.804+h,z],[x,.824+h,z],.023,label)
  rod(scene,[x,.852,z],[x,.852+h*.31,z],.051,label)
 }
 bottle(4.75,3.61,.34,0x4c2916,cream);bottle(4.48,3.86,.31,0x376074,0x365782)
 bottle(4.82,4.04,.27,0x2a211c,0xa62723);bottle(4.71,3.83,.38,0x364727,cream)
 rod(scene,[4.49,.806,4.12],[4.49,.916,4.12],.052,steel)
 // Charcoal sectional, long side along the wall beside the bedroom door.
 const denim=cloth(0x363951),velvet=cloth(0x222334)
 solid(3.79,.235,6.13,2.76,.43,.98,velvet)
 solid(4.71,.23,5.19,.92,.44,.91,velvet)
 b(3.79,.686,6.51,2.76,.53,.2,denim)
 b(5.07,.675,5.62,.2,.56,1.77,denim)
 b(2.51,.56,6.11,.2,.35,.95,denim)
 for(let x of [3.01,3.81,4.61])b(x,.485,6.015,.785,.145,.75,denim)
 b(4.66,.485,5.185,.79,.145,.88,denim)
 for(let x of [2.94,4.49]){
  const cushion=pillow(x,.758,6.22,.61,.52,.28,cloth(x<4?0x817071:0x5c6170))
  cushion.rotation.set(.29,.11,x<4?.19:-.21)
 }
 const blanket=cloth(0x877466)
 b(3.76,.571,6,.66,.037,.77,blanket)
 b(3.76,.37,5.62,.66,.42,.04,blanket)
 for(let x of [3.49,3.55,3.97,4.03]){
  b(x,.593,6,.024,.009,.77,cream);b(x,.37,5.595,.024,.42,.009,cream)
 }
 b(1.136,.398,4.32,.027,.31,1.09,finish(room,201,187,39,19,4,1))
 const briefs=nightmare?null:sofaBriefs47(scene,cloth,()=>story?.locked()||story?.outside())
 // CRT and desk.
 const ring=new Image()
 ring.src="data:image/png;base64,@@ring47.png@@"
 const tape=canvas2(384,280),picture=new T.CanvasTexture(tape.canvas)
 picture.colorSpace=T.SRGBColorSpace
 const noise=new Uint8Array(160*96*4)
 const snow=new T.DataTexture(noise,160,96)
 snow.colorSpace=T.SRGBColorSpace
 const day=daytimeScreens47(tape),dial=receiver47(scene)
 let lastFrame=-1,wasLit=false
 function updateScreens(lit){
  const frame=Math.floor(elapsed*18)
  if(frame===lastFrame&&lit===wasLit)return
  wasLit=lit
  screen.map=story?.texture??(lit?day.texture:snow)
  dial.color.setHex(lit?0xffba57:0x37291b)
  lastFrame=frame
  if(lit){
   day.draw(elapsed,(elapsed%248)/248)
   picture.needsUpdate=true
   return
  }
  for(let i=0;i<noise.length;i+=4){
   const v=Math.random()*255
   noise[i]=noise[i+1]=noise[i+2]=v;noise[i+3]=255
  }
  snow.needsUpdate=true
  // Crop only the black margins so the ring stays round on the CRT.
  tape.fillStyle='#000';tape.fillRect(0,0,384,280)
  if(ring.naturalWidth){
   tape.drawImage(ring,117,0,790,576,0,0,384,280)
   const y=40+Math.floor(Math.random()*200),h=2+frame%4
   tape.drawImage(tape.canvas,0,y,384,h,Math.round(3*sin(frame)),y,384,h)
  }
  tape.fillStyle='#0002'
  for(let y=0;y<280;y+=4)tape.fillRect(0,y,384,1)
  tape.fillStyle='#fff4'
  for(let i=0;i<22;i++)tape.fillRect(84+Math.random()*206,Math.random()*280,Math.random()*7,1)
  tape.fillStyle='#fff1';tape.fillRect(0,(frame*3)%280,384,1)
  picture.needsUpdate=true
 }
 parent=group(scene,.28,0,1.45)
 solid(2.12,.19,.59,1.13,.37,.69,wood)
 b(2.12,.71,.6,.86,.67,.55,steel);b(2.12,.72,.883,.74,.54,.035,new T.MeshBasicMaterial({map:picture})).name="ring-tv"
 table(3.88,.51,1.8,.82,.77,wood)
 table(4.435,1.4,.69,.97,.77,wood)
 for(let y of [1.32,1.73])b(4.59,y,1.43,.45,.045,.86,wood)
 for(let z of [1.03,1.83])b(4.75,1.28,z,.07,.95,.05,wood)
 for(let i=0;i<6;i++)b(4.56,1.47,1.16+i*.064,.24,.25,.056,[ink,wood,trim][i%3])
 // Printer, feed tray and a partly ejected page.
 b(3.293,.918,.49,.5,.21,.4,ink)
 b(3.293,1.04,.49,.49,.045,.4,steel)
 b(3.293,1.116,.315,.29,.19,.021,cream).rotation.x=-.22
 b(3.293,.868,.707,.34,.047,.047,0x08070b)
 b(3.293,.856,.781,.234,.008,.16,cream)
 b(3.484,.982,.696,.027,.012,.014,glow(0x9fe278))
 b(3.91,.92,.4,.09,.3,.1,ink);b(3.91,1.18,.4,.72,.47,.08,ink)
 const screen=new T.MeshBasicMaterial({map:snow})
 b(3.91,1.18,.445,.66,.4,.012,screen).name="computer-noise";b(3.91,.83,.76,.53,.04,.18,ink)
 b(4.55,1.05,.46,.31,.52,.52,ink)
 solid(3.8,.49,1.39,.54,.12,.57,ink)
 b(3.8,.956,1.682,.47,.89,.124,ink).rotation.x=.12
 b(3.8,1.315,1.666,.34,.15,.13,cloth(0x614040))
 for(let side of [-1,1]){
  b(3.8+side*.208,.953,1.686,.057,.79,.14,0x753334).rotation.x=.12
  b(3.8+side*.273,.65,1.38,.034,.29,.044,steel)
  b(3.8+side*.273,.79,1.38,.071,.044,.32,ink)
 }
 rod(parent,[3.8,.06,1.39],[3.8,.48,1.39],.05,steel)
 for(let a=0;a<6;a++){
  const x=3.8+.33*cos(a),z=1.39+.33*sin(a)
  rod(parent,[3.8,.1,1.39],[x,.058,z],.03,ink)
  egg(parent,x,.045,z,.042,.045,.04,ink)
 }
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
 // Calendar to the left of the two-tier wooden rack, facing the table.
 const calendar=canvas2(320,286)
 calendar.fillStyle='#fffae9';calendar.fillRect(0,0,320,286)
 calendar.fillStyle='#912720';calendar.font='bold 34px Georgia';calendar.fillText('ДЕКАБРЬ',63,40)
 calendar.font='bold 22px Arial'
 for(let i=0;i<7;i++){
  calendar.fillStyle=i<5?'#332b29':'#b52422'
  calendar.fillText(['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС'][i],14+i*43,79)
  for(let d=i;d<=31;d+=7)if(d)calendar.fillText(String(d),18+i*43,117+Math.floor(d/7)*36)
 }
 const page=new T.CanvasTexture(calendar.canvas);page.colorSpace=T.SRGBColorSpace
 b(5.589,1.646,2.62,.023,.67,.374,trim)
 print(5.607,1.806,2.62,.36,.33,finish(kitchen,220,107,10,18),half)
 print(5.608,1.48,2.62,.36,.32,new T.MeshStandardMaterial({map:page}),half)
 b(5.617,1.643,2.62,.012,.014,.37,steel)
 b(5.602,1.77,1.98,.058,.472,.644,trim)
 for(let z of [1.667,2.293])b(5.694,1.775,z,.227,.492,.032,wood)
 for(let y of [1.55,1.79]){
  b(5.697,y,1.98,.245,.031,.664,wood)
  for(let i=0;i<4;i++){
   const z=1.77+i*.14,h=.13+.028*(i%3)
   rod(parent,[5.708,y+.016,z],[5.708,y+h,z],.05,[0x693719,cream,0x897241,0x446142][i])
   rod(parent,[5.708,y+h,z],[5.708,y+h+.023,z],.052,i%2?trim:0xa33320)
   rod(parent,[5.708,y+.049,z],[5.708,y+.092,z],.051,0xdbc699)
  }
 }
 b(5.68,1.502,2.201,.136,.021,.023,steel)
 b(5.73,1.304,2.201,.03,.398,.177,cloth(0xece3cd))
 for(let y of [1.145,1.18])b(5.748,y,2.201,.01,.018,.178,trim)
 parent=group(scene,7.8,0,1.65);parent.rotation.y=-half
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
 const kettle=group(scene,5.06,1.12,9.94)
 egg(kettle,0,0,0,.146,.135,.146,steel)
 rod(kettle,[0,.11,0],[0,.14,0],.083,ink)
 rod(kettle,[-.09,0,0],[-.22,.13,0],.054,steel,.032)
 mesh(kettle,new T.TorusGeometry(.117,.017,8,24,Math.PI),ink,0,.09,0)
 const story=night?night47(scene,kettle):null
 b(8.42,1.76,2.87,.74,.12,.76,steel);b(8.61,2.13,2.87,.36,.72,.34,steel)
 // Upper cabinets turn the corner above the sink and meet the fridge.
 b(8.58,1.98,4.675,.42,.8,1.55,0xd3aa80)
 for(let z of [4.185,4.705]){
  b(8.35,1.98,z,.04,.79,.51,0xdaba94)
  b(8.312,1.85,z+(z<4.4?.19:-.19),.04,.17,.028,trim)
 }
 b(7.925,1.98,5.235, .89,.8,.43,0xd3aa80)
 for(let x of [7.705,8.15]){
  b(x,1.98,4.999,.434,.79,.04,0xdaba94)
  b(x+(x<8?.16:-.16),1.85,4.959,.028,.17,.04,trim)
 }
 // In kitchen coordinates +Z points towards the arch, +X towards the stove wall.
 // The sink is recessed into the corner worktop. The short return meets the fridge.
 solid(8.44,.39,4.74,.72,.78,1.34,wood)
 solid(8.02,.45,5.17,.23,.9,.55,wood)
 b(8.02,.94,5.17,.23,.06,.55,steel)
 for(let z of [4.38,5.04]){
  b(8.069,.47,z,.042,.82,.636,0xdaba94)
  b(8.03,.76,z,.033,.031,.18,trim)
 }
 for(let x of [8.102,8.718])b(x,.94,4.74,.144,.06,1.34,steel)
 for(let z of [4.16,5.12])b(8.41,.94,z,.48,.06,z<5?.18:.58,steel)
 b(8.41,.791,4.54,.48,.022,.58,0x44474d)
 for(let x of [8.17,8.65])b(x,.87,4.54,.012,.16,.58,steel)
 for(let z of [4.25,4.83])b(8.41,.87,z,.48,.16,.012,steel)
 rod(parent,[8.4,.802,4.54],[8.4,.808,4.54],.053,ink)
 const pipe=new T.CatmullRomCurve3([[8.71,.98,4.57],[8.71,1.29,4.57],[8.54,1.35,4.57],[8.42,1.26,4.57]].map(v=>new T.Vector3(...v)))
 mesh(parent,new T.TubeGeometry(pipe,18,.023,8,false),0xbabdc2,0,0,0)
 b(8.41,1.005,5.04,.23,.055,.12,0xbaa23b)
 for(let i=0;i<4;i++)rod(parent,[8.23,.971+.022*i,3.85],[8.23,.99+.022*i,3.85],.14,cream)
 parent=group(scene,7.8,0,1.2);parent.rotation.y=-half
 // Drawer unit along the return, between the fridge and sink.
 solid(8.145,.447,5.08,.427,.89,.73,wood)
 b(8.145,.94,5.08,.43,.06,.73,steel)
 for(let y of [.167,.463,.759]){
  b(8.145,y,4.699,.409,.279,.035,0xdaba94)
  b(8.145,y+.058,4.667,.186,.025,.038,trim)
 }
 for(let i=0;i<2;i++){
  const x=8.05+.19*i
  rod(parent,[x,.97,5.22],[x,1.17,5.22],.074,i?0x806044:cream)
  rod(parent,[x,1.17,5.22],[x,1.2,5.22],.078,trim)
 }
 solid(7.65,.96,5.05,.56,1.92,.76,steel)
 for(let y of [.4,1.37])b(7.65,y,4.641,.56,y<1?.76:1.13,.061,0xb7af9f)
 for(let y of [.63,1.03])b(7.49,y,4.58,.055,.27,.04,trim)
 for(let i=0;i<4;i++)b(7.46+i*.13,1.41+.19*sin(i*2),4.6,.109,.105,.018,[trim,cream,wood,0x456372][i]).rotation.z=.29*sin(i)
 table(6,2.57,.79,1.62,.76,finish(kitchen,211,206,44,12,4,8))
 for(let z of [1.5,3.62])table(6,z,.43,.42,.44,wood)
 for(let z of [2.54,3.06]){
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
  if(briefs?.active()||story?.locked())return false
  if(story?.outside())return story.free(x,z)
  if(x<.23||x>6.57||(z<6.7&&(x>5.02||z<1.68))||z>10.22||(x<2.6&&z>8.67))return false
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
  o.castShadow=o.parent!==door&&o.parent!==bath&&o.geometry.type!=='PlaneGeometry'
 })
 if(renderer.shadowMap)renderer.shadowMap.enabled=true
 const lights=[[2.62,4.03],[4.58,8.41],[1.22,7.87]].map(([x,z])=>{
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
 point(2.33,1.7,2.1,0x628aff,2.2,4);point(6.2,1.7,8.18,0x609acb,1.6,4)
 point(4.72,1.72,4.24,0x7d89bc,1.9,4)
 const monitor=point(4.2,1.22,2.15,0x748aff,.4,2.4)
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
 function tick(dt,level,lightOn){
  const angle=Math.max(0,Math.min(half,door.rotation.y+(open?1:-1)*dt*2.7))
  if(hitsDoor(eye[0],eye[2],angle))open=!open
  else door.rotation.y=angle
  if(story?.outside()&&toneSources.length)stopTone()
  if(mix){
   if(!ambience)ambience=roomTone()
   if(!story?.outside())ambience(elapsed,level)
  }
  if(story?.outside()){story.tick(dt);return}
  if(lightOn)ajar=false
  // Only trigger once, when the opening is wide enough to see the face.
  if(!nightmare&&!scareUsed&&!lightOn&&ajar&&gap<.76&&gap+dt*1.32>=.76){
   scareUsed=true
   faceUntil=elapsed+3
   bathroomScream()
  }
  if(lightOn||!ajar)faceUntil=0
  gap=Math.max(0,Math.min(1,gap+dt*(ajar?1.32:-2.2)))
  bath.position.x=1.59-(nightmare?.96:.242)*gap*gap*(3-2*gap)
  face.visible=elapsed<faceUntil
  face.rotation.z=.19+.021*sin(elapsed*1.5)
  face.position.y=1.625+.004*sin(elapsed*2)
  $('prompt').style.top=nearBath()?'74%':''
  $('prompt').textContent=nearBath()?'E — '+(lightOn?'попробовать открыть':ajar?'закрыть':'приоткрыть')+' дверь ванной':nearDoor()?'E — '+(open?'закрыть':'открыть')+' дверь':''
  film.uniforms.frame.value=Math.floor(elapsed*15)%128
  film.uniforms.amount.value=.052-level*.027
  ambient.color.setHex(0x8697cd).lerp(warm,level)
  ambient.intensity=.22+.72*level
  scene.fog.density=.117-.1*level
  monitor.intensity=(.45+.16*sin(elapsed*15)*sin(elapsed*2))*(1-level*.85)
  updateScreens(lightOn)
  story?.tick(dt)
  briefs?.tick(dt)
  lamp.color.setRGB(.04+level,.04+.85*level,.06+.57*level)
  lights.forEach((l,i)=>l.intensity=level*[6.4,4.6,1.7][i])
 }
 return {nextStage:story?()=>{story.nextStage();if(exploration.title!=='47 квартира')stopTone()}:undefined,stopTone,nearBath,openBath(){ajar=true},get scene(){return story?.outside()?story.white:scene},free,tick,use,toggleAmbience,locked:()=>briefs?.active()||story?.locked(),click(){if(!briefs?.use())story?.click()},outside:story?.outside}
}

function sofaBriefs47(scene,cloth,blocked){
 const item=group(scene,3.76,.606,5.98)
 item.name='dasha-briefs';item.rotation.y=-.19
 const home=item.position.clone(),flat=item.quaternion.clone()
 const cotton=cloth(0xe98eab),elastic=cloth(0xffe6db)
 cotton.side=elastic.side=T.DoubleSide
 function panel(u,v){
  const w=.174-.134*smooth47((v-.25)/.72),x=(2*u-1)*w
  const y=.009+.005*sin(112*x+v*3)+.003*cos(47*x-6*v)+.012*sin(Math.PI*v)
  return [x,y,.26*v-.13+.011*cos(15*x)]
 }
 patch3(item,cotton,44,28,panel)
 patch3(item,elastic,44,4,(u,v)=>{
  const [x,y,z]=panel(u,v*.094)
  return [x,y+.002,z]
 })
 for(const side of [0,1]){
  const edge=Array.from({length:20},(_,i)=>new T.Vector3(...panel(side,.27+.73*i/19)))
  mesh(item,new T.TubeGeometry(new T.CatmullRomCurve3(edge),32,.004,6,false),elastic,0,0,0)
  egg(item,(side-.5)*.032,.023,-.088,.017,.007,.01,elastic)
 }
 let timer=-1
 const active=()=>timer>=0
 function aimed(){
  if(blocked()||eye[2]>5.61||pitch>-.25)return false
  const d=(home.y-eye[1])/sin(pitch)
  return d<2&&Math.abs(eye[0]+sin(yaw)*cos(pitch)*d-home.x)<.24&&
   Math.abs(eye[2]-cos(yaw)*cos(pitch)*d-home.z)<.2
 }
 function use(){
  if(active())return true
  if(!aimed())return false
  keys.clear();timer=0
  $('dot').hidden=true
  if(mix){
   for(const at of [0,1.68])for(let i=0;i<5;i++)fx(3400-i*320,.16,.046,at+i*.053)
   // Two short inhalations with rising nasal resonance and a softer airy layer.
   for(const [delay,len] of [[.58,.36],[1.04,.52]]){
    const t=ctx.currentTime+delay
    for(const [hz,level] of [[1050,.24],[3500,.085]]){
     const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),env=bus(mix.main,0)
     src.buffer=mix.noise;filter.type='bandpass';filter.Q.value=1.5
     filter.frequency.setValueAtTime(hz,t);filter.frequency.linearRampToValueAtTime(hz*1.52,t+len)
     env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(level,t+len*.28)
     env.gain.linearRampToValueAtTime(level*.68,t+len*.74);env.gain.exponentialRampToValueAtTime(.0001,t+len)
     src.connect(filter);filter.connect(env);src.start(t);src.stop(t+len)
    }
   }
  }
  return true
 }
 function tick(dt){
  if(!active()){
   if(aimed())$('prompt').textContent='ЛКМ / E — понюхать трусы Даши'
   return
  }
  timer+=dt
  const lift=smooth47(timer/.57)*(1-smooth47((timer-1.64)/.56))
  const view=new T.Quaternion().setFromEuler(new T.Euler(pitch,-yaw,0,'YXZ'))
  const pull=Math.max(0,sin((timer-.58)*Math.PI/.46))*.014
  const target=new T.Vector3(.012,-.132+pull,-.31+pull).applyQuaternion(view).add(new T.Vector3(...eye))
  item.position.lerpVectors(home,target,lift)
  item.quaternion.copy(flat).slerp(view.multiply(new T.Quaternion().setFromEuler(new T.Euler(1.13,.08,-.13))),lift)
  $('prompt').textContent=''
  if(timer>=2.2){timer=-1;$('dot').hidden=false}
 }
 return {active,use,tick}
}
