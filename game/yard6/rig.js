'use strict'
const T=THREE,$=id=>document.getElementById(id),sin=Math.sin,cos=Math.cos,pi=Math.PI,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),V=(...v)=>new T.Vector3(...v)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(69,1,.04,200),renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
const canvas=renderer.domElement
document.body.prepend(canvas);scene.add(cam);scene.background=new T.Color(0x101525)
let laptop=true
function quality(){
 laptop=!laptop
 renderer.shadowMap.enabled=!laptop
 resize()
 big(laptop?'Ноутбук':'Retro04 HD')
}
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(laptop?Math.min(1,devicePixelRatio,1440/innerWidth):Math.min(1.3,devicePixelRatio));renderer.setSize(innerWidth,innerHeight)}
onresize=resize;resize()
function group(p,x=0,y=0,z=0){let a=new T.Group();p.add(a);a.position.set(x,y,z);return a}
const room=group(scene),stuff=group(room),fixtures=group(room),outside=group(scene),cache=new Map(),plain=c=>{if(c?.isMaterial)return c;if(!cache.has(c))cache.set(c,new T.MeshStandardMaterial({color:c,roughness:.8}));return cache.get(c)}
function mesh(p,g,m,x=0,y=0,z=0){let o=new T.Mesh(g,plain(m));p.add(o);o.position.set(x,y,z);return o}
const unit=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,12,9)
function box(p,x,y,z,w,h,d,m){let o=mesh(p,unit,m,x,y,z);o.scale.set(w,h,d);return o}
function egg(p,x,y,z,w,h,d,m){let a=mesh(p,sphere,m,x,y,z);a.scale.set(w,h,d);return a}
function rod(p,a,b,r,m,R=r){let u=V(...a),v=V(...b),o=mesh(p,new T.CylinderGeometry(R,r,u.distanceTo(v),10),m,...u.clone().lerp(v,.5).toArray());o.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize());return o}
function canvas2(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
function painted(draw,w=512,h=512){let c=canvas2(w,h);draw(c,w,h);return new T.CanvasTexture(c.canvas)}
function tex(key,color=0xffffff,x=1,y=1){let map=typeof key==='string'?new T.TextureLoader().load(assets[key]):key;map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.repeat.set(x,y);map.anisotropy=8;return new T.MeshStandardMaterial({map,color,roughness:.88,side:T.DoubleSide})}
function plane(p,x,y,z,w,h,m,a=0){let o=mesh(p,new T.PlaneGeometry(w,h),m,x,y,z);o.rotation.y=a;return o}
function flat(p,x,y,z,w,d,m){let o=plane(p,x,y,z,w,d,m);o.rotation.x=-pi/2;return o}
function label(t,bg='#e6d9ba',fg='#312321',size=56){return tex(painted(c=>{c.fillStyle=bg;c.fillRect(0,0,512,128);c.fillStyle=fg;c.font='bold '+size+'px Arial';c.textAlign='center';c.fillText(t,256,84,480)},512,128))}
const glow=c=>new T.MeshBasicMaterial({color:c}),oak=tex('oak',0x94684b),dark=tex('oak',0x583625),birch=tex('oak',0xf3d7ab),cloth=tex('cotton',0x554842,3,3),coal=0x1d1b20,iron=0x888684,white=0xe9e5d7
const paper=tex('paper',0xecd9ba,3,2),blue=tex('paper',0xa3ceda,2,2),ceiling=tex('paper',0xfff8e6,4,4),floorM=tex('floor',0xd1a78a,5,4)
function tiles(a,b,n){return tex(painted(c=>{c.fillStyle='#726652';c.fillRect(0,0,512,512);for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?a:b;c.fillRect(i*64,j*64,62,62)}}),0xffffff,n,n)}
const tile=tiles('#a35c46','#e8d1a9',1.25),porcelain=tiles('#f0e9d8','#e5e2d9',1.25)
const shadeMap=painted(c=>{let g=c.createRadialGradient(256,256,0,256,256,250);g.addColorStop(0,'#000b');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,512,512)})
const shadeM=new T.MeshBasicMaterial({map:shadeMap,transparent:true,depthWrite:false})
function shadow(p,x,z,w,d,y=.014){flat(p,x,y,z,w,d,shadeM)}
const blocks=[]
function solid(p,x,z,w,d){blocks.push({p,x,z,w,d});shadow(p,x,z,w*1.6,d*1.5)}

function patch3(p,m,n,h,point){
 const pos=[],uv=[],indices=[]
 for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
  const [x,y,z,u=i/n,v=j/h]=point(i/n,j/h,j)
  pos.push(x,y,z);uv.push(u,v)
  if(i<n&&j<h){let a=j*(n+1)+i,b=a+n+1;indices.push(a,a+1,b,b,a+1,b+1)}
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(indices);geo.computeVertexNormals()
 return mesh(p,geo,m,0,0,0)
}
function tailor(p,rows,m){
 // Add intermediate loops and diagonal tension folds, leaving joint rings fixed.
 const fine=[rows[0]]
 for(let k=1;k<rows.length;k++){
  const a=rows[k-1],b=rows[k],steps=Math.min(6,Math.ceil(Math.abs(b[0]-a[0])/.028)||1)
  for(let j=1;j<=steps;j++)fine.push(Array.from({length:5},(_,i)=>(a[i]||0)*(1-j/steps)+(b[i]||0)*j/steps))
 }
 rows=fine
 return patch3(p,m,44,rows.length-1,(u,v,i)=>{
 const [y,w,d,z=0,x=0]=rows[i],a=6.2831853*u
 const len=rows[rows.length-1][0]-rows[0][0],tension=Math.min(1,Math.abs(len)*5,w*14,d*16)*sin(Math.PI*v)
 const fold=sin(5*a+39*v+2*cos(a*3+v*8))
 const bend=tension*(.0028*sin(7*a+v*13)+.0023*fold-.0024*Math.max(0,fold)**6+.0013*cos(12*a-v*17))
 return [x+(w+bend)*sin(a),y,z+(d+bend)*cos(a),u*(len>.6?2:1),(y-rows[0][0])*2]
 })
}
function plate(p,m,...points){
 return patch3(p,m,1,1,(u,v)=>points[u+v*2])
}
// Wrap both cheeks, ears and nape around one surface. Coordinates in millimetres.
function portrait3(parent,big,zema=false,who=''){
 const head=group(parent,0,1.647,.035)
 const levels=[[-122,31,34,25],[-115,37,48,30],[-106,46,57,25],[-91,57,65,16],[-68,68,77,3],[-38,74,89,-4],[-14,77,94,-6],[8,76,96,-7],[36,78,97,-7],[64,75,92,-9],[85,65,80,-10],[101,51,62,-11],[112,33,40,-11],[119,0,0,-12]]
 const clamp=x=>Math.min(1,Math.max(0,x)),sqr=x=>x*x
 function shape(y,a){
 let k=1
 while(k<levels.length-1&&y>levels[k][0])k++
 const l=levels[k-1],r=levels[k],f=(y-l[0])/(r[0]-l[0]),mix=i=>{
  // Cubic interpolation avoids visible rings on closely shaven scalps.
  const a=levels[Math.max(0,k-2)],b=levels[Math.min(k+1,levels.length-1)]
  const u=(r[i]-a[i])*(r[0]-l[0])/(r[0]-a[0]),v=(b[i]-l[i])*(r[0]-l[0])/(b[0]-l[0])
  return l[i]+f*(u+f*(3*(r[i]-l[i])-2*u-v+f*(u+v-2*(r[i]-l[i]))))
 }
 const c=cos(a),x=mix(1)*sin(a)*(big?1.025:1),g=(dx,dy,w,h)=>Math.exp(-sqr((Math.abs(x)-dx)/w)-sqr((y-dy)/h))
 let z=mix(3)+mix(2)*c
 if(c>0)z+=clamp(c*3)*(14*g(0,-31,12,10)+13*g(0,-17,9,25)+6*g(13,-36,6,6)-8*g(31,0,19,10)+4*g(31,-1,10,5)+5*g(30,14,22,9)+7*g(43,-30,22,21)+3*g(0,-61,27,4)+4*g(0,-69,23,5)-3*g(0,-78,21,5)+6*g(0,-94,22,13))
 if(c>.25)z+=clamp((c-.25)*2)*(1.55*g(30,3.8,14,2.4)-1.2*g(30,7,17,2)+1.4*g(30,-5,15,3)-1.9*g(9,-37,4,2.8)+1.2*g(6,-59,6,3)-1.1*g(0,-64,21,1.8))
 const v=(y+21)/29,u=(z+9+v*5)/(15+2*v),radius=Math.hypot(u,v)
 const ear=Math.exp(-sqr((radius-.8)/.16)),ridge=Math.exp(-sqr((u+.22)/.23)-sqr(v/.58)),pit=Math.exp(-sqr((u-.17)/.36)-sqr(v/.49))
 const lift=6*ear+3*ridge-2*pit+4*clamp(1-radius*radius)
 return [x+Math.sign(x)*lift,y,z,ear,ridge,pit,radius]
 }
 const andy=zema===4
 const fade=x=>clamp(x)**2*(3-2*clamp(x))
 const line=a=>{if(who==="саня")return 180;const c=cos(a),s=sin(a)
 if(andy)return -14+70*clamp((c-.22)*2.3)-52*clamp(-c*1.5)+3*sin(7*a)+2*cos(12*a)
 return -13+82*clamp((c-.24)*2.12)-58*clamp(-c*1.35)+4*sin(5*a)+2*cos(9*a)+(big?5:-12+9*sin(a*3+.4))*clamp(c*2)+11*Math.exp(-sqr((Math.abs(a)-1.61)/.25))}
 const skin=canvas2(1024,512),tex=new T.CanvasTexture(skin.canvas)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 skin.fillStyle='#956856';skin.fillRect(0,0,1024,512)
 const image=new Image()
 image.onload=()=>{
 const tmp=canvas2(360,512),[cx,cy,w,h]=big?[267,354,155,234]:[1383,450,141,209]
 if(who==='лёха'||who==='гусь'||who==='костян'||who==='саня'){
 const [mx,my,span,angle]=who==='лёха'?[96,139,17,-.23]:who==='гусь'?[109,83,38,0]:who==='костян'?[181,149,45,.14]:[79.1,101.7,13,0]
 tmp.translate(180,255);tmp.scale(151/span,151/span);tmp.rotate(-angle);tmp.drawImage(image,-mx,-my,220,220*image.height/image.width);tmp.resetTransform()
 }else if(andy){
 // Register the midpoint and slope of the pupils independently of the portrait crop.
 tmp.translate(180,255);tmp.scale(4.32,4.12);tmp.rotate(.13);tmp.drawImage(image,-100.8,-103.4)
 tmp.resetTransform()
 }else if(zema)tmp.drawImage(image,-2,-1,166,228,0,0,360,512)
 else tmp.drawImage(image,(cx-w/2)*1.25,(cy-h/2)*1.25,w*1.25,h*1.25,0,0,360,512)
 const src=tmp.getImageData(0,0,360,512).data,atlas=skin.createImageData(1024,512)
 // Separate broad illumination from local features. Sample both cheekbones
 // inside the portrait, never the source background, for the scalp tint.
 const low=canvas2(360,512)
 low.filter='blur(19px)';low.drawImage(tmp.canvas,0,0)
 const blur=low.getImageData(0,0,360,512).data
 const sample=[0,1,2].map(i=>(blur[4*(96+316*360)+i]+blur[4*(264+316*360)+i])*.50)
 const tint=[186,131,105].map((v,i)=>v*.72+.28*sample[i])
 for(let row=0;row<512;row++)for(let col=0;col<1024;col++){
 const a=(col/1023-.5)*Math.PI*2,y=119-row*241/511
 const [x,,z,ear,ridge,pit,radius]=shape(y,a)
 // The class portrait is slightly turned. Register the nose independently
 // of the pupils and feather inside the photographed jaw, excluding the window.
 const offset=andy?2*fade(-y/55):zema?-3:big?3*Math.exp(-sqr((y+35)/20)):-3-10*Math.exp(-sqr((y+34)/17))
 const px=179+offset+Math.max(-157,Math.min(157,x*(zema?2.2:big?2.36:2.43))),py=Math.max(3,Math.min(507,255-2.13*y))
 const sx=Math.floor(px),sy=Math.floor(py),fx=px-sx,fy=py-sy
 const j=4*(sx+360*sy),dst=4*(col+1024*row)
 const limit=(andy?147:zema?149:big?153:139)-Math.max(0,-y-33)*.99
 const edge=clamp((limit-Math.abs(sx-180))/53)
 const photoWeight=(andy?fade((58-y)/21)*fade((y+110)/29):1)*edge*edge*(3-2*edge)*fade((1.34-Math.abs(a))/.75)*fade((y+115)/30)*fade((62-y)/24)
 const grain=4*sin(col*36.82+row*24.124)*cos(col*row*.136)
 const hair=clamp((y-line(a)+5+grain*.5)/11)*clamp((radius-.76)*4)
 const tone=(1+.13*ear+.1*ridge-.47*pit-.16*clamp((1-radius)*6))*(.74+.26*clamp((y+118)/68))*(.83+.17*cos(a))
 for(let i=0;i<3;i++){
 const q=j+i,val=(src[q]*(1-fx)+src[q+4]*fx)*(1-fy)+(src[q+1440]*(1-fx)+src[q+1444]*fx)*fy
 const sharp=val*1.13+.32*(val-.25*(src[q-12]+src[q+12]+src[q-4320]+src[q+4320]))
 const base=tint[i]*tone
 const detail=sharp-1.13*blur[j+i]
 const feature=1-.92*fade((Math.abs(x)-30)/24)*fade((10-y)/32)
 const pigment=.68*feature*(blur[j+i]-sample[i])
 let value=base+(detail+pigment)*photoWeight
 if(!Number.isFinite(value))value=base
 // Restore the lash line and corneal catchlight inside the original eye sockets.
 if(who!=="саня"&&Math.abs(a)<.89&&Math.abs(y)<9){
  const u=(Math.abs(x)-30)/13,v=(y-.55*u)/4.3,opening=1-u*u
  if(opening>0){
   const iris=fade((5.6-Math.hypot(u*13,y))/1.8)
   const spot=fade((1.45-Math.hypot(u*13+Math.sign(x)*1.6,y-1.42))/1.15)
   const glint=(1-iris)*[193,174,157][i]+iris*([53,38,33][i]+spot*159)
   value+=(glint-value)*fade((opening-Math.abs(v))*3.8)*.62
   value*=1-.32*fade((.42-Math.abs(v-opening))/.36)*fade(opening*3)
  }
 }
 atlas.data[dst+i]=value*(1-(andy?.52:.79)*hair)+grain*(1+hair*2)
 }
 atlas.data[dst+3]=255
 }
 skin.putImageData(atlas,0,0);tex.needsUpdate=true
 }
 image.src=assets[who==='дэк'?'class':andy?'andrew':who+' лицо']
 const mat=new T.MeshStandardMaterial({map:tex,roughness:.91,side:T.DoubleSide})
 // Each jaw, nape and neck share vertices, normals and the portrait atlas.
 // The lower contour follows the jaw rather than cutting horizontally through the chin.
 const neckRows=18,segments=208
 const face=patch3(head,mat,segments,112+neckRows,(u,v,row)=>{
 const a=(u-.5)*Math.PI*2

 const jawLine=-61-54*fade((cos(a)+.98)/1.98)
 const y=jawLine+(119-jawLine)*Math.max(0,row-neckRows)/112
 const [x,,z]=shape(y,a)
 const texY=row<neckRows?jawLine+(-121-jawLine)*fade((neckRows-row)/neckRows):y
 return [x*.001,y*.001,z*.001,u,(texY+122)/241]
 })
 const rest=face.geometry.attributes.position,open=rest.clone(),lip=big?-65:-69
 for(let i=0;i<rest.count;i++){
 const x=rest.getX(i)*1000,y=rest.getY(i)*1000,z=rest.getZ(i)*1000
 const jaw=clamp((lip+2-y)/6)*clamp((z-12)/54)*Math.exp(-sqr(x/32))
 open.setY(i,(y-jaw*(y<lip-15?5:8))*.001)
 }
 {
 // Relative jaw motion leaves the collar anchored even while speaking.
 face.geometry.morphTargetsRelative=true
 for(let i=0;i<rest.count;i++){
 const weight=fade(Math.floor(i/(segments+1))/neckRows)
 open.setXYZ(i,0,(open.getY(i)-rest.getY(i))*weight,0)
 }
 const stride=segments+1,base=new T.Vector3(),inv=new T.Quaternion()
 const pivot=new T.Vector3(0,-.076,-.023),anchor=new T.Vector3(0,.576,.002)
 const ring=Array.from({length:stride},(_,i)=>{
 const a=(i/segments-.5)*2*Math.PI
 const k=neckRows*stride+i
 return {s:sin(a),c:cos(a),x:rest.getX(k),y:rest.getY(k),z:rest.getZ(k)}
 })
 head.userData.fitNeck=()=>{
 // Rotate about the skull base. Express the fixed shoulder ring in head space.
 head.position.copy(pivot).multiplyScalar(-head.scale.x).applyQuaternion(head.quaternion).add(anchor)
 inv.copy(head.quaternion).invert()
 for(let i=0;i<stride;i++){
 const {s,c,x,y,z}=ring[i]
 base.set(.085*s,.509,.089*c).sub(head.position).applyQuaternion(inv).divideScalar(head.scale.x)
 for(let row=0;row<neckRows;row++){
 const t=1-row/neckRows,q=1-t
 // Cubic profile turns under the jaw, then widens back into the shoulders.
 const A=q*q*q,B=3*q*q*t,C=3*q*t*t,D=t*t*t
 const front=fade(c)
 rest.setXYZ(row*stride+i,
 A*x+B*.057*s+C*.056*s+D*base.x,
 A*y+B*(y-.025)+C*(-.153)+D*base.y,
 A*z+B*(.061*c-.023+.014*front)+C*(.063*c-.036)+D*base.z)
 }
 }
 rest.needsUpdate=true
 face.geometry.computeVertexNormals()
 }
 }
 face.geometry.morphAttributes.position=[open];face.updateMorphTargets()
 const mouth=patch3(head,new T.MeshStandardMaterial({color:0x321619,side:T.DoubleSide}),32,4,(u,v)=>{
 const a=(u-.5)*.64,[x,,z]=shape(lip,a)
 return [x*.001,-.008*v*sin(Math.PI*u),z*.001+.0012]
 })
 mouth.position.y=lip*.001
 head.userData.speak=value=>{
 face.morphTargetInfluences[0]=value
 mouth.visible=value>.04;mouth.scale.y=value
 }
 if(who==='саня')return head
 // Bundled tapered locks follow the skull, flow back on Sanya and across Kirya's forehead.
 let seed=big?442:629
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const pos=[],colors=[],ix=[]
 function ribbon(fn,width,tint){
 let base=pos.length/3
 for(let j=0;j<=14;j++){
 const t=j/14
 for(let d of [-1,0,1]){
 pos.push(...fn(t,d*width*(.08+.92*sin(Math.PI*(.1+.9*t))),d))
 const b=tint*(d===0?1:.59)*(.65+.35*sin(t*Math.PI))
 colors.push(b,b*.65,b*.43)
 }
 if(j<14)for(let k=0;k<2;k++){let i=base+j*3+k;ix.push(i,i+1,i+3,i+3,i+1,i+4)}
 }
 }
 for(let i=0;i<560;i++){
 const a=(i/560-.5)*6.283,front=clamp(cos(a)*1.6),start=line(a)-rand()*6,extra=rand(),curl=rand()-.5
 ribbon((t,w,d)=>{
 const b=a+w+(andy?.13*sin(3*a)*t:big?.53*sin(a)*t:(.67*front+.23*sin(a))*t)+curl*.08*sin(4*t)
 const y=start+(119-start)*sin(t*1.57),[x,,z]=shape(y,b)
 const puff=(1+extra*3+(andy?4:big?5:10)*front*sin(Math.PI*t)+sin(4*t)*curl*2)*(d===0?1:.82)
 return [(x+sin(b)*puff*(1-t))*.001,(y+puff*t)*.001,(z+cos(b)*puff*(1-t)-t*8)*.001]
 },.012+rand()*.028,(andy?.148:big?.062:.033)*(.45+rand()*1.25))
 }
 if(false){
 egg(head,0,.099,-.101,.044,.036,.048,0x382417)
 for(let i=0;i<210;i++){
 const a=rand()*6.28,r=.044+rand()*.005
 ribbon((t,w,d)=>{let b=a+w+1.6*t,q=t*3.14
 return [r*cos(b)*sin(q),.099+r*.84*cos(q),-.101+r*sin(b)*sin(q)]},.05,.03+rand()*.074)
 }
 }else for(let i=0;i<260;i++){
 const a=rand()*1.85-1.05,dy=rand()*9
 ribbon((t,w,d)=>{
 const b=a+(andy?.07:.55)*t+w,y=line(a)-dy+43*t-(andy?4:11)*sin(4*t),[x,,z]=shape(y,b)
 return [(x+sin(b)*4)*.001,y*.001,(z+4+5*sin(3*t)+dy*.3)*.001]
 },.026,andy?.071+rand()*.112:.018+rand()*.052)
 }
 const hairGeo=new T.BufferGeometry()
 hairGeo.setAttribute('position',new T.Float32BufferAttribute(pos,3));hairGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));hairGeo.setIndex(ix);hairGeo.computeVertexNormals()
 mesh(head,hairGeo,new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide}),0,0,0)
 return head
}

function pep(x,y,z){
 let mass=Math.max(0,Math.min(1,(1.5-y)/.16))*Math.min(1,y/.66)
 x*=1+.101*mass;z*=1+.164*mass
 if(y>1.45){let scale=Math.min(1,(y-1.45)*18);x*=1+.067*scale;z*=1+.05*scale}

 if(y>1.45){
 let tilt=Math.min(1,(y-1.45)*23),h=y-1.57
 y-=.13*z*tilt;z+=.13*h*tilt
 x*=.94
 }else y+=.029*Math.min(1,Math.max(0,(y-.94)/.36))
 let lean=Math.max(0,Math.min(1,(y-.35)/1.07))
 x+=.057*(1-lean)-.018*lean;z+=.042*Math.max(0,y-1.08);y-=.056*x*lean
 if(y>1.45){x-=.037*(y-1.45);y+=.043*x*Math.min(1,(y-1.45)*14)}
 y+=.135*Math.min(1,Math.max(0,(y-.1)/1.34));return [-2.12+x*cos(turn)+z*sin(turn),y,-1.92+z*cos(turn)-x*sin(turn)]
}
const rings=[[1398,67,44,-76,785],[1428,55,43,-69,783],[1442,52,48,-60,775],[1449,52,68,-59,761],[1455,53,91,-56,738],[1463,54,102,-54,719],[1474,56,105,-54,699],[1483,59,105,-56,676],[1494,64,100,-64,653],[1508,70,105,-65,609],[1520,77,107,-77,582],[1534,83,108,-86,546],[1551,88,109,-92,507],[1569,86,106,-93,464],[1578,86,106,-95,439],[1593,85,109,-96,401],[1606,84,109,-96,371],[1628,84,105,-91,316],[1654,82,99,-81,260],[1680,69,76,-65,210],[1700,28,46,-28,165],[1704,1,16,14,140]]
function pointHead(y,a){
 let i=1;while(i<rings.length-1&&rings[i][0]<y)i++
 const b=rings[i],c=rings[i-1],f=(y-c[0])/(b[0]-c[0])
 let [,w,front,back,py]=c.map((v,j)=>v+f*(b[j]-v))
 let x=w*sin(a)*1.043,X=Math.abs(x),z=(front+back+(front-back)*cos(a))/2
 function g(u,v,h,d){return Math.exp(-(((X-u)/h)**2+((y-v)/d)**2))}
 if(cos(a)>0){
  z+= (9*g(0,1556,12,34)+10*g(0,1539,15,12)+8*g(14,1535,8,7)
    -9*g(33,1578,19,12)+5*g(33,1577,12,6)+6*g(32,1595,25,8)
    +6*g(52,1544,32,28)+5*g(0,1515,24,4)+4*g(0,1507,20,4)-3*g(0,1494,21,6)
    +4*g(0,1476,30,12)-2*g(32,1511,7,11)+1.4*g(29,1570,14,3)-1.35*g(9,1537,4,3)-.9*g(0,1509,20,2))*Math.min(1,cos(a)*3)
 }
 let throat=Math.max(0,Math.min(1,(1510-y)/56))
 z-=throat*(front-48)*Math.max(0,cos(a))*(1-Math.max(0,cos(a))**4)*.79
 let ridge=3*Math.exp(-(((Math.abs(a)-.74-(y-1430)*.009)/.21)**2))*throat
 x+=ridge*sin(a);z+=ridge*cos(a)
 let v=(y-1543)/28,u=(z+6+6*v)/(16*Math.max(.7,1+.18*v)),r=Math.hypot(u,v)
 if(r<1.17){
 let h=3.9*Math.exp(-(((r-.79)/.18)**2))+1.9*Math.exp(-(((u+.24)/.28)**2+(v/.55)**2))-1.6*Math.exp(-(((u-.15)/.33)**2+(v/.36)**2))
 x+=Math.sign(x)*(h+1.6*Math.max(0,1-r*r))
 }
 let p=pep(x*.001,Math.max(1.451,y*.001),z*.001+.015)
 p[1]+=Math.min(0,(y-1451)*.001)
 return [p,[(75+.67*x)/160,(97+.263*(py-439)+.00009*(py-439)**2-.032*x)/200],cos(a),u,v]
}

// Garments follow the imported joints. The original faces retain their atlas and UVs.
function dress9(i,body,limbs,leha){
 
 const short=false,skin=plain(0xb67e62)
 const dye=[0,0x484748,0x191b21,0x1d1b20,leha?0x201e1e:0xd32918,0x526388,0xfffcf4][i]
 const shirt=tex(i===1?'wool':'cotton',dye,2,2),pants=tex('cotton',[0,0x222029,0x345075,0x272731,0x1e1e24,0xfefeff,0x222127][i],2,2)
 const blank=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([],3))
 body.geometry=blank
 const shoulder=i===5?.222:.203
 const torso=[[-.115,.168,.104],[-.044,.182,.123],[-.018,.179,.124],[.001,.187,.134],[.021,.18,.124],[.045,.186,.131],[.133,.182,.13],[.257,.18,.132],[.354,.193,.144],[.417,shoulder,.135],[.463,shoulder,.11],[.489,.174,.095],[.508,.105,.082],[.515,.078,.073]]
 tailor(body,torso,shirt)

 tailor(body,[[.496,.104,.085],[.509,.099,.085],[.524,.083,.078]],shirt)
 egg(body,0,-.071,0,.177,.095,.123,pants)
 if(i===2){
 egg(body,0,.465,-.114,.176,.118,.098,shirt)
 for(const s of [-1,1])rod(body,[.043*s,.493,.086],[.057*s,.308,.146],.0035,0xbfb9ad)
 }
 if(i===3){
 const chain=new T.MeshStandardMaterial({color:0xc2bdb2,metalness:.39,roughness:.27})
 for(let k=0;k<29;k++){let a=k/28-.5;egg(body,.186*a,.398+.364*a*a,.15-.208*a*a,.0048,.006,.0044,chain)}
 }
 for(const {arm,lower,leg,shin,foot,s} of limbs){
 for(let joint of [arm,lower,leg,shin,foot])joint.geometry=blank
 lower.children.filter(o=>o.isMesh&&!o.name).forEach(o=>o.material=short?skin:shirt)
 const L=-lower.position.y,H=-lower.getObjectByName(s===1?'HandL':'HandR').position.y
 const axis=(y,len,end)=>-y/len*end
 function segment(o,rows,len,to,m){
 tailor(o,rows.map(([y,w,d])=>[y,w,d,axis(y,len,to.z),axis(y,len,to.x)]),m)
 }
 egg(arm,0,.001,0,.075,.078,.079,shirt)
 if(short)segment(arm,[[-L,.045,.047],[-L*.64,.059,.059],[-.09,.064,.064]],L,lower.position,skin)
 const hem=short?-.145:-L
 segment(arm,[[hem,.071,.071],[hem+.009,.075,.075],[hem+.022,.072,.072],[-.075,.078,.076],[0,.077,.076],[.032,.063,.058]],L,lower.position,shirt)
 segment(lower,[[-H,.035,.034],[-H+.027,.04,.039],[-H*.43,.049,.048],[-.05,.057,.055],[0,.047,.047]],H,lower.children[0].position,short?skin:shirt)
 const l=-shin.position.y,k=-foot.position.y
 segment(leg,[[-l,.072,.074],[-l+.05,.08,.08],[-l*.48,.087,.089],[-.034,.095,.102],[.039,.089,.092]],l,shin.position,pants)
 segment(shin,[[-k,.053,.056],[-k+.023,.055,.058],[-k+.035,.065,.067],[-k+.063,.06,.066],[-k*.55,.074,.076],[-.048,.076,.075],[.005,.074,.074]],k,foot.position,pants)
 if(i===1){
 for(let x of [-.006,.006]){
 rod(leg,[s*.093+x,0,0],[shin.position.x+s*.073+x,-l,shin.position.z],.003,0xb7d3ea)
 rod(shin,[s*.073+x,0,0],[s*.062+x,-k+.04,0],.003,0xb7d3ea)
 }
 const sock=tex('cotton',0x121319)
 rod(foot,[0,.02,0],[0,-.117,.01],.048,sock)
 egg(foot,0,-.113,.052,.059,.051,.127,sock)
 egg(foot,0,-.161,.049,.072,.021,.154,0x151619)
 patch3(foot,plain(0x394765),16,2,(u,v)=>[.069*cos(pi*u),-.145+.087*sin(pi*u),.062+.069*v])
 }else{
 egg(foot,0,-.084,.038,.071,.079,.133,i===3?white:coal)
 egg(foot,0,-.145,.044,.074,.024,.142,0x3e3a34)
 }
 }
}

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
function man(i,leha=false){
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
 if(i!==4||leha){
  h.geometry=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([],3))
  const portrait=i===1?originalHead(h):portrait3(h,false,i===6?4:false,leha?'лёха':names[i].toLowerCase())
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
 }else h.userData.flex=()=>{}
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
 dress9(i,body,limbs,leha)
 g.scale.x=[1,1.08,.96,1,.97,1.18,1.03][i]
 g.userData={style,h,body,phones,mobile,limbs,i,pose:'sit',height:body.position.y,react:0}
 g.visible=false
 return g
}
const stage='',phoneEnd=0,slamEnd=0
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
