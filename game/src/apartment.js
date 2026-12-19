// Two connected rooms. The photos give the furnishings but not the common wall.
function buildApartment(){
 const scene=new T.Scene(),obstacles=[],half=Math.PI/2
 const cream=0xd7c5ad,wood=0x9c5e38,trim=0x472722,steel=0x868789,ink=0x201e24
 const b=(...args)=>cube(scene,...args)
 function solid(x,y,z,w,h,d,m){
  obstacles.push([x,z,w/2+.21,d/2+.21])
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
  const p=mesh(scene,new T.PlaneGeometry(w,h),m,x,y,z)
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
  for(let s of [-1,1]){
   b(x,1.35,z+s*(d/2+.05),w,2.7,.1,dark&&s<0?0x923f30:cream)
   b(x,.06,z+s*(d/2-.02),w,.12,.04,trim)
   b(x,2.65,z+s*(d/2-.025),w,.1,.05,0xeee2cf)
  }
 }
 floor(2.75,2.75,5.5,5.5,false);floor(7.15,3.25,3.3,4.5,true)
 b(-.05,1.35,2.75,.1,2.7,5.5,cream);b(8.85,1.35,3.25,.1,2.7,4.5,0xa54a39)
 for(const [z,d] of [[1.94,3.88],[5.29,.42]])solid(5.5,1.35,z,.14,2.7,d,cream)
 b(5.5,2.45,4.48,.14,.5,1.2,cream)
 for(let s of [-1,1])b(5.5,1.1,4.48+s*.6,.2,2.2,.06,wood)
 b(5.5,2.2,4.48,.2,.08,1.26,wood)
 print(.006,1.35,2.95,3.8,2.7,roses,half)
 print(5.42,1.34,2.89,1.84,2.68,city,-half)
 print(5.58,.54,2.44,2.87,1.08,brick,half)
 print(3.9,1.92,.01,1.45,1.1,photos)
 print(5.59,1.65,1.85,.58,.52,finish(kitchen,219,107,27,25),half)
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
 windowAt(2.04,.02);windowAt(6.99,1.02)
 function table(x,z,w,d,h,m){
  solid(x,h,z,w,.075,d,m)
  for(let i of [-1,1])for(let j of [-1,1])b(x+i*(w/2-.069),h/2,z+j*(d/2-.069),.054,h,.054,trim)
 }
 // Sofa bed, cupboards, soft furnishings and shelves.
 solid(.58,.24,2.99,1.03,.44,2.32,0x975e53)
 b(.18,.72,2.99,.29,.71,2.32,0xa96660)
 for(let z of [1.87,4.11])b(.57,.48,z,1.05,.42,.18,0x855045)
 b(.71,.49,3,.84,.12,2,finish(room,201,187,39,19,3,7))
 for(let i of [0,1])egg(scene,.62,.65,2.28+i*1.35,.35,.15,.29,i?0xbf8880:ink).rotation.z=-.42
 for(let z of [1.45,4.53]){
  solid(.3,1.19,z,.6,2.38,.64,trim)
  b(.609,1.19,z,.034,2.27,.58,0xc9946c);b(.64,1.08,z,.045,.24,.033,0xb89154)
 }
 for(let y of [1.66,2.04,2.38]){
  b(.2,y,3,.4,.055,2.55,trim)
  for(let j=0;j<12;j++)b(.25,y+.14,1.86+j*.091,.18,.18+Math.random()*.12,.079,[wood,ink,cream,0x503737][j%4])
 }
 solid(4.94,.24,2.77,.95,.45,1.97,0x222433)
 b(5.27,.65,2.77,.27,.6,1.97,0x232433)
 for(let z of [2.3,3.24])b(4.81,.48,z,.69,.16,.9,0x303141)
 // CRT and desk.
 solid(2.12,.19,.59,1.13,.37,.69,wood)
 b(2.12,.71,.6,.86,.67,.55,steel);b(2.12,.72,.883,.74,.54,.035,0x131521)
 table(3.88,.51,1.8,.82,.77,wood)
 b(3.91,.92,.4,.09,.3,.1,ink);b(3.91,1.18,.4,.72,.47,.08,ink)
 const screen=glow(0x526998)
 b(3.91,1.18,.445,.66,.4,.012,screen);b(3.91,.83,.76,.53,.04,.18,ink)
 b(4.55,1.05,.46,.31,.52,.52,ink)
 solid(3.8,.49,1.39,.54,.12,.57,ink);b(3.8,.88,1.65,.56,.77,.1,ink)
 rod(scene,[3.8,.06,1.39],[3.8,.48,1.39],.05,steel)
 for(let a=0;a<6;a++)rod(scene,[3.8,.1,1.39],[3.8+.33*cos(a),.04,1.39+.33*sin(a)],.03,ink)
 // Kitchen counter, stove, extractor and fridge.
 solid(8.44,.46,2.54,.72,.92,3.05,wood)
 b(8.41,.94,2.55,.78,.06,3.07,steel)
 for(let z of [1.42,2.14,3.58]){
  for(let y of [.47,1.98]){
   b(8.47,y,z,.61,.8,.69,0xd3aa80);b(8.15,y,z,.04,.79,.675,0xdaba94)
   b(8.1,y,z-.24,.055,.17,.028,trim)
  }
 }
 b(8.06,.5,2.87,.09,.86,.74,steel);b(8,.46,2.87,.04,.52,.59,ink)
 for(let i of [-1,1])for(let j of [-1,1])rod(scene,[8.4+i*.16,.97,2.87+j*.16],[8.4+i*.16,.991,2.87+j*.16],.13,ink)
 egg(scene,8.29,1.12,2.74,.146,.135,.146,steel)
 rod(scene,[8.29,1.23,2.74],[8.29,1.26,2.74],.083,ink)
 rod(scene,[8.29,1.12,2.83],[8.29,1.25,2.96],.054,steel,.032)
 mesh(scene,new T.TorusGeometry(.117,.017,8,24,Math.PI),ink,8.29,1.21,2.74).rotation.y=half
 b(8.42,1.76,2.87,.74,.12,.76,steel);b(8.61,2.13,2.87,.36,.72,.34,steel)
 b(8.38,.978,1.66,.47,.015,.6,ink)
 rod(scene,[8.66,.97,1.66],[8.66,1.26,1.66],.023,steel)
 rod(scene,[8.66,1.26,1.66],[8.4,1.26,1.66],.023,steel)
 solid(8.37,.96,4.54,.83,1.92,.87,steel)
 for(let y of [.4,1.37])b(7.93,y,4.54,.07,y<1?.76:1.13,.85,0xb7af9f)
 table(6,2.57,.79,1.62,.76,finish(kitchen,211,206,44,12,4,8))
 for(let z of [1.5,3.62])table(6,z,.43,.42,.44,wood)
 for(let z of [2.26,2.95]){
  rod(scene,[6,.8,z],[6,.83,z],.17,cream)
  rod(scene,[5.8,.8,z+.16],[5.8,.95,z+.16],.065,0x88473b)
 }
 rod(scene,[7.35,.84,1.25],[7.35,1.04,1.25],.105,0x77412e)
 for(let i=0;i<13;i++)egg(scene,7.35+.12*sin(i),1.11+.09*cos(i),1.25,.048,.17,.054,0x42633a).rotation.z=sin(i)*-.82
 for(const [x,z,w,d] of obstacles)if(w>.34)print(x,.007,z,2.8*w,2.8*d,ao).rotation.x=-half
 function free(x,z){
  return x>.22&&x<8.58&&z>(x>5.28?1.22:.22)&&z<5.28&&!obstacles.some(([a,c,w,d])=>Math.abs(x-a)<w&&Math.abs(z-c)<d)
 }
 const ambient=new T.HemisphereLight(0x8697cd,0x423443,.22),lamp=glow(0x45424a)
 scene.add(ambient)
 function point(x,y,z,color,intensity,range){
  const l=new T.PointLight(color,intensity,range,1.8);l.position.set(x,y,z);scene.add(l);return l
 }
 const lights=[[2.73,2.84],[7.11,3.4]].map(([x,z])=>{
  rod(scene,[x,2.69,z],[x,2.38,z],.015,trim)
  egg(scene,x,2.38,z,.18,.13,.18,lamp)
  return point(x,2.26,z,0xffcb91,0,6)
 })
 point(2,1.7,.65,0x628aff,2.2,4);point(7,1.7,1.55,0x609acb,1.6,4)
 const monitor=point(3.92,1.22,.7,0x748aff,.4,2.4)
 scene.fog=new T.FogExp2(0x080c19,.117)
 const warm=new T.Color(0xffe6cd)
 function tick(dt,level){
  ambient.color.setHex(0x8697cd).lerp(warm,level)
  ambient.intensity=.22+.72*level
  scene.fog.density=.117-.1*level
  monitor.intensity=(.45+.16*sin(elapsed*15)*sin(elapsed*2))*(1-level*.85)
  screen.color.setRGB(.12,.2,.28+monitor.intensity)
  lamp.color.setRGB(.04+level,.04+.85*level,.06+.57*level)
  lights.forEach(l=>l.intensity=level*5.7)
 }
 return {scene,free,tick}
}
