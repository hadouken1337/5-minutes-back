// Local coordinates in metres, +Z faces the room. Rest heights 1.86 / 1.76.
const classPhoto='data:image/jpeg;base64,@@class.jpg@@'
const pair=[]
function fabricMap(url){
 const map=new T.TextureLoader().load(url)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.anisotropy=4
 return map
}
const suitWool=fabricMap('data:image/jpeg;base64,@@wool.jpg@@')
const weave=fabricMap('data:image/jpeg;base64,@@woolNormal.jpg@@')
const poplin=fabricMap('data:image/jpeg;base64,@@cotton.jpg@@')
const rib=fabricMap('data:image/jpeg;base64,@@cottonNormal.jpg@@')
function suiting(color,map,normalMap,strength){
 return new T.MeshStandardMaterial({color,map,normalMap,normalScale:new T.Vector2(strength,strength),roughness:.86,side:T.DoubleSide})
}
const cloth=suiting(0x4c4c54,suitWool,weave,.52)
const trim=suiting(0x73717a,suitWool,weave,.42)
const linen=suiting(0xfffcf6,poplin,rib,.29)
const flesh=new T.MeshStandardMaterial({color:0xad7c65,roughness:.88})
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
function portrait3(parent,big,zema=false){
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
 const line=a=>{const c=cos(a),s=sin(a)
 if(andy)return -14+70*clamp((c-.22)*2.3)-52*clamp(-c*1.5)+3*sin(7*a)+2*cos(12*a)
 return -13+82*clamp((c-.24)*2.12)-58*clamp(-c*1.35)+4*sin(5*a)+2*cos(9*a)+(big?5:-12+9*sin(a*3+.4))*clamp(c*2)+11*Math.exp(-sqr((Math.abs(a)-1.61)/.25))}
 const skin=canvas2(1024,512),tex=new T.CanvasTexture(skin.canvas)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 skin.fillStyle='#956856';skin.fillRect(0,0,1024,512)
 const image=new Image()
 image.onload=()=>{
 const tmp=canvas2(360,512),[cx,cy,w,h]=big?[267,354,155,234]:[1383,450,141,209]
 if(andy){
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
 const tint=[0,1,2].map(i=>(blur[4*(96+316*360)+i]+blur[4*(264+316*360)+i])*.565)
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
 const pigment=.68*feature*(1.13*blur[j+i]-tint[i])
 let value=base+(detail+pigment)*photoWeight
 if(!Number.isFinite(value))value=base
 // Restore the lash line and corneal catchlight inside the original eye sockets.
 if(Math.abs(a)<.89&&Math.abs(y)<9){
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
 image.src=zema===4?'data:image/webp;base64,@@andrew.webp@@':zema?'data:image/webp;base64,@@zema.webp@@':classPhoto
 const mat=new T.MeshStandardMaterial({map:tex,roughness:.91,side:T.DoubleSide})
 // Andrew's jaw, nape and neck share vertices, normals and the portrait atlas.
 // The lower contour follows the jaw rather than cutting horizontally through the chin.
 const neckRows=andy?18:0,segments=208
 const face=patch3(head,mat,segments,112+neckRows,(u,v,row)=>{
 const a=(u-.5)*Math.PI*2
 if(!andy)return shape(v*241-122,a).slice(0,3).map(n=>n*.001)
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
 if(andy){
 // Relative jaw motion leaves the collar anchored even while speaking.
 face.geometry.morphTargetsRelative=true
 for(let i=0;i<rest.count;i++){
 const weight=fade(Math.floor(i/(segments+1))/neckRows)
 open.setXYZ(i,0,(open.getY(i)-rest.getY(i))*weight,0)
 }
 const stride=segments+1,base=new T.Vector3(),inv=new T.Quaternion()
 const pivot=new T.Vector3(0,-.076,-.023),anchor=new T.Vector3(0,.691,.024)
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
 base.set(.085*s,.545,.089*c).sub(head.position).applyQuaternion(inv).divideScalar(head.scale.x)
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
 if(zema&&zema!==4)return head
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
 for(let i=0;i<1050;i++){
 const a=(i/1050-.5)*6.283,front=clamp(cos(a)*1.6),start=line(a)-rand()*6,extra=rand(),curl=rand()-.5
 ribbon((t,w,d)=>{
 const b=a+w+(andy?.13*sin(3*a)*t:big?.53*sin(a)*t:(.67*front+.23*sin(a))*t)+curl*.08*sin(4*t)
 const y=start+(119-start)*sin(t*1.57),[x,,z]=shape(y,b)
 const puff=(1+extra*3+(andy?4:big?5:10)*front*sin(Math.PI*t)+sin(4*t)*curl*2)*(d===0?1:.82)
 return [(x+sin(b)*puff*(1-t))*.001,(y+puff*t)*.001,(z+cos(b)*puff*(1-t)-t*8)*.001]
 },.012+rand()*.028,(andy?.148:big?.062:.033)*(.45+rand()*1.25))
 }
 if(big){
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
function limb(p,a,b,r1,r2,m){
 const delta=new T.Vector3(...b).sub(new T.Vector3(...a)),length=delta.length()
 const base=group(p,...a);base.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize())
 tailor(base,[[-.029,.006,.006],[-.015,r1*.83,r1*.83],[.017,r1,r1],[length*.65,r2*1.08,r2*1.08],[length*.82,r2*.99,r2*.99],[length*.87,r2*1.06,r2*1.06],[length,r2,r2],[length+.004,.003,.003]],m)
}
// Surface nets over a blended palm, thenar and articulated digits. Millimetres,
// +x toward thumb, +y from cuff to fingertips, +z toward back of hand.
function handForm(){
 const points=[],faces=[],nails=[],bones=[]
 const digits=[[29,83,32,31,96,10],[9,87,10,11,107,9.7],[-11,84,-11,-13,102,9.3],[-30,77,-31,-34,78,8.1]]
 function joint(a,b,r,s){
 const axis=b.map((v,i)=>v-a[i])
 bones.push([...a,...axis,1/axis.reduce((v,n)=>v+n*n,0),r,s-r])
 }
 for(const [x,y,m,k,len,r] of digits){
 const a=[x,y,1],b=[m,y+len*.38,1],c=[k,y+len*.59,0],d=[k,y+len*.76,-1]
 joint(a,b,r,r*.86);joint(b,c,r*.9,r*.75);joint(c,d,r*.75,r*.72)
 nails.push([k,d[1]-4,r*.72-1,r*.48])
 }
 joint([24,31,-4],[46,58,-6],15,11)
 joint([46,58,-6],[53,80,-7],11,9)
 joint([53,80,-7],[54,97,-9],9,8)
 nails.push([54,92,-.6,5.1])
 const merge=(a,b,k)=>Math.min(a,b)-Math.max(0,k-Math.abs(a-b))**2/(4*k)
 function field(x,y,z){
 let d=(Math.sqrt((x/40)**2+((y-55)/53)**2+(z/17)**2)-1)*17
 d=merge(d,(Math.sqrt((x/30)**2+((y-4)/44)**2+(z/19)**2)-1)*19,9)
 d=merge(d,(Math.sqrt((x/39)**2+((y-77)/22)**2+(z/12)**2)-1)*12,6)
 for(let i=0;i<bones.length;i++){
 const b=bones[i],u=x-b[0],v=y-b[1],w=z-b[2]
 if(Math.abs(u)>36||Math.abs(v)>62)continue
 const t=Math.max(0,Math.min(1,(u*b[3]+v*b[4]+w*b[5])*b[6]))
 const sd=Math.sqrt((u-t*b[3])**2+(v-t*b[4])**2+(w-t*b[5])**2)-b[7]-t*b[8]
 d=merge(d,sd,i%3===0?5:1.6)
 }
 return d
 }
 const X=49,Y=94,Z=23,S=X*Y,stride=[1,X,S],samples=new Float32Array(S*Z),ids=new Int32Array(S*Z)
 for(let z=0;z<Z;z++)for(let y=0;y<Y;y++)for(let x=0;x<X;x++)
 samples[x+y*X+z*S]=field(x*2.5-49,y*2.5-45,z*2.5-27)
 const corners=[0,1,X,X+1,S,S+1,S+X,S+X+1]
 for(let z=0;z<Z-1;z++)for(let y=0;y<Y-1;y++)for(let x=0;x<X-1;x++){
 const i=x+y*X+z*S,inside=samples[i]<0
 if(corners.every(v=>(samples[i+v]<0)===inside))continue
 const p=[0,0,0];let count=0
 for(let c=0;c<8;c++)for(let k=0;k<3;k++){
 if(c&(1<<k))continue
 const j=i+corners[c],a=samples[j],b=samples[j+stride[k]]
 if((a<0)===(b<0))continue
 for(let n=0;n<3;n++)p[n]+=(c>>n)&1
 p[k]+=a/(a-b);count++
 }
 ids[i]=points.length
 points.push([(x+p[0]/count)*2.5-49,(y+p[1]/count)*2.5-45,(z+p[2]/count)*2.5-27])
 for(let k=0;k<3;k++){
 if((samples[i+stride[k]]<0)===inside)continue
 const u=stride[(k+1)%3],v=stride[(k+2)%3],a=ids[i],b=ids[i-u],c=ids[i-u-v],d=ids[i-v]
 faces.push(...(inside?[a,b,c,a,c,d]:[a,d,c,a,c,b]))
 }
 }
 return {points,faces,nails}
}
const handData=handForm()
function fingers(p,wrist,d,angle,pose){
 const g=group(p,...wrist),pos=[],colors=[],cross=pose==='upper'||pose==='lower'
 g.rotation.z=angle
 if(pose==='sill')g.rotation.y=.35
 function bend(x,y,z){
 const t=Math.max(0,y-76)/100
 if(cross){
 // Wrap over the outer edge of the opposite upper sleeve.
 const lower=pose==='lower'
 z-=(lower?80:5)*Math.max(0,y)/100+(lower?0:32)*t*t
 z+=Math.max(0,x-38)*.42
 z-=(lower?4:9)*Math.sin(Math.min(1,Math.max(0,y)/95)*1.57)
 if(lower){y*=.64; x*=.53}else x*=1-.09*t
 }else if(pose==='sill'){
 z-=t*t*19
 }else{
 z+=t*t*32
 if(x>36){const f=Math.min(1,Math.max(0,(y-34)/59))*Math.min(1,(x-36)/6);z+=f*51;x-=f*12}
 }
 return [d*x*.001,-y*.001,z*.001]
 }
 for(let [x,y,z] of handData.points){
 pos.push(...bend(x,y,z))
 const joint=Math.exp(-(((y-85)/10)**2))+.7*Math.exp(-(((y-122)/7)**2))
 const tendon=Math.cos(.31*x+.012*y)*Math.exp(-(((y-51)/30)**2))
 const light=.94+.055*tendon+.035*sin(x*17+y*43)-.15*Math.max(0,1-z/10)*Math.min(1,Math.max(0,y/80))
 colors.push(light,light-.105*joint,light-.09*joint)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(d<0?handData.faces:handData.faces.slice().reverse());geo.computeVertexNormals()
 mesh(g,geo,new T.MeshStandardMaterial({color:0xad7965,roughness:.8,vertexColors:true}),0,0,0)
 const nail=new T.MeshStandardMaterial({color:0xc38f81,roughness:.55,side:T.DoubleSide})
 for(const [x,y,z,r] of handData.nails)patch3(g,nail,12,6,(u,v)=>{
 const a=u*6.283,t=.96*v
 return [...bend(x+r*cos(a)*t,y+6*sin(a)*t,z+.65-1.6*t*t),u,v]
 })
 return g
}

// Sweep one continuous sleeve through the elbow. Transport the cross-section
// without flipping when the forearm crosses the chest.
function sleeve(p,a,b,c,forward=0){
 const A=new T.Vector3(...a),B=new T.Vector3(...b),C=new T.Vector3(...c)
 const start=A.clone().lerp(B,-.225),end=C.clone().lerp(B,.07)
 const curve=new T.CatmullRomCurve3([start,A,A.clone().lerp(B,.72).add(new T.Vector3(0,0,forward)),B,B.clone().lerp(C,.24),end])
 const frames=curve.computeFrenetFrames(84,false)
 const bend=curve.getLengths(200)[120]/curve.getLength()
 const cols=[]
 patch3(p,clothSleeve,40,84,(u,t,j)=>{
 const angle=u*6.2831853,s=sin(angle),h=cos(angle)
 const axis=frames.normals[j].clone().multiplyScalar(h).addScaledVector(frames.binormals[j],s)
 const f=t-bend+.046*h+.014*sin(angle*2+1)
 const wave=sin(110*f+1.6*s)*Math.exp(-f*f*65)*(.6+.4*s)
 const pull=sin(84*t+4*h)*Math.exp(-((t-.8)**2)*50)
 const cap=Math.sqrt(Math.max(.003,1-Math.max(0,1-t/.117)**2))
 const radius=(.079-.027*t+.003*sin(5*angle+6*t)+.0065*wave+.0025*pull+.002*cos(3*angle-3*t))*cap
 const q=curve.getPointAt(t).addScaledVector(axis,radius)
 const light=.91+.24*wave+.08*pull-.36*Math.exp(-((t-.982)**2)*90000)-.24*Math.exp(-((t-.138)**2)*25000)
 cols.push(light,light,light)
 return [...q.toArray(),u,t*1.35]
 }).geometry.setAttribute('color',new T.Float32BufferAttribute(cols,3))
 rod(p,end.toArray(),c,.046,linen,.044)
 rod(p,end.toArray(),end.clone().lerp(C,.15).toArray(),.053,cloth)
 for(let i=0;i<3;i++){
 const t=.953-i*.031,j=Math.round(t*84)
 const q=curve.getPointAt(t).addScaledVector(frames.binormals[j],.055)
 egg(p,...q.toArray(),.005,.005,.005,0x151519)
 }
}
const clothSleeve=cloth.clone()
clothSleeve.vertexColors=true
const collarShadow=new T.MeshStandardMaterial({color:0x958a81,side:T.DoubleSide})
function friend(big){
 const p=group(room2,big?.775:.012,0,big?-2.382:-2.165)
 p.rotation.y=big?-.175:.19
 const torso=group(p,0,big?.067:0,0)
 torso.scale.x=big?1.115:1
 torso.rotation.x=big?.05:-.018
 torso.position.z=big?-.063:0
 for(let d of [-1,1]){
 const foot=d*(big?.207:.146),z=big?(d===1?.568:.43):(d===1?.09:-.048)
 const knee=[d*(big?.178:.106),.506,z*(big?.78:.54)]
 limb(p,[d*.092,big?.967:.926,0],knee,.103,.08,cloth)
 limb(p,knee,[foot,.079,z],.081,.072,cloth)
 egg(p,foot,.065,z+.042,.078,.069,.153,0x27232a).rotation.y=d*.15
 egg(p,foot,.026,z+.044,.08,.025,.156,0x151416).rotation.y=d*.15
 egg(p,foot,.006,z+.028,.123,.004,.201,new T.MeshBasicMaterial({color:0x080708,transparent:true,opacity:.57}))
 }
 const rows=[[.794,.18,.129],[.811,.185,.13],[.936,.186,.134],[1.11,.16,.108],[1.23,.17,.117],[1.36,.196,.129],[1.431,.22,.11],[1.47,.209,.097],[1.49,.162,.083],[1.516,.074,.069],[1.516,.003,.003]]
 tailor(torso,rows,cloth)
 rod(torso,[0,1.435,0],[0,1.626,.019],.067,flesh,.06)
 tailor(torso,[[1.49,.072,.076,.008],[1.515,.071,.071,.009],[1.533,.066,.066,.009]],linen)
 function front(x,y){
 let k=1;while(k<rows.length-2&&rows[k][0]<y)k++
 const l=rows[k-1],r=rows[k],f=(y-l[0])/(r[0]-l[0])
 return (l[2]+f*(r[2]-l[2]))*Math.sqrt(Math.max(.02,1-(x/(l[1]+f*(r[1]-l[1])))**2))
 }
 const seam=v=>.071*v+.008*sin(3.14*v)
 // Raised placket, shaded folds under the collar and tension toward the button.
 const shirt=linen.clone(),tints=[]
 shirt.vertexColors=true
 patch3(torso,shirt,48,70,(u,v)=>{
 const y=1.145+.369*v,x=(2*u-1)*seam(v),s=Math.abs(x)
 const fold=sin(176*s+6*v+sin(28*v))*.0016+sin(95*y+70*s)*.0009
 const shadow=.89-.26*Math.exp(-((s-.044)**2)/.0006-((y-1.465)**2)/.0019)-.19*Math.abs(2*u-1)**6
 tints.push(shadow,shadow,shadow)
 return [x,y,front(x,y)+.006+fold,x*3,y*3]
 }).geometry.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 patch3(torso,linen,8,36,(u,v)=>{
 const x=(u-.5)*.021,y=1.195+.297*v
 return [x,y,front(x,y)+.009+.001*sin(3.14*u),x*3,y*3]
 })
 const piping=new T.MeshStandardMaterial({color:0x15151c,roughness:.88})
 function line3(points,r,m){
 mesh(torso,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q))),24,r,6,false),m,0,0,0)
 }
 for(let d of [-1,1]){
 // Each row describes the inner and outer edges of a rolled notch lapel.
 const cut=[[1.136,0,.005],[1.18,.007,.029],[1.27,.024,.075],[1.35,.04,.113],[1.412,.053,.141],[1.431,.057,.118],[1.438,.059,.102],[1.458,.063,.131],[1.482,.066,.103],[1.509,.062,.074]]
 const outline=[]
 patch3(torso,trim,22,54,(u,v)=>{
 const f=v*(cut.length-1),k=Math.min(Math.floor(f),cut.length-2)
 const lerp=i=>cut[k][i]+(cut[k+1][i]-cut[k][i])*(f-k)
 const y=lerp(0),x=d*(lerp(1)*(1-u)+lerp(2)*u)
 const z=front(x,y)+.009+(.008*(1-u)+.007*sin(Math.PI*u))*sin(Math.PI*v)**.6
 if(u===1)outline.push([x,y,z-.001])
 return [x,y,z,x*3,y*3]
 })
 line3(outline,.0018,piping)
 // Turned-down collar with a shadow on the shirt.
 for(let shadow of [true,false])patch3(torso,shadow?collarShadow:linen,16,16,(u,v)=>{
 const x=d*((.008+.06*u)*(1-v)+(.046+.002*u)*v)
 const y=1.506+.015*u-(.068+.015*u)*v-(shadow?.004:0)
 const z=front(x,y)+.016+.006*sin(Math.PI*u)+.003*v-(shadow?.004:0)
 return [x,y,z,x*4,y*4]
 })
 patch3(torso,trim,16,5,(u,v)=>{
 const x=d*(.049+u*.104),y=.983-.019*u+.036*v+.003*sin(3.14*u)
 return [x,y,front(x,y)+.006+.002*sin(v*3.14),x*3,y*3]
 })
 }
 line3([[.001,1.144,.119],[.006,1.03,.128],[.005,.927,.137],[-.008,.842,.134],[-.045,.796,.128]],.002,piping)
 patch3(torso,trim,12,4,(u,v)=>{
 const x=.099+.068*u,y=1.287+.012*u+.013*v
 return [x,y,front(x,y)+.006,x*3,y*3]
 })
 for(let y of [1.223,1.306,1.389,1.476]){
 const z=front(0,y)+.012
 egg(torso,0,y,z,.005,.005,.002,0xeee6d9)
 for(let d of [-1,1])egg(torso,d*.0015,y,z+.002,.0008,.0008,.0005,0x65594e)
 }
 for(let y of [1.139,1.055]){
 const z=front(0,y)+.012
 egg(torso,.004,y,z,.011,.011,.005,0x37333a)
 egg(torso,.004,y,z+.003,.008,.008,.003,0x161419)
 }
 const head=portrait3(torso,big)
 if(big)head.scale.x=.94
 head.rotation.z=big?-.037:.026
 if(big){
 const support=group(torso,.202,1.421,0);p.userData.support=support
 sleeve(support,[0,0,0],[.059,-.292,-.103],[.038,-.558,-.178])
 p.userData.rest=fingers(support,[.038,-.559,-.18],-1,1.59,'sill')
 arm=group(torso,-.206,1.415,0)
 sleeve(arm,[0,0,0],[-.033,-.308,-.034],[-.027,-.58,.09])
 grip=group(arm,-.027,-.584,.091)
 fingers(grip,[0,0,0],1,.05,'offer')
 }else for(let d of [-1,1]){
 const upper=d<0
 const elbow=[d*.222,upper?1.105:1.175,upper?.241:.208]
 const wrist=upper?[.108,1.113,.310]:[-.092,1.245,.149]
 sleeve(torso,[d*.202,1.422,0],elbow,wrist,upper?.054:0)
 fingers(torso,wrist,-d,upper?2.38:-1.59,upper?'upper':'lower')
 }
 pair.push({head,p,torso})
}
let grip
friend(false);friend(true)
const fillFaces=new T.PointLight(0xffeddb,1.22,2.65)
fillFaces.position.set(.42,1.77,-1.19);room2.add(fillFaces)
function friendsPose(t,reach){
 for(let {head,p} of pair){
 head.userData.speak(head===pair[actor]?.head?mouthLevel():0)
 const a=Math.atan2(eye[0]-p.position.x,eye[2]-p.position.z)-p.rotation.y
 head.rotation.y+=.10*(Math.max(-.65,Math.min(.65,a))-head.rotation.y)
 head.rotation.x=(returned?-.19:0)+(p===pair[1].p?.052:.036)+.013*sin(t*1.43+p.position.x)
 }
 arm.rotation.x=-.19-1.19*reach
 grip.rotation.x=1.38*reach
}
