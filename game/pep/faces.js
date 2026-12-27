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
 if(who==='гусь'||who==='костян'||who==='саня'){
 const [mx,my,span,angle]=who==='гусь'?[109,83,38,0]:who==='костян'?[181,149,45,.14]:[79.1,101.7,13,0]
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
