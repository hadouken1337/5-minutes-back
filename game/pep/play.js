const phantoms=bucket(stuff,.669,.529,3.83),spirit=group(outside)
phantoms.visible=spirit.visible=false
egg(spirit,0,1.023,0,.285,.527,.19,coal);originalHead(spirit).position.y=1.605;spirit.position.set(5.701,0,-.918)
const cardsTower=group(table,.26,.803,.28)
const steam=[]
for(let i=0;i<9;i++)steam.push(egg(cam,0,0,0,.012,.014,.024,new T.MeshBasicMaterial({color:0xddddee,opacity:.11,transparent:true,depthWrite:false})))
const albumMat=tex('photo1')
let hovered=null,watchTime=0,knock=false,fridgeOpen=false,pan=0,seenWardrobe=false,freezeStart=0,checkPot=0
function single(k,fn){if(once.has(k))return;once.add(k);fn()}
function actions(){
 let list=[],forward=cam.getWorldDirection(V())
 function add(x,y,z,label,fn,r=1.75,boost=0){
 let d=V(x,y,z).sub(position),dist=d.length(),dot=d.normalize().dot(forward)
 if(dist<r&&dot>.73)list.push({label,fn,score:dot-.066*dist+boost})
 }
 let x=position.x,z=position.z
 if(stage==='bell'||stage==='entry'||stage==='return'){
 add(5.64,1.35,0,stage==='bell'?'позвонить в дверь':stage==='entry'?'зайти':'вернуться',()=>{
 if(stage==='bell'){stage='entry';sound('звонок');conversation([.65,[1,1]])}
 else if(stage==='return')returnEmpty()
 else{stage='intro';readyAt=time+150;change('walk');sound('дверь');move(5.68,.74,eyeHeight9,2.77);conversation([[0,1],[1,2]],()=>{chat=time+7})}
 },3)
 return list[0]
 }
 if(empty){
 add(5.74,1.29,.1,'выйти из квартиры',finish,2.1)
 add(4.32,.21,1.68,'осмотреть ведро',()=>note('Осталось только оно.'))
 return list.sort((a,b)=>b.score-a.score)[0]
 }
 if(seat)return {label:'встать   ·   C — курить'+(seat==='watch'&&advice<5?'   ·   ЛКМ — дать совет':''),fn:rise}
 if(stage==='trip'){
 if(!talked&&x<4.64&&z>3.1&&forward.dot(V(4.34,1.3,4.49).sub(position).normalize())>.89)add(4.43,1.44,4.52,'поговорить с Пепом',()=>conversation([[0,4],[1,6]],()=>{talked=true;finishTrip()}),2.65)
 return list[0]
 }
 if(carried){
 for(let [X,Y,Z,k] of [[4.31,.96,1.62,0],[4.36,.81,5.08,1],[1.56,.8,3.61,2],[5.7,.01,5.24,3]])add(X,Y+.21,Z,'поставить ведро',()=>{
 stuff.add(tub);tub.position.set(X,Y,Z);carried=false;sound('ведро')
 if(k===1)say(1,64);if(k===2)freezeEnd=time+2.7;if(k===3)say(7,4)
 },2.3)
 return list[0]||{label:'вернуть ведро на стиралку',fn:resetBucket}
 }
 if(stage==='bye'||stage==='toSofa')return null
 if(stage==='sofa'){
  add(.65,1.02,3.8,'сесть рядом с Пепом',joinSofa9,2.85)
  return list[0]
 }
 if(stage==='home'){add(5.68,1.34,.08,'пойти домой',()=>{conversation([[1,71]],()=>{
 stage='return';change('walk');stopAll(true);if(sounds.has('final'))sounds.get('final').volume=.105;move(5.72,-1.47,eyeHeight9,pi);sound('дверь')
 })},2.1);return list[0]}
 if(z<2.32&&x>3.1||x>5.18){
 if(x>5.28&&z<1.78)add(5.68,1.42,.09,stage==='guests'?'открыть пацанам':'посмотреть в глазок',()=>{
 if(stage==='guests'){arrive();return}
 locked=true;const back=[yaw,pitch];standing.copy(position);move(5.7,-.14,1.59,0,0);cam.fov=111;cam.updateProjectionMatrix();spirit.visible=false;canvas.style.clipPath='circle(27vh)'
 after(2.6,()=>{spirit.visible=false;canvas.style.clipPath='';position.copy(standing);[yaw,pitch]=back;cam.fov=69;cam.updateProjectionMatrix();locked=false})
 },1.97)
 add(5.14,1.27,1.52,bathDoor.rotation.y?'закрыть ванную':'открыть ванную',()=>{bathDoor.rotation.y=bathDoor.rotation.y?0:-1.52;sound('дверь')},1.85,.13)
 add(5.74,1.11,5.5,'подёргать ручку',()=>{
 sound('ручка двери')
 if(secret===1){secret=2;conversation([.75,[7,1],[7,2],[7,3]])}else note('Заперто.')
 })
 if(x<5.13){
 add(4.3,1.16,1.62,['bath','break'].includes(stage)?'присоединиться к Пепу':'осмотреть ведро',()=>{
 if(['bath','break'].includes(stage)){hitBucket();return}
 inspect++;if(inspect===3)conversation([[0,26],1,[1,62],[1,63]])
 else if(inspect>3||tub.parent===stuff&&tub.position.y!==.96)carry()
 else{note(stage==='late'?'1 / 1000 HP':'На воде отражается гирлянда из подвала…');for(let j=0;j<7;j++){const o=egg(tub,.09*cos(j),.177,.09*sin(j),.008,.004,.008,glow(j%2?0xdf5c33:0xffdd66));after(3,()=>o.removeFromParent())}}
 },1.7,.06)
 add(4.06,1.58,.16,'посмотреть в зеркало',()=>{demon.visible=true;sound('зеркало');after(.72,()=>{demon.visible=false;stop('зеркало')})})
 add(4,.98,.3,faucet?'выключить воду':'включить воду',()=>{water.visible=faucet=!faucet;if(faucet)sound('вода',.28,'tap',true);else stop('tap')})
 }
 }
 if(x<5.15&&!(x>3&&z<2.1)){
 const deskHost=host.userData.pose==='play'
 if(deskHost&&z>3.08&&x<4.7&&forward.dot(V(4.43,1.18,4.55).sub(position).normalize())>.91)add(4.43,1.22,4.52,stage==='after'?'последняя катка':secret===2?'спросить о спальне':'поговорить с Пепом',()=>{
 if(secret===2){secret=3;conversation([[0,24],[1,60],[0,25],[1,61]])}
 else if(stage==='after')match();else if(stage==='intro')conversation([[0,2],[1,3]],()=>{});else say(1,12)
 },1.87)
 if(!deskHost&&!walkers9.has(host)&&!['party','toBath','back'].includes(stage))add(4.43,1.14,5.359,'воспользоваться компьютером',pcHistory)
 if(deskHost)add(3.55,.65,4.55,'сесть рядом с Пепом',()=>{sit('watch',3.55,4.55,-2.36);watchTime=time})
 if(stage==='late'&&found.size===4)add(.56,.91,3.76,'проводить пацанов',farewell,2.79,.16)
 else add(.59,.62,3.7,'сесть на диван',()=>sit('sofa',.65,3.72,-pi/2),2.74)
 add(1.83,1.12,5.29,tvOn?'выключить телевизор':'включить телевизор',()=>{tvOn=!tvOn;if(tvOn)vids.телевизор.play().catch(()=>{});else vids.телевизор.pause();tv.visible=tvOn})
 if(['poker','resume','after','late'].includes(stage))add(1.56,.955,3.61,away9?'вернуться к раздаче':'сесть играть в покер',playHand,2.54)
 add(1.82,.81,3.89,stack<5?'построить башню из фишек':'развалить башню',()=>{
 if(stack===5){cardsTower.clear();stack=0;sound('башня')}else{rod(cardsTower,[0,.037*stack,0],[0,.037*(stack+1),0],.031,stack%2?0x932523:0x244988);stack++;sound('фишка')}
 },1.18)
 add(1.94,.805,4.3,'перемешать колоду',()=>{sound('перемешивание');note('Карты перемешаны.')},1.31)
 add(.18,1.62,1.47,windowOpen?'закрыть окно':'открыть окно',()=>{windowOpen=!windowOpen;curtains9(windowOpen);if(windowOpen)sound('летний двор',.17,'street',true);else stop('street')})
 add(fridgeOpen?.24:.53,1.1,fridgeOpen?1.32:.87,fridgeOpen?'закрыть холодильник':'открыть холодильник',()=>{fridgeOpen=!fridgeOpen;fridgeDoor.rotation.y=fridgeOpen?-1.18:0;sound(fridgeOpen?'открытие холодильника':'закрытие холодильника')})
 if(fridgeOpen){add(.49,.67,.67,'выпить',()=>sound('глоток'),1.8,.044)
 if(!omelet.visible&&!['bath','break','toBath','back'].includes(stage))add(.49,1.32,.65,'приготовить яичницу',cook,2.06,.12)}
 if(!omelet.visible&&!['bath','break','toBath','back'].includes(stage))add(1.13,1.01,.59,'приготовить яичницу · HowToBasic',cook,1.62,.054)
 add(2.05,1.08,.49,sounds.has('чайник')?'снять чайник':'поставить чайник',()=>sounds.has('чайник')?stop('чайник'):sound('чайник',.25))
 add(2.54,1.87,.45,cupboard.rotation.y?'закрыть шкафчик':'открыть шкафчик',()=>{cupboard.rotation.y=cupboard.rotation.y?0:-1.39;sound('дверь')})
 add(4.49,1.36,3.74,'вглядеться в отражение',()=>{seenWardrobe=true;after(4,()=>seenWardrobe=false)})
 add(4.46,.57,4.53,'покрутить кресло',()=>{pan=time+1.6;sound('foley')},1.28)
 }
 for(let [i,o] of [...snaps,joker].entries()){
 if(!o.visible)continue
 let P=o.getWorldPosition(V())
 if(i===1&&z<3.12||i===0&&x>3||x>5.1)continue
 add(...P.toArray(),'поднять '+(i===3?'карту':'фотографию'),()=>collect(i+1),i===3?2.54:i===2?1.95:1.76,i===3&&forward.y<-.52?.62:.102)
 }
 for(let [X,Z,l] of switches)add(X,1.26,Z,'свет',()=>{l.intensity=l.intensity?0:l.userData.power;l.userData.bulb.visible=!!l.intensity;sound('foley')},1.06)
 if(tub.position.y!==.96)add(tub.position.x,tub.position.y+.16,tub.position.z,'взять ведро',carry,1.6,.12)
 return list.sort((a,b)=>b.score-a.score)[0]
}
function carry(){cam.add(tub);tub.position.set(.23,-.443,-.568);carried=true;sound('ведро')}
function free(x,z){
 if(mode==='fight')return Math.abs(x)<5.22&&Math.abs(z)<6.71&&Math.hypot(x,z)>1.11&&
 ![[-3.93,2,.77,1.26],[4.66,-4,.79,.92],[5.15,3,.48,.74],[-4.8,2.1,.69,1.39],[-4.95,-5.7,.6,.61],[3,6.66,1.31,.45]].some(([X,Z,w,d])=>Math.abs(X-x)<w&&Math.abs(Z-z)<d)
 if(['entry','bell','return'].includes(stage))return x>.49&&x<8.18&&z> -2.52&&z<-.39&&(x>3.91||z> -1.78)
 if(x<.105||x>6.54||z<.28||z>(stage==='trip'?35.12:5.34))return false
 if(z>2.82&&x>3.94&&x<5.36&&z<3.24)return false
 if(z>3&&x>4.99&&x<5.36||z>5.34&&x<5.36)return false
 if(z<2.25&&Math.abs(x-3.04)<.216||Math.abs(z-2.05)<.19&&x>2.93&&x<5.35)return false
 if(z<2&&Math.abs(x-5.14)<.196&&(!bathDoor.rotation.y||z<1.235||z>1.755))return false
 if(!empty&&z>2.52&&z<4.76&&x>.2&&x<1.03)return false
 return !blocks.some(b=>(b.p.visible||b.p===fixtures)&&Math.abs(b.x-x)<b.w/2+.143&&Math.abs(b.z-z)<b.d/2+.144)
}
function walk(dt){
 const running=keys.has('ShiftLeft')||keys.has('ShiftRight')
 const pace=mode==='fight'?3.26*(running?1.25:1):running?3.52:1.76
 let u=+keys.has('KeyW')-keys.has('KeyS'),v=+keys.has('KeyD')-keys.has('KeyA'),d=pace*dt/Math.max(1,Math.hypot(u,v))
 let X=position.x+d*(v*cos(yaw)-u*sin(yaw)),Z=position.z-d*(u*cos(yaw)+v*sin(yaw))
 if(free(X,position.z))position.x=X
 if(free(position.x,Z))position.z=Z
 if(['entry','bell','return'].includes(stage))position.y=eyeHeight9-.16*clamp(Math.ceil((3.73-position.x)/.28),0,9)
 if(u||v){if(time>=step){sound('шаги',.127,'walk');step=time+(running?.31:.51)}}else stop('walk')
}
const cupboard=group(fixtures,2.3,1.913,.49);box(cupboard,.31,0,0,.638,.781,.04,wood9);box(cupboard,.48,-.25,.04,.205,.026,.034,iron)
function interact(){
 if(modal){if(modal==='pc')closePanel();return}
 if(locked&&mode==='walk'&&actions()?.label?.endsWith('ванную')){actions().fn();return}
 if(locked&&!(mode==='walk'&&joker.visible&&actions()?.label==='поднять карту'))return
 if(mode==='cook'){holdE=true;crack();return}
 if(mode==='endseat'&&stage==='listen'){change('walk');stage='home';stopAll(true);move(2.965,3.45,eyeHeight9,.78);return}
 if(mode==='walk')actions()?.fn()
}
window.onkeydown=e=>{
 let k=e.code
 if(k==='F8'&&!e.repeat){e.preventDefault();retro9=!retro9;render();$('err').textContent=retro9?'Retro04':'Исходный свет';clearTimeout(window.tag9);window.tag9=setTimeout(()=>$('err').textContent='',1350);return}
 if(k==='Tab')e.preventDefault()
 if(e.repeat)return
 if(!paused&&(modal==='photo'||modal==='book')){journalKey9(k);return}
 if(k==='Escape'&&modal==='offer')return
 if(k==='Escape'){if(modal&&!paused&&!['match','offer'].includes(modal))closePanel();else paused?resume():pause();return}
 if(paused)return
 if(mode==='menu'){if(k==='Enter')start();return}
 if(k==='KeyE'){if(mode==='poker'&&!modal)leaveTable();else interact();return}
 if(k==='Tab'&&mode==='walk'&&!locked&&stage!=='bye'){if(!modal)journal();return}
 if(modal)return
 if(k==='KeyC'&&(mode==='poker'||seat||mode==='endseat'||mode==='walk'&&!locked&&!carried))smoke()
 if(k==='KeyF')$('err').textContent=''
 if(k==='KeyR'&&mode==='fight')hit(2)
 if(k==='KeyQ'&&mode==='fight')hit(1)
 if(k==='KeyX'&&seat==='sofa'&&!locked){shut.style.opacity=1;after(1.5,()=>{shut.style.opacity=0;note('Пять минут…')})}
 keys.add(k)
}
onkeyup=e=>{keys.delete(e.code);if(e.code==='KeyE')holdE=false}
onblur=pause
document.onvisibilitychange=()=>{if(document.hidden)pause()}
document.onmousemove=e=>{
 if(paused||modal||!['walk','cook','fight','endseat'].includes(mode)||drag||peekHole())return
 if(document.pointerLockElement!==canvas&&!(e.buttons&1))return
 yaw-=e.movementX*.00215;pitch=clamp(pitch-e.movementY*.00215,-1.39,1.34)
}
function peekHole(){return !!canvas.style.clipPath}
canvas.onmousedown=e=>{
 if(paused||modal||e.button!==0||mode==='poker')return
 lock()
 if(mode==='fight')hit(0)
 else if(seat==='watch')adviceLine()
}
function update(dt){
 time+=dt;arrivals9();moveGuests9(dt);chatter9()
 for(let j=jobs.length-1;j>=0;j--)if(jobs[j]&&time>=jobs[j][0])jobs.splice(j,1)[0][1]()
 if(time>until)sub.textContent=''
 for(let [ch,a] of sounds){
 if(ch==='stake'&&a.key==='сбрасывание'&&a.currentTime>a.duration/2||ch==='club'&&a.currentTime>1.21||ch==='ведро'&&a.currentTime>1.21||ch==='удар по столу'&&a.currentTime>1.12||ch==='walk'&&a.currentTime>.49||ch==='foley'&&a.currentTime>.35)stop(ch)
 if(ch==='music')a.volume+=(mixVolume9()-a.volume)*Math.min(1,dt*6)
 if(ch==='typing')a.volume=.08*clamp(1-position.distanceTo(host.position)/6,0,1)
 }
 vids.дота.volume=voice>=0?.036:clamp(.19-position.distanceTo(host.position)*.033,0,.155)
 if((mode==='walk'||mode==='fight')&&!seat&&!drag&&!peekHole()&&!modal)walk(dt)
 if(mode==='walk'&&!modal){
 if(blocking9()&&!locked&&voice<0&&time>lastBlock9+12){say(1,20);lastBlock9=time;chat=time+12}
 if(stage==='intro'&&!locked&&!peekHole()&&readyAt&&time>=readyAt&&!carried&&!offer9)offerSmoke9()
 if(stage==='trip'){
 corridorAudio9()
 if(position.z>=hallMid9)single('flanders',()=>{flandersUntil9=time+4.5})
 if(far&&talked&&!locked){finishTrip();return}
 cam.fov=78+sin(time*2)*2;cam.updateProjectionMatrix()
 if(position.z>34&&!far){far=true;sound('стук');finishTrip()}
 }
 if(seat==='watch'&&!secret&&time-watchTime>5&&!locked){secret=1;conversation([[1,58],.68,[1,59]])}
 if(!locked&&!empty&&host.userData.pose==='play'&&stage!=='bye'&&time>chat&&voice<0&&stage!=='home'&&stage!=='return'){
 let n=7+Math.floor(Math.random()*16);if(n===20||n===21)n=12;if(blocking9())n=20
 say(1,n);chat=time+12+Math.random()*18
 if([7,10,11,16,19].includes(n)){sound('удар по столу');slamEnd=time+.43}
 }
 if(empty){
 if(position.distanceTo(V(4.48,1.5,4.68))<1.04)single('echo',()=>say(1,2))
 if(position.distanceTo(V(1.56,1.5,3.6))<.84)single('cards',()=>{sound('перемешивание');sound('фишки');say(2,2)})
 if(position.x<.88&&position.z>3)single('sofa',()=>say(0,28))
 }
 if(stage==='late'&&!locked&&!seat&&time>freezeEnd&&!voiceActive()){
 single('pause',()=>{freezeStart=time;freezeEnd=time+3.45;stopAll();note('Игра приостановлена. Пеп отключился от игры.',3.43);after(3.46,()=>{bg();note('Пеп снова подключился к игре.')})})
 }
 if(stage==='guests')single('chair',()=>{seatSlide=time+1;sound('foley')})
 if(stage==='poker'&&!game.hand&&!locked)single('phone',()=>{phoneEnd=time+6;conversation([[2,9],[3,9]])})
 if(stage==='after'&&!locked&&position.z<2)single('ghost',()=>phantoms.visible=true)
 if(position.z>3.95)phantoms.visible=false
 if(drag){let u=clamp(1-(jobs[0]?.[0]-time)/3.5,0,1);u=Number.isFinite(u)?u:1;position.z=4.55-2*Math.min(1,u*2);position.x=3.55+2.09*Math.max(0,u*2-1);spare.position.set(position.x,0,position.z)}
 hovered=actions()
 if(locked&&!hovered?.label?.endsWith('ванную')&&hovered?.label!=='поднять карту')hovered=null
 hint.classList.toggle('pickup',!!hovered?.label.startsWith('поднять '))
 hint.textContent=hovered?'E — '+hovered.label+(seat==='sofa'?'　X — вздремнуть':''):''
 top9.textContent=stage==='trip'&&time<flandersUntil9?'похоже на дом фландерса...':locked?'':({bell:'Позвони Пепу',bath:'Пеп ждёт в ванной',trip:far?'Поговори с Пепом':talked?'Дойди до конца коридора':'Что с квартирой?',guests:'Открой дверь',poker:'Садись за стол',break:'Пеп зовёт в ванную',resume:'Вернись за стол',after:found.has(4)?'Пеп ждёт за компьютером':'Что-то упало на пол у стола',late:found.size===4?'Можно проводить пацанов у дивана':'Найди фотографии · Tab',toSofa:'Пеп идёт к дивану',sofa:'Сядь рядом с Пепом на диван',home:'Пора домой',return:'За дверью тихо…'}[stage]||'')
 }
 if(mode==='poker'&&!game.done&&game.turn&&time>nextAI)bet(...game.ai())
 if(mode==='fight')battle(dt)
 if(mode==='loss')waterline.position.y=(time-exitTime)*.52
 if(mode==='cook'){
 if(holdE&&eggCount>5)crack()
 mess.children.forEach(o=>o.position.lerp(o.userData.target,.29))
 }
 if(mode==='endseat')hint.textContent=locked?'C — курить':'E — пойти домой　 C — курить'
}
function voiceActive(){return voice>=0}
let seatSlide=0
function render(){
 yard9.visible=!backing9.visible
 sync()
 if(mode==='walk'&&stage==='trip')cam.rotation.z=.034*sin(time*1.6)
 if(seatSlide)playerChair.position.x=2.48+.23*clamp(1-seatSlide+time,0,1)
 if(pan>time)pcChair.rotation.y=sin((pan-time)*4)*.43
 if(!empty&&freezeEnd<=time&&mode!=='fight'&&mode!=='loss')for(let g of actors)if(g.visible&&(mode!=='roulette'||g===host))animateMan(g,time,voice)
 if(!empty&&mode==='walk'&&blocking9())host.userData.h.rotation.y+=sin(time*3)*.27

 let smoking=time<smokeEnd&&!carried
 fist.visible=smoking||mode==='fight'||mode==='cook'&&!locked;cig.visible=smoking
 fist.position.y=smoking?-.19+.14*sin((smokeEnd-time)*.82):-.184;fist.position.z=-.37-(mode==='fight'?Math.max(0,castEnd-time):0)
 steam.forEach((s,i)=>{s.visible=smoking;if(smoking){let f=(time*.49+i/9)%1;s.position.set(.061+.028*sin(6*f+time),fist.position.y+.024+.27*f,-.414-.1*f);s.material.opacity=.154*(1-f)}})
 effects9();animateStakes9();draw9()
}
const mirrorView=new T.PerspectiveCamera(), reflection=new T.WebGLRenderTarget(512,800,{depthBuffer:true,stencilBuffer:false})
const mirrorCoat=new T.MeshBasicMaterial({map:reflection.texture,color:0xd9d6d1})
// Off-axis projection through the mirror frame. Near clipping at the glass
// excludes geometry between the reflected eye and the back of the cabinet.
const mirrorFrustum9=new T.Frustum(),mirrorMatrix9=new T.Matrix4()
function mirrors(){
 const bath=position.x>3.1&&position.x<5.15&&position.z<1.99
 const hall=position.x>5.19&&position.z>.12&&position.z<5.53
 if(!bath&&!hall&&(position.z<2.1||position.x>4.6))return
 const panel=bath?glass:hall?hallMirror9:wardrobe[0],center=panel.getWorldPosition(V())
 const normal=bath?V(0,0,1):V(-1,0,0),dist=position.clone().sub(center).dot(normal)
 if(dist<.055||cam.getWorldDirection(V()).dot(center.clone().sub(position).normalize())<-.08)return
 // Render once per displayed frame, only when the mirror intersects the view.
 mirrorFrustum9.setFromProjectionMatrix(mirrorMatrix9.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 if(!mirrorFrustum9.intersectsObject(panel))return
 mirrorView.position.copy(position).addScaledVector(normal,-2*dist)
 mirrorView.rotation.set(0,bath?pi:pi/2,0)
 const dx=bath?position.x-center.x:position.z-center.z,dy=center.y-position.y
 const w=bath?.338:hall?.29:.506,h=bath?.3275:hall?.7:1.2595
 mirrorView.projectionMatrix.makePerspective(dx-w,dx+w,dy+h,dy-h,dist,45)
 mirrorView.projectionMatrixInverse.copy(mirrorView.projectionMatrix).invert()
 reflection.texture.repeat.x=-1;reflection.texture.offset.x=1
 const prev=stuff.visible,hand=fist.visible,scare=demon.visible
 stuff.visible=prev&&(!seenWardrobe||bath);fist.visible=false
 for(let o of [glass,hallMirror9,wardrobe[0]])o.visible=false
 if(bath&&scare){demon.position.x=4.06+(4.06-position.x)*.72;demon.position.z=.86;demon.position.y=.019*sin(21*time);demon.scale.set(1.38,1,1)}
 renderer.setRenderTarget(reflection);renderer.render(scene,mirrorView);renderer.setRenderTarget(null)
 for(let o of [glass,hallMirror9,wardrobe[0]]){o.visible=true;o.material=o===panel?mirrorCoat:mirrorMat}
 stuff.visible=prev;fist.visible=hand
}
finish9()
if(gfx9)clearScene(T,renderer,scene,"pep")
function frame(ms){
 const dt=Math.max(0,Math.min(.06,(ms-last)/1000));last=ms
 if(!paused&&mode!=='menu'&&mode!=='done'&&!modal){update(dt);render()}
 requestAnimationFrame(frame)
}
move(3.99,3.16,1.56,1.23,-.17);tv.visible=false
screen9.innerHTML='<section><small>5 МИНУТ НАЗАД　 /　09</small><h1>Хата Пепа</h1><p>2023 — 2026</p><p>WASD — идти　 Shift — бег　 E — действие　 Tab — журнал　 Esc — пауза　 F8 — графика</p></section>'
button('Начать вечер　 ↵',start,screen9.firstChild)
render();requestAnimationFrame(frame)
window.addEventListener('pagehide',stopAll)
document.addEventListener?.('pointerlockchange',()=>{if(!document.pointerLockElement&&!modal&&!paused&&['walk','fight','endseat','cook'].includes(mode))pause()})
