"""Build both offline formats using only Python 3."""
import base64
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent
def read(name):
    return (root / name).read_text(encoding="utf-8")
def write(name, data):
    (root / name).write_bytes(data.encode("utf-8"))

(root / "dist").mkdir(exist_ok=True)
template = read("src/template.html")
source = read("src/game.js").replace("// FRIENDS_MODULE",read("src/friends.js")+"\n"+read("src/return.js")) + "\n" + read("src/zarya.js") + "\n" + read("src/apartment.js") + "\n" + read("src/media47.js") + "\n" + read("src/truby.js") + "\n" + read("src/winter.js")
pattern = r"@@([\w.-]+)@@"
# Use the numbered originals when available.
def asset(name):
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
js = re.sub(pattern, lambda m: assets[m[1]], source)
html = template.replace("@@SCRIPT@@", js)
write("dist/dev.html", html)
vendor = "/*" + read("vendor/LICENSE.txt") + "*/\n" + read("vendor/three.min.js")
write("dist/Basement.html", html.replace("<script>", "<script>" + vendor + "\n</script><script>", 1))

# Classic scripts work from file:// with no local web server or fetch.
tags = '<script src="vendor/three.min.js"></script>\n<script>window.gameData={}</script>\n'
for i, (name, value) in enumerate(assets.items()):
    filename = "dist/" + name + ".js"
    write(filename, "gameData[" + json.dumps(name) + "]=" + json.dumps(value) + ";\n")
    tags += '<script src="' + filename + '"></script>\n'
def inject(m):
    quote = source[source.rfind("\n", 0, m.start())+1:m.start()]
    q = '"' if quote.rfind('"') > quote.rfind("'") else "'"
    return q + "+gameData[" + json.dumps(m[1]) + "]+" + q
write("index.html", template.replace("<script>@@SCRIPT@@", tags+"<script>"+re.sub(pattern, inject, source)))
