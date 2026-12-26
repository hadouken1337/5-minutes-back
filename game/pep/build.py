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
# faces.js is the authoritative, episode-specific portrait implementation.
images={}
paths={}
for key,f in ([] if '--current' in sys.argv else media.items()):
 assert f.exists(),f
 if f.suffix.lower() in ['.jpg','.png','.webp']:
  b=f.read_bytes()
  if len(b)>100000 and f.suffix.lower()!='.webp':
   from PIL import Image,ImageOps
   import io
   im=ImageOps.exif_transpose(Image.open(f))
   im.thumbnail((2560,2560) if key=='class' else (1060,1060))
   buf=io.BytesIO();im.save(buf,'WEBP',quality=86);b=buf.getvalue()
  images[key]='data:image/'+('webp' if b.startswith(b'RIFF') else 'png' if b.startswith(b'\\x89') else 'jpeg')+';base64,'+base64.b64encode(b).decode()
 else:paths[key]='../../'+f.relative_to(root).as_posix()
def manifest(files):return 'const assets='+json.dumps({**files,**images},ensure_ascii=False)+';'
if '--current' in sys.argv:
 current=json.loads(read(p/'media.js').split('=',1)[1].strip().rstrip(';'))
 images={k:v for k,v in current.items() if v.startswith('data:')}
 paths={k:v for k,v in current.items() if k not in images}
 media.update({k:p/v for k,v in paths.items()})
else:
 (p/'media.js').write_text(manifest(paths),encoding='utf8')
if '--zip' in sys.argv:
 with zipfile.ZipFile(Path(sys.argv[sys.argv.index('--out')+1]) if '--out' in sys.argv else root.parent/'Hata-Pepa-Retro04.zip','w',zipfile.ZIP_DEFLATED,compresslevel=2) as z:
  spec={}
  for i,key in enumerate(paths):
   f=media[key];dest='data/'+str(i)+f.suffix
   # Local voice files must be origin-safe for the corridor low-pass filter.
   if re.fullmatch(r'пеп(0[6-9]|1[0-9]|2[0-2])',key):
    spec[key]='data:audio/wav;base64,'+base64.b64encode(f.read_bytes()).decode()
    continue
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
