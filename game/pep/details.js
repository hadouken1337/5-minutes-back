// Table coordinates are local to the felt. A white 1 represents 100.
const cardSeats9=[[.376,0,-pi/2],[.367,-.611,-pi/2],[0,-.87,0],[-.37,-.51,pi/2],[-.37,.276,pi/2],[0,.87,pi],[.376,.609,-pi/2]]
const chipSpots9=[[.382,.228],[.39,-.384],[-.205,-.878],[-.376,-.255],[-.37,.538],[.208,.867],[.391,.817]]
const pile9=group(table),moving9=[],discs9=new Map(),chipGeo9=new T.CylinderGeometry(.034,.034,.009,20)
function paintCard9(b,c,w,h){
 b.fillStyle=c<0?'#752321':'#fffaf0';b.fillRect(0,0,w,h)
 b.strokeStyle=c<0?'#efd296':'#ccc1a9';b.lineWidth=4;b.strokeRect(5,5,w-10,h-10)
 b.textAlign='center';b.textBaseline='middle'
 if(c<0){
 b.fillStyle='#f3c585';b.font='19px Georgia'
 for(let i=0;i<8;i++)for(let j=0;j<12;j++)b.fillText('✥',23+28*i,19+27*j)
 return
 }
 const s='♣♦♥♠'[suit(c)],r=rank(c),v=symbol(c).slice(0,-1)
 b.fillStyle=[1,2].includes(suit(c))?'#c2393b':'#161d2a'
 for(let i=0;i<2;i++){
 b.save();if(i){b.translate(w,h);b.rotate(pi)}
 b.font='bold 39px Georgia';b.fillText(v,29,33);b.fillText(s,29,71);b.restore()
 }
 if(r>10){b.font='bold 96px Georgia';b.fillText(v,120,128);b.font='84px Georgia';b.fillText(s,120,220);return}
 b.font='62px Georgia'
 const rows=r<=3?0:r<6?2:r<10?3:4
 if(!rows){for(let j=0;j<r;j++)b.fillText(s,120,59+218*j/(r-1));return}
 for(let x of [78,162])for(let j=0;j<rows;j++)b.fillText(s,x,56+224*j/(rows-1))
 for(const y of ({5:[168],7:[114],8:[114,222],9:[86,168,250],10:[98,238]}[r]||[]))b.fillText(s,120,y)
}
function disc9(n){
 if(typeof n==='number'&&![100,500,1000,2500,5000].includes(n))n='•'
 if(!discs9.has(n)){
 const col=({100:'#f3ede0',500:'#ab4739',1000:'#18543c',2500:'#244d84',5000:'#252527',D:'#eadfcc',SB:'#4a3570',BB:'#faba24'})[n]||'#87725d'
 const face=tex(painted(b=>{
 b.fillStyle=col;b.fillRect(0,0,128,128);b.fillStyle=n===100||n==='D'||n==='BB'?'#192552':'#fff7dd'
 b.strokeStyle=b.fillStyle;b.textAlign='center';b.beginPath();b.arc(64,64,43,0,7);b.stroke()
 b.font='bold 38px Georgia';b.fillText(typeof n==='number'?String(n/100):n,64,77,78)
 for(let i=0;i<12;i++){let a=i*pi/6;b.font='14px Georgia';b.fillText('♣♦♥♠'[i%4],64+52*cos(a),69+52*sin(a))}
 },128,128))
 const rim=tex(painted(b=>{b.fillStyle=col;b.fillRect(0,0,128,16);b.fillStyle='#e3d8ba';for(let j=0;j<8;j++)b.fillRect(j*16,2,4,11);b.fillStyle='#1f161699';b.fillRect(0,0,128,2)},128,16))
 discs9.set(n,[rim,face,face])
 }
 return discs9.get(n)
}
function chip9(p,x,y,z,n){
 const o=new T.Mesh(chipGeo9,disc9(n));p.add(o);o.position.set(x,y,z);o.rotation.y=pi/2
 return o
}
const shadePlane9=new T.PlaneGeometry(1,1)
function contact9(p,x,z,w,d,y=.797){
 const o=mesh(p,shadePlane9,shadeM,x,y,z);o.rotation.x=-pi/2;o.scale.set(w,d,1)
}
function drawStacks9(){
 pile9.clear()
 for(let i of present9){
 let v=game.stacks[i], [x,z]=chipSpots9[i]
 const [cx,cz,a]=cardSeats9[i]
 if(!game.seats?.[i]?.out)contact9(pile9,cx,cz,.25,.24)
 let k=0
 for(let value of [5000,2500,1000,500,100]){
 // Keep a few white chips available for smaller bets.
 while(v>=value&&(value===100||v>=value+300)){
 let dx=x-.084*Math.sign(x)*Math.floor(k/9)
 if(k%9===0)contact9(pile9,dx,z,.144,.146)
 chip9(pile9,dx,.802+.0091*(k%9),z,value);v-=value;k++
 }}
 if(v>0)chip9(pile9,x-.084*Math.sign(x)*Math.floor(k/9),.802+.0091*(k%9),z,v)
 const marker=i===game.dealer?'D':i===game.small?'SB':i===game.big?'BB':null
 if(marker)chip9(pile9,cx*.69,.804,cz*.74,marker)
 if(game.seats?.[i]?.bet)chip9(pile9,cx*.45,.806,cz*.62,game.seats[i].bet)
 }
}
function stake9(i,n){
 if(n<=0)return
 let [x,z]=chipSpots9[i]
 const o=chip9(table,x,.84,z,n)
 moving9.push({o,x,z,t:time})
 if(i){const d=actors[i-1].userData;d.react=time+1.45;d.slam=d.win=false}
}
function animateStakes9(){
 for(let m of moving9.slice()){
 let f=clamp((time-m.t)/.62,0,1)
 m.o.position.set(m.x*(1-.65*f),.841+.036*sin(pi*f)-.025*f,m.z*(1-.6*f))
 if(f===1){m.o.removeFromParent();moving9.splice(moving9.indexOf(m),1)}
 }
}
function cheer9(){
 let bang=false
 for(const i of game.players.filter(Boolean)){
 const d=actors[i-1].userData
 d.win=!!game.wins[i];d.slam=!bang&&!d.win&&game.seats[i].total>0
 if(d.win||d.slam)d.react=time+1.45
 if(d.slam){bang=true;after(.99,()=>sound('удар по столу',.31))}
 }
}
// Chamfered rails, upholstered felt and kitchen trim.
function bevel9(p,x,y,z,w,h,d,m){
 const o=box(p,x,y,z,w,h,d,m)
 for(const s of [-1,1])rod(p,[x-w/2,y+h/2,z+s*d/2],[x+w/2,y+h/2,z+s*d/2],.006,m)
 return o
}
for(let s of [-1,1]){
 bevel9(table,0,.784,s*1.029,1.128,.034,.058,wood9)
 bevel9(table,s*.548,.783,0,.039,.037,2.01,wood9)
}
const nap9=tex('wear').map;nap9.repeat.set(3,6)
felt.bumpMap=nap9;felt.bumpScale=.0014;felt.roughness=.97
for(let g of stuff.children.filter(o=>o.isGroup&&o.children.some(k=>k.geometry===unit&&k.scale.y===.072))){
 for(let s of [-1,1]){
 rod(g,[s*.19,.199,-.19],[s*.19,.199,.19],.015,dark)
 for(let j of [-1,1])contact9(g,s*.19,j*.19,.16,.16,.018)
 }
}
for(let x of [1.965,2.645]){
 bevel9(fixtures,x,.441,.772,.649,.838,.029,wood9)
 for(let s of [-1,1])rod(fixtures,[x+s*.094,.758,.782],[x+s*.094,.758,.835],.012,chrome9)
 rod(fixtures,[x-.113,.758,.836],[x+.113,.758,.836],.014,chrome9)
 box(fixtures,x,.07,.793,.65,.115,.011,dark)
}
for(let j=0;j<4;j++){
 const x=1.11+j%2*.325,z=.255+Math.floor(j/2)*.331
 mesh(fixtures,new T.TorusGeometry(.117,.006,6,24),chrome9,x,.963,z).rotation.x=pi/2
 rod(fixtures,[x,.966,z],[x,.973,z],.085,coal)
}
for(let s of [-1,1]){
 box(fridgeDoor,.37+s*.343,.951,-.044,.015,1.814,.022,0xaaa79c)
 box(fridgeDoor,.37,.953+s*.895,-.044,.695,.018,.023,0xaaa79c)
 box(fixtures,2.55+s*.224,.966,.46,.015,.013,.412,chrome9)
 box(fixtures,2.55,.966,.46+s*.201,.455,.013,.018,chrome9)
}
box(fixtures,2.55,.963,.46,.414,.008,.372,0x56595c)
rod(fixtures,[2.55,.966,.42],[2.55,.974,.42],.031,chrome9)
for(let i=0;i<3;i++)egg(fridgeDoor,.11+.18*i,1.72,.064,.033,.036,.009,[0xd8ae45,0x5099ad,0xb84839][i])
for(let [x,z,,a] of switches){
 const plate=group(room,x,1.26,z);plate.rotation.y=a
 box(plate,0,0,0,.104,.125,.021,0xb7b2a1)
 box(plate,0,0,.014,.078,.082,.014,white).rotation.x=.1
}
for(let o of [fixtures,table,stuff])o.traverse(m=>{
 if(!m.isMesh||!m.geometry.isCylinderGeometry)return
 const {radiusTop:r,height:h}=m.geometry.parameters
 if(r===.039||r===.016){m.material=m.material.clone();m.material.roughness=.19;m.material.metalness=.22}
 if(r===.04&&h>.09)m.material=tex('linen',0xe8c384)
})
const map9=canvas2(144,144)
function battleHud9(t){
 if(!gfx9)return
 let hud=$('arenaHud')
 if(!hud){hud=document.createElement('aside');hud.id='arenaHud';document.body.append(hud)}
 if(!hud.firstChild){
 hud.append(map9.canvas)
 const panel=document.createElement('div')
 panel.innerHTML='<small>ЗАЩИТА ВЕДРА</small><meter min="0" max="1000"></meter><div class="skills"><b>✊<i>ЛКМ</i></b><b>🔥<i>Q</i></b><b>❄<i>R</i></b></div>'
 hud.append(panel)
 }
 if(!hud.querySelector)return
 hud.hidden=false;hud.querySelector('meter').value=hp
 hud.querySelectorAll('b').forEach((el,i)=>{let cd=Math.ceil(cool[i]-time);el.style.opacity=cd>0?.5:1;el.firstChild.nodeValue=cd>0?cd:['✊','🔥','❄'][i]})
 const c=map9;c.fillStyle='#1c3335';c.fillRect(0,0,144,144);c.strokeStyle='#688987';c.strokeRect(16,6,112,132)
 c.fillStyle='#405557';for(let [x,z,w,d] of [[22,79,16,24],[24,14,9,13],[104,26,17,19],[91,126,27,9],[116,90,10,14]])c.fillRect(x,z,w,d);c.fillStyle='#f1c455';c.fillRect(66,66,12,12)
 for(let a of cops)if(a.m.visible&&!a.dead){c.fillStyle='#f67561';c.fillRect(70+10*a.m.position.x,70+9*a.m.position.z,4,4)}
 c.fillStyle='#9cfde0';c.beginPath();c.arc(72+10*position.x,72+9*position.z,4,0,7);c.fill()
}
