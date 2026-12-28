import numpy as np, struct,json,io
def export(path,parts,image):
    buf=bytearray()
    doc=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[0])],nodes=[dict(name='Wardrobe',children=[])],meshes=[],accessors=[],bufferViews=[],textures=[dict(source=0)],materials=[dict(doubleSided=True,pbrMetallicRoughness=dict(baseColorTexture=dict(index=0),metallicFactor=0,roughnessFactor=.94))])
    def view(b):
        doc['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=len(b)))
        buf.extend(b);buf.extend(bytes(-len(buf)%4))
        return len(doc['bufferViews'])-1
    def attr(a):
        a=np.array(a,dtype='<f4')
        doc['accessors'].append(dict(bufferView=view(a.tobytes()),componentType=5126,count=len(a),type=['','SCALAR','VEC2','VEC3'][a.shape[1]],min=a.min(0).tolist(),max=a.max(0).tolist()))
        return len(doc['accessors'])-1
    for name,tri in parts.items():
        a=np.array(tri).reshape(-1,6)
        p=a[:,:3].reshape(-1,3,3)
        face=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0])
        _,idx=np.unique(a[:,:3].round(6),axis=0,return_inverse=True)
        idx=idx.ravel()
        normals=np.zeros((idx.max()+1,3))
        np.add.at(normals,idx,face.repeat(3,0))
        n=normals[idx];n/=np.maximum(1e-10,np.linalg.norm(n,axis=1)[:,None])
        doc['nodes'][0]['children'].append(len(doc['nodes']))
        doc['nodes'].append(dict(name=name,mesh=len(doc['meshes'])))
        doc['meshes'].append(dict(primitives=[dict(material=0,attributes=dict(POSITION=attr(a[:,:3]),NORMAL=attr(n),TEXCOORD_0=attr(a[:,3:5]),_BLEND=attr(a[:,5:])))]))
    png=io.BytesIO();image.save(png,'PNG')
    doc['images']=[dict(mimeType='image/png',bufferView=view(png.getvalue()))]
    doc['buffers']=[dict(byteLength=len(buf))]
    j=json.dumps(doc).encode();j+=b' '*(-len(j)%4)
    path.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(j)+len(buf),len(j),0x4e4f534a)+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
