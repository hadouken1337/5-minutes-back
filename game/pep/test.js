// Run from game/pep with Node. The game loop uses the same scene graph without a GPU.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),THREE={...require('../vendor/three.min.js')}
let options9=[];const noop=()=>{},ui={}
function el(){const elem={style:{},classList:{toggle:noop},firstChild:{append:noop},append:noop,prepend:noop,play(){return Promise.resolve()},pause:noop,getContext:()=>new Proxy({createRadialGradient:()=>({addColorStop:noop}),canvas:{}},{get:(o,k)=>o[k]||noop})};options9.push(elem);return elem}
THREE.WebGLRenderer=class{domElement=el();setSize(){}setPixelRatio(){}render(){}setRenderTarget(){}}
THREE.TextureLoader.prototype.load=()=>new THREE.Texture()
const document={createElement:el,getElementById:k=>ui[k]??=el(),body:el()}
class Audio{constructor(src){assert(src);this.src=src;this.currentTime=0;this.duration=.1}play(){return Promise.resolve()}pause(){this.paused=true}}
const ctx=vm.createContext({console,atob,options9,assert,THREE,document,window:{addEventListener:noop},Audio,Image:class{},innerHeight:720,innerWidth:1280,requestAnimationFrame:noop})
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/src="(\w+.js)"/g))vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})
vm.runInContext(`
for(let i=0;i<lines.length;i++)for(let n=1;n<lines[i].length;n++)if(lines[i][n])assert(assets[names[i].toLowerCase()+String(n).padStart(2,'0')],i+' '+n)
function tick(n){for(let j=0;j<n*20;j++)update(.05);render()}
function use(x,y,z){sync();cam.lookAt(x,y,z);let a=actions();assert(a,'target '+[x,y,z]);console.log(stage,a.label);a.fn()}
start();use(5.64,1.35,0);tick(3);use(5.64,1.35,0);tick(35);assert.equal(stage,'intro');tick(120);assert.equal(modal,'offer')
options9.findLast(o=>o.textContent==='Нет').onclick();tick(119);assert(!modal);tick(2)
options9.findLast(o=>o.textContent==='Да').onclick();tick(18)
assert.equal(stage,'bath')
move(4.79,1.42);use(4.3,1.16,1.62);tick(5)
move(3.43,4.31);use(4.43,1.44,4.52);tick(5)
tvOn=true;move(5.62,5.54);const line9=say(1,7);tick(.05)
assert.equal(line9.volume,.96);assert.equal(vids.телевизор.volume,.17)
move(5.62,hallMid9-.2);tick(.05);assert(!once.has('flanders'))
move(5.62,hallMid9);tick(.05);assert.equal(top9.textContent,'похоже на дом фландерса...')
assert(line9.volume>0&&line9.volume<.2);assert(vids.телевизор.volume<.03)
move(5.62,32);tick(5);assert.equal(vids.телевизор.volume,0);assert.equal(line9.volume,0)
move(5.62,6);tick(.1);assert(vids.телевизор.volume>.15)
move(5.62,34.8);tick(5);assert.equal(vids.телевизор.volume,.17);assert(time>flandersUntil9)
assert.equal(stage,'guests');assert.equal(host.userData.pose,'play');assert.equal(host.position.z,4.55);move(5.58,1.1);use(5.68,1.42,.09);tick(32);assert.equal(stage,'poker');assert.equal(actors.filter(a=>a.visible).length,3);assert.equal(present9.size,4)
move(5.8,1.56);use(5.14,1.27,1.52);assert.equal(bathDoor.rotation.y,0)
move(1.31,1.5);use(1.13,1.01,.59);assert.equal(mode,'cook')
for(let j=0;j<147;j++){crack();tick(.11)}
tick(6);assert(omelet.visible);assert.equal(mode,'walk')
move(5.8,1.56);use(5.14,1.27,1.52);assert(bathDoor.rotation.y)

assert.equal(stage,'poker')
window.onkeydown({code:'KeyC'});assert(smokeEnd>time);assert(!gun.visible);function hand(){const total=game.stacks.reduce((n,x)=>n+(x||1000),0);playHand();if(game.hand===1){
 const before=JSON.stringify(game.seats),track9=sounds.get('music');assert(track9&&track9.volume>.2)
 window.onkeydown({code:'KeyE'});assert.equal(mode,'walk');assert(away9);assert(props.children.length>=6&&pile9.children.length)
 playHand();assert.equal(game.hand,1);assert.equal(JSON.stringify(game.seats),before);assert.strictEqual(sounds.get("music"),track9)
 }
 for(let i=0;i<130&&!game.done;i++){if(game.turn)tick(3.6);else bet('call')}assert(game.done);assert.equal(game.stacks.reduce((s,n)=>s+n),total)}
hand();assert.equal(game.players.length,4);let oldStack=game.stacks.slice();tick(190);assert.deepEqual(oldStack,game.stacks);assert.equal(present9.size,7);for(let n of names.slice(0,7))assert(desk.innerHTML.includes(n));hand();assert.equal(game.players.length,7);hand();leaveTable();invite(true);tick(15);move(4.78,1.43);use(4.3,1.16,1.62);tick(17)
hand();playHand()
pass9(-1)
for(let step of [.5,.4,.6]){
 time+=step;render()
 const arm=host.userData.limbs[1]
 assert(arm.hand.getWorldPosition(V()).distanceTo(wrist9.getWorldPosition(V()))<.001)
 assert(arm.arm.scale.x<1.4)
}
pass9(1);time+=1.5;render()
assert(sleeve9.localToWorld(V(0,.5,0)).distanceTo(wrist9.getWorldPosition(V()))<.001)
pass9(0);tick(108);assert.equal(stage,'after')
assert.notEqual(assets.face,assets.demonSkin)
assert(assets.demonSkin)
assert(actors.every((g,i)=>!i||g.position.distanceTo(host.position)>.35))
function take9(i){
 assert.equal(modal,'photo');options9.findLast(o=>o.textContent==='E　В журнал').onclick();assert(found.has(i))
}
move(3.09,3.54);use(2.733,.023,3.29);take9(4)
move(3.11,4.01);use(2.063,.797,4.09);take9(3)
move(3.89,4.63);use(4.51,.809,5.08);take9(2)
move(1.17,1.67);use(.413,1.43,.88);take9(1)
beginFight()
for(let i=0;i<3;i++){let c=police();c.next=time;c.goal=V(.25*i,0,-1);c.m.position.copy(c.goal)}
battle(.01);assert.equal(hp,988)
battle(.01);assert.equal(hp,988)
hit(1);hit(2);tick(236);console.log(stage,hp,cops.length)
assert.equal(stage,'late');assert.equal(found.size,4);if(seat)rise();move(3.21,3.54,1.58,0);farewell();keys.add('KeyW');tick(.35);keys.clear();assert(position.z<3.54);tick(112);assert.equal(stage,'sofa');assert.equal(mode,'walk');assert.equal(host.userData.pose,'sit')
move(2.46,3.66);use(.65,1.02,3.8);tick(24);assert.equal(stage,'listen');const track=sounds.get('final');assert(track);interact();assert.equal(sounds.get('final'),track);move(5.59,.78);use(5.68,1.34,.08);tick(3);use(5.64,1.35,0);tick(2);assert.equal(stage,'empty');assert.equal(sounds.get('final'),track);assert(track.volume<.2);use(5.74,1.29,.1);assert.equal(mode,'done');assert.equal(sounds.size,0)
console.log('PASS')
`,ctx)
