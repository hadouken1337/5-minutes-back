// Keeps the two physical prints separate from the phone's removable gallery.
function memoryPrint(id,parent,x,y,z,angle,w,h,caption){
 const root=group(parent,x,y,z)
 root.rotation.y=angle
 const key='memory'+id
 plane(root,0,-.009,0,w+.03,h+.048,new T.MeshBasicMaterial({color:0xfff3d9}))
 plane(root,0,0,.003,w,h,new T.MeshBasicMaterial({map:tex(key).map}))
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#ffde99');g.addColorStop(1,'#ffda9100')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 const glow=plane(root,0,0,.005,.92,.92,new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,blending:T.AdditiveBlending}))

 function show(){
  open6('<img style="max-height:58vh;object-fit:contain" src="'+assets[key]+'"><p>'+caption+'</p>',[['Закрыть',close6]])
 }
 return {root,show,caption,found:false,check(px,pz){
  if(this.found)return
  glow.material.opacity=.26+.055*sin(time*2)
  spot(px,pz,2.1,'забрать фотографию',()=>{this.found=true;root.visible=false;show()},.76)
 }}
}
const firstPrint=memoryPrint(1,gaz,-1.685,1.08,-1.25,-pi/2,.32,.24,'Мы его тогда всей толпой поймали.')
const lastPrint=memoryPrint(2,clinic,-2.217,1.47,-4.12,pi/2,.31,.413,'А он всё спрашивал, где мы.')
const voiceKey=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]/g,'')
const recordings=new Map(Object.keys(assets).filter(s=>s.includes(' — ')).map(s=>[voiceKey(s),s]))
let spoken
function speakLine(s){
 spoken?.pause()
 const k=recordings.get(voiceKey(s))
 spoken=k?play(k,.88):null
 if(spoken)spoken.onloadedmetadata=function(){
  if(this===spoken&&$('sub').textContent===s)until=Math.max(until,speechStart+this.duration)
 }
}
