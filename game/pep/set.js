// Episode 09 • permanent architecture and props
const wood9=tex('veneer'),chrome9=new T.MeshStandardMaterial({color:0xb8b4ab,metalness:.48,roughness:.31})
const stairSurface=tex('stone',0x96948f,1,.26)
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
light(outside,1.14,.5,-1.23,0x87aeff,2,4,false)
box(outside,5.73,2.14,-.098,1.13,.09,.052,dark)
box(outside,5.73,2.39,-.13,.28,.14,.12,glow(0xffda91))
for(let i=0;i<7;i++)for(let j=0;j<2;j++)box(outside,7.88+i*.082,.22+j*.14,-2.76,.064,.03,.02,iron)
box(room,5.97,2.4,.01,1.57,.62,.08,blue)
box(room,6.51,1.05,0,.56,2.1,.1,blue)
box(room,5.96,2.41,35.42,1.66,.62,.11,blue)
box(room,2.976,1.35,1,.022,2.7,2.09,tex('linen'))
box(room,4.08,1.35,2.114,2.16,2.7,.024,tex('linen'))
box(room,5.14,2.4,1.5,.1,.61,.8,blue)
box(room,4.61,2.42,3.04,1.12,.57,.13,blue)
const mural=tex('london',0xffffff,3,1)
plane(room,2.4,1.35,5.545,5.47,2.68,mural,pi)
const windows9=group(room),city9=new T.MeshBasicMaterial({map:tex('city').map})
for(const z of [1.4,4.18]){
 plane(windows9,-.284,1.59,z,2.16,1.58,city9,pi/2)
 for(let t of [-1,0,1])box(windows9,-.244,1.59,z+t*1.078,.097,1.68,.062,white)
 for(let t of [-1,1])box(windows9,-.242,1.59+t*.79,z,.104,.074,2.22,white)
 box(windows9,-.19,.765,z,.227,.072,2.34,white)
 for(let j=0;j<13;j++)box(windows9,-.26,.38,z-.66+j*.11,.067,.54,.083,white)
 rod(windows9,[-.115,2.623,z-1.22],[-.115,2.623,z+1.22],.018,chrome9)
}
const backing9=group(stuff)
for(let z of [1.4,4.18])box(backing9,-.173,1.31,z,.012,2.52,2.39,cloth)
function curtains9(open){
 backing9.visible=!open
 curtain.children.forEach((o,i)=>{const center=i<31?1.4:4.18
 o.position.z=open?center+Math.sign(i%31-15.5)*(.85+Math.abs(i%31-15.5)*.021):center+(i%31-15)*.077})
}
curtains9(false)
for(const s of [-1,1]){
 box(fixtures,2.62+s*.318,1.91,.261,.033,.78,.422,oak)
 box(fixtures,2.62,1.91+s*.37,.26,.655,.04,.42,oak)
}
box(fixtures,2.62,1.91,.066,.64,.76,.045,oak)
box(fixtures,2.62,1.92,.26,.642,.034,.407,oak)
for(let j=0;j<7;j++){
 let y=1.567+.036*j
 rod(fixtures,[2.62,y,.274],[2.62,y+.031,.274],.099,white,.153)
 mesh(fixtures,new T.TorusGeometry(.146,.005,6,36),0x52667c,2.62,y+.03,.274).rotation.x=pi/2
}
for(let j=0;j<3;j++){
 let x=2.409+.19*j
 rod(fixtures,[x,1.94,.29],[x,2.09,.29],.054,white,.06)
 rod(fixtures,[x,2.09,.29],[x,2.091,.29],.052,0x726557)
 mesh(fixtures,new T.TorusGeometry(.036,.008,8,18),white,x+.061,2.014,.29)
}
rod(fridgeDoor,[.656,.67,.072],[.656,1.34,.072],.018,chrome9)
box(fridgeDoor,.55,1.79,.042,.25,.056,.01,label('АТЛАНТ'))
for(let j=0;j<5;j++)rod(stuff,[.673+j*.037,2.12,.684],[.673+j*.037,2.15,.684],.008,iron)
box(fixtures,1.284,.406,.8,.488,.371,.008,0x211c19)
rod(fixtures,[1.034,.703,.843],[1.544,.703,.843],.018,chrome9)
for(let j=0;j<5;j++)rod(fixtures,[3.76+j*.12,1.35+.042*(j%3),.21],[3.76+j*.12,1.38+.042*(j%3),.21],.026,chrome9)
for(let j=0;j<3;j++)box(fixtures,3.46,.32,.428+j*.572,.78,.491,.55,0x418c86)
rod(fixtures,[3.29,.94,.13],[3.29,2.11,.13],.016,chrome9)
rod(fixtures,[3.29,2.11,.13],[3.29,2.11,.33],.016,chrome9)
egg(fixtures,3.29,2.09,.33,.079,.03,.059,chrome9)
function washer(p,full){
 if(full)box(p,0,.46,0,.54,.92,.6,white)
 box(p,0,.924,0,.548,.028,.599,0xa9a59a)
 box(p,0,.947,-.04,.531,.023,.487,white)
 box(p,0,.96,-.24,.155,.018,.042,iron)
 box(p,0,.989,.257,.548,.135,.102,white)
 plane(p,0,.994,.201,.49,.11,tex('panel'),pi)
 for(let x of [-.172,.163])rod(p,[x,.999,.192],[x,.999,.18],.033,chrome9)
 box(p,0,.82,-.303,.128,.03,.007,label('indesit'))
}
washer(group(fixtures,4.32,0,1.68),false)
const pedestal=group(arena);pedestal.rotation.y=-2.61;washer(pedestal,true);pedestal.scale.set(2.04,1.28,1.86)
for(const [obj,x,z,a] of [[tvStand,3,6.66,0],[closet,5.15,3,0],[fridge,-4.95,-5.7,pi/2],[pc,4.88,-4,pi/2],[table,-3.93,2,0],[pcChair,4.2,-4,0],[spare,-3.1,2.21,0],[windows9,-5.14,-2,0]]){
 let copy=obj.clone();arena.add(copy);copy.position.set(x,0,z);copy.rotation.y=a
}
for(let o of stuff.children)if(o.material===sofa){let c=o.clone();arena.add(c);c.position.x-=5.33;c.position.z-=1.55}
for(let i=0;i<8;i++)box(arena,0,.178*i,-6.99,2.1,.022,.03,0x382723)
for(let o of [tub,relic]){
 for(let y of [.022,.255,.278])mesh(o,new T.TorusGeometry(.128+y*.14,.005,8,48),0x418678,0,y,0).rotation.x=pi/2
 rod(o,[0,.171,0],[0,.173,0],.149,new T.MeshPhongMaterial({color:0x385d54,specular:0xeeeeee,shininess:85}))
 rod(o,[0,.328,0],[0,.349,0],.023,white)
}
const vapour9=painted(c=>{
 const g=c.createRadialGradient(64,64,2,64,64,62)
 g.addColorStop(0,'#e1e9ff');g.addColorStop(.52,'#d7e5ff55');g.addColorStop(1,'#ffffff00')
 c.fillStyle=g;c.fillRect(0,0,128,128)
},128,128)
const mist9=[tub,relic].map(b=>Array.from({length:14},()=>{let s=new T.Sprite(new T.SpriteMaterial({map:vapour9,transparent:true,depthWrite:false,opacity:.2}));b.add(s);return s}))
// Supplied portrait mapped around the jaw, with independent sockets and shoulders.
egg(demon,0,1.16,0,.314,.36,.19,tex('cotton',0x261e22))
const skull9=egg(demon,0,1.606,0,.161,.218,.153,tex('demonSkin'))
const uv9=skull9.geometry=skull9.geometry.clone()
for(let i=0;i<uv9.attributes.position.count;i++){
 let a=uv9.attributes.position
 uv9.attributes.uv.setXY(i,.5-.458*a.getX(i),.5+.48*a.getY(i))
}
for(let s of [-1,1]){
 egg(demon,.058*s,1.628,-.14,.024,.016,.012,0x170304)
 egg(demon,.058*s,1.628,-.151,.006,.007,.004,glow(0xffc48a))
 rod(demon,[s*.25,1.27,0],[s*.33,.78,-.13],.087,0x201920,.06)
}
const beast=group(stuff,4.34,0,4.49);beast.visible=false
const meat=tex('butcher');meat.alphaTest=.42
const hide=tex('lime',0xca8b91)
egg(beast,0,.857,0,.459,.495,.301,hide)
for(let s of [-1,1]){
 egg(beast,.291*s,.352,0,.148,.36,.178,0x382631)
 egg(beast,.475*s,.986,.021,.129,.229,.157,hide)
}
egg(beast,0,1.359,.07,.17,.195,.197,hide)
const relief9=mesh(beast,new T.PlaneGeometry(2.21,1.56,80,54),meat,0,.854,.083)
const pa9=relief9.geometry.attributes.position
for(let i=0;i<pa9.count;i++){
 let x=pa9.getX(i),y=pa9.getY(i)
 pa9.setZ(i,.297*Math.exp(-4*x*x-3*y*y)+.173*Math.exp(-39*x*x-36*(y-.52)**2))
}
relief9.geometry.computeVertexNormals()
gun.visible=false
for(let j=0;j<6;j++){
 const x=.04*cos(j*pi/3),y=.102+.04*sin(j*pi/3)
 rod(gun,[x,y,0],[x,y,-.079],.009,0x403d3a)
}
rod(gun,[0,.126,-.13],[0,.126,-.255],.021,chrome9)
rod(gun,[0,.126,-.256],[0,.126,-.258],.013,coal)
box(gun,0,.155,-.232,.008,.019,.023,iron)
mesh(gun,new T.TorusGeometry(.028,.004,8,24),chrome9,0,.048,-.059).rotation.y=pi/2
box(gun,0,.05,-.049,.009,.025,.009,iron)
egg(gun,0,.002,.013,.028,.068,.035,dark)
const grip9=group(gun)
egg(grip9,0,.011,.021,.053,.055,.052,0xb47d61)
for(let i=0;i<4;i++)egg(grip9,0,.045-.019*i,-.023,.036,.011,.016,0xbb886b)
const sleeve9=rod(table,[0,0,0],[0,1,0],.068,0xb47d61,.039)
sleeve9.visible=false


const hallMirror9=plane(room,6.622,1.47,2.61,.58,1.4,mirrorMat,-pi/2)
const handle9=new T.MeshStandardMaterial({color:0xb69b6b,metalness:.27,roughness:.27})
for(let leaf of [entry,bedDoor,bathDoor]){
 const w=leaf.children[0].scale.x
 for(let s of [-1,1]){
 rod(leaf,[w-.114,1,s*.034],[w-.114,1,s*.07],.058,handle9)
 rod(leaf,[w-.114,.878,s*.032],[w-.114,.878,s*.047],.032,handle9)
 box(leaf,w-.114,.877,s*.049,.008,.024,.004,coal)
 }
}
rod(entry,[.5,1.56,-.064],[.5,1.56,.063],.024,handle9)
egg(entry,.5,1.56,-.065,.017,.017,.008,coal)
for(let x of [3.84,4.87])box(outside,x,.055,-1.47,.038,.023,2.7,stairSurface)
for(let x of [4.34,4.79])for(let z of [1.451,1.828])rod(fixtures,[x,.012,z],[x,.048,z],.024,coal)
for(let j=0;j<4;j++){
 const z=2.9+j*.502
 box(stuff,.61,.507,z,.62,.086,.49,sofa)
}

// The face only appears in the reflected pass. Retain the photographed highlights.
skull9.material.emissiveMap=skull9.material.map
skull9.material.emissive.setHex(0xffcdaa)
skull9.material.emissiveIntensity=1.52
for(let i=0;i<uv9.attributes.position.count;i++){
 let a=uv9.attributes.position,x=a.getX(i),y=a.getY(i)
 if(a.getZ(i)<0){
 const bridge=.22*Math.exp(-62*x*x-10*(y+.033)**2)
 const eyes=.17*Math.exp(-44*(Math.abs(x)-.34)**2-52*(y-.13)**2)
 a.setZ(i,a.getZ(i)-bridge+eyes)
 }
}
uv9.computeVertexNormals()
for(let i=0;i<24;i++){
 let x=.17*cos(i*.262)
 rod(demon,[x,1.686,.03],[x*1.13,1.344+.09*sin(i*7),.051+.108*sin(i*.262)],.022,0x170f13,.006)
}
for(let s of [-1,1]){
 rod(pedestal,[s*.248,.026,-.289],[s*.248,.89,-.289],.009,iron)
}
box(pedestal,0,.142,-.302,.479,.173,.013,0xcac9c0)
for(let i=0;i<14;i++)box(pedestal,-.19+.029*i,.146,-.31,.009,.081,.006,0x837f74)
box(pedestal,.152,.757,-.304,.134,.139,.009,label('A+','#407759','#e5f7c3',89))
for(const [x,z,r] of [[4.43,4.56,1.05],[1.56,3.69,2.24],[4.3,1.68,.64],[.48,.5,.95]])shadow(stuff,x,z,r,r*1.19,.018)
const plate9=tex('glaze',0xdbcab4,1.5,.57)
box(fixtures,1.94,1.231,.059,2.087,.584,.016,plate9)
for(let x of [1.68,2.35]){
 box(fixtures,x,1.158,.085,.131,.08,.019,white)
 for(let s of [-1,1])egg(fixtures,x+.018*s,1.158,.098,.006,.007,.002,coal)
}
for(let j=0;j<2;j++){
 let z=1.07+j*.51
 box(fixtures,3.108,1.58,z,.018,.462,.33,0x347a80)
 for(let i=0;i<5;i++)box(fixtures,3.124,1.58,z-.13+i*.067,.015,.447,.016,0x4c958c)
}
for(let x of [5.26,6.21])box(outside,x,1.058,-.115,.019,2.115,.011,handle9)
box(entry,.5,1.855,-.053,.165,.079,.011,label('9','#423229','#e3c88a',80))
for(let z of [-2.734,-.132])rod(outside,[3.74,2.48,z],[8.49,2.48,z],.017,iron)
for(let i=0;i<3;i++)for(let j=0;j<2;j++){
 let z=-1.78+i*.33,y=1.22+j*.36
 box(outside,8.412,y,z,.013,.234,.276,0x658495)
 box(outside,8.401,y+.052,z,.018,.022,.207,coal)
 egg(outside,8.399,y-.05,z+.077,.011,.021,.021,chrome9)
}
