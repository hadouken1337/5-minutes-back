const script8=[
'Миш, помоги дрова принести.|Ты ебанулся? Я тут сам щас сварюсь.|А ты нахуя без?|ВЫ ЧЁ, ЕБАНУЛИСЬ, НАХУЙ?!|Миш, а ты там про меня чё в своей игре понаделал?|Смотри мне, бля. Я тебя знаю.|Пошли за дом, покажу кое-чё.|Миш, а ты когда-нибудь думал, что мне нихуя не смешно?|Да забей. Иди, я щас подойду.|ВЫ МЕНЯ ВСЕ УЖЕ ЗАЕБАЛИ, НАХУЙ!|А ЧЁ ВЫ НЕ СМЕЁТЕСЬ-ТО?!|НУ ДАВАЙТЕ, ПОШУТИТЕ ЕЩЁ!|Я, БЛЯТЬ, ВАС ДРУЗЬЯМИ СЧИТАЛ!|Мишань… Ну куда ты убежал-то?|Я же знаю, что ты здесь.|Ты же сам всё это придумал.|Миш, а ты этот момент тоже в игру вставишь?|Чё, интересный уровень получается?|А сохраниться ты успел?|Давай я теперь про тебя игру сделаю.|Ты мне хоть одну нормальную концовку придумал?|Миш, выходи. Я больше не обижаюсь.|Да я прикалываюсь, блять. Как вы любите.|Тебе смешно было меня в дурку отправлять?!|А суд ты нахуя придумал, Миша?!|Ты хоть представляешь, каково мне было там?!|Я ЭТУ ХУЙНЮ КАЖДУЮ НОЧЬ ВИЖУ!|Ты пять минут поиграл и вышел. А я там остался.|Ты же сам сказал, что видел всё моими глазами.|Ну и чё, Миш? Понравилось быть мной?|Во, бля. Наконец-то нормальную поставил.|Ну чё, Пеп, го раскумар?!|Андрюх, ну ты-то чё? Мы же с тобой нормально общались…|А-а-а… Вот ты где.|Чё, Сань, опять белка? А если в этот раз нет?|А ТЕБЯ, БЛЯТЬ, ОТПУСТИЛО?!|Серый, ну скажи хоть что-нибудь, блять…|Ты меня даже молча заебал.|Миш, помнишь, ты говорил, что хочешь всех нас снова собрать?|Ну вот. Собрал.|А теперь придумай, как нас обратно вернуть.|Миш, а если я не хочу, чтобы ты меня возвращал?|Миш, ты нормально?|Мишань, положи топор.|МИША, БЛЯТЬ!|Ебать тебя перекрыло, конечно.|Да вон они, шашлык жрут.|[смех]||[крик]',
'Костян, ты нахуя в шлеме?|Да нормально всё, увидишь.|Ты про чё?|А пацаны где?|Костян, ты чё творишь, блять?!|Пацаны, съёбываем нахуй!|Тихо, тихо, блять…|Андрюх, выключи телефон!|Господи, что за пиздец…|Не может быть… Это не я…|||[нервный смех]',
'Да подуй ты на него нормально.|Миш, принеси розжиг, а то этот долбаёб до утра будет разжигать.|Всё, снимай, щас сгорит нахуй.|Костян, братан, ты чё творишь-то, блять?|Костян, успокойся, нахуй!|[крик]',
'Да иди ты нахуй, сам дуй.|Миш, мясо в холодильнике, принеси.|О, всё, пошло, пошло!|Под стол, блять, быстро!|Тихо, он сюда идёт…|Бля, бля, бля…|[крик]',
'Мишань, принеси удлинитель со второго этажа.|Ну чё, какую ставим?|Миш, бля, ты заебал. Я тут диджей или ты?|Щас будет разъёб!|Костян, ты чё?|МИША, БЕГИ НАХУЙ!|[крик]',
'Мишань, давай на сотку, что ты ни одной не собьёшь.|Хорош, ёпта!|Ахахах, ну ты и косой, блять.|Всё, с тебя сотка.|Миш, это же белка, да?|Это же нас просто кроет?|Костян, не надо, пожалуйста!|[крик]',
'Миш, смотри щас, только Костяну не говори.|Да это соседи, бля.|Давай ещё одну, последнюю.|Бля, Костян, ты откуда это взял вообще?|Да ну нахуй, я эту хуйню больше в жизни не буду.|Костян, тебя отпустит, успокойся!|Миш… помоги…|[крик]',
'Миш, соль принеси с кухни.|На, огурчик ёбни.|Да нормально, я их нахуй никогда не мою.|Миш, съёбывай отсюда. Я его задержу.|Костян, положи топор, блять!|[крик]',
'Давайте фоткаться, долбоёбы!|Серый, убери палец, блять.|Всё, заебись получилось.|Алло, полиция?! У нас тут человека убили!|Адрес?! Миш, какой тут адрес?!|[крик]'
].map(s=>s.split('|'))

function dachaStory(ch,cast,doors,house,weave5,clear8,fire){
 const scene=ch.scene,people=Object.values(cast),[K,P,A,G,S,D,Z,N,R]=people,roles=[K,null,P,A,G,S,D,Z,N]
 const names=['Костян','Миша','Пеп','Андрюха','Гусь','Саня','Дэк','Зёма','Нагец']
 const homes=[[-9.82,-8.07],[-5.65,7.63],[-4.34,7.4],[-1.11,9.21],[-10.7,8.95],[-6.43,9.3],[1.3,-3.18],[-5.72,10.82],[-3.1,10]]
 function place(p,x,z,y=0,a=0){p.root.position.set(x,y,z);p.root.rotation.set(0,a,0);p.root.visible=true;p.dead=false}
 function reset(){people.forEach((p,i)=>place(p,...homes[i]))}
 reset()
 ch.people=cast
 const distance=(x,z)=>Math.hypot(x-eye[0],z-eye[2])
 const dark=0x262528,wood=0x905738,green=0x435f32
 const props=group(scene,0,0,0)
 const box=(x,y,z,w,h,d,m=wood)=>cube(props,x,y,z,w,h,d,m)
 const post=(x,z,w,d,h)=>{
 box(x,h,z,w,.06,d)
 for(const i of [-1,1])for(const j of [-1,1])box(x+i*(w/2-.06),h/2,z+j*(d/2-.06),.06,h,.06,dark)}
 post(-5,7,.99,.43,.74)
 const coal=box(-5,.78,7,.94,.06,.36,0x211c1a)
 for(let s of [-1,1]){
 box(-5,.84,7+s*.214,1,.21,.025,dark);box(-5+s*.48,.84,7,.024,.21,.43,dark)}
 const weaveMeat=weave5('#aa5937','#542a1b','wood')
 const meat=group(props,-5,.93,7)
 for(let i=0;i<7;i++){
 const x=i*.124-.37
 rod(meat,[x,0,-.28],[x,0,.37],.009,0xcacacf)
 mesh(meat,new T.TorusGeometry(.026,.006,6,14),0xbfc4c6,x,0,.39).rotation.x=1.57
 for(let j=0;j<4;j++){
 const piece=mesh(meat,new T.DodecahedronGeometry(.064,0),weaveMeat,x,.014,-.15+j*.1)
 piece.scale.set(.87,.75,.98);piece.rotation.set(i,j,i*j)
 cube(meat,x,.015,-.106+j*.1,.081,.059,.009,j%2?0xa58057:0x732f19).rotation.z=i
 }}
 meat.visible=false
 post(-1.22,8.55,1.49,.62,.82)
 box(-1.22,.87,8.55,.47,.03,.32,dark)
 box(-1.22,1.027,8.409,.47,.309,.023,dark).rotation.x=-.14
 const screen=box(-1.22,1.03,8.43,.44,.28,.009,new T.MeshBasicMaterial({color:0x182338}))
 for(let i=0;i<21;i++)box(-1.416+i*.019,.968,8.46,.013,.012+i%7*.019,.004,new T.MeshBasicMaterial({color:i%3?0x4ca196:0xd67450}))
 for(let d of [-1,1]){
 let x=-1.22+d*.54
 box(x,1.055,8.52,.263,.421,.24,dark)
 for(let y of [.991,1.181])rod(props,[x,y,8.632],[x,y,8.663],y>1?.049:.096,0x111215)}
 const extension=box(7.84,3.015,10.58,.41,.13,.14,0xffefcf)
 for(let i=0;i<4;i++)extension.add(mesh(new T.Group(),new T.CylinderGeometry(.036,.036,.01,12),dark,i*.088-.13,.065,0))
 const salt=rod(props,[2.32,.92,5.63],[2.32,1.06,5.63],.047,0xe6e1d4)
 const logs=group(props,-9.41,0,-4.58)
 for(let i=0;i<9;i++)rod(logs,[-.34,.068+.12*Math.floor(i/3),i%3*.15],[.34,.068+.12*Math.floor(i/3),i%3*.15],.073,wood)
 const fuel=rod(props,[-5.8,0,6.65],[-5.8,.312,6.65],.083,0xec9228,.049)
 const bucket=rod(props,[-1.53,0,12.92],[-1.53,.34,12.92],.131,0x889da7,.18)
 const broom=group(props,-10.65,.85,-9.31)
 for(let i=-5;i<6;i++)egg(broom,i*.019,.1,0,.041,.199,.058,green).rotation.z=-i*.084
 rod(broom,[0,-.226,0],[0,.05,0],.024,wood)
 const targets=[]
 const ceramics=weave5('#aa5935','#734429','wood')
 targets.push(...ch.gardenPots)
 const axe=group(K.at('HandR'),0,-.048,0)
 rod(axe,[0,0,-.146],[0,0,.52],.021,wood);cube(axe,0,.034,.46,.081,.21,.15,0x525554)
 cube(axe,0,-.087,.46,.034,.05,.193,0xb0a897);axe.visible=false
 const photos=partyPhotos.map((url,i)=>{
 const p=sheet(props,i?7.3:-1.55,i?.915:.97,i?-10.72:8.77,.22,.175,url)
 p.rotation.y=i?0:.15;p.visible=!i;return p})
 const bag8=group(props,7.84,.968,-9.85)
 const foil=new T.MeshStandardMaterial({color:0xbab9c1,metalness:.43,roughness:.42,side:T.DoubleSide})
 const print8=new T.TextureLoader().load('data:image/jpeg;base64,@@bag.jpg@@')
 print8.colorSpace=T.SRGBColorSpace;print8.offset.set(.125,.057);print8.repeat.set(.754,.876)
 const front8=foil.clone();front8.map=print8;front8.metalness=.13
 for(const sign of [-1,1])patch3(bag8,sign>0?front8:foil,24,24,(u,v)=>{
 const bulge=sin(Math.PI*u)*sin(Math.PI*v)
 return [(u-.5)*.123,(v-.5)*.153,sign*(.001+.014*bulge+.0014*sin(u*33+v*17)*bulge)]
 })
 for(const sign of [-1,1])for(let n=0;n<3;n++)cube(bag8,0,sign*(.071+n*.0024),0,.124,.0019,.0038,foil)

 post(7.48,-9.92,.91,.39,.825);bag8.visible=false
 const phone=box(7.24,.873,-9.88,.085,.014,.169,dark)
 const book8=Object.assign(diary47,{active:true,bits:3,syringe:true,page:7,zoom:-1})
 const originalSpread=book8.spread,originalKey=book8.key
 let collected=0,helmet=false
 const labels=[['Зимой тоже собирались.','Даже без повода.'],['У мангала всегда','хватало советчиков.']]
 book8.key=function(k){if(mode==='play'&&k==='Tab'){this.spread(7);return true}return originalKey.call(this,k)}
 book8.spread=function(n){
 n=(n+8)%8
 if(n!==7)return originalSpread.call(this,n)
 this.page=7;this.zoom=-1;rustle()
 this.labels=labels.map(l=>l.join(' '));this.entries=partyPhotos.map((s,i)=>collected&(1<<i)?s:null)
 const base=book(),head=base.indexOf('01 / ПОДВАЛ'),tail=base.indexOf('<g clip-path="url(#cut)">',head)
 const prints=this.entries.map((s,i)=>'<g transform="translate('+(i?'295 322':'74 117')+') rotate('+(i?4:-4)+' 105 98)">'+(s?journalPrint(s,labels[i]):'<rect width="211" height="196" fill="none" stroke="#67472f" stroke-dasharray="6 4"/>')+'</g>').join('')
 const icon=helmet?'<g transform="translate(812 260)" stroke="#272b20" fill="#596044" stroke-width="5"><path d="M-112 65Q-149 -136 0 -134Q132 -132 105 95L70 124L54 -13Q-18 -38 -62 -7L-77 108Z"/>'+[-2,-1,0,1,2].map(i=>'<rect x="'+(i*38-14)+'" y="-128" width="31" height="95" rx="14"/>').join('')+'<circle cx="92" cy="58" r="48"/><circle cx="92" cy="58" r="34" fill="#323527"/><path d="M90 95Q30 226 -65 95" fill="none"/></g>':''
 const foot=base.slice(tail).replace(/Фотографии: .\/1/,'Фотографии: '+this.entries.filter(Boolean).length+'/2').replace(/Предметы: .\/1/,'Предметы: '+Number(helmet)+'/1')
 overlay('album',base.slice(0,head)+'08 / ДАЧА КОСТЯНА</text><text x="610" y="88">ПРЕДМЕТ</text></g>'+prints+icon+'<text class="handwriting" text-anchor="middle" x="810" y="463" font-size="32">'+(helmet?'Шлемофон Костяна':'Предмет не найден')+'</text>'+foot)
 panel.querySelector('svg').classList.add('journal')
 }
 const env=typeof Audio!=='undefined'
 let track,breath,voice,speaker,tune=0,queue=[],wait=0,after=null,phase=0,time=0,hit=false,step=0,action,checkpoint,hide=0,trials=0,score=0,ended=false
 const players=new Set()
 ch.pause=()=>players.forEach(a=>a.pause())
 ch.resume=()=>players.forEach(a=>a.play().catch(()=>{}))
 ch.holdBreath=true
 const album=book8.key
 book8.key=function(k){const before=mode,r=album.call(this,k)
 if(before==='play'&&mode==='album')ch.pause()
 if(before!=='play'&&mode==='play')ch.resume()
 return r}
 function stop(a){if(a){a.pause();players.delete(a)}}
 function play8(key,vol,loop=false){
 if(!env||!partyAudio[key])return
 const type=key[0]==='d'?'wav':key==='room'?'mp4':'mpeg'
 const a=new Audio('data:audio/'+type+';base64,'+partyAudio[key])
 a.volume=vol;a.loop=loop;players.add(a);a.onended=()=>players.delete(a);a.play().catch(()=>{});return a}
 function music(n){
  stop(track);tune=n
  const intro=n===6||n===7
  track=n?play8(String(n),.2,!intro):null
  if(track&&ctx){
 const source=ctx.createMediaElementSource(track),pan=ctx.createStereoPanner(),filter=ctx.createBiquadFilter()
 filter.type='lowpass';source.connect(filter);filter.connect(pan);pan.connect(ctx.destination)
 track.spatial={filter,pan}
 }
 if(intro&&track)track.addEventListener('ended',e=>{
   if(track===e.target)music(n===6?7:6)
  },{once:true})
 }
 function breathe(n){stop(breath);breath=n?play8(n,.28,true):null}
 function talk(ids,end){queue=ids.split(' ');after=end;wait=0;nextLine8()}
 let impact8=Infinity
 function nextLine8(){
 if(!queue.length){speaker=null;const done=after;after=null;done?.();return}
 const [id,n]=queue.shift().split('.').map(Number)
 if(phase===10&&id===0&&n===45)impact8=time+.62
 stop(voice);speaker=roles[id];voice=play8('d'+id+'_'+n,.95)
 wait=voice?.src?Math.max(.94,partyAudio['d'+id+'_'+n].length/65000):2
 ch.line(null,names[id]+' — '+script8[id][n-1],wait+.12)
 }
 function stage(n,locked=false){phase=n;time=0;ch.set('дача-'+n,locked);hit=false;action=null}
 const originalDispose=ch.dispose
 ch.dispose=()=>{players.forEach(stop);book8.active=false;book8.spread=originalSpread;book8.key=originalKey;originalDispose()}
 function near(x,z,y=1.58,r=1.68){return distance(x,z)<r&&Math.abs(eye[1]-y)<1.02}
 function hint(text,fn){$('prompt').textContent='E — '+text;action=fn}
 function pick(i){collected|=1<<i;photos[i].visible=false;rustle()
 const card=document.createElement('figure');card.style.cssText='position:fixed;left:4%;top:12%;width:26%;padding:12px;background:#fff2da;color:#332214;text-align:center;transform:rotate(-4deg);font:20px Georgia;pointer-events:none'
 card.innerHTML='<img style="width:100%" src="'+partyPhotos[i]+'">'+labels[i].join(' ')
 document.body.append(card);setTimeout(()=>card.remove(),3900)}

 const tasks=[
 [-1.22,8.55,'Гусь у колонок','Поговорить с Гусём','4.1'],
 [7.84,10.58,'Удлинитель на втором этаже у кресла','Забрать удлинитель','',()=>extension.visible=false,4.48],
 [-1.22,8.55,'Вернись к Гусю','Подключить колонки','4.2',()=>{music(1);screen.material.color.setHex(0x446a81)}],
 [-1.55,8.77,'Фотография у ноутбука','Рассмотреть фотографию','4.4',()=>pick(0)],
 [-9.82,-8.07,'Костян топит баню','Спросить про шлем','1.1 0.3 0.1'],
 [-9.41,-4.58,'Дрова на крыльце бани','Взять дрова','',()=>logs.visible=false],
 [-1.53,12.92,'Ведро у дома рядом со шлангом','Взять воду','',()=>bucket.visible=false],
 [-10.65,-9.31,'Веник у лавки в предбаннике','Взять веник','',()=>broom.visible=false],
 [-9.5,-7.45,'Затопи печь в предбаннике','Подкинуть дров и плеснуть воды','0.2 0.5 1.2 0.6',()=>{fire();fx(2600,1.3,.28)}],
 [-5,7,'Андрюха с Пепом у мангала','Помочь с шашлыком','2.1 3.1 2.2'],
 [-5.8,6.65,'Розжиг рядом с Пепом','Разжечь угли','3.3 3.2',()=>{fuel.visible=false;coal.material.emissive.setHex(0x240c03);fx(320,.8,.42)}],
 [4.41,5.855,'Мясо в холодильнике за диваном','Забрать мясо'],
 [-5,7,'Вернись к мангалу','Разложить шампуры','',()=>meat.visible=true],
 [-5,7,'Подожди, пока подрумянится мясо','Перевернуть шашлык','2.3',()=>meat.rotation.x=Math.PI],
 [1.3,-3.18,'Зёма у грядок за домом','Поговорить с Зёмой','7.1'],
 [2.32,5.63,'Соль на кухонной столешнице','Взять соль','',()=>salt.visible=false],
 [1.3,-3.18,'Отнеси соль Зёме','Взять огурец','7.2 7.3'],
 [-10.7,8.95,'Саня у западного забора','Поспорить на сотку','5.1'],
 [-10.7,8.95,'Камни около Сани','Поднять пять камней','',()=>{stage(1);groundStones.visible=false;faceAt(-7.61,.3,5.51)}],
 [4.54,-1.47,'Дэк за домом','Посмотреть, что у Дэка','6.1'],
 ...[1,2,3].map(i=>[4.54,-1.47,'ЛКМ или E — бросить петарду '+i+'/3','Бросить петарду',i===3?'0.4 6.2':i===2?'6.3':'']),
 [-5.72,10.82,'Нагец собирает компанию','Встать для общего фото','8.1 8.2 8.3',()=>{stage(2,true);partyTime=0;position47(-4,12.4,0,-.15);people.forEach((v,i)=>place(v,-6.22+.56*i,9.3));music(3)}],
 [-4,9.3,'Костян что-то достал','Посмотреть пакетик','6.4 6.5 0.7',()=>{bag8.visible=true;bag8.position.set(-4,1.27,9.68)}],
 [7.44,-9.1,'Костян ждёт в теплице за домом','Сделать затяжку','0.8 1.3 0.9',()=>{stage(3,true);position47(7.43,-8.4,0,-.07);playSample('puff',.8)}]]
 const flash=light47(scene,4.7,1,-1.6,0xffaa44,0,6)
 const red=light47(scene,7,1.4,-9,0x354fff,0,7)
 function goTask(){
 const [, , , ,ids,run]=tasks[step++];time=0;run?.()
 const done=()=>{
 if(step===24){stage(0);people.forEach(v=>v.gx=null)}
 if(step===25){K.goalReached=false;leaving=true;dancing=false}
 if(step===26){stage(4);music(0);bag8.visible=false}}
 if(ids)talk(ids,done);else done()
 }
 ch.clickAction=()=>{
 if(phase===1&&!flight&&wait<=0)launch(false)
 else if(phase===0&&step>=20&&step<=22&&!flight&&!wait)launch(true)
 }
 // Each shot has a refuge, a victim, a direction, an approach and a reaction.
 const scenes=[
 [-2.4,10.45,0,'Проверь колонки',G,-1.34,9.27,'4.5 0.10 4.6','4.7 0.31 1.6'],
 [-.62,13.69,0,'Спрятаться за южным углом дома',P,-5.56,7.71,'2.4 0.32 2.5','2.6 0.11'],
 [2.36,3.98,0,'Залезть с Андрюхой под обеденный стол',A,1.17,3.73,'3.4 3.5 0.33 1.8 3.6 0.34','3.7 0.12'],
 [5.65,7.32,0,'За шторку ванны в санузле',S,6.66,8.02,'5.5 5.6 0.35 5.7','5.8 0.13'],
 [3.28,4.77,2.9,'Спрячься в комнате Костяна',D,3.53,4.28,'6.6 0.36 6.7','6.8'],
 [8.86,12.11,2.9,'Посмотреть через дверь балкона',N,8.89,14.18,'8.4 8.5','8.6 1.9'],
 [10.26,5.04,0,'У подножия лестницы',Z,9.42,5.06,'7.4 7.5','7.6'],
 [-7.54,-8.82,0,'Спрятаться с Серёгой под полком в парной',R,-7.56,-9.8,'0.37 0.38','0.50']]
 const taunts=['','0.14 0.15','0.17 0.18 0.19','0.20 0.21 0.22','0.24 0.25 0.26 0.27','0.28 0.29 0.30','0.16 0.23','0.14 0.15']
 function seek(){
 stage(6);checkpoint=[...eye,yaw,pitch];breathe('run')
 const [x,z,y,,v,u,w]=scenes[hide]
 if(hide===0)people.forEach(o=>o.root.visible=false)
 place(v,u,w,y);place(K,u+.6,w-.46,y);K.root.visible=false
 if(hide===2)place(A,2.77,4.14)
 if(hide===3)place(S,6.88,6.86,.12)
 if(taunts[hide])talk(taunts[hide])
 }
 function faceAt(x,y,z){yaw=Math.atan2(x-eye[0],eye[2]-z);pitch=Math.atan2(y-eye[1],distance(x,z))}
 function refuge(){
 const [x,z,y,,v,u,w,ids]=scenes[hide]
 stage(7,true);stop(voice);queue=[];breathe('room')
 position47(x,z,0,0,y+1.54)
 if(hide===2)position47(1.85,3.52,0,0,.42)
 if(hide===3)position47(5.91,6.77,0,0,.94)
 if(hide===4)position47(3.41,4.95,0,0,3.57)
 if(hide===7){ready=0;position47(-7.11,-8.86,0,0,.27)}
 K.root.visible=true;axe.visible=true
 place(K,u+(hide===7?-.33:.45),w+(hide===7?-.91:-.54),y)
 if(hide===5){
 const door=doors.find(o=>o.y===2.9&&Math.abs(o.x-8.9)<.1&&o.z>13)
 if(door){door.open=true;door.t=1;door.pivot.rotation.y=door.angle+door.swing*Math.PI/2}
 position47(8.86,13.34,0,0,4.48)
 place(N,8.44,14.42,y);place(K,9.31,14.45,y)
 }
 if(hide===4)place(K,3.08,3.67,y)
 if(hide===2){place(A,1.16,3.54,.02,1.57);place(K,1.3,4.94)}
 if(hide===3){
 // Shut the bathroom door behind Kostyan before the curtain moves.
 const door=doors.find(o=>o.y===0&&o.x===7.5&&Math.abs(o.z-7.77)<1.4)
 if(door)door.open=false
 place(S,6.88,6.86,.12);place(K,6.88,7.77);faceAt(6.84,1,7.19)}
 if(hide===5)faceAt(8.87,4.12,14.47);else if(hide===4)faceAt(3.53,4.14,4.28);else if(hide===2)faceAt(1.15,.42,3.55);else if(hide!==3)faceAt(u,y+([4,7].includes(hide)?.48:1.21),w)
 talk(ids,()=>{stage(8,true);if(hide===3)resetBath();else fx(164,.38,.72);talk(scenes[hide][8])})
 }
 function endShot(){
 const [x,z,y,,v,u,w]=scenes[hide]
 fall(v,1);v.dead=true
 K.root.visible=false
 const exit=hide===4?[3.28,4.77]:hide===3?[6.29,7.88]:hide===2?[2.94,4.15]:[x,z]
 position47(...exit,yaw,-.08,y+1.58)
 
 if(++hide<scenes.length)seek()
 else {stage(9);breathe(null);talk('0.39 0.40 0.41');photos[1].visible=true;photos[1].position.set(7.24,1.05,-9.75)}
 }
 function reach(){
 stage(10,true);position47(7.45,-8.45,0,-.49)
 music(0);breathe(null)
 place(K,7.44,-9.39,.16);K.root.rotation.x=-1.53;K.dead=true;axe.visible=false
 K.body.position.set(0,K.baseY,0);K.body.rotation.set(0,0,0);K.h.rotation.set(0,0,0)
 for(const side of ['L','R']){
 K.at('Arm'+side).rotation.set(-.32,0,side==='L'?.17:-.17)
 K.at('Elbow'+side).rotation.x=-.31
 K.at('Thigh'+side).rotation.set(0,0,0);K.at('Shin'+side).rotation.x=0
 }
 phone.visible=false;talk('0.43 1.13 0.44 0.45 1.10',()=>stage(11))
 }
 const held=group(scene,0,0,0)
 const lens=ch.camera;scene.add(lens);lens.add(held);held.visible=false
 const display=cube(held,0,-.089,-.338,.171,.302,.016,dark)
 const recording=new T.WebGLRenderTarget(270,480)
 const phoneCam=new T.PerspectiveCamera(60,270/480,.035,26)
 const image=mesh(held,new T.PlaneGeometry(.154,.262),new T.MeshBasicMaterial({map:recording.texture}),0,-.089,-.328)
 const release=ch.dispose;ch.dispose=()=>{clearHits8();drops8.dispose?.();drops8.geometry.dispose();drops8.material.dispose();recording.dispose();release()}
 const fist=group(scene,0,0,0)
 const sleeve8=new T.MeshStandardMaterial({color:0x303a49,roughness:.89})
 rod(fist,[.77,-.32,.08],[.39,-.07,0],.106,sleeve8,.084)
 rod(fist,[.45,-.08,0],[.07,0,0],.078,0xb47c5c,.048)
 egg(fist,0,0,0,.097,.076,.064,0xc1896c)
 for(let i=0;i<4;i++)egg(fist,-.058,.047-i*.032,-.032,.046,.023,.042,0xc58b6a)
 egg(fist,.016,.018,.048,.052,.026,.032,0xb98261)
 rod(fist,[0,-.32,0],[0,.58,0],.022,0x7d4929)
 cube(fist,0,.54,0,.093,.132,.16,0x53575c)
 cube(fist,0,.525,-.122,.046,.16,.099,0xb7bdbe)
 fist.visible=false
 const oldDraw=ch.draw
 ch.draw=(w,h,...rest)=>{
 K.hat.userData.updateLead()
 if(phase===10){
 held.visible=false
 const film=Number.isFinite(impact8)?time-impact8+2.56:0
 const punch=smooth47((film-2.29)/.27),release8=smooth47((film-2.73)/.44),fall8=smooth47((film-2.58)/1.1)
 const recoil=Math.max(0,1-Math.abs(film-2.62)*5)
 K.root.rotation.x=-1.53*fall8;K.root.rotation.z=.24*recoil;K.root.position.y=.16*fall8
 K.h.rotation.y=-.58*recoil
 fist.visible=film>2&&film<3.19
 fist.rotation.x=-1.24*punch
 fist.position.set(8.27-.772*(punch-release8),1.79-.28*punch-.4*release8,-8.58-.22*punch)
 phoneCam.position.set(7.46+.03*recoil,1.43,-7.95);phoneCam.lookAt(7.44,1.42-1.11*fall8,-9.39-.56*fall8)
 renderer.setRenderTarget(recording);renderer.clear();renderer.render(scene,phoneCam);renderer.setRenderTarget(null)
 K.root.rotation.set(-1.53,0,0);K.h.rotation.y=0;K.root.position.y=.16;held.visible=true;fist.visible=false
 }else held.visible=false
 oldDraw(w,h,...rest)
 }
 function morning(){clearHits8()
 targets.forEach(o=>o.visible=true);for(const b of bits)b.o.removeFromParent();bits.length=0
 stage(14,true);reset();K.hat.removeFromParent();K.face.add(K.hat);K.hat.position.set(0,.094,.003);K.hat.rotation.set(0,0,0)
 people.forEach((v,i)=>{
 v.gx=null;v.flee=0
 if(i)place(v,...afterParty[i])
 })
 place(K,7.44,-9.45);position47(7.43,-8.12,0,.03)
 red.intensity=flash.intensity=0;scene.background.setHex(0x697986);scene.fog.color.setHex(0x626e79)
 for(const sky of docLights){sky.color.setHex(0xffefdc);sky.groundColor.setHex(0x838794);sky.intensity=.69}
 music(5)
 talk('0.46 1.4 0.47',()=>stage(15))
 }

 let swaps=0,phoneRing=false,slow=false,ready=0
 const docLights=scene.children.filter(o=>o.isHemisphereLight)
 function dachaVisible(p,indoors){
 if(phase>=6||phase===2)return true
 if(indoors&&distance(p.x,p.z)>6)return false
 if(eye[0]<-5.8&&eye[2]<-6&&p.z>0)return false
 return distance(p.x,p.z)<21
 }
 // Yard props, hand interactions and thrown objects.
 const oak8=weave5('#7a492e','#392718','wood'),steel8=weave5('#8f999c','#686662','metal')
 steel8.metalness=.38;steel8.roughness=.39
 const canvas8=weave5('#e7daba','#bc6447','check')
 function label8(text,color){
 const g=canvas2(256,128);g.fillStyle=color;g.fillRect(0,0,256,128)
 g.strokeStyle='#edc58b';g.lineWidth=7;g.strokeRect(4,4,248,120)
 g.textAlign='center';g.fillStyle='#fff4d8';g.font='bold 33px Georgia';g.fillText(text,128,76,237)
 const map=new T.CanvasTexture(g.canvas);map.colorSpace=T.SRGBColorSpace
 return new T.MeshStandardMaterial({map})
 }
 const beerLabel=label8('ЖИГУЛИ','#86501d'),bottleGlass=new T.MeshStandardMaterial({color:0x442610,roughness:.17})
 function beer(p){
 const obj=group(p,0,0,0)
 mesh(obj,new T.LatheGeometry([[0,-.106],[.035,-.106],[.038,-.092],[.038,.052],[.017,.107],[.014,.167],[.018,.171],[.018,.181],[.01,.181],[.01,.15]].map(a=>new T.Vector2(...a)),16),bottleGlass,0,0,0)
 rod(obj,[0,-.068,0],[0,.029,0],.039,beerLabel)
 return obj
 }
 function cig(p){
 const o=group(p,0,0,0)
 rod(o,[0,0,-.038],[0,0,.048],.005,0xf2eee3);rod(o,[0,0,-.044],[0,0,-.024],.0053,0xba7545)
 egg(o,0,0,.049,.005,.005,.005,new T.MeshBasicMaterial({color:0xff6922}))
 return o
 }
 for(let i=0;i<2;i++){
 const bag=group(props,-3.19+i*.56,.012,8.48)
 cube(bag,0,.168,0,.41,.335,.24,i?canvas8:beerLabel)
 for(const s of [-1,1])mesh(bag,new T.TorusGeometry(.098,.011,7,21),0xd6c39c,0,.34,s*.087)
 }
 beer(props).position.set(-3.17,.443,8.51)
 box(-2.61,.365,8.51,.144,.054,.096,label8('КЛАССИК','#883b2e'))
 const stonesMat=weave5('#332e2c','#191819','wood')
 const groundStones=group(props,-10.05,.061,8.59)
 function stone(parent,x=0,z=0){
 const o=mesh(parent,new T.DodecahedronGeometry(.068),stonesMat,x,0,z)
 o.scale.set(1.13,.77,.94);o.rotation.set(x,z,1);return o
 }
 for(let i=0;i<5;i++)stone(groundStones,.21*sin(i*2.5),.19*cos(i*2.5))
 const embers=new T.MeshStandardMaterial({color:0x30292b,emissive:0x000000})
 const lumps=new T.InstancedMesh(new T.DodecahedronGeometry(.057),embers,55)
 props.add(lumps)
 for(let i=0;i<55;i++){
 const m=new T.Object3D();m.position.set(-5.4+i%11*.08,.84+.012*sin(i*9),6.86+Math.floor(i/11)*.07)
 m.rotation.set(i,3*i,.5*i);m.scale.y=.61;m.updateMatrix();lumps.setMatrixAt(i,m.matrix)
 }
 const smokeCtx=canvas2(96,96),grad=smokeCtx.createRadialGradient(48,48,0,48,48,48)
 grad.addColorStop(0,'#e1ddceac');grad.addColorStop(1,'#c7c1bd00');smokeCtx.fillStyle=grad;smokeCtx.fillRect(0,0,96,96)
 const vapor=new T.CanvasTexture(smokeCtx.canvas)
 function cloud(p){
 const o=new T.Sprite(new T.SpriteMaterial({map:vapor,transparent:true,depthWrite:false}));p.add(o);return o
 }
 const clouds=Array.from({length:16},()=>cloud(props))
 salt.material=label8('СОЛЬ','#285589');fuel.material=label8('РОЗЖИГ','#c05927')
 for(const item of [salt,fuel])rod(item,[0,item===salt?.07:.155,0],[0,item===salt?.097:.202,0],.046,item===salt?0xeedbb3:0xbd2822)
 logs.children.forEach(o=>{o.material=oak8;rod(o,[0,-.342,0],[0,.342,0],.064,0xc79962)})
 bucket.material=steel8
 mesh(bucket,new T.TorusGeometry(.18,.009,6,24),steel8,0,.17,0).rotation.x=1.57
 mesh(bucket,new T.TorusGeometry(.18,.007,7,24,Math.PI),steel8,0,.148,0)
 rod(bucket,[0,.17,0],[0,.174,0],.167,0x44616b)
 const leaf8=weave5('#577133','#213623','wood')
 broom.children.slice(0,11).forEach(o=>o.material=leaf8)
 for(let i=0;i<26;i++)egg(broom,.12*sin(i),.18+.1*cos(i*4),.065*sin(i*3),.038,.081,.013,leaf8).rotation.z=i
 extension.material=weave5('#e4d7b8','#deded2','plastic')
 for(let i=0;i<4;i++)for(let d of [-1,1])rod(extension,[i*.088-.13+d*.014,.067,0],[i*.088-.13+d*.014,.075,0],.006,dark)
 mesh(extension,new T.TorusGeometry(.123,.014,7,32),dark,.29,0,0).rotation.x=1.57
 const curtain=group(props,5.48,0,7.26)
 rod(props,[5.45,2.13,7.26],[7.38,2.13,7.26],.016,steel8)
 const cloth8=weave5('#c7d9d4','#47777c','check');cloth8.side=T.DoubleSide
 patch3(curtain,cloth8,90,8,(u,v)=>[1.87*u,.49+v*1.6,.036*sin(82*u)+.018*sin(v*4+u*5)])
 for(let i=0;i<13;i++)mesh(curtain,new T.TorusGeometry(.048,.007,6,14),steel8,.064+i*.145,2.11,0).rotation.y=1.57
 curtain.scale.x=.12
 const userHand=group(lens,0,0,0),skin8=0xbc8665
 rod(userHand,[.22,-.38,.19],[0,-.065,.01],.067,skin8,.044)
 egg(userHand,0,-.037,0,.054,.068,.04,skin8)
 for(let i=0;i<4;i++)rod(userHand,[-.04+i*.023,-.026,-.026],[-.038+i*.022,.022,-.032],.012,skin8)
 rod(userHand,[.046,-.036,.016],[.012,.013,.028],.017,skin8)
 const palmStone=stone(userHand),drink=beer(userHand),smoke=cig(userHand),cracker=group(userHand,0,0,0),puff8=cloud(lens)
 smoke.rotation.y=Math.PI
 rod(cracker,[0,-.052,0],[0,.072,0],.017,0x9d2715)
 rod(cracker,[0,.072,0],[0,.095,0],.003,dark)
 const bits=[],sparks=new T.MeshBasicMaterial({color:0xffb33e})
 let flight=null,sip=0,smoking=false,partyTime=-1,dancing=false,leaving=false,arrived=false
 function burst(p,count,hot){
 for(let i=0;i<count;i++){
 const o=mesh(props,new T.TetrahedronGeometry(hot?.017:.042),hot?sparks:ceramics,p.x,p.y,p.z)
 o.scale.z=hot?3:.27
 bits.push({o,v:new T.Vector3(sin(i*12)*2,1+i%7*.53,cos(i*9)*2),age:0})
 }}
 function launch(hot){
 const start=new T.Vector3(...eye),dir=new T.Vector3(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch))
 let end=start.clone().addScaledVector(dir,Math.min(11,eye[1]/Math.max(.05,-dir.y))),target=null,best=.17
 for(const o of hot?people.map(v=>v.root):targets){
 if(!o.visible)continue
 const q=o.position.clone();q.y+=hot?.9:.26
 const ray=q.clone().sub(start),err=dir.angleTo(ray)
 if(err<best&&ray.length()<13){end=q;best=err;target=o}
 }
 if(!target||hot)end.y=.082
 const o=hot?cracker.clone():stone(props);props.add(o);o.visible=false
 flight={o,start,end,target,hot,t:0,len:Math.max(.33,start.distanceTo(end)*.083)}
 }
 function animateThrow(dt){
 const f=flight
 if(!f)return
 f.t+=dt
 if(f.t<.26)return
 if(!f.o.visible){userHand.getWorldPosition(f.start);f.o.visible=true;fx(370,.13,.09)}
 const t=Math.min(1,(f.t-.26)/f.len)
 f.o.position.lerpVectors(f.start,f.end,t);f.o.position.y+=t*(1-t)*3.2;f.o.rotation.x=t*13
 if(t<1||f.hot&&f.t<f.len+.78)return
 props.remove(f.o);flight=null
 if(f.hot){
 flash.position.copy(f.end);flash.position.y+=.46;flash.intensity=23
 burst(f.end,34,true);fx(96,.52,.76);fx(2800,.19,.3);playSample('shock',.24)
 for(const v of people)if(v.root.position.distanceTo(f.end)<3.3){
 const a=v.root.position.clone().sub(f.end);a.y=0
 if(a.length()<.1)a.set(1,0,1)
 v.escape=v.root.position.clone().add(a.normalize().multiplyScalar(3))
 v.flee=1.38
 }
 goTask()
 }else{
 trials++
 if(f.target){f.target.visible=false;score++;burst(f.end,16,false);for(let i=0;i<5;i++)fx(900+i*433,.23,.09,i*.034)}
 talk(f.target?'5.2':trials===5?'5.4':'5.3')
 if(score===3||trials>=5)stage(0)
 }}

 const routes=[[ -6.92,9.17],[-6.3,7.49],[-4.34,7.47],[-3.65,10.48],[-6.85,11.75],[-5.03,9.33],[-6.52,8.35],[-3.72,11.69],[-4,9.3]]
 const stopAt=[[-4,9.3],[-5.58,7.43],[-4.41,7.43],[-1.16,9.14],[-10.7,8.95],[4.54,-1.47],[1.3,-3.18],[-3.63,10.32],[-3,9.85]]
 const roam=[[-3.6,8.88],[-6,7.14],[-4.43,6.6],[-1.8,9.15],[-9.93,9.71],[-6.35,8.21],[2.5,-3.11],[-4.96,10.77],[-6.74,9]]
 for(const [i,v] of people.entries()){
 v.prop=i%3===2?cig(v.at('HandR')):beer(v.at('HandR'))
 v.prop.position.y=-.068
 v.tool=group(v.at('HandL'),0,-.045,0)
 if(i===1||i===2)rod(v.tool,[0,0,0],[0,-.26,.41],.011,steel8)
 if(i===6)egg(v.tool,0,-.02,0,.033,.103,.033,leaf8)
 if(i===1||i===4||i===6){
 v.snack=group(v.at('HandR'),0,0,0);v.snack.visible=false
 rod(v.snack,[0,-.08,0],[0,.2,0],.004,steel8)
 for(let n=0;n<3;n++)egg(v.snack,.006*sin(n*3),.06+.048*n,0,.036,.03,.032,n===1?0x692e16:0x934626)
 }
 v.baseY=v.body.position.y;v.headY=v.h.position.y
 }
 const danceHands=[-1,1].map(s=>{
 const arm=group(lens,0,0,0)
 rod(arm,[s*.18,-.44,.14],[0,0,0],.061,skin8,.036)
 egg(arm,0,.026,0,.053,.075,.035,skin8)
 for(let i=0;i<4;i++)rod(arm,[i*.022-.034,.07,0],[i*.022-.031,.139-.004*i,0],.011,skin8)
 return arm
 })
 // Find a walkable path on the ground floor only. Cache until the goal changes.
 function route(p,x,z){
 const stride=.3,key=(i,j)=>i*200+j,q=[[0,0,-1]],seen=new Set([0])
 let best=0,min=Infinity
 for(let k=0;k<q.length&&k<11000;k++){
 const [i,j]=q[k],a=p.x+i*stride,b=p.z+j*stride,d=(a-x)**2+(b-z)**2
 if(d<min){min=d;best=k;if(d<.047)break}
 for(const [u,w] of [[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
 const id=key(i+u,j+w)
 if(seen.has(id))continue
 seen.add(id)
 if(clear8(a+u*stride,b+w*stride))q.push([i+u,j+w,k])
 }}
 const out=[]
 if(min<.19&&clear8(x,z))out.push([x,z])
 for(let k=best;k>0;k=q[k][2])out.push([p.x+q[k][0]*stride,p.z+q[k][1]*stride])
 return out
 }
 function move8(v,goal,dt,speed){
 const p=v.root.position,[x,z]=goal
 if(v.gx!==x||v.gz!==z){
 v.gx=x;v.gz=z;v.plan=route(p,x,z)
 }
 while(v.plan.length){
 const [a,b]=v.plan.at(-1),d=Math.hypot(a-p.x,b-p.z)
 if(d<.07){v.plan.pop();continue}
 const turn=Math.atan2(a-p.x,b-p.z)-v.root.rotation.y
 v.root.rotation.y+=Math.atan2(sin(turn),cos(turn))*Math.min(1,dt*10)
 const t=Math.min(1,dt*speed/d)
 p.x+=(a-p.x)*t;p.z+=(b-p.z)*t
 return true
 }
 return false
 }
 // The three chairs are attached to the house, offset 2.15 m along Z.
 const afterParty=[null,[-5.65,7.63,0,1.72],[-4.34,7.4,0,-1.69],[-2.08,7.1,0,-1.22],[-2.2,7.95,0,-1.08],[-2.32,8.8,0,-.94],[-6.3,10.7,0,2.4],[-4.3,11.3,0,-2.5],[-7,6,0,.38]]
 const stroll={0:[[-5.6,5.75],[-6.4,8.8]],6:[[-6.3,10.7],[-7.4,8.5]],7:[[-4.3,11.3],[-3.9,9.3]],8:[[-7,6],[-4.3,5.6]]}
 function yardLife(dt){
 const t=elapsed
 if(partyTime>=0&&(phase===0||phase===2)&&step===24)partyTime+=dt
 const dance=step===24&&partyTime>=15&&partyTime<55&&phase===0
 if(!dance)dancing=false
 for(const [i,arm] of danceHands.entries()){
 arm.visible=dancing&&(!sip||!i);arm.position.set((i?1:-1)*.243+.075*sin(t*6),-.141+.15*sin(t*6+3*i),-.39)
 arm.rotation.z=sin(t*6+i)*.37
 }
 if(phase===7&&hide===3){curtain.scale.x=Math.max(.12,1-.88*smooth47((time-2.1)/.54));eye[1]=.94;faceAt(6.88,1.15,7.36)}
 else curtain.scale.x=.12
 if(phase===8&&hide===3)eye[1]=.94
 if(step===25&&leaving&&!arrived&&K.goalReached){
 arrived=true;props.attach(bag8);bag8.position.set(7.74,.871,-9.85);bag8.rotation.set(-1.57,0,0)
 }
 if(step===25&&!arrived&&bag8.parent!==K.at('HandR')){
 K.at('HandR').add(bag8);bag8.position.set(0,-.131,.059);bag8.rotation.set(1.12,0,0 )
 }
 const walking=phase===0||phase===1
 for(const [i,v] of people.entries()){
 const p=v.root.position
 v.body.visible=dachaVisible(p,eye[0]>.12&&eye[0]<13.4&&eye[2]>2.24&&eye[2]<13.07)
 if(v.dead){v.face.userData.speak?.(0);continue}
 const wave=sin(t*2.7+i),beat=sin(t*6+i*.8)
 v.h.position.y=v.headY;v.body.position.y=v.baseY;v.body.position.z=0;v.body.rotation.set(0,0,0)
 v.prop.visible=v.tool.visible=false;v.moving=false
 if((phase===15||phase===14)&&stroll[i]&&(i||phase===15)){
 const goal=stroll[i][Math.floor((time+i*.75)/10)%2]
 v.moving=move8(v,goal,dt,.91)
 if(!v.moving)v.root.rotation.y=Math.atan2(-4.9-p.x,8-p.z)
 }
 if(walking){
 let goal=homes[i]
 if(v===D&&step>=19)goal=stopAt[i]
 if((v===N||v===R||v===D&&step<19||step>=24&&v!==K)&&Math.floor((t+i*2)/6)%2&&!(v===N&&step===23))goal=roam[i]
 if(v===N&&step===23)goal=homes[i]
 if(v===D&&step===19)goal=stopAt[i]
 if(dance)goal=routes[i]
 if(step===24&&partyTime>=55&&v!==K)goal=homes[i]
 if(step>=24&&v===K&&!dance)goal=leaving?[7.44,-9.55]:stopAt[0]
 if(v.flee>0){goal=[v.escape.x,v.escape.z];v.flee-=dt}
 if(Math.hypot(p.x-goal[0],p.z-goal[1])>.075)v.moving=move8(v,goal,dt,v.flee>0?4:dance||leaving&&v===K?2.45:1.55)
 if(v===K)v.goalReached=leaving&&!v.moving&&Math.hypot(p.x-7.44,p.z+9.55)<.55
 if(!v.moving){
 const focus8=dance?[-5,8.9]:[step>=24?[-4,11]:[-9.5,-7.45],[-5,7],[-5,7],[-1.22,8.55],[-10.87,5.63],[-5,9],[1,-5],[-5,8],[-1,9]][i]
 v.root.rotation.y=Math.atan2(focus8[0]-p.x,focus8[1]-p.z)
 }}
 const walk=v.moving,sw=sin(t*(v.flee>0?14:8)),dip=(1+sin(t*1.1+i*3))*.5
 v.h.rotation.z=0;v.h.rotation.x=.043*wave;v.h.rotation.y=.17*sin(t*.83+i)
 v.face.userData.speak?.(speaker===v&&wait>0?.19+.72*Math.abs(sin(t*16)):0)
 for(const side of ['L','R']){
 const sign=side==='L'?1:-1
 v.at('Thigh'+side).rotation.set(walk?.49*sign*sw:0,0,0)
 v.at('Shin'+side).rotation.x=walk?.5*Math.max(0,sign*sw):0
 v.at('Arm'+side).rotation.set(walk?-.42*sign*sw:-.09,0,sign*.08)
 v.at('Elbow'+side).rotation.x=v===speaker?-.59+.21*sin(time*4):-.16
 }
 if(walk)v.body.position.y+=.035*Math.abs(sw)
 const left=v.at('ArmL'),right=v.at('ArmR')
 if(phase===2){
 const [lean,l,r,el,er,knee]=[
 [.12,-.6,-1.7,-1.8,-.4,0],[-.26,-2.62,-.3,-.24,-1.65,.43],[.06,-.2,-.4,-2,-2,.12],
 [-.12,-1.92,-2.32,-.4,-.23,0],[.24,-.82,-.93,-1.45,-1.21,.84],[-.26,-2.64,-2.63,-.25,-.24,0],
 [.09,-.5,-1.6,-1.5,-1.36,.63],[.18,-1.9,-.31,-.82,-.5,.1],[-.14,-.2,-1.51,-.37,-.13,0]][i]
 v.body.rotation.z=lean*.45;v.h.rotation.z=lean;v.h.rotation.y=-.12*(i-4)
 left.rotation.x=l;right.rotation.x=r;v.at('ElbowL').rotation.x=el;v.at('ElbowR').rotation.x=er
 v.body.position.y-=.31*knee
 for(const side of ['L','R']){v.at('Thigh'+side).rotation.x=-knee;v.at('Shin'+side).rotation.x=2*knee}
 }
 if((phase===15||phase===14)&&(i||phase===15)){
 const seated=i>=3&&i<=5
 if(seated){
 v.body.position.y-=.34
 for(const s of ['L','R']){
 v.at('Thigh'+s).rotation.set(-1.51,0,s==='L'?.13:-.13)
 v.at('Shin'+s).rotation.x=1.53
 }
 v.body.rotation.x=.055+.026*wave
 }
 const lift=walk?0:smooth47((sin(.91*t+2.6*i)-.29)/.69)
 if(v.snack)v.snack.visible=true
 else v.prop.visible=true
 const item=v.snack||v.prop
 right.rotation.x=-(seated?.68:.27)-lift*(seated?.43:.84)
 right.rotation.z=-.18+.26*lift
 v.at('ElbowR').rotation.x=-.48-1.6*lift
 item.rotation.x=.28+lift*(v.snack?.19:i%3===2?.82:1.41)
 v.h.rotation.x+=lift*(v.snack?.14:-.13)
 if(lift>0){
 const smokingNow=!v.snack&&i%3===2
 const elbow=v.at('ElbowR'),hand=v.at('HandR')
 const mouth=v.h.localToWorld(new T.Vector3(0,-.038,.106))
 const world=v.root.getWorldQuaternion(new T.Quaternion())
 const target=mouth.clone().add(new T.Vector3(-.036,v.snack?-.112:smokingNow?-.01:-.046,v.snack?.13:smokingNow?.071:.166).applyQuaternion(world))
 const tip=hand.getWorldPosition(new T.Vector3()).lerp(target,lift)
 const pos=new T.Vector3(),from=new T.Vector3(),to=new T.Vector3(),inv=new T.Quaternion(),turn=new T.Quaternion()
 for(let n=0;n<5;n++)for(const joint of [elbow,right]){
 joint.getWorldPosition(pos)
 joint.parent.getWorldQuaternion(inv).invert()
 hand.getWorldPosition(from).sub(pos).applyQuaternion(inv).normalize()
 to.copy(tip).sub(pos).applyQuaternion(inv).normalize()
 joint.quaternion.premultiply(turn.setFromUnitVectors(from,to))
 }
 const axis=new T.Vector3(0,smokingNow?0:1,smokingNow?1:0)
 const aim=mouth.sub(hand.getWorldPosition(pos)).normalize().applyQuaternion(hand.getWorldQuaternion(inv).invert())
 item.quaternion.slerp(turn.setFromUnitVectors(axis,aim),lift)
 }
 if(seated){left.rotation.x=-.49;v.at('ElbowL').rotation.x=-.89}
 }
 if(walking&&!walk){
 if(dance){
 v.body.rotation.z=.115*beat;v.body.rotation.y=.19*sin(t*3+i)
 v.body.position.y+=Math.abs(beat)*(.025+.011*i)
 left.rotation.x=-1.38+sin(t*6+i)*1.17;right.rotation.x=-1.41+cos(t*6+i*.33)*1.33
 left.rotation.z=.34+i*.074;right.rotation.z=-.42-.35*beat
 v.at('ThighL').rotation.x=-.48*Math.max(0,beat)
 v.at('ThighR').rotation.x=.46*Math.min(0,beat)
 v.h.rotation.x=.19*beat
 const bpm=(partyTime-15)*6.32,cycle=(partyTime-15)%9
 if(i===4||i===7){
 const spin=smooth47(cycle/.8)*smooth47((9-cycle)/.8)
 const angle=Math.PI*spin
 v.body.rotation.set(angle,bpm*1.35,.13*beat,'YXZ')
 v.body.position.y=v.baseY+1.79*(1-cos(angle))*.5
 v.body.position.z=-.88*sin(angle)
 left.rotation.x=right.rotation.x=-2.86;left.rotation.z=.51;right.rotation.z=-.51
 v.at('ThighL').rotation.z=1.04*spin;v.at('ThighR').rotation.z=-1.04*spin
 v.at('ShinL').rotation.x=.74*(1+beat)
 }else if(i===1||i===6){
 const squat=(1+sin(bpm))*.5
 v.body.position.y-=.44*squat
 for(const side of ['L','R']){
 v.at('Thigh'+side).rotation.x=-1.08*squat
 v.at('Shin'+side).rotation.x=2.16*squat}
 left.rotation.x=right.rotation.x=-1.65
 v.body.rotation.y=.72*cos(bpm)
 }else if(i===5||i===8){
 v.body.rotation.y=bpm*.92
 left.rotation.z=1.51;right.rotation.z=-1.51
 v.body.position.y+=.19*Math.abs(beat)
 }
 }else{
 v.tool.visible=i===1||i===2||i===6
 if(v.tool.visible||i===3||i===0&&step<24){
 left.rotation.x=-.84-.26*wave;v.at('ElbowL').rotation.x=-.45-.27*wave
 v.body.rotation.x=.035+.02*wave;v.h.rotation.x=.14
 }
 if(i!==0&&i!==3&&i!==8){
 v.prop.visible=true;right.rotation.x=-.21-.88*dip;v.at('ElbowR').rotation.x=-.39-1.63*dip
 v.prop.rotation.x=.21+1.42*dip;v.h.rotation.x-=.19*dip
 }
 if(v===R){right.rotation.x=-1.38+.12*sin(t*3);v.body.rotation.z=.071*wave}
 if(v===K&&step===25&&!arrived){right.rotation.x=-.9;v.at('ElbowR').rotation.x=-.68}
 }}
 if(phase===7&&hide===2&&v===A){
 v.body.position.y=-.69;v.body.rotation.x=.79;v.body.position.z=-.94
 v.h.position.y=v.headY-.078;v.h.rotation.x=-.66
 for(const s of ['L','R']){v.at('Thigh'+s).rotation.x=-2.2;v.at('Shin'+s).rotation.x=2.45;v.at('Arm'+s).rotation.x=-.86}
 }
 if(phase===7&&hide===7&&v===R){
 const pull=smooth47((time-1.08)/1.4),lift=smooth47((time-2.34)/1.14)
 v.root.position.set(-7.24-.88*pull,.16-.28*lift,-11.32+1.21*lift)
 v.root.rotation.set(1.54-1.49*lift,0,0,'YXZ');v.h.rotation.x=-1.32*(1-lift)
 v.at('ThighL').rotation.x=v.at('ThighR').rotation.x=-1.16*lift
 v.at('ShinL').rotation.x=v.at('ShinR').rotation.x=1.7*lift
 }
 if((phase===7||phase===8&&time<2.88)&&hide===3&&v===S){v.body.position.y=-.62;v.at('ThighL').rotation.x=v.at('ThighR').rotation.x=-1.6}
 }
 if((phase===7||phase===8)&&hide<8){
 if(hide===7){
 const pull=phase===8?1:smooth47((time-1.08)/1.4),lift=phase===8?1:smooth47((time-2.34)/1.14)
 K.root.position.set(-7.89-.56*pull,.055,-9.57)
 K.body.position.y=K.baseY-.31*(1-lift)
 K.body.rotation.x=.36*(1-lift)
 K.at('ArmL').rotation.x=-.96-.61*lift
 for(const side of ['L','R']){K.at('Thigh'+side).rotation.x=-1.02*(1-lift);K.at('Shin'+side).rotation.x=2.04*(1-lift)}
 eye[0]=-7.11-.62*pull;eye[1]=.256+.87*lift
 faceAt(-7.24-.93*pull,.245+1.14*lift,-9.85)
 }
 const victim=scenes[hide][4],p=victim.root.position
 if(phase===7&&hide!==2)victim.root.rotation.y=Math.atan2(eye[0]-p.x,eye[2]-p.z)
 const a=K.root.position
 K.root.rotation.y=Math.atan2(p.x-a.x,p.z-a.z)
 const swing=phase===8?(hide===3?bathSwing(time):smooth47(time/.32)):0
 K.at('ArmR').rotation.x=-2.94+1.6*swing
 K.at('ElbowR').rotation.x=-.12-.33*swing
 if(hide===2||hide===3)K.body.rotation.x=.37*swing
 const point=victim.h.getWorldPosition(new T.Vector3())
 point.y+=.05
 const wrist=axe.getWorldPosition(new T.Vector3())
 const reach=point.distanceTo(wrist)
 point.y+=1.24*(1-swing)
 axe.lookAt(point)
 axe.scale.z=1+(Math.min(2.2,reach/.46)-1)*swing
 if(phase===8&&hide!==3&&time>.32)axe.scale.z=1
 if(hide===3&&phase===7){
 const pull=smooth47((time-2.1)/.54)
 K.at('ArmL').rotation.x=-1.52
 K.at('ArmL').rotation.z=.62-pull*1.25
 }
 }
 animateThrow(dt)
 for(let i=bits.length-1;i>=0;i--){
 const b=bits[i];b.age+=dt;b.v.y-=dt*10
 b.o.position.addScaledVector(b.v,dt);b.o.rotation.x+=dt*9
 if(b.o.position.y<.03){b.o.position.y=.03;b.v.set(0,0,0)}
 if(b.age>1.8){b.o.removeFromParent();b.o.geometry.dispose();bits.splice(i,1)}
 }
 const fireOn=step>10
 embers.emissive.setHex(fireOn?0x47180a:0)
 embers.emissiveIntensity=.69+.19*sin(t*5)
 clouds.forEach((o,i)=>{
 const u=(t*.48+i/16)%1
 o.visible=fireOn;o.position.set(-5+.31*sin(i*7)+u*.45,.94+u*1.15,7+.14*cos(t+i));o.scale.setScalar(.23+u*.58);o.material.opacity=.23*(1-u)
 })
 sip=Math.max(0,sip-dt)
 const rock=phase===1,hot=phase===0&&step>=20&&step<=22
 userHand.visible=(rock||hot)&&(!flight||flight.t<.26)||sip>0
 palmStone.visible=rock;cracker.visible=hot;drink.visible=sip>0&&!smoking;smoke.visible=sip>0&&smoking
 const lift=sip?Math.min(1,sip*2,(3-sip)*2):0,f=flight?Math.min(1,flight.t/.26):0
 userHand.position.set(.192-.15*lift-.11*f,-.158+.074*lift+.23*f,-.345+.18*lift-.15*f)
 userHand.rotation.x=lift*(smoking?0:1.11)-f*.67
 puff8.visible=smoking&&sip>0&&sip<1;puff8.position.set(.02,.08-.15*sip,-.53);puff8.scale.setScalar(.66-.52*sip);puff8.material.opacity=.58*sip
 }
  const severed8=new Map()
 const drops8=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0x850916}),48)
 drops8.frustumCulled=false;drops8.visible=false;scene.add(drops8)
 const dot8=new T.Object3D(),spray8=[]
 let sprayAge8=1
 const bathBeats=[.32,.93,1.43,1.91,2.88]
 let bathCount=0,bathHead=null
 function resetBath(){
 if(bathHead){S.h.visible=bathHead.visible;bathHead=null}
 bathCount=0
 }
 function bathSwing(t){
 let f=0
 for(const beat of bathBeats){
 const d=t-beat
 if(d<-.29||d>.27)continue
 f=Math.max(f,d<0?smooth47(1+d/.29):1-smooth47((d-.04)/.23))
 }
 return f
 }
 function bathImpact(){
 const last=bathCount===bathBeats.length
 const hit=S.h.getWorldPosition(new T.Vector3())
 hit.y+=.05
 fx(last?94:140+9*bathCount,last?.42:.21,.61)
 fx(950,.09,last?.34:.18)
 sprayAge8=0;spray8.length=0
 for(let i=0;i<drops8.count;i++){
 const a=i*2.4,r=(.48+Math.random()*1.82)*(last?1:.45)
 spray8.push({p:hit.clone(),u:new T.Vector3(Math.cos(a)*r,Math.random()*(last?3.95:1.75)-.68,Math.sin(a)*r),floor:.16})
 }
 if(last){bathHead={visible:S.h.visible};S.h.visible=false}
 }
 function clearHits8(){
 resetBath()
 for(const [joint,b] of severed8){joint.visible=b.visible;b.piece.removeFromParent()}
 severed8.clear();drops8.visible=false;sprayAge8=1
 }
 function strike8(v,floor){
 const joint=v.at(['ElbowL','ShinR','ElbowR','ElbowL','ShinL','ElbowR','ShinR','ElbowL'][hide])
 if(severed8.has(joint))return
 joint.updateWorldMatrix(true,true)
 const origin=joint.getWorldPosition(new T.Vector3()),piece=new T.Group()
 piece.position.copy(origin);scene.add(piece)
 joint.traverseVisible(o=>{
 if(!o.isMesh)return
 const part=new T.Mesh(o.geometry,o.material)
 o.matrixWorld.decompose(part.position,part.quaternion,part.scale)
 part.position.sub(origin);piece.add(part)
 })
 const dir=new T.Vector3().subVectors(origin,v.root.position);dir.y=0;dir.normalize()
 const landing=hide===5?0:floor+(hide===3?.16:0)
 severed8.set(joint,{piece,visible:joint.visible,dir,landing,t:0,done:false})
 joint.visible=false
 const hit=v.h.getWorldPosition(new T.Vector3())
 sprayAge8=0;spray8.length=0
 for(let i=0;i<drops8.count;i++){
 const a=i*2.4,r=.42+Math.random()*1.65
 spray8.push({p:(i%3?hit:origin).clone(),u:new T.Vector3(Math.cos(a)*r,Math.random()*2.9-.83,sin(a)*r),floor:landing})
 }
 }
 function advanceHits8(dt){
 for(const b of severed8.values()){
 if(b.done)continue
 b.t+=dt
 const p=b.piece
 p.position.addScaledVector(b.dir,dt*(hide===3?.45:1.04))
 p.position.y+=dt*(1.85-9.81*b.t)
 p.rotation.set(6*b.t,3*b.t,4*b.t)
 if(p.position.y<b.landing+.45){
 const bottom=new T.Box3().setFromObject(p,true).min.y
 if(bottom<=b.landing){p.position.y+=b.landing-bottom;b.done=true}
 }
 }
 if(sprayAge8>=.55)return
 sprayAge8+=dt;drops8.visible=sprayAge8<.55
 spray8.forEach(({p,u,floor},i)=>{
 dot8.position.copy(p).addScaledVector(u,sprayAge8)
 dot8.position.y-=4.9*sprayAge8*sprayAge8
 const size=dot8.position.y<floor?0:(hide===3&&bathHead?.043:.016)*(1+i%3*.38)*Math.max(0,1-sprayAge8/.55)
 dot8.scale.set(size,size*1.6,size);dot8.updateMatrix();drops8.setMatrixAt(i,dot8.matrix)
 })
 drops8.instanceMatrix.needsUpdate=true
 }

 function fall(v,f){
 const [, ,y]=scenes[hide]
 const [x,z,a]=[[-1.34,9.27,-1.57],[-5.7,7.85,-1.31],[1.12,3.54,1.57],[5.77,6.82,1.57],[3.52,4.27,3.14],[8.44,14.42,0],[9.42,5.06,0],[-8.12,-10.11,0]][hide]
 const low=hide===2
 const k=low?.83:hide===3?.48:hide===7?.06:0
 v.root.rotation.order='YXZ'
 const bend=sin(f*Math.PI),tilt=k+(1-k)*smooth47(f)
 v.root.rotation.set(1.54*tilt,a,.12*bend,'YXZ')
 v.root.position.set(x+(hide===3?1.11*(1-f):0),y+(hide===3?.15:0)+.19*tilt-(hide===5?2.9*f:0)+.048*Math.abs(sin(f*9.425))*f,z+(hide===5?1.28*f:0))
 v.body.rotation.x=.24*bend
 v.h.rotation.x=-.21*sin(f*6.28)
 v.body.position.y=v.baseY-.08*bend
 for(const s of ['L','R']){
 const sign=s==='L'?1:-1
 v.at('Thigh'+s).rotation.x=-.65*sin(f*3.14)-.11*f
 v.at('Shin'+s).rotation.x=1.1*sin(f*3.14)+.13*f
 v.at('Arm'+s).rotation.z=sign*(.12+(hide===3?.11:.61)*sin(f*2.4))
 v.at('Arm'+s).rotation.x=-.58*sin(f*4)
 }
 v.h.rotation.z=.18*f
 }


 const path=[[-3,9.3],[-4.8,8.35],[-2,9.7],[-2.12,8.8],[-4.5,9.1]]
 function tick(dt){
 time+=dt;action=null;advanceHits8(dt)
 flash.intensity*=Math.exp(-dt*7)
 if(wait>0){
 if(voice?.duration&&Number.isFinite(voice.duration)&&!voice.paused)wait=voice.duration-voice.currentTime+.17
 else wait-=dt
 if(wait<=0){wait=0;nextLine8()}
 }
 if(track){
 const inside=(eye[0]>0&&eye[0]<13.5&&eye[2]>2.15&&eye[2]<13.5)||(eye[0]<-5.7&&eye[0]>-11.4&&eye[2]<-5.1)
 const d=distance(-1.22,8.55),local=phase<6
 track.volume=(local?.51/(1+.048*d*d)*(inside?.35:1):.21)*(wait>0?.46:1)
 if(track.spatial){
 track.spatial.pan.pan.setTargetAtTime(local?.84*sin(Math.atan2(-1.22-eye[0],eye[2]-8.55)-yaw):0,ctx.currentTime,.08)
 track.spatial.filter.frequency.setTargetAtTime(inside&&local?780:16500,ctx.currentTime,.1)
 }}

 if(!tune&&phase===0&&step===0)music(6)
 yardLife(dt)
 let objective=''
 if(phase===0){
 const [x,z,title,verb,,,y]=tasks[step]
 objective=title
 if(step===13)weaveMeat.color.lerp(new T.Color(0x805038),dt*.23)
 if(!wait&&(step!==24||partyTime>=55&&!K.moving)&&!(step>=20&&step<=22)&&near(x,z,y)&&!(step===13&&time<3))hint(verb,goTask)
 else if(!wait&&step>3&&near(-1.22,8.55))hint('Сменить трек',()=>{music(tune%3+1);talk(++swaps%3?'4.2':'4.3')})
 if(step===19&&D.moving){objective='Иди за Дэком за дом';action=null}
 if(step>=20&&step<=22&&!wait&&!flight)hint('Бросить петарду',()=>launch(true))
 if(step===24&&partyTime>=55&&K.moving){action=null;objective='Подожди Костяна у мангала'}
 if(step===24&&partyTime<55){
 action=null
 if(partyTime<15)objective='Отдохни с пацанами'
 else{
 objective='Танцы у мангала'
 if(dancing||near(-5,7,1.58,5))hint(dancing?'Закончить танец':'Танцевать',()=>dancing=!dancing)
 }}
 if(step===25&&!arrived){objective='Иди за Костяном в теплицу';action=null}
 }
 if(phase===1)objective='ЛКМ — бросить камень в вазу · '+score+'/3 · осталось '+(5-trials)
 if(phase===2&&time>4&&!hit){hit=true;flash.position.set(-4,1.56,10.48);flash.intensity=39;rustle()}
 if(dancing){ch.roll=.064*sin(elapsed*6);eye[1]+=.058*sin(elapsed*12);lens.fov=71+1.6*sin(elapsed*6)}
 else if(phase===3){ch.roll=.036*sin(time*2);lens.fov=69+5*sin(time*1.6)}
 else {ch.roll=0;lens.fov=69}
 if(phase===4){
 objective='Возвращайся к мангалу'
 if(distance(-5,7)<3.3&&!wait){stage(5);talk('0.48');breathe('hunt')}
 }
 if(phase===5){
 objective='Что за шум в теплице?'
 if(time>4){R.root.rotation.y=Math.atan2(7.44-R.root.position.x,-9.41-R.root.position.z)}
 if(time>8){music(4);fx(1500,.68,.44);K.root.visible=false;seek()}
 }
 if(phase===6){
 const [x,z,y,label]=scenes[hide]
 const limit=[0,21,54,30,51,31,32,58][hide]
 objective=label+(hide?' · '+Math.ceil(Math.max(0,limit-time))+' с':'')
 if(near(x,z,y+1.58,1.29))hint(label,refuge)
 if(limit&&time>limit){stage(16,true);fx(102,.38,.55);$('fade').style.opacity=1}
 }
 if(phase===16&&time>1.3){$('fade').style.opacity=0;const [x,y,z,a,b]=checkpoint;position47(x,z,a,b,y);seek()}
 if((phase===7||phase===8)&&hide===5)eye[1]=4.48
 if(phase===7){
 if(hide===2||hide===4)eye[1]=hide===2?.42:3.57
 if(hide===2&&speaker===null&&!phoneRing){phoneRing=true;for(let i=0;i<5;i++)fx(1220,.18,.23,i*.28,0,1020)}
 if(hide===7){objective='Задержи дыхание · держи пробел';if(keys.has('Space')){ready+=dt;if(breath)breath.volume=.012}else if(breath)breath.volume=.27}
 }
 if(phase===8){
 if(hide===2||hide===4)eye[1]=hide===2?.42:3.57
 const [, ,y,,v,u,w]=scenes[hide],f=smooth47((time-.26)/.85)
 if(hide===7&&ready<.45){ready=0;stage(16,true);$('fade').style.opacity=1;return}
 if(hide===3){
 while(bathCount<bathBeats.length&&time>=bathBeats[bathCount]){bathCount++;bathImpact()}
 if(bathCount===5)fall(v,smooth47((time-bathBeats[4])/.85))
 else if(bathCount){
 const recoil=sin(Math.PI*Math.min(1,(time-bathBeats[bathCount-1])/.31))
 v.h.rotation.x=.39*recoil;v.body.position.y-=.088*recoil
 }
 }else{
 if(time>=.26)strike8(v,y)
 fall(v,f)
 

 }
 if(!wait&&time>(hide===3?4.16:1.53))endShot()
 }
 if(phase===9){
 objective='Проверь теплицу за домом'
 if(near(7.45,-9.58)&&!wait)collected<3?hint('Забрать фотографию',()=>pick(1)):hint('Посмотреть запись на телефоне',reach)
 }
 if(phase===11){
 objective='Костян…'
 if(near(7.44,-9.36))hint('Снять шлемофон',()=>{
 helmet=true;stage(12,true);lens.attach(K.hat);K.hat.rotation.set(.26,-.46,.11);rustle()})
 }
 if(phase===12){
 K.hat.position.lerp(new T.Vector3(.05,-.135,-.48),Math.min(1,dt*4))
 if(time>1.26&&!hit){hit=true;talk('0.42',()=>stage(13,true))}
 }
 if(phase===13&&time>3){
 red.intensity=7+6*sin(14*time);flash.position.set(7.73,1.56,-8.71);flash.intensity=6-5*sin(14*time)
 if(!hit){hit=true;play8('siren',.65)}
 hint('Проснуться',morning)}
 if(phase===10&&time>impact8&&!hit){hit=true;fx(95,.26,.4)}
 if(phase===15){objective='Уйти с дачи можно через железную калитку у прихожей'
 if(!ended&&near(-1.58,15.91,1.54,1.48)&&Math.abs(eye[0]+1.58)<.93)hint('Завершить уровень',()=>{
 ended=true;stage(17,true);$('fade').style.transition='opacity .52s';$('fade').style.opacity=1
 })}
 if(phase===17&&time>.65){
 stage(18,true)
 requestAnimationFrame(()=>{
 ch.dispose();exploration=null;hq=false;afterDacha8=back47=true
 $('prompt').textContent=$('msg').textContent=$('help').textContent=''
 $('dot').hidden=false
 startCourtReturn()
 })
 }
 if(phase===0&&step<25&&!sip&&(!action||step===24&&partyTime<55)&&!wait&&near(-2.9,8.48,1.58,1.13)){
 const cigarette=eye[0]>-2.89
 hint(cigarette?'Закурить · пачка справа':'Выпить пива · бутылка слева',()=>{
 smoking=cigarette;sip=3
 if(smoking)playSample('puff',.52)
 else for(let j=0;j<3;j++)fx(215+j*29,.12,.068,.7+j*.39,0,96)
 })
 }
 $('help').textContent=objective
 }
 return {tick,use(){if(!action)return ch.fixed;const run=action;action=null;run();return true}}
}

