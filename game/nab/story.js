'use strict'
let mode='night',restored=false,movie=null,stage=0,wet=false,smoke=-10,thrown=-2,progress=-12,stride=0
const clipURL='nab/нагеццц.mp4'
const photosURL=[filesNab.photo0,filesNab.photo1,filesNab.photo2]
function archive(){
 photosURL.forEach((url,i)=>{let im=new Image();im.onload=()=>printPhoto(i,im);im.src=url})
}
function printPhoto(i,source){
 let m=photos[i].preview.material,w=source.videoWidth||source.width,h=source.videoHeight||source.height
 m.map.dispose();m.map=texture((ctx)=>ctx.drawImage(source,0,0),w,h);m.needsUpdate=true
}
const goal=t=>$('goal').textContent=t
function playClip(){
 panel('<div class="phone">Галерея　/　Май 2016<br><video playsinline></video><br><span id="status">E — пропустить</span></div>','video')
 movie=root.querySelector('video');movie.src=clipURL
 let frames=0
 movie.ontimeupdate=()=>{if(!photosURL.length&&frames<3&&movie.currentTime>[7,18,26][frames])printPhoto(frames++,movie)}
 movie.onended=enter
 movie.onerror=()=>{$('status').textContent='Видео недоступно · E — дальше'}
 movie.play().catch(()=>{if(movie)$('status').textContent='E — продолжить'})
}
function enter(){
 if(!movie)return
 movie.pause();movie.onended=movie.onerror=movie.ontimeupdate=null;movie=null;closePanel()
 say('Ахахаха, Нагец, бля...')
 if(restored)return
 hand.visible=feet.visible=guest.visible=false;clouds.forEach(o=>o.visible=false);friends.forEach(o=>o.visible=false);if(java)secret.visible=true;fire.intensity=0;pebble.visible=false
 track=-1;mode='load';stage=0;held='';keys={};queue=[];seat='';wet=false
 for(let id of ['cue','fx','hint'])$(id).textContent=''
 goal('Недостаточно свободной памяти. Освобождаем воспоминания…')
}
const sun=scene.children.find(o=>o.isHemisphereLight)
function day(on){
 daylight.value=+on;sun.intensity=on?2.45:.71;moon.intensity=on?2.1:.48
 scene.fog.color.set(on?0xb7d2df:0x495574)
 scene.fog.density=on?.005:.008
}
function place(X,Z,A=PI,P=-.12){x=X;z=Z;yaw=A;pitch=P;keys={};cam.position.y=0}
function change(m){mode=m;stage=0;target=null;$('cue').textContent='';keys={}}
function locked(){return ['load','wave','applause','return'].includes(mode)}
const visitors=new T.Group();scene.add(visitors)
const clones=[]
for(let i=0;i<30;i++){
 let g=pupil(i===0,"nag");visitors.add(g);clones.push(g)
 g.position.set(-142+i%6*1.52,2,-2-Math.floor(i/6)*1.31)
 g.rotation.y=range(-2,2)
}
visitors.visible=false
const seabed=new T.Group();scene.add(seabed);seabed.visible=false
const sand=surface('#928066',12,12)
box(sand,-144,-.26,53,102,.5,100,seabed)
function desk(g,X,Y,Z){
 box(wood,X,Y+.78,Z,1.31,.09,.63,g)
 for(let s of [-1,1])for(let u of [-1,1])box(iron,X+s*.56,Y+.37,Z+u*.24,.046,.74,.046,g)
 box(0xece3ba,X+.22,Y+.85,Z,.32,.04,.22,g)
}
for(let i=0;i<12;i++){
 let X=-144+pick([-1,1])*range(1.7,7),Z=10+i*2.7
 desk(seabed,X,0,Z)
 box(0x41392e,X-.77,.2,Z,.36,.41,.19,seabed)
 mesh(tube,0x356431,X-.24,.99,Z,.055,.25,.055,seabed)
}
const wave=box(0x36738c,-144,0,58,98,8,2,seabed)
const oldWater=water.geometry
function swim(){
 const pressed=keys
 change('swim');day(true);$('sub').textContent='';visitors.visible=seabed.visible=true;place(-144,3);keys=pressed;seat=''
 water.geometry=new T.PlaneGeometry(1500,710);water.position.z=361
 for(let [i,g] of clones.entries()){
 g.visible=i>0&&i<11;g.position.set(-151+i*1.37,2,-.8);g.rotation.y=0
 }
 goal('Великий заплыв　·　Догони воду　·　W — вперёд');say('— НАГЕЦ! НАГЕЦ! НАГЕЦ!', 'sub',5)
}
const school=new T.Group();scene.add(school);school.visible=false
const aqua=surface('#347b7e',3,2,'tile')
function room(c,X,Y,Z,W,H,D){return box(c,X,Y,Z,W,H,D,school)}
const paint=surface('#b5caba',5,2),frameWood=surface('#e2dfcf',1,3,'wood')
const laminate=surface('#905f40',6,10,'wood')
const floorCtx=laminate.map.image.getContext('2d')
floorCtx.fillStyle='#351a1266'
for(let i=0;i<16;i++){
 floorCtx.fillRect(0,i*32,512,2)
 floorCtx.fillRect((i%3)*169,i*32,2,32)
}
// Varnished planks with a narrow, diffused window reflection.
const polished=new T.MeshPhongMaterial({map:laminate.map,bumpMap:laminate.map,bumpScale:.0018,specular:0x706453,shininess:27})
room(polished,0,-.12,0,16,.22,29);room(0xddd4bd,0,4.08,0,16,.18,29)
for(let s of [-1,1]){
 room(paint,s*8,2,0,.2,4,29);room(paint,0,2,s*14,16,4,.2)
 room(0x716976,s*7.87,.08,0,.08,.16,28)
 room(0x716976,0,.08,s*13.85,16,.16,.08)
 for(let Z of [-8,-2,4,10])room('!#c8edee',s*3,3.95,Z,.29,.07,2.4)
}
for(let Z of [1,5.5,10]){
 room('!#377496',7.86,2.15,Z,.08,2.57,3.24)
 for(let j of [-1,0,1])room(frameWood,7.77,2.15,Z+j*1.6,.14,2.68,.11)
 for(let y of [.86,2.87,3.44])room(frameWood,7.77,y,Z,.14,.12,3.28)
 room(frameWood,7.61,.82,Z,.63,.1,3.56)
 room(iron,7.62,.39,Z,.12,.08,3.29)
 for(let j=-10;j<=10;j++){
  room(frameWood,7.54,.409,Z+j*.14,.16,.579,.108)
  room(0x9b947f,7.449,.409,Z+j*.14,.024,.48,.046)
 }
 const bounce=new T.PointLight(0x8ccfff,12,8)
 bounce.position.set(6.7,2.34,Z);school.add(bounce)
 for(let j=-5;j<=5;j++)room(0x42494e,7.64,2.15,Z+j*.29,.034,2.55,.034)
 for(let y of [1.32,2.64])room(iron,7.63,y,Z,.045,.045,3.26)
 for(let j=0;j<20;j++)room(0x907c63,7.695,range(1,3.4),Z+pick([-1.6,0,1.6]),.01,range(.02,.12),.043)
}
room(wood,0,2,13.8,10.3,2.72,.12)
room(0x104735,0,2,13.7,10,2.5,.1)
room(wood,0,.73,13.51,10.23,.09,.38)
for(let X of [-3.6,0,3.6])for(let Z of [3,5,7,9]){
 desk(school,X,0,Z)
 room(wood,X,.59,Z+.26,1.21,.34,.06)
 for(let j=0;j<9;j++)room(0xc69c6d,X+range(-.55,.55),.827,Z+range(-.26,.26),range(.03,.16),.004,.008).rotation.y=rand()
 let u=X+range(-.17,.17),v=Z-.75
 room(wood,u,.46,v,.46,.05,.45)
 room(wood,u,.83,v-.21,.47,.21,.045)
 for(let a of [-1,1])for(let b of [-1,1]){
 let h=b<0?.91:.45
 room(iron,u+a*.19,h/2,v+b*.19,.032,h,.032)
 }
}
for(let i=0;i<3;i++){
 room(0xdee2cf,3+i*1.46,1.08,-7,.99,.28,.7)
 oval(0x347898,3+i*1.46,1.2,-7,.36,.08,.23,school)
 pole(iron,3+i*1.46,1,-7.3,3+i*1.46,1.6,-7.3,.034,school)
 room(aqua,-6.8+i*1.6,1.24,-9,.12,2.48,3.8)
 oval(0xe1e7d2,-6.1+i*1.6,.47,-10,.41,.45,.61,school)
 for(let j=0;j<4;j++)room(0x458040,-6.2+i*1.6+j*.08,1,-10,.069,range(.6,1.7),.08).rotation.z=range(-.23,.23)
}
const schoolLabel=sign('ОГЭ ПО НАГЕЦОВЕДЕНИЮ',0,2.27,13.63,5,.65,'white','transparent',PI)
school.add(schoolLabel)
const bubbles=Array.from({length:96},()=>oval(0x9adde8,range(-7,7),rand()*4,range(-12,12),.028,.04,.028,school))
const fish=Array.from({length:14},(_,i)=>{
 let g=new T.Group();school.add(g);g.position.set(range(-7,7),range(.5,3.8),range(-12,12))
 oval(0x8db7bd,0,0,0,.28,.11,.08,g);rock(0x648f99,-.25,0,0,.12,.16,.025,g);return g
})
const shoes=[oval(0x16131e,4.46,1.39,-7,.12,.091,.245,school),oval(0x13121d,-4,3.32,-3,.12,.091,.245,school)]
const teacher=new T.Group();school.add(teacher);teacher.position.set(1,0,11.3);teacher.rotation.y=PI
{
 const g=teacher,c=0xd4a08b,coat=cloth("#784c60")
 mesh(new T.CylinderGeometry(.208,.316,.69,14),cloth("#363043"),0,.52,0,1,1,.73,g)
 oval(coat,0,1,.07,.326,.39,.244,g).rotation.x=.25
 const face=head(g,"teacher");face.position.set(0,1.414,.2);face.scale.set(1.78,1.57,1.69);face.rotation.x=.095
 const silver=new T.MeshPhongMaterial({map:nagHair.map,color:0xfff8ea,emissive:0x99928a,specular:0x514b44,shininess:16})
 oval(silver,0,1.49,.12,.246,.217,.207,g)
 for(let i=0;i<44;i++){
 let a=i*2.4,t=Math.acos(1-(i+.5)/44*1.32)
 const lock=oval(silver,.217*Math.sin(t)*Math.cos(a),1.497+.178*Math.cos(t),.11+.176*Math.sin(t)*Math.sin(a),.05,.082,.046,g)
 lock.rotation.z=.55*Math.sin(a);lock.rotation.y=a
 }
 for(let s of [-1,1]){
 pole(0x524a42,s*.022,1.42,.39,0,1.43,.39,.005,g)
 mesh(new T.TorusGeometry(.053,.006,5,15),iron,s*.081,1.42,.389,1,.78,1,g)

 oval(coat,s*.235,1.21,.08,.092,.096,.092,g);oval(coat,s*.32,.94,.13,.087,.089,.088,g)
 pole(coat,s*.235,1.21,.08,s*.32,.94,.13,.087,g)
 pole(coat,s*.32,.94,.13,s*.23,.89,.41,.068,g)
 oval(c,s*.23,.89,.41,.058,.056,.075,g)
 for(let j=0;j<4;j++)oval(c,s*.23,.85+.022*j,.465,.05,.013,.028,g)
 oval(c,s*.19,.919,.441,.017,.024,.044,g)
 oval(0x211c24,s*.116,.093,.05,.095,.086,.165,g)
 }


 pole(0x493326,.23,.9,.42,.3,.01,.51,.025,g)
 pole(0x493326,.13,.88,.42,.32,.88,.42,.033,g)
}
function flood(){
 change('school');visitors.visible=seabed.visible=false;school.visible=true;water.geometry.dispose();water.geometry=oldWater;water.position.z=0
 school.position.y=-55;place(0,0,0);scene.fog.color.set(0x23627b);scene.fog.density=.086;sun.color.set(0x7ebae1)
 say('— А почему ты мокрый?　— Я купался.　— А голову ты дома не забыл?', 'sub',7)
 goal('Затопленный штаб　·　Найди сменку в раковине и под потолком')
}
const quiz=[
 ['Почему вы полезли в воду в школьной форме?','Было жарко','Пацаны попросили','А чё такого?','Не помню'],
 ['Какая глубина у Смолино?','По колено','По пояс','По Нагеца','Зависит от количества выпитого'],
 ['Кто первым полез в воду?','Я','Нагец','Мы одновременно','Надо видео смотреть'],
 ['Кто виноват в произошедшем?','Нагец','Нагец','Нагец','Нагец'],
 ['Какого хуя?']]
let q=0
function question(){
 let [title,...options]=quiz[q]
 panel('<div class="paper">ОГЭ по нагецоведению　·　'+(q+1)+'/5<hr>'+title+'<br><br>'+(options.length?options.map((v,i)=>(i+1)+'. '+v).join('<br>')+'<hr>Выбери цифру 1–4':'<input id="reply" maxlength="80" placeholder="Ответ"><br>Enter — сдать работу')+'</div>','exam')
 if(q===4)$('reply').focus()
}
function exam(){
 change('exam');goal('');question()
}
let talked=new Set()
const lines=['Я вообще Саня.','Братан, я сам тебя ищу.','Ты чё, ебанулся? Я Джава.','Я с восьмого класса за тебя учусь.','Настоящий Нагец уже пять минут как ушёл.','У меня спроси, откуда я знаю?']
const dreamSigns=[sign('ДВОРЕЦ КУЛЬТУРЫ ИМЕНИ НАГЕЦА',12,8,12.7,21,1.4,'#792227','#efe6cf'),sign('ЦЕНТР ИЗУЧЕНИЯ НАГЕЦА',-44,7,-8.7,11,1,'#193d57','white'),sign('ЗДЕСЬ БЫЛ НАГЕЦ.|ЗДЕСЬ ЕСТЬ НАГЕЦ. ЗДЕСЬ БУДЕТ НАГЕЦ.',-28,2.54,-.06,5,.72,'black','transparent',PI,true)]
dreamSigns.forEach(o=>o.visible=false)
function crowd(){
 change('crowd');cam.position.set(28,2.88,14);school.visible=false;sun.color.set(0xb8ccff);day(true);visitors.visible=true
 place(28,14,1.57);dreamSigns.forEach(o=>o.visible=true)
 const coords=[[-141,4.5,.76],[23,15],[15,16],[7,15],[-3,14],[-4,5],[-10,1],[-15,-2],[-29,-2],[-44,-1],[-58,-3],[-77,-2],[-104,-2],[-124,-2],[-136,-2],[-147,-2],[-141,-2],[-143,-6],[-139,-5],[-150,-3],[40,-1,1.1],[57,-1,4],[32,20],[-144,7,-.9],[-142,6,-.6],[-144,10,-.5],[-146,12,-.9],[-140,9,-.6],[-143,14,-.6],[-147,8,-.4]]
 clones.forEach((g,i)=>{
 let [X,Z,Y=height(X,Z)??2]=coords[i];g.visible=true;g.position.set(X,Y,Z);g.rotation.y=i?1.57:0
 if(!i)return
 act(X,Y+1.23,Z,'ты настоящий Нагец?',()=>{
 let n=talked.size
 if(!talked.has(i))talked.add(i);audioHit('нагец'+(2+n%6),.96,true)
 say('— '+lines[n%6])
 goal(talked.size>=3?'У спуска к воде кто-то сидит на камне слева…':'Поговори с разными Нагецами　'+talked.size+'/3')
 },()=>true,3.5);actions[actions.length-1].dream=true
 })
 goal('Бесконечный последний звонок　·　Найди настоящего Нагеца　0/3')
}
let looked=false
const reflection=pupil(false,"nag");reflection.visible=false
function applause(){
 change('applause');goal('НАСТОЯЩИЙ НАГЕЦ НАЙДЕН');sound('Все Нагецы аплодируют',5)
 place(-144,5.26,PI,-1.23)
 reflection.position.set(-144,-.09,6.1);reflection.rotation.y=PI;reflection.scale.y=-1;reflection.visible=true
 water.material.uniforms.reflecting.value=1;water.material.transparent=true;water.material.opacity=.6;water.renderOrder=2
 clones.forEach((g,i)=>{g.rotation.y=Math.atan2(x-g.position.x,z-g.position.z);if(i>19)g.position.set(-144+Math.sin(i*2.5)*3,-.74,9+Math.cos(i*2.5)*2)})
}
function returnHome(){
 change('return');day(false);screen.visible=true;reflection.visible=visitors.visible=false;water.visible=true;water.material.uniforms.reflecting.value=0;water.material.transparent=false;water.renderOrder=0
 dreamSigns.forEach(o=>o.visible=false);place(-12,-1.3,PI,-.25)
 goal('Память успешно очищена　·　Освобождено 0 байт')
 say('Да ну нахуй…')
}
function roam(dt,inside){
 let f=+!!keys.KeyW-+!!keys.KeyS,r=+!!keys.KeyD-+!!keys.KeyA
 let step=dt*1.72*runFactor()/Math.max(1,Math.hypot(f,r))
 let X=x+step*(r*Math.cos(yaw)-f*Math.sin(yaw)),Z=z-step*(f*Math.cos(yaw)+r*Math.sin(yaw))
 if(inside){
 x=T.MathUtils.clamp(X,-7.4,7.4);z=T.MathUtils.clamp(Z,-12,12)
 }else{x=T.MathUtils.clamp(X,-144.66,-143.34);z=T.MathUtils.clamp(Z,2,36)}
}
let task=null
function dreamTick(dt){
 time+=dt;stage+=dt;clock.value=time;task=null
 for(let id in until)if(time>until[id])$(id).textContent=''
 let Y=height(x,z)??0
 $('cue').textContent=''
 if(mode==='load'){
 if(stage>3.6)goal('Ошибка удаления. Восстановление воспоминаний…')
 if(stage>7.5)goal('Теперь вы — Нагец')
 if(stage>10.9){swim();Y=1.05}
 else if(stage>7&&stage<=7.5||stage>3.1&&stage<=3.6)goal('')
 }else if(mode==='swim'){
 roam(dt,false);Y=Math.max(0,2.4-z*.45);water.position.z=355+z+3;wave.position.z=z+32
 if(z>=34){change('wave');goal('');sound('Грохот возвращающейся воды')}
 }else if(mode==='wave'){
 Y=0;wave.position.z=66-stage*10;water.position.z=wave.position.z+355
 if(stage>3.32){flood();Y=-55}
 }else if(mode==='school'){
 roam(dt,true);teacher.position.x=1.6+Math.sin(stage*.37)*1.25;teacher.rotation.z=.035*Math.sin(stage*3);teacher.position.y=.024*Math.abs(Math.sin(stage*3));Y=-55+.048*Math.sin(stage*3)
 bubbles.forEach(o=>o.position.y=(o.position.y+dt*.54)%4)
 fish.forEach((o,i)=>{o.position.x=(o.position.x+7+dt*.64)%14-7;o.rotation.z=Math.sin(stage*2+i)*.15})
 shoes[1].position.y=3.24+.17*Math.sin(stage*2)
 let n=shoes.filter(o=>!o.visible).length
 for(let o of shoes)if(o.visible&&Math.hypot(x-o.position.x,z-o.position.z)<2.24){
 $('cue').textContent='E — взять туфлю'
 task=()=>{o.visible=false;goal(n?'Обе туфли найдены　·　Пройди к центральной парте у доски':'Сменка　1/2　·　'+(shoes[1].visible?'Под потолком у кабинок':'В раковине'))}}
 if(n===2&&Math.hypot(x,z-3)<2.35){$('cue').textContent='E — сдать ОГЭ';task=exam}
 }else if(mode==='crowd'){
 move(dt);Y=height(x,z);cam.position.set(x,Y+1.65,z);cam.rotation.set(pitch,yaw,0,'YXZ');focus()
 if(talked.size>=3&&Math.hypot(x+141,z-2)<4&&!looked){
 $('cue').textContent='E — поговорить с Нагецом на камне'
 task=()=>{looked=true;say('— Слушай, а ты настоящий Нагец?　— А ты сам-то себя видел?', 'sub',5);goal('Спустись по лестнице и посмотри на своё отражение')}
 }else if(looked&&z>3&&x< -143){$('cue').textContent='E — посмотреть в воду';task=applause}
 }else if(mode==='applause'){
 Y=.1
 if(stage>1.8){reflection.visible=false;pitch=-1.23+1.12*Math.min(1,(stage-1.8)*2);yaw=PI+Math.sin((stage-1.8)*.89)*1.85}
 clones.forEach(g=>g.userData.arms.forEach((o,i)=>{o.rotation.x=-1.52;o.rotation.z=(i?1:-1)*(.33+.13*Math.cos(stage*16))}))
 if(stage>5.6)returnHome()
 }else if(mode==='return'&&stage>3.2){
 restored=true;last=time;goal('');change('night');renderer.domElement.style.opacity=1;return
 }
 renderer.domElement.style.opacity=mode==='applause'?Math.min(1,5.6-stage):mode==='load'?.14:1
 cam.position.set(x,Y+1.65,z);cam.rotation.set(pitch,yaw,0,'YXZ');sky.position.copy(cam.position)
}

// Optional memories and first-person props
const party=new T.Group();scene.add(party)
const guest=pupil(false,"java");guest.position.set(29.6,2,18.55);guest.visible=false
let java=false,track=-1,trackStart=0,secret=sign('ЗДЕСЬ БЫЛ ДЖАВА',31,2.25,21.86,1.34,.23,'#111111','transparent',PI,true)
secret.visible=false
mesh(tube,0xaaa79c,31,2.68,20,.172,.016,.172,party)
for(let i=-1;i<=1;i++)box(0x362a26,31+i*.041,2.794,20,.036,.032,.056,party)
pole(0xccc6a4,31.94,2.5,22.17,32,2.36,22.18,.018,party)
const scars=box(0x262524,31,2.012,20.83,.24,.012,.16,scene)
box(surface('#663f4f',2,1,'tile'),31,2.009,20,2.1,.015,1.54,party)
oval(0x327586,31,2.19,20,.14,.21,.14,party)
pole(iron,31,2.26,20,31,2.71,20,.032,party)
mesh(tube,0x775348,31,2.74,20,.094,.084,.094,party)
const hose=new T.CatmullRomCurve3([V(31,2.43,20),V(31.3,2.24,20.2),V(31.55,2.05,20),V(31.8,2.14,20.52),V(31.73,2.86,21.99),V(31.94,2.5,22.17)])
mesh(new T.TubeGeometry(hose,42,.017,7),0x652321,0,0,0,1,1,1,party)
for(let i=0;i<4;i++)mesh(tube,0xd4d3c4,30.2+i*.18,2.09,19.5,.046,.138,.046,party)
box(0xfaad38,31.61,2.16,19.5,.24,.27,.12,party).rotation.z=.22
box(0xe4ddca,31.75,2.23,20.41,.4,.42,.3,party)
box(0xca3431,31.75,2.24,20.58,.29,.12,.02,party)
mesh(tube,0x371c19,30.68,2.2,20.45,.086,.36,.086,party)
mesh(tube,0xb52725,30.68,2.2,20.45,.089,.16,.089,party)
mesh(tube,0xeeeeee,30.68,2.41,20.45,.036,.08,.036,party)
mesh(tube,0x1d2226,30.18,2.121,20.36,.097,.36,.097,party).rotation.z=PI/2
const jbl=sign('JBL',30.18,2.12,20.257,.118,.068,'white','#bb381f',PI);party.add(jbl)
act(30.18,2.13,20.36,'JBL · переключить / выключить',()=>{
 track=(track+2)%4-1;trackStart=time;sound(track<0?'Колонка выключилась':'Щелчок JBL · трек '+(track+1))
},()=>party.visible)
act(31,2.62,21.85,'сесть на забор у кальяна',()=>{
 seat='party';x=31;z=21.52;pitch=-.19;yaw=PI
 if(java)return
 later(1.8,()=>{if(seat==='party')yaw=.35})
 java=true;sound('Бульканье кальяна. Шаги со стороны ДК')
 later(2,()=>{guest.visible=true;guest.rotation.y=.41;say('Джава — О, здарова, мужики! Вы чё тут делаете?', 'sub',4)})
 later(6,()=>say('— О, здарова Джава. Да вот, сидим, отдыхаем.', 'sub',4))
 later(10.8,()=>say('Джава — А у меня, кстати, для вас кое-что есть.', 'sub',4))
 later(14.2,()=>say('— Да ладно, ты серьёзно?!'))
 later(17,()=>{sound('Смех компании');guest.visible=false;secret.visible=true})
},()=>party.visible,3.2)
const after=sign('А МЫ ВЕДЬ ДОГОВАРИВАЛИСЬ ЧАЩЕ СОБИРАТЬСЯ.',-34,2.48,-.065,4.2,.43,'#15141c','transparent',PI,true)
const markerLight=glow(2,2.69,18.15,0xffdb9c,.63,.53)
const phoneLight=glow(-11.78,3.17,.1,0x93dfff,.84,.49)
for(let [i,line] of ['9А + КАДЕТЫ','НАГЕЦ ЖИВ','ПЕП БЫЛ ТУТ','НАС НЕ ДОГОНЯТ','ЛЕТО 2016','ДО ВСТРЕЧИ В ПОДВАЛЕ','ЦОЙ ЖИВ','ЗДЕСЬ БЫЛ ВАСЯ','М + К = ♥','Ч̶М̶З̶　ЧТПЗ','2014 → 2016','☺'].entries()){
 let o=sign(line,-24-i*3.23,2.36+rand()*.36,-.066,range(.9,2.1),range(.23,.48),i%3?'#1e2544':'#181819','transparent',PI,true)
 o.material.opacity=range(.42,.91);o.rotateZ(range(-.14,.14))
}
act(-41,2.85,0,'залезть на ограждение',()=>{x=-41;z=-.35;seat='wall';yaw=PI;pitch=-.14})
act(-141.9,2.06,-.6,'взять камень',()=>{held='stone';sound('Шорох гальки')})
const lighter=box(0x17789e,-142.17,2.073,.48,.06,.062,.17,scene)
act(-142.17,2.08,.48,'попробовать зажечь',()=>{sound('Щёлк… Щёлк… Вспыхнуло пламя');fire.position.copy(lighter.position);fire.position.y+=.16;fire.intensity=.7;later(1.7,()=>{say('О, рабочая ещё.');fire.intensity=0})})
const bell=mesh(new T.CylinderGeometry(.062,.12,.17,12),0xd89a32,26,2.63,18.16,1,1,1,scene)
box(0xbd1621,26,2.79,18.16,.22,.07,.09,scene)
act(26,2.64,18.16,'позвонить',()=>{bellTime=time;sound('Звон колокольчика. Шум перемены в школьном коридоре',5)})
let bellTime=-5
const can=mesh(tube,0xbe493a,11,1.27,15,.07,.23,.07,scene),velocity=V()
can.rotation.x=PI/2
const ads=['ПРОКАТ ВЕЛОСИПЕДОВ','ДИСКОТЕКА ДЛЯ ШКОЛЬНИКОВ','ВЫПУСКНОЙ 2016','РЕМОНТ КОМПЬЮТЕРОВ','ТРЕБУЕТСЯ ПРОДАВЕЦ МОРОЖЕНОГО']
for(let [i,line] of ads.entries()){
 let X=i<3?10+i*.61:-146-i*.63,Z=i<3?12.31:-8.7,Y=i<3?2.74:3.37
 sign(line,X,Y,Z,.54,.64,'#141429','#eddfa7')
 act(X,Y,Z,'прочитать объявление',()=>panel('<div class="paper">'+line+'<hr>E — закрыть</div>','ad'))
}
let won=false
let gameBoard=sign('Х │ О │ Х|О │ Х │ О',-16,2.48,-.07,1.2,.58,'#121122','transparent',PI)
act(-16,2.46,0,'дорисовать крестик',()=>{
 if(!ink)return say('Нужен маркер с площадки у ДК.')
 won=true;gameBoard.visible=false;sign('Х │ О │ Х　|О │ Х │ О　　Х ✓',-16,2.48,-.07,1.4,.62,'#19152c','transparent',PI)
 say('Всё, я выиграл, нахуй.');sound('Скрип маркера')
},()=>!won)
let sketch=null
for(let X of [-21.8,-37,-59]){
 let map=texture(()=>{},920,300)
 let page=mesh(plane,new T.MeshBasicMaterial({map,transparent:true}),X,2.53,-.075,2.22,.72,1,scene);page.rotation.y=PI
 act(X,2.5,-.05,'рисовать маркером',()=>{
 if(!ink)return say('Где-то у ДК лежал маркер…')
 sketch=map;panel('<div class="paper">ЛКМ — рисовать　 E — закончить<br><canvas id="board" width="920" height="300"></canvas></div>','draw')
 let b=$('board'),ctx=b.getContext('2d');b.style.background='#aaa798';ctx.drawImage(map.image,0,0);ctx.lineWidth=7;ctx.lineCap='round';ctx.strokeStyle='#13131f'
 b.onpointermove=b.onpointerdown=e=>{
 if(!(e.buttons&1))return
 let X=e.offsetX*920/b.clientWidth,Y=e.offsetY*300/b.clientHeight
 if(e.type==='pointerdown'){ctx.beginPath();ctx.moveTo(X,Y);b.setPointerCapture(e.pointerId)}
 ctx.lineTo(X,Y);ctx.stroke()}
 document.exitPointerLock?.()
 })
}
// Independent camera-space rig
scene.add(cam)
const hand=new T.Group(),feet=new T.Group()
cam.add(hand);scene.add(feet)
const skin=0xd49b7a
oval(skin,0,0,0,.069,.043,.1,hand)
pole(0x384051,.08,-.13,.34,.01,-.02,.04,.06,hand)
for(let i=0;i<4;i++)oval(skin,-.044+i*.027,.02,-.067,.017,.024,.054,hand)
oval(skin,-.06,.04,-.028,.027,.02,.061,hand).rotation.y=-.63
const palmCoin=makeCoin(hand)
palmCoin.position.set(-.018,.059,-.05);palmCoin.scale.setScalar(.6);palmCoin.rotation.x=.58
const inHand=rock(0x75634f,0,.055,-.042,.059,.028,.065,hand)
const cig=new T.Group();hand.add(cig)
pole(0xffefd5,-.023,.04,-.07,-.023,.044,-.19,.007,cig)
const ember=oval('!#ff7030',-.023,.044,-.19,.008,.008,.008,cig)
const fire=new T.PointLight(0xff8529,0,1.2);scene.add(fire)
for(let s of [-1,1]){
 let g=new T.Group();feet.add(g);g.position.set(-144+s*.157,.47,5.08)
 pole(0x1a1b25,0,0,0,0,-.12,.34,.103,g);pole(skin,0,-.12,.34,0,-.54,.48,.069,g)
 oval(skin,0,-.54,.54,.068,.059,.149,g)
}
const clouds=Array.from({length:8},()=>glow(0,0,0,0xe5e7ee,.4,.18));clouds.forEach(o=>cam.add(o))
function extra(dt){
 if(sash.visible){
 let pos=gold.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
 let h=pos.getX(i)
 pos.setZ(i,.029*Math.sin(10*h+time*3))
 pos.setY(i,.5-Math.floor(i/37)/2+.24*Math.sin(7*h+time))
 }
 pos.needsUpdate=true
 }

 let u=time-smoke,v=time-thrown
 markerLight.visible=!ink;phoneLight.visible=screen.visible&&!restored
 party.visible=true;after.visible=found.has(3)
 if(outro)track=-1
 if(track>=0&&Math.hypot(x-30,z-20)<14&&time-trackStart>9){sound('Из JBL доносится музыка · '+(track+1));trackStart=time}
 for(let p of photos)p.group.visible=p.light.visible=restored&&!found.has(photos.indexOf(p))
 if(!restored&&Math.hypot(x+12,z)<5&&!met){sound('На стенке вибрирует телефон');met=true}
 if(restored&&progress===-12)met=false
 let before=progress
 if(restored&&x< -12)progress=Math.min(progress,x)
 if(before!==progress)stride+=dt*8
 friends.forEach((g,i)=>{
 g.visible=restored&&progress< -12&&progress> -109&&!event
 g.position.set(progress-17-i*1.6,2,-1-i*.95);g.rotation.y=-PI/2;g.scale.setScalar(.97+i*.034)
 g.userData.legs.forEach((o,j)=>{o.rotation.x=.33*Math.sin(stride+i+j*PI);g.userData.arms[j].rotation.x=-o.rotation.x})
 })
 if(seat==='wall'||seat==='party'||seat==='rail')cam.position.y=3.78
 if(seat==='stairs')cam.position.y=1.27
 if(seat==='rocks')cam.position.set(-141,2.56,4.5)
 hand.visible=!!held||u<4.4||v<.35
 palmCoin.visible=held==='coin';inHand.visible=held==='stone';cig.visible=u<4.4&&!held
 let inhale=cig.visible?Math.sin(PI*Math.min(1,u/3.3))**2:0
 hand.position.set(.235-inhale*.18,-.21+inhale*.156+(v<.35?.19*Math.sin(v*9):0),-.48+.29*inhale-(v<.35?v:0))
 if(u<.55){ember.getWorldPosition(fire.position);fire.intensity=.24*(1+rand())}else if(u<.8)fire.intensity=0
 clouds.forEach((o,i)=>{let a=u-2.1-i*.085;o.visible=a>0&&a<2;o.position.set(-a*.17+.05*Math.sin(i),a*.19-.08,-.26-a*.46);o.scale.setScalar(.14+a*.38);o.material.opacity=.23-a*.11})
 feet.visible=seat==='stairs'
 feet.children.forEach((o,i)=>o.rotation.x=wet?.03+.12*Math.sin(time*4+i):-.76)
 if(wet&&Math.floor(time*3)!==Math.floor((time-dt)*3))ripple(-144+.14*Math.sin(time*9),5.72)
 bell.rotation.z=Math.sin(time*22)*Math.max(0,1-(time-bellTime))
 if(Math.hypot(x-can.position.x,z-can.position.z)<.55&&velocity.length()<.8){
 velocity.set(can.position.x-x,0,can.position.z-z).normalize().multiplyScalar(5);sound('Удар по банке. Звон по асфальту')}
 if(velocity.length()>.02){
 let p=can.position.clone().addScaledVector(velocity,dt)
 if(height(p.x,p.z)!==1.2)velocity.multiplyScalar(-.45);else can.position.copy(p)
 can.rotation.z+=velocity.length()*dt*7;velocity.multiplyScalar(Math.exp(-dt*1.3))}
}
function control(e){
 const k=e.code
 if(open==='draw'){
 if(k==='KeyE'){
 sketch.image.getContext('2d').drawImage($('board'),0,0);sketch.needsUpdate=true;closePanel();sound('Маркер скрипит по бетону');startLevel()}
 return true}
 if(open==='video'){if(k==='KeyE')enter();return true}
 if(open==='exam'){
 if(q<4&&/^(Digit|Numpad)[1-4]$/.test(k)){audioHit('ручка');q++;question()}
 else if(q===4&&k==='Enter'){audioHit('неправильно');audioHit('учительница3',1,true);panel('<div class="paper">0 / 100<br>Вы оставлены на второй год.<hr>E — выйти из класса</div>','result')}
 return true}
 if(open==='result'){if(k==='KeyE'){closePanel();crowd()}return true}
 if(mode!=='night'){if(k==='KeyE'){if(task)task();else if(mode==='crowd'&&target?.dream)target.fn()}return true}
 return false
}
