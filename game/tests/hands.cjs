// Project Kirill’s hand vertices onto the opposite sleeves in torso XY. +Z faces the room.
process.chdir(require("path").join(__dirname,".."))
const fs=require('fs'),T=require(process.cwd()+'/vendor/three.min.js'),{sin,cos}=Math
const s=fs.readFileSync('src/friends.js','utf8'),g=fs.readFileSync('src/game.js','utf8')
const cloth=new T.MeshStandardMaterial(),linen=cloth
eval(g.slice(g.indexOf('function group('),g.indexOf('function sheet('))+s.slice(s.indexOf('function patch3'),s.indexOf('function tailor'))+s.slice(s.indexOf('// Surface nets'),s.indexOf('function friend('))+`
const torso=new T.Group()
for(let d of [-1,1]){
`+s.slice(s.indexOf(' const upper=d'),s.indexOf(' pair.push'))+`
torso.updateMatrixWorld()
for(let [n,m] of [[6,7],[13,0]]){
const hand=torso.children[n].children[0],arm=torso.children[m]
let vertices=hand.geometry.attributes.position
const hits=new Uint8Array(vertices.count);let gap=Infinity,hit=0,worst
const p=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
const {attributes:{position:v},index:{array:ix}}=arm.geometry
for(let j=0;j<ix.length;j+=3){
 a.fromBufferAttribute(v,ix[j]);b.fromBufferAttribute(v,ix[j+1]);c.fromBufferAttribute(v,ix[j+2])
 const xmin=Math.min(a.x,b.x,c.x),xmax=Math.max(a.x,b.x,c.x),ymin=Math.min(a.y,b.y,c.y),ymax=Math.max(a.y,b.y,c.y)
 const det=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)
 for(let i=0;i<vertices.count;i++){
 if(vertices.getY(i)>0)continue
 p.fromBufferAttribute(vertices,i).applyMatrix4(hand.matrixWorld)
 if(p.x<xmin||p.x>xmax||p.y<ymin||p.y>ymax)continue
 const u=((p.x-a.x)*(c.y-a.y)-(p.y-a.y)*(c.x-a.x))/det,w=((p.y-a.y)*(b.x-a.x)-(p.x-a.x)*(b.y-a.y))/det
 if(u<0||w<0||u+w>1)continue
 let dist=p.z-a.z-u*(b.z-a.z)-w*(c.z-a.z)
 if(dist<gap){gap=dist;worst=p.toArray()}
 if(dist<0)hits[i]++
 }
}
for(const h of hits)hit+=h%2;console.log(n,vertices.count,gap,hit,worst)
require("assert")((n===13||gap<.005) && hit===0,"Hand penetrates or floats above the opposite sleeve")
}
`)
