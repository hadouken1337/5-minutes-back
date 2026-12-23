function check(ok,msg){if(!ok)throw Error(msg)}
function tick(d=.06){if(exitTime!==null)exitTick(d);else if(mode==='night')update(d);else dreamTick(d);if(!disposed)mixLevel()}
function wait(n){for(let i=0;i<Math.ceil(n/.06)&&!disposed;i++)tick()}
function go(X,Z){for(let i=0;i<6000;i++){let d=Math.hypot(X-x,Z-z);if(d<.05){window.onkeyup({code:'KeyW'});tick();return}yaw=Math.atan2(x-X,z-Z);window.onkeydown({code:'KeyW'});tick(.02)}throw Error([x,z,X,Z,mode])}
function key(code='KeyE'){window.onkeydown({code,preventDefault:noop});window.onkeyup({code});mixLevel()}
function aim(label){let a=actions.filter(a=>a.label===label&&a.ok()&&!!a.dream===(mode==='crowd')).sort((a,b)=>a.pos.distanceTo(cam.position)-b.pos.distanceTo(cam.position))[0]
 if(!a)throw Error(label)
 let dir=a.pos.clone().sub(cam.position);yaw=Math.atan2(-dir.x,-dir.z);pitch=Math.asin(dir.y/dir.length());tick(.01)
 if(target!==a)throw Error([a.label,target?.label,x,z,mode]);key()}
check(active,'click')
key('Tab');check(open==='journal'&&$('modal').innerHTML.includes('НАБЕРЕЖНАЯ'),'journal');key('ArrowLeft');key('Tab')
go(30,15);go(30,19);aim('взять монетку');wait(1);check(held==='coin'&&palmCoin.visible&&!tossed,'coin')
yaw=PI;key();check(tossed&&flight,'throw');wait(2)
go(30,15);go(-4,15);go(-4,1.3);go(-9,1.3);go(-9,-2);go(-12,-1)
aim('взять телефон');movie.onended();while(mode==='load')tick()
window.onkeydown({code:'KeyW'});for(let i=0;i<500&&mode==='swim';i++)tick();window.onkeyup({code:'KeyW'});while(mode==='wave')tick()
go(4.46,-6.5);key();go(-4,-3);key();go(0,2);key()
for(let i=0;i<4;i++)key('Digit1')
key('Enter');key()
for(let X of [24,16,8]){go(X,15);aim('ты настоящий Нагец?')}
go(-4,15);go(-4,1.3);go(-9,1.3);go(-9,-2);go(-141,-2);go(-141,.3);key()
go(-144,.3);go(-144,4);key();wait(10)
go(-144,-2);go(-144,-1);aim('рассмотреть фото');key()
go(-143,-7);aim('рассмотреть фото');key()
go(-141,-.4);aim('рассмотреть фото');key()
go(-144,.3);go(-144,2);aim('сесть на лестницу');wait(5);check(sitting.visible,'sitting')
key();wait(12);check(!seat&&ghost.visible,'ghost')
wait(23);check(sash.visible,'ribbon');aim('достать ленту из воды');key()
key('Tab');key('Digit1');key('KeyE');key('Tab')
go(-144,3);aim('сесть на лестницу');wait(6);key('KeyC');tick();check(cig.visible,'smoke');key();check(exitTime===null,'early E')
wait(60);check(!loops.get('финал').loop&&!loops.get('финал').paused,'song')
key();wait(7);check(disposed,'water')
