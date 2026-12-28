"""Bundle the isolated yard episode. Usage: python build.py OUTPUT.html"""
from pathlib import Path
import re
import sys, base64, json

root = Path(__file__).resolve().parent

def inline(match):
    path = root / match[1]
    code = path.read_text('utf-8-sig')
    if path.name == 'three.min.js':
        code = '/*' + path.with_name('LICENSE.txt').read_text('utf8') + '*/\n' + code
    return '<script>\n' + code.replace('</script', '<\\/script') + '\n</script>'

if __name__ == '__main__':
    source = (root / 'index.html').read_text('utf-8-sig')
    bundle = re.sub(r'<script src="([^"]+)"></script>', inline, source)
    # Keep the same model indices as the unbundled level.
    names = json.loads(re.search(r'const modelNames=(\[.*?\])', source)[1])
    for name in ['models.js', 'actors.js', 'play.js']:
        bundle = bundle.replace('</body></html>', '') + '<script>\n' + (root / name).read_text('utf8') + '\n</script>'
    before, after = bundle.split('/*MODELS*/null')
    with Path(sys.argv[1]).open('wb') as out:
        lead, tail = before.split('/*TRACKS*/null')
        out.write(lead.encode('utf8'))
        out.write(b'{')
        for number in (1, 2, 3, 5, 6):
            path = root / 'music' / f'0{number}.mp3'
            out.write(f'"{number}":"data:audio/mpeg;base64,'.encode())
            out.write(base64.b64encode(path.read_bytes()))
            out.write(b'",')
        out.write(b'}')
        out.write(tail.encode('utf8'))
        out.write(b'[')
        for i, name in enumerate(names):
            if i:
                out.write(b',')
            raw = (root / (name + '.glb')).read_bytes()
            data = base64.b64encode(raw)
            assert base64.b64decode(data, validate=True) == raw
            out.write(b'"')
            out.write(data)
            out.write(b'"')
        out.write(b'].map(s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)))')
        out.write((after + '</body></html>').encode('utf8'))
