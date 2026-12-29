'use strict'
const T=THREE, $=id=>root.getElementById(id), V=(...a)=>new T.Vector3(...a), PI=Math.PI
const scene=new T.Scene(),cam=new T.PerspectiveCamera(69,1,.04,1300), renderer=new T.WebGLRenderer({antialias:true})
root.prepend(renderer.domElement)
function resize(){renderer.setPixelRatio(host.pixelRatio());renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
window.onresize=()=>{resize();render()};resize()
let seed=2016
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const range=(a,b)=>a+(b-a)*rand(),pick=a=>a[Math.floor(rand()*a.length)]
scene.fog=new T.FogExp2(0x495574,.008)
scene.add(new T.HemisphereLight(0xb8ccff,0x897887,.71))
const moon=new T.DirectionalLight(0xffdbc5,.48);moon.position.set(-5,5,8);scene.add(moon)
const daylight={value:0},clock={value:0}
function landscape(geometry,code){
 const m=new T.Mesh(geometry,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:clock,day:daylight,reflecting:{value:0}},
 vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',
 fragmentShader:`varying vec3 wp;uniform float t,day,reflecting;
 float hash(vec2 p){return fract(sin(dot(mod(p,800.),vec2(12.9898,78.233)))*43758.54);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 vec3 sky(vec3 d){
 float h=max(.0,d.y);float west=pow(max(0.,dot(d,normalize(vec3(-1.,0.,.42)))),4.);
 vec3 col=mix(vec3(.48,.49,.66)+west*vec3(.48,.09,-.09),vec3(.057,.092,.218),1.-exp(-h*5.));
 vec2 p=d.xz/(h+.04)*vec2(.65,1.7)+t*.004;
 float n=noise(p)*.52+noise(p*2.)*.26+noise(p*5.)*.15+noise(p*11.)*.07;
 col=mix(col,col*.44+vec3(.07,.035,.075),smoothstep(.46,.79,n)*smoothstep(.01,.12,h));
 vec3 l=normalize(vec3(.22,.23,1.));float a=distance(d,l);
 if(day>.5)return mix(vec3(.86,.91,.94),vec3(.21,.56,.91),smoothstep(.0,.63,h))+vec3(.23)*smoothstep(.48,.76,n);return col+vec3(.86,.87,.8)*(1.-smoothstep(.012,.014,a)+.16*exp(-a*12.))+step(.998,hash(floor(d.xy*650.)))*h*.4;}
 void main(){vec3 d=normalize(wp-cameraPosition); ${code} gl_FragColor=vec4(col,1.-reflecting*.72*exp(-length(wp.xz-vec2(-144.,5.72))*1.6));}`}))
 scene.add(m);return m
}
const sky=landscape(new T.SphereGeometry(900,40,25),'vec3 col=sky(d);')
const water=landscape(new T.PlaneGeometry(1500,1500),`
 if(wp.z< -30.)discard;vec2 p=wp.xz*vec2(2.6,14.);
 float a=noise(p+vec2(t*.3,t*1.6))-.5,b=noise(p*.42-t*.73)-.5;
 float wave=a*.55+b*.65;
 float detail=(noise(wp.xz*vec2(8.,39.)+vec2(t*.66,t*2.7))-.5)*(1.-smoothstep(4.,24.,distance(cameraPosition,wp)));
 vec3 r=normalize(vec3(d.x+wave*.09,-d.y+wave*.24+detail*.043,d.z));
 vec3 col=mix(vec3(.035,.081,.127),sky(r),.24+.49*pow(1.+d.y,4.))+wave*.052;
 float glint=pow(max(0.,dot(r,normalize(vec3(.22,.23,1.)))),360.);
 col+=vec3(.34,.43,.65)*glint*(1.-day);
 col+=vec3(.9,.76,.53)*smoothstep(.94,1.,sin(r.x*115.))*(1.-smoothstep(.0,.018,abs(r.y)))*.46;
 col+=vec3(.85,.51,.21)*exp(-abs(wp.x+144.+wave*3.)*.92)*exp(-abs(wp.z-6.)*.11)*max(0.,wave);
`);water.rotation.x=-PI/2
// Reuse geometry and batch static scenery by material.
const cube=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1,0),tube=new T.CylinderGeometry(1,1,1,12),plane=new T.PlaneGeometry()
const mats=new Map(),batches=new Map()
function mat(c){if(c.isMaterial)return c
 if(!mats.has(c))mats.set(c,typeof c==='string'&&c[0]==='!'?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshLambertMaterial({color:c}))
 return mats.get(c)}
function mesh(g,c,x,y,z,w,h,d,parent){
 const o=parent?new T.Mesh(g,mat(c)):new T.Object3D()
 o.position.set(x,y,z);o.scale.set(w,h,d)
 if(parent)parent.add(o)
 else{let m=mat(c),key=g.uuid+m.uuid;if(!batches.has(key))batches.set(key,{g,m,items:[]});batches.get(key).items.push(o)}
 return o
}
const box=(...a)=>mesh(cube,...a),rock=(...a)=>mesh(ball,...a)
function pole(c,x,y,z,X,Y,Z,r,parent){
 const dir=V(X-x,Y-y,Z-z),o=mesh(tube,c,(x+X)/2,(y+Y)/2,(z+Z)/2,r,dir.length(),r,parent)
 o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return o
}
function texture(draw,w=512,h=512){
 let cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'),w,h)
 let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;return tex
}
function surface(base,rx=1,ry=1,kind=''){
 let map=texture((c,w,h)=>{
 c.fillStyle=base;c.fillRect(0,0,w,h)
 if(kind==='asphalt'){
  for(let i=0;i<32;i++){
   c.strokeStyle=i%3?'#24243765':'#c6bbbb40';c.lineWidth=i%3?1.6:1
   c.beginPath()
   for(let j=0;j<=15;j++)c.lineTo((i*93)%512+j*4,((i*133)%512)+5*Math.sin(i+j*.64)+j*1.6)
   c.stroke()
  }
 }
 if(kind==='brick'||kind==='tile'){
 let a=kind==='brick'?32:64,b=a/2
 for(let j=0;j<h/b;j++)for(let i=-1;i<w/a;i++){c.fillStyle=pick(['#0002','#0001','#fff1','#fff2']);c.fillRect(i*a+j%2*b,j*b,a-1,b-1)}
 }
 for(let i=0;i<38000;i++){
 c.fillStyle=pick(['#fff1','#120e1420','#0001'])
 let s=i<600?range(3,19):range(.5,2)
 c.fillRect(rand()*w,rand()*h,kind==='wood'?s*8:s,kind==='wood'?1:s)
 }
 for(let i=0;i<28;i++){c.fillStyle='#1412210a';c.beginPath();c.arc(rand()*w,rand()*h,rand()*60,0,PI*2);c.fill()}
 });map.repeat.set(rx,ry);return new T.MeshLambertMaterial({map})
}
const asphalt=surface('#69666b',8,7,"asphalt"),dirt=surface('#736455',6,4),grass=surface('#465332',6,4),cement=surface('#c6c1af',2,1),plaster=surface('#e4d7ba',5,4),wood=surface('#926b50',1,1,'wood'),brick=surface('#c3a786',7,4,'brick'),tile=surface('#9a9391',1,2,'tile'),iron=0x5d6370
function sign(words,x,y,z,w,h,ink,bg,angle=0,hand=false){
 const map=texture((c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=ink;c.font=hand?'italic bold 59px cursive':'bold 74px Arial';c.textAlign='center'
 words.split('|').forEach((line,i)=>{if(hand)[...line].forEach((v,j)=>{c.save();c.translate(W/2+(j-(line.length-1)/2)*Math.min(36,880/line.length),90+i*105+range(-5,5));c.rotate(range(-.1,.1));c.fillText(v,0,0);c.restore()})
 else c.fillText(line,W/2,90+i*110,W-24)})},1024,words.includes('|')?232:128)
 let o=mesh(plane,new T.MeshBasicMaterial({map,transparent:true,side:T.DoubleSide}),x,y,z,w,h,1,scene);o.rotation.y=angle;return o
}
const halo=texture(c=>{let g=c.createRadialGradient(256,256,0,256,256,256);g.addColorStop(0,'#fff');g.addColorStop(.18,'#ffffff66');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,512,512)})
function glow(x,y,z,color,size,opacity){
 let s=new T.Sprite(new T.SpriteMaterial({map:halo,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 s.scale.setScalar(size);s.position.set(x,y,z);scene.add(s);return s
}
function lamp(x,z,warm){
 let c=warm?0xffb358:0xc2dcff
 pole(iron,x,2,z,x,2.65,z,.128);pole(iron,x,2.61,z,x,2.72,z,.153)
 box(iron,x,2.08,z,.4,.15,.4)
 pole(iron,x,2,z,x,7,z,.066);pole(iron,x,7,z,x,7.3,z+1,.04)
 box('!#ffefd2',x,7.24,z+1,.42,.13,.67);glow(x,7.2,z+1,c,5,.72)
 let l=new T.PointLight(c,warm?63:36,19,2);l.position.set(x,6.8,z+1);scene.add(l)
 for(let i=0;i<26;i++)rock('!#d0bd9b',x+range(-1,1),range(5.5,7),z+rand()*2,.009,.009,.009)
}
lamp(-145,-4,true);lamp(-22,-7,false);lamp(-66,-7,false)
// Shoreline and the raised esplanade
function slab(c,x1,z1,x2,z2,y){box(c,(x1+x2)/2,y-1.6,(z1+z2)/2,x2-x1,3.2,z2-z1)}
slab(grass,-230,-90,-7,1,1.96);slab(dirt,-169,-18,-108,1,2)
slab(asphalt,-108,-4,-7,.2,2);slab(tile,-145,-9,-143,1,2.025)
slab(asphalt,-7,-45,35,18,1.2);slab(asphalt,-11,0,-7,18,2);slab(asphalt,-11,18,35,22,2)
slab(surface('#b49c78',9,4),35,-40,170,9,1.12)
for(let i=0;i<5;i++){
 slab(cement,-7+i*.36,.15,-6.64+i*.36,2.65,2-i*.16)
 slab(cement,29,17.64-i*.36,31.5,18-i*.36,2-i*.16)
}
function rail(x,z,n,along=false,inside=false){
 const at=(u,y,a,b,c)=>box(c,x+(along?0:u),y,z+(along?u:0),along?b:a,c===iron?.036:.72,along?a:b)
 at(n/2,2.02,n,.25,cement)
 for(let i=0;i<=n;i+=3){
 box(cement,x+(along?0:i),2.27,z+(along?i:0),.38,.68,.38)
 box(iron,x+(along?0:i),2.625,z+(along?i:0),.418,.043,.418)
 for(let s of [-1,1])box(iron,x+(along?0:i)+s*.121,2.656,z+(along?i:0),.042,.022,.042)
 if(i===n)break
 for(let y of [2.54,2.86])at(i+1.5,y,3,.04,iron)
 for(let u of [.05,.64,2.36,2.95])box(iron,x+(along?0:i+u),2.62,z+(along?i+u:0),.034,.51,.034)
 for(let a of [0,1])for(let s of [-1,1]){
 let u=i+a*3,v=u+(a?-.64:.64)
 pole(iron,x+(along?0:u),2.70,z+(along?u:0),x+(along?0:v),2.70+s*.16,z+(along?v:0),.018)}
 }}
rail(-11,22,45);rail(-11,1,21,true);rail(-7,18,36);rail(31.5,18,3);rail(-7,3,15,true)
function fence(x,z,n,along,wire){
 let part=(u,y,w,h)=>box(iron,x+(along?0:u),y,z+(along?u:0),along?.04:w,h,along?w:.04)
 let base=wire?1.18:2
 for(let i=0;i<n;i+=wire?.26:.15)part(i,base+1,.022,2)
 for(let i=0;i<=n;i+=2.5)part(i,base+1,.088,2.16)
 for(let y=.12;y<2.1;y+=wire?.24:1.795)part(n/2,base+y,n,.022)
}
fence(34,-5,27,true,true);fence(-118,-4.3,111,false,false);fence(-118,-50,46,true,false)
sign('КУПАНИЕ ЗАПРЕЩЕНО',33.94,2.5,13,1.55,.47,'#fff','#9a372e',-PI/2)
for(let i=0;i<17;i++){box(cement,-13-i*3,2.5,.1,2.997,1,.29);box(iron,-13-i*3,3,.1,3,.08,.34)}
const graffiti=sign('ЗДЕСЬ БЫЛИ КАДЕТЫ И АШНИКИ.|2016 - НАВСЕГДА',-19,2.51,-.055,3.9,.61,'#131622','transparent',PI,true);graffiti.material.opacity=.36

// Buildings. Local facade coordinates face the lake, east or west.
function building(x,z,w,d,floors,kind){
 const dk=kind==='dk',home=kind==='home',h=floors*(dk?3.9:3),base=dk?1.2:2
 box(dk?plaster:home?brick:0x929eaa,x,base+h/2,z,w,h,d)
 box(iron,x,base+h+.27,z,w+.45,.45,d+.45)
 box(cement,x,base+h-.07,z,w+.5,.4,d+.5)
 for(let side of [0,1,-1]){
 let len=side?d:w,count=Math.floor(len/(dk?3.4:3))
 function face(c,u,y,out,W,H,D){box(c,x+(side?side*(w/2+out):u),base+y,z+(side?u:d/2+out),side?D:W,H,side?W:D)}
 face(iron,0,.32,.04,len,.64,.14)
 for(let i=0;i<count;i++){
 let u=len*((i+.5)/count-.5)
 if(dk&&i%2===0)face(plaster,u-1.6,h/2,.12,.44,h,.28)
 if(dk&&i%4===0)face(iron,u+1.23,h/2,.12,.092,h,.15)
 for(let j=0;j<floors;j++){
 let y=(j+.55)*h/floors,H=dk?1.98:1.55
 face(cement,u,y,.035,1.63,H+.15,.09)
 face(home&&rand()<.31?pick(['!#ffbb6c','!#ffe2a6','!#976545','!#adbadf']):0x243347,u,y,.09,1.43,H,.06)
 face(cement,u,y,.15,.07,H,.07);face(cement,u,y+.33,.15,1.48,.06,.06)
 face(cement,u,y-H/2,.16,1.71,.1,.34)
 if(dk&&!j)for(let k=-3;k<=3;k++)face(iron,u+.21*k,y,.22,.025,H,.035)
 if(home&&j&&i%4===1){face(iron,u,y-.8,.57,2.4,.15,1.18);face(cement,u,y-.32,1.1,2.4,.93,.1)}
 }}
 }
}
building(12.5,-9,25,42,3,'dk');building(12,-34,36,12,3,'dk')
for(let x of [.36,24.64])pole(plaster,x,1.2,11.65,x,12.85,11.65,.61)
box(0x362b26,-.13,2.47,8,.35,2.54,2.14);box(0xaf9675,-.35,2.33,8.64,.12,.08,.28)
box(cement,-.59,3.98,8,1.26,.17,2.65)
sign('ПРОКАТ',-1.23,3.96,8,2.52,.46,'#276339','#dfdac7',-PI/2)
building(-38,-24,36,20,3,'clinic');building(-44,-16,11,14,3,'clinic')
building(-151,-24,16,30,5,'home');building(-143,-48,66,13,5,'home')
box(0x7d302e,-142,4.7,-16,2.5,.23,3.6)
for(let i=0;i<135;i++){
 let a=range(-PI,PI),x=Math.sin(a)*370,z=Math.cos(a)*370
 if(z<0)continue;box('!#384762',x,0,z,29,range(4,20),16)
 for(let j=0;j<4;j++)box('!#ffcf8a',x+range(-7,7),range(1,4),z+8,.72,.56,.6)
}
const leaf=[0x213c24,0x354923,0x486136,0x203c33],stone=[0x635c54,0x515158,0x79756a,0x838182]
function bush(x,y,z,r){
 for(let i=0;i<13;i++)rock(pick(leaf),x+range(-r,r),y+rand()*r,z+range(-r,r),r*.64,r*.81,r*.58).rotation.y=rand()*6
}
function tree(x,z){
 let h=range(5,10)
 pole(0x423732,x,1.5,z,x+.3,h,z,.19)
 for(let i=0;i<6;i++){
 let X=x+range(-2,2),Z=z+range(-2,2),Y=h+range(-1,2)
 pole(0x423732,x,4,z,X,Y,Z,.079);bush(X,Y,Z,range(.9,1.7))
 }}
for(let i=0;i<62;i++)tree(range(-139,-47),range(-37,-6))
for(let i=0;i<16;i++){tree(range(-139,-121),range(-13,-5));bush(range(-141,-120),2,range(-10,-4),1.2)}

for(let i=0;i<9;i++)bush(-150+rand()*4,2,range(-7,1),1)
for(let i=0;i<310;i++){
 let x=range(-185,-11)
 if(Math.abs(x+144)<4.5)continue
 if(i%4===0&&Math.abs(x+144)>12)bush(x,1.71,2.95,range(.45,1.42))
 for(let j=0;j<5;j++){
 let z=range(1.1,6)
 rock(pick(stone),x,1.98-z*.44,z,range(.42,1.48),range(.5,1.12),1.31).rotation.y=rand()*6
 }
}
for(let i=0;i<4400;i++){
 let x=range(-166,-12),z=rand()<.5?range(.36,1.5):range(-9,-3.6)
 if(Math.abs(x+144)<1.25)continue
 let h=range(.09,.48)
 box(pick(leaf),x,1.95+h/2,z,.028,h,.023).rotation.z=range(-.55,.55)
}
// Timber stairs, blue stringers and one continuous handrail
for(let i=0;i<38;i++){
 let X=range(-154,-128),Z=range(-8,-4)
 if(Math.abs(X+144)>2.7&&X> -141)bush(X,2,Z,.6)
}
for(let i=0;i<6;i++)bush(-146.7+rand(),1.72,1+rand()*2,.82)
const step=i=>2.02-.18*i
for(let i=0;i<12;i++){
 let z=1.2+i*.4,y=step(i)
 box(wood,-144,y-.06,z,1.94,.12,.393)
 for(let x of [-144.91,-143.09]){
 box(0x205683,x,y-.16,z,.12,.25,.43)
 pole(iron,x,y,z,x,y+.012,z,.026)
 }
 if(i%5===0)pole(iron,-144.92,y-.12,z,-144.92,y+.96,z,.041)
}
for(let h of [.46,.96])pole(iron,-144.92,step(0)+h,1.2,-144.92,step(11)+h,5.6,.044)
pole(iron,-144.92,2.98,1.2,-144.92,2.98,.3,.045)
pole(iron,-144.92,2.98,.3,-144.92,2.65,.3,.045)
rock(0x878078,-141,.72,4.5,1.6,1.01,1.35)
const marker=box(0x121314,2,2.64,18.126,.24,.048,.05,scene)
// To the right of the rug when facing the lake.
function makeCoin(parent){
 const g=new T.Group();parent.add(g)
 mesh(new T.CylinderGeometry(.049,.049,.009,32),'!#e1ae50',0,0,0,1,1,1,g)
 const rim=mesh(new T.TorusGeometry(.044,.002,5,32),'!#ffef9a',0,.005,0,1,1,1,g)
 rim.rotation.x=PI/2
 const face=sign('5',0,.006,0,.052,.065,'#935820','transparent')
 face.rotation.x=-PI/2;g.add(face)
 return g
}
const coin=makeCoin(scene)
coin.position.set(29.58,2.012,20.06)
const glint=glow(29.58,2.055,20.06,0xffd57a,.45,.69)
let flight=null
function flipCoin(){
 if((z<18.35||x< -6.8)&&!(x< -63&&z>=0)||Math.cos(yaw)>-.55)return say('Подойди к внешним перилам и повернись к озеру.')
 held='';pitch=Math.max(pitch,-.24);thrown=time;tossed=true;
 palmCoin.getWorldPosition(coin.position)
 flight={start:time,from:coin.position.clone(),to:V(x-8*Math.sin(yaw),.02,z-8*Math.cos(yaw))}
 coin.visible=true;audioHit('монетка');say('Было бы неплохо ещё разок всем собраться.')
}
function moveCoin(){
 glint.visible=!tossed&&held!=='coin'
 glint.material.opacity=.52+.19*Math.sin(3*time)
 if(!flight)return
 const t=Math.min(1,(time-flight.start)/1.12)
 coin.position.lerpVectors(flight.from,flight.to,t)
 coin.position.y+=9*t*(1-t)
 coin.rotation.x=t*PI*9
 if(t===1){
 ripple(flight.to.x,flight.to.z);sound('Всплеск',1.2)
 coin.visible=false;flight=null
 }
}
const phone=box(0x141619,-11.78,3.073,.1,.13,.06,.24)
const screen=box('!#94dfff',-11.78,3.106,.1,.114,.008,.21,scene)
for(let i=0;i<5;i++)rock(pick(stone),20+rand(),2.047,21.5,.108,.056,.091)
// Inland street, courtyard and the closed beach
slab(grass,-330,-350,340,-36,1.08)
slab(asphalt,-226,-69,216,-52,1.19)
for(let i=-6;i<=4;i++)building(43*i,-86,37,12,5,'home')
for(let i=0;i<32;i++)tree(range(-15,-8),range(-37,-6))
for(let i=0;i<18;i++)tree(range(-180,-158),range(-36,-3))
for(let i=0;i<22;i++)tree(range(-25,88),range(-57,-46))
fence(-7,-44,39,true,false);fence(-7,-5,7,false,false);fence(34,-43,38,true,true);fence(25,1,9,false,true)
for(let i=0;i<50;i++)box(i%2?0x476367:0x415458,35+3*i,2.67,-36,3,3.3,.14)
box(iron,168,2.48,-14,1,3,45)
for(let i=0;i<12;i++){
 let X=i*22-157
 pole(iron,X,1,-51,X,8,-51,.12);pole(iron,X,8,-51,X+22,8,-51,.036)
 box('!#ffcf89',X,8,-51,.63,.1,.4)
}
for(let i=0;i<8;i++){
 let X=-140+i*2
 pole(0x9a4933,X,2,-23,X,4,-23,.048)
 pole(0x42545b,X,4,-23,X+2,4,-23,.05)
}
box(0x954d3b,-134,3,-19,4,2,2)
box(iron,-134,4,-19,4.2,.15,2.25)
for(let i=0;i<3;i++)box(0xd2c98e,-135+i,3,-17.94,.76,1.35,.04)
for(let i=0;i<7;i++){
 let X=-138+i*.33
 pole(0xc18036,X,2,-14,X,3.7,-14,.03)
}
pole(iron,-138,3.7,-14,-136,3.7,-14,.052)
for(let i=0;i<10;i++)rock(0x303b32,-116+i*2,2.3,-4.95,1.4,.74,.85)
for(let i=0;i<16;i++){
 let X=43+i*3.4,Z=6-3*Math.sin(i*.26)
 box(i%2?0xf2e5ce:0xbad0d3,X,1.47,Z,1,.11,1.62)
 box(0xe4dbce,X,1.76,Z-.95,1,.1,.84).rotation.x=.84
 for(let side of [-.38,.38])for(let u of [-.62,.62])box(iron,X+side,1.31,Z+u,.07,.38,.07)
 if(i%2===0){
 pole(iron,X,1,Z-2,X,3.53,Z-2,.052)
 mesh(new T.ConeGeometry(1,.48,10),i%4?0x498ab0:0xc39842,X,3.49,Z-2,1.6,1,1.6)
 mesh(tube,0x325768,X+1.6,1.52,Z-2,.28,.84,.28)
 }}
for(let i=0;i<3;i++){
 let X=45+3*i
 box(0x468ba2,X,2.28,-13,2,2.34,2)
 box(0x78a9ad,X,2.31,-11.97,1.63,2,.08)
 box(cement,X,3.49,-13,2.2,.16,2.22)
}
for(let [X,Z,W] of [[40,-3,3.2],[65,-24,14]]){
 box(0x707d76,X,2.58,Z,W,3,4);box(0x343546,X,4.16,Z,W+.5,.25,4.5)
 box('!#cc9b5b',X-W/2-.02,2.87,Z,.04,1.16,2.52)
 box(wood,X,2.17,Z+2.03,1,2.1,.08)
}
for(let u of [-1,1])for(let v of [-1,1])pole(iron,57+u,1,-1+v,57+u*.72,5,-1+v*.72,.062)
box(wood,57,4,-1,2,.16,2);box(0xb24b39,57,5.75,-1,2.34,.16,2.34)
mesh(new T.TorusGeometry(.35,.082,8,24),0xfb5323,56,4.1,-.8,1,1,1).rotation.y=PI/2
for(let X of [41,49])pole(0xf4f3de,X,1,-8,X,3.8,-8,.057)
for(let i=0;i<42;i++)box(iron,41+i*.19,3.14,-8,.016,1.15,.016)
for(let i=0;i<8;i++)box(iron,45,2.6+i*.16,-8,8,.014,.014)
for(let i=0;i<21;i++)rock(0xf5522a,38+i*3,.09,15+Math.sin(i*.44),.21,.23,.21)
// Beached rowboat, raised gunwales and two wooden benches.
for(let i=-6;i<=6;i++){
 const w=1.04-.019*i*i
 box(0x365466,39,1.22,4+i*.35,w*2,.18,.36)
 for(let s of [-1,1]){
 box(0x517588,39+s*w,1.44,4+i*.35,.105,.48,.39).rotation.y=-s*i*.095
 box(0xddd4bd,39+s*w,1.7,4+i*.35,.12,.064,.39).rotation.y=-s*i*.095
 }
 if(Math.abs(i)===6)box(0x35546a,39,1.44,4+i*.35,w*2,.5,.1)
 if(Math.abs(i)===2)box(wood,39,1.58,4+i*.35,w*2,.06,.36)
}
for(let i=0;i<54;i++)rock(0x987e61,36+i*2,.24,8+Math.sin(i*.29)*1.6,3,1.14,3.24)
for(let i=0;i<90;i++){
 let X=-144+pick([-1,1])*range(1.61,4.6),Z=range(.94,6.6)
 rock(pick(stone),X,1.86-Z*.381,Z,.62,.65,.85).rotation.y=rand()*6
}
for(let i=0;i<12;i++)rock(pick(stone),-142+rand(),2.04,-.66+rand()*.46,.094,.049,.12)
for(let i=0;i<14;i++){
 let X=range(3,27)
 box(0x48454b,X,1.205,range(13,16),range(.8,2),.006,.025).rotation.y=rand()*2
}
for(let X of [-45,-36,-27]){
 box(0x224363,X,6,-13.93,6,6,.19)
 for(let j=0;j<5;j++)box(iron,X-3+j*1.5,6,-13.8,.1,6,.07)
 for(let j=0;j<4;j++)box(cement,X,3+j*2,-13.76,6,.1,.06)
}


for(let {g,m,items} of batches.values()){
 let batch=new T.InstancedMesh(g,m,items.length)
 items.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix)})
 scene.add(batch)
}
batches.clear()
const round=new T.SphereGeometry(1,16,12)
function oval(c,x,y,z,w,h,d,parent){return mesh(round,c,x,y,z,w,h,d,parent)}
// Ring profiles share vertices across the back so lighting stays continuous.
const wardrobe=new Map()
function cloth(color){
 if(wardrobe.has(color))return wardrobe.get(color)
 const map=texture((c,w,h)=>{
 c.fillStyle=color;c.fillRect(0,0,w,h)
 for(let i=0;i<w;i+=3){
 c.fillStyle='#ffffff0b';c.fillRect(i,0,1,h)
 c.fillStyle='#1212240c';c.fillRect(0,i,w,1)
 }
 for(let i=0;i<5600;i++){
 c.fillStyle=i%2?'#0000000c':'#ffffff0d'
 c.fillRect(rand()*w,rand()*h,1,range(1,6))
 }
 },256,256)
 map.repeat.set(3,2)
 const m=new T.MeshLambertMaterial({map})
 wardrobe.set(color,m);return m
}
const tailoring=new Map()
function form(id,rows,material,parent,shape,n=20){
 if(!tailoring.has(id)){
 const pos=[],uv=[],idx=[]
 rows.forEach(([y,w,d,z=0],j)=>{
 for(let i=0;i<=n;i++){
 const a=(i/n-.5)*2*PI,b=Math.cos(a),x=w*Math.sin(a)
 let v=[x,y,z+d*b,i/n,j/(rows.length-1)]
 if(shape)shape(v,a,b)
 pos.push(...v.slice(0,3));uv.push(v[3],v[4])
 if(i<n&&j>0){const k=j*(n+1)+i,l=k-n-1;idx.push(l,l+1,k,k,l+1,k+1)}
 }
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(idx);geo.computeVertexNormals()
 const normal=geo.attributes.normal
 for(let k=0;k<pos.length/3;k+=n+1){
 const v=V().fromBufferAttribute(normal,k).add(V().fromBufferAttribute(normal,k+n)).normalize()
 normal.setXYZ(k,v.x,v.y,v.z);normal.setXYZ(k+n,v.x,v.y,v.z)
 }
 tailoring.set(id,geo)
 }
 return mesh(tailoring.get(id),material,0,0,0,1,1,1,parent)
}
const nagSkin=new T.MeshLambertMaterial({color:0xb6837b})
// media.js installs the portrait asynchronously on this exact material.
nagSkin.userData.liveMap=true
const skull=[
 [-.127,.003,.006,.052],[-.12,.038,.045,.045],[-.102,.064,.071,.021],[-.077,.081,.087,.006],
 [-.058,.09,.097,0],[-.045,.093,.1,0],[-.032,.096,.102,0],[-.02,.098,.104,-.001],
 [-.009,.1,.105,-.003],[.003,.1,.105,-.004],[.016,.1,.106,-.005],[.028,.101,.108,-.005],
 [.045,.102,.107,-.006],[.07,.1,.104,-.008],[.094,.088,.094,-.01],[.115,.067,.074,-.012],
 [.13,.036,.044,-.012],[.136,.002,.003,-.012]]
function sculpt(v,a,b){
 const [x,y]=v
 const bell=(u,t,w,h)=>Math.exp(-(((Math.abs(x)-u)/w)**2+((y-t)/h)**2))
 if(b>0)v[2]+=b*(.021*bell(0,-.013,.014,.043)+.014*bell(0,-.031,.02,.012)
 -.01*bell(.041,.009,.023,.014)+.008*bell(.044,.027,.03,.01)
 +.008*bell(.059,-.023,.024,.021)+.005*bell(0,-.066,.035,.01)+.006*bell(0,-.103,.03,.018))
 v[3]=b>0?.5+4.25*x:a<0?.02:.98
 v[4]=.5+3.65*y
}
// Comb the crown towards the part, with shorter darker strands at the temples.
function makeHair(){
 const map=texture((c,w,h)=>{
 const shade=c.createLinearGradient(0,0,0,h)
 shade.addColorStop(0,'#614637');shade.addColorStop(.51,'#735340');shade.addColorStop(1,'#36261f')
 c.fillStyle=shade;c.fillRect(0,0,w,h)
 let seedHair=791
 function r(){seedHair=seedHair*16807%2147483647;return seedHair/2147483647}
 for(let i=0;i<650;i++){
 const x=w*r(),f=Math.max(0,Math.cos(2*PI*x/w-PI)),y=h*(.98+r()*.14)
 const bend=(x<w*.61?1:-.42)*f*135+14*Math.sin(x*.042)
 const length=h*(.58+r()*.54),luma=42+r()*86
 for(let j=0;j<10;j++){
 const u=x+r()*19,d=bend+r()*12
 c.strokeStyle='rgba('+luma+','+luma*.75+','+luma*.54+','+(.17+r()*.48)+')'
 c.lineWidth=.48+r()*1.34
 c.beginPath();c.moveTo(u,y)
 c.bezierCurveTo(u-d*.1,y-length*.37,u+d,y-length*.55,u+d*.87,y-length)
 c.stroke()
 }
 }
 },1024,512)
 return new T.MeshPhongMaterial({map,specular:0x281e16,shininess:12})
}
const nagHair=makeHair()
const nagPrint=texture((c,w,h)=>{
 c.fillStyle='#b30f26';c.fillRect(0,0,w,h)
 c.fillStyle='#edc46f';c.fillRect(0,6,w,2);c.fillRect(0,h-8,w,2)
 c.font='italic bold 78px Georgia';c.textAlign='center'
 c.fillText('Выпускник 2016',w*.455,90,w*.787)
},768,132)
const nagRibbon=new T.MeshLambertMaterial({map:nagPrint})
function nagSculpt(v,a,b){
 sculpt(v,a,b)
 const [x,y]=v
 // Narrow jaw, fuller cheeks and a slightly off-centre chin.
 const jaw=Math.max(0,Math.min(1,(-y-.04)/.081))
 v[0]=x*(.96-.13*jaw)+.003*jaw
 v[1]=y*1.04
 if(b>0){
 const cheek=Math.exp(-(((Math.abs(x)-.054)/.03)**2+((y+.032)/.029)**2))
 v[2]+=b*(.004*cheek+.006*jaw)
 }
}
// UV coordinates follow sculpt(). Paint only the frontal area, leaving the
// perimeter at the neck colour. No external portrait or reference atlas.
function skinStudy(older){
 const map=texture((c,w,h)=>{
  c.fillStyle=older?'#d4a08b':'#c78e73';c.fillRect(0,0,w,h)
  function dab(x,y,a,b,color,amount){
   c.fillStyle=color;c.globalAlpha=amount/14
   for(let j=1;j<=20;j++){
    c.beginPath();c.ellipse(w*(.5+x*4.25),h*(.5-y*3.65),a*j/20,b*j/20,0,0,2*PI);c.fill()
   }
  }
  for(const s of [-1,1]){
   dab(s*.056,-.028,79,53,'#b24536',.4)
   dab(s*.04,.009,71,31,'#461f1e',.68)
   dab(s*.042,.03,66,21,'#ffe0ae',.42)
   dab(s*.016,-.024,14,39,'#703b2d',.5)
   dab(s*.012,-.037,14,7,'#562d28',.82)
   dab(s*.053,-.008,43,9,'#774335',older?.44:.21)
   if(older)for(let j=0;j<3;j++)dab(s*.064,.006-j*.004,25,2,'#73342a',.51)
  }
  dab(0,-.066,79,22,'#893a37',.55);dab(0,-.092,54,24,'#ffe6c4',.31)
  dab(0,-.021,22,47,'#ffe1c1',.39)
  if(older)for(let j=0;j<3;j++)dab(0,.044+.009*j,100,3,'#90534c',.48)
  c.globalAlpha=1
 })
 return new T.MeshPhongMaterial({map,specular:0x261813,shininess:27})
}
const classSkin=skinStudy(false),teacherSkin=skinStudy(true)
function head(g,role){
 const nag=role==='nag',older=role==='teacher'
 const skin=nag?nagSkin:older?0xd4a08b:0xc78e73
 const face=new T.Group();g.add(face);face.position.y=1.644
 form(nag?'nagSkull':'skull',skull,nag?skin:older?teacherSkin:classSkin,face,nag?nagSculpt:sculpt,64)
 for(const s of [-1,1]){
 oval(nag?0xb6837b:skin,(nag?.094:.098)*s,-.013,-.009,nag?.008:.017,.031,.018,face)
 oval(0x995f52,(nag?.098:.109)*s,-.013,-.005,nag?.0015:.006,.019,.011,face)
 if(!nag){
 oval(0xeee0ce,s*.04,.008,.088,.019,.006,.005,face)
 oval(0x352826,s*.04,.008,.093,.006,.006,.003,face)
 oval(0x181420,s*.04,.008,.096,.0035,.004,.0015,face)
 oval(0xfff8eb,s*.04-.002,.011,.097,.0016,.0015,.001,face)
 oval(0x734031,s*.01,-.037,.123,.004,.002,.003,face)
 oval(0x443329,s*.043,.026,.095,.023,.003,.004,face).rotation.z=-s*.12
 oval(skin,s*.04,.015,.09,.019,.004,.005,face).rotation.y=s*.37
 oval(skin,s*.04,.001,.089,.017,.003,.004,face).rotation.y=s*.37
 }
 }
 if(!nag){
  oval(0x854f49,0,-.065,.104,.029,.003,.003,face)
  oval(0xaf6b60,0,-.07,.103,.024,.004,.004,face)
  oval(0x653d35,0,-.067,.106,.022,.001,.0015,face)
 }
 if(!older){
 const hair=nag?nagHair:nagHair.clone()
 if(!nag)hair.color.setHex(role==='java'?0x776b79:0x967f70)
 form(nag?'nagCap':'cap',nag?Array.from({length:34},(_,i)=>[i/33,1,1]):[[0,.103,.112,-.009],[.034,.108,.117,-.007],[.073,.106,.113,-.008],[.104,.097,.104,-.009],[.129,.071,.081,-.008],[.147,.025,.038,-.012],[.15,.001,.001,-.012]],hair,face,(v,a,b)=>{
 if(nag){
 // Sample the same skull profile as the face. Embed the first ring.
 const t=v[1],part=Math.exp(-(((a-.67)/.19)**2))
 const line=.073*b-.009*Math.sin(2*a)-.01*part+.0016*Math.sin(a*14)
 const y=line+(.136-line)*t
 let j=1
 while(j<skull.length-1&&skull[j][0]<y)j++
 const lo=skull[j-1],hi=skull[j],f=(y-lo[0])/(hi[0]-lo[0])
 const at=k=>lo[k]+(hi[k]-lo[k])*f
 v[0]=at(1)*Math.sin(a);v[1]=y;v[2]=at(3)+at(2)*b
 nagSculpt(v,a,b)
 const wave=Math.sin(t*PI),front=Math.max(0,b)
 const pad=t===0?-.003:.005+wave*(.003+.001*Math.sin(17*a)+front*(.008-.006*part))
 const taper=Math.min(1,(1-t)*12)
 v[0]=(v[0]+pad*Math.sin(a))*taper+.006*t*t
 v[2]=-.012+(v[2]+.012+pad*b)*taper
 v[1]+=.011*t*t+.008*wave*front
 v[4]=t
 return
 }
 v[1]+=(.069*b+.008*Math.sin(a*4)+.004*Math.sin(7*a))*Math.max(0,1-v[1]/.095)
 const crest=Math.max(0,b)*Math.sin(Math.max(0,v[1])/.15*PI)
 v[1]+=crest*(.018+.01*Math.sin(3*a)+.003*Math.cos(13*a))
 v[2]+=crest*(.012+.004*Math.cos(13*a))
 },nag?96:48)
 }
 return face
}
function pupil(seated=false,role='student'){
 const g=new T.Group();scene.add(g)
 const java=role==='java',skin=role==='nag'?0xb6837b:0xc78e73
 const shirt=cloth(java?'#31323e':'#f1efe9'),pants=cloth('#252431'),arms=[],legs=[]
 g.userData={arms,legs}
 const headGroup=head(g,role);g.userData.head=headGroup
 headGroup.rotation.x=seated?.16:0
 const folds=(v,a,b)=>{
 const t=.006*Math.cos(8*a+v[1]*16)+.004*Math.sin(52*v[1]+a*3)*Math.exp(-((v[1]-1.06)**2)*68)+.003*Math.sin(14*a-v[1]*22)
 v[2]+=b*t;v[0]+=Math.sin(a)*t
 }
 form('shirt',[[.89,.164,.115],[.955,.18,.123],[.974,.175,.119],[.99,.192,.135],[1.018,.186,.126],[1.04,.191,.132],[1.09,.183,.127],[1.18,.185,.126],[1.285,.204,.137],[1.373,.218,.13],[1.416,.217,.113],[1.451,.185,.092],[1.479,.078,.073],[1.48,0,0]],shirt,g,folds)
 form('neck',[[1.42,.086,.079],[1.48,.065,.063],[1.54,.063,.058],[1.582,.073,.065]],skin,g)
 oval(pants,0,.919,0,.186,.121,.131,g)
 form('belt',[[.94,.184,.131],[.978,.183,.13]],0x251f1e,g)
 box(iron,0,.959,.131,.055,.033,.008,g)
 for(let s of [-1,1]){
 const arm=new T.Group(),leg=new T.Group();g.add(arm,leg);arms.push(arm);legs.push(leg)
 arm.position.set(.216*s,1.399,0);arm.rotation.z=.078*s
 form('sleeve',[[-.49,.045,.044,.063],[-.443,.049,.048,.052],[-.427,.059,.059,.048],[-.405,.055,.054,.04],[-.38,.061,.061,.037],[-.32,.063,.063,.017],[-.273,.055,.059,.012],[-.256,.064,.065,.009],[-.226,.06,.062,.007],[-.114,.073,.073],[0,.077,.081],[.033,.061,.063],[.054,.031,.034],[.057,0,0]],shirt,arm,folds,14)
 oval(skin,0,-.525,.064,.03,.056,.043,arm)
 for(let j=0;j<4;j++){
  const z=.035+.018*j,h=.024-.003*Math.abs(j-2)
  oval(skin,-.007*s,-.564,z,.011,h,.01,arm)
  oval(skin,-.014*s,-.56-1.6*h,z,.01,.016,.009,arm).rotation.z=-.42*s
 }
 oval(skin,-s*.022,-.533,.099,.015,.037,.016,arm).rotation.x=-.44
 if(seated)arm.rotation.x=-.76
 leg.position.set(.096*s,.928,0)
 const thigh=form('thigh',[[-.44,.075,.075],[-.405,.082,.084],[-.37,.078,.085],[-.326,.083,.086],[-.19,.089,.098],[-.06,.098,.111],[0,.092,.102],[.035,.069,.078]],pants,leg,folds,14)
 thigh.rotation.x=seated?-1.44:-.05
 const lower=new T.Group();leg.add(lower)
 lower.position.set(0,-.416*Math.cos(thigh.rotation.x),-.416*Math.sin(thigh.rotation.x))
 oval(pants,0,0,0,.08,.08,.081,lower)
 form('trouser',[[-.428,.069,.073],[-.402,.074,.08],[-.38,.063,.067],[-.363,.069,.072],[-.314,.061,.065],[-.157,.075,.077],[-.042,.073,.078],[0,.078,.08]],pants,lower,folds,14)
 oval(0x15141c,0,-.443,.049,.075,.061,.143,lower)
 oval(0x0d0e13,0,-.483,.049,.076,.024,.145,lower)
 for(let j=0;j<3;j++)box(0x403e46,0,-.385-j*.004,.055+.018*j,.068,.005,.006,lower)
 if(!java)box(shirt,.045*s,1.433,.094,.069,.105,.021,g).rotation.set(-.37,0,-s*.46)
 }
 if(!java){
 for(let j=0;j<5;j++)oval(0xc8c6bd,0,1.06+j*.074,.136,.006,.006,.004,g)
 const tie=cloth('#1c2030')
 form('tie',[[1.116,0,0,.149],[1.147,.033,.008,.141],[1.38,.016,.009,.14],[1.425,.024,.011,.14]],tie,g)
 for(const s of [-1,1]){
 form((role==='nag'?'nagRibbon':'ribbon')+s,[[.922,.054,.005],[1.05,.053,.005],[1.2,.054,.005],[1.32,.054,.005],[1.405,.052,.005],[1.454,.05,.005]],role==='nag'&&s===1?nagRibbon:cloth('#c71731'),g,(v)=>{
 const t=(v[1]-.922)/.532
 if(role==='nag'&&s===1){v[3]=1-t;v[4]=.5-v[0]/.11}
 v[0]+=.152-.304*t
 const radius=.192+.02*Math.sin(t*PI)
 v[2]+=s*(.022+.033*(1-Math.min(1,t*4))+(.129+.012*Math.sin(t*PI))*Math.sqrt(Math.max(.12,1-(v[0]/radius)**2)))
 })
 }
 g.userData.tail=box(cloth('#bf1328'),.173,.828,.115,.076,.222,.012,g);g.userData.tail.rotation.z=.12
 }
 return g
}
// Faint pools of shade around the trees and along the foundation.
const shadow=new T.MeshBasicMaterial({map:halo,color:0x030419,transparent:true,opacity:.48,depthWrite:false})
for(let [X,Y,Z,W,D] of [[12,1.215,12,51,7],[25,1.215,3,9,24],[-149,2.035,-9,21,8],[-135,2.032,-5,18,8],[-20,2.019,-4,29,4]]){
 let patch=mesh(plane,shadow,X,Y,Z,W,D,1,scene);patch.rotation.x=-PI/2
}
const friends=[pupil(),pupil(),pupil()],sitting=pupil(true),ghost=pupil()
sitting.position.set(-142.45,-.08,6.85)
rock(0x655f59,-142.45,.07,6.85,.58,.74,.62,scene)
const sash=new T.Group();scene.add(sash)
const gold=sign('ВЫПУСКНИК 2016',0,0,.53,.98,.14,'#ffd582','#b82335')
gold.geometry=new T.PlaneGeometry(1,1,36,2);gold.rotation.set(-PI/2,0,PI/2);sash.add(gold)
const shine=glow(0,0,0,0xffcb96,.76,.35);sash.add(shine);shine.position.set(0,.1,.48)
for(let o of [...friends,ghost,sitting,sash])o.visible=false
// Interaction and subtitles.
let x=29,z=3,yaw=PI,pitch=-.08,time=0,walk=0,active=false,seat='',event=0,outro=0,found=new Set(),ink=false,drawn=false,tossed=false,last=0,held='',open='',target,met=false
let keys={},queue=[],until={},lastStep=0
function say(msg,id='sub',duration=3){voiceCue(msg,id);$(id).textContent=msg;until[id]=time+duration}
function sound(msg,d=2.6){say('['+msg+']','fx',d)}
function later(sec,f){queue.push([time+sec,f])}
const actions=[]
function act(x,y,z,label,fn,ok=()=>true,r=2.5){actions.push({pos:V(x,y,z),label,fn,ok,r})}
function collect(i){found.add(i);last=time;$('hint').textContent='';if(i!==3)sound('Шорох страниц')}
const names=['Когда-то эти парни думали о спонсорстве Thrasher','Ленинский район - ему похуй на закон','Они еще не знали, что ждет их после школы','Выпускник 2016']
function panel(html,kind){keys={};open=kind;$('modal').innerHTML=html;$('modal').hidden=false}
function closePanel(){if(typeof open==='number')collect(open);open='';$('modal').hidden=true;$('modal').innerHTML=''}
function journal(){
 host.sync(found)
 panel(host.album(),'journal')
}
const photos=[]
function photo(i,x,y,z,a=0){
 const group=new T.Group();group.position.set(x,y,z);group.rotation.y=a;scene.add(group)
 box('!#d5c9ad',0,0,0,.196,.24,.008,group)
 const preview=box('!#4f5c76',0,.018,0,.171,.172,.012,group)
 box('!#afa37d',0,.117,0,.09,.036,.014,group).rotation.z=.13
 let light=glow(x,y,z+.04,0xffd498,.78,.42)
 photos.push({group,light,preview})
 act(x,y,z,'рассмотреть фото',()=>{group.visible=light.visible=false
 panel('<div class="paper"><img src="'+preview.material.map.image.toDataURL()+'"><br>'+names[i]+'<br><br>E — в журнал</div>',i)
 },()=>restored&&group.visible,3)
}
photo(0,-144.9,2.84,.29,PI);photo(1,-143.58,3.47,-8.78);photo(2,-140.74,2.13,.87,PI)
const stoneBase=box(0x625f5a,-140.73,1.62,1.23,.86,.93,.63,scene);stoneBase.rotation.z=.21
function sit(kind){seat=kind;pitch=-.19;yaw=PI+.43
 if(kind==='rail'){x=15;z=21.62}
 if(kind==='rocks'){x=-141.3;z=.85}
 if(kind==='stairs'){x=-144;z=4.96;yaw=PI;pitch=-.27;if(!restored){say('Бля, а там же на ограждении чей-то телефон лежал.');return}if(!event){event=Math.max(.001,time);sound('Под ногами скрипят доски')
 later(11,()=>sound('Резкий всплеск. Сверчки затихают'))
 later(14,()=>sound('Из глубины нарастает низкий гул',16))
 later(31,()=>sound('Тишина',1))
 later(32,()=>{sound('Волны и сверчки');say('Фух... Наверное, показалось...')})
 }else if(found.size===4)finish()}
}
act(-144,1.76,2.65,'сесть на лестницу',()=>sit('stairs'),()=>true,3.3)
act(-144,.43,4.76,'сесть на лестницу',()=>sit('stairs'),()=>true,2.6)
act(-141,1.8,1.55,'посидеть на камнях',()=>sit('rocks'))
act(15,2.68,22,'присесть на ограждение',()=>sit('rail'))
act(-144.68,.37,5.35,'достать ленту из воды',()=>{
 sound('Плеск воды. Нагец кричит, ребята хохочут',6);sash.visible=false
 panel('<div class="paper"><div style="background:#ae1528;color:gold;padding:20px">ВЫПУСКНИК　2016</div><br>Тогда казалось, что впереди ещё целая вечность.<br><br>E — в журнал</div>',3)
},()=>event&&time-event>38&&!found.has(3),3.55)
act(2,2.64,18.126,'взять маркер',()=>{ink=true;marker.visible=false;sound('Щелчок колпачка');say('О, ещё пишет вроде...')},()=>!ink)
act(-19,2.5,0,'обновить надпись',()=>{if(!ink)return say('Нужен маркер. Где-то у ДК был один.')
 drawn=true;graffiti.material.opacity=1;sound('Скрип маркера по бетону');later(2,()=>{sound('Ребята смеются');say('Пиздец... 2016-й.')})},()=>!drawn)
act(-.4,2.46,8,'открыть дверь',()=>{sound('Звякнула запертая дверь');say('Закрыто... А помните, сколько тут машинок было?', 'sub',4);later(2,()=>sound('За дверью детский смех'))})
act(-11.78,3.1,.1,'взять телефон',()=>playClip(),()=>true,3.5)
act(29.58,2.03,20.06,'взять монетку',()=>{
 coin.visible=glint.visible=false;held='coin';audioHit('монетка',.26)
},()=>!tossed&&!held,3.2)
act(20.5,2.1,21.55,'взять камень',()=>{held='stone';sound('Шорох гальки')})
const pebble=rock(0x776b5a,0,0,0,.075,.034,.067,scene);pebble.visible=false
const rings=[]
function ripple(X,Z){let o=new T.Mesh(new T.RingGeometry(.95,1,40),new T.MeshBasicMaterial({color:0xbacbe6,transparent:true,side:T.DoubleSide}));o.rotation.x=-PI/2;o.position.set(X,.022,Z);scene.add(o);rings.push({o,start:time})}
function throwStone(n){held='';thrown=time;pebble.visible=true
 let X=x,Z=z,drift=-Math.sin(yaw)*4
 for(let i=0;i<n;i++)later(.75+i*.38,()=>{ripple(X+drift*(1+i/3),Z+6+2*i);sound('Всплеск'+(n>1?' · '+(i+1):''),1.1)})
 pebble.userData={X,Z,start:time,n,drift};if(n>=4)later(2.6,()=>say('Еба-а-ать, хорош!'))
}
function finish(){
 outro=time
 sound('Тихая музыка тех лет. Слышны знакомые голоса',5)
 later(4,()=>say('— Пацаны, а мы после школы так же собираться будем?', 'sub',4))
 later(8.9,()=>say('— Да куда мы денемся-то, бля?'))
 later(11.6,()=>say('— Ну да, тоже верно.'))
 later(14.5,()=>sound('Смех стихает. Остаётся шум волн',4))
 later(18,()=>say('Да ведь буквально пять минут назад здесь сидели...', 'sub',4))
 }
function closingReady(){return outro>0&&seat==='stairs'&&time-outro>=22}
function smokeHere(){
 if(time-smoke<4.4)return
 smoke=time;sound('Щелчок зажигалки. Затяжка')
}

function height(X,Z){
 if(X< -7&&Z<.2){
 if(X< -154||Math.hypot(X+145,Z+4)<.31||Z<(X< -118?-8.52:-3.93)||Z>-.21&&X> -62.7&&X< -11.2)return null
 return 2}
 if(X< -11){
 if(X> -62.7)return null
 if(Math.abs(X+144)<.78&&Z<=5.42)return step(Math.max(0,Math.floor((Z-1)/.4)))
 if(X< -154||Z>.89)return null
 return 2}
 if(X>33.68||Z>21.65||X< -10.69||Z<.3&&X<0&&X>=-7||Z<0||X>-.36&&X<25.36&&Z<12.5)return null
 if(X>25&&Z<1.28)return null
 if(Z>17.67&&Z<18.32&&(X<28.99||X>31.5)&&X> -7.3)return null
 if(X> -7.3&&X< -6.68&&Z>2.66&&Z<18.31)return null
 if(X<=-7||Z>=18)return 2
 if(Z<=2.66&&X< -5.2)return 2-.16*Math.floor((X+7)/.36)
 if(X>=29&&X<=31.5&&Z>16.2)return 2-.16*Math.floor((18-Z)/.36)
 return 1.2
}
function runFactor(){return keys.ShiftLeft||keys.ShiftRight?1.25:1}
function move(dt){
 const dx=Number(!!keys.KeyD)-Number(!!keys.KeyA),dz=Number(!!keys.KeyS)-Number(!!keys.KeyW)
 if(!dx&&!dz)return
 const speed=dt*1.72*runFactor()/Math.hypot(dx,dz)
 let X=x+speed*(dx*Math.cos(yaw)+dz*Math.sin(yaw)),Z=z+speed*(dz*Math.cos(yaw)-dx*Math.sin(yaw))
 if(height(X,z)!=null&&Math.abs(height(X,z)-height(x,z))<.32)x=X
 if(height(x,Z)!=null&&Math.abs(height(x,Z)-height(x,z))<.32)z=Z
 walk+=speed
 if(walk-lastStep>1.8){lastStep=walk;if(z>=1&&x< -143)audioHit('доски',.18)
 if(!testsound())sound('Шаги · '+(z>=1&&x< -11?'дерево':x< -108?Math.abs(x+144)<1?'плитка':'земля':'асфальт'),.93)}
}
function testsound(){return until.fx>time}
function focus(){
 let best=.77,dir=cam.getWorldDirection(V());target=null
 for(let a of actions){
 if(mode==='crowd'?!a.dream:!!a.dream)continue
 if(!a.ok())continue
 let vec=a.pos.clone().sub(cam.position),dist=vec.length()
 if(dist>a.r)continue
 let score=vec.normalize().dot(dir)-dist*.034
 if(score>best){best=score;target=a}
 }
 let label=target?.label
 if(label==='сесть на лестницу'&&found.size===4)label='посидеть ещё немного'
 $('cue').textContent=open!==''?'':outro?(closingReady()?'E — закончить уровень　 C — покурить':'C — покурить'):seat?('E — встать　 C — покурить'+(seat==='stairs'?'　 F — помочить ноги':'')):held==='coin'?'E — загадать желание и бросить монетку в воду':held?'E — бросить камень':label?'E — '+label:''
}
let freeLook=false
function startLevel(){
 const fallback=()=>{if(!document.pointerLockElement){freeLook=true;document.onpointerlockchange()}}
 try{const c=lockCanvas
 if(!c.requestPointerLock)return fallback()
 c.requestPointerLock()?.catch(fallback)
 }catch{fallback()}
}
$('gate').onclick=startLevel
document.onpointerlockerror=()=>{freeLook=true;document.onpointerlockchange()}
document.onpointerlockchange=()=>{
 if(document.pointerLockElement)freeLook=false
 active=freeLook||!!document.pointerLockElement;keys={};$('gate').hidden=active||['draw','answer'].includes(open);if(movie){if(active)movie.play().catch(()=>{});else movie.pause()}
 if(active&&freeLook)say('Обзор мышью в пределах окна · Esc — пауза','hint',4)
 if(active&&!time){say('Бля, сколько же мы тут времени проебали...');sound('Плеск волн. Где-то за ДК проезжает машина')}
}
document.onmousemove=e=>{if(active&&open===''&&!locked()&&exitTime===null){yaw-=e.movementX*.0023;pitch=T.MathUtils.clamp(pitch-e.movementY*.0023,-1.49,1.49)}}
window.onblur=()=>{keys={}}
window.onkeyup=e=>keys[({ArrowUp:'KeyW',ArrowLeft:'KeyA',ArrowDown:'KeyS',ArrowRight:'KeyD'})[e.code]||e.code]=false
window.onkeydown=e=>{
 if(e.code==='Tab')e.preventDefault()
 const alias={ArrowUp:'KeyW',ArrowLeft:'KeyA',ArrowDown:'KeyS',ArrowRight:'KeyD'}
 if(active&&open==='journal'){if(!e.repeat){const html=host.browse(e.code);if(html)panel(html,'journal');else closePanel()}return}
 if(active&&open===''&&alias[e.code]){keys[alias[e.code]]=true;return}
 if(!active&&e.code==='Enter'&&open!=='draw'){startLevel();return}
 if(freeLook&&e.code==='Escape'&&open!=='draw'){freeLook=false;document.onpointerlockchange();return}
 if(!active&&open!=='draw')return
 if(active&&open===''&&['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight'].includes(e.code)){
 keys[e.code]=true
 return
 }
 if(e.repeat)return
 if(exitTime!==null)return
 if(open===''&&!locked()&&e.code==='Tab'){journal();return}
 if(open===''&&e.code==='KeyM'){host.mute();return}
 if(open===''&&e.code==='KeyG'){host.quality();resize();return}
 if(open===''&&e.code==='KeyF'&&seat!=='stairs'){host.fps();return}
 if(control(e))return
 let k=e.code
 if(open!==''){
 if(k==='KeyE')closePanel()
 return}
 if(outro){
 if(k==='KeyC'&&seat==='stairs')smokeHere()
 if(k==='KeyE'&&closingReady())startExit()
 return
 }
 if(seat){
 if(k==='KeyC')smokeHere()
 if(k==='KeyF'&&seat==='stairs'){wet=!wet;pitch=wet?-.8:-.27;ripple(-144,5.75);sound('Плеск у ног');if(wet)say('Бля, холодная ещё.')}
 }
 if(k!=='KeyE')return
 if(seat){
 if(seat==='wall')z=-1
 seat='';wet=false;return}
 if(held==='coin')return flipCoin()
 if(held){if(Math.cos(yaw)>-.24)return say('Повернись к воде.');throwStone(1+Math.floor(rand()*5))}
 else target?.fn()
}
function update(dt){
 time+=dt;clock.value=time
 for(let id in until)if(time>until[id])$(id).textContent=''
 let due=queue.filter(q=>q[0]<=time);queue=queue.filter(q=>q[0]>time);due.forEach(q=>q[1]())
 if(!seat&&open==='')move(dt)
 let eye=height(x,z)+(seat?.94:1.67)+(!seat?.029*Math.sin(walk*7):0)
 cam.position.set(x,T.MathUtils.lerp(cam.position.y||eye,eye,Math.min(1,dt*15)),z)
 cam.rotation.set(pitch,yaw,0,'YXZ');sky.position.copy(cam.position)
 const age=time-event
 sitting.visible=!!event&&age>3&&age<11
 ghost.visible=!!event&&age>=12&&age<31
 ghost.position.set(-144,-.83+.024*Math.sin(time*3),38-28*Math.min(1,(age-12)/19))
 if(seat==='stairs'&&event&&age>=11&&age<12&&pitch<-.27)pitch=Math.min(-.27,pitch+dt)
 if(ghost.visible&&Math.floor(time)!==Math.floor(time-dt))ripple(-144,ghost.position.z)
 sash.visible=!!event&&age>=32&&!found.has(3)&&open!==3
 sash.position.set(-144.78,.062+.012*Math.sin(4*time),5.24+Math.max(0,38-age)*.69)
 screen.visible=Math.sin(time*2)>.1&&open!=='phone'
 for(let m of leaf){
 let foliage=mat(m)
 if(!foliage.userData.wind){
 foliage.userData.wind=true
 foliage.onBeforeCompile=shader=>{
 shader.uniforms.windTime=clock
 shader.vertexShader='uniform float windTime;\n'+shader.vertexShader.replace('#include <project_vertex>',`
 #ifdef USE_INSTANCING
 transformed.x+=.048*sin(windTime*1.52+instanceMatrix[3].x*.7+instanceMatrix[3].y*.8);
 #endif
 #include <project_vertex>`)
 }
 }}
 if(restored&&!met&&x< -13){met=true;sound('Впереди разговор и короткий смех')}
 moveCoin();extra(dt)
 if(pebble.visible){
 let {X,Z,start,n,drift}=pebble.userData,u=time-start
 pebble.position.set(X+drift*(u<.75?u/.75:1+(u-.75)/1.14),u<.75?3.5*(1-u*u/.5625):.41*Math.abs(Math.sin((u-.75)*PI/.38)),Z+(u<.75?u*8:6+(u-.75)*2/.38))
 if(u>=.75+(n-1)*.38)pebble.visible=false
 }
 for(let i=rings.length-1;i>=0;i--){
 let {o,start}=rings[i],a=time-start;o.scale.setScalar(.2+a);o.material.opacity=.6-a*.28
 if(a>2.2){scene.remove(o);o.geometry.dispose();o.material.dispose();rings.splice(i,1)}
 }
 if(!seat&&!testsound()&&Math.floor(time/11)!==Math.floor((time-dt)/11))sound(pick(['Плеск волн','Ветер в листве','Сверчки','Вдалеке кричит чайка',x< -120?'Из окна доносится музыка':'Гул дороги за ДК']))
 if(!restored&&time-last>60){say("Бля, а там же на ограждении чей-то телефон лежал.","hint",5);last=time}
 if(restored&&time-last>60&&found.size<4&&!seat&&open===''){
 say(['Фото на правых перилах лестницы','Осмотри угол пятиэтажки за лестницей','Посмотри на камнях слева от лестницы',event?'У нижней стойки перил в воде что-то красное':'Присядь на лестнице у воды'][names.findIndex((_,i)=>!found.has(i))],'hint',5);last=time}
 focus()
}
// MODULES
function capturePreviews(){
 const poses=[[27,3,16,2,20],[-144,4,-144,5,-12],[-143,3,-141,1,6]]
 for(let [i,{preview}] of photos.entries()){
 let [X,Z,tx,ty,tz]=poses[i]
 cam.position.set(X,3.8,Z);cam.lookAt(tx,ty,tz);sky.position.copy(cam.position)
 renderer.render(scene,cam)
 let c=renderer.domElement
 let map=texture((ctx,w,h)=>ctx.drawImage(c,0,0,w,h),380,260)
 preview.material=new T.MeshBasicMaterial({map})
 }
 cam.position.y=0
}
let hdShore
function render(){
 if(typeof clearScene==='function')hdShore??=clearScene(T,renderer,scene,'nab')
 if(hdShore)hdShore(cam);else renderer.render(scene,cam)
}
let prev=performance.now()
function frame(now){if(disposed)return;if(active&&open===''){let dt=Math.min(.09,(now-prev)/1000);if(exitTime!==null)exitTick(dt);else if(mode==='night')update(dt);else dreamTick(dt)}
 if(disposed)return
 $('perf5').textContent=host.perf(now)
 mixLevel();prev=now;if(active&&open==='')render();requestAnimationFrame(frame)}
capturePreviews();archive();update(.01);time=0;render()
 if(host.directReturn){leaveShore();return}
 requestAnimationFrame(frame);startLevel()
