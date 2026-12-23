'use strict'
const playing=new Set(),loops=new Map()
let lastMode='night',speaking=null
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

 return
 }
 const idx=gg.findIndex(s=>msg.startsWith(s))
 // The supplied 14.wav duplicates Java's response in 13.wav.
 if(idx>=0&&idx!==13)sequence('гг'+(1+idx))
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
 if(mode==='load'){audioHit('ошибка',.19)}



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
 if(outro)levels.финал=.31*(exitTime===null?1:Math.max(0,1-(time-exitTime)/4))
 }else if(['school','exam'].includes(mode)){
 levels.подводой=.25;levels.пузыри=.13
 levels[mode==='exam'?'экзамен':'ад']=.17
 }else if(['swim','wave','crowd','applause'].includes(mode)){
 levels.день=.22;levels[mode==='crowd'||mode==='applause'?'двойники':'ад']=.2
 }
 for(const [k,v] of Object.entries(levels))if(v>0&&running&&!loops.has(k)){
 const a=new Audio(filesNab[k]);a.loop=k!=="финал";a.volume=0;loops.set(k,a)
 }
 for(const [k,a] of loops){
 const v=running&&!(host.muted()&&/^(финал|окно|колонка|экзамен|ад|двойники)/.test(k))?Math.max(0,levels[k]||0):0
 if(v===0){if(!a.paused)a.pause();continue}
 a.volume=v*(speaking&&!speaking.paused?.48:1)
 if(a.paused&&!a.ended)a.play().catch(()=>{})
 }

}
// Level the eyes and blend the portrait into the opaque head albedo.
function portrait(){
 const im=new Image()
 im.onload=()=>{
 const map=texture((c,w,h)=>{
 // Sample the original continuously, including across the bridge of the nose.
 const source=document.createElement('canvas')
 source.width=im.width;source.height=im.height
 const ctx=source.getContext('2d')
 ctx.drawImage(im,0,0)
 const rgb=ctx.getImageData(0,0,im.width,im.height).data
 const out=c.createImageData(w,h),co=Math.cos(.121),si=Math.sin(.121)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 const u=(i-256)/1.34,v=(j-238)/1.03
 const x=co*u+si*v,y=co*v-si*u
 const X=222+5*Math.exp(-(((y-63)/42)**2))+x*(1.015-.12*Math.tanh(x/33))
 const Y=252+y
 const ix=Math.floor(X),iy=Math.floor(Y),tx=X-ix,ty=Y-iy
 if(iy<0||iy>=im.height-1||ix<0||ix>=im.width-1)continue
 const n=4*(iy*im.width+ix),m=n+4*im.width,d=4*(j*w+i)
 for(let k=0;k<3;k++)out.data[d+k]=(1-ty)*((1-tx)*rgb[n+k]+tx*rgb[n+k+4])+ty*((1-tx)*rgb[m+k]+tx*rgb[m+k+4])
 out.data[d+3]=255
 }
 // Remove lighting from the source photo while keeping local facial detail.
 const pixels=out.data,lum=new Float32Array(w*h),sum=new Float64Array((w+1)*(h+1))
 for(let y=0;y<h;y++){
 let row=0
 for(let x=0;x<w;x++){
 const i=y*w+x,k=i*4
 row+=lum[i]=pixels[k+3]?pixels[k]*.3+pixels[k+1]*.59+pixels[k+2]*.11:145
 sum[(y+1)*(w+1)+x+1]=sum[y*(w+1)+x+1]+row
 }}
 const base=[182,131,123],at=(x,y)=>sum[y*(w+1)+x]
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const l=Math.max(0,x-29),r=Math.min(w,x+30),u=Math.max(0,y-24),d=Math.min(h,y+25)
 const avg=(at(r,d)-at(l,d)-at(r,u)+at(l,u))/((r-l)*(d-u))
 const i=y*w+x,k=i*4
 const fade=1-T.MathUtils.smoothstep(Math.hypot((x-256)/164,(y-260)/203),.61,1)
 const detail=(lum[i]-avg)*.88+Math.min(0,avg-144)*.27
 for(let j=0;j<3;j++)pixels[k+j]=base[j]+fade*(detail+.13*(pixels[k+j]-lum[i]-base[j]+145))
 pixels[k+3]=255
 }
 c.putImageData(out,0,0)
 },512,512)
 nagSkin.map=map;nagSkin.color.set(0xffffff);nagSkin.needsUpdate=true
 }
 im.src=nabDetails.portrait
 const ribbon=new Image()
 ribbon.onload=()=>{gold.material.map=texture((c,w,h)=>c.drawImage(ribbon,0,0,w,h),1024,144);gold.material.needsUpdate=true}
 ribbon.src=filesNab.лента
}
portrait()
