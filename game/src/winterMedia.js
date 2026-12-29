// Buffers use the game's AudioContext. Long tracks and the film stream separately.
function winterSound(){
 const decoded={},loops={},live=new Set()
 const music=new Audio(winterMedia.music),outro=new Audio(winterMedia.ending)
 music.loop=true
 let song=music,active=false,voice,breathing,main,delay,filter,echo,voiceEnd=0
 function stop(src){if(src){src.stop();live.delete(src)}}
 function start(){
  if(main){resume();return}
  main=bus(mix.main,1)
  filter=ctx.createBiquadFilter();filter.frequency.value=1050;filter.Q.value=-2
  filter.connect(main);filter.connect(bus(mix.room,.24))
  delay=ctx.createDelay();delay.delayTime.value=.29
  echo=bus(main,.19);filter.connect(delay);delay.connect(echo);delay.connect(bus(delay,.14))
  for(const [name,data] of Object.entries(winterClips)){
   ctx.decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer)
    .then(b=>decoded[name]=b).catch(()=>note('Ошибка записи · '+name))
  }
  resume()
 }
 function resume(){
  active=true;song.volume=0;song.play().catch(()=>{})
 }
 function play(key,volume=1,side=0,offset=0,length=0,lag=0,loop=false){
  if(!decoded[key])return
  const src=ctx.createBufferSource(),pan=ctx.createStereoPanner()
  src.buffer=decoded[key];src.loop=loop;pan.pan.value=side
  src.level=bus(pan,volume);src.pan=pan.pan;src.connect(src.level)
  pan.connect(key==='fog'?filter:main)
  live.add(src);src.onended=()=>live.delete(src)
  const when=ctx.currentTime+lag
  if(length){
   src.level.gain.setValueAtTime(volume,when+length-.06)
   src.level.gain.linearRampToValueAtTime(0,when+length)
   src.start(when,offset,length)
  }else src.start(when,offset)
  return src
 }
 function spatial(id,key,volume,side,offset=0){
  const src=loops[id]??=play(key,0,side,offset,0,0,true)
  if(src){src.level.gain.setTargetAtTime(volume,ctx.currentTime,.15);src.pan.setTargetAtTime(side,ctx.currentTime,.08)}
 }
 function speak(key){
  stop(voice);voice=play(key,.83)
  voiceEnd=ctx.currentTime+(voice?.buffer.duration||0)
  return voice?.buffer.duration
 }
 function update(final,quiet,near,fade=0){
  if(near&&breathing){stop(breathing);breathing=null}
  if(final&&song===music){music.pause();song=outro;resume()}
  const talking=ctx.currentTime<voiceEnd
  main.gain.setTargetAtTime(quiet?.13:1,ctx.currentTime,.12)
  const level=muted||quiet?0:(1-fade)*(final?.46:.24)*(talking?.34:1)
  song.volume+=(level-song.volume)*.12
 }
 function dispose(){
  for(const src of live)stop(src)
  for(const player of [music,outro]){player.pause();player.removeAttribute('src');player.load()}
  delay.disconnect();filter.disconnect();main.disconnect()
 }
 return {start,play,stop,speak,spatial,update,dispose,
  mouth(){
   if(!voice||ctx.currentTime>=voiceEnd)return 0
   const b=voice.buffer,a=b.getChannelData(0),i=Math.max(0,Math.floor((ctx.currentTime-voiceEnd+b.duration)*b.sampleRate))
   let sum=0
   for(let j=i;j<Math.min(i+1024,a.length);j+=4)sum+=a[j]*a[j]
   return Math.min(1,Math.sqrt(sum/256)*5)
  },
  breathe(){breathing=play('breath',.7,0,.1,3.8)},
  pause(){if(active){song.pause();active=false}},resume}
}

function winterPhone(scene){
 const device=group(scene,9.81,2.919,7.77)
 device.rotation.set(-Math.PI/2,0,-.35)
 const chrome=new T.MeshStandardMaterial({color:0xb6bac2,metalness:.35})
 cube(device,0,0,0,.064,.117,.012,chrome)
 cube(device,0,0,.006,.061,.113,.004,0x151619)
 cube(device,0,.001,.009,.054,.083,.002,new T.MeshBasicMaterial({color:0x273b58}))
 cube(device,0,-.049,.009,.02,.006,.002,chrome)
 cube(device,0,.05,.009,.017,.002,.002,chrome)
 const beacon=new T.PointLight(0xb1deff,.08,.54)
 device.add(beacon);beacon.position.z=.09
 const frame=document.createElement('div')
 frame.style.cssText='box-sizing:content-box;position:fixed;top:48%;left:50%;width:min(72vw,103vh);aspect-ratio:16/9;background:#08090b;border:4px solid #939498;border-radius:4vw;padding:1.6vw 5vw;box-shadow:0 12px 55px #000b,inset 0 0 5px #fff5;transition:transform .55s;transform:translate(-50%,100vh) rotate(12deg);pointer-events:none'
 frame.innerHTML='<span style="position:absolute;left:2%;top:50%;writing-mode:vertical-rl;font:bold 1.15vw Arial;color:#aaa">SAMSUNG</span><span style="position:absolute;right:2%;top:42%;height:16%;width:2.5%;border:2px solid #999;border-radius:1vw"></span><video playsinline style="height:100%;width:100%;background:black"></video>'
 document.body.insertBefore(frame,$('hud'))
 const video=frame.querySelector('video')
 video.preload='none';video.src=winterMedia.film
 let status='',returnAt=0
 function lower(){
  video.pause();video.style.visibility='hidden';status='lower'
  returnAt=elapsed+.88
 }
 video.onended=lower
 video.onerror=()=>{note('Не удалось открыть «Блатного Пепа»');lower()}
 return {device,get status(){return status},
  pick(){device.visible=false;status='ready';frame.style.transform='translate(-50%,-50%)'},
  play(){
   status='film';video.currentTime=0;video.style.visibility='visible'
   video.play().catch(()=>{if(status==='film'){note('Не удалось воспроизвести видео');lower()}})
  },
  stop(){if(status==='film')lower()},
  pause(){video.pause()},
  resume(){if(status==='film')video.play().catch(lower)},
  tick(){
   if(status==='lower'){
    if(elapsed>returnAt-.55)frame.style.transform='translate(-50%,100vh) rotate(12deg)'
    if(elapsed>=returnAt){device.visible=true;status=''}
   }
  },
  dispose(){frame.remove();video.onerror=null;video.removeAttribute('src');video.load()}
 }
}
