"""Pass the supplied 465 x 659 product photograph as the first argument."""
from pathlib import Path
from math import sin,cos,pi,copysign
from PIL import Image
import sys
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here.parents[1]/'tools'))
from export.glb import export

def shell(rows):
    rings=[]
    for y,width,depth,arch in rows:
        ring=[]
        for j in range(65):
            t=j*pi/32
            x=copysign(abs(sin(t))**.68,sin(t))
            z=copysign(abs(cos(t))**.68,cos(t))
            v=y-arch*max(0,1-(x/.77)**2)
            # Back and edges sample the unprinted glass beside the central label.
            u=x*(width-3) if z>=0 or width<80 else -(width-12)+10*x
            ring.append((x*width*.00048,(652-v)*.00048,z*depth*.00048,(232+u)/465,max(11,min(637,v))/659,0))
        rings.append(ring)
    tri=[]
    for a,b in zip(rings,rings[1:]):
        for i in range(64):
            tri.extend([a[i],a[i+1],b[i],b[i],a[i+1],b[i+1]])
    return tri

glass=[(642,1,1,42),(645,163,58,43),(639,177,70,42),(611,181,74,40),(583,183,76,19),(550,183,78,0),(480,180,79,0),(390,171,78,0),(320,157,72,0),(250,136,66,0),(205,118,57,0),(194,106,52,0),(181,79,46,0),(171,45,38,0),(164,35,34,0),(142,34,34,0),(140,28,28,0),(163,27,27,0)]
cap=[(147,39,39,0),(80,40,40,0),(72,43,43,0),(16,42,42,0),(11,38,38,0),(10,.1,.1,0)]
export(here/'Honey.glb',{'Glass':shell(glass),'Seal':shell(cap)},Image.open(sys.argv[1]))
