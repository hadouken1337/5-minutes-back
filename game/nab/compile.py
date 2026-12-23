"""Rebuild the level as a classic script usable offline from file://."""
import json,base64
from pathlib import Path
base=Path(__file__).resolve().parent
def read(name):return (base/name).read_text(encoding="utf-8")
def compile_level():
    folder=base.parents[1]/'уровни'/'уровень 5 набережная'/'возвращение'/'голоса'
    audio={f'nab{i}':base64.b64encode((folder/f'{i}.wav').read_bytes()).decode() for i in range(1,7)}
    src=read('shore.js').replace('// MODULES','\n'.join(read(x+'.js') for x in ['story','media','exit']))
    code='const nabVoices='+json.dumps(audio)+'\nfunction launchShore(host,root,lockCanvas){\n"use strict"\nroot.innerHTML='+json.dumps(read('ui.html'),ensure_ascii=False)+'\n'+src+'\n}\n'+read('home.js')
    (base/'runtime.js').write_text(code,encoding="utf-8")
    return code
if __name__=='__main__':compile_level()

def standalone(runtime):
    """Bundle the same media used by game/index.html into the offline build."""
    import mimetypes
    def uri(path):
        mime=mimetypes.guess_type(path)[0] or 'application/octet-stream'
        return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode()
    files=json.loads(read('assets.js').split('=',1)[1])
    for key,value in files.items():
        if not value.startswith('data:'): files[key]=uri(base.parent/value)
    runtime=runtime.replace('nab/нагеццц.mp4',uri(base/'нагеццц.mp4'))
    return 'const filesNab='+json.dumps(files,ensure_ascii=False)+';\n'+read('details.js')+'\n'+runtime+'\n'
