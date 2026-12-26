// Paths use the same metre grid as furniture and collision tests.
const walkers9=new Map()
let dealAt9=0,offer9=false,travel9=null
const bend9=[[5.8,2.52],[3.32,2.53]]
const deskPath9=[[3.96,4.27],[3.65,3.54],[3.56,2.54],[5.81,2.53],[5.78,1.48],[4.92,1.48],[4.64,.94]]
function route9(i){
 const path=[[[3.22,2.85],[2.91,2.88]],[[2.96,1.62],[1.59,1.59]],[[2.92,1.55],[.74,1.62],[.74,2.31]],[[2.92,1.55],[.74,1.62],[.64,2.42],[.66,3.2]],[[3.18,4.86],[2.09,4.92]],[[3.07,4.31]]]
 return [...path[i-1],seats[i]]
}
function walkTo9(g,path,pose,a,done=()=>{}){
 let d=g.userData
 const up=d.pose==='up'
 d.pose='up'
 walkers9.set(g,{path:path.slice(),a,pose,done,start:time,up})
}
function moveGuests9(dt){
 for(const [g,m] of walkers9){
 const d=g.userData,t=time-m.start
 d.stand=m.up?1:clamp(t/.65,0,1)
 if(d.stand<1)continue
 if(m.path.length){
 const [x,z]=m.path[0],dx=x-g.position.x,dz=z-g.position.z,r=Math.hypot(dx,dz)
 const v=Math.min(1,dt*1.25/Math.max(.001,r))
 g.position.x+=dx*v;g.position.z+=dz*v
 if(r>.03)g.rotation.y=Math.atan2(dx,dz)
 d.stride=sin(time*9.2)
 if(v===1)m.path.shift()
 }else{
 m.end??=time;d.stride=0
 const f=clamp((time-m.end)/.68,0,1)
 g.rotation.y+=Math.atan2(sin(m.a-g.rotation.y),cos(m.a-g.rotation.y))*f
 d.stand=m.pose==='up'?1:1-f
 if(f===1){d.pose=m.pose;delete d.stand;walkers9.delete(g);m.done()}
 }
 }
}
function offerSmoke9(){
 readyAt=0;offer9=true;say(1,4)
 show('<section><small>ПЕП</small><h2>Ну чё, будешь?</h2></section>','offer')
 for(let yes of [true,false])button(yes?'Да':'Нет',()=>{
 closePanel();offer9=false
 if(yes)invite(false);else readyAt=time+120
 },screen9.firstChild)
}
// Arrival events survive change() when the camera switches to poker or cooking.
const present9=new Set([0]),visits9=[]
function visit9(delay,fn){visits9.push({due:time+delay,fn})}
function arrivals9(){
 for(let event of visits9.slice())if(event.due<=time){
 visits9.splice(visits9.indexOf(event),1);event.fn()
 }
}
function arrive9(){
 stage='party'
 const batches=[[2,3],[4],[5,6]]
 function wave(){
 entry.rotation.y=-1.52;sound('дверь')
 const batch=batches.shift()
 batch.forEach((i,j)=>visit9(.15+j*3,()=>{
 const g=actors[i-1];place(g,5.74,-.69,0,'up')
 if(!locked)say(i,1)
 walkTo9(g,[[5.75,.71],...bend9,...route9(i)],'sit',seats[i][2],()=>{
 joined9(i)
 if(present9.size===3){
 if(stage==='party')stage='poker'
 music();dealAt9=time+1
 stop('typing');vids.дота.pause()
 walkTo9(host,[[3.85,4.2],[3.23,3.44],...route9(1)],'sit',seats[1][2],()=>{
 joined9(1)
 if(mode==='walk'&&!locked&&!game.hand)conversation([[1,29],[1,30],[2,2],[1,31]])
 })
 }

 })
 }))
 visit9(batch.length*3+1,()=>{entry.rotation.y=0;sound('дверь')})
 if(batches.length)visit9(62+Math.random()*18,wave)
 }
 wave()
}
function chatter9(){
 if(mode!=='walk'||!['party','poker','resume','break','after'].includes(stage)||!dealAt9||time<dealAt9||locked||voice>=0)return
 let players=actors.filter(g=>g.visible&&g.userData.pose==='sit')
 if(!players.length)return
 const g=players[Math.floor(Math.random()*players.length)],i=g.userData.i
 sound(['раздача','фишки','чек','переворот'][Math.floor(Math.random()*4)],.32,'deal')
 if(!game.hand&&!props.children.some(c=>Math.abs(c.position.x)<.01&&Math.abs(c.position.z)<.2))for(let k=0;k<3;k++)card(props,0,.802,(k-1)*.153,pi/2,k*9+3)
 say(i,i===1?32+Math.floor(Math.random()*7):2+Math.floor(Math.random()*7))
 dealAt9=time+5+Math.random()*7
}
function exit9(done){
 let queue=[4,6,3,5,2]
 function next(){
 if(!queue.length){entry.rotation.y=0;sound('дверь');done();return}
 let i=queue.shift(),g=actors[i-1]
 say(i,11);entry.rotation.y=-1.52
 walkTo9(g,[...route9(i).reverse().slice(1),...bend9.slice().reverse(),[5.72,.66],[5.72,-.85],[5.03,-.89],[4.18,-.63],[3.77,-.29]],'up',-pi/2,()=>{g.visible=false;next()})
 }
 next()
}
function pass9(side){
 travel9={start:time,side,hand:side||travel9?.hand||0}
}
const elbow9=egg(table,0,0,0,.057,.058,.056,0xb47d61)
const wrist9=egg(grip9,0,-.012,.052,.04,.043,.039,0xb47d61)
egg(grip9,.037,.027,.014,.017,.024,.044,0xb47d61)
function aimBone9(bone,child,end){
 const local=bone.parent.worldToLocal(end.clone()).sub(bone.position)
 bone.quaternion.setFromUnitVectors(child.position.clone().normalize(),local.clone().normalize())
 bone.scale.setScalar(local.length()/child.position.length())
}
// Solve both links in world space with the elbow below and outside the shoulder.
function reachLeft9(joint,wrist){
 const shoulder=joint.arm.getWorldPosition(V()),axis=wrist.clone().sub(shoulder)
 const length=axis.length();axis.normalize()
 const pole=V(-.85,-.71,.56)
 pole.addScaledVector(axis,-pole.dot(axis)).normalize()
 const elbow=shoulder.clone().lerp(wrist,.46).addScaledVector(pole,Math.sqrt(Math.max(.001,.29**2-(length*.5)**2)))
 aimBone9(joint.arm,joint.lower,elbow)
 aimBone9(joint.lower,joint.hand,wrist)
 joint.hand.visible=false
}
function effects9(){
 beast.visible=stage==='trip'
 if(beast.visible){beast.rotation.y=Math.atan2(position.x-beast.position.x,position.z-beast.position.z);beast.position.y=.014*sin(time*2.7)}
 for(let [j,cloud] of mist9.entries())for(let [i,s] of cloud.entries()){
 s.visible=j?arena.visible:mode==='cut'&&['bath','break'].includes(stage)||['trip','resume'].includes(stage)
 if(!s.visible)continue
 let t=(time*.46+i/cloud.length)%1
 s.position.set(.073*t*sin(i+time),.36+t*.59,.05*cos(i+time)*t);s.scale.setScalar(.05+.27*t);s.material.opacity=.4*(1-t)
 }
 const joint=host.userData.limbs[1]
 sleeve9.visible=grip9.visible=elbow9.visible=false
 joint.hand.visible=true
 joint.arm.scale.setScalar(1);joint.lower.scale.setScalar(1)
 if(mode!=='roulette'||!travel9)return
 const m=travel9,pep=m.hand<0
 const f=clamp((time-m.start)/1.46,0,1),p=m.side?f:1-f
 const smooth=(a,b)=>T.MathUtils.smoothstep(p,a,b)
 const slide=smooth(0,.32),lift=smooth(.3,1)
 const rest=V(0,.834,0),pickup=pep?V(.44,.853,-.482):V(.634,.844,-.081)
 const local=v=>table.worldToLocal(v)
 const head=host.userData.h
 const eye=local(pep?head.localToWorld(V(0,.084,.013)):cam.localToWorld(V(-.058,.007,0)))
 const side=pep?host.localToWorld(V(1,0,0)).sub(host.position).normalize():cam.localToWorld(V(-.49,0,-.872)).sub(position).normalize()
 const goal=eye.clone().addScaledVector(side,pep?.36:.435)
 goal.y-=.126
 gun.position.copy(rest).lerp(pickup,slide).lerp(goal,lift)
 gun.position.y+=.057*sin(lift*pi)
 gun.position.x-=.113*sin(lift*pi)
 gun.position.z+=.032*sin(lift*pi)
 const aim=new T.Quaternion().setFromUnitVectors(V(0,0,-1),side.clone().negate())
 gun.quaternion.setFromEuler(new T.Euler(0,0,pi/2)).slerp(aim,smooth(.26,.9))
 grip9.scale.x=pep?1:-1
 const wrist=wrist9.getWorldPosition(V())
 if(pep&&p>.02){
  const home=joint.hand.getWorldPosition(V())
  reachLeft9(joint,home.lerp(wrist,smooth(.02,.31)))
  joint.hand.visible=p<.29
 }
 if(p<.29)return
 grip9.visible=true
 if(pep)return
 // The player's elbow stays below the bottom of the viewport throughout the lift.
 const origin=local(cam.localToWorld(V(-.21,-.48,-.17)))
 const end=local(wrist),delta=end.clone().sub(origin)
 elbow9.position.copy(end);elbow9.scale.setScalar(.041)
 sleeve9.position.copy(origin).lerp(end,.5)
 sleeve9.scale.y=delta.length()
 sleeve9.quaternion.setFromUnitVectors(V(0,1,0),delta.normalize())
 sleeve9.visible=elbow9.visible=true
}
function magic9(b,k){
 const mat=glow(k===1?0xffd074:0xd9fbff)
 for(let i=0;i<10;i++){
 const a=i*2*pi/10
 let shard=mesh(b,new T.OctahedronGeometry(1),mat,cos(a),sin(a),0)
 shard.scale.set(.18,.62+sin(i)*.27,.23);shard.rotation.z=a-pi/2
 }
 const halo=mesh(b,new T.TorusGeometry(1.43,.054,6,32),mat);halo.rotation.x=.71
}


let lastBlock9=-20
function blocking9(){
 return host.visible&&host.userData.pose==='play'&&position.z>4.71&&position.z<5.38&&Math.abs(position.x-4.43)<.35
}
