'use strict'
const T=THREE,$=id=>document.getElementById(id),sin=Math.sin,cos=Math.cos,pi=Math.PI,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),V=(...v)=>new T.Vector3(...v)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(69,1,.022,64),renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
const canvas=renderer.domElement
document.body.prepend(canvas);scene.add(cam);scene.background=new T.Color(0x101525)
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.3,1700/innerWidth));renderer.setSize(innerWidth,innerHeight)}
onresize=resize;resize()
function group(p,x=0,y=0,z=0){let a=new T.Group();p.add(a);a.position.set(x,y,z);return a}
const room=group(scene),stuff=group(room),fixtures=group(room),outside=group(scene),cache=new Map(),plain=c=>{if(c?.isMaterial)return c;if(!cache.has(c))cache.set(c,new T.MeshStandardMaterial({color:c,roughness:.8}));return cache.get(c)}
function mesh(p,g,m,x=0,y=0,z=0){let o=new T.Mesh(g,plain(m));p.add(o);o.position.set(x,y,z);return o}
const unit=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,20,14)
function box(p,x,y,z,w,h,d,m){let o=mesh(p,unit,m,x,y,z);o.scale.set(w,h,d);return o}
function egg(p,x,y,z,w,h,d,m){let a=mesh(p,sphere,m,x,y,z);a.scale.set(w,h,d);return a}
function rod(p,a,b,r,m,R=r){let u=V(...a),v=V(...b),o=mesh(p,new T.CylinderGeometry(R,r,u.distanceTo(v),18),m,...u.clone().lerp(v,.5).toArray());o.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize());return o}
function canvas2(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
function painted(draw,w=512,h=512){let c=canvas2(w,h);draw(c,w,h);return new T.CanvasTexture(c.canvas)}
function tex(key,color=0xffffff,x=1,y=1){let map=typeof key==='string'?new T.TextureLoader().load(assets[key]):key;map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.repeat.set(x,y);map.anisotropy=4;return new T.MeshStandardMaterial({map,color,roughness:.88,side:T.DoubleSide})}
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
function slab(p,x,z,w,d,m){box(p,x,-.055,z,w,.11,d,m);box(p,x,2.77,z,w,.12,d,ceiling)}
function wall(p,x,z,w,d,m=paper){box(p,x,1.35,z,w,2.7,d,m);box(p,x,.05,z,w+.023,.1,d+.023,dark)}
slab(room,3.22,2.8,7.14,5.6,floorM);slab(outside,6.18,-1.45,4.9,2.9,tile);box(room,4.07,.004,1.01,2,.008,2,tile)
for(const [z,d] of [[.16,.32],[2.79,.62],[5.43,.34]])wall(room,-.35,z,.1,d)
for(const z of [1.4,4.18]){
 box(room,-.35,.4,z,.1,.8,2.16,paper)
 box(room,-.35,2.55,z,.1,.34,2.16,paper)
 box(room,-.35,.05,z,.123,.1,2.16,dark)
}
wall(room,2.42,0,5.56,.1);wall(room,3.04,1,.1,2.1,porcelain);wall(room,4.08,2.05,2.15,.1,porcelain)
wall(room,5.14,.55,.1,1.1,blue);wall(room,5.14,2,.1,.2,blue)
wall(room,6.79,2.8,.1,5.6,blue);wall(room,5.16,4.32,.1,2.56,blue);wall(room,4.64,3.04,1.1,.1,blue);wall(room,2.42,5.6,5.56,.1)
box(room,1.52,2.53,2.05,3.04,.36,.15,paper)
wall(outside,4.48,0,1.5,.11);wall(outside,7.43,0,2.4,.11);wall(outside,6.18,-2.9,4.9,.1);wall(outside,8.63,-1.45,.1,2.9)
box(outside,6.18,.52,-2.83,4.9,1.04,.04,0x366457);for(let x of [4.48,7.43])box(outside,x,.52,-.068,x<5?1.5:2.4,1.04,.04,0x366457)
box(outside,8.56,.52,-1.45,.04,1.04,2.86,0x366457)
for(let x of [7.54,5.73])for(let z of [-2.8,-.095])if(x!==5.73||z!==-.095){box(outside,x,1.05,z,1.03,2.1,.12,x===7.54?dark:coal);egg(outside,x+.36,1,z+(z<-1?.09:-.09),.047,.05,.05,iron)}

box(outside,8.5,1.45,-1.45,.13,1.14,1.16,0x709aa9)
for(let i=0;i<6;i++)box(outside,8.42,1.22+Math.floor(i/3)*.36,-1.78+i%3*.33,.04,.16,.22,0x343632)
rod(outside,[8.44,1.9,-1.43],[8.44,2.7,-1.43],.017,coal)
function door(x,z,a,m,w){
 let frame=group(room,x,0,z);frame.rotation.y=a
 for(let s of [-1,1])box(frame,w*s/2,1.08,0,.068,2.16,.155,dark)
 box(frame,0,2.41,0,w+.08,.6,.11,a?blue:paper)
 let leaf=group(frame,-w/2)
 box(leaf,w/2,1.06,0,w,2.12,.064,m)
 for(let s of [-1,1]){for(let y of [.5,1.55])box(leaf,w/2,y,s*.038,w-.19,.76,.018,m);rod(leaf,[w-.115,1,0],[w-.115,1,s*.11],.024,iron);box(leaf,w-.17,1,s*.108,.17,.035,.038,iron)}
 return leaf
}
const entry=door(5.73,0,0,dark,1),bathDoor=door(5.14,1.5,pi/2,birch,.8),bedDoor=door(5.96,5.57,0,birch,1.51)
box(outside,5.11,1.36,-.105,.077,.124,.048,white);egg(entry,.5,1.55,.06,.02,.02,.02,iron)
flat(stuff,5.7,.015,.52,.9,.51,tex('rug'))
const mirrorMat=new T.MeshPhongMaterial({color:0x95877d,specular:0xffffff})
box(room,6.7,1.47,2.61,.083,1.48,.65,dark);box(room,6.65,1.47,2.61,.04,1.4,.58,mirrorMat)
for(let i=0;i<4;i++)egg(stuff,6.05,.08,3.2+i*.18,.155,.082,.08,i<2?coal:0x514735)
const lights=[]
function light(p,x,y,z,col,power,range,bulb=true){let o=new T.PointLight(col,power,range,1.65);o.position.set(x,y,z);p.add(o);o.userData.power=power;lights.push(o)
 if(bulb){rod(p,[x,2.7,z],[x,y,z],.009,coal);o.userData.bulb=egg(p,x,y,z,.105,.079,.105,glow(col))}
 return o}
const sky=new T.HemisphereLight(0xfff5e5,0xb7a499,.83);scene.add(sky)
const tableLamp=light(room,1.46,2.18,3.67,0xffdb94,5,4.7),cookLight=light(room,1.57,2.48,1,0xffecd4,4.8,4),hallLight=light(room,5.73,2.53,1.34,0xffe6bc,2.75,3.25),washLight=light(room,4,2.47,1,0xfff5de,3.6,3),porch=light(outside,5.69,2.39,-.42,0xffdfb5,4,4.5),pcLight=light(stuff,4.49,1.44,4.97,0xaacaff,1,2,false)
mesh(room,new T.CylinderGeometry(.085,.29,.17,36,1,true),new T.MeshStandardMaterial({color:0x9b6b32,side:T.DoubleSide}),1.46,2.28,3.67)
const switches=[[3.96,2.104,tableLamp,0],[2.986,1.78,cookLight,-pi/2],[5.194,.94,washLight,pi/2],[6.396,.059,hallLight,0]]

box(room,4.08,1.14,.064,1.95,2.23,.03,porcelain)
box(fixtures,3.47,.31,1,.69,.61,1.78,0x367b76);box(fixtures,3.47,.627,1,.77,.081,1.84,white);box(fixtures,3.47,.67,1,.651,.014,1.68,0xaaa79c)
solid(fixtures,3.47,1,.77,1.84)
egg(fixtures,4.59,.34,.36,.25,.18,.33,white);box(fixtures,4.59,.64,.19,.4,.6,.2,white);egg(fixtures,4.59,.49,.42,.18,.016,.205,0x89857a)
egg(fixtures,4.05,.86,.29,.337,.147,.26,white);egg(fixtures,4.05,.974,.29,.24,.036,.16,iron)
rod(fixtures,[4,.93,.14],[4,1.18,.14],.023,iron);rod(fixtures,[4,1.18,.14],[4,1.18,.32],.023,iron)
const water=rod(fixtures,[4,.98,.32],[4,1.18,.32],.013,0x91c8db);water.visible=false
box(fixtures,4.06,1.61,.116,.75,.73,.083,0x1b8c96)
const glass=plane(fixtures,4.06,1.61,.163,.676,.655,mirrorMat)
box(fixtures,4.06,1.235,.19,.76,.038,.2,0x227e8d)
for(let i=0;i<5;i++){let x=3.76+i*.12;rod(fixtures,[x,1.25,.21],[x,1.35+.042*(i%3),.21],.036,[0x298483,white,0x5d7338][i%3])}
for(let i=0;i<9;i++){let z=.24+i*.185;egg(fixtures,3.102,1.04+.17*sin(i*3),z,.009,.05,.094,i%2?0x318eac:0xe69757)}
box(fixtures,4.32,.46,1.68,.54,.92,.6,white);box(fixtures,4.32,.94,1.66,.52,.039,.49,0xefece6);box(fixtures,4.32,.975,1.94,.54,.13,.105,white)
for(let x of [4.17,4.34,4.46])rod(fixtures,[x,.986,1.94],[x,1.037,1.94],.033,iron)
solid(fixtures,4.32,1.68,.56,.63);solid(fixtures,4.37,.29,1.17,.54)
function bucket(p,x,y,z){
 let b=group(p,x,y,z),m=new T.MeshStandardMaterial({color:0x56b6a4,side:T.DoubleSide,roughness:.51})
 mesh(b,new T.CylinderGeometry(.169,.128,.296,40,1,true),m,0,.148)
 mesh(b,new T.TorusGeometry(.169,.011,10,48),m,0,.296).rotation.x=pi/2
 rod(b,[0,0,0],[0,.17,0],.126,0x274947,.15)
 rod(b,[0,.15,0],[0,.279,0],.057,0x46281a,.052);rod(b,[0,.279,0],[0,.34,0],.052,0x352117,.017);rod(b,[0,.34,0],[0,.365,0],.019,iron)
 mesh(b,new T.TorusGeometry(.173,.006,8,36,pi),coal,0,.265).rotation.x=-1.52
 return b
}
const tub=bucket(stuff,4.3,.96,1.62)
