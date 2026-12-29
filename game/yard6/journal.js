// Same bound-paper spread and keyboard navigation as episode 09.
let spread=5,inspected=0
function journal(number=5){
 spread=(number+6)%6
 inspected=0
 if(spread<5)return showSpread(previousSpreads[spread])

 const photos=[firstPrint,lastPrint]
 const count=photos.filter(p=>p.found).length
 let pictures=photos.map((p,i)=>{
  const lines=i?['А он всё спрашивал,','где мы.']:['Мы его тогда всей','толпой поймали.']
  const photo=p.found?`<g data-entry="${i+1}"><rect x="3" y="5" width="211" height="196" fill="#27180e" opacity=".38"/><rect width="211" height="196" fill="#eee7d6"/><image href="${assets['memory'+(i+1)]}" x="8" y="8" width="195" height="137" preserveAspectRatio="xMidYMid meet"/><g class="handwriting" text-anchor="middle" font-size="13" fill="#282523">${lines.map((line,j)=>`<text x="105" y="${165+17*j}">${line}</text>`).join('')}</g></g>`:
  '<rect width="211" height="196" fill="none" stroke="#735640" stroke-dasharray="6 4"/>'
  return `<g transform="translate(${i?295:74} ${i?322:117}) rotate(${i?4:-4} 105 98)">${photo}</g>`
 }).join('')
 const src=got?honeyPhoto().match(/src="([^"]+)"/)?.[1]:null
 pictures+=`<g text-anchor="middle" class="handwriting">
 ${src?`<image href="${src}" x="702" y="125" width="216" height="296" style="mix-blend-mode:multiply"/>`:'<circle cx="810" cy="275" r="100" stroke="#634932" fill="none" stroke-dasharray="5 6"/>'}
 <text x="810" y="453" font-size="32" fill="#511e17">${got?'Старейшина Медовая':'Предмет не найден'}</text>
 <path d="M673 465Q810 469 947 459" stroke="#762f26" stroke-width="2" fill="none"/>
 ${got?'<text x="810" y="497" font-size="21">До сих пор помню эту пробку.</text><text x="810" y="522" font-size="21">Будто вся в мёде.</text>':''}
 ${bonus?'<text x="810" y="557" font-size="19">Ява красная</text>':''}</g>`
 let dots='',seed=1
 const r=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<820;i++)dots+='<circle cx="'+Math.floor(43+r()*1010)+'" cy="'+Math.floor(50+r()*536)+'" r="'+(.35+r()**5*2.7).toFixed(2)+'"/>'
 const html=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1100 666" width="1100" height="666" class="journal" font-family="Georgia, serif" fill="#241a13">
 <defs>
 <linearGradient id="spine"><stop stop-color="#6f4219" stop-opacity=".47"/><stop offset=".045" stop-color="#a69677" stop-opacity=".05"/><stop offset=".39" stop-color="#d0b98e" stop-opacity=".21"/><stop offset=".485" stop-color="#6c3e1d" stop-opacity=".36"/><stop offset=".5" stop-color="#301808" stop-opacity=".88"/><stop offset=".516" stop-color="#6b4026" stop-opacity=".36"/><stop offset=".62" stop-color="#b6a07c" stop-opacity=".2"/><stop offset=".94" stop-color="#fff6cd" stop-opacity=".05"/><stop offset="1" stop-color="#693715" stop-opacity=".5"/></linearGradient>
 <radialGradient id="paper" r=".68"><stop stop-color="#c3af86"/><stop offset=".75" stop-color="#a18a62"/><stop offset="1" stop-color="#604329"/></radialGradient>
 <radialGradient id="stain"><stop stop-color="#29190b" stop-opacity="0"/><stop offset=".62" stop-color="#29190b" stop-opacity=".04"/><stop offset="1" stop-color="#1b1108" stop-opacity=".57"/></radialGradient>
 <filter id="smudge"><feTurbulence baseFrequency=".022 .036" numOctaves="5" seed="12"/><feColorMatrix values="0 0 0 0 .11 0 0 0 0 .073 0 0 0 0 .035 2 0 0 0 -.83"/></filter>
 <filter id="fibers"><feTurbulence type="fractalNoise" baseFrequency=".46" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
 <path id="pages" d="M41 54Q240 13 490 36L550 56Q660 10 1057 46L1061 209L1057 218L1062 230L1059 584Q715 557 550 606Q446 564 42 591L44 395L49 386L42 380Z"/>
 <clipPath id="cut"><use xlink:href="#pages"/></clipPath>
 <pattern id="back" width="16" height="16" patternUnits="userSpaceOnUse"><path fill="#8d352b" d="M0 0H16V16H0Z"/><path stroke="#e8c793" fill="none" d="M0 8L8 0L16 8L8 16Z"/></pattern>
 </defs>
 <path d="M22 43Q330 0 550 48Q830 5 1078 38L1084 606Q759 578 550 626Q321 584 16 615Z" fill="#50281f" stroke="#28150e" stroke-width="9"/>
 <use xlink:href="#pages" fill="#bb915b" stroke="#715231" stroke-width="4" transform="translate(0 13)"/>
 <use xlink:href="#pages" fill="#ddc59b" stroke="#896741" stroke-width="3" transform="translate(0 7)"/>
 <use xlink:href="#pages" fill="url(#paper)"/><use xlink:href="#pages" fill="url(#spine)"/>
 <g clip-path="url(#cut)"><rect width="1100" height="630" filter="url(#fibers)" opacity=".32"/>
 <g fill="#67360e" opacity=".22">${dots}</g>
 <g stroke="#914d23" opacity=".18" fill="none"><circle cx="976" cy="452" r="94" stroke-width="7" stroke-dasharray="262 13 93 9"/><circle cx="971" cy="451" r="89" stroke-width="2"/><circle cx="92" cy="150" r="56" stroke-width="6"/></g></g>
 <path d="M932 31L996 36L989 122L961 101L926 116Z" fill="#812f24"/>
 <path d="M940 32L934 104L961 91L982 108L989 37" stroke="#daa378" stroke-dasharray="4 4" fill="none"/>
 <g font-family="monospace" font-size="16" letter-spacing="3"><text x="90" y="88">06 / ДВОР ЛЁХИ</text><text x="609" y="88">НАХОДКИ</text></g>
 <path d="M86 100Q296 94 484 104M607 102Q744 97 903 101" stroke="#5d3925" stroke-width="1.5" fill="none"/>
 ${pictures}
 <g pointer-events="none" clip-path="url(#cut)">
 <rect x="30" y="24" width="1040" height="590" fill="url(#stain)" opacity=".51"/>
 <rect width="1100" height="608" opacity=".39" filter="url(#smudge)"/>
 <path d="M37 151L143 42M1066 379L901 578M367 584L547 339M954 32L1065 146" stroke="#ffe8b1" stroke-width="2" opacity=".16" fill="none"/>
 <path d="M37 154L143 45M1066 382L901 581M367 587L547 342M954 35L1065 149" stroke="#281910" stroke-width="2" opacity=".22" fill="none"/>
 <path d="M41 160l26 7 -26 -2M1060 357l-47 8 47 -3M1061 465l-24 -5 24 11M117 590l9 -21 -3 22M42 390l40 -11 -40 16" fill="#51351c" opacity=".78"/>
 </g>
 <text x="86" y="567" font-size="17">Фотографии　${count}/2</text>
 </svg>`
 showSpread(html)
}
function showSpread(markup){
 open6(markup)
 const svg=screen6.querySelector('svg')
 svg.classList.add('journal')
 const images=[...svg.querySelectorAll('image')]
 if(spread<5)images.slice(0,spread?3:1).forEach((el,i)=>el.setAttribute('data-entry',i+1))
 const entries=svg.querySelectorAll('[data-entry]')
 const hint=entries.length?'E — фото':''
 svg.insertAdjacentHTML('beforeend',`<g font-size="19" fill="#efe9db" text-anchor="middle">
 <text data-page="-1" x="146" y="654">← Назад</text>
 <text x="350" y="654">${spread+1} / 6</text>
 <text data-page="1" x="525" y="654">Дальше →</text>
 <text x="720" y="654">${hint}</text>
 <text data-close="" x="945" y="654">Tab — закрыть</text></g>`)
 svg.querySelector('[data-close]').onclick=close6
 for(const el of svg.querySelectorAll('[data-page]'))el.onclick=()=>journal(spread+Number(el.dataset.page))
 for(const el of entries)el.onclick=()=>inspectMemory(Number(el.dataset.entry))
}
function inspectMemory(i){
 const el=screen6.querySelector('[data-entry="'+i+'"]')
 if(!el)return
 inspected=i
 const image=el.querySelector('image')||el
 const caption=spread===5?[firstPrint,lastPrint][i-1].caption:
  [...image.parentNode.querySelectorAll('text')].map(t=>t.textContent).join(' ')
 open6('<div class="inspection"><img src="'+image.getAttribute('href')+'"><p class="handwriting"></p></div>',[['E — в журнал',()=>journal(spread)]])
 screen6.querySelector('.inspection p').textContent=caption
}
function journalKey(k){
 const step=['ArrowLeft','KeyA'].includes(k)?-1:['ArrowRight','KeyD'].includes(k)?1:0
 if(step){
  if(!inspected)return journal(spread+step)
  const old=inspected
  journal(spread)
  const ids=[...screen6.querySelectorAll('[data-entry]')].map(e=>Number(e.dataset.entry))
  return inspectMemory(ids[(ids.indexOf(old)+step+ids.length)%ids.length])
 }
 if(inspected){
  if(['KeyE','Tab','Escape'].includes(k))journal(spread)
 }else if(k==='Tab'||k==='Escape')close6()
 else if(k==='KeyE')screen6.querySelector('[data-entry]')?.onclick()
 else if(/^Digit[123]$/.test(k))inspectMemory(+k.slice(-1))
}
