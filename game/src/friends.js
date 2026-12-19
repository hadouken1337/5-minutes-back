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
const cloth=suiting(0x424248,suitWool,weave,.52)
const trim=suiting(0x525257,suitWool,weave,.42)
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
 return patch3(p,m,32,rows.length-1,(u,v,i)=>{
 const [y,w,d,z=0,x=0]=rows[i],a=6.2831853*u
 const len=rows[rows.length-1][0]-rows[0][0],bend=.0011*sin(7*a+v*13)*sin(3.14*v)+.0008*sin(4*a+v*22)
 return [x+(w+bend)*sin(a),y,z+(d+bend)*cos(a),u*(len>.6?2:1),(y-rows[0][0])*2]
 })
}
function plate(p,m,...points){
 return patch3(p,m,1,1,(u,v)=>points[u+v*2])
}
// Wrap both cheeks, ears and nape around one surface. Coordinates in millimetres.
function portrait3(parent,big){
 const head=group(parent,0,1.647,.035)
 const levels=[[-122,31,34,25],[-115,37,48,30],[-106,46,57,25],[-91,57,65,16],[-68,68,77,3],[-38,74,89,-4],[-14,77,94,-6],[8,76,96,-7],[36,78,97,-7],[64,75,92,-9],[85,65,80,-10],[101,51,62,-11],[112,33,40,-11],[119,0,0,-12]]
 const clamp=x=>Math.min(1,Math.max(0,x)),sqr=x=>x*x
 function shape(y,a){
 let k=1
 while(k<levels.length-1&&y>levels[k][0])k++
 const l=levels[k-1],r=levels[k],f=(y-l[0])/(r[0]-l[0]),mix=i=>l[i]+(r[i]-l[i])*f
 const c=cos(a),x=mix(1)*sin(a)*(big?1.025:1),g=(dx,dy,w,h)=>Math.exp(-sqr((Math.abs(x)-dx)/w)-sqr((y-dy)/h))
 let z=mix(3)+mix(2)*c
 if(c>0)z+=clamp(c*3)*(14*g(0,-31,12,10)+13*g(0,-17,9,25)+6*g(13,-36,6,6)-8*g(31,0,19,10)+4*g(31,-1,10,5)+5*g(30,14,22,9)+7*g(43,-30,22,21)+3*g(0,-61,27,4)+4*g(0,-69,23,5)-3*g(0,-78,21,5)+6*g(0,-94,22,13))
 const v=(y+21)/29,u=(z+9+v*5)/(15+2*v),radius=Math.hypot(u,v)
 const ear=Math.exp(-sqr((radius-.8)/.16)),ridge=Math.exp(-sqr((u+.22)/.23)-sqr(v/.58)),pit=Math.exp(-sqr((u-.17)/.36)-sqr(v/.49))
 const lift=6*ear+3*ridge-2*pit+4*clamp(1-radius*radius)
 return [x+Math.sign(x)*lift,y,z,ear,ridge,pit,radius]
 }
 const line=a=>{const c=cos(a),s=sin(a)
 return -13+82*clamp((c-.24)*2.12)-58*clamp(-c*1.35)+4*sin(5*a)+2*cos(9*a)+(big?5:-12+9*sin(a*3+.4))*clamp(c*2)+11*Math.exp(-sqr((Math.abs(a)-1.61)/.25))}
 const skin=canvas2(1024,512),tex=new T.CanvasTexture(skin.canvas)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 skin.fillStyle='#956856';skin.fillRect(0,0,1024,512)
 const image=new Image()
 image.onload=()=>{
 const tmp=canvas2(360,512),[cx,cy,w,h]=big?[267,354,155,234]:[1383,450,141,209]
 tmp.drawImage(image,(cx-w/2)*1.25,(cy-h/2)*1.25,w*1.25,h*1.25,0,0,360,512)
 const src=tmp.getImageData(0,0,360,512).data,atlas=skin.createImageData(1024,512)
 for(let row=0;row<512;row++)for(let col=0;col<1024;col++){
 const a=(col/1023-.5)*Math.PI*2,y=119-row*241/511
 const [x,,z,ear,ridge,pit,radius]=shape(y,a)
 const sx=Math.round(179+Math.max(-157,Math.min(157,x*2.28))),sy=Math.round(255-2.13*y)
 const j=4*(sx+360*sy),dst=4*(col+1024*row)
 const photoWeight=clamp((1.28-Math.abs(a))/.47)*clamp((y+111)/20)*clamp((85-y)/19)
 const grain=4*sin(col*36.82+row*24.124)*cos(col*row*.136)
 const hair=clamp((y-line(a)+5+grain*.5)/11)*clamp((radius-.76)*4)
 const tone=(1+.13*ear+.1*ridge-.47*pit-.16*clamp((1-radius)*6))*(.74+.26*clamp((y+118)/68))*(.83+.17*cos(a))
 for(let i=0;i<3;i++){
 const val=src[j+i],sharp=val*1.13+.42*(val-.25*(src[j+i-12]+src[j+i+12]+src[j+i-4320]+src[j+i+4320]))
 const base=[161,112,92][i]*tone
 let value=base+(sharp-base)*photoWeight
 if(y< -99||y>84)value=base+(value-base||0)
 atlas.data[dst+i]=value*(1-.79*hair)+grain*(1+hair*2)
 }
 atlas.data[dst+3]=255
 }
 skin.putImageData(atlas,0,0);tex.needsUpdate=true
 }
 image.src=classPhoto
 const mat=new T.MeshStandardMaterial({map:tex,roughness:.91,side:T.DoubleSide})
 patch3(head,mat,208,112,(u,v)=>shape(v*241-122,(u-.5)*Math.PI*2).slice(0,3).map(n=>n*.001))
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
 const b=a+w+(big?.53*sin(a)*t:(.67*front+.23*sin(a))*t)+curl*.08*sin(4*t)
 const y=start+(119-start)*sin(t*1.57),[x,,z]=shape(y,b)
 const puff=(1+extra*3+(big?5:10)*front*sin(Math.PI*t)+sin(4*t)*curl*2)*(d===0?1:.82)
 return [(x+sin(b)*puff*(1-t))*.001,(y+puff*t)*.001,(z+cos(b)*puff*(1-t)-t*8)*.001]
 },.012+rand()*.028,(big?.062:.033)*(.45+rand()*1.25))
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
 const b=a+.55*t+w,y=line(a)-dy+43*t-11*sin(4*t),[x,,z]=shape(y,b)
 return [(x+sin(b)*4)*.001,y*.001,(z+4+5*sin(3*t)+dy*.3)*.001]
 },.026,.018+rand()*.052)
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
function fingers(p,x,y,z,d,angle){
 const g=group(p,x,y,z);g.rotation.z=angle
 egg(g,0,-.036,0,.041,.053,.024,flesh)
 for(let i=0;i<4;i++){
 let len=[.039,.044,.042,.034][i]
 egg(g,(i-1.5)*.018*d,-.064-len*.55,.005,.0096,len,.012,flesh).rotation.x=.16
 }
 egg(g,-d*.036,-.041,.012,.014,.036,.014,flesh).rotation.z=-d*.48
}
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
 const seam=(v)=>.086*v+.009*sin(3.14*v)
 // All panels share the jacket surface and a few millimetres of fabric allowance.
 patch3(torso,linen,24,52,(u,v)=>{
 const y=1.108+.402*v,x=(2*u-1)*seam(v)
 return [x,y,front(x,y)+.005+.0012*cos(10*u+v*5)*sin(v*3.14)+.002*Math.exp(-((u-.5)**2)*560),x*2,y*2]
 })
 for(let d of [-1,1]){
 patch3(torso,trim,10,44,(u,v)=>{
 const y=1.102+.394*v,x=d*(seam(v)*.94+u*(.066*sin(2.84*v)+.013*v))
 return [x,y,front(x,y)+.007+.004*sin(u*3.14),x*2,y*2]
 })
 patch3(torso,linen,12,16,(u,v)=>{
 const x=d*(.049*(1-v)+v*.068*u+.035*(1-v)*u),y=1.414+.087*v+.014*u
 return [x,y,front(x,y)+.012+.002*sin(3.14*u),x*3,y*3]
 })
 egg(torso,d*.196,1.407,0,.077,.075,.082,cloth)
 patch3(torso,trim,10,3,(u,v)=>{
 const x=d*(.058+u*.098),y=.992-.017*u+.021*v
 return [x,y,front(x,y)+.004,x*3,y*3]
 })
 }
 for(let y of [1.207,1.282,1.357,1.432])egg(torso,0,y,front(0,y)+.009,.005,.005,.003,0xbfb8ac)
 for(let y of [1.1,1.022])egg(torso,.008,y,front(0,y)+.006,.011,.011,.006,0x0f1014)
 const head=portrait3(torso,big)
 if(big)head.scale.x=.94
 head.rotation.z=big?-.037:.026
 if(big){
 limb(torso,[.202,1.421,0],[.261,1.129,-.103],.079,.062,cloth)
 limb(torso,[.261,1.129,-.103],[.24,.863,-.178],.062,.05,cloth)
 fingers(torso,.24,.862,-.18,1,1.44)
 arm=group(torso,-.206,1.415,0)
 limb(arm,[0,0,0],[-.033,-.308,-.034],.081,.061,cloth)
 limb(arm,[-.033,-.308,-.034],[-.027,-.56,.082],.063,.052,cloth)
 rod(arm,[-.027,-.56,.082],[-.027,-.58,.09],.048,linen)
 grip=group(arm,-.027,-.584,.091)
 fingers(grip,0,0,0,-1,.05)
 }else for(let d of [-1,1]){
 const elbow=[d*.206,d<0?1.151:1.118,.148],wrist=[-d*.134,d<0?1.292:1.22,d<0?.231:.164]
 limb(torso,[d*.202,1.422,0],elbow,.079,.062,cloth)
 limb(torso,elbow,wrist,.067,.053,cloth)
 rod(torso,wrist,[wrist[0]-d*.022,wrist[1]+.008,wrist[2]],.047,linen)
 fingers(torso,wrist[0]-d*.014,wrist[1],wrist[2],d,-d*1.93)
 }
 pair.push({head,p})
}
let grip
friend(false);friend(true)
const fillFaces=new T.PointLight(0xffeddb,1.22,2.65)
fillFaces.position.set(.42,1.77,-1.19);room2.add(fillFaces)
function friendsPose(t,reach){
 for(let {head,p} of pair){
 const a=Math.atan2(eye[0]-p.position.x,eye[2]-p.position.z)-p.rotation.y
 head.rotation.y+=.10*(Math.max(-.65,Math.min(.65,a))-head.rotation.y)
 head.rotation.x=(p===pair[1].p?.052:.036)+.013*sin(t*1.43+p.position.x)
 }
 arm.rotation.x=-.19-1.19*reach
 grip.rotation.x=1.38*reach
}
