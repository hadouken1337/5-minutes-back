"""python game/pep/build.py [--zip] builds the standalone episode."""
from pathlib import Path
import json,re,base64,subprocess,sys,zipfile
p=Path(__file__).resolve().parent
game=p.parent
root=game.parent
src=root/'уровни'/'уровень 9 хата пепа'
media={}
for f in sorted(src.rglob('*')):
 if not f.is_file():continue
 folder,name,*_=f.relative_to(src).parts
 key=f.stem.split(' (')[0]
 if folder=='голоса':key=name+key
 if folder=='фотографии':key='photo'+key[0]
 if folder=='референсы' and not key.startswith(('одежда','костян','гусь','саня','демон','мясник','референс комнаты')):continue
 if key=='howtobasic' and folder=='видео':continue
 media[key]=f
for name in 'дверь|открытие холодильника|закрытие холодильника|мышка|холодильник|стук|вода|глоток|ручка двери|летний двор|затяжка вейпа|выдох вейпа|удар по металлу'.split('|'):
 media[name]=root/'уровни'/'уровень 4 хата миды'/'звуки'/(name+'.mp3')
media['шаги']=root/'уровни'/'уровень 5 набережная'/'звуки'/'мистика'/'шаги.mp3'
for name in ['class.jpg','face.png','andrew.webp','cotton.jpg','midy/oak.jpg','midy/floor.jpg','midy/seat.jpg','midy/paper.jpg','midy/rug.jpg']:
 media[Path(name).stem]=game/'assets'/name
media['foley']=p/'foley.mp3'
def read(f):return f.read_text(encoding='utf8')
faces=read(game/'src/friends.js')
faces=faces[faces.index('function patch3'):faces.index('function limb(')]
faces=faces.replace("function portrait3(parent,big,zema=false){","function portrait3(parent,big,zema=false,who=''){").replace('const line=a=>{','const line=a=>{if(who==="саня")return 180;')
faces=faces.replace('if(andy){\n // Register','''if(who==='гусь'||who==='костян'||who==='саня'){
 const [mx,my,span,angle]=who==='гусь'?[109,83,38,0]:who==='костян'?[181,149,45,.14]:[78,99,14,0]
 tmp.translate(180,255);tmp.scale(151/span,151/span);tmp.rotate(-angle);tmp.drawImage(image,-mx,-my,220,220*image.height/image.width);tmp.resetTransform()
 }else if(andy){
 // Register''').replace("if(zema&&zema!==4)return head","if(who==='саня')return head").replace("const hair=clamp","const hair=clamp").replace("const tint=[0,1,2].map","const tint=[0,1,2].map")
faces=re.sub(r' image.src=zema===4.*'," image.src=assets[who==='дэк'?'class':andy?'andrew':who+' лицо']",faces)
faces=faces.replace('if(big){\n egg(head','if(false){\n egg(head').replace('1050','560')
g=read(game/'src/game.js')
faces+='\n'+g[g.index('function pep(x,y,z)'):g.index('// Smooth section normals')]+g[g.index('const rings=[[1398'):g.index('function vertex(y,a)')]
(p/'faces.js').write_text(faces,encoding='utf8')
images={}
paths={}
for key,f in media.items():
 assert f.exists(),f
 if f.suffix.lower() in ['.jpg','.png','.webp']:
  b=f.read_bytes()
  if len(b)>100000:
   b=subprocess.check_output(['convert',str(f),'-auto-orient','-thumbnail','2560x' if key=='class' else '1060x1060>','-quality','86','webp:-'])
  images[key]='data:image/'+('webp' if b.startswith(b'RIFF') else 'png' if b.startswith(b'\\x89') else 'jpeg')+';base64,'+base64.b64encode(b).decode()
 else:paths[key]='../../'+f.relative_to(root).as_posix()
def manifest(files):return 'const assets='+json.dumps({**files,**images},ensure_ascii=False)+';'
(p/'media.js').write_text(manifest(paths),encoding='utf8')
if '--zip' in sys.argv:
 with zipfile.ZipFile(root.parent/'Hata-Pepa-0.1.zip','w',zipfile.ZIP_DEFLATED,compresslevel=2) as z:
  spec={}
  for i,key in enumerate(paths):
   f=media[key];dest='data/'+str(i)+f.suffix
   if f.suffix=='.mp4':
    dest+='.js'
    z.writestr(dest,'{const bin=atob("'+base64.b64encode(f.read_bytes()).decode()+'"),arr=new Uint8Array(bin.length);for(let i=0;i<arr.length;i++)arr[i]=bin.charCodeAt(i);assets["'+key+'"]=URL.createObjectURL(new Blob([arr],{type:"video/mp4"}))}')
   else:z.write(f,dest)
   spec[key]=dest
  z.writestr('media.js',manifest(spec))
  for f in p.glob('*.js'):
   if f.name not in ['media.js','test.js']:z.write(f,f.name)
  z.write(game/'vendor/three.min.js','three.min.js')
  z.write(game/'vendor/LICENSE.txt','LICENSE.txt')
  z.writestr('Hata-Pepa.html',read(p/'index.html').replace('../vendor/',''))

