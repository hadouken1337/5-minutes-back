let exitTime=null,disposed=false,pusher=null,exitYaw=0,exitPitch=0
function startExit(){
 exitTime=time;keys={};wet=false;queue=[];smoke=time+.72
 exitYaw=yaw;exitPitch=pitch
 pusher=pupil(false,'nag');pusher.visible=false
 pusher.position.set(-144,step(7),4)
 for(const id of ['cue','hint','fx','sub'])$(id).textContent=''
}
function exitTick(dt){
 time+=dt;clock.value=time
 const t=time-exitTime,prev=t-dt
 const ease=(a,b)=>T.MathUtils.smoothstep(t,a,b)
 const stand=ease(0,.84),turn=ease(3.43,4.52),push=ease(4.86,5.08),fall=Math.max(0,t-4.97)
 if(prev<.29&&t>=.29)audioHit('доски',.24)
 if(prev<.76&&t>=.76)host.foley('spark')
 if(prev<1.6&&t>=1.6)host.foley('breath')
 if(prev<4.64&&t>=4.64)host.foley('gasp')
 if(prev<4.99&&t>=4.99)host.foley('push')
 if(prev<5.68&&t>=5.68){audioHit('всплеск',.87);audioHit('подводой',.54)}
 extra(dt)
 feet.visible=stand<.5;hand.visible=t>=.72&&t<4.7
 if(t<.72)fire.intensity=0
 pusher.visible=t>=4.44
 pusher.position.z=3.97+.19*push
 pusher.rotation.x=.055+.117*push
 pusher.userData.arms.forEach((arm,i)=>{
 arm.rotation.x=-.48-1.23*push
 arm.rotation.z=(i?1:-1)*.12
 })
 const a=exitYaw+Math.atan2(Math.sin(PI-exitYaw),Math.cos(PI-exitYaw))*stand
 cam.rotation.set(exitPitch*(1-stand)-.09*stand+.21*turn+1.23*ease(4.97,5.75),a-PI*turn,.17*ease(5,5.7),'YXZ')
 cam.position.set(-144,1.27+.79*stand+.19*Math.sin(Math.min(1,fall/.72)*PI)-4.18*fall*fall,4.96+2.9*fall)
 sky.position.copy(cam.position)
 $('fade5').style.opacity=ease(5.56,5.82)
 if(t>6.56)leaveShore()
}
function leaveShore(){
 disposed=true;active=false
 for(const a of [...loops.values(),...playing]){a.onended=null;a.pause()}
 const graduate=pupil(true,'nag')
 graduate.removeFromParent()
 renderer.dispose()
 host.finish(graduate)
}
