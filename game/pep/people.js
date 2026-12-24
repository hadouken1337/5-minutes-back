const turn=0,names=['Миша','Пеп','Гусь','Дэк','Костян','Саня','Андрюха','Девушка']
function originalHead(body){
 const h=group(body),mat=tex('face');mat.map.flipY=false
 // Preserve basement portrait coordinates, including its original ear and cheek profile.
 const c=canvas2(1024,512),img=new Image(),skin=tex(new T.CanvasTexture(c.canvas))
 img.onload=()=>{
 let tmp=canvas2(160,200);tmp.drawImage(img,0,0);let raw=tmp.getImageData(0,0,160,200).data,out=c.createImageData(1024,512)
 for(let j=0;j<512;j++)for(let i=0;i<1024;i++){
 let a=(i/1023-.5)*2*pi,y=1704-306*j/511,[,[u,v],side,U,W]=pointHead(y,a),e=Math.hypot(U,W)
 let mix=T.MathUtils.smoothstep(side,.21,.76)*T.MathUtils.smoothstep(v,.16,.27)*(1-T.MathUtils.smoothstep(v,.88,.94))
 let beard=T.MathUtils.smoothstep(v+.29*Math.abs(u-.48),.765,.91),hair=1-T.MathUtils.smoothstep(v,.4+.32*(1-T.MathUtils.smoothstep(side,-.56,.12)),.48+.32*(1-T.MathUtils.smoothstep(side,-.56,.12)))
 let d=(i+j*1024)*4,n=4*(clamp(Math.round(159*u),0,159)+160*clamp(Math.round(199*v),0,199))
 for(let k=0;k<3;k++){
 let base=[177,105,78][k]*(1-.45*beard)*(1-.69*hair)
 if(e<1.1)base=[169,96,72][k]*(.79+.18*e)
 out.data[d+k]=(base*(1-mix)+raw[n+k]*mix*.94)*(1-.17*beard)+sin(i*41+j*73)*3
 }
 out.data[d+3]=255
 }
 c.putImageData(out,0,0);skin.map.needsUpdate=true
 };img.src=assets.face
 const face=patch3(h,skin,160,106,(u,v)=>{
 let [x,y,z]=pointHead(1398+306*v,(u-.5)*pi*2)[0];return [x+2.142,y-1.704,z+1.88]})
 const pos=face.geometry.attributes.position,rest=pos.clone()
 h.userData.speak=v=>{
 for(let j=0;j<pos.count;j++){let y=rest.getY(j);if(y<-.048&&rest.getZ(j)>.035)pos.setY(j,y-v*.007*Math.exp(-(((y+.069)/.029)**2)))}
 pos.needsUpdate=true}
 return h
}
function man(i){
 const g=group(stuff),body=group(g),name=names[i].toLowerCase(),shirt=tex('cotton',[0,0x572d1c,0x242329,0x212026,0x839caf,0x1e1e21,0xfffcf4][i]),pants=tex('cotton',[0,0x20428a,0x3e5981,0x232226,0x37363c,0x273047,0x1d1c20][i]),skin=plain(i===1?0xad6a50:0xc38d73)
 const width=[1,1.14,.94,.98,.93,1.22,1.12][i]
 const h=i===1?originalHead(body):portrait3(body,false,i===6?4:false,name)
 h.position.set(0,.747,.023)
 if(i===6)h.userData.fitNeck()
 if(i===4)h.scale.set(.98,1.12,1)
 if(i===5||i===6)h.scale.multiplyScalar(1.07)
 if(i!==6)rod(body,[0,.501,0],[0,.703,.022],.076,i===5?shirt:skin,.06)
 if(i===4||i===6){
 for(let s of [-1,1]){
 const frame=mesh(h,new T.TorusGeometry(.032,.0025,8,36),coal,.037*s,.001,.097);frame.scale.y=.74
 rod(h,[.069*s,.006,.097],[.081*s,-.001,-.017],.0023,coal)
 }
 rod(h,[-.008,.005,.098],[.008,.005,.098],.002,coal)
 }
 const chest=group(body);chest.scale.x=width
 tailor(chest,[[-.024,.185,.125],[.057,.195,.133],[.072,.189,.128],[.094,.194,.134],[.21,i===5?.163:.19,i===6?.153:.135],[.339,.194,.145],[.419,.216,.134],[.484,.211,.116],[.522,.157,.087],[.54,.07,.07]],shirt)
 egg(body,0,.005,0,.187,.109,.123,pants)
 if(i===1){
 let bear=tex('одежда пепа');bear.map.repeat.set(.48,.69);bear.map.offset.set(.26,.13)
 patch3(chest,bear,28,12,(u,v)=>{let a=(u-.5)*1.46;return [.201*sin(a),.083+.374*v,(.141+.011*sin(v*pi))*cos(a)]})
 }
 if(i===2){egg(body,0,.493,-.103,.179,.116,.117,shirt);for(let s of [-1,1])rod(body,[s*.04,.49,.103],[s*.055,.319,.149],.004,iron)}
 if(i===3)for(let k=0;k<38;k++){let a=k/37;egg(body,.18*(a-.5),.44+.08*(2*a-1)**2,.152-.069*(2*a-1)**2,.004,.006,.004,0xc3c4c7)}
 if(i===4){for(let s of [-1,1])box(body,s*.052,.497,.089,.073,.093,.017,shirt).rotation.z=s*.48;for(let j=0;j<5;j++)egg(body,0,.115+j*.077,.148,.005,.005,.005,white);rod(body,[0,.041,0],[0,.08,0],.18,coal).scale.z=.76}
 const phones=group(h)
 for(let s of [-1,1])egg(phones,s*.098,-.018,0,.032,.057,.046,coal)
 mesh(phones,new T.TorusGeometry(.103,.012,8,32,pi),coal,0,.01,0).scale.y=1.34
 const limbs=[],mobile=group(body,.126,.315,.38)
 box(mobile,0,0,0,.081,.151,.012,coal);plane(mobile,0,0,-.007,.071,.138,glow(0xb4def7),pi)
 for(let s of [-1,1]){
 let arm=group(body,s*.204*width,.44,0),lower=group(arm,0,-.282,0),hand=group(lower,0,-.255,0)
 const short=[1,3,6].includes(i)
 egg(arm,0,0,0,.078,.073,.081,shirt)
 tailor(arm,[[-.294,.056,.057],[-.262,.062,.061],[-.166,.072,.072],[-.145,.077,.075],[-.043,.08,.08],[.017,.071,.073]],short?skin:shirt)
 if(short)rod(arm,[0,.005,0],[0,-.165,0],.084,shirt,.078)
 egg(lower,0,0,0,.059,.059,.059,short?skin:shirt)
 tailor(lower,[[-.26,.04,.04],[-.226,.042,.044],[-.211,.047,.046],[-.109,.061,.059],[-.022,.058,.057],[.022,.048,.045]],short?skin:shirt)
 egg(hand,0,-.029,0,.045,.066,.027,skin)
 for(let j=0;j<4;j++)egg(hand,(j-1.5)*.021,-.088,.009,.011,.036+.008*sin(j),.012,skin)
 egg(hand,-s*.039,-.042,.016,.014,.042,.015,skin).rotation.z=-s*.36
 let leg=group(body,s*.098,0,0),shin=group(leg,0,-.43,0)
 tailor(leg,[[-.45,.081,.08],[-.389,.087,.089],[-.33,.084,.085],[-.11,.1,.11],[.02,.089,.095]],pants)
 egg(shin,0,0,0,.083,.084,.084,pants)
 tailor(shin,[[-.424,.063,.071],[-.388,.076,.067],[-.364,.07,.069],[-.329,.077,.078],[-.13,.084,.085],[.01,.076,.082]],pants)
 egg(shin,0,-.451,.051,.069,.061,.145,[3,4].includes(i)?white:coal)
 limbs.push({arm,lower,leg,shin,hand,s})
 }
 g.userData={h,body,phones,mobile,limbs,i,pose:'sit'}
 g.visible=false
 return g
}
const actors=names.slice(1,7).map((_,i)=>man(i+1)),host=actors[0]
function place(g,x,z,a,pose='sit'){g.visible=true;g.position.set(x,0,z);g.rotation.y=a;g.userData.pose=pose}
function animateMan(g,t,voice){
 const {h,body,phones,mobile,limbs,i,pose}=g.userData,up=pose==='up',play=pose==='play',talk=voice===i
 const typing=play&&t>freezeEnd,shoot=i===2&&phoneEnd>t
 body.position.y=(up?.942:.566)+.003*sin(t*2+i)
 phones.visible=play;mobile.visible=shoot
 let to=cam.position.clone().sub(g.position)
 let delta=Math.atan2(to.x,to.z)-g.rotation.y
 h.rotation.y=play&&!talk?.06*sin(t):clamp(Math.atan2(sin(delta),cos(delta)),-.78,.78)*(talk||to.length()<1.6?.9:.4)+.065*sin(t+i)
 h.rotation.x=(play?.093:up?0:.19)+.034*sin(t*1.35+i)+(talk?.041*sin(t*15):0)
 h.userData.speak(talk?Math.abs(sin(t*16))*.81:0)
 if(i===6)h.userData.fitNeck()
 for(let {arm,lower,leg,shin,s} of limbs){
 leg.rotation.set(up?0:-1.45,up?0:s*.113,0,'YXZ');shin.rotation.x=up?0:1.55
 arm.rotation.x=up?-.09:shoot&&s>0?-.95:play?-.56:-.32
 arm.rotation.z=s*.102
 lower.rotation.x=up?-.16:shoot&&s>0?-1.34:play?-1.22:-1.02
 lower.rotation.z=up?0:-s*.39
 if(typing){lower.rotation.x+=.029*sin(t*31+s);if(t<slamEnd)lower.rotation.x-=.55*Math.abs(sin((slamEnd-t)*7))}
 }
}
place(host,4.43,4.55,0,'play')
const monster=group(host.userData.body);monster.visible=false
egg(monster,0,.21,.06,.353,.34,.245,0xbc8068)
box(monster,0,.21,.29,.357,.513,.034,tex('cotton',0x783c28))
mesh(monster,new T.TorusGeometry(.129,.021,12,30,4.5),iron,.33,.278,.34)
const fist=group(cam,.16,-.19,-.37)
rod(fist,[0,-.16,.24],[0,0,0],.054,0xc18a6b,.04)
egg(fist,0,0,0,.056,.046,.069,0xc18a6b)
const cig=group(fist);rod(cig,[0,0,0],[-.105,.02,-.038],.006,white);egg(cig,-.103,.02,-.038,.007,.008,.006,glow(0xff6a28))
const gun=group(fist);box(gun,0,.042,0,.037,.119,.052,dark);box(gun,0,.115,-.069,.044,.053,.212,0x363438);rod(gun,[0,.1,0],[0,.1,-.078],.043,iron)
fist.visible=false
