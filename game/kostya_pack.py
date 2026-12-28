"""Link the completed chapter without replacing shared level sources."""
from pathlib import Path
import subprocess,re
game=Path(__file__).resolve().parent
rev='e9cac6a'
def get(path):
 return subprocess.check_output(['git','-c','safe.directory='+game.parent.as_posix(),'show',rev+':game/'+path],cwd=game.parent)
def package():
 html=get('index.html').decode('utf8')
 target=game/'dist/konstantin'
 target.mkdir(exist_ok=True)
 def link(m):
  name=m[1]
  assert '..' not in name and not Path(name).is_absolute()
  data=get(name)
  p=target/name
  p.parent.mkdir(exist_ok=True,parents=True)
  p.write_bytes(data)
  return m[0]
 html=re.sub('<script src="([^"]+)"',link,html)
 html=html.split('</html>')[0]+"""<script>
 const gate=document.getElementById('panel')
 const begin=document.getElementById('bedroom')
 enterBedroom()
 begin.id='startKostya'
 gate.replaceChildren(begin)
 begin.innerHTML='<small>07 / 5 МИНУТ НАЗАД</small><h1>Хата Костяна</h1><p>Нажми, чтобы войти</p>'
 begin.style.cssText='color:inherit;background:none;border:0;cursor:pointer'
 for(const el of begin.children)el.style.pointerEvents='none'
 </script></html>"""
 (target/'index.html').write_text(html,'utf8')
if __name__=='__main__':package()
