const {chromium}=require('playwright'),fs=require('fs'),dir=process.argv[3]||'views'
fs.mkdirSync(dir,{recursive:true})
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1280,height:720}})
p.on('pageerror',e=>{console.error(e);process.exitCode=1})
p.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(0,400))})
await p.goto(require('url').pathToFileURL(process.argv[2]).href)
await p.waitForTimeout(900)
let list=await p.evaluate(()=>{
window.requestAnimationFrame=()=>{};window.lock=()=>{};window.play=()=>({pause(){}});start();modal=true;screen6.innerHTML=''
move(64,5);for(let n=0;n<24;n++)tick(.05)
window.capture=(pos,target,fov)=>{cam.position.set(...pos);cam.lookAt(...target);cam.fov=fov;cam.updateProjectionMatrix();lighting();shoes.visible=false;render6();return canvas.toDataURL('image/jpeg',.95).split(',')[1]}
return guys.map(g=>[g.position.x,g.position.z,g.rotation.y,g.userData.h.getWorldPosition(V()).y])
})
console.log(list)
async function shot(name,...args){fs.writeFileSync(dir+'/'+name+'.jpg',Buffer.from(await p.evaluate(v=>window.capture(...v),args),'base64'))}
await shot('yard',[64,1.56,3.55],[64,1,6],78)
await shot('fence',[64,1.53,8.48],[64,1,6],79)
await shot('side',[60.8,1.58,5.75],[64,1.02,6],52)
await p.evaluate(()=>{seat='hut';move(64,5,1.22);face(64,7);tick(.04)})
await shot('seat',[64,1.22,5],[64,1,7],64)
for(const [i,[x,z,a,h]] of list.entries()){
 await p.evaluate(i=>{speaker=i;for(let j=0;j<6;j++)tick(.05)},i)
 for(const [name,angle,high,r,f] of [['front',0,1.02,1.18,49],['profile',1.57,1.02,.58,79],['back',3.14,1.05,1,54],['angle',.785,.92,1,59],['face',0,h+.04,.56,40],['cotton',0,h-.3,.65,53],['gesture',-.46,h-.24,1,55]]){
 await shot(i+name,[x+r*Math.sin(a+angle),high+.12,z+r*Math.cos(a+angle)],[x,high,z],f)
 }
}
await p.evaluate(()=>{season(false);tick(.04);season(true);change('timer');tick(.05)})
await shot('raise',[61,1.52,6],[64,1,6],52)
}finally{await b.close()}
})()