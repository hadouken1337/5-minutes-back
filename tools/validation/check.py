from pathlib import Path
import numpy as np,struct,json,sys
def check(path):
    b=path.read_bytes()
    magic,v,size,j,kind=struct.unpack_from('<4s4I',b)
    assert magic==b'glTF' and v==2 and size==len(b) and kind==0x4e4f534a
    doc=json.loads(b[20:20+j])
    def view(i):
        d=doc['bufferViews'][i]
        off=28+j+d.get('byteOffset',0)
        data=b[off:off+d['byteLength']]
        assert len(data)==d['byteLength']
        return data
    def read(i):
        a=doc['accessors'][i]
        k=dict(VEC3=3,VEC2=2,SCALAR=1)[a['type']]
        assert a['componentType']==5126
        data=np.frombuffer(view(a['bufferView']),'<f4',a['count']*k,a.get('byteOffset',0)).reshape(-1,k)
        assert np.isfinite(data).all()
        return data
    for image in doc['images']:
        assert view(image['bufferView'])[1:4]==b'PNG'
    total=0
    for m in doc['meshes']:
        for p in m['primitives']:
            a=p['attributes']
            pos,uv,n=[read(a[key]) for key in ('POSITION','TEXCOORD_0','NORMAL')]
            assert len(pos)==len(uv)==len(n)
            assert uv.min()>=0 and uv.max()<=1
            if '_BLEND' in a:assert abs(read(a['_BLEND'])).max()<=1
            total+=doc['accessors'][p['indices']]['count']//3 if 'indices' in p else len(n)//3
    print(path.name,total,'triangles',len(doc['nodes']),'nodes',[a['name'] for a in doc.get('animations',[])])
if __name__=='__main__':
    for f in sys.argv[1:] or [Path(__file__).resolve().parents[2]/'game/yard6/Summer.glb']:check(Path(f))
