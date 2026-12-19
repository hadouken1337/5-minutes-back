import bpy as b,json,math,os
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
sc=b.context.scene
arm=b.data.armatures.new('Pep Skeleton')
rig=b.data.objects.new('Pep | Rig',arm);sc.collection.objects.link(rig);b.context.view_layer.objects.active=rig;rig.select_set(True);arm.display_type='OCTAHEDRAL'
b.ops.object.mode_set(mode='EDIT')
def adjust(y):return y+.135*min(1,max(0,(y-.1)/1.34))
def bone(name,a,z,parent=None):
 a=(*a[:2],adjust(a[2]));z=(*z[:2],adjust(z[2]))
 o=arm.edit_bones.new(name);o.head=a;o.tail=z
 if parent:o.parent=arm.edit_bones[parent]
bone('Hips',(0,0,.79),(0,0,.98))
bone('Spine',(0,0,.98),(0,0,1.4),'Hips')
bone('Head',(0,0,1.44),(0,0,1.71),'Spine')
for s in [-1,1]:
 t='.L' if s>0 else '.R'
 bone('UpperArm'+t,(s*.21,0,1.37),(s*.302,0,1.055),'Spine')
 bone('Forearm'+t,(s*.302,0,1.055),(s*.28,-.117,.81),'UpperArm'+t)
 bone('Hand'+t,(s*.28,-.117,.81),(s*.26,-.155,.67),'Forearm'+t)
 bone('Thigh'+t,(s*.095,0,.83),(s*.128,-.06*s,.477),'Hips')
 bone('Shin'+t,(s*.128,-.06*s,.477),(s*.132+.05,-.082*s,.115),'Thigh'+t)
 bone('Foot'+t,(s*.132+.05,-.082*s,.115),(s*.132+.05,-.082*s-.17,.04),'Shin'+t)
b.ops.object.mode_set(mode='OBJECT')
img=b.data.images.load(os.path.abspath('pep.jpg'));img.pack()
mats={}
def material(k,c):
 key=(k,c if k!=9 else ())
 if key in mats:return mats[key]
 m=b.data.materials.new({9:'Pep | Face',12:'Knit',13:'Trousers',14:'Skin',15:'Wool'}.get(k,'Detail'));m.use_nodes=True
 color=tuple(max(.001,t)**2.2 for t in (c if k!=9 else (.68,.47,.36)))+(1,)
 m.diffuse_color=color;nodes=m.node_tree.nodes;bs=nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=color;bs.inputs['Roughness'].default_value=.82
 if k==9:
  tex=nodes.new('ShaderNodeTexImage');tex.image=img;tex.location=(-750,200)
  hue=nodes.new('ShaderNodeHueSaturation');hue.inputs['Saturation'].default_value=.09;hue.location=(-510,200)
  mix=nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=1;mix.inputs[2].default_value=(1,.58,.36,1);mix.location=(-265,220)
  link=m.node_tree.links.new;link(tex.outputs[0],hue.inputs['Color']);link(hue.outputs[0],mix.inputs[1]);link(mix.outputs[0],bs.inputs[0])
 mats[key]=m;return m
for name,data in json.load(open('parts.json')):
 vs=[];fs=[];uv=[];mt=[];cache={}
 for i in range(0,len(data),36):
  face=[];tc=[]
  for j in [i,i+12,i+24]:
   x,y,z=data[j:j+3];x+=2.12;z+=1.92
   pt=tuple(round(q,6) for q in (x*math.cos(.39)-z*math.sin(.39),-x*math.sin(.39)-z*math.cos(.39),y))
   if pt not in cache:cache[pt]=len(vs);vs.append(pt)
   face.append(cache[pt]);tc.append((data[j+10],1-data[j+11]))
  if len(set(face))<3:continue
  fs.append(face);uv.extend(tc);mt.append(material(int(data[i+9]),tuple(data[i+6:i+9])))
 me=b.data.meshes.new(name);me.from_pydata(vs,[],fs);me.update()
 obj=b.data.objects.new(name,me);sc.collection.objects.link(obj)
 matslots=list(dict.fromkeys(mt))
 for m in matslots:me.materials.append(m)
 for p,m in zip(me.polygons,mt):p.material_index=matslots.index(m);p.use_smooth=True
 layer=me.uv_layers.new()
 for d,q in zip(layer.data,uv):d.uv=q
 obj.parent=rig;obj.modifiers.new('Pep | Pose','ARMATURE').object=rig
 def group(n,i,w):
  if w>0:(obj.vertex_groups.get(n) or obj.vertex_groups.new(name=n)).add([i],w,'REPLACE')
 for i,(x,y,z) in enumerate(vs):
  t='.R' if '-' in name else '.L'
  if name=='Head':group('Head',i,1);continue
  if name=='Torso':ns=['Hips','Spine'];limits=[(.99,.16)]
  elif name.startswith('Arm'):ns=['Hand'+t,'Forearm'+t,'UpperArm'+t];limits=[(.808,.035),(1.06,.105)]
  else:ns=['Foot'+t,'Shin'+t,'Thigh'+t];limits=[(.12,.044),(.47,.095)]
  weights=[1]+[min(1,max(0,(z-adjust(a)+r)/(2*r))) for a,r in limits]+[0]
  for j,n in enumerate(ns):group(n,i,weights[j]-weights[j+1])
sc.frame_start=1;sc.frame_end=97;sc.render.fps=24
for frame,rad in [(1,0),(25,.016),(49,0),(73,-.009),(97,0)]:
 for n,r in [('Spine',(.6*rad,0,0)),('Head',(-rad,rad*5,rad*.3))]:
  p=rig.pose.bones[n];p.rotation_mode='XYZ';p.rotation_euler=r;p.keyframe_insert('rotation_euler',frame=frame)
rig.animation_data.action.name='Idle';sc.frame_set(1)
b.ops.object.select_all(action='DESELECT')
for area in b.context.screen.areas:
 if area.type=='VIEW_3D':
  v=area.spaces.active;v.region_3d.view_distance=2.95;v.region_3d.view_location=(0,0,.88);v.region_3d.view_rotation=(.766,.643,0,0);v.shading.color_type='MATERIAL';v.overlay.show_overlays=False
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('Pep.blend'))
b.ops.export_scene.gltf(filepath=os.path.abspath('Pep.glb'),export_format='GLB')
