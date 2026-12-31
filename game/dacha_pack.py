from pathlib import Path
import json,base64
root=Path(__file__).parent
def bundle():
    def read(path):return (root/path).read_text('utf-8-sig')
    d=root.parent/'уровни/уровень 8 дача костяна'
    media={'Summer.glb':root/'yard6/Summer.glb'}
    media['siren8.mp3']=root/'assets/siren8.mp3'
    audio={'siren':'@@siren8.mp3@@'}
    for i,k in enumerate('костян миша пеп андрюха гусь саня дек зёма нагец'.split()):
        for f in (d/'голоса'/k).glob('*.wav'):
            code='d'+str(i)+'_'+str(int(f.stem))
            media[code+'.wav']=f
            audio[code]='@@'+code+'.wav@@'
    intro=['N.W.A._-_Express_Yourself__Bib.fm_.mp3', 'Triagrutrika_-_Maeta_Remastered__Bib.fm_.mp3']
    for k in range(1,8):
        name=f'party{k}.mp3'
        media[name]=d/'музыка'/(intro[k-6] if k>=6 else f'{k:02}.mp3')
        audio[str(k)]='@@'+name+'@@'
    for key,path in [('hunt',root.parent/'уровни/уровень 3 трубы/звук дыхания замерзшего человека.mp3'),('run',root.parent/'уровни/уровень 9 хата пепа/звуки/рулетка/дыхание.mp3'),('room',root/'assets/breath47.m4a')]:
        name='summer_'+key+path.suffix
        audio[key]='@@'+name+'@@'
        media[name]=path
    photos=[]
    for i in [1,2]:
        key=f'dacha{i}.jpg'
        media[key]=d/'референсы'/f'{i:02}.jpg'
        photos.append('data:image/jpeg;base64,@@'+key+'@@')
    data=json.JSONDecoder().raw_decode(read('yard6/data.js').split('const assets=')[1])[0]
    faces={k:data[k] for k in ['гусь лицо','саня лицо','face']}
    cast=json.JSONDecoder().raw_decode(read('pep/cast.js').split('const cast9=')[1])[0]['4']
    faces['red']=[cast[1],cast[2][2][3]]
    rig=read('yard6/rig.js')
    head=rig[rig.index('function portrait3'):rig.index('function pep(')]
    head=head.replace("let z=mix(3)+mix(2)*c","let z=mix(3)+mix(2)*c*(who==='гусь'?1.105:1)").replace('[181,149,45,.14]','[180,148,45,.12]')
    head=head.replace("}else if(andy){","}else if(who==='нагец'){tmp.translate(180,255);tmp.scale(1.46,1.42);tmp.rotate(.121);tmp.drawImage(image,-222,-252)}else if(andy){")
    pep=rig[rig.index('function originalHead'):rig.index('return h\n}',rig.index('function originalHead'))+10].replace('group(body)','group(body,0,0,0)').replace('tex(new T.CanvasTexture(c.canvas))','new T.MeshStandardMaterial({map:new T.CanvasTexture(c.canvas)})')
    models=read('yard6/models.js')
    summer=models[models.index('function summerShirt'):].split(' if(i!==2){')[0]
    summer=summer[:summer.index(' const neck')]+models[models.index(" const hip=at('Pelvis')"):models.index('joint.add(part);part.castShadow')]
    summer=summer.replace('if(name==="Head"&&d.fitSummer)continue','if(name==="Head")continue')
    summer+="joint.add(part);if(old&&!name.startsWith('Knee'))old.visible=false\n }\n return {skin,shirt,shorts}\n}"
    src=read('src/dachaCast.js').replace('// IMPORT RIG',models.split('const pals=')[0]+head+pep+summer).replace('// PORTRAITS','const assets='+json.dumps(faces))
    return 'const partyAudio='+json.dumps(audio)+',partyPhotos='+json.dumps(photos)+'\n'+src+'\n'+read('src/dachaStory.js'),media
