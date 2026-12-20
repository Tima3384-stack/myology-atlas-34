const $=s=>document.querySelector(s), main=$('#main'), modal=$('#modal')
const icons={
book:'M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1v14',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
mark:'M6 3h12v18l-6-4-6 4z',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5M12 7.5v.2',down:'M6 9l6 6 6-6',
camera:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
quiz:'M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5M22 9v7',
expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14M5 19L19 5',
eye:'M2 12Q12 -3 22 12 12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
target:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 2v5m0 10v5M2 12h5m10 0h5',
play:'M6 3l14 9-14 9z',pic:'M3 4h18v16H3zM3 17l5-5 4 4 3-3 6 6M15 9h.1',
hint:'M9 18h6m-5 3h4M9 15c0-2-4-3-4-7a7 7 0 1 1 14 0c0 4-4 5-4 7z'}
function icon(n,d=19){return '<svg width="'+d+'" height="'+d+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[n]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.i)))
let saved=new Set;try{saved=new Set(JSON.parse(localStorage.myologySaved||'[]').filter(k=>A[k]))}catch{}
const regions=['Голова','Шея','Туловище','Верхняя конечность','Нижняя конечность']
let mode='ticket',last=1,n=1,idx=0,key='pm',side=0,quiz=false,answer=true,marks=true,filter=-1,video=false
const dubious=['13.7','15.7','26.6','26.8','26.9','28.6']
const btn=(act,text,cls='btn',i='')=>'<button class="'+cls+'" data-act="'+act+'">'+(i?icon(i):'')+text+'</button>'
const ib=(act,lab,i,cls='square')=>'<button class="'+cls+'" data-act="'+act+'" aria-label="'+lab+'" title="'+lab+'">'+icon(i,21)+'</button>'
const media=a=>'media/'+a+'.webp'
const fav=k=>ib('fav',saved.has(k)?'Убрать из избранного':'В избранное','mark','square '+(saved.has(k)?'chosen':''))
const ref=k=>Object.keys(T).filter(i=>T[i].includes(k)).map(i=>'<a href="#'+i+'/'+(T[i].indexOf(k)+1)+'">'+i+'</a>').join('')
function title(s){return '<div class="between"><h2>'+s+'</h2>'+ib('close','Закрыть','close','plain')+'</div>'}
function show(html,full=false){modal.className=full?'full':'';modal.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function jump(to){if(modal.open)modal.close();if(location.hash==='#'+to)route();else location.hash=to}
function route(){
 if(modal.open)modal.close()
 const [m,v]=location.hash.slice(1).split('/')
 mode=['atlas','saved'].includes(m)?m:'ticket'
 if(mode==='ticket'){n=Object.hasOwn(T,m)?+m:1;last=n;idx=+v>=1&&+v<=10&&Number.isInteger(+v)?v-1:0;key=T[n][idx]}
 else key=Object.hasOwn(A,v)?v:null
 if(mode==='saved'&&!saved.has(key))key=null
 $('#home').href='#'+last
 document.querySelectorAll('nav a').forEach((a,i)=>a.classList.toggle('active',['ticket','atlas','saved'][i]===mode))
 side=0;video=false;answer=!quiz;marks=true;render();window.scrollTo(0,0)
}
const nameMode=()=>mode==='atlas'?'Атлас':'Избранное'
function render(){
 if(!key)return library()
 const list=mode==='ticket'?T[n]:keys()
 const pos=list.indexOf(key)
 document.title=(mode==='ticket'?'Билет № '+n:nameMode())+' · Миология'
 main.innerHTML='<div class="tools">'+(mode==='ticket'?btn('choose','Билет № '+n+icon('down',25),'ticket')+btn('original','<span>Фото билета</span>','btn camera','camera'):btn('back',nameMode(),'ticket','grid'))+btn('quiz',quiz?'Завершить':'Самопроверка','btn quiz push '+(quiz?'primary':''),'quiz')+'</div><div class="stage"><div><section class="panel study" id="study"></section><div class="step">'+btn('prev','Предыдущая')+btn('next','Следующая','btn primary')+'</div></div><aside><div class="panel"><div class="panehead"><h2>'+(mode==='ticket'?'Структуры билета':nameMode())+'</h2><span class="counter">'+(pos+1)+' из '+list.length+'</span></div><div class="list">'+list.map((k,i)=>'<button data-act="pick:'+k+'" class="item '+(k===key?'current':'')+'"><span class="badge">'+(i+1)+'</span><span>'+(quiz&&!(answer&&key===k)?'Структура '+(i+1):'<strong>'+A[k].l+'</strong><small>'+A[k].r+'</small>')+'</span>'+(saved.has(k)?icon('mark',16):'')+'</button>').join('')+'</div></div><div class="low">Бирюзовый круг — метка, пунктир — ориентир</div></aside></div>'
 $('.step button').disabled=pos===0;$('.step button:last-child').disabled=pos===list.length-1
 $('.camera')?.setAttribute('aria-label','Фото билета')
 if(mode!=='ticket')$('.list').scrollTop=Math.max(0,$('.current').offsetTop-$('.list').offsetTop-90)
 study()
}
function label(p,short=false){
 const [a,,,,mark]=p
 if(a[0]==='p')return 'Планшет'+(short?'':' · с. '+a.slice(1)+(mark==='~'?'':' · № '+mark.replaceAll(',',', ')))
 if(a[0]==='f'&&short&&A[key].pics.filter(q=>q[0][0]==='f').length>1)return 'Фото '+a.slice(1)
 if(a[0]==='f')return 'Препарат'+(short?'':' · фото '+a.slice(1))
 if(a[0]==='a')return 'Атлас Грея'+(short?'':' · рис. '+a.slice(1))
 const [i,t]=a.slice(1).split('_')
 return short?'Кадр':'IMG_320'+i+' · '+String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
}
function scene(full){
 const p=A[key].pics[side],a=p[0]
 return '<div class="scene">'+(video?'<video controls loop muted autoplay playsinline src="media/'+a+'.mp4"></video>':'<img draggable="false" alt="'+(answer?A[key].r:'Определи структуру')+'" src="'+media(a)+'"><div class="dots"></div><div class="tag">'+icon(a[0]==='v'?'play':'pic',16)+label(p)+'</div><div class="control">'+ib('minus','Уменьшить','minus','')+ib('reset','Исходный масштаб','target','')+ib('plus','Увеличить','plus','')+'</div>'+(!full?ib('expand','На весь экран','expand','float'):''))+'</div><div class="caption"><div class="tabs">'+A[key].pics.map((q,i)=>btn('source:'+i,label(q,true),'tab '+(i===side&&!video?'on':''))).join('')+(a[0]==='v'?btn('video','Видео','tab '+(video?'on':''),'play'):'')+'</div>'+(!video?btn('marks',marks?'Скрыть метки':'Показать метки','plain','eye'):'<span>Фрагмент без звука</span>')+'</div>'
}
function study(){
 const item=A[key],id=n+'.'+(idx+1)
 let note=mode==='ticket'&&dubious.includes(id)?'<p class="note">Чтение предположительное. Сверь с фото билета.</p>':''
 const tip=mode==='ticket'&&id==='29.8'?'В билете написано m. extensor digitorum без longus. Для сравнения посмотри длинный разгибатель пальцев стопы в билете № 26.':item.t
 $('#study').innerHTML=scene(false)+(answer?'<div class="name"><div><h2>'+item.l+'</h2><p class="ru">'+item.r+'</p></div>'+fav(key)+'</div>'+note+'<div class="hint">'+icon('hint',21)+'<div><b>'+(item.pics[side][4]==='~'?'По ориентирам':'Как найти')+'</b>'+tip+'</div></div><div class="refs">В билетах '+ref(key)+'</div>':'<div class="reveal"><p>Какая структура отмечена?</p>'+btn('reveal','Показать ответ','btn primary')+'</div>')
 setup($('#study'))
}
function setup(root){
 const el=root.querySelector('.scene'),im=el.querySelector('img');if(!im)return
 const [a,x,y,sw,tag]=A[key].pics[side]
 let z=1,u=0,v=0,drag=null
 const points=[[x,y]]
 if(a==='p3'&&tag==='3,2')points.push([198/480,156/676])
 if(a==='p5'&&tag==='12,11')points.push([313/496,322/666])
 if(a==='p18'&&tag==='6,5,7')points.push([100/391,135/676],[128/391,249/676])
 if(a==='p24'&&tag==='8,7,9')points.push([396/844,453/2048],[410/844,675/2048])
 function paint(){
  if(!im.naturalWidth||!el.isConnected)return
  const W=el.clientWidth,H=el.clientHeight,ratio=im.naturalHeight/im.naturalWidth
  let w=Math.max(W/(sw*1.35),H/ratio,W)*z,h=w*ratio
  function offset(len,size,p,t){return size<len?(len-size)/2:Math.min(0,Math.max(len-size,len/2-p*size+t))}
  let left=offset(W,w,x,u),top=offset(H,h,y,v)
  u=w<W?0:left-W/2+x*w;v=h<H?0:top-H/2+y*h
  im.style.width=w+'px';im.style.transform='translate('+left+'px,'+top+'px)'
  el.querySelector('.dots').innerHTML=marks?points.map(([dx,dy])=>'<i class="dot '+(tag==='~'?'approx':'')+'" style="left:'+(left+dx*w)+'px;top:'+(top+dy*h)+'px"></i>').join(''):''
 }
 el.adjust=act=>{if(act==='reset'){z=1;u=v=0}else if(act!=='marks'){z=Math.min(5,Math.max(.32,z*(act==='plus'?1.28:1/1.28)));u=v=0}paint()}
 el.onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX-u,e.clientY-v];el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(!drag)return;u=e.clientX-drag[0];v=e.clientY-drag[1];paint()}
 el.onpointerup=el.onpointercancel=()=>drag=null
 im.onload=paint;paint();el.repaint=paint
}
window.onresize=()=>document.querySelectorAll('.scene').forEach(e=>e.repaint?.())
function keys(){return Object.keys(A).filter(k=>mode==='saved'?saved.has(k):filter<0||A[k].g===filter||k===key)}
function library(){
 document.title=nameMode()+' · Миология'
 main.innerHTML='<div class="tools"><h1>'+nameMode()+'</h1><span class="muted">'+keys().length+'</span></div>'+(mode==='atlas'?'<div class="filters">'+['Все',...regions].map((r,i)=>btn('filter:'+(i-1),r,'tab '+(filter===i-1?'on':''))).join('')+'</div>':'')+(keys().length?'<div class="library">'+keys().map(k=>'<a class="panel" href="#'+mode+'/'+k+'"><img loading="lazy" alt="" class="thumb" src="'+media(A[k].pics[0][0])+'" style="object-position:'+A[k].pics[0][1]*100+'% '+A[k].pics[0][2]*100+'%"><span><b>'+A[k].l+'</b><small>'+A[k].r+'</small></span></a>').join('')+'</div>':'<div class="panel empty">Нажми на закладку рядом с названием, чтобы сохранить структуру.'+btn('backAtlas','Открыть атлас','btn primary')+'</div>')
}
function search(){
 show(title('Поиск по атласу')+'<input type="search" placeholder="Латынь, русский или номер билета" aria-label="Поиск по атласу"><div class="results"></div>')
 const input=modal.querySelector('input');input.focus()
 input.oninput=()=>{
 const norm=s=>s.toLowerCase().replaceAll('ё','е').trim()
 const q=norm(input.value)
 $('.results').innerHTML=(Object.hasOwn(T,q)?btn('ticket:'+q,'Билет № '+q,'btn primary'):'')+Object.keys(A).filter(k=>norm(A[k].l+' '+A[k].r).includes(q)).map(k=>'<button class="result" data-act="go:'+k+'"><img src="'+media(A[k].pics[0][0])+'" alt="" loading="lazy"><span><strong>'+A[k].l+'</strong><small>'+A[k].r+'</small></span></button>').join('')
 if(!$('.results').childElementCount)$('.results').innerHTML='<p>Совпадений нет</p>'
 };input.oninput();input.onkeydown=e=>{if(e.key==='Enter')$('.result, .results button')?.click()}
}
function enlarge(){show(title(answer?A[key].l:'Самопроверка')+scene(true),true);setup(modal)}
function goKey(k){jump(mode==='ticket'?n+'/'+(T[n].indexOf(k)+1):mode+'/'+k)}
function act(cmd){
 const [op,arg]=cmd.split(':'),list=mode==='ticket'?T[n]:keys()
 switch(op){
 case 'choose':show(title('Выбери билет')+'<div class="numbers">'+Array.from({length:35},(_,i)=>i===11?'<button class="num" disabled>12</button>':btn('ticket:'+(i+1),i+1,'num '+(i+1===n?'active':''))).join('')+'</div><p class="muted">Билет № 12 отсутствует в подборке.</p>');break
 case 'ticket':jump(arg);break
 case 'pick':goKey(arg);break
 case 'next':case 'prev':{const k=list[list.indexOf(key)+(op==='next'?1:-1)];if(k)goKey(k);break}
 case 'original':show(title('Билет № '+n)+'<img class="original" src="media/t'+n+'.webp" alt="Оригинал задания">',true);break
 case 'filter':filter=+arg;library();break
 case 'back':jump(mode);break
 case 'backAtlas':jump('atlas');break
 case 'go':filter=-1;quiz=false;jump('atlas/'+arg);break
 case 'fav':if(saved.has(key))saved.delete(key);else saved.add(key)
 try{localStorage.myologySaved=JSON.stringify([...saved])}catch{}
 if(mode==='saved'&&!saved.has(key))jump('saved');else render();break
 case 'quiz':quiz=!quiz;answer=!quiz;marks=true;video=false;render();break
 case 'reveal':answer=true;render();break
 case 'expand':enlarge();break
 case 'source':case 'video':if(op==='source')side=+arg;video=op==='video';if(modal.open)enlarge();else study();break
 case 'minus':case 'plus':case 'reset':case 'marks':
 if(op==='marks'){marks=!marks;document.querySelectorAll('[data-act="marks"]').forEach(b=>b.innerHTML=icon('eye')+(marks?'Скрыть метки':'Показать метки'))}
 ;(modal.open?modal:main).querySelector('.scene').adjust(op);break
 case 'close':modal.close();break
 case 'search':search();break
 case 'info':show(title('Об атласе')+'<p>34 билета, 340 заданий и 117 карточек. В атласе есть фотографии анатомических препаратов. Избранное хранится в этом браузере.</p><p>Бирюзовый круг отмечает структуру, номер на модели или место показа. Пунктиром обозначен ориентир. Изображение можно двигать и увеличивать.</p><p>Таймкод соответствует исходному видео. Фрагменты показаны без звука. Подписи участников требуют сверки с планшетами.</p><p>В билетах № 13, 15, 26 и 28 есть неясные строки. В № 26.8 приведены оба варианта. В № 27.8 сохранена нестандартная формулировка.</p><p>Основа — фотографии билетов, «планшеты.pdf», препараты и видео практических занятий.</p><p>Дополнительно использованы <a href="https://psmu.ru/upload/constructor/4c7/9j2f87tljl99o10drxvlo8mubkh2c6ot.pdf" target="_blank" rel="noopener">пособие ПГМУ</a>, <a href="https://www.ncbi.nlm.nih.gov/books/NBK556046/" target="_blank" rel="noopener">NCBI Bookshelf</a> и иллюстрации Грея '+[378,391,422].map(i=>'<a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Gray'+i+'.png">'+i+'</a>').join(', ')+'.</p>');break
 }}
modal.onclose=()=>{modal.innerHTML='';if(key)study()}

modal.addEventListener('click',e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()})
document.onclick=e=>{const b=e.target.closest('[data-act]');if(b)act(b.dataset.act)}
document.onkeydown=e=>{if(modal.open||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('video,input'))return
 if(e.key==='/'){e.preventDefault();search()}
 if(key&&e.key==='ArrowRight')act('next');if(key&&e.key==='ArrowLeft')act('prev')}
window.onhashchange=route;route()
