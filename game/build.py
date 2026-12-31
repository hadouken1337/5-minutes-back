"""Build both offline formats using only Python 3."""
import base64
import subprocess
import sys
import json
import re
from pathlib import Path
from court_pack import court_script
court = court_script()

root = Path(__file__).resolve().parent
def read(name):
    return (root / name).read_text(encoding="utf-8")
def write(name, data):
    (root / name).write_bytes(data.encode("utf-8"))

(root / "dist").mkdir(exist_ok=True)
# Local file:// MP4s taint WebGL textures in Chrome. Classic scripts can
# supply identical bytes as same-origin Blobs without a local HTTP server.
def local_screens():
    paths = json.loads(read("pep/media.js").split("=", 1)[1].strip().rstrip(";"))
    folder = root / "pep/local-video"
    folder.mkdir(exist_ok=True)
    for key, name in (("дота", "monitor"), ("телевизор", "tv")):
        src = root / "pep" / paths[key]
        target = folder / (name + ".js")
        if target.exists() and target.stat().st_mtime_ns >= max(src.stat().st_mtime_ns, Path(__file__).stat().st_mtime_ns):
            continue
        temp = target.with_suffix(".tmp")
        with src.open("rb") as video, temp.open("w", encoding="ascii") as out:
            out.write("{const parts=[];function add(s){const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);parts.push(a)}\n")
            while chunk := video.read(768 * 1024):
                out.write('add("' + base64.b64encode(chunk).decode("ascii") + '");\n')
            out.write('assets[' + json.dumps(key) + ']=URL.createObjectURL(new Blob(parts,{type:"video/mp4"}))}\n')
        temp.replace(target)

local_screens()
template = read("src/template.html")
# Reuse the yard's facial calibration, including the animated lower jaw.
speech_src=read("yard6/actors.js")
speech08=speech_src[speech_src.index("const lipFit="):speech_src.index("const voices6=")]
source = "function mouth08(head){const V=(...a)=>new T.Vector3(...a),pi=Math.PI;"+speech08+";return fitSpeech(head,2)}\n"+read("pep/clear.js")+"\n"+read("src/scene08.js")+"\n"+read("src/game.js").replace("// FRIENDS_MODULE",read("src/friends.js")+"\n"+read("src/zema.js")+"\n"+read("src/return.js")) + "\n" + read("src/zarya.js") + "\n" + read("src/bedroom.js") + "\n" + read("src/journal47.js") + "\n" + read("src/furnishing47.js") + "\n" + read("src/apartment.js") + "\n" + read("src/media47.js") + "\n" + read("src/night47.js") + "\n" + read("src/finale.js") + "\n" + read("src/retro47.js") + "\n" + read("src/sunset47.js") + "\n" + read("src/ward.js") + "\n" + read("src/drive.js") + "\n" + read('src/lesson.js')+'\n'+read('src/shtabLoop.js')+'\n'+read('src/pipesRift.js')+'\n'+read("src/truby.js") + "\n" + read("src/winter.js") + "\n" + read("src/winterMedia.js")
source += "\n" + read("src/dacha.js")
midy = root.parent/'уровни'/'уровень 4 хата миды'
source += '\nconst midEnvelope='+read('src/mouth.json')+';'
source += '\n'+read('src/midCourt.js')+'\n'+read('src/midy.js')+'\n'+read('src/desktop.js')
def apartment_media(inline):
    urls={}
    for folder in ('андрюха','музыка','видео','звуки'):
        for f in sorted((midy/folder).iterdir()):
            if f.suffix.lower() not in ('.mp3','.mp4') or f.stem.startswith('голос'): continue
            mime='video/mp4' if folder=='видео' else 'audio/mpeg'
            urls[folder+'/'+f.stem]=('data:'+mime+';base64,'+base64.b64encode(f.read_bytes()).decode() if inline or f.suffix in ('.jpg','.webp') else '../'+f.relative_to(root.parent).as_posix())
    for f in sorted((root/'assets/midy').glob('*'))+sorted(midy.glob('фото*.jpg')):
        urls[f.stem]=('data:image/'+('jpeg' if f.suffix=='.jpg' else 'webp')+';base64,'+base64.b64encode(f.read_bytes()).decode() if inline or f.suffix in ('.jpg','.webp') else '../'+f.relative_to(root.parent).as_posix())
    return 'const midyFiles='+json.dumps(urls,ensure_ascii=inline)+';\n'
pattern = r"@@([\w.-]+)@@"
# Use the numbered originals when available.
kostya_dir = root.parent / "уровни/уровень 7 хата костяна"
kostya_voices = ("bedtime tea dinner corner panic no neck dream time late keys alarm calls hurry "
                 "apology cellEntry morning morning1 morning2 morning3").split()
voice47 = {key+"47.wav": kostya_dir/"звуки/голоса/костян"/f"{i:02}.wav"
           for i,key in enumerate(kostya_voices,1)}
def archive47():
    # Reuse the same completed pages and photos as in the yard chapter.
    pages = json.loads(read("yard6/previous.js").split("=",1)[1].strip().rstrip(";"))
    yard = re.findall(r'"memory[12]":\s*"(data:image/[^"]+)"',read("yard6/records.js"))
    assert len(pages)==5 and len(yard)==2
    raw=(root/"yard6/Honey.glb").read_bytes()
    end=20+int.from_bytes(raw[12:16],"little")
    glb=json.loads(raw[20:end])
    img=glb["images"][0]
    v=glb["bufferViews"][img["bufferView"]]
    start=end+8+v.get("byteOffset",0)
    bottle="data:"+img["mimeType"]+";base64,"+base64.b64encode(raw[start:start+v["byteLength"]]).decode()
    return json.dumps([pages,yard,bottle],ensure_ascii=False).encode()

# Use the same graduate and classmates as the embankment, without launching its scene.
shore_source=read('nab/shore.js')
def shared_section(a,b):
    start=shore_source.index(a)
    return shore_source[start:shore_source.index(b,start)]
source+='\nfunction schoolCast(scene){const V=(...a)=>new T.Vector3(...a),PI=Math.PI,iron=0x868586;\n'+shared_section('let seed=2016','scene.fog=')+shared_section('const cube=new T.BoxGeometry','function surface(')+shared_section('const round=new T.SphereGeometry','// Faint pools')+'\nreturn pupil}\n'
lesson_dir=root.parent/'уровни'/'уровень 2 штаб'/'звуки'
lesson_files={f"lesson{i}.wav":lesson_dir/'голоса'/('дэк' if i<7 else 'миша')/f'{i%7+1:02}.wav' for i in range(10)}
lesson_files['dekLoop.wav']=lesson_dir/'голоса'/'дэк'/'08.wav'
lesson_files.update({f"{k}.wav":lesson_dir/f"{k}.wav" for k in ('teacher','giggle','drain','pages')})
source=source.replace('// OPTIONAL_VOICES',''.join(f"tracks.{Path(k).stem}='@@{k}@@'\n" for k in lesson_files)+'// OPTIONAL_VOICES')
for folder,names in [('yard6','01-Shades 02-Red 03-Cap 04-Track 05-Denim Nurse Grandma Left Right'),('models','Pep')]:
    for k in names.split():
        lesson_files[k+'.glb']=root/folder/(k+'.glb')
from dacha_pack import bundle
party,party_files=bundle()
source+='\n'+party
lesson_files.update(party_files)
def asset(name):
    if name in lesson_files:
        return lesson_files[name].read_bytes()
    if name=="archive47.json":
        return archive47()
    if name in voice47:
        return voice47[name].read_bytes()
    if name in ("memory47-1.jpg","memory47-2.jpg"):
        return (kostya_dir/"фотографии"/name.split("-")[1]).read_bytes()
    role=kostya_dir/"звуки/голоса/роли"/name
    if role.is_file():
        return role.read_bytes()
    if name.startswith("midHome"):
        return (midy/'подвал'/(['андрюха','зёма','дэк','саня','пеп'][int(name[7])]+'.mp3')).read_bytes()
    if name.startswith("afterPipes"):
        who = {"Z":"зема","P":"пеп","D":"дек","S":"саня"}[name[10]]
        path, = (root.parent/"уровни"/"уровень 3 трубы").glob(who+" *.mp3")
        return path.read_bytes()
    if name.startswith("yardPhoto"):
        i = int(name[9])
        return (root.parent/"уровни"/"уровень 3 трубы"/f"фото для поиска {i}.jpg").read_bytes()
    return (root / "assets" / name).read_bytes()

assets = {name: base64.b64encode(asset(name)).decode()
          for name in re.findall(pattern, source)}
voices = []
for i in range(1, 7):
    file = root / 'voices' / f'{i}.mp3'
    if file.exists():
        key = f'voice{i}.mp3'
        assets[key] = base64.b64encode(file.read_bytes()).decode()
        voices.append(f"tracks.v{i-1}='@@{key}@@'")
source = source.replace('// OPTIONAL_VOICES', '\n'.join(voices))
# Keep the original media in the level folder. Audio buffers also work over file://.
yard = root.parent / "уровни" / "уровень 3 трубы"
prefixes = {
    "hello":"О, здарова", "quest":"Помнишь, как", "lost":"Ну и всё", "invite":"Присаживайся",
    "last1":"Блять,", "last2":"Помнишь, мы", "last3":"А потом",
    "hit1":"Ты чё,", "hit2":"А, ну", "laugh":"Ха-ха-ха, на,",
    "hint0":"Ты за гаражом", "hint1":"Сходи к", "hint2":"Да пройдись",
    "pipe":"Ты чё долбишь", "roof":"Ты там", "seat":"Садись,", "idle":"Ну чё",
    "buzz":"звук будки", "wind":"звук ветра", "breath":"звук дыхания",
    "dog":"звук лай", "pack":"звук лепки", "typing":"звук набора",
    "impact":"звук попадания", "vk":"звук уведомления", "clang":"звук удара",
    "step":"звук ходьбы", "fog":"пьяные вопли"
}
audio_parts = []
for key, prefix in prefixes.items():
    path, = yard.glob(prefix+"*.mp3" if key != "fog" else prefix+"*.MP3")
    encoded = base64.b64encode(path.read_bytes()).decode()
    for pos in range(0,len(encoded),600000):
        audio_parts.append("winterClips."+key+(" = " if not pos else " += ")+json.dumps(encoded[pos:pos+600000])+";\n")
for wav in sorted((root/'assets/pipes').glob('*.wav')):
    audio_parts.append("winterClips."+wav.stem+" = "+json.dumps(base64.b64encode(wav.read_bytes()).decode())+";\n")
audio_tags = "<script>const winterClips={}</script>\n"
chunk = ""
index = 0
for part in audio_parts+[""]:
    if len(chunk)+len(part)>850000 or not part:
        index += 1
        name = f"dist/winter{index}.js"
        write(name,chunk)
        audio_tags += f'<script src="{name}"></script>\n'
        chunk = ""
    chunk += part
media = {"film":"блатной пеп видео.mp4","music":"музыка на уровень.mp3","ending":"музыка в конце уровня.mp3"}
def movies(inline):
    urls={}
    for key,name in media.items():
        mime="video/mp4" if key=="film" else "audio/mpeg"
        urls[key]=("data:"+mime+";base64,"+base64.b64encode((yard/name).read_bytes()).decode()
                   if inline else "../уровни/уровень 3 трубы/"+name)
    return apartment_media(inline)+"const winterMedia="+json.dumps(urls,ensure_ascii=inline)+";\n"
from nab.compile import compile_level, standalone
nab_runtime = compile_level()
# Keep media in separate scripts so the main program remains below V8's string limit.
# Keep large models outside the main script to stay below V8's string limit.
party_sounds={k for k in party_files if k.endswith(('.mp3','.m4a','.wav'))} | {'Tanker8.glb'}
# Stream media without assembling half a gigabyte of UTF-16 JavaScript.
subprocess.run([sys.executable, root / "yard6/build.py", root / "dist/Dvor-Music.html"], check=True)
front,tail=template.replace('data-url="dist/Dvor-Music.html"', 'data-url="Dvor-Music.html"').replace('data-url="pep/index.html"', 'data-url="../pep/index.html"').split("@@SCRIPT@@")
vendor = "/*" + read("vendor/LICENSE.txt") + "*/\n" + read("vendor/three.min.js")
def pack_page(name,full):
    with (root/name).open('wb') as dst:
        def emit(s):
            dst.write(s.encode('utf8'))
        emit(front.rsplit('<script>',1)[0])
        if full:
            emit('<script>'+vendor+'</script><script>window.partyFiles={}</script>')
            for k in sorted(party_sounds):
                emit('<script>partyFiles['+json.dumps(k)+']="')
                emit(assets[k])
                emit('";</script>')
        else:
            emit('<script type="text/javascript">window.gameData=window.partyFiles={}</script>')
            for k in sorted(party_sounds):
                emit('<script src="'+k+'.js"></script>')
        emit('<script>')
        emit(court)
        emit('\n')
        emit(standalone(nab_runtime))
        emit('window.partyFiles=window.partyFiles||{};const winterClips={};\n')
        for part in audio_parts:emit(part)
        emit(movies(True))
        cursor=0
        for match in re.finditer(pattern,source):
            emit(source[cursor:match.start()])
            key=match[1]
            if key in party_sounds:
                emit('"+window.partyFiles['+json.dumps(key)+']+"')
            else:
                emit(assets[key])
            cursor=match.end()
        emit(source[cursor:])
        emit(tail)
pack_page("dist/Basement.html",True)
pack_page("dist/dev.html",False)

# Classic scripts work from file:// with no local web server or fetch.
write('dist/afterYard.js',court)
tags = '<script src="dist/afterYard.js"></script><script src="nab/assets.js"></script><script src="nab/details.js"></script><script src="nab/runtime.js"></script>\n'
tags += '<script src="vendor/three.min.js"></script>\n<script>window.gameData={}</script>\n'
for i, (name, value) in enumerate(assets.items()):
    filename = "dist/" + name + ".js"
    write(filename, "gameData[" + json.dumps(name) + "]=" + json.dumps(value) + ";\n")
    tags += '<script src="' + filename + '"></script>\n'
def inject(m):
    quote = source[source.rfind("\n", 0, m.start())+1:m.start()]
    q = '"' if quote.rfind('"') > quote.rfind("'") else "'"
    return q + "+gameData[" + json.dumps(m[1]) + "]+" + q
write("index.html", template.replace("<script>@@SCRIPT@@", tags+audio_tags+"<script>"+movies(False)+re.sub(pattern, inject, source)))


subprocess.run([sys.executable, str(root/'reunion_pack.py')],check=True)
