// Episode 3. Geometry is built once, then swapped under dense fog.
function pipeRuins(scene,world,halo){
 const V=(...a)=>new T.Vector3(...a),pi=Math.PI,root=group(scene,0,0,0)
 root.visible=false
 let seed=3814
 const r=()=>((seed=seed*16807%2147483647)/2147483647)
 const batches=new Map(),tmp=new T.Object3D(),box=new T.BoxGeometry(),bar=new T.CylinderGeometry(.76,1,1,7)
 const rubble=new T.DodecahedronGeometry(1,0)
 const concrete=new T.MeshStandardMaterial({map:world.cement,bumpMap:world.cement,bumpScale:.036,roughness:.94})
 const steel=new T.MeshStandardMaterial({map:world.iron,roughness:.62,metalness:.16})
 const plain=new T.MeshStandardMaterial({roughness:.88}),light=new T.MeshBasicMaterial()
 function put(geo,material,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  if(!batches.has(geo))batches.set(geo,new Map())
  const map=batches.get(geo)
  if(!map.has(material))map.set(material,[])
  tmp.position.set(x,y,z);tmp.scale.set(w,h,d)
  if(rx?.isQuaternion)tmp.quaternion.copy(rx);else tmp.rotation.set(rx,ry,rz)
  tmp.updateMatrix();map.get(material).push([tmp.matrix.clone(),new T.Color(color)])
 }
 const B=(...a)=>put(box,concrete,...a),S=(...a)=>put(box,steel,...a),L=(...a)=>put(box,light,...a)
 function line(a,b,w,c=0x342b27){
 const u=V(...a),v=V(...b),dir=v.clone().sub(u)
 put(bar,plain,c,...u.lerp(v,.5).toArray(),w,dir.length(),w,new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize()))}
 function puff(x,y,z,w,h,color,opacity,add=false){
 const p=new T.Sprite(new T.SpriteMaterial({map:halo,color,opacity,depthWrite:false,transparent:true,blending:add?T.AdditiveBlending:T.NormalBlending}))
 root.add(p);p.position.set(x,y,z);p.scale.set(w,h,1);return p}
 function stain(x,z,w,d,c=0x110e13){
 const p=mesh(root,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:halo,color:c,depthWrite:false,transparent:true,opacity:.94}),x,.015+r()*.004,z)
 p.rotation.x=-pi/2}
 const stone=0x968e89
 function debris(x,z,n,radius){
 for(let i=0;i<n;i++){
 let a=r()*6.28,d=r()*radius,k=(1-d/radius)*.33+.046
 put(rubble,concrete,i%3?stone:0x815b48,x+d*cos(a),k*.52,z+d*sin(a),k*(.3+r()),k*.7,k*.62,r(),a,r())}}
 // Cut full bays out of the original UV-mapped facades.
 for(const {g,count,facade} of world.facades){
 const shell=group(root,...g.position.toArray());shell.rotation.copy(g.rotation)
 const skin=new T.MeshBasicMaterial({map:facade,color:0x697588})
 for(let i=0;i<count;i++){
 const u=i*3-count*1.5+1.5
 const hole=count>10?Math.abs(u+10)<4.8||Math.abs(u-7)<3.1:Math.abs(u-3)<3.2
 const floors=hole?(i%3===0?2:4):5
 for(let j=0;j<5;j++){
 const y=j*3
 if(hole&&j>=floors)break
 if(!hole||j===0&&i%2){
 const geo=new T.PlaneGeometry(3,3),uv=geo.attributes.uv
 for(let k=0;k<4;k++)uv.setXY(k,(i+uv.getX(k))/count,(j+uv.getY(k))/5)
 mesh(shell,geo,skin,u,y+1.5,0)
 }else{
 cube(shell,u,y+1.5,-3.96,3,3,.12,0x353639)
 cube(shell,u-1.42,y+1.5,-2,.14,3,4,concrete)
 cube(shell,u,y+.44,-2.16,1.55,.76,.62,0x52372b)
 for(let s of [-1,1])cube(shell,u+s*.37,y+.45,-1.839,.65,.66,.054,0x78523e)
 for(let k=0;k<9;k++){
 let x=u+r()*2.9-1.45
 cube(shell,x,y+2.86,-.1,.37,r()*.49,.47,concrete).rotation.z=r()
 rod(shell,[x,y+2.9,-.08],[x+.26*r(),y+2.13+r()*.63,.36],.016,0x392c22)}
 if(count>10&&u===-10.5&&j===2){
 rod(shell,[u,y+2.88,-1.43],[u,y+2.18,-1.43],.012,0x242020)
 egg(shell,u,y+2.13,-1.43,.148,.104,.148,new T.MeshBasicMaterial({color:0xffe6ba}))
 const bulb=new T.PointLight(0xffac5b,5,5);shell.add(bulb);bulb.position.set(u,y+2,-1.43)
 }}
 if(hole)cube(shell,u,y+2.94,-1.94,3,.168,4.14,concrete)
 if(!hole&&i%4===0&&j){cube(shell,u,y+.18,.53,2.96,.14,1.17,concrete);cube(shell,u,y+.76,1.075,2.93,1.03,.12,steel)}
 }
 if(hole){cube(shell,u,3,-4.13,3,6,.25,0x242329);cube(shell,u,1.5,-2.02,.16,3,4,concrete)}
 }}
 for(let z of [-14,3,8]){debris(-7.48,z,76,2.53);B(stone,-7.51,.85,z,2.48,.21,2.68,.22,.1,.76)}
 B(stone,10.32,1.19,5.63,4.6,2.38,.22)
 B(stone,12.41,1.33,8,.22,2.66,5)
 B(stone,8.15,.62,8,.27,1.24,4.94)
 for(let i=0;i<5;i++){
 B(stone,10.24,1.72+r()*.45,6+i*1.02,4.63,.24,1.04,r()*.31,0,.33+r()*.22)
 for(let j=0;j<6;j++)line([8.22,1.1,6+i+j*.12],[7.25+r()*.31,.33+r(),6+i+j*.12],.013)}
 for(let i=0;i<2;i++)S(0x65443b,9.21+1.75*i,.87,10.38,1.68,2.28,.074,i?.63:-.54,.21,.23)
 debris(8.15,8.77,100,2.17);debris(10.24,10.63,49,1.6)
 const solids=[[7.8,8.34,.73,1.87]]
 for(let [x,z] of [[3.97,-7.1],[4.32,18.3],[-4.3,1.6]]){
 stain(x,z,5.6,5.5);solids.push([x,z,.88,.84])
 for(let i=0;i<37;i++){
 let a=i*6.28/37,d=1+r()*.3
 put(rubble,concrete,0x554842,x+cos(a)*d,.058,z+sin(a)*d,.36,.093+r()*.2,.36,r(),a,r())}
 for(let i=0;i<3;i++)line([x+.88,.07,z+i*.14],[x+.59,.31+r()*.42,z-.13],.016)}
 for(let x of [-.65,.01])for(let z of [2,-19]){
 stain(x,z+1.49,4.6,6)
 for(let s of [-1,1]){
 const tube=new T.CylinderGeometry(.214,.212,1.19,36,3,true),v=tube.attributes.position
 for(let i=0;i<v.count;i++)if(v.getY(i)*s>.57)v.setY(i,s*(.57+r()*.23))
 tube.computeVertexNormals();const torn=world.rusty.clone();torn.side=T.DoubleSide
 mesh(root,tube,torn,x,.62,z+1.5-s*.91).rotation.x=pi/2
 for(let i=0;i<14;i++){let a=i*.45
 B(0xb7afa2,x+.22*cos(a),.62+.22*sin(a),z+1.5-s*.51,.091,.045,.36+r()*.42,.21*r(),.35*r(),a+1.57)}
 }}
 for(let z of [-9,6,21]){
 line([-1.69,6.83,z],[-.71,5.78,z+.21],.036)
 for(let j=0;j<18;j++)line([-1.7+.3*sin(j*.44),7.2-j*.34,z+j*.068],[-1.7+.3*sin((j+1)*.44),6.86-j*.34,z+(j+1)*.068],.015,0x121519)
 }
 for(let i=0;i<24;i++){
 let x=i%2?-6.65:10.91,z=-27+i*2.35
 if(x>0&&z>1&&z<23)continue
 let h=2+r()*4;line([x,0,z],[x+.41,h,z],.17,0x201e20)
 for(let j=0;j<7;j++)line([x+.29,h*.7,z],[x+r()*3-1.5,h+r(),z+r()*2-1],.047,0x181619)}
 const ember=canvas2(96,192)
 for(let i=0;i<32;i++){
 const x=22+r()*52,y=151+r()*29,h=38+r()*121
 const grad=ember.createLinearGradient(x,y,x,y-h)
 grad.addColorStop(0,'#ffec9f99');grad.addColorStop(.38,'#ff921576');grad.addColorStop(1,'#ff431100')
 ember.fillStyle=grad;ember.beginPath();ember.moveTo(x-16,y)
 ember.bezierCurveTo(x-10,y-h*.67,x+16,y-h*.62,x+r()*19-12,y-h)
 ember.quadraticCurveTo(x+21,y-h*.31,x+16,y);ember.fill()}
 const fireMap=new T.CanvasTexture(ember.canvas)
 const fires=[[4.74,-15],[-4.63,14],[6.06,24.8]]
 const smoke=[],flames=[]
 for(const [x,z] of fires){
 solids.push([x,z,1.17,2.31]);stain(x,z,6,8);debris(x,z,42,3)
 S(0x46403d,x,.612,z,1.86,.62,4.33,.034,0,.04)
 S(0x242323,x,1.43,z,.1+1.67,.085,2.12,-.14,.02,.1)
 S(0x514237,x,1.21,z-1.78,1.71,.091,1.21,-.76)
 for(let a of [-1,1])for(let b of [-1,1]){
 line([x+a*.85,.85,z+b*1.36],[x+a*.774,1.42,z+b*.99],.056)
 put(bar,plain,0x171519,x+a*.88,.373,z+b*1.42,.39,.29,.39,0,0,1.57)
 put(bar,steel,stone,x+a*1.023,.373,z+b*1.42,.225,.04,.225,0,0,1.57)}
 for(let j=0;j<23;j++)smoke.push([puff(x,1,z,3,3,0x141418,.51),x,z,r(),false])
 for(let j=0;j<24;j++)flames.push([puff(x,1,z,.8,2,j%2?0xff651a:0xffc767,.92,true),x+r()*1.37-.69,z+r()*2.5-1.65,r()])
 const glow=puff(x,1.35,z,6,5,0xff6922,.48,true)
 const pool=mesh(root,new T.PlaneGeometry(6.6,8),new T.MeshBasicMaterial({map:halo,transparent:true,color:0xff7124,opacity:.61,depthWrite:false,blending:T.AdditiveBlending}),x,.034,z);pool.rotation.x=-pi/2}
 for(let z of [3.5,-17.5])for(let i=0;i<34;i++)smoke.push([puff(0,.62,z,1,1,0xdbe5ff,.3),0,z,r(),true])
 for(const [p] of flames)p.material.map=fireMap
 const fire=new T.PointLight(0xff6a24,6,8);root.add(fire)
 const flash=puff(2,5,-25,19,17,0xff8946,0,true)
 const drone=group(root,0,8,0)
 cube(drone,0,0,0,.46,.18,.34,0x16161b)
 for(let s of [-1,1])for(let q of [-1,1]){
 rod(drone,[0,0,0],[s*.55,0,q*.4],.044,0x171b1c)
 egg(drone,s*.55,.08,q*.4,.283,.021,.28,0x252327)}
 const dust=new T.BufferGeometry(),pts=new Float32Array(5400)
 for(let i=0;i<pts.length;i+=3){pts[i]=r()*24-10;pts[i+1]=r()*10;pts[i+2]=r()*68-33}
 dust.setAttribute('position',new T.BufferAttribute(pts,3))
 const ash=new T.Points(dust,new T.PointsMaterial({color:0x98969b,size:.046}));root.add(ash)
 const flakes=new T.Points(dust,new T.PointsMaterial({color:0xe1ecfc,size:.033}))
 flakes.position.set(-2,.8,1);root.add(flakes)
 const fill=new T.PointLight(0xffdcc2,1.34,3.76)
 fill.position.set(8.7,1.83,3.2);root.add(fill)
 const body=pipeVictim(root)
 stain(9.23,3.54,3.21,1.48)
 for(let i=0;i<156;i++){
 let x=9.49+r()*.94,y=.039+r()*.086,z=3.56+r()*.85-.4
 let tip=[x+r()*.96,y+r()*.36,z+r()*.98-.49]
 line([x,y,z],tip,.006+r()*.012,0x59483c)
 line([(x+tip[0])/2,(y+tip[1])/2,(z+tip[2])/2],[tip[0]-.21,tip[1]+r()*.18,tip[2]+.16],.005,0x4b413c)}
 for(const [geo,map] of batches)for(const [mat,list] of map){
 let o=new T.InstancedMesh(geo,mat,list.length);list.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,c)});root.add(o)}
 function animate(t,dt){
 let closest=fires.reduce((a,b)=>Math.hypot(a[0]-eye[0],a[1]-eye[2])<Math.hypot(b[0]-eye[0],b[1]-eye[2])?a:b)
 fire.position.set(closest[0],1.7,closest[1]);fire.intensity=6+sin(t*16)+sin(t*25)
 for(let [p,x,z,k,steam] of smoke){
 let f=(k+t*(steam?.59:.16))%1,w=(steam?.49:1.55)+f*(steam?1.83:5)
 p.scale.set(w,w,1);p.material.opacity=sin(pi*f)*(steam?.36:.74)
 p.position.set(x+(steam?f*2.33:f*3)+.29*sin(21*k+t),steam?.61+f*1.86:1.12+f*8,z+.51*cos(k*46+t))}
 for(let [p,x,z,k] of flames){
 let f=(k+t*1.84)%1;p.position.set(x+.15*sin(t*12+k),.69+f*1.55,z)
 p.scale.set(.87-f*.51,1.99+sin(25*k+t*14)*.64,1);p.material.opacity=sin(f*pi)}
 for(let i=1;i<pts.length;i+=3)pts[i]=(pts[i]+10-dt*(.33+i%6*.09))%10
 flakes.position.x=-2+sin(t*.42);ash.position.x=sin(t*.6)*1.3;dust.attributes.position.needsUpdate=true
 const cycle=t%29;drone.visible=cycle<9;drone.position.set(-7+cycle*2.4,8+sin(t*3)*.28,-21+cycle*5)
 flash.material.opacity=Math.max(0,1-(t%19)*4);flash.position.z=eye[2]+(eye[2]>0?-16:16)
 return closest}
 return {root,body,animate,free:(x,z)=>!solids.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)&&Math.hypot(x-9.41,z-3.54)>.88}
}
function pipeVictim(root){
 const parts={}
 loadFlatGLB47(null,null,atob("@@pipes.glb@@"),parts)
 const hip=group(root,9.23,.174,3.54);hip.rotation.y=-Math.PI/2
 const torso=group(hip,0,0,0)
 hip.add(parts.legs);parts.legs.rotation.x=-Math.PI/2
 torso.add(parts.chest)
 const donor=new T.ObjectLoader().parse(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob("@@red47.json@@"),c=>c.charCodeAt(0)))))
 const head=donor.getObjectByName('Head'),face=head.getObjectByName('Portrait')
 face.children[1]?.removeFromParent()
 torso.add(head);head.position.set(0,.624,0);head.rotation.set(-.19,0,-.076);head.scale.setScalar(1)
 head.add(parts.hat)
 const mouth=egg(head,0,.007,.100,.021,.014,.009,0x231117)
 mouth.visible=false
 const lids=[]
 for(let s of [-1,1]){
 const lid=egg(head,s*.037,.092,.096,.027,.009,.009,0x956b5b);lid.rotation.y=s*.37;lids.push(lid)
 const arm=group(torso,.203*s,.474,0),cloth=parts['arm'+s]
 arm.add(cloth);cloth.position.set(-s*.203,-.474,0)
 const glove=parts['glove'+s];arm.add(glove);glove.position.set(.196*s,-.516,-.079)
 glove.rotation.z=.31*s
 arm.rotation.x=.175
 if(s===1)arm.name='grab'
 }
 const hand=group(root,0,0,0)
 const palm=parts['glove-1'].clone()
 palm.position.set(0,0,0);palm.rotation.set(0,0,0);hand.add(palm)
 const sleeve=group(root,0,0,0),up=new T.Vector3(0,1,0)
 rod(sleeve,[0,-.013,0],[0,.055,0],.044,0x211f20,.046)
 rod(sleeve,[0,.04,0],[0,1,0],.042,0x353330,.078)
 const rig=torso.getObjectByName('grab')
 function pose(pulse,jump){
 torso.rotation.x=-1.318+jump*.94
 head.rotation.x=-.19+jump*.18
 rig.rotation.x=.175-jump*1.43;rig.rotation.z=-jump*.78
 mouth.visible=jump>.08;mouth.scale.y=.014*jump; lids.forEach(l=>l.visible=jump<.06)
 hand.visible=sleeve.visible=pulse>0
 if(hand.visible){
 let neck=head.localToWorld(new T.Vector3(.076,.003,.065))
 const shoulder=new T.Vector3(...eye).add(new T.Vector3(.26*cos(yaw),-.31,.26*sin(yaw)))
 hand.position.copy(shoulder).lerp(neck,pulse)
 hand.position.x-=.113*pulse;hand.position.y+=.052*pulse;hand.position.z-=.075*pulse
 
 if(jump>0){
 const grip=parts.glove1.localToWorld(new T.Vector3(0,-.076,.016))
 hand.position.copy(grip);
 }
 const axis=shoulder.sub(hand.position)
 sleeve.position.copy(hand.position)
 sleeve.scale.y=Math.max(.001,axis.length()+.07)
 sleeve.quaternion.setFromUnitVectors(up,axis.normalize())
 hand.quaternion.copy(sleeve.quaternion)
 hand.rotateY(-.8)
 }
 }
 pose(0,0)
 return pose
}

function pipeEpisode(scene,world,normal,sound,halo,groundFree){
 const {root,body,animate,free}=pipeRuins(scene,world,halo)
 const hide=[...world.intact,...scene.children.filter(o=>world.trees.includes(o.material)&&o.position.x>4&&o.position.z>-6&&o.position.z<6),...normal.filter(o=>!o.isPointLight&&!(o.isMesh&&o.position.x===10.7))]
 const saved=new Map(),initial=scene.background.clone(),cold=new T.Color(0x48576c),dense=new T.Color(0x778490)
 const ground=world.snowSurface.material,baseColor=ground.color.clone()
 const lamps=normal.filter(o=>o.isPointLight),V=(...x)=>new T.Vector3(...x)
 const dist=(x,z)=>Math.hypot(x-eye[0],z-eye[2])
 const pan=(x,z)=>Math.max(-1,Math.min(1,((x-eye[0])*cos(yaw)+(z-eye[2])*sin(yaw))/Math.max(.01,dist(x,z))))
 const clamp=v=>Math.min(1,Math.max(0,v)),ease=v=>clamp(v)**2*(3-2*clamp(v))
 let phase='',age=0,armed=false,done=false,droneDone=false,fade=0,returnPoint,spot,rotor,radio,clock=0,warning=0,next=0,looping=false
 const veil=document.createElement('div')
 veil.style.cssText='position:fixed;inset:0;pointer-events:none;background:#eef5ff;opacity:0;z-index:19'
 $('hud').prepend(veil)
 function set(s){phase=s;age=0}
 function play(...a){if(mix)return sound.play(...a)}
 const lines=[
 'Под трубы, нахуй!','Игрок, приём! Это база.','Ты куда ушёл? Вернись к трубам!',
 'Не ходи в туман! Повторяю…','Блядь, потеряли его.',
 'Игрок, у гаражей человек лежит. Проверь его.','Принял. Отходи от него.',
 'Игрок, повтори! Ты сказал «Костян»?','А кто тогда у нас в эфире?',
 'База! Тут Костян, блядь. Он, походу, двухсотый.','Да.'
 ]
 function say(i){
 if(radio)sound.stop(radio)
 radio=play('radio'+i,.84)
 note((i>=9?'Миша':'Рация')+' — '+lines[i])
 until=elapsed+[2.6,3.8,3.8,3.3,2.7,4.2,3.9,3.7,4,4.9,1.4][i]
 }
 function swap(on){
 root.visible=on
 for(let o of hide){if(on){saved.set(o,o.visible);o.visible=false}else o.visible=saved.get(o)}
 for(let o of lamps){if(on){saved.set(o,o.intensity);o.intensity=0}else o.intensity=saved.get(o)}
 for(let m of world.trees)m.color.set(on?0x514b47:0xffffff)
 ground.color.copy(baseColor).multiplyScalar(on?.64:1);ground.emissiveIntensity=on?.36:.75
 ground.shininess=on?51:27
 if(!on){saved.clear();scene.fog.color.copy(initial);scene.background.copy(initial)}
 }
 function blast(){
 if(rotor)sound.stop(rotor)
 play('boom',1);fx(3270,1.47,.045);set('flash')
 veil.style.opacity=1
 }
 function under(){return Math.abs(eye[0]+.32)<2.78&&Math.abs(eye[2]+13)<8}
 function use(){
 if(phase==='alarm'&&under()){
 spot=[...eye];set('hide');eye[0]=-.32;eye[2]=-12.2;eye[1]=.215;pitch=0;yaw=1.28
 }else if(phase==='hide')blast()
 else if(phase==='search'&&dist(9.58,3.54)<2.12){spot=[...eye,yaw,pitch];set('pulse')}
 }
 function report(){
 if(phase!=='report')return false
 set('call');say(9);return true}
 const loops=['jet','flame','rotor','gust']
 function quiet(){
 if(mix&&looping)for(let k of loops)sound.spatial('ruin'+k,k,0,0)
 looping=false
 }
 function tick(dt,walk){
 age+=dt
 const depth=Math.max((-eye[2]-14)/13,(eye[2]-25)/4.4,Math.max(0,(eye[0]-7)/4.62)*clamp((eye[2]-20)/4))
 if(!phase&&walk&&armed&&!droneDone&&(yardBook.bits&4)){
 armed=false;droneDone=true;set('alarm');say(0);rotor=play('rotor',.54,-.27,0,0,0,true)
 }
 if(!phase&&walk&&!done&&!armed){
 fade=clamp(depth)
 if(depth<.12){warning=0;returnPoint=[...eye];next=0}
 if(depth>.16&&warning<3&&elapsed>=next&&depth>[.16,.41,.67][warning]){say(++warning);next=elapsed+3.83}
 if(depth>.86){
 if(!returnPoint||Math.abs(returnPoint[2]-eye[2])>17)returnPoint=[2,1.58,eye[2]<0?-15:25]
 set('cross');fade=1
 }}
 if(!phase){fade=!done&&!armed?clamp(depth):0;return false}
 if(mix){
 sound.update(false,false,true,phase==='recover'?1-clamp(age):1)
 for(let z of [-29,32])sound.spatial('edge'+z,'fog',0,0)
 sound.spatial('buzz','buzz',0,0);sound.spatial('wind','wind',.07,0)}
 const help=$('help'),prompt=$('prompt')
 help.textContent=prompt.textContent=''
 if(phase==='alarm'){
 help.textContent='Под трубы!  '+Math.ceil(Math.max(0,5-age))
 if(under())prompt.textContent='E — спрятаться под трубами'
 if(age>=5)blast()
 }else if(phase==='hide'){
 eye[1]=.215;pitch=Math.max(-.27,Math.min(.26,pitch));prompt.textContent='E — вылезти'
 if(age>=10){if(rotor)sound.stop(rotor);spot.splice(1,1,1.58);eye.splice(0,3,...spot);set('');return true}
 }else if(phase==='cross'){
 if(warning<3&&elapsed>=next){say(++warning);next=elapsed+3.85}
 const f=ease(age/2.5)
 scene.fog.density=.16+f*6;scene.fog.color.copy(initial).lerp(dense,f);scene.background.copy(scene.fog.color)
 if(warning===3&&elapsed>=next&&age>2.5){say(4);swap(true);clock=0;set('reveal')}
 }else if(phase==='flash'){
 quiet();veil.style.opacity=1-ease((age-.52)/1.27)
 if(age>=.35&&age-dt<.35){
 if(root.visible){
 swap(false);body(0,0);done=true;eye.splice(0,3,...returnPoint);yaw=eye[2]<0?Math.PI:0;pitch=-.11
 }else{eye.splice(0,3,2.04,1.58,24.5);yaw=.42;pitch=-.11}}
 if(age>=1.82){veil.style.opacity=0;set('');fade=0}
 }else{
 clock+=dt
 const f=phase==='reveal'?ease(age/3.6):1
 scene.fog.density=.054+6*(1-f)**3;scene.background.copy(dense).lerp(cold,f);scene.fog.color.copy(scene.background)
 const near=animate(clock,dt)
 for(let l of lamps)if(l.position.y>4.9)l.intensity=l.position.z===5?0:8+3*sin(clock*19)+1.2*sin(clock*43)
 if(mix){
 looping=true
 const spatial=(key,x,z,v)=>sound.spatial('ruin'+key,key,v/(1+.046*dist(x,z)**2),pan(x,z))
 spatial('flame',near[0],near[1],.54);spatial('jet',0,eye[2]<-7?-17.5:3.5,.4)
 sound.spatial('ruingust','gust',.18,0);sound.spatial('ruinrotor','rotor',clock%29<9?.217*sin(clock%29*Math.PI/9):0,pan(-7+clock%29*2.4,-21+clock%29*5))
 if(clock%19<dt)play('boom',.41,-.5,0,0,.91)
 if((clock+14)%23<dt)play('shots',.29,.71)
 }
 if(phase==='reveal'&&age>3.64){set('search');say(5)}
 if(phase==='search'){
 help.textContent='Найди человека у гаражей'
 if(dist(9.58,3.54)<2.12)prompt.textContent='E — проверить пульс'
 else if(age>5&&(age-5)%12<dt)play('fog',.82,pan(9.58,3.54),42.48,3.14)
 }
 if(['pulse','report','call','jump'].includes(phase)){
 let u=phase==='pulse'?ease(age/.82):1
 const look=V(9.84,.43,3.54),camera=V(...spot.slice(0,3)).lerp(V(9.19,1.29,2.76),u)
 let j=phase==='jump'?ease(age/.33):0
 
 camera.lerp(V(9.098,.922,3.51),j);look.lerp(V(9.48,.848,3.54),j)
 camera.toArray(eye)
 let a=Math.atan2(look.x-eye[0],eye[2]-look.z)
 yaw=spot[3]+Math.atan2(sin(a-spot[3]),cos(a-spot[3]))*u
 pitch=spot[4]*(1-u)+u*Math.atan2(look.y-eye[1],dist(look.x,look.z))
 body(phase==='pulse'?ease(age/1.26)*(1-ease((age-2.12)/.77)):j,j)
 if(phase==='pulse'&&age>3)set('report')
 if(phase==='report')prompt.textContent='R — доложить по рации'
 if(phase==='call'){
 for(let [t,i] of [[4.97,6],[11.84,7],[15.84,10],[17.31,8]])if(age>=t&&age-dt<t)say(i)
 if(age>=21.46){play('cry',.89);set('jump')}}
 if(phase==='jump'&&age>.98){play('fog',.91,0,44.22,1.18);blast()}
 }
 }
 return true}
 return {tick,use,report,arm(){armed=true},get fade(){return fade},get active(){return !!phase},get locked(){return ['pulse','call','jump','flash','cross','reveal'].includes(phase)},
 free(x,z){return (phase==='search'&&free(x,z)||phase==='alarm')&&groundFree(x,z)&&Math.hypot(x-10.7,z-4)>.37},
 dispose(){veil.remove()}}
}
