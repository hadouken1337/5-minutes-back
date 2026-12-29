// North is -Z. Yard surfaces are generated locally.
function buildTruby(){
 const scene=new T.Scene(),sky=0x536580,blocks=[],batches=new Map()
 scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky,.033)
 scene.add(new T.HemisphereLight(0xdce5ff,0x726065,.87))
 const sun=new T.DirectionalLight(0xb7ceff,.51);sun.position.set(-5,9,3);scene.add(sun)
 const intact=[],facades=[];let fragile=false
 let seed=365
 const r=()=>((seed=seed*16807%2147483647)/2147483647)
 const box=new T.BoxGeometry(),pole=new T.CylinderGeometry(1,1,1,12),dummy=new T.Object3D()
 function add(geo,col,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 if(!batches.has(geo))batches.set(geo,[])
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix()
 batches.get(geo).push([dummy.matrix.clone(),new T.Color(col),fragile])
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
 for(let i=0;i<200;i++){
 const j=i%100,side=i<100?1:-1
 a.save();a.translate(32*(13+(side>0?4.7:-2.2)+Math.sin(j*.19)*.67+(j%2)*.21),32*(77-j*.47))
 a.rotate(.21*Math.cos(j*.19)+(j%2?-.14:.14))
 a.fillStyle='#322e3070';a.fillRect(-1,-4,3,5);a.fillRect(-1,2,3,2);a.restore()
 }
 for(let i=0;i<70;i++){
 a.fillStyle='#64595433';a.beginPath();a.ellipse(585+32*Math.sin(i*17),2100+34*Math.cos(i*13),5,24,i,0,7);a.fill()
 }
 for(let i=0;i<22000;i++){
 a.fillStyle=r()<.45?'#453a2d70':'#dddbe14d';a.fillRect(r()*1024,r()*3072,1+r()*3,1+r()*6)
 }
 })
 // Continue snow beyond all playable edges. Keep the same texel density.
 ground.repeat.set(7,3)
 const snowSurface=mesh(scene,new T.PlaneGeometry(224,288),new T.MeshPhongMaterial({map:ground,color:0x97a8c6,
  emissive:0x596887,emissiveMap:ground,emissiveIntensity:.75,
  bumpMap:ground,bumpScale:.0018,specular:0x443c32,shininess:27}),3,0,-6);snowSurface.rotation.x=-Math.PI/2
 function weather(kind){
 return canvas(768,768,a=>{
 const img=a.createImageData(768,768)
 for(let y=0;y<768;y++)for(let x=0;x<768;x++){
 const i=4*(768*y+x),row=Math.floor(y/24),u=(x+row%2*38.4)%76.8,v=y%24
 const grain=r(),dirt=n(x/73,y/62)*.42+n(x/21,y/14)*.3+n(x/6,y/5)*.18+grain*.1
 const stain=50*(dirt-.5)+31*(grain-.5)-43*Math.pow(y/768,6)-34*Math.max(0,n(x/9,1)-.55)*(1-y/768)
 let tone=153+stain,red=1,blue=.95
 if(kind==='brick'){
 const joint=Math.min(u,76.8-u,v,24-v)+grain*1.6
 tone+=42+35*(n(Math.floor((x+row%2*38.4)/76.8),row)-.5)
 red=1.074;blue=.835
 if(joint<2.1){tone=113+stain;red=1.02;blue=.93}
 else if(joint<3.6)tone+=v<4||u<4?30:-23
 }else if(kind==='iron'){
 tone=69+stain;red=1.79;blue=.74
 if(dirt<.32||grain<.035){tone=43+stain*.5;red=1.31}
 }else if(grain<.012||dirt<.24)tone-=43
 img.data[i]=tone*red;img.data[i+1]=tone;img.data[i+2]=tone*blue;img.data[i+3]=255
 }
 a.putImageData(img,0,0)
 for(let i=0;i<200;i++){
 const j=i%100,side=i<100?1:-1
 a.save();a.translate(32*(13+(side>0?4.7:-2.2)+Math.sin(j*.19)*.67+(j%2)*.21),32*(77-j*.47))
 a.rotate(.21*Math.cos(j*.19)+(j%2?-.14:.14))
 a.fillStyle='#322e3070';a.fillRect(-1,-4,3,5);a.fillRect(-1,2,3,2);a.restore()
 }
 for(let i=0;i<70;i++){
 a.fillStyle='#64595433';a.beginPath();a.ellipse(585+32*Math.sin(i*17),2100+34*Math.cos(i*13),5,24,i,0,7);a.fill()
 }
 if(kind==='cement')for(let j=0;j<13;j++){
 let x=r()*768,y=r()*650;a.strokeStyle='#302d294d';a.beginPath();a.moveTo(x,y)
 for(let k=0;k<16;k++){x+=r()*13-7;y+=r()*9;a.lineTo(x,y)}
 a.stroke()
 }
 })
 }
 const brick=weather('brick'),cement=weather('cement'),iron=weather('iron')
 function slab(x,y,z,w,h,d,map){
 const tex=map.clone();tex.needsUpdate=true
 tex.repeat.set(Math.max(w,d)/2.75,h/2.75)
 return cube(scene,x,y,z,w,h,d,new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.014,roughness:.93}))
 }
 function shed(x,z,w,d,h){
 rect(x,z,w,d)
 for(const s of [-1,1]){
 slab(x+s*(w/2-.06),h/2,z,.12,h,d,brick)
 slab(x,h/2,z+s*(d/2-.06),w,h,.12,brick)
 }
 B(0x302d28,x,h+.065,z,w+.23,.15,d+.2);B(0xaba9a4,x,h+.155,z,w+.19,.04,d+.16)
 B(0x46403a,x,.16,z,w+.045,.32,d+.045)
 }
 shed(14.5,8.4,4,7.8,3.54)
 const garageStart=scene.children.length;fragile=true
 // Precast concrete garage, recessed side panels and deep portal.
 rect(10.3,8,4.6,5)
 slab(10.3,1.3,5.6,4.6,2.6,.2,cement)
 for(const s of [-1,1]){
 slab(10.3+s*2.15,1.29,8,.21,2.58,5,cement)
 for(const z of [5.56,7.19,8.82,10.45])slab(10.3+s*2.24,1.32,z,.19,2.64,.15,cement)
 slab(10.3+s*1.95,1.3,10.46,.65,2.6,.22,cement)
 }
 slab(10.3,2.48,10.49,4.6,.37,.31,cement)
 slab(10.3,2.72,8,4.87,.22,5.39,cement)
 B(0x484441,10.3,2.86,8,4.93,.085,5.43)
 B(0x363330,10.3,.085,8,4.69,.17,5.24)
 B(0x181818,10.3,1.21,10.22,3.38,2.21,.09)
 for(const s of [-1,1]){
 const x=10.3+s*.813
 slab(x,1.22,10.29,1.609,2.13,.052,cement).material.color.setHex(0x777868)
 for(const k of [-1,1])B(0x423e36,x+k*.765,1.22,10.326,.048,2.14,.043)
 for(const y of [.22,1.18,2.22])B(0x464438,x,y,10.335,1.57,.055,.038)
 B(0x242320,10.3+s*.103,1.08,10.38,.034,.21,.062)
 }
 intact.push(...scene.children.slice(garageStart));fragile=false
 shed(9.9,19,3.8,3.3,3.15)
 const sign=canvas(128,128,a=>{
 a.fillStyle='#171612';a.beginPath();a.moveTo(64,3);a.lineTo(126,114);a.lineTo(2,114);a.fill()
 a.fillStyle='#dfad39';a.beginPath();a.moveTo(64,15);a.lineTo(116,108);a.lineTo(12,108);a.fill()
 a.fillStyle='#221d15';a.beginPath();a.moveTo(69,29);for(const [x,y] of [[43,72],[63,66],[55,101],[86,51],[63,57]])a.lineTo(x,y);a.fill()
 })
 for(const x of [9.03,10.77]){
 B(0x282628,x,1.49,20.68,1.43,2.59,.07)
 for(const s of [-1,1]){
 slab(x+.34*s,1.39,20.73,.67,2.13,.059,iron)
 for(const y of [.73,2.12,2.65]){
 B(0x342622,x+.34*s,y,20.77,.5,.386,.034)
 for(let k=-3;k<=3;k++)B(0x743c2b,x+.34*s,y+k*.05,20.806,.49,.038,.057,.35)
 }
 for(const y of [.49,1.84])P(0x412c24,x+s*.65,y,20.8,.028,.16)
 B(0x392c24,x+s*.063,1.26,20.8,.036,.189,.06)
 }
 mesh(scene,new T.PlaneGeometry(.31,.31),new T.MeshBasicMaterial({map:sign,alphaTest:.5}),x,1.59,20.82)
 }
 for(const z of [18.1,19.92]){
 B(0x302d28,7.91,2.31,z,.2,.47,.86)
 for(let k=0;k<7;k++)B(0x644338,7.8,2.12+.061*k,z,.06,.04,.81)
 }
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
 const spike=new T.ConeGeometry(1,1,4)
 function fence(x,z,dx,dz,count){
 for(let i=0;i<count;i++){
 const a=x+i*dx*2.4,b=z+i*dz*2.4
 B(0x353439,a,1.08,b,.106,2.16,.106)
 B(0x585452,a,2.16,b,.15,.048,.15)
 for(const y of [.32,1.69])B(0x373636,a+dx*1.2,y,b+dz*1.2,dx*2.4+.04,.066,dz*2.4+.04)
 for(let j=1;j<15;j++){
 const u=a+dx*j*.16,v=b+dz*j*.16
 B(0x454344,u,1,v,.036,1.89,.036)
 add(spike,0x353335,u,2.017,v,.052,.156,.052)
 }
 }
 }
 fence(12,-49.6,0,1,29);fence(12,20,1,0,10)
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
 facades.push({g,count,facade});intact.push(g)
 facade.repeat.x=count/10
 const finish=new T.MeshBasicMaterial({color:0x8997af,map:facade})
 function section(left,right,bottom,top){
 const geo=new T.PlaneGeometry(right-left,top-bottom),uv=geo.attributes.uv
 for(let i=0;i<4;i++)uv.setXY(i,.5+(uv.getX(i)?right:left)/(count*3),((uv.getY(i)?top:bottom)-.1)/15)
 mesh(g,geo,finish,(left+right)/2,(bottom+top)/2,0)
 cube(g,(left+right)/2,(bottom+top)/2,-4.04,right-left,top-bottom,8,0x66625c)
 }
 if(rot===Math.PI){
 section(-15,15,1.02,15.1);section(-15,4.65,0,1.02);section(6,15,0,1.02)
 B(0x131314,-.325,.49,34.38,1.35,1.1,.08)
 for(let y of [.18,1.03])B(0x544e49,-.325,y,33.96,1.56,.127,.21)
 for(let x of [-1.052,.402])B(0x534d48,x,.61,33.96,.104,.85,.21)
 }else section(-count*1.5,count*1.5,0,15.1)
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
 for(let z=-49;z<34;z+=3){
 B(0x696257,-.32,.206,z,1.53,.412,.29)
 for(let x of [-.65,.01]){
 fragile=z===2||z===-19
 const pipe=mesh(scene,new T.CylinderGeometry(.208,.208,3,32),rusty,x,.62,z+1.5);pipe.rotation.x=Math.PI/2
 if(fragile)intact.push(pipe)
 const sleeve=r()<.29
 if(sleeve){
 add(pole,0x89969a,x,.62,z+1.4,.221,2.4,.221,Math.PI/2)
 for(let k=0;k<12;k++)add(pole,0x56595a,x,.62,z+.2+k*.21,.224,.015,.224,Math.PI/2)
 }
 fragile=false
 add(pole,0x392c22,x,.62,z,.229,.075,.229,Math.PI/2)
 for(let s of [-1,1])add(pole,0x725441,x,.62,z+s*.038,.246,.018,.246,Math.PI/2)
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4
  add(pole,0x403633,x+.227*Math.cos(a),.62+.227*Math.sin(a),z,.012,.123,.012,Math.PI/2)
 }
 }
 }
 rect(-.32,-7,1.14,84)
 const twigs=[]
 function twig(x,y,z,X,Y,Z){twigs.push(x,y,z,X,Y,Z)}
 for(let z=-40;z<=20;z+=15){
 P(0x605648,-1.7,3.8,z,.105,7.6);rect(-1.7,z,.24,.24)
 B(0x352e27,-1.7,7.23,z,1.48,.085,.09)
 for(let y of [.45,.74,2.1,2.54])P(0x443f3e,-1.7,y,z,.119,.039)
 B(0x534e49,-1.7,2.32,z+.123,.238,.48,.112)
 B(0x807d72,-1.7,2.32,z+.186,.21,.441,.024)
 for(let s of [-1,1])B(0x372f26,-1.7+.079*s,2.49,z+.206,.018,.018,.02)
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
 for(const [geo,all] of batches)for(const lost of [false,true]){
 const list=all.filter(a=>a[2]===lost);if(!list.length)continue
 const instance=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.93}),list.length)
 list.forEach(([m,c],i)=>{instance.setMatrixAt(i,m);instance.setColorAt(i,c)})
 scene.add(instance);if(lost)intact.push(instance)
 }
 function groundFree(x,z){
 return z> -27&&z<29.4&&x> -8.16&&x<11.62&&!blocks.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)
 }
 function tick(){
 const north=(-eye[2]-14)/13,south=(eye[2]-25)/4.4
 const edge=Math.max(0,(eye[0]-7)/4.62)*Math.min(1,Math.max(0,(eye[2]-20)/4))
 const t=Math.min(1,Math.max(0,north,south,edge))
 scene.fog.density=.038+.21*t*t
 }
 if(typeof winterYard==='undefined')return {scene,free:groundFree,tick}
 const playYard=winterYard(scene,groundFree,canvas,r,{intact,facades,snowSurface,rusty,cement,iron,trees})
 return {scene,...playYard,tick(dt){tick();playYard.update(dt)}}
}
