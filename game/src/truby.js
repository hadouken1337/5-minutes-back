// North is -Z. Photo UVs use the 1200 px wide survey panorama.
function buildTruby(){
 const scene=new T.Scene(),sky=0xb3b9c3,blocks=[],batches=new Map()
 scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky,.033)
 scene.add(new T.HemisphereLight(0xdce5ff,0x927c69,1.56))
 const sun=new T.DirectionalLight(0xffefd7,1.1);sun.position.set(-5,9,3);scene.add(sun)
 let seed=365
 const r=()=>((seed=seed*16807%2147483647)/2147483647)
 const atlas=new T.TextureLoader().load('data:image/jpeg;base64,@@pipes.jpg@@')
 atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=8
 const photoMat=new T.MeshBasicMaterial({map:atlas,color:0xdfdfe5,side:T.DoubleSide})
 function panel(parent,x,y,z,w,h,ang,uv){
 const g=new T.PlaneGeometry(w,h)
 uv.forEach(([a,b],i)=>g.attributes.uv.setXY(i,a/1200,1-b/514.5))
 const o=mesh(parent,g,photoMat,x,y,z);o.rotation.y=ang;return o
 }
 const box=new T.BoxGeometry(),pole=new T.CylinderGeometry(1,1,1,12),dummy=new T.Object3D()
 function add(geo,col,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 if(!batches.has(geo))batches.set(geo,[])
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix()
 batches.get(geo).push([dummy.matrix.clone(),new T.Color(col)])
 }
 const B=(...a)=>add(box,...a),P=(c,x,y,z,w,h)=>add(pole,c,x,y,z,w,h,w)
 const rect=(x,z,w,d)=>blocks.push([x,z,w/2+.24,d/2+.24])
 function canvas(w,h,draw){
 const a=canvas2(w,h);draw(a)
 const map=new T.CanvasTexture(a.canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6;map.wrapS=map.wrapT=T.RepeatWrapping
 return map
 }
 const noise=Float32Array.from({length:65536},r)
 function n(x,y){
 let a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,i=(a+256*b)&65535
 return (noise[i]*(1-u)+noise[(i+1)&65535]*u)*(1-v)+(noise[(i+256)&65535]*(1-u)+noise[(i+257)&65535]*u)*v
 }
 const ground=canvas(1024,3072,a=>{
 const img=a.createImageData(1024,3072)
 for(let j=0;j<3072;j++)for(let i=0;i<1024;i++){
 const x=i/32-13,z=j/32-54,u=Math.abs(x-2.42-.44*Math.sin(z*.43)-.32*Math.sin(z*.72))
 const grit=r(),patch=n(i/58,j/58)*.32+n(i/14,j/14)*.26+n(i/4,j/4)*.24+grit*.18
 const foot=Math.min(1,Math.max(0,1.3-u*1.35)),brush=Math.max(0,1-Math.abs(x+.3)/2)
 const ice=Math.min(1,Math.max(0,(patch-.395-foot*.24-brush*.24)*8))
 const shade=(1-.63*Math.max(0,1-Math.abs(x+.32)/1.22))*(1-.46*Math.max(0,1-Math.max(0,Math.abs(z-8)-2.5,8-x)/1.6))*(1-.47*Math.max(0,1-Math.max(0,Math.abs(z-19)-1.65,8-x)/1.5))
 const k=(i+j*1024)*4,l=shade*(19+patch*115+ice*110+grit*28+foot*27)
 img.data[k]=l;img.data[k+1]=l*(.88+.12*ice);img.data[k+2]=l*(.75+.32*ice);img.data[k+3]=255
 }
 a.putImageData(img,0,0)
 for(let i=0;i<22000;i++){
 a.fillStyle=r()<.45?'#453a2d70':'#dddbe14d';a.fillRect(r()*1024,r()*3072,1+r()*3,1+r()*6)
 }
 })
 mesh(scene,new T.PlaneGeometry(32,96),new T.MeshBasicMaterial({map:ground,color:0xccccdb}),3,0,-6).rotation.x=-Math.PI/2
 const wall=canvas(512,512,a=>{
 a.fillStyle='#827c70';a.fillRect(0,0,512,512)
 for(let j=0;j<28;j++)for(let i=-1;i<13;i++){
 const t=125+r()*60;a.fillStyle='rgb('+t+','+(t*.92)+','+(t*.76)+')';a.fillRect(42*i+j%2*21,18.3*j,40,16.7)
 }
 for(let i=0;i<35000;i++){a.fillStyle='rgba(29,22,18,'+r()*.35+')';a.fillRect(512*r(),512*r(),1+r()*4,1+r()*5)}
 })
 const brick=new T.MeshStandardMaterial({map:wall,roughness:1})
 function shed(x,z,w,d,h,material){
 rect(x,z,w,d);cube(scene,x,h/2,z,w,h,d,material)
 B(0x302d28,x,h+.065,z,w+.23,.15,d+.2);B(0xaba9a4,x,h+.155,z,w+.19,.04,d+.16)
 B(0x46403a,x,.16,z,w+.045,.32,d+.045)
 }
 shed(10.3,8,4.6,5,2.52,brick);shed(14.5,8.4,4,7.8,3.54,brick)
 panel(scene,10.3,1.26,10.54,4.61,2.53,0,[[476,232],[613,232],[477,324],[613,318]])
 panel(scene,7.965,1.26,8,5,2.52,-Math.PI/2,[[436,248],[476,233],[436,300],[476,324]])
 panel(scene,14.5,1.77,12.34,4,3.54,0,[[699,171],[771,206],[695,307],[770,282]])
 B(0x392d24,10.3,1.24,10.565,.021,2.47,.02)
 for(let d of [-1,1])B(0x312c29,10.3+d*.09,1.14,10.59,.04,.22,.07)
 shed(9.9,19,3.8,3.3,3.15,brick)
 panel(scene,9.9,1.575,20.69,3.8,3.16,0,[[935,154],[1128,180],[935,350],[1125,327]])
 panel(scene,7.96,1.58,19,3.3,3.16,-Math.PI/2,[[866,201],[934,154],[866,322],[934,350]])
 for(let j=0;j<3;j++)B(0x746e62,10.85,.07+j*.12,21.04-j*.12,1.56,.14,.69)
 rect(10.85,21,1.5,.7)
 for(let i=0;i<96;i++){
 let x=5+r()*3.8,z=11.4+r()*3.3
 B([0x685544,0x363738,0x877254,0x9c917e][i%4],x,.06+r()*.26,z,.16+r()*.57,.12+r()*.26,.27+r()*.38,r()-.5,r()*4,r()-.5)
 }
 rect(6.9,13,3.6,3)
 for(let i=0;i<8;i++)B(0x957957,5.6,.24+i*.054,14.6-i*.14,1.13,.052,.095,.35,.08)
 for(let x of [5.15,6.04])B(0x604735,x,.39,14.13,.075,.09,1.3,.35,.08)
 // Fence along the eastern boundary and its return by the substation.
 for(let z=-49;z<20;z+=2.5){
 B(0x736f65,12,1,z,.16,2,2.49);B(0x504d47,11.9,1,z,.19,2.13,.12)
 B(0x433e37,11.96,2.02,z,.24,.085,2.49)
 for(let j=0;j<4;j++)B(0x665f55,11.907,.34+j*.45,z,.036,.035,2.4)
 }
 for(let x=12;x<21;x+=2.5)B(0x777268,x,1,20,.14,2,2.49,0,Math.PI/2)
 // Two-storey nursery, weathered ochre stucco, glazed stair bay.
 for(let wing=0;wing<2;wing++){
 const x=wing?17.8:19.1,z=wing?8:-10
 B(0xac9470,x+4,3.54,z,8,7.08,17.92)
 B(0x49453d,x+4,7.15,z,8.48,.21,18)
 B(0xaea698,x+4,7.31,z,8.3,.12,18)
 for(let y of [2.26,5.51]){
 B(0x827259,x-.05,y-1.42,z,.17,.22,17.9)
 for(let j=-2;j<=2;j++){
 const u=z+j*3.48
 B(0x433831,x-.05,y,u,.12,2.32,2.94)
 for(let k=-1;k<=1;k++){
 B(0xb9ae8e,x-.14,y,u+k*.91,.105,2.17,.92)
 B(r()<.1?0xc99c62:0x394347,x-.21,y,u+k*.91,.05,2,.81)
 B(0xa19781,x-.25,y+.53,u+k*.91,.04,.067,.9)
 B([0x864939,0x44655c,0x706744][(j+2)%3],x-.19,y-1.37,u+k*.91,.1,.38,.9)
 }
 B(0x726952,x-.24,y-1.11,u,.28,.112,3)
 }
 }
 }
 const fir=new T.ConeGeometry(1,1,11)
 for(let i=0;i<24;i++){
 const x=13+r()*3.7,z=r()*39-22
 P(0x524535,x,1.8,z,.055,3.6)
 for(let j=0;j<6;j++)add(fir,j%2?0x343b32:0x404237,x,2.1+j*.6,z,1.35-j*.16,2.5-j*.14,1.35-j*.16,.05,r(),.08)
 }
 function block(x,z,rot,count){
 const g=group(scene,x,0,z);g.rotation.y=rot
 const facade=canvas(1536,768,a=>{
 for(let j=0;j<5;j++)for(let i=0;i<10;i++){
 const x=i*154,y=j*154,b=115+r()*36
 a.fillStyle='#494441';a.fillRect(x,y,154,154)
 a.fillStyle='rgb('+b+','+(b*.97)+','+(b*.89)+')';a.fillRect(x+1,y+1,151,151)
 for(let l=0;l<150;l++){a.fillStyle='rgba(41,36,29,'+r()*.14+')';a.fillRect(x+r()*149,y+r()*110,2,r()*42)}
 a.fillStyle='#252527';a.fillRect(x+30,y+27,96,88);a.fillStyle=r()<.4?'#bfbdb1':'#766b59';a.fillRect(x+33,y+32,89,80)
 for(let k=0;k<3;k++){
 a.fillStyle=r()<.07?'#d8a256':r()<.4?'#4c555c':'#26292c';a.fillRect(x+36+k*29,y+36,25,72)
 }
 a.fillStyle='#999184';a.fillRect(x+28,y+110,100,5)
 }
 for(let i=0;i<110000;i++){a.fillStyle='#271f192b';a.fillRect(r()*1536,r()*768,2,2)}
 })
 facade.repeat.x=count/10
 cube(g,0,7.6,-4.04,count*3,15.2,8,0x66625c)
 mesh(g,new T.PlaneGeometry(count*3,15),new T.MeshBasicMaterial({map:facade}),0,7.6,0)
 cube(g,0,15.2,0,count*3,.23,.49,0x383536)
 for(let k=1;k<count;k+=5){
 const x=(k-count/2)*3
 cube(g,x,15.62,-1.2,1.6,1.3,1.2,0x544e47)
 for(let j=1;j<5;j++){
 cube(g,x,3*j+.25,.6,3,.18,1.28,0x4b4844)
 cube(g,x,3*j+.84,1.16,2.89,1,.1,j%2?0x696d68:0x645449)
 }
 }
 }
 block(-8.6,-7,Math.PI/2,32);block(5,34,Math.PI,10)
 const metal=canvas(512,256,a=>{
 for(let y=0;y<256;y++)for(let x=0;x<512;x++){
 const s=n(x/32,y/22)*.45+n(x/7,y/6)*.33+r()*.22
 a.fillStyle=s<.32?'#292428':s>.68?'#994926':'#553a2e';a.fillRect(x,y,1,1)
 }
 for(let i=0;i<3200;i++){a.fillStyle='rgba(20,18,14,'+r()*.4+')';a.fillRect(r()*512,r()*256,r()*36,1)}
 })
 const rusty=new T.MeshStandardMaterial({map:metal,bumpMap:metal,bumpScale:.003,roughness:.8})
 for(let z=-49;z<20;z+=3){
 B(0x696257,-.32,.206,z,1.53,.412,.29)
 for(let x of [-.65,.01]){
 const pipe=mesh(scene,new T.CylinderGeometry(.208,.208,3,20),rusty,x,.62,z+1.5);pipe.rotation.x=Math.PI/2
 const sleeve=r()<.29
 if(sleeve){
 add(pole,0x89969a,x,.62,z+1.4,.221,2.4,.221,Math.PI/2)
 for(let k=0;k<12;k++)add(pole,0x56595a,x,.62,z+.2+k*.21,.224,.015,.224,Math.PI/2)
 }
 add(pole,0x392c22,x,.62,z,.229,.075,.229,Math.PI/2)
 }
 }
 rect(-.32,-14.5,1.14,69)
 const twigs=[]
 function twig(x,y,z,X,Y,Z){twigs.push(x,y,z,X,Y,Z)}
 for(let z=-40;z<=20;z+=15){
 P(0x605648,-1.7,3.8,z,.105,7.6);rect(-1.7,z,.24,.24)
 B(0x352e27,-1.7,7.23,z,1.48,.085,.09)
 for(let d of [-.58,0,.58]){
 P(0x262524,-1.7+d,7.34,z,.054,.21)
 for(let k=0;k<16;k++){
 const h=k=>7.42-.56*Math.sin(Math.PI*k/16)
 twig(-1.7+d,h(k),z+k*.9375,-1.7+d,h(k+1),z+(k+1)*.9375)
 }
 }
 }
 const trees=[]
 for(let k=0;k<4;k++){
 const map=canvas(768,1024,a=>{
 function limb(x,y,angle,len,w){
 const u=x+len*Math.sin(angle),v=y-len*Math.cos(angle)
 a.strokeStyle=w>7?'#302a25':'#423630';a.lineWidth=w;a.lineCap='round'
 a.beginPath();a.moveTo(x,y);a.lineTo(u,v);a.stroke()
 if(w>.82&&v>0){
 limb(u,v,angle*.87+(r()-.5)*.49,len*(.74+r()*.15),w*.79)
 limb(u,v,angle+(r()<.5?-1:1)*(.28+r()*.78),len*.74,w*.67)
 }
 }
 a.translate(384,1024);a.scale(.56,.79);a.translate(-384,-1024);for(let j=0;j<3;j++)limb(384,1020,(r()-.5)*.48,155,25)
 })
 trees.push(new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}))
 }
 const treePlane=new T.PlaneGeometry(1,1)
 for(let i=0;i<76;i++){
 const x=i<38?-7+r()*4:5+r()*6,z=r()*78-46
 if(x>0&&z>2&&z<23)continue
 const h=4+r()*11
 const tree=mesh(scene,treePlane,trees[i%4],x,h*.49,z);tree.scale.set(h*.8,h,1)
 tree.rotation.y=x<0?.85:-.7
 const tree2=tree.clone();tree2.rotation.y+=1.57;scene.add(tree2)
 if(h>7)rect(x,z,.18,.18)
 }
 for(let j=0;j<2300;j++){
 const x=r()*19-8,z=r()*70-40
 if(x>.4&&x<4.2||x>4&&z>4&&z<22||x>-.92&&x<.3)continue
 const h=.12+r()**3*1.15
 for(let k=0;k<7;k++)twig(x,0,z,x+(r()-.5)*h,h*r(),z+(r()-.5)*h)
 }
 const bag=new T.DodecahedronGeometry(1,0)
 for(let i=0;i<210;i++){
 const x=r()*19-8,z=r()*64-38
 if(x>1.3&&x<3.6||x>4.5&&z>5&&z<21)continue
 const h=.26+r()*.72
 for(let j=0;j<21;j++){
 const u=x+(r()-.5)*h*1.6,v=z+(r()-.5)*h*1.6,y=h*(.42+r()*.6)
 twig(x,0,z,u,y,v);twig(u,y,v,u+r()*.25-.12,y+.23*r(),v+r()*.24-.12)
 for(let l=0;l<3;l++)B([0x604129,0x705238,0x412f22][l],u+r()*.16,y*r(),v,.08,.026,.057,r()*4,r()*4,r()*4)
 }
 }
 for(let i=0;i<350;i++){
 const x=r()*18-7,z=r()*62-36
 if(x>1.5&&x<3.3)continue
 for(let k=0;k<4;k++){
 const u=x+r()*.95,v=z+r()*.8
 if(k===0&&i%4===0){
 add(bag,i%3?0x242729:0x57534c,u,.136,v,.22,.187,.178,0,r()*5)
 B(0x262727,u,.325,v,.066,.094,.08,.2,r())
 }else if(k===1){
 add(pole,i%2?0x344636:0x665139,u,.043,v,.041,.19,.041,1.57)
 add(pole,0x374337,u,.043,v+.119,.019,.066,.019,1.57)
 }else B([0xb4a995,0x836044,0x767a80,0x67413a][i%4],u,.016,v,.05+r()*.18,.015,.045+r()*.16,r()*.12,r()*6,.07)
 }
 }
 const branches=new T.BufferGeometry()
 branches.setAttribute('position',new T.Float32BufferAttribute(twigs,3))
 scene.add(new T.LineSegments(branches,new T.LineBasicMaterial({color:0x43362e})))
 for(const [geo,list] of batches){
 const instance=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.93}),list.length)
 list.forEach(([m,c],i)=>{instance.setMatrixAt(i,m);instance.setColorAt(i,c)})
 scene.add(instance)
 }
 function free(x,z){
 return z> -37&&z<31.8&&x> -8.16&&x<11.62&&!blocks.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)
 }
 function tick(){
 const t=Math.max(0,Math.min(1,(-eye[2]-16)/20),Math.min(1,(eye[2]-23)/8.5))
 scene.fog.density=.033+.11*t*t+2.6*t**9
 }
 return {scene,free,tick}
}
