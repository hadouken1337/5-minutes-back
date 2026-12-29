// Plan in metres. North is -Z. The two panoramas face north and east respectively.
function buildApartment(night=false,nightmare=false){
 const scene=new T.Scene(),obstacles=[],half=Math.PI/2
 scene.background=new T.Color(0x162338)
 const cream=0xd7c5ad,wood=0x9c5e38,trim=0x472722,steel=0x868789,ink=0x201e24
 let parent=scene
 const b=(...args)=>cube(parent,...args)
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
 function floor(x,z,w,d){
  const ceiling=new T.MeshStandardMaterial({color:0x82766c,roughness:1})
  b(x,2.77,z,w,.14,d,ceiling)
 }
 floor(2.625,4.075,5.25,5.25)
 floor(1.15,7.8,2.3,2.2)
 floor(4.55,8.575,4.5,3.75)
 const kettle=group(scene,5.06,1.12,9.94)
 const finish47=loadFlatGLB47(scene,kettle)
 const plaster=canvas2(256,256)
 plaster.fillStyle='#d5c6ab';plaster.fillRect(0,0,256,256)
 for(let i=0;i<24000;i++){
  plaster.fillStyle=i%2?'#4b302319':'#ffffee2a'
  plaster.fillRect(Math.random()*256,Math.random()*256,1,1+Math.random()*3)
 }
 const paper=new T.CanvasTexture(plaster.canvas)
 paper.colorSpace=T.SRGBColorSpace;paper.wrapS=paper.wrapT=T.RepeatWrapping;paper.repeat.set(5,2)
 const cloth=color=>new T.MeshStandardMaterial({color,map:paper,bumpMap:paper,bumpScale:.035,roughness:1})
 // The wallpaper has uniform world-space texel density on split walls.
 const paint=finish47.paper.clone()
 paint.vertexColors=false
 function wall(x,z,w,d,m=paint,opening=null){
  function section(a,z0,width,depth,y=1.35,h=2.7){
   let mat=m
   if(m===paint){
    mat=paint.clone()
    // Continuous wallpaper across lintel, sill and returns. Reuse the same image.
    mat.map=mat.bumpMap=paint.map.clone()
    const length=Math.max(width,depth)
    mat.map.repeat.set(length/1.28,h/1.28)
    mat.map.offset.set(((w>d?a:-z0)-length/2)/1.28,(y-h/2)/1.28)
    mat.map.needsUpdate=true
   }
   b(a,y,z0,width,h,depth,mat)
  }
  if(opening===null)section(x,z,w,d)
  else{
   const along=w>d,center=along?x:z,length=along?w:d
   function span(lo,hi,y,h){
    const mid=(lo+hi)/2
    section(along?mid:x,along?z:mid,along?hi-lo:w,along?d:hi-lo,y,h)
   }
   span(center-length/2,opening-.9)
   span(opening+.9,center+length/2)
   span(opening-.9,opening+.9,.405,.81)
   span(opening-.9,opening+.9,2.55,.3)
  }
  b(x,.058,z,w+.045,.116,d+.045,trim)
  b(x,2.65,z,w+.04,.1,d+.04,cream)
 }
 wall(2.625,1.4,5.35,.1,paint,2.33);wall(-.05,5.2,.1,7.5)
 wall(5.3,4.075,.1,5.25,paint,3.98);wall(6.85,8.575,.1,3.85,paint,8.19)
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
 // Original collision envelopes in world coordinates, independent of decorative bevels.
 for(const [x,z,w,d] of [
  [.58,4.27,1.03,2.32],[.3,2.73,.6,.64],[.3,5.81,.6,.64],[.57,1.82,1.08,.66],
  [1.32,2.37,.46,.44],[4.66,3.95,.69,1.18],[3.79,6.13,2.76,.98],[4.71,5.19,.92,.91],
  [2.4,2.04,1.13,.69],[4.16,1.96,1.8,.82],[4.715,2.85,.69,.97],[4.08,2.84,.54,.57],
  [3.06,10.09,1.34,.72],[2.63,9.67,.55,.23],[2.72,9.345,.73,.427],
  [5.26,10.09,3.05,.72],[2.75,8.85,.76,.56],[5.23,7.2,1.62,.79],[6.3,7.2,.42,.43],[4.18,7.2,.42,.43]
 ])obstacles.push([x,z,w/2+.21,d/2+.21])
 for(let i=0;i<8;i++){
  const pic=print(.72+.18*sin(i),1.45+.071*i,2.19,.083,.061,finish(room,247+i%2*8,90+i*4,7,5))
  pic.rotation.z=.36*sin(i)
 }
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
 const tube=new T.PlaneGeometry(.74,.54,24,16),verts=tube.attributes.position
 for(let i=0;i<verts.count;i++)verts.setZ(i,.03*(1-(verts.getX(i)/.37)**2)*(1-(verts.getY(i)/.27)**2))
 tube.computeVertexNormals()
 mesh(parent,tube,new T.MeshBasicMaterial({map:picture}),2.12,.72,.89).name='ring-tv'
 const sheen=new T.MeshStandardMaterial({color:0x242737,transparent:true,opacity:.14,roughness:.18,depthWrite:false})
 mesh(parent,tube,sheen,2.12,.72,.891)
 b(3.484,.982,.706,.027,.012,.014,glow(0x9fe278))
 const screen=new T.MeshBasicMaterial({map:snow})
 b(3.91,1.18,.445,.66,.4,.012,screen).name="computer-noise"
 const standby=glow(0xfe3d1c)
 b(2.36,.177,.935,.025,.013,.01,standby)
 b(2.49,.41,.888,.018,.014,.01,standby)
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
 const story=night?night47(scene,kettle):null
 rod(parent,[8.4,.802,4.54],[8.4,.808,4.54],.053,ink)
 const pipe=new T.CatmullRomCurve3([[8.71,.98,4.57],[8.71,1.29,4.57],[8.54,1.35,4.57],[8.42,1.26,4.57]].map(v=>new T.Vector3(...v)))
 mesh(parent,new T.TubeGeometry(pipe,18,.023,8,false),0xbabdc2,0,0,0)
 b(8.41,1.005,5.04,.23,.055,.12,0xbaa23b)
 parent=group(scene,7.8,0,1.2);parent.rotation.y=-half
 for(let i=0;i<2;i++){
  const x=8.05+.19*i
  rod(parent,[x,.97,5.22],[x,1.17,5.22],.074,i?0x806044:cream)
  rod(parent,[x,1.17,5.22],[x,1.2,5.22],.078,trim)
 }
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
 const ambient=new T.HemisphereLight(0x8697cd,0x423443,.22),lamp=new T.MeshBasicMaterial({map:finish47.light.map})
 scene.add(ambient)
 function point(x,y,z,color,intensity,range){
  const l=new T.PointLight(color,intensity,range,1.8);l.position.set(x,y,z);scene.add(l);return l
 }
 // Cache shadows while the furniture and the ceiling lights are stationary.
 scene.traverse(o=>{
  if(!o.isMesh||o.material.transparent||o.material.isMeshBasicMaterial)return
  o.receiveShadow=true
  o.castShadow=o.parent!==kettle&&o.parent!==door&&o.parent!==bath&&o.geometry.type!=='PlaneGeometry'
 })
 if(renderer.shadowMap)renderer.shadowMap.enabled=true
 const lights=[[2.62,4.03],[4.58,8.41],[1.22,7.87]].map(([x,z])=>{
  rod(scene,[x,2.69,z],[x,2.38,z],.015,trim)
  const globe=egg(scene,x,2.38,z,.18,.144,.18,lamp)
  const pos=globe.geometry.attributes.position,colors=[]
  for(let j=0;j<pos.count;j++){
   const k=1.05-.49*pos.getY(j)**2
   colors.push(k,k,k*.88)
  }
  globe.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));lamp.vertexColors=true
  const light=point(x,2.125,z,0xffbf89,0,5.6)
  if(z!==7.87){
   light.castShadow=true
   light.shadow.mapSize.set(512,512)
   light.shadow.camera.near=.08
   light.shadow.radius=3
   light.shadow.normalBias=.012
   light.shadow.bias=-.0003
   light.shadow.autoUpdate=false
   light.shadow.needsUpdate=true
  }
  return light
 })
 point(2.33,1.7,2.1,0x799ffa,1.55,4);point(6.19,1.46,8.18,0x779fff,1.65,4)
 point(4.72,1.72,4.24,0x879eca,1.12,4)
 // Reflections of the large windows in the waxed boards, attenuated by the wood grain.
 for(const mat of [finish47.floor,finish47.boards]){
  mat.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 flatPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n flatPosition=(modelMatrix*vec4(position,1.)).xyz;')
   shader.fragmentShader='varying vec3 flatPosition;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 bounced=reflect(normalize(flatPosition-cameraPosition),vec3(0.,1.,0.));
    vec3 delta=flatPosition+bounced*1.53/max(.05,bounced.y);
    vec2 wd=(delta.xz-vec2(2.33,1.45))/vec2(1.13,1.54);
    vec2 we=(delta.xz-vec2(5.25,3.98))/vec2(1.54,1.13);
    vec2 wk=(delta.xz-vec2(6.8,8.19))/vec2(1.54,1.13);
    float sheen=exp(-dot(wd,wd))+exp(-dot(we,we))+exp(-dot(wk,wk));
    outgoingLight+=vec3(.029,.06,.12)*sheen*min(1.,diffuseColor.r*3.);
    #include <opaque_fragment>`)
  }
 }
 const tvGlow=point(2.4,.74,2.55,0x9fc1ff,0,1.55)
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
  ambient.intensity=.22+.31*level
  scene.fog.density=.117-.1*level
  tvGlow.intensity=lightOn?.23:0
  monitor.intensity=(.52+.16*sin(elapsed*15)*sin(elapsed*2))*(1-level*.46)
  updateScreens(lightOn)
  story?.tick(dt)
  briefs?.tick(dt)
  lamp.color.setRGB(.04+level,.04+.72*level,.06+.38*level)
  lights.forEach((l,i)=>l.intensity=level*[8.3,5.3,1.7][i])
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
