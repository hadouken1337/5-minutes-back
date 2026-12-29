// Run from the repository root with Playwright and local Chrome.
const {chromium}=require('playwright')
const {resolve,join}=require('node:path')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs'),assert=require('node:assert/strict')
const out=resolve(process.argv[2]||'scene08-review')
fs.mkdirSync(out,{recursive:true})
const shots=[
 ['room',0,1.3,2.44,0,-.01,1856],['bench',.82,1.24,-1.02,0,-.176],
 ['sofa',.39,1.25,-.24,1.57,-.21],['chairs',-.15,1.14,1.74,-1.57,-.245],
 ['cabinet',-.63,1.4,-.14,-.626,-.166],['profile',.98,1.47,-2.939,2.08,.015],
 ['hair',1.88,1.56,-2.945,-2.25,-.16],['ribbon',1.18,1.12,.42,1.57,-.286],
 ['arch',.76,1.46,1.18,2.69,-.04]]
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await browser.newPage({viewport:{width:1066,height:590}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,300))})
  p.on('requestfailed',r=>errors.push(r.url().slice(0,140)))
  await p.goto(pathToFileURL(resolve(__dirname,'../../game/index.html')).href+'#after47',{timeout:100000})
  await p.mouse.click(533,295)
  await p.waitForFunction(()=>courtReady&&redHead47)
  await p.evaluate(()=>{
   document.onpointerlockchange=null;audio();play();$('hud').style.display='none'
   window.jaw08=0
   const drive=redSpeech47
   redSpeech47=v=>{jaw08=Math.max(jaw08,v);drive(v)}
  })
  for(const [name,x,y,z,a,b,width=1066] of shots){
   await p.setViewportSize({width,height:590})
   await p.evaluate(([x,y,z,a,b])=>{
    eye.splice(0,3,x,y,z);yaw=a;pitch=b
    return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))
   },[x,y,z,a,b])
   await p.waitForTimeout(500)
   await p.screenshot({path:join(out,name+'.jpg'),quality:95})
  }
  await p.waitForFunction(()=>reply===5)
  assert(await p.evaluate(()=>jaw08>0&&pair.length===2&&!!(nagSeat&&midSeat&&seatedZema&&courtHead&&redHead47)))
  for(const [x,z,a,ok] of [[1.69,2.4,Math.PI,true],[-1.71,-1.3,-Math.PI/2,false],[1.58,.2,Math.PI/2,false],[-1.54,1.25,-Math.PI/2,false],[.12,-1.64,0,false]]){
   const distance=await p.evaluate(async([x,z,a])=>{
    eye.splice(0,3,x,1.58,z);yaw=a;keys.add('KeyW')
    for(let i=0;i<16;i++)await new Promise(r=>requestAnimationFrame(r))
    keys.clear();return Math.hypot(eye[0]-x,eye[2]-z)
   },[x,z,a])
   assert(ok?distance>.25:distance<.13,JSON.stringify({x,z,distance}))
  }
  await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>mode),'album')
  await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>mode),'play')
  assert.deepEqual(errors,[])
  console.log('Scene 08 OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
