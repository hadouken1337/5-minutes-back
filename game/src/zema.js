// Seated rig in metres, origin at the seat. Both scenes use the same portrait.
function makeZema(parent,inside){
 const root=group(parent,0,0,0),body=group(root,0,.03,0)
 const black=suiting(0x23252b,suitWool,weave,.28),shell=suiting(0x282b30,poplin,rib,.38)
 const trim=suiting(0x15161a,suitWool,weave,.5),pants=suiting(0x1b2029,poplin,rib,.23)
 const knit=suiting(0x142649,suitWool,weave,.83),stripe=0xbdb9ad
 const head=portrait3(body,false,true)
 head.position.set(0,.723,.054);head.scale.set(1.075,1.04,1.035)
 rod(body,[0,.51,0],[0,.69,.043],.077,flesh,.066)
 // Ribbed turned cuff with a softer, slightly slouched crown.
 tailor(head,[[.036,.086,.102,-.007],[.061,.089,.104,-.007],[.094,.084,.093,-.012],[.12,.071,.082,-.019],[.143,.047,.061,-.027],[.151,.027,.039,-.033],[.153,.001,.001,-.034]],knit)
 patch3(head,knit,224,10,(u,v)=>{
  const a=u*Math.PI*2,f=.0025*sin(v*Math.PI)+.00085*cos(112*a)
  return [(.089+f)*sin(a),.018+.046*v+.014*cos(a)+.002*sin(3*a),(.104+f)*cos(a)-.008,u*4,v*.28]
 })
 head.userData.speak(0)
 const lids=[]
 for(const s of [-1,1]){
  const lid=egg(head,s*.031,0,.082,.015,.006,.003,0xb47c65)
  lid.rotation.y=s*.44;lids.push(lid)
 }
 const rows=[[.015,.15,.107],[.043,.193,.14],[.064,.204,.149],[.083,.198,.151],[.13,.205,.152],[.18,.189,.132],[.27,.181,.132],[.35,.203,.143],[.457,.229,.148],[.518,.235,.134],[.563,.215,.115],[.595,.122,.092],[.603,.078,.073]]
 tailor(body,rows,shell)
 // Raised welts, a recessed zip and angled hand pockets.
 for(let i=1;i<rows.length;i++){
  const [y,,z]=rows[i],[a,,d]=rows[i-1]
  rod(body,[0,a,d],[0,y,z],.007,trim)
  rod(body,[0,a,d+.006],[0,y,z+.006],.002,0x93908a)
 }
 cube(body,0,.518,.145,.012,.034,.005,0x908e88)
 egg(body,0,.487,-.139,.189,.142,.094,black)
 const hood=mesh(body,new T.TorusGeometry(.144,.049,12,48),shell,0,.554,-.071)
 hood.rotation.x=1.23;hood.scale.y=.8
 tailor(body,[[.508,.14,.134],[.566,.127,.121],[.617,.119,.115],[.626,.111,.103],[.591,.092,.084]],black)
 const arms=[],shins=[],hands=[]
 for(const s of [-1,1]){
  rod(body,[s*.101,.128,.131],[s*.165,.253,.061],.007,trim)
  rod(body,[s*.068,.606,.096],[s*.086,.427,.146],.0028,0x121417)
  rod(body,[s*.086,.427,.146],[s*.087,.403,.148],.0035,0x69696a)
  const leg=group(root,.108*s,.084,0)
  leg.rotation.y=s*(inside?.14:.23)
  const thigh=group(leg,0,0,0);thigh.rotation.x=1.585
  tailor(thigh,[[-.073,.052,.06],[-.016,.113,.096],[.12,.107,.099],[.275,.093,.092],[.38,.085,.081],[.43,.081,.082],[.469,.067,.064],[.49,.008,.01]],pants)
  const shin=group(leg,0,-.006,.418);shins.push(shin)
  shin.rotation.x=inside?-.15:.12
  tailor(shin,[[-.467,.061,.064],[-.442,.064,.067],[-.41,.071,.073],[-.382,.063,.071],[-.365,.068,.074],[-.305,.062,.07],[-.19,.078,.081],[-.085,.076,.079],[-.063,.084,.083],[0,.083,.086],[.035,.071,.063],[.056,.017,.024]],pants)
  for(const off of [-.016,0,.016]){
   for(const [part,points] of [[thigh,[[.024,.114],[.12,.108],[.275,.094],[.38,.086],[.427,.082]]],[shin,[[0,.084],[-.063,.085],[-.085,.077],[-.19,.079],[-.305,.063],[-.365,.069],[-.382,.064],[-.41,.072],[-.44,.065]]]]){
    for(let i=1;i<points.length;i++){
     const [a,x]=points[i-1],[b,y]=points[i]
     rod(part,[s*x,a,off],[s*y,b,off],.0042,stripe)
    }
   }
  }
  const shoe=group(shin,0,-.545,0)
  tailor(shoe,[[0,.001,.001,.055],[.003,.061,.152,.055],[.032,.065,.155,.055],[.039,.063,.154,.055]],0x787777)
  tailor(shoe,[[.036,.064,.151,.054],[.055,.065,.15,.054],[.076,.061,.139,.045],[.093,.059,.11,.022],[.13,.064,.078,0],[.164,.063,.075,0],[.165,.049,.048]],black)
  for(let i=0;i<5;i++){
   rod(shoe,[-.032,.084+i*.009,.149-i*.018],[.032,.09+i*.009,.134-i*.018],.0027,0x878588)
  }
  const arm=group(body,s*.201,.513,0);arms.push(arm)
  const elbow=inside?[s*.077,-.284,.09]:[s*.052,-.286,.154]
  const end=inside?[s*.105,-.293,.363]:[-s*.139,-.255,.376]
  const start=[0,0,0]
  egg(arm,0,-.02,0,.092,.092,.108,shell)
  limb(arm,start,elbow,.093,.078,shell)
  egg(arm,...elbow,.08,.08,.08,shell)
  limb(arm,elbow,end,.079,.055,shell)
  const cuff=new T.Vector3(...end).lerp(new T.Vector3(...elbow),.13)
  rod(arm,cuff.toArray(),end,.06,trim,.056)
  const hand=fingers(arm,end,s,0,'sill')
  hand.children[0].material=trim
  for(const n of hand.children.slice(1))n.visible=false
  hand.scale.set(1.1,.89,1.17);hands.push(hand)
  hand.rotation.order='YXZ'
  hand.rotation.y=inside?0:-s*.39
  hand.rotation.x=inside?-.76:-1.64
  hand.rotation.z=inside?0:-s*.84
 }
 const phone=group(body,0,.276,.432);phone.visible=!inside;phone.rotation.x=.64
 cube(phone,0,0,0,.073,.135,.012,0x151518)
 cube(phone,0,0,-.007,.065,.115,.002,new T.MeshBasicMaterial({color:0x9bc4eb}))
 const screen=new T.PointLight(0x89bfff,inside?0:.045,.68);phone.add(screen)
 // Test visible surfaces first, then allow for the radius of the snowball
 // by checking the live pose at the head, torso, gloves, knees and boots.
 function impact(origin,dir){
  root.updateMatrixWorld(true)
  const ray=new T.Raycaster(origin,dir,0,26)
  const direct=ray.intersectObject(root,true).find(h=>h.object.visible)
  if(direct)return direct.point
  const zones=[[head,.19,0],[body,.275,.38],[body,.23,.15]]
  for(const hand of hands)zones.push([hand,.155,-.06])
  for(const leg of shins)zones.push([leg,.18,0],[leg,.16,-.21],[leg,.185,-.44])
  let nearest=null
  for(const [part,r,y] of zones){
   const center=part.localToWorld(new T.Vector3(0,y,0))
   const hit=ray.ray.intersectSphere(new T.Sphere(center,r),new T.Vector3())
   if(hit&&hit.distanceTo(origin)<26&&(!nearest||hit.distanceTo(origin)<nearest.distanceTo(origin)))nearest=hit
  }
  return nearest
 }
 let last=-1,flinch=0
 function pose(t,speech,action){
  const dt=Math.min(.09,Math.max(0,t-last));last=t
  const p=root.position,d=Math.hypot(eye[0]-p.x,eye[2]-p.z)
  const a=Math.atan2(eye[0]-p.x,eye[2]-p.z)-root.rotation.y
  const target=Math.max(-.88,Math.min(.88,Math.atan2(sin(a),cos(a))))
  const read=!inside&&action!=='final'&&(action==='read'||(d>3&&!speech))
  const blend=1-Math.exp(-dt*5)
  body.rotation.x=(inside?-.067:.125)+.012*sin(t*1.8)
  head.rotation.y+=((read?0:action==='final'?-.8:target)+.023*sin(t*.87)-head.rotation.y)*blend
  head.rotation.x+=((read?.52:inside?-.08:-.16)+.023*sin(t*1.5)-head.rotation.x)*blend
  head.userData.speak(speech)
  for(const lid of lids)lid.visible=(t+.3*sin(t*.93))%4.36<.136
  if(!inside){
   const windup=action==='windup',throwing=action==='throw'
   const rub=d<3&&!speech&&!windup&&!throwing&&t%20<2.8
   phone.visible=!rub
   flinch+=(Number(action==='recoil')-flinch)*(1-Math.exp(-dt*13))
   body.rotation.x-=.29*flinch
   body.rotation.z=.12*flinch
   head.rotation.z=-.16*flinch
   arms[0].rotation.x+=((windup?-1.98:throwing?-.94:rub?-.34:0)-arms[0].rotation.x)*blend
   arms[0].rotation.y+=((windup?-.62:throwing?-.44:0)-arms[0].rotation.y)*blend
   arms[1].rotation.x=rub?-.34:0
   hands.forEach((h,i)=>h.position.y=-.255+(rub?(i?1:-1)*.025*sin(t*12):.003*sin(t*4+i)))
   shins[1].rotation.x=.12+.08*sin(.9*t)*Math.max(0,sin(.35*t))
   screen.intensity+=(.045-screen.intensity)*dt*3
  }
 }
 return {root,pose,screen,impact}
}

// Looking at the left wall, +Z is the corner on the viewer's left.
const corner={x:-2.36,z:2.34,yaw:1.88}
function cornerBlocked(x,z){
 const dx=x-corner.x,dz=z-corner.z,c=cos(corner.yaw),s=sin(corner.yaw)
 const side=dx*c-dz*s,front=dx*s+dz*c
 return Math.abs(side)<.67&&front>-.64&&front<.66 ||
        Math.abs(side)<.51&&front>=.66&&front<1.01
}
function restoreCorner(scene){
 const seat=group(scene,corner.x,0,corner.z)
 seat.rotation.y=corner.yaw
 const fabric=canvas2(512,512)
 fabric.fillStyle='#99785e';fabric.fillRect(0,0,512,512)
 let seed=79
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<210;i++){
  const x=rand()*512,y=rand()*512,w=2+rand()*12,h=28+rand()*115,b=rand()*25-12
  fabric.fillStyle=['#34261ee3','#4c3527b8','#d0b59697','#2418139c'][i%4]
  for(const u of [x-512,x,x+512])for(const v of [y-512,y]){
   fabric.beginPath();fabric.moveTo(u,v)
   fabric.bezierCurveTo(u+b,v+.34*h,u-b,v+.61*h,u+b,v+h)
   fabric.bezierCurveTo(u-b+w,v+.62*h,u+b+w,v+.34*h,u,v);fabric.fill()
  }
 }
 for(let i=0;i<38000;i++){
  fabric.fillStyle=rand()<.5?'#120f0b37':'#f3d9b737';fabric.fillRect(rand()*512,rand()*512,1,1+rand()*3)
 }
 const map=new T.CanvasTexture(fabric.canvas)
 map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping
 const velvet=new T.MeshStandardMaterial({map,roughness:.99,bumpMap:map,bumpScale:.0018,side:T.DoubleSide})
 const pow=x=>Math.sign(x)*Math.abs(x)**.43
 function pad(x,y,z,w,h,d){
  return patch3(seat,velvet,72,32,(u,v)=>{
   const a=u*Math.PI*2,b=(v-.5)*Math.PI,k=pow(cos(b))
   return [x+w*pow(sin(a))*k,y+h*pow(sin(b))+.003*sin(11*a)*k,z+d*pow(cos(a))*k,4*w*u+u,2*h*v+.3*v]
  })
 }
 pad(0,.22,0,.411,.156,.386)
 pad(0,.398,.062,.331,.077,.338)
 pad(0,.626,-.252,.402,.36,.115)
 for(let i=0;i<3;i++)pad(0,.535+i*.17,-.176-i*.014,.335,.106,.112)
 for(const s of [-1,1]){
  pad(s*.358,.39,.02,.081,.217,.382)
  pad(s*.355,.606,.013,.092,.057,.393)
  for(const z of [-.29,.29])cube(seat,s*.34,.052,z,.076,.102,.071,0x291e18)
 }
 egg(seat,0,.008,0,.51,.008,.53,new T.MeshBasicMaterial({color:0x100b06,transparent:true,opacity:.64}))
 const calendar=sheet(scene,-2.982,1.48,corner.z+.15,.402,.589,'data:image/jpeg;base64,@@forbes.jpg@@',1)
 calendar.rotation.y=Math.PI/2;calendar.rotateZ(-.025);calendar.material.color.set(0xae926f)
 const poster=sheet(scene,corner.x+.05,1.99,2.978,.36,.451,'data:image/jpeg;base64,@@leftposter.jpg@@',1)
 poster.rotation.y=Math.PI;poster.rotateZ(.047);poster.material.color.set(0xa08266)
 const record=group(scene,-2.973,1.98,corner.z-.27);record.rotation.y=Math.PI/2
 for(const [radius,color,z] of [[.132,0x131215,0],[.041,0xc3a891,.004],[.012,0x453636,.006],[.004,0x1d1614,.007]])
  mesh(record,new T.CircleGeometry(radius,56),color,0,0,z)
 for(let i=0;i<14;i++)mesh(record,new T.RingGeometry(.05+.005*i,.051+.005*i,56),0x2d2929,0,0,.001)
 const zema=makeZema(scene,true)
 zema.root.position.set(corner.x,.478,corner.z);zema.root.rotation.y=seat.rotation.y
 return zema
}
