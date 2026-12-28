// First return. Reuse the two actors, including their speech morphs.
let returned=false,rounds=0,reply=-1,nextReply=0
const home=new T.Scene()
const linesHome=[
 ['returnPep','Пеп — Ну чё, понравилось у нас в школе?',-1],
 ['returnDek','Дэк — Ты бы видел, как его со спайсухи размотало, весь толчок заблевал.',0],
 ['returnSan','Саня — Братва, не все такие наркоманы, как вы.',1]
]
const afterPipes=[
 ['afterZ','Зёма — Да, пацаны, прикольно на трубах было, а теперь там всё травой заросло.',2],
 ['afterP','Пеп — Ага, помню, мы там пожар один раз чуть не устроили.',-1],
 ['afterD','Дэк — Бля, тупые кадеты, вам всегда лишь бы насрать.',0],
 ['afterS','Саня — Да-да, мне там Гусь один раз куртку порвал.',1]
]
const homeLines=()=>afterCourt?courtLines:rounds===3?midLines:rounds>=2?afterPipes:linesHome
let seatedZema
function nextLine(){
 reply++
 if(reply===homeLines().length){if(afterCourt)courtTurn=0;until=0;actor=-1;$('msg').textContent='';return}
 const [key,text,who]=homeLines()[reply]
 speak(key);actor=who;note(text)
 if(afterCourt){courtStart=ctx.currentTime;courtTurn=[.31,-.76,-.22,-.54,.48][reply]}
 until=elapsed+(clips[key]?.duration||4)
 nextReply=(ctx?.currentTime||0)+(clips[key]?.duration||4)+.2
}
function homeTick(){
 if(reply>=0&&reply<homeLines().length){
 if(ctx.currentTime>=nextReply)nextLine()
 else if(rounds===1&&reply===2&&ctx.currentTime>=voiceUntil-(clips.returnSan?.duration||7)+3.27)
 $('msg').textContent='Саня — Кстати, говорят, Зёма вернулся, спроси у Пепоса.'
 }
 if(midSeat)midSeat.pose(elapsed,actor===3?mouthLevel():0,0,false)
 if(seatedZema)seatedZema.pose(elapsed,actor===2?mouthLevel():0,actor===2?'speak':'relax')
 if(conversation<0){
 say=reply>=0&&reply<homeLines().length&&actor===-1?mouthLevel():0
 $('prompt').textContent=reply===-1&&focus>=4?'E — поговорить':reply===homeLines().length&&focus===4?'E — поговорить с Пепом':''
 }
 friendsPose(elapsed,0)
}
function wornBoard(){
 const a=canvas2(1024,128)
 let seed=341,r=()=>((seed=seed*16807%2147483647)/2147483647)
 a.fillStyle='#285b3c';a.fillRect(0,0,1024,128)
 for(let i=0;i<6400;i++){
 const x=r()*1024,y=r()*128
 a.fillStyle=r()<.5?'rgba(5,15,9,.14)':'rgba(167,152,100,.10)'
 a.fillRect(x,y,2+r()**4*300,.4+r())
 }
 for(let i=0;i<390;i++){
 const x=r()*1024,y=i%4?(i%2?128:0)+(i%2?-1:1)*r()**3*16:r()*128
 for(let k=0;k<11;k++){
 a.fillStyle=['#856342','#52432b','#a98c5d','#3a3625'][k%4]
 a.fillRect(x+r()*18,y+r()*3,r()**3*14,r()*1.8)
 }
 }
 const map=new T.CanvasTexture(a.canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.0018,roughness:.93})
}
function furnish(){
 const wood=wornBoard()
 for(let i=0;i<3;i++){
 const plank=cube(home,1.14,.443,-2.86+.145*i,3.54,.052,.14,wood)
 plank.rotation.y=i%2*Math.PI
 for(const x of [-.5,1.08,2.77]){
  rod(home,[x,.469,-2.86+.145*i],[x,.472,-2.86+.145*i],.013,0x453531)
  cube(home,x,.472,-2.86+.145*i,.015,.001,.002,0x170e0a)
 }
 }
 for(const x of [-.5,1.08,2.77]){
 cube(home,x,.39,-2.715,.103,.071,.436,wood)
 for(const z of [-2.856,-2.574]){
 cube(home,x,.19,z,.084,.38,.081,wood)
 egg(home,x,.47,z,.009,.003,.009,0x443329)
 egg(home,x,.008,z,.24,.009,.15,new T.MeshBasicMaterial({color:0x100b06,transparent:true,opacity:.57}))
 }
 }
 cube(home,1.14,.17,-2.72,3.35,.082,.043,wood)
 const shelf=group(home,2.98,1.311,-2.98)
 const tri=new T.Shape()
 tri.moveTo(0,0);tri.lineTo(-.78,0);tri.lineTo(0,-.78);tri.closePath()
 const grain=fabricMap('data:image/jpeg;base64,@@walnut.jpg@@')
 const relief=fabricMap('data:image/jpeg;base64,@@walnutNormal.jpg@@')
 const timber=new T.MeshStandardMaterial({map:grain,normalMap:relief,normalScale:new T.Vector2(.65,.65),roughness:.72,color:0xe6d4ba})
 const board=new T.ExtrudeGeometry(tri,{depth:.028,bevelEnabled:true,bevelSegments:3,bevelThickness:.003,bevelSize:.003})
 const {position,uv,normal}=board.attributes
 for(let i=0;i<position.count;i++){
 const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
 uv.setXY(i,Math.abs(normal.getZ(i))>.7?(x+y)*.82:z*1.6,(x-y)*.68)
 }
 mesh(shelf,board,timber,0,0,0).rotation.x=-Math.PI/2
 for(const d of [-1,1]){
 const bracket=group(shelf,d<0?-.44:-.025,0,d<0?.025:.44)
 if(d>0)bracket.rotation.y=-Math.PI/2
 cube(bracket,0,-.071,0,.026,.148,.014,0x49392e)
 cube(bracket,0,-.009,.12,.026,.018,.25,0x59483c)
 rod(bracket,[0,-.138,0],[0,-.018,.21],.008,0x49382e)
 }
 const icon=group(shelf,-.243,.195,.243);icon.rotation.y=-Math.PI/4;icon.rotation.x=-.09
 cube(icon,0,0,0,.574,.334,.026,0x422718)
 const art=new T.TextureLoader().load('data:image/jpeg;base64,@@supper.jpg@@');art.colorSpace=T.SRGBColorSpace
 mesh(icon,new T.PlaneGeometry(.53,.294),new T.MeshStandardMaterial({map:art,roughness:.8}),0,0,.014)
 for(const d of [-1,1]){
 cube(icon,d*.273,0,.018,.023,.33,.018,0x86552c)
 cube(icon,0,d*.155,.018,.56,.022,.018,0x86552c)
 cube(icon,0,d*.145,.028,.534,.004,.004,0xc59852)
 }
 home.add(new T.HemisphereLight(0xffdfbd,0x866146,.72))
 const bulb=new T.PointLight(0xffc18b,3.6,5);bulb.position.set(.35,2.15,-.54);home.add(bulb)
 pair.forEach(seatFriend)
}
function seatFriend({p,torso},i){
 home.add(p)
 p.position.set(i?1.52:.12,0,-2.66)
 p.rotation.y=i?-.13:.09
 // Pivot at the jacket hem so hip height remains fixed when leaning.
 for(const child of p.children)if(child!==torso)child.visible=false
 const lean=i?-.065:.085
 torso.rotation.x=lean
 torso.position.set(0,.468-.794*cos(lean),-.794*sin(lean))
 if(i){
 torso.scale.y=1.045;torso.position.y-=.036
 p.userData.support.visible=arm.visible=false
 sleeve(torso,[.202,1.421,0],[.28,1.127,-.025],[.314,.82,.027])
 const hand=fingers(torso,[.314,.82,.027],-1,0,'sill')
 hand.rotation.set(-1.51,.19,0)
 sleeve(torso,[-.206,1.415,0],[-.273,1.13,.089],[-.196,1.012,.351])
 const resting=fingers(torso,[-.196,1.012,.351],1,0,'sill')
 resting.rotation.set(-1.27,-.11,0)
 }
 for(const d of [-1,1]){
 const x=d*(i?.208:.136),z=i?.50:.455
 const knee=[x,i?.54:.521,z],foot=x+d*.03,heel=z+(i&&d<0?.21:d>0?.06:-.04)
 limb(p,[d*.09,.563,.015],knee,.103,.086,cloth)
 egg(p,...knee,.086,.088,.087,cloth)
 limb(p,knee,[foot,.079,heel],.084,.066,cloth)
 egg(p,foot,.065,heel+.043,.074,.066,.148,0x27232a).rotation.y=d*.14
 egg(p,foot,.026,heel+.045,.077,.023,.153,0x151416).rotation.y=d*.14
 egg(p,foot,.007,heel+.032,.125,.005,.197,new T.MeshBasicMaterial({color:0x100807,transparent:true,opacity:.53}))
 }
}
function enterReturn(afterYard){
 // Reproduce the completed journal and clock before the normal return.
 photos=7;item=true
 if(afterYard){yardBook.bits=7;yardBook.bottle=true}
 rounds=afterYard===3?2:afterYard?1:0
 backHome()
}
function backHome(){
 returned=true;rounds++;hq=false;ending=washing=-1;lit=0
 for(const bus of [track,score,air])if(bus)bus.gain.setTargetAtTime(0,ctx.currentTime,.05)
 keys.clear();eye.splice(0,3,-.24,1.58,1.48);yaw=-.08;pitch=-.12
 c.style.filter='';c.style.transform='';$('fade').style.opacity=0
 lamp=greeted=true;light=done=1;found=3;smoked=false;watchStart=null
 conversation=-1;offer=focus=say=until=0;actor=-1;act=''
 $('msg').textContent=$('prompt').textContent=''
 if(!home.children.length){
 world.children[0].geometry.setDrawRange(0,frameBegin)
 batch(world,frameEnd,wristStart-frameEnd)
 furnish()
 targets.push(...pair.map(({p})=>[p.position.x,1.09,p.position.z+.13,.40]))
 }
 if(rounds>=2&&!seatedZema){
  seatedZema=restoreCorner(home)
  const chest=seatedZema.root.localToWorld(new T.Vector3(0,.56,.14))
  targets.push([...chest.toArray(),.49]);reply=-1
  yaw=Math.atan2(chest.x-eye[0],eye[2]-chest.z);pitch=-.19
 }
 if(rounds===3&&!midSeat)midRestore()
}
let hdHome
function drawHome(w,h,look){
 hdHome??=clearScene(T,renderer,home,["","homeHQ","homePipes","homeMidy","homeNab","homeNab"][rounds])
 lens.aspect=w/h;lens.updateProjectionMatrix();lens.position.fromArray(eye)
 lens.lookAt(...eye.map((n,i)=>n+look[i]));if(hdHome)hdHome(lens);else renderer.render(home,lens)
}
