// Metres, north at -Z. Origin is the north-west corner of the house.
function enterDacha(){
 hq=true;ending=washing=-1;watchStart=null;elapsed=until=focus=0
 const scene=new T.Scene(),ch=chapter47('Дача',scene),H=2.9
 position47(-4,12.4,-.14,-.045)
 scene.background=new T.Color(0xffebce)
 scene.fog=new T.FogExp2(0xfde5c5,.013)
 scene.add(new T.HemisphereLight(0xfff6ef,0xe2c6af,1.04))
 const sun=new T.DirectionalLight(0xffe1ad,2.1)
 sun.position.set(-19,15,-9);scene.add(sun)
 if(renderer.shadowMap)renderer.shadowMap.enabled=true
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:.1,far:65})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=.025;sun.shadow.bias=-.0002
 sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true
 const skyDome=mesh(scene,new T.SphereGeometry(74,32,20),new T.ShaderMaterial({
  side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;void main(){
   vec3 d=normalize(v);float a=max(dot(d,normalize(vec3(-.75,.31,-.5))),0.);
   vec3 c=mix(vec3(1.,.84,.67),vec3(.17,.43,.74),smoothstep(.0,.68,d.y));
   gl_FragColor=vec4(c+vec3(1.,.68,.37)*pow(a,24.)+pow(a,1400.),1.);
   #include <colorspace_fragment>
  }`
 }),0,0,0)
 let seed=143
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function texture(base,kind,scale){
  const g=canvas2(512,512)
  g.fillStyle=base;g.fillRect(0,0,512,512)
  const boards=['oak','pine','siding','steel','tile','panel'].includes(kind)
  if(boards){
   const h=kind==='tile'?128:kind==='panel'?64:32
   for(let i=0;i<512;i+=h){
    g.fillStyle='rgba(56,24,12,'+rnd()*.12+')';g.fillRect(0,i,512,h)
    g.fillStyle='#37241566';g.fillRect(0,i,512,2)
    g.fillStyle='#ffffff60';g.fillRect(0,i+2,512,2)
    if(kind==='oak'||kind==='pine'){
     for(let j=0;j<90;j++){
      g.fillStyle=rnd()<.5?'#541e0817':'#fff0c51c'
      g.fillRect(rnd()*512,i+rnd()*h,rnd()*170,1)
     }
     g.fillStyle='#32180350';g.fillRect(rnd()*512,i,1,h)
     g.beginPath();g.ellipse(70+rnd()*370,i+16,4+rnd()*10,2,0,0,Math.PI*2);g.fill()
    }
    if(kind==='tile')for(let j=i%256?0:-64;j<512;j+=128){
     g.fillStyle='#3936359c';g.fillRect(j,i,3,h)
     g.fillStyle='#ffffff36';g.fillRect(j+3,i,2,h)
    }
   }
  }
  for(let i=0;i<36000;i++){
   g.fillStyle=rnd()<.5?'#ffffff19':'#230f0920'
   if(kind==='grass')g.fillStyle=rnd()<.5?'#36421563':'#c3c76155'
   g.fillRect(rnd()*512,rnd()*512,kind==='grass'?3:1,kind==='grass'?6:2)
  }
  const map=new T.CanvasTexture(g.canvas)
  map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const m=new T.MeshStandardMaterial({map,roughness:.82})
  m.userData={scale,vertical:['pine','steel','panel'].includes(kind)}
  return m
 }
 const oak=texture('#ab7950','oak',2.4),pine=texture('#db9552','pine',2),side=texture('#e6ded2','siding',2.7)
 const steel=texture('#8b9994','steel',2),panel=texture('#f2e7d8','panel',2.8),tile=texture('#999490','tile',1.65)
 const grass=texture('#759048','grass',2.8),wood=0x66371f,cream=0xf6ebd9,iron=0x373432
 const glass=new T.MeshStandardMaterial({color:0xb1deea,transparent:true,opacity:.22,roughness:.14,depthWrite:false,side:T.DoubleSide})
 const glow=new T.MeshBasicMaterial({color:0xfff2c2})
 const blocks=[],doors=[]
 let Y=0
 function block(x,z,w,d,y=Y){blocks.push([x,z,w/2+.18,d/2+.18,y])}
 function b(x,y,z,w,h,d,m){
  const o=cube(scene,x,Y+y,z,w,h,d,m)
  if(m.userData?.scale){
   const uv=o.geometry.attributes.uv,{scale,vertical}=m.userData
   for(let i=0;i<24;i++){
    const u=uv.getX(i)*(i<8?d:w)/scale,v=uv.getY(i)*(i>=8&&i<16?d:h)/scale
    uv.setXY(i,vertical?v:u,vertical?u:v)
   }
  }
  return o
 }
 function solid(x,z,w,h,d,m){block(x,z,w,d);return b(x,h/2,z,w,h,d,m)}
 function bar(x,y,z,X,F,Z,r,m,r2=r){return rod(scene,[x,y+Y,z],[X,F+Y,Z],r,m,r2)}
 function bulb(x,z,h=2.72){
  bar(x,h,z,x,h+.065,z,.16,glow,.21)
  light47(scene,x,Y+h-.18,z,0xffd49a,2.6,4.7)
 }
 // Walls with real openings. A door swings about its jamb.
 function wall(axis,k,a,end,holes=[],m=panel,outer=false,height=2.8){
  const along=axis==='x'
  function piece(p,q,y,h,mat,th=.12,off=0){
   const c=(p+q)/2
   return along?b(c,y,k+off,q-p,h,th,mat):b(k+off,y,c,th,h,q-p,mat)
  }
  function section(p,q,lo,hi){
   if(q-p<.001)return
   piece(p,q,(hi+lo)/2,hi-lo,m)
   if(outer)piece(p,q,(hi+lo)/2,hi-lo,side,.035,outer*.077)
   if(!lo)piece(p,q,.045,.09,wood,.145)
  }
  function stop(p,q){
   if(q>p)block(along?(p+q)/2:k,along?k:(p+q)/2,along?q-p:.12,along?.12:q-p)
  }
  for(const [c,width,type] of holes){
   const l=c-width/2,r=c+width/2,win=type==='window',top=win?2.28:2.17
   section(a,l,0,height);stop(a,l);section(l,r,top,height)
   const frame=win?cream:wood
   if(win){
    section(l,r,0,.92);stop(l,r)
    piece(l,r,1.6,1.36,glass,.016)
    piece(l-.06,r+.06,.92,.07,cream,.32)
    piece(c-.025,c+.025,1.6,1.36,cream,.12)
   }
   for(const p of [l,r])piece(p-.04,p+.04,(top+(win?.92:0))/2,top-(win?.92:0),frame,.19)
   piece(l-.04,r+.04,top,.09,frame,.19)
   if(type==='door'){
    const pivot=group(scene,along?l:k,Y,along?k:l)
    const angle=along?0:-Math.PI/2
    pivot.rotation.y=angle
    cube(pivot,width/2,1.07,0,width-.06,2.14,.065,0x542a1b)
    for(const s of [-1,1]){
     for(const y of [.53,1.58])cube(pivot,width/2,y,s*.04,width-.25,.82,.025,wood)
     egg(pivot,width-.16,1,s*.075,.055,.05,.06,0xd3af65)
    }
    doors.push({pivot,angle,x:along?c:k,z:along?k:c,y:Y,along,width,open:false,t:0})
   }
   a=r
  }
  section(a,end,0,height);stop(a,end)
 }
 function roof(x,z,w,d,y,h){
  const len=Math.hypot(w/2,h)
  for(const s of [-1,1]){
   const angle=-s*Math.atan2(h,w/2)
   b(x+s*w/4,y+h/2,z,len+.28,.14,d+.55,0x523939).rotation.z=angle
   for(let i=-d/2;i<=d/2;i+=.42)b(x+s*w/4,y+h/2+.08,z+i,len+.22,.04,.034,0x774844).rotation.z=angle
   for(let j=0;j<14;j++)b(x,y+h*(j+.5)/14,z+s*d/2,w*(1-(j+.5)/14),h/14,.11,side)
  }
 }
 b(0,-.12,0,90,.18,90,grass)
 for(const s of [-1,1]){
  b(-2,1,s*14,28,2,.08,steel);b(-2+s*14,1,0,.08,2,28,steel)
  for(let i=-14;i<=14;i+=2){
   b(i-2,1,s*14,.075,2.1,.12,iron);b(-2+s*14,1,i,.12,2.1,.075,iron)
  }
 }
 b(-4.3,1,13.89,5,2,.12,0x48605b)
 for(const x of [-6.65,-4.8,-2.98])bar(x,.12,13.8,x+1.6,1.86,13.8,.047,iron)
 b(-3.9,-.03,6,7.8,.06,16,tile)
 b(-7.9,-.03,-3.3,1.9,.06,3.8,tile)
 b(3.1,-.03,8.65,6.2,.06,1.7,tile)
 // Ground floor, glazed entrance porch, stairwell.
 b(4.8,-.055,3.9,9.6,.11,7.8,oak)
 wall('x',0,0,9.6,[[7.35,1.3,'window']],panel,-1)
 wall('x',7.8,0,9.6,[[2.15,1.5,'window'],[6.58,1,'door']],panel,1)
 wall('z',0,0,7.8,[[1.27,1.35,'window'],[3.9,1.04,'window']],panel,-1)
 wall('z',9.6,0,7.8,[[6.36,1.35,'window']],panel,1)
 wall('x',2.9,0,8.42,[[6.58,1.05]])
 wall('x',2.9,8.42,9.6,[],panel,false,1.8)
 wall('x',4.94,0,5.36)
 wall('z',5.36,2.9,7.8,[[4.26,.94],[6.71,.96]])
 wall('z',7.54,2.9,7.8,[[5.2,1]])
 b(7.46,-.05,8.65,4.28,.1,1.7,oak)
 wall('z',5.32,7.8,9.5,[[8.65,1.16]],side)
 wall('z',9.6,7.8,9.5,[[8.65,1.12,'window']],side)
 wall('x',9.5,5.32,9.6,[[7.45,3.4,'window']],side)
 b(7.46,2.84,8.7,4.65,.16,2.12,0x50342b)
 // Straight flight tucked against the east wall, ending in the upstairs hall.
 const sx=8.42,sz=.64,landing=3.92
 for(let i=0;i<17;i++){
  const z=sz+(i+.5)*(landing-sz)/17,y=H*(i+1)/17
  b(9,y-.045,z,1.12,.09,.207,oak)
  if(i%2===0){
   for(const x of [8.48,9.49])bar(x,y,z,x,y+.9,z,.027,wood)
  }
 }
 for(const x of [8.48,9.49]){
  bar(x,.06,sz,x,H-.06,landing,.085,wood)
  bar(x,1,sz,x,H+.95,landing,.05,oak)
 }
 // Only the upper part of the stair passes through the floor slab.
 b(sx/2,H-.11,3.9,sx,.02,7.8,cream)
 b(sx/2,H-.05,3.9,sx,.1,7.8,oak)
 b(9.01,H-.05,.65,1.18,.1,1.3,oak)
 b(9.01,H-.05,5.86,1.18,.1,3.88,oak)
 bulb(3.8,1.33);bulb(6.56,5.6);bulb(2.4,6.2)
 function chair(x,z,a,plastic=false){
  const p=group(scene,x,Y,z),m=plastic?cream:wood
  p.rotation.y=a;block(x,z,.43,.43)
  cube(p,0,.446,0,.46,.075,.46,plastic?m:0xb38a5c)
  for(const s of [-1,1]){
   for(const t of [-1,1])rod(p,[s*.22,0,t*.22],[s*.17,.44,t*.17],.026,m)
   rod(p,[s*.19,.45,-.18],[s*.19,.92,-.25],.025,m)
   if(plastic){
    rod(p,[s*.22,.48,.15],[s*.22,.66,.15],.023,m)
    cube(p,s*.22,.67,-.03,.06,.05,.44,m)
   }
  }
  cube(p,0,.81,-.23,.43,.21,.05,m).rotation.x=-.14
 }
 function cabinet(x,z,w,h,d,show=false){
  solid(x,z,w,h,d,wood)
  for(const s of [-1,1]){
   b(x+s*w/4,h/2,z+d/2,w/2-.022,h-.08,.035,show?0x423e37:oak)
   bar(x+s*.06,h*.48,z+d/2+.05,x+s*.06,h*.58,z+d/2+.05,.012,0xb69357)
  }
  if(show){
   for(let i=1;i<=4;i++){
    b(x,h*i/5,z+d/2+.05,w,.025,.14,wood)
    for(let j=0;j<4;j++)bar(x+w*(j-1.5)/5,h*i/5,z+d/2+.05,x+w*(j-1.5)/5,h*i/5+.14,z+d/2+.05,.04,j%2?cream:0x90a7a5,.057)
   }
   b(x,h/2,z+d/2+.13,w,h-.04,.012,glass)
  }
 }
 function bed(x,z,w,d,dir){
  solid(x,z,w,.3,d,wood)
  b(x,.38,z,w,.2,d,cream)
  b(x-dir*.22,.5,z,w-(dir?.44:0),.09,d-(dir?0:.46),0x637b86).position.z+=dir?0:-.23
  for(let i=0;i<5;i++)b(x-dir*.22,.55,z+(dir?0:-.23)+(i-2)*.22,w-(dir?.44:0),.012,.024,0xc0c7b5)
  for(const s of (w<1?[0]:[-1,1]))egg(scene,x+dir*.73+(dir?0:s*.36),Y+.55,z+(dir?s*.35:.73),dir?.27:.34,.115,dir?.34:.27,cream)
 }
 function sofa(x,z){
  solid(x,z,1.73,.34,.81,wood)
  for(const s of [-1,1]){
   egg(scene,x+s*.36,Y+.39,z,.41,.145,.43,0x956949)
   egg(scene,x+s*.36,Y+.68,z+.28,.42,.49,.185,0x86583b)
   egg(scene,x+s*.79,Y+.48,z,.13,.19,.42,0x664532)
   for(let j=0;j<3;j++)egg(scene,x+s*.36,Y+.55+j*.17,z+.1,.036,.034,.017,wood)
  }
 }
 // Woven carpet, central medallion and repeated border.
 const rug=canvas2(640,384)
 rug.fillStyle='#b69257';rug.fillRect(0,0,640,384)
 for(let i=0;i<8;i++){
  rug.strokeStyle=i%2?'#e7c982':'#472718';rug.lineWidth=i===3?10:2
  rug.strokeRect(4+i*5,4+i*5,632-10*i,376-10*i)
 }
 for(let x=0;x<19;x++)for(let y=0;y<11;y++){
  rug.save();rug.translate(32+x*32,32+y*32)
  if(x===9&&y===5)rug.scale(5,5)
  for(let i=0;i<8;i++){
   rug.rotate(Math.PI/4);rug.fillStyle=i%2?'#553228':'#745025'
   rug.beginPath();rug.ellipse(0,7,2.7,6,0,0,Math.PI*2);rug.fill()
  }
  rug.restore()
 }
 const rugMap=new T.CanvasTexture(rug.canvas);rugMap.colorSpace=T.SRGBColorSpace
 b(5.32,.009,1.36,3.54,.014,1.67,new T.MeshStandardMaterial({map:rugMap}))
 sofa(4.81,2.4)
 for(const x of [3.69,5.93])cabinet(x,.29,.88,1.97,.46,true)
 cabinet(4.81,.27,1.31,.53,.42)
 b(4.81,.64,.32,.38,.16,.17,iron);b(4.81,1.1,.35,1.23,.74,.1,iron);b(4.81,1.1,.406,1.17,.68,.02,0x13181b)
 for(let i=0;i<5;i++){
  const x=.43+i*.67
  cabinet(x,2.52,.65,.86,.54)
  b(x,.89,2.52,.67,.06,.66,cream)
 }
 solid(.42,2.52,.64,1.85,.64,0xdedbcf)
 b(.42,1.32,2.19,.63,.02,.03,iron)
 for(let i=0;i<4;i++)bar(3+(i%2)*.27,.91,2.38+(i>>1)*.27,3+(i%2)*.27,.94,2.38+(i>>1)*.27,.106,iron)
 function basin(x,z){
  egg(scene,x,Y+.91,z,.32,.07,.224,0xbbc5c7)
  egg(scene,x,Y+.954,z,.265,.035,.177,0x69767a)
  bar(x,.92,z+.21,x,1.18,z+.21,.022,iron);bar(x,1.18,z+.21,x,1.18,z,.02,iron)
 }
 basin(2.42,2.48)
 solid(1.47,.94,1.22,.75,.73,oak)
 for(const [x,z,a] of [[.55,.97,1.57],[2.43,.97,-1.57],[1.15,.33,0],[1.79,.33,0]])chair(x,z,a)
 for(const x of [1.22,1.7])bar(x,.76,.98,x,.79,.98,.15,cream)
 bar(1.47,.76,.78,1.47,.96,.78,.073,0x456470)
 // Map above the sofa, lace curtains and radiators under the windows.
 const atlas=canvas2(512,288)
 atlas.fillStyle='#ebe3cc';atlas.fillRect(0,0,512,288)
 atlas.fillStyle='#83b7ce';atlas.fillRect(14,22,484,252)
 const lands=[
  [[26,58],[80,41],[144,57],[156,82],[117,104],[99,125],[116,144],[88,139],[53,92]],
  [[111,135],[154,146],[177,169],[143,215],[127,250],[115,197],[99,159]],
  [[194,114],[233,103],[267,130],[286,151],[258,193],[237,208],[221,162],[184,145]],
  [[207,99],[233,56],[279,66],[333,43],[466,62],[397,84],[368,117],[346,151],[325,127],[304,155],[280,116],[243,98]],
  [[386,186],[427,164],[450,202],[426,219],[392,211]],[[135,40],[189,37],[154,73]]
 ]
 for(const pts of lands){
  atlas.beginPath();for(const [x,y] of pts)atlas.lineTo(x,y)
  atlas.closePath();atlas.fillStyle='#b9bd7a';atlas.fill();atlas.strokeStyle='#967248';atlas.stroke()
  atlas.save();atlas.clip()
  for(let i=0;i<240;i++){
   atlas.fillStyle=i%2?'#63875470':'#b9814660'
   atlas.fillRect(rnd()*500,rnd()*275,10+rnd()*14,8)
  }
  atlas.restore()
 }
 atlas.fillStyle='#473628';atlas.font='bold 14px Arial';atlas.fillText('КАРТА МИРА',195,16)
 for(let i=0;i<20;i++){
  atlas.fillStyle='#ffffff48';atlas.fillRect(14+i*25,22,1,252);atlas.fillRect(14,22+i*25,484,1)
 }
 sheet(scene,4.81,1.74,2.824,1.55,.88,atlas.canvas).rotation.y=Math.PI
 for(const [x,z,turn] of [[.12,1.27,1.57],[7.35,.12,0],[2.15,7.68,Math.PI]]){
  const windowFrame=group(scene,x,0,z);windowFrame.rotation.y=turn
  rod(windowFrame,[-.89,2.47,.08],[.89,2.47,.08],.018,wood)
  for(let i=0;i<12;i++)cube(windowFrame,-.55+i*.1,.48,.03,.085,.58,.103,cream)
  for(const s of [-1,1])for(let i=0;i<6;i++){
   const curtain=cube(windowFrame,s*(.52+i*.056),1.46,.11+.028*(i%2),.068,1.97,.048,i%2?0xc1aa8d:0xf2dcb9)
   curtain.rotation.z=s*.045
  }
 }
 for(const x of [3.69,5.93]){
  bar(x,1.975,.26,x,2.19,.26,.065,0x324636,.048)
  bar(x,2.19,.26,x,2.31,.26,.025,0x324636)
 }
 for(let i=1;i<5;i++){
  const x=.43+i*.67
  b(x,.43,2.24,.64,.79,.035,oak)
  b(x,.74,2.205,.23,.024,.044,iron)
 }
 // Hall, bathroom and ground bedroom.
 cabinet(5.79,3.33,.63,2.19,.59,true)
 solid(9.21,4.14,.6,2.1,2.1,oak)
 bed(1.17,6.45,2,1.63,-1);cabinet(4.1,5.3,2.02,2.26,.55)
 cabinet(4.52,7.53,1.36,.71,.36)
 function toilet(x,z){
  block(x,z,.46,.71)
  bar(x,0,z,x,.36,z,.14,cream,.21)
  egg(scene,x,Y+.37,z,.215,.12,.29,cream)
  egg(scene,x,Y+.482,z,.15,.016,.205,0x696b63)
  b(x,.56,z-.3,.41,.56,.165,cream)
 }
 toilet(.83,3.43);solid(1.97,3.27,.88,.86,.48,cream);basin(1.97,3.27)
 solid(.44,4.49,.66,.86,.65,cream)
 bar(.77,.44,4.49,.8,.44,4.49,.23,iron)
 solid(4.54,3.48,1.16,.16,.99,cream)
 b(4.54,1.09,3.96,1.16,1.92,.025,glass);b(3.96,1.09,3.48,.025,1.92,.99,glass)
 bar(4.66,.25,3.09,4.66,1.97,3.09,.025,iron);bar(4.66,1.95,3.09,4.66,1.95,3.45,.026,iron)
 Y=H
 wall('x',0,0,9.6,[[3,1.4,'window']],panel,-1)
 wall('x',7.8,0,9.6,[[2.9,1.6,'window']],panel,1)
 wall('z',0,0,7.8,[[1.28,1.2,'window'],[4.2,1.05,'door']],panel,-1)
 wall('z',9.6,0,7.8,[[1.15,1.3,'window']],panel,1)
 wall('x',2.9,0,sx,[[4,1],[6.68,1]])
 wall('z',5.63,0,2.9)
 wall('z',sx,0,3.14)
 wall('z',5.63,5.2,7.8);wall('x',5.2,5.63,9.6)
 solid(8.39,3.6,.09,.91,.93,oak)
 bed(2.22,1.33,1.6,2,0);bed(6.23,1.17,.9,2,0);bed(7.54,1.32,1.46,2,0)
 bed(1.48,4.04,.93,2,0);solid(5.01,6.51,.91,.54,2.27,0x827264)
 bulb(3.42,4.65);bulb(6.92,1.42)
 b(4.8,2.85,3.9,9.68,.11,7.92,cream)
 roof(4.8,3.9,9.7,7.92,2.91,2.27)
 b(-.61,-.07,5,1.23,.14,3.34,oak)
 for(const z of [3.33,6.67]){
  block(-.62,z,1.24,.09)
  for(let i=0;i<7;i++)b(-1.22+i*.18,.49,z,.046,.99,.046,iron)
  b(-.62,1,z,1.24,.076,.08,oak)
 }
 block(-1.22,5,.07,3.34)
 for(let i=0;i<=18;i++)b(-1.22,.49,3.33+i*3.34/18,.046,.99,.046,iron)
 b(-1.22,1,5,.08,.076,3.4,oak)
 Y=0
 // Bathhouse, covered porch and outdoor toilet.
 b(-8.5,-.05,-8.25,5.4,.1,8.5,oak)
 wall('x',-12.5,-11.2,-5.8,[[ -9.06,1.3,'window']],pine,-1)
 wall('z',-11.2,-12.5,-6,[],pine,-1);wall('z',-5.8,-12.5,-6,[],pine,1)
 wall('x',-6,-11.2,-5.8,[[-10.33,1.05,'door'],[-8.75,1.02,'window']],pine,1)
 wall('z',-8,-12.5,-6,[[-8.54,1,'door']],pine)
 b(-8.5,2.84,-8.25,5.45,.1,8.57,pine);roof(-8.5,-8.25,5.48,8.56,2.9,1.92)
 for(const x of [-11.06,-5.94])solid(x,-4.19,.15,2.8,.15,oak)
 chair(-6.64,-4.72,-.55,true);chair(-9.19,-4.72,.44,true)
 b(-6.12,3.04,-7.42,.24,6.08,.24,iron)
 wall('x',-12.5,-14.5,-11.2,[],oak);wall('x',-10.12,-14.5,-11.2,[[-12.6,1,'door']],oak)
 wall('z',-14.5,-12.5,-10.12,[],oak)
 b(-12.86,2.85,-11.33,3.52,.15,2.65,wood);toilet(-12.61,-11.9)
 bulb(-9.62,-9);bulb(-6.8,-10.44)
 solid(-8.97,-6.62,1.73,.36,.83,wood);b(-8.97,.414,-6.62,1.67,.11,.77,0x933e32)
 for(let i=0;i<3;i++){
  const x=-9.05+i*.24
  bar(x,.97,-6.04,x,1.12,-6.04,.05,i===1?0x254930:cream)
 }
 for(let i=0;i<6;i++)b(-9.52+i*.21,.473,-6.62,.054,.01,.77,0xeed4b5)
 egg(scene,-8.51,.51,-6.65,.23,.077,.29,cream)
 b(-9.13,.017,-7.51,1.41,.03,.87,0x2a6081)
 b(-8.1,1.56,-10.62,.05,.62,1.41,0x80776a)
 b(-11.08,1.85,-7.3,.12,.1,1.54,wood)
 for(let i=0;i<4;i++)bar(-10.92,1.49,-6.75-i*.34,-10.92,1.82,-6.75-i*.34,.16,0xc9b795,.033)
 for(const x of [-10.65,-9.86]){
  solid(x,-11.98,.72,.44,.68,oak);b(x,.46,-11.98,.78,.065,.75,oak)
 }
 for(let i=0;i<3;i++){
  const z=-12.06+i*.54
  solid(-6.9,z,1.97,1.14-i*.34,.53,oak)
  for(let j=0;j<4;j++)b(-6.9,1.17-i*.34,z-.19+j*.13,2,.06,.112,pine)
 }
 for(let i=0;i<6;i++)for(let j=0;j<3;j++)b(-8,.075+i*.15,-7.77+j*.32,.57,.14,.302,0x934626)
 block(-8,-7.45,.64,1)
 b(-8.31,.38,-7.45,.12,.54,.63,iron)
 const fire=b(-8.38,.38,-7.45,.02,.36,.48,new T.MeshBasicMaterial({color:0x231914}))
 for(let i=0;i<10;i++)egg(scene,-8+rnd()*.45,.92+rnd()*.08,-7.78+rnd()*.65,.12,.11,.13,iron)
 bar(-7.74,.94,-7.34,-7.74,2.83,-7.34,.12,iron)
 const flame=light47(scene,-8.73,.54,-7.45,0xff6a20,0,3)
 // Garden and orchard. Batch the foliage in a handful of draw calls.
 const leafShape=new T.DodecahedronGeometry(1,0),batches=new Map()
 function leaf(x,y,z,w,h,d,color){
  if(!batches.has(color))batches.set(color,[])
  const o=new T.Object3D()
  o.position.set(x,y,z);o.rotation.set(rnd()*.45,rnd()*6,rnd()*.35)
  o.scale.set(w,h,d);o.updateMatrix();batches.get(color).push(o.matrix)
 }
 function bush(x,y,z,r){
  for(let i=0;i<34;i++){
   const a=rnd()*Math.PI*2,t=rnd()*1.55,u=r*Math.sin(t)
   leaf(x+u*Math.cos(a),y+r*Math.cos(t),z+u*Math.sin(a),r*.44,r*.46,r*.39,[0x395729,0x587831,0x728c34,0x47692d][i%4])
  }
 }
 function tree(x,z,h){
  bar(x,0,z,x+.14,h*.78,z,.16,0x52402d,.072);block(x,z,.35,.35)
  for(let i=0;i<5;i++){
   const a=i*2.4,X=x+Math.sin(a)*h*.21,Z=z+Math.cos(a)*h*.21
   bar(x,h*.37,z,X,h*.65,Z,.07,wood,.025)
   bush(X,h*(.56+.06*i),Z,h*.23)
  }
 }
 for(let i=0;i<22;i++){
  const p=-21+rnd()*39
  tree(p,-16-rnd()*4,5+rnd()*5)
  tree(i%2?-19:15,p,4+rnd()*5)
 }
 for(const x of [-4,-1.7,.64,3.8])tree(x,-11.65,4+rnd()*2)
 for(let i=0;i<15;i++)bush(-4+rnd()*8,.12,-11+rnd()*1.13,.46+rnd()*.41)
 for(const z of [-2,3.2,9.3])tree(-14,z,5)
 for(let i=0;i<19;i++)bush(-15,.15,-8+i*1.14,.6+rnd()*.36)
 function flower(x,z){
  const y=.18+rnd()*.33,col=[0xda4537,0xf5c430,0xf6ebe3,0xa05bb1][Math.floor(rnd()*4)]
  leaf(x,y*.43,z,.08,y*.67,.08,0x426720)
  for(let j=0;j<5;j++)leaf(x+.058*Math.cos(j*1.26),y,z+.058*Math.sin(j*1.26),.056,.036,.05,col)
  leaf(x,y+.027,z,.039,.037,.039,0xf1ae29)
 }
 for(let i=0;i<180;i++)flower(-13.5+rnd()*3.4,-1.55+rnd()*14.8)
 for(let i=0;i<60;i++)flower(-8.37+rnd()*.48,-2.5+rnd()*15)
 for(let i=0;i<1800;i++){
  const x=-15+rnd()*26,z=-13+rnd()*26
  if(x< -8.4&&z>-3.7||x>-.5&&x<5&&z< -2)leaf(x,0,z,.037,.067+rnd()*.065,.035,0x628235)
 }
 // Raised vegetable beds and open-ended polycarbonate greenhouse.
 function row(x,z,d){
  solid(x,z,.85,.19,d,0x513824)
  for(const s of [-1,1])b(x+s*.43,.105,z,.045,.21,d,oak)
  for(let j=0;j<d-.2;j+=.36){
   const Z=z-d/2+.24+j
   for(let l=0;l<7;l++)leaf(x+rnd()*.38-.19,.28,Z,.15,.13,.17,l%2?0x47702e:0x809747)
   leaf(x+.09,.398,Z,.062,.07,.07,0xc34024)
  }
 }
 for(let i=0;i<4;i++)row(-.92+1.6*i,-6.5,5)
 for(const x of [6.36,8.52])row(x,-9.41,4.52)
 const cover=mesh(scene,new T.CylinderGeometry(1.65,1.65,5,24,1,true,Math.PI/2,Math.PI),glass,7.44,1,-9.42)
 cover.rotation.x=Math.PI/2
 for(const x of [5.79,9.09])solid(x,-9.42,.045,1,5,glass)
 for(let i=0;i<=6;i++){
  const z=-11.92+5*i/6
  mesh(scene,new T.TorusGeometry(1.65,.029,6,24,Math.PI),cream,7.44,1,z)
  for(const x of [5.79,9.09])bar(x,0,z,x,1,z,.028,cream)
 }
 for(const x of [6.68,8.54])for(const z of [-5.2,-3.3])solid(x,z,.12,3,.12,iron)
 b(7.61,2.84,-4.25,2.23,.17,2.28,iron)
 bar(7.61,2.93,-4.25,7.61,4.59,-4.25,1.02,0x344946)
 for(let i=0;i<4;i++)bar(7.61,3+i*.5,-4.25,7.61,3.058+i*.5,-4.25,1.046,iron)
 bar(7.6,2.86,-3.18,7.6,.59,-3.18,.039,iron)
 bar(7.6,.59,-3.18,7.6,.59,-2.86,.043,iron)
 // Low planting along the path and the shaded side of the bath.
 for(const x of [-12.8,-11.9,-5.51,-4.76])bush(x,.18,-5.91,.73)
 tree(-3.52,-6.8,5.35)
 for(const z of [-1.6,2.7,7.5,11.9]){
  const x=-7.65
  bar(x,.01,z,x,.29,z,.146,0x9e4f31,.213)
  bar(x,.26,z,x,.31,z,.225,0xb56442)
  for(let j=0;j<14;j++){
   const X=x+rnd()*.35-.17,Z=z+rnd()*.35-.17
   leaf(X,.35,Z,.124,.18,.094,0x466428)
   leaf(X,.51+rnd()*.09,Z,.061,.05,.058,j%3?0xffefe3:0x9e4093)
  }
 }
 for(let i=0;i<7;i++)bush(-10.5,.04,-1+i*2.15,.42)
 // Cross-braced timber canopy posts and gutters.
 for(const x of [-11.06,-5.94]){
  const s=x< -8?1:-1
  bar(x,2.08,-4.19,x+s*.68,2.78,-4.19,.061,wood)
  bar(x,2.08,-4.19,x,2.78,-4.94,.061,wood)
 }
 b(-8.5,2.74,-4.19,5.4,.15,.15,wood)
 bar(-.19,5.82,-.06,-.19,5.82,7.91,.064,cream)
 bar(-.19,.13,.14,-.19,5.82,.14,.05,cream)
 bar(-.19,.13,.14,-.48,.06,.14,.05,cream)
 for(const y of [2.85,5.7]){
  b(-.08,y,3.9,.05,.11,7.8,cream);b(4.8,y,7.88,9.7,.11,.05,cream)
 }
 for(const [color,matrices] of batches){
  const set=new T.InstancedMesh(leafShape,new T.MeshStandardMaterial({color,flatShading:true}),matrices.length)
  matrices.forEach((v,i)=>set.setMatrixAt(i,v));scene.add(set)
 }
 // Outdoor furniture, rain barrel, tap and coiled hose.
 for(const s of [-1,1])for(const t of [-1,1])chair(-2.31+s*.84,4.62+t*.77,-s*1.57-t*s*.41,true)
 block(-.52,4.41,.84,1)
 b(-.52,.32,4.41,.84,.55,.97,0x796457)
 egg(scene,-.21,.67,4.41,.2,.55,.52,0xa48d76)
 for(const z of [3.96,4.86])egg(scene,-.6,.57,z,.47,.21,.128,0x927c6c)
 bar(-.61,0,7.2,-.61,1,7.2,.39,0x717977);block(-.61,7.2,.78,.78)
 for(const y of [.05,.38,.72,.99])bar(-.61,y,7.2,-.61,y+.04,7.2,.402,iron)
 bar(-.61,1.03,7.2,-.61,1.04,7.2,.365,0x304644)
 bar(1,.03,8.3,1,.34,8.3,.14,0xe6a525,.18)
 bar(1,.35,8.3,1,.36,8.3,.15,wood)
 bar(1,1,7.82,1,1,8.12,.029,iron)
 const hose=[[1,1,8.12],[1.3,.08,8.54],[.44,.05,8.92],[-1.31,.04,8.46],[-1.81,.04,6.11],[-1.32,.04,6.64],[-2.13,.052,8.33],[-1.91,.042,9.47],[-.65,.04,9.14],[-1.68,.041,8.31],[-2.8,.04,8.56]]
 mesh(scene,new T.TubeGeometry(new T.CatmullRomCurve3(hose.map(p=>new T.Vector3(...p))),120,.019,7,false),0xe57d21,0,0,0)
 scene.traverse(o=>{if(o.isMesh&&o!==skyDome&&!o.material.transparent)o.receiveShadow=o.castShadow=true})
 const ramp=(x,z)=>x>sx&&x<9.6&&z>=sz&&z<=landing
 const height=z=>H*Math.max(0,Math.min(1,(z-sz)/(landing-sz)))
 const upstairs=()=>eye[1]>1.58+H/2
 const within=(x,z,a,c,w,d)=>Math.abs(x-a)<w&&Math.abs(z-c)<d
 ch.canWalk=(x,z)=>{
  if(x< -15.75||x>11.75||Math.abs(z)>13.75)return false
  if(ramp(x,z)||ramp(eye[0],eye[2])){
   if(x>9.34||x<sx+.19&&z>sz+.13&&z<landing+.08)return false
   if(ramp(x,z)&&Math.abs(eye[1]-1.58-height(z))>.16)return false
   if(ramp(x,z))return true
  }
  const floor=upstairs()?H:0
  if(floor&&!within(x,z,4.8,3.9,4.8,3.9)&&!within(x,z,-.6,5,.65,1.67))return false
  if(blocks.some(([a,c,w,d,y])=>floor===y&&within(x,z,a,c,w,d)))return false
  return !doors.some(o=>o.y===floor&&o.t<.8&&within(x,z,o.x,o.z,o.along?o.width/2:.23,o.along?.23:o.width/2))
 }
 let burning=false,level=0
 function interaction(){
  const [x,,z]=eye
  const door=doors.find(o=>o.y===level&&Math.hypot(x-o.x,z-o.z)<1.17)
  if(door)return [door.open?'Закрыть дверь':'Открыть дверь',()=>{
   if(door.open&&Math.hypot(x-door.x,z-door.z)<.43)return
   door.open=!door.open;playSample('hinge',.27)
  }]
  if(!level&&x< -8&&Math.hypot(x+8.38,z+7.45)<1.15)return [burning?'Прикрыть заслонку':'Растопить печь',()=>{
   burning=!burning;fire.material.color.setHex(burning?0xff9b32:0x231914)
  }]
 }
 ch.action=()=>interaction()?.[1]()
 ch.update=(dt,t)=>{
  const [x,,z]=eye
  level=ramp(x,z)?height(z):level>H/2?H:0
  eye[1]=1.58+level+Math.max(-.017,Math.min(.017,eye[1]-1.58))
  for(const o of doors){
   o.t=Math.max(0,Math.min(1,o.t+(o.open?1:-1)*dt*2.6))
   o.pivot.rotation.y=o.angle+smooth47(o.t)*1.57
  }
  flame.intensity=burning?2+.22*Math.sin(t*19)+.18*Math.sin(t*27):0
  const action=interaction()
  $('prompt').textContent=action?'E — '+action[0]:''
 }
}
