// Y + up. Side wall bays keep the original door centre lines and child seats.
function buildClinic(g){
 let seed=41
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function finish(base,wear,roughness){
 const map=painted(c=>{
 c.fillStyle=base;c.fillRect(0,0,1024,1024)
 for(let i=0;i<45000;i++){
 const size=i<4000?22:2
 c.fillStyle=rand()<.52?'#160d080c':'#fffad510'
 c.fillRect(rand()*1024,rand()*1024,rand()*size,rand()*size)
 }
 for(let i=0;i<560;i++){
 c.fillStyle=wear;c.fillRect(rand()*1024,1024*(1-rand()**5),rand()*6,rand()*2)
 }
 },1024,1024)
 return Object.assign(tex(map),{roughness,bumpMap:map,bumpScale:.0018})
 }
 const green=finish('#346159','#bea87b99',.43),cream=finish('#cabc9f','#71604866',.91),paint=finish('#d6c6ab','#684a3366',.53),wood=tex('oak',0x945333),trim=0x5b4636,steel=0x756e60
 const floor=painted(c=>{
 c.fillStyle='#504033';c.fillRect(0,0,1024,1024)
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
 const x=i*128,y=j*128
 c.fillStyle=(i+j)%2?'#84433b':'#d6bd94';c.fillRect(x+1,y+1,126,126)
 c.fillStyle='rgba(40,25,13,'+rand()*.16+')';c.fillRect(x+1,y+1,126,126)
 c.fillStyle='#ffe2aa55';c.fillRect(x+2,y+2,124,1)
 for(let n=0;n<640;n++){c.fillStyle=n%2?'#fff5ce18':'#270d131c';c.fillRect(x+rand()*127,y+rand()*127,n<35?18:2,rand()*2)}
 }
 },1024,1024)
 const tile=tex(floor,0xffffff,1.125,4)
 Object.assign(tile,{roughness:.295,bumpMap:floor,bumpScale:.0026})
 tile.roughnessMap=painted(c=>{c.fillStyle='#ebebeb';c.fillRect(0,0,512,512);for(let n=0;n<2200;n++){c.fillStyle='#67676735';c.fillRect(rand()*512,rand()*512,rand()*48,rand()*5)}})
 tile.roughnessMap.wrapS=tile.roughnessMap.wrapT=T.RepeatWrapping;tile.roughnessMap.repeat.set(2,7)
 flat(g,0,0,0,4.5,16,tile)
 box(g,0,3.05,0,4.65,.1,16,cream)
 for(let z=-7;z<8;z+=2)box(g,0,2.998,z,4.5,.006,.009,steel)
 for(let x of [-.88,.88])box(g,x,2.998,0,.009,.006,16,steel)
 function plaque(p,t,w,y,z){
 box(p,0,y,z,w+.035,.225,.03,steel)
 plane(p,0,y,z+.017,w,.198,label(t,'#163d32','#ffebb9',70))
 }
 function door(p,n,end=false){
 const enamel=end?green:paint
 box(p,0,1.13,-.048,1.34,2.26,.05,trim)
 box(p,0,1.12,-.009,1.17,2.2,.06,enamel)
 for(let s of [-1,1]){
 box(p,s*.65,1.17,.071,.12,2.34,.19,enamel)
 box(p,s*.704,1.17,.17,.028,2.34,.027,trim)
 for(let h of [.46,1.47])box(p,.49*s,h,.04,.034,h<1?.56:1.32,.04,enamel)
 }
 for(let h of [.18,.74,.81,2.13])box(p,0,h,.04,1,.04,.04,enamel)
 box(p,0,2.34,.07,1.45,.125,.19,enamel)
 box(p,0,.015,.05,1.28,.03,.25,trim)
 for(let h of [.27,1.84])rod(p,[-.59,h,.053],[-.59,h+.12,.053],.016,steel)
 box(p,.49,.97,.072,.077,.235,.04,steel)
 rod(p,[.49,1.02,.09],[.49,1.02,.157],.019,iron)
 rod(p,[.49,1.02,.157],[.335,1.02,.157],.019,iron)
 egg(p,.49,.92,.097,.011,.021,.006,coal)
 plaque(p,end?'04   •   ПРОЦЕДУРНАЯ':'Кабинет 0'+n,end?.94:.73,1.62,.055)
 }
 for(let s of [-1,1]){
 const wall=group(g,s*2.25,0,0);wall.rotation.y=-s*pi/2
 function bay(a,b){
 let x=(a+b)/2,w=b-a
 box(wall,x,.71,-.052,w,1.42,.105,green)
 box(wall,x,2.21,-.055,w,1.58,.105,cream)
 box(wall,x,.064,.03,w,.128,.071,trim)
 box(wall,x,1.42,.003,w,.014,.012,0x456657)
 }
 let start=-8
 for(let j=0;j<4;j++){
 const x=(s>0?-5.4:-6)+j*3.8
 bay(start,x-.65);start=x+.65
 box(wall,x,2.67,-.056,1.3,.66,.108,cream)
 door(group(wall,x,0,0),s>0?4-j:j+1)
 box(wall,x+.87,1.25,.04,.096,.134,.05,paint);box(wall,x+.87,1.25,.076,.06,.076,.02,steel)
 box(wall,x+.87,.32,.045,.13,.09,.04,paint)
 for(let dx of [-.022,.022])egg(wall,x+.87+dx,.32,.068,.008,.008,.005,coal)
 }
 bay(start,8)
 box(wall,0,2.88,.038,16,.059,.074,paint)
 for(let x of [-6.6,3.52,7.27]){
 for(let dx of [-.05,.05]){
 rod(wall,[x+dx,0,.09],[x+dx,3,.09],.033,paint)
 for(let y of [.23,1.72,2.75])rod(wall,[x+dx,y,.09],[x+dx,y+.055,.09],.041,steel)
 }}
 for(let z of [-3.6,3.95]){
 let rad=group(wall,z,0,.103)
 for(let y of [.21,.66])rod(rad,[-.69,y,0],[.69,y,0],.035,paint)
 for(let i=-5;i<=5;i++){
 let x=i*.104
 box(rad,x,.44,0,.078,.44,.144,paint)
 for(let y of [.22,.66])egg(rad,x,y,0,.042,.058,.072,paint)
 }
 rod(rad,[.68,.64,0],[.68,.77,0],.022,steel);egg(rad,.68,.77,0,.063,.023,.063,red)
 shadow(wall,z,.17,1.91,.54)
 }
 for(let j=0;j<5;j++){
 const poster=j===0&&s<0
 const art=tex(painted(c=>{
 c.fillStyle='#efe0b7';c.fillRect(0,0,512,512)
 c.fillStyle='#9f3522';c.font='bold 59px serif';c.textAlign='center'
 c.fillText(poster?'МОЙТЕ РУКИ':j===2?'ПРИВИВКИ':'',256,73,475)
 const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 dot(385,151,53,'#eda52a')
 if(poster){dot(163,221,94,'#503c2f');dot(201,226,76,'#dd9b62');dot(239,221,9,'#301910');dot(156,393,107,'#b64430');c.fillStyle='#5e9694';c.fillRect(239,357,253,93);c.fillRect(423,240,18,139);c.fillRect(348,240,92,23);dot(334,340,36,'#dfa06a')}
 else if(j===2){for(let k=0;k<14;k++){c.fillStyle='#413722';c.fillRect(52,176+k*21,275+rand()*122,6)}}
 else if(j===3||j===1&&s>0){
 c.fillStyle='#be6041';c.beginPath();c.moveTo(187,307);c.lineTo(237,88);c.lineTo(333,307);c.fill();dot(249,231,28,'#9cc8ce')
 for(let x of [203,246,289]){c.fillStyle='#d99526';c.fillRect(x,316,22,82+rand()*74)}
 }else if(j===4){
 dot(234,293,109,'#9b7952');dot(166,181,49,'#9b7952');dot(313,181,51,'#9b7952');for(let x of [204,272])dot(x,273,10,'#392b23');dot(236,315,14,'#413827')
 }else{c.strokeStyle='#446952';c.lineWidth=11;c.strokeRect(114,251,245,184);c.beginPath();c.moveTo(76,253);c.lineTo(220,108);c.lineTo(389,255);c.stroke();c.strokeRect(170,307,70,69)}
 }))
 const x=s<0?[-4.68,-3.93,-1.16,.22,4.36][j]:[5.06,4.36,1.1,-.38,-4.42][j]
 plane(wall,x,1.94+(j%2)*.33,.019,poster?.74:.46,poster?.91:.42,art).rotation.z=.04*sin(j+1)
 box(wall,x,2.12+(j%2)*.33+(poster?.25:0),.026,.146,.048,.005,0xbfb28d)
 }
 }
 for(let z of [-8,8]){
 const end=group(g,0,0,z);if(z>0)end.rotation.y=pi
 box(end,0,.71,-.062,4.5,1.42,.12,green);box(end,0,2.21,-.062,4.5,1.58,.12,cream)
 if(z<0)door(end,4,true)
 }
 for(let i=0;i<5;i++){
 const x=i%2?-1.42:1.42,z=4.8-i*2.73,b=group(g,x,0,z)
 b.rotation.y=x<0?pi/2:-pi/2
 for(let k=0;k<5;k++)box(b,0,.306,-.23+k*.091,1.38,.04,.086,wood)
 for(let k=0;k<4;k++)box(b,0,.438+k*.104,-.282,1.38,.1,.041,wood)
 for(let s of [-.56,.56]){
 for(let a of [-.308,.14])box(b,s,a<0?.396:.145,a,.042,a<0?.792:.29,.043,metal)
 box(b,s,.276,-.07,.05,.04,.49,metal)
 for(let k=0;k<4;k++)egg(b,s,.438+k*.104,-.257,.013,.013,.01,steel)
 }
 shadow(b,0,-.08,2.06,1.1)
 }
 for(let s of [-1,1]){
 const c=group(g,s*1.53,0,-7.56)
 box(c,0,1,-.29,.94,2,.07,paint)
 box(c,0,.38,0,.94,.76,.62,paint)
 for(let x of [-.45,0,.45])box(c,x,1.04,.308,.038,2.08,.04,paint)
 for(let y of [.78,1.18,1.58,2.04]){
 box(c,0,y,0,.94,.046,.64,paint)
 if(y<2)for(let k=0;k<6;k++){
 let x=k*.136-.34
 if(k%3)box(c,x,y+.126,.084,.105,.2,.125,[white,teal,0xe3b863][(k+y*100|0)%3])
 else{rod(c,[x,y+.03,.1],[x,y+.19,.1],.049,0x894327);box(c,x,y+.2,.1,.07,.032,.07,white)}
 }}
 box(c,0,1.4,.29,.88,1.21,.012,new T.MeshStandardMaterial({transparent:true,opacity:.2,color:0xbad6cc,roughness:.17}))
 for(let x of [-.08,.08])for(let y of [.55,1.26])box(c,x,y,.36,.025,.17,.036,steel)
 rod(c,[0,2.07,0],[0,2.32,0],.092,0x8e4828,.144)
 for(let k=0;k<13;k++)egg(c,.123*sin(k),2.43+.06*sin(8*k),.105*cos(k),.051,.18,.036,0x486136).rotation.z=sin(k)*1.24
 shadow(c,0,0,1.66,1.24)
 }
 const clock=group(g,0,2.69,-7.88)
 rod(clock,[0,0,0],[0,0,.065],.229,metal);rod(clock,[0,0,.065],[0,0,.073],.206,white)
 for(let k=0;k<12;k++)box(clock,.174*sin(k*pi/6),.174*cos(k*pi/6),.08,.009,.033,.009,metal).rotation.z=-k*pi/6
 box(clock,0,.08,.096,.015,.174,.012,coal);box(clock,.05,0,.096,.115,.014,.012,red)
 const spill=painted(c=>{
 const radial=c.createRadialGradient(256,256,2,256,256,252)
 radial.addColorStop(0,'#ffd9a633');radial.addColorStop(.55,'#ffdea10f');radial.addColorStop(1,'#ffbb7500');c.fillStyle=radial;c.fillRect(0,0,512,512)
 })
 const fade=new T.MeshBasicMaterial({map:spill,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.32})
 for(let i=0;i<4;i++){
 let z=5.6-i*3.85,p=group(g,0,2.89,z),col=[0xffcf98,0xffddaf,0xffeed5,0xd4e7e9][i]
 flat(g,0,.004,z,2.8,3.85,fade)
 box(p,0,.044,0,.54,.128,1.46,steel)
 box(p,0,-.021,0,.484,.015,1.4,paint)
 const neon=glow(col)
 for(let x of [-.16,-.054,.054,.16])rod(p,[x,-.058,-.65],[x,-.058,.65],.021,neon)
 for(let j=-7;j<=7;j++)box(p,0,-.083,j*.095,.5,.018,.012,steel)
 let light=new T.PointLight(col,7.7,4.68,1.78);light.position.y=-.67;p.add(light)
 }
 box(g,-2.14,.033,2.2,.09,.025,1.14,glow(0xffac50))
 const gap=new T.PointLight(0xff9439,1.13,1.52,1.76);gap.position.set(-2.01,.14,2.2);g.add(gap)
}
