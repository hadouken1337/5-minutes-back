const {chromium}=require('playwright')
const path=require('path')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,200))})
 await p.goto(require('url').pathToFileURL(path.resolve(__dirname,'../index.html')).href+'#kostya',{timeout:90000})
 await p.locator('#startKostya').click({timeout:60000})
 await p.waitForTimeout(1000)
 await p.evaluate(()=>{
  function check(ok,msg){if(!ok)throw Error(msg+' '+$('help').textContent+' '+$('prompt').textContent)}
  const a=buildApartment(true)
  const tick=(n=1)=>{for(let i=0;i<n;i++){elapsed+=.05;$('help').textContent='';a.tick(.05,1,true)}}
  const move=(x,z)=>{position47(x,z);tick()}
  function walk(x,z){
   const [u,,v]=eye
   for(let j=1;j<=32;j++){
    const X=u+(x-u)*j/32,Z=v+(z-v)*j/32
    check(a.free(X,Z),'blocked '+X+' '+Z)
    position47(X,Z);tick()
   }
  }
  function use(text){check($('prompt').textContent.includes(text),text);a.use(true);tick()}
  move(3.43,3.3)
  walk(2,4.7);walk(1.62,5.26)
  yaw=Math.PI;tick();use('закрыть');tick(15);check(!a.free(1.62,6.65),'door')
  use('открыть');tick(15)
  walk(1.62,7.86);walk(3.75,7.86);walk(4.9,8.52);walk(4.9,9.12)
  use('включить');tick(34);use('налить');tick(43);use('взять чай')
  move(3.43,3.3);a.use(true);check(!a.locked(),'early PC')
  move(3.72,8.56);use('фотографию')
  check(!a.scene.getObjectByName('keepsake47-1').visible,'fridge')
  walk(3.72,7.86);walk(1.62,7.86);walk(1.62,5.26);walk(2.4,4.18);walk(3.43,3.3)
  use('сесть за компьютер');tick(25)
  check(!$('novel47').hidden,'novel')
  for(let i=0;i<80&&!$('novel47').hidden;i++){a.click();tick(2)}
  tick(28)
  check(!a.scene.getObjectByName('corner-photo').visible,'early portrait')
  move(3.28,7.88)
  check(a.scene.getObjectByName('corner-photo').visible&&$('msg').textContent.includes('углу слева'),'portrait')
  move(5.41,7.88);tick(22);check(a.outside(),'white transition')
  a.stopTone()
  ward47()
  const w=exploration
  w.nextStage();check(!w.scene.getObjectByName("keepsake47-2").visible,"photo in cinematic")
  for(let i=0;i<3200&&w.stage==="sentence";i++){elapsed+=.05;w.tick(.05)}
  w.tick(.05)
  check(w.stage==='release'&&!w.free(-1.76,-1.5),'early release')
  check(w.scene.getObjectByName('keepsake47-2').visible,'missing photo after hearing')
  position47(0,-2.16);w.tick(.05)
  check($('prompt').textContent.includes('фотографию'),'court')
  w.key('KeyE')
  for(let i=0;i<22;i++)w.tick(.05)
  check(w.free(-1.76,-1.5),'gate')
  position47(-3.33,-11.05);w.tick(.05)
  position47(-3.15,-12.56);w.tick(.05);w.key('KeyE');w.tick(.05)
  check($('prompt').textContent.includes('напильник'),'file')
  w.key('KeyE');check(w.stage==='bars','bars')
 })
 if(errors.length)throw Error(errors.join('\n'))
 console.log('OK: door, kitchen, tea, photo gates, computer, novel, portrait cue, court, cistern, file')
 }finally{await b.close()}
})()
