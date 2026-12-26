'use strict'
const screen9=$('screen'),desk=$('desk'),hint=$('hint'),sub=$('sub'),top9=$('top'),shut=$('shut'),dot=$('dot')
const keys=new Set(),sounds=new Map(),jobs=[],found=new Set(),once=new Set(),game=new Holdem()
let time=0,last=0,mode='menu',stage='bell',seat='',yaw=pi,pitch=-.07,voice=-1,until=0,paused=false,modal='',savePanel='',freezeEnd=0,slamEnd=0,phoneEnd=0,smokeEnd=0,step=0,chat=13,advice=0,secret=0,far=false,talked=false,locked=false,tvOn=false,faucet=false,windowOpen=false,carried=false,inspect=0,holdE=false,mixIndex=1,pokerTime=0,champ=false,empty=false,eggCount=0,stack=0,exitTime=0,drag=false
const eyeHeight9=1.73
let position=V(5.67,eyeHeight9,-1.47),standing=position.clone()
function move(x,z,y=eyeHeight9,a=yaw,b=-.11){position.set(x,y,z);yaw=a;pitch=b;sync()}
function sync(){cam.position.copy(position);cam.rotation.set(pitch,yaw,0,'YXZ');cam.updateMatrixWorld()}
function after(delay,fn){jobs.push([time+delay,fn])}
function note(t,d=2.3){sub.textContent=t;until=time+d}
function stop(channel){
 let a=sounds.get(channel)
 if(a){a.onended=a.onerror=null;a.pause();sounds.delete(channel)}
 if(channel==='voice'){voice=-1;sub.textContent=''}
}
function stopAll(keep=false,keepMusic=false){for(let k of [...sounds.keys()])if(!(keep&&k==='final'||keepMusic&&k==='music'))stop(k);for(let v of Object.values(vids))v.pause();voice=-1;sub.textContent=''}
function sound(key,vol=.48,ch=key,loop=false,offset=0){
 stop(ch)
 const a=new Audio(assets[key]);a.key=key;sounds.set(ch,a);a.loop=loop;a.volume=vol
 a.onended=a.onerror=()=>{if(sounds.get(ch)===a)stop(ch)}
 let start=offset||({'ведро':.6,'удар по столу':.39}[key]||0)
 if(start)a.currentTime=start
 if(!paused)a.play().catch(()=>{})
 return a
}
// Reuse a single low-pass node for the TV. Voice elements are short lived.
let corridorContext9,flandersUntil9=0
const distanceNodes9=new WeakMap()
function enableCorridorAudio9(){
 if(!window.AudioContext)return
 try{
  corridorContext9??=new window.AudioContext()
  if(corridorContext9.state==='suspended')corridorContext9.resume().catch(()=>{})
 }catch{}
}
function distant9(a,volume,depth){
 a.volume=volume*(1-depth)**2
 if(!corridorContext9||corridorContext9.state!=='running')return
 // file:// media without a blob or data URL is silent through Web Audio.
 if(location.protocol==='file:'&&!/^(data:|blob:)/.test(a.src))return
 let filter=distanceNodes9.get(a)
 if(!filter){
  filter=corridorContext9.createBiquadFilter()
  filter.type='lowpass';filter.Q.value=-3
  corridorContext9.createMediaElementSource(a).connect(filter).connect(corridorContext9.destination)
  distanceNodes9.set(a,filter)
 }
 filter.frequency.setTargetAtTime(20000*Math.pow(.022,Math.sqrt(depth)),corridorContext9.currentTime,.065)
}
function corridorAudio9(){
 const depth=clamp((position.z-5.54)/25,0,1)
 if(tvOn)distant9(vids.телевизор,.17,depth)
 if(voice===1&&sounds.has('voice'))distant9(sounds.get('voice'),.96,depth)
 const typing=sounds.get('typing')
 if(typing)typing.volume*=1-depth
 const slam=sounds.get('удар по столу')
 if(slam)distant9(slam,.48,depth)
}
function say(i,n){
 let a=sound(names[i].toLowerCase()+String(n).padStart(2,'0'),.96,'voice')
 voice=i;if(i===1&&stage==='trip')corridorAudio9();note(names[i]+' — '+lines[i][n],9)
 return a
}
function conversation(list,done=()=>{}){
 locked=true;stop('voice')
 function next(){
 if(!list.length){locked=false;done();return}
 let item=list.shift()
 if(typeof item==='function'){item();next();return}
 if(typeof item==='number'){after(item,next);return}
 let a=say(...item),start=time
 function check(){
 if(sounds.get('voice')!==a||a.ended||a.error||time-start>Math.min(14,(a.duration||7)+1)){
 if(sounds.get('voice')===a)stop('voice')
 after(mode==='roulette'?1.43:.34,next)
 }else after(.08,check)
 }
 after(.6,check)
 }
 next()
}
function bg(){
 if(mode==='done'||stage==='home'||stage==='return')return
 if(empty){sound('пустая квартира',.24,'amb',true);return}
 if(mode!=='walk'&&mode!=='poker')return
 if(host.userData.pose==='play'){vids.дота.play().catch(()=>{});sound('клавиатура',.085,'typing',true)}
 if(tvOn)vids.телевизор.play().catch(()=>{})
 if(windowOpen)sound('летний двор',.17,'street',true)
 if(faucet)sound('вода',.28,'tap',true)
 sound('холодильник',.05,'amb',true)
 if(pokerScene9(mode))music()
}
function pokerScene9(m){
 return dealAt9>0&&['walk','poker'].includes(m)&&['poker','break','back','resume','after'].includes(stage)
}
function mixVolume9(){
 const base=[0,.93,.72,.84][mixIndex]
 return base*(voice>=0?.61:1)*(mode==='walk'&&(position.x>5||position.z<2)?.6:1)
}
function retryMusic9(){
 const a=sounds.get('music')
 if(!paused&&a?.paused&&!a.ended&&!a.error)a.play().catch(()=>{})
}
function music(attempt=0){
 if(!['walk','poker'].includes(mode))return
 const previous=sounds.get('music')
 if(previous&&!previous.ended&&!previous.error){retryMusic9();return}
 const a=sound('покер'+mixIndex,mixVolume9(),'music',false,pokerTime)
 function advance(next){
  if(sounds.get('music')!==a)return
  stop('music');pokerTime=0;mixIndex=mixIndex%3+1
  if(next<3)music(next)
 }
 a.onended=()=>advance(0)
 a.onerror=()=>advance(attempt+1)
}
window.addEventListener('keydown',retryMusic9)
window.addEventListener('pointerdown',retryMusic9)
function change(m){
 if(gfx9&&$('arenaHud'))$('arenaHud').hidden=true
 if(sounds.has('music'))pokerTime=sounds.get('music').currentTime||0
 stopAll(m!=='done'&&['listen','home','return','empty'].includes(stage),pokerScene9(m));jobs.length=0;keys.clear();holdE=false;smokeEnd=0;locked=false;mode=m;modal='';freezeEnd=0
 screen9.innerHTML=desk.innerHTML=hint.textContent=top9.textContent='';shut.style.opacity=0
 document.body.classList.toggle('table',m==='poker');dot.textContent=m==='walk'||m==='fight'?'•':''
 if(m==='poker'||m==='done')document.exitPointerLock?.()
 bg()
}
function lock(){try{canvas.requestPointerLock?.()?.catch(()=>{})}catch{}}
function button(t,fn,el=screen9){let b=document.createElement('button');b.textContent=t;b.onclick=fn;el.append(b);return b}
function pause(){
 if(paused||mode==='done'||mode==='menu')return
 paused=true;keys.clear();holdE=false;document.exitPointerLock?.()
 for(let a of [...sounds.values(),...Object.values(vids)]){a.wasPlaying=!a.paused;a.pause()}
 savePanel=document.createDocumentFragment();while(screen9.firstChild)savePanel.append(screen9.firstChild)
 screen9.innerHTML='<div><small>09　/　ХАТА ПЕПА</small><h1>Пауза</h1></div>';desk.hidden=true
 button('Продолжить',resume,screen9.firstChild);button('Выйти в меню',reset,screen9.firstChild)
}
function resume(){
 enableCorridorAudio9()
 paused=false;screen9.replaceChildren(savePanel);desk.hidden=false
 for(let a of [...sounds.values(),...Object.values(vids)])if(a.wasPlaying)a.play().catch(()=>{})
 if(!modal&&mode!=='poker')lock()
}
function reset(){stopAll();location.reload()}
function show(html,id){modal=id;keys.clear();screen9.innerHTML=html;document.exitPointerLock?.()}
function closePanel(){modal='';screen9.innerHTML='';if(mode!=='poker')lock()}
function journal(){
 show('<section class="book"><small style="color:#643820">09　/　2023 — 2026</small><h2>Хата Пепа</h2><div class="row"></div><p>Фотографии　'+[1,2,3].filter(i=>found.has(i)).length+' / 3</p><p>'+(found.has(4)?captions[4]:'Предмет ещё не найден')+'</p></section>','book')
 let page=screen9.firstChild
 for(let i=1;i<=3;i++){let d=document.createElement('div');d.className='photo';d.style.transform='rotate('+(i*3-6)+'deg)';d.innerHTML=found.has(i)?'<img src="'+assets['photo'+i]+'">'+captions[i]:'?';if(found.has(i))d.onclick=()=>collect(i,true);page.querySelector('.row').append(d)}
 button('Подвал · 01',()=>{show('<div class="book"><h2>Подвал</h2><p>'+ (found.has(4)?'Осталось девять карт.':'Десять карт. Десятая — джокер.')+'</p></div>','book');button('Хата Пепа',journal,screen9.firstChild)},page)
 button('Закрыть · Tab',closePanel,page)
}
function collect(i,replay=false){
 show('<div class="photo">'+(i===4?'<h2>♛　JOKER</h2><p>МИША</p>':'<img src="'+assets['photo'+i]+'">')+captions[i]+'<p></p></div>','photo')
 button(replay?'Назад':'E　В журнал',()=>{if(replay)return journal();found.add(i);closePanel();(i===4?joker:snaps[i-1]).visible=false
 if(i===4){const react=()=>locked?after(.3,react):conversation([[0,22],[1,49],[0,23],[1,50]]);react()}},screen9.firstChild)
}
function smoke(){smokeEnd=time+4;sound('затяжка вейпа',.33,'smoke');after(2.1,()=>sound('выдох вейпа',.26,'smoke'))}
function sit(id,x,z,a,b=-.1){standing.copy(position);seat=id;move(x,z,1.285,a,b)}
function rise(){position.copy(standing);pitch=-.09;seat='';sync()}
function pcHistory(){
 show('<section class="pc"><small>ИСТОРИЯ МАТЧЕЙ　 /　8300 Ч.</small>'+['2016　Набережная','2017　Штаб','2019　Подвал','2023　Хата Пепа','2024　Хата Пепа','2025　Хата Пепа','2026　Хата Пепа'].map((s,i)=>'<p>'+s+'　·　'+(i===6?'Игра завершена':'Победа')+'</p>').join('')+'<p>Повтор недоступен. Срок хранения записи истёк.</p></section>','pc')
 button('Переподключиться',()=>{closePanel();stuff.visible=false;locked=true;const back=[position.clone(),yaw,pitch];move(3.21,4.52,.62,.86);after(2,()=>{stuff.visible=true;locked=false;position.copy(back[0]);yaw=back[1];pitch=back[2];note('Вернуться в предыдущую игру невозможно.')})},screen9.firstChild);button('Выйти',closePanel,screen9.firstChild)
}
function start(){
 enableCorridorAudio9()
 lock();change('walk');move(4.62,-1.38,eyeHeight9,-2.16);stopAll()
}
function guestSeats(){actors.forEach((g,i)=>place(g,...seats[i+1]))}
function resetBucket(){stuff.add(tub);tub.position.set(4.3,.96,1.62);carried=false}
function invite(second){
 away9=false
 if(seat)rise();resetBucket();stage='toBath'
 conversation(second?[[1,40]]:[[0,3],[1,5]],()=>{
 bathDoor.rotation.y=-1.52;stop('typing');vids.дота.pause()
 if(second)walkers9.delete(host)
 const path=second?[[3.25,2.51],...deskPath9.slice(3)]:deskPath9
 walkTo9(host,path,'up',1.88,()=>{stage=second?'break':'bath';if(second)say(1,40)})
 })
}
function hitBucket(){
 let first=stage==='bath'
 change('cut');sound('водный',.56);move(4.79,1.565,1.51,1.76,-.55)
 after(3.4,()=>{stop('водный');shut.style.opacity=1})
 after(4,()=>{
 move(5.66,1.53,eyeHeight9,pi)
 if(first){
 stage='trip';host.visible=false
 bedDoor.parent.visible=false;weird.visible=true
 change('walk');sound('психодел',.39,'trip',true)
 }else{stage='back';change('walk');walkTo9(host,[[4.94,1.5],[5.74,1.51],...bend9,...route9(1)],'sit',seats[1][2],()=>{stage='resume';say(1,41)})}
 })
}
function finishTrip(){
 if(!(far&&talked)||locked)return
 distant9(vids.телевизор,.17,0)
 change('cut');shut.style.opacity=1
 after(.57,()=>{
 weird.visible=false;bedDoor.parent.visible=true;place(host,4.43,4.55,0,'play');cam.fov=69;cam.updateProjectionMatrix()
 move(3.37,3.8,eyeHeight9,-2.16);stage='guests';change('walk')
 conversation([[0,5]],()=>{sound('звонок');note('Кто-то пришёл.')})
 })
}
function arrive(){arrive9()}
function adviceLine(){
 if(locked||advice>=5)return
 const i=advice++
 conversation(i?[[0,8+i],[1,24+i]]:[[0,7],[1,23],[0,8],[1,24]],()=>{
 if(i===4){locked=true;drag=true;after(3.5,()=>{drag=locked=false;seat='';move(5.64,2.52,eyeHeight9,pi/2);spare.position.set(3.55,0,4.55)})}
 })
}
let peek=false,nextAI=0,tableMsg='',readyAt=0
const pretty=cs=>cs.map(c=>'<span style="color:'+([1,2].includes(suit(c))?'#a21c17':'#251c18')+'">'+symbol(c)+'</span>').join(' ')
let away9=false
function playHand(){
 if(away9){
 away9=false;change('poker');move(2.64,3.66,1.39,pi/2,-.48)
 nextAI=time+2.35;renderTable();return
 }
 if(game.hand===4&&!champ){if(present9.size<7){note('Подожди, пока все сядут за стол.');return}roulette();return}
 if(mode!=='poker'){if(seat)rise();resetBucket();change('poker');move(2.64,3.66,1.39,pi/2,-.48)}
 if(stage==='resume')stage='poker'
 game.start([...present9]);peek=false;tableMsg='Раздача '+game.hand;nextAI=time+2.35
 if(!sounds.has('music'))music()
 sound('перемешивание',.42);after(.89,()=>sound('раздача'))
 if(game.loan)note('Пеп одолжил тебе ещё 1000 фишек.')
 renderTable()
}
function joined9(i){
 present9.add(i)
 if(mode==='poker')renderTable()
 else if(mode==='walk'&&['party','poker','resume'].includes(stage)){waitingCards9(i);drawStacks9()}
}
function waitingCards9(i){
 const [x,z,a]=cardSeats9[i]
 for(let j of [-1,1])card(props,x+.036*cos(a)*j,.805+.001*j,z-.036*sin(a)*j,a+pi)
}
function tableAtRest9(){
 props.clear();drawStacks9()
 for(const i of present9)if(i&&actors[i-1].userData.pose==='sit')waitingCards9(i)
 for(let j=0;j<game.board.length;j++)card(props,0,.802,((game.board.length-1)/2-j)*.152,pi/2,game.board[j])
}
function renderTable(){
 props.clear()
 drawStacks9()
 game.board.forEach((c,i)=>card(props,0,.802,((game.board.length-1)/2-i)*.152,pi/2,c))
 for(let i of game.active()){
 let [dx,dz,a]=cardSeats9[i],s=1
 for(let j=0;j<2;j++)card(props,dx*s+.072*cos(a)*(j-.5),.804+j*.002,dz*s-.072*sin(a)*(j-.5),a+pi,game.done||i===0&&peek?game.seats[i].hole[j]:-1)
 }
 for(const i of present9)if(!game.players.includes(i))waitingCards9(i)
 let d=game.done
 desk.innerHTML=names.slice(0,7).map((n,i)=>!present9.has(i)?'':!game.players.includes(i)?'<div class="badge p'+i+'">'+n+'<b>'+game.stacks[i]+'</b><small style="font-size:10px;letter-spacing:0">со след.</small></div>':'<div class="badge p'+i+(game.seats[i].out?' folded':!d&&game.turn===i?' active':'')+'">'+n+'<b>'+game.stacks[i]+'</b>'+(game.seats[i].bet?'<em>● '+game.seats[i].bet+'</em>':'')+'</div>').join('')+'<p>Банк　'+game.pot+'　 ·　 '+game.bb/2+' / '+game.bb+'　 ·　 '+tableMsg+'</p>'
 if(game.board.length)desk.innerHTML+='<span class="cards">'+pretty(game.board)+'</span>　'
 if(peek||d)desk.innerHTML+='<span class="cards">'+pretty(game.seats[0].hole)+'</span> '
 button('Встать',leaveTable,desk)
 if(d){
 if(game.active().length>1)desk.innerHTML+='<p>'+game.active().filter(i=>i).map(i=>names[i]+' '+game.seats[i].hole.map(symbol).join(' ')).join('　')+'</p>'
 if(game.hand===4&&present9.size<7){desk.innerHTML+='<p>Ждём остальных · за столом '+present9.size+' из 7</p>';return}
 button(game.hand===3?'Встать · перерыв':game.hand===4?'Пятая раздача':'Следующая раздача',()=>{
 if(game.hand===3){leaveTable();away9=false;invite(true)}else playHand()},desk)

 }else{
 button(peek?'Скрыть':'Мои карты',()=>{peek=!peek;renderTable()},desk)
 if(!game.turn){
 let o=game.options()
 button('Фолд',()=>bet('fold'),desk)
 button(o.call?'Колл '+Math.min(o.call,game.stacks[0]):'Чек',()=>bet('call'),desk)
 if(o.raise){
 let range=document.createElement('input');range.type='range';range.min=Math.min(o.min,o.max);range.max=o.max;range.value=range.min;desk.append(range)
 let b=button('До '+range.value,()=>bet('raise',+range.value),desk)
 range.oninput=()=>b.textContent='До '+range.value;button('Олл-ин',()=>bet('raise',o.max),desk)
 }
 }
 }
 button('Курить',smoke,desk)
 button('Комбинации',()=>{
 show('<section class="hands"><small>ОТ СИЛЬНЕЙШЕЙ К СЛАБЕЙШЕЙ</small>'+['Роял-флеш|A♥ K♥ Q♥ J♥ 10♥','Стрит-флеш|9♣ 8♣ 7♣ 6♣ 5♣','Каре|7♠ 7♥ 7♦ 7♣ K♦','Фулл-хаус|Q♠ Q♥ Q♦ 5♥ 5♣','Флеш|A♦ J♦ 8♦ 6♦ 2♦','Стрит|9♣ 8♦ 7♠ 6♥ 5♣','Тройка|8♣ 8♦ 8♠ J♥ 2♣','Две пары|K♦ K♥ 4♣ 4♠ 7♥','Пара|9♠ 9♦ Q♥ 5♣ 2♥','Старшая карта|A♥ 10♠ 8♦ 4♠ 2♣'].map(t=>'<p>'+t.replace('|','<b>')+'</b></p>').join('')+'</section>','hands')
 button('К столу',closePanel,screen9.firstChild)
 },desk)
}
function bet(kind,n){
 let i=game.turn,o=game.options(),num=kind==='fold'?2:kind==='raise'?n===o.max?4:3:o.call?1:0
 let old=game.board.length,paid=game.stacks[i]
 game.act(kind,n);stake9(i,paid-game.stacks[i]+(game.done?game.wins[i]:0));nextAI=time+2.1+Math.random()*1.28
 sound(['чек','фишка','сбрасывание','фишки','фишки'][num],.46,'stake')
 if(!i||Math.random()<.32&&voice<0)say(i,[14,32,3,3,3,3,3][i]+num)
 tableMsg=names[i]+' · '+['чек','колл','пас','рейз','ва-банк'][num]
 if(game.board.length>old)sound('переворот')
 if(game.done){cheer9();sound('банк',.32);tableMsg=game.wins.map((n,j)=>n?names[j]+' +'+n:'').filter(Boolean).join(' / ')}
 renderTable()
}
function leaveTable(){tableAtRest9();away9=!game.done||game.hand===3||game.hand===4&&!champ;move(3.18,3.58,eyeHeight9,pi/2,-.22);change('walk');lock()}
function roulette(){
 change('roulette');lock();move(2.87,3.86,1.36,.55,-.2)
 place(host,...seats[1])
 for(let l of lights)l.intensity=l===tableLamp?2.44:0
 sky.intensity=.24;scene.fog=new T.FogExp2(0x030202,.29)
 sound('дыхание',.29,'breath',true);sound('удар по металлу',.3)
 table.add(gun);gun.visible=true;gun.position.set(0,.82,0);gun.rotation.set(0,0,pi/2);grip9.visible=false
 let sequence=[[1,42],[0,19],[1,43],[0,20]]
 for(let j=0;j<6;j++){
 if(j%2===0)sequence.push(()=>{sound('механизм');pass9(-1)},3.1)
 else sequence.push([1,44],()=>{sound('механизм');pass9(1)},1.6,()=>shut.style.opacity=j===5?.78:.19,1.33)
 if(j<5)sequence.push(()=>{shut.style.opacity=0;sound('щелчок')},.96,()=>pass9(0),2.3)
 if(j===1)sequence.push([1,45])
 if(j===3)sequence.push([1,46])
 }
 conversation(sequence,()=>{
 sound('выстрел',.58);shut.style.opacity=1
 after(.53,()=>{
 travel9=null;fist.add(gun);gun.position.set(0,0,0);gun.rotation.set(0,0,0);gun.visible=false;host.userData.limbs[1].hand.visible=true
 sky.intensity=.83;scene.fog=null;for(let l of lights)l.intensity=l.userData.power
 champ=true;stage='after';place(host,...seats[1]);tableAtRest9();joker.visible=snaps[2].visible=true
 move(3.01,3.63,1.73,pi/2,-.47);change('walk')
 sound('падение стула');sound('рассыпались');sound('испуг')
 conversation([[1,47],[2,10],[6,9],[0,21],[1,48]],()=>{walkTo9(host,[[3.05,2.77],[3.37,3.55],[4.02,4.11],[4.43,4.55]],'play',0,()=>{tableAtRest9();bg()})})
 })
 })
}
