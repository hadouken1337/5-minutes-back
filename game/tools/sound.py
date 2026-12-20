"""Regenerate the original HQ audio with numpy, scipy and ffmpeg."""
import numpy as np
from scipy.signal import butter,sosfilt
from pathlib import Path
import subprocess
R=44100
rng=np.random.default_rng(128)
def time(d):return np.arange(int(d*R))/R
def tone(f):return np.sin(np.cumsum(f)*2*np.pi/R)
def noise(t,l,h):
 a=sosfilt(butter(3,[l,h],fs=R,btype='bandpass',output='sos'),rng.normal(size=t.size))
 return a/a.std()
def save(name,x):
 x=np.tanh(x)
 path=Path(__file__).resolve().parents[1]/'assets'/(name+'.mp3')
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','112k',str(path)],input=(.89*x/max(abs(x))).astype('<f').tobytes(),check=True)
t=time(1.15)
f=np.interp(t,[0,.15,.28,.45,.63,.88,1.15],[172,230,212,336,247,193,142])+noise(t,3,33)*7
a=sum(tone(f*k)/k**.93 for k in range(1,11))
x=(a*.31+noise(t,480,2300)*.058)*np.sin(t*np.pi/1.15)**.8*(.66+.23*tone(17+15*t)+.11*noise(t,9,65))
for s in [.01,.09,.43,.83,1.04]:
 u=np.maximum(0,t-s);x+=(u>0)*np.exp(-45*u)*(.4*np.sin(890*u)+.13*noise(t,133,1450))
# Preserve the RNG sequence for shock and night. hinge.mp3 is supplied separately.
t=time(1.25)
x=sum(tone(f+45*np.exp(-26*t)-9*t)*a for f,a in [(53,.82),(61,.55),(112,.42),(119,.41),(178,.33)])
x+=noise(t,45,230)*.51+noise(t,400,3200)*np.exp(-19*t)*.34
save('shock',x*np.minimum(1,t*500)*np.exp(-2.6*t)*np.minimum(1,(1.25-t)*8))
t=time(49)
x=sum((.15/k**.5)*tone(f+.045*k*np.sin(.37*t+k))*(.67+.27*np.sin(t*.43+k)) for k,f in enumerate([55,82.4,110.14,164.78,220.12,221.3],1))
for s,f in [(1,329.63),(6,246.94),(11,220),(19,261.63),(25,164.8),(32,246.94),(39,174.61),(43,164.8)]:
 u=np.maximum(0,t-s);x+=sum(.13/i*np.sin(2*np.pi*f*i*u)*np.exp(-.32*u*i)*np.minimum(1,u*2) for i in [1,2.01,3.04])
x+=.019*noise(t,160,452)
x[:R]=x[:R]*t[:R]+x[-R:]*(1-t[:R])
save('night',x[:-R])
