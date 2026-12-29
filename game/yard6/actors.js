const crew=['Пеп','Гусь','Костян','Саня','Лёха'],guys=[3,4,1,2,0].map(i=>pal(i))
let speaker=-1
function identity(g,j){
 const old=man([1,2,4,5,4][j],j===4),face=old.userData.h,d=g.userData
 old.removeFromParent();old.userData.phones.visible=false
 d.h.clear();d.h.add(face);face.name='Portrait';face.position.set(0,j===4?.021:.008,.002)
 d.face=face
 const hats=group(face)
 d.hats=hats
 rod(d.h,[0,-.139,0],[0,.02,0],.082,0xb78064,.067)
 if(j===4){
 for(let q of face.children)if(q.children.some(o=>o.geometry?.type==='TorusGeometry'))q.visible=false
 const lens=tex(painted(c=>{const v=c.createLinearGradient(0,0,0,512);['#090b0f','#283746','#101516','#07080a','#1a1514'].forEach((col,i)=>v.addColorStop(i/4,col));c.fillStyle=v;c.fillRect(0,0,512,512)}))
 Object.assign(lens,{roughness:.13,metalness:.32,envMap:reflection,envMapIntensity:.35})
 for(let side of [-1,1]){
 const frame=mesh(face,new T.TorusGeometry(.036,.003,6,30),coal,.037*side,.035,.128)
 frame.scale.y=.7;frame.rotation.y=side*.16
 egg(face,.037*side,.035,.128,.037,.026,.004,lens).rotation.y=side*.16
 rod(face,[side*.071,.035,.121],[side*.091,.033,-.015],.003,coal)
 }
 rod(face,[-.009,.035,.128],[.009,.035,.128],.003,coal)
 }else if(j===2){
 // Cut the two hood panels from Red's original rear jacket atlas.
 const atlas=d.body.children.find(o=>o.isMesh).material.map
 // Keep Red's atlas, skin and pivot hierarchy. Fit once before cloning.
 for(const id of ['Chest','ArmL','ArmR','ElbowL','ElbowR','ThighL','ThighR']){
  const part=d.model.getObjectByName(id).children.find(o=>o.isMesh)
  if(part.geometry.userData.fitted08)continue
  const geo=part.geometry,v=geo.attributes.position
  for(let n=0;n<v.count;n++){
   const x=v.getX(n),y=v.getY(n),z=v.getZ(n),chest=id==='Chest',side=id.endsWith('L')?1:-1
   const a=Math.atan2(x,z)
   const mask=chest?Math.exp(-(((y-.132)/.125)**2)):Math.sin(Math.PI*T.MathUtils.clamp(-y/.27,0,1))**2
   const ripple=mask*(.0046*sin(87*y+2.2*sin(a))+.0028*sin(37*y+4*a))
   const slope=id.startsWith('Arm')?T.MathUtils.smoothstep(y,-.05,.066):0
   v.setXYZ(n,x+sin(a)*ripple-side*slope*.021,y-slope*.012,z+cos(a)*ripple)
  }
  geo.userData.fitted08=true;geo.computeVertexNormals()
 }
 const fabric=new T.MeshStandardMaterial({map:atlas,roughness:.94,side:T.DoubleSide})
 const rows=[
 [-.17,.126,.118,-.029,2.95],[-.132,.149,.143,-.035,2.68],
 [-.106,.151,.149,-.033,2.38],[-.063,.143,.151,-.027,2.30],
 [.012,.146,.157,-.019,2.38],[.092,.147,.162,-.012,2.43],
 [.145,.135,.153,-.004,2.49],[.184,.114,.133,.003,2.61],
 [.213,.082,.101,.006,2.82],[.232,.044,.058,.007,3.14159],[.238,.001,.001,.007,pi]]
 const tracks=rows[0].map((_,i)=>new T.SplineCurve(rows.map((r,j)=>new T.Vector2(j,r[i]))))
 const pos=[],uv=[],idx=[],rim=[],welt=[]
 for(let j=0;j<=48;j++){
  const t=j/48,[y,w,depth,z0,angle]=tracks.map(tr=>tr.getPoint(t).y)
  for(let i=0;i<=72;i++){
   const a=(i/36-1)*angle,f=Math.abs(i/36-1)
   const crease=(.009*sin(35*t+3*cos(a*2)+a)+.004*sin(64*t+a*4))*Math.exp(-((t-.21)**2)/.032)
   const radius=1+(crease+.0035*sin(a*8+t*4)+.003*cos(a*13-t*5))*(1-t)/.15
   const pt=V(w*sin(a)*radius,y+.004*sin(a*3)*(1-t),z0-depth*cos(a)*radius)
   pos.push(...pt.toArray())
   uv.push(.282+.419*f,.719-.098*t)
   if(!i)rim.unshift(pt)
   if(i===72)rim.push(pt)
   if(i===36)welt.push(pt)
   if(i&&j){const k=j*73+i;idx.push(k-74,k-1,k,k-74,k,k-73)}
  }
 }
 const geo=new T.BufferGeometry()
 geo.setIndex(idx);geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals()
 mesh(hats,geo,fabric)
 for(const [path,r] of [[rim,.006],[welt,.0025]]){
  const seam=new T.TubeGeometry(new T.CatmullRomCurve3(path),path.length*2,r,8)
  const st=seam.attributes.uv
  for(let i=0;i<st.count;i++)st.setXY(i,.32+.33*st.getX(i),.71+.012*st.getY(i))
  mesh(hats,seam,fabric)
 }
 for(let child of face.children)if(child.children.some(c=>c.geometry?.type==='TorusGeometry'))child.position.z-=.012
 }else{
 const [id,w,y,z,depth]=({0:[7,1.19,.011,.014,1.24],1:[5,1.15,-.007,.003,1.13],3:[9,1.12,-.009,.008,1.19]})[j]
 const cap=pals[id].root.clone()
 hats.add(cap);cap.scale.set(w,.96,depth);cap.position.set(0,y,z)
 }
 d.base=[]
 d.model.traverse(o=>{if(o===d.model||o.name&&o!==face&&o.isGroup)d.base.push([o,o.position.clone(),o.quaternion.clone()])})
}
guys.forEach(identity)
guys.forEach((g,i)=>{g.userData.summer=[];summerShirt(g,i)})
function season(s){warm=s;guys.forEach(g=>dress(g,s?'summer':'autumn'))}
function npc(x,z,col){
 const g=group(yard,x,0,z),skin=0xc38d70
 tailor(g,[[.43,.23,.17],[.78,.19,.15],[.98,.17,.13],[1.23,.21,.15],[1.31,.16,.12],[1.36,.06,.073]],tex('cotton',col))
 egg(g,0,1.446,0,.115,.155,.116,skin);egg(g,0,1.44,.115,.022,.033,.026,skin)
 for(let s of [-1,1]){
 egg(g,s*.045,1.47,.105,.012,.009,.008,coal);box(g,s*.042,1.497,.108,.053,.009,.01,coal).rotation.z=s*.28
 rod(g,[.17*s,1.23,0],[.263*s,.8,.094],.067,col,.05);egg(g,.263*s,.785,.096,.047,.083,.045,skin)
 rod(g,[.094*s,.69,0],[.107*s,.075,0],.083,coal,.062);egg(g,.11*s,.055,.067,.077,.057,.154,coal)
 }
 shadow(g,0,0,1,1);return g
}
// The clinic models have rigid legs and a single PNG atlas. Keep the GLB hierarchy
// intact, including HandR > Bag. Only the outer controller moves through the yard.
function clinicActor(name,x,z,yaw0,floor){
 const g=pal(modelNames.indexOf(name),yard),d=g.userData
 const node=n=>d.model.getObjectByName(n)
 g.name=name;g.position.set(x,0,z);g.rotation.y=yaw0;g.visible=false
 d.model.position.y=floor
 const atlas=node('Head').children[0].material
 // Retain a little diffuse fill on the original fabric and skin in the dark.
 atlas.emissiveMap=atlas.map;atlas.emissive.setScalar(name==='Nurse'?.18:.064)
 d.actions.Look.setLoop(T.LoopOnce,1);d.actions.Look.clampWhenFinished=true
 d.play('Idle',0)
 d.bag=node('Bag')
 d.last=g.position.clone();d.distance=0;d.nextLook=0;d.active=false
 d.feet=['R','L'].map(side=>{
 const leg=node('Leg'+side),contact=group(g,leg.position.x,floor+.004,.05)
 shadow(contact,0,0,.32,.49,0)
 // Hold the top of the shin beneath the hem while moving the shoe as one piece.
 const pos=leg.children[0].geometry.attributes.position
 return {leg,contact,baseY:leg.position.y,arm:node('Arm'+side),pos,rest:pos.array.slice()}
 })
 return g
}
const granny=clinicActor('Grandma',-4,1,pi/2,0),nurse=clinicActor('Nurse',33,49,pi,.022)
const edik=pal(8,yard)
edik.visible=false;edik.scale.set(.85,.96,.89);edik.position.set(21,0,-5.7);edik.userData.play('Idle')

function animateClinicActor(g){
 const d=g.userData
 if(!g.visible||zone!=='street'){d.active=false;return}
 const balcony=g.position.y>1
 if(d.bag)d.bag.visible=!balcony
 const travel=d.last.distanceTo(g.position)
 if(!d.active||travel>.45){
 d.active=true;d.nextLook=time+1.6;d.distance=0;d.last.copy(g.position)
 }
 if(d.current==='Look'&&d.actions.Look.time>=d.actions.Look.getClip().duration-.24){
 d.play('Idle',.24);d.nextLook=time+4.5
 }else if(d.current==='Idle'&&time>=d.nextLook)d.play('Look',.24)
 d.mixer.update(dt)
 if(g!==granny)return
 const step=d.last.distanceTo(g.position)
 d.last.copy(g.position)
 // One planted sole travels backwards exactly as far as the controller advances.
 const stride=.39
 d.distance=(d.distance+step)%(stride*2)
 d.motion=step>.0001?1:Math.max(0,(d.motion||0)-dt*6)
 const throwing=boss&&missile?clamp(1-(time-missile)/.48,0,1):0
 d.feet.forEach(({arm,contact,baseY,pos,rest},i)=>{
 const phase=(d.distance/stride+i+.5)%2
 const swing=Math.max(0,phase-1)
 const z=stride*((phase<1?1-phase:swing)-.5)*d.motion
 const lift=.066*sin(pi*swing)*d.motion
 if(d.motion||d.wasMoving){
 for(let k=0;k<pos.count;k++){
 const y=rest[k*3+1],weight=1-T.MathUtils.smoothstep(y+baseY,.12,.43)
 pos.setY(k,y+lift*weight);pos.setZ(k,rest[k*3+2]+z*weight)
 }
 pos.needsUpdate=true
 }
 contact.position.z=.05+z
 arm.rotation.x=z*.81-(i===1?throwing*1.52:0)
 })
 d.wasMoving=d.motion>0
}
const drinkers=[pal(6),pal(8)]
drinkers.forEach((g,i)=>{place(g,i?23.44:24.54,8.87,pi);seated(g)})
const kids=[2,0,1,4,3].map((j,i)=>{
 const source=pal(guys[j].userData.index,clinic);identity(source,j)
 seated(source)
 const g=source.userData.model.clone(),x=i%2?-1.42:1.42
 source.removeFromParent()
 clinic.add(g);g.position.set(x,g.position.y*.67+.047,4.8-i*2.73);g.rotation.y=x<0?pi/2:-pi/2;g.scale.setScalar(.67)
 g.getObjectByName('Head').scale.setScalar(1.23)
 shadow(clinic,x,g.position.z,1.23,1,.009)
 shadow(clinic,x-Math.sign(x)*.32,g.position.z,.54,.58,.012)
 return g
})
const arms=[-1,1].map(s=>{
 const g=group(cam,s*.23,-.27,-.47)
 rod(g,[s*.11,-.29,.43],[0,0,0],.085,0x33363e,.054)
 egg(g,0,.022,-.042,.065,.061,.092,0xc38963)
 for(let i=0;i<4;i++)egg(g,(i-1.5)*.026,.041,-.101,.02,.034,.032,0xd09975)
 return g
})
const shoes=group(cam)
for(let s of [-1,1]){rod(shoes,[s*.13,-1.57,-.21],[s*.12,-.87,-.085],.083,white,.108);rod(shoes,[s*.12,-.87,-.085],[s*.107,-.37,.39],.109,white,.115);egg(shoes,.13*s,-1.60,-.31,.1,.082,.18,0xd1d2d3)}
const moods=[0,0,0,0,0]
function act(g,j){
 const d=g.userData,{limbs,h,body}=d
 if(!g.visible||zone!=='street')return
 if(d.restore)for(let [o,p,q] of d.restore){o.position.copy(p);o.quaternion.copy(q)}

 const bench=d.pose==='sit'||d.pose==='bench'
 d.play(bench?'Bench':d.stride?'Walk':'Idle')
 d.mixer.update(dt*(d.stride?1.8:1))
 if(!d.restore)d.restore=d.base.map(([o])=>[o,V(),new T.Quaternion()])
 for(let [o,p,q] of d.restore){p.copy(o.position);q.copy(o.quaternion)}
 if(bench&&d.pose==='sit')seated(g)
 if(!bench&&(j===1||j===4)&&!d.stride){
 d.model.position.y=0
 for(const l of limbs){l.leg.rotation.x=0;l.shin.rotation.x=0}
 }
 if(!bench&&d.current!=='Bench'&&d.model.position.y<0)d.model.position.y=Math.min(0,d.model.position.y+dt*2)
 if(mode==='summer'||mode==='party'||mode==='ending'){
 const focus=speaker>=0&&speaker!==j?guys[speaker].position:position
 let look=Math.atan2(focus.x-g.position.x,focus.z-g.position.z)-g.rotation.y
 h.rotation.y+=clamp(Math.atan2(sin(look),cos(look)),-.62,.62)*(.34+.23*sin(time*1.1+j))
 }
 if(speaker===j){h.rotation.x+=.08*sin(time*6);h.rotation.y+=.23*sin(time*2)}

 const r=moods[j],pose=photo&&aimed(g),f=mode==='fight',eff=Math.max(0,(d.until||0)-time),u=sin(eff*pi/.54)

 body.rotation.z=.075*r*sin(time+j)
 if(mode==='caught'&&j===catchBy){h.rotation.set(.03,0,0)}
 else if(pose||mode==='wake'||mode==='hide')h.rotation.y=clamp(angle(g),-1,1)
 if(j===3&&mode==='hunt'&&d.peek){d.model.position.y-=.34;body.rotation.x=.52;for(let l of limbs){l.leg.rotation.x=-1.24;l.shin.rotation.x=1.67}}
 if(j===3&&r>.8&&mode==='party')h.rotation.x=.52
 for(const {arm,lower,leg,shin,s} of limbs){
 if(d.pass>time&&s===1){leg.rotation.x=-1.52*sin((d.pass-time)*pi/.45);continue}
 if(pose||mode==='timer'){
 let variant=(album.length+j)%3
 arm.rotation.x=-(.84+j*.22+r*.48);arm.rotation.z=s*(.25+j*.09+r*.5);lower.rotation.x=-.8+sin(time*4+j)*.31
 if(j===0&&s===1){lower.rotation.x=-1.9;arm.rotation.z=.92}
 if(j===1){arm.rotation.x=-2.6;arm.rotation.z=s*(.28+sin(time*6)*.32)}
 if(j===2){lower.rotation.x=-1.61;arm.rotation.x=s>0?-.92:0}
 if(j===3){arm.rotation.z=s*1.35;arm.rotation.x=-.56;lower.rotation.x=-1.87}
 if(j===4){arm.rotation.z=s*.07;arm.rotation.x=-.36;lower.rotation.x=-.25}
 if(variant===1&&s===1)arm.rotation.x-=.44
 body.rotation.z=.13*sin(j+variant)+.24*r*sin(time)
 if(j===3&&r>.8)arm.rotation.x=0
 }else if(f){
 arm.rotation.x=j===0?-.78:-.55;lower.rotation.x=j===0?-1.88:-1.22
 if(eff&&d.kick){if(s===1){leg.rotation.x=-1.93*u;shin.rotation.x=.23;body.rotation.z=-.42*u}}
 else if(eff){arm.rotation.x-=u*(s===1?1.26:.78);lower.rotation.x+=u*1.1}
 if(eff&&d.spin)body.rotation.y=tau*eff/.54;else body.rotation.y=0
 }else if(mode==='party'||mode==='ending'||warm){
 if(d.untilSip>time&&s===-1){
 let lift=clamp(Math.min((d.untilSip-time)*1.6,(time-d.pourTime)*1.6),0,1)
 arm.rotation.set(-.35-lift*.43,0,-.17);lower.rotation.set(-1.25-lift*.94,-.39,0)
 h.rotation.x=-lift*.19
 continue
 }
 if(j===2&&r>.7||j===4&&r>.65){arm.rotation.x=-1.74+.44*sin(5*time);arm.rotation.z=s*.7}
 if(j===0&&s===1&&sin(time)>.36){arm.rotation.x=-.49;lower.rotation.x=-2.09}
 if(warm&&bench){
 const breath=sin(time*2.15+j+s)
 arm.rotation.x+=.045*breath
 arm.rotation.z+=s*.025*breath
 if(j===3&&s===1)arm.rotation.z*=.79
 lower.rotation.x-=.05*breath
 }
 if(speaker===j&&s===-1)lower.rotation.x-=.33+.18*sin(time*5)
 if(j===1&&r>.52)body.rotation.x=.24*Math.abs(sin(4*time))
 }
 }
 if(warm)d.fitSummer?.()
}
const cigarettes=guys.map(g=>{
 const c=group(g.userData.limbs[0].hand);c.visible=false
 rod(c,[0,0,-.045],[0,0,.043],.005,white)
 egg(c,0,0,.045,.006,.006,.006,glow(0xfe6931))
 return c
})
// Solve shoulder and elbow in world space with a downward/outward elbow pole.
function gesture(g,i){
 const d=g.userData,cig=cigarettes[i]
 const here=g.visible&&mode==='ending'&&got&&!snow&&age<20*(i+1)
 cig.visible=(here||mode==='party'&&partyOn)&&[0,1,4].includes(i)&&!(d.untilSip>time)&&!d.stride&&((here?age:evening)+13*i)%56>45
 if(!here&&mode!=='party'||!(d.untilSip>time)&&!cig.visible)return
 const {arm,lower,hand}=d.limbs[0]
 const elapsed=cig.visible?((here?age:evening)+13*i)%56-45:time-d.pourTime
 const cycle=cig.visible?5.5:d.strong?3.7:17.5/3
 const u=clamp(Math.min(elapsed%cycle,cycle-elapsed%cycle)*.84,0,1)
 const lift=u*u*(3-2*u)
 const prop=cig.visible?cig:d.strong?served[i].cup:served[i].beer
 const lip=d.face.localToWorld(V(0,[-.004,-.008,-.018,-.015,-.009][i],.11))
 const axis=new T.Quaternion().setFromAxisAngle(V(1,0,0),cig.visible?0:-lift*(d.strong?1.09:1.41))
 const q=g.quaternion.clone().multiply(axis)
 const rim=cig.visible?V(0,0,-.045):V(0,d.strong?.059:.17,d.strong?-.034:0)
 const goal=lip.sub(rim.applyQuaternion(q))
 const rest=g.localToWorld(V(-.2,d.pose==='up'?1.01:.74,.37))
 const grip=rest.lerp(goal,lift)
 const off=V(-.014,-.055,.046)
 const target=grip.clone().sub(off.clone().applyQuaternion(g.quaternion))
 const shoulder=arm.getWorldPosition(V()),line=target.clone().sub(shoulder)
 const a=lower.position.length(),b=hand.position.length(),r=clamp(line.length(),Math.abs(a-b)+.001,a+b-.001)
 const dir=line.normalize(),pole=V(-.65,-1,.16).applyQuaternion(g.quaternion)
 pole.addScaledVector(dir,-pole.dot(dir)).normalize()
 const run=(a*a+r*r-b*b)/(2*r)
 const elbow=shoulder.clone().addScaledVector(dir,run).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-run*run)))
 function aim(node,child,to){
 const v=node.parent.worldToLocal(to.clone()).sub(node.position).normalize()
 node.quaternion.setFromUnitVectors(child.position.clone().normalize(),v)
 }
 aim(arm,lower,elbow);aim(lower,hand,target)
 hand.quaternion.copy(lower.getWorldQuaternion(new T.Quaternion())).invert().multiply(g.quaternion)
 prop.position.copy(hand.worldToLocal(grip))
 prop.quaternion.copy(axis)
}

// Millimetres in Head space, calibrated against the nine original portraits.
const lipFit=[[9,25],[8,21],[9,27],[-8,23],[-28,23],[0,20],[5,18],[6,22],[3,22]]
function fitSpeech(head,i){
 const [y,width]=lipFit[i],h=y*.001,w=width*.001,cx=i===2?.011:0
 head.updateWorldMatrix(true,true)
 const inv=head.matrixWorld.clone().invert(),ray=new T.Raycaster(),front=V(0,0,-1).transformDirection(head.matrixWorld)
 const surfaces=[]
 head.traverse(o=>{
 if(!o.isMesh||!o.geometry.attributes.position.count)return
 if(o.geometry.attributes.position.count===165&&o.material.color.getHex()===0x321619){o.visible=false;return}
 if(o.geometry.attributes.position.count>500)surfaces.push(o)
 })
 const depths=[]
 for(let j=0;j<=24;j++){
 ray.set(V(cx+w*(j/12-1),h,.23).applyMatrix4(head.matrixWorld),front)
 const hit=ray.intersectObjects(surfaces,false)[0]
 depths.push(hit?hit.point.applyMatrix4(inv).z:.092)
 }
 const jaw=[]
 for(const o of surfaces){
 const m=inv.clone().multiply(o.matrixWorld),down=V(0,-1,0).transformDirection(m.clone().invert())
 const pos=o.geometry.attributes.position.clone(),changes=[]
 for(let j=0;j<pos.count;j++){
 const p=V().fromBufferAttribute(pos,j).applyMatrix4(m)
 if(p.z<.033||p.y>h+.009||p.y<h-.073||Math.abs(p.x)>.056)continue
 const f=T.MathUtils.smoothstep(h-p.y,-.006,.008)*(1-T.MathUtils.smoothstep(h-p.y,.025,.073))*Math.exp(-(((p.x-cx)/.033)**2))
 changes.push([j,f])
 }
 if(!changes.length)continue
 if(i>=5)o.geometry=o.geometry.clone()
 const dst=o.geometry.attributes.position
 jaw.push(v=>{for(const [j,f] of changes){
 const a=v*f*.013
 dst.setXYZ(j,pos.getX(j)+down.x*a,pos.getY(j)+down.y*a,pos.getZ(j)+down.z*a)
 }dst.needsUpdate=true})
 }
 const gap=patch3(head,new T.MeshStandardMaterial({color:0x310f12,side:T.DoubleSide}),24,5,(u,v)=>{
 const arc=Math.sin(pi*u)**.73
 return [cx+(2*u-1)*w,(.002-.014*v)*arc,depths[Math.round(24*u)]+.002]
 })
 gap.position.y=h;gap.visible=false
 let prev=0
 return v=>{
 if(v===prev)return
 prev=v;gap.visible=v>.04;gap.scale.y=v
 for(const fn of jaw)fn(v)
 }
}
const voices6=[]
function bindVoice(g,i,name){
 const head=g.userData.h||g.getObjectByName('Head')
 voices6.push({name,animate:fitSpeech(head,i),g})
}
guys.forEach((g,i)=>bindVoice(g,i,crew[i]))
kids.forEach((g,i)=>{const k=[2,0,1,4,3][i];bindVoice(g,k,crew[k])})
bindVoice(drinkers[0],5,'Мужик');bindVoice(drinkers[1],6,'Второй')
bindVoice(edik,6,'Эдик');bindVoice(granny,7,'Бабушка');bindVoice(nurse,8,'Женщина')
let speechStart=0,words='',talker=''
function speak6(){
 const t=time-speechStart,k=Math.floor(t*13),ch=words[k]||''
 const intensity=/[аоуыиэяюёе]/i.test(ch)?1:/[а-я]/i.test(ch)?.46:.04
 const level=time>=until||!ch?0:intensity*(.80+.19*sin(t*31))
 for(const v of voices6){
 const active=v.name===talker&&v.g.visible&&(kids.includes(v.g)?zone==='lab':!guys.includes(v.g)||zone!=='lab')
 v.level=active?T.MathUtils.lerp(v.level||0,level,1-Math.exp(-dt*29)):0;v.animate(v.level)
 }
}
