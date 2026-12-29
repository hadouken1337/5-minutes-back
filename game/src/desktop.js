function midDesktop(pc){
 keys.clear()
 const desk=document.createElement('div')
 desk.id='midDesk'
 desk.innerHTML=`<style>
 #midDesk{position:fixed;inset:4% 5%;border:12px solid #161618;box-shadow:0 0 0 100vw #060709d9;background:radial-gradient(ellipse at 40% 90%,#58ccd6,#1477b9 48%,#082751);font:14px Tahoma;color:white;overflow:hidden}
 #midDesk button{font:inherit;color:inherit;background:transparent;border:1px solid transparent;padding:8px;cursor:pointer}
 #midDesk button:hover{border-color:#b3d4ec;background:#86bded61}
 #midDesk footer{position:absolute;bottom:0;width:100%;height:44px;background:linear-gradient(#497a9ebd,#102947df);box-shadow:0 0 2px #fff;display:flex;align-items:center;gap:12px;padding:0 12px}
 #midDesk main{position:absolute;inset:2% 2% 49px 11%;background:#eef1f5;color:#182632;overflow:auto;border:5px solid #98b3d1;border-radius:6px;box-shadow:2px 6px 21px #102442a8}
 #midDesk main:empty{display:none}
 #midDesk nav{position:sticky;top:0;background:#d1dcea;z-index:2}
 #midDesk article{margin:15px auto;background:white;width:min(520px,96%);padding:16px;border:1px solid #ccd4dd;line-height:1.55}
 #midDesk article b{color:#40678c}
 #midDesk img{border:0;box-shadow:none;width:100%;max-height:none;display:block}
 #midDesk video{display:block;width:100%;height:calc(80vh - 135px);background:black}
 </style><section style="display:flex;flex-flow:column wrap;align-content:flex-start;height:calc(100% - 44px)"></section><main></main><footer><b style="border-radius:50%;background:#2375ab;font-size:23px">⊞</b><button data-a="vk">◉ Google Chrome</button><button data-a="files">▣ Проводник</button><span style="margin-left:auto">RU　${pc.ready()?'20:35':'20:30'}　31.07.2016</span><button data-a="exit">E · Встать</button></footer>`
 document.body.append(desk)
 const main=desk.querySelector('main'),icons=desk.querySelector('section')
 const btn=(a,t)=>'<button data-a="'+a+'">'+t+'</button>'
 ;['Компьютер','Корзина','Skype','Steam','CS:GO','Dota 2','Fraps','µTorrent','Новая папка (2)'].forEach((s,i)=>icons.innerHTML+=btn(['files','bin','error','error','error','error','error','error','files'][i],'<div style="font-size:27px">'+['🖥','🗑','🔵','⚙','🎯','🔺','🎞','🟢','📁'][i]+'</div>'+s))
 icons.innerHTML+=btn('watch','<div style="font:30px monospace;color:#2c0909">◉</div>0x██_13.scr')
 let player,res=false
 function stop(){if(player){player.pause();pc.sounds.delete(player);player=null;if(res)pc.music.play().catch(()=>{});res=false}}
 midPC=()=>{if(midPC.camera)return;stop();desk.remove();midPC=null;c.requestPointerLock()?.catch(pause)}
 document.exitPointerLock()
 const feed=['Когда зашёл на пять минут и уже рассвет','Дратути','Нельзя просто так взять и найти зарядку','Когда батя зашёл в историю браузера','Ждём пацанов из магазина','Когда у всех лето, а ты пересдаёшь','Я один дома. Через пять минут','Где пруфы, Билли?','Когда мамка пришла с работы пораньше','Одна катка, Карл. ОДНА!','А ты точно выключил плиту?','Вжух! И каникулы закончились','Когда скинулся последним и первым пришёл','Я у подъезда. Выходи.','Когда просят поставить что-то весёлое','Шёл 40-й день июня','Когда забыл пароль от старого ВК','Утро после вписки']
 // Small illustrated reaction cards for the old feed.
 function cartoon(i){
 const colors=['#ddc092','#a2b3c2','#d7bbbd','#aabb9a','#baa9c2','#bdbdc6']
 const angry=i%3===0, ears=i%3===1
 return '<svg viewBox="0 0 420 184" width="100%"><rect width="420" height="184" fill="'+colors[i%6]+'"/><g transform="rotate('+(i%7-3)*4+' 210 95)" stroke="#211f22" stroke-width="4" fill="'+(ears?'#ce935c':i%4?'#eee8d8':'#a3b780')+'">'+
 (ears?'<path d="M142 78L133 9L197 43M265 74L287 13L222 43"/>':'')+
 '<ellipse cx="210" cy="104" rx="'+(75+i%5*5)+'" ry="73"/><g fill="white"><ellipse cx="184" cy="83" rx="24" ry="'+(12+i%4*4)+'"/><ellipse cx="236" cy="83" rx="24" ry="'+(12+i%4*4)+'"/></g><g fill="#19181a"><circle cx="'+(172+i%6*4)+'" cy="84" r="6"/><circle cx="'+(224+i%6*4)+'" cy="84" r="6"/></g><path fill="none" d="'+(angry?'M153 48L203 63M264 48L215 63':'M157 57Q180 34 202 49M220 44L261 59')+'"/><path fill="#713e3e" d="M174 127 Q210 '+(angry?94:153)+' 246 127 Q210 '+(angry?122:187)+' 174 127Z"/></g></svg>'
 }
 const close=btn('close','✕')
 function open(a){
 stop()
 let html='<nav>'+close+'　Проводник　›　Новая папка (2)</nav>'
 if(['vk','audio','chat'].includes(a)){
 html='<nav>'+close+btn('vk','Новости | ВКонтакте')+btn('audio','Аудиозаписи | ВКонтакте')+'<div style="background:#496c91;color:white;padding:2px 14px"><strong>ВКонтакте</strong>　'+btn('chat','Мои сообщения')+btn('audio','Мои аудиозаписи')+'</div></nav>'
 if(a==='vk')html+=feed.map((s,i)=>'<article><b>'+['Лепра','Палата №6','MDK','Подслушано'][i%4]+'</b> · '+(31-i)+' июля<br><div style="background:#202124;color:white;text-align:center;padding:18px;font:bold 20px Arial">'+cartoon(i)+s+'</div>♡ '+(1634+i*67)+'　↪ '+(366+i*3)+'<br>Комментарии　·　'+['Жиза','Ору','Димон, это ты','ахахахах'][i%4]+'</article>').join('')
 if(a==='chat')html+='<article><b>Дети инвалидов</b><img src="'+midyFiles.chat+'"><p>Мы в магаз, через 5 минут будем.</p></article>'
 if(a==='audio')html+='<article>'+btn('prev','◀')+btn('toggle','▶ / Ⅱ')+btn('next','▶|')+'　🔊 <input id="vol" type="range" min="0" max="1" step=".01" value="'+pc.volume+'"><p id="song"></p><input id="seek" style="width:100%" type="range" max="1" step=".001">'+pc.list.map((k,i)=>'<div>'+btn('song'+i,'▶　'+k.slice(7))+'</div>').join('')+'</article>'
 }else if(a==='files')html+=[1,2,3].map(i=>btn('vid'+i,'🎞　Вписка '+i+'.mp4')).join('')
 else if(a.startsWith('vid')){
 html='<nav>'+close+' Windows Media Player '+btn('files','← Файлы')+'</nav><video controls autoplay></video>'
 }else if(a==='bin')html='<nav>'+close+' Корзина</nav>'+btn('restore','📄 Домашнее задание.docx · Восстановить')
 else{html='<nav>'+close+' Microsoft Windows</nav><article>❌　Не удалось запустить приложение (0xc000007b).</article>';pc.sfx('ошибка windows 7');pc.sayLines([33])}
 main.innerHTML=html;main.scrollTop=0
 if(a.startsWith('vid')){
 player=main.querySelector('video');player.src=midyFiles['видео/вписка '+a.slice(-1)];pc.sounds.add(player);res=!pc.music.paused;pc.music.pause()
 player.onended=()=>{if(pc.viewed.size<3){pc.viewed.add(a);if(pc.viewed.size===3)pc.sayLines([36],null,true)}open('files')}}
 if(a==='audio'){
 $('vol').oninput=e=>pc.music.volume=pc.volume=+e.target.value
 $('seek').oninput=e=>{if(pc.music.duration)pc.music.currentTime=e.target.value*pc.music.duration}
 const update=()=>{if(!$('song'))return;$('song').textContent=pc.list.find(k=>pc.music.getAttribute('src')===midyFiles[k])?.slice(7)||'';$('seek').value=pc.music.currentTime/pc.music.duration||0}
 pc.music.ontimeupdate=update;update()}
 }
 desk.onclick=e=>{
 const a=e.target.closest('button')?.dataset.a;if(!a)return
 pc.sfx('мышка',.18)
 if(midPC.camera)return
 if(a==='watch'){
 stop();main.innerHTML=''
 const screen=document.createElement('div')
 screen.style='position:fixed;inset:0;z-index:101;color:#d1d9cc;font:16px monospace;letter-spacing:2px;box-shadow:inset 0 0 14vw black;background:repeating-linear-gradient(#0003 0 1px,transparent 1px 4px);background-color:rgba(4,8,14,.62);backdrop-filter:grayscale(.86) brightness(.46);padding:6vh 5vw'
 screen.innerHTML='<output></output><div style="position:absolute;bottom:6%;left:50%;transform:translateX(-50%)"><button>◀</button>　A / D　<button>▶</button></div>'
 desk.after(screen);desk.style.visibility='hidden'
 pc.watch(screen)
 screen.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>midPC.camera?.(i?'KeyD':'KeyA'))
 const render=midPC.render
 midPC.render=cam=>{render(cam);if(!screen.isConnected)desk.style.visibility=''}
 return}
 if(a==='exit')return midPC()
 if(a==='close'){stop();main.innerHTML='';return}
 if(a==='restore'){pc.sayLines([34]);pc.sfx('корзина windows');return}
 if(a==='toggle'){if(pc.music.paused)pc.music.play();else{pc.music.pause();pc.sayLines([35])}return}
 if(a==='prev'||a==='next'){pc.select(pc.list.length+pc.list.findIndex(k=>pc.music.getAttribute('src')===midyFiles[k])+(a==='prev'?-1:1));return}
 if(a.startsWith('song')){pc.select(+a.slice(4));return}
 open(a)}
}
