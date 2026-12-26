'use strict'
const screen9=$('screen'),desk=$('desk'),hint=$('hint'),sub=$('sub'),top9=$('top'),shut=$('shut'),dot=$('dot')
const keys=new Set(),sounds=new Map(),jobs=[],found=new Set(),once=new Set(),game=new Holdem()
let time=0,last=0,mode='menu',stage='bell',seat='',yaw=pi,pitch=-.07,voice=-1,until=0,paused=false,modal='',savePanel='',freezeEnd=0,slamEnd=0,phoneEnd=0,smokeEnd=0,step=0,chat=13,advice=0,secret=0,far=false,talked=false,locked=false,tvOn=false,faucet=false,windowOpen=false,carried=false,inspect=0,holdE=false,mixIndex=1,pokerTime=0,champ=false,empty=false,eggCount=0,stack=0,exitTime=0,drag=false
let position=V(5.67,1.58,-1.47),standing=position.clone()
function move(x,z,y=1.58,a=yaw,b=-.11){position.set(x,y,z);yaw=a;pitch=b;sync()}
function sync(){cam.position.copy(position);cam.rotation.set(pitch,yaw,0,'YXZ');cam.updateMatrixWorld()}
function after(delay,fn){jobs.push([time+delay,fn])}
function note(t,d=2.3){sub.textContent=t;until=time+d}
function stop(channel){
 let a=sounds.get(channel)
 if(a){a.onended=a.onerror=null;a.pause();sounds.delete(channel)}
 if(channel==='voice'){voice=-1;sub.textContent=''}
}
function stopAll(){for(let k of [...sounds.keys()])stop(k);for(let v of Object.values(vids))v.pause();voice=-1;sub.textContent=''}
function sound(key,vol=.48,ch=key,loop=false,offset=0){
 stop(ch)
 const a=new Audio(assets[key]);a.key=key;sounds.set(ch,a);a.loop=loop;a.volume=vol
 a.onended=a.onerror=()=>{if(sounds.get(ch)===a)stop(ch)}
 let start=offset||({'ведро':.6,'удар по столу':.39}[key]||0)
 if(start)a.currentTime=start
 if(!paused)a.play().catch(()=>{})
 return a
}
function say(i,n){
 let a=sound(names[i].toLowerCase()+String(n).padStart(2,'0'),.96,'voice')
 voice=i;note(names[i]+' — '+lines[i][n],9)
 return a
}
function conversation(list,done=()=>{}){
 locked=true;keys.clear();stop('voice')
 function next(){
 if(!list.length){locked=false;done();return}
 let item=list.shift()
 if(typeof item==='function'){item();next();return}
 if(typeof item==='number'){after(item,next);return}
 let a=say(...item),start=time
 function check(){
 if(sounds.get('voice')!==a||a.ended||a.error||time-start>Math.min(14,(a.duration||7)+1)){
 if(sounds.get('voice')===a)stop('voice')
 after(.34,next)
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
 if(['poker','break','resume','after'].includes(stage)&&game.hand)music()
}
function music(){
 if(!['walk','poker'].includes(mode))return
 let a=sound('покер'+mixIndex,.18,'music',false,pokerTime)
 a.onended=()=>{pokerTime=0;mixIndex=mixIndex%3+1;music()}
}
function change(m){
 if(sounds.has('music'))pokerTime=sounds.get('music').currentTime||0
 stopAll();jobs.length=0;keys.clear();holdE=false;smokeEnd=0;locked=false;mode=m;modal='';freezeEnd=0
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
 paused=false;screen9.replaceChildren(savePanel);desk.hidden=false
 for(let a of [...sounds.values(),...Object.values(vids)])if(a.wasPlaying)a.play().catch(()=>{})
 if(!modal&&mode!=='poker')lock()
}
function reset(){stopAll();location.reload()}
function show(html,id){modal=id;keys.clear();screen9.innerHTML=html;document.exitPointerLock?.()}
function closePanel(){modal='';screen9.innerHTML='';lock()}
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
 if(i===4)conversation([[0,22],[1,49],[0,23],[1,50]])},screen9.firstChild)
}
function smoke(){smokeEnd=time+4;sound('затяжка вейпа',.33,'smoke');after(2.1,()=>sound('выдох вейпа',.26,'smoke'))}
function sit(id,x,z,a,b=-.1){standing.copy(position);seat=id;move(x,z,1.285,a,b)}
function rise(){position.copy(standing);pitch=-.09;seat='';sync()}
function pcHistory(){
 show('<section class="pc"><small>ИСТОРИЯ МАТЧЕЙ　 /　8300 Ч.</small>'+['2016　Набережная','2017　Штаб','2019　Подвал','2023　Хата Пепа','2024　Хата Пепа','2025　Хата Пепа','2026　Хата Пепа'].map((s,i)=>'<p>'+s+'　·　'+(i===6?'Игра завершена':'Победа')+'</p>').join('')+'<p>Повтор недоступен. Срок хранения записи истёк.</p></section>','pc')
 button('Переподключиться',()=>{closePanel();stuff.visible=false;locked=true;const back=[position.clone(),yaw,pitch];move(3.21,4.52,.62,.86);after(2,()=>{stuff.visible=true;locked=false;position.copy(back[0]);yaw=back[1];pitch=back[2];note('Вернуться в предыдущую игру невозможно.')})},screen9.firstChild);button('Выйти',closePanel,screen9.firstChild)
}
function start(){
 lock();change('walk');move(5.65,-1.43,1.6,pi-.18);stopAll()
}
function guestSeats(){actors.forEach((g,i)=>place(g,...seats[i+1]))}
function resetBucket(){stuff.add(tub);tub.position.set(4.3,.96,1.62);carried=false}
function invite(second){
 if(seat)rise();resetBucket();stage=second?'break':'bath'
 conversation(second?[[1,40]]:[[1,4],[0,3],[1,5]],()=>{
 bathDoor.rotation.y=1.53;stop('typing');vids.дота.pause()
 place(host,4.69,.99,1.88,'up')
 })
}
function hitBucket(){
 let first=stage==='bath'
 change('cut');sound('водный',.56);move(4.79,1.565,1.51,1.76,-.55)
 after(3.4,()=>{stop('водный');shut.style.opacity=1})
 after(4,()=>{
 move(5.66,1.53,1.59,pi)
 if(first){
 stage='trip';place(host,4.43,4.53,0,'play');host.scale.set(1.63,1.22,1.37);monster.visible=true
 bedDoor.parent.visible=false;weird.visible=true
 change('walk');sound('психодел',.39,'trip',true)
 }else{stage='resume';guestSeats();change('walk');say(1,41)}
 })
}
function finishTrip(){
 if(!(far&&talked)||locked)return
 change('cut');shut.style.opacity=1
 after(.57,()=>{
 weird.visible=false;bedDoor.parent.visible=true;host.scale.setScalar(1);monster.visible=false;cam.fov=69;cam.updateProjectionMatrix()
 move(3.37,3.8,1.58,-2.16);stage='guests';change('walk')
 conversation([[0,5]],()=>{sound('звонок');note('Кто-то пришёл.')})
 })
}
function arrive(){
 entry.rotation.y=-1.52;stage='party'
 const q=[]
 for(let i of [2,3,4,5,6])q.push(()=>place(actors[i-1],5.69,.62,0,'up'),[i,1],()=>place(actors[i-1],...seats[i]))
 q.push(()=>{entry.rotation.y=0;guestSeats()},[1,29],[1,30],[2,2],[1,31])
 conversation(q,()=>{stage='poker';stop('typing');vids.дота.pause()})
}
function adviceLine(){
 if(locked||advice>=5)return
 const i=advice++
 conversation(i?[[0,8+i],[1,24+i]]:[[0,7],[1,23],[0,8],[1,24]],()=>{
 if(i===4){locked=true;drag=true;after(3.5,()=>{drag=locked=false;seat='';move(5.64,2.52,1.58,pi/2);spare.position.set(3.55,0,4.55)})}
 })
}
let peek=false,nextAI=0,tableMsg='',readyAt=0
const pretty=cs=>cs.map(c=>'<span style="color:'+([1,2].includes(suit(c))?'#a21c17':'#251c18')+'">'+symbol(c)+'</span>').join(' ')
function playHand(){
 if(game.hand===4&&!champ){roulette();return}
 if(mode!=='poker'){if(seat)rise();resetBucket();change('poker');guestSeats();move(2.51,3.66,1.32,pi/2,-.54)}
 if(stage==='resume')stage='poker'
 game.start();peek=false;tableMsg='Раздача '+game.hand;nextAI=time+1.5
 if(!sounds.has('music'))music()
 sound('перемешивание',.42);after(.89,()=>sound('раздача'))
 if(game.loan)note('Пеп одолжил тебе ещё 1000 фишек.')
 renderTable()
}
function renderTable(){
 props.clear()
 game.board.forEach((c,i)=>card(props,0,.802,((game.board.length-1)/2-i)*.152,pi/2,c))
 for(let i of game.active()){
 let [x,z,a]=seats[i],dx=x-1.558,dz=z-3.61,s=Math.min(.407/Math.abs(dx),.91/Math.abs(dz))
 for(let j=0;j<2;j++)card(props,dx*s+.04*cos(a)*(j-.5),.804+j*.002,dz*s-.04*sin(a)*(j-.5),a+pi,game.done||i===0&&peek?game.seats[i].hole[j]:-1)
 }
 let d=game.done
 desk.innerHTML='<div style="font-size:14px">'+names.slice(0,7).map((n,i)=>'<span style="color:'+(game.seats[i].out?'#968778':!d&&game.turn===i?'#ffcd61':'white')+'">'+n+' '+game.stacks[i]+(game.seats[i].bet?' ('+game.seats[i].bet+')':'')+'</span>').join('　')+'</div><p>Банк '+game.pot+'　·　'+game.bb/2+' / '+game.bb+'　·　'+tableMsg+'</p>'
 if(game.board.length)desk.innerHTML+='<span class="cards">'+pretty(game.board)+'</span>　'
 if(peek||d)desk.innerHTML+='<span class="cards">'+pretty(game.seats[0].hole)+'</span> '
 if(d){
 if(game.active().length>1)desk.innerHTML+='<p>'+game.active().filter(i=>i).map(i=>names[i]+' '+game.seats[i].hole.map(symbol).join(' ')).join('　')+'</p>'
 button(game.hand===3?'Встать · перерыв':game.hand===4?'Пятая раздача':'Следующая раздача',()=>{
 if(game.hand===3){leaveTable();invite(true)}else playHand()},desk)
 if(champ)button('Встать',leaveTable,desk)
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
}
function bet(kind,n){
 let i=game.turn,o=game.options(),num=kind==='fold'?2:kind==='raise'?n===o.max?4:3:o.call?1:0
 let old=game.board.length
 game.act(kind,n);nextAI=time+1.16
 sound(['чек','фишка','сбрасывание','фишки','фишки'][num],.46,'stake')
 if(!i||Math.random()<.32&&voice<0)say(i,[14,32,3,3,3,3,3][i]+num)
 tableMsg=names[i]+' · '+['чек','колл','пас','рейз','ва-банк'][num]
 if(game.board.length>old)sound('переворот')
 if(game.done){sound('банк',.32);tableMsg=game.wins.map((n,j)=>n?names[j]+' +'+n:'').filter(Boolean).join(' / ')}
 renderTable()
}
function leaveTable(){if(champ)place(host,4.43,4.55,0,'play');move(3.18,3.58,1.58,pi/2,-.22);change('walk');lock()}
function roulette(){
 change('roulette');lock();move(2.5,3.62,1.27,1.55,-.15)
 place(host,.653,3.21,pi/2);place(actors[2],...seats[1]);place(actors[3],...seats[4])
 for(let l of lights)l.intensity=l===tableLamp?1.84:0
 sky.intensity=.055;scene.fog=new T.FogExp2(0x030202,.39)
 sound('дыхание',.29,'breath',true);sound('удар по металлу',.3)
 table.add(gun);gun.visible=true;gun.position.set(0,.82,0);gun.rotation.z=pi/2
 let sequence=[[1,42],[0,19],[1,43],[0,20]]
 for(let j=0;j<6;j++){
 if(j%2===0)sequence.push(()=>{sound('механизм');gun.position.set(-.756,1.04,-.136);gun.rotation.z=1.4},1.2)
 else sequence.push([1,44],()=>{gun.position.set(.617,1.17,.142);gun.rotation.z=-1.24;shut.style.opacity=j===5?.87:.3},1.1)
 if(j<5)sequence.push(()=>{shut.style.opacity=0;sound('щелчок');gun.position.set(0,.82,0)},.8)
 if(j===1)sequence.push([1,45])
 if(j===3)sequence.push([1,46])
 }
 conversation(sequence,()=>{
 sound('выстрел',.58);shut.style.opacity=1
 after(.53,()=>{
 fist.add(gun);gun.position.set(0,0,0);gun.rotation.z=0;gun.visible=false
 sky.intensity=.83;scene.fog=null;for(let l of lights)l.intensity=l.userData.power
 champ=true;stage='after';guestSeats();joker.visible=snaps[2].visible=true
 move(3.01,3.63,1.73,pi/2,-.47);change('walk')
 sound('падение стула');sound('рассыпались');sound('испуг')
 conversation([[1,47],[2,10],[6,9],[0,21],[1,48]],()=>{place(host,4.43,4.55,0,'play');bg()})
 })
 })
}
