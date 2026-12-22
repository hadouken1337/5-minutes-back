'use strict'
const done=new Set(),playing=new Set(),loops=new Map()
let showTasks=true,previousList='',lastMode='night',speaking=null
function audioHit(name,volume=.48,voice=false,next){
 const a=new Audio(filesNab[name]);a.nabName=name
 if(voice){
  if(speaking){speaking.pause();playing.delete(speaking)}
  speaking=a
 }
 a.volume=volume
 if(name==='нагец1'&&!filesNab[name].startsWith('data:'))a.currentTime=.14
 playing.add(a)
 a.onended=()=>{playing.delete(a);if(next)next()}
 a.play().catch(()=>playing.delete(a))
}
function sequence(...names){
 const origin=mode
 function play(){if(names.length&&mode===origin)audioHit(names.shift(),.97,true,play)}
 play()
}
const gg=['Бля, сколько','О, ещё','Пиздец','Было бы','Закрыто','Ахахаха','Бля, холодная','Фух','Всё, я','О, рабочая','А мы тут','— О, здарова','— Да ладно','Да ведь','Да ну','Бля, а там']
const effects=[
 ['Шорох гальки','камень'],['Всплеск ·','блинчик'],['Всплеск','всплеск'],['Щелчок колпачка','колпачок'],['Скрип маркера','маркер'],['Маркер скрипит','маркер'],['Звякнула','дверь'],['За дверью','дети'],['Бульканье','кальян'],['Щелчок JBL','jbl'],['Колонка выключилась','jbl'],['Звон колокольчика','колокольчик'],['Удар по банке','банка'],['Ветка','ноги'],['Плеск у ног','ноги'],['На стенке','вибрация'],['Под ногами','доски'],['Впереди','разговор'],['Резкий','всплеск'],['Из глубины','выпусник'],['Тишина','исчезновение'],['Плеск воды','лента'],['Вдалеке','чайки'],['Ребята','смех'],['Смех компании','компания'],['Смех стихает','смех'],['Шорох страниц','воспоминание']]
function voiceCue(msg,id){
 if(id==='fx'){
 const k=effects.find(([s])=>msg.startsWith('['+s))?.[1]
 if(k)audioHit(k,k==='доски'?.23:.43)
 if(k==='банка')later(.27,()=>audioHit('катится',.28))
 if(k==='колокольчик')later(.7,()=>audioHit('школа',.26))
 if(k==='лента')audioHit('последний звонок',.35)
 if(k==='кальян')audioHit('шаги',.24)
 if(k==='выпусник')done.add('Выпускник в воде')
 return
 }
 const idx=gg.findIndex(s=>msg.startsWith(s))
 if(idx>=0)sequence('гг'+(1+idx))
 if(msg.startsWith('Джава'))sequence(msg.includes('мужики')?'джава1':'джава2')
 if(msg.startsWith('Еба'))sequence('друзья1')
 if(msg.startsWith('— Пацаны'))sequence('друзья2')
 if(msg.startsWith('— Да куда'))sequence('друзья3')
 if(msg.startsWith('— Ну да'))sequence('друзья4')
 if(msg.startsWith('— НАГЕЦ'))sequence('друзья5','друзья5','друзья5')
 if(msg.startsWith('— А почему'))sequence('учительница1','нагец1','учительница2')
 if(msg.startsWith('— Слушай'))sequence('нагец8','нагец9')
}
function mixLevel(){
 const running=active&&open!=='video'&&open!=='end'
 for(let a of playing){
 if(!running)a.pause()
 else if(a.paused&&!a.ended)a.play().catch(()=>playing.delete(a))
 }
 const levels={}
 const near=(X,Z,r)=>Math.max(0,1-Math.hypot(X-x,Z-z)/r)
 if(lastMode!==mode){
 const hit={load:'глюк',wave:'волна',school:'переход',crowd:'звонок',applause:'аплодисменты',return:'успех'}[mode]
 if(hit)audioHit(hit,mode==='load'?.12:.49)
 if(mode==='load'){done.add('Телефон');audioHit('ошибка',.19)}
 if(mode==='school')done.add('Великий заплыв')
 if(mode==='crowd')done.add('Сдать ОГЭ')
 if(mode==='applause')done.add('Найти себя')
 lastMode=mode
 }
 if(mode==='night'){
 const hush=event&&time-event>11&&time-event<32
 levels.озеро=hush?.04:.24
 levels.ветер=.08
 levels.сверчки=hush?0:.15
 levels.двор=.16*near(-145,-9,16)
 levels.дорога=.09*near(29,0,13)
 levels.фонарь=.08*near(-145,-4,5)
 levels.окно=.16*near(-143,-8,14)
 if(track>=0)levels['колонка'+(track+1)]=.5*near(30,20,16)
 if(outro)levels.финал=.31*Math.min(1,(25-time+outro)/3)
 }else if(['school','exam'].includes(mode)){
 levels.подводой=.25;levels.пузыри=.13
 levels[mode==='exam'?'экзамен':'ад']=.17
 }else if(['swim','wave','crowd','applause'].includes(mode)){
 levels.день=.22;levels[mode==='crowd'||mode==='applause'?'двойники':'ад']=.2
 }
 for(const [k,v] of Object.entries(levels))if(v>0&&running&&!loops.has(k)){
 const a=new Audio(filesNab[k]);a.loop=true;a.volume=0;loops.set(k,a)
 }
 for(const [k,a] of loops){
 const v=running?Math.max(0,levels[k]||0):0
 if(v===0){if(!a.paused)a.pause();continue}
 a.volume=v*(speaking&&!speaking.paused?.48:1)
 if(a.paused)a.play().catch(()=>{})
 }
 checklist()
}
const extras=['позвонить','прочитать объявление','сесть на забор у кальяна','JBL · переключить / выключить','присесть на ограждение','загадать желание','Бросить камень','взять маркер','открыть дверь','дорисовать крестик','обновить надпись','рисовать маркером','залезть на ограждение','попробовать зажечь','проверить глубину','посидеть на камнях','Курение','Помочить ноги','Пнуть банку','Журнал']
for(let a of actions){
 const fn=a.fn
 a.fn=()=>{
 fn()
 if(a.label==='дорисовать крестик'&&!won||a.label==='обновить надпись'&&!drawn||a.label==='рисовать маркером')return
 done.add(a.label)
 if(seat==='wall'||seat==='rail')audioHit('перила',.3)
 }
}
function checklist(){
 const el=$('tasks')
 el.hidden=!active||!showTasks||open!==''
 if(el.hidden)return
 if(velocity.length()>.1)done.add('Пнуть банку')
 if(outro&&time-outro>=24)done.add('Финал')
 const row=(text,ok=done.has(text))=>'<div class="'+(ok?'done':'')+'">'+(ok?'✓　':'○　')+text+'</div>'
 const night=mode==='night'
 let list='<b>05　/　'+(night?'НАБЕРЕЖНАЯ':'НАГЕЦ')+'</b>'+row('Телефон')
 if(!night)list+=row('Великий заплыв')+row('Туфля в раковине',!shoes[0].visible)+row('Туфля под потолком',!shoes[1].visible)+row('Сдать ОГЭ')+row('Двойники '+Math.min(3,talked.size)+'/3',talked.size>=3)+row('Разговор на камне',looked)+row('Найти себя')
 else{
 list+=row('Последний звонок',restored)+['Перила','Угол дома','Камни'].map((s,i)=>row('Фото · '+s,found.has(i))).join('')+row('Выпускник в воде')+row('Лента',found.has(3))+row('Финал')
 list+='<hr><b>ПРОГУЛКА　/　TAB</b>'+extras.map(s=>row(s==='JBL · переключить / выключить'?'Включить JBL':s,done.has(s))).join('')
 }
 if(list!==previousList){el.innerHTML=list;previousList=list}
}
// Level the eyes and blend the portrait into the opaque head albedo.
function portrait(){
 const im=new Image()
 im.onload=()=>{
 const map=texture((c,w,h)=>{
 c.save()
 c.translate(256,239)
 c.scale(1.93,1.58)
 c.rotate(.194)
 c.drawImage(im,-496,-172)
 c.restore()
 c.globalCompositeOperation='destination-in'
 c.save();c.translate(247,248);c.scale(.79,1.19)
 const grad=c.createRadialGradient(0,0,0,0,0,194)
 grad.addColorStop(0,'white');grad.addColorStop(.61,'white')
 grad.addColorStop(.81,'#ffffff62');grad.addColorStop(1,'#ffffff00')
 c.fillStyle=grad;c.fillRect(-256,-256,512,512);c.restore()
 c.globalCompositeOperation='destination-over'
 c.fillStyle='#b6837b';c.fillRect(0,0,w,h)
 },512,512)
 nagSkin.map=map;nagSkin.color.set(0xffffff);nagSkin.needsUpdate=true
 }
 im.src=filesNab.нагец
 const ribbon=new Image()
 ribbon.onload=()=>{gold.material.map=texture((c,w,h)=>c.drawImage(ribbon,0,0,w,h),1024,144);gold.material.needsUpdate=true}
 ribbon.src=filesNab.лента
}
portrait()
