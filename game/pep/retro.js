// Retro04 • scoped to the apartment. DOM captions and controls stay at native resolution.
let shadowAt9=-1,lastMode9,retro9=true,output9,post9,quad9,postCam9
const replacements9=[],localMaps9=new Map(),keyLights9=[]
const gfx9=!!renderer.shadowMap
function mPortrait9(o){return o.material.userData?.portrait}
function finish9(){
 if(!gfx9)return
 const recipes=new Map([[oak,['veneer',0xa67756]],[dark,['veneer',0x663c28]],[birch,['veneer',0xe4c099]],[paper,['linen',0xffffff]],[blue,['plaster',0xffffff]],[ceiling,['lime',0xffffff]],[floorM,['ash',0xffffff]],[porcelain,['glaze',0xffffff]],[plain(white),['enamel',0xffffff]],[plain(iron),['wear',0xb7bbb8]],[plain(0x366457),['lime',0x34716c]]])
 const wet=tex('wear').map
 scene.traverse(o=>{
 if(!o.isMesh||!o.material.isMeshStandardMaterial)return
 const m=o.material
 const outside9=o.parent===outside
 let recipe=recipes.get(m)
 if(outside9&&(m===paper||m===ceiling))recipe=['lime',0xd6cfc3]
 if(!recipe)return
 let [k,c]=recipe
 const w=o.scale.x,d=o.scale.z,h=o.scale.y
 let u=Math.max(w,d),v=h<.14?Math.min(w,d):h
 if(k==='ash'){u=w/2.95;v=d/2.95}
 else if(k==='veneer'){u=Math.max(.31,u/1.26);v=Math.max(.35,v/1.91)}
 else{u=Math.max(.25,u/2);v=Math.max(.25,v/2)}
 const key=[k,c,u.toFixed(2),v.toFixed(2)].join('/')
 if(!localMaps9.has(key)){
 let n=tex(k,c,u,v)
 n.roughnessMap=wet;n.bumpMap=n.map;n.bumpScale=k==='lime'?.009:.003
 n.roughness=k==='ash'?.41:k==='glaze'?.32:k==='veneer'?.71:k==='enamel'?.45:1.55
 localMaps9.set(key,n)
 }
 replacements9.push([o,m,localMaps9.get(key)])
 })
 for(let p of [fixtures,stuff,outside,arena,room])p.traverse(o=>{
 if(!o.isMesh||o.material.transparent||o.material.isMeshBasicMaterial)return
 o.receiveShadow=!mPortrait9(o)
 o.castShadow=o.geometry===unit&&o.scale.length()<3.35&&o.scale.length()>.23
 })
 for(let g of actors)g.traverse(o=>{if(o.isMesh)o.castShadow=true})
 for(const [parent,l,x,y,z,X,Y,Z,color,intensity,angle] of [
 [room,tableLamp,1.46,2.104,3.67,1.58,0,3.61,0xffb257,8,1.15],
 [outside,porch,5.69,2.27,-.32,5.66,1,.04,0xffa346,5.7,1.13],
 [room,hallLight,5.85,2.41,1.42,5.9,.05,2.55,0x89e0ad,4,1.04]]){
 const s=new T.SpotLight(color,intensity,6,angle,.65,1.8)
 s.position.set(x,y,z);s.target.position.set(X,Y,Z);parent.add(s,s.target)
 s.castShadow=true;s.shadow.radius=2.2;s.shadow.mapSize.set(512,512);s.shadow.bias=-.00045;s.shadow.normalBias=.012
 keyLights9.push([s,l])
 }
 renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
 output9=new T.WebGLRenderTarget(1,1,{minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 post9=new T.Scene();postCam9=new T.OrthographicCamera(-1,1,1,-1,0,1)
 quad9=mesh(post9,new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:{tScene:{value:output9.texture},resolution:{value:new T.Vector2()},seconds:{value:0},hole:{value:false},enabled:{value:true}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 vUv;uniform sampler2D tScene;uniform vec2 resolution;uniform float seconds;uniform bool hole,enabled;
 // GLSL ES 3.00 fragment helper. Pass an sRGB display-referred texture.
// Insert after tone mapping, before HUD. Use a separate output target.
// params = vec4(grain, vignette, saturation, contrast). Size is in pixels.
vec3 retro04(sampler2D scene, vec2 uv, vec2 size, float targetWidth,
             vec4 params, float scan, float seconds) {
    vec2 grid = max(vec2(1.),round(size * min(1.,targetWidth/size.x)));
    vec2 texCoord = (floor(uv*grid)+.5)/grid;
    vec3 rgb = linearToOutputTexel(texture2D(scene,texCoord)).rgb;
    float luma = dot(rgb,vec3(.213,.715,.072));
    rgb = (mix(vec3(luma),rgb,params.z)-.5)*params.w+.5;
    float radius = length((uv-.5)*size);
    rgb *= 1.-params.y*smoothstep(.2*size.y,.5*length(size),radius);
    vec2 seed = floor(uv*size)+floor(seconds*12.);
    float g = fract(52.982*fract(dot(seed,vec2(.06711056,.00583715))))-.5;
    rgb += params.x*g*2.*min(rgb,1.-rgb);
    rgb *= 1.-scan*step(2.,mod(floor(uv.y*size.y),3.));
    return clamp(rgb,0.,1.);
}

 void main(){
 vec2 uv=vUv;
 if(hole){vec2 p=(uv-.5)*resolution/resolution.y;uv=.5+(uv-.5)*(.67+3.8*dot(p,p));}
 vec3 rgb=enabled?retro04(tScene,uv,resolution,800.,vec4(.038,.31,.91,1.04),.045,seconds):linearToOutputTexel(texture2D(tScene,uv)).rgb;
 if(hole)rgb*=vec3(.36,.44,.61);
 gl_FragColor=vec4(rgb,1.);}`
 }))
 window.addEventListener('pagehide',e=>{
 if(e.persisted)return
 output9.dispose();quad9.material.dispose();quad9.geometry.dispose()
 for(let m of localMaps9.values()){m.map.dispose();m.dispose()}
 wet.dispose();for(let [s] of keyLights9)s.shadow.dispose()
 renderer.dispose()
 })
}
function draw9(){
 if(!gfx9){renderer.render(scene,cam);return}
 const hole=peekHole(),saved=lights.map(l=>[l,l.color.clone(),l.intensity])
 const ambient=[sky.color.clone(),sky.intensity]
 for(let [s,l] of keyLights9)s.visible=retro9&&!!l.intensity&&mode!=='roulette'
 renderer.shadowMap.enabled=retro9
 if(retro9&&(lastMode9!==mode||time>=shadowAt9)){renderer.shadowMap.needsUpdate=true;shadowAt9=time+.14;lastMode9=mode}
 if(retro9){
 for(let [o,m,n] of replacements9)o.material=n
 sky.color.setHex(0x99b8ff);sky.intensity*=.37
 for(let [o,c,k] of [[tableLamp,0xffac61,.54],[cookLight,0xffe0b1,.56],[porch,0xffbf78,.68],[hallLight,0xa9edcc,.51],[washLight,0xc0e1fc,.76],[pcLight,0x75acff,1.7]]){
 o.color.setHex(c);o.intensity*=k
 }
 }
 if(mode==='walk'&&!empty&&!hole)mirrors()
 const visible9=demon.visible;demon.visible=false
 if(!retro9&&!hole)renderer.render(scene,cam)
 else{
 const u=quad9.material.uniforms
 renderer.getDrawingBufferSize(u.resolution.value)
 const w=Math.min(retro9?800:1600,u.resolution.value.x)
 output9.setSize(w,Math.round(w/cam.aspect))
 u.seconds.value=time;u.hole.value=hole;u.enabled.value=retro9
 renderer.setRenderTarget(output9);renderer.render(scene,cam);renderer.setRenderTarget(null)
 renderer.render(post9,postCam9)
 }
 demon.visible=visible9
 if(retro9){
 for(let [o,m] of replacements9)o.material=m
 for(let [l,c,n] of saved){l.color.copy(c);l.intensity=n}
 sky.color.copy(ambient[0]);sky.intensity=ambient[1]
 }
}
