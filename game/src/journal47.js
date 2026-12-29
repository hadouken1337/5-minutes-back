// The first six spreads follow the same completed-chapter convention as the yard.
const diary47={
 active:false,bits:0,syringe:false,page:6,zoom:-1,archive:null,
 photos:["data:image/jpeg;base64,@@memory47-1.jpg@@","data:image/jpeg;base64,@@memory47-2.jpg@@"],
 captions:['Тогда нам хватало одной свободной хаты.','Вещественное доказательство № 47. Будущий заслуженный врач Российской Федерации.'],
 start(){this.active=true;this.bits=0;this.syringe=false;this.page=6;this.zoom=-1},
 collect(i){
  this.bits|=1<<i
  this.preview?.remove()
  const card=document.createElement('figure')
  card.style.cssText='position:fixed;left:3vw;top:15vh;max-width:min(36vw,410px);margin:0;padding:12px;background:#fff2d6;color:#352416;transform:rotate(-3deg);box-shadow:0 10px 38px #0009;text-align:center;z-index:18;pointer-events:none;font:20px Caveat,Georgia,serif'
  card.innerHTML='<img style="display:block;width:100%;height:34vh;object-fit:contain;margin-bottom:8px" src="'+this.photos[i]+'">'+this.captions[i]+'<br><small>Tab — журнал</small>'
  document.body.append(card);this.preview=card
  setTimeout(()=>card.remove(),5100)
 },
 spread(n){
  this.preview?.remove()
  this.page=(n+7)%7;this.zoom=-1
  rustle()
  if(this.page<6&&!this.archive){
   const raw=atob("@@archive47.json@@")
   this.archive=JSON.parse(new TextDecoder().decode(Uint8Array.from(raw,c=>c.charCodeAt(0))))
  }
  if(this.page<5){
   overlay('album',this.archive[0][this.page])
   this.entries=[...panel.querySelectorAll('svg image')].slice(0,this.page?3:1).map(o=>o.getAttribute('href')||o.getAttribute('xlink:href'))
   this.labels=[]
  }else{
   const here=this.page===6,has=here?this.syringe:true
   this.entries=here?this.photos.map((src,i)=>this.bits&(1<<i)?src:null):this.archive[1]
   const lines=here?[
    ['Тогда нам хватало одной','свободной хаты.'],
    ['Вещественное доказательство','№ 47. Будущий заслуженный','врач Российской Федерации.']
   ]:[['Мы его тогда всей','толпой поймали.'],['А он всё спрашивал,','где мы.']]
   this.labels=lines.map(row=>row.join(' '))
   const base=book(),head=base.indexOf('01 / ПОДВАЛ'),tail=base.indexOf('<g clip-path="url(#cut)">',head)
   const prints=this.entries.map((src,i)=>{
    const card=src?journalPrint(src,lines[i]):'<rect width="211" height="196" fill="none" stroke="#67472f" stroke-dasharray="6 4"/>'
    return `<g transform="translate(${i?295:74} ${i?322:117}) rotate(${i?4:-4} 105 98)">${card}</g>`
   }).join('')
   const item=!has?'<circle cx="810" cy="280" r="95" fill="none" stroke="#67472f" stroke-dasharray="6 4"/>':here?
   `<g transform="translate(814 287) rotate(-39)" stroke="#433629" stroke-width="2">
    <path d="M75 0H212" stroke-width="3"/><path d="M41 -8H86V8H41Z" fill="#54888f"/>
    <path d="M-170 -7H-68V7H-170Z M-170 -25H-178V25H-170Z" fill="#e1dfce"/>
    <path d="M-99 -33H-91V33H-99Z M-91 -22H42L56 -8V8L42 22H-91Z" fill="#e6efeb" fill-opacity=".72"/>
    <rect x="-53" y="-19" width="94" height="38" fill="#7ca9a8"/><rect x="-65" y="-20" width="13" height="40" fill="#28484e"/>
    ${Array.from({length:18},(_,j)=>'<path d="M'+(-80+j*7)+' -21v'+(j%5?7:14)+'"/>').join('')}
    <path d="M-88 14H40" stroke="#fff9" stroke-width="4"/></g>`:
    '<image href="'+this.archive[2]+'" style="mix-blend-mode:multiply" x="700" y="122" width="220" height="300"/>'
   const footer=base.slice(tail).replace(/Фотографии: .\/1/,'Фотографии: '+this.entries.filter(Boolean).length+'/2').replace(/Предметы: .\/1/,'Предметы: '+Number(has)+'/1')
   overlay('album',base.slice(0,head)+(here?'07 / 47 КВАРТИРА':'06 / ДВОР ЛЁХИ')+'</text><text x="610" y="88">ПРЕДМЕТ</text></g>'+prints+item+'<text class="handwriting" text-anchor="middle" x="810" y="463" font-size="32">'+(has?(here?'Шприц из операционной':'Старейшина Медовая'):'Предмет не найден')+'</text>'+footer)
  }
  const svg=panel.querySelector('svg')
  svg.classList.add('journal')
  svg.querySelector('text[y="654"]')?.remove()
  svg.insertAdjacentHTML('beforeend','<text x="550" y="652" text-anchor="middle" font-family="Arial" font-size="18" fill="#f3e7d4">← → — уровень　 ·　 E / 1–'+this.entries.length+' — фото　 ·　 Tab — закрыть</text>')
 },
 view(i){
  if(!this.entries[i])return
  this.zoom=i;rustle()
  overlay('review','<figure style="max-width:min(76vw,790px);padding:16px;background:#fff2da;color:#312315;text-align:center;transform:rotate(-1deg);font:clamp(18px,3vh,30px) Caveat,Georgia,serif"><img style="display:block;max-height:62vh;max-width:70vw;margin:0 auto 12px" src="'+this.entries[i]+'">'+(this.labels[i]||'')+'</figure><small>← → — фото　 ·　 E — назад　 ·　 Tab — закрыть</small>')
 },
 key(k){
  if(!this.active)return false
  if(mode==='play'&&k==='Tab'){this.spread(6);return true}
  if(mode!=='album'&&mode!=='review')return false
  if(k==='Tab'||k==='Escape'){rustle();play();return true}
  if(k==='KeyE'){
   if(this.zoom>=0)this.spread(this.page)
   else this.view(this.entries.findIndex(Boolean))
  }else if(/^Digit[123]$/.test(k))this.view(+k.slice(-1)-1)
  else if(['ArrowRight','ArrowLeft','KeyA','KeyD'].includes(k)){
   const step=/Left|KeyA/.test(k)?-1:1
   if(this.zoom<0)this.spread(this.page+step)
   else for(let j=1;j<=this.entries.length;j++){
    const i=(this.zoom+step*j+this.entries.length)%this.entries.length
    if(this.entries[i]){this.view(i);break}
   }
  }
  return true
 }
}

function restore47(){
 const table=group(home,-2.56,0,-1.89)
 table.rotation.y=Math.PI/2
 loadFlatGLB47(table,null,atob("@@workbench47.glb@@"))
 const k=new T.ObjectLoader().parse(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob("@@red47.json@@"),c=>c.charCodeAt(0)))))
 table.add(k);k.position.x+=.034;k.position.z+=.195;k.position.y+=.286
 k.rotation.y=-.37
 return k.getObjectByName('Head')
}
