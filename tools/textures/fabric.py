import numpy as np
from PIL import Image
def atlas():
    y,x=np.mgrid[:1024,:1024]
    u=x/1024;v=y/1024
    rng=np.random.default_rng(16)
    sin=np.sin
    grain=rng.normal(0,.019,x.shape)
    knit=.034*sin(x*2.08+sin(y*1.52))+.026*sin(y*2.36)+grain
    shade=.91+knit+.018*sin(x*.02+y*.07)
    for k in range(12):
        line=70+38*k+20*sin(u*11+k)+rng.uniform(-65,65)*sin(6*u)
        d=(y-line)/rng.uniform(4,13)
        shade+=.108*d*np.exp(-d*d*.45)*sin(8*u+k)**4
    for line in (14,20,484,490,532,538,762,768,788,795):
        shade-=.19*np.exp(-((y-line)/2)**2)
        shade+=.15*(y==line+2)*(x%7<5)
    for a in (.25,.75):
        shade-=.16*np.exp(-((u-a)*80)**2)
    denim=.83+grain+.052*sin((x+y)*1.62)+.025*sin(x*.8)
    shade=np.where(y>778,denim,shade)
    shade+=np.where((y>781)&(y<985),.07*sin(.18*y+6*sin(14*u))*sin(8*u)**4,0)
    shade=np.where(y>990,.92+.25*grain,shade)
    return Image.fromarray((255*shade.clip(0,1)).astype('uint8')).convert('RGB')
