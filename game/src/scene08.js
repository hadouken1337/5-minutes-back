// Shared, lazy-loaded upholstery and clothing patterns. Preserve animated parents.
let wardrobe08
function fit08(parent,name){
 if(!wardrobe08){
  wardrobe08={}
  loadFlatGLB47(null,null,atob("@@scene08.glb@@"),wardrobe08)
 }
 const set=wardrobe08[name].clone()
 parent.add(set)
 return set
}
function ceiling08(){
 fit08(home,'vault')
 const bulb=new T.PointLight(0xffcd95,4.7,5.75,1.8)
 bulb.position.set(.03,2.14,-.12);home.add(bulb)
 const bounce=new T.PointLight(0xffe2c3,1.63,4.9)
 bounce.position.set(-.41,1.46,-1.23);home.add(bounce)
 const names=canvas2(512,1024)
 names.fillStyle='#291e16';names.font='bold italic 64px Arial'
 ;['Гусь','Костян','Саня','Дэк','Пеп','Серёга','Андрюха','Нагец','Зёма','Мишаня'].forEach((n,i)=>{
 names.fillText(n,23+5*sin(i),78+i*94)
 })
 const map=new T.CanvasTexture(names.canvas);map.colorSpace=T.SRGBColorSpace
 const list=mesh(home,new T.PlaneGeometry(.403,.812),new T.MeshStandardMaterial({map,transparent:true,depthWrite:false}),-.832,1.77,-2.983)
 list.rotation.z=.027
 const side=new T.PointLight(0xffc48c,1.95,3.8)
 side.position.set(-1.28,1.82,1.19);home.add(side)
 const amber=new T.PointLight(0xffd5a5,1.32,3.6)
 amber.position.set(1.13,1.78,-.31);home.add(amber)
}
function cutSleeve08(parent,material,a,b,c,width=.08,end=.048){
 const A=new T.Vector3(...a),B=new T.Vector3(...b),C=new T.Vector3(...c)
 const curve=new T.CatmullRomCurve3([A.clone().lerp(B,-.205),A,A.clone().lerp(B,.75),B,B.clone().lerp(C,.27),C])
 const frames=curve.computeFrenetFrames(44,false)
 const m=material.clone();m.side=T.DoubleSide
 return patch3(parent,m,28,44,(u,t,i)=>{
 const f=u*2*Math.PI,h=cos(f),s=sin(f)
 const r=(width+(end-width)*t+.008*sin(77*t+h*2)*Math.exp(-((t-.58)**2)*72)+.0022*sin(5*f+12*t)+.002*sin(100*t+2*s)*t)*Math.sqrt(1-Math.max(0,1-t/.135)**2)
 const v=curve.getPointAt(t).addScaledVector(frames.normals[i],h*r).addScaledVector(frames.binormals[i],s*r)
 if(parent===home||parent.parent===home&&a[1]>1){
  const k=Math.max(0,1-t/.24)
  v.x+=Math.sign(.71-a[0])*.038*k*k;v.y-=.012*k
 }
 return [...v.toArray(),u,t*1.52]
 })
}
function bun08(head,ribbon,rand){
 const tau=2*Math.PI
 // A wrapped double coil with a narrow tied base and separate fine flyaways.
 const band=mesh(head,new T.TorusGeometry(.034,.006,9,36),0x140e0b,0,.133,-.012)
 band.rotation.x=Math.PI/2
 for(let i=0;i<420;i++){
 const a=tau*i/420,q=rand()*.007
 ribbon((t,w)=>{
 const b=a+w+3.45*t,r=.027+.019*sin(t*Math.PI)+q-.021*t**5+.004*cos(3*b+t*7)
 return [r*sin(b),.125+.061*t+.004*sin(b*2+t*4),-.012+r*.85*cos(b)]
 },.034,.028+.058*rand())
 }
 for(let i=0;i<120;i++){
 const a=i*tau/120
 ribbon((t,w)=>{const r=.041*(1-t),b=a+w+1.35*t
 return [r*sin(b),.179+.009*sin(t*3.14),-.012+r*cos(b)]},.045,.045+rand()*.04)
 }
 for(let i=0;i<18;i++){
 const a=rand()*tau
 ribbon((t,w)=>[(.026+t*.023)*sin(a+w),.129+.012*sin(t*4),-.012+(.026+t*.023)*cos(a+w)],.012,.045)
 }
}
