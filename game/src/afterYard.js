// The return uses the restored shore room. Only the new props and dialogue are added here.
let afterCourt=false,courtReady=false,courtHead,courtStart=0,courtTurn=0
const courtLines=[
 ['court0','Миша — Ебать, Саня… Я теперь понял, как тебе тогда страшно было.',-2],
 ['court1','Саня — А вы, суки, ещё и на телефон снимали.',1],
 ['court2','Пеп — Да мы тебя поймать не могли!',-1],
 ['court3','Дэк — А нехуй было столько хуярить.',0],
 ['court4','Зёма — Сказал, блять, трезвенник.',2]
]
function courtModel(encoded,parent){
 const data=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)),length=new DataView(data.buffer).getUint32(12,true)
 const doc=JSON.parse(new TextDecoder().decode(data.subarray(20,20+length)))
 function bytes(i){const v=doc.bufferViews[i],o=28+length+v.byteOffset;return data.subarray(o,o+v.byteLength)}
 const url=URL.createObjectURL(new Blob([bytes(doc.images[0].bufferView)],{type:'image/png'}))
 const map=new T.TextureLoader().load(url,()=>URL.revokeObjectURL(url))
 map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const face=group(parent,0,1.148,.036)
 for(const node of doc.nodes.slice(1)){
  const g=new T.BufferGeometry(),head=['Head','Hair','Frames'].includes(node.name)
  const attr=doc.meshes[node.mesh].primitives[0].attributes
  for(const [key,name] of [['POSITION','position'],['NORMAL','normal'],['TEXCOORD_0','uv']]){
   const b=bytes(doc.accessors[attr[key]].bufferView)
   g.setAttribute(name,new T.BufferAttribute(new Float32Array(b.buffer,b.byteOffset,b.byteLength/4),key==='TEXCOORD_0'?2:3))
  }
  if(head)g.translate(0,-1.148,-.036)
  const mat=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:node.name==='Bulbs'?.29:.89})
  const obj=mesh(head?face:parent,g,mat,0,0,0);obj.name=node.name
 }
 return face
}
function startCourtReturn(){
 afterCourt=true
 startShore(true)
 nagLine=-1;nagEgg=true;rounds=5;reply=-1;actor=-1
 const man=group(home,2.32,0,-.94)
 man.scale.set(1.09,1,1);man.rotation.y=-1.54
 courtHead=courtModel(courtMedia[0],man)
 courtModel(courtMedia[1],home)
 eye.splice(0,3,-.15,1.51,.67);yaw=1.09;pitch=-.11
 Promise.all(courtLines.map(async ([key],i)=>{
  clips[key]=await ctx.decodeAudioData(Uint8Array.from(atob(courtMedia[i+2]),c=>c.charCodeAt(0)).buffer)
 })).then(()=>{courtReady=true;nextReply=ctx.currentTime+.85})
}
function courtTick(){
 if(courtReady&&reply<0&&ctx.currentTime>=nextReply)nextLine()
 homeTick()
 const h=nagSeat.userData.head
 h.rotation.y=-.45+.06*Math.sin(elapsed*.67)
 h.rotation.x=.06+.025*Math.sin(elapsed*1.6)
 const u=ctx.currentTime-courtStart
 const nod=u>.38&&u<1.33?Math.sin((u-.38)*Math.PI/.95)**2:0
 courtHead.rotation.x=.04+.205*nod+.012*Math.sin(elapsed*1.9)
 courtHead.rotation.y+=(courtTurn-courtHead.rotation.y)*.055
 $('help').textContent=''
 if(reply<0)$('prompt').textContent=''
}

function enterKostya(){ location.assign(new URL(location.pathname.endsWith('/index.html')?'dist/konstantin/index.html':'konstantin/index.html',location.href)) }
