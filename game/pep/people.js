const turn=0,names=['Миша','Пеп','Гусь','Дэк','Костян','Саня','Андрюха','Девушка']
function originalHead(body){
 const h=group(body)
 // Preserve basement portrait coordinates, including its original ear and cheek profile.
 const c=canvas2(1024,512),img=new Image(),skin=tex(new T.CanvasTexture(c.canvas))
 img.onload=()=>{
 let tmp=canvas2(160,200);tmp.drawImage(img,0,0);let raw=tmp.getImageData(0,0,160,200).data,out=c.createImageData(1024,512)
 for(let j=0;j<512;j++)for(let i=0;i<1024;i++){
 let a=(i/1023-.5)*2*pi,y=1704-306*j/511,[,[u,v],side,U,W]=pointHead(y,a),e=Math.hypot(U,W)
 let mix=T.MathUtils.smoothstep(side,.21,.76)*T.MathUtils.smoothstep(v,.16,.27)*(1-T.MathUtils.smoothstep(v,.88,.94))
 let beard=T.MathUtils.smoothstep(v+.29*Math.abs(u-.48),.765,.91),hair=1-T.MathUtils.smoothstep(v,.4+.32*(1-T.MathUtils.smoothstep(side,-.56,.12)),.48+.32*(1-T.MathUtils.smoothstep(side,-.56,.12)))
 let d=(i+j*1024)*4,n=4*(clamp(Math.round(159*u),0,159)+160*clamp(Math.round(199*v),0,199))
 for(let k=0;k<3;k++){
 const neck=T.MathUtils.smoothstep(y,1436,1474)
 let base=[177,105,78][k]*(1-.45*beard*neck)*(1-.69*hair*neck)
 if(k===0)mix*=neck
 if(e<1.1)base=[169,96,72][k]*(.79+.18*e)
 out.data[d+k]=(base*(1-mix)+raw[n+k]*mix*.94)*(1-.17*beard)+sin(i*41+j*73)*3
 }
 out.data[d+3]=255
 }
 c.putImageData(out,0,0);skin.map.needsUpdate=true
 };img.src=assets.face
 const face=patch3(h,skin,160,106,(u,v)=>{
 let [x,y,z]=pointHead(1398+306*v,(u-.5)*pi*2)[0];return [x+2.142,y-1.704,z+1.88]})
 const pos=face.geometry.attributes.position,rest=pos.clone()
 h.userData.speak=v=>{
 for(let j=0;j<pos.count;j++){let y=rest.getY(j);if(j>=19*161&&y<-.048&&rest.getZ(j)>.035)pos.setY(j,y-v*.007*Math.exp(-(((y+.069)/.029)**2)))}
 pos.needsUpdate=true}
 return h
}
// Keep the collar ring fixed to the torso while the jaw follows the head.
// The neck uses the same surface, UVs and lighting as the portrait.
function bindCollar9(h,portrait,pep){
 const geo=portrait.children[0].geometry,pos=geo.attributes.position
 const stride=pep?161:209,rows=pep?19:18
 const base=V(),target=V(),inverse=new T.Quaternion(),local=V()
 if(pep){
  for(let i=0;i<stride;i++){
   const a=(i/(stride-1)-.5)*2*pi
   const x=.068*sin(a),z=.062*cos(a)-.013
   const top=V().fromBufferAttribute(pos,rows*stride+i)
   for(let j=0;j<rows;j++){
    const t=j/rows,f=t*t*(3-2*t)
    pos.setXYZ(j*stride+i,x*(1-f)+top.x*f,-.177*(1-t)+top.y*t,z*(1-f)+top.z*f)
   }
  }
  geo.computeVertexNormals()
 }
 const original=pos.clone(),scale=portrait.scale.x,shift=portrait.position
 pos.setUsage(T.DynamicDrawUsage)
 const weight=Array.from({length:rows},(_,j)=>1-T.MathUtils.smoothstep(j,1,rows))
 h.userData.flex=()=>{
  inverse.copy(h.quaternion).invert()
  for(let j=0;j<rows;j++)for(let k=j*stride;k<(j+1)*stride;k++){
   base.fromBufferAttribute(original,k)
   target.copy(base).multiplyScalar(scale).add(shift).applyQuaternion(inverse).sub(shift).divideScalar(scale)
   local.copy(base).lerp(target,weight[j])
   pos.setXYZ(k,local.x,local.y,local.z)
  }
  if(!pep){pos.clearUpdateRanges();pos.addUpdateRange(0,rows*stride*3)}
  pos.needsUpdate=true
 }
}
function bindImported9(body,h,face){
 // Keep Kostyan's original portrait and deform only the upper collar of the imported mesh.
 const pos=body.geometry.attributes.position,neck=[],v=V()
 body.geometry.clearGroups()
 let start=0,skin=false
 for(let k=0;k<pos.count;k+=3){
  const above=Math.min(pos.getY(k),pos.getY(k+1),pos.getY(k+2))>.548
  if(above!==skin){if(k>start)body.geometry.addGroup(start,k-start,skin?1:0);skin=above;start=k}
  for(let j=k;j<k+3;j++)if(pos.getY(j)>.581)neck.push([j,V().fromBufferAttribute(pos,j),T.MathUtils.smoothstep(pos.getY(j),.581,.642)])
 }
 body.geometry.addGroup(start,pos.count-start,skin?1:0)
 body.material=[body.material,face]
 h.userData.flex=()=>{
  for(const [j,rest,f] of neck){
   v.copy(rest).sub(h.position).applyQuaternion(h.quaternion).add(h.position).lerp(rest,1-f)
   pos.setXYZ(j,v.x,v.y,v.z)
  }
  pos.needsUpdate=true
 }
}
// Converted Retro04 meshes preserve local joint origins and the GLB hierarchy.
function man(i){
 const [style,atlas,parts]=cast9[i]
 const fabric=tex(new T.TextureLoader().load(atlas));fabric.map.flipY=false;fabric.roughness=.91
 const face=fabric.clone();face.roughness=.69;face.emissiveMap=fabric.map;face.emissive.setHex(0x887567);face.emissiveIntensity=.58
 const nodes=parts.map(([name,pos,,attrs])=>{
 const geo=new T.BufferGeometry()
 for(const [k,val] of Object.entries(attrs)){
 const data=typeof atob==='function'?Uint8Array.from(atob(val),c=>c.charCodeAt(0)):Buffer.from(val,'base64')
 const f=new Float32Array(data.buffer,data.byteOffset,data.byteLength/4)
 geo.setAttribute({POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv'}[k],new T.BufferAttribute(f,k==='TEXCOORD_0'?2:3))
 }
 const obj=name==='Root'?new T.Group():new T.Mesh(geo,name==='Head'?face:fabric)
 obj.name=name;obj.position.fromArray(pos);return obj
 })
 parts.forEach(([, ,children],j)=>children.forEach(k=>nodes[j].add(nodes[k])))
 const g=nodes[0],get=n=>g.getObjectByName(n),body=get('Chest'),h=get('Head')
 stuff.add(g)
 if(i!==4){
  h.geometry=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([],3))
  const portrait=i===1?originalHead(h):portrait3(h,false,i===6?4:false,names[i].toLowerCase())
  portrait.scale.setScalar(i===5?1.06:i===2?1.015:1.04)
  if(i===1)portrait.position.set(0,.077,.003)
  else {
   portrait.userData.fitNeck()
   portrait.position.y-=h.position.y
  }
  const m=portrait.children[0].material
  m.userData.portrait=true
  m.emissiveMap=m.map;m.emissive.setHex(0x887567);m.emissiveIntensity=.76;m.roughness=.69
  h.userData.speak=portrait.userData.speak
  bindCollar9(h,portrait,i===1)
 }else bindImported9(body,h,face)
 const phones=group(h,0,.088,0),mobile=group(body,.126,.315,.38)
 for(let s of [-1,1])egg(phones,s*.098,-.018,0,.032,.057,.046,coal)
 mesh(phones,new T.TorusGeometry(.103,.012,8,32,pi),coal,0,.01,0).scale.y=1.34
 box(mobile,0,0,0,.081,.151,.012,coal);plane(mobile,0,0,-.007,.071,.138,glow(0xb4def7),pi)
 if(i===4||i===6){
 const glasses=group(h,0,i===6?-.015:0,i===6?.026:0)
 for(let side of [-1,1]){
 const ring=mesh(glasses,new T.TorusGeometry(.031,.0024,6,24),coal,.034*side,.083,.101)
 ring.scale.y=.74
 rod(glasses,[.064*side,.083,.101],[.085*side,.081,-.009],.002,coal)
 }
 rod(glasses,[-.008,.083,.101],[.008,.083,.101],.002,coal)
 }
 const limbs=['R','L'].map((side,j)=>{
 let part=n=>get(n+side),s=j?1:-1,arm=part('Arm'),lower=part('Elbow'),hand=part('Hand'),leg=part('Thigh'),shin=part('Shin'),foot=part('Foot')
 egg(lower,0,0,0,.048,.045,.045,plain([0,0x542a22,0x30292b,0x201e21,0x84959f,0x323234,0xb6aea7][i]))
 egg(shin,0,0,0,.069,.061,.071,0x262832)
 const palm=plain(0xb67e62)
 hand.material=palm
 hand.geometry=hand.geometry.clone()
 const palmVertices=hand.geometry.attributes.position
 for(let v=0;v<palmVertices.count;v++)palmVertices.setY(v,palmVertices.getY(v)*.72)
 egg(hand,0,-.017,0,.033,.038,.033,palm)
 for(let q=-1;q<=2;q++){
  const z=.016*q-.008,y=-.095+.005*Math.abs(q)
  egg(hand,0,y+.006,z,.0095,.024,.009,palm)
  egg(hand,-s*.005,y-.02,z,.0087,.016,.0084,palm).rotation.z=-s*.32
  egg(hand,s*.003,y-.025,z,.002,.006,.005,0xc49079)
 }
 egg(hand,-s*.027,-.058,.031,.013,.034,.013,palm).rotation.x=-.48
 return {s,arm,lower,hand,leg,shin,foot,y:leg.position.y}
 })
 dress9(i,body,limbs)
 g.scale.x=[1,1.08,.96,1,.97,1.18,1.03][i]
 g.userData={style,h,body,phones,mobile,limbs,i,pose:'sit',height:body.position.y,react:0}
 g.visible=false
 return g
}
const actors=names.slice(1,7).map((_,i)=>man(i+1)),host=actors[0]
function place(g,x,z,a,pose='sit'){g.visible=true;g.position.set(x,0,z);g.rotation.y=a;g.userData.pose=pose}
function animateMan(g,t,voice){
 const d=g.userData,{h,body,phones,mobile,limbs,i,pose}=d,play=pose==='play',talk=voice===i
 const up=d.stand??(pose==='up'?1:0),stride=d.stride||0
 const bob=.003*sin(t*2+i)+.013*Math.abs(stride)
 const lift=(d.height-.604)*(1-up)
 body.position.y=d.height-lift+bob
 phones.visible=play;mobile.visible=i===2&&phoneEnd>t
 const delta=Math.atan2(position.x-g.position.x,position.z-g.position.z)-g.rotation.y
 h.rotation.y=play&&!talk?.025*sin(t):clamp(Math.atan2(sin(delta),cos(delta)),-.62,.62)*(talk?.83:.3)+.052*sin(t+i)
 h.rotation.x=(play?.106:.067)+.023*sin(t*1.35+i)+(talk?.057*sin(t*15):0)
 if(i===1&&up===1&&['bath','break'].includes(stage)&&!walkers9.has(g)){
 const angle=Math.atan2(sin(delta),cos(delta))
 g.rotation.y+=clamp(angle,-.055,.055)
 h.rotation.y=clamp(angle,-.98,.98)
 h.rotation.x=clamp(Math.atan2(g.position.y+body.position.y+h.position.y+.08-position.y,Math.hypot(position.x-g.position.x,position.z-g.position.z)),-.41,.4)
 }
 h.userData.flex()
 h.userData.speak?.(talk?.76*Math.abs(sin(t*16)):0)
 const r=clamp(d.react-t,0,1.45),wave=sin(r*pi/1.45)
 for(const {arm,lower,hand,leg,shin,foot,s,y} of limbs){
 leg.position.y=y-lift+bob
 leg.rotation.set(-1.51*(1-up)+s*.51*stride,s*.125*(1-up),0,'YXZ')
 shin.rotation.x=1.49*(1-up)+Math.max(0,-s*stride)*.45
 foot.rotation.x=-leg.rotation.x-shin.rotation.x
 arm.rotation.x=up*(-.09-.34*s*stride)+(1-up)*(play?-.48:-.26)+.036*sin(t*2+i+s)
 arm.rotation.z=s*(.12*up-.22*(1-up));lower.rotation.x=up*(-.15)+(1-up)*(play?-1.35:-1.43)
 lower.rotation.z=-s*(.27-.18*up);hand.rotation.x=.21
 if(talk)lower.rotation.x-=.1*(1+sin(t*5+s))
 if(play)lower.rotation.x+=.029*sin(t*31+s)-(t<slamEnd?.55*Math.abs(sin((slamEnd-t)*7)):0)
 if(mobile.visible&&s>0)arm.rotation.x=-.95
 if(!r){d.win=false;d.slam=false}
 if(r&&d.win){arm.rotation.x-=2.02*wave;arm.rotation.z+=s*.42*wave;lower.rotation.x+=.6*wave}
 else if(r&&s<0)arm.rotation.x-=(d.slam?.73:.45)*wave
 }
}
place(host,4.43,4.55,0,'play')

const fist=group(cam,.16,-.19,-.37)
rod(fist,[0,-.16,.24],[0,0,0],.054,0xc18a6b,.04)
egg(fist,0,0,0,.056,.046,.069,0xc18a6b)
const cig=group(fist);rod(cig,[0,0,0],[-.105,.02,-.038],.006,white);egg(cig,-.103,.02,-.038,.007,.008,.006,glow(0xff6a28))
const gun=group(fist);box(gun,0,.042,0,.037,.119,.052,dark);box(gun,0,.115,-.069,.044,.053,.212,0x363438);rod(gun,[0,.1,0],[0,.1,-.078],.043,iron)
fist.visible=false
