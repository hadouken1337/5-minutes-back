// The theatre, defendant's cage and cell share one continuous floor.
function ward47(){
 const scene=new T.Scene(),ch=chapter47('Операционная',scene)
 scene.add(ch.camera)
 function carry(item){
  ch.camera.add(item);item.position.set(.21,-.19,-.46)
  item.rotation.set(.3,-.74,-.45)
 }
 position47(.18,6.51,-.14,-.2)
 const m=finishes47(),{steel,oak:wood,iron,enamel:ivory,tile:green}=m
 const box=(...args)=>cube(scene,...args),bar=(...args)=>rod(scene,...args)
 const blocked=[]
 function solid(x,y,z,w,h,d,m){
  blocked.push([x,z,w/2+.18,d/2+.18])
  return box(x,y,z,w,h,d,m)
 }
 const lit=c=>new T.MeshBasicMaterial({color:c})
 const cloth=new T.MeshStandardMaterial({color:0x328577,map:poplin})
 scene.add(new T.HemisphereLight(0xbcdde4,0x897666,.44))
 function room(z,d,color,floor){
  box(0,-.08,z,9,.16,d,floor);box(0,3.55,z,9,.1,d,color)
  for(const s of [-1,1]){
   if(z!==4)box(4.55*s,1.75,z,.1,3.5,d,color)
   box(4.49*s,.1,z,.05,.2,d,iron)
  }
 }
 room(4,8,m.tile,m.floor);room(-5,10,m.oak,m.boards);room(-12.5,5,m.plaster,m.concrete)
 // Finish the cell side of both jambs and the lintel without covering the bars.
 for(const [x,w] of [[-4.315,.37],[.985,7.03]]){
  box(x,1.75,-10.095,w,3.5,.04,m.plaster)
  box(x,.82,-10.13,w,1.64,.06,m.jade)
  box(x,1.65,-10.15,w,.067,.05,iron)
 }
 box(-3.33,3,-10.095,1.6,1,.04,m.plaster)
 const darkness=box(-3.33,1.25,-9.96,1.76,2.54,.02,lit(0x020306))
 darkness.name='cell-darkness';darkness.visible=false
 box(0,1.75,8,9,3.5,.1,green);box(0,1.75,-15,9,3.5,.1,m.plaster)
 for(const s of [-1,1]){
  for(const z of [1.5,4,6.5])box(s*2,3.45,z,1.6,.04,.43,lit(0xe6ffff))
  light47(scene,s*2,2.95,4,0xeaffff,7)
  light47(scene,s*2,2.88,-5.7,0xffd48d,6)
  for(let i=0;i<12;i++){
   box(s*4.44,1.7,-.44-i*.82,.09,3.4,.78,wood)
   box(s*4.4,1.44,-.44-i*.82,.12,.04,.78,0xc1894b)
  }
 }
 light47(scene,-.6,2.87,-12.5,0xffce97,3.9)
 box(0,3.38,-12.5,1.6,.1,.18,lit(0xc3ffda))
 function divide(cx,z,m){
  for(const s of [-1,1]){
   const edge=cx+.8*s
   box((edge+s*4.5)/2,1.75,z,4.5-edge*s,3.5,.14,m)
  }
  box(cx,3,z,1.6,1,.14,m)
 }
 for(const x of [-2.65,2.65])box(x,1.75,-.085,3.7,3.5,.025,m.oak)
 box(0,3,-.085,1.6,1,.025,m.oak)
 divide(0,0,green);divide(-3.33,-10,m.plaster)
 const exit=group(scene,-.8,0,0),gate=group(scene,-1.76,0,-.7),cell=group(scene,-4.13,0,-10)
 cube(exit,.8,1.23,0,1.6,2.46,.1,0xb7ccc5)
 cube(exit,.8,1.23,-.063,1.57,2.45,.025,m.oak)
 cube(exit,1.4,1.02,.08,.23,.06,.12,steel)
 label47(scene,'КАМЕРА № 47',-3.33,2.83,-9.89,2.3,.39)
 function bars(p,x,z,w){
  for(let i=0;i<Math.round(w/.16);i++)rod(p,[x+.08+i*.16,0,z],[x+.08+i*.16,2.73,z],.017,iron)
  for(const y of [.13,1.05,2.65])cube(p,x+w/2,y,z,w,.049,.045,iron)
 }
 gate.rotation.y=Math.PI/2;gate.name='dock-left-gate'
 bars(gate,0,0,1.6);bars(cell,0,0,1.6)
 const left=group(scene,-1.76,0,0),right=group(scene,1.76,0,0)
 left.rotation.y=right.rotation.y=Math.PI/2
 bars(left,0,0,.7);bars(left,2.3,0,.7);bars(right,0,0,3)
 bars(scene,-1.76,-3,3.52)
 // The raised bench faces the dock from the right.
 solid(2.28,.17,-7.95,3.8,.34,3.65,0x382016)
 box(2.28,.855,-6.43,3.62,1.08,.54,wood)
 box(2.28,1.43,-6.43,3.79,.1,.76,0x351b14)
 for(const x of [1.13,2.28,3.43]){
  box(x,.88,-6.147,1.06,.83,.045,0x432217)
  box(x,.88,-6.113,.97,.74,.03,0x80462a)
 }
 for(const x of [.55,4.01])box(x,.85,-7.2,.15,1.14,1.52,wood)
 const judge=actor47(scene,'judge',2.24,-7.31)
 judge.name='court-judge';judge.position.y=.34;judge.rotation.y=-.46
 box(2.32,1.29,-7.89,.85,1.88,.17,0x381d19)
 box(2.32,1.47,-7.79,.68,1.43,.07,0x542522)
 box(2.01,1.49,-6.43,.44,.026,.29,ivory).rotation.y=-.19
 bar([2.68,1.51,-6.27],[2.68,1.51,-6.58],.023,wood)
 bar([2.59,1.55,-6.58],[2.77,1.55,-6.58],.062,0x39211b)
 light47(scene,1.92,2.74,-6.45,0xffdaa1,3)
 // A continuous balustrade leaves an aisle along the left wall.
 function rail(x,z,dx,dz){
  const n=Math.ceil(Math.hypot(dx,dz)/.21)
  solid(x+dx/2,.88,z+dz/2,Math.abs(dx)+.1,.09,Math.abs(dz)+.1,wood)
  box(x+dx/2,.13,z+dz/2,Math.abs(dx)+.08,.12,Math.abs(dz)+.08,wood)
  for(let i=0;i<=n;i++){
   const a=x+dx*i/n,b=z+dz*i/n
   if(i%6===0||i===n){
    box(a,.51,b,.109,1.02,.109,wood)
    egg(scene,a,1.04,b,.07,.07,.07,0xb48444)
   }else bar([a,.16,b],[a,.85,b],.025,iron)
  }
 }
 rail(-2.51,-3,0,-6.95);rail(-2.51,-3,.75,0)
 const gallery=courtGallery47(scene,solid,box)
 light47(scene,-1.3,2.56,-5.24,0xffe6c6,2.1)
 // Breathing circuit and anaesthesia station at the head of the operating table.
 blocked.push([0,3.44,.72,1.44])
 box(0,.12,3.44,.84,.18,1.76,steel)
 box(0,.54,3.44,.51,.91,.72,ivory)
 for(let j=0;j<7;j++)box(0,.63+j*.061,3.44,.56,.035,.78,iron)
 box(0,1.056,3.44,1.09,.135,2.54,steel)
 for(const x of [-.57,.57])bar([x,1.15,2.33],[x,1.15,4.54],.024,steel)
 box(0,1.18,3.44,1.04,.12,2.52,0xc3dad2)
 const drape=patch3(scene,cloth,48,74,(u,v)=>{
  const x=(u-.5)*1.14,z=2.21+1.94*v
  const y=1.27+.237*Math.exp(-((x/.36)**2))*(.78+.21*cos(v*10))-.24*(2*u-1)**10+.014*sin(46*x+3*sin(v*13))+.014*cos(59*v+x*9)
  return [x,y,z,2*u,4*v]
 })
 drape.material.side=T.DoubleSide
 egg(scene,0,1.255,4.38,.36,.076,.25,ivory)
 egg(scene,0,1.33,4.34,.17,.148,.184,0xd1a284)
 egg(scene,0,1.34,4.43,.175,.151,.126,0xbebdb3)
 for(const s of [-1,1]){
  box(s*.064,1.471,4.346,.049,.008,.009,0x513b33)
  egg(scene,s*.166,1.325,4.32,.031,.042,.034,0xcb9279)
 }
 for(let j=0;j<14;j++){
  const a=(j-6.5)*.212
  egg(scene,.153*sin(a),1.37+.068*cos(a),4.34+.141*cos(a),.046,.048,.045,0x99978c)
 }
 egg(scene,0,1.465,4.246,.039,.006,.008,0x804d40)
 egg(scene,0,1.479,4.301,.026,.031,.043,0xba836e)
 bar([0,2.64,3.45],[0,3.48,3.45],.057,steel)
 bar([0,2.55,3.45],[0,2.7,3.45],.56,ivory)
 for(let i=0;i<8;i++)egg(scene,.35*sin(i*.785),2.54,3.45+.35*cos(i*.785),.104,.05,.104,lit(0xfffffa))
 light47(scene,0,2.35,3.41,0xe2ffff,2.2,3)
 const doc=person47(scene,'Black',1,3.21);doc.rotation.y=-1.36
 const scrubs=suiting(0x418883,poplin,rib,.26)
 for(const name of ['Chest','Arm','Elbow','Thigh','Shin','Hand'])for(const side of name==='Chest'?['']:['L','R']){
  const part=doc.getObjectByName(name+side)
  part.material=name==='Hand'?ivory:scrubs
  if(name==='Arm')part.rotation.x=-.58
  if(name==='Elbow')part.rotation.x=-1.23
 }
 const face=doc.getObjectByName('Head')
 egg(face,0,.187,-.006,.112,.061,.126,scrubs)
 egg(face,0,.059,.089,.092,.049,.043,0x88b6b5)
 for(const sign of [-1,1])rod(face,[sign*.068,.081,.099],[sign*.094,.102,.017],.004,ivory)
 for(let j=0;j<3;j++)cube(face,0,.077-.017*j,.131,.115,.004,.004,0xc0e1de)
 face.rotation.x=.39
 blocked.push([1,3.21,.43,.48])
 solid(-1.39,.71,4.47,1.04,1.06,.68,ivory)
 box(-1.39,1.65,4.47,1.03,.77,.23,iron)
 const ecg=canvas2(512,320),display=sheet(scene,-1.39,1.65,4.595,.96,.638,ecg.canvas)
 let flatline=false,connected=false
 function redraw(){
  ecg.fillStyle='#061820';ecg.fillRect(0,0,512,320)
  ecg.fillStyle=flatline?'#ff6655':'#63efaf'
  ecg.font='bold 33px Arial';ecg.fillText(!connected?'ОЖИДАНИЕ':flatline?'ТРЕВОГА':'ЭКГ     SpO₂     ДАВЛЕНИЕ',20,49)
  if(connected){
   for(let j=0;j<2;j++){
    ecg.strokeStyle=j?'#59dbf7':'#6dff9c';ecg.lineWidth=4;ecg.beginPath()
    for(let i=0;i<370;i++){
     const a=((i+elapsed*90)%93)-44
     const signal=j?(task<4?0:task===4?32*Math.max(0,1-(elapsed-breath)/.9):16)*sin(a*.067):67*Math.exp(-a*a*.09)-26*Math.exp(-((a-6)**2)/10)
     ecg.lineTo(i,125+j*118-(flatline?0:signal))
    }
    ecg.stroke();ecg.font='bold 49px Arial';ecg.fillText(flatline?'—':j?'98':'76',407,145+j*116)
   }
  }
  if(task===4){
   ecg.fillStyle='#0a171e';ecg.fillRect(0,173,512,147)
   ecg.fillStyle='#26363f';ecg.fillRect(34,240,444,28)
   ecg.fillStyle='#4fa97e';ecg.fillRect(202,240,134,28)
   ecg.fillStyle='#ffffff';ecg.fillRect(31+444*phase(),229,7,48)
   ecg.font='23px Arial';ecg.fillText('РИТМ    '+breaths+' / 3',30,214)
  }
  display.material.map.needsUpdate=true
 }
 const bag=egg(scene,-1.89,.91,4.91,.127,.225,.112,0x184541)
 bar([-1.89,1.08,4.91],[-1.76,1.22,4.75],.024,0x6daaa6)
 const mask=group(scene,-1.19,1.28,4.71)
 egg(mask,0,.035,0,.096,.073,.092,0x78bfc1)
 rod(mask,[0,.04,0],[0,.14,0],.033,0x438787)
 const tube=mesh(scene,new T.TubeGeometry(new T.CatmullRomCurve3([
  new T.Vector3(-1.3,1.19,4.74),new T.Vector3(-.72,1.31,4.78),
  new T.Vector3(-.24,1.65,4.55),new T.Vector3(0,1.57,4.24)]),30,.022,10,false),0x6ac6c8,0,0,0)
 tube.visible=false
 for(let j=0;j<4;j++)egg(scene,-1.72+j*.2,1.06,4.819,.056,.056,.026,j===3?0xdd8034:iron)
 label47(scene,'НАРКОЗНЫЙ АППАРАТ',-1.39,.81,4.82,.94,.16)
 solid(2.42,.6,5,1.39,.84,.68,steel)
 label47(scene,'ПРЕПАРАТЫ',2.42,.31,5.393,.86,.136)
 for(let i=0;i<6;i++){
  const x=1.94+i*.18
  bar([x,1.02,4.92],[x,1.18,4.92],.056,0x845326);box(x,1.2,4.92,.082,.04,.082,ivory)
 }
 const syringe=propSyringe47(scene,m)
 bar([.69,0,4.44],[.69,2.23,4.44],.019,steel)
 box(.69,2.2,4.44,.44,.03,.03,steel)
 egg(scene,.84,1.96,4.44,.114,.213,.071,0xa7dce4)
 bar([.84,1.81,4.44],[.72,1.12,4.46],.012,0xf5ebd2)
 egg(scene,.72,1.12,4.46,.038,.058,.038,0x396aaa)
 // Cell, cistern and barred opening.
 solid(3.43,.94,-12.61,1.48,.14,3.66,iron)
 const blanket=suiting(0x766e56,suitWool,weave,.6)
 patch3(scene,blanket,32,54,(u,v)=>[2.68+1.5*u,1.19+.016*sin(51*u+4*cos(11*v))+.018*cos(38*v)-.27*(2*u-1)**12,-10.81-2.69*v,u,2*v])
 for(let i=0;i<3;i++)box(3.43,1.233,-13.1+i*.086,1.37,.009,.038,0x403f38)
 box(3.43,1.1,-12.61,1.47,.12,3.6,0x756f5b)
 const pillow=egg(scene,3.4,1.22,-13.94,.56,.14,.41,ivory)
 for(let j=0;j<2;j++){
  const y=1.87+j*.36
  box(4.21,y,-12.56,.43,.045,1.24,wood)
  for(let k=0;k<4;k++)box(4.18,y+.044+k*.044,-12.76,.32,.038,.39,k%2?0x604332:0x555e61)
  bar([4.1,y,-12.24],[4.1,y+.18,-12.24],.071,ivory)
 }
 for(let i=0;i<5;i++){
  const x=-2.56+i*.177
  bar([x,.07,-14.53],[x,.73,-14.53],.068,steel)
 }
 bar([-2.63,.18,-14.53],[-1.81,.18,-14.53],.046,steel)
 bar([-2.63,.61,-14.53],[-1.81,.61,-14.53],.046,steel)
 blocked.push([-3.8,-13.15,.82,.59])
 const {lid,file}=cellFixtures47(scene,m)
 const cellNote=$('cellNote47')
 let noteRead=false
 file.visible=false
 box(0,1.73,-14.91,2.18,1.82,.12,iron)
 box(0,1.73,-14.82,1.9,1.52,.07,lit(0x799ac0))
 for(let i=-4;i<=4;i++)bar([i*.2,.93,-14.69],[i*.2,2.52,-14.69],.026,iron).name='cell-window-bar'
 const path=new T.CatmullRomCurve3([[0,-14.43],[1.35,-14.06],[1.76,-12.1],[.3,-11.54],[-1.88,-12.11],[-1.38,-12.77],[0,-12.69]].map(([x,z])=>new T.Vector3(x,0,z)))
 const visitor=actor47(scene,'judge',0,-14.43);visitor.visible=false
 visitor.position.y=.13;visitor.scale.setScalar(1.05)
 const knife=propKnife47(scene,m)
 let departure
 furnishing47(scene,m);m.mapScene(scene)
 const apology=["apology", "Бля, сорян за опоздание, в пробку попал. Не обессуть, мужики.", 5.549]
 const surgeonReaction=[
  ["surgeon", "Ты же не то вколол, долбаёб, шприц не тот!", 3.981],
  ["panicDoc", "Бля, бля, бля, чё же делать?", 3.447],
  ["blame", "Хотя, это же ты виноват, хуле я тут мандражирую. Пиздуй в суд, четырёхглазый кретин, дверь там.", 8.55]
 ]
 let readyAt=0,introEnd=0,reactionEnd=0,reactionIndex=0
 const orders=[
  ["briefing", "Костя, ну ты и еблан. Мы сегодня бабку оперируем. Подключай монитор.", 5.944],
  ["getMask", "Теперь возьми маску.", 1.53],
  ["setMask", "Маску на пациентку, Костя.", 2.62],
  ["machine", "Включай аппарат.", 1.22],
  ["rhythm", "Смотри на монитор. Три раза в зелёную зону!", 3.27],
  ["getShot", "Возьми шприц и введи препарат.", 2.244]
 ]
 const cellExitTime=27.35
 const cellScore=score47('cellAmbient47',.43)
 const speech=[
  ["escape", "Вот зачем ты пытаешься сбежать? Чего ты добиваешься?", 4.441],
  ["escapeB", "К чему возвращаешься?", 1.704],
  ["escapeC", "К мелкой зарплате, на которую можно купить только гречку?", 4.66],
  ["escapeD", "К ночным сменам? К отсутствию радости?", 3.455],
  ["escapeE", "Ко сну по 3 часа в сутки? К зависти к окружению?", 4.395],
  ["cellTalk5", "К блуду? К ежедневному унынию и усталости?", 3.706],
  ["cellTalk6", "К непониманию окружением?", 2.006],
  ["cellTalk7", "Скажи, что изменилось в твоей жизни за последние годы? Ничего.", 5.778],
  ["cellFuture", "По аналогии, в будущем не изменится так же ничего.", 4.27],
  ["cellYears", "В этом измерении я уже тысячи лет, и вижу только один сценарий человеческой жизни.", 6.606],
  ["cellRelief", "Людям кажется, что облегчение уже близко.", 3.954],
  ["cellHope", "Вот-вот зарплата станет больше, появится любимая женщина, я перестану чувствовать боль...", 7.378],
  ["cellAge", "Но проходят годы, наступает старость, рана горечи и сожалений всё так же болит и гноится.", 7.565],
  ["cellFate", "Ни разу я не видел счастливого конца. Ты не исключение.", 4.534],
  ["cellTalk8", "Я бы сказал тебе, чтобы ты остался здесь.", 3.916],
  ["cellTalk9", "Но для тебя заготовлено место гораздо лучше этого.", 3.763],
  ["cellTalk10", "Как я говорил, это лишь начало твоего пути.", 3.775],
  ["cellNextStage", "Так пропусти же скучную миссию в этой игре жизни, да начнём же новый этап твоего существования.", 7.868],
  ["cellTalk13", "Сделай необходимое.", 1.701],
  ["cellTalk14", "Я покажу тебе, как глубока кроличья нора.", 3.84],
  ["cellTalk12", "Это не конец, это лишь только начало.", 3.337]
 ]
 let ordered=-1,verse=0,nextVerse=0,shotOrigin
 // Walk to the next mark on a new thought, then stop to deliver it.
 const marks=[[1,.12],[3,.28],[5,.4],[8,.53],[10,.66],[13,.77],[15,.86],[17,1]]
 let distance=0,from=0,destination=0,walkStart=0,offerStart=Infinity
 const steps=[
  [-1.4,4.94,'подключить датчики'],
  [-1.17,4.94,'взять маску'],
  [0,4.72,'установить маску'],
  [-1.4,4.94,'включить аппарат'],
  [-1.84,4.94,'сжать мешок'],
  [2.4,5.36,'взять шприц'],
  [.72,4.62,'ввести препарат'],
 ]
 let task=0,strokes=0,forward=false,lastBeat=0,breath=-2,breaths=0
 let beatStart=0
 const phase=()=>((elapsed-beatStart)%1.65)/1.65
 const onBeat=()=>phase()>=.38&&phase()<=.68
 const near=(x,z,r=1.3)=>Math.hypot(eye[0]-x,eye[2]-z)<r
 const passage=(x,z,wall,cx,open)=>Math.abs(z-wall)>.24||open&&Math.abs(x-cx)<.61
 const scope=(...states)=>states.includes(ch.stage)
 ch.canWalk=(x,z)=>{
  if(scope('cell','file','bars')&&z> -10.26)return false
  if(Math.abs(x)>4.22||z>7.72||z< -14.27)return false
  if(!passage(x,z,0,0,exit.rotation.y>1.4))return false
  if(z<0&&z> -3.24){
   if(x>1.49)return false
   if(!passage(z,x,-1.76,-1.5,gate.position.z< -2.22))return false
   if(z<=-2.76&&x> -2.74)return false
  }
  if(z<=-3.24&&z> -10&&x> -2.74)return false
  if(!passage(x,z,-10,-3.33,cell.position.x> -2.57))return false
  return !blocked.some(([a,b,w,d])=>Math.abs(a-x)<w&&Math.abs(b-z)<d)
 }
 const toldOff=()=>reactionIndex===surgeonReaction.length&&ch.time>=reactionEnd
 const photo=keepsake47(scene,2,0,1.43,-2.945,0)
 const atPhoto=()=>scope('release')&&!photo.taken&&near(0,-2.945,1.52)
 function prompt(){
  if(atPhoto())return 'забрать фотографию с решётки'
  if(scope('start')&&ordered>=0&&ch.time>=readyAt&&near(steps[task][0],steps[task][1],1.05))return steps[task][2]
  if(scope('exit')&&toldOff()&&near(0,.2))return 'открыть дверь в суд'
  if(scope('cell')&&near(2.7,-13.94))return noteRead?'перечитать записку':'заглянуть под подушку'
  if(scope('cell')&&noteRead&&near(-3.55,-13.15))return 'приподнять крышку бачка'
  if(photo.taken&&scope('file')&&near(-3.55,-13.15))return 'взять напильник'
  if(scope('bars')&&near(0,-14.5))return 'подойти к решётке'
 }
 ch.action=()=>{
  if(scope('readingNote')){
   cellNote.hidden=true
   noteRead=true
   rustle();ch.set('cell')
   return
  }
  if(atPhoto()){photo.take();return}
  if(!prompt())return
  fx(1060,.17,.09)
  if(scope('start')){
   if(task===0)connected=true
   if(task===1)carry(mask)
   if(task===2){scene.add(mask);mask.rotation.set(0,0,0);mask.position.set(0,1.453,4.24);tube.visible=true}
   if(task===3){beatStart=elapsed;fx(480,.95,.1)}
   if(task===4){
    if(elapsed-breath<.65)return
    if(!onBeat()){fx(200,.19,.09);return}
    breath=elapsed;fx(630,.7,.12)
    if(++breaths<3)return
   }
   if(task===5){carry(syringe);diary47.syringe=true;rustle()}
   if(++task===steps.length){
    shotOrigin={x:eye[0],z:eye[2],yaw,pitch}
    ch.set('injecting',true)
    scene.add(syringe);syringe.rotation.set(0,-.35,-2.36)
   }
  }else if(scope('exit')){playSample('hinge',.4);ch.set('court')}
  else if(scope('cell')&&near(2.7,-13.94)){
   ch.set('readingNote',true)
   cellNote.hidden=false
   rustle()
  }
  else if(scope('cell')){file.visible=true;lid.position.y+=.31;lid.position.x-=.15;lid.rotation.z=.92;ch.set('file')}
  else if(scope('file')){file.visible=false;ch.set('bars')}
  else if(scope('bars')){
   ch.set('saw',true);file.visible=true
   position47(0,-13.84,0,-.11)
   file.position.set(.064,1.45,-14.64);file.rotation.y=1.28
  }
 }
 function stroke(){
  if(!scope('saw')||ch.time<.12)return
  forward=!forward
  if(!forward){
   strokes++
   fx(3600,.14,.08)
  }
  ch.time=0
  fx(forward?3200:1700,.23,.12)
  if(strokes===10){
   file.visible=false;visitor.visible=true;ch.set('escape',true)
   $('hud').className='cinema47'
  }
 }
 ch.clickAction=stroke
 const normalKey=ch.key
 ch.key=k=>{
  if(scope('saw')&&k==='KeyE'){stroke();return true}
  return normalKey(k)
 }
 const judgment=[
  ["courtTime", "Дамы и господа, вот и он.", 2.313],
  ["courtLife", "Сегодня вас развлекает долговязый бестолковый человек-палочник.", 5.043],
  ["callClap", "Пожалуйста, аплодисменты.", 2.464],
  ["applause", "Аплодисменты", 3.3],
  ["trial2", "Ну как, выспался сегодня? Поспешишь — людей насмешишь.", 5.607],
  ["callLaugh", "Чё, не смешно? Чё не смеёмся?", 3.425],
  ["laughter", "Смех", 2.8],
  ["trial3", "Помнишь их лица? Лица всех тех, кто погиб. Кто погиб по твоей вине.", 6.473],
  ["trial4", "Ты думаешь, смерть является освобождением?", 3.736],
  ["trial5", "Жизнь — это нулевой этап, смерть — первый.", 4.019],
  ["trial6", "На твоём пути мы заготовили миллионы этапов.", 3.424],
  ["trial7", "Души убитых тобой людей сдерживаются подобно бульдогам на цепях.", 5.117],
  ["trial8", "Они ожидают тебя. Раззадорим их немножко перед твоим неизбежным исходом.", 6.1],
  ["trial9", "Всем встать, суд идёт.", 2.292],
  ["verdict", "За введение неправильного препарата вы приговариваетесь к 1488 годам лишения свободы.", 9.156],
  ["lifeTerm", "И ещё, малость, один пожизненный срок.", 3.84],
  ["rest", "Зато выспишься и график удобный.", 2.526]
 ]
 const hearing=[
  ...judgment.map(([key,text,len])=>[key,'Судья',text,len,judge.head]),
  ['courtFather','Отец','Костя, сынок… Как же ты нас разочаровал. Мне стыдно смотреть людям в глаза.',6.5,gallery[0]],
  ['courtMother','Мать','Я так тобой гордилась, Костя… Лучше бы ты вообще не родился.',4.23,gallery[1]],
  ['courtShout','Из зала','Убийца!',.76,gallery[3]],
  ['courtBoo','Из зала','Позор! Убийца!',1.2,gallery[6]]
 ]
 let turn=0,until=0,clock=0,jeer=0,reaction=null,reactionStart=0
 ch.nextStage=()=>{
  cellNote.hidden=true
  cellScore(false,.1)
  ch.camera.fov=69
  if(scope('start','injecting','alarm','exit','court')){
   mask.visible=syringe.visible=false
   exit.rotation.y=1.56;flatline=true
   position47(0,-1.3,0,0)
   ch.title='Зал суда';ch.set('sentence',true);$('hud').className='cinema47'
  }else if(scope('sentence','release')){
   if(!photo.taken){
    if(scope('sentence')){
     turn=hearing.length;until=-1
     ch.set('release');$('hud').className=''
    }
    return
   }
   turn=hearing.length;until=-1
   exit.rotation.y=0;gate.position.z=-2.34;cell.position.x=-4.13
   ch.line(null,'',.01)
   position47(-3.33,-11.05,1.02,-.1)
   enterCell()
  }else lakeEnding47()
 }
 function enterCell(){
  darkness.visible=true
  ch.title='Камера № 47';ch.set('cell');fx(190,.42,.34)
  ch.line('cellEntry','Костя — Тысяча четыреста восемьдесят восемь лет… И ещё пожизненное. Да я же утром просто хотел поспать ещё пять минут.')
 }
 const target=new T.Vector3()

 function hearingTick(dt){
  clock+=dt
  const t=clock
  if(turn<hearing.length&&t>=until){
   if(hearing[turn][0]==='courtShout'){
    ch.set('release');$('hud').className='';ch.camera.fov=69
    playSample('hinge',.53)
   }
   const [key,who,text,fallback]=hearing[turn++]
   const length=clips[key+'47']?.duration||fallback
   reaction=key==='applause'||key==='laughter'?key:null
   reactionStart=t
   ch.line(key,reaction?'['+text+' в зале]':who+' — '+text,length+.2)
   until=t+length+.45
   if(key==='courtFather')fx(270,.22,.21)
   if(key==='courtShout'){
    for(let i=0;i<8;i++){
     fx(2200,.68,.048,i*.44,i%2?.6:-.6,1760+(i*313)%950)
     fx(860,.72,.043,i*.4)
    }

   }
  }
  if(turn===hearing.length&&t>=until){
   const [id,text]=[['shame','Позор тебе, Константин!'],['courtShout','Убийца!'],['disgrace','Как тебе не стыдно?!'],['courtBoo','Позор! Убийца!']][jeer++%4]
   ch.line(id,'Из зала — '+text)
   until=t+4.8+Math.random()*2.2
  }
  if(!scope('sentence'))return
  const back=turn===judgment.length+2?smooth47(1-(until-t)/1.14):0
  const settle=1-Math.exp(-dt*5)
  eye[0]*=1-settle
  eye[2]+=(-2.96+.77*back-eye[2])*settle
  exit.rotation.y=Math.max(0,exit.rotation.y-dt*3)
  hearing[turn-1][4].getWorldPosition(target)
  const dx=target.x-eye[0],dz=eye[2]-target.z
  const aim=Math.atan2(dx,dz)
  yaw+=Math.atan2(sin(aim-yaw),cos(aim-yaw))*settle
  pitch+=(Math.atan2(target.y-eye[1],Math.hypot(dx,dz))*(1-back)-pitch)*settle
  ch.camera.fov+=((reaction?31:turn>judgment.length?23:18)*(1-back)+69*back-ch.camera.fov)*settle
  judge.talk(t,!reaction&&turn<=judgment.length?mouthLevel():0)
  judge.arms[0].rotation.x=-1.22*smooth47(t/1.2)*(1-smooth47(t-3))
 }
 ch.update=(dt,t)=>{
  if(eye[2]>-.5){
   face.rotation.y=.27*sin(elapsed*.84);face.rotation.x=.36+.08*sin(elapsed*1.6)
   const pressure=Math.max(0,1-(elapsed-breath)/.65)
   bag.scale.x=.127*(1-.66*pressure)
   bag.scale.z=.112*(1-.54*pressure)
   redraw()
   if(connected&&!flatline&&elapsed-lastBeat>.79){fx(870,.14,.036,0,0,870);lastBeat=elapsed}
  }
  let help=''
  if(scope('start')&&!introEnd){
   const [key,text,len]=apology
   introEnd=(clips[key+'47']?.duration||len)+.26
   ch.line(key,'Костя — '+text,introEnd)
  }
  if(scope('start')&&t>=introEnd&&ordered!==task&&orders[task]){
   ordered=task
   const [id,text,len]=orders[task]
   const duration=clips[id+'47']?.duration||len
   if(task===0||task===5)readyAt=t+duration
   ch.line(id,'Хирург — '+text,duration+.24)
  }
  if(scope('injecting')){
   const f=smooth47(t/.88),push=smooth47((t-.8)/.64)
   const start=shotOrigin
   const delta=-.38-start.yaw
   position47(start.x+(.35-start.x)*f,start.z+(6.52-start.z)*f,start.yaw+Math.atan2(sin(delta),cos(delta))*f,start.pitch+(-.084-start.pitch)*f)
   syringe.position.set(1.11-.248*push,1.56-.288*push,4.68-.164*push)
   if(t>1.45){ch.set('alarm',true);flatline=true;fx(890,2,.135,0,0,890)}
  }
  else if(scope('alarm')){
   const zoom=smooth47(t/1.26)
   yaw=-.38-.363*zoom;pitch=-.084+.11*zoom;ch.camera.fov=69-38*zoom
   syringe.visible=t<.36
   if(t>2.65)ch.set('exit')
  }
  if(scope('exit')){
   ch.camera.fov=31+38*smooth47(ch.time/.82)
   if(reactionIndex<surgeonReaction.length&&ch.time>=reactionEnd){
    const [key,text,len]=surgeonReaction[reactionIndex++]
    const duration=(clips[key+'47']?.duration||len)+.18
    ch.line(key,'Хирург — '+text,duration)
    reactionEnd=ch.time+duration
   }
  }
  if(scope('court')){
   exit.rotation.y=Math.min(1.56,exit.rotation.y+dt*2.7)
   help='Войди в клетку для подсудимых'
   if(eye[2]<-1.15){
    ch.title='Зал суда';ch.set('sentence',true);$('hud').className='cinema47'
    help='';t=0
   }
  }
  if(scope('sentence','release'))hearingTick(dt)
  if(scope('court','sentence','release'))watchGallery47(gallery,elapsed,reaction,clock-reactionStart,until-clock)
  if(scope('release')){
   photo.show()
   ch.camera.fov=69
   if(photo.taken)gate.position.z=Math.max(-2.34,gate.position.z-dt*2.1)
   cell.position.x=Math.min(-2.43,cell.position.x+dt*2.1)
   help=photo.taken?'Иди налево и вдоль перил к камере № 47':'Забери фотографию с решётки перед собой'
   if(eye[2]<-10.65)enterCell()
  }
  if(scope('cell','readingNote','file','bars','saw','escape','departure'))cell.position.x=Math.max(-4.13,cell.position.x-dt*6)
  if(scope('cell','readingNote')){
   const lift=scope('readingNote')?smooth47(t/.28):noteRead?1-smooth47(t/.28):0
   pillow.position.y=1.22+.24*lift
   pillow.rotation.z=-.42*lift
  }
  if(scope('bars'))help='Подойди к окну с напильником'
  if(scope('saw')){
   const slide=smooth47(t/.16)
   file.position.z=forward?-14.56-.21*slide:strokes?-14.77+.21*slide:-14.56
  }
  if(scope('saw'))help='ЛКМ или E — '+(forward?'назад':'вперёд')
  if(scope('escape')){
   cellScore(true)
   if(t>=nextVerse&&verse<speech.length){
    const [id,text,len]=speech[verse++]
    nextVerse=t+(clips[id+'47']?.duration||len)+.38
    ch.line(id,text,nextVerse-t)
    const mark=marks.find(([n])=>n===verse)
    if(mark){from=distance;destination=mark[1];walkStart=t}
    if(verse===speech.length)offerStart=t
   }
   const phase=Math.min(1,(t-walkStart)/(1+14*(destination-from)))
   distance=from+(destination-from)*smooth47(phase)
   const p=path.getPointAt(distance)
   const stride=Math.sin(Math.PI*phase)
   visitor.walk(distance*16,stride);visitor.talk(t,mouthLevel())
   visitor.position.set(p.x,.02*stride*Math.abs(sin(8*t)),p.z)
   visitor.face()
   const aim=Math.atan2(p.x-eye[0],eye[2]-p.z)
   yaw+=Math.atan2(sin(aim-yaw),cos(aim-yaw))*Math.min(1,dt*7)
   pitch=.06*smooth47(t/1.25)
   visitor.arms[1].rotation.x=-1.35*smooth47((t-offerStart)/1.8)
   knife.visible=verse===speech.length
   visitor.arms[1].getWorldPosition(knife.position)
   knife.position.add(new T.Vector3(.08,-.14,-.59))
   knife.rotation.set(-.37,.42,-.48)
   if(verse===speech.length&&t>=nextVerse){
    departure=cellDeparture47(ch,visitor,knife,cellExitTime)
    ch.set('departure',true)
   }
  }
  else if(scope('departure')){
   if(t>=cellExitTime-2.4)cellScore(false,Math.max(0,cellExitTime-t))
   departure(dt,t)
  }
  $('help').textContent=help
  $('prompt').textContent=prompt()?'E — '+prompt():''
 }
}
function eyelids47(open){
 const veil=$('fade').style
 veil.opacity=open>=1?0:1
 veil.background=open<=0||open>=1?'black':
  'radial-gradient(ellipse '+(72+48*open)+'% '+(92*open)+'% at 50% 50%,transparent 72%,#000 100%)'
}
const lakeLines47=[
 'Костя! Сегодня отличная погода!',
 'Пойдём скорее, погуляем на набережной…',
 'Пока ОНИ не пришли.'
]
// Draw the live lake behind the heads, so fading the water never dims the faces.
const sunsetDuration47=22
function alarmVisions47(ch,novel,drawSunset){
 const {texture,canvas}=novel,g=canvas.getContext('2d')
 texture.generateMipmaps=false
 texture.minFilter=T.LinearFilter
 const heads=[inspector47,coach47].map(make=>{
  const holder=new T.Group()
  make(holder)
  const head=holder.head
  head.position.set(0,0,0)
  head.visible=false
  ch.scene.add(head)
  return head
 })
 ch.scene.background=new T.Color(0)
 ch.scene.add(new T.HemisphereLight(0xbde2ff,0x8b0610,.61))
 light47(ch.scene,-.28,.32,.5,0xd3efff,.26,2)
 light47(ch.scene,.36,-.18,.05,0xff1425,.28,1.2)
 const beats=[0,1.54,2.95,4.23,5.38,6.4,7.29,8.05,8.68]
 let index=-1
 return t=>{
  const veil=$('fade').style
  if(index<0){
   ch.scene.background=texture
   canvas.hidden=true
   veil.background='black'
   ch.camera.fov=42
  }
  if(t>=beats[index+1]){
   index++
   heads[0].visible=index%2===0
   heads[1].visible=!heads[0].visible
   playSample('wakeBell47',.018+.21*(index/(beats.length-1))**1.6)
  }
  const darkness=smooth47(t/7.6)
  if(darkness<1){
   drawSunset(sunsetDuration47+t)
   g.fillStyle='rgba(0,0,0,'+darkness+')'
   g.fillRect(0,0,1280,720)
   texture.needsUpdate=true
  }else if(ch.scene.background===texture)ch.scene.background=new T.Color(0)
  const age=t-beats[index],end=beats[index+1]??9.33
  const head=heads[index%2]
  const pulse=smooth47(age/.12)*smooth47((end-t)/.18)
  const growth=t/9.33
  head.scale.setScalar((.35+growth*1.65)*pulse)
  head.rotation.y=(index%2?1:-1)*.07*(1-smooth47(age/.4))
  position47(0,1,0,0,0)
  veil.opacity=smooth47((t-9.15)/.21)
  return t>=9.46
 }
}
function lakeEnding47(){
 const ch=chapter47('Бесконечное лето',new T.Scene()),novel=summer47(true)
 const theme=score47('segaSunset47',.18,25),drawSunset=sunset47(novel.canvas)
 const visions=alarmVisions47(ch,novel,drawSunset)
 function finish(){
  novel.texture.dispose()
  novel.canvas.hidden=true
  wake47(true)
 }
 ch.nextStage=()=>{theme(false,.08);finish()}
 ch.set('lake',true);novel.canvas.hidden=false
 eyelids47(0)
 theme(true)
 ch.clickAction=()=>{
  if(ch.stage==='lake'&&ch.time>=1.6&&novel.next())ch.set('pier',true)
 }
 ch.update=(dt,t)=>{
  if(ch.stage==='visions'){
   if(visions(t))finish()
   return
  }
  theme(true)
  if(ch.stage==='sunset'){
   drawSunset(t)
   $('fade').style.opacity=1-smooth47(t/1.35)
   if(t>=sunsetDuration47){theme(false,5.5);ch.set('visions',true);visions(0)}
   return
  }
  if(ch.stage==='pier'){
   $('fade').style.background='#ad101c'
   $('fade').style.opacity=smooth47(t/1.1)
   if(t>=1.1)ch.set('sunset',true)
   return
  }
  eyelids47(smooth47(t/1.6))
 }
}

// Seated spectators face the dock. Project the supplied portraits onto rounded heads.
function courtGallery47(scene,solid,box){
 const people=[]
 function parent(head,mother){
  const map=new T.TextureLoader().load(mother?'data:image/jpeg;base64,@@mother47.jpg@@':'data:image/jpeg;base64,@@father47.jpg@@')
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const face=new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x888888,side:T.DoubleSide})
  const rows=mother?[[848,498,20],[817,493,67],[760,505,98],[682,509,109],[610,513,110],[565,504,87],[533,494,16]]:
   [[261,539,10],[248,538,32],[215,535,51],[178,532,56],[139,526,58],[112,527,43],[98,528,9]]
  const hair=mother?0xc2a179:0x583926
  egg(head,0,.016,-.037,.107,.144,.082,hair)
  if(mother)for(const s of [-1,1]){
   egg(head,s*.091,.025,-.017,.041,.108,.072,hair)
   rod(head,[s*.103,-.042,.042],[s*.103,-.116,.042],.004,0xffdda2)
  }
  patch3(head,face,44,48,(u,v)=>{
   const n=v*6,k=Math.min(5,Math.floor(n)),at=i=>rows[k][i]+(rows[k+1][i]-rows[k][i])*(n-k)
   const a=(u-.5)*Math.PI,x=sin(a),y=at(0)
   const nose=.023*Math.exp(-((x*x)*27+(v-.38)**2*100))
   return [x*at(2)*(mother?.001:.0018),.304*v-.149,(.12*sin(.22+v*2.7)+nose)*cos(a),
    (at(1)+x*at(2))/(mother?960:1280),1-y/(mother?1280:960)]
  })
 }
 for(let row=0;row<3;row++){
  const z=-5.97-row*1.35,h=row*.16
  solid(-1.18,h+.435,z,2.4,.11,.52,0x613320)
  if(row)box(-1.18,h/2,z+.19,2.49,h,1.31,0x412c21)
  for(const x of [-2.32,-.04]){
   box(x,h+.624,z,.067,.37,.067,0x492519)
   box(x,h+.8,z,.093,.055,.557,0x7c4629)
  }
  box(-1.18,h+.77,z-.26,2.4,.74,.095,0x532c20)
  for(const x of [-2.18,-.18])box(x,(h+.39)/2,z,.135,h+.39,.43,0x371e18)
  for(let j=0;j<(row?3:2);j++){
   const i=people.length,x=-1.18+(row?(j-1)*.764:(j-.5)*1.13)
   const body=person47(scene,['Black','Black','Ivory','Parka','Plaid','Black','Parka','Ivory'][i],x,z,true)
   body.position.y+=h;body.position.z-=.066
   body.rotation.y=.48*Math.atan2(-x,-2.94-z)
   body.getObjectByName('Chest').rotation.x=.075
   const head=body.getObjectByName('Head')
   head.name=['court-father','court-mother'][i]||'spectator-'+i
   if(i<2){
    head.geometry=new T.BufferGeometry();head.rotation.y=.18
    const portrait=group(head,0,.108,0)
    portrait.scale.setScalar(.91);parent(portrait,i===1)
    rod(body,[0,1.43,0],[0,1.58,0],.073,0xb87c62)
   }
   if(i===3){
    const donor=person47(body,'Courier',0,0)
    const glasses=donor.getObjectByName('Head')
    head.geometry=glasses.geometry;head.material=glasses.material;body.remove(donor)
   }
   dressGallery47(body,head,i)
   people.push(head)
  }
 }
 return people
}

function dressGallery47(body,head,i){
 const part=n=>body.getObjectByName(n)
 if(i<2){
  const coat=suiting(i?0x853957:0x394765,suitWool,weave,.28)
  const trousers=suiting(i?0x352537:0x31343e,suitWool,weave,.23)
  const shirt=suiting(0xf1dfc5,poplin,rib,.22)
  const torso=part('Chest')
  torso.geometry=new T.BufferGeometry()
  tailor(torso,[[-.124,.142,.118],[-.045,.179,.146],[.19,.165,.141],[.344,.185,.146],[.438,.201,.11],[.481,.157,.088],[.508,.075,.069]],coat)
  const collar=group(torso,0,.49,0)
  for(const s of [-1,1]){
   plate(collar,shirt,[0,.016,.085],[s*.079,.029,.047],[s*.033,-.071,.133],[s*.106,-.011,.092])
  }
  for(const s of ['L','R']){
   part('Arm'+s).material=part('Elbow'+s).material=coat
   part('Thigh'+s).material=part('Shin'+s).material=trousers
   part('Foot'+s).material=new T.MeshStandardMaterial({color:0x2a1c17,roughness:.48})
  }
  for(const s of [-1,1]){
   plate(body,shirt,[0,1.52,.118],[s*.084,1.49,.129],[0,1.24,.177],[s*.013,1.26,.175])
   plate(body,coat,[s*.088,1.514,.128],[s*.15,1.442,.14],[0,1.22,.184],[s*.071,1.32,.179])
  }
  for(let j=0;j<3;j++)egg(body,0,1.205-.084*j,.175,.012,.012,.009,0xc0a270)
  if(i===0)rod(body,[0,1.491,.149],[0,1.245,.19],.029,0x762533,.018)
  else for(let j=-6;j<=6;j++)egg(body,.016*j,1.435+.0017*j*j,.157,.009,.009,.009,0xf1d6b1)
 }
 if(i===3){
  const parka=part('Chest').material.clone()
  parka.color.setHex(0xf53132)
  parka.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 weave=texture2D(map,vMapUv).rgb;
    diffuseColor.rgb*=.18+dot(weave,vec3(.8,1.4,.6));`)
  }
  for(const name of ['Chest','ArmL','ArmR','ElbowL','ElbowR'])part(name).material=parka
  egg(body,0,1.489,-.09,.216,.122,.147,parka)
  rod(body,[0,1.471,.165],[0,.965,.159],.009,0x302a2d)
  const frame=new T.MeshStandardMaterial({color:0x171312,roughness:.46})
  for(const sign of [-1,1]){
   const rim=mesh(head,new T.TorusGeometry(.036,.0046,6,24),frame,.043*sign,.108,.107)
   rim.scale.y=.74
   rod(head,[.078*sign,.11,.105],[.095*sign,.099,.009],.004,frame)
  }
  rod(head,[-.011,.108,.109],[.011,.108,.109],.004,frame)
  const hair=0x39251c
  egg(head,0,.113,-.067,.109,.133,.079,hair)
  for(const s of [-1,1])egg(head,s*.086,.083,-.03,.026,.097,.056,hair)
 }
 const arm=part('ArmR'),elbow=part('ElbowR'),hand=part('HandR')
 const finger=rod(hand,[.022,-.067,.018],[.022,-.155,.018],.013,0xc89676,.009)
 head.userData.gesture={arm,elbow,finger,left:part('ArmL'),forearm:part('ElbowL')}
 finger.visible=false
}
function watchGallery47(heads,t,reaction,age,remaining){
 const player=new T.Vector3(...eye)
 heads.forEach((head,i)=>{
  const local=head.parent.worldToLocal(player.clone()).sub(head.position)
  const turn=Math.atan2(local.x,local.z)
  head.rotation.set(-Math.atan2(local.y-.094,Math.hypot(local.x,local.z)),turn,0,'YXZ')
  const {arm,elbow,finger,left,forearm}=head.userData.gesture
  const weight=i<2?0:smooth47((age-.035*i)/.3)*smooth47(remaining/.48)
  const clap=reaction==='applause'?weight:0
  const laugh=reaction==='laughter'?weight:0
  const swing=clap*(.54+.35*sin(age*(20+i)+i))
  head.rotation.x+=laugh*(-.12+.067*sin(25*age+i))
  left.rotation.set(-.25-.64*clap,0,0)
  forearm.rotation.set(-.76-.49*clap,-swing,0,'YXZ')
  const phase=(t+2.67*i)%12
  const lift=i<2||reaction?0:smooth47(phase/.52)*(1-smooth47((phase-1.6)/.48))
  arm.rotation.set(-.25-lift*1.3-.64*clap,turn*lift,0,'YXZ')
  elbow.rotation.set(-.76+.74*lift-.49*clap,swing,0,'YXZ')
  finger.visible=lift>.4
 })
}

// Last shot in the cell. Keep the exchange in world space so the knife doesn't
// jump when the camera turns from the visitor's face to his outstretched hand.
function cellDeparture47(ch,visitor,knife,cellExitTime){
 const hand=group(ch.scene,0,0,0)
 hand.name='cell-hand'
 const skin=0xbc896c
 egg(hand,-.036,0,-.013,.044,.069,.056,skin)
 const fingers=[]
 for(let i=0;i<4;i++){
  const joint=group(hand,-.037,.043-.026*i,.025)
  rod(joint,[0,0,0],[.045,0,.012],.014,skin,.012)
  rod(joint,[.045,0,.012],[.074,0,-.008],.012,skin,.01)
  egg(joint,.045,0,.012,.013,.013,.013,skin)
  fingers.push(joint)
 }
 rod(hand,[-.052,.028,-.033],[.012,.045,-.034],.019,skin,.015)
 rod(hand,[-.048,-.022,-.024],[-.148,-.13,-.166],.043,skin,.059)
 rod(hand,[-.13,-.11,-.136],[-.29,-.28,-.35],.063,0x243043,.084)
 const offer=knife.position.clone()
 const light=light47(ch.scene,-.46,1.66,-13.75,0xb6d5ff,0,1.56)
 const sleeve=group(ch.scene,0,0,0)
 sleeve.name='cell-sleeve'
 const fabric=suiting(0x334964,poplin,rib,.41)
 rod(sleeve,[-.105,0,0],[.15,-.012,0],.052,fabric,.071)
 rod(sleeve,[.15,-.012,0],[.32,-.17,-.28],.071,fabric,.095)
 for(let j=0;j<6;j++)rod(sleeve,[-.116+j*.008,0,0],[-.111+j*.008,0,0],.054,0x263953)
 egg(sleeve,-.166,.003,0,.074,.032,.053,skin)
 rod(sleeve,[-.143,.007,-.033],[-.211,.012,-.072],.019,skin,.013)
 for(let i=0;i<4;i++){
  const z=.034-.023*i
  rod(sleeve,[-.211,.004,z],[-.287+.005*i,-.012,z-.006],.013,skin,.01)
 }
 const gesture=new T.Vector3()
 return (dt,t)=>{
  const ramp=(a,b)=>smooth47((t-a)/(b-a))
  const pulse=(a,b,c,d)=>ramp(a,b)*(1-ramp(c,d))
  const reach=ramp(.92,2.7),take=ramp(2.7,4.42),look=ramp(0,1.83)
  const hesitate=pulse(5.2,6.65,7.2,8.83)
  const raise=ramp(8.35,10.48),touch=pulse(10.55,11.67,16.75,17.87)
  const tickle=pulse(11.7,12.12,13.43,13.84)+pulse(14.55,15,16.52,16.95)
  const laugh=pulse(12.62,13.42,14.01,14.65)*.39+pulse(15.8,17.79,19.87,21.04)
  const shake=laugh*(sin(t*19)+.41*sin(t*34))
  const lower=ramp(17.85,19.21),fall=ramp(20.3,21.77),settle=ramp(21.77,23.2)
  const away=ramp(3.2,7.6)
  visitor.position.z=-12.69+1.23*away;visitor.position.x=.61*away
  visitor.walk(t,Math.sin(Math.PI*away))
  visitor.arms[1].rotation.x=-1.35*(1-ramp(2.84,4.16))
  visitor.face();visitor.talk(t,0)
  visitor.head.rotation.z=-.21*ramp(12,14.6)
  sleeve.visible=raise>0&&lower<1
  sleeve.position.set(.085+.08*(1-raise),1.292-.47*(1-raise)-.53*lower+.022*shake,-13.343)
  hand.position.copy(offer)
  hand.position.x-=.21*(1-reach)+.07*lower+.069*hesitate
  hand.position.z+=.13*take-.18*(1-reach)
  hand.position.y+=.124*take-.37*(1-reach)-.52*lower-.082*hesitate+.022*shake
  hand.rotation.set(-.37+.17*take,.42-.83*take+.25*hesitate,-.48+.85*take+.35*raise+.035*shake)
  fingers.forEach((f,i)=>f.rotation.y=-.89*(1-ramp(2.22+.06*i,2.84+.06*i)))
  // The props overlap in projection only. Keep the sleeve behind the foreground hand.
  sleeve.position.z+=.14*raise
  gesture.set(-.159+.05*tickle*sin(t*13),1.516+.036*pulse(13.48,13.9,14.4,14.8)+.022*shake,-13.36)
  hand.position.lerp(gesture,touch)
  if(t>=2.7){knife.position.copy(hand.position);knife.quaternion.copy(hand.quaternion)}
  hand.visible=lower<1;knife.visible=lower<1
  light.intensity=.44*ramp(0,2.1)*(1-lower)
  yaw=Math.PI+.23*look-.16*take-.11*raise+.021*shake-.24*fall
  pitch=.06-.31*look+.055*hesitate-.04*raise+.036*shake+.33*lower-.26*fall+.31*settle
  ch.camera.fov=69-10*ramp(.4,4.9)+10*raise+4*fall
  ch.roll=-.044*take+.062*hesitate+.07*shake+1.26*fall-.08*settle
  eye[1]=1.58+.031*shake-.14*laugh-1.42*fall+.044*sin(Math.PI*settle)
  if(t>=2.64&&t-dt<2.64)fx(1700,.48,.055)
  eyelids47((1-.71*pulse(23.05,23.46,23.57,24.13))*(1-ramp(24.61,26.67)))
  if(t>=cellExitTime){$('hud').className='';lakeEnding47()}
 }
}
