'use strict'
let time=0,mode='intro',zone='street',warm=true,snow=false,evening=0,age=0,dt=0,light=false,photo=false,zoom=false,flashOn=true,delay=0,shot=-1,summerShot='',yaw=-pi/2,pitch=-.04,modal=true,seat='',started=false,action=null,until=0,tagEnd=0,drink=0,stepAt=0,smoking=0,ringCount=0,bonus=false,got=false,fold=0,brawl=false,runAt=0,fallEnd=0,swing=-1,rotation=0,enemyCount=0,call=false,sceneFlag=0
const keys=new Set(),album=[],queue=[],once=new Set(),screen6=$('screen'),dist=(x,z)=>Math.hypot(position.x-x,position.z-z),range=g=>dist(g.position.x,g.position.z)
const visibleBlocks=b=>b.zone===zone||zone==='street'&&warm&&b.zone==='hut'
function angle(g){let a=Math.atan2(position.x-g.position.x,position.z-g.position.z)-g.rotation.y;return Math.atan2(sin(a),cos(a))}
function facing(x,z){return (-(x-position.x)*sin(yaw)-(z-position.z)*cos(yaw))/Math.max(.001,dist(x,z))}
function aimed(g){return range(g)<10&&facing(g.position.x,g.position.z)>.94}
function face(x,z){yaw=Math.atan2(position.x-x,position.z-z);pitch=-.07}
function move(x,z,y=1.69){position.set(x,y,z)}
let duck=false
function change(m){spoken?.pause();duck=false;document.body.classList.toggle('clinic',m==='lab');mode=m;age=0;seat='';swing=-1;sceneFlag=0;keys.clear();queue.length=0;until=0;speaker=-1;shot=-1;cameraOff();$('stats').innerHTML='';$('sub').textContent='';$('tag').textContent='';$('shade').style.opacity=0;tagEnd=0;action=null}
function say(t,n=3){speakLine(t);$('sub').textContent=t;until=time+n;speechStart=time;const parts=t.split(' — ');talker=parts.shift().replace('Маленький ','');words=parts.join(' ');speaker=crew.indexOf(talker)}
function line(...a){queue.push(...a)}
function big(t,d=2.2){$('tag').textContent=t;tagEnd=time+d}
function point(t){if($('obj').textContent===t)return;$('obj').textContent=t}
function pulse(color='white'){let f=$('flash');f.style.transition='none';f.style.background=color;f.style.opacity=1;f.offsetHeight;f.style.transition='opacity .53s';f.style.opacity=0}
function play(k,v=.34,loop=false){let a=new Audio(assets[k]);a.volume=v;a.loop=loop;a.play().catch(()=>{});return a}
let ambient,ac
function tone(f,d=.12){if(!ac)return;let o=ac.createOscillator(),v=ac.createGain();o.connect(v);v.connect(ac.destination);v.gain.setValueAtTime(.052,ac.currentTime);v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.frequency.value=f;o.start();o.stop(ac.currentTime+d)}
function bg(k){ambient?.pause();ambient=k?play(k,.22,true):null}
function lock(){
 if(document.pointerLockElement===canvas)return
 // Embedded browsers can refuse pointer lock. Keep mouse actions available.
 try{canvas.requestPointerLock?.()?.catch(()=>{})}catch{}
}
function open6(html,buttons=[]){
 keys.clear();modal=true;document.exitPointerLock?.();screen6.innerHTML='<section>'+html+'</section>'
 for(let [text,fn] of buttons){let b=document.createElement('button');b.textContent=text;b.onclick=fn;screen6.firstChild.append(b)}
}
function close6(){if(scorePaused)pauseScore(false);modal=false;screen6.innerHTML='';lock()}
function pause(){pauseScore(true);ambient?.pause();open6('<small>06　/　ДВОР ЛЁХИ</small><h1>Пауза</h1><p>WASD — идти　 Shift — бег　 E — действие　 Tab — журнал<br>F — телефон　 H — курить　 C — присесть　 P — графика</p>',[['Продолжить',()=>{ambient?.play().catch(()=>{});close6()}],['В начало',()=>location.reload()]])}
function intercom(){
 let num=''
 open6('<small>ВЫЗОВ　 /　 КВАРТИРА</small><h1 id="number" style="color:#ff4534;font-family:monospace">—</h1><div class="pad"></div>',[['Отойти',close6]])
 for(let k of '123456789C0В'){let b=document.createElement('button');b.textContent=k;b.onclick=()=>dial(k);screen6.querySelector('.pad').append(b)}
 function dial(k){
 tone(680)
 if(k==='В'){play('buzzer',.24).addEventListener('timeupdate',function(){if(this.currentTime>.85)this.pause()});
 close6();if(num!=='41')return say('Абонент не отвечает.')
 if(mode==='hide'){say('Бабушка — Сашенька, так он же за тобой стоит.');place(guys[4],position.x+2,position.z+1,0,'up');return}
 ringCount++
 line('Миша — Здравствуйте, а Лёха дома?', ['Бабушка — Нет, он гуляет. А кто это?','Бабушка — Я же сказала, гуляет он!','Бабушка — Мальчики, я сейчас Лёше всё расскажу!','Бабушка — Ну заходите, раз такие смелые!'][Math.min(3,ringCount-1)],'Лёха — Вы опять моей бабушке звоните, суки?')
 if(ringCount>=2){granny.visible=true;granny.position.set(-14.34,7.135,3.78);granny.rotation.y=pi/2}
 if(ringCount===3)runAt=time+24
 return
 }
 num=k==='C'?'':(num+k).slice(-3);$('number').textContent=num||'—'
 }
}
function cameraOff(){shot=-1;photo=zoom=light=false;$('view').classList.add('off')}
function phone(){
 photo=zoom=false;$('view').classList.add('off')
 open6('<div class="phone"><small>▴ 3G　 ▰ 84%　 '+(warm?'18:30':'21:04')+'</small><h1>'+(warm?'18:30':'21:04')+'</h1><p>'+(warm?'Июль 2016':'Октябрь 2019')+'</p><div id="apps"></div><footer>◁　○　□</footer></div>')
 for(let [t,f] of [['◉ Камера',()=>{close6();photo=true;$('view').classList.remove('off')}],['▧ Галерея · '+album.length,()=>gallery(album.length-1)],[light?'☀ Выключить':'☀ Фонарик',()=>{light=!light;close6()}],['⚙ Таймер · '+delay+' с',()=>{delay=delay===0?3:delay===3?10:0;phone()}],['Убрать',close6]]){
 let b=document.createElement('button');b.textContent=t;b.onclick=f;$('apps').append(b)}
}
function gallery(i){
 if(!album.length)return open6('<h2>Нет снимков</h2>',[['Назад',phone]])
 const a=album[(i%album.length+album.length)%album.length]
 open6('<small>DCIM / CAMERA　 '+a.date+'</small><p><img src="'+a.src+'"></p><a download="IMG_'+a.id+'.jpg" href="'+a.src+'">Сохранить на компьютер</a>',[['←',()=>gallery(i-1)],['→',()=>gallery(i+1)],['Телефон',phone],['Закрыть',close6]])
}
function capture(common=false){
 let c=canvas2(1280,720),aspect=cam.aspect,src=canvas
 const oldFov=cam.fov;if(common)cam.fov=38;cam.aspect=16/9;cam.updateProjectionMatrix();render6();c.drawImage(src,0,0,1280,720);cam.aspect=aspect;cam.fov=oldFov;cam.updateProjectionMatrix()
 const a={id:Date.now(),date:warm?'07.2016':'10.2019',src:c.canvas.toDataURL('image/jpeg',.9)};album.push(a)
 if(flashOn||common)pulse();play('shutter',.58);shot=-1
 if(common){scoreSwitch(0);summerShot=a.src;open6('<small>ИЮЛЬ 2016　/　КАМЕРА</small><p><img src="'+summerShot+'"></p>',[['Убрать телефон',()=>{close6();change('fade');$('shade').style.opacity=1}]])}
 else big('Снимок сохранён',1)
}
const pick=(label,fn)=>{if(!action)action={label,fn}}
function spot(x,z,r,label,fn,f=.35){if(dist(x,z)<r&&(dist(x,z)<.69||facing(x,z)>f))pick(label,fn)}
const summerPlaces=[[63,7],[64,7],[65,7],[63,5],[65,5]],partyPlaces=[[23.235,8.85],[22.52,8.57],[24.64,8.85],[24,8.85],[25.42,8.53]]
function arrange(s){
 guys.forEach((g,i)=>{const [x,z]=(s?summerPlaces:partyPlaces)[i]
 place(g,x,z,s?i<3?pi:0:[pi-.16,pi-.48,pi+.05,pi,pi+.43][i],s?'sit':'bench');const d=g.userData;d.mixer.stopAllAction();d.current=null;d.restore=null;for(let [o,p,q] of d.base){o.position.copy(p);o.quaternion.copy(q)}d.play('Bench',0);if(s)seated(g)
 g.rotation.x=g.rotation.z=0;g.userData.stride=0})
}
function start(){ac??=new AudioContext();started=true;close6();change('summer');season(true);arrange(true);bg('birds');move(3,-1);face(63,5);say('Миша — Да я минут на сорок вышел.')}
function autumnStart(){
 change('party');season(false);arrange(false);scoreTick();bg('wind');drinkers.forEach(g=>g.visible=false);granny.visible=false;runAt=0
 line('Миша — А где беседка-то?..','Пеп — Миш, ты чё там ищешь?','Лёха — Иди сюда уже, заебал!')
}
const jokes=[
 ['Пеп — Вот эту я бы взял себе.','Лёха — У тебя денег на неё есть?','Пеп — А я сказал, что я её покупаю, блять?'],
 ['Гусь — Блять, пацаны, я телефон проебал.','Миша — А светишь ты чем?','Гусь — АХАХАХА!'],
 ['Костян — Через десять лет мы будем совершенно другими людьми.','Саня — Ты-то вряд ли.','Костян — Да пошёл ты нахуй, Сань.'],
 ['Саня — Костян, а у тебя девушка-то появилась?','Костян — Саня, иди нахуй.','Саня — Ответ понятен.'],
 ['Лёха — Так, подожди. Давайте по фактам. Чьи сухарики изначально были?','Пеп — Мои, блять!']
]
const drunkLines=[['Пеп — Вот смотри. Вот это я. Вот это мой саппорт.','Миша — Это сухарик.','Пеп — ВОТ ИМЕННО, БЛЯТЬ.'],['Гусь — А ну ещё раз, я не снимал!'],['Костян — MEINE DAMEN UND HERREN! WO IST MEIN BIER?!','Гусь — Переведите кто-нибудь!','Пеп — Он домой хочет.','Костян — NEIN!'],['Саня — А ты кто?..'],['Лёха — Брат, я тебе вот чего скажу…']]
function event(k,fn){if(!once.has(k)){once.add(k);fn()}}
const bag=group(yard,25.79,.035,7.69),rounds=[0,0,0,0,0]
const plastic=new T.MeshStandardMaterial({color:0xfaf9ee,roughness:.48,emissive:0x393631})
tailor(bag,[[0,.163,.097],[.06,.21,.115],[.29,.19,.09],[.355,.162,.085]],plastic)
for(let s of [-1,1]){
 const arch=mesh(bag,new T.TorusGeometry(.102,.017,6,24,pi),plastic,0,.341,s*.066)
 arch.scale.y=1.36
 plane(bag,0,.182,.116*s,.286,.105,label('КРАСНОЕ & БЕЛОЕ','#a71822','white',49),s<0?pi:0)
}
shadow(bag,0,0,.94,.52)
const served=guys.map((g,i)=>{
 const hand=g.userData.limbs[0].hand
 const beer=group(hand,0,-.045,.056),cup=group(hand,0,-.045,.063)
 const brown=new T.MeshStandardMaterial({color:0x502312,roughness:.21,envMap:reflection})
 rod(beer,[0,-.127,0],[0,.055,0],.035,brown)
 rod(beer,[0,.055,0],[0,.103,0],.035,brown,.016)
 rod(beer,[0,.103,0],[0,.17,0],.016,brown)
 rod(beer,[0,-.078,0],[0,.012,0],.036,0xe4c783)
 rod(beer,[0,.16,0],[0,.17,0],.02,brown)
 rod(cup,[0,-.062,0],[0,.058,0],.029,plastic,.043)
 rod(cup,[0,.058,0],[0,.059,0],.04,0xa55720)
 beer.visible=cup.visible=false
 return {beer,cup}
})
function bagMenu(){play('bag6',.22)
 open6('<small>КРАСНОЕ & БЕЛОЕ</small><h1>Кому налить?</h1><p>'+crew.map((n,i)=>n+' · '+rounds[i]).join('　')+'</p>',[
 ...crew.map((n,i)=>guys[i].userData.untilSip>time?[n+' · ещё пьёт',bagMenu]:[n,()=>open6('<small>'+n+'</small><p>Что достать из пакета?</p>',[
 ['Пиво 0,5 л',()=>give(i,false)],['Старейшина Медовая · стакан',()=>give(i,true)],['Назад',bagMenu]])]),
 ['Себе',()=>{close6();sip()}],['Закрыть',close6]])
}
function give(i,strong){
 close6()
 const d=guys[i].userData
 if(d.untilSip>time)return
 rounds[i]++;d.stride=0;d.strong=strong;d.pourTime=time+(strong?1.35:0);d.untilSip=d.pourTime+(strong?3.7:17.5)
 moods[i]=Math.min(1,moods[i]+(strong?.34:.17))
 play(strong?'pour':'cap',.45)
 big(strong?'Наливаешь коньяк · '+crew[i]:'Передаёшь пиво · '+crew[i],1.3)
 if(!queue.length)line(...(moods[i]>.66?drunkLines[i]:[[ 'Пеп — Миш, открой мне тоже, а?'],['Гусь — За встречу, пацаны.'],['Костян — Сань, подвинься чуток.','Саня — А ты худей.'],['Саня — Давай. Только Косте больше не наливай.'],['Лёха — У меня открывашка на ключах, на.']][i]))
}
const pourBottle=group(cam,.171,-.15,-.48)
function honeyBottle(parent,sealed){
 const model=pals[13].root.clone()
 model.getObjectByName('Seal').visible=sealed
 model.traverse(o=>{if(o.isMesh){o.material.roughness=.24;o.material.emissiveMap=o.material.map;o.material.emissive.setScalar(.28)}})
 parent.add(model)
 return model
}
function honeyPhoto(){
 const img=pals[13].root.children[0].children[0].material.map.image
 if(!img)return ''
 const c=document.createElement('canvas');c.width=img.width;c.height=img.height
 c.getContext('2d').drawImage(img,0,0)
 return '<img style="display:block;margin:auto;width:auto;height:21vh;mix-blend-mode:multiply" src="'+c.toDataURL()+'">'
}
honeyBottle(pourBottle,false)
pourBottle.scale.setScalar(1.09)
const pourCup=group(cam,-.112,-.248,-.48)
rod(pourCup,[0,0,0],[0,.111,0],.032,plastic,.044)
const stream=rod(cam,[-.112,-.035,-.48],[-.112,-.174,-.48],.004,0xaa6722)
const fill=rod(pourCup,[0,.06,0],[0,.061,0],.04,0xa75512)
function service(){
 const pouring=guys.find(g=>g.userData.pourTime>time)
 const left=pouring?pouring.userData.pourTime-time:0
 pourBottle.visible=pourCup.visible=mode==='party'&&!!pouring
 stream.visible=pourCup.visible&&left<1.17&&left>.19
 pourBottle.rotation.z=1.99-.9*Math.max(0,1-Math.min(left,1.35-left)*6)
 pourBottle.position.y=.089
 fill.position.y=.108-left*.041
 bag.visible=mode==='party'
 served.forEach(({beer,cup},i)=>{
 const d=guys[i].userData,active=(bag.visible||mode==='ending'&&got&&!snow&&age<20*(i+1))&&d.untilSip>time
 beer.visible=!!(active&&!d.strong);cup.visible=!!(active&&d.strong)

 })
}
const summerChat=[
 ['Костян — Чё вы с одного края все сели?','Саня — Кость, ты когда сел, нас сюда сдвинуло.','Костян — Пошёл ты нахуй.'],
 ['Пеп — Давайте хоть сегодня не до ночи.','Гусь — А ты скажи, во сколько тебе домой. Мы тебя разбудим.'],
 ['Лёха — Кто в сорок первую звонил?','Миша — А Лёха дома?','Лёха — Вот я так и понял, что ты.'],
 ['Гусь — Вон мужики с лавки на нас пялятся.','Пеп — Да они ждут, когда мы освободим беседку.'],
 ['Саня — Костян, сфоткай нас.','Костян — У меня на телефоне памяти нет.','Саня — Да у тебя и так её нет.']
]
const benchChat=[
 ['Пеп — А беседку давно убрали?','Лёха — Да ты сам тут сидел, когда её разбирали.','Пеп — А, ну да.'],
 ['Гусь — Миш, а чё в пакете?','Миша — Медовая.','Костян — А, это у которой пробка вся липкая?'],
 ['Саня — Кость, ты на лавку сел или ко мне на колени?','Костян — Да вы раздвиньтесь тогда, блять.'],
 ['Лёха — Я, кстати, вас отсюда с балкона вижу.','Гусь — А мы тебя нет. Удобно устроился.'],
 ...jokes.slice(0,4)
]
const remarks=[
 ['Пеп — Кто за меня там место держал?','Пеп — Я тогда вообще молчал.','Пеп — Клянусь, ещё слово и я ухожу.','Пеп — А мы почему со вчера тут сидим?'],
 ['Гусь — Вон там у качелей мы велик и оставили.','Гусь — Прикинь, у меня до сих пор ключ от того замка.','Гусь — Миш, сними, как я сейчас сделаю. Только отойди.','Гусь — Скиньте видос. Только в беседу не кидайте.'],
 ['Костян — Сань, только не начинай.','Костян — Я вообще-то чёрный пояс мог получить.','Костян — Я щас по-русски уже не объясню.','Костян — RUHE! ICH TELEFONIERE!'],
 ['Саня — Костян, скажи им, как тебя в школе на физре искали.','Саня — Он за козлом стоял. Его видно не было.','Саня — Кость, ты без очков меня видишь вообще?','Саня — Погоди. Ты же только что там стоял…'],
 ['Лёха — У нас дома до сих пор домофон на ночь выключают.','Лёха — Слышу звонок и уже знаю, кто там.','Лёха — Вот щас бы на балкон и сверху на нас посмотреть.','Лёха — Пацаны, тихо. Я сам себя из окна слышу.']
]
let topic=0
function chatWith(i){
 const level=Math.min(3,Math.floor(moods[i]*4))
 say(remarks[i][level])
 if(i===2&&level===1)line('Саня — У тебя на брюках и так чёрный.')
 if(i===4&&level===0)line('Миша — А Лёха дома?','Лёха — Во-во. Вот этот голос.')
}
function social(){
 // Leave the middle seat for the first-person camera.
 const x=[23.235,22.52,24.64,24,25.42]
 for(const i of [0,2,3]){
 const g=guys[i],d=g.userData
 if(!g.visible||d.untilSip>time)continue
 const stand=i===3&&seat==='bench'||(evening+([0,0,26,52][i]))%78>58
 const goal=stand?7.53:8.85
 const t=clamp((8.85-g.position.z)/1.32,0,1)
 g.position.z+=clamp(goal-g.position.z,-dt*1.25,dt*1.25)
 g.position.x=x[i]+t*(i===0?-.61:i===2?.75:-.29)
 g.rotation.y=pi+(i===0?-.16:i===2?.05:0)+t*(i===0?-1.07:i===2?1.14:.68)
 d.pose=g.position.z>8.62?'bench':'up'
 d.stride=t>.18&&t<.98?1:0
 }
}
function chatter(list,period){
 let n=Math.floor((age-13)/period)
 if(n>=0&&!queue.length&&time>=until)event(mode+'-chat-'+n,()=>line(...list[n%list.length]))
}
function nearTalk(){guys.forEach((g,i)=>{if(range(g)<2.8&&aimed(g))pick('поговорить · '+crew[i],()=>{if(!warm)return chatWith(i);if(!queue.length)line(...(warm?summerChat:moods[i]>.6?drunkLines:benchChat)[i])})})}
function offer(){open6('<small>КАЖДЫЙ ЗА СЕБЯ　/　6 УЧАСТНИКОВ</small><h1>Дворовый махач</h1><p>ЛКМ — удар, удерживай для сильного　 ПКМ — блок<br>F — ногой　 E — толчок　 Пробел — уклонение<br>Q — пять минут назад　 R — насмешка</p>',[['Давайте, ёпта',()=>{close6();fightStart()}],['Я пока посижу',close6]])}
function benchSeat(){
 seat='bench'
 if(!warm&&guys[3].visible&&dist(24,8)<4&&guys[3].position.z>7.5&&Math.abs(guys[3].position.x-24)<1){place(guys[3],24.98,7.36,-.64,'up');guys[3].userData.stride=0}
 move(24,8.85,1.22);face(24,5)
}
const beforeSwing=V()
function interactYard(){
 if(mode==='summer'&&!seat)firstPrint.check(62.315,4.75)
 if(seat){pick('встать',()=>{if(seat==='swing')position.copy(beforeSwing);else move(seat==='hut'?62:position.x,seat==='bench'?6.62:4);seat='';swing=-1;if(mode==='party')guys[3].userData.stride=0});return}
 if(mode==='summer'||mode==='party'||mode==='hide'){
 spot(-4.81,1,2.4,'домофон',intercom)
 }
 if(!['summer','party','ending'].includes(mode))return
 swings.forEach((g,i)=>spot(g.position.x,g.position.z,1.75,'качаться',()=>{play('squeak',.17);beforeSwing.copy(position);seat='swing';swing=i}))
 spot(80,26,3,'раскрутить карусель',()=>rotation=3)
 spot(33,10,2.5,'заглянуть за забор',()=>say('Миша — Я сюда мелким кровь сдавать ходил. Как же я боялся этого места.'))
 if(warm){
 if(range(ball)<2.6&&facing(ball.position.x,ball.position.z)>.38)pick('пнуть мяч',kickBall)
 if(mode==='summer'&&dist(24,8)<3)pick('поговорить с мужиками',()=>(speakLine('Мужик — Молодой человек, закурить не найдётся?'),open6('<p>Молодой человек, закурить не найдётся?</p>',[['Дать сигарету',()=>{close6();line('Мужик — Нормальная молодёжь ещё осталась.','Второй — А мне?','Мужик — Да ты только что курил, блять!','Второй — А беседку-то снесут.')}],['Присесть',()=>{close6();benchSeat()}],['Отойти',close6]])))
 if(mode==='summer'&&firstPrint.found&&age>=120&&startedSummer&&dist(55.76,2.32)<2.9)pick('поставить телефон на капот · 10 с',()=>{change('timer');ballMate=-1;guys.forEach((g,i)=>{place(g,61.78,4.37+i*.83,-1.98,'up');g.userData.stride=0});say('Гусь — Миш, беги сюда!')})
 const sitHut=()=>{seat='hut';move(64,5,1.22);face(64,7);event('hutTalk',()=>line('Пеп — Подвиньтесь, Мишка пришёл.','Саня — Костян, пакет с лавки убери.'))}
 if(dist(64,6)<4&&(!once.has('hutTalk')||pitch<-.23))pick('сесть в беседке',sitHut)
 nearTalk()
 if(dist(64,6)<4)pick('сесть в беседке',sitHut)
 }else if(mode==='party'){
 if(partyOn)spot(25.79,7.69,2.4,'пакет из КБ',bagMenu,.88)
 if(evening>=180&&range(guys[3])<3&&aimed(guys[3]))pick('Сань, ты нормальный?',huntStart)
 if(evening>=90&&!brawl&&range(guys[4])<3&&aimed(guys[4]))pick('Лёха · дворовый махач',offer)
 if(!partyOn&&dist(24,8)<4)pick('присесть к пацанам',()=>{partyOn=true;age=0;benchSeat();line('Гусь — Кто на часик вышел, остаётся до утра.','Пеп — Я реально сегодня ненадолго.')})
 nearTalk()
 if(dist(24,8)<3)pick('присесть',benchSeat)
 }else{
 if(!got)spot(23.49,7.89,2.7,'взять «Старейшину Медовую»',()=>{got=true;bottle.visible=false;say('Добавлено в журнал · Старейшина Медовая');age=0})
 if(got&&!snow)guys.forEach((g,i)=>{if(g.visible&&age<20*(i+1)&&range(g)<3&&aimed(g)&&pitch>-.31)pick('заговорить · '+crew[i],()=>say(school[i][1]))})
 if(got&&dist(24,8)<3)pick('посидеть ещё пять минут',()=>{benchSeat();})
 if(got&&gone()&&dist(-4.81,1)<4.5)pick('пойти домой',finish)
 }
}
let startedSummer=false,partyOn=false,alone=0,policeStop=rand()<.5
// From entrance 2, around the parked car and back along the same pavement.
const edikPath=[[21,-5.7],[21,-1],[23.36,.1],[23.36,3.8],[21.9,5.97]]
let edikStep=1,showTime=0
function edikVisit(){
 const d=edik.userData,last=edikPath.length-1
 edik.visible=evening>33&&edikStep>=0
 if(!edik.visible)return
 d.walking=edikStep!==last+1
 if(d.walking){
  const leaving=showTime>=19
  if(walkTo(edik,...edikPath[edikStep],leaving?1.35:1.95,.09)){
   d.path=undefined
   edikStep+=leaving?-1:1
   if(edikStep<0)edik.visible=false
  }
  return
 }
 const t=showTime+=dt
 event('ed',()=>line('Эдик — Здорово, спортсмены. Всё сидите?','Пеп — А хули нам ещё делать?','Эдик — А вот так можете?','Гусь — Стой, я не снимаю ещё!','Эдик — Да пошёл ты нахуй.'))
 const a=clamp((t-7)/1.5,0,1)*clamp((18-t)/1.5,0,1)*pi
 edik.rotation.set(0,.92+tau*clamp((t-10)/3,0,1),a)
 edik.position.y=.995*(1-cos(a))
 if(t>=19)edikStep=last-1
}
function yardStory(){
 interactYard()
 if(seat&&swing>=0){let g=swings[swing];g.rotation.x=.59*sin(time*2.35);move(g.position.x,g.position.z-1.6*sin(g.rotation.x),2.5-1.29*cos(g.rotation.x))}
 else swings.forEach(g=>g.rotation.x*=.93)
 carousel.rotation.y+=rotation*dt;rotation*=Math.exp(-dt*.41)
 if(mode==='summer'){
 point(!startedSummer?'Найди пацанов':!firstPrint.found?'Найди снимок на стойке беседки':age<120?'Лето 2016　·　F — телефон':'Пацаны хотят общее фото · поставь телефон на капот у площадки')
 if(!startedSummer&&dist(64,6)<5){startedSummer=true;age=0;line('Лёха — Мишаня, здорово. Ты чё так долго?','Миша — Я вообще минут на сорок вышел.','Костян — Всё, пацаны, значит до утра.')}
 if(startedSummer&&age<118&&dist(64,6)<10)chatter(summerChat,36)
 if(startedSummer&&firstPrint.found&&age>=120)event('invite',()=>line('Гусь — МИША-А-А-А! ИДИ СЮДА!','Гусь — Давай сфоткаемся все вместе!','Лёха — Поставь на капот, там таймер есть!'))
 if(runAt>time&&ballMate!==4)walkTo(guys[4],position.x,position.z,4.8)
 }else if(mode==='timer'){
 point('Встань рядом с пацанами　·　'+Math.ceil(10-age))
 if(age>=10){const p=position.clone(),q=cam.quaternion.clone();move(55.76,2.32,1.08);cam.lookAt(61.78,1.09,6.03);capture(true);position.copy(p);cam.quaternion.copy(q)}
 }else if(mode==='party'){
 evening+=dt
 if(partyOn)social()
 point(seat==='bench'&&evening<90?'B — пакет КБ　·　T — заговорить　·　C — закурить':!partyOn&&evening<90?'Пацаны на лавочке':evening>=180?'Проверь, как там Саня':evening>=90&&!brawl?'Лёха предлагает махач · поговори с ним':'Вечер во дворе　·　B — пакет КБ　·　F — телефон')
 if(!partyOn&&evening<90)return
 moods.forEach((_,i)=>moods[i]=Math.max(moods[i],Math.min(1,evening/[305,322,230,265,341][i])))
 if(dist(24,8)<5){
 if(evening<180&&!action&&!seat&&facing(23.53,8.5)>.96&&pitch<-.4)action={label:'взять стаканчик',fn:sip}
 if(evening>10&&evening<170)chatter(benchChat.concat(drunkLines),19)
 if(evening>19&&evening<170&&!queue.length&&time>until&&evening%21<.6)event('remark'+Math.floor(evening/21),()=>chatWith(topic++%5))
 }
 edikVisit()
 if(evening>=90&&!brawl)event('fight',()=>line('Лёха — Да я вас всех по одному положу.','Саня — Ты кого положишь, кабан?','Костян — Давайте устроим турнир.','Лёха — Все на всех, хули.'))
 if(evening>104&&evening<146){
 let t=evening-104;patrol.visible=true;patrol.position.set(-5+2.55*t,0,-.64)
 if(t>8)event('patrol',()=>play('patrol',.4))
 if(t>8)event('cops',()=>line('Лёха — Мусора едут, блять.','Костян — Саня, сядь нормально.',...(policeStop?['Полиция — Ребят, потише тут.','Лёха — Понял, всё нормально.']:['Пеп — Саня, перестань им махать!'])))
 }else patrol.visible=false
 if(evening>159)event('de',()=>line(...drunkLines[2]))
 if(evening>=180){if(dist(24,8)>10||seat)move(24,6.4);huntStart();face(24,8.85)}
 }
}
// Brief dry draw and paper crackle, with no bubbling or prolonged hiss.
function cigaretteDraw(){
 if(!ac)return
 const rate=ac.sampleRate,b=ac.createBuffer(1,Math.floor(rate*1.35),rate),a=b.getChannelData(0)
 let low=0,slow=0
 for(let i=0;i<a.length;i++){
 const t=i/rate,x=Math.random()*2-1
 low+=.21*(x-low);slow+=.054*(low-slow)
 a[i]+=(low-slow)*.16*Math.sin(pi*i/a.length)**1.65
 if(t>.16&&t<1.12&&Math.random()<12/rate)
 for(let j=0;j<rate*.009;j++)a[i+j]+=(Math.random()-.5)*.24*Math.exp(-j/(rate*.002))
 }
 const src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination);src.start()
}
function sip(){drink=Math.min(1,drink+.17);play('gulp');big('За встречу!',1)}

// Index the static obstacle footprints to avoid a full scan on every pathfinding cell.
const cells=new Map()
for(const b of blocks){
 for(let x=Math.floor((b.x-b.w/2-.4)/4);x<=Math.floor((b.x+b.w/2+.4)/4);x++)
 for(let z=Math.floor((b.z-b.d/2-.4)/4);z<=Math.floor((b.z+b.d/2+.4)/4);z++){
 const id=x*256+z
 if(!cells.has(id))cells.set(id,[])
 cells.get(id).push(b)
 }
}
function blocked(x,z,r=.29){
 if(zone==='step')return Math.abs(x-175)>1.08||z>2.36||z< -1.74
 if(zone==='lab'){let a=x-144;return Math.abs(a)>1.84||Math.abs(z)>7.51||kids.some(k=>Math.abs(k.position.z-z)<.88&&Math.sign(k.position.x)*a>.78)||z< -6.94&&Math.abs(a)>.86}
 if(zone==='void')return Math.abs(x-64)>5||Math.abs(z-6)>6||Math.abs(x-64)<1.55&&Math.abs(z-6)<1.39
 if(!((x>-4.38&&x<98.2&&z>-7.2&&z<9.68)||(x<98.2&&x>73.4&&z>=9&&z<53)||(x<-.65&&x>-4.4&&Math.abs(z)<14)||(mode==='run'&&through&&Math.abs(x-33)<2.06&&z>9.45&&z<50)))return true
 return !!cells.get(Math.floor(x/4)*256+Math.floor(z/4))?.some(b=>visibleBlocks(b)&&Math.abs(b.x-x)<b.w/2+r&&Math.abs(b.z-z)<b.d/2+r)
}
function clearPath(x,z,X,Z,eyes=false){
 for(let b of blocks){
 if(!visibleBlocks(b)||eyes&&b.low&&position.y>1.3)continue
 let w=b.w/2+(eyes?0:.24),d=b.d/2+(eyes?0:.24),a=(b.x-w-x)/(X-x||.00001),c=(b.x+w-x)/(X-x||.00001),j=(b.z-d-z)/(Z-z||.00001),k=(b.z+d-z)/(Z-z||.00001)
 if(Math.max(0,Math.min(a,c),Math.min(j,k))<Math.min(1,Math.max(a,c),Math.max(j,k)))return false
 }
 return true
}
// Local grid search is used only when a car, trunk or railing blocks the route.
function route(p,x,z){
 const key=(a,b)=>a*500+b,start=key(Math.round(p.x*2),Math.round(p.z*2)),seen=new Set([start])
 let q=[[p.x,p.z,null]],best=Infinity,step=null
 for(let n=0;n<q.length&&n<4200;n++){
 let [a,b,first]=q[n],r=(a-x)**2+(b-z)**2
 if(r<best){best=r;step=first;if(r<.42)break}
 for(let [i,j] of [[.5,0],[-.5,0],[0,.5],[0,-.5]]){
 let u=a+i,v=b+j,k=key(Math.round(u*2),Math.round(v*2));if(seen.has(k))continue
 seen.add(k);if(!blocked(u,v,.21))q.push([u,v,first||[u,v]])
 }
 }
 return step
}
function walkTo(g,x,z,s,stop=.24){
 const p=g.position,d=g.userData
 if(Math.abs(p.x-24)<1.42&&p.z>8.5&&p.z<9.3){
 d.pose='up';p.z=Math.max(8.43,p.z-1.42*dt);return false
 }
 if(Math.hypot(p.x-x,p.z-z)<stop){d.stride=0;return true}
 d.pose='up'
 if(!clearPath(p.x,p.z,x,z)){
 if(d.path===undefined||time>d.pathTime||d.path&&Math.hypot(p.x-d.path[0],p.z-d.path[1])<.09){d.path=route(p,x,z);d.pathTime=time+.55}
 if(d.path)[x,z]=d.path
 }
 let a=Math.atan2(x-p.x,z-p.z),l=Math.min(s*dt,Math.hypot(x-p.x,z-p.z))
 g.rotation.y=a;d.stride=sin(time*(s>3?12:7))
 if(!blocked(p.x+l*sin(a),p.z,.18))p.x+=l*sin(a)
 if(!blocked(p.x,p.z+l*cos(a),.18))p.z+=l*cos(a)
 return false
}
let hp=[],cool=[],charge=100,slow=0,attack=0,block=false,kick=false,punchAt=0,dodge=0,boss=false,waitHit=0,victory=false,missile=0,slipper=egg(yard,0,-1,0,.135,.06,.24,0x972053)
const maxHP=[115,100,110,160,180,120],fighters=[...crew,'Миша']
function meters(labels,values,max){
 const html=labels.map((v,i)=>'<span class="m">'+v+'　'+Math.ceil(Math.max(0,values[i]))+'<div><i style="width:'+clamp(values[i]*100/max[i],0,100)+'%"></i></div></span>').join('')
 if($('stats').innerHTML!==html)$('stats').innerHTML=html
}
function fightStart(isBoss=false){
 patrol.visible=false;change('fight');boss=isBoss;granny.visible=boss;slow=attack=dodge=0;cool=[1,1,1,1,1,0];charge=100;hp=[...maxHP];block=false;missile=0;waitHit=2;victory=false;brawl=true
 move(boss?1:24,0);face(boss?-4:24,boss?1:4)
 if(boss){granny.position.set(-4,0,1);hp[0]=124;say('Бабушка — А ЛЁХА ДОМА?! Я вам сейчас покажу!')}
 else guys.forEach((g,i)=>{place(g,24+4.1*sin(i*tau/5),-1+1.6*cos(i*tau/5),i*tau/5+pi,'up');g.userData.until=0})
 big(boss?'ХРАНИТЕЛЬНИЦА КВАРТИРЫ 41':'КАЖДЫЙ ЗА СЕБЯ',2.4)
}
function hitMe(amount){
 if(time<dodge)return
 hp[5]-=amount*(block?.22:1);pulse('#af07074a');play('bang');charge=Math.min(100,charge+6)
}
function strike(type){
 if(time<attack||hp[5]<=0||boss)return
 kick=type==='kick';attack=time+(kick?.6:.39)
 let t=-1,r=kick?2.45:1.96
 guys.forEach((g,i)=>{if(hp[i]>0&&range(g)<r&&facing(g.position.x,g.position.z)>.5){r=range(g);t=i}})
 if(t<0){tone(102);return}
 const g=guys[t];hp[t]-=type==='strong'?12:kick?9:type==='push'?3:6
 charge=Math.min(100,charge+8);play('bang');big('−'+(kick?9:type==='strong'?12:type==='push'?3:6),.3)
 if(type==='push'){for(let i=0;i<8;i++){let p=g.position,x=p.x-.19*sin(yaw),z=p.z-.19*cos(yaw);if(!blocked(x,z))p.set(x,0,z)}}
}
function endFight(win){
 const was=boss;change('party');arrange(false);granny.visible=slipper.visible=false;boss=block=false;guys.forEach(g=>{g.userData.until=0;g.userData.stride=0});move(was?1:24,0);face(24,8)
 if(!win){say(was?'Бабушка — Я твоей маме всё расскажу!':'Лёха — Вставай, чемпион.');return}
 if(was){bonus=true;open6('<small>НАГРАДА / 41</small><h1>Ява красная</h1><p>Пачка добавлена в журнал.</p>',[['Забрать',close6]]);return}
 speakLine('Бабушка — Это кто мне тут целыми днями звонит?!');open6('<small>КОРОЛЬ ДВОРА　/　СЕКРЕТНЫЙ БОСС</small><h1>Лёша-а-а!</h1><p>Лёха — Ой, блять… Пацаны, съёбываемся.<br>Бабушка — Это кто мне тут целыми днями звонит?!</p><p>Уклоняйся от тапка или блокируй его ПКМ, пока не кончится терпение.</p>',[['Здравствуйте, а Лёха дома?',()=>{close6();fightStart(true)}],['Мы уже уходим',close6]])
}
function fight(){
 const step=dt*(time<slow?.24:1)
 if(hp[5]<=0){if(!victory){victory=true;big('Поднимайся, чемпион!',2);fallEnd=time+2.1}position.y=.51;if(time>fallEnd)endFight(false);return}
 if(boss){
 point(missile?'Тапок! Пробел — уклониться　·　ПКМ — блок':'Измотай бабушку · за уклонение −13, за блок −8');meters(['Терпение бабушки','Миша'],[hp[0],hp[5]],[124,120])
 if(hp[0]<=0)return endFight(true)
 if(range(granny)>4)walkTo(granny,position.x,position.z,2)
 granny.rotation.y=Math.atan2(position.x-granny.position.x,position.z-granny.position.z)
 if(missile){
 const t=(time-missile)/(.85+hp[0]/230);slipper.position.lerpVectors(granny.position,slipper.userData.target,t);slipper.position.y=1.18+sin(t*pi);slipper.rotation.x=time*12
 if(t>=1){if(range(slipper)<1.18&&time>dodge&&!block)hitMe(16);else hp[0]-=block?8:13
 missile=0;slipper.visible=false;waitHit=age+.44+rand()*.83;play('metal')}
 }else if(age>waitHit){
 missile=time;slipper.visible=true;slipper.userData.target=position.clone();say(['Бабушка — А Лёха дома?!','Бабушка — Я участкового вызову!','Бабушка — Ах вы ж засранцы!'][Math.floor(rand()*3)],1.2)}
 return
 }
 point('Махач　·　Q '+Math.floor(charge)+'%　·　R насмешка　·　F ногой')
 meters(fighters,hp,maxHP)
 if(age<2)return
 if(hp.slice(0,5).every(n=>n<=0))return endFight(true)
 guys.forEach((g,i)=>{
 let d=g.userData
 if(hp[i]<=0){if(!d.out){d.out=time;say(['Пеп — Репорт всем четверым!','Гусь — Зато всё на видео осталось.','Костян — Ich kapituliere…','Саня — Костян, ты чё, ещё тут?','Лёха — Да вас тут толпа!'][i],2)}
 if(time-d.out<2)g.rotation.z=Math.min(1.48,(time-d.out)*4);else{g.rotation.z=0;walkTo(g,21+i*1.35,7.63,2)}
 return}
 let target=5,r=range(g)
 guys.forEach((a,j)=>{if(i!==j&&hp[j]>0&&a.position.distanceTo(g.position)<r){target=j;r=a.position.distanceTo(g.position)}})
 if(i===3&&hp[2]>0&&age<14)target=2
 if(d.angry>time)target=5
 let p=target===5?position:guys[target].position
 cool[i]-=step
 if(!walkTo(g,p.x,p.z,[3.55,4.1,3,2.7,2.4][i]*step/dt,i===2?1.84:1.29))return
 g.rotation.y=Math.atan2(p.x-g.position.x,p.z-g.position.z)
 if(cool[i]>0)return
 let skill=time>(d.skill||0)
 d.kick=i===2||i===1;d.spin=i===1||i===2&&rand()<.52;d.until=time+.54
 if(skill){
 d.skill=time+12;big(['ТИЛЬТ','СТЕНА СМЕРТИ','ACHTUNG!','ПОДХОД ДО ОТКАЗА','РЕШИМ ВОПРОС'][i],.85)
 if(i===1&&range(g)<4)pulse()
 if(i===2||i===4)guys.forEach((a,k)=>{if(i!==k&&g.position.distanceTo(a.position)<3.1)hp[k]-=3})
 }
 let damage=[2,3,4,5,6][i]*(skill?1.5:1)
 if(target===5)hitMe(damage);else{hp[target]-=damage;play('bang',.15)}
 cool[i]=[.63,1.19,1.35,1.48,1.88][i]+rand()*.41
 })
}
const stages=[[31.65,5.38],[59,6.85],[78,21.85],[82.4,47.02],[84.24,32.33]]
let pushUntil=0,through=false,chaseIndex=0,seen=[0,0,0,0,0],safe=0,catches=0,finalCatch=false,catchBy=0,hideAge=0
const hunters=[0,1,2,4]
function huntStart(){
 change('hunt');arrange(false);patrol.visible=false;chaseIndex=0;line('Миша — Сань, ты нормальный?','Саня — А ты кто?','Гусь — АХАХАХАХА, всё, приехали.','Саня — Вы зачем за мной ходите?')
}
function returnBench(){
 change('talk');arrange(false);move(22.8,6);face(24,8.52);place(guys[2],24,7.55,0,'up')
 line('Костян — Сань, посмотри на меня. Ты меня узнаёшь?','Саня — Нет.','Костян — Это я, Костян. Мы с тобой с детства знакомы.','Лёха — Сань, да это мы, успокойся.','Пеп — Ты чё, реально нас не узнаёшь?','Саня — Я знаю, кто вы.','Саня — Нет. Вы не те парни, которых я знал.')
}
function sanSeat(){
 zone='street';arrange(false);move(24,8.85,1.24);face(24,6);guys[3].visible=false;place(guys[2],24,7.4,0,'up');pitch=-.13
}
function nightmare(){
 change('wake');sanSeat();bg(null);play('shock');say('Костян — Сань, посмотри на меня. Ты меня узнаёшь?',4)
}
function hiding(){
 change('hide');move(24,6,1.68);seen.fill(0);safe=time+3;guys[3].visible=false;bg('wind')
}
function caught(i,forced=false){
 zone='street';change('caught');catches++;catchBy=i;finalCatch=forced||catches>=3
 const g=guys[i];place(g,position.x-.45*sin(yaw),position.z-.45*cos(yaw),yaw,'up');position.y=1.68;pitch=0
 play('scream47',.33);pulse(i===1?'white':'#8d1021');say(['Пеп — А ТЫ КУДА СМОТРИШЬ?!','Гусь — АХАХАХАХА!','Костян — А вот теперь узнаёшь?','', 'Лёха — СВОИ ЖЕ, БРАТ!'][i])
}
function stalk(){
 hideAge+=dt
 if(hideAge>=105)return caught(hunters.reduce((a,b)=>range(guys[a])<range(guys[b])?a:b),true)
 point((hideAge<45?'Не дай им подойти':'Продержись · '+Math.ceil(105-hideAge)+' с')+'　'+catches+'/3'+'　C — присесть')
 interactYard()
 for(let x=7;x<84;x+=14)spot(x,-7.12,2.5,'спрятаться в подъезде',()=>{lastDoor=x;change('stairs');zone='step';move(175,1.8);face(175,0);pitch=-.27;play('hinge')})
 for(let i of hunters){
 let g=guys[i],r=range(g),u=g.userData,observed=aimed(g),can=time>safe&&clearPath(g.position.x,g.position.z,position.x,position.z,true)
 let flash=i===1&&Math.floor(age)%12===8
 if(flash&&can&&r<12){event('flash'+Math.floor(age),()=>{pulse();play('metal');hunters.forEach(k=>seen[k]=Math.min(100,seen[k]+18))})}
 seen[i]=clamp(seen[i]+dt*(can&&r<16?(17-r)*(position.y<1.3?1.45:2.9)*(light?1.7:1):-19),0,100)
 if(seen[i]>=100&&!u.rush){u.rush=true;play('shock');say(['Пеп — А ТЫ КУДА?!','Гусь — Снято!','Костян — ICH HABE DICH GEFUNDEN!','','Лёха — Сань, брат!'][i],1.7)}
 if(seen[i]<58)u.rush=false
 if(can&&r<16){u.last=[position.x,position.z]}
 if(i===0&&observed){g.userData.stride=0;continue}
 const target=u.last&&seen[i]>8?u.last:[clamp(position.x+8*sin(i+time*.19),1,94),position.x>75?clamp(position.z+6*cos(i+time*.17),0,50):1+i]
 walkTo(g,...target,u.rush?6.7:seen[i]>35?2.55:1.31)
 if(r<1.12&&u.rush&&can)return caught(i)
 }
 meters(hunters.map(i=>crew[i]),hunters.map(i=>seen[i]),[100,100,100,100])
 if(position.z>14){rotation=2;event('second',()=>{play('shock');say('Костян — Сань, ты чего? Мы же с тобой со школы знакомы…')})}
}
function nightmareTick(){
 switch(mode){
 case 'hunt':{
 let g=guys[3],[x,z]=stages[chaseIndex]
 point('Найди Саню · '+(chaseIndex<2?'вдоль забора':'во втором дворе'))
 if(age>6&&walkTo(g,x,z,6.37,.48)){
 g.rotation.y+=angle(g)*Math.min(1,dt*4);g.userData.peek=true
 if(range(g)<4.4){g.userData.peek=false
 if(++chaseIndex===stages.length)return returnBench()
 say(['','Саня — Не снимай меня.','Лёха — САНЬ, НУ ХОРОШ УЖЕ!','Саня — Я в Эмиратах буду одеждой заниматься…','Гусь — Миш, он у качелей!'][chaseIndex])
 }
 }
 if(age>9)for(let i of hunters)walkTo(guys[i],g.position.x-2+sin(i)*2,g.position.z-1+cos(i),3.48)
 break}
 case 'talk':point('');if(age>19.5)$('shade').style.opacity=1;if(age>21)nightmare();break
 case 'wake':point(age>5?'Уходи':'');if(age>4)event('same',()=>say('Все — Знакомы.'));if(age>5)pick('встать',hiding);break
 case 'hide':stalk();break
 case 'stairs':
 point('Топот этажом ниже…');pick('выйти во двор',()=>{zone='street';move(lastDoor,-5.7);face(lastDoor,0);hiding();move(lastDoor,-5.7)})
 if(age>2&&time>stepAt){stepAt=time+Math.max(.09,.8-age*.085);play('bang',Math.min(.7,age*.075));$('shade').style.opacity=age/11}
 if(age>9){zone='street';move(lastDoor,-5.7);face(lastDoor,0);caught(2)}
 break
 case 'caught':
 point('');if(age>1.43){
 if(finalCatch){change('rest');sanSeat();line('Костян — Сань, ну всё. Успокоился?','Саня — Да…','Гусь — Воды ему дайте.','Женщина — Саша. Иди сюда.','Женщина — Быстрее, пока они не смотрят.')}
 else{const x=position.x,z=position.z;hiding();move(x,z);place(guys[catchBy],x,z,pi,'up')}
 }break
 case 'rest':
 point('');if(age>9){nurse.visible=true;hunters.forEach(i=>guys[i].rotation.y=.52)}
 if(age>12)pick('тихо встать',()=>{change('run');move(25,7);face(33,10);play('hinge')})
 break
 case 'run':
 point(through?'По тропинке к лаборатории':'Найди пролом в чёрном заборе')
 if(!through)spot(33,10,2.5,'пролезть через дыру',()=>{through=true;move(33,10.72,1.03);face(33,50);play('metal')})
 if(time>=pushUntil&&!through&&(position.x>30||age>7)){event('where',()=>say('Костян — А САНЯ ГДЕ?!'));hunters.forEach(i=>walkTo(guys[i],position.x,position.z,4.45,1.1))}
 if(time>=pushUntil&&through)hunters.forEach((i,j)=>{
 const g=guys[i],p=g.position
 if(p.z<9.21)walkTo(g,33,9.43,5.25,.12)
 else if(p.z<11){p.x=33;p.z+=dt*3.9;g.rotation.y=0;g.userData.stride=1}
 else walkTo(g,33+(j-1.5)*.49,Math.min(49,Math.max(11.5,position.z-.34-j*.18)),4.9,.28)
 })
 if(time>=pushUntil&&(through||age>7||position.x>30)){
 const i=hunters.find(k=>range(guys[k])<1.17&&(!through||guys[k].position.z>10))
 if(i!==undefined){
 const p=guys[i].position,dir=V(p.x-position.x,0,p.z-position.z).normalize()
 if(!dir.lengthSq())dir.z=-1
 for(let k=0;k<16;k++){
 const next=p.clone().addScaledVector(dir,.1)
 if(blocked(next.x,next.z,.15))break
 p.copy(next)
 }
 pushUntil=time+2;hunters.forEach(k=>guys[k].userData.stride=0)
 big('БЕГИ',2);play('bang');pulse('#ffffff44')
 }
 }
 if(position.z>48.5&&Math.abs(position.x-33)<1.9){change('lab');zone='lab';move(144,6.7);face(144,-7);play('bang');line('Женщина — Здесь они тебя не достанут.','Женщина — Посиди пока с мальчиками. Я тебя позову.','Пеп — А чё он такой большой?','Гусь — Не знаю.')}
 break
 case 'lab':
 lastPrint.check(141.783,-4.12)
 point(met.size===5&&!lastPrint.found?'Найди снимок на левой стене у конца коридора':'Детская лаборатория　·　Узнай ребят '+met.size+'/5')
 kids.forEach((g,i)=>{
 let k=[2,0,1,4,3][i],p=g.getWorldPosition(V())
 if(!met.has(i))spot(p.x,p.z,2.2,'узнать · '+crew[k],()=>{met.add(i);queue.length=0;say(['Костян — А ты опять обзываться будешь?','Пеп — Саша, подвинься!','Гусь — Помнишь, мы вместе в школу шли?','Лёха — А мы тебя здесь ждали.','Маленький Саня — Ты тоже боишься, что они тебя не узнают?'][i],4);if(met.size===5)line('Женщина — Саша, следующий. Кабинет номер четыре.')},.04)
 })
 if(lastPrint.found&&met.size===5)spot(144,-7.81,2.3,'открыть кабинет № 04',()=>{change('void');zone='void';season(true);move(64,2);face(64,6);bg('birds');line('Гусь — Стойте, я не готов!','Пеп — Да фоткай уже, блять!','Костян — Саня, убери руку, сука!')})
 break
 case 'void':point('Беседка');spot(64,6,3,'взять телефон',()=>open6('<p>Ты их узнаёшь?</p><img src="'+summerShot+'"><br>',[['Да',()=>{close6();ending()}]]));break
 }
}
const met=new Set()
let lastDoor=7

const bottle=group(yard,23.49,.033,7.89)
honeyBottle(bottle,true).rotation.y=pi
const stuff6=group(yard)
for(let [x,z,r] of [[22.26,7.86,.24],[23.58,8.21,-.12],[25.16,7.84,.12],[25.41,7.62,-.54]]){
 const row=group(stuff6,x,.029,z);row.rotation.y=r
 if(x!==23.58){
 rod(row,[0,0,0],[0,.175,0],.037,0x354223)
 rod(row,[0,.175,0],[0,.22,0],.037,0x354223,.017)
 rod(row,[0,.22,0],[0,.285,0],.017,0x354223)
 rod(row,[0,.045,0],[0,.126,0],.038,0xc0ad67)
 }
 rod(row,[.116,0,.108],[.116,.114,.108],.029,white,.045)
 shadow(row,0,0,.6,.51)
}
for(let s of [-1,1]){
 let snack=group(stuff6,24+s*1.01,.067,7.57+s*.21)
 snack.rotation.y=s*.77
 egg(snack,0,0,0,.087,.033,.125,s>0?red:navy)
 flat(snack,0,.034,0,.121,.113,label(s>0?'ЧИПСЫ':'СЫР','#e8c457','#572816',49))
}
function ending(){
 change('ending');zone='street';season(false);nurse.visible=false;arrange(false);move(23,6);face(24,8);pulse();bg('wind')
 line('Саня — Костян…','Костян — Ну?','Саня — Да убери ты своё ебало от меня.','Пеп — О, БЛЯТЬ, УЗНАЛ!','Гусь — АХАХАХА!')
}
const school=[
 ['Пеп — Завтра в школу к восьми. Я даже портфель не собрал.','Пеп — Гусь, дай завтра алгебру списать. Я тебе на перемене пирожок возьму.'],
 ['Гусь — У кого инет есть? Я мелодию нашёл.','Гусь — Только вайфай не выключай, а то опять с самого начала передавать.'],
 ['Костян — Первым уроком физра. Форму не забудьте.','Костян — Саня в прошлый раз в моих кедах играл. Я их теперь завязать не могу.'],
 ['Саня — Кость, ты дневник-то от родителей где прячешь?','Саня — Завтра Костян у доски. Я уже ради этого встану.'],
 ['Лёха — Давайте завтра после школы опять сюда.','Лёха — Только в домофон один раз звоните. Бабушка голоса уже выучила.']
]
const gone=()=>guys.every(g=>!g.visible)
let wipe=0
function goodbye(){
 point(!got?'Найди «Старейшину Медовую» на лавочке':gone()?'Можно пойти домой через двор Лёхи':'Проводи пацанов'+(seat?'　·　T — заговорить':'　·　Посмотри вниз, чтобы сесть'))
 if(!got)return
 if(seat==='bench')alone+=dt;else alone=0
 if(alone>=60&&!snow){
 snow=true;wipe=time;queue.length=0;guys.forEach(g=>g.visible=false);say('Миша — Пацаны?..')
 }
 if(snow){
 if(alone>90)event('phone',()=>{tone(690,.75);line('Саня — Миш, а вы где?','Миша — В смысле где?','Саня — Я у беседки стою. Вы скоро?')})
 return
 }
 guys.forEach((g,i)=>{
 if(!g.visible)return
 let depart=20*(i+1)
 if(age<depart){
 if(age>=5+i*14&&dist(24,8)<7)event('school'+i,()=>line(school[i][0]))
 if(age>i*5+1)event('lastBeer'+i,()=>Object.assign(g.userData,{strong:false,pourTime:time,untilSip:time+17.5}))
 return
 }
 event('bye'+i,()=>line(['Пеп — Всё, завтра на большой перемене.','Гусь — Я диски завтра принесу!','Костян — Всё, я погнал.','Саня — До завтра.','Лёха — Давай тогда. Завтра спишемся.'][i]))
 if(walkTo(g,i===4?-4:96,i===4?1:0,2.65))g.visible=false
 })
}
function finish(){
 if(location.hash==='#fromMenu'){location.assign('../index.html#afterYard');return}
 open6('<small>06　/　ДВОР ЛЁХИ</small><h1>Завтра выйдешь?</h1>',[...(location.pathname.endsWith('/outputs/Dvor-Music.html')?[['Вернуться в подвал',()=>location.assign('../5-minutes-back/game/index.html#afterYard')]]:[]),['С начала',()=>location.reload()],['Посидеть ещё',close6]])}
function movement(){
 if(seat||['talk','rest','wake','caught'].includes(mode))return
 const crouch=duck,fast=keys.has('ShiftLeft')||keys.has('ShiftRight')
 let dx=+keys.has('KeyD')-keys.has('KeyA'),dz=+keys.has('KeyW')-keys.has('KeyS'),len=Math.hypot(dx,dz)
 const v=dt*(time<dodge?8:crouch?1.83:through&&mode==='run'?(fast?3.96:3.26):fast?5.08:3.98)/(len||1)
 let u=position.x+(dx*cos(yaw)-dz*sin(yaw))*v,w=position.z-(dz*cos(yaw)+dx*sin(yaw))*v
 if(!blocked(u,position.z))position.x=u
 if(!blocked(position.x,w))position.z=w
 position.y=T.MathUtils.lerp(position.y,(crouch?1.06:1.69)+(len?.024*sin(time*11):0),Math.min(1,dt*11))
 if(len&&time>stepAt){stepAt=time+(fast?.36:.49);const s=play('walk',.13);setTimeout(()=>s.pause(),350)}
}
function tick(t){
 dt=Math.max(.0001,Math.min(.08,t));time+=dt;age+=dt;action=null
 if(time>=until){$('sub').textContent='';speaker=-1;if(queue.length)say(queue.shift(),2.89)}
 if(time>=tagEnd)$('tag').textContent=''
 if(mode==='fade'){
 if(age>.85){autumnStart();move(61,2.7);face(64,6);pulse('#161314')}
 return
 }
 movement()
 if(['summer','party','ending','timer'].includes(mode)){yardStory();if(mode==='ending')goodbye()}
 else if(mode==='fight')fight()
 else nightmareTick()
 scoreTick();service();bottle.visible=mode==='ending'&&!got;stuff6.visible=!warm
 if(photo){point('ЛКМ — снимок　 ПКМ — зум　 R — вспышка '+(flashOn?'✓':'–')+'　 G — галерея');action=null}
 $('hint').textContent=action?'E — '+action.label:''
 cam.rotation.set(pitch+drink*.013*cos(time),yaw,drink*.014*sin(time*.8),'YXZ')
 if(mode==='caught')cam.rotation.x=0
 cam.fov=zoom?32:69;cam.updateProjectionMatrix()
 animateClinicActor(granny);animateClinicActor(nurse)
 guys.forEach(act);speak6();guys.forEach(gesture);drinkers.forEach(g=>{if(g.visible)g.userData.mixer.update(dt)});arms.forEach((g,i)=>{g.visible=mode==='fight'||(i===1&&time<smoking);g.position.y=block?-.11:-.27;g.position.z=-.42-(attack>time&&i?.32:0)})
 shoes.visible=['hide','wake','rest','run','lab','stairs','caught'].includes(mode)
 shoes.rotation.x=-pitch-drink*.013*cos(time);shoes.scale.y=position.y/1.69
 lighting();daily()
}
function render6(){
 if(zone==='street')for(const {g,bounds,limit} of detailBatches){
 g.visible=!laptop||bounds.distanceToPoint(position)<limit
 }
 renderer.render(scene,cam)
}
function frame6(t){let delta=(t-last)/1000;last=t;requestAnimationFrame(frame6);if(!modal){tick(delta);render6();if(photo&&shot>=0&&time>=shot)capture()}}
function press(k){
 if(modal&&screen6.querySelector('.journal,.inspection'))return journalKey(k)
 if(modal){if(mode==='timer'&&summerShot&&screen6.querySelector('img')&&k==='KeyE'){screen6.querySelector('button').click();return}if(mode==='timer'&&screen6.querySelector('img'))return;if(started&&['Escape','Tab','KeyF'].includes(k)){ambient?.play().catch(()=>{});close6()}return}
 if(k==='KeyP'){quality();return}
 if(k==='KeyC'&&!seat){duck=!duck;return}
 if(k==='Escape'){if(photo)cameraOff();else pause();return}
 if(photo){if(k==='KeyR')flashOn=!flashOn;if(k==='KeyG')gallery(album.length-1);if(k==='KeyF')cameraOff();return}
 if(k==='KeyT'&&seat==='bench'&&mode==='ending'&&!gone()){let i=guys.findIndex((g,k)=>g.visible&&age<20*(k+1)&&k>=topic%5);if(i<0)i=guys.findIndex((g,k)=>g.visible&&age<20*(k+1));if(i>=0){topic=i+1;say(school[i][1])}return}
 if(k==='KeyT'&&seat==='bench'&&mode==='party'){chatWith(topic++%5);return}
 if(k==='KeyB'&&mode==='party'&&partyOn&&dist(24,8)<5){bagMenu();return}
 if(k==='KeyE'&&action){const f=action.fn;action=null;f();return}
 if(mode==='fight'){
 if(k==='KeyE')strike('push')
 if(k==='KeyF')strike('kick')
 if(k==='Space'&&time>dodge+.56){dodge=time+.37;if(!keys.size){keys.add('KeyA');setTimeout(()=>keys.delete('KeyA'),340)}}
 if(k==='KeyQ'&&charge>=100){slow=time+4;charge=0;big('ПЯТЬ МИНУТ НАЗАД')}
 if(k==='KeyR'){let i=guys.findIndex(aimed);if(i>=0){guys[i].userData.angry=time+5;say('Миша — '+['Опять команда виновата?','Телефон уронишь!','Скажи что-нибудь по-немецки!','Костян сильнее тебя!','Парковку-то кто охраняет?'][i])}}
 return
 }
 if(mode==='hide'||mode==='stairs'||mode==='hunt'||mode==='run'){if(k==='KeyF')light=!light;return}
 if(!['party','summer','ending'].includes(mode))return
 if(k==='Tab')journal()
 if(k==='KeyF')phone()
 if(k==='KeyH'||k==='KeyC'&&seat){smoking=time+3;cigaretteDraw()}
 if(k==='KeyG')gallery(album.length-1)
 if(mode==='party'&&dist(24,8)<5){if(k==='KeyV')sip();if(k==='KeyX'){drink*=.6;say('Миша — А сухарики ещё есть?')}}
}
window.addEventListener('beforeunload',e=>{if(started&&!modal){e.preventDefault();e.returnValue=true}})
onkeydown=e=>{if(e.code==='Tab'||e.ctrlKey||e.code.startsWith('Control'))e.preventDefault();if(e.repeat)return;press(e.code);if(!modal)keys.add(e.code)}
onkeyup=e=>keys.delete(e.code)
onblur=()=>{if(!modal)pause()}
document.onmousemove=e=>{
 if(modal)return
 if(document.pointerLockElement!==canvas&&!(e.buttons&1))return
 yaw-=e.movementX*.00235
 pitch=clamp(pitch-e.movementY*.00235,-1.47,1.43)
}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onmousedown=e=>{
 if(modal)return
 lock()
 if(photo){if(e.button===2)zoom=!zoom;else if(e.button===0&&shot<0){shot=time+delay;if(delay)big('Таймер · '+delay+' с',delay)}}
 else if(mode==='fight'){if(e.button===2)block=true;else punchAt=time}
}
onmouseup=e=>{if(e.button===2)block=false;else if(!modal&&mode==='fight')strike(time-punchAt>.36?'strong':'fast')}
const ball=egg(yard,56,.19,4,.187,.187,.187,white),ballV=V()
ball.material=tex(painted(c=>{c.fillStyle='#efece3';c.fillRect(0,0,512,512);c.fillStyle='#241e1b';for(let j=0;j<4;j++)for(let i=-1;i<6;i++){c.beginPath();for(let t=0;t<5;t++)c.lineTo(i*102.4+j%2*51+27*sin(t*tau/5),64+j*128+37*cos(t*tau/5));c.fill()}}))
const litter=group(yard,11,.059,.3)
rod(litter,[-.17,0,0],[.1,0,0],.052,0x325b35);rod(litter,[.1,0,0],[.21,0,0],.023,0x325b35)
let wingNext=0;const pigeons=Array.from({length:8},(_,i)=>{
 const g=group(yard,65+R()*16,0,11+R()*24)
 egg(g,0,.134,0,.1,.078,.164,0x636276);egg(g,0,.196,.137,.063,.071,.06,0x414555)
 box(g,0,.185,.21,.03,.021,.047,0xbb7534)
 for(let s of [-1,1])box(g,s*.035,.05,0,.012,.09,.015,red)
 g.rotation.y=i;return g
})
const lightSpill=tex(painted(c=>{let v=c.createRadialGradient(256,256,1,256,256,256);v.addColorStop(0,'#ffd9a3ed');v.addColorStop(.14,'#ffc58c50');v.addColorStop(1,'#ffb76500');c.fillStyle=v;c.fillRect(0,0,512,512)}))
const halos=lamps.map(([x,y,z])=>{let sp=new T.Sprite(new T.SpriteMaterial({map:lightSpill.map,depthWrite:false,transparent:true,blending:T.AdditiveBlending}));sp.scale.set(4,4,1);sp.position.set(x,y+.28,z-1);yard.add(sp);return sp})
const figure=npc(27,8.48,0x15141c);figure.visible=false
const extraMan=npc(33,8,0x112234);extraMan.visible=false
const kidSpots=kids.slice(0,4).map((g,j)=>{let o=g.clone();carousel.add(o);o.position.set(.9*sin(j*pi/2),.2,.9*cos(j*pi/2));o.rotation.y=j*pi/2;o.visible=false;return o})
const legs6=group(yard,91,0,32)
for(let s of [-1,1]){box(legs6,.65,.131,s*.14,1.3,.178,.168,white);egg(legs6,0,.192,s*.14,.12,.19,.099,white)}
const labIllusion=group(yard,33,1.2,50.2)
kids.slice(0,4).forEach((g,i)=>{const o=g.clone();labIllusion.add(o);o.position.x=(i-2)*3;o.position.z=0;o.rotation.y=pi})
const sprintCar=group(yard,88,0,39)
for(let i=0;i<9;i++){
 let k=kids[i%4].clone();sprintCar.add(k);k.position.set(R()*3-1.5,0,R()*4-2);k.rotation.y=-pi/2
}
const foeLights=new T.PointLight(0xffefd5,0,8);sprintCar.add(foeLights);foeLights.position.set(-1.7,2,0)
const firstPersonKick=group(cam,.15,-.48,-.41)
rod(firstPersonKick,[0,-.29,.35],[0,.1,-.4],.11,0x313236,.07)
egg(firstPersonKick,0,.18,-.43,.091,.175,.1,coal)
const stick=group(arms[1],0,.052,-.077)
rod(stick,[0,0,0],[-.139,0,0],.007,white);egg(stick,-.139,0,0,.008,.008,.008,glow(0xfe6521))
const smokeCloud=Array.from({length:9},(_,i)=>egg(stick,-.14,0,0,.02,.02,.02,new T.MeshBasicMaterial({transparent:true,opacity:.08,depthWrite:false})))
const pack=group(yard,23.5,.085,7.88);box(pack,0,0,0,.119,.162,.055,red);plane(pack,0,.026,-.031,.109,.056,label('ЯВА','#b91c14','white',88),pi)
let cameraSpoof=false,secretTimer=0
const hood=mesh(yard,new T.RingGeometry(.128,.16,48),new T.MeshBasicMaterial({color:0xffe6a1,transparent:true,side:T.DoubleSide}),55.76,.94,2.32)
hood.rotation.x=-pi/2;hood.visible=false
const glint=new T.PointLight(0xffdf83,0,1.3);glint.position.set(55.76,1.1,2.32);yard.add(glint)
let ballMate=-1,lastKick=-20,returning=false,byPlayer=false,glare=-1,alarmUntil=0
const alarmLight=new T.PointLight(0xff8a13,0,4);yard.add(alarmLight)
function kickBall(){
 lastKick=time;byPlayer=true;returning=false
 ballV.set(-sin(yaw)*10,4.35,-cos(yaw)*10);play('kick',.65)
}
function courtExtras(){
 hood.visible=mode==='summer'&&startedSummer&&firstPrint.found&&age>=120
 hood.material.opacity=.65+.26*sin(time*4)
 glint.intensity=hood.visible?.38*hood.material.opacity:0
 const dazzled=light&&['summer','party','ending'].includes(mode)?guys.findIndex(g=>{
 if(!g.visible||range(g)>7)return false
 const v=g.userData.h.getWorldPosition(V()).sub(position);v.y+=.05
 return v.normalize().dot(cam.getWorldDirection(V()))>.992
 }):-1
 if(dazzled!==glare&&dazzled>=0&&time>(guys[dazzled].userData.glareUntil||0)){
 say(['Пеп — Миш, выключай, я уже пятна вижу!','Гусь — А можно без допроса, товарищ майор?','Костян — У меня от очков обратно тебе прилетит.','Саня — Костян вон сидит, ему свети.','Лёха — Теперь понял, зачем я ночью в очках?'][dazzled])
 guys[dazzled].userData.glareUntil=time+9
 }
 glare=dazzled
 alarmLight.intensity=time<alarmUntil&&sin(time*17)>0?4:0

 if(mode!=='summer')return
 const b=ball.position
 if(ballV.lengthSq()>.003){
 const steps=Math.ceil(dt/.018)
 for(let j=0;j<steps;j++){
 const t=dt/steps,prev=b.clone()
 b.addScaledVector(ballV,t);ball.rotation.x+=t*ballV.length()/.19;ballV.y-=9.81*t
 if(b.y<.19){b.y=.19;ballV.y=Math.abs(ballV.y)*.45;if(ballV.y<.35)ballV.y=0;ballV.multiplyScalar(Math.exp(-3.2*t))}
 const car=b.y<1.55&&parked.find(c=>Math.abs(b.x-c.x)<c.w/2+.15&&Math.abs(b.z-c.z)<c.d/2+.15)
 if(car||b.x<.4||b.x>96||b.z< -7||b.z>9.6){
 if(car&&time>alarmUntil){
 play('alarm',.31);alarmUntil=time+4.7;alarmLight.position.set(prev.x,1.25,prev.z)
 say('Из окна — Эй, футболисты! Вы мне за машину платить будете?!')
 }
 b.copy(prev);ballV.multiplyScalar(-.54);ballV.y=.85;byPlayer=false;break
 }
 if(byPlayer&&b.y<1.68){
 const i=guys.findIndex(g=>g.visible&&Math.hypot(g.position.x-b.x,g.position.z-b.z)<.56)
 if(i>=0){
 if(ballMate>=0&&i!==ballMate)resit(ballMate)
 ballMate=i;byPlayer=false
 const g=guys[i];g.position.x=61.86;g.userData.pose='up'
 say(['Пеп — Ты чё, по мне пристреливаешься?! Лови!','Гусь — Нормально! Теперь ты в воротах!','Костян — Сейчас с разворота обратно получишь!','Саня — Миш, ну всё. Сам напросился.','Лёха — Очки разобьёшь! Держи пас.'][i])
 b.set(61.15,.19,g.position.z);ballV.set(0,0,0);break
 }
 }else if(range(ball)<.53){ballV.set(0,0,0);b.y=.19;play('bang',.1);break}
 }
 }
 if(ballMate<0)return
 const g=guys[ballMate],d=g.userData
 if(time-lastKick>=10){
 const z=summerPlaces[ballMate][1]
 if(d.atHut||walkTo(g,61.86,z,3.8,.34)||time-lastKick>15){d.atHut=true
 const i=ballMate
 g.position.lerp(V(summerPlaces[i][0],0,z),Math.min(1,dt*6))
 d.stride=1
 if(g.position.x>summerPlaces[i][0]-.13||time-lastKick>16){resit(i);ballMate=-1}
 }
 }else if(!returning&&b.y<.64&&walkTo(g,b.x,b.z,4.7,.88)){
 g.rotation.y=Math.atan2(position.x-b.x,position.z-b.z)
 ballV.set(position.x-b.x,0,position.z-b.z).normalize().multiplyScalar(9.2);ballV.y=3.98
 play('bang',.18);byPlayer=false;returning=true;d.pass=time+.45
 }
}
function resit(i){
 const g=guys[i];g.userData.atHut=false;place(g,...summerPlaces[i],i<3?pi:0,'sit');g.userData.stride=0
}
function daily(){
 const haunting=mode==='hide'
 pack.visible=bonus&&!warm&&!got
 figure.visible=photo&&!warm&&evening>156&&album.length%3===1
 legs6.visible=haunting&&position.y>1.3;labIllusion.visible=haunting
 kidSpots.forEach(g=>g.visible=haunting&&position.z>17&&Math.floor(age/6)%2===0)
 sprintCar.visible=haunting&&position.z>33&&Math.floor(age)%9===3
 if(sprintCar.visible){foeLights.intensity=55;event('beep'+Math.floor(age/9),()=>tone(421,.76))}
 
 for(let g of pigeons){
 const d=g.userData
 if(!d.flight&&range(g)<2.6){if(time>wingNext){play('flap',.23);wingNext=time+2.5}d.flight=time;d.origin=g.position.clone()}
 if(d.flight){const t=clamp((time-d.flight)/3.2,0,1)
 g.position.copy(d.origin);g.position.y+=sin(t*pi)*2.6;g.position.x+=t*(d.origin.x>80?-4:4);g.position.z+=t*(d.origin.z>30?-4:4)
 if(t===1)d.flight=0}
 }
 if(edik.visible){
 const d=edik.userData;d.play(d.walking?'Walk':'Idle');d.mixer.update(dt)
 for(const l of d.limbs){l.arm.rotation.x=-edik.rotation.z;l.lower.rotation.x=0}
 }
 for(let h of halos)h.material.opacity=warm?.03:mode==='party'||mode==='ending'?clamp(evening/840,0,.24):0
 if(mode==='party'&&evening>148&&dist(24,8)<6&&album.length&& !cameraSpoof&&!photo){
 cameraSpoof=true
 extraMan.visible=true;extraMan.position.copy(position);extraMan.position.y=0;extraMan.rotation.y=yaw+pi
 const pos=position.clone(),quat=cam.quaternion.clone()
 move(27,12.54,1.9);cam.lookAt(pos.x,1,pos.z);renderer.render(scene,cam)
 album.push({id:Date.now(),date:'10.2019',src:canvas.toDataURL('image/jpeg',.65)})
 position.copy(pos);cam.quaternion.copy(quat);extraMan.visible=false;tone(1050)
 }
 if(!seat&&warm&&mode==='summer'){

 spot(litter.position.x,litter.position.z,2,'пнуть бутылку',()=>{litter.position.x-=sin(yaw)*1.4;litter.position.z-=cos(yaw)*1.4;litter.rotation.y+=2;play('metal')})
 for(let i=0;i<6;i++)spot(7+14*i,-7.43,2.28,'позвонить в квартиру',()=>{tone(530,.67);say(i%2?'— Кого там ещё?':'— Ошиблись квартирой!')})
 }
 courtExtras()
 firstPersonKick.visible=mode==='fight'&&kick&&time<attack
 firstPersonKick.rotation.x=-.8+1.23*sin((attack-time)*pi/.6)
 stick.visible=smoking>time&&mode!=='fight'
 if(stick.visible)smokeCloud.forEach((g,i)=>{let u=(time*1.2+i*.11)%1;g.position.y=.45*u;g.position.x=-.14+.025*sin(i+time);g.scale.setScalar(.009+.04*u)})
 if(mode==='fight'){
 let u=sin(clamp((attack-time)/.39,0,1)*pi)
 arms[1].position.y+=!kick?.17*u:0
 for(let [i,g] of guys.entries())if(g.userData.spin&&g.userData.until>time)g.rotation.y+=sin((g.userData.until-time)*pi/.54)*pi
 }
 if(mode==='run'&&pushUntil-time>1.46)for(const arm of arms){arm.visible=true;arm.position.z=-.42-.27*sin((pushUntil-time-1.46)*pi/.54);arm.position.y=-.14}
 if(wipe&&time-wipe<1.6){
 const t=(time-wipe)/1.6
 const hand=arms[1];hand.visible=true;hand.position.set(.27-.55*t,-.28+.32*sin(pi*t),-.32)
 }else arms[1].position.x=.23
}

function preview6(stage){
 start()
 move(55.76,2.32,1.08);cam.lookAt(61.78,1.09,6.03);render6()
 summerShot=canvas.toDataURL('image/jpeg',.9)
 album.push({id:Date.now(),date:'07.2016',src:summerShot})
 autumnStart();move(24,5.6);face(24,8)
 if(stage===0)return
 partyOn=true;evening=stage<3?90:181
 if(stage===1)offer()
 if(stage===2)fightStart(true)
 if(stage===3)huntStart()
 if(stage===4)nightmare()
 if(stage===5){change('lab');zone='lab';move(144,6.7);face(144,-7)}
 if(stage===6)ending()
}
function episodes(){
 open6('<small>06 / ПРОБНЫЙ ЗАПУСК</small><p>Начать с эпизода</p>',[
 ...['Осень','Махач','Бабушка','Погоня','За Саню','Лаборатория','Финал'].map((name,i)=>[name,()=>preview6(i)]),
 ['С самого начала',start]])
}
window.addEventListener('load',()=>{if(!started)render6()})
pourBottle.visible=pourCup.visible=stream.visible=bag.visible=bottle.visible=stuff6.visible=false
let last=0
move(56,0);face(64,6);season(true);arrange(true);lighting();render6()
open6('<small>06　/　ЧЕЛЯБИНСК　/　2016 — 2020</small><h1>Двор Лёхи</h1><p>WASD — идти　 Shift — бег　 E — действие　 F — телефон<br>Tab — журнал　 H — курить　 C — присесть　 P — графика　 V — выпить　 X — закусить</p>',[['Выйти на часик',start],['Выбрать эпизод',episodes]])
requestAnimationFrame(frame6)

