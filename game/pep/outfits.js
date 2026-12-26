// Garments follow the imported joints. The original faces retain their atlas and UVs.
function dress9(i,body,limbs){
 if(i===4)return
 const short=[1,3,6].includes(i),skin=plain(0xb67e62)
 const dye=[0,0x652e1c,0x292a30,0x1d1b20,0,0x171820,0xfffcf4][i]
 const shirt=tex('cotton',dye,2,2),pants=tex('cotton',[0,0x2858a1,0x46618a,0x272731,0,0x323441,0x222127][i],2,2)
 const blank=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([],3))
 body.geometry=blank
 const shoulder=i===5?.222:.203
 const torso=[[-.115,.168,.104],[-.044,.182,.123],[-.018,.179,.124],[.001,.187,.134],[.021,.18,.124],[.045,.186,.131],[.133,.182,.13],[.257,.18,.132],[.354,.193,.144],[.417,shoulder,.135],[.463,shoulder,.11],[.489,.174,.095],[.508,.105,.082],[.515,.078,.073]]
 tailor(body,torso,shirt)

 tailor(body,[[.496,.104,.085],[.509,.099,.085],[.524,.083,.078]],shirt)
 egg(body,0,-.071,0,.177,.095,.123,pants)
 if(i===2){
 egg(body,0,.465,-.114,.176,.118,.098,shirt)
 for(const s of [-1,1])rod(body,[.043*s,.493,.086],[.057*s,.308,.146],.0035,0xbfb9ad)
 }
 if(i===3){
 const chain=new T.MeshStandardMaterial({color:0xc2bdb2,metalness:.39,roughness:.27})
 for(let k=0;k<29;k++){let a=k/28-.5;egg(body,.186*a,.398+.364*a*a,.15-.208*a*a,.0048,.006,.0044,chain)}
 }
 if(i===1){
 // Screen print, following the curvature of the chest.
 const badge=tex(painted((c)=>{
 const oval=(x,y,w,h,t)=>{c.fillStyle=t;c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);c.fill()}
 for(let s of [-1,1]){
 oval(256+s*141,109,66,68,'#b58653');oval(256+s*141,109,46,46,'#371d11')
 }
 oval(256,246,188,193,'#b48a51')
 for(let j=0;j<68;j++){
 let a=j*2*pi/68
 oval(256+164*cos(a),245+168*sin(a),23+5*cos(17*a),26+6*sin(9*a),j%3?'#a16a38':'#bf9057')
 }
 oval(256,239,160,169,'#673719')
 for(let s of [-1,1]){
 oval(256+s*78,190,57,38,'#956336');oval(256+s*71,208,32,25,'#27170e')
 oval(256+s*67,206,11,10,'#edca85');oval(256+s*67,206,6,9,'#17100b')
 oval(256+s*42,314,63,76,'#d7ad72')
 }
 oval(256,276,66,43,'#22150e');oval(246,260,32,7,'#705341')
 oval(256,354,55,14,'#291810');oval(256,343,52,13,'#c89b5b')
 }))
 badge.transparent=true;badge.depthWrite=false
 patch3(body,badge,32,16,(u,v)=>{let a=(u-.5)*1.62;return [.193*sin(a),.105+.295*v,(.135+.014*v)*cos(a)+.002]})
 }
 for(const {arm,lower,leg,shin,foot,s} of limbs){
 for(let joint of [arm,lower,leg,shin,foot])joint.geometry=blank
 lower.children.filter(o=>o.isMesh&&!o.name).forEach(o=>o.material=short?skin:shirt)
 const L=-lower.position.y,H=-lower.getObjectByName(s===1?'HandL':'HandR').position.y
 const axis=(y,len,end)=>-y/len*end
 function segment(o,rows,len,to,m){
 tailor(o,rows.map(([y,w,d])=>[y,w,d,axis(y,len,to.z),axis(y,len,to.x)]),m)
 }
 egg(arm,0,.001,0,.075,.078,.079,shirt)
 if(short)segment(arm,[[-L,.045,.047],[-L*.64,.059,.059],[-.09,.064,.064]],L,lower.position,skin)
 const hem=short?-.145:-L
 segment(arm,[[hem,.071,.071],[hem+.009,.075,.075],[hem+.022,.072,.072],[-.075,.078,.076],[0,.077,.076],[.032,.063,.058]],L,lower.position,shirt)
 segment(lower,[[-H,.035,.034],[-H+.027,.04,.039],[-H*.43,.049,.048],[-.05,.057,.055],[0,.047,.047]],H,lower.children[0].position,short?skin:shirt)
 const l=-shin.position.y,k=-foot.position.y
 segment(leg,[[-l,.072,.074],[-l+.05,.08,.08],[-l*.48,.087,.089],[-.034,.095,.102],[.039,.089,.092]],l,shin.position,pants)
 segment(shin,[[-k,.053,.056],[-k+.023,.055,.058],[-k+.035,.065,.067],[-k+.063,.06,.066],[-k*.55,.074,.076],[-.048,.076,.075],[.005,.074,.074]],k,foot.position,pants)
 if(i===1){
 for(let x of [-.006,.006]){
 rod(leg,[s*.093+x,0,0],[shin.position.x+s*.073+x,-l,shin.position.z],.003,0xb7d3ea)
 rod(shin,[s*.073+x,0,0],[s*.062+x,-k+.04,0],.003,0xb7d3ea)
 }
 const sock=tex('cotton',0x121319)
 rod(foot,[0,.02,0],[0,-.117,.01],.048,sock)
 egg(foot,0,-.113,.052,.059,.051,.127,sock)
 egg(foot,0,-.161,.049,.072,.021,.154,0x151619)
 patch3(foot,plain(0x394765),16,2,(u,v)=>[.069*cos(pi*u),-.145+.087*sin(pi*u),.062+.069*v])
 }else{
 egg(foot,0,-.084,.038,.071,.079,.133,i===3?white:coal)
 egg(foot,0,-.145,.044,.074,.024,.142,0x3e3a34)
 }
 }
}
