// Run from game/pep with Node. The game loop uses the same scene graph without a GPU.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),THREE={...require('../vendor/three.min.js')}
const noop=()=>{},ui={}
function el(){return {style:{},classList:{toggle:noop},firstChild:{append:noop},append:noop,prepend:noop,play(){return Promise.resolve()},pause:noop,getContext:()=>new Proxy({createRadialGradient:()=>({addColorStop:noop}),canvas:{}},{get:(o,k)=>o[k]||noop})}}
THREE.WebGLRenderer=class{domElement=el();setSize(){}setPixelRatio(){}render(){}setRenderTarget(){}}
THREE.TextureLoader.prototype.load=()=>new THREE.Texture()
const document={createElement:el,getElementById:k=>ui[k]??=el(),body:el()}
class Audio{constructor(src){assert(src);this.src=src;this.currentTime=0;this.duration=.1}play(){return Promise.resolve()}pause(){this.paused=true}}
const ctx=vm.createContext({console,assert,THREE,document,window:{addEventListener:noop},Audio,Image:class{},innerHeight:720,innerWidth:1280,requestAnimationFrame:noop})
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/src="(\w+.js)"/g))vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})
vm.runInContext(`
for(let i=0;i<lines.length;i++)for(let n=1;n<lines[i].length;n++)if(lines[i][n])assert(assets[names[i].toLowerCase()+String(n).padStart(2,'0')],i+' '+n)
function tick(n){for(let j=0;j<n*20;j++)update(.05);render()}
function use(x,y,z){sync();cam.lookAt(x,y,z);let a=actions();assert(a,'target '+[x,y,z]);console.log(stage,a.label);a.fn()}
start();use(5.64,1.35,0);tick(3);use(5.64,1.35,0);tick(35)
assert.equal(stage,'bath')
move(4.79,1.42);use(4.3,1.16,1.62);tick(5)
move(3.43,4.31);use(4.43,1.44,4.52);tick(5);move(5.62,34.8);tick(5)
assert.equal(stage,'guests');move(5.58,1.1);use(5.68,1.42,.09);tick(25)
assert.equal(stage,'poker')
function hand(){const total=game.stacks.reduce((n,x)=>n+(x||1000),0);playHand();for(let i=0;i<130&&!game.done;i++){if(game.turn)tick(1.3);else bet('call')}assert(game.done);assert.equal(game.stacks.reduce((s,n)=>s+n),total)}
hand();hand();hand();leaveTable();invite(true);tick(5);move(4.78,1.43);use(4.3,1.16,1.62);tick(5)
hand();playHand();tick(52);assert.equal(stage,'after')
move(3.09,3.54);use(2.733,.023,3.29);closePanel();found.add(4)
move(3.11,4.01);use(2.063,.797,4.09);closePanel()
move(3.89,4.63);use(4.51,.809,5.08);closePanel()
move(1.17,1.67);use(.413,1.43,.88);closePanel()
beginFight();hit(1);hit(2);tick(236);console.log(stage,hp,cops.length)
assert.equal(stage,'late');found.add(1);found.add(2);found.add(3);if(seat)rise();farewell();tick(40);assert.equal(stage,'listen');interact();move(5.59,.78);use(5.68,1.34,.08);tick(3);use(5.64,1.35,0);tick(2);assert.equal(stage,'empty');use(5.74,1.29,.1);assert.equal(mode,'done');assert.equal(sounds.size,0)
console.log('PASS')
`,ctx)
