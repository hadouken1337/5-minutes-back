// Standalone build embeds the same tracks as the local level.
const yardTracks=/*TRACKS*/null
let scoreId=0,scoreAudio=null,scorePaused=false
function scoreSwitch(id){
 if(scoreId===id)return
 scoreAudio?.pause()
 scoreAudio=null
 scoreId=id
 if(!id)return
 const a=scoreAudio=new Audio(yardTracks?.[id]||'music/0'+id+'.mp3')
 a.loop=true
 a.volume=.06
 if(!scorePaused)a.play().catch(()=>{})
}
function scoreTick(){
 let id=0
 if(mode==='summer'&&startedSummer||mode==='timer'&&!summerShot)id=1
 if(mode==='party')id=2
 if(mode==='fight')id=3
 if(['hunt','hide','run'].includes(mode))id=5
 if(mode==='ending'&&!snow)id=6
 if(mode==='ending'&&snow&&scoreId===6&&scoreAudio.volume>.004)id=6
 scoreSwitch(id)
 if(!scoreAudio)return
 let volume=({1:.22,2:.23,3:.34,5:.22,6:.18})[id]
 if(id===1)volume*=clamp(1-(dist(64,6)-4)/16,.08,1)
 if(time<until||id===2&&patrol.visible)volume*=.33
 if(id===6&&snow)volume=0
 scoreAudio.volume+=(volume-scoreAudio.volume)*Math.min(1,dt*(snow?2:6))
}
function pauseScore(v){
 scorePaused=v
 if(v)scoreAudio?.pause()
 else scoreAudio?.play().catch(()=>{})
}
