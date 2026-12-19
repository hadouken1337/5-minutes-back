// Local coordinates in metres, +Z faces the room. Rest heights 1.86 / 1.76.
const classPhoto='data:image/jpeg;base64,@@class.jpg@@'
const pair=[],cloth=new T.MeshStandardMaterial({color:0x252631,roughness:.9,side:T.DoubleSide})
const trim=new T.MeshStandardMaterial({color:0x353540,roughness:.7,side:T.DoubleSide})
const linen=new T.MeshStandardMaterial({color:0xf2eee6,side:T.DoubleSide})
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
 return [x+w*sin(a),y,z+d*cos(a)]
 })
}
function plate(p,m,...points){
 return patch3(p,m,1,1,(u,v)=>points[u+v*2])
}
function portrait3(parent,big){
 const skin=canvas2(320,480),tex=new T.CanvasTexture(skin.canvas)
 tex.colorSpace=T.SRGBColorSpace
 skin.fillStyle='#a57964';skin.fillRect(0,0,320,480)
 const image=new Image()
 image.onload=()=>{
 // Register the pupils and chin separately for the two faces.
 const [x,y,w,h]=big?[267,354,155,234]:[1383,450,141,209]
 skin.drawImage(image,(x-w/2)*1.25,(y-h/2)*1.25,w*1.25,h*1.25,0,0,320,480)
 skin.save();skin.scale(1,1.43)
 const edge=skin.createRadialGradient(160,163,103,160,163,151)
 edge.addColorStop(0,'#a5796400');edge.addColorStop(1,'#a57964')
 skin.fillStyle=edge;skin.fillRect(0,0,320,330);skin.restore()
 tex.needsUpdate=true
 }
 image.src=classPhoto
 const mat=new T.MeshStandardMaterial({map:tex,roughness:.98,side:T.DoubleSide})
 const head=group(parent,0,1.647,.035)
 const levels=[[-116,14,18,57],[-110,36,39,42],[-92,55,60,21],[-68,69,76,3],[-38,74,89,-4],[-14,77,94,-6],[8,76,96,-7],[36,78,97,-7],[69,76,91,-9],[92,62,73,-9],[111,38,53,-7],[117,4,8,-7]]
 patch3(head,mat,72,64,(u,v)=>{
 let y=v*233-116,k=1
 while(k<levels.length-1&&y>levels[k][0])k++
 const l=levels[k-1],r=levels[k],f=(y-l[0])/(r[0]-l[0]),mix=i=>l[i]+(r[i]-l[i])*f
 const a=(u-.5)*Math.PI*2,c=cos(a),x=mix(1)*sin(a),g=(dx,dy,w,h)=>Math.exp(-(((Math.abs(x)-dx)/w)**2+((y-dy)/h)**2))
 let z=mix(3)+mix(2)*c
 if(c>0)z+=Math.min(1,c*3)*(16*g(0,-29,11,12)+12*g(0,-16,9,25)+6*g(13,-34,6,6)-6*g(30,0,19,10)+4*g(30,13,22,9)+7*g(39,-29,24,20)+4*g(0,-64,27,6)+5*g(0,-94,22,13))
 return [x*.001,y*.001,z*.001,.5+(c>0?x/155:Math.sign(x)*.5),.5+y/234]
 })
 for(let d of [-1,1]){
 egg(head,d*.075,-.022,-.005,.014,.032,.02,flesh)
 egg(head,d*.086,-.022,-.003,.004,.018,.011,0x775040)
 }
 const hair=new T.MeshStandardMaterial({color:big?0x563e2d:0x37291f,roughness:.76,side:T.DoubleSide})
 function scalp(a,v){
 let c=cos(a),s=sin(a),ang=(1.75-.40*c-.31*Math.min(1,Math.max(0,c*1.52))+(big?0:.136*sin(a*3+1)*Math.max(0,c)))*(1-v)
 let r=sin(ang)*(1+.007*sin(96*a+3*v)+.005*cos(46*a+5*v))
 return [.093*s*r,.012+.124*cos(ang),-.005+.118*c*r]
 }
 patch3(head,hair,208,20,(u,v)=>scalp(u*Math.PI*2,v))
 if(big){
 egg(head,0,.114,-.106,.051,.05,.052,hair)
 egg(head,0,.083,-.075,.034,.023,.032,0x231918)
 }else{
 egg(head,-.023,.081,.052,.055,.029,.048,hair).rotation.z=.34
 }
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
 tailor(torso,[[.79,.179,.121],[.811,.185,.126],[.936,.182,.129],[1.11,.16,.107],[1.23,.17,.114],[1.36,.196,.129],[1.431,.22,.11],[1.47,.209,.097],[1.49,.162,.083],[1.49,.083,.073],[1.49,.004,.004]],cloth)
 rod(torso,[0,1.435,0],[0,1.626,.019],.067,flesh,.06)
 for(let d of [-1,1]){
 const tip=[0,1.095,.118],edge=[d*.096,1.468,.126]
 plate(torso,linen,tip,tip,[0,1.468,.141],edge)
 plate(torso,linen,[0,1.468,.141],edge,[0,1.5,.087],[d*.068,1.518,.045])
 plate(torso,trim,tip,[d*.159,1.365,.098],edge,[d*.119,1.411,.12])
 plate(torso,trim,edge,[d*.158,1.402,.099],[d*.072,1.517,.049],[d*.125,1.487,.073])
 plate(torso,linen,[d*.048,1.412,.158],[d*.094,1.458,.13],[0,1.469,.155],[d*.066,1.526,.054])
 egg(torso,d*.196,1.407,0,.077,.075,.082,cloth)
 cube(torso,d*.117,.978,.102,.107,.026,.014,trim).rotation.z=d*.06
 }
 for(let y of [1.245,1.32,1.395])egg(torso,0,y,.118+(y-1.095)*.093,.005,.005,.003,0xbfb8ac)
 for(let y of [1.124,1.044])egg(torso,.008,y,.121,.011,.011,.006,0x0f1014)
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
