const yard=group(scene),land=group(yard),summer=group(yard),autumn=group(yard),gaz=group(scene,64,0,6),clinic=group(scene,144,0,0),entry=group(scene,175,0,0)
const tau=2*pi,position=cam.position,rand=Math.random
let seed=4116
function R(){return (seed=seed*16807%2147483647)/2147483647}
function ob(x,z,w,d,zone='street',low=false){blocks.push({x,z,w,d,zone,low})}
const detailBatches=[]
function batch(root){
 const bins=new Map()
 const rods=new Map()
 root.traverse(o=>{
 if(o.geometry?.type==='CylinderGeometry'){
 const p=o.geometry.parameters,k=Math.round(20*p.radiusTop/p.radiusBottom)
 if(!rods.has(k))rods.set(k,new T.CylinderGeometry(k/20,1,1,10))
 o.geometry=rods.get(k);o.scale.multiply(V(p.radiusBottom,p.height,p.radiusBottom))
 }
 })
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert()
 root.traverse(o=>{if(o.isMesh){const chunk=root===canopy||o.geometry===sphere||root===land&&o.geometry.type==='CylinderGeometry'
 const k=o.geometry.uuid+o.material.uuid+(chunk?'@'+Math.floor(o.matrixWorld.elements[12]/30)+','+Math.floor(o.matrixWorld.elements[14]/30):'');if(!bins.has(k))bins.set(k,[]);bins.get(k).push(o)}})
 for(let a of bins.values())if(a.length>1){
 const g=new T.InstancedMesh(a[0].geometry,a[0].material,a.length)
 a.forEach((o,j)=>{g.setMatrixAt(j,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));o.removeFromParent()});root.add(g)
 if(root===canopy||root===land){
 g.computeBoundingSphere()
 const bounds=g.boundingSphere.clone().applyMatrix4(root.matrixWorld)
 const geo=g.geometry.type
 if(bounds.radius<30&&(geo==='CylinderGeometry'||geo==='SphereGeometry'||root===canopy)){
 detailBatches.push({g,bounds,limit:geo==='SphereGeometry'?21:root===canopy?54:42})
 }
 }
 }
 root.traverse(o=>{o.updateMatrix();o.matrixAutoUpdate=false;if(o.isMesh&&o.material!==shadeM){o.receiveShadow=true;o.castShadow=!o.material.transparent&&(o.geometry.type!=='PlaneGeometry'||o.material.alphaTest>.1)}})
}
function grit(bg,s,x=3,y=3){
 return tex(painted(c=>{c.fillStyle=bg;c.fillRect(0,0,512,512)
 for(let i=0;i<55000;i++){c.fillStyle=R()<.5?'#36261630':'#f9eddb30';let r=1+R()**9*s;c.fillRect(512*R(),512*R(),r,.6*r)}
 }),0xffffff,x,y)
}
const winter=group(yard),seasonalSurfaces=[]
function grain(base,contrast,wide=1,high=1,cracks=false){
 const map=painted(c=>{
 c.fillStyle=base;c.fillRect(0,0,512,512)
 for(let n=0;n<2500;n++){
 let x=R()*512,y=R()*512,r=R()*21
 c.fillStyle=R()<.6?'#35240d0b':'#f3d9b308';c.beginPath();c.ellipse(x,y,r,r*.75,0,0,tau);c.fill()
 }
 const a=c.getImageData(0,0,512,512)
 for(let i=0;i<a.data.length;i+=4){let l=(R()-.5)*contrast;for(let j=0;j<3;j++)a.data[i+j]+=l}
 c.putImageData(a,0,0)
 if(cracks)for(let i=0;i<8;i++){let x=R()*512,y=R()*512;c.beginPath();c.moveTo(x,y);for(let n=0;n<23;n++)c.lineTo(x+=R()*7-2,y+=R()*10-4);c.strokeStyle='#28242577';c.lineWidth=.9;c.stroke()}
 })
 return tex(map,0xffffff,wide,high)
}
const concrete=grit('#bdb7a7',9),road=grain('#747273',48,22,1,true),grass=grain('#66723c',97,59,48),bark=tex(painted(c=>{
 c.fillStyle='#594637';c.fillRect(0,0,512,512)
 for(let i=0;i<7100;i++){let x=R()*512,y=R()*512;c.strokeStyle=R()<.55?'#211d1a51':'#ceae8651';c.lineWidth=R()*4;c.beginPath();c.moveTo(x,y);c.lineTo(x+R()*7-3,y+R()*65);c.stroke()}
}),white,1,2),metal=0x343936,teal=0x3c867f,red=0xa53727,navy=0x255e95,sand=grain('#8b795f',69,3,2,true),glass=new T.MeshStandardMaterial({color:0x263646,roughness:.22}),lit=glow(0xffcb80),windows=glow(0x687784)
const sun=new T.DirectionalLight(0xffe6b3,2.4),skyLight=new T.HemisphereLight(0xfff9ef,0x92755f,1.52)
scene.add(sun,sun.target,skyLight);renderer.shadowMap.enabled=!laptop;renderer.shadowMap.type=T.PCFSoftShadowMap;sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:115});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;sun.shadow.bias=-.00015
const sky=mesh(scene,new T.SphereGeometry(160,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:new T.Color()},rim:{value:new T.Color()}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top,rim;varying vec3 v;void main(){vec3 n=normalize(v);gl_FragColor=vec4(mix(rim,top,smoothstep(0.,.67,n.y)),1.);\n#include <colorspace_fragment>\n}'}))
const torch=new T.SpotLight(0xfff6d8,0,28,.48,.52,1.1);cam.add(torch,torch.target);torch.target.position.z=-1
const pool=[0,1,2].map(()=>{let l=new T.PointLight(0xffbd66,0,15,1.45);scene.add(l);return l}),lamps=[]
const bulb=glow(0xffcb80)
function lamp(x,z){lamps.push([x,4.6,z]);box(land,x,2.55,z,.11,5.1,.11,metal);box(land,x,5,z-.53,.11,.08,1.1,metal);egg(land,x,4.91,z-1,.21,.091,.35,bulb)}
for(let x=6;x<90;x+=15)lamp(x,4)
for(let z=18;z<58;z+=14)lamp(86,z)
flat(land,43,-.033,16,210,165,grass)
function street(x,z,w,d,a=0){
 const g=group(land,x,0,z);g.rotation.y=a
 flat(g,0,0,0,w,d,road)
 for(let k of [-1,1])for(let i=0;i<w;i+=2)box(g,i-w/2+1,.023,k*d/2,1.98,.095,.16,concrete)
}
const pathMat=grain('#908b80',46,19,1,true)
function patch(x,z,w,d,y=.006,m=road){
 const surface=m.clone();surface.map=m.map.clone();surface.map.repeat.set(w/4,d/4);surface.map.needsUpdate=true
 seasonalSurfaces.push([surface,surface.map,m]);return flat(land,x,y,z,w,d,surface)
}
patch(47,.45,100,5.25)
patch(89.5,26,5.7,53,.008)
patch(-2,3,5.6,64,.009)
patch(90,-13,4.7,28)
patch(28,-29,175,8)
patch(109,-1,40,4.7,.009)
patch(104,-14,5.6,22,.011)
patch(106,-14,40,5.8,.012)
patch(107,-17.8,38,1.8,.013,pathMat)
patch(107,-10.3,38,1.4,.013,pathMat)
for(let i=0;i<7;i++){
 box(land,109+i*3,2,-6,2.96,4,5,concrete)
 box(land,109+i*3,1.53,-3.47,2.77,3,.1,i%2?teal:metal)
}
for(let s of [-1,1])for(let i=0;i<4;i++){
 let y=2.24+i*2.88
 box(land,-.125,y,-13+s*2,.09,1.71,1.81,white)
 box(land,-.185,y,-13+s*2,.06,1.59,1.66,glass)
 box(land,-.23,y,-13+s*2,.034,1.59,.05,white)
}
box(land,-.14,.66,-13,.09,1.32,10,teal)

patch(86.7,46.6,11.4,11,.012)
patch(39,7.88,77,1.58,.011,sand)
patch(66,6,20,6,.02,sand);patch(80,26,10,19,.012,sand)
patch(42,-2.61,84,.87,.018,pathMat)
patch(93.25,25,.99,51,.018,pathMat)
for(let i=0;i<84;i++){
 box(land,i+.5,.039,-2.16,.986,.103,.119,concrete)
 box(land,i+.5,.038,3.11,.987,.11,.119,concrete)
 if(i<52)box(land,92.4,.04,i+.5,.125,.11,.98,concrete)
}
const facade=grain('#c2bfb4',22),pale=grain('#b8afa0',21)
const paneStyles=Array.from({length:7},(_,i)=>tex(painted(c=>{
 c.fillStyle=['#354451','#4c5a62','#42505a','#2a343a','#343948','#bd8751','#dba664'][i];c.fillRect(0,0,512,512)
 for(let j=0;j<512;j++){c.fillStyle='rgba(232,223,204,'+((.14+.09*sin(j*.14))*(j<90||j>388?1:.21))+')';c.fillRect(j,0,1,512)}
 for(let j=0;j<8;j++){c.fillStyle='#191e2222';c.fillRect(R()*512,425+R()*66,60,95)}
})))
function house(x,z,a,count=6,pink=false,floors=pink?3:5){
 const h=group(land,x,0,z);h.rotation.y=a
 for(let k=0;k<count;k++){
 const g=group(h,7+14*k,0,0)
 box(g,0,(floors*2.88+.8)/2,-5.12,14,floors*2.88+.8,10,facade);box(g,0,.65,-.07,14,1.3,.14,pink?0x706963:teal)
 box(g,0,floors*2.88+.85,-4.95,14,.18,10.6,metal)
 for(let j=0;j<floors;j++){
 const y=2.28+j*2.88
 for(let i=-2;i<=2;i++){
 let u=i*2.78
 box(g,u,y,-.066,2.758,2.849,.1,pink&&j>=1?0xa64c53:(k+j)%3?facade:pale)
 if(!i&&!j)continue
 box(g,u,y,0,1.68,1.56,.09,white)
 box(g,u,y,.051,1.51,1.39,.025,paneStyles[Math.floor(R()*7)])
 box(g,u-.21,y,.073,.06,1.42,.04,white);box(g,u,y+.38,.08,1.52,.045,.04,white)
 box(g,u,y-.78,.11,1.76,.08,.23,concrete)
 if(!j)for(let l=-3;l<=3;l++)box(g,u+.21*l,y,.14,.026,1.44,.035,metal)
 if(j&&Math.abs(i)===1){
 let col=R()<.5?white:0x716458
 box(g,u,y-1,.52,2.72,.19,1.25,concrete)
 box(g,u,y-.5,1.05,2.62,.92,.11,col)
 for(let t of [-1,1])box(g,u+t*1.27,y-.52,.5,.08,.95,1,col)
 if((R()<.79||pink)&&!(pink&&k===1&&i===-1&&j===2)){
 box(g,u,y+.75,1,2.6,1.56,.1,glass)
 for(let t=-2;t<=2;t++)box(g,u+t*.63,y+.75,1.1,.046,1.65,.05,col)
 box(g,u,y+1.53,.52,2.72,.11,1.19,col)
 }
 }
 }
 }
 box(g,0,1.32,.08,1.5,2.64,.15,metal)
 box(g,0,2.86,.68,2.7,.14,1.5,concrete)
 for(let t=0;t<3;t++)box(g,0,.075+t*.15,1.26-.36*t,2.3,.15,.4,concrete)
 plane(g,.01,2.25,.17,.4,.19,label(''+(k+1),'#293d53','white',93))
 box(g,.45,1.32,.21,.08,.31,.06,iron);box(g,-.91,1.6,.12,.17,.32,.1,metal)
 box(g,6,floors*1.44,.105,.1,floors*2.88,.11,iron)
 for(let s of [-1,1]){
 box(g,1.05*s,1.4,.24,.25,2.77,.6,pink?0xcaaa88:0xe3aa71)
 box(g,s*4,.65,.02,.67,.34,.19,metal)
 for(let n=0;n<5;n++)box(g,s*4-.29+n*.14,.65,.129,.026,.35,.05,iron)
 }
 box(g,0,2.6,.24,.52,.09,.26,lit)
 box(g,-.91,1.68,.176,.12,.064,.02,glow(0xa6da77))
 for(let i=0;i<12;i++)box(g,-.96+i%3*.05,1.6-.046*Math.floor(i/3),.181,.028,.026,.019,iron)
 if(!pink)patch(x+(7+14*k)*cos(a)+2.5*sin(a),z-(7+14*k)*sin(a)+2.5*cos(a),a===0?2.36:5,a===0?5:2.36,.021,pathMat)
 ;box(g,0,3.54,.18,14,.089,.09,0xb39351)
 }
}
house(0,-8,0);house(99,3.5,-pi/2,3);house(-15,22,pi/2,3,true);house(-15,22,pi,2,true)
house(-32,-40,0,5,false,9);house(53,-39,0,6,false,9)
house(126,116,pi,7);house(39,77,pi,6)
patch(-10,1,10,32,.012)
patch(-2,31,37,4,.013)
patch(86,53,29,1.6,.018,pathMat)
ob(42,-8,84,1);ob(99,30,1,66)
function rail(x,z,n,h=2.19,a=0,color=metal){
 let g=group(land,x,0,z);g.rotation.y=a
 for(let k=0;k<=n;k+=h>1?.185:2)box(g,k,h/2,0,.03,h,.03,color)
 for(let y of [.29,h-.18])box(g,n/2,y,0,n,.045,.045,color)
 for(let k=0;k<=n;k+=3)box(g,k,h/2,0,.067,h+.08,.067,color)
 ob(x+n/2*cos(a),z-n/2*sin(a),Math.abs(n*cos(a))+.08,Math.abs(n*sin(a))+.08,'street',h<1)
}
rail(0,10,32.52);rail(33.48,10,39.52);rail(73,10,50,2.2,-pi/2);rail(0,10,50,2.2,-pi/2);rail(0,60,73)
rail(-5,22,42,1.8,pi/2,0x763528)
rail(73,55,26,2)
box(land,76,1,55,2.6,2,.14,0x8c322a)
for(let s of [-1,1]){
 rod(land,[33+.48*s,2.18,10],[33+.21*s,1.48,10],.021,metal)
 rod(land,[33+.47*s,.2,10],[33+.29*s,.45,10],.024,metal)
}
for(let n=0;n<3;n++)box(land,33,.12+n*.066,10,1,.047,.044,metal)
for(let n=0;n<4;n++){box(land,81+n*4,.55,59,2,1.1,2,[red,navy,teal,white][n]);mesh(land,new T.ConeGeometry(1.7,1,4),navy,81+n*4,1.55,59)}

for(let z of [15.3,25.9])rail(85.57,z,8.35,.86,-pi/2,0x939999)
rail(56,3.52,4,.8,0,navy);rail(64,3.52,10,.8,0,navy)
box(land,-4.94,1.35,1,.22,.46,.24,metal);plane(land,-4.81,1.4,1,.19,.12,label('41','#131413','#ff5127'),pi/2)
for(let i=0;i<15;i++)box(land,20+i*3,3.7,55,2.99,7.45,8,pale)
const hospital=glow(0x39464d)
for(let j of [1,4])for(let x=21;x<64;x+=3){
 box(land,x,j+1,50.9,1.94,1.9,.2,white);box(land,x,j+1,50.77,1.8,1.74,.08,hospital);box(land,x,j+1,50.7,.062,1.74,.05,metal)
}
box(land,33,1.42,50.6,2.1,2.9,.34,metal);plane(land,33,3.1,50.35,3.75,.65,label('ЛАБОРАТОРИЯ','#2a565a','#fcf1ce'),pi)
patch(33,30.4,2.48,41,.022,pathMat)
box(land,33,3.64,50,4,.2,2.1,concrete)
box(land,33,2.81,50.2,1.1,.12,.19,lit)
function bench(x,z,a=pi){
 const g=group(land,x,0,z);g.rotation.y=a
 const paint=tex('oak',z<0?0xcad3c6:0x679cec)
 for(let i=0;i<4;i++)box(g,0,.406,.096*i-.144,2.37,.048,.091,paint)
 for(let i=0;i<3;i++)box(g,0,.563+i*.143,-.188,2.37,.123,.048,paint)
 for(let s of [-1,1]){
 box(g,s*.97,.45,-.22,.046,.908,.05,metal)
 box(g,s*.97,.19,.15,.046,.39,.048,metal)
 box(g,s*.97,.35,0,.05,.058,.45,metal)
 for(let i=0;i<3;i++)egg(g,s*.97,.563+i*.143,-.159,.012,.012,.008,iron)
 }
 shadow(g,0,0,3.8,1.38,.029);ob(x,z,2.37,.43,'street',true)
}
bench(24,8.94);bench(52,9);bench(80,34);for(let i=0;i<6;i++){
 let x=7+14*i
 bench(x+2.55,-4.18,0)
 patch(x+2.53,-4.18,2.67,.88,.015,pathMat)
 for(let k=0;k<11;k++){
 let a=x-5.8+k*.39
 for(let j=0;j<6;j++){
 const arc=t=>[a+.19*cos(t),.27+.24*sin(t),-3.18]
 rod(land,arc(j*pi/6),arc((j+1)*pi/6),.015,0x5a8471)
 }
 box(land,a+.19,.14,-3.18,.025,.28,.025,teal)
 }
 ob(x-3.85,-3.18,4.35,.04,'street',true)
}
for(let x of [26.16,50,73]){rod(land,[x,0,9],[x,.64,9],.19,x===26.16?navy:x%2?navy:red,.23);egg(land,x,.64,9,.21,.01,.21,coal);ob(x,9,.4,.45,'street',true)}
function shelter(g){
 for(let x of [-1,1])for(let z of [-1,1]){box(g,x*1.6,1.1,z*1.25,.14,2.3,.14,z>0?red:teal);for(let y of [.12,.36,1.92])box(g,x*1.6,y,z*1.25,.18,.1,.18,navy)}
 for(let s of [-1,1]){
 box(g,0,2.42,.77*s,3.67,.11,1.72,navy).rotation.x=.39*s
 for(let i=-13;i<=13;i++)box(g,.132*i,2.5,.77*s,.045,.036,1.72,0x447cb2).rotation.x=.39*s
 box(g,0,.46,s,3.17,.085,.48,navy);box(g,0,.19,s,2.8,.09,.08,red)
 }
 box(g,0,.76,0,2.47,.085,.68,oak);for(let i of [-1,1])box(g,i,.38,0,.12,.76,.35,teal)
 shadow(g,0,0,6,4,.038)
}
shelter(gaz);ob(64,6,3.25,2.5,'hut',true)
for(let s of [-1,1])for(let k of [-1,1])box(autumn,64+s*1.6,.036,6+k*1.25,.19,.098,.19,0x85482d)
const swings=[]
for(let [x,z] of [[68.3,6],[78,21]]){
 for(let s of [-1,1])for(let k of [-1,1])rod(land,[x+s,0,z+k],[x+s,2.5,z],.05,navy)
 box(land,x,2.5,z,2.2,.11,.11,navy)
 let g=group(yard,x,2.5,z);swings.push(g)
 for(let s of [-1,1])box(g,s*.35,-1,0,.03,2,.03,metal)
 box(g,0,-2,0,.82,.08,.36,red)
}
const carousel=group(yard,80,0,26)
rod(carousel,[0,.1,0],[0,.25,0],1.45,red)
for(let i=0;i<4;i++){let g=group(carousel);g.rotation.y=i*pi/2;box(g,0,.6,.87,.82,.08,.39,navy);box(g,0,.46,.87,.1,.5,.11,metal);box(g,0,.82,1.08,.82,.37,.09,teal)}
ob(80,26,2.7,2.7,'street',true)
for(let k of [-1,1])for(let s of [-1,1])box(land,78+k,.99,30+s,.085,2,.086,teal)
mesh(land,new T.ConeGeometry(1.95,1,4),0xf1ad25,78,2.46,30).rotation.y=.785
box(land,78,1.28,30,2,.13,2,navy);box(land,80.47,.7,30,3.3,.15,.72,red).rotation.z=-.37
ob(78,30,2,2)
const carBodies=new Map(),tyre=new T.TorusGeometry(.261,.082,8,24),rimGeo=new T.TorusGeometry(.192,.018,6,24)
const autoGlass=new T.MeshPhysicalMaterial({color:0x47617b,transparent:true,opacity:.57,roughness:.16,side:T.DoubleSide,depthWrite:false})
const reflection=painted(c=>{
 const grad=c.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#85a7b3');grad.addColorStop(.46,'#ffecbb');grad.addColorStop(.54,'#535042');grad.addColorStop(1,'#27282a');c.fillStyle=grad;c.fillRect(0,0,512,512)
 for(let i=0;i<80;i++){let x=R()*512,y=140+R()*90;c.fillStyle='#19271edd';c.fillRect(x,y,3,259-y);c.beginPath();c.arc(x,y,R()*22,0,tau);c.fill()}
})
reflection.mapping=T.EquirectangularReflectionMapping;reflection.colorSpace=T.SRGBColorSpace
autoGlass.envMap=reflection
const parked=[]
function car(p,x,z,c,a=0,type=0){
 const g=group(p,x,0,z);g.rotation.y=a
 const paint=new T.MeshStandardMaterial({color:c,roughness:.24,metalness:.47,envMap:reflection,envMapIntensity:.93})
 const back=[-1.37,-1.89,-1.96][type],nose=type===1?1.51:1.26,h=[1.43,1.52,1.62][type],roof=type===0?- .94:-1.78
 if(!carBodies.has(type)){
 let s=new T.Shape()
 s.moveTo(-2.11,.34);s.lineTo(-2.11,.79);s.lineTo(back,.935);s.lineTo(nose,.91);s.lineTo(2.07,.77);s.lineTo(2.09,.34)
 for(let k of [1,-1]){s.lineTo(k*1.35+.431,.34);s.absarc(k*1.35,.34,.431,0,pi,false)}
 s.closePath()
 carBodies.set(type,new T.ExtrudeGeometry(s,{depth:1.59,bevelSegments:3,bevelThickness:.063,bevelSize:.054,curveSegments:9}))
 }
 mesh(g,carBodies.get(type),paint,0,0,-.795)
 shadow(g,0,0,6.1,2.85,.029)
 box(g,0,.33,0,3.98,.14,1.41,coal)
 const front=.57
 const joints=plain(0x282b30)
 for(let side of [-1,1]){
 
 for(let k of [-1,1]){
 box(g,side*2.165,.707,.564*k,.009,.104,.175,side>0?0xd4cfaf:0xe54622)
 box(g,side*2.169,.697,.691*k,.009,.129,.012,metal)
 for(let u=0;u<8;u++)box(g,side*2.171,.706,(.49+u*.026)*k,.006,.136,.006,0xa69b82)
 }
 box(g,side*2.16,.582,0,.018,.02,1.57,joints)
 box(g,side*2.18,.377,0,.034,.028,1.43,iron)
 for(let k of [-1,1]){
 mesh(g,new T.TorusGeometry(.367,.026,5,20,pi),paint,side*1.35,.344,k*.864)
 box(g,-.15,.569,k*.872,1.47,.03,.021,joints)
 box(g,-.111,.384,k*.874,1.74,.063,.029,paint)
 box(g,k*.89,.737,side*.872,.013,.32,.018,joints)
 }
 }
 for(let k of [-1,1]){
 rod(g,[.7,.98,k*.57],[1.16,.971,k*.27],.012,coal)
 box(g,.18,.873,k*.88,.123,.039,.035,metal)
 }

 box(g,(roof+front)/2,h,0,front-roof+.04,.066,1.48,paint)
 box(g,0,.96,0,1.21,.07,1.6,coal)
 for(let s of [-1,1]){
 let b=s===1?nose:back,t=s===1?front:roof
 const wind=box(g,(b+t)/2,(h+.94)/2,0,.025,Math.hypot(t-b,h-.94),1.49,autoGlass)
 wind.rotation.z=Math.atan2(b-t,h-.94)
 box(g,2.124*s,.426,0,.094,.145,1.69,coal)
 box(g,s*2.15,.697,0,.04,.192,.77,metal)
 for(let j=0;j<4;j++)box(g,s*2.174,.614+j*.042,0,.014,.013,.78,iron)
 box(g,s*2.18,.534,0,.018,.104,.475,white)
 for(let k of [-1,1]){
 rod(g,[b,.92,.808*k],[t,h,k*.72],.046,paint)
 box(g,2.139*s,.716,.602*k,.046,.179,.379,s===1?white:red)
 box(g,2.164*s,.703,.773*k,.018,.149,.081,0xe29e45)
 let wx=s*1.35,wz=k*.817
 mesh(g,tyre,0x151619,wx,.343,wz)
 mesh(g,rimGeo,iron,wx,.343,k*.897)
 rod(g,[wx,.343,k*.788],[wx,.343,k*.89],.195,metal)
 for(let j=0;j<5;j++)box(g,wx+.092*cos(j*tau/5),.343+.092*sin(j*tau/5),k*.902,.171,.035,.017,iron).rotation.z=j*tau/5
 egg(g,wx,.343,k*.92,.062,.062,.019,iron)
 shadow(g,wx,wz,.89,.54,.028)
 box(g,.45*s,1.075,.394*k,.164,.414,.48,coal).rotation.z=.16
 egg(g,.42*s,1.29,.394*k,.084,.093,.149,coal)
 box(g,s*.57-.32,.833,k*.873,.18,.033,.036,metal)
 }
 let shape=new T.Shape();shape.moveTo(back,.94);shape.lineTo(roof,h);shape.lineTo(front,h);shape.lineTo(nose,.94);shape.closePath()
 mesh(g,new T.ShapeGeometry(shape),autoGlass,0,0,s*.77)
 box(g,-.24,(h+.94)/2,s*.778,.092,h-.91,.082,metal)
 box(g,-.24,.655,s*.874,.012,.55,.013,metal)
 box(g,0,.95,s*.842,2.69,.035,.047,iron)
 egg(g,.888,1.01,s*.934,.122,.069,.132,paint)
 box(g,.84,1.022,s*.97,.032,.091,.171,glass)
 }
 if(p===land){
 let u=Math.abs(cos(a)),v=Math.abs(sin(a))
 ob(x,z,4.36*u+1.85*v,4.36*v+1.85*u,'street',true)
 parked.push(blocks[blocks.length-1])
 const cap=egg(winter,x,h+.048,z,(front-roof)*.62,.095,.815,0xc3cdd5)
 cap.rotation.y=a;cap.position.x+=cos(a)*(roof+front)/2;cap.position.z-=sin(a)*(roof+front)/2
 }
 return g
}
const paints=[0x92ad3a,0x282e37,0xccc6b9,0x87322c,0x254375,0x8c939a,0x39464d]
;[8,14.4,20.4,29.3,36.4,43,48.5,54,78,83.5].forEach((x,i)=>car(land,x,2.04,paints[i%7],i%3?0:pi,[1,2,0][i%3]))
for(let [x,z,a,t,i] of [[85,43,1.46,0,4],[82.4,44,1.5,1,1],[87.6,43.8,1.58,2,6],[91.3,37,-1.57,0,5],[91.3,26,1.57,0,6],[91.3,19,1.57,2,1],[-3.63,-7,-1.57,0,5],[-10,7,0,0,2],[-10,-6,0,1,3],[88,-15,1.57,0,4],[96,-26,0,1,5],[72,-27,0,0,4],[-1,24,1.57,0,2]])car(land,x,z,paints[i],a,t)
const patrol=car(yard,-20,-1.3,0xe2e1d7)
for(let s of [-1,1]){box(patrol,0,.65,.901*s,3.98,.196,.03,navy);box(patrol,0,1.58,s*.36,.22,.145,.63,glow(s>0?0xfd2533:0x2559ff))}
patrol.visible=false
const foliage=tex(painted(c=>{
 for(let i=0;i<2400;i++){
 const a=R()*tau,r=R()**.55*(180+31*sin(7*a)+25*cos(11*a)+R()*28),l=83+R()*171
 c.fillStyle='rgb('+l+','+l+','+l+')';c.beginPath();c.ellipse(256+r*cos(a),256+r*sin(a),4+R()*7,2+R()*4,a*4,0,tau);c.fill()
 }
}),0x79a33d);foliage.alphaTest=.45
const canopy=group(yard),tuft=new T.PlaneGeometry(1,1)
const leaves=[foliage,foliage.clone(),foliage.clone(),foliage.clone()]
const silverBark=bark.clone();silverBark.color.setRGB(3.2,3.8,4.2)
const timber=new T.CylinderGeometry(.56,1,1,6,1,true)
function branch(g,u,v,r,m){
 let b=mesh(g,timber,m);b.position.lerpVectors(u,v,.5);b.scale.set(r,u.distanceTo(v),r)
 b.quaternion.setFromUnitVectors(V(0,1,0),v.clone().sub(u).normalize())
}
function cluster(x,y,z,r,m){
 const o=mesh(canopy,tuft,m,x,y,z);o.scale.set(r*(1+R()*.38),r,1);o.rotation.set(R()*.97,R()*pi,R()*2)
}
function bush(x,z,r=1){
 for(let i=0;i<5;i++)cluster(x+R()*.4,.47*r,z+R()*.4,r*1.39,leaves[1+i%3])
}
function tree(x,z,h=1,solid=true){
 const m=R()<.22?silverBark:bark,a=R()*tau,r=(.17+R()*.163)*h
 const p=V(x,0,z),mid=V(x+.48*sin(a),h*(2+R()*2),z+.53*cos(a))
 branch(land,p,mid,r,m)
 const leafMat=leaves[Math.floor(R()*4)]
 for(let k=0;k<6;k++){
 let t=k*2.39+a,spread=h*(1.24+R()*1.97)
 const end=V(x+cos(t)*spread,mid.y+(2+R()*4)*h,z+sin(t)*spread)
 const fork=mid.clone().lerp(end,.51);fork.y+=.46
 branch(land,mid,fork,r*.44,m);branch(land,fork,end,r*.26,m)
 for(let j=0;j<3;j++){
 let tip=end.clone().add(V(sin(j*2+t)*h,(R()*1.6-.42)*h,cos(j*2+t)*h))
 branch(land,fork,tip,r*.115,m)
 branch(land,tip,tip.clone().add(V(R()-.5,R(),R()-.5)),.018,m)
 cluster(tip.x,tip.y,tip.z,3.64*h,leafMat)
 }
 }
 shadow(land,x,z,4,3,.019)
 if(solid)ob(x,z,r*1.8,r*1.8)
}
for(let x of [2,10,16,20.7,27,31,37,43,48,53,70,75,82])tree(x,4.7+R(),.99+R()*.46)
for(let i=0;i<6;i++){
 const x=i*14
 tree(x+2+R(),-5,.91+R()*.39)
 for(let j=0;j<15;j++){
 let u=x+R()*14
 if(Math.abs(u-x-7)>1.95)bush(u,-6.4+R()*1.2,.73+R()*.59)
 }
 for(let j=0;j<48;j++)egg(canopy,x+1+R()*4,.43+R()*.31,-3.6-R()*.64,.049,.043,.051,j%3?0xffbc28:0xdf722b)
}
for(let i=0;i<120;i++){
 let x=2+R()*69,z=12+R()*36
 if(Math.abs(x-33)>2.7){tree(x,z,.83+R()*.64,false);bush(x,z,1.66)}
}
for(let i=0;i<15;i++){
 tree(71-R()*1.5,12+i*3,1.28,false)
 tree(95+R()*1.21,3+i*3.4,.84+R()*.6)
 bush(94,2+i*3.4,1.6)
 if(i%2===0)tree(74.8,13+i*2.7,1.16)
}
for(let [x,z] of [[85,14],[84.9,22],[85,32],[77,39],[80,40],[-10,13],[-12,1],[-8,-13],[85,-8],[94,-7]])tree(x,z)
house(137,11,pi,2)
house(130,-25,-pi/2,2,false,7)
house(95,-23,0,2,false,5)
car(land,99,-15.7,paints[3],pi,1)
car(land,111,-15.7,paints[5],0,2)
car(land,118,-12.4,paints[4],pi,0)
for(const x of [94,101,108,115,122]){
 lamp(x,-17.6)
 box(land,x,.05,-17,6.98,.12,.16,concrete)
}
for(const x of [94,97,100,108,111,115,119,122]){
 tree(x,-8.99,.94+.15*sin(x),false)
 bush(x,-9.2,1.8)
 bush(x+1.4,-9.4,1.15)
 tree(x+.6,-19.2,1.14+.24*cos(x),false)
 bush(x,-19,1.7)
}
for(let j=0;j<7;j++){
 const x=109+j*3
 box(land,x,4.04,-6,3,.12,5.27,metal)
 box(land,x,1.52,-3.39,.035,3,.04,coal)
 box(land,x,3.43,-3.42,.5,.18,.1,iron)
}
for(const z of [-8,-6.7,-5.4,-4.1])bush(106.8,z,1.25)
for(let i=0;i<17;i++){tree(110+R()*11,2+R()*1.5,.98+R()*.48,false);bush(110+R()*10,4+R()*3,1.3)}
for(let i=0;i<37;i++){
 tree(-24+R()*151,-22-R()*3,.86+R()*.69,false)
 tree(-36+i*4.4,57+R()*6,1+R()*.5,false)
 tree(-9-R()*13,21+R()*36,1.2,false)
 for(let j=0;j<3;j++){
 let u=R()*72
 if(Math.abs(u-33)>2)bush(u,11+R()*1.3,1.64)
 bush(R()*70,18+R()*7,2.4)
 bush(79+R()*21,54+R()*2,1.57)
 bush(-6-R(),R()*19+4,1.45)
 bush(R()*2,12+R()*26,2)
 }
}
for(let i=0;i<20;i++){tree(-13+R()*26,34+R()*9,.92+R()*.57,false);bush(-13+R()*26,33,1.7)}
for(let i=0;i<5;i++){box(land,1.7,1,27+i*1.2,1.6,1.9,1.13,metal);box(land,1.7,1.95,27+i*1.2,1.7,.1,1.2,coal)}
const leafShape=new T.Shape()
leafShape.moveTo(0,-.52);leafShape.quadraticCurveTo(-.52,.13,0,.52);leafShape.quadraticCurveTo(.47,.1,0,-.52)
const litterGeo=new T.ShapeGeometry(leafShape,3)
for(let i=0;i<6200;i++){
 let x=R()*84,z=i%2?R()*7+3:(i%3?-2.13+(R()-.5)*1.46:R()*9-3)
 let o=mesh(autumn,litterGeo,[0xbc7428,0xe6b438,0x985224,0x653616][i%4],x,.032+R()*.008,z)
 o.scale.setScalar(.074+R()*.109);o.rotation.set(-pi/2,0,R()*tau)
}
const flakes=new T.BufferGeometry(),pts=new Float32Array(810)
for(let i=0;i<pts.length;i++)pts[i]=R()*24-12
flakes.setAttribute('position',new T.BufferAttribute(pts,3))
const flakeMap=painted(c=>{c.fillStyle='white';c.beginPath();c.ellipse(32,32,14,30,.8,0,tau);c.fill()},64,64)
const falling=new T.Points(flakes,new T.PointsMaterial({map:flakeMap,alphaTest:.5,color:0xe6a13b,size:.097}));scene.add(falling)
for(let i=0;i<26;i++){
 const x=72+R()*34,z=56+R()*11
 tree(x,z,1.08+R()*.52,false);bush(x,56+R()*2,2.4)
}
let wasSnow=false
const frost=grain('#c8d1de',28,30,30),slush=grain('#a4a4ab',54,23,2)
for(let z of [-.86,.68])flat(winter,42,.017,z,84,.29,grain('#5d5753',57,27,1))
// Episode 09 landing. Local X runs up the flight, Z across the hallway.
function pepLanding(parent){
 const outside=group(parent,-1.45,0,-5.73)
 outside.rotation.y=-pi/2
 const paper=tex('paper',0xecd9ba,3,2),ceiling=tex('paper',0xfff8e6,4,4)
 const tile=tiles('#a35c46','#e8d1a9',1.25),stairSurface=concrete
 const chrome9=iron,handle9=iron
 function wall(p,x,z,w,d,m=paper){box(p,x,1.35,z,w,2.7,d,m);box(p,x,.05,z,w+.023,.1,d+.023,dark)}
 flat(outside,6.18,0,-1.45,4.9,2.9,tile)
 box(outside,6.18,2.77,-1.45,4.9,.12,2.9,ceiling)
 box(outside,5.73,1.05,-.05,1,2.1,.09,oak)
 plane(outside,5.73,1.65,-.102,.22,.11,label('41','#423229','#e3c88a',80),pi)
 egg(outside,5.39,1,-.12,.042,.042,.042,iron)
 wall(outside,4.48,0,1.5,.11);wall(outside,7.43,0,2.4,.11);wall(outside,6.18,-2.9,4.9,.1);wall(outside,8.63,-1.45,.1,2.9)
 box(outside,6.18,.52,-2.83,4.9,1.04,.04,0x366457);for(let x of [4.48,7.43])box(outside,x,.52,-.068,x<5?1.5:2.4,1.04,.04,0x366457)
 box(outside,8.56,.52,-1.45,.04,1.04,2.86,0x366457)
 for(let x of [7.54,5.73])for(let z of [-2.8,-.095])if(x!==5.73||z!==-.095){box(outside,x,1.05,z,1.03,2.1,.12,x===7.54?dark:coal);egg(outside,x+.36,1,z+(z<-1?.09:-.09),.047,.05,.05,iron)}
 
 box(outside,8.5,1.45,-1.45,.13,1.14,1.16,0x709aa9)
 for(let i=0;i<6;i++)box(outside,8.42,1.22+Math.floor(i/3)*.36,-1.78+i%3*.33,.04,.16,.22,0x343632)
 rod(outside,[8.44,1.9,-1.43],[8.44,2.7,-1.43],.017,coal)
 for(let i=0;i<9;i++){
  const x=3.59-i*.28,y=-.16*(i+1)
  box(outside,x,y-.09,-1.45,.282,.18,2.88,stairSurface)
  box(outside,x+.13,y,-1.45,.025,.012,2.83,iron)
  rod(outside,[x,y,-1.99],[x,y+.91,-1.99],.018,coal)
 }
 rod(outside,[3.69,.815,-1.99],[1.23,-.57,-1.99],.043,dark)
 box(outside,.56,-1.5,-1.45,1.3,.12,2.9,tile)
 for(let z of [-2.9,0])box(outside,1.82,.54,z,3.8,4.23,.112,paper)
 box(outside,1.82,2.77,-1.45,3.84,.12,2.9,ceiling)
 box(outside,0,.54,-1.45,.13,4.23,2.9,paper)
 box(outside,.09,-.34,-1.15,.095,2.2,1.37,0x263336)
 box(outside,.149,-.1,-1.15,.045,.93,1.17,0x354448)
 box(outside,.17,-.22,-1.68,.04,.29,.135,iron)
 egg(outside,.20,-.16,-1.68,.012,.023,.023,glow(0xaaee66))
 rod(outside,[.22,-.65,-1.66],[.22,-.31,-1.66],.024,iron)
 box(outside,5.73,2.14,-.098,1.13,.09,.052,dark)
 box(outside,5.73,2.39,-.13,.28,.14,.12,glow(0xffda91))
 for(let i=0;i<7;i++)for(let j=0;j<2;j++)box(outside,7.88+i*.082,.22+j*.14,-2.76,.064,.03,.02,iron)
 for(let x of [3.84,4.87])box(outside,x,.055,-1.47,.038,.023,2.7,stairSurface)
 for(let x of [5.26,6.21])box(outside,x,1.058,-.115,.019,2.115,.011,handle9)
 for(let z of [-2.734,-.132])rod(outside,[3.74,2.48,z],[8.49,2.48,z],.017,iron)
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){
  let z=-1.78+i*.33,y=1.22+j*.36
  box(outside,8.412,y,z,.013,.234,.276,0x658495)
  box(outside,8.401,y+.052,z,.018,.022,.207,coal)
  egg(outside,8.399,y-.05,z+.077,.011,.021,.021,chrome9)
 }
}
buildClinic(clinic);pepLanding(entry)

for(let i=0;i<6;i++){
 let x=7+i%6*14,z=-6.66
 box(land,x-1.42,1.27,z-.98,.66,.91,.08,metal)
 for(let k=0;k<6;k++)box(land,x-1.61+k%3*.196,1.33-.22*Math.floor(k/3),z-.926,.172,.182,.014,k%2?white:0xb6b8a8)
 if(i<6)for(let s of [-1,1])rod(land,[x+s*1.04,.89,-6.4],[x+s*1.04,1.16,-7.59],.028,metal)
}
for(let g of [land,winter,canopy,summer,autumn,gaz,clinic,entry])batch(g)
const lightColor=new T.Color(),sunset=new T.Color()
function lighting(){
 const inside=zone!=='street',night=['hunt','run','hide','wake','stairs','talk','caught','rest'].includes(mode),q=snow?.81:warm?0:night?1:clamp(.17+evening/184,0,1)
 yard.visible=!inside;clinic.visible=zone==='lab';entry.visible=zone==='step';gaz.visible=warm||zone==='void';summer.visible=warm;winter.visible=snow;canopy.visible=!snow;autumn.visible=!warm&&!snow;stuff.visible=!inside
 sky.visible=!inside;sky.position.copy(position)
 sky.material.uniforms.top.value.set(0x578fb7).lerp(lightColor.set(0x050a22),q)
 sky.material.uniforms.rim.value.set(0xffe6bb).lerp(lightColor.set(0xf39261),Math.min(1,q*2)).lerp(sunset.set(0x192442),Math.max(0,2*q-1))
 scene.background.set(0x010103);scene.fog=new T.FogExp2(inside?0x070709:snow?0x556384:sky.material.uniforms.rim.value,inside?.037:night?.033:.006+q*.008)
 leaves.forEach((m,i)=>m.color.set((warm?[0x879b42,0x50672e,0x49642d,0x6a893c]:[0xe9a332,0x83913f,0xb36a24,0xf1bd38])[i]))
 if(wasSnow!==snow){
 wasSnow=snow
 for(let [m,map,base] of seasonalSurfaces){
 if(snow){
 m.map=slush.map.clone();m.map.repeat.copy(map.repeat);m.map.needsUpdate=true
 m.color.set(base===road?0x9a979a:0xc2c4cd)
 }else{m.map.dispose();m.map=map;m.color.set(0xffffff)}
 }
 }
 grass.map=snow?frost.map:grassMap;road.map=snow?slush.map:roadMap
 paneStyles.forEach((m,i)=>{if(i>4)m.emissive.set(0xff9a35).multiplyScalar(q*.64)})
 if(snow)sky.material.uniforms.rim.value.set(0x6976a1)
 falling.visible=!warm&&!inside;falling.position.copy(position);falling.material.color.set(snow?0xffffff:0xe9a528)
 let arr=flakes.attributes.position;for(let i=0;i<arr.count;i++){arr.setY(i,12-((time*1.39+i*.071)%24));arr.setX(i,11*sin(time*.15+i))}arr.needsUpdate=true
 hospital.color.set(night?0x99ddec:0x39464d);windows.color.set(0x65819a).lerp(lightColor.set(0xffbc69),q)
 sun.position.copy(position).add(V(22,16-8*q,23));sun.target.position.copy(position);sun.intensity=inside?1.2:2.7*(1-q)+.19;sun.castShadow=!laptop&&!inside&&q<.85;sun.color.set(snow||q>.85?0x93baff:0xffcd86)
 skyLight.color.set(inside?0xd4e7ed:0xfff9ef).lerp(lightColor.set(0x8cabe8),inside?.12:q);skyLight.intensity=inside?1.46:1.28-q*.57
 let near=inside?[[position.x,2.6,position.z-1]]:lamps.slice().sort((a,b)=>dist(a[0],a[2])-dist(b[0],b[2]))
 pool.forEach((l,i)=>{l.intensity=inside?i?0:4:night?0:12*q*q;if(near[i])l.position.set(...near[i]);l.color.set(inside?0xa9eded:0xffbf78)})
 bulb.color.set(night?0x13151c:0xe9b879)
 if(night&&!inside){skyLight.intensity=.155;sun.intensity=.054;sky.material.uniforms.rim.value.set(0x0b1120)}
 if(zone==='step'){
 sun.intensity=0;skyLight.intensity=Math.max(.13,1.15-Math.floor(age/2)*.28)
 pool[0].position.set(173.97,2.31,-.04);pool[0].color.set(0xffdfb5);pool[0].intensity=age>7?0:5
 pool[1].position.set(174.78,.5,-4.59);pool[1].color.set(0x87aeff);pool[1].intensity=2.6
 }
 if(zone==='lab'){sun.intensity=0;skyLight.intensity=.34;pool.forEach(l=>l.intensity=0);scene.fog.density=.006}
 torch.intensity=light?35:0
}
const grassMap=grass.map,roadMap=road.map
