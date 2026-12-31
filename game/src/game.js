
const $=s=>document.getElementById(s),c=$('screen3d'),gl=c.getContext('webgl2',{antialias:true,alpha:false}),panel=$('panel')
if(!gl){panel.textContent='Включи аппаратное ускорение в Chrome или Edge и перезапусти браузер.';throw Error('WebGL2')}
const photo='data:image/jpeg;base64,@@pep.jpg@@',caption='В этом месте бывали самые культовые личности, даже сам Адо.....'
const pepShift=back47||globalThis.location?.hash==='#dacha'||globalThis.location?.pathname?.endsWith('/Dacha-Retro05.html')?1.06:0
const vertexShader=`
layout(location=0) in vec3 position;
layout(location=1) in vec3 norm;
layout(location=2) in vec3 color;
layout(location=3) in float kind;
layout(location=4) in vec2 uv;
uniform vec3 eye,right,up,look;
uniform float draw,offer,say,aspect,t,headYaw,lift,clockSec;
out vec3 p,n,col;out float k;out vec2 st;
void main(){
 p=position;n=norm;col=color;k=kind;st=uv;
 if(kind>=80.&&kind<100.){
 vec3 q=p+vec3(54.,-63.,0.)*(1.-lift);
 float z=65.-q.z;
 gl_Position=vec4(q.x*1.48/aspect,q.y*1.48,z-6.,z);return;
 }
 if(kind>=100.&&kind<200.){
 k=kind-100.;
 if(kind==118.){
 if(offer<.001){gl_Position=vec4(2.,2.,2.,1.);return;}
 k=4.;
 }
 vec3 axis=vec3(.896,0.,-.444);
 vec3 elbow=vec3(-1.862+${pepShift.toFixed(2)},1.165,-2.008);
 vec3 shoulder=vec3(-1.91+${pepShift.toFixed(2)},1.451,-2.009);
 for(int j=0;j<2;j++){
 vec3 joint=j==0?elbow:shoulder;
 float angle=-offer*(j==0?1.13*(1.-smoothstep(1.105,1.245,position.y)):.48*(1.-smoothstep(1.37,1.515,position.y)));
 vec3 d=p-joint;
 float c=cos(angle),b=sin(angle);
 p=joint+d*c+cross(axis,d)*b+axis*dot(axis,d)*(1.-c);
 n=n*c+cross(axis,n)*b+axis*dot(axis,n)*(1.-c);
 }
 p.y+=.004*sin(t*1.52)*smoothstep(.85,1.48,position.y);
 }
 if(kind>=20.&&kind<72.){
 float a=.19+(1.-lift)*.71;
 mat2 rotate=mat2(cos(a),sin(a),-sin(a),cos(a));
 vec3 q=position;
 q.xy=rotate*q.xy;n.xy=rotate*n.xy;
 q.y-=4.+(1.-lift)*126.;
 float z=87.-q.z;
 gl_Position=vec4(q.x*1.48/aspect,q.y*1.48,z-6.,z);
 return;
 }
 if(kind==4.||kind==9.||(kind>=12.&&kind<=15.)){
 if(kind==9.||kind==12.||(kind==14.&&position.y>1.585)){
 vec2 pivot=vec2(-2.134+${pepShift.toFixed(2)},-1.907);
 if(kind==9.)p.y-=say*.006*(1.-smoothstep(1.628,1.653,p.y))*smoothstep(1.57,1.619,p.y)*smoothstep(.52,.96,col.r);
 float forwardDepth=dot(p.xz-pivot,vec2(.444,.896));
 float jaw=smoothstep(.047,.075,forwardDepth);
 float a=headYaw*max(jaw,smoothstep(1.551,1.603,p.y));
 mat2 rot=mat2(cos(a),-sin(a),sin(a),cos(a));
 p.xz=pivot+rot*(p.xz-pivot);n.xz=rot*n.xz;
 }
 float breathe=sin(t*1.52)*smoothstep(.85,1.48,p.y);
 p.y+=.004*breathe;p.z+=.002*breathe;
 }
 if(kind==19.){
 float phase=position.x*13.+position.z*7.;
 p+=vec3(.09*sin(phase+t*.38),.155*cos(phase+t*.27),.062*sin(phase+t*.22));
 p+=(right*(uv.x-.5)+up*(uv.y-.5))*.006;
 }
 vec3 d=p-eye;float z=dot(d,look);
 gl_Position=vec4(dot(d,right)*1.48/aspect,dot(d,up)*1.48,z*1.004-.071,z);
}`
const fragmentShader=`
precision highp float;precision highp int;
in vec3 p,n,col;in float k;in vec2 st;
uniform vec3 eye,look;
uniform float draw,say,offer,clockSec,low,light,done,focus,t,found;
uniform sampler2D portrait,contactMap,wallsAO,surfaces,details,faceMap,ghost;
uniform float bright,sceneRound;
float soft08(vec2 d,vec2 span){
 vec2 q=abs(d)/span;
 return 1.-smoothstep(.42,1.18,dot(q,q));
}
out vec4 outColor;
float hash(vec2 v){vec3 a=fract(v.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 v){vec2 b=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(hash(b),hash(b+vec2(1,0)),f.x),mix(hash(b+vec2(0,1)),hash(b+1.),f.x),f.y);}
void main(){
 int m=int(k+.5);
 if(m>=200){
 vec3 N=normalize(n),V=normalize(eye-p);
 if(dot(V,N)<0.)N=-N;
 vec2 v=abs(N.y)>.65?p.xz:(abs(N.x)>.65?p.zy:p.xy);
 vec2 q=fract(v*.41);
 vec3 scan=texture(surfaces,vec2(.004,.504)+q*.492).rgb;
 float stain=dot(scan,vec3(.29,.56,.15));
 float grain=noise(v*176.),dust=noise(v*19.),soilPatch=noise(v*2.9);
 float wear=.48*soilPatch+.23*dust+.19*grain+.1*noise(v*67.);
 vec3 C=col;
 float shine=.014,ao=1.;
 if(m==200||m==203){
 C=mix(vec3(.48,.445,.57),vec3(.64,.756,.674),smoothstep(1.514,1.52,p.y+.007*(dust-.5)));
 if(m==203&&p.y<1.516){
 vec2 b=vec2(v.x/.27+.5*mod(floor(v.y/.19),2.),v.y/.19);
 vec2 edge=min(fract(b),1.-fract(b));
 C*=.58+.42*smoothstep(.002,.021,min(edge.x,edge.y));
 shine=.068;
 }
 C*=.68+.54*stain;
 C=mix(C,vec3(.45,.326,.244),smoothstep(.72,.80,wear+.1*(1.-smoothstep(.0,.4,p.y))));
 C*=.64+.36*smoothstep(.01,.28,p.y);
 ao*=.53+.47*smoothstep(0.,.39,3.-p.y);
 }
 if(m==201){
 vec2 cell=floor(v/.175);
 vec2 f=fract(v/.175+.006*(dust-.5));
 vec2 e=min(f,1.-f);
 float grout=min(e.x,e.y),h=hash(cell);
 C=mix(vec3(.555,.314,.248),vec3(.79,.681,.553),mod(cell.x+cell.y,2.))*(.77+.32*h);
 C*=.47+.53*smoothstep(.006,.027,grout);
 C*=.48+.85*stain+.18*grain;
 C*=1.-.49*smoothstep(.62,.805,wear);
 shine=.115*smoothstep(.012,.03,grout);
 ao*=.29+.71*smoothstep(0.,.32,abs(p.x+1.12)+max(0.,p.z-.8));
 if(p.x>2.15)ao*=.37+.63*smoothstep(0.,.84,1.4-p.z);
 }
 if(m==202)C=texture(details,vec2(.51,.008)+q*.48).rgb*.88;
 if(m==204||m==207||m==208){
 C*=.785+.32*stain+.085*grain;
 float damage=wear+.048*noise(v*48.)+(m==207?.128:.025);
 if(m==207&&p.x>4.7)damage+=.17*(1.-smoothstep(.0,.33,p.y))+.12*(1.-smoothstep(.0,.3,length(p.zy-vec2(-.64,1.1))));
 C=mix(C,vec3(.32,.177,.092),smoothstep(.79,.848,damage));
 shine=m==208?.21:.045;
 }
 if(m==205){C*=.46+texture(surfaces,vec2(.51)+q*.48).rgb;shine=.32;}
 bool entry=p.x>2.;
 vec3 L=vec3(-.53,2.82,-.25)-p;
 vec3 W=(entry?vec3(2.16,1.96,-2.61):vec3(.35,1.87,-2.74))-p;
 float d=length(W);
 float windowLight=(.31+.69*max(dot(N,normalize(W)),0.))/(1.+.27*d*d);
 float bulb=(.34+.66*max(dot(N,normalize(L)),0.))/(1.+.45*dot(L,L));
 float corners=entry?min(min(4.65-p.x,p.x-2.15),min(1.4-p.z,p.z+3.4)):min(min(1.9-p.x,p.x+2.65),min(p.z+2.7,2.4-p.z));
 if(p.y<.03||p.y>2.98)ao*=.38+.62*smoothstep(.0,.52,abs(corners));
 if(p.x< -1.18&&p.y<2.18)ao*=.29;
 if(m==200||m==203){
 float end=abs(N.x)>.5?min(abs(p.z+2.7),abs(p.z-1.4)):min(abs(p.x-1.9),abs(p.x-4.65));
 ao*=.56+.44*smoothstep(.0,.45,end);
 if(p.x>4.63&&p.z< -1.61)ao*=.37+.63*smoothstep(.76,1.03,p.y);
 if(p.z>1.38&&entry)ao*=.43+.57*smoothstep(.81,1.16,p.y);
 }
 vec3 rgb=C*(vec3(.074,.093,.132)+vec3(.33,.51,.69)*windowLight+vec3(.71,.427,.233)*bulb*(entry?.19:1.))*ao;
 rgb+=shine*ao*(vec3(.51,.73,1.)*pow(max(0.,dot(N,normalize(normalize(W)+V))),23.)+vec3(.64,.39,.19)*pow(max(0.,dot(N,normalize(normalize(L)+V))),36.));
 if(m==206){
 vec2 a=p.xy+V.xy*.16;
 float outside=.19+.35*noise(a*2.)+.07*dust;
 outside*=.61+.39*smoothstep(1.47,1.72,a.y+.15*noise(a*8.));
 rgb=vec3(.39,.64,.87)*outside*(.63+.59*stain+.083*grain);
 }
 if(m==209){
 vec3 R=reflect(-V,N);
 vec3 b=p+R*(4.65-p.x)/max(.01,R.x);
 float door=step(abs(b.z+1.08),.5)*step(b.y,2.18)*step(0.,b.y);
 rgb=mix(vec3(.063,.093,.105),vec3(.16,.154,.144)*(.67+.33*step(.045,abs(fract(b.z*2.)-.5))),door)*(.56+.72*stain);
 }
 rgb+=bright*(rgb*vec3(.69,.46,.21)+C*vec3(.16,.109,.072));if(m==210)rgb=vec3(.97,.628,.319)*(.7+.24*abs(N.y));
 float glow=length(cross(normalize(eye-vec3(-.53,2.82,-.25)),V));
 rgb+=vec3(.24,.128,.045)*exp(-23.*glow)*step(.0,dot(eye-vec3(-.53,2.82,-.25),V))*step(p.x,1.9);
 // Polished tiles pick up the window and the tungsten pendant.
 if(m==201){
  vec3 refl=reflect(-V,N);
  float spec=pow(max(0.,dot(refl,normalize(vec3(-.53,2.82,-.25)-p))),32.);
  rgb+=vec3(.17,.103,.042)*spec*(.5+stain);
  rgb+=vec3(.023,.045,.086)*pow(max(0.,dot(refl,normalize(vec3(.4,2.,-2.8)-p))),14.);
 }
 rgb*=1.-.14*smoothstep(.12,.58,1.-dot(V,-look));
 outColor=vec4((mix(vec3(dot(rgb,vec3(.2126,.7152,.0722))),rgb,.97)-.5)*1.025+.5,1.);return;
 }
 if(m==79){
 if(light>.001)discard;
 vec2 uv=st;
 vec2 e=uv-(uv.x<.46?vec2(.289,.335):vec2(.637,.322));
 float socket=1.-smoothstep(.72,1.16,length(e*vec2(13.,50.)));
 float gaze=.021*sin(1.63*t)+.014*tanh(10.*sin(2.12*t))+.012*clamp(eye.x,-1.,1.);
 uv.x-=socket*gaze;
 float lum=dot(texture(ghost,uv).rgb,vec3(.3,.55,.15));
 float mask=1.-smoothstep(.66,1.,length((st-vec2(.48,.428))*vec2(2.24,3.37)));
 vec3 dark=vec3(.012,.017,.024);
 outColor=vec4(dark+vec3(.15,.168,.184)*mask*lum*lum*(.88+.67*socket),1.);return;
 }
 if(m>=80){
 float diffuse=.57+.38*max(0.,dot(n,normalize(vec3(-.5,.75,.6))));
 vec3 tint=col*diffuse;
 if(m==82)tint=vec3(1.,.28,.042)*(.28+draw);
 if(m==80)tint+=vec3(.24,.062,.012)*draw*exp(-length(p-vec3(22.,-23.,-16.))*.059);
 outColor=vec4(tint,1.);return;
 }
 if(m>=20){
 vec3 color=col;
 if(m>=30){
 int j=(m-30)/7;
 int sec=int(clockSec);
 int parts[6]=int[6](sec/36000,sec/3600%10,sec/600%6,sec/60%10,sec/10%6,sec%10);
 int mask[10]=int[10](63,6,91,79,102,109,125,7,127,111);
 if((mask[parts[j]] & (1<<((m-30)%7)))==0)discard;
 }
 float shine=dot(n,normalize(vec3(-.25,.62,.75)));
 if(m==20)color*=.48+.38*abs(shine)+.42*pow(abs(sin(p.x*.11+p.y*.23)),5.)+.12*hash(floor(p.xy*13.));
 if(m==21||m==22)color*=(.34+.63*abs(shine))*(.92+.15*hash(floor(p.xy*7.)))*(.59+.41*smoothstep(8.,33.,abs(p.x)));
 if(m==23||m>=30)color*=.86+.04*cos(p.x*.28);
 outColor=vec4(color*vec3(1.,.904,.78),1.);return;
 }
 if(m==19){
 if(low>.5||light<.4||distance(eye,p)<.65||length(st-.5)>.49)discard;
 float glow=.28+.22*sin(t*.71+p.z*6.+p.x);
 outColor=vec4(vec3(1.,.823,.614)*glow*light,1.);return;
 }
 if((m==2&&mod(found,2.)>0.5)||(m==3&&found>1.5))discard;
 vec2 v=abs(n.y)>.6?p.xz:vec2(abs(n.z)>.6?p.x:p.z,p.y);

 // Fractured plaster, lime and painted concrete
 float broad=noise(v*1.72);
 vec2 warped=v+vec2(noise(v*4.),noise(v*5.1+23.))*.067;
 float chips=noise(warped*5.3)*.51+noise(v*19.)*.24+noise(v*47.)*.16+noise(v*112.)*.09;
 float footprint=max(length(dFdx(v)),length(dFdy(v)));
 float grain=mix(noise(v*175.),.5,smoothstep(.002,.009,footprint));
 float fines=mix(noise(v*43.+chips*.85),.5,smoothstep(.011,.033,footprint));
 // Concrete pores, joints and eroded edges. World coordinates keep texture stable.
 vec2 block=(v+.018*(chips-.5))/vec2(.59,.245);
 block.x+=.5*mod(floor(block.y),2.);
 vec2 joint=abs(fract(block)-.5);
 float width=min(.048,footprint*1.6);
 float mortar=smoothstep(.469-width,.499+width,max(joint.x,joint.y)+.043*(fines-.5));
 float wear=smoothstep(.44,.8,1.-broad*.54-.46*noise(v*1.05+9.));
 float aggregate=low>.5?grain:mix(noise(v*82.+chips*3.),.5,smoothstep(.005,.017,footprint));
 bool mapped=(m==5||m==6||m==11||m==10||m==18);
 vec2 region=vec2(0.,1.),coord=v/2.63;
 if(m==5){
 region=vec2(0.);coord=vec2((v.x+3.)/3.+(abs(n.x)>.6?.42:.31),1.-p.y/2.7);
 }else if(m==6&&p.y<.03){region=vec2(1.,0.);coord=(v+3.)/2.45;}
 else if(m==11){region=vec2(1.);coord=v/1.26;}
 else if(m==18||m==10)coord=v/.78;
 vec2 tile=1.-abs(mod(coord,2.)-1.);
 vec3 scanned=textureGrad(surfaces,.5*(region+.006+.988*tile),.494*dFdx(coord),.494*dFdy(coord)).rgb;

 if(m==6&&(p.y<.03||p.y>2.66)){
 bool soil=p.y<.03;
 vec2 q=soil?v*.41+vec2(.15,.37)+.045*(chips-.5):v*.32;
 vec2 tex=.005+.49*(1.-abs(mod(q,2.)-1.))+vec2(soil?0.:.5,0.);
 scanned=textureGrad(details,tex,.49*dFdx(q),.49*dFdy(q)).rgb;
 if(soil)scanned=mix(scanned,vec3(dot(scanned,vec3(.3,.6,.1))),.41)*1.32;
 }
 if(mapped&&((m==6&&p.y>2.66)||m==5)){
 bool roof=m==6;
 float patchiness=.36*broad+.43*chips+.14*fines+.07*aggregate;
 float cutoff=roof?.647:.716;
 float stain=smoothstep(cutoff-.045,cutoff+.047,patchiness);
 float flake=smoothstep(cutoff+.027,cutoff+.046,patchiness);
 scanned*=mix(vec3(1.),vec3(.90,.59,.36),stain);
 scanned=mix(scanned,vec3(.43,.218,.106)*(.61+.72*grain),flake*(roof?.84:.58));
 }
 float detail=.51*chips+.19*aggregate+.11*grain+.23*fines-.39*mortar*wear;
 if(m==5)detail+=.24*smoothstep(.322,.36,.72*chips+.28*broad);
 if(m==6&&p.y<.03)detail=.49*chips+.18*fines+.12*grain+.16*aggregate;
 if(mapped)detail=detail*.19+dot(scanned,vec3(.39,.81,.23));
 vec3 dp1=dFdx(p),dp2=dFdy(p);
 vec3 r1=cross(dp2,n),r2=cross(n,dp1);
 float det=dot(dp1,r1);
 vec3 grad=(dFdx(detail)*r1+dFdy(detail)*r2)*sign(det)/max(abs(det),.0000001);
 vec3 surface=n;
 if(m==5||m==6||m==10||m==11||m==17)
 surface=normalize(n-grad*(m==6?(p.y<.03?.0047:.0018):.004)*(1.-low*.5));
 float a=.47*broad+.43*chips+.1*grain;
 vec3 base=col*(.76+.46*a);
 if(m==5||m==6||m==8){
 float foot=exp(-max(0.,p.y)*3.);
 float edge=.72*chips+.28*noise(warped*2.7)+.21*(broad-.5)-.113*foot;
 float dust=.88+.09*(grain-.5)+.24*(chips-.5)+.21*broad;
 if(m==5||m==8){
 float paint=1.-smoothstep(1.34,1.35,p.y+.025*(chips-.5)+.021*(broad-.5));
 base=m==8?col:mix(vec3(.74,.698,.61),vec3(.066,.291,.284),paint);
 float threshold=m==8?.21:mix(.254,.388,paint)+.043*foot;
 threshold+=.039*paint*smoothstep(.57,.84,noise(v*vec2(1.8,4.7)))+.045*paint*exp(-abs(p.y-.68)*8.);
 if(m==5)base*=mix(vec3(1.),vec3(.79,1.07,1.17),paint);
 float runs=noise(v*vec2(13.,3.7)+.62*fines);
 base*=1.-.16*smoothstep(.33,.79,runs)*(.3+.7*wear);
 base*=.97+.1*(fines-.45);
 vec3 stone=mix(vec3(.435,.365,.325),vec3(.76,.696,.61),smoothstep(threshold-.15,threshold,edge));
 stone*=.7+.51*fines;
 base=mix(stone,base,smoothstep(threshold-.008,threshold+.027,edge));
 base+=vec3(.11,.091,.069)*exp(-abs(edge-threshold+.009)*89.)*smoothstep(.38,.76,fines);
 base*=1.-.44*exp(-abs(edge-threshold-.021)*107.);
 base*=1.-.35*foot-.24*exp(-abs(2.7-p.y)*6.);
 if(m==5){
 
 float seam=abs(n.x)>.6?3.-abs(p.z):3.-abs(p.x);
 base*=.59+.41*smoothstep(-.04,.47,seam);
 if(p.z< -2.985){
 vec2 win=abs(p.xy-vec2(0,1.94))-vec2(.6,.4);
 base*=.55+.45*smoothstep(-.02,.115,max(win.x,win.y));
 base*=1.-.32*exp(-abs(p.y-.116)*16.);
 }
 if(p.x>2.98)base*=1.-.48*exp(-abs(p.y-.988)*7.)*(1.-smoothstep(.48,.81,abs(p.z+1.97)));
 }
 }else{
 base*=.82+.19*broad;
 if(p.y<.03){
 base*=.77+.22*noise(v*3.5)+.14*(chips-.5);
 base*=1.-.52*exp(-length((p.xz-vec2(.18,-1.96))*vec2(1.4,2.7)));
 }}
 base*=dust;
 base*=1.+(aggregate-.5)*(m==6&&p.y>2.2?.1:.34);
 if(m==5){
 vec2 cell=floor(block);
 float tint=hash(cell);
 base*=.922+.148*tint;
 base*=1.-mortar*(.095+.35*wear);
 base+=vec3(.06,.046,.032)*smoothstep(.449,.478,joint.y)*(1.-mortar)*wear*smoothstep(1.34,1.37,p.y);
 float damp=noise(v*vec2(19.,2.2)+chips*.7);
 base*=1.-.24*smoothstep(.53,.86,damp)*smoothstep(.45,.82,wear);
 base*=1.-.13*smoothstep(.76,.91,grain);
 base*=1.-.34*wear;

 float corner=max(3.-abs(p.x),3.-abs(p.z));
 base*=.69+.31*smoothstep(.0,.56,corner);
 base*=.72+.28*smoothstep(.0,.36,p.y);
 base*=1.-.19*smoothstep(2.22,2.62,p.y);
 base*=1.-.13*smoothstep(.51,.84,chips)*(1.-smoothstep(.02,.21,abs(p.y-1.21)+.05*grain));
 base*=1.-.28*smoothstep(.58,.8,noise(v*vec2(8.,1.4)))*smoothstep(1.3,2.65,p.y);
 }
 if(m==6&&p.y<.03){
 float strata=noise(v*vec2(4.,13.)+chips*.36);
 base*=.86+.19*strata+.12*(aggregate-.5);
 base*=1.-.32*smoothstep(.72,.93,grain)*smoothstep(.42,.56,chips);
 }
 }
 if(m==17)base*=.63+.59*chips+.18*grain;
 if(m==10||m==18){
 base*=.43+.64*chips+.31*grain+.16*(fines-.4);
 base=mix(base,vec3(.57,.46,.36),.46*smoothstep(.61,.78,aggregate*.32+.68*chips));
 if(m==18)base*=.6+.4*smoothstep(.0,.052,p.y);
 }
 float oxide=smoothstep(.51,.68,chips*.76+.14*aggregate+.10*broad);
 if(m==11){
 float brush=mix(noise(v*vec2(166.,8.)),.5,smoothstep(.003,.011,footprint));
 base=mix(col*(.75+.39*a+.19*(brush-.5)),vec3(.43,.188,.079)*(.62+.7*fines),oxide);
 }
 if(mapped){
 if(m==5)base=scanned*(.85+.22*broad)*(.65+.35*smoothstep(.0,.48,min(p.y,2.7-p.y)))*(.6+.4*smoothstep(.0,.42,abs(n.x)>.6?3.-abs(p.z):3.-abs(p.x)));
 else if(m==11){base=scanned*.93;oxide=smoothstep(.04,.23,scanned.r-scanned.b);}
 else if(m==10||m==18)base=col*(.45+scanned.g*1.14);
 else base=scanned*(.77+.34*broad);
 }
 if(m==16){
 vec2 uv=abs(p.x+1.14)>.167?p.yx:p.xy;
 base=texture(details,.506+.488*fract(uv*vec2(1.34,2.1))).rgb*col*1.63;
 }
 if(m==3){
 if(p.x<2.57685)base=texture(details,vec2(.002,.502)+st*.496).rgb;
 else if(col.r>.7)base*=.84+.16*cos(p.y*3400.);
 }
 if(m==0&&abs(p.x+1.88)<.06&&abs(p.y-1.23)<.07&&p.z< -2.88)base*=.74+.23*chips+.14*grain;
 if(m==2)base=texture(portrait,st).rgb;
 vec3 l=vec3(0,2.12,-.1)-p;
 float atten=(.205+1.12*max(0.,dot(surface,normalize(l))))/(1.+dot(l,l)*.52);
 // Soft projection of Pep and shelf from the pendant bulb
 vec3 lampPos=vec3(0,2.12,-.1);
 float f=clamp(dot(vec2(-2.12+${pepShift.toFixed(2)},-1.82),-l.xz)/max(dot(l.xz,l.xz),.001),0.,1.);
 vec3 proj=lampPos-l*f;
 float rad= mix(.24,.105,smoothstep(1.34,1.53,proj.y));
 float shadow=(1.-smoothstep(rad-.06,rad+.19,distance(proj.xz,vec2(-2.12+${pepShift.toFixed(2)},-1.92))))*(1.-smoothstep(1.775,1.945,proj.y));
 if(m==5||m==6)atten*=1.-.86*shadow;

 vec3 h=vec3(3.35,2.18,1.5)-p;
 vec3 lit=vec3(.168,.206,.23)+vec3(.46,.606,.71)*2.24/(2.4+dot(h,h)*.61);
 float warm=light*(.98+.012*sin(t*8.2)+.008*sin(t*15.3));
 lit*=1.-.42*light;
 lit+=vec3(1.,.707,.461)*atten*warm*1.68+vec3(.143,.126,.103)*done;
 // Diffuse bounce from the pendant across the right side of the room
 vec3 bounce=(p-vec3(1.34,1.52,-2.61))*vec3(.58,.68,.49);
 lit+=vec3(.51,.283,.127)*warm/(1.+dot(bounce,bounce));
 if(m==5||m==6){
 float corners=min(3.-abs(p.x),3.-abs(p.z));
 if(m==6)lit*=.6+.4*smoothstep(0.,1.13,corners);
 }
 if(m==18)lit*=1.24;
 if(sceneRound>6.5){
 float rim=exp(-1.85*abs(p.y-2.12));
 float right8=smoothstep(-2.8,1.4,p.x);
 vec3 tint=mix(vec3(1.37,.93,.69),vec3(1.7,.35,.21),right8);
 lit=lit*vec3(.48,.37,.38)+tint*(.22+rim*.95);
 }
 if(sceneRound>.5){
  if(m==5&&p.z< -2.985&&p.z> -3.015){
   float shadow08=.36*soft08(p.xy-vec2(.94,.39),vec2(2.17,.37));
   for(int i=0;i<2;++i){
    vec2 d=p.xy-vec2(i==0?.14:1.75,1.);
    shadow08+=.42*soft08(d,vec2(.39,.58))+.24*soft08(d-vec2(0.,.26),vec2(.207,.241));
   }
   if(sceneRound>5.5)shadow08+=.28*soft08(p.xy-vec2(-2.39,.9),vec2(.64,1.1));
   lit*=1.-min(.68,shadow08);
  }
  if(m==5&&abs(p.x)>2.98){
   if(p.x>0.&&sceneRound>=4.)lit*=1.-.55*soft08(p.zy-vec2(-.28,.6),vec2(1.7,.76));
   if(p.x<0.&&sceneRound>=2.)lit*=1.-.53*soft08(p.zy-vec2(2.02,.52),vec2(sceneRound>=3.?1.39:.64,.76));
  }
  if(m==6&&p.y<.03){
   float shade08=.52*soft08(p.xz-vec2(.94,-2.62),vec2(2.17,.59));
   if(sceneRound>=4.)shade08+=.56*soft08(p.xz-vec2(2.46,-.24),vec2(.85,1.67));
   if(sceneRound>=2.)shade08+=.59*soft08(p.xz-vec2(-2.35,2.1),vec2(.81,sceneRound>=3.?1.54:.71));
   lit*=1.-min(.74,shade08);
  }
 }
 if(m==5||m==6||m==11||m==18){
 float falloff=1./(1.+.39*dot(p.xz,p.xz));
 lit+=vec3(.36,.215,.126)*warm*falloff*exp(-abs(p.y-.52)*.79);
 lit+=vec3(.055,.078,.099)*exp(-abs(p.x-2.7)*1.4-abs(p.z-1.5)*.81);
 }
 float sky=length((p-vec3(0,1.82,-2.81))*vec3(.9,.65,.82));
 lit+=vec3(.076,.175,.273)*exp(-sky*.96);
 if(m==5&&(abs(p.x)>2.98||p.z< -2.985)){
 bool back=abs(n.z)>.65&&p.z< -2.985;
 float page=back?0.:(p.x<0.?1.:2.);
 vec2 coord=vec2((back?p.x:p.z)/6.+.5,(page+clamp(p.y/2.7,.009,.991))/3.);
 float projected=texture(wallsAO,coord).r;
 if(back&&found>3.5)projected*=smoothstep(.32,.44,max(abs(p.x+1.14),abs(p.y-1.48)*.79));
 lit*=1.-projected*(.16+.56*light);
 if(back)lit*=1.-.37*exp(-abs(p.y-1.47)*11.)*(1.-smoothstep(.5,.71,abs(p.x)));
 }
 if(m==11&&p.y>1.74){
 vec2 edge=abs(p.xz-vec2(2.59,-1.92))-vec2(.014,.043);
 if(found<1.5)lit*=.48+.52*smoothstep(.0,.045,length(max(edge,0.)));
 lit*=.57+.43*smoothstep(.06,.126,length(p.xz-vec2(2.83,-2.381)));
 }
 if(m==6&&p.y<.03){
 float shoes=min(length((p.xz-vec2(-2.2+${pepShift.toFixed(2)},-1.92))*vec2(1.5,.75)),length((p.xz-vec2(-1.91+${pepShift.toFixed(2)},-1.86))*vec2(1.5,.75)));
 lit*=.52+.48*smoothstep(.04,.21,shoes);
 float pool=exp(-length((p.xz-vec2(.12,-.57))*vec2(.78,.65)));
 lit+=vec3(.63,.39,.2)*pool*light;
 lit*=1.-.56*exp(-length((p.xz-vec2(.21,-1.99))*vec2(1.4,3.8)));
 
 }
 float dist=distance(eye,p);
 if(m==6&&p.y<.03){
 lit*=.48+.52*smoothstep(0.,.48,min(3.-abs(p.x),3.-abs(p.z)));
 lit*=.33+.67*smoothstep(.04,.58,length((p.xz-vec2(-2.12+${pepShift.toFixed(2)},-1.92))*vec2(1.,1.4)));
 }
 if(p.z< -3.001)lit*=.91-.69*smoothstep(0.,.44,-3.-p.z);
 if(m==11)lit+=vec3(.38,.43,.48)*pow(max(0.,dot(reflect(normalize(p-eye),n),normalize(l))),12.)*(.25+light);
 vec3 rgb=base*lit;
 vec3 ray=normalize(p-eye);
 float cone=dot(l+ p-eye,ray);
 if(cone>0.&&cone<dist+.1){
 float radial=length(eye+cone*ray-vec3(0,2.145,-.1));
 rgb+=vec3(.81,.48,.21)*light*(sceneRound>6.5?.065:1.)*(1.38*exp(-radial*5.7)+.21*exp(-radial*1.85));
 }
 if(m==6&&p.y<.03){
 float scuff=noise(v*vec2(8.,57.)+chips*1.7);
 rgb*=.99+.12*(scuff-.48)*smoothstep(.46,.79,broad);
 float polish=smoothstep(.31,.74,.56*broad+.44*chips);
 float sheen=pow(max(0.,dot(reflect(ray,surface),normalize(l))),mix(9.,42.,polish));
 rgb+=vec3(.12,.158,.18)*pow(max(0.,dot(reflect(ray,surface),normalize(h))),19.)*polish*.07;
 rgb+=vec3(.49,.324,.163)*sheen*light*.035;
 }
 if(m==11){
 vec3 reflected=reflect(ray,surface);
 float gloss=pow(max(0.,dot(reflected,normalize(l))),29.);
 float edge=pow(1.-clamp(abs(dot(ray,surface)),0.,1.),3.);
 rgb+=(1.-oxide)*(.18+.82*light)*(vec3(.71,.51,.32)*gloss+vec3(.15,.168,.19)*edge);
 }
 if(m==4||(m>=12&&m<=15)){
 vec3 N=normalize(n),L=normalize(l),V=normalize(eye-p);
 if(m==15&&!gl_FrontFacing)N=-N;
 float key=max(0.,dot(N,L));
 float rim=m==4?0.:pow(1.-abs(clamp(dot(N,V),-1.,1.)),3.);
 float knit=hash(floor(vec2(st.x*.131,st.y)*683.));
 float shade=.33+.74*key+.09*max(0.,N.y);
 float occlusion=.65+.35*smoothstep(.01,.24,p.y);
 vec3 albedo=col;
 if(m==15||m==13){
 vec3 local=p-vec3(-2.138+${pepShift.toFixed(2)},0.,-1.92);
 float x=dot(local.xz,vec2(.896,-.444)),y=p.y;
 vec2 cloth=vec2(x+.38*local.z,y);
 float sideWeight=smoothstep(.35,.8,abs(dot(N.xz,vec2(.896,-.444))));
 vec2 alt=vec2(dot(local.xz,vec2(.444,.896)),y);
 float nap=mix(noise(cloth*155.),noise(alt*155.),sideWeight);
 float weave=mix(noise(cloth*vec2(330.,145.)),noise(alt*vec2(330.,145.)),sideWeight);
 float mottling=mix(noise(cloth*27.),noise(alt*27.),sideWeight);
 float elbow=exp(-pow(abs(y-1.18)*9.,2.))*smoothstep(.19,.27,abs(x));
 float fold=sin(y*107.+x*31.+mottling*2.);
 float drape=sin(x*59.+y*4.+sin(y*11.+x*9.));
 float vertical=1.-smoothstep(.98,1.53,y);
 albedo*=.80+.20*nap+.11*weave+.09*mottling+.10*drape*vertical+.14*fold*(elbow+(m==13?.63:0.));
 albedo*=1.-.24*exp(-pow(abs(y-.938)*230.,2.))*smoothstep(.21,.26,abs(x));
 albedo*=1.-.21*exp(-pow(abs(abs(x)-.228)*49.,2.))*smoothstep(.92,1.14,y);
 shade+=.075*rim;
 
 if(m==15)occlusion*=.69+.31*smoothstep(.0,.11,abs(p.y-1.559));
 }
 if(m==14){
 if(p.y>1.65&&st.y<1.1)shade=.54+.48*key;
 if(st.y>1.3&&st.y<1.55){
 float band=abs(atan(sin(st.x),cos(st.x)))-.65-.72*smoothstep(1.42,1.51,st.y);
 albedo*=.97+.04*grain-.14*exp(-pow(abs(band-.22)*5.,2.));
 occlusion*=.74+.26*smoothstep(.0,.034,p.y-1.568);
 }
 occlusion*=.78+.22*smoothstep(.72,.86,p.y);
 occlusion*=1.-.41*exp(-abs(p.y-1.594)*25.)-.22*exp(-abs(p.y-1.17)*26.);
 }
 if(m==12){
 float cuff=1.-smoothstep(1.601,1.608,st.y);
 vec2 weave=vec2(st.x*16.552,st.y*298.);
 float row=fract(weave.y);
 float stitch=fract(weave.x)-.5;
 float rib=abs(stitch);
 float yarn=sin(6.283*(row-rib*1.48));
 float fade=1.-smoothstep(.25,1.15,fwidth(weave.x));
 float fuzz=hash(floor(weave*vec2(8.,4.)));
 float ridge=cos(6.283*stitch);
 float fleck=noise(vec2(st.x*8.,st.y*93.));
 albedo*=.87+.18*fleck+.13*(fuzz-.5)+fade*(.135*ridge+.092*yarn)*(.63+.37*cuff);
 shade+=.10*rim+.055*fade*sin(stitch*6.283)*dot(L,normalize(vec3(N.z,.001,-N.x)));
 occlusion*=1.-.41*exp(-abs(st.y-1.606)*267.)-.18*exp(-abs(st.y-1.554)*300.);
 }
 rgb=(albedo*shade*vec3(1.,.945,.889)+rim*vec3(.039,.043,.048))*occlusion*(.115+.84*light+.07*done);
 }
 if(m==9){
 vec3 N=normalize(n);
 vec3 pic=texture(faceMap,st).rgb;
 float beard=smoothstep(.765,.91,st.y+.29*abs(st.x-.48));
 float side=1.-smoothstep(.21,.76,col.r);
 vec2 cheekUV=vec2(mix(.222,.723,smoothstep(.35,.59,st.x)),.59+.38*(st.y-.59));
 vec3 cheek=(texture(faceMap,cheekUV).rgb*.5+.25*(texture(faceMap,cheekUV+vec2(.018,.014)).rgb+texture(faceMap,cheekUV-vec2(.018,.014)).rgb))*vec3(.92,.93,.95);
 cheek=mix(cheek,vec3(.69,.406,.299),.73*side);
 float speck=mix(noise(st*vec2(123.,159.)),noise(vec2(col.r*29.,col.b*12.)),side);
 vec3 flesh=mix(cheek,vec3(.32,.16,.095)*(.67+.66*speck),beard);
 float blend=(1.-side)*(1.-smoothstep(.88,.94,st.y))*smoothstep(.16,.27,st.y);
 vec3 skin=mix(flesh,pic*vec3(.92,.93,.95),blend);
 float hairline=.47+.33*(1.-smoothstep(-.56,.12,col.r))+.033*speck;
 float hair=(1.-smoothstep(hairline-.08,hairline,st.y))*side;
 skin=mix(skin,vec3(.21,.115,.072)*(.63+.77*speck),hair);
 skin*=1.-.19*side*smoothstep(.57,.72,st.y)*(1.-speck);
 float blink=1.-smoothstep(.012,.091,abs(mod(t,5.7)-3.4));
 vec2 e=(st-vec2(st.x<.47?.314:.616,st.x<.47?.491:.478))/vec2(.064,.021);
 skin*=1.-.24*beard;skin=mix(skin,vec3(.71,.413,.29),blink*(1.-smoothstep(.73,1.15,length(e)))*blend);
 float neck=1.-smoothstep(1.578,1.63,p.y+.029*max(col.r,0.));
 skin=mix(skin,vec3(.632,.363,.263)*(.89+.13*speck),neck);
 vec2 ear=col.gb;
 float er=length(ear);
 float canal=exp(-dot((ear-vec2(.15,-.13))*vec2(3.2,3.),(ear-vec2(.15,-.13))*vec2(3.2,3.)));
 float helix=exp(-pow(abs(er-.8)*6.,2.));
 skin=mix(skin,vec3(.687,.381,.269)*(.84+.12*helix-.34*canal+.17*exp(-pow(abs(ear.x+.25)*5.,2.)-ear.y*ear.y*6.)+.08*speck),1.-smoothstep(.76,1.16,er));
 vec2 lip=(st-vec2(.471,.716))/vec2(.116,.024);
 skin=mix(skin,vec3(.145,.044,.032),blend*say*(1.-smoothstep(.62,1.,length(vec2(lip.x,lip.y/(.1+say))))));
 float shadow=.8+.2*smoothstep(1.59,1.64,p.y);
 rgb=skin*(vec3(.46,.43,.42)+vec3(.58,.54,.49)*max(0.,dot(N,normalize(l))))*shadow*(.115+.83*light+.07*done);
 }
 if(m==1){
 if(sceneRound>6.5){
 float edge8=pow(1.-abs(dot(normalize(n),ray)),2.);
 rgb=vec3(.39,.20,.115)+vec3(.42,.31,.22)*edge8+vec3(.39,.17,.03)*exp(-27.*abs(p.y-2.147));
 }else rgb+=vec3(2.6,2.1,1.34)*light+.09;
 }
 if(m==2)rgb+=base*.37+vec3(.06,.069,.08)*light*smoothstep(.3,.7,abs(ray.x));
 if(m==3)rgb+=base*.17;
 if(m==7)rgb+=vec3(.34,.48,.58);
 if(focus>.5&&focus<3.5){
 vec3 center=focus<1.5?vec3(0.,2.145,-.1):focus<2.5?vec3(-1.14,1.48,-2.94):vec3(2.59,1.818,-1.92);
 float power=1.-.48*smoothstep(.72,2.,distance(eye,center));
 float halo=1.-smoothstep(.0,focus==2.?.34:.145,distance(p,center));
 float strength=(focus==2.?.035:.13)*halo*halo;
 if(abs(k-focus)<.4){
 vec2 edge=min(st,1.-st);
 strength+=(m==2?.027:.108)+.20*(1.-smoothstep(.0,.042,min(edge.x,edge.y)));
 }
 if(m==16&&focus==2.)strength+=.078;
 rgb+=vec3(1.,.825,.54)*power*strength;
 }
 if((focus==2.&&m==2)||(focus==3.&&m==3)){
 vec3 q=p-(m==3?vec3(2.59,1.818,-1.92):vec3(-1.14,1.48,-2.925));
 vec3 h=m==3?vec3(.0133,.062,.043):vec3(.205,.291,.03);
 vec3 px=(h-abs(q))/max(fwidth(q),vec3(.00028));
 vec3 side=sign(q)*(eye-p);
 vec3 edge=mix(px,vec3(99.),step(vec3(.0),side));
 float d=min(edge.x,min(edge.y,edge.z));
 if(m==2)d=min((.15-abs(q.x))/max(.0002,fwidth(q.x)),(.24-abs(q.y))/max(.0002,fwidth(q.y)));
 rgb+=vec3(.88,.87,.84)*(1.-smoothstep(.35,1.65,d)+.19*exp(-max(d,0.)*.44));
 }
 if(m==6&&p.y<.03)rgb*=1.-texture(contactMap,p.xz/6.+.5).r*(.36+.44*light);
 if(m!=4)rgb=mix(rgb,vec3(.055,.078,.09),smoothstep(2.,11.,dist)*.65);
 if(p.z>3.01){
 float mist=noise(p.xy*1.36+vec2(t*.079,t*.033)+p.z*.33)*.16+noise(p.xy*2.7-t*.052)*.06;
 float fog=1.-exp(-(p.z-3.)*(.54+mist));
 if(sceneRound>.5)rgb=mix(rgb*vec3(.5,.53,.57),vec3(.016,.023,.025),smoothstep(.0,.89,fog));
 else rgb=mix(rgb,vec3(.43,.505,.53)*(.65+.4*mist+.24*p.y+.19*light),fog);
 }
 if(m==4||m==9||(m>=12&&m<=15))rgb*=mix(vec3(1.),vec3(1.01,.968,.935),done);
 float grey=dot(rgb,vec3(.26,.64,.10));
 rgb=mix(vec3(grey),rgb,.88);
 rgb=rgb/(1.+.29*rgb);
 rgb=mix(rgb,rgb*vec3(1.08,.98,.923),light);
 
 rgb=rgb*vec3(1.035,1.,.981)+vec3(.006,.009,.013);
 
 float value=dot(rgb,vec3(.3,.59,.11));
 rgb+=vec3(-.004,.003,.012)*(1.-smoothstep(.035,.31,value))*light;
 rgb*=1.-.14*smoothstep(.14,.514,1.-dot(ray,look));
 if(m!=4&&m!=9&&(m<12||m>15)){
 rgb+=light*vec3(.023,.011,.002)*smoothstep(.16,.47,value);
 rgb*=mix(vec3(1.),vec3(.932,.987,1.04),light*(1.-smoothstep(.04,.31,value)));
 }
 if(m==6||m==5){
  vec2 detailUV=m==6?p.xz:vec2(p.x+p.z,p.y);
  float pores=noise(detailUV*143.)-.5;
  float seams=noise(detailUV*vec2(12.,51.))-.5;
  rgb*=1.+.13*pores+.068*seams;
 }
 rgb=(mix(vec3(dot(rgb,vec3(.2126,.7152,.0722))),rgb,.97)-.5)*1.025+.5;
 outColor=vec4(rgb,1.);
}`
const verts=[],sin=Math.sin,cos=Math.cos
function tri(a,b,d,color,k,uv=[[0,1],[1,1],[1,0]]){
 let [x,y,z]=b.map((q,i)=>q-a[i]),[u,v,w]=d.map((q,i)=>q-a[i])
 let n=[y*w-z*v,z*u-x*w,x*v-y*u],len=Math.hypot(...n)||1
 for(let [i,p] of [a,b,d].entries())verts.push(...p,...n.map(q=>q/len),...color.match(/../g).map(s=>parseInt(s,16)/255),k,...uv[i])
}
function quad(a,b,d,e,color,k){tri(a,b,d,color,k);tri(a,d,e,color,k,[[0,1],[1,0],[0,0]])}
function box(x,y,z,w,h,d,color,k=0){
 let pts=Array.from({length:8},(_,i)=>[x+(i&1?w:-w)/2,y+(i&2?h:-h)/2,z+(i&4?d:-d)/2])
 for(let face of ['4576','1023','0264','5137','6732','0154'])quad(...[...face].map(i=>pts[i]),color,k)
}
function ball(x,y,z,w,h,d,color,k=0){
 function point(i,j){let a=i*Math.PI/12,b=j*Math.PI/12;return [x+w*sin(a)*cos(b),y+h*cos(a),z+d*sin(a)*sin(b)]}
 for(let i=0;i<12;i++)for(let j=0;j<24;j++)quad(point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j),color,k)
}
// Walls, corridor and entry
const wall=(x,z,w,d)=>box(x,1.35,z,w,2.7,d,'ffffff',5)
// Concrete reveal, depth 36 cm
for(let side of [-1,1])wall(side*1.84,-3.21,2.52,.42)
box(0,.775,-3.21,1.16,1.55,.42,'ffffff',5)
box(0,2.535,-3.21,1.16,.33,.42,'ffffff',5)
wall(-3.06,0,.12,6);
wall(3.06,-1.085,.12,3.83);wall(3.06,2.585,.12,.83);box(3.06,2.43,1.5,.12,.54,1.34,"ffffff",5)
box(0,-.06,0,6.1,.12,6.1,'71645b',6);box(0,2.76,0,6.1,.12,6.1,'a09a8d',6)
// Flush door. The supporting wall is split around the opening.
box(3.038,1.08,1.5,.08,2.16,1.34,'211e19')
box(3.019,1.03,1.5,.044,2.06,1.14,'18312d',8)
for(let z of [.88,2.12])box(3.01,1.08,z,.046,2.16,.11,'28493e',8)
box(3.01,2.11,1.5,.046,.1,1.35,'274236',8)
for(let z of [1.01,1.5,1.99])box(2.998,1.025,z,.024,2.05,.094,'305346',8)
for(let y of [.09,.89,1.99])box(2.998,y,1.5,.026,.146,1.08,'294d44',8)
for(let z of [1.255,1.745])for(let [y,h] of [[.49,.586],[1.44,.9]]){
 box(3.002,y,z,.026,h,.36,'2e5045',8)
 box(2.996,y,z,.016,h-.06,.301,'23483e',8)
}
box(2.977,1.03,1.975,.026,.22,.076,'483b2d')
box(2.94,1.065,1.922,.069,.036,.166,'927959')
quad([-.262,1.612,-3.393],[.090,1.612,-3.393],[.090,2.233,-3.393],[-.262,2.233,-3.393],'ffffff',79)
box(0,1.96,-3.445,1.18,.84,.05,'0a1417')
box(0,1.54,-3.13,1.24,.069,.51,'797367',6)
box(.265,1.952,-3.344,.627,.804,.048,'695c4e',6)
for(let row=0;row<7;row++){
 let start=row%2?-.054:.006
 for(let j=0;j<4;j++){
 let l=Math.max(-.05,start-.106+j*.231),r=Math.min(.58,start+.116+j*.231)
 if(r>l)box((l+r)/2,1.615+row*.115,-3.234+.012*sin(7*j+row),r-l,.104,.18,['854b36','6b4134','64473b','86543f'][(row*3+j)%4],10)
 }}
for(let i=0;i<2;i++)box(-.444+i*.265,1.626,-3.254,.258,.108,.174,'744335',10)
for(let i=0;i<11;i++)ball(.36*sin(i*7),1.586,-3.03+.046*cos(i),.046,.023,.032,'766756',6)
for(let y of [.16,.26,2.48]){
 wire(t=>[-2.965+5.93*t,y,-2.91],.032,'684335',1)
 wire(t=>[-2.93,y,-3+6*t],.032,'604033',1)
 for(let x of [-2,-.4,1.2,2.6])box(x,y,-2.91,.042,.08,.08,'383332')
}

const AX=1.69
// Arch cut through the rear wall, with a second passage behind it
for(let side of [-1,1]){
 wall(AX/2+side*1.84,3.06,2.32-side*AX,.12)
 box(AX+side*.747,.905,2.966,.14,1.81,.18,'204940',8)
 wall(AX+side*.89,5,.16,4)
}
wall(AX,7,2,.1)
for(let y of [-.056,2.744])box(AX,y,5,1.9,.12,4,'7a726a',6)
for(let i=0;i<48;i++){
 function arch(j,r,z){let a=j*Math.PI/48;return [AX+r*cos(a),1.81+r*sin(a),z]}
 let a=arch(i,.68,2.87),b=arch(i+1,.68,2.87)
 quad(a,b,arch(i+1,.816,2.87),arch(i,.816,2.87),'21483f',8)
 quad(a,b,arch(i+1,.68,3.14),arch(i,.68,3.14),'17332f',8)
 let u=arch(i,.68,3),v=arch(i+1,.68,3)
 quad(u,v,[v[0],2.71,3],[u[0],2.71,3],'ffffff',5)
}
// Wiring and hardware
function wire(path,r,col,segments=32,mat=0){
 for(let i=0;i<segments;i++){
 let a=path(i/segments),b=path((i+1)/segments)
 let [x,y,z]=b.map((q,j)=>q-a[j]),d=Math.hypot(x,y,z),l=Math.hypot(x,y)||1
 let u=x||y?[-y/l,x/l,0]:[1,0,0],v=x||y?[-z*x/d/l,-z*y/d/l,l/d]:[0,1,0]
 function rim(p,j){return p.map((q,k)=>q+r*(u[k]*cos(j*Math.PI/4)+v[k]*sin(j*Math.PI/4)))}
 for(let j=0;j<8;j++)quad(rim(a,j),rim(b,j),rim(b,j+1),rim(a,j+1),col,mat)
 }}
wire(t=>[-2.92+5.86*t,2.42-.192*sin(2*Math.PI*t)**2,-2.94],.012,'272220')
wire(t=>[-2.92+5.86*t,2.44-.12*sin(2*Math.PI*t)**2,-2.92],.007,'534737')
wire(t=>[-2.92,2.3-.26*sin(Math.PI*t),-2.94+5.88*t],.014,'332e27')
wire(t=>[-2.92*t,2.664-.078*sin(Math.PI*t)-.397*t*t,-.1-.58*t],.013,'27211e')
for(let x of [-2.64,-2.48]){
 const pipe=(y,h,r)=>wire(t=>[x,y+h*t,-2.79],r,'756654',1,11)
 pipe(1.97,.74,.044)
 for(let y of [2.03,2.39,2.655]){
 pipe(y-.023,.046,.054)
 for(let d of [-.023,.018])pipe(y+d,.006,.058)
 box(x,y,-2.922,.048,.036,.151,'766959',11)
 for(let sign of [-1,1]){
 box(x+sign*.057,y,-2.79,.038,.033,.019,'594439',11)
 ball(x+sign*.065,y,-2.776,.008,.008,.006,'958777',11)
 }
 }
}
box(-2.575,1.953,-2.86,.39,.066,.26,'56483c',11)
box(-2.575,1.99,-2.86,.406,.012,.27,'56483c',11)
for(let x of [-2.71,-2.44])box(x,1.91,-2.975,.038,.129,.054,'56483c',11)
box(-1.88,2.21,-2.94,.145,.16,.09,'594d41',11)
box(-1.88,2.21,-2.889,.155,.166,.014,'81766b',11)
for(let x of [-1,1])for(let y of [-1,1])ball(-1.88+x*.061,2.21+y*.066,-2.88,.006,.006,.004,'746655',11)
const conduit=t=>[-1.88+.018*sin(6*t),2.16-.93*t,-2.945]
wire(conduit,.01,'302e29',32,8)
for(let t of [.09,.35,.72,.92]){
 let [x,y,z]=conduit(t)
 box(x,y,z,.029,.016,.027,'726352',11)
 box(x,y,-2.976,.021,.015,.048,'726352',11)
}
box(-1.88,1.23,-2.96,.102,.136,.071,'534633',11)
box(-1.88,1.23,-2.918,.102,.133,.022,'dccba7',0)
box(-1.88,1.23,-2.905,.06,.082,.009,'342e28')
box(-1.88,1.23,-2.898,.053,.075,.014,'c3ac89')
box(-1.88,1.206,-2.89,.052,.026,.004,'ab9273')
for(let y of [1.177,1.283])ball(-1.88,y,-2.906,.004,.004,.003,'634938',11)
wire(t=>[-2.947,1.47+.182*cos(6.28*t),.082+.168*sin(6.28*t)],.025,'725940',48)
// Rubble, peeling plaster, scraps
let seed=518
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
// Bake soft contact and lamp shadows once, in floor coordinates.
const sizeAO=768, floorAO=new Uint8Array(sizeAO*sizeAO)
function shadeChip(x,z,r,w,h,a){
 const c=cos(a),s=sin(a),range=r*1.6+.07+h*1.7
 const k=sizeAO/6,U=(x+3)*k,V=(z+3)*k
 for(let j=Math.max(0,Math.floor(V-range*k));j<Math.min(sizeAO,V+range*k);j++)
 for(let i=Math.max(0,Math.floor(U-range*k));i<Math.min(sizeAO,U+range*k);i++){
  let dx=(i+.5-U)/k,dz=(j+.5-V)/k
  let d=1
  for(let f of [0,.24,.48,.72,1]){
   let t=f*h/(2.12-h),u=dx-t*x,v=dz-t*(z+.1)
   d=Math.min(d,Math.max(Math.abs(c*u+s*v)-r,Math.abs(c*v-s*u)-r*w)+.013*f)
  }
  let n=j*sizeAO+i
  floorAO[n]=Math.max(floorAO[n],Math.round(244*Math.exp(-Math.max(0,d)/(.009+h*.15))))
 }
}
function chip(x,z,r,h,color){
 let a=rand()*6.28,w=.36+rand()*.36
 function point(i,y){let u=i%3?r:-r,v=i<2?r*w:-r*w;return [x+u*cos(a)-v*sin(a),y,z+v*cos(a)+u*sin(a)]}
 let top=[0,1,2,3].map(i=>point(i,h*(.65+rand()*.35)))
 shadeChip(x,z,r,w,h,a)
 if(h>.06){
  const inner=top.map(([u,y,v])=>[x+(u-x)*.92,y+.009,z+(v-z)*.86])
  quad(...inner,color,18)
  for(let i=0;i<4;i++){let j=(i+1)%4;quad(top[i],top[j],inner[j],inner[i],color,18)}
 }else quad(...top,color,18)
 for(let i=0;i<4;i++){let j=(i+1)%4;quad(point(i,.001),point(j,.001),top[j],top[i],color,18)}
}
for(let i=0;i<125;i++){
 let pile=i<53,x=pile?.16+(rand()-rand())*1.02:rand()*5.6-2.8,z=pile?-1.98+(rand()-rand())*.64:(i%3?-2.76+rand()*.42:rand()*5.3-2.65)
 let brick=i<14
 // Keep brick centres apart in the same patch of rubble.
 if(brick){
  let [u,v]=[[-.73,-.13],[-.41,-.36],[-.03,-.39],[.33,-.39],[.65,-.42],[-.56,.1],[-.29,.21],[.13,.26],[.55,.14],[.81,-.12],[-.74,.45],[-.39,.32],[-.02,.61],[.68,.22]][i]
  x=.16+u+(x-.16)*.09;z=-1.98+v+(z+1.98)*.19
 }
 if(pile){x=x*.59-.67;z=-1.52+(z+1.98)*.62}
 chip(x,z,brick?.083+rand()*.072:.015+rand()*.053,brick?.07+rand()*.085:.005+rand()*.023,brick?['844b39','65372c','965742'][i%3]:['98907f','a79a87','615b51','645349'][i%4])
}
for(let [x,z] of [[-1.6,-2.32],[2,-1.65],[-2.43,.34]])chip(x,z,.122,.009,'b4a88c')
const savedSeed=seed
for(let sx of [-1,1])for(let sz of [-1,1])for(let i=0;i<56;i++){
 let x=sx*(2.88-rand()**2*.84),z=sz*(2.89-rand()**2*.75)
 if(sx>0&&sz>0&&(x<2.58||z<2.38))continue
 chip(x,z,.009+.078*rand()**2,.004+rand()*.026,['aca18b','716456','836652','a69985','604f43'][i%5])
}
seed=savedSeed
// Props
wire(t=>[.012*sin(t*3.14),2.7-.435*t,-.1],.005,'211e1a',12)
box(0,2.678,-.1,.108,.041,.108,'746355')
for(let y of [2.209,2.224,2.239])box(0,y,-.1,.081,.008,.081,'937962')
box(0,2.26,-.1,.073,.12,.073,'372920')
ball(0,2.145,-.1,.078,.092,.078,'b6b29f',1)
// Ceiling rose, recessed socket and folded cable clips.
for(let j=0;j<8;j++){
 const a=j*Math.PI/4
 box(.058*cos(a),2.666,-.1+.058*sin(a),.018,.016,.018,'554438')
}
for(let s of [-1,1]){
 for(let i=0;i<5;i++){
  const x=s*(.38+i*.56)
  box(x,2.675,-.1,.025,.05,.058,'5e5853')
  box(x,2.643,-.1,.017,.016,.028,'84694b')
 }
 wire(t=>[s*t*2.99,2.665-.024*sin(t*16),-.1],.008,'231f1e',24)
}
const frameBegin=verts.length/12
// Recessed photograph and stepped walnut frame
box(-1.14,1.48,-2.974,.405,.58,.047,'392719')
box(-1.14,1.48,-2.949,.36,.53,.012,'b5a285')
for(let sign of [-1,1]){
 for(let [w,d,z,c0] of [[.036,.038,-2.935,'ccad95'],[.018,.016,-2.91,'fff0d6'],[.006,.011,-2.901,'c49764']]){
 box(-1.14+sign*.187,1.48,z,w,.582,d,c0,16)
 box(-1.14,1.48+sign*.273,z,.374,w,d,c0,16)
 }
 box(-1.14+sign*.167,1.48,-2.926,.005,.516,.01,'ad8854')
 box(-1.14,1.48+sign*.256,-2.926,.336,.005,.01,'ad8854')
}
quad([-1.29,1.24,-2.94],[-.99,1.24,-2.94],[-.99,1.72,-2.94],[-1.29,1.72,-2.94],'ffffff',2)
// Fine branches across the glass
for(const line of [[[.163,.223],[.128,.206],[.102,.177],[.079,.17],[.051,.136]],[[.102,.177],[.106,.151],[.089,.125]],[[.128,.206],[.114,.246]]]){
 for(let i=1;i<line.length;i++)wire(t=>[-1.14+line[i-1][0]*(1-t)+line[i][0]*t,1.48+line[i-1][1]*(1-t)+line[i][1]*t,-2.928],.00078,'cdc6b5',1)
}
const frameEnd=verts.length/12
const steelStart=verts.length
// Bent sheet steel, angle brackets, tin, bolts and plaster
box(2.77,1.139,-1.97,.46,.014,1.19,'747b78',11)
box(2.54,1.128,-1.97,.012,.034,1.195,'5d6465',11)
box(2.978,1.17,-1.97,.016,.06,1.19,'4c5453',11)
for(let z of [-2.4,-1.55]){
 box(2.96,1.01,z,.038,.266,.042,'4b5150',11)
 wire(t=>[2.955-.317*t,.901+.224*t,z],.014,'41494a',1)
 ball(2.935,.957,z,.011,.014,.014,'898779',11)
}
for(let j=0;j<14;j++){
 let z=j<8?-2.4+rand()*.237:-1.748+rand()*.26
 ball(2.595+rand()*.332,1.155,z,.01+rand()*.027,.012,.022,['928a74','625b50','a0967f'][j%3],6)
}
for(let j=0;j<3;j++){
 let z=-1.52+j*.049
 box(2.72,1.155,z,.117,.012,.012,'76654e',11)
 box(2.665,1.155,z,.014,.024,.024,'525557',11)
}
for(let i=0;i<16;i++){
 let rim=(j,h,r)=>[2.83+r*cos(j*Math.PI/8),h,-2.381+r*sin(j*Math.PI/8)]
 for(let [y,h,r] of [[1.146,1.28,.071],[1.274,1.286,.074],[1.16,1.218,.072]])
 quad(rim(i,y,r),rim(i+1,y,r),rim(i+1,h,r),rim(i,h,r),h===1.218?'8c3928':'8e948c',11)
}
const deckStart=verts.length
// Tuck case: printed lid, folded lip and visible edge of cards
box(2.68,1.16,-1.92,.124,.026,.086,'6d2921',3)
box(2.68,1.16,-1.92,.125,.019,.082,'cfba97',3)
box(2.68,1.16,-1.92,.119,.024,.087,'782c26',3)
box(2.737,1.16,-1.92,.01,.026,.087,'672820',3)
quad([2.618,1.1733,-1.963],[2.618,1.1733,-1.877],[2.742,1.1733,-1.877],[2.742,1.1733,-1.963],'ffffff',3)
// Move the entire assembly before baking shadows. Stand the pack on its edge facing the room.
for(let i=steelStart;i<deckStart;i+=12)verts[i+1]+=.61
for(let i=deckStart;i<verts.length;i+=12){
 const x=verts[i],y=verts[i+1],nx=verts[i+3]
 verts[i]=2.59-(y-1.16);verts[i+1]=1.818+(x-2.68)
 verts[i+3]=-verts[i+4];verts[i+4]=nx
}
// The same local frame drives the pose, the clothing and the head.
// Orthogonal wall atlas. Project static fixtures from the pendant once.
function bakeWalls(end){
 const W=768,H=352,atlas=new Uint8Array(W*H*3)
 for(let face=0;face<3;face++){
  const axis=face===0?2:0,sign=face===2?1:-1,origin=axis===2?-.1:0
  function project(i){
   const depth=(verts[i+axis]-origin)*sign
   if(depth<1.6||depth>3.1)return null
   const scale=(3-origin*sign)/depth
   const u=axis===2?verts[i]*scale:-.1+(verts[i+2]+.1)*scale
   return [(u/6+.5)*W,(2.145+(verts[i+1]-2.145)*scale)*H/2.7]
  }
  for(let i=0;i<end;i+=36){
   if(![0,11].includes(verts[i+9]))continue
   const A=project(i),B=project(i+12),C=project(i+24)
   if(!A||!B||!C)continue
   const [x,y]=A,b=B[0]-x,c=B[1]-y,d=C[0]-x,e=C[1]-y,det=b*e-c*d
   if(Math.abs(det)<.001)continue
   const left=Math.max(0,Math.floor(Math.min(x,B[0],C[0]))),right=Math.min(W,Math.ceil(Math.max(x,B[0],C[0])))
   for(let j=Math.max(0,Math.floor(Math.min(y,B[1],C[1])));j<Math.min(H,Math.max(y,B[1],C[1]));j++)
    for(let k=left;k<right;k++){
     let u=((k+.5-x)*e-(j+.5-y)*d)/det,v=((j+.5-y)*b-(k+.5-x)*c)/det
     if(u>=0&&v>=0&&u+v<=1)atlas[(face*H+j)*W+k]=255
    }
  }
 }
 const tmp=new Uint8Array(atlas.length)
 for(let pass=0;pass<2;pass++){
  for(let i=2;i<atlas.length-2;i++)tmp[i]=(atlas[i-2]+2*atlas[i-1]+3*atlas[i]+2*atlas[i+1]+atlas[i+2])/9
  for(let i=W*2;i<atlas.length-W*2;i++)atlas[i]=(tmp[i-W*2]+2*tmp[i-W]+3*tmp[i]+2*tmp[i+W]+tmp[i+W*2])/9
 }
 return atlas
}
const wallMask=bakeWalls(verts.length)
const turn=.46
function pep(x,y,z){
 let mass=Math.max(0,Math.min(1,(1.5-y)/.16))*Math.min(1,y/.66)
 x*=1+.101*mass;z*=1+.164*mass
 if(y>1.45){let scale=Math.min(1,(y-1.45)*18);x*=1+.067*scale;z*=1+.05*scale}
 
 if(y>1.45){
 let tilt=Math.min(1,(y-1.45)*23),h=y-1.57
 y-=.13*z*tilt;z+=.13*h*tilt
 x*=.94
 }else y+=.029*Math.min(1,Math.max(0,(y-.94)/.36))
 let lean=Math.max(0,Math.min(1,(y-.35)/1.07))
 x+=.057*(1-lean)-.018*lean;z+=.042*Math.max(0,y-1.08);y-=.056*x*lean
 if(y>1.45){x-=.037*(y-1.45);y+=.043*x*Math.min(1,(y-1.45)*14)}
 y+=.135*Math.min(1,Math.max(0,(y-.1)/1.34));return [-2.12+pepShift+x*cos(turn)+z*sin(turn),y,-1.92+z*cos(turn)-x*sin(turn)]
}
// Smooth section normals, with a different fabric profile at each seam.
function loft(rows,hex,mat=4,count=24,shape=null){
 let color=hex.match(/../g).map(s=>parseInt(s,16)/255)
 function at(i,a){
  let [y,w,d,z=0,x=0]=rows[i],q=[x+w*sin(a),y,z+d*cos(a)]
  if(mat===14&&Math.abs(x)>.135&&y<1.02){
   let twist=Math.min(1,(1.02-y)*4.3),angle=(x<0?-.54:-.23)*twist
   let pivot=x<0?-.221:.221,dx=q[0]-pivot,dz=q[2]-(x<0?.108:.149)
   q[0]=pivot+dx*cos(angle)-dz*sin(angle)
   q[2]-=dz*(1-cos(angle))-dx*sin(angle)
  }
  if(mat===14&&Math.abs(x)>.135)q[0]+=Math.sign(x)*.04
  return pep(...(shape?shape(q,a,i):q))
 }
 function vert(i,a){
  let diff=(u,v)=>u.map((e,j)=>e-v[j])
  let [x,y,z]=diff(at(i,a+.04),at(i,a-.04)),[u,v,w]=diff(at(Math.min(rows.length-1,i+1),a),at(Math.max(i-1,0),a))
  let n=[y*w-z*v,z*u-x*w,x*v-y*u],len=Math.hypot(...n)||1
  return [...at(i,a),...n.map(t=>t/len),...color,mat,a,rows[i][0]]
 }
 let prev
 for(let i=0;i<rows.length;i++){
  let row=Array.from({length:count+1},(_,j)=>vert(i,6.2831853*j/count))
  if(i)for(let j=0;j<count;j++)verts.push(...prev[j],...prev[j+1],...row[j+1],...prev[j],...row[j+1],...row[j])
  prev=row
 }
}
const skin='b78064'
for(let s of [-1,1]){
 let x=s*(s>0?.108:.153),z=s*.082
 function leg(q,a,i){let [u,y,v]=q;return [u+.002*sin(a*7+i),y+.008*sin(2*a+i*.6),v+.003*cos(5*a+y*4)]}
 loft([[.083,.062,.074,z,x],[.116,.068,.084,z,x],[.135,.069,.083,z,x],[.151,.064,.073,z,x],[.17,.071,.082,z,x],[.197,.065,.076,z,x],[.33,.073,.08,z*.86,x],[.427,.069,.073,z*.78+.01,x*.96],[.456,.073,.078,z*.76+.024,x*.95],[.471,.069,.074,z*.76+.022,x*.95],[.498,.075,.08,z*.73+.029,x*.94],[.531,.079,.084,z*.7+.025,x*.93],[.624,.084,.093,z*.45+.011,x*.86],[.794,.092,.115,0,s*.085],[.928,.078,.09,0,s*.072]],'29282b',13,26,leg)
 function shoe(q){q[0]+=s*.16*(q[2]-z);return q}
 loft([[.008,.001,.001,z+.048,x],[.009,.063,.151,z+.048,x],[.032,.065,.155,z+.048,x],[.039,.064,.153,z+.048,x]],'494641',4,24,shoe)
 loft([[.031,.066,.153,z+.048,x],[.056,.065,.151,z+.048,x],[.079,.062,.134,z+.034,x],[.098,.061,.099,z+.002,x],[.141,.061,.076,z,x],[.148,.001,.001,z,x]],'201f20',4,24,shoe)
 for(let i=0;i<4;i++)wire(t=>pep(x+s*.017+(t-.5)*.069,.08+i*.007,z+.138-i*.015+.012*sin(t*3.14)),.002,'6f695e',5)
 const armStart=verts.length
 let arm=(y,w,d,dx,dz)=>[y,w,d,dz+(s>0?.029:-.012),s*dx]
 let dz=(s>0?.029:-.012)
 loft([arm(.723,.014,.036,.212,.134),arm(.739,.022,.045,.214,.131),arm(.765,.026,.046,.216,.122),arm(.79,.023,.039,.219,.106),arm(.83,.025,.032,.225,.098)],skin,14)
 for(let i=0;i<4;i++){
 let h=[.677,.657,.651,.663][i],v=.097+i*.021+dz,R=[.008,.009,.010,.0095][i]
 const pt=(y,r,x,k)=>[y,R*r,R*r*1.06,v+k,s*x]
 const curl=.018+(i<2?.008:0)
 loft([pt(h,.02,.211-curl,.001),pt(h+.004,.87,.213-curl,.001),pt(h+.013,1,.215-curl*.92,0),pt(h+.023,1,.211-curl*.52,0),pt(.713,1.04,.214-curl*.2,0),pt(.734,1.12,.215,0),pt(.746,1,.215,0)],skin,14,14)
 }
 loft([[.705,.003,.004,.161+dz,s*.186],[.711,.01,.011,.166+dz,s*.187],[.728,.012,.013,.17+dz,s*.187],[.747,.014,.015,.161+dz,s*.195],[.768,.017,.019,.14+dz,s*.204],[.786,.01,.012,.121+dz,s*.215]],skin,14,16)
 const sleeve=(y,w,d,x,z)=>arm(y,w,d,x,z)
 loft([sleeve(.796,.048,.052,.259,.109),sleeve(.8,.055,.061,.259,.109),sleeve(.846,.054,.062,.26,.09),
 sleeve(.997,.061,.071,.267,.024),sleeve(1.041,.065,.076,.268,.004),sleeve(1.061,.06,.073,.267,.002),
 sleeve(1.09,.064,.076,.266,0),sleeve(1.255,.072,.089,.242,0),sleeve(1.301,.068,.09,.221,0),
 sleeve(1.33,.054,.077,.204,0),sleeve(1.347,.039,.062,.184,0),sleeve(1.352,.002,.003,.195,0)],
 '484748',15,40,([x,y,z],a,i)=>{let crease=.006*sin(2.4*i+2*a)*Math.exp(-((y-1.04)**2)/.012);return [x+crease*sin(a),y,z+crease*cos(a)]})
 if(s===1){
 for(let i=armStart+9;i<verts.length;i+=12)verts[i]+=100
 let paper=t=>pep(.232-.064*t,.719-.042*t,.186+.036*t)
 wire(paper,.005,'f1dfb8',5,44)
 // Separate tag for the paper and its unlit end
 for(let i=verts.length-5*8*6*12+9;i<verts.length;i+=12)verts[i]=118
 ball(...paper(1),.005,.004,.005,'715337',118)
 }
}
const coat=[[.585,.195,.141],[.587,.225,.161],[.608,.226,.161],[.87,.222,.16],[1.019,.219,.159],[1.103,.218,.16],[1.249,.226,.165],[1.302,.237,.15],[1.335,.225,.134],[1.354,.183,.118],[1.369,.115,.095],[1.381,.074,.078]]
function wool([x,y,z],a){
 const drape=.003*sin(a*9+y*4)+.0035*sin(a*5-y*19)*Math.exp(-((y-.88)**2)*8)
 return [x+drape*sin(a),y+.002*cos(3*a),z+drape*cos(a)]
}
loft(coat,'484748',15,80,wool)
function chest(x,y,lift=0){
 let i=coat.findIndex(r=>r[0]>=y),[h,w,d]=coat[i-1],r=coat[i],t=(y-h)/(r[0]-h)
 let a=Math.asin(x/(w+t*(r[1]-w)))
 return pep(...wool([x,y,(d+t*(r[2]-d))*cos(a)+lift],a))
}
loft([[1.369,.092,.10],[1.385,.088,.096],[1.403,.077,.081],[1.405,.065,.069]],'252427',15,48)
// Nested strips follow each horizontal coat section.
for(let side of [-1,1]){
 let prev
 for(let j=0;j<=60;j++){
  let t=j/60,y=1.074+.301*t,inner=.066*t,outer=Math.min(.168*t+.022*Math.sin(t*3),.076+.59*(1-t))
  if(t>.72&&t<.8)outer-=.028*(1-Math.abs(t-.76)/.04)
  let row=[0,.5*inner,inner,inner+.33*(outer-inner),inner+.68*(outer-inner),outer,outer+.002].map((x,k)=>chest(side*x,y,[.006,.006,.008,.011,.010,.008,.002][k]))
  if(prev)for(let k=0;k<6;k++)quad(prev[k],prev[k+1],row[k+1],row[k],k<2?'232228':k===5?'403e40':'555255',15)
  prev=row
 }
 for(let [dy,r,c] of [[-.007,.008,'383537'],[.001,.005,'625c59'],[.006,.002,'292726']])wire(t=>chest(side*(.082+.092*t),.832+.065*t+dy,.006),r,c,16,15)
 wire(t=>chest(side*(.009+.16*t),.609,.003),.0014,'393537',16,15)
}
wire(t=>chest(.012,.598+t*.48,.002),.002,'262529',20)
for(let y of [.68,.815,.95,1.085])ball(...chest(.03,y,.006),.012,.012,.008,'181718',4)
// Continuous skull. Cross sections in millimetres: height, radius, front, back, portrait row.
const rings=[[1398,67,44,-76,785],[1428,55,43,-69,783],[1442,52,48,-60,775],[1449,52,68,-59,761],[1455,53,91,-56,738],[1463,54,102,-54,719],[1474,56,105,-54,699],[1483,59,105,-56,676],[1494,64,100,-64,653],[1508,70,105,-65,609],[1520,77,107,-77,582],[1534,83,108,-86,546],[1551,88,109,-92,507],[1569,86,106,-93,464],[1578,86,106,-95,439],[1593,85,109,-96,401],[1606,84,109,-96,371],[1628,84,105,-91,316],[1654,82,99,-81,260],[1680,69,76,-65,210],[1700,28,46,-28,165],[1704,1,16,14,140]]
function pointHead(y,a){
 let i=1;while(i<rings.length-1&&rings[i][0]<y)i++
 const b=rings[i],c=rings[i-1],f=(y-c[0])/(b[0]-c[0])
 let [,w,front,back,py]=c.map((v,j)=>v+f*(b[j]-v))
 let x=w*sin(a)*1.043,X=Math.abs(x),z=(front+back+(front-back)*cos(a))/2
 function g(u,v,h,d){return Math.exp(-(((X-u)/h)**2+((y-v)/d)**2))}
 if(cos(a)>0){
  z+= (9*g(0,1556,12,34)+10*g(0,1539,15,12)+8*g(14,1535,8,7)
    -9*g(33,1578,19,12)+5*g(33,1577,12,6)+6*g(32,1595,25,8)
    +6*g(52,1544,32,28)+5*g(0,1515,24,4)+4*g(0,1507,20,4)-3*g(0,1494,21,6)
    +4*g(0,1476,30,12)-2*g(32,1511,7,11)+1.4*g(29,1570,14,3)-1.35*g(9,1537,4,3)-.9*g(0,1509,20,2))*Math.min(1,cos(a)*3)
 }
 let throat=Math.max(0,Math.min(1,(1510-y)/56))
 z-=throat*(front-48)*Math.max(0,cos(a))*(1-Math.max(0,cos(a))**4)*.79
 let ridge=3*Math.exp(-(((Math.abs(a)-.74-(y-1430)*.009)/.21)**2))*throat
 x+=ridge*sin(a);z+=ridge*cos(a)
 let v=(y-1543)/28,u=(z+6+6*v)/(16*Math.max(.7,1+.18*v)),r=Math.hypot(u,v)
 if(r<1.17){
 let h=3.9*Math.exp(-(((r-.79)/.18)**2))+1.9*Math.exp(-(((u+.24)/.28)**2+(v/.55)**2))-1.6*Math.exp(-(((u-.15)/.33)**2+(v/.36)**2))
 x+=Math.sign(x)*(h+1.6*Math.max(0,1-r*r))
 }
 let p=pep(x*.001,Math.max(1.451,y*.001),z*.001+.015)
 p[1]+=Math.min(0,(y-1451)*.001)
 return [p,[(75+.67*x)/160,(97+.263*(py-439)+.00009*(py-439)**2-.032*x)/200],cos(a),u,v]
}
function vertex(y,a){
 let [p,uv,fade,U,V]=pointHead(y,a),diff=(q,r)=>q[0].map((v,i)=>v-r[0][i])
 let [x,b,z]=diff(pointHead(y,a+.035),pointHead(y,a-.035)),[u,v,w]=diff(pointHead(y+2,a),pointHead(y-2,a))
 let n=[b*w-z*v,z*u-x*w,x*v-b*u],l=Math.hypot(...n)||1
 return [...p,...n.map(q=>q/l),fade,U,V,9,...uv]
}
let lastRing
const angles=Array.from({length:97},(_,i)=>(i-48)*Math.PI/48)
for(let sign of [-1,1])for(let i=-16;i<=16;i++)angles.push(sign*(1.60+i*.016))
angles.sort((a,b)=>a-b)
for(let i=0;i<=106;i++){
 let row=angles.map(a=>vertex(1398+306*i/106,a))
 if(i)for(let j=0;j<row.length-1;j++)verts.push(...lastRing[j],...lastRing[j+1],...row[j+1],...lastRing[j],...row[j+1],...row[j])
 lastRing=row
}
// Knit cuff overlaps temples and ears
loft([[1.554,.089,.107,.016],[1.569,.098,.119,.016],[1.594,.099,.12,.016],[1.601,.098,.119,.016],[1.605,.093,.113,.016],[1.628,.094,.113,.016],[1.651,.093,.11,.014],[1.67,.088,.103,.012],[1.688,.076,.087,.009],[1.703,.056,.063,.005],[1.712,.029,.035,.002],[1.715,.001,.001,0]],'30303c',12,160,
 ([x,y,z],a,i)=>{
 let w=.0016*sin(a*7+i*.23)+.0009*cos(12*a-i*.4)
 let fold=.004*Math.exp(-((sin(3*a)*7)**2))*Math.max(0,Math.min(1,(y-1.638)/.042))
 let f=1+(w-fold)*10
 return [x*f,y+(.023+.032*Math.max(0,cos(a))**2)*(i<5?1:Math.max(0,1-(i-4)/6)),z*f]
 })
// Six identical centres per mote. Vertex shader expands in camera space.
for(let i=0;i<118;i++){
 const centre=[rand()*3.5-1.42,.49+rand()*1.75,rand()*2.94-2.65]
 for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])verts.push(...centre,0,1,0,1,1,1,19,u,v)
}
// Camera-space left wrist, dimensions in millimetres
const wristStart=verts.length/12
function armTube(rows,color,m){
 function pt(i,j){let [x,w,h,z,y=0]=rows[i],a=j*Math.PI/14;return [x,y+w*cos(a),z+h*sin(a)]}
 for(let i=1;i<rows.length;i++)for(let j=0;j<28;j++)quad(pt(i-1,j),pt(i,j),pt(i,j+1),pt(i-1,j+1),color,m)
}
armTube([[-290,55,47,-50],[-69,41,33,-33],[-27,34,26,-26],[14,32,25,-25],[43,36,26,-26],[72,46,24,-27,-4],[125,45,21,-45,-6],[171,34,19,-64,-5],[181,4,4,-66]],'ba8063',21)
armTube([[-290,71,66,-50],[-92,55,50,-35],[-70,58,51,-34],[-59,51,43,-32],[-56,49,42,-32],[-29,45,39,-32],[-26,43,38,-32],[-26,32,30,-32]],'262830',22)
for(let i=0;i<6;i++)armTube([[-55+i*4,50-i*.72,43-i*.56,-32],[-53+i*4,50-i*.72,43-i*.56,-32]],'34353b',22)
for(let s of [-1,1]){
 for(let j=0;j<7;j++){
 let a=.39+j*.229
 function link(u,b,r){return [u,s*(34+r)*sin(b),(29+r)*cos(b)-25]}
 for(let [x,w] of [[-8,5.4],[0,9.9],[8,5.4]]){
 let r=x===0?.8:.1,l=x-w/2,h=x+w/2
 quad(link(l,a,r),link(h,a,r),link(h,a+.217,r),link(l,a+.217,r),'bac0c2',20)
 quad(link(l,a+.217,r),link(h,a+.217,r),link(h,a+.226,r-.8),link(l,a+.226,r-.8),'585e61',20)
 }
 }
 box(s*19,6,5,2.4,4,3.8,'a6aeb2',20)
}
box(-19,-7,5,2.4,4,3.8,'ababac',20)
function bevel(w,h,r,z){
 return [[w-r,h,z],[-w+r,h,z],[-w,h-r,z],[-w,-h+r,z],[-w+r,-h,z],[w-r,-h,z],[w,-h+r,z],[w,h-r,z]]
}
let prevBezel
for(let [w,h,r,z,tint] of [[18,15,4,0,'56585b'],[18.5,15.5,4,6,'acafb2'],[17,14.4,3,8,'e7e8e4'],[15.6,13,2.4,8.2,'a4a9ac'],[15.1,12.5,2,8.3,'272628'],[14.7,12.1,2,8.4,'65778a'],[14.4,11.8,2,8.5,'1c2123']]){
 let ring=bevel(w,h,r,z)
 if(prevBezel)for(let i=0;i<8;i++){let j=(i+1)%8;quad(prevBezel[i],prevBezel[j],ring[j],ring[i],tint,20)}
 prevBezel=ring
}
for(let j=0;j<8;j++)tri([0,0,8.5],prevBezel[j],prevBezel[(j+1)%8],'11191f',23)
box(0,-.8,8.6,26,13.8,.1,'808577',20)
box(0,-.8,8.74,24.8,12.8,.1,'b6c1a6',23)
function ink(x,y,w,h,tint='232c25',mat=23){box(x,y,8.92,w,h,.025,tint,mat)}
function label(str,x,y,unit,color){
 const letters={C:[7,4,4,4,7],A:[2,5,7,5,5],S:[7,4,7,1,7],I:[7,2,2,2,7],O:[7,5,5,5,7],M:[5,7,7,5,5],T:[7,2,2,2,2],U:[5,5,5,5,7],E:[7,4,6,4,7],Q:[7,5,5,7,1],R:[6,5,6,5,5],Z:[7,1,2,4,7]}
 for(let ch of str){
 letters[ch].forEach((row,i)=>{for(let j=0;j<3;j++)if(row&(4>>j))ink(x+j*unit,y-i*unit,unit*1.03,unit*1.03,color)})
 x+=4*unit
 }
}
label('CASIO',-11.4,10.3,.49,'eee9d9')
label('QUARTZ',3,10,.35,'d7bc8b')
label('TU',-10.9,4.4,.375,'30392e')
ink(0,1.94,22,.13);ink(0,-9.6,12,.3,'b04e39')
for(let j of [-1,1])ink(-3.06,-2.62+j*1.38,.56,.63)
for(let [i,x] of [-9.36,-5.58,-.58,3.23,7.36,10.27].entries()){
 let size=i<4?1:.69,y=i<4?-2.59:-3.57
 ;[[0,3,2.52,.46],[1.33,1.5,.46,2.58],[1.33,-1.5,.46,2.58],[0,-3,2.52,.46],[-1.33,-1.5,.46,2.58],[-1.33,1.5,.46,2.58],[0,0,2.52,.46]].forEach(([u,v,w,h],j)=>ink(x+u*size,y+v*size,w*size,h*size,'151c17',30+i*7+j))
}

const puffStart=verts.length/12
function finger(points,radii,color){
 function at(i,j){
 let [x,y,z]=points[i],a=j*Math.PI/10,r=radii[i]
 return [x,y+r*cos(a),z+r*sin(a)]
 }
 for(let i=1;i<points.length;i++)for(let j=0;j<20;j++)quad(at(i-1,j),at(i-1,j+1),at(i,j+1),at(i,j),color,80)
}
finger([[14,-23,0],[15,-23,0],[19,-23,-1],[30,-25,-4],[42,-31,-7],[64,-49,-10],[101,-78,-17]],[0,2.9,3.6,4,5,16,19],'bd8269')
finger([[14,-31,0],[16,-31,0],[20,-31,-1],[32,-33,-3],[47,-39,-9],[64,-49,-10]],[0,3.4,3.7,4.2,6,14],'b37960')
finger([[23,-39,0],[26,-39,0],[35,-41,-3],[59,-52,-12]],[0,4,5,14],'97614e')
wire(t=>[7+20*t,-37+20*t,16-47*t],1.78,'e1cba5',12,81)
ball(27,-17,-31,1.83,1.84,1.9,'ff6622',82)
const hqStart=verts.length/12
{
const paint='b5caba',white='ddd4bd',steel='726859',partition='777484',iron='635c58'
const B=(x,y,z,w,h,d,c=white,k=204)=>box(x,y,z,w,h,d,c,k)
const pipe=(a,b,r=.021,c=steel,k=205)=>wire(t=>a.map((v,i)=>v+(b[i]-v)*t),r,c,1,k)
const knob=(x,y,z,r,c=steel)=>ball(x,y,z,r,r,r,c,205)
function wall(x,z,w,d,y=1.5,h=3,k=200){B(x,y,z,w,h,d,paint,k)}
B(.96,-.06,-.5,7.6,.12,6.1,white,201)
B(.96,3.06,-.5,7.6,.12,6.1,white,202)
wall(-1.88,1.625,1.55,1.59,1.5,3,203);wall(-2.75,-.15,.2,5.1,1.5,3,203);wall(-.375,2.5,4.55,.2,1.5,3,203)
wall(-1.48,-2.86,2.34,.32);wall(1.48,-2.86,.84,.32)
wall(.375,-2.86,1.37,.32,.428,.856);wall(.375,-2.86,1.37,.32,2.82,.36)
wall(2.025,-2.83,.25,1.14);wall(2.025,.88,.25,3.04);wall(2.025,-1.45,.25,1.62,2.63,.74)
wall(3.4,-3.5,2.5,.2);wall(3.4,1.50,2.5,.2,1.5,3,203)
wall(4.75,-2.49,.2,1.82);wall(4.75,.41,.2,1.98,1.5,3,203);wall(4.75,-1.08,.2,1,2.59,.82)
for(let [x,z,w,d] of [[-.375,-2.68,4.55,.04],[1.88,.88,.04,3.04],[2.17,.38,.04,2.04],[3.4,-3.38,2.5,.04],[4.63,.41,.04,1.98],[3.4,1.38,2.5,.04],[-.37,2.38,4.54,.04]]) B(x,.043,z,w,.086,d,'716976')
// Radiator with recessed fins, supply valve and mounting rails.
for(let y of [.23,.637])pipe([-.29,y,-2.564],[1.16,y,-2.564],.029,'896d58')
for(let i=0;i<14;i++){
 const x=-.215+i*.092
 B(x,.437,-2.57,.066,.49,.108,'b4a994')
 B(x,.438,-2.507,.043,.423,.022,'dbd0b6')
}
knob(1.133,.65,-2.53,.042,'804b37')
// Double casement, vent and ledge
B(.375,1.74,-3.006,1.37,1.8,.026,'939ca7',206)
for(let x of [-.26,.526,1.01])for(let [w,z] of [[.084,-2.945],[.049,-2.904]])B(x,1.744,z,w,1.78,.057)
for(let y of [.91,2.58])B(.375,y,-2.94,1.36,.091,.113)
B(.138,2.235,-2.94,.76,.072,.113)
for(let x of [-.203,.466,.579,.949])B(x,1.748,-2.967,.017,1.59,.022,'8f8577')
B(.375,.865,-2.769,1.57,.066,.585);B(.375,.89,-2.482,1.56,.026,.032)
for(let x of [-.19,.92])B(x,.774,-2.594,.073,.12,.17,iron,205)
B(.531,1.71,-2.856,.024,.15,.035,steel,205)
for(let j=0;j<3;j++){
 let z=.25-1.10*j
 B(-2.589,1.11,z,.067,2.22,1.09,partition)
}
for(let j=0;j<4;j++){
 let z=.8-1.10*j
 B(-1.873,1.087,z,1.55,2.174,.062,partition)
 B(-1.102,1.09,z,.091,2.18,.134,partition)
 B(-1.102,.045,z,.118,.09,.16,'52515c')
 for(let y of [.32,1.87]){
  B(-1.048,y,z,.022,.1,.152,'867d75',205)
  for(let s of [-1,1])knob(-1.034,y,z+s*.048,.011)
 }
}
B(-1.102,2.193,-.85,.069,.042,3.45,iron,205)
for(let x of [-2.57,-1.94]){
 pipe([x,0,-1.38],[x,3,-1.38],.068,paint,204)
 for(let y of [.8,2.47])pipe([x,y,-1.38],[x,y+.068,-1.38],.083)
}
B(-2.171,2.696,-2.678,.365,.219,.05)
for(let i=0;i<13;i++)B(-2.314+i*.024,2.694,-2.644,.014,.15,.02,'211f22')
// Entry door, inset mouldings and latch
B(4.826,1.09,-1.08,.055,2.18,1,'cbbda9',207)
for(let z of [-1.56,-.60])B(4.767,1.09,z,.106,2.18,.055)
B(4.766,2.143,-1.08,.11,.07,.98)
for(let [y,z,w,h] of [[1.676,-1.28,.306,.677],[1.676,-.88,.306,.677],[1.098,-1.08,.71,.24],[.533,-1.28,.306,.626],[.533,-.88,.306,.626]]){
 B(4.79,y,z,.027,h,w,'bcad9c',207)
 for(let s of [-1,1]){
 B(4.766,y,z+s*w*.5,.038,h+.032,.031,white,207)
 B(4.766,y+s*h*.5,z,.038,.031,w,white,207)
 }}
B(4.75,1.203,-.683,.039,.082,.226,iron,205)
pipe([4.715,1.204,-.77],[4.715,1.204,-.565],.016)
knob(4.689,1.211,-.73,.025);knob(4.762,1.011,-.66,.026)
for(let j=0;j<12;j++){
 let z=-2.998+j*.114
 B(4.46,.46,z,.171,.646,.069,white,207)
 for(let y of [.139,.78])pipe([4.46,y,z-.043],[4.46,y,z+.043],.084,white,207)
 B(4.369,.46,z,.027,.616,.036,'c6b8a5',207)
}
for(let y of [.133,.782])pipe([4.454,y,-3.31],[4.454,y,-1.62],.033,white,207)
pipe([4.454,.782,-3.31],[4.454,3,-3.31],.026,white,207)
// Recessed enamel basins
for(let x of [2.77,3.65]){
 const ring=(j,w,d,h)=>{let a=j*Math.PI/16,f=v=>Math.sign(v)*Math.pow(Math.abs(v),.42);return [x+w*f(cos(a)),h,1.116+d*f(sin(a))]}
 let rows=[[.011,.011,.694],[.25,.148,.69],[.329,.213,.742],[.37,.241,.875],[.391,.26,.885],[.391,.26,.912],[.312,.188,.915],[.284,.166,.863],[.19,.094,.743],[.025,.025,.739]]
 for(let i=1;i<rows.length;i++)for(let j=0;j<32;j++)quad(ring(j,...rows[i-1]),ring(j+1,...rows[i-1]),ring(j+1,...rows[i]),ring(j,...rows[i]),white,208)
 B(x,.742,1.116,.065,.008,.065,steel,205)
 pipe([x,.392,1.116],[x,.71,1.116],.036,white,207)
 pipe([x,.42,1.116],[x,.42,1.401],.03,white,207)
 for(let y of [.405,.565,.64])pipe([x,y,1.116],[x,y+.042,1.116],.048,iron)
 wire(t=>[x,.918+.206*sin(t*2.7),1.324-.216*t],.014,'a4a39c',18,205)
 for(let i of [-1,1])knob(x+i*.067,.936,1.319,.032)
}
B(3.314,1.65,1.36,1.228,.845,.035,'729192',209)
for(let s of [-1,1]){
 B(3.314+s*.632,1.65,1.321,.047,.92,.065)
 B(3.314,1.65+s*.439,1.321,1.31,.048,.065)
}
for(let y of [2.36,2.46]){
 pipe([-2.588,y,-2.7],[-2.588,y,2.4],.032,partition,204)
 pipe([2.15,y,1.343],[4.65,y,1.343],.032,partition,204)
}
for(let [x,z] of [[1.29,.21],[3.45,-.58]]){
 pipe([x,2.967,z],[x,3,z],.081,white,204)
 pipe([x,2.971,z],[x,2.971,1.33],.009,iron)
}
pipe([3.45,2.97,1.34],[3.45,2.385,1.34],.012,iron)
B(3.45,2.635,1.344,.1,.095,.08)
pipe([-.53,2.865,-.25],[-.53,3,-.25],.052,white,204)
ball(-.53,2.82,-.25,.086,.093,.086,'ffdfa6',210)
for(let [x,z] of [[1.38,.05],[4.12,-.32]]){
 B(x,.004,z,.186,.008,.186,iron,205)
 for(let i=-3;i<=3;i++)B(x+.021*i,.009,z,.012,.003,.143,'151313')
}
}

const surfaceURL='data:image/png;base64,@@surfaces.png@@'
const renderer=new THREE.WebGLRenderer({canvas:c,context:gl,antialias:true})
renderer.autoClear=false
const camera=new THREE.Camera(), world=new THREE.Scene(), wrist=new THREE.Scene(),puff=new THREE.Scene()
const params={}
for(const key of 'draw offer say aspect t headYaw lift clockSec low light done focus found bright sceneRound'.split(' '))params[key]={value:0}
for(const key of ['look','eye','right','up'])params[key]={value:new THREE.Vector3()}
function mask(bytes,w,h){
 const tex=new THREE.DataTexture(bytes,w,h,THREE.RedFormat)
 tex.magFilter=tex.minFilter=THREE.LinearFilter
 tex.needsUpdate=true
 return tex
}
params.contactMap={value:mask(floorAO,sizeAO,sizeAO)}
params.wallsAO={value:mask(wallMask,768,1056)}
function picture(src){
 const tex=new THREE.Texture()
 tex.flipY=false
 const img=new Image()
 img.onload=()=>{tex.image=img;tex.needsUpdate=true}
 img.src=src
 return tex
}
params.details={value:picture('data:image/png;base64,@@details.png@@')}
params.ghost={value:picture('data:image/webp;base64,@@ghost.webp@@')}
params.faceMap={value:picture('data:image/png;base64,@@face.png@@')}
params.portrait={value:picture(photo)}
params.surfaces={value:picture(surfaceURL)}
for(const tex of [params.surfaces,params.details,params.faceMap,params.portrait])tex.value.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
const data=new THREE.InterleavedBuffer(new Float32Array(verts),12)
const material=new THREE.RawShaderMaterial({vertexShader,fragmentShader,uniforms:params,glslVersion:THREE.GLSL3,side:THREE.DoubleSide})
function batch(scene,start,count){
 const geo=new THREE.BufferGeometry()
 for(const [name,n,k] of [['position',3,0],['norm',3,3],['color',3,6],['kind',1,9],['uv',2,10]])geo.setAttribute(name,new THREE.InterleavedBufferAttribute(data,n,k))
 geo.setDrawRange(start,count)
 const obj=new THREE.Mesh(geo,material)
 obj.frustumCulled=false
 scene.add(obj)
}
batch(world,0,wristStart)
batch(wrist,wristStart,puffStart-wristStart)
batch(puff,puffStart,hqStart-puffStart)
const hqScene=new THREE.Scene();batch(hqScene,hqStart,verts.length/12-hqStart)
const keys=new Set(),eye=[0,1.58,1.75],targets=[[0,2.145,-.1,.16],[-1.14,1.48,-2.94,.225],[2.59,1.818,-1.92,.15],[-2.12+pepShift,1.44,-1.92,.43]]
let yaw=0,pitch=.12,mode='start',lamp=false,found=0,focus=0,elapsed=0,until=0,last=0,light=0,done=0,ctx
const ready=()=>lamp&&found===3
const tracks={bedtime47:"@@bedtime47.wav@@","music": "@@duna.mp3@@", "hello": "@@hello.mp3@@", "go": "@@go.mp3@@", "bulb": "@@bulb.mp3@@", "frameHint": "@@frameHint.mp3@@", "shelf": "@@shelf.mp3@@"}
let mix,muted=false,greeted=false,voiceUntil=0,walked=0,foot=1
tracks.chaseCry47='@@chaseCry47.wav@@'
tracks.snap47='@@snap47.wav@@'
tracks.coach47='@@coach47.wav@@'
tracks.panic47='@@panic47.wav@@'
tracks.no47='@@no47.wav@@'
tracks.hurry47='@@hurry47.wav@@'
tracks.calls47='@@calls47.wav@@'
tracks.wakeBell47='@@wakeBell47.wav@@'
tracks.whimper47='@@whimper47.wav@@'
tracks.alarm47='@@alarm47.wav@@'
tracks.keys47='@@keys47.wav@@'
tracks.time47='@@time47.wav@@'
tracks.dream47='@@dream47.wav@@'
tracks.neck47='@@neck47.wav@@'
tracks.briefing47='@@briefing47.wav@@'
tracks.getMask47='@@getMask47.wav@@'
tracks.setMask47='@@setMask47.wav@@'
tracks.machine47='@@machine47.wav@@'
tracks.rhythm47='@@rhythm47.wav@@'
tracks.getShot47='@@getShot47.wav@@'
tracks.cellEntry47='@@cellEntry47.wav@@'
tracks.shame47='@@shame47.wav@@'
tracks.disgrace47='@@disgrace47.wav@@'
tracks.escapeB47='@@escapeB47.wav@@'
tracks.escapeC47='@@escapeC47.wav@@'
tracks.escapeD47='@@escapeD47.wav@@'
tracks.escapeE47='@@escapeE47.wav@@'
tracks.credits47='@@littleDarkAge47.wav@@'
tracks.trial247='@@trial247.wav@@'
tracks.trial347='@@trial347.wav@@'
tracks.trial447='@@trial447.wav@@'
tracks.trial547='@@trial547.wav@@'
tracks.rest47='@@rest47.wav@@'
tracks.cellTalk547='@@cellTalk547.wav@@'
tracks.cellTalk647='@@cellTalk647.wav@@'
tracks.cellTalk747='@@cellTalk747.wav@@'
tracks.cellTalk847='@@cellTalk847.wav@@'
tracks.cellTalk947='@@cellTalk947.wav@@'
tracks.morning147='@@morning147.wav@@'
tracks.morning247='@@morning247.wav@@'
tracks.morning347='@@morning347.wav@@'
tracks.applause47='@@applause47.wav@@'
tracks.laughter47='@@laughter47.wav@@'
tracks.callClap47='@@callClap47.wav@@'
tracks.callLaugh47='@@callLaugh47.wav@@'
tracks.trial647='@@trial647.wav@@'
tracks.trial747='@@trial747.wav@@'
tracks.trial847='@@trial847.wav@@'
tracks.trial947='@@trial947.wav@@'
tracks.lifeTerm47='@@lifeTerm47.wav@@'
tracks.cellTalk1047='@@cellTalk1047.wav@@'
tracks.cellNextStage47='@@cellNextStage47.wav@@'
tracks.cellTalk1347='@@cellTalk1347.wav@@'
tracks.cellTalk1447='@@cellTalk1447.wav@@'
tracks.cellTalk1247='@@cellTalk1247.wav@@'
tracks.cellFuture47='@@cellFuture47.wav@@'
tracks.cellYears47='@@cellYears47.wav@@'
tracks.cellRelief47='@@cellRelief47.wav@@'
tracks.cellHope47='@@cellHope47.wav@@'
tracks.cellAge47='@@cellAge47.wav@@'
tracks.cellFate47='@@cellFate47.wav@@'
tracks.law47='@@law47.wav@@'
tracks.late47='@@late47.wav@@'
tracks.windowsLag47='@@windowsLag47.mp3@@'
tracks.apology47='@@apology47.wav@@'
tracks.panicDoc47='@@panicDoc47.wav@@'
tracks.blame47='@@blame47.wav@@'
tracks.surgeon47='@@surgeon47.wav@@'
tracks.courtBoo47='@@courtBoo47.wav@@'
tracks.courtShout47='@@courtShout47.wav@@'
tracks.courtMother47='@@courtMother47.wav@@'
tracks.courtFather47='@@courtFather47.wav@@'
tracks.courtLife47='@@courtLife47.wav@@'
tracks.courtTime47='@@courtTime47.wav@@'
tracks.verdict47='@@verdict47.wav@@'
tracks.escape47='@@escape47.wav@@'
tracks.cellAmbient47='@@cellAmbient47.m4a@@'
tracks.morning47='@@morning47.wav@@'
tracks.corner47='@@corner47.wav@@'
tracks.tea47='@@tea47.wav@@'
tracks.dinner47='@@dinner47.wav@@'
tracks.summer47='@@summer47.mp3@@'
tracks.segaSunset47='@@segaSunset47.mp3@@'
tracks.decadence47='@@decadence47.mp3@@'
tracks.family47='@@family47.m4a@@'
tracks.firstDate47='@@firstDate47.mp3@@'
tracks.occupied47='@@occupied47.mp3@@'
tracks.scream47='@@scream47.mp3@@'
tracks.song='@@ak47.mp3@@'
tracks.hinge='@@hinge.mp3@@'
tracks.shock='@@shock.mp3@@'
tracks.night='@@night.mp3@@'
tracks.returnPep='@@returnPep.mp3@@'
tracks.returnDek='@@returnDek.mp3@@'
tracks.returnSan='@@returnSan.mp3@@'
tracks.afterZ='@@afterPipesZ.mp3@@'
tracks.afterP='@@afterPipesP.mp3@@'
tracks.afterD='@@afterPipesD.mp3@@'
tracks.afterS='@@afterPipesS.mp3@@'
tracks.mid0='@@midHome0.mp3@@'
tracks.mid1='@@midHome1.mp3@@'
tracks.mid2='@@midHome2.mp3@@'
tracks.mid3='@@midHome3.mp3@@'
tracks.mid4='@@midHome4.mp3@@'
// OPTIONAL_VOICES
const clips={}
function bus(target,level){
 const g=ctx.createGain();g.gain.value=level;g.connect(target);return g
}
function audio(){
 if(ctx){ctx.resume();return}
 ctx=new AudioContext()
 const main=bus(ctx.destination,.86),music=bus(main,0),room=bus(main,.26)
 const pan=ctx.createStereoPanner(),voice=ctx.createStereoPanner()
 const wall=ctx.createBiquadFilter();wall.frequency.value=680;wall.Q.value=-3
 const echo=ctx.createDelay();echo.delayTime.value=.166
 const reverb=ctx.createConvolver(),ir=ctx.createBuffer(2,ctx.sampleRate*1.65,ctx.sampleRate)
 for(let ch=0;ch<2;ch++){
 const a=ir.getChannelData(ch)
 for(let i=0;i<a.length;i++)a[i]=i<.023*ctx.sampleRate?0:(Math.random()*2-1)*(1-i/a.length)**4
 }
 reverb.buffer=ir;reverb.connect(main);room.connect(reverb)
 wall.connect(pan);pan.connect(music);music.connect(echo);echo.connect(bus(main,.32));echo.connect(bus(echo,.23));music.connect(bus(reverb,.85))
 voice.connect(main);voice.connect(bus(reverb,.16))
 const noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
 const samples=noise.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=2*Math.random()-1
 mix={music,pan,wall,voice,main,room,noise}
 for(const [name,encoded] of Object.entries(tracks)){
 if(exploration?.title==='Дача'&&!['hinge','shock','puff','dekLoop'].includes(name))continue
 ctx.decodeAudioData(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)).buffer).then(buf=>{
 clips[name]=buf
 if(name==='music'){
 const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(wall);src.start()
 }
 }).catch(()=>note('Ошибка аудио · '+name))
 }
 if(exploration?.ownAmbience)return
 for(const hz of [53,54,103]){
 const src=ctx.createOscillator();src.frequency.value=hz;src.connect(bus(main,hz===53?.017:.006));src.start()
 }
}
function fx(hz,duration,level,lag=0,side=0,pitch=0){
 if(!mix)return
 const t=ctx.currentTime+lag,src=pitch?ctx.createOscillator():ctx.createBufferSource()
 if(pitch){src.frequency.value=pitch;src.frequency.exponentialRampToValueAtTime(pitch*.72,t+duration)}
 else src.buffer=mix.noise
 const filter=ctx.createBiquadFilter(),pan=ctx.createStereoPanner(),env=ctx.createGain()
 filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=.74;pan.pan.value=side
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(level,t+.009);env.gain.exponentialRampToValueAtTime(.0001,t+duration)
 src.connect(filter);filter.connect(env);env.connect(pan);pan.connect(mix.main);pan.connect(mix.room)
 src.start(t);src.stop(t+duration)
}
let actor=-1
function mouthLevel(){
 if(!mix?.line||ctx.currentTime>=voiceUntil)return 0
 const b=mix.line.buffer,data=b.getChannelData(0)
 const i=Math.max(0,Math.floor((ctx.currentTime-voiceUntil+b.duration)*b.sampleRate))
 let power=0
 for(let j=i;j<Math.min(i+1024,data.length);j+=4)power+=data[j]*data[j]
 return Math.min(1,Math.max(0,Math.sqrt(power/256)*6-.035))
}
function speak(key){
 if(!mix||!clips[key])return
 if(mix.line)mix.line.stop()
 const src=ctx.createBufferSource();src.buffer=clips[key];src.connect(mix.voice);src.start();mix.line=src
 voiceUntil=ctx.currentTime+src.buffer.duration
 actor=/^v[045]$/.test(key)?0:/^v[123]$/.test(key)?1:-1
}
function soundFrame(dt,travel){
 if(!mix)return
 const t=ctx.currentTime,dx=AX-eye[0],dz=4.4-eye[2],d=Math.hypot(dx,dz)
 const pepD=Math.hypot(eye[0]+2.12-pepShift,eye[2]+1.92)
 const pan=(x,z)=>Math.max(-1,Math.min(1,(x*cos(yaw)+z*sin(yaw))/Math.max(.1,Math.hypot(x,z))))
 if(!hq&&!greeted&&pepD<1.78&&clips.hello&&conversation<0&&voiceUntil<t){speak('hello');greeted=true}
 const speaking=t<voiceUntil
 say=speaking?.18+.8*Math.sin(t*15)**2:0
 mix.pan.pan.setTargetAtTime(.74*pan(dx,dz),t,.08)
 const speaker=returned&&actor===3?midSeat.root.position:returned&&actor===2?seatedZema.root.position:returned&&actor>=0?pair[actor].p.position:null
 mix.voice.pan.setTargetAtTime(hq?0:.64*pan((speaker?.x??-2.12+pepShift)-eye[0],(speaker?.z??-1.92)-eye[2]),t,.05)
 mix.wall.frequency.setTargetAtTime(440+1650/d,t,.18)
 mix.music.gain.setTargetAtTime((muted||hq?0:.45/(1+d*.55))*(speaking?.27:1),t,.15)
 walked+=travel
 if(walked>.76){
 walked=0;foot*=-1
 const src=ctx.createBufferSource(),env=ctx.createGain(),pan=ctx.createStereoPanner()
 src.buffer=mix.noise
 const low=ctx.createBiquadFilter(),soft=ctx.createBiquadFilter()
 low.type=soft.type='lowpass'
 low.frequency.value=185+Math.random()*42;soft.frequency.value=285
 low.Q.value=soft.Q.value=-4
 pan.pan.value=foot*.105
 env.gain.setValueAtTime(0,t)
 env.gain.linearRampToValueAtTime(.32+Math.random()*.06,t+.024)
 env.gain.exponentialRampToValueAtTime(.074,t+.095)
 env.gain.exponentialRampToValueAtTime(.0001,t+.275)
 src.connect(low);low.connect(soft);soft.connect(env);env.connect(pan);pan.connect(mix.main)
 src.start(t,Math.random()*.65);src.stop(t+.28)
 }
}
function note(s){$('msg').textContent=s;until=elapsed+3.4}
function overlay(m,html){keys.clear();mode=m;panel.innerHTML=html;panel.style.display='grid';$('hud').hidden=true}
function play(){mode='play';panel.style.display='none';$('hud').hidden=false}
function pause(){if(['start','pause','end'].includes(mode))return;exploration?.pause?.();ctx?.suspend();overlay('pause','<small>ПАУЗА</small><h1>'+ (exploration?exploration.title:hq?'Штаб':'Подвал') +'</h1>Нажми, чтобы продолжить')}
function polaroid(){
 return `<rect x="7" y="10" width="370" height="424" fill="#24150b" opacity=".34"/>
 <path d="M0 0H370V424H0Z" fill="#cfc4aa" stroke="#cfc3ac"/>
 <svg x="14" y="14" width="342" height="326" viewBox="0 0 684 652"><image href="${photo}" xlink:href="${photo}" y="-110" width="684" height="1216"/></svg>
 <g text-anchor="middle" fill="#242b35" font-size="19" class="handwriting">
 <text x="185" y="373">${caption.split(' самые')[0]} самые</text>
 <text x="185" y="400">${caption.split('самые ')[1]}</text></g>`
}
function book(){
 let dots='',seed=1
 const r=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<820;i++)dots+='<circle cx="'+Math.floor(43+r()*1010)+'" cy="'+Math.floor(50+r()*536)+'" r="'+(.35+r()**5*2.7).toFixed(2)+'"/>'
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1100 666" width="1100" height="666" class="journal" font-family="Georgia, serif" fill="#241a13">
 <defs>
 <linearGradient id="spine"><stop stop-color="#6f4219" stop-opacity=".47"/><stop offset=".045" stop-color="#a69677" stop-opacity=".05"/><stop offset=".39" stop-color="#d0b98e" stop-opacity=".21"/><stop offset=".485" stop-color="#6c3e1d" stop-opacity=".36"/><stop offset=".5" stop-color="#301808" stop-opacity=".88"/><stop offset=".516" stop-color="#6b4026" stop-opacity=".36"/><stop offset=".62" stop-color="#b6a07c" stop-opacity=".2"/><stop offset=".94" stop-color="#fff6cd" stop-opacity=".05"/><stop offset="1" stop-color="#693715" stop-opacity=".5"/></linearGradient>
 <radialGradient id="paper" r=".68"><stop stop-color="#c3af86"/><stop offset=".75" stop-color="#a18a62"/><stop offset="1" stop-color="#604329"/></radialGradient>
 <radialGradient id="stain"><stop stop-color="#29190b" stop-opacity="0"/><stop offset=".62" stop-color="#29190b" stop-opacity=".04"/><stop offset="1" stop-color="#1b1108" stop-opacity=".57"/></radialGradient>
 <filter id="smudge"><feTurbulence baseFrequency=".022 .036" numOctaves="5" seed="12"/><feColorMatrix values="0 0 0 0 .11 0 0 0 0 .073 0 0 0 0 .035 2 0 0 0 -.83"/></filter>
 <filter id="fibers"><feTurbulence type="fractalNoise" baseFrequency=".46" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
 <path id="pages" d="M41 54Q240 13 490 36L550 56Q660 10 1057 46L1061 209L1057 218L1062 230L1059 584Q715 557 550 606Q446 564 42 591L44 395L49 386L42 380Z"/>
 <clipPath id="cut"><use xlink:href="#pages"/></clipPath>
 <pattern id="back" width="16" height="16" patternUnits="userSpaceOnUse"><path fill="#8d352b" d="M0 0H16V16H0Z"/><path stroke="#e8c793" fill="none" d="M0 8L8 0L16 8L8 16Z"/></pattern>
 </defs>
 <path d="M22 43Q330 0 550 48Q830 5 1078 38L1084 606Q759 578 550 626Q321 584 16 615Z" fill="#50281f" stroke="#28150e" stroke-width="9"/>
 <use xlink:href="#pages" fill="#bb915b" stroke="#715231" stroke-width="4" transform="translate(0 13)"/>
 <use xlink:href="#pages" fill="#ddc59b" stroke="#896741" stroke-width="3" transform="translate(0 7)"/>
 <use xlink:href="#pages" fill="url(#paper)"/><use xlink:href="#pages" fill="url(#spine)"/>
 <g clip-path="url(#cut)"><rect width="1100" height="630" filter="url(#fibers)" opacity=".32"/>
 <g fill="#67360e" opacity=".22">${dots}</g>
 <g stroke="#914d23" opacity=".18" fill="none"><circle cx="976" cy="452" r="94" stroke-width="7" stroke-dasharray="262 13 93 9"/><circle cx="971" cy="451" r="89" stroke-width="2"/><circle cx="92" cy="150" r="56" stroke-width="6"/></g></g>
 <path d="M932 31L996 36L989 122L961 101L926 116Z" fill="#812f24"/>
 <path d="M940 32L934 104L961 91L982 108L989 37" stroke="#daa378" stroke-dasharray="4 4" fill="none"/>
 <g font-family="monospace" font-size="16" letter-spacing="3"><text x="90" y="88">01 / ПОДВАЛ</text><text x="609" y="88">НАХОДКИ</text></g>
 <path d="M86 100Q296 94 484 104M607 102Q744 97 903 101" stroke="#5d3925" stroke-width="1.5" fill="none"/>
 ${found&1?`<g transform="translate(113 126) scale(.93) rotate(-3 185 210)">${polaroid()}
 <path d="M107 -14L259 -11L257 21L109 18Z" fill="#d0bc93" opacity=".79"/></g>`:
 '<g transform="rotate(-3 280 300)"><rect x="104" y="128" width="364" height="390" stroke="#7b633d" fill="none" stroke-dasharray="10 5" stroke-width="2"/><text x="284" y="345" font-size="24" text-anchor="middle" font-style="italic">Место для фотографии</text></g>'}
 <g transform="translate(810,274)">
 ${found&2?`<g transform="rotate(-16) translate(-140 -117)">
 <rect x="6" y="13" width="169" height="237" rx="10" fill="#493224" opacity=".4"/>
 <rect width="169" height="237" rx="10" fill="#bcaf91" stroke="#68473a" stroke-width="2"/>
 <rect x="9" y="9" width="151" height="219" rx="6" fill="url(#back)"/>
 <circle cx="84" cy="118" r="45" fill="#8d352b" stroke="#f1dfb7" stroke-width="4"/><text x="84" y="138" font-size="61" fill="#f3deb1" text-anchor="middle">♠</text></g>
 <g transform="rotate(12) translate(-24 -130)">
 <rect x="6" y="9" width="167" height="237" rx="10" fill="#442814" opacity=".4"/>
 <rect width="167" height="237" rx="10" fill="#c7b89b" stroke="#4b392f" stroke-width="2"/>
 <rect x="8" y="8" width="151" height="221" rx="5" fill="none" stroke="#954536"/>
 <text x="84" y="38" font-weight="bold" font-size="20" letter-spacing="3" text-anchor="middle">JOKER</text>
 <g stroke="#372922" stroke-width="3"><path d="M48 128L23 71L68 95L85 57L102 95L145 71L120 128Z" fill="#a0362b"/>
 <path d="M48 128Q83 207 120 128Q84 113 48 128Z" fill="#dfbe84"/>
 <path d="M64 133l11 6M105 133l-11 6M72 149Q84 159 97 149" fill="none"/>
 <circle cx="23" cy="71" r="6"/><circle cx="85" cy="57" r="6"/><circle cx="145" cy="71" r="6"/></g>
 <text x="84" y="210" font-size="29" text-anchor="middle" fill="#943426">♦</text></g>`:
 '<circle r="100" fill="none" stroke="#634932" stroke-width="2" stroke-dasharray="5 6"/><text text-anchor="middle" y="26" font-size="92" font-style="italic" opacity=".47">?</text>'}
 </g>
 <g class="handwriting" text-anchor="middle">
 <text x="810" y="465" font-size="37" fill="#511e17">${found&2?'Покерная колода':'Предмет не найден'}</text>
 <path d="M684 477Q810 482 936 472" stroke="#762f26" stroke-width="2" fill="none"/>
 ${found&2?'<text x="810" y="522" font-size="25">Десять карт. Десятая — джокер.</text>':''}</g>
 <g clip-path="url(#cut)">
 <rect x="30" y="24" width="1040" height="590" fill="url(#stain)" opacity=".51"/>
 <rect width="1100" height="608" opacity=".39" filter="url(#smudge)"/>
 <path d="M37 151L143 42M1066 379L901 578M367 584L547 339M954 32L1065 146" stroke="#ffe8b1" stroke-width="2" opacity=".16" fill="none"/>
 <path d="M37 154L143 45M1066 382L901 581M367 587L547 342M954 35L1065 149" stroke="#281910" stroke-width="2" opacity=".22" fill="none"/>
 <path d="M41 160l26 7 -26 -2M1060 357l-47 8 47 -3M1061 465l-24 -5 24 11M117 590l9 -21 -3 22M42 390l40 -11 -40 16" fill="#51351c" opacity=".78"/>
 </g>
 <g font-family="monospace" font-size="16"><text x="86" y="567">Фотографии: ${found&1}/1</text><text x="1008" y="561" text-anchor="end">Предметы: ${found>>1}/1</text></g>
 <text x="550" y="654" font-family="Arial" font-size="19" fill="#efe9db" text-anchor="middle">${found&1?'E — рассмотреть фото　 ·　 ':''}Tab — закрыть</text></svg>`
}
function view(album,replay=false){
 if(album){page=0;albumView();return}
 overlay(replay?'replay':'photo','<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" class="print" viewBox="0 0 400 488"><g transform="translate(12 13) rotate(-1 185 210)">'+polaroid()+'</g><text x="200" y="474" fill="#fff" text-anchor="middle" font-size="15">E — в журнал</text></svg>')
}
let nightmare=null
let hq=false
function enterHQ(){
 hq=true;watchStart=null;keys.clear();eye.splice(0,3,.28,1.58,1.96);yaw=.025;pitch=.025;focus=0;elapsed=0;until=0
 $('msg').textContent='';$('prompt').textContent='';$('help').textContent=''
 if(mix){mix.music.gain.cancelScheduledValues(ctx.currentTime);mix.music.gain.setTargetAtTime(0,ctx.currentTime,.1)}
}
function canWalk(x,z){
 const inRoom=x> -2.44&&x<1.70&&z> -2.48&&z<2.19
 const entry=x>2.35&&x<4.44&&z> -3.18&&z<1.18
 const passage=x>1.49&&x<2.56&&z> -2.06&&z<-.84
 return (inRoom||entry||passage)&&!(x<-.88&&(z>.6||z< -2.31||!opened.some((o,i)=>o&&doors[i].rotation.y>1.3&&Math.abs(z-.25+i*1.1)<.303&&x> -1.61)))&&!(z< -1.6&&x>-.43&&x<1.25)&&!(x>4.13&&z< -1.47)&&!(x>2.23&&x<4.24&&z>.63)&&!(x>-.52&&x<1.34&&z< -2.29)
}
let exploration=null
function enterExplore(flat,pipes=false,mid=false,night=false){
 pipes=pipes||mid
 hq=true;ending=washing=-1;watchStart=null;elapsed=until=focus=0;keys.clear()
 if(pipes){eye.splice(0,3,2.04,1.58,24.5);yaw=.42;pitch=-.11}
 else if(flat){eye.splice(0,3,1.6,1.58,6.12);yaw=.24;pitch=-.12}
 else{eye.splice(0,3,5.25,1.58,15.75);yaw=.34;pitch=-.06}
 c.style.filter=c.style.transform='';$('fade').style.opacity=0
 $('msg').textContent=$('prompt').textContent=''
 const area=mid?buildMidy():pipes?buildTruby():flat?buildApartment(night):buildZarya()
 const cam=new T.PerspectiveCamera(69,1,.04,pipes?110:48)
 const drawHD=pipes&&clearScene(T,renderer,area.scene,mid?'midy':'truby')
 exploration={
  id:mid?"midy":pipes?"truby":flat?"flat47":"zarya",nextStage:area.nextStage,click:area.click,mid,pipes,pause:area.pause,resume:area.resume,locked:area.locked,ownAmbience:flat||pipes,title:mid?'Хата Миды':pipes?'Трубы':flat?'47 квартира':'Заря',free:area.free,
  key(k){
   if(area.outside?.())return ['KeyM','KeyE','Tab','KeyT'].includes(k)
   if(flat&&k==='KeyM'){area.toggleAmbience();return true}
   if(pipes){if(k==='KeyR'&&area.report)return area.report();if(k==='KeyE')area.use();return k==='KeyE'}
   if(k==='KeyE')area.use?.(night)
   return ['Tab','KeyT','KeyE'].includes(k)
  },
  tick(dt){
   $('help').textContent=pipes&&elapsed<4?(mid?'Хата Миды':'Трубы')+' · WASD — идти · Shift — бег · мышь — смотреть':''
   area.tick(dt,+night,night)
  },
  draw(w,h,look){
   cam.aspect=w/h;cam.updateProjectionMatrix();cam.position.fromArray(eye)
   cam.lookAt(...eye.map((n,i)=>n+look[i]));area.reflect?.(renderer,cam);renderer.clear();if(drawHD)drawHD(cam);else renderer.render(area.scene,cam);area.drawPickup?.(renderer,cam.aspect)
  }
 }
}
c.onmousedown=e=>{if(mode==='play'&&e.button===0)exploration?.click?.()}
let shoreActive=false,nagSeat=null,nagEgg=false,nagLine=-1,nagNext=0,nagNear=false
const directDacha=globalThis.location?.hash==='#dacha'||(!globalThis.location?.hash&&globalThis.location?.pathname?.endsWith('/Dacha-Retro05.html'))
let dachaReady=false
if(directDacha){
 panel.style.background='#101623'
 panel.style.cursor='wait'
 panel.innerHTML='<small>08 / ДАЧА КОСТЯНА</small><p>Загрузка…</p>'
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  try{
   enterDacha()
   panel.innerHTML='<button id="dacha" style="color:inherit;background:none;border:0;cursor:pointer;font:inherit"><small>08 / 5 МИНУТ НАЗАД</small><h1>Дача Костяна</h1>Нажми в любом месте, чтобы войти</button>'
   panel.style.cursor='pointer'
   dachaReady=true
  }catch(err){panel.textContent='Ошибка загрузки дачи · '+err.message;console.error(err)}
 }))
}
if(back47){
 panel.innerHTML='<small>'+(afterDacha8?'08 / ДАЧА КОСТЯНА':'07 / 47 КВАРТИРА')+'</small><h1>С возвращением</h1><p>Нажми, чтобы вернуться в подвал</p>'
 panel.dataset.court='2'
}
if(globalThis.location?.hash==='#afterYard'){
 panel.innerHTML='<small>06 / ДВОР ЛЁХИ</small><h1>Завтра выйдешь?</h1><p>Нажми, чтобы вернуться в подвал</p>'
 panel.dataset.court='1'
}
if(globalThis.location?.hash==='#kostya'){
 queueMicrotask(()=>enterBedroom())
 panel.replaceChildren(document.getElementById('bedroom'))
 const gate=panel.firstElementChild
 gate.id='startKostya'
 gate.innerHTML='<small>07 / 5 МИНУТ НАЗАД</small><h1>47 квартира</h1><p>Нажми, чтобы войти</p>'
 gate.style.cssText='color:inherit;background:none;border:0;cursor:pointer'
}
panel.onclick=e=>{
 if(mode==='start'&&e.target.id==='home47'){location.hash='after47';location.reload();return}
 if(mode==='start'&&(e.target.id==='homeYard'||panel.dataset?.court)){
  delete panel.dataset.court;startCourtReturn();return
 }
 if(mode==='start'&&(e.target.id==='pep'||e.target.id==='yard6')){
  location.assign(e.target.dataset.url+(e.target.id==='yard6'?'#fromMenu':''))
  return
 }
 if(mode==='start'&&(e.target.id==='nab'||e.target.id==='homeNab'||panel.dataset?.shore)){
  const direct=e.target.id==='homeNab'
  delete panel.dataset.shore
  startShore(direct);return
 }
 if(e.target.classList?.contains('locations'))return
 if(mode==='start'){
  if(directDacha){
   if(!dachaReady)return
   panel.style.background=''
   panel.style.cursor=''
  }else if(e.target.id==='dacha')enterDacha()
  if(e.target.id==='bedroom')enterBedroom()
  if(e.target.id==='midy')enterExplore(false,false,true)
  if(e.target.id==='homeMidy'){enterReturn(3)}
  if(e.target.id==='shtab')enterHQ()
  if(e.target.id==='homeHQ'||e.target.id==='homePipes')enterReturn(e.target.id==='homePipes')
 }

 if((mode==='start'||mode==='end')&&['zarya','flat47','truby'].includes(e.target.id)){enterExplore(e.target.id==='flat47',e.target.id==='truby');mode='start'}
 if(mode==='end'){if(panel.textContent.includes('Сначала'))location.reload();return}
 if(!['pause','start'].includes(mode))return
 if(mode==='start'){$('fade').style.transition='none';$('fade').style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>{$('fade').style.transition='';$('fade').style.opacity=0}))}
 audio();exploration?.resume?.();play();c.requestPointerLock()?.catch(pause)
}
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&!midPC)pause()}
window.onblur=()=>{if(!midPC)pause()}
document.onmousemove=e=>{
 if(mode!=='play'||!document.pointerLockElement)return
 if(exploration?.locked?.()){
  exploration.lookAround?.(e.movementX,e.movementY)
  return
 }
 yaw+=e.movementX*.0022
 pitch=Math.max(-1.51,Math.min(1.51,pitch-e.movementY*.0022))
}
let smoked=false,watchStart=null
const firstTime=23*3600+40*60
function finish(){
 fx(2700,.32,.053)
 if(mix){const t=ctx.currentTime;mix.music.gain.cancelScheduledValues(t);mix.music.gain.setTargetAtTime(0,t+6,.86)}
 watchStart=last
 if(ctx?.createBuffer){
 for(const [delay,duration,hz,level] of [[6.7,1.12,2150,.052],[7.94,1.46,790,.084]]){
 const buf=ctx.createBuffer(1,Math.floor(ctx.sampleRate*duration),ctx.sampleRate)
 const wave=buf.getChannelData(0)
 for(let i=0;i<wave.length;i++)wave[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/wave.length)
 const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
 src.buffer=buf;filter.type='bandpass';filter.frequency.value=hz;gain.gain.value=level
 src.connect(filter);filter.connect(gain);gain.connect(ctx.destination);src.start(ctx.currentTime+delay)
 }
 }
 overlay('end','')
 panel.style.background='#0003';document.exitPointerLock()
 setTimeout(()=>{panel.innerHTML=''},2300)
 setTimeout(()=>{$('fade').style.opacity=1},8200)
 setTimeout(()=>{if(rounds===2){
 watchStart=null;ctx?.suspend();enterExplore(false,false,true);overlay('start','<small>УРОВЕНЬ 4</small><h1>Хата Миды</h1>Нажми, чтобы войти');$('fade').style.opacity=0;return
 }
 if(rounds===3){
 watchStart=null;ctx?.suspend()
 panel.dataset.shore='1'
 overlay('start','<small>УРОВЕНЬ 5</small><h1>Набережная</h1>Нажми, чтобы войти')
 $('fade').style.opacity=0;return
 }
 if(afterCourt&&!back47){
 watchStart=null;ctx?.suspend()
 enterKostya();return
 }
 if(rounds>=4){
 watchStart=null;ctx?.suspend()
 overlay('end','<small>5 МИНУТ НАЗАД</small><h1>Конец демо</h1><p>Сначала</p>')
 panel.style.background='#020606db';$('fade').style.opacity=0;return
 }
 if(returned){watchStart=null;ctx?.suspend();enterExplore(false,true);overlay('start','<small>УРОВЕНЬ 2</small><h1>Трубы</h1>Нажми, чтобы войти');panel.style.background='#020606db';$('fade').style.opacity=0;return}
 ctx?.suspend();enterHQ();overlay('start','<small>УРОВЕНЬ 1</small><h1>Штаб</h1>Нажми, чтобы войти');panel.style.background='#020606db';$('fade').style.opacity=0},9700)
}
window.onkeyup=e=>keys.delete(e.code)
let low=false,stats=false,frames=0,stamp=0
window.onkeydown=e=>{
 let k=e.code
 if(k==='Tab')e.preventDefault()
 if(e.repeat)return
 if(k==='F8'&&mode==='play'&&exploration?.nextStage){
  e.preventDefault?.()
  keys.clear()
  if(mix?.line){mix.line.stop();mix.line=null;voiceUntil=0}
  $('hud').className='';$('dot').hidden=false
  $('msg').textContent=$('prompt').textContent=$('help').textContent=''
  $('fade').style.opacity=0
  exploration.nextStage()
  return
 }
 if(midPC){if(midPC.camera){e.preventDefault();midPC.camera(k);return}if(k==="KeyE"||k==="Escape")midPC();return}
 if(mode==='play'&&exploration?.locked?.()&&k!=='Escape'&&k!=='KeyE'){
  if(k==='Space'&&exploration.holdBreath){e.preventDefault?.();keys.add(k)}
  return
 }
 if(diary47.key(k))return
 if(exploration?.pipes ? (mode==='play'&&k!=='Tab'?exploration.key(k):handle(k)) : exploration ? mode==='play'&&exploration.key(k) : handle(k))return
 if(k==='Escape'){pause();document.exitPointerLock();return}
 if(mode==='album'&&k==='KeyE'&&(found&1)){view(false,true);return}
 if(mode==='replay'&&(k==='KeyE'||k==='Tab')){view(true);return}
 if(mode==='album'&&k==='Tab'){play();return}
 if(mode==='photo'&&k==='KeyE'){found|=1;fx(3150,.25,.063);play();note('Фотографии: 1/1');return}
 if(mode!=='play')return
 if(hq&&['Tab','KeyE'].includes(k))return
 if(k==='KeyM'){muted=!muted;note(muted?'Музыка выключена':'Музыка включена');return}
 if(k==='KeyF'){stats=!stats;frames=0;stamp=last;$('perf').textContent=stats?'FPS …':'';return}
 if(k==='KeyG'){low=!low;note(low?'Экономный режим':'Высокое качество');return}
 keys.add(k)
 if(k==='Tab')view(true)
 if(k!=='KeyE')return
 if(afterCourt&&back47&&!afterDacha8&&reply===homeLines().length){location.hash='dacha';location.reload();return}
 if(afterCourt&&(reply<homeLines().length||back47))return
 if(nagSeat&&!afterCourt){
  if(nagNear&&!nagEgg&&nagLine<0){nagEgg=true;nagLine=4;nagNext=elapsed}
  return
 }
 if(focus===1&&!lamp){lamp=true;fx(1800,.13,.16);fx(890,.21,.08,.04,0,930);note('Свет загорелся. Стало виднее')}
 if(focus===2&&!(found&1)){fx(2400,.36,.078);view(false)}
 if(focus===3&&!(found&2)){found|=2;fx(610,.14,.12);fx(2200,.23,.05,.06);note('В колоде десять карт. Десятая — джокер')}
 if(returned&&focus>=4&&reply<homeLines().length){if(reply===-1)nextLine();return}
 if(focus===4){
 if(!ready()){
 const [key,line]=!lamp?['bulb','Поправь лампочку, а то опять не горит.']:!(found&1)?['frameHint','Глянь, кто там в рамке.']:['shelf','Проверь, чё там на полке.']
 greeted=true
 if(!mix||mix.line?.buffer!==clips[key]||voiceUntil<=ctx.currentTime)speak(key)
 note('Пеп — '+line)
 return
 }
 if(conversation<0){conversation=elapsed;until=0;greeted=true;speak("go")}
 else if(elapsed-conversation>=2.6){conversation=-1;offer=say=0;finish()}
 }
}
let headYaw=0,conversation=-1,offer=0,say=0
function frame(ms){
 if(shoreActive){last=ms;requestAnimationFrame(frame);return}
 const dt=Math.min(.05,(ms-last)/1000);last=ms
 const id=exploration?.id??(hq?"shtab":returned?["","homeHQ","homePipes","homeMidy","homeNab","homeNab","homeNab"][rounds]:"start")
 const native=!low&&retro04Clear(id),ratio=window.devicePixelRatio||1
 let w=native?Math.round(innerWidth*ratio):Math.round(Math.min(innerWidth*(low?.78:1),low?1280:1920)),h=native?Math.round(innerHeight*ratio):Math.round(w*innerHeight/innerWidth)
 if(c.width!==w||c.height!==h){renderer.setSize(w,h,false)}
 if(['collect','review','album','photo','replay','pause'].includes(mode)){requestAnimationFrame(frame);return}
 let a=sin(yaw),b=cos(yaw),s=sin(pitch),q=cos(pitch),look=[a*q,s,-b*q]
 if(mode==='play'){
 if(stats){
 if(ms-stamp>1800){stamp=ms;frames=0}
 frames++
 if(ms-stamp>=700){$('perf').textContent=Math.round(1000*frames/(ms-stamp))+' FPS · '+w+'×'+h;stamp=ms;frames=0}
 }
 elapsed+=dt
 const dxPep=eye[0]+2.12-pepShift,dzPep=eye[2]+1.92
 const bearing=Math.atan2(dxPep,dzPep)-turn
 const delta=Math.atan2(sin(bearing),cos(bearing))
 const targetYaw=Math.max(-.51,Math.min(.51,delta))*Math.min(1,Math.max(0,(Math.PI-Math.abs(delta))/.62))
 headYaw+=(targetYaw-headYaw)*(1-Math.exp(-dt*3.6))
 const down=(k,l)=>+(keys.has(k)||keys.has(l))
 let f=down('KeyW','ArrowUp')-down('KeyS','ArrowDown'),r=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')
 const running=down('ShiftLeft','ShiftRight')
 let speed=(nightmare?.locked||ending>=0||washing>=0?0:dt)*(running?3.44:1.72)/Math.max(1,Math.hypot(f,r))
 function free(x,z){if(exploration)return exploration.free(x,z);if(returned&&z>=2.48)return Math.abs(x-AX)<.46&&z<6.64;if(back47&&x< -1.72&&z< -.79)return false;if(nagSeat&&x>1.59&&z>-1.68&&z<1.78)return false;if(hq)return canWalk(x,z);if(midSeat&&x< -1.55&&Math.abs(z-1.28)<.59)return false;if(seatedZema&&cornerBlocked(x,z))return false;if(returned&&((x>-.82&&z< -2.31)||pair.some(({p})=>Math.hypot(x-p.position.x,z-p.position.z-.42)<.59)))return false;return Math.abs(x)<2.7&&z<2.48&&z> -2.57&&!(x>2.32&&z< -1.2)&&Math.hypot(x+2.12-pepShift,z+1.92)>.54}
 let x=eye[0]+(a*f+b*r)*speed,z=eye[2]+(-b*f+a*r)*speed
 const ox=eye[0],oz=eye[2]
 if(free(x,eye[2]))eye[0]=x
 if(free(eye[0],z))eye[2]=z
 eye[1]=1.58+((f||r) ? .017*sin(elapsed*9):0)
 focus=0
 if(!hq)targets.forEach(([x,y,z,r],i)=>{
 if([lamp,found&1,found&2,false][i])return
 let d=[x-eye[0],y-eye[1],z-eye[2]],len=Math.hypot(...d),along=d.reduce((v,n,j)=>v+n*look[j],0)
 if(len<2&&along>0&&len*len-along*along<r*r)focus=i+1
 })
 if(!hq&&offer>.99){
 const hand=[-1.63-eye[0],1.42-eye[1],-1.56-eye[2]]
 const projection=hand.reduce((a,b,i)=>a+b*look[i],0)
 if(projection>0&&projection<1.6&&Math.hypot(...hand.map((d,i)=>d-look[i]*projection))<.2)focus=4
 }
 $('prompt').textContent=['','E — поправить лампочку','E — поднять фотографию','E — взять колоду',ready()?'E — поговорить с Пепом':'…'][focus]
 $('help').textContent=hq?(elapsed<5?'WASD — идти · Shift — бег · E — взаимодействовать · Tab — журнал':''):elapsed<5?'Tab — журнал · WASD — идти · Shift — бег · мышь — смотреть · E — взаимодействовать · M — музыка':''
 if(elapsed>until)$('msg').textContent=''
 if(!hq&&conversation>=0){
 const u=elapsed-conversation
 const f=Math.max(0,Math.min(1,(u-1.42)/1.14))
 offer=f*f*(3-2*f)
 say=u<1.92?Math.min(1,u*9,(1.92-u)*8)*(.15+.85*Math.pow(Math.sin(u*13),2)):0
 $('msg').textContent=u<2.6?'Пеп — Го раскумар.':''
 if(focus===4)$('prompt').textContent=u>=2.6?'E — взять самокрутку':''
 }
 if(exploration)exploration.tick(dt)
 else if(hq)hqTick(dt,look)
 if(!exploration?.pipes&&!exploration?.noSteps)soundFrame(dt,Math.hypot(eye[0]-ox,eye[2]-oz))
 if(returned&&!exploration){if(afterCourt)courtTick();else{homeTick();if(nagSeat)tickNag()}}
 light+=(+lamp-light)*dt*8;done+=(+ready()-done)*dt*2
 }
 if(exploration){exploration.draw(w,h,look);requestAnimationFrame(frame);return}
 for(let [name,v] of Object.entries({eye,right:[b,0,a],up:[-a*s,q,b*s],look}))params[name].value.fromArray(v)
 for(let [name,v] of Object.entries({aspect:w/h,offer,say,headYaw,low:+low,light,done,focus,found:returned?7:found,t:elapsed}))params[name].value=v
 params.sceneRound.value=returned&&!hq?(afterDacha8?7:rounds):0;params.bright.value=lit;renderer.clear();renderer.render(hq?hqScene:world,camera);if(hq)drawExtra(w,h,look);else if(returned)drawHome(w,h,look)
 if(watchStart!==null){
 let sec=(ms-watchStart)/1000
 if(sec>=2.3&&sec<5.96){
 let progress=Math.min(1,(sec-2.3)/.93,(5.96-sec)/.76)
 params.lift.value=progress*progress*(3-2*progress)
 params.clockSec.value=firstTime+30*rounds+Math.floor(sec-2.3)
 renderer.clearDepth()
 material.uniformsNeedUpdate=true;renderer.render(wrist,camera)
 }
 if(sec>=5.96&&sec<8.44){
 const h=Math.min(1,(sec-5.96)/.87,(8.44-sec)/.76)
 params.lift.value=h*h*(3-2*h)
 params.draw.value=Math.max(0,Math.sin(Math.PI*Math.min(1,(sec-6.75)/1.12)))
 renderer.clearDepth();material.uniformsNeedUpdate=true;renderer.render(puff,camera)
 }
 if(sec>7.93&&!smoked){
 smoked=true
 for(let j=0;j<12;j++){
 const mist=document.createElement('div')
 mist.style.cssText='position:fixed;pointer-events:none;inset:auto auto -18vh 37vw;width:26vw;height:42vh;background:radial-gradient(ellipse,#c1cbd742,transparent 68%);opacity:0'
 document.body.appendChild(mist)
 const anim=mist.animate([{opacity:0},{opacity:.58,offset:.29},{opacity:0,transform:'translate('+(Math.sin(j*4)*22)+'vw,-73vh) scale(2.2)'}],{duration:1480,delay:j*31})
 anim.onfinish=()=>mist.remove()
 }
 }
 }
 requestAnimationFrame(frame)
}
const pics=["data:image/jpeg;base64,@@stall.jpg@@", "data:image/jpeg;base64,@@mirror.jpg@@", "data:image/jpeg;base64,@@radiator.jpg@@", "data:image/jpeg;base64,@@bag.jpg@@", "data:image/webp;base64,@@head.webp@@", "data:image/webp;base64,@@cadet.webp@@"]
const T=THREE,room2=new T.Scene(),lens=new T.PerspectiveCamera(2*Math.atan(1/1.48)*180/Math.PI,1,.071/2.004,.071/.004),handScene=new T.Scene()
let page=0,photos=0,item=false,mirror=0,scrawl=false,act='',inspect=0,sceneTime=-1,washing=-1,ending=-1,lit=0
const doors=[],cards=[],waters=[],opened=[false,false,false],count=()=>[1,2,4].filter(i=>photos&i).length
function group(p,x,y,z){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function mesh(p,geo,col,x,y,z){
 let o=new T.Mesh(geo,col.isMaterial?col:new T.MeshStandardMaterial({color:col,roughness:.78}));p.add(o);o.position.set(x,y,z);return o
}
const cube=(p,x,y,z,w,h,d,m)=>mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)
function egg(p,x,y,z,w,h,d,m){let o=mesh(p,new T.SphereGeometry(1,20,14),m,x,y,z);o.scale.set(w,h,d);return o}
function rod(p,a,b,r,m,r2=r){
 let u=new T.Vector3(...a),v=new T.Vector3(...b),o=mesh(p,new T.CylinderGeometry(r2,r,u.distanceTo(v),16),m,...u.clone().lerp(v,.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.sub(u).normalize());return o
}
function sheet(p,x,y,z,w,h,src,alpha=1){
 let map=typeof src==='string'?new T.TextureLoader().load(src):new T.CanvasTexture(src);map.colorSpace=T.SRGBColorSpace
 return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,opacity:alpha,side:T.DoubleSide}),x,y,z)
}
function canvas2(w,h){let v=document.createElement('canvas');v.width=w;v.height=h;return v.getContext('2d')}
const sky=new T.HemisphereLight(0xbcdcff,0x897068,.32),warm=new T.PointLight(0xffcc98,.58,5),cold=new T.PointLight(0x9fcfff,.7,4)
room2.add(sky,warm,cold);warm.position.set(-.55,2.48,.2);cold.position.set(.4,2.12,-2.3)
let hink=canvas2(512,320)
hink.strokeStyle='#100f13';hink.lineWidth=7;hink.lineCap='round';hink.lineJoin='round'
let glyph=['M0 0L2 40Q8 53 41 36M42 0L41 80','M0 0L23 45M42 0L11 81','M0 80L1 3L40 0L43 79','M0 80L19 0L44 81M7 54L35 51','','M0 80L17 2L38 0L43 79','M20 0C-8 1 -7 86 21 80C52 76 48 -3 20 0','M0 1L41 79M40 1L1 80','M0 21L17 0L18 76','M26 0L1 49L40 47M29 24L28 80','M0 80L38 0','M20 39C-8 25 4 0 22 1C50 0 39 34 20 39C-10 55 -2 82 20 79C56 75 40 51 20 39']
;[0,1,2,3,4,5,6,7,8,9,10,11,11].forEach((n,i)=>{hink.save();hink.translate(i<8?23+i*59:111+(i-8)*53,i<8?46-i*3:162);hink.rotate(.03*sin(i*7));hink.transform(1,0,-.09,1,0,0);hink.stroke(new Path2D(glyph[n]));hink.restore()})
let graffiti
for(let i=0;i<3;i++){
 let z=.25-i*1.1,g=group(room2,-1.13,0,z+.476);doors.push(g)
 let coat=canvas2(256,384);coat.fillStyle='#c8b7a3';coat.fillRect(0,0,256,384)
 for(let j=0;j<8000;j++){coat.fillStyle='rgba(72,40,25,'+Math.random()*.16+')';coat.fillRect(j%10?Math.random()*256:Math.random()*6,Math.random()*384,1,Math.random()*4)}
 let tex=new T.CanvasTexture(coat.canvas);tex.colorSpace=T.SRGBColorSpace
 cube(g,0,.862,-.476,.05,1.42,.952,new T.MeshStandardMaterial({map:tex}))
 for(let y of [.29,1.44])cube(g,.027,y,-.035,.028,.11,.053,0x938469)
 rod(g,[-.09,.93,-.86],[.09,.93,-.86],.018,0x584937)
 for(let d of [-1,1])egg(g,.09*d,.93,-.86,.037,.037,.037,0xb59569)
 if(i===1){graffiti=sheet(g,.027,1.21,-.5,.36,.225,hink.canvas);graffiti.rotation.y=Math.PI/2}
 let porcelain=0xbeb9a8
 cube(room2,-2.41,.664,z,.215,.41,.42,porcelain);cube(room2,-2.41,.88,z,.236,.038,.444,0xd4cfc5)
 egg(room2,-2.4,.91,z-.14,.03,.014,.03,0x858580)
 rod(room2,[-2.15,0,z],[-2.15,.33,z],.145,porcelain,.116)
 egg(room2,-2.115,.316,z,.322,.155,.203,porcelain)
 egg(room2,-2.074,.44,z,.211,.039,.127,0x272324)
 let ring=mesh(room2,new T.TorusGeometry(.164,.033,10,36),0x99745a,-2.07,.467,z);ring.rotation.x=Math.PI/2;ring.scale.x=1.48
}
const spirit=canvas2(360,550),portraitLayer=canvas2(360,550)
const phantom=sheet(room2,3.31,1.604,1.334,.49,.747,spirit.canvas,.29)
phantom.rotation.y=Math.PI
phantom.material.color.setHex(0x697b87)
let gaze=null,exposed=false
const uniform=new Image(),cadetFace=new Image()
function expose(){
 if(exposed||!uniform.complete||!cadetFace.complete||!uniform.naturalWidth||!cadetFace.naturalWidth)return
 exposed=true
 const c=portraitLayer
 function layer(path,img,...args){
 c.save();c.clip(new Path2D(path));c.drawImage(img,...args);c.restore()
 }
 layer('M131 207L212 207L235 231L319 255L349 550H0L19 255L113 226Z',uniform,210,98,220,272,0,131,360,451)
 c.fillStyle='#653f38';c.fill(new Path2D('M139 135L212 152L211 210L179 233L137 207Z'))
 layer('M111 104Q108 12 196 8Q275 12 244 112L225 148L182 176L151 168L120 136Z',cadetFace,540,400,128,160,91,0,178,218)
 c.fillStyle='#10101b99'
 for(let [x,y] of [[167,96],[214,105]]){c.beginPath();c.ellipse(x,y,21,11,.17,0,7);c.fill()}
 c.globalCompositeOperation='destination-in'
 let fade=c.createLinearGradient(0,270,0,550);fade.addColorStop(0,'black');fade.addColorStop(1,'transparent');c.fillStyle=fade;c.fillRect(0,0,360,550)
 gaze=null
}
uniform.onload=cadetFace.onload=expose;uniform.src=pics[5];cadetFace.src=pics[4]
function reflection(){
 const offset=Math.max(-.31,Math.min(.31,(eye[0]-3.31)*.39))
 phantom.position.x=3.31+offset
 const shift=Math.round(-offset*21)
 if(!exposed||shift===gaze||!cadetFace.naturalWidth||!uniform.naturalWidth)return
 gaze=shift;spirit.clearRect(0,0,360,550);spirit.drawImage(portraitLayer.canvas,0,0)
 for(let [x,y] of [[167,96],[214,105]]){
 for(let [dx,dy,w,h,col] of [[0,0,12,4,'#a8a499'],[shift,0,5,5,'#080812'],[shift-1,-1,1.5,1.5,'#cecbbb']]){
 spirit.fillStyle=col;spirit.beginPath();spirit.ellipse(x+dx,y+dy,w,h,.17,0,7);spirit.fill()
 }}
 phantom.material.map.needsUpdate=true
}
for(let x of [2.77,3.65])waters.push(rod(room2,[x,.743,1.108],[x,1.006,1.108],.009,new T.MeshBasicMaterial({color:0xb8deff,transparent:true,opacity:.46})))
waters.forEach(o=>o.visible=false)
let arm,hskin=0xb07d61
// FRIENDS_MODULE
function card(p,i,x,y,z,w,h,ry,rx){
 let g=group(p,x,y,z);g.rotation.order='YXZ';g.rotation.y=ry;g.rotation.x=rx;g.rotateZ(.09-i*.07)
 let edge=cube(g,0,0,0,w,h,.0015,0x968567),img=sheet(g,0,.002,.001,w*.91,h*.84,pics[i])
 img.material.color.setHex(i===3?0xaaaaaa:0x686461)
 if(i<3){
 let wear=canvas2(150,175)
 for(let n=0;n<800;n++){wear.fillStyle=n%2?'#21180d50':'#a48e6955';wear.fillRect(n%4?Math.random()*150:Math.random()*9,Math.random()*175,1+Math.random()*2,Math.random()*4)}
 sheet(g,0,0,.0013,w,h,wear.canvas,.6)
 }
 let border=new T.LineSegments(new T.EdgesGeometry(edge.geometry),new T.LineBasicMaterial({color:0xffffff}));g.add(border);cards.push({g,border,img})
}
card(room2,0,-2.396,.901,.32,.06,.07,Math.PI/2,-1.57)
card(room2,1,3.31,1.53,1.31,.074,.086,Math.PI,0)
card(room2,2,4.608,.49,-3.15,.074,.086,-Math.PI/2,0)
// Two curved foil faces meet along crimped edges. Keep the print clear of the fingers.
function packet(){
 const g=group(grip,.007,-.124,.034);g.rotation.x=-.035;g.rotation.z=-.12
 const print=new T.TextureLoader().load(pics[3]);print.colorSpace=T.SRGBColorSpace
 const foil=new T.MeshStandardMaterial({map:print,roughness:.48,metalness:.16,side:T.DoubleSide})
 for(const side of [-1,1]){
 const geo=new T.PlaneGeometry(1,1,30,36),{position:p,uv}=geo.attributes
 for(let i=0;i<p.count;i++){
 let u=uv.getX(i),v=uv.getY(i),x=u*2-1,y=v*2-1
 let pinch=Math.max(0,Math.min(1,(1-Math.abs(y))*7,(1-Math.abs(x))*10))
 let z=pinch*(.002+.012*(1-x*x)*(1-y*y)+.0014*sin(17*x+5*y)*cos(8*y))
 p.setXYZ(i,x*(.043-.003*(1-y*y)),y*.054,side*z+.0015*sin(7*x+y)+.0006*sin(52*y))
 uv.setXY(i,.168+.61*u,.105+.817*v)
 }
 geo.computeVertexNormals()
 mesh(g,geo,side>0?foil:new T.MeshStandardMaterial({color:0x848682,roughness:.56,side:T.DoubleSide}),0,0,0)
 }
 cards.push({g,img:g.children[0]})
}
packet()
const palms=[],tube=group(handScene,0,0,0)
handScene.add(new T.HemisphereLight(0xffeed9,0x443336,1.35))
for(let d of [-1,1]){
 let g=group(handScene,0,0,0);palms.push(g)
 rod(g,[.065*d,-.42,.09],[0,-.078,0],.075,0x292831,.052)
 egg(g,0,-.02,0,.052,.082,.03,hskin)
 for(let i=0;i<4;i++){let x=(i-1.5)*.021;rod(g,[x,.025,0],[x*1.14,.12-.009*Math.abs(i-1),-.013],.012,hskin,.009)}
 egg(g,-d*.044,.008,.01,.021,.047,.022,hskin).rotation.z=d*.53
}
rod(tube,[0,0,0],[.12,.014,-.21],.009,0x241815,.017)
rod(tube,[.12,0,-.21],[.12,.07,-.21],.026,0x5e3120,.036)
const ember=egg(tube,.12,.071,-.21,.027,.005,.027,new T.MeshBasicMaterial({color:0xe25618}))
const lines=['Братан, проверь че там в кабинке','Мне кажется, или там в отражении кто-то есть?...','Брр, че-то тут холодно, посмотри батарею','Пацаны, включите свет кто-нибудь, а','Ну че, урок химии прям тут проведём?','Ну всё, пизда ему, ахахах']
function talk(i){
 let dek=[0,4,5].includes(i)
 note((dek?'Дэк':'Саня')+' — '+lines[i]);until=elapsed+Math.max(3.8,clips["v"+i]?.duration||0)
 window.speechSynthesis?.cancel()
 if(clips['v'+i])speak('v'+i)
 else if(window.speechSynthesis){
 let u=new SpeechSynthesisUtterance(lines[i]);u.lang='ru-RU';u.pitch=dek?.77:1;u.rate=dek?1.06:.97;u.volume=.72
 speechSynthesis.speak(u)
 }
}
function rustle(){fx(1610,.31,.053);fx(2700,.19,.035,.086)}
const legends=[
 ['Эти парни еще не знают','запах женских писек...'],
 ['Раньше для счастья хватало','булочки с пивом...'],
 ['Кто из них получит пизды','от мамы за запах сигарет?']
]
const albumBits=()=>page===4?shoreBook.bits:page===3?midBook.bits:page===2?yardBook.bits:photos
const pipesLegends=[
 ['Пропал бомж, грязный как','хуй дони. Просьба найти,','но сначала дать пизды'],
 ['Удивительно, что за всё','время никто из них','не упал с гаража'],
 ['Настоящие патриоты были','только в кадетском классе']
]
function printHQ(i){
 const lines=(page===4?shoreLegends:page===3?midLegends:page===2?pipesLegends:legends)[i]
 return journalPrint((page===4?shorePics:page===3?midPics:page===2?yardPics:pics)[i],lines,page>=2)
}
function journalPrint(src,lines,fit=true){
 const height=196+Math.max(0,lines.length-3)*14
 const compact=lines.length>=3
 return `<rect x="3" y="5" width="211" height="${height}" fill="#27180e" opacity=".38"/>
 <rect width="211" height="${height}" fill="#eee7d6"/>
 <image href="${src}" x="8" y="8" width="195" height="137" preserveAspectRatio="xMidYMid ${fit?'meet':'slice'}"/>
 <g class="handwriting" text-anchor="middle" font-size="${compact?12:13}" fill="#282523">
 ${lines.map((line,j)=>`<text x="105" y="${compact?159+14*j:165+17*j}">${line}</text>`).join('')}</g>`
}
function albumView(){
 rustle()
 let html=book().replace('Tab — закрыть','← → — уровень　 ·　 Tab — закрыть')
 if(page){
 const has=page===4?shoreBook.ribbon:page===3?midBook.ticket:page===2?yardBook.bottle:item,bits=albumBits()
 let a=html.indexOf('01 / ПОДВАЛ'),b=html.indexOf('<g clip-path="url(#cut)">',a)
 let footer=html.slice(b)
 html=html.slice(0,a)+(page===4?'05 / НАБЕРЕЖНАЯ':page===3?'04 / ХАТА МИДЫ':page===2?'03 / ТРУБЫ':'02 / ШТАБ')+'</text><text x="610" y="88">ПРЕДМЕТ</text></g>'
 for(let i=0;i<4;i++){
 let x=[68,297,182,688][i],y=[129,110,336,132][i],w=i===3?245:211,h=i===3?283:196,ok=i===3?has:bits&(1<<i)
 let content=ok?(i<3?printHQ(i):page===1?
 '<svg y="19" width="245" height="245" viewBox="0 0 400 401"><defs><clipPath id="hqPacketCut"><path d="M40 16 Q157 6 337 7 L339 32 Q323 36 339 42 Q346 149 346 244 L360 385 L43 393 Q41 365 51 342 C64 303 45 300 45 225 L39 83 L40 49 Q55 42 40 38 Z"/></clipPath></defs><image href="'+pics[i]+'" width="400" height="401" clip-path="url(#hqPacketCut)"/></svg>':
 '<image href="'+(page===4?shorePics:page===3?midPics:page===2?yardPics:pics)[i]+'" width="245" height="283"/>'):
 '<rect width="'+w+'" height="'+h+'" fill="none" stroke="#735640" stroke-dasharray="6 4"/><text x="'+w/2+'" y="'+h/2+'" text-anchor="middle" font-size="26" fill="#806542">?</text>'
 html+='<g transform="translate('+x+' '+y+') rotate('+[-4,4,-2,3][i]+' 105 98)">'+content+'</g>'
 }
 html+='<text class="handwriting" x="810" y="470" font-size="26" text-anchor="middle">'+(has?(page===4?'<tspan font-size="18">Выпускник 2016</tspan>':page===3?'<tspan font-size="17">Навечно Молодой. Forever young (c) Face.</tspan>':page===2?'Цена вопроса — свобода.':'Пакетик с глазом'):'Предмет не найден')+'</text>'+footer.replace(/Фотографии: .\/1/,'Фотографии: '+(bits.toString(2).split('1').length-1)+'/3').replace(/Предметы: .\/1/,'Предметы: '+Number(has)+'/1').replace('E — рассмотреть фото　 ·　 ','').replace('← → — уровень','E / 1–3 — фото　 ·　 ← → — уровень')
 }
 overlay('album',html)
}
function showPic(i,re=false){
 inspect=i;rustle()
 overlay(re?'review':'collect','<svg style="width:min(88vw,80vh);margin:auto;transform:rotate(-2deg)" viewBox="-4 -4 224 210">'+printHQ(i)+'</svg><small style="margin-top:3vh">'+(re?'← → — фото · E — назад':'E — добавить в журнал')+'</small>')
}
function browse(step){
 for(let n=1;n<=3;n++){
 let i=(inspect+n*step+3)%3
 if(albumBits()&(1<<i)){showPic(i,true);return}
 }
}
function handle(k){
 if(mode==='album'){
 if(k==='Tab'){rustle();play();return true}
 if(['ArrowRight','ArrowLeft','KeyA','KeyD'].includes(k)){const total=shoreActive||nagSeat?5:4;page=(page+(/Left|KeyA/.test(k)?-1:1)+total)%total;albumView();return true}
 if(page){if(k==='KeyE'&&albumBits()){inspect=2;browse(1);return true}let i=Number(k.slice(-1))-1;if(k.startsWith('Digit')&&i>=0&&i<3&&albumBits()&(1<<i))showPic(i,true);return true}
 }
 if(mode==='review'){if(k==='ArrowRight')browse(1);if(k==='ArrowLeft')browse(-1);if(k==='KeyE'||k==='Tab')albumView();return true}
 if(mode==='collect'){if(k==='KeyE'){if(page===3)midBook.bits|=1<<inspect;else if(page===2)yardBook.bits|=1<<inspect;else photos|=1<<inspect;rustle();play();note('Добавлено в журнал · '+(albumBits().toString(2).split('1').length-1)+'/3');act=''}return true}
 if(mode!=='play')return false
 if(nightmare&&k==='KeyE'){nightmare.use();return true}
 if(ending>=0||washing>=0)return true
 if(k==='Tab'){page=nagSeat?4:exploration?.mid||rounds===3?3:exploration?.pipes?2:+hq;albumView();return true}
 if(!hq||k!=='KeyE')return false
 let i=+act.slice(-1)
 if(act==='mark'){scrawl=true;for(let j=0;j<7;j++)fx(3800,.16,.043,.09*j)}
 if(act.startsWith('door')){opened[i]=!opened[i];playSample('hinge',.51,false,opened[i]?0:.16)}
 if(act==='mirror'){mirror=1;playSample('shock',.84);note('Что-то мне не хорошо... Надо умыться.')}
 if(act.startsWith('wash')){washing=elapsed;waters[i].visible=true;for(let j=0;j<19;j++){fx(1870,.42,.076,j*.11);fx(640,.31,.052,j*.11)}}
 if(act.startsWith('pic')&&!(photos&(1<<i))){page=1;showPic(i)}
 if(act==='hint')talk([0,1,2].find(i=>!(photos&(1<<i))))
 if(act==='bag'){act='';nightmare=startNightmare()}
 act='';return true
}
let track,second=false,air,score
function playSample(name,gain,loop=false,delay=0){
 if(!mix||!clips[name])return
 const src=ctx.createBufferSource(),volume=bus(mix.main,gain)
 src.buffer=clips[name];src.loop=loop;src.connect(volume)
 if(!loop)volume.connect(bus(mix.room,.55))
 src.start(ctx.currentTime+delay);return volume
}
function hqTick(dt,look){
 if(nightmare){nightmare.tick(dt,look);return}
 if(!air&&mix){
 let hiss=ctx.createBufferSource(),lowpass=ctx.createBiquadFilter();lowpass.frequency.value=290;hiss.buffer=mix.noise;hiss.loop=true;air=bus(mix.main,.041);hiss.connect(lowpass);lowpass.connect(air);hiss.start()
 }
 if(air)air.gain.setTargetAtTime(sceneTime>=0?0:.043+.011*sin(elapsed*.83),ctx.currentTime,.25)
 const since=sceneTime<0?-1:elapsed-sceneTime,end=ending<0?-1:elapsed-ending,wash=washing<0?-1:elapsed-washing
 if(sceneTime<0&&photos===7&&Math.hypot(eye[0]-.4,eye[2]+2.18)<1.72&&eye[0]>-.8){sceneTime=elapsed;talk(3)}
 if(sceneTime>=0&&!track&&clips.song){
 let src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();filter.frequency.value=740;src.buffer=clips.song;src.loop=true;track=bus(mix.main,.001);src.connect(filter);filter.connect(track);track.connect(bus(mix.room,.35));src.start()
 }
 if(!score&&sceneTime<0)score=playSample('night',0,true)
 if(score)score.gain.setTargetAtTime(muted||sceneTime>=0?0:.133,ctx.currentTime,.22)
 if(track)track.gain.setTargetAtTime(muted||end>7?0:since<8?.085:.15,ctx.currentTime,.35)
 if(since>Math.max(4.1,(clips.v3?.duration||0)+.16)&&!second){second=true;talk(4)}
 lit=Math.min(1,Math.max(0,(since-2.85)*2));sky.intensity=.32+lit*.76;warm.intensity=.58+lit*1.9
 friendsPose(elapsed,Math.min(1,Math.max(0,since-6.1))*Math.max(0,1-Math.max(0,end)*2))
 phantom.visible=mirror===1;if(phantom.visible)reflection();graffiti.visible=scrawl
 if(wash>2.65){mirror=2;washing=-1;waters.forEach(o=>o.visible=false)}
 waters.forEach(o=>o.scale.x=.9+.23*sin(elapsed*48))
 act='';let label='',best=99
 function aim(key,text,x,y,z,r,range){
 let v=[x-eye[0],y-eye[1],z-eye[2]],d=Math.hypot(...v),dot=v.reduce((s,n,i)=>s+n*look[i],0),err=Math.sqrt(Math.max(0,d*d-dot*dot))
 if(d<range&&dot>0&&err<r&&err/r<best){best=err/r;act=key;label=text}
 }
 doors.forEach((g,i)=>{
 g.rotation.y+=(Number(opened[i])*1.54-g.rotation.y)*Math.min(1,dt*11)
 let z=.25-i*1.1
 if(Math.abs(eye[2]-z)<1.02&&eye[0]<.6&&(!opened[i]||eye[0]>-.88)){
 let p=g.localToWorld(new T.Vector3(0,1.18,-.476))
 if(i===1&&!scrawl)aim('mark','сделать пакость',...p.toArray(),.62,1.75)
 else aim('door'+i,opened[i]?'закрыть кабинку':'открыть кабинку',...p.toArray(),opened[i]?.39:.61,1.75)
 }
 })
 if(eye[0]>2.2){
 if(mirror===0)aim('mirror','вглядеться в зеркало',3.31,1.65,1.33,.59,1.92)
 if(mirror===1)[2.77,3.65].forEach((x,i)=>aim('wash'+i,'умыться',x,.88,1.11,.45,1.86))
 }
 if(photos!==7&&eye[0]>-.9&&eye[0]<1.9)for(let x of [0,.79])aim('hint','спросить у пацанов',x,1.39,-2.16,.41,2)
 cards.forEach(({g,border,img},i)=>{
 g.visible=[opened[0]&&doors[0].rotation.y>1.3&&!(photos&1),mirror===2&&!(photos&2),!(photos&4),since>6.85&&!item][i]
 if(!g.visible)return
 let p=g.getWorldPosition(new T.Vector3())
 if((i===0&&Math.abs(eye[2]-.25)<.52)||(i===3&&eye[0]<1.88)||(i>0&&i<3&&eye[0]>2.22)){
 best=99;aim(i===3?'bag':'pic'+i,i===3?'взять пакетик':'поднять фотографию',...p.toArray(),i===3?.28:.145,i===0?2.12:1.97)
 }
 if(i===3){img.material.emissive.setHex(act==='bag'?0x222020:0);return}
 border.visible=act==='pic'+i||i===3&&act==='bag';img.material.color.setHex(border.visible?0xffffff:i===3?0xaaaaaa:0x706b66)
 })
 $('prompt').textContent=act&&wash<0&&end<0?'E — '+label:''
}
let hdHQ
function drawExtra(w,h,look){
 if(nightmare?.classroom){
 lens.aspect=w/h;lens.updateProjectionMatrix();lens.position.fromArray(eye);lens.lookAt(...eye.map((n,i)=>n+look[i]))
 renderer.clear();renderer.render(nightmare.classroom,lens);return
 }
 hdHQ??=clearScene(T,renderer,room2,"shtab")
 lens.aspect=w/h;lens.updateProjectionMatrix();lens.position.fromArray(eye);lens.lookAt(...eye.map((n,i)=>n+look[i]));if(hdHQ)hdHQ(lens);else renderer.render(room2,lens)
 if(washing<0&&ending<0)return
 let wash=washing>=0,t=elapsed-(wash?washing:ending),u=wash?Math.min(1,t/1.26,(2.65-t)/.55):Math.max(0,Math.min(1,(t-.65)/1.32,(4.12-t)/1.14))
 lens.position.set(0,0,0);lens.rotation.set(0,0,0)
 tube.visible=!wash;tube.position.set(.03,-.52+.47*u,-.08);ember.material.color.setHex(u>.96?0xff9337:0x532215)
 palms.forEach((g,i)=>{g.visible=wash||i===1;g.position.set(wash?(i?1:-1)*(.083+.022*sin(14*t)):.176,wash?-.48+u*(.5+.036*sin(t*16+i*3)):-.56+.435*u,wash?-.54+.35*u:-.315);g.rotation.z=wash?.21*sin(15*t):.36})
 renderer.clearDepth();renderer.render(handScene,lens)
}

requestAnimationFrame(frame)
