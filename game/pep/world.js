// Kitchen and lounge
const fridge=group(fixtures,.48,0,.465),fridgeDoor=group(fridge,-.374,0,.36)
box(fridge,0,.94,-.29,.75,1.88,.13,white)
for(let s of [-1,1])box(fridge,s*.35,.94,0,.05,1.88,.71,white)
for(let y of [.05,.51,.88,1.2,1.51,1.85])box(fridge,0,y,0,.74,.05,.69,white)
box(fridgeDoor,.37,1.17,0,.74,1.35,.072,white);box(fridgeDoor,.37,.254,0,.74,.476,.072,white)
for(let i=0;i<6;i++)box(fridgeDoor,.11+i*.09,1.72-.11*(i%2),.044,.067,.067,.014,[0x715432,0xae4843,0x45778a][i%3])
box(stuff,.48,2.045,.46,.58,.319,.43,0x403939);box(stuff,.46,2.045,.68,.44,.227,.03,coal)
function bottle(p,x,y,z,c=0x493122){let b=group(p,x,y,z);rod(b,[0,0,0],[0,.205,0],.039,c);rod(b,[0,.2,0],[0,.25,0],.039,c,.016);rod(b,[0,.246,0],[0,.32,0],.016,c);rod(b,[0,.064,0],[0,.16,0],.04,0xc0a15e);return b}
for(let i=0;i<4;i++){bottle(stuff,.25+i*.12,.537,.68);egg(stuff,.26+i*.119,1.266,.69,.038,.058,.04,0xe4cfa7)}
solid(fixtures,.485,.44,.76,.82)
for(let i=0;i<3;i++){let x=1.285+i*.68
 box(fixtures,x,.459,.418,.669,.91,.693,i?oak:white)
 box(fixtures,x,.915,.416,.68,.05,.721,i?birch:coal)
 if(i)box(fixtures,x,1.913,.26,.671,.787,.435,oak)
 for(let y of i?[.78,1.65]:[.78])box(fixtures,x,y,y>1?.49:.78,.23,.02,.023,iron)
}
solid(fixtures,1.96,.417,2.1,.72)
box(fixtures,1.285,.422,.77,.555,.471,.05,coal)
for(let i=0;i<4;i++){let x=1.057+i*.15;egg(fixtures,x,.792,.803,.036,.035,.021,white);egg(fixtures,1.11+(i%2)*.325,.955,.255+Math.floor(i/2)*.331,.124,.014,.124,iron)}
egg(fixtures,1.29,1.733,.072,.307,.307,.04,mirrorMat)
box(fixtures,2.55,.95,.46,.49,.02,.44,iron);rod(fixtures,[2.55,.94,.18],[2.55,1.26,.18],.019,iron);rod(fixtures,[2.55,1.26,.18],[2.55,1.26,.41],.018,iron)
for(let i=0;i<4;i++)bottle(stuff,1.69+i*.107,.949,.18,i%2?0x427b4c:0x9e4b23)
egg(stuff,2.05,1.09,.49,.113,.156,.122,white);egg(stuff,2.05,1.23,.49,.088,.023,.091,coal)
rod(stuff,[1.12,.969,.59],[1.12,1.019,.59],.162,coal);box(stuff,1.36,1.01,.59,.35,.04,.05,coal)
const dawn=glow(0x26334c),curtain=group(stuff)
box(room,.06,1.5,2.75,.026,1.87,4.7,dawn)
for(let i=0;i<62;i++){let z=.39+i*.077;box(curtain,.105+.032*cos(i*2),1.31,z,.066,2.52,.092,cloth).rotation.y=.62*sin(i*2)}
const sofa=tex('seat',0x624642,4,3)
box(stuff,.534,.28,3.664,.79,.43,2.28,sofa);box(stuff,.239,.694,3.664,.24,.752,2.29,sofa)
for(let z of [2.57,4.76])box(stuff,.55,.49,z,.85,.58,.16,sofa)
solid(stuff,.54,3.66,.86,2.34)
const tvStand=group(stuff,1.84,0,5.318);box(tvStand,0,.25,0,2.23,.456,.423,oak)
box(tvStand,0,1.025,0,1.635,.955,.099,coal);solid(stuff,1.84,5.32,2.26,.45)
const vids={}
function video(p,x,y,z,w,h,k){
 const v=document.createElement('video');v.playsInline=true;v.loop=true;v.preload='metadata';v.src=assets[k];v.volume=.17;vids[k]=v
 const map=new T.VideoTexture(v);map.colorSpace=T.SRGBColorSpace
 return plane(p,x,y,z,w,h,new T.MeshBasicMaterial({map}),pi)
}
const tv=video(tvStand,0,1.025,-.054,1.57,.886,'телевизор')
const closet=group(stuff,4.81,0,3.745)
box(closet,0,1.32,0,.595,2.64,1.324,oak);solid(stuff,4.81,3.745,.604,1.35)
const wardrobe=[]
for(let s of [-1,1])wardrobe.push(plane(closet,-.302,1.318,s*.324,.617,2.519,mirrorMat,-pi/2))
const pc=group(stuff,4.43,0,5.28)
box(pc,0,.754,0,1.345,.065,.601,oak);box(pc,0,.794,0,1.27,.012,.555,coal)
for(let s of [-1,1])box(pc,s*.616,.38,0,.068,.76,.583,oak)
box(pc,.402,.34,0,.267,.591,.514,coal);egg(pc,.42,.55,-.26,.01,.01,.006,glow(0x73aaff))
solid(stuff,4.43,5.28,1.36,.63)
box(pc,0,.906,.144,.069,.242,.07,coal);box(pc,0,1.153,.14,.739,.43,.042,coal)
const monitor=video(pc,0,1.153,.115,.706,.397,'дота')
box(pc,.065,.82,-.117,.433,.041,.163,coal)
for(let i=0;i<14;i++)for(let j=0;j<5;j++)box(pc,.26-i*.03,.845,-.18+j*.03,.026,.008,.024,0x464448)
egg(pc,-.29,.832,-.146,.041,.031,.067,coal)
for(let i=0;i<3;i++)box(stuff,3.44+i*.207,1.835,5.53,.21,.94,.018,[0x285e4a,white,0x9d2629][i])
function chair(p,x,z,a,office=false){
 let g=group(p,x,0,z);g.rotation.y=a
 const m=office?coal:dark
 box(g,0,.448,0,.462,.072,.455,m)
 if(office){rod(g,[0,.065,0],[0,.44,0],.056,iron);box(g,0,.866,-.228,.467,.857,.125,coal);for(let i=0;i<5;i++)rod(g,[0,.088,0],[.32*cos(i*1.257),.043,.32*sin(i*1.257)],.027,coal)}
 else{for(let s of [-1,1])for(let t of [-1,1])box(g,s*.199,t<0?.468:.216,t*.191,.043,t<0?.92:.43,.042,m);for(let y of [.675,.849])box(g,0,y,-.19,.416,.091,.053,m)}
 shadow(g,0,0,.83,.73);return g
}
const pcChair=chair(stuff,4.43,4.565,0,true)
const spare=chair(stuff,3.55,4.55,.39)
const seats=[[2.48,3.64,-pi/2],[2.46,2.824,-pi/2],[1.58,2.236,0],[.669,2.99,pi/2],[.669,3.86,pi/2],[1.55,4.923,pi],[2.47,4.466,-pi/2]]
const playerChair=chair(stuff,...seats[0]);for(const i of [1,2,5,6])chair(stuff,...seats[i])
const table=group(stuff,1.558,0,3.61)
box(table,0,.748,0,1.129,.085,2.078,birch)
for(let s of [-1,1])for(let t of [-1,1])box(table,.487*s,.37,.93*t,.076,.74,.076,dark)
solid(stuff,1.558,3.61,1.13,2.08)
const felt=tex(painted((c,w,h)=>{
 c.fillStyle='#135c46';c.fillRect(0,0,w,h);c.strokeStyle='#e7ca7b';c.lineWidth=3
 c.strokeRect(16,16,w-32,h-32);c.beginPath();c.ellipse(w/2,h/2,210,436,0,0,7);c.stroke()
 c.fillStyle='#e3cb87';c.font='bold 21px Georgia';c.textAlign='center';c.fillText("TEXAS HOLD’EM",256,331)
 for(let i=0;i<5;i++)c.strokeRect(204,352+i*70,101,64)
},512,1024))
flat(table,0,.794,0,1.056,2.01,felt)
for(let i=0;i<7;i++){
 let a=i*2*pi/7
 for(let j=0;j<3;j++){let x=.4*cos(a)+.045*(j-1),z=.818*sin(a);rod(table,[x,.796,z],[x,.824+.021*j,z],.021,[0xc14039,0x3455ac,0xe4d9b6,0x171920,0x379265,0xb38735][(j+i)%6])}
}
bottle(table,.456,.801,-.623);bottle(table,-.39,.801,.672,0x366633)
const props=group(table)
function card(p,x,y,z,a,c=-1){
 let key='card'+c
 if(!cache.has(key))cache.set(key,tex(painted((b,w,h)=>{
 b.fillStyle=c<0?'#802d28':'#f8f2de';b.fillRect(0,0,w,h);b.strokeStyle='#d2ac61';b.lineWidth=5;b.strokeRect(6,6,w-12,h-12)
 b.fillStyle=c<0?'#ebd999':[1,2].includes(suit(c))?'#aa251b':'#231817';b.font='bold 42px Georgia';b.textAlign='center';b.fillText(c<0?'✥':symbol(c),w/2,72)
 },118,164)))
 const o=flat(p,x,y,z,.097,.14,cache.get(key));o.rotateZ(a);return o
}
card(table,.39,.803,.676,.1);card(table,.34,.805,.709,-.21)
const snaps=[plane(fridgeDoor,.303,1.431,.05,.198,.142,tex('photo1')),flat(pc,.082,.809,-.203,.157,.177,tex('photo2')),flat(table,.505,.797,.48,.171,.16,tex('photo3'))]
const joker=flat(stuff,2.733,.023,3.29,.155,.205,label('JOKER','#fff1cb','#9a2416',99));joker.rotation.z=.31;joker.visible=snaps[2].visible=false
const weird=group(room);weird.visible=false
slab(weird,5.73,20.54,1.14,30,floorM)
for(let x of [5.16,6.3])wall(weird,x,20.54,.1,30,blue)
box(weird,5.73,1.065,35.42,1.14,2.13,.091,birch)
for(let i=0;i<7;i++)box(weird,5.73,2.65,7+i*4,.31,.069,.4,glow(0xffbb81))
const demon=plane(fixtures,4.145,1.635,.167,.336,.41,tex('демон'));demon.visible=false
const arena=group(scene);arena.visible=false
slab(arena,0,0,11,14,floorM)
for(let x of [-5.5,5.5])wall(arena,x,0,.12,14,blue)
wall(arena,0,7,11,.12);for(let x of [-3.3,3.3])wall(arena,x,-7,4.5,.1,paper)
box(arena,0,.56,0,1.26,1.12,1.32,white);bucket(arena,0,1.12,0).scale.setScalar(4)
light(arena,0,3,1,0xff6533,12,10,false)
const officeSeat=V(3.55,1.27,4.55)

