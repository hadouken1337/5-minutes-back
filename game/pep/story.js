'use strict'
const screen9=$('screen'),desk=$('desk'),hint=$('hint'),sub=$('sub'),top9=$('top'),shut=$('shut'),dot=$('dot')
const keys=new Set(),sounds=new Map(),jobs=[],found=new Set(),once=new Set(),game=new Holdem()
let time=0,last=0,mode='menu',stage='bell',seat='',yaw=pi,pitch=-.07,voice=-1,until=0,paused=false,modal='',savePanel='',freezeEnd=0,slamEnd=0,phoneEnd=0,smokeEnd=0,step=0,chat=13,advice=0,secret=0,far=false,talked=false,locked=false,tvOn=false,faucet=false,windowOpen=false,carried=false,inspect=0,holdE=false,mixIndex=1,pokerTime=0,champ=false,empty=false,eggCount=0,stack=0,exitTime=0,drag=false
const eyeHeight9=1.73
let position=V(5.67,eyeHeight9,-1.47),standing=position.clone()
function move(x,z,y=eyeHeight9,a=yaw,b=-.11){position.set(x,y,z);yaw=a;pitch=b;sync()}
function sync(){cam.position.copy(position);cam.rotation.set(pitch,yaw,0,'YXZ');cam.updateMatrixWorld()}
function after(delay,fn){jobs.push([time+delay,fn])}
function note(t,d=2.3){sub.classList.toggle('journal-note',t.startsWith('Добавлено в журнал'));sub.textContent=t;until=time+d}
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
// Same paper, binding and playing cards as the tutorial album.
function journalCard9(){
 return `<rect x="6" y="9" width="167" height="237" rx="10" fill="#442814" opacity=".4"/>
 <rect width="167" height="237" rx="10" fill="#c7b89b" stroke="#4b392f" stroke-width="2"/>
 <rect x="8" y="8" width="151" height="221" rx="5" fill="none" stroke="#954536"/>
 <text x="84" y="38" font-weight="bold" font-size="20" letter-spacing="3" text-anchor="middle">JOKER</text>
 <g stroke="#372922" stroke-width="3"><path d="M48 128L23 71L68 95L85 57L102 95L145 71L120 128Z" fill="#a0362b"/>
 <path d="M48 128Q83 207 120 128Q84 113 48 128Z" fill="#dfbe84"/>
 <path d="M64 133l11 6M105 133l-11 6M72 149Q84 159 97 149" fill="none"/>
 <circle cx="23" cy="71" r="6"/><circle cx="85" cy="57" r="6"/><circle cx="145" cy="71" r="6"/></g>
 <text x="84" y="210" font-size="19" text-anchor="middle" fill="#943426">МИША</text>`
}
function journalPrint9(i){
 const lines=captions[i].match(/.{1,24}(?:\s|$)/g)
 return `<rect x="3" y="5" width="211" height="196" fill="#27180e" opacity=".38"/>
 <rect width="211" height="196" fill="#eee7d6"/>
 <image href="${assets['photo'+i]}" x="8" y="8" width="195" height="137" preserveAspectRatio="xMidYMid meet"/>
 <g class="handwriting" text-anchor="middle" font-size="12" fill="#282523">
 ${lines.map((line,j)=>`<text x="105" y="${159+14*j}">${line}</text>`).join('')}</g>`
}
const photoCount9=()=>[1,2,3].filter(i=>found.has(i)).length
let basementPage9=false,review9=0
function journal(basement=false){
 basementPage9=basement
 review9=0
 const has=found.has(4)
 let pictures=''
 if(basement){
 pictures=`<g transform="translate(280 282) scale(1.3)">
 <g transform="rotate(-16) translate(-140 -117)">
 <rect x="6" y="13" width="169" height="237" rx="10" fill="#493224" opacity=".4"/>
 <rect width="169" height="237" rx="10" fill="#bcaf91" stroke="#68473a" stroke-width="2"/>
 <rect x="9" y="9" width="151" height="219" rx="6" fill="url(#back)"/>
 <circle cx="84" cy="118" r="45" fill="#8d352b" stroke="#f1dfb7" stroke-width="4"/><text x="84" y="138" font-size="61" fill="#f3deb1" text-anchor="middle">♠</text></g>
 <g transform="rotate(12) translate(-24 -130)">${has?'':journalCard9()}</g></g>
 <g class="handwriting" text-anchor="middle"><text x="810" y="266" font-size="36">Покерная колода</text>
 <text x="810" y="320" font-size="24">${has?'Осталось девять карт.':'Десять карт. Десятая — джокер.'}</text></g>`
 }else{
 for(let i=1;i<=3;i++){
 const x=[68,297,182][i-1],y=[129,110,336][i-1],angle=[-4,4,-2][i-1]
 pictures+=`<g transform="translate(${x} ${y}) rotate(${angle} 105 98)">
 ${found.has(i)?`<g data-entry="${i}">${journalPrint9(i)}</g>`:
 '<rect width="211" height="196" fill="none" stroke="#735640" stroke-dasharray="6 4"/><text x="105" y="105" text-anchor="middle" font-size="26" fill="#806542">?</text>'}</g>`
 }
 pictures+=`<g transform="translate(810,274)">
 ${has?`<g data-entry="4" transform="rotate(8) translate(-84 -118)">${journalCard9()}</g>`:
 '<circle r="100" fill="none" stroke="#634932" stroke-width="2" stroke-dasharray="5 6"/><text text-anchor="middle" y="26" font-size="92" font-style="italic" opacity=".47">?</text>'}</g>
 <g class="handwriting" text-anchor="middle">
 <text x="810" y="451" font-size="35" fill="#511e17">${has?'Джокер':'Предмет не найден'}</text>
 <path d="M684 464Q810 469 936 459" stroke="#762f26" stroke-width="2" fill="none"/>
 ${has?'<text x="810" y="496" font-size="21">Странно. Я был уверен, что</text><text x="810" y="522" font-size="21">оставил его в подвале.</text>':''}</g>`
 }
 let dots='',seed=1
 const r=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<820;i++)dots+='<circle cx="'+Math.floor(43+r()*1010)+'" cy="'+Math.floor(50+r()*536)+'" r="'+(.35+r()**5*2.7).toFixed(2)+'"/>'
 const html=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1100 666" width="1100" height="666" class="journal" font-family="Georgia, serif" fill="#241a13">
 <defs>
 <linearGradient id="spine"><stop stop-color="#6f4219" stop-opacity=".47"/><stop offset=".045" stop-color="#a69677" stop-opacity=".05"/><stop offset=".39" stop-color="#d0b98e" stop-opacity=".21"/><stop offset=".485" stop-color="#6c3e1d" stop-opacity=".36"/><stop offset=".5" stop-color="#301808" stop-opacity=".88"/><stop offset=".516" stop-color="#6b4026" stop-opacity=".36"/><stop offset=".62" stop-color="#b6a07c" stop-opacity=".2"/><stop offset=".94" stop-color="#fff6cd" stop-opacity=".05"/><stop offset="1" stop-color="#693715" stop-opacity=".5"/></linearGradient>
 <radialGradient id="paper" r=".68"><stop stop-color="#c3af86"/><stop offset=".75" stop-color="#a18a62"/><stop offset="1" stop-color="#604329"/></radialGradient>
 <radialGradient id="stain"><stop stop-color="#29190b" stop-opacity="0"/><stop offset=".62" stop-color="#29190b" stop-opacity=".04"/><stop offset="1" stop-color="#1b1108" stop-opacity=".57"/></radialGradient>
 <filter id="smudge"><feTurbulence baseFrequency=".022 .036" numOctaves="5" seed="12"/><feColorMatrix values="0 0 0 0 .11 0 0 0 0 .073 0 0 0 0 .035 2 0 0 0 -.83"/></filter>
 <filter id="fibers"><feTurbulence type="fractalNoise" baseFrequency=".46" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
 <path id="pages" d="M41 54Q240 13 490 36L550 56Q660 10 1057 46L1061 209L1057 218L1062 230L1059 584Q715 557 550 606Q446 564 42 591L44 395L49 386L42 380Z"/>
 <clipPath id="cut"><use xlink:href="#pages"/></clipPath>
 <pattern id="back" width="16" height="16" patternUnits="userSpaceOnUse"><path fill="#8d352b" d="M0 0H16V16H0Z"/><path stroke="#e8c793" fill="none" d="M0 8L8 0L16 8L8 16Z"/></pattern>
 </defs>
 <path d="M22 43Q330 0 550 48Q830 5 1078 38L1084 606Q759 578 550 626Q321 584 16 615Z" fill="#50281f" stroke="#28150e" stroke-width="9"/>
 <use xlink:href="#pages" fill="#bb915b" stroke="#715231" stroke-width="4" transform="translate(0 13)"/>
 <use xlink:href="#pages" fill="#ddc59b" stroke="#896741" stroke-width="3" transform="translate(0 7)"/>
 <use xlink:href="#pages" fill="url(#paper)"/><use xlink:href="#pages" fill="url(#spine)"/>
 <g clip-path="url(#cut)"><rect width="1100" height="630" filter="url(#fibers)" opacity=".32"/>
 <g fill="#67360e" opacity=".22">${dots}</g>
 <g stroke="#914d23" opacity=".18" fill="none"><circle cx="976" cy="452" r="94" stroke-width="7" stroke-dasharray="262 13 93 9"/><circle cx="971" cy="451" r="89" stroke-width="2"/><circle cx="92" cy="150" r="56" stroke-width="6"/></g></g>
 <path d="M932 31L996 36L989 122L961 101L926 116Z" fill="#812f24"/>
 <path d="M940 32L934 104L961 91L982 108L989 37" stroke="#daa378" stroke-dasharray="4 4" fill="none"/>
 <g font-family="monospace" font-size="16" letter-spacing="3"><text x="90" y="88">${basement?'01 / ПОДВАЛ':'09 / ХАТА ПЕПА'}</text><text x="609" y="88">НАХОДКИ</text></g>
 <path d="M86 100Q296 94 484 104M607 102Q744 97 903 101" stroke="#5d3925" stroke-width="1.5" fill="none"/>
 ${pictures}
 <g pointer-events="none" clip-path="url(#cut)">
 <rect x="30" y="24" width="1040" height="590" fill="url(#stain)" opacity=".51"/>
 <rect width="1100" height="608" opacity=".39" filter="url(#smudge)"/>
 <path d="M37 151L143 42M1066 379L901 578M367 584L547 339M954 32L1065 146" stroke="#ffe8b1" stroke-width="2" opacity=".16" fill="none"/>
 <path d="M37 154L143 45M1066 382L901 581M367 587L547 342M954 35L1065 149" stroke="#281910" stroke-width="2" opacity=".22" fill="none"/>
 <path d="M41 160l26 7 -26 -2M1060 357l-47 8 47 -3M1061 465l-24 -5 24 11M117 590l9 -21 -3 22M42 390l40 -11 -40 16" fill="#51351c" opacity=".78"/>
 </g>

 <g font-size="16"><text x="86" y="567">${basement?'':'Фотографии: '+photoCount9()+'/3'}</text><text x="1008" y="561" text-anchor="end">${basement?'':'Предметы: '+Number(has)+'/1'}</text></g>
 <g font-size="19" fill="#efe9db" text-anchor="middle">
 <text data-page="" x="175" y="654">← →　${basement?'Хата Пепа':'Подвал'}</text>
 <text x="550" y="654">${basement?'':(photoCount9()?'E / 1–3 — фото　':'')+(has?'4 — джокер':'')}</text>
 <text data-close="" x="937" y="654">Tab — закрыть</text></g></svg>`
 show(html,'book')
 screen9.firstChild.onclick=e=>{
 const entry=e.target.closest('[data-entry]')
 if(entry)collect(+entry.dataset.entry,true)
 else if(e.target.closest('[data-page]'))journal(!basement)
 else if(e.target.closest('[data-close]'))closePanel()
 }
}
function journalKey9(k){
 const step=['ArrowLeft','KeyA'].includes(k)?-1:['ArrowRight','KeyD'].includes(k)?1:0
 if(modal==='book'){
 if(k==='Tab'||k==='Escape')closePanel()
 else if(step)journal(!basementPage9)
 else if(!basementPage9){
 const i=k==='KeyE'?[1,2,3,4].find(n=>found.has(n)):/^Digit[1-4]$/.test(k)?Number(k.slice(-1)):0
 if(found.has(i))collect(i,true)
 }
 }else if(review9){
 if(['Tab','Escape','KeyE'].includes(k))journal()
 else if(step){
 const list=[1,2,3,4].filter(i=>found.has(i))
 collect(list[(list.indexOf(review9)+step+list.length)%list.length],true)
 }
 }else if(k==='KeyE')screen9.querySelector('button').click()
 else if(k==='Escape')closePanel()
}
function collect(i,replay=false){
 review9=replay?i:0
 const print=i===4?`<svg class="print" viewBox="-110 -10 388 316"><g transform="rotate(-3 84 118)">${journalCard9()}</g>
 <g class="handwriting" fill="#eee7d6" font-size="15" text-anchor="middle"><text x="84" y="274">Странно. Я был уверен, что</text><text x="84" y="294">оставил его в подвале.</text></g></svg>`:
 `<svg class="print" viewBox="-4 -4 224 210">${journalPrint9(i)}</svg>`
 show('<div class="inspection">'+print+'</div>','photo')
 button(replay?'← → — находки · E — назад':'E　В журнал',()=>{if(replay)return journal();found.add(i);closePanel();(i===4?joker:snaps[i-1]).visible=false
 note('Добавлено в журнал · '+(i===4?'Джокер':photoCount9()+'/3'),3.4)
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
