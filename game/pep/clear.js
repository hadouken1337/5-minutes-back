// Classic-script adaptation of Retro04 HD createPolicy. Unknown levels are opt-out.
const retro04Clear=(()=>{
 const included=new Set(['start','shtab','homeHQ','truby','homePipes','midy','homeMidy','nab','homeNab','pep','landing'])
 const excluded=new Set(['zarya','flat47'])
 const preset=Object.freeze({name:'Clear',scale:1,saturation:.97,contrast:1.025,vignette:.14,grain:0})
 return id=>included.has(id)&&!excluded.has(id)?preset:null
})()
// Retro04 HD. All GPU resources belong to one level. Never modify Three defaults.
function clearScene(T,renderer,scene,id){
 const keys={
  shtab:[-.53,2.7,-.25,0,.4,-1.7,0xffcb89,3.8],
  homeHQ:[.35,2.32,-.54,0,.54,-1.8,0xffc995,4],
  midy:[2.24,2.46,.65,2.32,0,2.74,0xffcc88,7.8],
  truby:[1,5.04,20,1,.3,19,0xffbd76,21],
  nab:null,pep:null,landing:null
 }
 for(const name of ['homePipes','homeMidy','homeNab'])keys[name]=keys.homeHQ
 if(!retro04Clear(id)||!Object.hasOwn(keys,id)||!renderer.shadowMap||!renderer.getDrawingBufferSize)return
 const sizes=new Map(),finishes=new WeakMap(),seen=new WeakSet()
 const resolution={value:new T.Vector2()}
 const key=keys[id]
 let light
 if(key){
  light=new T.SpotLight(key[6],key[7],id==='truby'?14:7,1.08,.72,1.9)
  light.position.fromArray(key);light.target.position.fromArray(key,3)
  light.castShadow=true;light.shadow.mapSize.set(1024,1024)
  light.shadow.bias=-.00032;light.shadow.normalBias=.008
  scene.add(light,light.target)
  const source=id==="midy"&&scene.children.find(o=>o.isPointLight&&o.position.x===2.2)
  if(source)light.userData.source=source
  if(id==='truby')light.userData.lamps=scene.children.filter(o=>o.isPointLight&&o.position.y===5.01)
 }
 // Chamfer at physical scale. Reproject UV onto each original face, including bevels.
 function chamfer(o){
  const g=o.geometry
  if(g.type!=='BoxGeometry'||o.isInstancedMesh||g.attributes.color||g.parameters.widthSegments!==1)return
  const dim=['width','height','depth'].map(k=>g.parameters[k])
  const scale=o.scale.toArray().map(Math.abs),size=dim.map((v,i)=>v*scale[i])
  if(Math.min(...size)<.015||Math.max(...size)>2.6||Math.max(...size)<.09)return
  const k=[...size,...dim].map(v=>v.toFixed(4)).join()
  if(!sizes.has(k)){
   const r=Math.min(.008,Math.min(...size)*.18),b=new T.BoxGeometry(...dim,3,3,3)
   const {position:p,normal:n,uv}=b.attributes
   for(let i=0;i<p.count;i++){
    const a=new T.Vector3().fromBufferAttribute(p,i).toArray()
    const d=a.map((v,j)=>Math.abs(v)>.45*dim[j]?Math.sign(v):0)
    const len=Math.hypot(...d)
    const rounded=a.map((v,j)=>Math.sign(v)*(size[j]*.5-r+r*Math.abs(d[j])/len)/scale[j])
    p.setXYZ(i,...rounded)
    const axis=n.getX(i)?0:n.getY(i)?1:2
    const f=(j,u)=>.5+Math.sign(u-.5)*Math.abs(rounded[j])/dim[j]
    uv.setXY(i,f(axis===0?2:0,uv.getX(i)),f(axis===1?2:1,uv.getY(i)))
    n.setXYZ(i,...d.map((v,j)=>v*scale[j]/len))
   }
   sizes.set(k,b)
  }
  o.geometry=sizes.get(k)
 }
 // Mipmapped, tileable aggregate + fibre relief. One small texture for the level.
 let seed=547
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const pixels=new Uint8Array(256*256*4)
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  const i=4*(256*y+x),wave=Math.sin(.09817477*y+Math.sin(.04908738*x))
  pixels[i]=random()*255;pixels[i+1]=128+68*wave+55*(random()-.5)
  pixels[i+2]=128+60*Math.sin(.245437*x)*Math.cos(.19635*y)+60*(random()-.5);pixels[i+3]=255
 }
 const grit=new T.DataTexture(pixels,256,256)
 grit.wrapS=grit.wrapT=T.RepeatWrapping;grit.generateMipmaps=true
 grit.minFilter=T.LinearMipmapLinearFilter;grit.magFilter=T.LinearFilter;grit.needsUpdate=true
 function finish(m){
  if(finishes.has(m))return finishes.get(m)
  const n=m.clone()
  finishes.set(m,n)
  if(m.map?.image?.complete&&!m.map.isVideoTexture&&!m.map.isRenderTargetTexture){
   n.map=m.map.clone();n.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
   n.map.needsUpdate=true
  }
  n.onBeforeCompile=s=>{
   s.uniforms.hdGrain={value:grit};s.uniforms.hdSize=resolution
   s.vertexShader='varying vec3 hdPoint;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    mat3 hdScale=mat3(modelMatrix);
    #ifdef USE_INSTANCING
     hdScale*=mat3(instanceMatrix);
    #endif
    hdPoint=position*vec3(length(hdScale[0]),length(hdScale[1]),length(hdScale[2]));`)
   s.fragmentShader='varying vec3 hdPoint;uniform sampler2D hdGrain;uniform vec2 hdSize;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 hduv=hdPoint.xy+vec2(.73,.41)*hdPoint.z;
    vec3 speck=texture2D(hdGrain,hduv*1.72).rgb-.5;
    float patina=texture2D(hdGrain,hduv*.16).b-.5;
    #ifdef USE_MAP
     diffuseColor.rgb*=1.+speck.r*.14+patina*.15;
    #else
     diffuseColor.rgb*=1.+dot(speck,vec3(.27,.105,.07))+patina*.26;
    #endif`)
   if(id!=='pep')s.fragmentShader=s.fragmentShader.replace('#include <colorspace_fragment>',`#include <colorspace_fragment>
    vec3 hdRGB=gl_FragColor.rgb;
    float hdL=dot(hdRGB,vec3(.2126,.7152,.0722));
    float hdR=length(gl_FragCoord.xy-hdSize*.5)/max(length(hdSize)*.5,1.);
    gl_FragColor.rgb=((mix(vec3(hdL),hdRGB,.97)-.5)*1.025+.5)*(1.-.14*smoothstep(.34,1.,hdR));`)
  }
  return n
 }
 let count=-1
 function update(){
  renderer.getDrawingBufferSize(resolution.value)
  if(count===scene.children.length)return
  count=scene.children.length
  scene.traverse(o=>{
   if(!o.isMesh||seen.has(o))return
   seen.add(o)
   const m=o.material
   if(!m||m.userData?.liveMap||m.transparent||!(m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)||m.map?.isRenderTargetTexture)return
   chamfer(o)
   if(light){
    o.receiveShadow=true
    const p=o.geometry.parameters
    o.castShadow=!o.isInstancedMesh&&(!p?.width||Math.max(p.width,p.height,p.depth||0)<3)
   }
   if(!m.map?.isVideoTexture&&!m.emissive?.getHex()&&m.onBeforeCompile===T.Material.prototype.onBeforeCompile)o.material=finish(m)
  })
 }
 update()
 let next=0
 return function draw(camera){
  update()
  const shadow=renderer.shadowMap,enabled=shadow.enabled,auto=shadow.autoUpdate,dirty=shadow.needsUpdate
  try{
   if(light){
    if(light.userData.source)light.intensity=key[7]*light.userData.source.intensity/6
    const lamps=light.userData.lamps
    if(lamps?.length){
     const z=camera.position.z
     const lamp=lamps.reduce((a,b)=>Math.abs(a.position.z-z)<Math.abs(b.position.z-z)?a:b)
     if(light.position.z!==lamp.position.z)next=0
     light.position.z=lamp.position.z;light.target.position.z=lamp.position.z-1
     light.intensity=key[7]*lamp.intensity/28
    }
    const t=performance.now()
    shadow.enabled=true;shadow.autoUpdate=false;shadow.needsUpdate=t>=next
    if(shadow.needsUpdate)next=t+80
   }
   renderer.render(scene,camera)
  }finally{shadow.enabled=enabled;shadow.autoUpdate=auto;shadow.needsUpdate=dirty}
 }
}
