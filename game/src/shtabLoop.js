// The nightmare borrows the actual school actors. Keep basement poses independent.

function chemistryRoom(){
 const scene=new T.Scene(),parts={}
 loadFlatGLB47(null,null,atob("@@chemistry.glb@@"),parts)
 scene.add(parts.lab,new T.HemisphereLight(0xfffbea,0xa0abb2,1.3))
 const day=new T.DirectionalLight(0xcceaff,1.46);day.position.set(-4,5,2);scene.add(day)
 const lights=new T.PointLight(0xfff0cc,6,9);lights.position.set(0,2.77,-1);scene.add(lights)
 for(let x of [-2.27,0,2.27])for(let z of [-2.1,-.68,.74,2.16,3.58]){
 const d=parts.desk.clone();d.position.set(x,0,z);scene.add(d)}
 const chalk=canvas2(1536,464)
 chalk.fillStyle='#ddedd9';chalk.font='italic 52px Georgia'
 ;['H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O','              n = m / M','                                              5 мин.'].forEach((v,i)=>chalk.fillText(v,96,98+i*113))
 sheet(scene,0,1.62,-4.73,4,1.24,chalk.canvas,.78)
 return {scene,lights}
}
function startNightmare(){
 const {p:dek,torso,head}=pair[0],san=pair[1].p,bag=cards[3].g
 const original=torso.children.slice(torso.children.indexOf(head)+1)
 const legs=dek.children.filter(o=>o!==torso)
 const rig=group(dek,0,0,0),arms=[],feet=[]
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
 const pipe=tube.clone(),grab=group(room2,-2.07,.42,.25)
 room2.add(pipe);pipe.visible=grab.visible=false
 sleeve(grab,[0,-.17,0],[.03,.15,0],[0,.49,.04])
 const claw=fingers(grab,[0,.49,.04],1,Math.PI,'sill')
 for(const d of [-1,1]){
 const shoulder=group(rig,d*.201,1.42,0)
 sleeve(shoulder,[0,0,0],[d*.039,-.299,-.055],[0,-.566,.096])
 fingers(shoulder,[0,-.566,.096],-d,0,'sill');arms.push(shoulder)
 const hip=group(rig,d*.115,.914,0)
 limb(hip,[0,0,0],[0,-.413,0],.101,.079,cloth)
 const knee=group(hip,0,-.413,0)
 limb(knee,[0,0,0],[0,-.425,0],.08,.065,cloth)
 egg(knee,0,-.435,.045,.08,.066,.15,0x211e21)
 egg(knee,0,-.476,.046,.081,.021,.154,0x141418)
 feet.push({hip,knee})
 }
 function pose(sit,stride=0,spider=false){
 feet.forEach(({hip,knee},i)=>{
 const d=i?1:-1,b=d*stride
 hip.rotation.set(spider?1.26+b:-1.51*sit+b,0,spider?d*.94:0)
 knee.rotation.x=spider?-1.28:1.5*sit+Math.max(0,b)*.77
 arms[i].rotation.set(spider?1.11+b:-b-.28*sit,0,d*(spider?.98:.1))
 })
 }
 const lab=chemistryRoom()
 const crawl=new T.Vector3(.12,2.66,-.92)
 let phase='',age=0,level=0,choice='',last=0
 function set(s){phase=s;age=0;last=0;choice='';$('prompt').textContent=''}
 function flush(){
 for(let i=0;i<38;i++){
 const u=i/38
 fx(1800-1480*u,.47,.13*(1-u),.049*i,.4*sin(i*.7))
 fx(176+112*sin(i),.32,.15,.051*i)}
 }
 function glitch(n){
 talk(n)
 if(!mix||!clips['v'+n])return
 const b=clips['v'+n]
 for(let j=0;j<11;j++){
 const src=ctx.createBufferSource(),g=bus(mix.room,.24/(1+j*.085))
 src.buffer=b;src.playbackRate.value=j%3===0?.67:1.04
 src.connect(g);src.start(ctx.currentTime+.09+j*.206,Math.min(b.duration*.74,Math.floor(j/3)*.51),.32)}
 }
 let lesson
 function use(){
 if(lesson)return lesson.use()
 if(choice==='knock'){
 set('wait');for(let j of [0,.19,.56])fx(156,.235,.42,j)
 }else if(choice==='open'){
 opened[0]=true;playSample('hinge',.56);set('find')
 }else if(choice==='take'){
 item=true;ending=elapsed;pipe.visible=bag.visible=false;set('pull')
 note('Добавлено в журнал · Пакетик с глазом');rustle()
 }else if(choice==='flush'){set('spin');flush()}
 }
 original.concat(legs).forEach(o=>o.visible=false)
 arms[1].rotation.x=-1.52
 opened[0]=true;playSample('hinge',.5)
 set('run')
 function next(){
 level++;grab.visible=false;ending=-1;san.visible=false;dek.visible=level>1
 c.style.filter='';c.style.transform=level===4?'rotate(180deg)':''
 eye.splice(0,3,.18,1.58,1.87);yaw=0;pitch=level===5?.73:-.08
 opened.fill(false);opened[0]=true
 head.rotation.set(0,0,0);dek.rotation.set(0,0,0);pose(0)
 if(level===2)dek.position.set(1.38,0,-2.45),dek.rotation.y=Math.PI
 if(level===3)dek.position.set(.31,.013,-2.44),pose(1)
 if(level===4)dek.position.set(.46,0,-1.62)
 if(level===5)dek.position.set(.12,2.66,-.92)
 if(level===6){
 lab.scene.add(dek);dek.position.set(.405,-.416,4.14);dek.rotation.y=Math.PI;pose(1)
 san.visible=true;lab.scene.add(san);
 const schoolLegs=group(san,0,0,0)
 for(const o of san.children)if(o!==pair[1].torso&&o!==schoolLegs)o.visible=false
 for(const d of [-1,1]){
 const x=.13*d
 limb(schoolLegs,[x,.982,0],[x,.964,.409],.108,.08,cloth)
 limb(schoolLegs,[x,.964,.409],[x,.59,.46],.081,.065,cloth)
 egg(schoolLegs,x,.59,.5,.076,.061,.14,0x211e21)
 }
 san.userData.schoolLegs=schoolLegs
 san.rotation.y=Math.PI;san.position.set(.405,-.53,2.72)
 arm.rotation.x=-.72;grip.rotation.x=0
 eye.splice(0,3,-.405,1.18,4.14);pitch=-.12;yaw=.23
 lesson=playLesson(lab,dek,san,head,arms,bag,finish)
 }
 set(level===6?'class':'loop')
 }
 function tick(dt,look){
 last=age;age+=dt
 const t=age,at=x=>last<x&&t>=x
 $('help').textContent='';$('prompt').textContent='';choice=''
 if(track)track.gain.setTargetAtTime(0,ctx.currentTime,.25)
 if(air)air.gain.setTargetAtTime(level===5?.001:.014,ctx.currentTime,.2)
 doors.forEach((g,i)=>g.rotation.y+=(Number(opened[i])*1.54-g.rotation.y)*Math.min(1,dt*10))
 head.userData.speak(actor===0?mouthLevel():0)
 function hint(k,text){choice=k;$('prompt').textContent='E — '+text}
 const door=Math.hypot(eye[0]+1.13,eye[2]-.25)
 if(phase==='run'){
 arm.rotation.x=-1.38+1.19*ease((t-.3)/.65)
 grip.rotation.x=1.38*(1-ease((t-.3)/.65))
 const u=ease((t-.52)/1.32),v=ease((t-1.84)/.88)
 dek.position.set(.012-.37*u-1.24*v,.044*Math.abs(sin(t*11))*u*(1-v),-2.165+2.415*u)
 dek.rotation.y=.96*(1-ease((t-.42)/.42))-1.57*ease((t-1.59)/.53)
 pose(0,.71*sin(t*12)*clamp((t-.4)*6)*(1-v))
 arms[1].rotation.x=-1.28-.54*ease(t/.33)+.88*u
 if(at(.31)){arms[1].attach(bag);rustle()}
 if(t>.31)bag.position.lerp(new T.Vector3(0,-.65,.108),Math.min(1,dt*22))
 if(at(2.74)){opened[0]=false;playSample('hinge',.64)}
 if(t>3.1){dek.visible=false;fx(115,.44,.49);set('door')}
 return
 }
 if(phase==='door'){if(door<1.6)hint('knock','постучать в кабинку');return}
 if(phase==='wait'){
 if(t>=15){
 flush();dek.visible=false
 room2.add(bag);bag.position.set(-2.39,.91,.334);bag.rotation.set(-Math.PI/2,0,1.57)
 pipe.position.set(-2.45,.913,.25);pipe.rotation.y=.31;pipe.visible=true
 set('unlock')}
 return}
 if(phase==='unlock'){if(door<1.65)hint('open','открыть кабинку');return}
 if(phase==='find'||phase==='loop'){
 if(level>=1&&level<=4&&at(.42)&&mix&&clips.dekLoop){
 const backwards=level===4
 if(backwards&&!clips.dekReverse){
 const b=clips.dekLoop,r=ctx.createBuffer(b.numberOfChannels,b.length,b.sampleRate)
 for(let i=0;i<b.numberOfChannels;i++){
 const data=r.getChannelData(i)
 data.set(b.getChannelData(i));data.reverse()
 }
 clips.dekReverse=r
 }
 speak(backwards?'dekReverse':'dekLoop');actor=0
 note(backwards?'Дэк — [речь задом наперёд]':'Дэк — Когда меня отпустит? Когда меня отпустит?')
 until=elapsed+clips.dekLoop.duration
 }
 if(level) $('fade').style.opacity=1-ease(t/1.26)
 const dx=-2.39-eye[0],dz=.25-eye[2]
 if(Math.hypot(dx,dz)<1.86&&Math.abs(dz)<.57&&look[0]<-.35&&look[1]<-.1){
 if(level)hint('flush','смыть')
 else hint('take','сделать затяжку')}
 if(level===3)head.rotation.y=.48*sin(.56*t)
 if(level===5){
 const x=eye[0]-crawl.x,z=eye[2]-crawl.z
 const d=Math.hypot(x,z),step=Math.min(Math.max(0,d-2.32),dt*2.15)/(d||1)
 crawl.x+=x*step;crawl.z+=z*step
 const drift=.14*sin(2*t)
 dek.position.set(crawl.x+drift,2.66,crawl.z+.1*cos(t*2))
 if(d<2.1){
 const pull=clamp(dt*3)
 crawl.x+=(eye[0]+sin(yaw)*2.27-crawl.x)*pull
 crawl.z+=(eye[2]-cos(yaw)*2.27-crawl.z)*pull
 crawl.x=Math.max(-2.28,Math.min(4.32,crawl.x));crawl.z=Math.max(-2.28,Math.min(2,crawl.z))
 }
 dek.position.y=2.66+.034*sin(t*9)
 dek.rotation.set(Math.PI/2,Math.atan2(x,z),0,'YXZ')
 head.rotation.x=-.58
 pose(.76,.38*sin(t*8),true)
 if(at(3.5))glitch(5)
 }
 return
 }
 if(phase==='pull'){
 if(at(2))fx(1200,1.8,.12)
 if(t>2.65){
 yaw+=Math.atan2(sin(-Math.PI/2-yaw),cos(-Math.PI/2-yaw))*Math.min(1,dt*6)
 pitch+=(-.9-pitch)*Math.min(1,dt*6)
 }
 if(t>3.42){
 grab.visible=true;grab.scale.y=.01+1.6*ease((t-3.42)/.48)
 grab.rotation.z=-.66*ease((t-3.51)/.45)
 claw.rotation.x=.58*sin(5*t)
 if(at(3.43)){ending=-1;playSample('shock',.6);flush()}
 if(t>4.11)set('spin')
 }
 return}
 if(phase==='spin'){
 const u=ease(t/1.36)
 eye[0]+=(-2.07-eye[0])*u;eye[2]+=(.25-eye[2])*u;eye[1]=1.58-1.12*u
 pitch+=(-1.51-pitch)*Math.min(1,dt*6)
 grab.scale.y*=1-u
 c.style.transform='scale('+(1+u)+') rotate('+((level===4?180:0)+340*u*u)+'deg)'
 $('fade').style.opacity=ease((t-.71)/.58)
 if(t>1.91)next()
 return}
 if(phase==='class')lesson.tick(dt)
 }
 function finish(){
 c.style.transform=c.style.filter=''
 san.userData.schoolLegs.removeFromParent();delete san.userData.schoolLegs;rig.removeFromParent();original.forEach(o=>o.visible=true)
 dek.rotation.set(0,0,0,'XYZ');san.visible=true;dek.visible=true
 nightmare=null;backHome()
 }
 return {tick,use,get locked(){return ['run','pull','spin','class'].includes(phase)},
 get classroom(){return phase==='class'?lab.scene:null}}
}
