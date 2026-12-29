const midSpeech=`
Кто там пришёл? Вы чё, уже сходили?
О, здарова. Ты где вообще был? Пацаны пока в магазин вышли.
Садись давай, щас тебе такую хуйню покажу.
Ну чё, нормально наваливает?
Туда не заходи, это комната сестры Миды, он нас выебет.
Ты куда собрался? Они щас вернутся.
Бля, я вообще через год свой вейпшоп открою.
Слышишь, а ты новый трек Фараона слышал?
Бля, опять гарик.
А где мой телефон? А, вот он.
Кто опять мою жижу спиздил?
Братан, открой окно, тут уже нихуя не видно.
Мида сказал, чтоб к утру всё чисто было. Как мы это убирать будем, я хуй знает.
Ты чё на меня так смотришь?
Братан, у нас с тобой ещё не настолько близкие отношения.
Братан, дай жижу со стола.
Слышишь, там ещё осталась жижа? Подай.
Бля, чё она так быстро кончается?
Дай ещё один бутылёк, последний раз, отвечаю.
А вот теперь реально последний.
Ебать... Я чё, всё выпарил?
Да и хуй с ним, со следующего понедельника бросаю.
Бля, пацаны чё так долго в магазине?
Ты чё, долбоёб?
Я тебе щас мехмодом в ебало кину.
Ты охуел? Это комп Миды!
А убирать это всё кто будет?
О-о-о, Майкл Джордан нахуй!
Братан, баскетбол — это не твоё.
Ебать ты дрищ, братан.
Да хорош, щас стенку нахуй оторвёшь.
Да отъебись ты от кошки.
Ты серьёзно щас в доту собрался играть?
Ты чё, ебанулся? Лето же.
Э, верни обратно, там щас самый ахуенный момент будет.
Ебать, вот это мы тусанули недавно. Надо будет повторить.
Ты чё там жрать нашёл?
Ты воду-то выключи, блять!
Бля, тихо! Кто там?
Да похуй, включай обратно.
Там вообще-то никого нет.
Посмотри возле шкафа, там Саня вчера валялся.
На холодильнике глянь, Мида туда какую-то фотку прилепил.
Я когда окно открывал, там какая-то фотка возле колонок лежала.
О, нихуя себе, ты где его нашёл?
Это ж с первого концерта Фейса в Челябе.
Бля, а ведь хорошо тогда погуляли.
Слышишь, а помнишь, мы думали, что так каждые выходные будет?
А потом как-то все разъехались нахуй.
Чё-то пацаны долго в магазине...
Хотя они ж всего пять минут назад вышли.
Братан, ты ж говорил, что тебе уже хватит...
Э, не спи, пацаны щас придут.`.split('\n')

// A separate stairwell and lens. The visitor moves in metres toward a fixed camera.
function midLanding(){
 const landing=new T.Scene(),camera=new T.PerspectiveCamera(104,1,.012,12)
 camera.position.set(0,1.58,0);camera.rotation.x=-.14
 const visitor=group(landing,0,0,-2.16)
 const sky=new T.HemisphereLight(0xb9d7ff,0x354968,1.23)
 const lamp=new T.PointLight(0x95c6ff,5,5)
 lamp.position.set(1.48,2.7,-2.34);landing.add(sky,lamp)
 const concrete=midMat('paper',3,2,0x878d97),blue=midMat('paper',4,1,0x36689c)
 cube(landing,0,2.94,-2,4.2,.09,5,concrete)
 for(const [x,z,w,d] of [[0,-3.36,4.2,.12],[-1.42,-1.47,.1,4],[2.46,-1.47,.1,4]]){
 cube(landing,x,.71,z,w,1.42,d,blue);cube(landing,x,2.17,z,w,1.5,d,concrete)}
 for(let i=0;i<13;i++)for(let j=0;j<12;j++)cube(landing,-1.24+.3*i,-.039,-.14-j*.3,.297,.08,.297,(i+j)%2?0x424757:0x797875)
 for(const [x,z,r] of [[-.27,-3.256,0],[-1.351,-1.88,Math.PI/2]]){
 const door=group(landing,x,0,z);door.rotation.y=r
 cube(door,0,1.085,0,1.04,2.17,.085,0x24364e)
 cube(door,0,1.049,.046,.948,2.082,.04,r?0x3668a4:0x2d3e56)
 egg(door,.36,1.04,.105,.044,.044,.046,0x202633);egg(door,0,1.59,.08,.016,.016,.01,0x11151c)
 for(let i=0;i<3;i++)rod(landing,[-1.316,2.48+i*.09,0],[-1.316,2.48+i*.09,-3.35],.024,0x525052)}
 for(let j=0;j<10;j++){
 const z=-2.79+.29*j
 cube(landing,1.78,.086+j*.171,z,1.41,.174,.307,0x596275)
 rod(landing,[1.09,.16+j*.171,z],[1.09,.98+j*.171,z],.019,0x303443)}
 rod(landing,[1.09,.98,-2.79],[1.09,2.519,-.18],.043,0x583f30)
 const coat=0x10141b,black=0x080c10
 egg(visitor,0,1.638,0,.139,.174,.151,black)
 egg(visitor,0,1.64,.075,.107,.136,.096,0x15151a)
 tailor(visitor,[[.673,.241,.15],[1.3,.238,.163],[1.414,.227,.149],[1.5,.103,.096]],new T.MeshStandardMaterial({color:coat,side:T.DoubleSide}))
 const arms=[],legs=[]
 for(const s of [-1,1]){
 const arm=group(visitor,.214*s,1.38,0);arms.push(arm)
 rod(arm,[0,0,0],[.038*s,-.62,0],.09,coat,.067)
 egg(arm,.036*s,-.695,.006,.064,.115,.041,black)
 for(let i=-2;i<=2;i++)rod(arm,[.036*s+i*.021,-.72,0],[.036*s+i*.039,-.863+.014*i*i,0],.014,black,.009)
 const leg=group(visitor,.112*s,.782,0);legs.push(leg)
 rod(leg,[0,0,0],[0,-.726,0],.102,0x161b23,.071)
 egg(leg,0,-.73,.038,.086,.055,.14,black)}
 let drawLanding
 const target=new T.WebGLRenderTarget(1024,1024),screen=new T.Scene(),flat=new T.Camera()
 const uniforms={tex:{value:target.texture},aspect:{value:1},hit:{value:0}}
 const shader=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=vec4(p,1.,1.);}',
 fragmentShader:`varying vec2 p;uniform sampler2D tex;uniform float aspect,hit;
 void main(){
 vec2 q=p*vec2(max(aspect,1.),max(1./aspect,1.))*1.21;
 float r=length(q);
 vec2 uv=.5+q*(.28+.22*r*r);
 vec3 col=texture2D(tex,uv).rgb;
 float rim=1.-smoothstep(.72,1.01,r);
 float grain=fract(sin(dot(gl_FragCoord.xy,vec2(13.13,32.28)))*9321.);
 gl_FragColor=vec4((pow(max(col,vec3(0.)),vec3(.48))+.018*grain)*rim*(1.-hit),1.);
 }`})
 const quad=mesh(screen,new T.PlaneGeometry(2,2),shader,0,0,0);quad.frustumCulled=false
 return {draw(r,aspect,t,empty){
 const advance=Math.max(0,Math.min(1,(t-1.91)/.52))
 visitor.visible=!empty&&t>1.49
 visitor.position.z=-1.87+1.23*advance
 visitor.position.y=.043*sin(advance*13)
 arms[0].rotation.x=-1.91*advance;arms[0].rotation.z=.34*advance
 arms[1].rotation.x=.32*sin(advance*7)
 legs[0].rotation.x=.47*sin(advance*9);legs[1].rotation.x=-legs[0].rotation.x
 uniforms.hit.value=t>2.42?1:0;uniforms.aspect.value=aspect
 r.setRenderTarget(target);r.clear();drawLanding??=clearScene(T,r,landing,"landing");if(drawLanding)drawLanding(camera);else r.render(landing,camera);r.setRenderTarget(null);r.render(screen,flat)
 },dispose(){target.dispose();shader.dispose()}}
}

// Apartment coordinates in metres. +Z points away from the living room window.
const midBook={bits:0,ticket:false},midPics=[1,2,3].map(n=>midyFiles['фото для поиска '+n]).concat(midyFiles.ticket)
const midLegends=[['Когда до дивана','оставалось полметра.'],['Скидывались по сотке.','Жили как короли.'],['2016-й. Вся жизнь впереди.']]
let midPC=null,midSeat
const midLines=[
 ['mid0','Андрюха — Бля, пацаны, а помните, как мы у Миды Новый год отмечали?',3],
 ['mid1','Зёма — Я вообще не помню, как я оттуда домой добрался.',2],
 ['mid2','Дэк — А я помню, как мы потом всю эту хуйню убирали.',0],
 ['mid3','Саня — Интересно, как там вообще Мида поживает?',1],
 ['mid4','Пеп — Да кто его знает...',-1]]
function midMat(name,x=1,y=1,color=0xffffff){
 const map=fabricMap(midyFiles[name]);map.colorSpace=T.SRGBColorSpace;map.repeat.set(x,y)
 return new T.MeshStandardMaterial({map,color,roughness:.89,bumpMap:map,bumpScale:.0015,side:T.DoubleSide})
}
function cushion(p,x,y,z,w,h,d,m){
 const pow=n=>Math.sign(n)*Math.abs(n)**.32
 return patch3(p,m,44,22,(u,v)=>{
 const a=6.283*u,b=3.14159*(v-.5),k=pow(cos(b))
 return [x+w*.5*pow(sin(a))*k,y+h*.5*pow(sin(b)),z+d*.5*pow(cos(a))*k,u*(w+d)*1.6,v*(h+d)]
 })
}
function andrew(parent,x,y,z){
 const root=group(parent,x,y,z);root.rotation.y=Math.PI/2
 const head=portrait3(root,false,4);head.scale.setScalar(1.09);head.userData.fitNeck()
 const navy=suiting(0x24232b,poplin,rib,.38),skin=0xc79076,metal=0x59433b
 const pat=canvas2(256,128)
 pat.fillStyle='#7746a1';pat.fillRect(0,0,256,128)
 for(let i=0;i<8;i++){
 pat.fillStyle='#080e38b0';pat.fillRect(i*32,0,16,128);pat.fillRect(0,i*32,256,16)
 pat.fillStyle='#c2b9e627';pat.fillRect(i*32+19,0,1,128);pat.fillRect(0,i*32+19,256,1)}
 const cotton=new T.CanvasTexture(pat.canvas);cotton.wrapS=cotton.wrapT=T.RepeatWrapping;cotton.colorSpace=T.SRGBColorSpace;cotton.repeat.set(3.4,1.6)
 const shirt=suiting(0xffffff,cotton,rib,.38)
 const rows=[[0,.18,.13],[.062,.204,.167],[.092,.218,.153],[.146,.202,.165],[.235,.19,.152],[.36,.213,.155],[.46,.236,.149],[.52,.234,.126],[.558,.194,.103],[.6,.083,.086]]
 tailor(root,rows,navy)
 for(const s of [-1,1]){
  patch3(root,shirt,48,rows.length-1,(u,v,i)=>{
   const [h,w,d]=rows[i],a=.42+.17*v+u*(Math.PI-.42-.17*v)
   return [s*(w+.009)*sin(a),h-.022,(d+.014)*cos(a)+.002*sin(8*a+20*v),u*.55,h*2]})
  plate(root,shirt,[s*.04,.602,.075],[s*.128,.563,.06],[s*.123,.48,.145],[s*.16,.54,.11])
  for(let i=0;i<5&&s===1;i++)egg(root,.09,.08+i*.092,.15,.005,.005,.004,0xb3a99b)
  const rim=mesh(head,new T.TorusGeometry(.033,.0027,6,36),metal,s*.036,.001,.097);rim.scale.y=.9;rim.rotation.y=s*.24
  rod(head,[s*.066,.005,.09],[s*.081,.007,-.009],.0015,metal)

 }
 rod(head,[-.008,.003,.1],[.008,.003,.1],.0017,metal)
 const lower08=fit08(root,'trainer');lower08.position.y=-.448
 function smoothArm(parent,m,a,b,c,r,end){
 const line=new T.CatmullRomCurve3([a,b,c].map(q=>new T.Vector3(...q))),frames=line.computeFrenetFrames(24,false)
 patch3(parent,m,24,24,(u,v,i)=>{
 const f=u*6.2831853,w=(r+(end-r)*v+.004*sin(v*5))*Math.sqrt(1-Math.max(0,1-v/.16,1-(1-v)/.13)**2)
 return line.getPointAt(v).addScaledVector(line.getTangentAt(v),Math.max(0,1-(1-v)/.13)*end-Math.max(0,1-v/.16)*r).addScaledVector(frames.normals[i],w*cos(f)).addScaledVector(frames.binormals[i],w*sin(f)).toArray()})}
 const arms=[-1,1].map(s=>{
 const arm=group(root,s*.214,.508,0)
 const sleeve=shirt.clone();sleeve.map=cotton.clone();sleeve.map.repeat.x=1.6;sleeve.map.needsUpdate=true
 tailor(arm,[[-.174,.076,.085,.033,s*.033],[-.164,.082,.09,.032,s*.031],[-.148,.09,.093,.027,s*.026],[-.065,.085,.097,.012,s*.017],[0,.082,.084],[.032,.065,.067,0,-s*.018],[.055,.019,.027,0,-s*.051]],sleeve)
 const elbow=[s*.058,-.268,.065]
 const bare=new T.MeshStandardMaterial({color:skin,roughness:.89,side:T.DoubleSide})
 smoothArm(arm,bare,[s*.027,-.121,.026],[s*.045,-.205,.044],elbow,.068,.054)
 const fore=group(arm,...elbow)
 smoothArm(fore,bare,[0,0,0],[-s*.068,.003,.095],[-s*.16,0,.225],.058,.035)
 const palm=group(fore,-s*.16,0,.225)
 egg(palm,-s*.016,0,.035,.041,.046,.054,skin)
 for(let j=0;j<4;j++){
 const h=.026-j*.018
 rod(palm,[-s*.015,h,.061],[-s*.052,h,.09],.011,skin,.009)
 rod(palm,[-s*.052,h,.09],[-s*.077,h,.073],.009,skin,.007)
 egg(palm,-s*.052,h,.09,.0098,.0096,.009,skin)
 egg(palm,-s*.077,h,.073,.007,.007,.007,skin)}
 rod(palm,[-s*.039,.011,.026],[-s*.065,.04,.062],.015,skin,.011)
 return {arm,fore,palm}
 })
 const palm=arms[1].palm,mod=group(palm,-.054,0,.063)
 const copper=new T.MeshStandardMaterial({color:0xd08b53,metalness:.39,roughness:.32})
 rod(mod,[0,-.076,0],[0,.081,0],.014,copper)
 for(const h of [-.071,.04,.046,.078])rod(mod,[0,h,0],[0,h+.002,0],.0145,metal)
 rod(mod,[0,.081,0],[0,.101,0],.012,0x141416,.009)
 const phone=cube(palm,-.053,.023,.066,.015,.15,.079,0x111217)
 cube(phone,-.008,0,0,.001,.124,.068,new T.MeshBasicMaterial({color:0x88aed9}))
 return {root,head,mod,pose(t,talk,puff,texting){
 head.userData.speak(talk);head.rotation.x=.06+.045*sin(t*1.6)+.13*puff+(texting?.39:0)
 head.rotation.y=Math.max(-.71,Math.min(.71,Math.atan2(z-eye[2],eye[0]-x)))*(texting?0:.85)*(1-puff)+.05*sin(t)*(1-puff)
 head.userData.fitNeck()
 phone.visible=texting;if(mod.parent===palm)mod.visible=!texting
 const adjust=Math.max(0,1-Math.abs(t%21-12)/1.16)*(texting||puff?0:1)
 arms[0].arm.rotation.x=-adjust*.63
 arms[0].fore.rotation.x=.36-adjust*2.39
 arms[1].arm.rotation.x=-puff*.73
 arms[1].arm.rotation.z=-.065*puff
 arms[1].fore.rotation.x=texting?-.65:.22-1.43*puff
 palm.rotation.x=-arms[1].fore.rotation.x+.21*puff
 if(mod.parent===palm){
 const target=palm.worldToLocal(head.localToWorld(new T.Vector3(0,-.059,.105)))
 mod.quaternion.identity()
 const grip=new T.Vector3(-.054,0,.063)
 const delta=target.sub(grip)
 mod.quaternion.slerp(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.clone().normalize()),puff)
 mod.position.copy(grip).addScaledVector(delta,puff*(1-.101/Math.max(.001,delta.length())))}
 }}
}
function midRestore(){
 midBook.bits=7;midBook.ticket=true;reply=-1
 const seat=group(home,-2.36,0,1.28);seat.rotation.y=Math.PI/2
 fit08(seat,'chair')
 sheet(home,-2.972,1.53,1.25,1.02,.50,midyFiles.posters).rotation.y=Math.PI/2
 const frame=group(home,-2.954,1.91,.54);frame.rotation.y=Math.PI/2;frame.rotateZ(-.13)
 cube(frame,0,0,0,.318,.402,.043,0x37291b);sheet(frame,0,0,.024,.267,.35,midyFiles.stalin)
 midSeat=andrew(home,-2.34,.448,1.28);midSeat.mod.visible=true
 targets.push([-2.2,1.01,1.28,.45]);yaw=-1.49;pitch=-.19
}
function buildMidy(){
 // Direct level selection represents all earlier finds.
 found=3;photos=7;item=true;yardBook.bits=7;yardBook.bottle=true

 eye.splice(0,3,6.1,1.58,5.88);yaw=-.91;pitch=-.12
 const scene=new T.Scene(),V=T.Vector3,pi=Math.PI,box=(...a)=>cube(scene,...a),ball=(...a)=>egg(scene,...a)
 const oak=new T.MeshStandardMaterial({map:fabricMap('data:image/jpeg;base64,@@walnut.jpg@@'),color:0xe9bb91,roughness:.48}),dark=0x262329,white=0xe6e1d6,cream=0xd2a77e,brass=0xb69256
 const blocks=[],uses=[],wallMeshes=[]
 function solid(x,y,z,w,h,d,m){blocks.push([x,z,w/2+.18,d/2+.18]);return box(x,y,z,w,h,d,m)}
 function action(x,y,z,r,label,fn,ok=()=>true,range=1.88){uses.push({p:new V(x,y,z),r,label,fn,ok,range})}
 function free(x,z){return !locked()&&((x>.18&&x<4.64&&z>.18&&z<5.62)||(x>4.5&&x<5.2&&z>4.33&&z<5.17)||(x>4.98&&x<6.47&&z>4.18&&z<6.84)||(x>5.04&&x<5.86&&z>6.7&&z<7.4)||(x>4.98&&x<8.32&&z>7.16&&z<10.42))&&!blocks.some(([a,b,w,d])=>Math.abs(a-x)<w&&Math.abs(b-z)<d)}
 const hemi=new T.HemisphereLight(0xd3dcf4,0xb4a49d,.85);scene.add(hemi)
 function light(x,y,z,color,power,range){let l=new T.PointLight(color,power,range);l.position.set(x,y,z);scene.add(l);return l}
 const sun=light(2.2,2.23,2.63,0xffe1c4,4.1,7),monitor=light(3.64,1.22,1.25,0x90b9ff,.51,2)
 const hallLamp=light(5.61,2.38,5.63,0xffddbe,1.55,3.3),kitchenLamp=light(6.6,2.38,8.7,0xffe5cf,3.55,5)
 const wall=midMat('wallMid',6,4,0xe5d3c4),hall=midMat('wallMid',5,4,0xe9d2b6)
 // Repeat an embossed, offset damask motif independently of the wall aspect.
 const emboss=canvas2(512,512)
 emboss.fillStyle='#787878';emboss.fillRect(0,0,512,512)
 for(let row=-1;row<=4;row++)for(let col=-1;col<=4;col++){
  const x=col*128+(row&1)*64,y=row*128
  for(let s of [-1,1]){
   emboss.strokeStyle='#525252';emboss.lineWidth=3;emboss.beginPath()
   emboss.moveTo(x,y-48);emboss.bezierCurveTo(x+s*3,y-14,x+s*58,y-4,x,y+48);emboss.stroke()
   for(let j=0;j<3;j++){
    emboss.fillStyle='#aaa';emboss.beginPath()
    emboss.ellipse(x+s*(13+j*6),y-6+j*11,4,12,s*.57,0,pi*2);emboss.fill()
   }
  }
 }
 for(const m of [wall,hall]){
  const relief=new T.CanvasTexture(emboss.canvas)
  relief.wrapS=relief.wrapT=T.RepeatWrapping;relief.repeat.copy(m.map.repeat)
  m.bumpMap=relief;m.bumpScale=.004
 }
 // Stable wood grain and staggered end joints in world coordinates, including thresholds.
 const grain=fabricMap('data:image/jpeg;base64,@@walnut.jpg@@')
 const boards=new T.MeshStandardMaterial({map:grain,color:0xffe6c6,bumpMap:grain,bumpScale:.002,roughness:.43,vertexColors:true})
 function room(x,z,w,d){
 const pos=[],uv=[],rgb=[]
 for(let i=0;i<Math.ceil(w/.192);i++){
 const left=x-w/2+i*.192,right=Math.min(x+w/2,left+.192)
 for(let j=-1;j<Math.ceil(d/1.26);j++){
 const begin=z-d/2+1.26*j+(i*7%13)*.092,lo=Math.max(z-d/2,begin),hi=Math.min(z+d/2,begin+1.26)
 if(hi-lo<.005)continue
 const u=.5+.38*sin(13*i+7*j),tone=1.35+.23*sin(i*7.7+j*19)
 for(const [a,b] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){
 const end=b?hi-.001:lo+.001
 pos.push(a?right-.001:left+.001,0,end)
 uv.push(u+.11*a,.04+.91*(end-begin)/1.26);rgb.push(tone,tone,tone)}
 }}
 const geo=new T.BufferGeometry()
 for(const [k,v,n] of [['position',pos,3],['uv',uv,2],['color',rgb,3]])geo.setAttribute(k,new T.Float32BufferAttribute(v,n))
 geo.computeVertexNormals();mesh(scene,geo,boards,0,0,0)
 box(x,-.047,z,w,.09,d,0x694730);box(x,2.75,z,w,.08,d,white)
 for(let s of [-1,1])for(let y of [.054,2.64]){
 box(x,y,z+s*d/2,w,.108,.068,y>1?white:oak);box(x+s*w/2,y,z,.068,.108,d,y>1?white:oak)}
 }
 room(2.4,2.9,4.8,5.8);room(5.725,5.5,1.85,3);room(6.65,8.8,3.7,3.6)
 function partition(x,z,w,d,m=wall,y=1.35,h=2.7){
  const panel=box(x,y,z,w,h,d,m)
  if(m===wall||m===hall){
   const uv=panel.geometry.attributes.uv,n=panel.geometry.attributes.normal
   for(let i=0;i<uv.count;i++){
    const span=n.getX(i)?d:w
    uv.setXY(i,uv.getX(i)*span*1.35/m.map.repeat.x,uv.getY(i)*h*1.35/m.map.repeat.y)
   }
  }
  wallMeshes.push(panel)
 }
 partition(0,2.9,.09,5.8);partition(2.4,5.8,4.8,.09)
 partition(4.8,2.08,.09,4.16);partition(4.8,7.96,.09,5.28);partition(4.8,4.74,.09,1.16,wall,2.44,.52)
 partition(5.725,4,1.85,.09,hall);partition(6.65,5.5,.09,3,hall)
 partition(7.25,7,2.5,.09,hall);partition(5.45,7,1.1,.09,hall,2.44,.52);partition(8.5,8.8,.09,3.6,0x9ca57e)
 const outside=[],court=midCourt(scene)
 const lightsOn=[true,true,true],shades=[]
 let roomPower=sun.intensity
 function seesKitchen(){return eye[2]>7||(eye[0]>=4.8&&cos(yaw)<0)}
 const chrome=new T.MeshStandardMaterial({color:0x958779,metalness:.28,roughness:.26})
 function wire(g,points,r,m){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>new V(...q))),20,r,7,false),m,0,0,0)}
 for(const [x,z] of [[2.38,2.63],[5.61,5.63],[6.6,8.7]]){
 rod(scene,[x,2.7,z],[x,2.6,z],.081,brass)
 const shadeMat=new T.MeshStandardMaterial({color:0xffe6b1,emissive:0xffce83,emissiveIntensity:.75})
 shades.push(shadeMat)
 ball(x,2.59,z,.19,.09,.19,shadeMat)
 }
 const windowLight=light(2.4,1.79,.48,0xb6ccff,.91,3.8)
 function windowView(x,z,w,s){
 const win=group(scene,x,0,z);if(s<0)win.rotation.y=pi
 const sky=canvas2(768,640),grad=sky.createLinearGradient(0,0,0,640)
 grad.addColorStop(0,'#7285ab');grad.addColorStop(.59,'#b4b1b8');grad.addColorStop(1,'#686d85')
 sky.fillStyle=grad;sky.fillRect(0,0,768,640)
 // Blue-hour roofline with projecting cornices, recessed windows and mullions.
 for(let i=0;i<4;i++){
  const y=[296,324,275,315][i]
  sky.fillStyle=['#525d76','#6b7384','#58647c','#434e67'][i];sky.fillRect(i*192,y,193,640-y)
  sky.fillStyle='#41495d';sky.fillRect(i*192,y,193,6);sky.fillRect(i*192+34,y-18,24,18)
  for(let j=0;j<4;j++)for(let k=0;k<5;k++){
   let x=i*192+10+j*46,b=y+18+k*64
   sky.fillStyle='#30384c';sky.fillRect(x-2,b-2,30,39)
   sky.fillStyle=(j*31+k*13+i*19)%7<2?'#f6bd7e':'#758199'
   sky.fillRect(x,b,15,34);sky.fillRect(x+17,b,8,34)
  }
 }
 for(let i=0;i<48;i++){
 const u=i%12*68,y=345+Math.floor(i/12)*74+sin(i%12)*18
 sky.fillStyle="#a6b0bd12";sky.fillRect(u,y,62,2)}
 outside.push(sky.canvas)
 for(const [y,h] of [[.455,.91],[2.52,.38]])cube(win,0,y,0,w,h,.14,wall)
 for(let side of [-1,1])cube(win,side*(w+2.1)/4,1.62,0,(w-2.1)/2,1.42,.14,wall)
 for(const a of [-1.04,.28,1.04])cube(win,a,1.625,.02,.062,1.46,.14,white)
 for(const h of [.91,2.02,2.34])cube(win,0,h,.02,2.16,.065,.14,white)
 cube(win,0,.888,.14,2.28,.06,.37,white)
 rod(win,[-1.28,2.52,.23],[1.28,2.52,.23],.014,brass)
 const lace=canvas2(128,128)
 lace.fillStyle='#fffbef';lace.fillRect(0,0,128,128)
 lace.strokeStyle='#c2b9aa';lace.lineWidth=1.6
 for(let i=0;i<8;i++){
 lace.beginPath();lace.ellipse(64+26*cos(i*pi/4),64+26*sin(i*pi/4),22,8,i*pi/4,0,2*pi);lace.stroke()
 }
 const weave=new T.CanvasTexture(lace.canvas);weave.wrapS=weave.wrapT=T.RepeatWrapping
 const sheer=new T.MeshStandardMaterial({map:weave,roughness:1,transparent:true,opacity:s<0?.46:.39,depthWrite:false,side:T.DoubleSide})
 for(const side of [-1,1])patch3(win,sheer,60,16,(u,v)=>{
 const a=s<0?0:.51
 return [side*(a+u*(1.09-a)),.96+1.5*v+.008*sin(u*43),.17+.024*sin(u*(s<0?56:32)+.48*v),u*(s<0?8:4),11*v]
 })
 const curtain=suiting(0x863b29,poplin,rib,.41);curtain.side=T.DoubleSide
 for(let side of [-1,1])patch3(win,curtain,48,20,(u,v)=>[side*(.91+.41*u+.045*v),.55+1.94*v+.018*cos(26*u),.243+.049*sin(u*30+.76*v)+.012*sin(v*8),u,3*v])
 if(s>0){
 cube(win,0,2.362,.149,2.04,.064,.071,white)
 for(let i=0;i<8;i++)cube(win,0,2.319-.042*i,.147,2.013,.005,.056,0xe7dcca).rotation.x=.64
 for(const a of [-.774,.774])rod(win,[a,2.02,.171],[a,2.36,.171],.003,cream)
 }else{
 rod(win,[-.39,.92,.39],[-.39,1.11,.39],.085,0x984933,.115)
 for(let i=-3;i<=3;i++)egg(win,-.39+i*.045,1.22,.39,.042,.212,.04,0x476139).rotation.z=-i*.29}
 for(let y of [.22,.72])rod(win,[-1.05,y,.116],[1.05,y,.116],.038,white)
 for(let i=-9;i<=9;i++)wire(win,[[i*.09,.22,.11],[i*.09,.3,.2],[i*.09,.66,.2],[i*.09,.72,.11]],.036,white)
 wire(win,[[.28,1.51,.1],[.28,1.5,.15],[.28,1.39,.15]],.012,white)
 }
 windowView(2.4,0,4.8,1);windowView(6.65,10.6,3.7,-1)
 const doors=[]
 function door(x,z,a,id){
 const g=group(scene,x,0,z);g.rotation.y=a
 for(let side of [-1,1])cube(g,side*.555,1.11,0,.088,2.22,.15,oak)
 cube(g,0,2.18,0,1.2,.09,.15,oak)
 const leaf=group(g,-.515,0,0),m=id===3?midMat('oak',1,1,0x623a29):oak
 cube(leaf,.52,1.07,0,1.04,2.14,.056,m)
 for(let side of [-1,1]){
 for(let j=0;j<4;j++)cube(leaf,.52,.43+j*.439,side*.035,.8,.39,.025,m)
 rod(leaf,[.9,.88,side*.024],[.9,.88,side*.055],.035,chrome)
 rod(leaf,[.9,1,side*.024],[.9,1,side*.055],.044,brass)
 wire(leaf,[[.9,1,side*.05],[.88,1,side*.1],[.78,1,side*.1],[.748,.99,side*.087]],.016,chrome)
 for(let y of [.25,1.82])rod(leaf,[0,y,side*.036],[0,y+.105,side*.036],.013,chrome)}
 if(id<2){
 const state={leaf,open:true,sign:1};doors.push(state);leaf.rotation.y=state.sign*1.52
 action(x,1.16,z,.53,()=>state.open?'закрыть дверь':'открыть дверь',()=>{if((id===1&&wait)||Math.hypot(eye[0]-x,eye[2]-z)<.26)return;state.open=!state.open;sfx(state.open?'дверь':'закрытие двери')})
 }}
 door(4.8,4.74,pi/2,0);door(5.45,7,pi,1);door(5.53,4.1,0,2);door(6.55,6.26,-pi/2,3)
 ball(6.46,1.59,6.26,.034,.034,.034,dark)
 solid(6.39,1.03,4.87,.42,2.06,1.34,oak)
 box(6.158,1.38,4.91,.04,1.22,.91,0x614431)
 for(let i=0;i<4;i++){
 let z=4.58+i*.2
 wire(scene,[[6.14,1.74,z],[6.061,1.671,z],[6.017,1.705,z],[6.027,1.75,z]],.012,chrome)
 const foot=group(scene,6,.022,4.6+i*.16)
 cushion(foot,0,0,0,.305,.038,.129,dark)
 let sock=suiting(i<2?0x353544:0x873930,poplin,rib,.35);sock.side=T.DoubleSide
 patch3(foot,sock,18,14,(u,v)=>[.01+.138*u,.014+.076*sin(v*pi)*(1-.68*u*u),.067*cos(v*pi)*(1-.46*u*u)])}
 for(const [i,z] of [4.035,5.69,6.61].entries()){
 const side=i===0?-1:1,x=4.8+side*.059
 const plate=group(scene,x,1.31,z)
 cube(plate,0,0,0,.03,.155,.112,white)
 const key=cube(plate,side*.021,0,0,.017,.11,.08,cream)
 key.rotation.z=side*.09
 action(x+side*.03,1.31,z,.147,()=>lightsOn[i]?'выключить свет':'включить свет',()=>{
 lightsOn[i]=!lightsOn[i];key.rotation.z*=-1
 shades[i].emissiveIntensity=lightsOn[i]?.75:0
 fx(810,.035,.038)
 },()=>!wait,1.65)
 }
 box(6.52,1.34,5.55,.14,.31,.124,white)
 action(6.43,1.34,5.55,.18,'снять трубку',()=>sfx('домофон'))
 // Living room
 const rug=midMat('rug',2,1.5),mirror=sheet(scene,.737,1.41,4.44,.79,2.1,midyFiles['фото для поиска 2'])
 solid(.35,1.22,4.65,.68,2.44,1.94,oak)
 solid(1.04,1.22,5.47,1.42,2.44,.54,oak)
 for(let i=0;i<3;i++){box(.72,1.21,3.99+i*.63,.045,2.35,.61,oak);ball(.772,1.14,3.83+i*.67,.016,.088,.015,brass)}
 mirror.position.set(.754,1.27,4.789);mirror.rotation.y=pi/2
 const reflection=sheet(scene,.758,1.27,4.789,.79,2.1,midyFiles['фото для поиска 3']);reflection.rotation.y=pi/2;reflection.material.color.set(0xcfc6bb)
 // Mirror the eye around the wardrobe plane, using an off-axis frustum.
 const rt=new T.WebGLRenderTarget(480,1152),mirrorCam=new T.PerspectiveCamera()
 mirror.material.map=rt.texture;mirror.material.color.set(0xb9b7ac)
 let prevMirror=-1
 const scare=group(scene,0,0,0);scare.visible=false
 function watch(desk){
 const resumeMusic=!music.paused
 music.pause()
 if(!scare.children.length)likeness(scare)
 const hidden=[handBottle,cat,man.root,man.mod,reflection,mirror,...clouds.map(c=>c.o)].map(o=>[o,o.visible])
 hidden.forEach(([o])=>o.visible=false)
 const views=[[4.46,2.44,5.32,1.68,.73,1.94],[5.16,2.49,4.35,5.84,1,6.88],[5.11,2.4,10.25,7.8,1,8.35]]
 let index=0,visited=1,roundsSeen=0,jump=0,changed=performance.now()
 const label=desk.querySelector('output')
 function showCam(){
 label.textContent='● REC   CAM 0'+(index+1)+'   31.07.16'
 court(index===2,t,.94)}
 showCam()
 midPC.camera=k=>{
 if(jump||performance.now()-changed<220)return
 const dir=['ArrowLeft','KeyA'].includes(k)?-1:['ArrowRight','KeyD','Space'].includes(k)?1:0
 if(!dir)return
 changed=performance.now();index=(index+dir+3)%3;visited|=1<<index;if(visited===7){roundsSeen++;visited=0}showCam();sfx('мышка',.18)
 if(roundsSeen===2)jump=changed+550
 }
 midPC.render=cam=>{
 let [x,y,z,a,b,c]=views[index]
 cam.position.set(x,y,z);cam.lookAt(a,b,c)
 const age=(performance.now()-jump)/1000
 if(!jump||age<0)return
 if(!scare.visible)sfx('стук',.91)
 scare.visible=true
 const q=Math.min(1,age/.19)
 scare.position.set(.56*(1-q)**2+.013,.006,-.34+.076*q).applyQuaternion(cam.quaternion).add(cam.position)
 scare.quaternion.copy(cam.quaternion);scare.rotateZ(.39);scare.rotateY(-.21)
 desk.style.backdropFilter='grayscale(.68) brightness(.98)';desk.style.backgroundColor='rgba(15,18,23,.16)'
 if(age>1.45){
 scare.visible=false;hidden.forEach(([o,v])=>o.visible=v)
 court(false,t,0);desk.remove();midPC.camera=midPC.render=null;keys.clear()
 if(resumeMusic)start(music)
 }}
 }
 let packed=false
 function reflect(r,cam){
 if(!packed){midStatic(scene,new Set([water,ticket,handBottle,...foundPhotos]));packed=true}
 if(midPC?.render)midPC.render(cam)
 const kitchenView=seesKitchen()
 // Keep four active points, including one shared fill at the nearest window.
 windowLight.position.set(kitchenView?6.65:2.4,1.79,kitchenView?10.12:.48)
 sun.visible=monitor.visible=!kitchenView
 kitchenLamp.visible=fridgeLight.visible=kitchenView
 glow.visible=!!wait
 hallLamp.visible=!wait
 if(midPC?.camera)return
 if(!r.setRenderTarget||eye[0]<.8||eye[0]>4.79||t-prevMirror<.084||dir.x>0)return
 prevMirror=t
 const d=eye[0]-.754
 mirrorCam.position.set(.754-d,eye[1],eye[2])
 mirrorCam.rotation.y=-pi/2
 mirrorCam.projectionMatrix.makePerspective(4.394-eye[2],5.184-eye[2],2.32-eye[1],.22-eye[1],d,18)
 mirrorCam.projectionMatrixInverse.copy(mirrorCam.projectionMatrix).invert()
 mirror.visible=false;reflection.visible=false
 r.setRenderTarget(rt);r.clear();r.render(scene,mirrorCam);r.setRenderTarget(null)
 mirror.visible=true;reflection.visible=t>puffTime+2.55&&t<puffTime+3.46
 }

 for(let j=0;j<3;j++){
  const y=.19+.26*j
  box(1.28,y,5.164,.81,.24,.062,oak)
  for(let s of [-1,1])rod(scene,[1.28+s*.069,y,5.14],[1.28+s*.069,y,5.094],.009,brass)
  rod(scene,[1.211,y,5.094],[1.349,y,5.094],.011,brass)
 }
 blocks.push([.63,2.35,.74,1.43])
 const sofa=group(scene,.66,0,2.35);sofa.rotation.y=pi/2
 const fabric=suiting(0xa25d45,poplin,rib,.38)
 cushion(sofa,0,.192,-.072,2.47,.338,.886,fabric)
 // Flat UVs on the seat prevent the polar pinch of the rounded upholstery.
 rug.side=T.DoubleSide
 patch3(sofa,rug,84,38,(u,v)=>[(u-.5)*2.19,.446-.015*sin(u*3*pi)**2+.004*sin(43*u+7*v)-.096*v**32,v*.78-.406,u,v])
 for(let x of [-1.08,-.36,.36,1.08])wire(sofa,[[x,.419,-.34],[x,.44,.28],[x,.39,.367],[x,.35,.37]],.005,cream)
 for(let i=-1;i<=1;i++){
 const panel=group(sofa,i*.737,.751,-.407);panel.rotation.x=-.104
 patch3(panel,fabric,56,36,(u,v)=>{
 const a=pi*2*u,b=pi*(v-.5),pow=n=>Math.sign(n)*Math.abs(n)**.39
 const x=.366*pow(sin(a))*pow(cos(b)),y=.373*pow(sin(b))
 return [x,y,.098*pow(cos(a))*pow(cos(b))-.022*Math.exp(-((Math.abs(x)-.166)**2+y*y)*130)+.003*sin(61*x+9*y)*cos(16*y),u*2,v]})
 wire(panel,[[-.34,-.29,.061],[-.34,.27,.059],[-.29,.34,.06],[.28,.34,.06],[.34,.28,.059],[.34,-.29,.061]],.005,0x743c29)
 for(const side of [-1,1])egg(panel,side*.166,0,.085,.023,.023,.012,0x503225)}
 for(const side of [-1,1])cushion(sofa,side*1.16,.414,-.05,.17,.492,.874,fabric)
 const man=andrew(scene,.764,.476,1.79)
 const cat=group(scene,.791,.453,3.126),fur=midMat('seat',3,1,0xb8babe)
 egg(cat,0,.115,0,.172,.142,.252,fur)
 const face=group(cat,.094,.283,.073)
 egg(face,0,0,0,.12,.111,.117,fur)
 for(let s of [-1,1]){
 mesh(face,new T.ConeGeometry(.056,.116,4),fur,0,.099,s*.074).rotation.x=s*.31
 egg(face,.104,.017,.048*s,.012,.02,.019,0xabb352);egg(face,.114,.016,.048*s,.006,.014,.005,dark)
 egg(cat,.163,.032,.066*s,.093,.037,.046,fur)
 for(let j=0;j<3;j++)rod(face,[.115,-.04,.04*s],[.141,-.06+j*.02,.202*s],.001,white)}
 egg(face,.117,-.019,0,.017,.011,.018,0xa9746a)
 for(let side of [-1,1]){
 egg(face,.04,.109,side*.074,.009,.038,.027,0xb08a81)
 egg(face,.117,.024,side*.047,.003,.004,.004,white)
 for(let j=0;j<3;j++)egg(cat,.236,.028,.066*side+.019*(j-1),.027,.023,.014,fur)}
 const catEyes=[]
 for(const side of [-1,1])catEyes.push(egg(face,.118,.016,.048*side,.006,.02,.02,fur))
 const tail=group(cat,-.06,.07,-.18);rod(tail,[0,0,0],[.26,0,-.15],.028,fur,.02)
 const table=solid(2.066,.52,2.67,.75,.062,2.21,dark)
 for(let x of [1.77,2.346])for(let z of [1.69,3.64])box(x,.245,z,.063,.49,.063,dark)
 solid(4.31,.772,1.51,.94,.062,2.53,oak)
 for(let z of [.34,2.69])box(4.32,.379,z,.88,.754,.07,oak)
 for(let z of [.422,2.57])box(4.584,1.61,z,.402,1.61,.06,oak)
 for(let y of [1.68,1.98,2.36])box(4.56,y,1.51,.42,.053,2.17,oak)
 for(let i=0;i<17;i++){
 let h=.2+.045*cos(3*i)+.024,z=.53+i*.06
 box(4.53,1.709+h/2,z,.24,h,.052,[cream,0x513231,0x2d3f55,0x395648,0x754622][i%5])
 for(let y of [.034,h-.023])box(4.407,1.709+y,z,.007,.006,.048,brass)}
 for(let z of [3.012,3.94])for(let y of [.15,2.28])rod(scene,[4.49,y,z],[4.77,y,z],.022,chrome)
 for(let z of [.42,2.61])wire(scene,[[4.28,1.12,1.31],[4.45,.84,1.31],[4.58,.81,z],[4.74,.56,z],[4.62,.08,z]],.008,dark)
 box(4.487,1.63,2.234,.52,1.54,.688,oak)
 for(let i=0;i<4;i++)box(4.34,.126+i*.182,2.313,.87,.164,.56,oak)
 box(4.283,1.24,1.315,.096,.48,.85,dark);box(4.29,.934,1.315,.075,.27,.11,dark)
 const screen=canvas2(680,384);screen.fillStyle='#2066a3';screen.fillRect(0,0,680,384);screen.fillStyle='#e6edfa';screen.fillRect(52,30,576,315);screen.fillStyle='#42668d';screen.fillRect(52,30,576,39);screen.fillRect(202,92,370,210);screen.font='bold 30px Arial';screen.fillStyle='white';screen.fillText('ВКонтакте',68,61);screen.fillText('♫   Аудиозаписи',249,213)
 sheet(scene,4.23,1.24,1.315,.799,.433,screen.canvas).rotation.y=-pi/2
 box(4.01,.824,1.258,.199,.037,.546,dark);ball(3.98,.823,.862,.058,.032,.037,dark)
 for(let j=0;j<5;j++)for(let i=0;i<14;i++)box(3.939+j*.036,.847,1.02+i*.036,.031,.011,.031,0x494950)
 blocks.push([3.21,1.69,.351,.371],[4.58,3.49,.27,.54],[6.24,4.91,.236,.53])
 const chair=group(scene,3.21,0,1.69);chair.rotation.y=1.86
 cushion(chair,0,.519,0,.596,.115,.56,navyMat());cushion(chair,0,.894,-.266,.52,.676,.098,navyMat())
 function navyMat(){return suiting(0x292831,poplin,rib,.4)}
 rod(chair,[0,.106,0],[0,.5,0],.048,dark)
 for(let i=0;i<5;i++){const p=[.3*cos(i*1.257),.06,.3*sin(i*1.257)];rod(chair,[0,.146,0],p,.026,dark);egg(chair,...p,.044,.057,.044,dark)}
 for(let x of [1.54,3.23]){
 box(x,1.094,.147,.206,.353,.181,oak)
 for(let [y,r] of [[1.05,.076],[1.193,.036]]){ball(x,y,.244,r,r,.016,dark);ball(x,y,.261,r*.48,r*.48,.009,0x605952)}}
 for(let z of [3.012,3.94])rod(scene,[4.49,0,z],[4.49,2.7,z],.032,white)
 for(let i=0;i<12;i++)rod(scene,[4.49,.18+i*.218,3],[4.49,.18+i*.218,3.94],.024,white)
 for(let i=0;i<3;i++){
 const coat=group(scene,4.406,1.074,3.16+.195*i);coat.rotation.y=-pi/2
 const cloth=suiting([0x587198,0xbbb2a1,0x222533][i],poplin,rib,.4)
 cloth.side=T.DoubleSide
 patch3(coat,cloth,40,32,(u,v)=>{
 const a=2*pi*u,r=.117+.045*Math.exp(-((v-.83)**2)*70)+.01*sin(7*a+v*2)
 return [r*sin(a)+.025*v,.84*v+.016*sin(4*a)*(1-v),.49*r*cos(a)+.025*i,u,v]})
 for(let s of [-1,1])wire(coat,[[s*.116,.742,0],[s*.158,.669,.01],[s*.154,.424,.032],[s*.145,.276,.056]],.041,cloth)}
 rod(scene,[4.14,.405,3.76],[4.14,2.7,3.76],.019,cream)
 // Coat hooks and a framed landscape beside the entrance.
 for(let i=0;i<2;i++){
 for(const s of [-1,1]){
  box(4.909,1.51+i*.508+s*.191,5.75,.012,.008,.509,brass)
  box(4.909,1.51+i*.508,5.75+s*.252,.012,.39,.008,brass)
 }
 box(4.883,1.51+i*.508,5.75,.044,.431,.556,oak)
 sheet(scene,4.91,1.51+i*.508,5.75,.494,.371,outside[0]).rotation.y=pi/2}
 const bin=group(scene,3.96,0,3.066)
 const shell=new T.MeshStandardMaterial({color:0x41444a,side:T.DoubleSide,roughness:.51})
 mesh(bin,new T.CylinderGeometry(.17,.13,.34,48,1,true),shell,0,.18,0)
 mesh(bin,new T.CylinderGeometry(.13,.129,.024,48),dark,0,.013,0)
 for(const [h,r] of [[.023,.131],[.318,.168],[.35,.17]])mesh(bin,new T.TorusGeometry(r,.009,8,48),shell,0,h,0).rotation.x=pi/2
 for(let i=0;i<18;i++){let a=i*pi/9;rod(bin,[.131*sin(a),.03,.131*cos(a)],[.165*sin(a),.315,.165*cos(a)],.003,shell)}
 for(let i=0;i<6;i++)mesh(bin,new T.DodecahedronGeometry(.056),i%2?white:cream,.064*sin(i),.064+.015*i,.064*cos(i))
 // Kitchen. Fronts face -X.
 const enamel=0xeceadf,steel=0x9b9ba0
 solid(8.09,.401,9.1,.756,.802,2.77,enamel);box(8.09,.85,8.7,.756,.1,1.97,enamel);box(8.07,.927,8.7,.81,.052,1.97,steel);box(8.07,.927,10.4,.81,.052,.17,steel)
 for(let x of [7.71,8.43])box(x,.927,10,.091,.052,.635,steel)
 for(let i=0;i<4;i++){const z=8.065+i*.689;box(7.686,.455,z,.04,.805,.664,enamel);box(7.65,.79,z,.034,.029,.28,steel)}
 box(7.65,.434,8.75,.047,.55,.584,dark);box(7.626,.44,8.75,.016,.393,.49,0x414044)
 for(let i=0;i<4;i++){ball(7.638,.799,8.526+i*.154,.05,.046,.046,white)
 ball(7.898+i%2*.34,.965,8.59+Math.floor(i/2)*.34,.138,.016,.138,dark)}
 ball(7.65,.439,8.074,.089,.294,.294,steel);ball(7.602,.439,8.074,.09,.227,.227,0x273342)
 const oven=group(scene,8.106,1.138,8.063)
 for(let sign of [-1,1]){
 cube(oven,0,sign*.161,0,.61,.042,.652,white)
 cube(oven,0,0,sign*.303,.606,.283,.046,white)}
 cube(oven,.278,0,0,.052,.281,.61,chrome)
 cube(oven,0,0,-.214,.61,.286,.149,white)
 for(let y of [-.066,.054])rod(oven,[-.304,y,-.217],[-.335,y,-.217],.038,chrome)
 const pane=new T.MeshStandardMaterial({color:0x15141a,transparent:true,opacity:.91,roughness:.27})
 cube(oven,-.307,0,.068,.011,.28,.424,pane)
 wire(oven,[[-.31,-.118,-.116],[-.353,-.084,-.116],[-.353,.084,-.116],[-.31,.118,-.116]],.012,chrome)
 rod(oven,[-.075,-.142,.069],[-.075,-.126,.069],.183,white)
 const spin=group(oven,-.074,.003,.067)
 function likeness(parent){
 const copy=man.head.clone(true);parent.add(copy);copy.position.set(0,0,0);copy.rotation.set(0,0,0)
 copy.traverse(o=>{if(o.geometry?.morphAttributes.position){
 o.geometry=o.geometry.clone()
 const v=o.geometry.attributes.position
 for(let i=0;i<v.count;i++)if(v.getY(i)<-.12)v.setY(i,-.12)
 }})
 return copy}
 likeness(spin).scale.setScalar(1.02);spin.visible=false
 const glow=light(7.86,1.21,8.18,0xff963a,0,3.8)
 let wasOpen,hum
 const savedLights=[],savedEmissive=[]
 function heat(){
 const left=wait-t,age=10-left
 if(left<=0){
 wait=0;spin.visible=false;glow.intensity=0;pane.opacity=.91
 oven.position.set(8.106,1.138,8.063);oven.rotation.z=0
 doors[1].open=wasOpen
 hum?.pause();sounds.delete(hum);sfx('писк микроволновки')
 return}
 const flicker=age<.76&&(age<.14||age>.26&&age<.36||age>.57&&age<.63)
 if(!flicker){
 court(true,t,-1);foundPhotos[1].material.color.set(0x6a462f)
 for(const l of scene.children)if(l.isLight&&l!==glow){savedLights.push([l,l.intensity]);l.intensity=0}
 scene.traverse(o=>{const m=o.material;if(m?.emissiveIntensity&&m.emissive.getHex()){savedEmissive.push([m,m.emissiveIntensity]);m.emissiveIntensity=0}})
 }
 spin.visible=true;spin.rotation.y=-pi/2+age*2.7
 oven.position.z=8.063+.009*sin(age*72);oven.rotation.z=.014*sin(age*54)
 pane.opacity=.14;glow.intensity=.94+.09*sin(age*46)
 }
 function resetLight(){
 for(let [l,v] of savedLights)l.intensity=v
 for(let [m,v] of savedEmissive)m.emissiveIntensity=v
 foundPhotos[1].material.color.set(0xffffff);savedLights.length=savedEmissive.length=0
 }
 ball(8.09,1.46,8.075,.214,.173,.206,white);ball(8.09,1.574,8.075,.192,.044,.182,steel)
 for(let i=0;i<2;i++){
 let z=9.218+i*.448
 box(8.248,1.992,z,.437,.866,.436,white)
 box(8.019,1.992,z,.033,.838,.424,white)
 for(let q of [-1,1])box(7.997,1.992,z+.173*q,.011,.743,.016,0xcac1ab)
 wire(scene,[[7.998,1.68,z],[7.948,1.72,z],[7.948,1.85,z],[7.998,1.88,z]],.012,chrome)}
 for(let i=0;i<3;i++){
 const cup=group(scene,8.084,1.891,9.85+i*.21)
 const ceramic=new T.MeshStandardMaterial({color:[0xb3503a,white,0x567565][i],roughness:.27,side:T.DoubleSide})
 mesh(cup,new T.LatheGeometry([[0,0],[.05,0],[.061,.12],[.054,.12],[.044,.012],[0,.012]].map(q=>new T.Vector2(...q)),24),ceramic,0,0,0)
 wire(cup,[[0,.094,.051],[0,.093,.092],[0,.042,.09],[0,.027,.05]],.008,ceramic)}
 for(let z of [8.14,9.46,10.15])for(let x of [7.77,8.33])rod(scene,[x,0,z],[x,.13,z],.028,chrome)

 for(let i=0;i<3;i++)box(8.196,1.514+.35*i,10,.5,.035,.78,white)
 for(let i=0;i<8;i++)ball(8.136,1.636,9.71+i*.085,.132,.132,.026,i%3?0xb13224:white)
 box(8.22,1.864,8.681,.527,.19,.59,white)
 mesh(scene,new T.LatheGeometry([[.001,.82],[.08,.82],[.243,.89],[.277,.949],[.295,.968],[.311,.958]].map(q=>new T.Vector2(...q)),44),new T.MeshStandardMaterial({color:0x82858b,side:T.DoubleSide,roughness:.24,metalness:.24}),8.062,0,10)
 rod(scene,[8.062,.82,10],[8.062,.827,10],.041,dark)
 rod(scene,[8.306,.94,10],[8.306,1.268,10],.023,steel);rod(scene,[8.306,1.268,10],[8.064,1.268,10],.023,steel)
 const water=rod(scene,[8.064,.964,10],[8.064,1.268,10],.011,0x9dcbee);water.visible=false
 const fridgeX=6.88
 solid(fridgeX,.948,7.408,.815,1.896,.72,enamel)
 const fridge=group(scene,fridgeX-.411,0,7.792)
 box(fridgeX,1.12,7.77,.733,1.423,.042,0x777e84)
 for(let i=0;i<4;i++){
 box(fridgeX,.53+i*.335,7.844,.759,.034,.157,white)
 for(let j=0;j<i;j++)rod(scene,[fridgeX-.27+j*.124,.54+i*.335,7.865],[fridgeX-.27+j*.124,.76+i*.335,7.865],.047,j?0x54684a:cream)}
 cube(fridge,.41,.956,.15,.818,1.897,.132,enamel);cube(fridge,.731,1.18,.24,.033,.52,.057,steel)
 const fridgeLight=light(fridgeX-.01,1.52,8.02,0xc0e2ff,0,1.9)
 let openedIce=false
 action(fridgeX+.05,.951,8,.559,()=>openedIce?'закрыть холодильник':'открыть холодильник',()=>{openedIce=!openedIce;sfx(openedIce?'открытие холодильника':'закрытие холодильника')})
 function kitchenTable(x,z,w,d,y){
 solid(x,y,z,w,.071,d,oak)
 for(let a of [-1,1])for(let b of [-1,1])box(x+a*(w/2-.048),y/2,z+b*(d/2-.048),.068,y,.068,oak)
 }
 kitchenTable(5.47,9.65,1.03,1.28,.78)
 for(let [x,z,a] of [[5.47,8.81,0],[6.26,9.68,-pi/2]]){
 kitchenTable(x,z,.49,.49,.466)}
 for(let i=0;i<6;i++){
 const wrap=group(scene,5.373,.85+i*.061,9.39);wrap.rotation.y=i*.22
 cushion(wrap,0,0,0,.208,.06,.15,0xe6a419)
 for(let a of [-1,1])cube(wrap,.107*a,0,0,.018,.009,.148,0xffcb32)
 cube(wrap,0,.031,0,.127,.002,.078,0x96462c)}
 for(let i=0;i<4;i++){
 const x=7.898+i%2*.34,z=8.59+Math.floor(i/2)*.34
 for(let r of [.054,.087,.113])mesh(scene,new T.TorusGeometry(r,.006,6,32),chrome,x,.982,z).rotation.x=pi/2
 box(7.592,.798,8.526+i*.154,.017,.048,.009,dark)}
 rod(scene,[7.542,.705,8.48],[7.542,.705,9.02],.021,chrome)
 for(let z of [8.48,9.02])rod(scene,[7.542,.705,z],[7.65,.705,z],.019,chrome)
 for(let x of [.034,.78])cube(fridge,x,.96,.072,.022,1.81,.024,0x565350)
 for(let y of [.068,1.85])cube(fridge,.41,y,.072,.751,.022,.024,0x565350)
 for(let i=0;i<3;i++)box(fridgeX,.693+i*.334,7.805,.706,.021,.12,chrome)
 for(let [x,z,a] of [[5.47,8.81,0],[6.26,9.68,-pi/2]]){
 const back=group(scene,x,0,z);back.rotation.y=a
 for(let sign of [-1,1]){
 cube(back,.198*sign,.695,-.21,.044,.691,.048,oak)
 cube(back,.19*sign,.235,0,.032,.031,.43,oak)}
 for(let y of [.643,.852,.994])cube(back,0,y,-.211,.382,.092,.032,oak)
 }
 ball(5.64,.868,9.84,.177,.079,.177,0x91bc26);ball(5.64,.916,9.84,.14,.026,.14,0xe3ce87)
 for(let j=0;j<2;j++){ball(5.21,.86+j*.069,9.929,.15,.047,.082,cream);box(5.82+j*.049,.828,9.52,.022,.009,.219,steel)}
 cushion(scene,5.27,.881,9.686,.267,.119,.201,0xc54c26)
 for(let i=0;i<47;i++)ball(5.1+Math.random()*.77,.823,9.11+Math.random(),.006,.004,.007,cream)
 // Soft contact shadows and broken sunlight from the casement.
 const shade=canvas2(128,128),fall=shade.createRadialGradient(64,64,2,64,64,64)
 fall.addColorStop(0,'#1d0e08bc');fall.addColorStop(1,'#180b0400');shade.fillStyle=fall;shade.fillRect(0,0,128,128)
 for(let [x,z,w,d] of blocks.concat([[3.2,1.7,.55,.55]]))sheet(scene,x,.006,z,2.9*w,2.8*d,shade.canvas).rotation.x=-pi/2
 const rays=[]
 for(let [x,z,w,d,y] of [[.79,3.126,.65,.78,.453],[.74,1.79,.79,.72,.452],[2.066,2.67,.88,2.24,.553],[5.4,9.61,.91,1.17,.819]])sheet(scene,x,y,z,w,d,shade.canvas).rotation.x=-pi/2
 for(let i=0;i<3;i++){const m=new T.MeshBasicMaterial({color:0xffcb76,transparent:true,opacity:.05,depthWrite:false})
 const plane=mesh(scene,new T.PlaneGeometry(.58,3.54),m,1.821+i*.679,.009,1.913);plane.rotation.order='YXZ';plane.rotation.set(-pi/2,.157,0);rays.push(m)}
 const dust=new T.BufferGeometry();dust.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:810},(_,i)=>Math.random()*(i%3?2.54:4.7)),3))
 scene.add(new T.Points(dust,new T.PointsMaterial({color:0xffedb5,size:.006,transparent:true,opacity:.51})))
 let fills=0,haze=0
 const roomFog=new T.FogExp2(0xc9c8d3,0)
 const clouds=[],mist=canvas2(128,128),smoke=mist.createRadialGradient(64,64,5,64,64,63)
 smoke.addColorStop(0,'#eeeeffab');smoke.addColorStop(1,'#fff0');mist.fillStyle=smoke;mist.fillRect(0,0,128,128)
 const smokeMap=new T.CanvasTexture(mist.canvas)
 function puff(){
 haze=Math.max(haze,Math.min(1,(fills+Math.min(1,used/limit))/6))

 if(used%3===2){
 const ring=mesh(scene,new T.TorusGeometry(.074,.016,8,36),new T.MeshBasicMaterial({transparent:true,opacity:.35,color:0xd9d3de,depthWrite:false}),.88,1.15,1.94)
 ring.rotation.y=pi/2;clouds.push({o:ring,i:0,t:0,ring:true})
 }
 for(let i=0;i<19;i++){const o=new T.Sprite(new T.SpriteMaterial({map:smokeMap,transparent:true,depthWrite:false}))
 scene.add(o);o.position.copy(man.head.localToWorld(new V(0,-.07,.114)));clouds.push({o,i,t:0})}}
 const sounds=new Set(),paused=[]
 function start(a){a.play().catch(()=>{});return a}
 function sound(src,vol=.58,loop=false){
 const a=new Audio(src);a.volume=vol;a.loop=loop;sounds.add(a);a.onended=()=>sounds.delete(a);return a}
 const subtitles=document.createElement('div')
 subtitles.style='position:fixed;bottom:12%;left:10%;width:80%;text-align:center;pointer-events:none;z-index:10;font:clamp(16px,1.4vw,25px) Arial;color:white;white-space:pre-line;text-shadow:0 1px 5px #000,1px 1px 4px #000'
 document.body.append(subtitles)
 let catCaption='',catLine,concert=null
 function caption(){
 subtitles.textContent=[voice?'Андрюха — '+midSpeech[+voice.srcKey]:'',catCaption].filter(Boolean).join('\n')
 }
 function sfx(name,vol,loop){
 const a=sound(midyFiles['звуки/'+name],vol,loop)
 if(['мяу','недовольная кошка','мурчание'].includes(name)){
 catLine=a;catCaption=name==='мурчание'?'[Кот мурлычет]':name==='мяу'?'Кот — Мяу!':'[Кот недовольно мяукает]';caption()
 a.onended=a.onerror=()=>{sounds.delete(a);if(a===catLine){catCaption='';caption()}}}
 return start(a)}
 function playConcert(){
 music.muted=true;concert=sfx('концерт',.36)
 concert.onended=concert.onerror=()=>{sounds.delete(concert);concert=null;music.muted=false}
 }

 const list=Object.keys(midyFiles).filter(k=>k.startsWith('музыка/')),music=sound(midyFiles[list[0]],0)
 let filter,pan,trackId=0,volume=.39,started=false,voice=null,queue=[],onDone=null,coldHum,street,stopped=false
 function select(i){trackId=i%list.length;music.src=midyFiles[list[trackId]];start(music)}
 music.onended=()=>select(trackId+1)
 function sayLines(nums,done,force=false){
 if(voice&&!force)return false
 voice?.pause();queue=[...nums];onDone=done;next();return true}
 function next(){
 if(!queue.length){voice=null;caption();const fn=onDone;onDone=null;fn?.();return}
 const key=String(queue.shift()).padStart(2,'0'),a=voice=sound(midyFiles['андрюха/'+key],.95);a.srcKey=key;caption()
 a.onended=a.onerror=()=>{sounds.delete(a);if(voice===a)next()};start(a)}
 function pause(){for(let a of sounds)if(!a.paused){a.pause();paused.push(a)}}
 function resume(){
 if(!started){started=true
 // Browsers prohibit feeding file:// media into Web Audio. Embedded and HTTP builds can use full filtering.
 if(ctx.createMediaElementSource&&(location.protocol!=='file:'||music.src.startsWith('data:'))){
 filter=ctx.createBiquadFilter();filter.type='lowpass';pan=ctx.createStereoPanner()
 ctx.createMediaElementSource(music).connect(filter).connect(pan).connect(ctx.destination)}
 start(music);coldHum=sfx('холодильник',.01,true);street=sfx('летний двор',.17,true)}
 while(paused.length)start(paused.pop())}
 let bellAt=0,walk=0,lastX=eye[0],lastZ=eye[2],t=0,hello=false,greet=false,idle=24,near=0,pets=0,pulls=0,climb=0,tries=0,wait=0,doorbell=false,peep=0,blink=0,stream,end=0,finishTime=0,arm=0,puffTime=-30,delay=9,asked=false,bottles=5,used=0,limit=6,held=false,glass=false,finalShot=false,grab=null,click=false,focusUse,finished=false
 let landing,returnFromDoor=false,doorMusic=false
 const viewed=new Set(),ui=document.createElement('div')
 ui.style='position:fixed;inset:0;pointer-events:none;display:none;background:#050504db;place-content:center;text-align:center'
 document.body.insertBefore(ui,$('fade'))
 function show(html){ui.innerHTML=html;ui.style.display='grid';keys.clear()}
 function hide(){ui.style.display='none';ui.innerHTML=''}
 function locked(){return !!(midPC||peep||end||glass||climb)}
 let lastFind=0,progress=0,hintEnd=0,hintIndex=0,hint=''
 function hints(){
 const now=midBook.bits+(midBook.ticket?8:0)
 if(now!==progress){lastFind=t;progress=now;hintEnd=0}
 if(now===15||locked()||sitting)return
 if(t-lastFind>=60){
 const tips=['На полу между шкафом и диваном осталась фотография.','Посмотри под магнитом на холодильнике.','Загляни на подоконник между колонками.','Проверь стол у клавиатуры — там билет на концерт.']
 const missing=tips.filter((_,i)=>!(now&(1<<i)))
 hint=missing[hintIndex++%missing.length];lastFind=t;hintEnd=t+5
 }
 if(t<hintEnd)$('help').textContent=hint
 }
 const ready=()=>midBook.bits===7&&midBook.ticket
 const foundPhotos=[]
 for(let [i,x,y,z,a] of [[0,.965,.024,3.853,-1.571],[1,fridgeX-.089,1.399,8.019,0],[2,2.23,.926,.206,-1.571]]){
 const o=sheet(scene,x,y,z,.205,i===2?.121:.257,midPics[i]);o.rotation.x=a;foundPhotos.push(o)
 if(i===1){fridge.attach(o);egg(fridge,.328,1.514,.236,.028,.028,.012,0xc43e31)}
 action(x,y,z,.207,'поднять фото '+(i+1),()=>{page=3;showPic(i)},()=>!(midBook.bits&1<<i)&&(!openedIce||i!==1),2.33)}
 const ticket=sheet(scene,3.938,.811,1.712,.171,.096,midPics[3]);ticket.rotation.order='YXZ';ticket.rotation.set(-pi/2,.31,0)
 action(3.938,.82,1.712,.12,'взять билет FACE',()=>{
 glass=true;ticket.visible=false;show('<img src="'+midPics[3]+'" style="width:min(74vw,730px)"><p class="handwriting">Навечно Молодой. Forever young (c) Face.</p>E — в журнал')
 sayLines([45,46],playConcert,true)},()=>ticket.visible)
 const juice=[]
 for(let i=0;i<5;i++){
 const x=3.925+i%2*.111,z=2.04+i*.093,g=group(scene,x,.811,z);juice.push(g)
 rod(g,[0,0,0],[0,.089,0],.028,0x6a3013);rod(g,[0,.089,0],[0,.114,0],.024,dark);egg(g,0,.123,0,.012,.026,.012,dark)
 let m=midMat('labels',.083,.24);m.map.offset.set(.075+i*.147,.56)
 mesh(g,new T.CylinderGeometry(.029,.029,.065,24,1,true),m,0,.044,0)}
 ball(4.24,.837,2.31,.074,.044,.093,white);box(4.22,.816,2.06,.144,.012,.077,dark)
 action(3.97,.884,2.23,.271,'взять флакон',()=>{held=true;juice[--bottles].visible=false;note('Флакон · отнеси Андрюхе')},()=>!held&&bottles>0)
 action(3.97,.884,2.23,.31,'поставить флакон обратно',()=>{
 juice[bottles++].visible=true;held=false;note('Флакон на столе')},()=>held)
 const handBottle=juice[0].clone()
 scene.add(handBottle);handBottle.visible=false
 const spent=()=>!bottles&&!held&&asked
 action(.85,1.066,1.79,.356,()=>held&&asked?'передать флакон':'поговорить с Андрюхой',()=>{
 if(held&&asked){fills++;held=false;asked=false;delay=t+5;used=0;limit=5+Math.floor(Math.random()*3);return}
 const i=[0,1,2].find(i=>!(midBook.bits&1<<i))
 if(greet)sayLines([i===undefined?8:42+i])
 },()=>true,2.32)
 let sitting=false
 action(.922,.49,2.416,.388,()=>ready()?'присесть рядом · закончить вечер':'сесть на диван',()=>{
 keys.clear()
 if(!ready()){sitting=true;yaw=pi/2;pitch=-.11;return}
 end=1;sayLines([47,48,49,50,51],()=>{finishTime=t;end=2},true)
 },()=>!sitting,2.8)
 action(.871,.729,3.126,.206,'погладить',()=>{if(catLine){catLine.pause();sounds.delete(catLine)}
 if(++pets!==4)return sfx(pets%2?'мурчание':'мяу',.29)
 const line=catLine=sound('data:audio/wav;base64,@@midCat.wav@@',.98)
 catCaption='Кот — Да хорош уже, заебал!';caption()
 line.onended=line.onerror=()=>{sounds.delete(line);if(catLine===line){catCaption='';caption()}}
 start(line)})
 action(4.42,1.54,3.47,.542,'подтянуться',()=>{climb=.01;keys.clear()})
 action(5.54,1.26,4.17,.55,'открыть дверь',()=>{sfx('ручка двери');if(++tries===3){sfx('стук');sayLines([41])}else sayLines([5])})
 action(6.45,1.59,6.26,.205,'посмотреть в глазок',()=>{landing??=midLanding();keys.clear();peep=.01;returnFromDoor=false;doorMusic=!music.paused})
 action(6.45,1,6.26,.39,'выйти',()=>sayLines([6]))
 action(7.82,1.13,8.16,.28,'включить микроволновку',()=>{wasOpen=doors[1].open;doors[1].open=false
 if(wasOpen)sfx('закрытие двери')
 wait=t+10;hum=sfx('микроволновка');sayLines([37])},()=>!wait&&eye[2]>7.18)
 let tap=0
 action(8.05,1.17,10,.34,()=>water.visible?'закрыть кран':'открыть кран',()=>{if(water.visible)stream.pause();else{stream=sfx('вода',.38,true);tap=t+12}water.visible=!water.visible})
 action(4.22,1.26,1.31,.5,'сесть за компьютер',()=>midDesktop({watch,music,list,select,sayLines,sfx,viewed,sounds,get volume(){return volume},set volume(v){volume=v},ready}),()=>true,2.24)
 const thrown=[]
 let crush=null,inHand=null,drink=0,miss=0,hits=0
 const beerLabels=[0,1,2,3].map(i=>{const m=midMat('label'+i+'Mid');m.roughness=.46;return m})
 function bottle(i){
 const g=group(scene,1.823+i%3*.233,.554,1.84+Math.floor(i/3)*.286)
 const h=.29+.06*sin(i*8),amber=i%5?0x492011:0x273321
 const r=.052+.008*(i%3),neck=i%2?.78:.87
 const profile=[[.001,.023],[.032,.023],[r-.009,.003],[r,.009],[r,.023],[r*.97,.033],[r,.045],[r,h*(neck-.15)],[r*.92,h*(neck-.09)],[.026,h*neck],[.019,h*(neck+.045)],[.019,h-.019],[.024,h-.015],[.024,h]]
 mesh(g,new T.LatheGeometry(profile.map(q=>new T.Vector2(...q)),24),new T.MeshStandardMaterial({color:amber,roughness:i%3?.18:.34,metalness:.13}),0,0,0)
 rod(g,[0,h,0],[0,h+.023,0],.025,i%2?brass:0x973329)
 const label=beerLabels[i%4]
 mesh(g,new T.CylinderGeometry(r+.001,r+.001,.108,32,1,true),label,0,.095,0).rotation.y=i*1.21
 for(let y of [.019,h-.014])mesh(g,new T.TorusGeometry(y<.03?r:.023,.0025,6,24),chrome,0,y,0).rotation.x=pi/2
 const b={g,length:h+.026,v:new V(),flying:false,used:false}
 if(i!==17)action(...g.position.clone().add(new V(0,.15,0)).toArray(),.123,'выпить',()=>{inHand=b;drink=t;sfx('глоток')},()=>!b.used&&!inHand)
 return b}
 const beer=Array.from({length:18},(_,i)=>bottle(i))
 function toss(dir){
 let b=inHand;inHand=null;b.used=true;b.hall=eye[0]>4.8;b.flying=true;b.g.scale.set(.74,.37,.79);b.v.copy(dir).multiplyScalar(5.4);b.v.y+=1.67
 if(!thrown.includes(b))thrown.push(b)
 }
 const dir=new V(),origin=new V()
 function pick(){
 focusUse=null;let score=Infinity
 function check(obj){
 const v=obj.p.clone().sub(origin),dist=v.length(),a=dir.dot(v),off=Math.sqrt(Math.max(0,dist*dist-a*a))
 if(a<0||dist>obj.range||off>obj.r)return
 if((eye[0]<4.8)!==(obj.p.x<4.8)&&(!doors[0].open||Math.abs(obj.p.z-4.74)>.58)&&obj.p.x!==4.8)return
 if((eye[2]<7)!==(obj.p.z<7)&&obj.p.z!==7)return
 const rank=off/obj.r+dist*.09+obj.r*.27-(obj.p.z===2.416&&off<.29?.24:0)
 if(rank<score){score=rank;focusUse=obj}}
 for(let u of uses)if(u.ok()&&!(wait&&u.p.z===7))check(u)
 for(let b of thrown)if(!b.flying&&b!==inHand)check({p:b.g.position,r:.129,range:2,label:'подобрать бутылку',fn(){inHand=b;drink=t-2}})
 $('prompt').textContent=locked()?'':inHand?(t-drink>1&&!crush?(inHand.used?'E — бросить':'E — смять и бросить'):''):focusUse?'E — '+(typeof focusUse.label==='function'?focusUse.label():focusUse.label):''
 }
 function use(){
 if(sitting){sitting=false;eye.splice(0,3,1.436,1.58,2.418);return}
 if(glass){midBook.ticket=true;glass=false;hide();rustle();return}
 if(locked())return
 if(inHand){
 if(t-drink>1&&!crush){
 if(inHand.used)toss(dir)
 else crush={audio:sfx('сминание бутылки'),begin:t}}
 return}
 focusUse?.fn()}
 function physics(dt){
 if(inHand){
 // Anchor the neck in view space and aim the bottle axis at the camera.
 const right=new V(cos(yaw),0,sin(yaw)),up=right.clone().cross(dir)
 const sip=Math.min(1,Math.max(0,(t-drink)*5),Math.max(0,(1-t+drink)*4))
 const neck=origin.clone().addScaledVector(dir,.254-.148*sip).addScaledVector(right,.15-.119*sip).addScaledVector(up,-.091+.043*sip)
 const axis=origin.clone().sub(neck).normalize()
 if(crush){
 const compression=Math.min(1,(t-crush.begin)/.41)
 inHand.g.scale.set(1-.26*compression,1-.63*compression,1-.21*compression)
 }
 inHand.g.position.copy(neck).addScaledVector(axis,-inHand.length*inHand.g.scale.y)
 inHand.g.quaternion.setFromUnitVectors(new V(0,1,0),axis)
 if(crush&&t-crush.begin>=.47){
 crush.audio.pause();sounds.delete(crush.audio);crush=null;toss(dir)
 }
 }
 for(const b of thrown){
 if(!b.flying)continue
 const p=b.g.position,v=b.v
 b.g.rotation.x+=dt*8;v.y-=9.81*dt;p.addScaledVector(v,dt)
 if(p.x<1.17&&p.y<1.5&&p.y>.51&&Math.abs(p.z-1.79)<.33){v.x=2;sayLines([hits++?25:24])}
 if(p.x<1.22&&Math.abs(p.z-3.126)<.35&&p.y<1)sfxOnce(b)
 if(p.x>4.18&&p.y>1&&p.y<1.52&&Math.abs(p.z-1.32)<.45){v.x=-2;sayLines([26])}
 if(p.x>4.4&&p.z>=3&&p.z<=4){sfx('удар по металлу');v.x=-2;p.x=4.37}
 if(p.x>4.69&&p.z>4.2&&p.z<5.24&&doors[0].open){if(v.x>0&&!b.hall){b.hall=true;sayLines([27])}}
 else if(p.x>4.69&&!b.hall){p.x=4.68;v.x*=-.5}
 if(p.x<.11||p.x>6.49){p.x=Math.max(.11,Math.min(6.49,p.x));v.x*=-.56}
 if(p.y>2.59){p.y=2.59;v.y=-Math.abs(v.y)*.45}
 const lo=b.hall?4.18:.12,hi=b.hall?6.86:5.66
 if(p.z<lo||p.z>hi){v.z*=-.54;p.z=Math.max(lo,Math.min(hi,p.z))}
 let floor=.072
 if(Math.abs(p.x-2.066)<.4&&Math.abs(p.z-2.67)<1.12)floor=.62
 if(p.x<1.22&&p.z>1&&p.z<3.6)floor=.55
 if(p.x>3.84&&p.z<2.8)floor=.86
 if(Math.hypot(p.x-3.96,p.z-3.066)<.138&&p.y<.34&&v.y<0){
 b.flying=false;p.set(3.96,.222,3.066);sfx('падение бутылки',.31);sayLines([28]);continue}
 if(p.y<floor&&v.y<0){p.y=floor;sfx('падение бутылки',.26);v.multiplyScalar(.47);v.y*=-.62
 if(v.y<.85){b.flying=false;if(Math.hypot(p.x-3.96,p.z-3.066)<.19)sayLines([28]);else if(++miss%4===0)sayLines([29])}}
 }}
 function sfxOnce(b){if(!b.cat){b.cat=true;sfx('недовольная кошка');tail.rotation.y=1}}
 function tick(dt){
 if(midPC)return
 resetLight()
 t+=dt;walk+=Math.hypot(eye[0]-lastX,eye[2]-lastZ);lastX=eye[0];lastZ=eye[2]
 if(walk>.69&&!locked()){walk=0;fx(148,.104,.081);fx(530,.073,.018,.042)}
 origin.fromArray(eye);dir.set(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch))
 const room=eye[0]<4.8,kitchen=eye[2]>7
 hints()
 if(spent())haze=1
 roomFog.density=.485*haze
 scene.fog=room?roomFog:null
 const dusk=([1,2,4].filter(i=>midBook.bits&i).length+(midBook.ticket?1:0))/4
 roomPower+=(4.1-3.68*dusk-roomPower)*dt*.47
 sun.intensity=lightsOn[0]?roomPower:0
 hallLamp.intensity=lightsOn[1]?1.55:0
 kitchenLamp.intensity=lightsOn[2]?3.55:0
 const f=(4.1-roomPower)/3.68
 hemi.intensity=.85-.42*f;hemi.color.set(0xd3dcf4).lerp(new T.Color(0x86a2da),f)
 court(seesKitchen(),t,f)
 for(let m of rays)m.opacity=.046*(1-f)
 dust.attributes.position.needsUpdate=false;dust.translate(0,dt*.008*cos(t),0)
 for(let d of doors)d.leaf.rotation.y+=(d.sign*(d.open?1.52:0)-d.leaf.rotation.y)*Math.min(1,dt*(wait&&d===doors[1]?26:7))
 fridge.rotation.y+=((openedIce?-1.42:0)-fridge.rotation.y)*dt*7;fridgeLight.intensity=openedIce?.86:0
 foundPhotos.forEach((o,i)=>o.visible=!(midBook.bits&1<<i))
 if(coldHum)coldHum.volume=kitchen?.046:.004
 if(filter){
 const dx=2.4-eye[0],dz=.22-eye[2]
 pan.pan.setTargetAtTime((dx*cos(yaw)+dz*sin(yaw))/Math.max(.5,Math.hypot(dx,dz)),ctx.currentTime,.11)
 filter.frequency.setTargetAtTime(room?19000:doors[0].open&&doors[1].open?2200:660,ctx.currentTime,.17)}
 const quiet=peep||glass||end||doorbell&&!blink&&t-bellAt<6
 music.volume=Math.min(1,volume*(quiet?.066:voice?.416:1)*(room?1:kitchen?.15:.37)*(doors[0].open||room?1:.4)*(doors[1].open||!kitchen?1:.5))
 if(voice)voice.volume=room?.96:.63
 if(!hello&&t>1&&!end){hello=true;sayLines([1])}
 if(!greet&&room&&hello&&!voice&&!end){greet=true;sayLines([2,3],()=>{puffTime=t;delay=t+8;arm=1})}
 if(arm&&!end&&t-puffTime>3){arm=0;sayLines([4])}
 if(t>delay&&!asked&&!voice&&greet&&!end){puffTime=t;delay=t+5+Math.random()*5;used++}
 let u=t-puffTime
 if(!finalShot&&u>=.75&&u-dt<.75)sfx('затяжка вейпа',.33)
 if(!finalShot&&u>=2.38&&u-dt<2.38){sfx('выдох вейпа',.24);puff()}
 if(u>3.4&&used>=limit&&!asked&&!end&&!voice){asked=true;sayLines(bottles||held?[21-bottles-Number(held)]:[21,22],()=>{if(!bottles&&!held)idle=t+60})}
 if(t>idle&&!voice&&greet&&!end&&!peep){idle=spent()?Infinity:t+24+Math.random()*13;sayLines([spent()?23:7+Math.floor(Math.random()*7)])}
 if(wait)heat()
 if(tap&&water.visible&&t>tap&&!voice){sayLines([38]);tap=0}
 if(midBook.bits&&!doorbell&&!blink&&!peep&&!end&&!voice){bellAt=t;doorbell=true;sfx('стук');sayLines([39])}
 if(peep){
 peep+=dt
 if(doorbell&&!blink&&peep>2.42&&!click){click=true;sfx('удар по двери');music.pause()}
 if(doorbell&&!blink&&peep>2.69){
 returnFromDoor=true
 const ease=Math.min(1,(peep-2.69)/.43)
 eye[0]=6.348-.875*(1-(1-ease)**3);eye[2]=6.26;pitch=-.145*sin(pi*ease);yaw=pi/2}
 if(peep>(!doorbell||blink?2:3.37)){
 peep=0
 if(doorbell&&!blink){blink=1;sayLines([40],()=>{if(doorMusic)start(music)},true)}}}
 if(!stopped&&t>32&&!end){fx(1760,.043,.15);fx(830,.023,.09,.022);stopped=true}
 if(climb){climb+=dt;eye[1]+=.44*sin(Math.min(1,climb/1.49)*pi);if(climb>1.5){climb=0;sayLines([pulls++?31:30])}}
 const stare=t%35>30
 face.rotation.y=stare?-.83:Math.max(-.88,Math.min(.88,Math.atan2(3.126-eye[2],eye[0]-.81)))
 face.rotation.x=stare?.26:.03*sin(t)
 for(let lid of catEyes)lid.visible=t%4.79<.15
 face.rotation.z=.13*cos(t);tail.rotation.y=.4*sin(t*2);cat.scale.y=1+.031*sin(t*3)
 const lift=Math.max(0,Math.min(1,u*1.65,(3-u)*1.5))
 const speech=voice&&midEnvelope[voice.srcKey]
 man.pose(t,speech?speech[Math.floor(voice.currentTime*25)]/255||0:0,lift,spent())
 if(spent()&&!man.mod.visible){scene.add(man.mod);man.mod.position.set(1.863,.63,1.634);man.mod.visible=true}

 for(let j=clouds.length-1;j>=0;j--){let a=clouds[j];a.t+=dt;a.o.position.x+=dt*(.24+.12*sin(a.i));a.o.position.y+=dt*(.19+.08*cos(a.i));a.o.position.z+=dt*.15*sin(7*a.i);a.o.scale.setScalar(a.ring?.55+a.t*.59:.043+a.t*.43);a.o.material.opacity=.53*Math.max(0,1-a.t/3.2);if(a.t>3.2){scene.remove(a.o);if(a.ring)a.o.geometry.dispose();a.o.material.dispose();clouds.splice(j,1)}}
 reflection.visible=t>puffTime+2.55&&t<puffTime+3.46
 handBottle.visible=held&&!end&&!glass&&!peep
 if(held)handBottle.position.copy(origin).addScaledVector(dir,.4).add(new V(.18*cos(yaw),-.21,.18*sin(yaw)))
 physics(dt);pick()
 if(sitting){eye.splice(0,3,.798,1.207,2.416);$('prompt').textContent='E — встать'}
 if(!end&&focusUse?.p.x===.85&&!voice){near+=dt;if(near>7){sayLines([eye[0]<1.46?15:14]);near=-12}}else near=0
 if(end){
 const ease=1-Math.exp(-dt*4.8)
 eye[0]+=(.79-eye[0])*ease;eye[1]=1.22;eye[2]+=(2.416-eye[2])*ease
 yaw+=Math.atan2(sin(-.29-yaw),cos(-.29-yaw))*ease;pitch+=(-.074-pitch)*ease
 if(end===2){end=3;finalShot=spent()
 if(finalShot){sfx('глоток');sayLines([52,53],()=>{finished=true},true)}
 else{puffTime=t;finished=true}}
 if(end===3){const q=t-finishTime
 if(finalShot){const b=beer[17].g
 const tip=new V(.86,1.15,2.218),axis=new V(.79,1.22,2.416).sub(tip).normalize()
 b.position.lerp(tip.addScaledVector(axis,-beer[17].length),dt*4)
 b.quaternion.slerp(new T.Quaternion().setFromUnitVectors(new V(0,1,0),axis),dt*5)
 c.style.transform='scale(1.48) rotate('+Math.min(23,q*5)+'deg)';c.style.filter='blur('+q+'px)'}
 $('fade').style.background=finalShot?'black':'#e2dfda';$('fade').style.opacity=q>2.7?1:0
 if(finished&&q>4.35){pause();ui.remove();subtitles.remove();landing?.dispose();exploration=null;rounds=2;photos=7;item=true;yardBook.bits=7;yardBook.bottle=true;backHome();$('fade').style.background='black'}}}
 }
 return {scene,reflect,drawPickup(r,aspect){if(peep&&!returnFromDoor)landing.draw(r,aspect,peep,!doorbell||blink)},free:(x,z)=>!sitting&&free(x,z)&&(doors[0].open||Math.abs(x-4.8)>.152)&&(doors[1].open||Math.abs(z-7)>.152),tick,use,locked,pause,resume}
}
