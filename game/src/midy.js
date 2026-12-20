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
 const head=portrait3(root,false,4);head.position.set(0,.747,.057);head.scale.setScalar(1.09)
 const navy=suiting(0x171820,poplin,rib,.38),skin=0xc79076,metal=0x59433b
 rod(root,[0,.52,0],[0,.7,.045],.083,skin,.068)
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
  const rim=mesh(head,new T.TorusGeometry(.032,.0015,6,36),metal,s*.036,.001,.097);rim.scale.y=.9;rim.rotation.y=s*.24
  rod(head,[s*.066,.005,.09],[s*.081,.007,-.009],.0015,metal)
  const knee=[s*.17,.063,.425]
  limb(root,[s*.106,.075,0],knee,.111,.087,navy);egg(root,...knee,.09,.087,.09,navy)
  limb(root,knee,[s*.204,-.339,.48],.086,.066,navy)
  egg(root,s*.204,-.363,.478,.059,.069,.066,0xeae6df)
  egg(root,s*.212,-.394,.545,.063,.047,.142,0xf5f2ea).rotation.y=s*.12
 }
 rod(head,[-.008,.003,.1],[.008,.003,.1],.0017,metal)
 const arms=[-1,1].map(s=>{
 const arm=group(root,s*.214,.508,0)
 const sleeve=shirt.clone();sleeve.map=cotton.clone();sleeve.map.repeat.x=1.6;sleeve.map.needsUpdate=true
 tailor(arm,[[-.16,.089,.092,.03,s*.026],[-.148,.09,.093,.027,s*.026],[-.065,.085,.097,.012,s*.017],[0,.082,.084],[.034,.065,.067],[.052,.014,.025]],sleeve)
 const elbow=[s*.058,-.268,.065]
 limb(arm,[s*.024,-.12,.025],elbow,.067,.055,skin);egg(arm,...elbow,.055,.056,.055,skin)
 const fore=group(arm,...elbow)
 limb(fore,[0,0,0],[-s*.16,0,.225],.054,.036,skin)
 const palm=group(fore,-s*.16,0,.225)
 egg(palm,-s*.016,0,.035,.041,.046,.054,skin)
 for(let j=0;j<4;j++){
 const h=.026-j*.018
 rod(palm,[-s*.015,h,.061],[-s*.052,h,.09],.011,skin,.009)
 rod(palm,[-s*.052,h,.09],[-s*.077,h,.073],.009,skin,.007)}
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
 head.userData.speak(talk);head.rotation.x=.06+.045*sin(t*1.6)+.28*puff+(texting?.39:0)
 head.rotation.y=Math.max(-.71,Math.min(.71,Math.atan2(z-eye[2],eye[0]-x)))*(texting?0:.85)+.05*sin(t)
 phone.visible=texting;if(mod.parent===palm)mod.visible=!texting
 const adjust=Math.max(0,1-Math.abs(t%21-12)/1.16)*(texting||puff?0:1)
 arms[0].arm.rotation.x=-adjust*.63
 arms[0].fore.rotation.x=.36-adjust*2.39
 arms[1].arm.rotation.x=-puff*.51
 arms[1].arm.rotation.z=-.17*puff
 arms[1].fore.rotation.x=texting?-.65:.22-2.03*puff
 palm.rotation.x=-arms[1].fore.rotation.x+.24*puff
 }}
}
function midRestore(){
 midBook.bits=7;midBook.ticket=true;reply=-1
 const seat=group(home,-2.36,0,1.28);seat.rotation.y=Math.PI/2
 const m=midMat('seat'),rose=suiting(0xbc775c,poplin,rib,.6)
 cushion(seat,0,.21,0,.91,.35,.85,rose);cushion(seat,0,.395,.04,.73,.11,.73,m)
 cushion(seat,0,.65,-.32,.88,.86,.27,rose).rotation.x=-.14
 cushion(seat,0,.74,-.191,.62,.65,.16,m)
 for(const s of [-1,1]){
 cushion(seat,s*.412,.37,0,.174,.47,.86,rose);cushion(seat,s*.412,.594,.04,.19,.15,.86,rose)}
 sheet(home,-2.972,1.53,1.25,1.02,.50,midyFiles.posters).rotation.y=Math.PI/2
 const frame=group(home,-2.954,1.91,.54);frame.rotation.y=Math.PI/2;frame.rotateZ(-.13)
 cube(frame,0,0,0,.318,.402,.043,0x37291b);sheet(frame,0,0,.024,.267,.35,midyFiles.stalin)
 midSeat=andrew(home,-2.34,.448,1.28);midSeat.mod.visible=false
 targets.push([-2.2,1.01,1.28,.45]);yaw=-1.49;pitch=-.19
}
function buildMidy(){
 // Direct level selection represents all earlier finds.
 found=3;photos=7;item=true;yardBook.bits=7;yardBook.bottle=true

 eye.splice(0,3,6.1,1.58,5.88);yaw=-.91;pitch=-.12
 const scene=new T.Scene(),V=T.Vector3,pi=Math.PI,box=(...a)=>cube(scene,...a),ball=(...a)=>egg(scene,...a)
 const oak=midMat('oak'),dark=0x262329,white=0xe6e1d6,cream=0xd2a77e,brass=0xb69256
 const blocks=[],uses=[],wallMeshes=[]
 function solid(x,y,z,w,h,d,m){blocks.push([x,z,w/2+.18,d/2+.18]);return box(x,y,z,w,h,d,m)}
 function action(x,y,z,r,label,fn,ok=()=>true,range=1.88){uses.push({p:new V(x,y,z),r,label,fn,ok,range})}
 function free(x,z){return !locked()&&((x>.18&&x<4.64&&z>.18&&z<5.62)||(x>4.5&&x<5.2&&z>4.33&&z<5.17)||(x>4.98&&x<6.47&&z>4.18&&z<6.84)||(x>5.04&&x<5.86&&z>6.7&&z<7.4)||(x>4.98&&x<8.32&&z>7.16&&z<10.42))&&!blocks.some(([a,b,w,d])=>Math.abs(a-x)<w&&Math.abs(b-z)<d)}
 const hemi=new T.HemisphereLight(0xfff1de,0xd3a281,1.25);scene.add(hemi)
 function light(x,y,z,color,power,range){let l=new T.PointLight(color,power,range);l.position.set(x,y,z);scene.add(l);return l}
 const sun=light(2.2,2,.56,0xffbb78,6,7),monitor=light(3.64,1.22,1.25,0x90b9ff,.51,2)
 light(5.61,2.38,5.63,0xffbe7b,2.1,3.3);light(6.6,2.38,8.7,0xe7f4ff,5,5)
 const wall=midMat('paper',4,3),hall=midMat('paper',3,2,0xeebe89)
 function room(x,z,w,d,m){
 box(x,-.045,z,w,.09,d,midMat('floor',3,14));box(x,2.75,z,w,.08,d,white)
 for(let s of [-1,1])for(let y of [.054,2.64]){
 box(x,y,z+s*d/2,w,.108,.068,y>1?white:oak);box(x+s*w/2,y,z,.068,.108,d,y>1?white:oak)}
 }
 room(2.4,2.9,4.8,5.8);room(5.725,5.5,1.85,3);room(6.65,8.8,3.7,3.6)
 function partition(x,z,w,d,m=wall,y=1.35,h=2.7){wallMeshes.push(box(x,y,z,w,h,d,m))}
 partition(0,2.9,.09,5.8);partition(2.4,5.8,4.8,.09)
 partition(4.8,2.08,.09,4.16);partition(4.8,7.96,.09,5.28);partition(4.8,4.74,.09,1.16,wall,2.44,.52)
 partition(5.725,4,1.85,.09,hall);partition(6.65,5.5,.09,3,hall)
 partition(7.25,7,2.5,.09,hall);partition(5.45,7,1.1,.09,hall,2.44,.52);partition(8.5,8.8,.09,3.6,0xcac89d)
 const outside=[]
 function windowView(x,z,w,s){
 const win=group(scene,x,0,z);if(s<0)win.rotation.y=pi
 const sky=canvas2(768,640),grad=sky.createLinearGradient(0,0,0,530)
 grad.addColorStop(0,'#849ec6');grad.addColorStop(.64,'#ffb77a');grad.addColorStop(1,'#ffee9b');sky.fillStyle=grad;sky.fillRect(0,0,768,640)
 sky.fillStyle='#fff9ce';sky.beginPath();sky.arc(520,312,43,0,7);sky.fill()
 for(let j=0;j<6;j++){let y=310+85*sin(j*8);sky.fillStyle=j%2?'#7c7275':'#9f8071';sky.fillRect(j*150,y,152,390)
 for(let i=0;i<40;i++){sky.fillStyle=i%7?'#554f59':'#ffe19f';sky.fillRect(j*150+i%5*30+6,y+12+Math.floor(i/5)*42,15,23)}}
 for(let i=0;i<360;i++){sky.fillStyle=i%3?'#3f5041':'#596039';sky.beginPath();sky.arc(Math.random()*768,480+Math.random()*180,Math.random()*34,0,7);sky.fill()}
 outside.push(sheet(win,0,1.63,-.076,2.21,1.6,sky.canvas))
 for(const [y,h] of [[.455,.91],[2.52,.38]])cube(win,0,y,0,w,h,.14,wall)
 for(let side of [-1,1])cube(win,side*(w+2.1)/4,1.62,0,(w-2.1)/2,1.42,.14,wall)
 for(let a of [-1.04,-.35,.35,1.04])cube(win,a,1.61,.02,.062,1.46,.14,white)
 for(let h of [.91,2.34])cube(win,0,h,.02,2.16,.065,.14,white)
 cube(win,0,.888,.14,2.28,.06,.37,white)
 const sash=group(win,-.33,1.62,.085);sash.rotation.y=-.31
 for(let a of [0,.64])cube(sash,a,0,0,.04,1.36,.05,white)
 for(let a of [-.667,.667])cube(sash,.32,a,0,.67,.04,.05,white)
 for(let i=-9;i<=9;i++)cube(win,i*.09,.47,.116,.078,.56,.14,white)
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
 for(let j=0;j<4;j++)cube(leaf,.52,.43+j*.439,side*.035,.8,.39,.025,id===3?m:0xb28b61)
 rod(leaf,[.9,1,side*.09],[.763,1,side*.09],.019,brass)}
 if(id<2){
 const state={leaf,open:true,sign:1};doors.push(state);leaf.rotation.y=state.sign*1.52
 action(x,1.16,z,.53,()=>state.open?'закрыть дверь':'открыть дверь',()=>{if(Math.hypot(eye[0]-x,eye[2]-z)<.26)return;state.open=!state.open;sfx(state.open?'дверь':'закрытие двери')})
 }}
 door(4.8,4.74,pi/2,0);door(5.45,7,pi,1);door(5.53,4.1,0,2);door(6.55,6.26,-pi/2,3)
 ball(6.46,1.59,6.26,.034,.034,.034,dark)
 solid(6.39,1.03,4.87,.42,2.06,1.34,oak)
 box(6.158,1.38,4.91,.04,1.22,.91,0x614431)
 for(let i=0;i<4;i++){ball(6.1,1.74,4.58+i*.2,.041,.041,.041,brass);ball(6,.068,4.6+i*.16,.164,.062,.072,i<2?dark:0x7d2f21)}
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
 const rt=new T.WebGLRenderTarget(240,576),mirrorCam=new T.PerspectiveCamera()
 mirror.material.map=rt.texture;mirror.material.color.set(0xb9b7ac)
 let prevMirror=-1
 function reflect(r){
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

 for(let j=0;j<3;j++)box(1.28,.19+.26*j,5.164,.81,.24,.062,oak)
 blocks.push([.63,2.35,.74,1.43])
 const sofa=group(scene,.66,0,2.35);sofa.rotation.y=pi/2
 cushion(sofa,0,.24,0,2.47,.365,1.06,cream);cushion(sofa,0,.402,.07,2.2,.156,.95,rug)
 cushion(sofa,0,.748,-.36,2.23,.87,.23,rug).rotation.x=-.19
 for(let s of [-1,1])cushion(sofa,s*1.15,.523,0,.19,.361,1.12,cream).rotation.x=.23
 const man=andrew(scene,.66,.476,1.94)
 const cat=group(scene,.814,.514,2.95),fur=midMat('seat',3,1,0xb8babe)
 egg(cat,0,.115,0,.172,.142,.252,fur)
 const face=group(cat,.094,.283,.073)
 egg(face,0,0,0,.12,.111,.117,fur)
 for(let s of [-1,1]){
 mesh(face,new T.ConeGeometry(.056,.116,4),fur,0,.099,s*.074).rotation.x=s*.31
 egg(face,.104,.017,.048*s,.012,.02,.019,0xabb352);egg(face,.114,.016,.048*s,.006,.014,.005,dark)
 egg(cat,.163,.032,.066*s,.093,.037,.046,fur)
 for(let j=0;j<3;j++)rod(face,[.115,-.04,.04*s],[.141,-.06+j*.02,.202*s],.001,white)}
 egg(face,.117,-.019,0,.017,.011,.018,0xa9746a)
 const catEyes=[]
 for(const side of [-1,1])catEyes.push(egg(face,.118,.016,.048*side,.006,.02,.02,fur))
 const tail=group(cat,-.06,.07,-.18);rod(tail,[0,0,0],[.26,0,-.15],.028,fur,.02)
 const table=solid(2.066,.52,2.67,.75,.062,2.21,dark)
 for(let x of [1.77,2.346])for(let z of [1.69,3.64])box(x,.245,z,.063,.49,.063,dark)
 solid(4.31,.772,1.51,.94,.062,2.53,oak)
 for(let z of [.34,2.69])box(4.32,.379,z,.88,.754,.07,oak)
 for(let z of [.422,2.57])box(4.584,1.61,z,.402,1.61,.06,oak)
 for(let y of [1.68,1.98,2.36])box(4.56,y,1.51,.42,.053,2.17,oak)
 for(let i=0;i<17;i++)box(4.53,1.82,.53+i*.06,.24,.24,.052,[cream,0x513231,0x2d3f55][i%3])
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
 tailor(coat,[[0,.133,.071],[.56,.098,.064],[.745,.179,.062],[.85,.06,.032]],suiting([0x587198,0xbbb2a1,0x222533][i],poplin,rib,.4))}
 rod(scene,[4.14,.405,3.76],[4.14,2.7,3.76],.019,cream)
 // Coat hooks and a framed landscape beside the entrance.
 for(let i=0;i<2;i++){
 box(4.883,1.51+i*.508,5.75,.044,.431,.556,oak)
 sheet(scene,4.91,1.51+i*.508,5.75,.494,.371,outside[0].material.map.image).rotation.y=pi/2}
 const bin=mesh(scene,new T.CylinderGeometry(.17,.13,.34,24,1,true),dark,3.96,.17,3.066)
 // Kitchen. Fronts face -X.
 const enamel=0xeceadf,steel=0x9b9ba0
 solid(8.09,.451,9.1,.756,.902,2.77,enamel);box(8.07,.927,9.1,.81,.052,2.77,steel)
 for(let i=0;i<4;i++){const z=8.065+i*.689;box(7.686,.455,z,.04,.805,.664,enamel);box(7.65,.79,z,.034,.029,.28,steel)}
 box(7.65,.434,8.75,.047,.55,.584,dark);box(7.626,.44,8.75,.016,.393,.49,0x414044)
 for(let i=0;i<4;i++){ball(7.638,.799,8.526+i*.154,.05,.046,.046,white)
 ball(7.898+i%2*.34,.965,8.59+Math.floor(i/2)*.34,.138,.016,.138,dark)}
 ball(7.65,.439,8.074,.089,.294,.294,steel);ball(7.602,.439,8.074,.09,.227,.227,0x273342)
 box(8.106,1.138,8.063,.61,.364,.652,white);box(7.798,1.14,8.123,.015,.281,.456,dark)
 ball(8.09,1.46,8.075,.214,.173,.206,white);ball(8.09,1.574,8.075,.192,.044,.182,steel)
 for(let i=0;i<2;i++){box(8.248,1.992,9.218+i*.448,.437,.866,.436,white);box(8.013,1.775,9.32+i*.211,.047,.153,.022,steel)}
 for(let i=0;i<3;i++)box(8.196,1.514+.35*i,10,.5,.035,.78,white)
 for(let i=0;i<8;i++)ball(8.136,1.636,9.71+i*.085,.132,.132,.026,i%3?0xb13224:white)
 box(8.22,1.864,8.681,.527,.19,.59,white)
 ball(8.062,.952,10,.294,.015,.349,0x4b4d51)
 rod(scene,[8.306,.94,10],[8.306,1.268,10],.023,steel);rod(scene,[8.306,1.268,10],[8.064,1.268,10],.023,steel)
 const water=rod(scene,[8.064,.964,10],[8.064,1.268,10],.011,0x9dcbee);water.visible=false
 solid(7.27,.948,7.408,.815,1.896,.72,enamel)
 const fridge=group(scene,6.859,0,7.792)
 box(7.27,1.12,7.77,.733,1.423,.042,0x777e84)
 for(let i=0;i<4;i++){
 box(7.27,.53+i*.335,7.844,.759,.034,.157,white)
 for(let j=0;j<i;j++)rod(scene,[7+j*.124,.54+i*.335,7.865],[7+j*.124,.76+i*.335,7.865],.047,j?0x54684a:cream)}
 cube(fridge,.41,.956,.15,.818,1.897,.132,enamel);cube(fridge,.731,1.18,.24,.033,.52,.057,steel)
 const fridgeLight=light(7.26,1.52,8.02,0xc0e2ff,0,1.9)
 let openedIce=false
 action(7.32,.951,8,.559,()=>openedIce?'закрыть холодильник':'открыть холодильник',()=>{openedIce=!openedIce;sfx(openedIce?'открытие холодильника':'закрытие холодильника')})
 function kitchenTable(x,z,w,d,y){
 solid(x,y,z,w,.071,d,oak)
 for(let a of [-1,1])for(let b of [-1,1])box(x+a*(w/2-.048),y/2,z+b*(d/2-.048),.068,y,.068,oak)
 }
 kitchenTable(5.47,9.65,1.03,1.28,.78)
 for(let [x,z,a] of [[5.47,8.81,0],[6.26,9.68,-pi/2]]){
 kitchenTable(x,z,.49,.49,.466);box(x-.22*sin(a),.738,z-.22*cos(a),.442,.567,.062,oak).rotation.y=a}
 for(let i=0;i<6;i++)box(5.373,.85+i*.061,9.39,.208,.06,.15,0xf2bc1b).rotation.y=i*.22
 ball(5.64,.868,9.84,.177,.079,.177,0x91bc26);ball(5.64,.916,9.84,.14,.026,.14,0xe3ce87)
 for(let j=0;j<2;j++){ball(5.21,.86+j*.069,9.929,.15,.047,.082,cream);box(5.82+j*.049,.828,9.52,.022,.009,.219,steel)}
 cushion(scene,5.27,.881,9.686,.267,.119,.201,0xc54c26)
 for(let i=0;i<47;i++)ball(5.1+Math.random()*.77,.823,9.11+Math.random(),.006,.004,.007,cream)
 // Soft contact shadows and broken sunlight from the casement.
 const shade=canvas2(128,128),fall=shade.createRadialGradient(64,64,2,64,64,64)
 fall.addColorStop(0,'#1d0e08bc');fall.addColorStop(1,'#180b0400');shade.fillStyle=fall;shade.fillRect(0,0,128,128)
 for(let [x,z,w,d] of blocks.concat([[3.2,1.7,.55,.55]]))sheet(scene,x,.006,z,2.9*w,2.8*d,shade.canvas).rotation.x=-pi/2
 const rays=[]
 for(let i=0;i<3;i++){const m=new T.MeshBasicMaterial({color:0xffcb76,transparent:true,opacity:.18,depthWrite:false})
 const plane=mesh(scene,new T.PlaneGeometry(.58,3.54),m,1.821+i*.679,.009,1.913);plane.rotation.order='YXZ';plane.rotation.set(-pi/2,.157,0);rays.push(m)}
 const dust=new T.BufferGeometry();dust.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:810},(_,i)=>Math.random()*(i%3?2.54:4.7)),3))
 scene.add(new T.Points(dust,new T.PointsMaterial({color:0xffedb5,size:.006,transparent:true,opacity:.51})))
 const clouds=[],mist=canvas2(128,128),smoke=mist.createRadialGradient(64,64,5,64,64,63)
 smoke.addColorStop(0,'#eeeeffab');smoke.addColorStop(1,'#fff0');mist.fillStyle=smoke;mist.fillRect(0,0,128,128)
 const smokeMap=new T.CanvasTexture(mist.canvas)
 function puff(){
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
 function sfx(name,vol,loop){return start(sound(midyFiles['звуки/'+name],vol,loop))}
 const list=Object.keys(midyFiles).filter(k=>k.startsWith('музыка/')),music=sound(midyFiles[list[0]],0)
 let filter,pan,trackId=0,volume=.39,started=false,voice=null,queue=[],onDone=null,coldHum,party,street,stopped=false
 function select(i){trackId=i%list.length;music.src=midyFiles[list[trackId]];start(music)}
 music.onended=()=>select(trackId+1)
 function sayLines(nums,done,force=false){
 if(voice&&!force)return false
 voice?.pause();queue=[...nums];onDone=done;next();return true}
 function next(){
 if(!queue.length){voice=null;const fn=onDone;onDone=null;fn?.();return}
 const key=String(queue.shift()).padStart(2,'0'),a=voice=sound(midyFiles['андрюха/'+key],.95);a.srcKey=key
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
 let bellAt=0,walk=0,lastX=eye[0],lastZ=eye[2],t=0,hello=false,greet=false,idle=24,near=0,pets=0,pulls=0,climb=0,tries=0,wait=0,doorbell=false,peep=0,blink=0,playedParty=false,stream,end=0,finishTime=0,arm=0,puffTime=-30,delay=9,asked=false,bottles=5,used=0,limit=6,held=false,glass=false,finalShot=false,grab=null,click=false,focusUse,finished=false
 const viewed=new Set(),ui=document.createElement('div')
 ui.style='position:fixed;inset:0;pointer-events:none;display:none;background:#050504db;place-content:center;text-align:center'
 document.body.insertBefore(ui,$('fade'))
 function show(html){ui.innerHTML=html;ui.style.display='grid';keys.clear()}
 function hide(){ui.style.display='none';ui.innerHTML=''}
 function locked(){return !!(midPC||peep||end||glass||climb)}
 const ready=()=>midBook.bits===7&&midBook.ticket
 const foundPhotos=[]
 for(let [i,x,y,z,a] of [[0,.965,.024,3.853,-1.571],[1,7.181,1.399,8.019,0],[2,2.23,.926,.206,-1.571]]){
 const o=sheet(scene,x,y,z,.205,i===2?.121:.257,midPics[i]);o.rotation.x=a;foundPhotos.push(o)
 if(i===1){fridge.attach(o);egg(fridge,.328,1.514,.236,.028,.028,.012,0xc43e31)}
 action(x,y,z,.207,'поднять фото '+(i+1),()=>{page=3;showPic(i)},()=>!(midBook.bits&1<<i)&&(!openedIce||i!==1),2.33)}
 const ticket=sheet(scene,3.938,.811,1.712,.171,.096,midPics[3]);ticket.rotation.order='YXZ';ticket.rotation.set(-pi/2,.31,0)
 action(3.938,.82,1.712,.12,'взять билет FACE',()=>{
 glass=true;ticket.visible=false;show('<img src="'+midPics[3]+'" style="width:min(74vw,730px)"><p class="handwriting">Навечно Молодой. Forever young (c) Face.</p>E — в журнал')
 sayLines([45,46],()=>sfx('концерт',.36),true)},()=>ticket.visible)
 const juice=[]
 for(let i=0;i<5;i++){
 const x=3.925+i%2*.111,z=2.04+i*.093,g=group(scene,x,.811,z);juice.push(g)
 rod(g,[0,0,0],[0,.089,0],.028,0x6a3013);rod(g,[0,.089,0],[0,.114,0],.024,dark);egg(g,0,.123,0,.012,.026,.012,dark)
 let m=midMat('labels',.083,.24);m.map.offset.set(.075+i*.147,.56)
 mesh(g,new T.CylinderGeometry(.029,.029,.065,24,1,true),m,0,.044,0)}
 ball(4.24,.837,2.31,.074,.044,.093,white);box(4.22,.816,2.06,.144,.012,.077,dark)
 action(3.97,.884,2.23,.271,'взять флакон',()=>{held=true;juice[--bottles].visible=false;note('Флакон · отнеси Андрюхе')},()=>!held&&bottles>0)
 const handBottle=juice[0].clone()
 scene.add(handBottle);handBottle.visible=false
 const spent=()=>!bottles&&!held&&asked
 action(.77,1.066,1.94,.436,()=>held&&asked?'передать флакон':'поговорить с Андрюхой',()=>{
 if(held&&asked){held=false;asked=false;delay=t+5;used=0;limit=5+Math.floor(Math.random()*3);return}
 const i=[0,1,2].find(i=>!(midBook.bits&1<<i))
 if(greet)sayLines([i===undefined?8:42+i])
 },()=>true,2.32)
 action(.96,.54,2.487,.274,'присесть рядом',()=>{end=1;keys.clear();sayLines([47,48,49,50,51],()=>{finishTime=t;end=2},true)},ready,2.3)
 action(.871,.729,2.95,.258,'погладить',()=>{if(++pets%4)sfx('мурчание',.29);else{sfx('недовольная кошка');sayLines([32])}})
 action(4.42,1.54,3.47,.542,'подтянуться',()=>{climb=.01;keys.clear()})
 action(5.54,1.26,4.17,.55,'открыть дверь',()=>{sfx('ручка двери');if(++tries===3){sfx('стук');sayLines([41])}else sayLines([5])})
 action(6.45,1.59,6.26,.205,'посмотреть в глазок',()=>{peep=.01;show('<div style="width:65vh;height:65vh;border-radius:50%;overflow:hidden;background:linear-gradient(115deg,#181717 30%,#565044 31% 68%,#252521 69%);box-shadow:inset 0 0 13vh 6vh #000;position:relative"><div style="margin:15% auto 0;width:30%;height:51%;background:#272722;border:6px solid #131310"></div><div style="position:absolute;top:44%;left:55%;width:7%;height:37%;background:#161613;border-radius:45%;opacity:.48"><div style="margin:-48% auto;width:72%;height:31%;border-radius:50%;background:#12120f"></div><div style="position:absolute;left:40%;top:10%;width:90%;height:21%;border-radius:40%;background:#171412;box-shadow:0 -1vh #171412"></div></div></div>')})
 action(6.45,1,6.26,.39,'выйти',()=>sayLines([6]))
 action(7.82,1.13,8.16,.28,'включить микроволновку',()=>{if(!wait){wait=t+10;sfx('микроволновка');sayLines([37])}})
 let tap=0
 action(8.05,1.17,10,.34,()=>water.visible?'закрыть кран':'открыть кран',()=>{if(water.visible)stream.pause();else{stream=sfx('вода',.38,true);tap=t+12}water.visible=!water.visible})
 action(4.22,1.26,1.31,.5,'сесть за компьютер',()=>midDesktop({music,list,select,sayLines,sfx,viewed,sounds,get volume(){return volume},set volume(v){volume=v},ready}),()=>true,2.24)
 const thrown=[]
 let inHand=null,drink=0,miss=0,hits=0
 function bottle(i){
 const g=group(scene,1.823+i%3*.233,.554,1.84+Math.floor(i/3)*.286)
 const h=.29+.06*sin(i*8),amber=i%5?0x492011:0x273321
 rod(g,[0,0,0],[0,h*.72,0],.072,amber);rod(g,[0,h*.72,0],[0,h*.914,0],.072,amber,.022)
 rod(g,[0,h*.914,0],[0,h,0],.021,amber);rod(g,[0,h,0],[0,h+.026,0],.025,i%2?cream:white)
 rod(g,[0,.061,0],[0,.15,0],.073,[0x884a23,0x51221d,0xc29d52][i%3])
 for(let side of [-1,1])egg(g,.074*side,.107,0,.004,.034,.027,0xe1bf76)
 const b={g,v:new V(),flying:false,used:false}
 if(i!==17)action(...g.position.clone().add(new V(0,.15,0)).toArray(),.123,'выпить',()=>{inHand=b;drink=t;sfx('глоток')},()=>!b.used&&!inHand)
 return b}
 const beer=Array.from({length:18},(_,i)=>bottle(i))
 function toss(dir){
 let b=inHand;inHand=null;b.used=true;b.hall=eye[0]>4.8;b.flying=true;b.g.scale.set(.74,.37,.79);b.v.copy(dir).multiplyScalar(5.4);b.v.y+=1.67
 if(!thrown.includes(b))thrown.push(b);sfx('сминание бутылки')
 }
 const dir=new V(),origin=new V()
 function pick(){
 focusUse=null;let score=Infinity
 function check(obj){
 const v=obj.p.clone().sub(origin),dist=v.length(),a=dir.dot(v),off=Math.sqrt(Math.max(0,dist*dist-a*a))
 if(a<0||dist>obj.range||off>obj.r)return
 if((eye[0]<4.8)!==(obj.p.x<4.8)&&(!doors[0].open||Math.abs(obj.p.z-4.74)>.58)&&obj.p.x!==4.8)return
 if((eye[2]<7)!==(obj.p.z<7)&&obj.p.z!==7)return
 const rank=off/obj.r+dist*.09+obj.r*.27
 if(rank<score){score=rank;focusUse=obj}}
 for(let u of uses)if(u.ok())check(u)
 for(let b of thrown)if(!b.flying&&b!==inHand)check({p:b.g.position,r:.129,range:2,label:'подобрать бутылку',fn(){inHand=b;drink=t-2}})
 $('prompt').textContent=locked()?'':inHand?(t-drink>1?'E — смять и бросить':''):focusUse?'E — '+(typeof focusUse.label==='function'?focusUse.label():focusUse.label):''
 }
 function use(){
 if(glass){midBook.ticket=true;glass=false;hide();rustle();return}
 if(locked())return
 if(inHand){if(t-drink>1)toss(dir);return}
 focusUse?.fn()}
 function physics(dt){
 if(inHand){inHand.g.position.copy(origin).addScaledVector(dir,.35).add(new V(.126*cos(yaw),-.21,.126*sin(yaw)));inHand.g.rotation.x=t-drink<1?1.54:.4}
 for(const b of thrown){
 if(!b.flying)continue
 const p=b.g.position,v=b.v
 b.g.rotation.x+=dt*8;v.y-=9.81*dt;p.addScaledVector(v,dt)
 if(p.x<1.17&&p.y<1.5&&p.y>.51&&Math.abs(p.z-1.94)<.33){v.x=2;sayLines([hits++?25:24])}
 if(p.x<1.22&&Math.abs(p.z-2.95)<.35&&p.y<1)sfxOnce(b)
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
 if(p.y<floor&&v.y<0){p.y=floor;sfx('падение бутылки',.26);v.multiplyScalar(.47);v.y*=-.62
 if(v.y<.85){b.flying=false;if(Math.hypot(p.x-3.96,p.z-3.066)<.19)sayLines([28]);else if(++miss%4===0)sayLines([29])}}
 }}
 function sfxOnce(b){if(!b.cat){b.cat=true;sfx('недовольная кошка');tail.rotation.y=1}}
 function tick(dt){
 if(midPC)return
 t+=dt;walk+=Math.hypot(eye[0]-lastX,eye[2]-lastZ);lastX=eye[0];lastZ=eye[2]
 if(walk>.69&&!locked()){walk=0;fx(148,.104,.081);fx(530,.073,.018,.042)}
 origin.fromArray(eye);dir.set(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch))
 const room=eye[0]<4.8,kitchen=eye[2]>7
 const dusk=([1,2,4].filter(i=>midBook.bits&i).length+(midBook.ticket?1:0))/4
 sun.intensity+=(6-5.58*dusk-sun.intensity)*dt*.47
 const f=(6-sun.intensity)/5.58
 hemi.intensity=1.25-.82*f;hemi.color.set(0xfff1de).lerp(new T.Color(0x86a2da),f)
 for(let o of outside)o.material.color.setRGB(1-f*.84,1-f*.72,1-f*.46)
 for(let m of rays)m.opacity=.18*(1-f)
 dust.attributes.position.needsUpdate=false;dust.translate(0,dt*.008*cos(t),0)
 for(let d of doors)d.leaf.rotation.y+=(d.sign*(d.open?1.52:0)-d.leaf.rotation.y)*dt*7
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
 if(u>=.75&&u-dt<.75)sfx('затяжка вейпа',.33)
 if(u>=2.38&&u-dt<2.38){sfx('выдох вейпа',.24);puff()}
 if(u>3.4&&used>=limit&&!asked&&!end&&!voice){asked=true;sayLines(bottles?[21-bottles]:[21,22],()=>{if(!bottles)idle=t+60})}
 if(t>idle&&!voice&&greet&&!end&&!peep){idle=spent()?Infinity:t+24+Math.random()*13;sayLines([spent()?23:7+Math.floor(Math.random()*7)])}
 if(wait&&t>wait){wait=0;sfx('писк микроволновки')}
 if(tap&&water.visible&&t>tap&&!voice){sayLines([38]);tap=0}
 if(midBook.bits&&!doorbell&&!end&&!voice){bellAt=t;doorbell=true;sfx('звонок в дверь');sayLines([39])}
 if(peep){
 peep+=dt;const shape=ui.firstChild.lastChild
 if(!blink&&peep>1.92&&!shape.dataset.palm){
 shape.dataset.palm='yes'
 const palm=shape.lastChild;palm.style.cssText='position:absolute;left:0;top:8%;width:100%;height:28%;border-radius:50%;background:#090806'
 for(let i=0;i<5;i++){const digit=document.createElement('i');digit.style.cssText='position:absolute;background:#090806;border-radius:45%;width:21%;height:'+(i===0?48:85)+'%;left:'+i*20+'%;bottom:63%;transform:rotate('+(i-2)*9+'deg)';palm.append(digit)}
 }
 shape.style.display=blink?'none':'block';shape.style.transform='scale('+(1+Math.max(0,peep-2)**3*209)+')'
 if(!blink&&peep>2.36&&!click){click=true;sfx('удар по двери');ui.firstChild.style.opacity=0;music.pause()}
 if(peep>(blink?2:4.3)){hide();peep=0;if(!blink){blink=1;sayLines([40],()=>start(music),true)}}}
 if(kitchen&&!playedParty&&greet){playedParty=true;party=start(sound(midyFiles['видео/вписка 1'],.24))}
 if(party){party.volume=room?0:kitchen?.22:.51;if(room){party.pause();party=null}}
 if(!stopped&&t>32&&!end){fx(1760,.043,.15);fx(830,.023,.09,.022);stopped=true}
 if(climb){climb+=dt;eye[1]+=.44*sin(Math.min(1,climb/1.49)*pi);if(climb>1.5){climb=0;sayLines([pulls++?31:30])}}
 const stare=t%35>30
 face.rotation.y=stare?-.83:Math.max(-.88,Math.min(.88,Math.atan2(2.95-eye[2],eye[0]-.81)))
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
 if(!end&&focusUse?.p.x===.77&&!voice){near+=dt;if(near>7){sayLines([eye[0]<1.46?15:14]);near=-12}}else near=0
 if(end){
 const ease=1-Math.exp(-dt*4.8)
 eye[0]+=(.833-eye[0])*ease;eye[1]=1.22;eye[2]+=(2.519-eye[2])*ease
 yaw+=Math.atan2(sin(-.29-yaw),cos(-.29-yaw))*ease;pitch+=(-.074-pitch)*ease
 if(end===2){end=3;finalShot=spent()
 if(finalShot){sfx('глоток');sayLines([52,53],()=>{finished=true},true)}
 else{puffTime=t;finished=true}}
 if(end===3){const q=t-finishTime
 if(finalShot){const b=beer[17].g;b.position.lerp(new V(.901,1.05,2.33),dt*4);b.rotation.x=-1.24*Math.min(1,q);c.style.transform='scale(1.48) rotate('+Math.min(23,q*5)+'deg)';c.style.filter='blur('+q+'px)'}
 $('fade').style.background=finalShot?'black':'#e2dfda';$('fade').style.opacity=q>2.7?1:0
 if(finished&&q>4.35){pause();ui.remove();exploration=null;rounds=2;photos=7;item=true;yardBook.bits=7;yardBook.bottle=true;backHome();$('fade').style.background='black'}}}
 }
 return {scene,reflect,free:(x,z)=>free(x,z)&&(doors[0].open||Math.abs(x-4.8)>.152)&&(doors[1].open||Math.abs(z-7)>.152),tick,use,locked,pause,resume}
}
