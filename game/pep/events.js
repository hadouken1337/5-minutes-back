const cops=[],bolts=[],cool=[0,0,0],waterline=box(arena,0,-.4,0,12,.19,15,0x356574)
let hp=1000,startFight=0,spawn=0,fury=false,castEnd=0
function police(){
 let m=group(arena),blue=0x20344f
 box(m,0,.383,0,.24,.286,.165,blue);egg(m,0,.615,0,.13,.132,.122,0xdfa678)
 rod(m,[0,.687,0],[0,.766,0],.139,blue,.165);box(m,0,.699,.097,.285,.017,.155,coal)
 const legs=[]
 for(let s of [-1,1]){
 egg(m,.047*s,.63,.113,.012,.014,.009,coal)
 legs.push(rod(m,[s*.066,.017,0],[s*.066,.27,0],.056,blue))
 rod(m,[s*.134,.481,0],[s*.164,.368,.179],.047,blue)
 }
 const club=rod(m,[.164,.34,.18],[.164,.699,.237],.028,coal)
 shadow(m,0,0,.64,.44)
 let c={m,legs,club};cops.push(c);return c
}
function match(){
 sound('игра найдена');show('<section class="pc"><small>8300 ЧАСОВ　 /　 ПОСЛЕДНЯЯ КАТКА</small><h2>Игра найдена</h2><p>9 / 10 игроков приняли</p></section>','match')
 button('Принять',()=>{closePanel();change('cut');sound('падение в монитор');shut.style.opacity=1;after(1.7,beginFight)},screen9.firstChild)
 let b=button('Отклонить',()=>{},screen9.firstChild);b.onmouseenter=()=>b.style.transform='translate('+Math.floor(Math.random()*250-125)+'px,'+(Math.random()<.5?70:-70)+'px)'
}
function beginFight(){
 change('fight');stage='fight';seat='';room.visible=outside.visible=false;arena.visible=true
 move(1.5,2.52,1.55,.29,-.28);hp=1000;startFight=spawn=time;sky.color.setHex(0xe39c8b)
 scene.fog=new T.FogExp2(0x49282a,.113)
 sound('начало');sound('защита ведра1',.32,'battle',true)
}
function hit(k){
 if(time<cool[k]||mode!=='fight'||paused)return
 cool[k]=time+[.48,4,7][k];castEnd=time+.24
 let dir=cam.getWorldDirection(V());dir.y=0;dir.normalize()
 let hitList=cops.filter(c=>c.m.visible&&!c.dead&&c.m.position.clone().sub(position).setY(0).normalize().dot(dir)>.65&&Math.hypot(position.x-c.m.position.x,position.z-c.m.position.z)<2.1)
 if(!k){sound('foley',.41,'hit');if(hitList.length)kill(hitList.sort((a,b)=>a.m.position.distanceTo(position)-b.m.position.distanceTo(position))[0],0);return}
 sound(k===1?'фаербол':'лёд',.46,'skill')
 let b=egg(arena,position.x,.62,position.z,.163,.164,.163,glow(k===1?0xff8222:0x84eaff))
 magic9(b,k);bolts.push({b,k,dir,life:.86})
}
function kill(c,k){c.dead=time+.61;c.ice=k===2;if(c.ice)c.m.children[0].material=plain(0x73cffd);if(!sounds.has('death'))sound('foley',.27,'death',false,1.48)}
function battle(dt){
 let t=time-startFight
 if(time>=spawn){
 spawn=time+Math.max(.5,3.8-t*.018)
 for(let j=0;j<(t>172?6:t>125?3:t>73?2:1);j++){
 let c=cops.find(o=>!o.m.visible)||(cops.length<65?police():null);if(!c)break
 c.m.position.set((Math.random()-.5)*1.76,0,-6.8);c.m.rotation.set(0,0,0);c.m.visible=true;c.dead=0;c.next=time
 c.m.children[0].material=plain(0x20344f);c.goal=V(sin(j*2.7+t)*.87,0,-.97-.13*cos(j*2+t))
 }}
 for(let q of [...bolts]){
 q.b.rotation.z+=dt*7;q.b.rotation.y+=dt*3;q.life-=dt;q.b.position.addScaledVector(q.dir,dt*11)
 if(q.life<=0||cops.some(c=>c.m.visible&&!c.dead&&q.b.position.distanceTo(c.m.position)<.91)){
 for(let c of cops)if(c.m.visible&&!c.dead&&c.m.position.distanceTo(q.b.position)<(q.k===1?2.36:3))kill(c,q.k)
 sound(q.k===1?'взрыв':'заморозка',.39,'burst');bolts.splice(bolts.indexOf(q),1);q.b.scale.setScalar(1.08);after(.13,()=>q.b.removeFromParent())
 }}
 for(let c of cops){
 if(!c.m.visible)continue
 if(c.dead){c.m.rotation.x=c.ice?0:(c.dead-time-.61)*2.5;c.m.position.z-=dt*.62;c.m.position.y=.23*sin((c.dead-time)*5)
 if(c.dead<time)c.m.visible=false;continue}
 if(c.m.position.distanceTo(c.goal)>.08){c.m.position.addScaledVector(c.goal.clone().sub(c.m.position).normalize(),dt*(1.05+t*.003));c.legs.forEach((g,i)=>g.rotation.x=sin(time*17+i*pi)*.43)}
 else{c.club.rotation.x=.71+.84*cos((c.next-time)*2*pi/1.25);if(time>=c.next){
 c.next=time+1.25;hp=Math.max(0,hp-(t>180?10:4));if(!sounds.has('club'))sound('ведро',.21,'club')
 }}
 }
 battleHud9(t);top9.textContent='СВЯЩЕННОЕ ВЕДРО   '+Math.max(0,hp)+' / 1000 HP    '+Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 hint.textContent='ЛКМ  Удар     Q  Фаербол '+(Math.ceil(Math.max(0,cool[1]-time))||'')+'     R  Лёд '+(Math.ceil(Math.max(0,cool[2]-time))||'')
 if(hp<=500&&!fury){fury=true;sound('защита ведра2',.3,'battle',true);[51,52,53,54,55,56].forEach((n,j)=>after(j*4,()=>say(1,n)))}
 if(hp<=0){
 change('loss');exitTime=time;hint.textContent='';sound('разрушение',.14);sound('поражение',.37);sound('вода',.31)
 top9.textContent='ПОРАЖЕНИЕ    −25 MMR    ·    9 жалоб    ·    '+Math.floor(t)+' сек.'
 after(4.5,()=>{
 room.visible=outside.visible=true;arena.visible=false;sky.color.setHex(0xfff5e5);scene.fog=null;stage='late';change('walk');move(3.21,4.14);sit('watch',3.55,4.55,-2.16);say(1,57)
 })
 }
}
const mess=group(stuff),omelet=group(stuff,1.13,1.026,.59)
egg(omelet,0,0,0,.142,.014,.141,white);egg(omelet,0,.016,0,.054,.021,.054,0xf4af24);omelet.visible=false
function cook(){
 change('cook');move(1.57,1.47,1.35,.14,-.47);sound('howtobasic',.28,'tune',true);sound('сковорода')
 hint.textContent='E — взять сковороду'
}
let crackAt=0
function crack(){
 if(locked||time<crackAt)return
 crackAt=time+.095;eggCount++
 if(eggCount===1){sound('жарка',.17,'fry',true);hint.textContent='E — добавить яйцо';return}
 if(eggCount===147){
 locked=true;holdE=false;sound('соль');hint.textContent='Шаг 147. Посолите по вкусу.'
 const restoreHost=host.userData.pose;const oldSeat=host.position.clone();if(!walkers9.has(host))place(host,2.39,1.48,-pi/2,'up');yaw=-1.52;pitch=0
 after(.69,()=>conversation([[1,65],1],()=>{sound('яйцо2');egg(stuff,1.08,2.69,.75,.15,.02,.119,white);shut.style.opacity=1;after(.52,()=>{
 mess.clear();fridgeOpen=false;fridgeDoor.rotation.y=0;omelet.visible=true;if(!walkers9.has(host)){if(present9.has(1))place(host,...seats[1]);else place(host,oldSeat.x,oldSeat.z,0,restoreHost)}change('walk');note('Повар · Яичница готова.')
 })}))
 return
 }
 if(eggCount===21){fridgeDoor.rotation.y=-1.19;sound('посуда')}
 if(eggCount%3===0||eggCount<9)sound('яйцо'+(eggCount%3+1),.47,'egg'+eggCount%4)
 hint.textContent='Шаг '+eggCount+'. '+(eggCount<6?'E — добавить ещё одно яйцо':'Зажми E — ещё!')
 let [x,y,z]=cam.getWorldDirection(V()).multiplyScalar(.65).add(position).toArray()
 let o=group(mess,x,y,z);egg(o,0,0,0,.096,.014,.095,white);egg(o,0,.015,0,.043,.018,.042,0xffb620)
 let target=eggCount<6?V(1.12,1.033,.59):V(.25+Math.random()*2.58,.024,1.03+Math.random()*1.04)
 if(eggCount>6&&eggCount%2===0){target.set(.19+Math.random()*2.55,1.1+Math.random(),.14);o.rotation.x=pi/2}
 o.userData={target}
}
const memory=group(room)
for(let i=0;i<3;i++){let x=.76+i*.69;box(memory,x,.3,4.45,.64,.59,.56,birch);box(memory,x,.605,4.45,.064,.012,.56,0xccaf6c)}
memory.visible=false
function farewell(){
 if(seat)rise();stage='bye';change('walk');resetBucket()
 exit9(()=>{
 dawn.color.setHex(0xcfdcec);city9.color.setHex(0xe4f0ff);curtains9(true);sky.intensity=1.26;pcLight.intensity=0;monitor.visible=false
 stop('typing');vids.дота.pause();stage='toSofa'
 walkTo9(host,[[3.85,4.18],[3.16,3.46],[2.86,2.38],[2.71,1.76],[.64,1.76],[.64,2.5],[.59,3.11]],'sit',pi/2,()=>{stage='sofa'})
 })
}
function joinSofa9(){
 stage='final';change('endseat');move(.68,4.04,1.31,0,-.145)
 conversation([[0,27],[1,66],[0,28],[1,67],[0,29],[1,68],1.6,[1,69],[0,30],[1,70],[0,31]],()=>{
 stage='listen';sound('финал',.49,'final',true)
 })
}
function returnEmpty(){
 change('cut');shut.style.opacity=1
 after(.68,()=>{
 empty=true;stage='empty';stuff.visible=false;memory.visible=true;room.add(tub);tub.position.set(4.32,.014,1.68);entry.rotation.y=0
 sky.color.setHex(0xdaedff);sky.intensity=1.44;tableLamp.intensity=0;move(5.69,.62,eyeHeight9,pi);change('walk')
 })
}
function finish(){
 change('done');screen9.innerHTML='<section><small>2023　—　2026</small><h1>Хата Пепа</h1></section>'
 button('В начало',reset,screen9.firstChild)
}
