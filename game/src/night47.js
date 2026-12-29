// The same canvas is the monitor texture and the full-screen reading view.
function summer47(ending=false){
 const canvas=$('novel47'),g=canvas.getContext('2d'),texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace
 const pages=[
  [0,'Лена','Семён… Ты сегодня ночью свободен?'],
  [0,'Семён','А что?'],
  [0,'Лена','Приходи ко мне в домик после отбоя.'],
  [0,'Лена','Моя розовая пиздёнка набухла и жаждет получить твоего жилистого кабана'],
  [0,'Семён','Договорились. А как я пойму, что ты не спишь?'],
  [0,'Лена','Я оставлю свет в окне.'],
  [-1,'','Вечером…'],
  [1,'Семён','Ух, как шишка дымиться! Наконец-то я лишусь девственности'],
  [1,'Семён','Так… А почему свет не горит?'],
  [1,'Семён','Леночка? Открывай, блядина, я принёс нам чипсы лейс с крабом и гусарские презервативы.'],
  [1,'','Дверь была приоткрыта. Я шагнул внутрь.'],
  [2,'Семён','Леночка, не-е-ет!'],
  [2,'Семён','Да как же так… Ты же только что была у реки.'],
  [2,'Семён','Лена! Слышишь меня? Я не останусь девственником!!!'],
  [2,'Семён','Убирай штаны нахуй, я не останусь девственником! Я НЕ ОСТАНУСЬ ДЕВСТВЕННИКОМ, СУКА']
 ]
 if(ending)pages.splice(0,pages.length,...lakeLines47.map(text=>[0,'Анел',text]))
 let page=0,chars=pages[0][2].length,flash=0
 const compose=ending?anelFrame47():null
 let still
 const sources=['@@lake47.png@@',...(ending?['@@cross47.png@@']:['@@cabin47.png@@','@@flash47.png@@'])]
 const images=sources.map(data=>{
  const image=new Image()
  image.onload=draw;image.src='data:image/png;base64,'+data
  return image
 })
 function draw(){
  const [id,name,line]=pages[page],image=images[id]
  g.fillStyle='#060b11';g.fillRect(0,0,1280,720)
  if(ending){
   if(!still&&images.every(img=>img.naturalWidth))still=compose(image,images[1])
   if(still)g.drawImage(still,0,0)
  }else if(image?.naturalWidth){
   const h=id===2?image.height*.75:image.height
   g.drawImage(image,0,(image.height-h)/2,image.width,h,0,0,1280,720)
  }
  g.textAlign='left'
  if(id===-1){
   g.font='italic 54px Georgia';g.fillStyle='#f8e2ad';g.textAlign='center'
   g.fillText(line,640,364)
  }else{
   g.fillStyle=ending?'rgba(9,4,12,.94)':'rgba(12,35,38,.90)';g.fillRect(64,520,1152,158)
   g.strokeStyle=ending?'#f26162':'#e3c88a';g.lineWidth=2;g.strokeRect(70,526,1140,146)
   if(name){
    g.fillStyle=ending?'#870f1c':'#193b3c';g.fillRect(96,491,212,51);g.strokeRect(96,491,212,51)
    g.font='bold 30px Georgia';g.fillStyle=ending?'#f3fcff':id===0&&name==='Лена'?'#f0abff':'#ffe6a5'
    g.fillText(name,118,527)
   }
   g.fillStyle=ending?'#e2f2ff':'#fff4d5';g.font='32px Georgia'
   const shown=line.slice(0,Math.floor(chars))
   if(ending&&line.includes('ОНИ')){
    const at=line.indexOf('ОНИ')
    g.fillText(shown.slice(0,at),110,601)
    g.fillStyle='#ff4949';g.fillText(shown.slice(at,at+3),110+g.measureText(line.slice(0,at)).width,601)
    g.fillStyle='#e2f2ff';g.fillText(shown.slice(at+3),110+g.measureText(line.slice(0,at+3)).width,601)
   }else g.fillText(shown,110,601,1050)
   g.font='18px Arial';g.fillStyle=ending?'#ee9092':'#e4c784'
   g.fillText('БЕСКОНЕЧНОЕ ЛЕТО',110,652)
   if(chars>=line.length)g.fillText(ending?'ЛКМ  ·  ДАЛЬШЕ   ◆':'ДАЛЬШЕ   ◆',ending?968:1040,652)
  }
  if(flash>0){g.fillStyle='rgba(255,255,255,'+flash+')';g.fillRect(0,0,1280,720)}
  texture.needsUpdate=true
 }
 function next(){
  if(flash>0)return
  if(chars<pages[page][2].length)chars=pages[page][2].length
  else if(page===pages.length-1)return true
  else{
   page++;chars=ending||pages[page][0]===-1?pages[page][2].length:0
   if(pages[page][0]===2&&pages[page-1][0]!==2){
    playSample('scream47',.24);fx(95,.9,.28,0,0,105);flash=1
   }
  }
  draw()
 }
 function tick(dt){
  if(!flash&&chars>=pages[page][2].length)return
  flash=Math.max(0,flash-dt*2.7);chars+=dt*41;draw()
 }
 draw()
 return {canvas,texture,next,tick,finalScene:()=>pages[page][0]===2}
}

function night47(scene,kettle){
 const novel=summer47()
 const glass=group(scene,4.38,.974,9.94)
 glass.name='tea47'
 const clear=new T.MeshStandardMaterial({color:0xc9f0ff,transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide})
 mesh(glass,new T.CylinderGeometry(.056,.044,.155,18,1,true),clear,0,.078,0)
 mesh(glass,new T.TorusGeometry(.056,.003,8,28),0xc9e6ee,0,.156,0).rotation.x=Math.PI/2
 cube(glass,0,.045,0,.054,.072,.013,0xbda577)
 rod(glass,[0,.08,0],[0,.16,-.057],.0018,0xffefd7)
 rod(glass,[0,.16,-.057],[0,.096,-.062],.0018,0xffefd7)
 cube(glass,0,.09,-.062,.034,.033,.004,0xde2921)
 const tea=rod(glass,[0,0,0],[0,.128,0],.042,0x974411,.05)
 const water=rod(scene,[4.38,1.08,9.94],[4.38,1.38,9.94],.009,clear)
 const burner=new T.PointLight(0x719aff,0,.65)
 burner.position.set(5.06,1.01,9.81);scene.add(burner)
 const steam=Array.from({length:10},()=>egg(scene,0,0,0,.026,.057,.024,
  new T.MeshBasicMaterial({transparent:true,opacity:.1,depthWrite:false})))
 const goals={intro:'Подойди к компьютеру',cold:'Вскипяти чайник на кухне',heating:'Чайник нагревается…',hot:'Налей кипяток в стакан с пакетиком',pour:'Завариваем чай…',ready:'Забери чай',carry:'Вернись к компьютеру с чаем',done:'Сходи на кухню поесть'}
 let stage='intro',time=0,origin,subtitle='',until=0
 const theme=score47('summer47',.19)
 const dread=()=>stage==='read'&&novel.finalScene()
 let video=familyVideo47(),track=null,nextTrack='family47'
 function soundtrack(){
  if(!mix||!video||track||!clips[nextTrack])return
  const source=ctx.createBufferSource(),gain=bus(mix.main,nextTrack==='family47'?.21:.35)
  source.buffer=clips[nextTrack]
  source.connect(gain)
  track={source,gain}
  source.onended=()=>{
   track=null
   nextTrack=nextTrack==='family47'?'firstDate47':'family47'
   soundtrack()
  }
  source.start()
 }
 function finishTea(){
  video.texture.dispose();video=null
 }
 function stopPlaylist(){
  if(!track)return
  const {source,gain}=track,now=ctx.currentTime
  source.onended=null
  gain.gain.setValueAtTime(gain.gain.value,now)
  gain.gain.linearRampToValueAtTime(0,now+.35)
  source.stop(now+.35)
  track=null
 }
 const locked=()=>['sit','read','stand','clip','fall'].includes(stage)
 const memory=keepsake47(scene,1,3.215,1.386,8.87,Math.PI/2)
 const glitch=windowGlitch47(scene)
 const outside=()=>stage==='fall'||stage==='white'
 const change=next=>{stage=next;time=0}
 let pendingVoice=null
 function say(key,line){
  subtitle=line;pendingVoice=key;until=elapsed+5
 }
 const near=(x,z,r)=>Math.hypot(x-eye[0],z-eye[2])<r
 const byPC=()=>near(4.08,2.84,1.4)
 const byPhoto=()=>!memory.taken&&near(3.21,8.87,1.19)&&eye[0]>3.23
 function action(){
  if(byPhoto())return 'забрать фотографию с холодильника'
  if(stage==='cold'&&near(5.06,9.94,1.48))return 'включить чайник'
  if(stage==='hot'&&near(4.38,9.94,1.52))return 'налить кипяток в стакан'
  if(stage==='ready'&&near(4.38,9.94,1.52))return 'взять чай'
  if(stage==='carry'&&memory.taken&&byPC())return 'сесть за компьютер'
 }
 function use(){
  if(locked()){click();return true}
  if(byPhoto()){memory.take();return true}
  if(!action())return false
  if(stage==='cold'){
   change('heating');fx(1200,.2,.13)
  }else if(stage==='hot'){
   change('pour')
   for(let i=0;i<9;i++)fx(490+i%3*141,.32,.068,.51+i*.1)
  }else if(stage==='ready'){
   change('carry');fx(2100,.18,.07)
  }else{
   origin={eye:eye.slice(),yaw,pitch}
   stopPlaylist()
   glass.position.set(4.55,.812,2.28);glass.rotation.y=0
   keys.clear();$('dot').hidden=true;change('sit')
  }
  return true
 }
 function click(){
  if(stage!=='read'||!novel.next())return
  novel.canvas.hidden=true;change('stand')
 }
 function tick(dt){
  time+=dt
  if(stage==='intro'&&byPC()){
   change('cold')
   say('tea47','Завтра в школу не надо, и предки уехали. Всю ночь буду ебашить в «Бесконечное лето», только чай ёбну.')
  }
  if(stage==='heating'&&time>=1.55){change('hot');fx(1700,.75,.084,0,0,1770)}
  if(stage==='pour'&&time>=1.95){change('ready');fx(720,.23,.09)}
  const pouring=stage==='pour',hot=stage==='hot'
  burner.intensity=(hot||stage==='heating') ? .24 : 0
  if(burner.intensity&&Math.floor(time*6)!==Math.floor((time-dt)*6))fx(2500,.52,.039)
  const lift=pouring?Math.min(1,time*2,(1.95-time)*2):0
  kettle.position.set(5.06-.43*lift,1.12+.315*lift,9.94);kettle.rotation.z=.84*lift
  water.visible=lift===1
  const fill=pouring?Math.min(1,Math.max(0,time-.5)):['intro','cold','heating','hot'].includes(stage)?0:1
  if(video&&fill===1)finishTea()
  soundtrack()
  theme((stage==='sit'||stage==='read')&&!dread(),.35)
  if(video)video.draw(elapsed)
  tea.visible=fill>0;tea.scale.y=fill;tea.position.y=.064*fill
  steam.forEach((p,i)=>{
   p.visible=hot||pouring||stage==='ready'
   const t=(time*.95+i*.1)%1
   p.position.set((hot?4.84:4.38)+.033*sin(t*6+i), (hot?1.26:1.13)+t*.29,9.94+.026*cos(i))
   p.material.opacity=.16*(1-t)
  })
  if(stage==='carry'){
   const forward=.38*cos(pitch)+.245*sin(pitch)
   glass.position.set(eye[0]+forward*sin(yaw)+.22*cos(yaw),
    eye[1]+.38*sin(pitch)-.245*cos(pitch)-.08,
    eye[2]-forward*cos(yaw)+.22*sin(yaw))
   glass.rotation.y=Math.PI-yaw
  }
  if(stage==='sit'||stage==='stand'){
   const t=Math.min(1,time/1.05),f=t*t*(3-2*t),a=stage==='sit'?f:1-f
   const seat=[4.19,1.25,2.59]
   eye.forEach((_,i)=>eye[i]=origin.eye[i]+a*(seat[i]-origin.eye[i]))
   yaw=origin.yaw-a*Math.atan2(sin(origin.yaw),cos(origin.yaw))
   pitch=origin.pitch-a*(origin.pitch+.1)
   if(t===1){
    if(stage==='sit'){change('read');novel.canvas.hidden=false}
    else{
     change('done');$('dot').hidden=false
     say('dinner47','Да-а, жалко Леночку. Пойду въебу маминых тушёных говяжьих анусов.')
    }
   }
  }
  if(stage==='read'){novel.tick(dt);eye[1]=1.25}
  if(stage==='done'&&eye[0]>2.52&&eye[2]>7.1&&eye[2]<8.5){
   change('corner')
   glitch.photo.visible=true
   say('corner47','Это чё за хуйня в углу слева?')
  }
  if(stage==='corner'&&near(6.48,7.38,1.58)){
   change('clip');keys.clear();glitch.start()
  }
  if(stage==='clip'&&glitch.cross(time))change('fall')
  if(stage==='fall'&&glitch.drop(time))change('white')
  else if(stage==='white'){
   eye[1]-=glitch.depth
   if(time>=10){startFinale(glitch);return}
  }
  if(pendingVoice&&mix&&clips[pendingVoice]){
   speak(pendingVoice)
   until=elapsed+Math.max(5,clips[pendingVoice].duration+.2)
   pendingVoice=null
  }
  $('msg').textContent=(!locked()||stage==='clip')&&!outside()&&elapsed<until?'Костян — '+subtitle:''
  $('help').textContent=locked()||!goals[stage]?'':goals[stage]+'   ·   '+$('help').textContent
  if(stage==='carry'&&!memory.taken)$('help').textContent='Забери фотографию с холодильника на кухне'
  const prompt=action()
  if(locked()||outside()||prompt)$('prompt').textContent=prompt?'E — '+prompt:''
 }
 function nextStage(){
  if(!memory.taken){note('Сначала забери фотографию с холодильника');return}
  pendingVoice=null;until=0
  if(['intro','cold','heating','hot','pour','ready','carry'].includes(stage)){
   if(track){track.source.onended=null;track.source.stop();track=null}
   if(video)finishTea()
   position47(3.38,3.2,0,-.12)
   change('carry');use()
  }else if(['sit','read','stand'].includes(stage)){
   novel.canvas.hidden=true;theme(false,.08)
   position47(1.6,6.1,Math.PI,-.08);change('done')
  }else{
   position47(10.9,8.19,-Math.PI/2,0,1.58-glitch.depth)
   startFinale(glitch)
  }
 }
 return {nextStage,get texture(){return video?.texture??novel.texture},dread,tick,use,click,locked,outside,white:glitch.white,free:glitch.free}
}

// A video page on the PC until the glass is full.
function familyVideo47(){
 const gif=animatedGif47('@@family47.gif@@')
 const g=canvas2(1024,620),texture=new T.CanvasTexture(g.canvas)
 texture.colorSpace=T.SRGBColorSpace
 const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
 function text(str,x,y,size,color='#212121',bold=false){
  g.font=(bold?'bold ':'')+size+'px Arial';g.fillStyle=color;g.fillText(str,x,y)
 }
 rect(0,0,1024,620,'#f4f4f4')
 rect(0,0,1024,55,'white')
 text('☰',20,36,23);rect(63,12,47,31,'#eb1111');text('▶',77,36,22,'white')
 text('YouTube',116,37,29,'#151515',true)
 rect(292,11,454,33,'#ccc');rect(293,12,401,31,'white')
 text('blink 182 family reunion',305,34,19);text('⚲',713,35,23)
 text('ВОЙТИ',923,35,17,'#286bb8',true)
 rect(17,70,652,367,'#090909')
 text('blink-182 — Family Reunion',18,470,27,'#111',true)
 text('1 337 228 просмотров',19,498,18,'#555')
 text('▲  13 тыс.       ▼  47       ПОДЕЛИТЬСЯ',332,496,16,'#555',true)
 rect(18,511,650,1,'#ccc');text('Комментарии  •  228',19,540,20,'#222',true)
 rect(19,555,39,39,'#3b7984');text('К',31,583,22,'white',true)
 text('Костян   •   5 минут назад',72,569,16,'#555',true)
 text('на повторе до утра',72,593,18)
 text('Следующее',690,89,20,'#333',true)
 text('АВТОВОСПРОИЗВЕДЕНИЕ',840,87,12,'#666',true)
 const suggestions=['First Date','All The Small Things','What’s My Age Again?','Dammit','I Miss You']
 suggestions.forEach((title,i)=>{
  const y=105+i*101
  rect(690,y,145,86,['#ed934b','#4087ac','#643d78','#98294b','#29364b'][i])
  for(let j=0;j<20;j++)rect(690+j*7,y+62-15*sin(i+j),5,24+15*sin(i+j),'#161723')
  text('blink-182',696,y+34,26,'#fff',true)
  rect(788,y+63,47,23,'#181818');text(['3:32','2:53','2:27','2:45','3:47'][i],793,y+80,16,'white')
  text(title,845,y+22,15,'#151515',true);text('blink-182',845,y+46,16,'#666')
  text((i+2)+' млн просмотров',845,y+69,14,'#777')
 })
 let last=-1
 function draw(t){
  const n=Math.floor(t*24)
  if(n===last)return
  last=n
  const frame=gif(t)
  if(frame)g.drawImage(frame,99,70,489,367)
  const duration=clips.family47?.duration||35.73,seconds=Math.floor(t%duration)
  rect(17,396,652,41,'#111');rect(26,398,632,4,'#aaa')
  rect(26,398,632*(t%duration)/duration,4,'#f00')
  text('Ⅱ    ▶    0:'+String(seconds).padStart(2,'0')+' / 0:35',35,426,18,'white')
  text('⚙     ⛶',594,428,21,'white')
  texture.needsUpdate=true
 }
 return {draw,texture}
}

// The kitchen window is on the east wall, centred at z=8.19.
function windowGlitch47(scene){
 const portrait=new T.TextureLoader().load('data:image/jpeg;base64,@@corner47.jpg@@')
 portrait.colorSpace=T.SRGBColorSpace
 // The left drape reaches z=7.50 and the lace projects to x=6.535.
 const height=.64
 const photo=mesh(scene,new T.PlaneGeometry(height*853/1280,height),new T.MeshBasicMaterial({map:portrait}),6.39,2.5-height/2,7.82)
 photo.rotation.y=-Math.PI/2;photo.visible=false;photo.name='corner-photo'
 const white=new T.Scene()
 white.background=new T.Color(0xffffff)
 // The unlit shell and background have identical colour, without fog, AO or grain.
 const shell=new T.MeshBasicMaterial({color:0xffffff,side:T.BackSide})
 const depth=3,ceiling=3.2
 cube(white,11.3,(ceiling-depth)/2,8.19,9,ceiling+depth,6.8,shell)
 const free=(x,z)=>x>7.02&&x<15.58&&z>5.01&&z<11.37
 // A single low-resolution, reversed impostor, with deliberately broken UVs.
 const g=canvas2(56,44)
 function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 rect(0,0,56,44,'#998c72');rect(2,2,52,39,'#34425a')
 for(let i=0;i<31;i++){
  const x=(i*17)%51+2,y=21+(i*7)%16
  rect(x,y,3,41-y,'#1c2438');rect(x,y+1,1,2,i%3?'#5c6879':'#f1ae58')
 }
 for(const x of [1,17,52])rect(x,0,3,43,'#c7bf9c')
 rect(0,10,56,2,'#dad0af');rect(0,41,56,3,'#aca282')
 for(let i=0;i<12;i++)rect(i*5,1,2,40,'#ded4bd42')
 const map=new T.CanvasTexture(g.canvas)
 map.colorSpace=T.SRGBColorSpace;map.magFilter=map.minFilter=T.NearestFilter
 map.wrapS=T.RepeatWrapping;map.repeat.x=-1.09;map.offset.x=.98
 const reverse=mesh(white,new T.PlaneGeometry(1.86,1.62),new T.MeshBasicMaterial({map}),6.82,1.61,8.19)
 reverse.rotation.y=Math.PI/2;reverse.name='window-back'
 // Mouse look is locked by exploration.locked(). Never change yaw or pitch here.
 const speed=1.72,wallX=6.71
 let startX,startZ,exitZ
 function start(){
  startX=eye[0];startZ=eye[2]
  exitZ=Math.max(7.4,Math.min(8.97,startZ))
  $('dot').hidden=true
 }
 function cross(t){
  eye[0]=Math.min(wallX,startX+speed*t)
  eye[2]=startZ+(exitZ-startZ)*(eye[0]-startX)/(wallX-startX)
  eye[1]=1.58
  if(eye[0]<wallX)return false
  $('shade').hidden=true
  return true
 }
 function drop(t){
  eye[0]=wallX+speed*t
  const distance=4.905*t*t
  eye[1]=1.58-Math.min(depth,distance)
  if(distance<depth)return false
  fx(116,.36,.25);fx(320,.18,.09)
  return true
 }
 return {photo,white,free,start,cross,drop,depth}
}

// Called each frame so a late decode can join the scene without restarting the cue.
function score47(key,volume,offset=0){
 let source,gain
 return (playing,fade=.8)=>{
  if(!mix||!clips[key])return
  const now=ctx.currentTime
  if(playing&&!source){
   source=ctx.createBufferSource();source.buffer=clips[key];source.loop=true
   const output=bus(mix.main,0)
   gain=output.gain;source.connect(output)
   gain.setValueAtTime(0,now);gain.linearRampToValueAtTime(volume,now+.65)
   source.start(0,offset)
  }else if(!playing&&source){
   const current=gain.value
   gain.cancelScheduledValues(now);gain.setValueAtTime(current,now)
   gain.linearRampToValueAtTime(0,now+fade)
   source.stop(now+fade);source=null
  }
 }
}

// The last dream keeps the original face under a separate cel for the hair and suit.
function anelFrame47(){
 const c=canvas2(1280,720)
 const ink='#242039',white='#e5e5f4',navy='#151931'
 const draw=(color,d,edge=ink,width=1.35)=>{
  const shape=new Path2D(d)
  if(color){c.fillStyle=color;c.fill(shape)}
  if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke(shape)}
 }
 const shade=(a,b,top,bottom)=>{
  const grad=c.createLinearGradient(0,a,0,b)
  grad.addColorStop(0,top);grad.addColorStop(1,bottom)
  return grad
 }
 return (image,backdrop)=>{
  c.save()
  c.filter='blur(1.4px) contrast(1.1)'
  c.drawImage(backdrop,8,0,406,240,228,-2,1225,724)
  c.translate(228,0);c.scale(-1,1)
  c.drawImage(backdrop,8,0,54,240,-1,-2,230,724)
  c.restore()
  c.save()
  c.translate(352,-80);c.scale(1.39,1.39);c.translate(-570,0)
  c.lineJoin='round'
  const outline='M484 594 L492 487 L472 397 Q459 325 490 313 L528 295 L530 264 L579 260 L590 294 L625 307 Q655 315 654 366 L643 450 L657 594Z'
  c.shadowBlur=23;c.shadowColor='#f73442';draw(navy,outline)
  c.shadowBlur=0
  draw(shade(310,500,'#fff2ed','#abaacb'),outline)
  draw(navy,'M492 318 L530 295 L599 299 L634 322 L638 365 L623 433 L638 521 L506 530 L512 450 L486 379Z')
  draw(white,'M532 275 L578 269 L589 295 L611 303 L621 346 L632 389 L617 419 L624 442 L613 456 L622 513 L518 514 L525 453 L510 432 L517 418 L502 397 L516 337 L512 306 L526 297Z')
  draw('#c1bbd5','M517 341 L513 390 L522 409 L537 414 L514 416 L502 397Z M617 346 L616 392 L607 412 L621 414 L632 389Z',null)
  draw(null,'M567 364 L568 383 M519 411 Q536 420 554 413 M581 413 Q602 417 615 410','#71627d',.9)
  draw('#8a8cb3','M527 306 L575 310 L593 301 L566 321 L553 317Z M507 405 L538 418 L623 410 L617 421 L561 433 L516 420Z M530 482 L613 466 L610 479 L569 490Z',null)
  draw('#f3cbd2','M528 228 L579 247 L581 280 Q552 291 530 276Z')
  draw('#9a7692','M529 247 L578 269 L579 281 L560 285Z',null)
  draw(white,'M524 294 L527 270 Q548 283 583 272 L589 296 L566 314Z')
  draw('#3c3352','M528 274 Q550 284 584 274 L585 281 L568 285 L565 296 L555 296 L551 284 L528 281Z')
  draw('#dc7857','M523 296 L509 304 L492 335 L497 350 L510 341 L513 322Z M590 295 L606 299 L627 323 L627 341 L615 333 L608 312Z')
  draw('#a3a2c6','M474 344 L484 376 L499 414 L500 449 L487 424Z M648 334 L636 355 L635 393 L650 368Z',null)
  draw('#2c3858','M477 343 Q480 335 486 339 L488 355 Q486 366 479 359Z M642 342 L648 347 L646 362 L640 364Z')
  draw('#29394b','M515 424 L548 431 L553 444 L522 438Z M587 430 L618 424 L614 437 L583 444Z')
  draw('#859775','M517 425 L548 432 L550 438 L520 432Z M588 431 L616 425 L614 430 L587 438Z',null)
  draw(null,'M567 427 L565 477 L582 484 M564 476 L541 472 M525 455 L543 461 M610 450 L599 460')
  draw('#2a344a','M553 411 A14 14 0 1 1 581 411 L567 435Z')
  for(const [r,color] of [[10,'#747c90'],[7,navy],[4,'#e28b54']]){
   c.fillStyle=color;c.beginPath();c.arc(567,411,r,0,7);c.fill()
  }
  c.fillStyle='#242944';c.font='bold italic 17px monospace';c.fillText('00',556,336)
  // Underlayer of the bob behind the chin.
  const crown='M489 219 Q478 178 511 144 Q536 109 570 111 L564 104 L579 111 L578 104 L586 112 Q638 122 654 179 Q663 229 613 263 L621 249 L599 266 L546 259 L540 270 Q511 253 502 233 L506 249Z'
  c.shadowBlur=21;c.shadowColor='#ff3343';draw('#303258',crown);c.shadowBlur=0
  c.save()
  c.clip(new Path2D('M522 190 L553 165 L616 168 L631 202 Q613 265 580 273 Q549 259 537 229 L525 223Z'))
  c.filter='saturate(.6) contrast(1.1) brightness(1.08)'
  c.drawImage(image,0,0)
  c.filter='none';c.globalCompositeOperation='color'
  c.fillStyle='#9f8ecd88';c.fillRect(516,160,120,125)
  c.restore()
  draw(null,'M538 227 Q549 257 580 273 Q608 264 620 229','#4a304c',.95)
  // Layered fringe, paired white clips and reflected red light.
  draw(shade(120,248,'#9394dc','#393a79'),
   'M486 209 Q480 164 516 137 Q543 109 572 112 L566 104 L582 112 L579 102 L588 113 Q632 112 652 169 Q668 220 613 263 L626 240 L607 257 Q622 236 624 211 Q613 197 612 187 Q608 202 597 210 L605 176 Q599 194 586 206 L589 183 L582 192 L569 169 Q560 189 547 199 L552 176 L541 207 L540 184 Q529 228 551 263 L530 242 L540 261 Q504 240 499 199 L495 225 L491 196Z')
  draw('#353665','M501 184 Q504 230 540 261 L530 242 L551 263 Q516 220 528 179 L517 207 L513 181 L510 197Z M634 175 L646 199 L638 190 Q643 222 614 261 L626 240 L607 257 Q632 228 630 200Z',null)
  draw('#b8b6ed','M515 147 Q544 120 574 121 L556 129 L567 126 L539 143 L544 136Z M594 124 Q620 132 633 152 L610 137 L616 145Z',null)
  draw(null,'M495 194 Q498 159 523 138 M522 176 Q519 206 534 228 M539 164 L540 187 M558 154 Q556 168 552 179 M574 156 L584 184 M594 153 Q594 170 588 183 M620 161 L625 184 M642 174 Q656 206 626 237','#383358',.9)
  draw('#ffe3e8','M505 166 Q510 147 535 139 L521 158 L511 178Z M611 138 Q634 144 643 165 L638 177 L624 155Z')
  draw(null,'M513 172 L517 159 L529 144 M618 143 L630 153 L639 170','#684e71',1.8)
  draw(null,'M650 167 Q667 213 615 261 M624 307 Q654 313 654 353','#ff827d',2)
  c.restore()
  c.fillStyle=shade(360,720,'#ff424200','#bd1e3880');c.fillRect(0,360,1280,360)
  filmGrain47(c)
  return c.canvas
 }
}
