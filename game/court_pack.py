from pathlib import Path
import base64,json
root=Path(__file__).parent
def court_script():
 files=[root/'models/Sergey.glb',root/'models/Garland.glb',*sorted((root/'voices/afterYard').glob('0[1-5] *.wav'))]
 assert len(files)==7
 files.extend(sorted((root/'voices/after47').glob('0[1-5] *.wav')))
 assert len(files)==12
 return 'const courtMedia='+json.dumps([base64.b64encode(p.read_bytes()).decode() for p in files])+';\n'+(root/'src/afterYard.js').read_text('utf-8-sig')
if __name__=='__main__':
 (root/'dist/afterYard.js').write_text(court_script(),'utf8')

