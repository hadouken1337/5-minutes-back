function dayAudio47(){
 let started=0,duration=0
 function speaker(x,z,radio){
  const gain=bus(mix.main,0),pan=ctx.createStereoPanner()
  const high=ctx.createBiquadFilter(),low=ctx.createBiquadFilter()
  high.type='highpass';high.frequency.value=radio?390:75
  low.type='lowpass';low.Q.value=radio?1.2:.6
  high.connect(low);low.connect(pan);pan.connect(gain);gain.connect(bus(mix.room,.12))
  function loop(buffer,input){
   const source=ctx.createBufferSource()
   source.buffer=buffer;source.loop=true;source.connect(input);source.start()
  }
  if(radio)loop(mix.noise,bus(high,.019))
  const encoded=radio?'@@akcent47.mp3@@':'@@breath47.m4a@@'
  const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0))
  ctx.decodeAudioData(bytes.buffer).then(buf=>{
   if(!radio){started=ctx.currentTime;duration=buf.duration}
   loop(buf,high)
  }).catch(()=>note('Ошибка декодирования аудио · '+(radio?'Akcent':'Your Last Breath')))
  return active=>{
   const dx=x-eye[0],dz=z-eye[2],d=Math.hypot(dx,dz)
   const wall=radio?eye[2]<6.7:eye[2]>6.7
   const target=(param,v)=>param.setTargetAtTime(v,ctx.currentTime,.065)
   target(pan.pan,.83*(dx*cos(yaw)+dz*sin(yaw))/Math.max(.4,d))
   target(low.frequency,wall?730:radio?3380:8700)
   target(gain.gain,active?(radio?.32:.22)*(wall?.12:1)/(1+.32*d*d):0)
  }
 }
 const radio=speaker(5.74,7.095,true),computer=speaker(4.2,2.1,false)
 function update(active){
  radio(active);computer(active)
  update.progress=duration?(ctx.currentTime-started)%duration/duration:0
 }
 return update
}

function receiver47(scene){
 const body=group(scene,5.74,.8,7.095)
 body.name='radio47';body.rotation.y=-.36
 const box=(...args)=>cube(body,...args),dark=0x211c1a,metal=0xa69c82
 box(0,.146,0,.47,.283,.158,0x793f26)
 box(0,.146,.08,.451,.259,.014,dark)
 for(let i=0;i<17;i++)box(-.092,.039+i*.013,.092,.224,.005,.009,metal)
 const dial=new T.MeshBasicMaterial({color:0x37291b})
 box(.123,.213,.093,.162,.065,.01,dial)
 for(let i=0;i<15;i++)box(.054+.01*i,.228,.101,.002,i%3?.012:.024,.003,dark)
 box(.153,.212,.104,.004,.06,.004,0x9f1511)
 for(let x of [.083,.167]){
  rod(body,[x,.096,.088],[x,.096,.118],.032,metal)
  box(x,.112,.12,.004,.021,.005,dark)
 }
 for(let x of [-.157,.157])box(x,.32,0,.016,.083,.02,metal)
 box(0,.36,0,.334,.021,.024,dark)
 rod(body,[-.193,.28,-.04],[-.39,.735,-.04],.004,metal)
 return dial
}

// Canvas drawImage on an animated GIF only exposes its first frame.
// Cache the decoded frames and honour the source delays on the game clock.
function comedy47(){
 const bytes=Uint8Array.from(atob('@@comedy47.gif@@'),c=>c.charCodeAt(0))
 const frames=[]
 let duration=0
 async function decode(){
  const decoder=new ImageDecoder({data:bytes,type:'image/gif'})
  try{
   await decoder.tracks.ready
   for(let i=0;i<decoder.tracks.selectedTrack.frameCount;i++){
    const {image}=await decoder.decode({frameIndex:i})
    duration+=(image.duration||80000)/1e6
    const frame=canvas2(image.displayWidth,image.displayHeight)
    frame.drawImage(image,0,0);image.close()
    frames.push({until:duration,canvas:frame.canvas})
   }
  }finally{decoder.close()}
 }
 if(typeof ImageDecoder!=='undefined')decode().catch(()=>note('Ошибка декодирования GIF'))
 return time=>frames.find(f=>time%duration<f.until)?.canvas
}

function daytimeScreens47(tv){
 const pc=canvas2(512,308),texture=new T.CanvasTexture(pc.canvas)
 texture.colorSpace=T.SRGBColorSpace
 function brush(c){
  return {
   rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)},
   text(s,x,y,size,color){c.fillStyle=color;c.font='bold '+size+'px Arial';c.fillText(s,x,y)},
   line(x,y,u,v,r,color){c.beginPath();c.strokeStyle=color;c.lineWidth=r;c.lineCap='round';c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
  }
 }
 const stage=brush(tv),web=brush(pc)
 const comedy=comedy47()
 function show(t){
  stage.rect(0,0,384,280,'#060608')
  const frame=comedy(t)
  if(frame)tv.drawImage(frame,0,32,384,216)
  stage.text('ТНТ',326,62,22,'#ffcc67')
  for(let i=32;i<248;i+=3)stage.rect(0,i,384,1,'#0002')
 }
 function player(t,progress){
  const {rect,text,line}=web
  rect(0,0,512,308,'#f5f5f5')
  rect(10,9,38,25,'#f00');text('▶',21,29,18,'white');text('YouTube',53,31,26,'#101010')
  rect(197,10,248,23,'#dedede');rect(199,12,244,19,'white')
  text('deathcore',205,27,15,'#343434')
  rect(12,46,353,199,'#110e18')
  for(let i=0;i<46;i++){
   const h=(8+Math.abs(46*sin(2*i+6*t))*Math.abs(cos(6*Math.PI*t)))*(.6+.4*sin(i))
   rect(30+7*i,146-h,4,h*2,i%3?'#872233':'#b63939')
  }
  text('YOUR LAST BREATH',37,153,29,'#f8f2e7')
  rect(21,224,334,4,'#aaa');rect(21,224,334*progress,4,'#f00')
  rect(23,232,3,8,'white');rect(29,232,3,8,'white')
  text('Disfigured Elegance — Your Last Breath',13,270,16,'#0e0e0e')
  for(let j=0;j<4;j++){
   rect(378,47+j*63,119,51,['#372c42','#181920','#8c423e','#24404c'][j])
   text(['LIVE','METAL','BREAKDOWN','MIX'][j],386,79+j*63,15,'#fff')
  }
  line(15,288,259,288,5,'#c2c2c2');rect(287,280,76,19,'#ec1515')
  texture.needsUpdate=true
 }
 return {texture,draw(t,progress){show(t);player(t,progress)}}
}
