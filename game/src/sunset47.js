// First-person interlude on the pier. Cache the distant shore and sky.
function sunset47(canvas){
 const g=canvas.getContext('2d'),sky=canvas2(1280,720)
 const {sin,cos,PI}=Math
 function path(c,color,d,edge,width=1){
  const p=new Path2D(d)
  if(color){c.fillStyle=color;c.fill(p)}
  if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke(p)}
 }
 function glow(c,x,y,r,colors){
  const a=c.createRadialGradient(x,y,0,x,y,r)
  colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v))
  c.fillStyle=a;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function gradient(c,y,h,colors){
  const a=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v))
  return a
 }
 let seed=47
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const horizon=493
 sky.fillStyle=gradient(sky,0,horizon,['#010104','#09050c','#170811','#67202c','#f14745'])
 sky.fillRect(0,0,1280,horizon)
 glow(sky,630,550,480,['#e3f6ff','#f7192860','#ff68bd00'])
 for(let i=0;i<680;i++){
  const x=1280*rand(),y=rand()*430,r=.35+rand()**5*2
  sky.globalAlpha=(.28+rand()*.72)*(1-(y/440)**3)
  sky.fillStyle=i%4?'#8b9db6':'#dc3b48'
  sky.fillRect(x,y,r,r)
  if(i%103===0){
   glow(sky,x,y,10,['#ffffffad','#95caff00'])
   sky.fillRect(x-4,y,9,.7);sky.fillRect(x,y-4,.7,9)
  }
 }
 sky.globalAlpha=1
 // A stranded ambulance, partly hidden by the far shore. Its local horizon
 // is tilted independently of the water and the seated viewer.
 sky.save()
 sky.beginPath();sky.rect(0,0,1280,horizon);sky.clip()
 sky.translate(134,282);sky.rotate(-.255);sky.scale(1.05,1.05)
 sky.lineJoin='round'
 const ink='#393661'
 const panel=(fill,d,edge=ink,w=2)=>path(sky,fill,d,edge,w)
 const paint=gradient(sky,0,350,['#eaffff','#d6edff','#9eaad0','#503955'])
 const glass=gradient(sky,78,130,['#292e5c','#505686','#827597'])
 const red=gradient(sky,170,155,['#990e19','#eb2025','#870a20'])
 const oval=(x,y,w,h,fill)=>{
  sky.fillStyle=fill;sky.beginPath();sky.ellipse(x,y,w,h,0,0,2*PI);sky.fill()
 }
 panel('#332c50','M15 210 L928 245 L926 323 L669 362 L26 321Z')
 for(const x of [156,563,829]){
  sky.save();sky.translate(x,319)
  for(const [dx,rx,ry,col] of [[35,58,68,'#252440'],[0,58,68,'#393354'],[0,47,57,'#242440'],[0,34,41,'#9686ad'],[0,28,34,'#5b547d'],[0,17,21,'#b0a3c4']])oval(dx,0,rx,ry,col)
  for(let i=0;i<6;i++)oval(23*cos(i*PI/3),28*sin(i*PI/3),3,4,ink)
  sky.restore()
 }
 panel(paint,'M0 316 L5 71 Q6 24 34 21 L489 10 Q574 10 596 65 L665 188 L711 216 L711 329 L633 330 C623 214 506 211 497 327 L225 322 C220 216 96 213 89 320 L8 320Z')
 panel('#aaa2c9','M24 24 L142 0 L764 0 Q801 0 818 39 L847 79 L590 83 Q574 17 510 16Z')
 panel('#dffaff','M506 13 Q641 6 765 6 Q798 6 817 43 L908 197 L935 225 L936 302 Q935 333 916 336 L712 351 L659 315 L661 190 L595 75 Q566 17 506 13Z')
 panel('#fff8f4','M17 46 L544 34 L579 68 L18 76Z',null)
 panel(red,'M6 191 L659 193 L691 212 L690 258 L621 257 Q560 205 504 257 L219 253 Q158 207 94 252 L3 251Z',null)
 sky.fillStyle='#fffbec';sky.font='bold 24px Arial';sky.fillText('СКОРАЯ ПОМОЩЬ',208,230,257)
 // Glazed sliding doors, medical insignia and cab.
 for(const x of [28,305,488]){
  const w=x===28?112:x===305?142:94
  sky.save();sky.translate(x,87)
  panel(glass,'M0 83 V8 Q0 0 8 0 H'+(w-7)+' Q'+w+' 0 '+w+' 9 V83Z',ink,5)
  sky.fillStyle='#c2cae052';sky.fillRect(3,43,w-6,37)
  sky.fillStyle='#e3edff78';sky.fillRect(5,3,w-10,3)
  sky.restore()
 }
 panel('#ad274d','M195 76 H237 V109 H271 V150 H237 V183 H195 V150 H161 V109 H195Z','#fbe4e9',2)
 panel(null,'M289 61 V307 H465 V61Z M479 63 V306 M472 179 H650 L657 190 L656 304 L631 308 M14 178 H469 M10 270 H96 M227 274 H491','#6b5b88',1.6)
 for(const x of [427,490]){
  sky.fillStyle='#554768';sky.fillRect(x,182,32,8)
  sky.fillStyle='#f8eef9';sky.fillRect(x,182,28,2)
 }
 panel(glass,'M579 84 Q589 80 597 97 L641 168 L581 168Z')
 panel(glass,'M609 75 L816 70 L889 187 L673 193Z',ink,5)
 panel('#a4b4d780','M657 77 L699 75 L821 187 L785 188Z M706 75 L718 75 L843 187 L832 187Z',null)
 panel('#e6f4ff77','M614 80 L815 74 L819 81 L620 88Z',null)
 panel(null,'M689 186 L773 164 M790 184 L867 162 M710 190 L736 176 M812 186 L837 172',ink,4)
 panel('#514369','M656 180 L623 169 L623 147 L639 147 L639 162 L660 168Z')
 panel('#413658','M610 126 Q608 119 621 119 H641 L645 157 L612 159Z')
 panel('#eafaff','M665 197 L894 191 L932 223 L698 238Z','#9288ae')
 panel('#bf3253','M757 201 L804 200 L822 211 L772 214Z',null)
 panel('#8c719c','M690 235 L933 222 L937 316 L705 334Z')
 panel('#342b4c','M752 240 L887 233 L888 295 L758 305Z')
 for(let i=0;i<5;i++)panel(null,'M758 '+(248+11*i)+' l124 -7','#9284a9',3)
 for(const x of [695,889]){
  sky.save();sky.translate(x,x===695?246:235)
  panel('#fff8db','M0 2 L42 0 L44 31 L4 35Z')
  sky.fillStyle='#ffbc7b';sky.fillRect(4,26,38,5)
  glow(sky,22,15,54,['#fffae590','#ffdfb000'])
  sky.restore()
 }
 panel('#51466a','M645 302 L713 314 L940 300 L939 334 L708 353 L647 334Z')
 panel('#f7dcea','M776 314 L868 307 L868 327 L776 335Z')
 sky.save();sky.translate(784,330);sky.rotate(-.075);sky.fillStyle=ink
 sky.font='bold 14px monospace';sky.fillText('К 047 АА',0,0);sky.restore()
 panel('#352e53','M537 14 L555 -10 H755 L767 8Z')
 panel('#6278ce','M557 10 L561 -24 L742 -27 L750 7Z')
 panel('#caedff','M563 -21 L740 -24 L742 -16 L562 -13Z',null)
 for(const x of [575,722])glow(sky,x,-6,84,['#e7fbff','#83c3ff80','#86b7ff00'])
 panel(null,'M8 67 L6 49 Q7 24 34 21 L142 0 H764 Q800 1 816 42','#ffe9f7',3)
 sky.restore()
 // Sea mist softens the lower hull and separates it from the dark rocks.
 sky.fillStyle=gradient(sky,255,horizon-255,['#5b95cd0a','#74609848','#f85b5dd9'])
 sky.fillRect(0,255,1280,horizon-255)
 for(let i=0;i<65;i++){
  const x=rand()*1280,y=490-rand()*54
  glow(sky,x,y,20+rand()*74,['#ff5f5238','#ffcce000'])
 }
 for(let n=0;n<2;n++){
  let d='M0 494'
  for(let x=0;x<=1280;x+=5){
   const h=Math.min(1,Math.abs(x-695)/520)
   d+=' L'+x+' '+(497-h*(1-.44*n)*(45+9*sin(x*.02+n)+8*cos(x*.047+n)+rand()*5))
  }
  path(sky,n?'#100710':'#2a1021',d+' V496 H0Z')
 }
 sky.fillStyle=gradient(sky,horizon,227,['#760f1d','#ff403b','#df2529','#6b0c1a'])
 sky.fillRect(0,horizon,1280,227)
 const shore=canvas2(1280,horizon)
 shore.drawImage(sky.canvas,0,0)
 const slabs=[[64,535,-.28,79,105],[395,534,.23,37,96],[518,520,-.34,48,34],[780,525,.19,43,60],[986,544,-.27,65,123],[1167,518,.24,89,44]]
 for(const [x,y,a,w,h] of slabs){
  sky.save();sky.translate(x,y);sky.rotate(a);sky.scale(w/60,h/100)
  path(sky,'#312a48','M0 0 L0 -95 L46 -100 L47 -4Z','#201f36',2)
  path(sky,'#514565','M46 -100 L60 -90 L60 1 L47 -4Z')
  path(sky,null,'M0 -95 L46 -100 L60 -90 M46 -100 L47 -4 M3 -52 L19 -56 L26 -75 L45 -84','#938196',1.5)
  sky.restore()
 }
 // Static dither gives the painted silhouettes a film-grain texture.
 for(let i=0;i<54000;i++){
  sky.fillStyle=i%2?'#16154214':'#ffeba819'
  sky.fillRect(rand()*1280,rand()*720,1.5,1.5)
 }
 const waves=Array.from({length:630},()=>[rand()*1280,rand()**1.5,rand()*6.28,rand()])
 function anel(t){
  g.save();g.translate(5,3*sin(t*1.6));g.lineJoin='round'
  const draw=(color,d,edge='#221936',w=3)=>path(g,color,d,edge,w)
  // Seated on the pier, knees tucked in.
  draw('#a5a3c4','M65 720 Q44 634 166 582 L328 560 Q435 524 490 648 L456 720Z')
  draw('#151932','M120 720 L169 613 L339 587 L401 632 L309 720Z')
  draw('#e9ebfa','M333 586 Q377 506 423 518 C481 522 449 594 409 653Z')
  draw('#434969','M384 529 L419 518 L435 525 L411 540 L393 560Z')
  draw('#834f68','M258 344 L315 304 L317 369 L352 394 L248 448Z')
  draw('#e1e2f5','M109 632 Q148 570 119 458 Q106 395 222 357 L303 366 Q382 357 395 485 L348 498 L331 459 Q318 532 382 608 Q244 675 109 632Z')
  draw('#1a203a','M125 415 L170 390 L201 475 L174 503 L209 570 L197 615 L126 604 Q144 548 118 457Z M295 383 L337 410 L344 481 L323 511 L349 544 L321 606 L281 569 L297 513 L270 465Z')
  draw('#e5845f','M160 406 L207 361 L231 365 L177 415 L171 441Z M287 370 L321 366 L357 395 L349 430Z')
  draw('#b8badd','M206 365 L224 335 L307 337 L318 366 L239 388Z')
  draw('#363553','M223 346 L308 342 L310 356 L255 360 L250 372 L229 372 L228 358 L216 358Z')
  draw('#abb2d2','M191 415 L228 445 L281 416 L256 471 L217 465Z M156 601 L223 586 L314 603 L214 618Z',null)
  draw(null,'M233 448 L246 542 L290 563 M243 544 L190 555','#504a70',2)
  draw('#3e4c69','M214 458 A21 21 0 1 1 255 453 L239 485Z')
  draw('#879775','M190 481 L218 489 L217 509 L184 496Z M260 483 L286 469 L288 486 L262 500Z')
  draw('#ede9f7','M336 397 C390 368 397 471 413 513 Q430 546 474 563 Q481 583 454 597 Q395 593 353 515 L319 434Z')
  draw('#29314f','M339 420 Q349 409 360 425 L369 452 L350 458Z M357 504 L401 485 L414 519 L382 539Z')
  draw('#a099c4','M383 533 Q405 578 455 596 L469 587 L421 557Z',null)
  draw(null,'M373 402 Q395 428 413 513 Q430 546 474 563','#ff8889',5)
  g.translate(257,354);g.rotate(-.05+.021*sin(t*.71));g.translate(-257,-354)
  draw('#f4d4d7','M286 148 Q362 165 365 233 L359 253 L376 272 L363 277 Q354 329 328 330 L276 312Z')
  draw(gradient(g,108,228,['#999de1','#6665a5','#333563']),'M130 251 Q121 133 246 105 L232 95 L267 105 L264 91 L279 106 Q359 110 378 218 L355 195 L355 230 L337 202 Q335 254 310 282 Q310 318 327 345 L294 317 L303 346 L281 333 L277 352 L257 341 Q201 361 157 313 L177 323 L147 293 L153 310 Q126 271 143 217Z')
  draw('#44467a','M144 258 Q186 316 250 319 L236 297 L260 315 L278 295 L281 318 Q313 282 326 236 L310 285 Q310 314 327 345 L294 317 L303 346 L281 333 L277 352 L257 341 Q200 361 159 313 L177 323Z',null)
  draw('#acaee7','M162 192 Q204 119 282 126 L251 137 L271 137 L224 149 L231 141Z',null)
  draw(null,'M144 226 Q147 165 215 127 M176 242 Q180 310 225 332 M267 257 Q291 284 277 341 M310 196 Q312 257 288 295 M353 192 L341 158','#41416a',2)
  draw('#fbe0eb','M279 141 Q320 139 335 159 L322 188 L304 161Z')
  draw(null,'M290 146 L314 157 L326 181','#604565',4)
  draw(null,'M279 106 Q356 111 377 215 M369 257 L376 272 L364 277 Q353 330 330 330','#ff8889',4)
  draw(null,'M338 235 Q348 241 359 231 L363 225','#442039',4)
  draw(null,'M347 290 Q354 293 361 289','#8e434e',2)
  g.restore()
 }
 function cigarette(t){
  const ramp=(a,b)=>smooth47((t-a)/(b-a))
  const puff=t<14?0:8
  const inhale=ramp(6+puff,7.6+puff)-ramp(9.4+puff,11.3+puff)
  const show=ramp(2,4.2),lower=ramp(sunsetDuration47+1,sunsetDuration47+3.5)
  if(!show||lower===1)return
  g.save()
  g.translate(1023-322*inhale+10*sin(t),558+370*(1-show+lower)+151*inhale+5*sin(2*t))
  g.rotate(-.1-.24*inhale+.03*sin(t))
  const draw=(color,d)=>path(g,color,d,'#49273c',3)
  draw('#351527','M-13 22 Q83 -37 123 52 L185 151 L305 285 L101 299 L8 144Z')
  draw('#a55460','M104 79 Q71 8 -14 33 L-31 13 Q50 -11 93 9 L137 45Z')
  g.save();g.rotate(.28)
  draw('#f8dfbe','M-170 -7 H11 V9 H-170Z')
  g.fillStyle='#b87342';g.fillRect(-41,-6,51,14)
  g.fillStyle='#604353';g.fillRect(-173,-7,11,16)
  g.fillStyle='#ff682d';g.fillRect(-163,-7,5,16)
  glow(g,-161,0,15+23*inhale,['#fff285','#ff5e2377','#ff552200'])
  g.restore()
  draw('#c3838b','M125 86 L48 35 L-34 25 C-74 26 -68 -5 -41 -6 L57 0 Q94 8 138 43')
  draw('#80313f','M102 91 L38 68 L-7 74 Q-42 85 -31 110 L28 142 L112 180')
  draw('#dd9e9c','M44 145 Q20 121 -30 100 Q-62 85 -43 65 Q-28 55 36 83 L99 103')
  path(g,null,'M-54 1 Q-46 -9 57 1 L98 15 M-43 65 Q-26 57 27 81','#ffe1ec',4)
  g.restore()
  for(let i=0;i<42;i++){
   const k=i/42,x=865-322*inhale+10*sin(t)-70*k+35*k*sin(t*1.9-k*8),y=530+370*(1-show+lower)+192*inhale+5*sin(t*2)-k*195
   g.globalAlpha=(1-k)*.15
   glow(g,x,y,6+32*k,['#ffebdc','#ffecea00'])
  }
  g.globalAlpha=1
  const exhale=t<18?10:18
  const breath=ramp(exhale,exhale+1.4)-ramp(exhale+1.4,exhale+5)
  if(breath>0){
   g.globalAlpha=.22*breath
   for(let i=0;i<8;i++)glow(g,665+43*sin(i)+20*(t-exhale),747-52*(t-exhale)-13*i,80+15*i,['#ffe8da','#fff3ed00'])
   g.globalAlpha=1
  }
 }
 const vignette=g.createRadialGradient(640,334,320,640,334,782)
 vignette.addColorStop(0,'#08020b00');vignette.addColorStop(1,'#06030b9c')
 return t=>{
  g.drawImage(sky.canvas,0,0)
  // Reflections use the actual shoreline, broken up by moving ripples.
  for(let y=1;y<165;y+=2){
   const drift=sin(y*.42+t*2.7)*y*.052+cos(y*.71-t)*3
   g.globalAlpha=.24*(1-y/165)
   g.drawImage(shore.canvas,0,horizon-y*2,1280,3,drift,horizon+y,1280,2)
  }
  for(const [x,y,a,w,h] of slabs){
   for(let j=0;j<h*.68;j+=2){
    g.globalAlpha=.48*(1-j/(h*.68))
    g.fillStyle='#392641'
    g.save();g.translate(x+sin(a)*j+sin(j*3+t*2)*4,y+j)
    g.rotate(a);g.fillRect(0,0,w,2.4);g.restore()
   }
  }
  for(const [x,y,p,r] of waves){
   const u=sin(t*2.3+p)
   g.fillStyle=r>.38?'#ffcac1':'#78234d'
   g.globalAlpha=.27*(1+.58*cos(p+t*3))
   g.fillRect(x+u*(4+9*y),horizon+y*166+u*(1+3*y),(6+28*y)*(.5+r),1+y)
  }
  g.globalAlpha=1
  path(g,gradient(g,653,67,['#e3f6ff','#976c85']),'M0 654 Q272 650 540 656 T1280 651 V720 H0Z')
  path(g,'#64436574','M70 720 L137 685 L334 676 L507 720Z')
  g.save();g.translate(92,288);g.scale(.6,.6);anel(t);g.restore()
  g.save();g.translate(165,87);g.scale(.87,.87);cigarette(t);g.restore()
  g.fillStyle=vignette;g.fillRect(0,0,1280,720)
  filmGrain47(g,t)
 }
}

// Reuse the grain plate across shots. Vary its registration at film cadence.
let grainPlate47
function filmGrain47(g,t=0){
 if(!grainPlate47){
  const plate=canvas2(720,440)
  const pixels=plate.createImageData(720,440)
  let seed=147
  for(let i=0;i<pixels.data.length;i+=4){
   seed=seed*16807%2147483647
   const light=seed%2
   pixels.data[i]=light?255:18
   pixels.data[i+1]=light?245:9
   pixels.data[i+2]=light?238:26
   pixels.data[i+3]=seed%29
  }
  plate.putImageData(pixels,0,0)
  grainPlate47=plate.canvas
 }
 g.save()
 const n=Math.floor(t*12)
 g.drawImage(grainPlate47,(n*31)%79,(n*23)%79,640,360,0,0,1280,720)
 g.restore()
}
