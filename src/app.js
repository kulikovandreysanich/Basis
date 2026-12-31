
(()=>{
'use strict'
const {lect:L,qs:Q,problems:P,figs:F}=JSON.parse(document.getElementById('data').textContent)
const diagram=k=>F[k].svg.replace(/<style>[\s\S]*?<\/style>/,'')
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const main=$('#content'),pop=$('#pop'),storeKey='basis.angem.sem1.v1'
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const norm=x=>String(x).toLowerCase().replaceAll('ё','е').replace(/[\\{}$]/g,'').trim()
const plural=(n,a,b,c)=>n%100>10&&n%100<20?c:n%10==1?a:n%10>1&&n%10<5?b:c
const svg=(v,w=22)=>`<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${v}</svg>`
const icons={
analysis:'<path d="M3 19C10 19 8 5 15 5S18 17 22 17M5 15l11-13"/><circle cx="10" cy="9" r="2" fill="currentColor"/>',
translate:'<path d="M2 5h12M8 2v3M5 8c1.5 3.5 4 6 7 7M12 5c-1 5-4 9-9 12M12 22l5-13 5 13m-8-4h6"/>',
talk:'<path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-6 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 5h10M7 12h6"/>',
logo:'<path d="M2 16 10 2l8 14zM6 22 14 8l8 14z" stroke-width="1.4"/><path d="m10 2 4 6m4 8 4 6M2 16l4 6m4-20v14l-4 6M18 16H2" stroke-width="1.1"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
down:'<path d="m6 9 6 6 6-6"/>',
home:'<path d="M3 10 12 3l9 7v10H3zM9 20v-7h6v7"/>',
book:'<path d="M12 5Q8 2 2 4v15q6-2 10 1 4-3 10-1V4q-6-2-10 1Zm0 0v15"/>',
ticket:'<path d="M4 5h16a1 1 0 0 1 1 1v4a2 2 0 0 0 0 4v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4a2 2 0 0 0 0-4V6a1 1 0 0 1 1-1ZM15 5v2m0 4v2m0 4v2"/>',
pen:'<path d="M14 6l4 4M4 16l-1 5 5-1L21 7a2.5 2.5 0 0 0-4-4z"/>',
ref:'<path d="M4 4v16m5-16v16m5-15 5 15M3 7h2m3 10h2m6-7 2-.5"/>',
search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
mark:'<path d="M7 3h10a2 2 0 0 1 2 2v16l-7-4-7 4V5a2 2 0 0 1 2-2Z"/>',
dice:'<g transform="rotate(14 12 12)"><rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M8 8h.1M16 16h.1M12 12h.1M8 16h.1M16 8h.1" stroke-width="2.55"/></g>',
check:'<path d="m4.5 12.3 5 5L20 6.7"/>',
circle:'<circle cx="12" cy="12" r="8.8"/>',
done:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
close:'<path d="m5 5 14 14M5 19 19 5"/>',
open:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V4q0-1 1-1h11q1 0 1 1v1"/>',
menu:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
hint:'<path d="M9 17c0-4-4-3-4-9a7 7 0 0 1 14 0c0 6-4 5-4 9ZM10 21h4"/>',
swapGeo:'<path d="M3 8h17l-4.5-4.5M21 16H4l4.5 4.5"/>',
pauseGeo:'<path stroke-width="2.6" d="M8 5v14M16 5v14"/>',
playGeo:'<path d="M7 4l12 8-12 8z" fill="currentColor"/>',
jumpGeo:'<path d="M5 19 18 6M6 6h12v12"/>',
orb:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="6" transform="rotate(-35 12 12)"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.1"/>',
reset:'<path d="M5 9a8 8 0 1 1-.5 5M4 3v6h6"/>',
eye:'<path d="M2 12q10-15 20 0-10 15-20 0Z"/><circle cx="12" cy="12" r="3"/>',
chart:'<path d="M4 20v-6m6 6V9m6 11V4m5 16H2"/>',
calc:'<path d="M3 6h8M7 2v8m8-4h7M4 15l6 6m0-6-6 6m11-5h7m-7 4h7"/>'
}
const I=(k,w=20)=>svg(icons[k]||'',w)
let S={pins:[],learn:[],done:[],know:[],repeat:[],seen:[],freq:1,pos:{},last:null,font:18,focus:false,drawn:[],exclude:[]},memoryOnly=false
try{Object.assign(S,JSON.parse(localStorage.getItem(storeKey)||'{}'))}catch{memoryOnly=true}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(S));window.SYNC?.changed()}catch{memoryOnly=true}}
function toggle(a,v){let i=a.indexOf(v);if(i===-1)a.push(v);else a.splice(i,1)}
function status(a,v,on){if(a.includes(v)!=on)toggle(a,v)}
const button=(act,label,ic='',cls='soft',extra='')=>`<button type="button" data-act="${act}" class="btn ${cls}" ${extra}>${ic?I(ic):''}${label}</button>`
const ico=(act,word,ic,more='',size=20)=>`<button type="button" data-act="${act}" class="ic ${more}" aria-label="${word}" title="${word}">${I(ic,size)}</button>`
const link=(href,label,ic='',cls='')=>`<a class="${cls}" href="#${href}">${ic?I(ic):''}${label}</a>`
const pin=key=>ico('pin:'+key,S.pins.includes(key)?'Убрать из закладок':'В закладки','mark',S.pins.includes(key)?'chosen':'',19)
let noteTimer
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(noteTimer);noteTimer=setTimeout(()=>el.classList.remove('show'),2400)}
const tabs=[['home','Обзор','home'],['lectures','Лекции','book'],['tickets','Билеты','ticket'],['tasks','Задачи','pen'],['ref','Справочник','ref']]
const short=L.map(s=>s.title)
const typeName={D:'Определение',T:'Теорема',L:'Лемма',U:'Утверждение'}
const dataRefs=L.flatMap(s=>[...s.items.filter(x=>typeName[x.k]).map(x=>({...x,group:x.k=='D'?'def':'th',n:s.n})),...s.refs.map(x=>({...x,group:'eq',n:s.n}))])
const goRef=x=>x.k=='+'?'lex/'+x.n+'/f'+x.id:'lex/'+x.n+'/'+x.id
let globSearch=[]
function initSearch(){
 const add=(u,l,d,more='')=>globSearch.push({u,l,d,index:norm(d+' '+l+' '+more),top:norm(d)})
 L.forEach(s=>add('lex/'+s.n,'§ '+s.n,s.title,s.original))
 // Current geometry questions are indexed once, under their canonical route, after catalogue registration.
 P.forEach(x=>add('task/'+x.n,'Задача '+x.n,x.title,x.prompt))
 for(let x of dataRefs)add(goRef(x),(typeName[x.k]||'Формула')+' '+(x.num||'')+' · § '+x.n,x.title,x.text||x.eq)
 for(let s of L)for(let x of s.items){
 if(x.k==':')add('lex/'+s.n+'/'+x.id,'Раздел · § '+s.n,x.title)
 if(x.text&&!x.title&&x.text.length>8)add('lex/'+s.n+'/'+x.id,'Текст · § '+s.n,x.text.replace(/\$.*?\$/g,'…').slice(0,112),x.text)
 }
}
initSearch()
let rt=[],page='home',arg=0
const brand=()=>I('logo',34)+'Basis <span class="version">@@version@@</span>'
function header(t){
 let current={lex:'lectures',q:'tickets',draw:'tickets',task:'tasks'}[page]||page
 $('#hdr').innerHTML=`<a href="#home" class="brand">${brand()}</a><div class="barsep"></div>${button("subjects","Предметы "+I('down',14),"grid","clear subjects")}<nav aria-label="Разделы курса">${tabs.map(([u,l,k])=>link(u,l,k,u===current?'active':'')).join('')}</nav><div class="actions"><button data-act="search" aria-label="Поиск по курсу" class="find">${I('search',18)}<span>Поиск</span><kbd>/</kbd></button>${ico('saved','Закладки','mark',page==='saved'?'chosen':'',21)}</div>`
 $('#footer').innerHTML=`<span>Аналитическая геометрия · 1 семестр</span><div>${button('sources','Источники','info','clear')}${button('progress','Мой прогресс','chart','clear')}</div>`
 document.title=t+' · Basis @@version@@'
}
const math=(e,d=false)=>katex.renderToString(e,{displayMode:d,throwOnError:true,trust:false,strict:'ignore',output:'htmlAndMathml'})
const rich=t=>String(t||'').split('$').map((x,i)=>i%2?`<span class="imath">${math(x)}</span>`:esc(x)).join('')
function eqn(eq,key=false){
 return `<div class="formula ${key?'key':''}"><div class="mathscroll">${math(eq,true)}</div>${ico('math','Развернуть формулу и скопировать LaTeX','open','fc',16)}</div>`
}
function block(x,s=-1){
 let k=x.k,id=x.id?`id="b${x.id}"`:'',text=rich(x.text).replace(/^(Упражнение [0-9]+\.)/,'<strong class="exercise">$1</strong>')
 if(k=='@')return `<figure ${id}><button data-act="fig:${x.key}" aria-label="Увеличить рисунок. ${x.title}">${diagram(x.key)}${I('open',17)}</button><figcaption>${x.title}</figcaption></figure>`
 if(k=='='||k=='!')return `<div ${id}>${x.caption?'<h4>'+rich(x.head)+'</h4>':''}${eqn(x.eq,k=='!')}</div>`
 if(k==':')return `<h2 ${id}>${rich(x.head)}</h2>`
 if(k=='h')return `<h3 ${id}>${text}</h3>`
 if(typeName[k])return `<section ${id} class="statement"><div class="flex"><div class="sm">${typeName[k]} ${x.num}</div>${pin('b'+x.id)}</div><h3>${rich(x.head)}</h3>${text?'<p>'+text+'</p>':''}</section>`
 if(k=='?')return `<details class="aside" ${id}><summary>Сверка с тетрадью${I('down',16)}</summary><p>${text}</p></details>`
 if(k=='tip')return `<blockquote>${text}</blockquote>`
 return `<div ${id}>${x.date?'<div class="day">Лекция '+x.date+'</div>':''}${text?'<p>'+(k=='P'?'<strong>Доказательство.</strong> ':'')+text+'</p>':''}</div>`
}
function modal(title,body='',cls=''){
 pop.className=cls;pop.innerHTML=`<div class="modalbar"><h2>${title}</h2>${ico("close","Закрыть","close")}</div><div class="dialogbody">${body}</div>`
 pop.setAttribute('aria-label',title.replace(/<[^>]*>/g,''));if(!pop.open)pop.showModal()
 pop.scrollTop=0
}
function crumbs(...parts){return '<div class="crumbs">'+link('geometry','Аналитическая геометрия')+parts.map(a=>'<span>/</span>'+a).join('')+'</div>'}
function pageTitle(title,count='',extra=''){return `<div class="pagetop"><h1>${title} ${count?'<small>'+count+'</small>':''}</h1>${extra}</div>`}
function blank(t,label='',href=''){return `<div class="empty">${t}${label?'<br>'+link(href,label,'','btn soft'):''}</div>`}
const pad=n=>('0'+n).slice(-2)
function goto(hash){if(location.hash.slice(1)==hash)route();else location.hash=hash}
function listhead(title,n,other=''){return `<div class="listhead"><h2>${title} <small>${n}</small></h2>${other}</div>`}
const meter=(href,icon,label,done,total)=>link(href,`<div class="flex"><span>${I(icon,19)}${label}</span><span class="amount"><b>${done}</b> / ${total}</span></div><div class="meter"><i style="width:${100*done/total}%"></i></div>`,'','stat')
function stats(){return meter('lectures','book','Лекции',S.learn.length,L.length)+meter('tickets','ticket','Билеты',S.know.length,Q.length)+meter('tasks','pen','Задачи',S.done.length,P.length)}
function focusButton(){return button('draw','Вытянуть билет','dice','solid')}
function loopLink(){return S.last!==null?link('lex/'+S.last+'/resume','Продолжить § '+S.last,'book','btn solid'):link('lex/0','Начать с § 0','book','btn solid')}
function thumbs(n){
 let pic=['<path d="M16 6H9v30h7M28 6h7v30h-7"/><g fill="currentColor" stroke="none">'+[0,1,2].map(i=>[0,1,2].map(j=>`<circle cx="${15+j*7}" cy="${14+i*7}" r="1.25" opacity="${i==j?1:.55}"/>`).join('')).join('')+'</g>',
 '<path d="M7 34 19 6m-6 3 6-3 1 7M7 34l30-9-4 5m4-5-6-2M7 34 34 8m-7 1 7-1-1 7"/><path d="m19 6 15 2 3 17" stroke-dasharray="2 3" opacity=".5"/>',
 '<path d="M5 32h34l-4-3m4 3-4 3M5 32 29 7l-6 1m6-1v6M16 32q0-5-3-8M23 32v-5h6"/><path d="M29 7v25" stroke-dasharray="2 3"/>',
 '<path d="m5 29 19 5 14-10-19-5zM5 29V15l19 5v14M24 20l14-10v14m0-14L19 5 5 15"/><path d="M19 5v14" stroke-dasharray="2 2"/>',
 '<path d="m3 29 15 7 23-10-16-7zM21 29V5l-3 4m3-4 3 4M21 29l15-6m-15 6-11-5M21 25l4-2v4"/>']
 return `<span class="thumb"><svg viewBox="0 0 44 42" width="40" height="40" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" aria-hidden="true">${pic[n]||pic[3]}</svg></span>`
}
function lrow(s,graphic=false){
 let n=s.n,ok=S.learn.includes(n),perc=S.pos[n]?.pct||0
 return `<div class="row">${link('lex/'+n+(perc>0?'/resume':''),`${graphic?thumbs(n):''}<div><div class="meta">§ ${n}${ok?' · Прочитано':perc>0?' · '+perc+'%':''}</div><h3>${graphic?short[n]:esc(s.title)}</h3></div>`,'','rowmain')}${ok?I('done',18):''}${pin('l'+n)}</div>`
}
function qrow(x){
 let v=S.know.includes(x.n)?'Знаю':S.repeat.includes(x.n)?'Повторить':''
 return `<div class="row">${link('q/'+x.n,`<span class="num">${pad(x.n)}</span><div><h3>${x.title}</h3><div class="meta">${x.links.map(n=>'§ '+n).join(' · ')}${v?'　'+v:''}</div></div>`,'','rowmain')}${pin('q'+x.n)}</div>`
}
function prow(p){
 return `<div class="row">${link('task/'+p.n,`<span class="num">${pad(p.n)}</span><div><h3>${p.title}</h3><div class="meta">Билет ${p.g} · ${Q[p.g-1].title}</div></div>`,'','rowmain')}${S.done.includes(p.n)?I('done'):''}${pin('p'+p.n)}</div>`
}
function home(){
 header('Аналитическая геометрия')
 main.innerHTML=`<section class="hero"><div class="intro"><div class="eyebrow">1 курс <i></i> 1 семестр</div><h1>Аналитическая<br>геометрия</h1><div class="metrics">17 лекций <span></span> 15 билетов <span></span> 30 задач</div><div class="heroactions">${loopLink()}${button('draw','Вытянуть билет','ticket','outline')}</div></div><div class="art"><canvas id="geo" role="img" aria-label="${shapes[shapeIndex].name}. Потяните по горизонтали, чтобы повернуть."></canvas><div class="artlabel"><span aria-live="polite" aria-atomic="true"><a id="shapeLink" href="#lex/12/${shapes[shapeIndex].id}">${shapes[shapeIndex].name}</a></span><div class="geotools">${button('nextShape','Сменить фигуру','swapGeo','switchgeo')}${ico('spin','Приостановить вращение','pauseGeo','',17)}</div></div></div></section>
 ${sessionStrip()}<div class="dashboard"><section>${listhead('Лекции',17,link('lectures','Все лекции','','quietlink'))}<div class="rows">${L.slice(0,5).map(s=>lrow(s,true)).join('')}</div></section>
 <aside class="homeaside"><a href="#analysis" class="maEntry">${I('analysis',30)}<strong>Математический анализ</strong><span>→</span></a><a href="#physics" class="maEntry">${I('orb',30)}<strong>Физика</strong><span>→</span></a><a href="#english" class="maEntry">${I('talk',30)}<strong>Английский язык</strong><span>→</span></a><section class="panel"><div class="flex"><h2>Мой прогресс</h2>${ico('progress','О прогрессе','info','',18)}</div>${stats()}</section>
 <section class="panel practice"><h2>Практика</h2><p>${S.done.length===30?'Все задачи решены. Можно выбрать любую для повторения.':'Попробуйте решить задачу по одной из тем программы.'}</p>${button('random','Решать задачи','pen','soft wide')}</section></aside></div>`
 drawGeo()
}

// Each anchor is the definition in §12. A shared set of parameters keeps the
// meridians, sections and highlighted curves continuous during a change.
const shapes=[
 {id:632,name:'Однополостный гиперболоид',yaw:0,lean:.39,elev:.37,zoom:1},
 {id:626,name:'Эллипсоид',yaw:-.18,lean:.27,elev:.39,zoom:1.11},
 {id:635,name:'Эллиптический параболоид',yaw:-.06,lean:.28,elev:.41,zoom:1},
 {id:636,name:'Гиперболический параболоид',yaw:.05,lean:.08,elev:.38,zoom:1.05},
 {id:630,name:'Конус второго порядка',yaw:-.27,lean:.30,elev:.36,zoom:1},
 {id:633,name:'Двуполостный гиперболоид',yaw:-.48,lean:.25,elev:.40,zoom:1.09}
]
let az=.72,shapeIndex=0,stopGeo=null
function drawGeo(){
 const cv=$('#geo'),btn=$('[data-act="nextShape"]'),label=$('#shapeLink')
 if(!cv||!btn||!label)return
 const c=cv.getContext('2d'),{sin,cos,PI,sqrt,hypot,abs}=Math
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)')
 let from=shapeIndex,to=from,amount=0,request=0,started=0,duration=820,pending=0,drag=null,disposed=false
 const mix=(a,b)=>amount===1?b:a+(b-a)*amount
 function identify(i){
  const curr=shapes[i],next=shapes[(i+1)%shapes.length]
  shapeIndex=i
  label.setAttribute('href','#lex/12/'+curr.id)
  label.innerHTML=esc(curr.name)+I('jumpGeo',14)
  label.title='§ 12. '+curr.name
  cv.setAttribute('aria-label',curr.name+'. Потяните по горизонтали, чтобы повернуть.')
  btn.setAttribute('aria-label','Сменить фигуру. Далее — '+next.name)
  btn.title='Показать следующую фигуру · '+next.name
 }
 // The two halves have separate vertices at their seam. On the two-sheet
 // surface the seam opens into two distinct tips, without a connecting line.
 function profile(k,s,side){
  let a=abs(s),u=(s+1)*.5
  switch(k){
   case 0:{let v=1.39*s,q=hypot(1,v);return [82*q,65*q,92*v,0,Math.atan(v)]}
   case 1:{let q=cos(s*PI/2);return [151*q,87*q,118*sin(s*PI/2),0,0]}
   case 2:return [148*u,115*u,213*u*u,0,0]
   case 3:return [159*u,137*u,0,125*u*u,0]
   case 4:return [124*a,101*a,132*s,0,0]
   case 5:return [105*a,98*a,side*hypot(72,144*a),0,0]
  }
 }
 const count=26,N=32
 const sectors=Array.from({length:count},(_,i)=>i*2*PI/count)
 const loops=Array.from({length:count*6+1},(_,i)=>i*2*PI/(count*6))
 const arrays=shapes.map((_,j)=>[-1,1].map(side=>Array.from({length:N+1},(_,n)=>profile(j,side*n/N,side))))
 function render(){
  if(disposed)return
  const W=cv.clientWidth,H=cv.clientHeight
  if(W<5||H<5)return
  const ratio=Math.max(2,Math.min(devicePixelRatio||1,3))
  const w=Math.round(W*ratio),h=Math.round(H*ratio)
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h)
  c.setTransform(w/W,0,0,h/H,0,0)
  c.lineJoin='round';c.lineCap='round'
  const frac=i=>mix(Number(from===i),Number(to===i))
  const val=key=>mix(shapes[from][key],shapes[to][key])
  const U=frac(0),B=frac(2),S=frac(3),D=frac(5)
  const a=az+val('yaw'),b=val('elev'),r=val('lean')
  const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cr=cos(r),sr=sin(r)
  const tip=PI*.5*D,ct=cos(tip),st=sin(tip)
  const size=Math.min(W/536,H/423)*val('zoom')
  const weight=Math.min(1.36,Math.max(1,.71/size))
  c.translate(W*.502,H*.49);c.scale(size,size)
  // Orthographic camera. The paraboloid is framed around its centre of view;
  // the vertex itself remains exactly at the coordinate origin.
  function project(x,y,z,depth){
   let u=x*ca-y*sa,v=x*sa+y*ca,t=v*sb-(z-B*112)*cb
   return [cr*u-sr*t,sr*u+cr*t,depth??v]
  }
  function stroke(points,color,thickness=1,dash=null){
   if(points.length<2)return
   c.beginPath();c.moveTo(points[0][0],points[0][1])
   for(let i=1;i<points.length;i++)c.lineTo(points[i][0],points[i][1])
   c.strokeStyle=color;c.lineWidth=thickness*weight
   if(dash)c.setLineDash(dash)
   c.stroke()
   if(dash)c.setLineDash([])
  }
  function dot(p,r,fill,stroke){
   c.beginPath();c.arc(p[0],p[1],r*weight,0,2*PI);c.fillStyle=fill;c.fill()
   if(stroke){c.strokeStyle=stroke;c.lineWidth=1.75*weight;c.stroke()}
  }
  const origin=project(0,0,0)
  for(let i=-8;i<=8;i++)for(let j=-9;j<=9;j++){
   const k=1-(i*i+j*j)/102
   if(k>0)dot(project(i*26,j*26,0),.93,'rgba(182,195,214,'+k*.42+')')
  }
  for(let i=-4;i<=4;i++)if(i){
   const col='rgba(196,204,220,'+(.105-.018*abs(i))+')'
   stroke([project(i*52,-182,0),project(i*52,182,0)],col,.7)
   stroke([project(-182,i*52,0),project(182,i*52,0)],col,.7)
  }
  const xlen=240/val('zoom'),ylen=237/val('zoom'),zlen=172/val('zoom')
  for(const [x,y,z,k] of [[xlen,0,0,'x'],[0,ylen,0,'y'],[0,0,zlen+96*B,'z']]){
   let v=project(x,y,z),back=project(-x,-y,-z*(1-.7*B))
   function limit(p,pad){
    const maxX=W*.492/size-pad,maxY=H*.48/size-pad
    let t=1
    for(let i=0;i<2;i++){
     const max=i===0?maxX:maxY
     if(abs(p[i])>max)t=Math.min(t,(Math.sign(p[i])*max-origin[i])/(p[i]-origin[i]))
    }
    return [origin[0]+t*(p[0]-origin[0]),origin[1]+t*(p[1]-origin[1])]
   }
   v=limit(v,26*weight);back=limit(back,3)
   stroke([back,origin],'#777d86',.75,[4,5]);stroke([origin,v],'#a2a7af',.85)
   const rot=Math.atan2(v[1]-origin[1],v[0]-origin[0])
   for(let off of [-.4,.4])stroke([v,[v[0]-7*cos(rot+off),v[1]-7*sin(rot+off)]],'#bfc5cf',1)
   c.font='italic '+(16*weight)+'px Georgia,"Times New Roman","DejaVu Serif",serif';c.fillStyle='#c8ccd1';c.textAlign='center'
   c.fillText(k,v[0]+13*cos(rot),v[1]+13*sin(rot)+4)
  }
  // q is a latitude, encoded as two radii, constant and varying height,
  // and a twist. Opposite twists yield the two straight rulings in §12.
  const strips=arrays[from].map((half,j)=>half.map((q,n)=>q.map((x,l)=>mix(x,arrays[to][j][n][l]))))
  function point(q,u,family=0){
   let theta=u+family*q[4],co=cos(theta),si=sin(theta)
   const x=q[0]*co,y=q[1]*si,z=q[2]+q[3]*(co*co-si*si)
   // The last quadric opens along x, as in its canonical equation.
   return project(x*ct+z*st,y,z*ct-x*st,x*(ct*sa*cb-st*sb)+y*ca*cb)
  }
  function atLatitude(s){
   const side=s<0?-1:1,start=profile(from,s,side),end=profile(to,s,side)
   return start.map((x,i)=>mix(x,end[i]))
  }
  const pale='#b5d5ff',ice='#d8e8ff'
  const back=[],front=[]
  function curve(pts,width,alpha=1){
   if(alpha<.008)return
   let last=pts[0][2]>=0,part=[pts[0]]
   function add(){(last?front:back).push([part,width,alpha])}
   for(let i=1;i<pts.length;i++){
    let p=pts[i],f=p[2]>=0
    if(f!==last){
     let prev=pts[i-1],a=prev[2]/(prev[2]-p[2])
     const cross=[prev[0]+a*(p[0]-prev[0]),prev[1]+a*(p[1]-prev[1])]
     part.push(cross);add();last=f;part=[cross]
    }
    part.push(p)
   }
   add()
  }
  for(let j=0;j<2;j++){
   const half=strips[j]
   for(const t of sectors){
    curve(half.map(q=>point(q,t,1)),.98,1-.84*S)
    if(U>.01)curve(half.map(q=>point(q,t,-1)),.86,U)
   }
   for(let n=j?4:0;n<=N;n+=4){
    const edge=n===N
    curve(loops.map(u=>point(half[n],u)),edge?1.38:.8,edge?1:1-.77*S)
   }
  }
  // Rectilinear generators on the saddle, clipped to an elliptical rim.
  if(S>.005){
   for(const sign of [-1,1])for(let k=-11;k<=11;k++){
    const t=k/12,l=sqrt(1-t*t)
    // Every sample follows the same evolving surface as the radial mesh.
    const steps=S===1?1:32
    const p=Array.from({length:steps+1},(_,i)=>{
     const v=l*(2*i/steps-1),x=(v+t)/Math.SQRT2,y=sign*(v-t)/Math.SQRT2
     return point(atLatitude(2*hypot(x,y)-1),Math.atan2(y,x))
    })
    curve(p,1,S*S)
   }
  }
  // A cooler, lighter foreground separates the two sides of the mesh.
  const silk=c.createLinearGradient(-106,-163,103,160)
  silk.addColorStop(0,'#bec9d8')
  silk.addColorStop(.43,'#eef4fc')
  silk.addColorStop(1,'#abbaca')
  for(const near of [false,true]){
   for(const [pts,width,alpha] of near?front:back){
    const rim=width>1.3
    c.globalAlpha=alpha*(near?(rim?.95:.76):(rim?.62:.36))
    stroke(pts,near?silk:'#91a0b4',width*(near?1.06:.92))
   }
  }
  c.globalAlpha=1
  // Selected section and two distinguished meridians, travelling with the mesh.
  let section=U+frac(1)+B
  let at=atLatitude(B*.5)
  if(section>.005){
   c.globalAlpha=section
   stroke(loops.map(t=>point(at,t)),pale,2.05)
  }
  c.globalAlpha=1
  for(let sign of [1,-1]){
   const offset=(1-U)*(sign===1?0:PI*.5)
   for(let j=0;j<2;j++){
    const u=U*1.03+offset+(j===0?PI*(frac(4)+D):0)
    const pts=strips[j].map(q=>point(q,u,sign))
    stroke(pts,sign===1?ice:pale,1.96)
    dot(pts[N],2.15,ice)
   }
  }
  if(B+S>.01){
   c.globalAlpha=B+S
   for(let i=0;i<2;i++){
    const u=PI*(1+i*.5)
    const meridian=[...strips[0]].reverse().concat(strips[1].slice(1)).map(q=>point(q,u))
    stroke(meridian,i?pale:ice,1.96)
    dot(meridian[0],2.15,ice)
    dot(meridian.at(-1),2.15,ice)
   }
  }
  if(U>.01){
   c.globalAlpha=U;dot(point(strips[0][0],1.03),4,'#121417',ice)
  }
  if(D>.01){
   c.globalAlpha=D
   for(const half of strips)dot(point(half[0],0),3.4,'#121417',ice)
  }
  c.globalAlpha=1
 }
 // Rotate on the existing azimuth axis. Keep morphing and rotation independent.
 const play=$('[data-act="spin"]')
 let auto=S.spin ?? !reduced?.matches,visible=true,last=0,idleFrame=0,hold=0
 function updatePlay(){
  play.title=auto?'Приостановить вращение':'Включить вращение'
  play.setAttribute('aria-label',play.title)
  play.innerHTML=I(auto?'pauseGeo':'playGeo',17)
 }
 function canSpin(){
  return auto&&visible&&!document.hidden&&!disposed&&drag===null&&!pop.open
 }
 function idle(now){
  idleFrame=0
  if(!canSpin())return
  if(now>=hold && (!last||now-last>=1000/32)){
   if(last){
    az=(az+Math.min(80,now-last)*2*PI/120000)%(2*PI)
    if(!request)render()
   }
   last=now
  }
  idleFrame=requestAnimationFrame(idle)
 }
 function sync(){
  cancelAnimationFrame(idleFrame);idleFrame=0;last=0
  if(canSpin())idleFrame=requestAnimationFrame(idle)
 }
 function motion(){
  auto=!reduced.matches;delete S.spin;save();updatePlay();sync()
 }
 play.onclick=()=>{
  auto=!auto;S.spin=auto;save();hold=0;updatePlay();sync()
 }
 const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 view.observe(cv)
 const modalObserver=new MutationObserver(sync)
 modalObserver.observe(pop,{attributes:true,attributeFilter:['open']})
 document.addEventListener('visibilitychange',sync)
 reduced?.addEventListener('change',motion)
 updatePlay();sync()
 // One click advances exactly once. Rapid clicks are coalesced modulo the
 // cycle, so a short burst never leaves a long queue of slow animations.
 function step(){
  from=shapeIndex;to=(from+1)%shapes.length;amount=0
  if(reduced?.matches){
   identify(to);from=to;render();return
  }
  started=performance.now();duration=pending?400:820
  request=requestAnimationFrame(tick)
 }
 function tick(time){
  if(disposed)return
  const t=reduced?.matches?1:Math.min(1,Math.max(0,(time-started)/duration))
  amount=t*t*t*(10+t*(-15+6*t))
  if(t>=.5&&shapeIndex!==to)identify(to)
  render()
  if(t<1){request=requestAnimationFrame(tick);return}
  request=0;from=to;amount=0
  if(pending){pending--;step()}
 }
 btn.onclick=()=>{
  if(request){pending=(pending+1)%shapes.length;return}
  step()
 }
 cv.onpointerdown=e=>{
  if(e.isPrimary===false||e.button>0)return
  drag=e.clientX;sync();cv.setPointerCapture(e.pointerId)
 }
 cv.onpointermove=e=>{
  if(drag===null||e.isPrimary===false)return
  az=(az+(e.clientX-drag)*.012)%(2*PI);drag=e.clientX;render()
 }
 cv.onlostpointercapture=cv.onpointercancel=cv.onpointerup=()=>{if(drag!==null){drag=null;hold=performance.now()+1500;sync()}}
 const observer=new ResizeObserver(render)
 observer.observe(cv)
 stopGeo=()=>{disposed=true;cancelAnimationFrame(request);observer.disconnect();view.disconnect();modalObserver.disconnect()
  document.removeEventListener('visibilitychange',sync)
  reduced?.removeEventListener('change',motion);sync();stopGeo=null}
 identify(shapeIndex);render()
}

function filterBar(placeholder,actions='',label='Поиск'){
 return `<div class="filter"><label class="field">${I('search',19)}<input id="filter" type="search" aria-label="${label}" placeholder="${placeholder}"></label>${actions}</div>`
}
function bindFilter(items,f,render){
 let input=$('#filter'),select=$('#group'),go=()=>{
 let q=norm(input?.value||''),g=select?.value||'all',show=items.filter(i=>f(i,g,q))
 $('#results').innerHTML=show.length?render(show):blank('По этим условиям ничего не найдено.')
 if($('#rCount'))$('#rCount').textContent=show.length
 fitMath()
 }
 if(input)input.oninput=go
 if(select)select.onchange=go;go()
}
function opts(all,options,chosen='all'){return `<div class="select"><select id="group" aria-label="Фильтр">${[[all,'all'],...options].map(([l,v])=>`<option value="${v}" ${String(v)==chosen?'selected':''}>${esc(l)}</option>`).join('')}</select>${I('down',16)}</div>`}
function courseList(){
 header('Лекции');main.innerHTML=crumbs('Лекции')+pageTitle('Лекции',L.length,S.last!==null?loopLink():'')+filterBar('Найти лекцию или понятие',opts('Все лекции',[['Не прочитаны','new'],['Прочитаны','ok'],['С закладкой','saved']]))+'<div class="rows catalog" id="results"></div>'
 bindFilter(L,(s,g,q)=>(g=='all'||g=='new'&&!S.learn.includes(s.n)||g=='ok'&&S.learn.includes(s.n)||g=='saved'&&S.pins.includes('l'+s.n))&&(!q||norm('§ '+s.n+' '+s.title+' '+s.original+' '+s.items.map(i=>(i.title||'')+' '+(i.text||'')).join(' ')).includes(q)),a=>a.map(x=>lrow(x)).join(''))
}
function ticketList(){
 header('Билеты')
 main.innerHTML=crumbs('Билеты')+pageTitle('Билеты',15,`<div class="tools">${button('options','Настроить','menu','outline')}${focusButton()}</div>`)+`<p class="muted desc">Каждый билет соответствует пункту программы. Откройте тему для разбора или вытяните случайный билет.</p>`+filterBar('Поиск по темам программы',opts('Все билеты',[['Без оценки','new'],['Повторить','repeat'],['Знаю','know'],['С закладкой','saved']],rt[1]))+'<div class="rows catalog" id="results"></div>'
 bindFilter(Q,(x,g,q)=>(g=='all'||g=='new'&&!S.know.includes(x.n)&&!S.repeat.includes(x.n)||['repeat','know'].includes(g)&&S[g].includes(x.n)||g=='saved'&&S.pins.includes('q'+x.n))&&norm(x.n+' '+x.title+' '+x.question).includes(q),a=>a.map(qrow).join(''))
}
function taskList(){
 header('Задачи')
 main.innerHTML=crumbs('Задачи')+pageTitle('Задачи',P.length,button('random','Случайная задача','dice','solid'))+`<p class="muted desc">По два авторских упражнения на каждую тему. Ответ можно ввести целым числом, десятичной или обыкновенной дробью.</p>`+filterBar('Поиск по задачам',opts('Все темы',[['Не решены','new'],['Решены','ok'],...Q.map(x=>[x.n+'. '+x.title,x.n])],rt[1]))+'<div class="rows catalog" id="results"></div>'
 bindFilter(P,(x,g,q)=>(g=='all'||g=='new'&&!S.done.includes(x.n)||g=='ok'&&S.done.includes(x.n)||x.g==+g)&&norm(x.title+' '+x.prompt+' '+Q[x.g-1].title).includes(q),a=>a.map(prow).join(''))
}
function refCard(x){
 return `<div class="refrow"><div class="flex">${link(goRef(x),`<span class="meta">§ ${x.n} · ${typeName[x.k]||'Формула'} ${x.num||''}</span><h3>${rich(x.head)}</h3>`)}${pin('b'+x.id)}</div>${x.eq?eqn(x.eq):''}</div>`
}
function reference(){
 let kind=['eq','def','th'].includes(rt[1])?rt[1]:'eq'
 header('Справочник')
 main.innerHTML=crumbs('Справочник')+pageTitle('Справочник')+`<div class="segments">${[['eq','Формулы'],['def','Определения'],['th','Теоремы']].map(([k,v])=>link('ref/'+k+(rt[2]?'/'+rt[2]:''),v+' <small>'+dataRefs.filter(x=>x.group==k).length+'</small>','',kind==k?'on':'')).join('')}</div>`+filterBar('Найти в справочнике',opts('Все параграфы',short.map((s,n)=>['§ '+n+' · '+s,n]),rt[2]))+`<div id="results" class="refgrid"></div>`
 let refs=dataRefs.filter(x=>x.group==kind)
 if(kind=='def')refs.sort((a,b)=>a.title.localeCompare(b.title,'ru'))
 bindFilter(refs,(x,g,q)=>(g=='all'||x.n==+g)&&norm(x.title+' '+(x.num||'')+' '+(x.eq||x.text)).includes(q),list=>list.map(refCard).join(''))
}
function savedTicket5(x){
 return '<div class="saved-ticket">'+link(x.url,esc(course5[x.c].short+' · '+x.label+' · '+x.title))+pin(x.uid)+'</div>'
}
function saved(){
 header('Закладки')
 main.innerHTML=link('home','Главная','prev','b-text')+pageTitle('Закладки',S.pins.length)+(S.pins.length?'<div class="catalog rows">'+S.pins.slice().reverse().map(key=>{
 if(byId5[key]?.current)return savedTicket5(byId5[key])
 if(key.startsWith('t'))return studyRow(B4.db.find(r=>r.id===key.slice(1)))
 if(/^[MP]l/.test(key))return bookRow(key[0],books[key[0]].find(s=>s.n===+key.slice(2)))
 const n=+key.slice(1)
 return key[0]=='l'?lrow(L[n]):key[0]=='q'?qrow(Q[n-1]):key[0]=='p'?prow(P[n-1]):refCard(dataRefs.find(x=>x.id===n))
 }).join('')+'</div>':blank('Сохраняйте лекции, формулы, билеты и задачи значком закладки.','К лекциям','lectures'))
}
function fontControls(){
 return `<div class="fontbar">${ico('smaller','Уменьшить текст','minus','',15)}<span aria-label="Размер текста">Аа</span>${ico('larger','Увеличить текст','plus','',15)}</div>`
}
function tocLinks(s){
 const hs=s.items.filter(i=>i.k==':')
 let arr=hs.length>=2?hs:s.items.filter(x=>x.k==':'||['D','T','L','U'].includes(x.k))
 return arr.map(x=>link('lex/'+s.n+'/'+x.id,esc(x.title),'','tocitem')).join('')+link('lex/'+s.n+'/form','Формулы параграфа','','tocitem')
}
function connected(group){
 return `<div class="connected"><h3>По этой теме</h3>${group.map(x=>link('q/'+x.n,'Билет '+x.n+'. '+x.title,'ticket','local')).join('')}${group.length?link('tasks/'+group[0].n,'Задачи к билету '+group[0].n,'pen','local'):''}</div>`
}
function learnBtn(n){
 const yes=S.learn.includes(n)
 return button('learn:'+n,yes?'Прочитано':'Отметить прочитанным',yes?'done':'circle',yes?'soft':'solid')
}
function lecture(s){
 let n=s.n
 header('§ '+n+'. '+s.title)
 let toc=tocLinks(s),qs=Q.filter(q=>q.links.includes(n)),idx=rt[2]
 S.last=n;save()
 let content=s.items.map(x=>block(x,n)).join('')
 if(!s.refs.length)throw Error('Missing reference set')
 content+=`<details class="refdetails" id="bform" ${idx?.startsWith('f')?'open':''}><summary>Формулы параграфа (${s.refs.length})${I('down')}</summary>${s.refs.map(x=>`<div id="b${x.k=='+'?'f':'r'}${x.id}" class="refsingle"><div class="flex"><h4>${rich(x.head)}</h4>${pin('b'+x.id)}</div>${eqn(x.eq)}</div>`).join('')}</details>`
 main.innerHTML=crumbs(link('lectures','Лекции'),'§ '+n)+`<div class="reading-layout"><article class="reader"><div class="flex readtools"><span>§ ${n} · Фото ${s.start}–${s.end}</span><div class="tools">${fontControls()}${ico('toc','Содержание лекции','menu','tocbtn')}${pin('l'+n)}</div></div><h1>${rich(s.head)}</h1><div class="prose">${content}</div><div class="endbuttons">${learnBtn(n)}${n<16?link('lex/'+(n+1),'Следующая лекция','','btn outline'):link('tickets','Перейти к билетам','','btn outline')}</div>${connected(qs)}<div class="source">Основа — конспект, § ${n}, фото ${s.start}–${s.end}. ${button('sources','Источники','','clear')}</div></article><aside class="toc"><p class="sm">В этой лекции</p>${toc}<hr>${link('ref/eq/'+n,'Справочник','ref','local')}${n?link('lex/'+(n-1),'Предыдущая лекция','book','local'):''}${n<16?link('lex/'+(n+1),'Следующая лекция','book','local'):''}</aside></div>`
}
function answers(q){
 if(currentTickets.G[q.n])return writtenTicket('G',q.n,currentTickets.G[q.n],true)+link(currentPath('G',q.n),'Открыть вопрос и отметить результат','','btn outline');
 return `<div class="prose">${q.body.map(x=>block(x)).join('')}<h2>Самопроверка</h2><p>${rich(q.test)}</p><details class="aside self"><summary>Проверить себя${I('down',16)}</summary><p>${rich(q.answer)}</p></details></div>${q.source?'<p class="source">'+q.source+'</p>':''}<section class="connected"><h3>К этому билету</h3>${q.links.map(n=>link('lex/'+n,'§ '+n+'. '+short[n],'book','local')).join('')}${P.filter(p=>p.g==q.n).map(p=>link('task/'+p.n,'Задача '+p.n+'. '+p.title,'pen','local')).join('')}</section><div id="rate${q.n}" class="rating">${rating(q.n)}</div>`
}
function rating(n){
 return `<strong>Как прошёл ответ?</strong><div class="tools">${button('know:'+n,'Знаю','check',S.know.includes(n)?'solid':'outline')}${button('repeat:'+n,'Повторить','reset',S.repeat.includes(n)?'solid':'outline')}</div>`
}
function ticketPage(id,draw=false){
 let selected=draw?rt.slice(1).map(Number):[id]
 if(!selected.length||selected.length>3||new Set(selected).size!==selected.length||selected.some(n=>!Q[n-1]))return ticketList()
 let many=selected.length>1,ttl=many?'Тренировочный билет':'Билет '+selected[0]
 header(ttl)
 main.innerHTML=crumbs(link('geometry','Билеты'),ttl)+`<div class="ticketpage"><div class="flex readtools"><span>${draw?(many?'Вопросов в билете · '+selected.length:'Случайный билет'):'Программа · 1 семестр'}</span><div class="tools">${fontControls()}${ico('options','Настроить билет','menu')}</div></div>${many?'<h1>'+ttl+'</h1>':''}${selected.map(n=>{
 let q=Q[n-1]
 return `<section class="question"><div class="flex"><div class="sm">Билет ${pad(n)}</div>${pin('q'+n)}</div><h1>${q.title}</h1><p class="syllabus">${q.question}</p><details class="reveal"><summary><span class="btn ${draw?'solid':'soft'}">${I('eye',18)}<span class="whenclosed">Показать ответ</span><span class="whenopen">Скрыть ответ</span></span></summary>${answers(q)}</details></section>`
 }).join('')}<div class="endbuttons">${button('draw','Вытянуть другой билет','dice','solid')}${!draw?link('q/'+(id%15+1),'Следующий билет','','btn outline'):link('tickets','Все билеты','','btn outline')}</div></div>`
}
function num(str){
 str=str.trim().replaceAll('−','-').replaceAll(',','.').replace(/\s*\/\s*/g,'/')
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:\/[+-]?(?:\d+\.?\d*|\.\d+))?$/.test(str))return NaN
 let [a,b='1']=str.split('/').map(Number);return Number(a)/Number(b)
}
const frac=s=>s.replace(/(\d+)\/(\d+)/,'\\frac{$1}{$2}')
function task(p){
 header('Задача '+p.n+'. '+p.title)
 let n=p.n,q=Q[p.g-1]
 main.innerHTML=crumbs(link('geometry/tasks','Задачи'),'Задача '+n)+`<div class="taskpage"><div class="flex readtools"><span>Задача ${n} из ${P.length} ${S.done.includes(n)?'· Решена':''}</span><div class="tools">${fontControls()}${pin('p'+n)}</div></div>
 <h1>${p.title}</h1><div class="prose"><p class="problem">${rich(p.prompt)}</p></div>
 <form id="answer" novalidate><label for="value">Ваш ответ</label><div class="answerbox"><input id="value" name="answer" type="text" inputmode="text" spellcheck="false" autocomplete="off" placeholder="Число или дробь" required><button type="submit" class="btn solid">Проверить</button></div><div id="feedback" aria-live="polite"></div></form><div class="tools help">${button('hint','Подсказка','hint','outline')}${button('solution','Показать решение','eye','outline')}</div>
 <div class="prose"><div hidden id="hint" class="answerpanel">${rich(p.hint)}</div><div hidden id="solution" class="answerpanel"><h3>Ответ　${math(frac(p.answer))}</h3><p>${rich(p.solution)}</p></div></div>
 <div class="endbuttons">${link('task/'+(n%P.length+1),'Следующая задача','','btn solid')}${button('random','Случайная','dice','outline')}</div>
 <div class="connected">${link('q/'+q.n,'Билет '+q.n+'. '+q.title,'ticket','local')}${q.links.map(j=>link('lex/'+j,'§ '+j+'. '+short[j],'book','local')).join('')}</div></div>`
 $('#answer').onsubmit=e=>{
  e.preventDefault()
  let v=num($('#value').value),resp=$('#feedback')
  if(!Number.isFinite(v)){resp.textContent='Введите число или дробь с ненулевым знаменателем, например −1/2.';return}
  if(Math.abs(v-num(p.answer))<=.0001){
   resp.innerHTML=I('done')+'Верно! '+math(frac(p.answer));status(S.done,n,true);save()
   $('.readtools>span').textContent='Задача '+n+' из 30 · Решена'
  }else resp.textContent='Ответ пока не совпал. Проверьте вычисления или откройте подсказку.'
 }
 $('#value').oninput=()=>$('#feedback').textContent=''
}

function options(){
 let selected=Q.filter(q=>!S.exclude.includes(q.n)&&(q.n!==10||S.allowExtraG10)),checks=Q.map(q=>`<label class="chk"><input type="checkbox" value="${q.n}" ${selected.includes(q)?'checked':''}><span>${q.n}. ${q.title}${q.n===10?" · доп. для потока Терёшина":""}</span></label>`).join('')
 modal('Настроить билет',`<div class="flex"><strong>Вопросов в билете</strong><div class="select"><select id="freq" aria-label="Вопросов в билете">${[1,2,3].map(n=>`<option ${n==S.freq?'selected':''}>${n}</option>`).join('')}</select>${I('down',15)}</div></div><p class="muted">Выберите темы своего потока. Вопросы идут без повторов до конца круга.</p>
 <div class="tools choice">${button('all','Все','','clear')}${button('none','Снять выбор','','clear')}${button('need','На повторение','','clear')}</div><div class="checklist">${checks}</div><div class="endbuttons options">${button('todraw','Вытянуть билет','dice','solid')}${button('optSave','Сохранить','','outline')}</div><div id="warning" role="alert"></div>`)
}
function configure(){
 let selected=$$('.chk input:checked').map(x=>+x.value),freq=+$('#freq').value
 if(selected.length<freq){$('#warning').textContent='Выберите как минимум '+freq+' '+plural(freq,'тему','темы','тем')+'.';return false}
 let ex=Q.map(x=>x.n).filter(n=>!selected.includes(n))
 if(String(ex)!=String(S.exclude))S.drawn=[]
 S.allowExtraG10=selected.includes(10);S.freq=freq;S.exclude=ex;save();pop.close();return true
}
function draw(){
 let bank=Q.map(q=>q.n).filter(n=>!S.exclude.includes(n)&&(n!==10||S.allowExtraG10)),out=[]
 if(bank.length<S.freq)return options()
 let prev=page=='draw'?rt.slice(1).map(Number):page=='q'?[arg]:[]
 for(let j=0;j<S.freq;j++){
  let left=bank.filter(n=>!out.includes(n)&&!S.drawn.includes(n))
  if(!left.length){S.drawn=[];left=bank.filter(n=>!out.includes(n))}
  let fresh=left.filter(n=>!prev.includes(n))
  if(fresh.length)left=fresh
  let a=left[Math.floor(Math.random()*left.length)]
  out.push(a);S.drawn.push(a)
 }
 save();goto('draw/'+out.join('/'))
}
function search(){
 modal('Поиск по всем предметам',`<label class="field">${I('search')}<input type="search" id="query" placeholder="Тема, формула или номер параграфа" aria-label="Поиск"></label><label class="chk"><input id="include-extra" type="checkbox">Включить дополнительные вопросы потока</label><div id="hits"></div>`,'searchpop')
 const input=$('#query')
 function update(){
  let q=norm(input.value),words=q.split(/\s+/)
  let entries=q?globSearch.filter(e=>($('#include-extra').checked||e.u!=='geometry/ticket/10')&&words.every(w=>e.index.includes(w))).sort((a,b)=>Number(b.top.includes(q))-Number(a.top.includes(q))):globSearch.filter(x=>['analysis','physics','geometry','english','session/calendar'].includes(x.u))
  $('#hits').innerHTML=(q?'':'<p class="sm">Быстрый доступ</p>')+entries.slice(0,60).map(x=>link(x.u,`<span class="meta">${esc(x.l)}</span><strong>${esc(x.d)}</strong>`,'','hit')).join('')+(entries.length?'':blank('Совпадений нет. Попробуйте часть слова.'))
 }
 $('#include-extra').onchange=update;input.oninput=update;input.onkeydown=e=>{if(e.key=='Enter')$('#hits a')?.click()}
 update();input.focus()
}
function sources(){modal('Материалы курса',`<div class="notes"><h3>Конспект</h3><p>Основа — «Аналитическая геометрия», §§ 0–16, и 76 фотографий тетради в порядке съёмки. В спорных местах раскрывайте пометки «Сверка с тетрадью». Теоремы, утверждения и упражнения пронумерованы отдельно в каждом параграфе.</p><h3>Билеты и задачи</h3><p>Пятнадцать пунктов программы первого семестра с трёх фотографий изложены по темам. В общий список включены и вопросы для отдельных потоков. В настройках билета можно выбрать свои темы. Вопросы для самопроверки и 30 задач составлены к курсу.</p><h3>Дополнения по учебнику</h3><p>Д. В. Беклемишев. <button type="button" data-ticket-book="G" data-pdf-page="1">Курс аналитической геометрии и линейной алгебры · PDF</button>. СПб.: Лань, 13-е изд., 2015. Кнопки «Беклемишев · с. …» в вопросах открывают конкретную страницу этого издания. Умнов оставлен в архиве отдельно.</p><h3>Обозначения</h3><p>ОДСК — общая декартова система координат, ПДСК — прямоугольная, ОНБ — ортонормированный базис. ЛЗ и ЛНЗ обозначают линейную зависимость и независимость, ЛК — линейную комбинацию.</p><p class="meta">Формулы набраны в LaTeX и отображаются с помощью KaTeX. Щелчок по значку разворота открывает исходную запись формулы.</p></div>`)}
function zoomFig(k,amount=1){
 let x=F[k];modal(x.title,`<div class="figureview">${diagram(k)}</div><div class="tools zoom">${ico('reduce','Уменьшить','minus')}${ico('increase','Увеличить','plus')}</div>`,'largepop');pop.dataset.factor=amount
}
function zoomMath(b){
 let tex=b.closest('.formula')?.querySelector('.mathscroll')?.dataset.tex||b.dataset.tex||b.closest('.formula')?.querySelector('annotation')?.textContent||b.querySelector('annotation')?.textContent;if(!tex)return
 modal('Формула',`<div class="mathscroll bigmath">${math(tex,true)}</div><textarea id="latex" readonly spellcheck="false" aria-label="Исходный код LaTeX">${esc(tex)}</textarea>${button('copy','Скопировать LaTeX','copy','solid')}`,'largepop');fitMath()
}
async function copy(){
 let ta=$('#latex')
 try{await navigator.clipboard.writeText(ta.value)}catch{ta.select();if(!document.execCommand('copy'))return toast('Текст выделен для копирования')}
 $('[data-act="copy"]').textContent='Скопировано'
}
function mark(k){
 toggle(S.pins,k);save()
 if(page=='saved')return saved()
 $$('[data-act="pin:'+k+'"]').forEach(b=>b.outerHTML=pin(k))
 toast(S.pins.includes(k)?'Добавлено в закладки':'Закладка удалена')
}
document.addEventListener('click',e=>{
 if(e.target===pop&&e.clientX!==0){
  let r=pop.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close()
 }
 if(e.target.closest('#session')){const b=e.target.closest('[data-act]');if(b){const [act,key]=b.dataset.act.split(':');action5(act,key,b)||extraAction(act,key,b)}return}
 if(trClick(e))return
 let a=e.target.closest('a[href^="#"]')
 if(a){
 if(a.classList.contains('skip')){e.preventDefault();main.focus();return}
 if(pop.open)pop.close()
 if(a.hash==location.hash){e.preventDefault();route()}
 return}
 let b=e.target.closest('[data-act]');if(!b)return
 let [act,key]=b.dataset.act.split(':'),n=+key
 if(action5(act,key,b)||extraAction(act,key,b))return
 if(english()){
  if(act==='translate'){trToggle();return}
  if(act==='trExit'){trSet('');return}
  if(act==='trMode'){trSet(trMode===key&&key==='page'?'':key);return}
  if(act==='trShow'){trShow(key);return}
  if(enAction(act,n,b))return
 }
 switch(act){
 case 'close':pop.close();break
 case 'pin':mark(key);break
 case 'subjects':subjectMenu();break
 case 'saved':goto('saved');break
 case 'search':search();break
 case 'sources':sources();break
 case 'progress':modal('Мой прогресс',stats()+`<p class="muted">Отметьте лекцию прочитанной в конце страницы. В билетах учитывается оценка «Знаю», в задачах — правильный ответ.</p><p class="muted">${memoryOnly?'Браузер не разрешил сохранять данные. Прогресс доступен до перезагрузки страницы.':'Прогресс и закладки хранятся в этом браузере на этом устройстве.'}</p>${S.repeat.length?link('tickets/repeat','Повторить билеты ('+S.repeat.length+')','reset','btn outline'):''}`);break
 case 'toc':modal('В этой лекции',tocLinks(L[arg]));break
 case 'smaller':case 'larger':S.font=Math.min(24,Math.max(16,S.font+(act=='smaller'?-1:1)));save();applyFont();fitMath();toast('Текст · '+S.font+' px');break
 case 'learn':toggle(S.learn,n);save();b.outerHTML=learnBtn(n);toast(S.learn.includes(n)?'Лекция отмечена прочитанной':'Отметка снята');break
 case 'options':options();break
 case 'draw':draw();break
 case 'todraw':if(configure())draw();break
 case 'optSave':if(configure())toast('Настройки сохранены');break
 case 'all':case 'need':case 'none':$$('.chk input').forEach(ch=>ch.checked=act=='all'||act=='need'&&S.repeat.includes(+ch.value));$('#warning').textContent=act=='need'&&!S.repeat.length?'Пока нет билетов с оценкой «Повторить».':'';break
 case 'know':case 'repeat':{const g=act==='know'?3:1;window.basisTicketProgress.set('G',n,window.basisTicketProgress.get('G',n)===g?0:g)}$('#rate'+n).innerHTML=rating(n);toast('Оценка сохранена');break
 case 'random':{
 let pool=P.filter(p=>p.n!==arg||page!='task')
 if(page=='tasks'&&$('#group')?.value!=='all'){
  let g=$('#group').value,temp=pool.filter(p=>g=='ok'?S.done.includes(p.n):g=='new'?!S.done.includes(p.n):+g==p.g)
  if(temp.length)pool=temp
 }
 let open=pool.filter(p=>!S.done.includes(p.n));if(open.length)pool=open
 goto('task/'+pool[Math.floor(Math.random()*pool.length)].n);break}
 case 'hint':case 'solution':{
 let panel=$('#'+act);panel.hidden=!panel.hidden;b.setAttribute('aria-expanded',!panel.hidden)
 b.innerHTML=act=='hint'?I('hint')+(panel.hidden?'Подсказка':'Скрыть подсказку'):I('eye')+(panel.hidden?'Показать решение':'Скрыть решение')
 fitMath();if(!panel.hidden)panel.scrollIntoView({block:'nearest'});break}
 case 'fig':zoomFig(key);break
 case 'increase':case 'reduce':pop.dataset.factor=Math.min(4,Math.max(1,+pop.dataset.factor+(act=='reduce'?-.5:.5)));$('.figureview svg').style.width=pop.dataset.factor*100+'%';break
 case 'math':zoomMath(b);break
 case 'copy':copy();break
 }
})
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return
 if(e.key==='Escape'&&trMode){trSet('');return}
 if(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();search()}
})
document.addEventListener('toggle',e=>{if(e.target.open&&e.target.tagName==='DETAILS')fitMath()},true)
function applyFont(){document.documentElement.style.setProperty('--reader',S.font+'px')}
// Restore native text and line breaks for the imported TeX where KaTeX supports it.
function sessionMath(){
 if(!window.MathJax?.startup?.document)return
 for(const item of MathJax.startup.document.math){
  const root=item.typesetRoot
  if(!root?.isConnected||!root.closest('#main,.b-work'))continue
  try{
    const span=document.createElement('span')
    span.className=item.display?'mathscroll mbox':'imath'
    const readable=item.math.replace('\\text{число касаний горизонтальной стороны прямоугольника }2A\\times2B','\\substack{\\text{число касаний горизонтальной}\\\\\\text{стороны прямоугольника }2A\\times2B}').replace('\\text{число касаний вертикальной стороны}','\\substack{\\text{число касаний}\\\\\\text{вертикальной стороны}}')
    span.innerHTML=math(readable,item.display)
    root.replaceWith(span)
  }catch{}
 }
}
window.sessionMath=sessionMath
// Long aligned equations can wrap independently at each row.
function reflowMath(){
 const items=$$('.mathscroll .katex-display>.katex').filter(m=>m.clientWidth&&m.scrollWidth>m.clientWidth*1.07&&!m.closest('.reflow4'))
 for(const m of items){
  const tex=m.querySelector('annotation')?.textContent
  if(!tex)continue
  let lines
  const group=tex.trim().match(/^\\begin\{aligned\}([\s\S]+?)\\end\{aligned\}([.,;]?)$/)
  if(group&&!group[1].includes('\\begin{')){
   lines=group[1].split(/\\\\(?:\[[^\]]*\])?/).map(s=>s.replaceAll('&','').trim()).filter(Boolean)
   if(lines.length)lines[lines.length-1]+=group[2]
  }else if(tex.includes('\\end{cases}')&&tex.includes('\\qquad'))lines=tex.split('\\qquad')
  if(!lines?.length)continue
  try{
   const html=lines.map(t=>'<span class="line4">'+math(t,true)+'</span>').join('')
   const box=m.closest('.mathscroll');box.classList.add('reflow4');box.dataset.tex=tex;box.innerHTML=html
  }catch{}
 }
}
function fitMath(){
 reflowMath()
 const nodes=$$('.mathscroll .katex-display>.katex,.imath>.katex')
 for(let m of nodes)m.style.removeProperty('font-size')
 const sizes=nodes.map(m=>{
  const h=m.closest('.mathscroll,.imath')
  if(!h.clientWidth)return 0
  let w=h.clientWidth-(h.classList.contains('imath')?2:8)
  let sw=m.scrollWidth
  return sw>Math.max(w+4,w*1.005)&&w>20?Math.floor(parseFloat(getComputedStyle(m).fontSize)*(w-1)/sw*10)/10:0
 })
 nodes.forEach((m,i)=>{if(sizes[i])m.style.fontSize=Math.max(13,sizes[i])+'px'})
 for(let el of $$('#session mjx-container:not([data-zoom])')){el.dataset.zoom='';el.title='Увеличить формулу'}
}
window.fitBasis=fitMath
document.addEventListener('click',e=>{
 if(pop.open)return
 const mj=e.target.closest('mjx-container')
 if(mj&&!mj.closest('summary,button,a')){
  const copy=mj.cloneNode(true)
  modal('Формула','<div class="mjBig"></div>','largepop');$('.mjBig').append(copy);return
 }
 const el=e.target.closest('.imath,.mathscroll')
 if(el&&!el.closest('summary,button,a')&&el.querySelector('annotation')){zoomMath(el);fitMath()}
})

let saving=null,memKey='',freeze=false,lastScroll=0
function track(){
 let max=Math.max(document.documentElement.scrollHeight-innerHeight,1),pct=Math.min(100,Math.round(scrollY*100/max))
 if(freeze||page!='lex')return
 $('#hdr').parentElement.style.setProperty('--read',pct/100)
 let active=null
 for(let a of $$('.toc .tocitem')){
  let el=document.getElementById('b'+a.hash.split('/').pop())
  if(el&&el.getBoundingClientRect().top<=145)active=a
 }
 let prev=$('.tocitem[aria-current]')
 if(prev!==active){prev?.removeAttribute('aria-current');active?.setAttribute('aria-current','location')}
 let t=$$('.prose>[id]').filter(el=>el.getBoundingClientRect().top<=136).pop()
 S.pos[arg]={pct,id:t?.id?.slice(1)||'',y:scrollY}
 lastScroll=scrollY;clearTimeout(saving);saving=setTimeout(save,350)
}
let resizeTimer,frame
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(fitMath,120)})
window.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(track)},{passive:true})
window.addEventListener('pagehide',save)
if(history.scrollRestoration)history.scrollRestoration='manual'
// English speaking cards use the original page shell, controls and storage.
// Each draw keeps all three exam questions together.
const {cards:EN,links:enLinks}=JSON.parse($('#speaking-data').textContent)
const enIds=EN.map(c=>c.n)
const E=S.english=Object.assign({pins:[],know:[],repeat:[],drawn:[],exclude:[],last:null},S.english)
for(const k of ['pins','know','repeat','drawn','exclude'])E[k]=[...new Set(Array.isArray(E[k])?E[k]:[])].filter(n=>enIds.includes(n))
if(!enIds.includes(E.last))E.last=null
const english=()=>page==='english'
const enTitle=c=>c.topics.map(t=>trMode==='page'?trData.entries[t][0][1]:t).join(' · ')
const enChoices=[['Без оценки','new'],['Повторить','repeat'],['Знаю','know'],['С закладкой','saved']]
const enKey=str=>norm(str).replace(/[‘’`]/g,"'").replace(/ё/g,'е')
const enQuestionText=q=>[q.title,q.prompt,...q.points,q.vocab,...q.answer].flatMap(t=>[t,...(trData.entries[t]||[]).map(pair=>pair[1])]).join(' ')
const trData=JSON.parse($('#ru-data').textContent)
const enIndex=EN.map(c=>enKey([c.n,...c.topics.map(t=>trData.entries[t][0][1]),'Билет '+c.n,'Card '+pad(c.n),c.topics.join(' · '),c.ru,...c.questions.map(enQuestionText)].join(' ')))
const enPin=n=>ico('enPin:'+n,E.pins.includes(n)?'Убрать из закладок':'В закладки','mark',E.pins.includes(n)?'chosen':'',19)
const enDraw=(label='Вытянуть билет',cls='solid')=>button('enDraw',label,'dice',cls)
const enSettings=()=>ico('enSetup','Настроить выбор билетов','menu')
function subjectMenu(){
 const course=(url,ic,title,info,active)=>`<a href="#${url}" class="subject" ${active?'aria-current="true"':''}><div>${I(ic,32)}<div><strong>${title}</strong><div class="meta">${info}</div></div></div>${active?I('check'):''}</a>`
 modal('Предметы',course('home','logo','Аналитическая геометрия','1 курс · 1 семестр',!english()&&!['analysis','physics','session'].includes(page))+
  course('analysis','analysis','Математический анализ','1 курс · 1 семестр',page==='analysis')+
  course('physics','orb','Физика','Механика · 22 лекции',page==='physics')+
  course('english','talk','Английский язык','Speaking B2 · 12 билетов',english())+
  course('session','clock','Сессия','Билеты, план, тренировки и Диск ФАКИ',page==='session')+sessionLinks()+button('prefs','Настройки и прогресс','settings','clear'))
}
const trOptions={word:'Слово',sentence:'Предложение',block:'Блок',page:'Вся страница'}
const trGuide={word:'Нажмите на английское слово.',sentence:'Нажмите на нужное предложение.',block:'Нажмите на заголовок, задание или ответ.',page:'Включён русский перевод.'}
const trTokens=/\/ˈeksədəs\/|B2|[a-zé]+(?:[’'][a-zé]+)*(?:\+\+)?/gi
const trKey=t=>t.toLowerCase().replaceAll('’',"'")
const trEntries=Object.values(trData.entries)
const trIndex=new Map(Object.keys(trData.entries).map((v,i)=>[v,i]))
const trPhrases=Object.entries(trData.phrases).sort((a,b)=>b[0].length-a[0].length)
let trMode='',trHit=null
function trWord(text,offset,en){
 const key=trKey(en),line=trKey(text)
 const phrase=trPhrases.find(([p])=>{
  let part=trKey(p),start=line.indexOf(part)
  while(start!==-1){
   const end=start+part.length
   if(start<=offset && end>=offset+en.length && !/[a-zé]/.test(line[start-1]||'') && !/[a-zé]/.test(line[end]||''))return true
   start=line.indexOf(part,start+1)
  }
  return false
 })
 const context={
  felt:/felt carpets/.test(line)?'войлочный':'чувствовал',
  close:/to close/.test(line)?'закрыться':'близкий, близко',
  leave:/leave my phone/.test(line)?'оставлять':'покидать, уезжать',
  record:'записать',
  like:/would like|'d like/.test(line)?'хотел бы':null,
  'i\'d':/(?:i'd stayed|i'd logged)/.test(line)?'я уже (I had)':'я бы (I would)',
  'he\'s':line.includes("he's already")?'он уже (he has)':'он (he is)',
  quench:'Quench — название галереи в Маргите',
  guardian:'Guardian — название британской газеты',
  cover:'оплатить, покрыть расходы'
 }
 return {en,meaning:context[key]||trData.words[key],phrase}
}
function trText(t,refs=false){
 const i=trIndex.get(t)
 if(i===undefined)return esc(t)
 const sentences=trEntries[i].map(([source],j)=>{
  function words(part,base=0){
   let out='',pos=0
   for(const m of part.matchAll(trTokens)){
    out+=esc(part.slice(pos,m.index))+'<span class="trW" data-offset="'+(base+m.index)+'">'+esc(m[0])+'</span>'
    pos=m.index+m[0].length
   }
   return out+esc(part.slice(pos))
  }
  let body='',last=0
  if(refs)for(const m of source.matchAll(/Channel 4|The Guardian|Quench/g)){
   body+=words(source.slice(last,m.index),last)+`<a class="enSource" href="${enLinks[m[0]]}" target="_blank" rel="noopener noreferrer">${words(m[0],m.index)}</a>`
   last=m.index+m[0].length
  }
  body+=words(source.slice(last),last)
  return `<span class="trS" data-part="${j}">${body}</span>`
 }).join(' ')
 let ru=esc(trEntries[i].map(p=>p[1]).join(' '))
 if(refs)ru=ru.replace(/Channel 4|The Guardian|Quench/g,k=>`<a class="enSource" href="${enLinks[k]}" target="_blank" rel="noopener noreferrer">${k}</a>`)
 return `<span class="trUnit" data-entry="${i}"><span class="trEn" lang="en">${sentences}</span><span class="trRu" lang="ru">${ru}</span></span>`
}
const trLabel=(name,n)=>trText(name)+' '+n
const trHead=()=>`<button class="btn soft trMain" id="trBtn" type="button" data-act="translate" aria-expanded="false" aria-controls="trShelf">${I('translate',18)}<span>Перевод</span></button>`
function trSet(mode){
 const btn=$('#trBtn'),panel=$('#trShelf')
 trMode=mode
 document.documentElement.dataset.tr=mode
 if(!panel||!btn||!mode){
  if(panel){panel.innerHTML='';panel.hidden=true}
  if(btn){btn.setAttribute('aria-expanded','false');btn.querySelector('span').textContent='Перевод'}
  return
 }
 btn.setAttribute('aria-expanded','true')
 btn.querySelector('span').textContent=mode==='page'?'Оригинал':'Перевод'
 panel.hidden=false
 panel.innerHTML=`<div class="trPanel wrap"><div class="trTabs" role="group" aria-label="Что перевести">${Object.entries(trOptions).map(([k,v])=>button('trMode:'+k,v,'',mode===k?'solid':'clear','aria-pressed="'+(mode===k)+'"')).join('')}</div><span class="trHint" role="status">${trGuide[mode]}</span>${ico('trExit','Закрыть перевод','close')}</div>`
}
function trBlock(el){return el.closest('.prose,.syllabus,.trTopics')||el.closest('.trUnit')}
function trShow(scope){
 const {unit,sentence,word}=trHit
 const part=trEntries[+unit.dataset.entry][+sentence.dataset.part]
 const row=(en,ru)=>`<div class="trPair"><p lang="en">${esc(en)}</p><p lang="ru">${esc(ru)}</p></div>`
 let out=''
 if(scope==='word'&&word){
  const item=trWord(part[0],+word.dataset.offset,word.textContent)
  if(item.meaning){
   out=`<div class="trTerm" lang="en">${esc(item.en)}</div><div class="trMeaning">${esc(item.meaning)}</div>`
   if(item.phrase)out+=`<div class="sm trPhrase">В выражении</div>`+row(...item.phrase)
  }else scope='sentence'
 }
 if(scope==='sentence'||(scope==='word'&&!word))out=row(...part)
 if(scope==='block'){
  const area=trBlock(unit)
  const units=area===unit?[unit]:Array.from(area.querySelectorAll('.trUnit'))
  out=units.map(el=>{
   const parts=trEntries[+el.dataset.entry]
   return row(...[0,1].map(k=>parts.map(pair=>pair[k]).join(' ')))
  }).join('')
 }
 const choices=Object.keys(trOptions).filter(k=>k!=='page'&&k!==scope&&(k!=='word'||word))
 modal('Перевод · '+trOptions[scope].toLowerCase(),out+'<div class="tools trMore">'+choices.map(k=>button('trShow:'+k,trOptions[k],'','outline')).join('')+'</div>','trDialog')
}
function trChoose(el,scope=trMode){
 const unit=el?.closest('.trUnit')
 if(!unit||!main.contains(unit))return false
 const sentence=el.closest('.trS')||unit.querySelector('.trS')
 const word=el.closest('.trW')
 if(scope==='word'&&!word)scope='sentence'
 trHit={word,sentence,unit}
 trShow(scope)
 return true
}
function trToggle(){
 if(trMode){trSet('');return}
 const selection=window.getSelection?.()
 if(selection&&!selection.isCollapsed&&selection.rangeCount){
  const r=selection.getRangeAt(0)
  const first=r.startContainer.parentElement,last=r.endContainer.parentElement
  if(first?.closest('.trUnit')&&last?.closest('.trUnit')&&trBlock(first)===trBlock(last)){
   const scope=first.closest('.trW')&&first.closest('.trW')===last.closest('.trW')?'word':first.closest('.trS')===last.closest('.trS')?'sentence':'block'
   if(trChoose(first,scope)){selection.removeAllRanges();return}
  }
 }
 trSet('word')
}
function trClick(e){
 if(!english()||!trMode||trMode==='page'||pop.open)return false
 let target=e.target
 if(!main.contains(target))return false
 if(trMode==='block'&&!target.closest('.trUnit'))target=target.closest('.prose,.syllabus,.trTopics')?.querySelector('.trUnit')
 if(!target||!trChoose(target))return false
 e.preventDefault();return true
}
document.addEventListener('mousedown',e=>{
 if(english()&&e.target.closest('#trBtn')&&!window.getSelection()?.isCollapsed)e.preventDefault()
})

function enHeader(title){
 $('#hdr').innerHTML=`<a href="#english" class="brand">${brand()}</a><div class="barsep"></div>${button('subjects','Предметы '+I('down',14),'grid','clear subjects')}<nav class="enNav" aria-label="Билеты по английскому">${link('english/list','Билеты','ticket',rt[1]!=='saved'?'active':'')}<button type="button" data-act="enDraw">${I('dice')}Вытянуть билет</button>${link('english/saved','Закладки','mark',rt[1]==='saved'?'active':'')}</nav><div class="actions">${trHead()}<button data-act="search" aria-label="Поиск по курсу" class="find">${I('search',18)}<span>Поиск</span><kbd>/</kbd></button>${ico('saved','Закладки','mark',rt[1]==='saved'?'chosen':'',21)}</div>`
 $('#footer').innerHTML=`<span>Английский язык · ${trText('Speaking B2')}</span><div>${button('sources','Источники','info','clear')}${button('progress','Мой прогресс','chart','clear')}</div>`
 document.title=title+' · Basis @@version@@'
}
function enStats(){
 return meter('english/know','check','Знаю',E.know.length,EN.length)+meter('english/repeat','reset','Повторить',E.repeat.length,EN.length)+meter('english/new','circle','Без оценки',EN.length-E.repeat.length-E.know.length,EN.length)
}
function enProgress(){
 modal('Мой прогресс',enStats()+`<p class="muted">Оценка относится ко всему билету. Чтобы снять её, нажмите на выбранную кнопку ещё раз.</p><p class="muted">${memoryOnly?'Сохранение в браузере недоступно. Прогресс сохранится до перезагрузки.':'Прогресс и закладки по английскому хранятся в этом браузере отдельно от геометрии.'}</p>`)
}
const enSymbols=[
 '<path d="M4 11V4h7m10 7V4h-7M4 14v7h7m10-7v7h-7"/><circle cx="12.5" cy="12.5" r="5"/><path d="M17 7v3M15.5 8.5h3"/>',
 '<path d="m2 11 10-8 10 8M5 9v12h14V9M12 12c-3-4-8 1 0 6 8-5 3-10 0-6Z"/>',
 '<path d="M12 22V8m0 6C4 15 3 8 3 3c6 0 9 2 9 9m0 6c1-8 5-10 10-10 0 6-2 10-10 10M5 22h14"/>',
 '<rect x="5.5" y="2" width="13" height="20" rx="2.5"/><path d="M10 5h4m-3 14h2m-5-9h8m-8 3h5"/>',
 '<path d="M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2c0 5 1 7 5 7m11-7h4c0 5-1 7-5 7m-5 3v5M7 21h10"/>',
 '<path d="M5 3h13a3 3 0 0 1 3 3v2h-6m0 0V6a3 3 0 0 1 3-3M15 8v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-2h9v2a3 3 0 0 0 2 3M5 16V6a3 3 0 0 1 3-3M8 8h4m-4 4h4"/>',
 '<circle cx="12" cy="5.5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m6.5 15.3 4-7m3 0 4 7M8 18h8"/>',
 '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6.5q7 4 14 0M5 17.5q7-4 14 0"/>',
 '<path d="M2 6a11 11 0 0 1 10 0 11 11 0 0 1 10 0v14a11 11 0 0 0-10 0 11 11 0 0 0-10 0ZM12 6v14M5 9h4m-4 4h4m6-4h4m-4 4h4"/>',
 '<path d="m2 9 10-5 10 5-10 5ZM6 11v6q6 5 12 0v-6m4-2v8"/>',
 '<circle cx="12" cy="7" r="3"/><path d="M6 21v-2a6 6 0 0 1 12 0v2M4 6a3 3 0 0 1 0 6m16-6a3 3 0 0 0 0 6M2 20v-2a4 4 0 0 1 3-4m17 6v-2a4 4 0 0 0-3-4"/>',
 '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/><path d="M9 9h6v6H9Z"/>'
]
const enThumb=n=>'<span class="thumb">'+svg(enSymbols[n-1],29)+'</span>'
function enRow(c){
 const state=E.know.includes(c.n)?'Знаю':E.repeat.includes(c.n)?'Повторить':''
 return `<div class="row">${link('english/'+c.n,`${enThumb(c.n)}<div><div class="meta">${trLabel('Card',pad(c.n))}${state?'　'+state:''}</div><h3 class="trTopics" lang="en">${c.topics.map(t=>trText(t)).join(' · ')}</h3></div>`,'','rowmain')}${enPin(c.n)}</div>`
}
function enList(){
 const active=enChoices.some(([,k])=>rt[1]===k)?rt[1]:'all'
 enHeader('Английский язык')
 const start=E.last||1
 main.innerHTML=`<section class="hero enHero"><div class="intro"><div class="eyebrow">${trText('General English')} <i></i> ${trText('Speaking B2')}</div><h1>Английский<br>язык</h1><div class="metrics">${EN.length} билетов <span></span> ${EN.length*3} вопросов <span></span> Декабрь 2026</div><div class="heroactions">${link('english/'+start,E.last?'Продолжить':'Открыть билет 1','ticket','btn solid')}${enDraw('Вытянуть билет','outline')}</div></div><div class="art englishBridge"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" width="560" height="340" fill="none" stroke="#d8e8ff" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.2" aria-label="Tower Bridge, London" role="img">
<defs>
<linearGradient id="enShine"><stop stop-color="#91a0b4"/><stop offset=".52" stop-color="#f3f7ff"/><stop offset="1" stop-color="#adbdd0"/></linearGradient>
<linearGradient id="enFade"><stop stop-color="white" stop-opacity="0"/><stop offset=".17" stop-color="white"/><stop offset=".83" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
<mask id="enEdge"><rect width="560" height="340" fill="url(#enFade)" stroke="none"/></mask>
<pattern id="enBeam" width="12" height="11" patternUnits="userSpaceOnUse" y="110"><path d="M0 0L12 11M0 11L12 0" stroke-width=".85" stroke="#a7bcd7"/></pattern>
<pattern id="enRail" width="4" height="6" patternUnits="userSpaceOnUse" y="205"><path d="M0 0V6" stroke-width="1.1"/></pattern>
<pattern id="enStone" width="13" height="6" patternUnits="userSpaceOnUse"><path d="M0 0H13M0 3H13M4 0V3M10 3V6" stroke="#808b9d" stroke-width=".5" opacity=".5"/></pattern>
<g id="enTurret">
<path fill="#171b20" d="M-5 183V89L-6 86V83L0 61L6 83V86L5 89V183Z"/>
<path d="M0 55V61M-6 84H6M-5 88H5M-4 92H4M-5 104H5M-5 122H5M-5 148H5M-5 173H5"/>
<path stroke="#91a0b4" stroke-width=".7" d="M0 62L-2 83M0 62L3 83M-2 96V101M2 96V101M-2 109V117M2 109V117M-2 127V143M2 127V143M-2 153V168M2 153V168M-3 89V182"/>
</g>
<g id="enTower">
<path fill="#121418" d="M-41 267L-39 247L-30 240V180H-28V90L0 42L28 90V180H30V240L39 247L41 267Z"/>
<path fill="url(#enStone)" stroke="none" d="M-29 93H29V247H-29Z"/>
<path d="M-27 85H27M-25 89H25M0 42V22M0 25Q7 21 14 25T28 25V35Q21 39 14 35T0 35Z"/>
<path stroke-width=".75" stroke="#8395ad" d="M0 42V84M0 42L15 84M0 42L-15 84M0 42L8 84M0 42L-8 84M-7 56H7M-12 65H12M-17 73H17M-20 80H20"/>
<path d="M-21 93H21M-23 107H23M-23 111H23M-23 121H23M-23 125H23M-23 150H23M-23 154H23M-22 178H22"/>
<g fill="#101113" stroke-width="1"><path d="M-16.6 104v-6l1.7-2  1.7 2v6Z" /><path d="M-10.7 104v-6l1.7-2  1.7 2v6Z" /><path d="M-4.7 104v-6l1.7-2  1.7 2v6Z" /><path d="M1.3 104v-6l1.7-2  1.7 2v6Z" /><path d="M7.3 104v-6l1.7-2  1.7 2v6Z" /><path d="M13.3 104v-6l1.7-2  1.7 2v6Z" /><path d="M-16.6 119v-4l1.7-2  1.7 2v4Z" /><path d="M-10.7 119v-4l1.7-2  1.7 2v4Z" /><path d="M-4.7 119v-4l1.7-2  1.7 2v4Z" /><path d="M1.3 119v-4l1.7-2  1.7 2v4Z" /><path d="M7.3 119v-4l1.7-2  1.7 2v4Z" /><path d="M13.3 119v-4l1.7-2  1.7 2v4Z" /><path d="M-16.0 146v-15l2.5-2  2.5 2v15Z" /><path d="M-7.0 146v-15l2.5-2  2.5 2v15Z" /><path d="M2.0 146v-15l2.5-2  2.5 2v15Z" /><path d="M11.0 146v-15l2.5-2  2.5 2v15Z" /><path d="M-16.0 173v-13l2.5-2  2.5 2v13Z" /><path d="M-7.0 173v-13l2.5-2  2.5 2v13Z" /><path d="M2.0 173v-13l2.5-2  2.5 2v13Z" /><path d="M11.0 173v-13l2.5-2  2.5 2v13Z" /></g>
<use href="#enTurret" x="-23"/><use href="#enTurret" x="23"/>
<path fill="#15181d" d="M-31 181H31V185H-31ZM-31 238H31V243H-31Z"/>
<path d="M-28 188V234H-22V191L-25 188ZM28 188V234H22V191L25 188Z" stroke-width=".9"/>
<path fill="#101113" d="M-18 238V206Q-18 196 0 189Q18 196 18 206V238Z"/>
<path d="M-15 235V206Q-15 198 0 192Q15 198 15 206V235M-39 247H39M-40 253H40M-41 264H41" stroke="#90acd1"/>
<path d="M-41 267H41M-45 268H45M-23 243V247M23 243V247" />
<path d="M-40 253H40V264H-40Z" fill="url(#enStone)" stroke="none"/>
</g>
<g id="enCable" stroke="#b5d5ff">
<path d="M-8 200Q82 196 153 114M-8 207Q83 203 153 121" stroke-width="2"/><path d="M5.7 204.9V209" stroke-width=".9"/><path d="M19.2 202.9V209" stroke-width=".9"/><path d="M32.5 200.0V209" stroke-width=".9"/><path d="M45.6 196.2V209" stroke-width=".9"/><path d="M58.4 191.4V209" stroke-width=".9"/><path d="M71.0 185.7V209" stroke-width=".9"/><path d="M83.4 179.1V209" stroke-width=".9"/><path d="M95.6 171.5V209" stroke-width=".9"/><path d="M107.5 163.1V209" stroke-width=".9"/><path d="M119.2 153.7V209" stroke-width=".9"/><path d="M130.7 143.4V209" stroke-width=".9"/><path d="M142.0 132.2V209" stroke-width=".9"/></g></defs><g mask="url(#enEdge)">
<g stroke="#879eb9" opacity=".44" stroke-width=".88">
<path d="M0 198H41V181H56V160H65L71 149L77 160H86V196H101V178H125V196H145V262H0M64 195V166H76V195M88 194H99M70 149V143M103 177L113 169L124 177M113 169V160"/>
<path d="M211 230V181H225V157L232 147H247V231M223 159H247M227 163H245M227 170H245M253 227L278 93L289 229M279 105L288 106L298 230M278 106L272 229M280 127H288M258 206L277 150L291 171M300 227V191H314V174H324V226M328 224V161H347V225M333 161V154H342V161M328 168H347M451 227V190L468 182L485 190V226M489 226V165L508 150L529 162V228M505 199V160M536 201V184H560"/>
<path d="M26 132h39m11 0h17m-50 5h39m232-64h29m-47 6h43m116 34h45m-21 6h54M89 95h38M96 90h15"/>
</g>
<path stroke="#91a0b4" stroke-width="1" d="M73 107q6-3 10 2q2-6 9-6M99 119q5-2 9 2q2-5 7-5M314 97q5-3 8 1q2-5 7-5M444 139q7-4 13 2q2-8 11-8"/>
<use href="#enCable"/><use href="#enCable" transform="translate(560 0) scale(-1 1)"/>
<g stroke="url(#enShine)">
<path d="M198 108H362V124H198Z" fill="#101113"/>
<path d="M198 110H362V121H198Z" fill="url(#enBeam)"/>
<path d="M198 124L246 124Q216 127 198 148M362 124H314Q344 127 362 148" stroke-width="1.5" />
<path d="M0 210H560V221H0Z" fill="#111419"/>
<path d="M0 205H560V210H0Z" fill="url(#enRail)" stroke-width=".8"/>
<path d="M0 214H560V219H0Z" fill="url(#enBeam)" stroke-width=".9"/>
<path fill="#111419" stroke="#b5d5ff" d="M0 221H560V226Q463 226 394 246H357Q280 204 203 246H166Q97 226 0 226Z"/>
<path d="M0 224Q92 224 154 239M406 239Q468 224 560 224M203 241L238 227L252 222M357 241L322 227L308 222" stroke-width="1"/>
</g>
<use href="#enTower" x="178"/><use href="#enTower" x="382"/>
<g stroke="#b5d5ff" stroke-width="1.4"><path d="M0 268H105M116 268H132M224 268H360M425 268H530"/>
<path d="M257 260h47l-5 5h-36ZM274 258v-6h13v6m-7-7v-12m0 0l7 3-7 2"/></g>
<g stroke="#a5b9d4"><path d="M152.0 271.0h54.9" stroke-width="1.7" opacity="0.63"/><path d="M346.6 271.0h58.2" stroke-width="1.3" opacity="0.63"/><path d="M1 272.9h14" opacity="0.40" stroke-width=".8"/><path d="M351 271.7h46" opacity="0.40" stroke-width=".8"/><path d="M446 271.4h18" opacity="0.40" stroke-width=".8"/><path d="M506 272.3h51" opacity="0.40" stroke-width=".8"/><path d="M155.9 275.4h47.9" stroke-width="1.7" opacity="0.59"/><path d="M354.9 275.4h49.6" stroke-width="0.75" opacity="0.59"/><path d="M169 276.9h27" opacity="0.38" stroke-width=".8"/><path d="M439 277.1h14" opacity="0.38" stroke-width=".8"/><path d="M161.1 279.8h57.1" stroke-width="1.3" opacity="0.54"/><path d="M348.1 279.8h46.8" stroke-width="0.75" opacity="0.54"/><path d="M120 281.1h37" opacity="0.35" stroke-width=".8"/><path d="M199 281.1h28" opacity="0.35" stroke-width=".8"/><path d="M160.2 284.2h49.5" stroke-width="1.7" opacity="0.50"/><path d="M347.6 284.2h55.4" stroke-width="0.75" opacity="0.50"/><path d="M26 286.0h16" opacity="0.33" stroke-width=".8"/><path d="M98 286.0h11" opacity="0.33" stroke-width=".8"/><path d="M320 286.1h41" opacity="0.33" stroke-width=".8"/><path d="M162.4 288.6h32.2" stroke-width="0.75" opacity="0.46"/><path d="M368.8 288.6h39.4" stroke-width="0.75" opacity="0.46"/><path d="M12 289.1h9" opacity="0.30" stroke-width=".8"/><path d="M87 290.1h10" opacity="0.30" stroke-width=".8"/><path d="M254 289.0h48" opacity="0.30" stroke-width=".8"/><path d="M421 289.1h8" opacity="0.30" stroke-width=".8"/><path d="M167.1 293.0h39.5" stroke-width="1.3" opacity="0.42"/><path d="M355.8 293.0h36.3" stroke-width="0.75" opacity="0.42"/><path d="M116 294.8h26" opacity="0.28" stroke-width=".8"/><path d="M167 293.9h32" opacity="0.28" stroke-width=".8"/><path d="M241 294.3h32" opacity="0.28" stroke-width=".8"/><path d="M330 293.7h38" opacity="0.28" stroke-width=".8"/><path d="M432 295.0h28" opacity="0.28" stroke-width=".8"/><path d="M510 294.8h36" opacity="0.28" stroke-width=".8"/><path d="M170.0 297.4h35.8" stroke-width="1.3" opacity="0.37"/><path d="M353.7 297.4h37.0" stroke-width="1.7" opacity="0.37"/><path d="M11 297.5h48" opacity="0.25" stroke-width=".8"/><path d="M120 298.5h37" opacity="0.25" stroke-width=".8"/><path d="M259 297.9h22" opacity="0.25" stroke-width=".8"/><path d="M364 299.1h18" opacity="0.25" stroke-width=".8"/><path d="M496 298.0h31" opacity="0.25" stroke-width=".8"/><path d="M149.6 301.8h27.4" stroke-width="0.75" opacity="0.33"/><path d="M360.6 301.8h38.7" stroke-width="1.3" opacity="0.33"/><path d="M21 302.4h37" opacity="0.23" stroke-width=".8"/><path d="M122 302.0h18" opacity="0.23" stroke-width=".8"/><path d="M336 301.9h14" opacity="0.23" stroke-width=".8"/><path d="M488 301.9h31" opacity="0.23" stroke-width=".8"/><path d="M174.8 306.2h22.4" stroke-width="0.75" opacity="0.29"/><path d="M366.5 306.2h18.1" stroke-width="1.7" opacity="0.29"/><path d="M47 307.7h31" opacity="0.20" stroke-width=".8"/><path d="M123 306.9h15" opacity="0.20" stroke-width=".8"/><path d="M248 308.0h19" opacity="0.20" stroke-width=".8"/><path d="M348 306.7h21" opacity="0.20" stroke-width=".8"/><path d="M161.2 310.6h16.2" stroke-width="1.3" opacity="0.24"/><path d="M367.2 310.6h22.3" stroke-width="0.75" opacity="0.24"/><path d="M15 311.5h30" opacity="0.18" stroke-width=".8"/><path d="M98 311.7h43" opacity="0.18" stroke-width=".8"/><path d="M192 312.1h22" opacity="0.18" stroke-width=".8"/><path d="M440 311.0h49" opacity="0.18" stroke-width=".8"/><path d="M482 311.9h35" opacity="0.18" stroke-width=".8"/><path d="M181.9 315.0h8.2" stroke-width="1.7" opacity="0.20"/><path d="M374.3 315.0h20.1" stroke-width="1.3" opacity="0.20"/><path d="M37 315.6h23" opacity="0.15" stroke-width=".8"/><path d="M82 315.2h47" opacity="0.15" stroke-width=".8"/><path d="M264 316.6h28" opacity="0.15" stroke-width=".8"/><path d="M410 315.2h17" opacity="0.15" stroke-width=".8"/><path d="M512 315.8h34" opacity="0.15" stroke-width=".8"/><path d="M151.1 319.4h23.9" stroke-width="1.7" opacity="0.16"/><path d="M372.7 319.4h12.5" stroke-width="0.75" opacity="0.16"/><path d="M246 321.3h24" opacity="0.12" stroke-width=".8"/></g></g></svg></div></section>
 <div class="dashboard enDash" id="enList"><section class="enCatalogue">${listhead('Билеты','<span id="rCount">'+EN.length+'</span>',link('english/saved','Закладки','','quietlink'))}
 ${filterBar('Номер, тема или слово',opts('Все билеты',enChoices,active),'Поиск по билетам')}<div class="rows" id="results"></div></section>
 <aside class="homeaside"><section class="panel"><div class="flex"><h2>Мой прогресс</h2>${ico('progress','О прогрессе','info','',18)}</div>${enStats()}</section>
 <section class="panel practice"><h2>Устный ответ</h2><p>Ответьте вслух на три вопроса, затем сравните свой ответ с примером. Для тренировки можно выбрать отдельные билеты.</p>${button('enSetup','Выбрать билеты','menu','soft wide')}</section></aside></div>`
 bindFilter(EN,(c,g,q)=>{
  const ok=g==='all'||(g==='new'&&!E.know.includes(c.n)&&!E.repeat.includes(c.n))||(g==='saved'&&E.pins.includes(c.n))||(['repeat','know'].includes(g)&&E[g].includes(c.n))
  if(!ok)return false
  const id=q.match(/^(?:(?:card|билет)\s*)?0*(\d+)$/)
  return id?Number(id[1])===c.n:enKey(q).split(/\s+/).every(w=>enIndex[c.n-1].includes(w))
 },a=>a.map(enRow).join(''))
 const filter=$('#group')
 const update=filter.onchange
 filter.onchange=()=>{
  update()
  try{history.replaceState(null,'','#english/'+(filter.value==='all'?'list':filter.value));rt=location.hash.slice(1).split('/')}catch{}
 }
}
function enSources(){
 const src=(k,txt)=>`<a href="${enLinks[k]}" target="_blank" rel="noopener noreferrer">${txt}</a>`
 modal('Материалы к билетам',`<div class="notes"><h3>Speaking B2 · Декабрь 2026</h3><p>В каждом билете три вопроса из экзаменационного листа. Краткие заголовки помогают ориентироваться. В разделе «Полное задание» есть формулировка и пункты для обсуждения. Личные примеры в ответах можно заменить своими.</p>
 <h3>Card 01 · Question 2</h3><p>${src('Channel 4','Channel 4 Homes')} рассказывает о переезде Шейна из Лондона в Маргит. Ролик подходит по описанию. Ссылки на видео в экзаменационном листе нет.</p>
 <p>В статье ${src('The Guardian','The Guardian')} о Маргите упоминается ${src('Quench','Quench')}, некоммерческая галерея, где выставляют работы начинающих художников.</p></div>`)
}
function enPrompt(q){
 return `<div class="syllabus" lang="en"><p>${trText(q.prompt)}</p>${q.points.length?'<ul>'+q.points.map(t=>'<li>'+trText(t)+'</li>').join('')+'</ul>':''}${q.vocab?'<p class="enKeys"><strong>'+trText('Key vocabulary')+'</strong> '+trText(q.vocab)+'</p>':''}</div>`
}
function enQuestion(q,i,n,draw){
 const body=q.answer.map(p=>'<p>'+trText(p,true)+'</p>').join('')
 const src=n===1&&i===1?button('sources','Об источниках','info','clear'):''
 return `<section class="question" id="speaking-${i+1}"><div class="sm" lang="en">${trLabel('Question',i+1)}</div><h2 lang="en">${trText(q.title)}</h2>
 <details class="enPrompt" open><summary>Полное задание ${I('down',16)}</summary>${enPrompt(q)}</details>
 <details class="reveal"><summary><span class="btn ${draw?'solid':'soft'}">${I('eye',18)}<span class="whenclosed">Показать ответ</span><span class="whenopen">Скрыть ответ</span></span></summary>
 <div class="prose" lang="en">${body}</div>${q.short?'<section class="en-exam-note"><strong>На экзамене · короткий ответ</strong><p lang="en">'+trText(q.short)+'</p></section>':''}${src}</details></section>`
}
function enRating(n){
 return `<strong>Как прошёл ответ?</strong><div class="tools">${button('enKnow:'+n,'Знаю','check',E.know.includes(n)?'solid':'outline')}${button('enRepeat:'+n,'Повторить','reset',E.repeat.includes(n)?'solid':'outline')}</div>`
}
function enCard(c,draw){
 const n=c.n,ttl='Card '+pad(n)
 E.last=n;save()
 enHeader(ttl+' · Английский язык')
 main.innerHTML=`<div class="crumbs">${link('english','Английский язык')}<span>/</span>${link('english/list','Билеты')}<span>/</span>${trLabel('Card',pad(n))}</div>
 <div class="ticketpage speaking"><div class="flex readtools"><span>${draw?'Случайный билет':trText('Speaking')+' · B2'}</span><div class="tools">${fontControls()}${enSettings()}</div></div>
 <div class="flex enCardTitle"><h1 lang="en">${trLabel('Card',pad(n))}</h1>${enPin(n)}</div>
 ${c.questions.map((q,i)=>enQuestion(q,i,n,draw)).join('')}
 <div class="rating" id="enRate">${enRating(n)}</div>
 <div class="endbuttons">${enDraw('Вытянуть другой билет')}${draw?link('english/list','Все билеты','','btn outline'):link('english/'+(n%EN.length+1),'Следующий билет','','btn outline')}</div></div>`
}
function enPage(){
 if(rt[1]==='draw'&&enIds.includes(+rt[2]))return enCard(EN[+rt[2]-1],true)
 if(enIds.includes(arg))return enCard(EN[arg-1],false)
 enList()
}
function enLocate(){
 if(!english())return
 const target=$('#enList')?(rt[1]&&$('#enList')):rt[1]!=='draw'&&[1,2,3].includes(+rt[2])&&$('#speaking-'+rt[2])
 if(target)target.scrollIntoView({block:'start'})
}
function enSearch(){
 modal('Поиск по английскому',`<label class="field">${I('search')}<input type="search" id="query" placeholder="Тема, фраза или номер билета" aria-label="Поиск"></label><div id="hits"></div>`,'searchpop')
 const input=$('#query')
 function update(){
  const q=enKey(input.value),words=q.split(/\s+/),m=q.match(/^(?:(?:card|билет)\s*)?0*(\d+)$/)
  const results=[]
  for(const c of EN){
   if(m&&Number(m[1])!==c.n)continue
   let direct=false
   if(!m&&q)c.questions.forEach((v,i)=>{
    const text=enKey(c.topics[i]+' '+enQuestionText(v))
    if(words.every(w=>text.includes(w))){
     results.push(link('english/'+c.n+'/'+(i+1),`<span class="meta">${trMode==='page'?'Билет':'Card'} ${pad(c.n)} · ${trMode==='page'?'Вопрос':'Question'} ${i+1}</span><strong lang="en">${esc(trMode==='page'?trData.entries[v.title][0][1]:v.title)}</strong>`,'','hit'))
     direct=true
    }
   })
   if(!direct&&(m||words.every(w=>enIndex[c.n-1].includes(w))))results.push(link('english/'+c.n,`<span class="meta">${trMode==='page'?'Билет':'Card'} ${pad(c.n)}</span><strong lang="en">${esc(enTitle(c))}</strong>`,'','hit'))
  }
  $('#hits').innerHTML=results.join('')||blank('Совпадений нет. Попробуйте часть слова.')
 }
 input.oninput=update;input.onkeydown=e=>{if(e.key==='Enter')$('#hits a')?.click()}
 update();input.focus()
}
function enSetup(){
 const items=EN.map(c=>`<label class="chk"><input type="checkbox" value="${c.n}" ${E.exclude.includes(c.n)?'':'checked'}><span lang="en">${trMode==='page'?'Билет':'Card'} ${pad(c.n)} · ${esc(enTitle(c))}</span></label>`).join('')
 modal('Выбор билетов',`<p class="muted">Билеты выпадают без повторов, пока не закончатся выбранные. В каждом остаются все три вопроса.</p>
 <div class="tools choice">${button('enAll','Все','','clear')}${button('enNone','Снять выбор','','clear')}${button('enNeed','На повторение','','clear')}</div>
 <div class="checklist">${items}</div><div class="endbuttons options">${button('enNow','Вытянуть билет','dice','solid')}${button('enSave','Сохранить','','outline')}</div><div id="warning" role="alert"></div>`)
}
function enConfigure(){
 const selected=$$('.chk input:checked').map(x=>+x.value)
 if(!selected.length){$('#warning').textContent='Выберите хотя бы один билет.';return false}
 const excluded=enIds.filter(n=>!selected.includes(n))
 if(String(excluded)!==String(E.exclude))E.drawn=[]
 E.exclude=excluded;save();pop.close();return true
}
function enPick(previous){
 const pool=enIds.filter(n=>!E.exclude.includes(n))
 if(!pool.length)return null
 let left=pool.filter(n=>!E.drawn.includes(n))
 if(!left.length){E.drawn=[];left=pool}
 const fresh=left.filter(n=>n!==previous)
 if(fresh.length)left=fresh
 const n=left[Math.floor(Math.random()*left.length)]
 E.drawn.push(n);return n
}
function enRandom(){
 const n=enPick(rt[1]==='draw'?+rt[2]:arg)
 if(!n)return enSetup()
 save();goto('english/draw/'+n)
}
function enAction(act,n,b){
 switch(act){
 case 'saved':goto('english/saved');break
 case 'search':enSearch();break
 case 'progress':enProgress();break
 case 'sources':enSources();break
 case 'enSetup':enSetup();break
 case 'enDraw':enRandom();break
 case 'enNow':if(enConfigure())enRandom();break
 case 'enSave':if(enConfigure())toast('Настройки сохранены');break
 case 'enAll':case 'enNone':case 'enNeed':
  $$('.chk input').forEach(el=>el.checked=act==='enAll'||act==='enNeed'&&E.repeat.includes(+el.value))
  $('#warning').textContent=act==='enNeed'&&!E.repeat.length?'Пока нет билетов с оценкой «Повторить».':'';break
 case 'enPin':
  toggle(E.pins,n);save()
  if($('#filter'))$('#filter').oninput()
  else b.outerHTML=enPin(n)
  toast(E.pins.includes(n)?'Добавлено в закладки':'Закладка удалена');break
 case 'enKnow':case 'enRepeat':{
  const known=act==='enKnow',a=known?E.know:E.repeat
  const g=known?3:1;window.basisTicketProgress.set('E',n,window.basisTicketProgress.get('E',n)===g?0:g)
  $('#enRate').innerHTML=enRating(n);toast(a.includes(n)?'Оценка сохранена':'Оценка снята');break}
 default:return false
 }
 return true
}

const B4=window.studyBridge
const books=JSON.parse($('#books').textContent)
const baseOf=c=>({M:'analysis',P:'physics',G:'geometry'})[c]
const labelOf=c=>({M:'Математический анализ',P:'Физика',G:'Аналитическая геометрия'})[c]
const mapLex={
 M:[1,3,2,3,4,5,5,6,8,9,10,13,14],
 P:[1,2,2,2,2,3,6,8,7,11,9,12,10,17,18,19,19,20,20,20,20,20,21,21,21,22,22,14,16,15,4],
 G:[1,1,2,3,10,7,5,10,11,10,12,13,13,0,14]
}
const pathLecture=(c,n)=>c==='G'?'lex/'+n:baseOf(c)+'/read/'+n
const relatedLex=r=>mapLex[r.subject][r.n-1]
window.basisRelated=r=>link(pathLecture(r.subject,relatedLex(r)),I('book',17)+' Лекция § '+relatedLex(r),'','relLink')+(r.subject==='G'?link('q/'+r.n,'Билет Basis','','relLink'):'')+link('session/cards/'+r.subject,'Карточки','','relLink')+link('session/exam/'+r.subject,'Устный экзамен','','relLink')+link('session/study/'+r.id+'/memory/edit','Моя заметка','','relLink')
function bookText(s,text){
 return String(text).replace(/EQBASIS(\d+)END/g,(_,i)=>s.eq[+i][0])
}
function bookHTML(s){
 return s.html.replace(/<p>(EQBASIS\d+END)<\/p>/g,(x,t)=>s.eq[+t.slice(7,-3)][1]?t:x).replace(/EQBASIS(\d+)END/g,(_,i)=>{
 let [tex,d]=s.eq[+i]
 try{return d?eqn(tex):'<span class="imath">'+math(tex)+'</span>'}
 catch{return '<span class="repair" data-tex="'+esc(tex)+'">'+esc(tex)+'</span>'}
 })
}
function bookRow(c,s){
 let ok=S.read4.includes(c+s.n)
 return '<div class="row">'+link(pathLecture(c,s.n),'<div><div class="meta">§ '+s.n+(c==='P'?' · Интерактивная модель':'')+(ok?' · Прочитано':'')+'</div><h3>'+esc(s.title)+'</h3></div>','','rowmain')+(ok?I('done',18):'')+pin(c+'l'+s.n)+'</div>'
}
function studyRow(r,m='notes'){
 const name=labelOf(r.subject),p=B4.progress(),code=r.id
 return '<div class="row">'+link('session/study/'+code+'/'+m,'<div><div class="meta">'+name+' · Тема '+r.n+' · '+(['Не начат','Переписан','Могу объяснить','Могу доказать'][p.progress[code]||0])+'</div><h3>'+esc(r.title)+'</h3></div>','','rowmain')+pin('t'+code)+'</div>'
}
function newCourse(){
 let c=page==='analysis'?'M':'P',name=labelOf(c),list=books[c],bank=B4.db.filter(r=>r.subject===c)
 const key=rt[1]||'home',active=key==='read'?'lectures':key
 const path=k=>page+(k==='home'?'':'/'+k)
 const title=[...tabs,['saved','Закладки'],['read','Лекция']].find(x=>x[0]===key)?.[1]||name
 header(key==='home'?name:title+' · '+name)
 $('#hdr .brand').href='#'+page
 $('#hdr nav').innerHTML=tabs.map(([u,l,i])=>link(path(u),l,i,u===active?'active':'')).join('')
 $('#hdr .actions .ic').onclick=e=>{e.stopPropagation();goto(path('saved'))}
 $('#footer').innerHTML='<span>'+name+' · 1 семестр</span><div>'+link('session/sources','Источники','info','btn clear')+'</div>'
 const top='<div class="crumbs">'+link(page,name)+'<span>/</span>'+title+'</div>'
 if(key==='read'){
  const ix=list.findIndex(s=>s.n===+rt[2]),s=list[ix]
  if(!s)return goto(path('lectures'))
  const id=c+s.n
  S.last4[c]=s.n;save()
  document.title='§ '+s.n+'. '+s.title+' · Basis @@version@@'
  let toc=s.toc.map((t,i)=>link(pathLecture(c,s.n)+'/sec'+i,esc(bookText(s,t)),'','tocitem')).join('')
  const siblings=bank.filter(r=>relatedLex(r)===s.n)
  const nearest=siblings.length?siblings:bank.slice().sort((a,b)=>Math.abs(relatedLex(a)-s.n)-Math.abs(relatedLex(b)-s.n)).slice(0,1)
  const linked=(c==='P'?Object.entries(tickets41).filter(([,d])=>d.refs.some(([n])=>n===s.n)).map(([n])=>link('work/P-current-'+n,'Билет '+n+' · '+esc(byId5['P-current-'+n].title),'','tocitem')).join(''):'')+nearest.map(r=>link('session/study/'+r.id+'/notes','Тема '+r.n+' · '+esc(r.title),'','tocitem')).join('')
  main.innerHTML='<div class="crumbs">'+link(page,name)+'<span>/</span>'+link(path('lectures'),'Лекции')+'<span>/</span>§ '+s.n+'</div>'+
  '<div class="reading-layout"><article class="reader"><div class="flex readtools"><span>§ '+s.n+'</span><div class="tools">'+fontControls()+(toc?ico('bookToc','Содержание','menu','tocbtn'):'')+pin(c+'l'+s.n)+'</div></div><h1>'+esc(s.title)+'</h1><div class="prose notebook">'+bookHTML(s)+'</div><div class="aside"><div class="sm">К экзамену</div>'+linked+'</div><div class="endbuttons">'+(list[ix-1]?link(pathLecture(c,list[ix-1].n),'← § '+list[ix-1].n,'','btn outline'):'')+readButton(id)+(list[ix+1]?link(pathLecture(c,list[ix+1].n),'§ '+list[ix+1].n+' →','','btn outline'):'')+'</div></article><aside class="toc">'+(toc?'<div class="sm">В этой лекции</div>'+toc+'<hr>':'')+'<div class="sm">К экзамену</div>'+linked+'</aside></div>'
  for(let img of $$('.notebook img')){
   img.tabIndex=0;img.setAttribute('role','button');img.title='Увеличить рисунок'
   img.onclick=()=>modal('Рисунок','<img class="diagramBig" src="'+img.src+'" alt="'+esc(img.alt)+'">','largepop')
   img.onkeydown=e=>{if(e.key==='Enter')img.click()}
  }
  for(let el of $$('.repair'))try{el.replaceChildren(MathJax.tex2svg(el.dataset.tex,{display:false}))}catch{}
  if(/^sec\d+$/.test(rt[3]))requestAnimationFrame(()=>document.getElementById(rt[3])?.scrollIntoView())
  return
 }
 if(key==='lectures'){
  main.innerHTML=top+pageTitle(title,list.length)+filterBar('Тема или фраза из лекции',opts('Все лекции',[['Не прочитаны','new'],['Прочитаны','ok'],['С закладкой','saved']]))+'<div class="rows catalog" id="results"></div>'
  bindFilter(list,(s,g,q)=>(g==='all'||g==='new'&&!S.read4.includes(c+s.n)||g==='ok'&&S.read4.includes(c+s.n)||g==='saved'&&S.pins.includes(c+'l'+s.n))&&norm(s.n+' '+s.title+' '+s.text).includes(q),a=>a.map(s=>bookRow(c,s)).join(''));return
 }
 if(key==='saved'){
  let content=bank5(c,major5(c)).filter(x=>S.pins.includes(x.uid)).map(savedTicket5).join('')+list.filter(s=>S.pins.includes(c+'l'+s.n)).map(s=>bookRow(c,s)).join('')+bank.filter(r=>S.pins.includes('t'+r.id)).map(r=>studyRow(r)).join('')
  main.innerHTML=top+pageTitle(title)+'<div class="rows catalog">'+(content||blank('В этом курсе пока нет закладок.','Открыть лекции',path('lectures')))+'</div>';return
 }
 if(['tickets','tasks','ref'].includes(key)){
  let tasks=key==='tasks',ref=key==='ref',len=tasks?bank.reduce((a,r)=>a+r.tasks.length,0):bank.length
  const extra=tasks&&c==='P'?link('session/phys/VAR','Варианты по механике','pen','btn outline'):''
  main.innerHTML=top+pageTitle(title,len)+
    '<div class="subtools">'+link('session/'+(key==='tickets'?'exam/':'cards/')+c+(tasks?'/tasks':ref?'/defs':''),key==='tickets'?'Вытянуть билет':tasks?'Случайная задача':'Карточки определений','dice','btn solid')+extra+(ref?link('session/sources','Учебники','book','btn outline'):'')+'</div>'+
    filterBar(tasks?'Поиск по условиям задач':'Тема или понятие',opts('Все темы',[['В закладках','pin'],['Не освоены','todo'],['Могу доказать','done']]))+'<div class="rows catalog" id="results"></div>'
  bindFilter(bank,(r,g,q)=>(g==='all'||g==='pin'&&S.pins.includes('t'+r.id)||g==='todo'&&B4.progress().progress[r.id]!==3||g==='done'&&B4.progress().progress[r.id]===3)&&norm(r.n+' '+r.title+' '+(tasks?r.tasks.flat().join(' '):r.theory+' '+r.memory)).includes(q),
    rows=>rows.map(r=>studyRow(r,tasks?'tasks':ref?'memory':'notes')+(ref?'<details class="aside"><summary>Кратко о теме '+I('down')+'</summary><p>'+esc(r.memory)+'</p>'+link('session/study/'+r.id+'/proof','Доказательства →','','quietlink')+'</details>':tasks?'<div class="taskPreview">'+r.tasks.map((t,i)=>link('session/study/'+r.id+'/tasks/'+i,(i+1)+'. '+esc(t[0]),'','tocitem')).join('')+'</div>':'')).join(''))
  return
 }
 const last=S.last4[c],has=list.some(s=>s.n===last)
 main.innerHTML=`<section class="hero maHero"><div class="intro"><div class="eyebrow">1 курс <i></i> 1 семестр</div><h1>${c==='M'?'Математический<br>анализ':'Физика<br>Механика'}</h1><div class="metrics">${list.length} лекций <span></span> ${bank.length} ${c==='M'?'билетов':'билет'} <span></span> ${bank.length*3} ${c==='M'?'задач':'задачи'}</div><div class="heroactions">${link(has?pathLecture(c,last):path('lectures'),has?'Продолжить § '+last:'Открыть лекции','book','btn solid')}${link('session/exam/'+c,'Вытянуть билет','ticket','btn outline')}</div></div><div class="art"><svg class="plot" viewBox="0 0 500 270" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-label="График" aria-valuenow="24"></svg><div class="artlabel"><span aria-live="polite" id="maCaption"></span><div class="geotools"><button class="btn" id="maNext">${I('swapGeo')}${c==='M'?'Сменить график':'Сменить моду'}</button><button class="ic" id="maPlay"></button></div></div></div></section>${sessionStrip()}${c==='P'?link('session/phys','Механика по темам · 14 разделов и 46 задач →','orb','maEntry physGo'):''}<h2 class="maTitle">Разделы курса</h2><div class="maTiles">${tabs.slice(1).map(([u,l,i])=>`<a class="maTile" href="#${path(u)}">${I(i,28)}<span aria-hidden="true">↗</span><strong>${l}</strong></a>`).join('')}</div>`
 if(c==='M')analysisArt();else waveArt()
}
function readButton(id){return button('read4:'+id,S.read4.includes(id)?'Прочитано':'Отметить прочитанной','done',S.read4.includes(id)?'soft':'solid')}
function waveArt(){
 const svg=$('.maHero .plot'),play=$('#maPlay')
 let n=2,phase=.8,run=!matchMedia('(prefers-reduced-motion: reduce)').matches,frame=0,last=0
 function paint(){
  const curve=a=>Array.from({length:201},(_,i)=>(20+2.3*i)+','+(135-95*a*Math.sin(n*i*Math.PI/200))).join(' ')
  svg.innerHTML='<path d="M20 135H480 M20 105v60 M480 105v60" stroke="#858993" stroke-width="2"/>'+[1,-1].map(a=>'<polyline fill="none" stroke="#848990" stroke-dasharray="4 6" points="'+curve(a)+'"/>').join('')+'<polyline fill="none" stroke="currentColor" stroke-width="2.8" points="'+curve(Math.cos(phase))+'"/>'+Array.from({length:n+1},(_,i)=>'<circle cx="'+(20+460*i/n)+'" cy="135" r="5" fill="#95bceb"/>').join('')
  svg.setAttribute('aria-valuenow',Math.round(50+50*Math.cos(phase)))
 }
 function tick(t){if(!run)return;if(!last||t-last>31){phase+=(last?Math.min(80,t-last):0)*.0014*n;last=t;paint()}frame=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(frame);last=0;play.innerHTML=I(run?'pauseGeo':'playGeo',17);play.title=run?'Пауза':'Запустить';play.setAttribute('aria-label',play.title);$('#maCaption').textContent='Стоячая волна · n = '+n;svg.setAttribute('aria-label','Амплитуда стоячей волны');paint();if(run)frame=requestAnimationFrame(tick)}
 play.onclick=()=>{run=!run;sync()};$('#maNext').onclick=()=>{n=n%5+1;sync()}
 svg.onpointerdown=e=>{run=false;svg.setPointerCapture(e.pointerId);sync()}
 svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId)){phase=Math.PI*2*(e.clientX-svg.getBoundingClientRect().left)/svg.clientWidth;paint()}}
 svg.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();run=false;phase+=e.key==='ArrowLeft'?-.15:.15;sync()}}
 sync();stopGeo=()=>{run=false;cancelAnimationFrame(frame);stopGeo=null}
}

function analysisArt(){
 const svg=$('.maHero .plot'),play=$('#maPlay'),next=$('#maNext')
 let area=false,run=!matchMedia('(prefers-reduced-motion: reduce)').matches,phase=-.55,frame,last=0
 const y=x=>142+79*Math.sin((x-250)/63)
 const path=Array.from({length:225},(_,i)=>[26+i*2,y(26+i*2)].join(',')).join(' ')
 svg.innerHTML=`<defs><pattern id="maGrid" width="40" height="40" x="10" y="15" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#393d44" fill="none"/></pattern><linearGradient id="maFill" x2="0" y2="1"><stop stop-color="#bdd6f6" stop-opacity=".25"/><stop offset="1" stop-color="#bdd6f6" stop-opacity=".03"/></linearGradient></defs><rect x="10" y="15" width="480" height="240" fill="url(#maGrid)"/><path d="M10 255H490m-7-4 7 4-7 4M250 262V9m-4 7 4-7 4 7" stroke="#7b7d83" fill="none"/><g id="maBars"></g><polyline points="${path}" stroke="#e8eaee" fill="none" stroke-width="2.7" stroke-linecap="round"/><clipPath id="maClip"><rect x="10" y="15" width="480" height="240"/></clipPath><g clip-path="url(#maClip)"><g id="maTangent" stroke="#bdd6f6"><path d="M-103 0H103" stroke-width="2"/><circle r="6" fill="#bdd6f6" stroke="var(--paper)" stroke-width="2"/></g></g>`
 let prev=0
 function paint(){
 let v=(1+Math.sin(phase))/2,x=66+368*v
 svg.setAttribute("aria-valuenow",Math.round(v*100))
 if(area){
 const n=5+Math.round(25*v)
 if(n!==prev){prev=n;let w=448/n;$('#maBars').innerHTML=Array.from({length:n},(_,i)=>{let a=26+i*w,b=y(a+w/2);return `<rect x="${a}" y="${b}" width="${w}" height="${255-b}" fill="url(#maFill)" stroke="#bdd6f6" stroke-opacity=".6"/>`}).join('')}
 }else $('#maTangent').setAttribute('transform',`translate(${x} ${y(x)}) rotate(${Math.atan(79/63*Math.cos((x-250)/63))*180/Math.PI})`)
 }
 function tick(t){if(!run)return;if(!last||t-last>=32){phase+=Math.min(70,t-(last||t))*.00047;last=t;paint()}frame=requestAnimationFrame(tick)}
 function sync(){
 cancelAnimationFrame(frame);last=0
 const name=area?'Сумма Римана':'Касательная к графику'
 $('#maCaption').textContent=name;svg.setAttribute('aria-label',name)
 $('#maTangent').style.display=area?'none':'';$('#maBars').style.display=area?'':'none'
 play.innerHTML=I(run?'pauseGeo':'playGeo',17);play.title=run?'Приостановить анимацию':'Запустить анимацию';play.setAttribute('aria-label',play.title)
 paint();if(run)frame=requestAnimationFrame(tick)
 }
 next.onclick=()=>{area=!area;sync()};play.onclick=()=>{run=!run;sync()}
 svg.onpointerdown=e=>{run=false;svg.setPointerCapture(e.pointerId);sync();move(e)}
 function move(e){if(svg.hasPointerCapture(e.pointerId)){const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()).x;phase=Math.asin(Math.max(-1,Math.min(1,(x-250)/184)));paint()}}
 svg.onkeydown=e=>{
 const step={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key]
 if(!step&&!['Home','End'].includes(e.key))return
 e.preventDefault();run=false
 phase=Math.asin(e.key==='Home'?-1:e.key==='End'?1:Math.max(-1,Math.min(1,Math.sin(phase)+step*.08)));sync()
 }
 svg.onpointermove=move;sync()
 stopGeo=()=>{run=false;cancelAnimationFrame(frame);stopGeo=null}
}
function route(){
 disposeModel5();stopClock5();if(page==='work')window.MathJax?.typesetClear?.([main]);
 trHit=null;trSet('')
 if(pop.open)pop.close()
 stopGeo?.();freeze=true
 $('#hdr').parentElement.style.removeProperty('--read')
 rt=location.hash.slice(1).split('/');page=rt[0]||'home';arg=Number(rt[1])
 if(!Number.isInteger(arg))arg=-1
 main.hidden=page==='session'
 $('#session').hidden=!main.hidden
 if(!main.hidden)window.studyBridge.leave()
 else main.replaceChildren()
 applyFont()
 const isCurrent=['analysis','geometry'].includes(page)&&rt[1]==='ticket'&&/^\d+$/.test(rt[2]||'')
 if(isCurrent)currentTicket(page==='geometry'?'G':'M',Number(rt[2]))
 else if(page==='q'&&currentTickets.G[arg])currentTicket('G',arg)
 else if(page==='work'&&/^(?:M-current|G-tickets)-\d+$/.test(rt[1]||''))currentTicket(rt[1][0],Number(rt[1].split('-')[2]))
 else switch(page){
 case 'analysis':case 'physics':case 'geometry':case 'english':mainCourse5();break
 case 'work':work5();break
 case 'review':review5();break
 case 'session':sessionPage();break
 
 case 'lectures':courseList();break
 case 'tickets':ticketList();break
 case 'tasks':taskList();break
 case 'ref':reference();break
 case 'saved':saved();break
 case 'lex':L[arg]?lecture(L[arg]):goto('lectures');break
 case 'draw':ticketPage(null,true);break
 case 'q':Q[arg-1]?ticketPage(arg):goto('tickets');break
 case 'task':P[arg-1]?task(P[arg-1]):goto('tasks');break
 default:page='home';home5()
 }
 finish5();currentBack()
 ;(main.hidden?$('#session'):main).focus({preventScroll:true});window.scrollTo(0,0)
 let hash=location.hash
 const finish=()=>{
  if(hash!==location.hash)return
  fitMath()
  enLocate()
  if(page=='lex'){
    let target=rt[2],pos=S.pos[arg]
    if(target=='resume')target=pos?.id
    let el=target&&document.getElementById('b'+target)
    if(el){
     if(el.tagName==='DETAILS')el.open=true
     el.scrollIntoView({block:'start'})
     if(rt[2]!='resume')el.classList.add('flash')
    }else if(rt[2]=='resume'&&pos?.y)window.scrollTo(0,pos.y)
  }
  freeze=false;track()
 }
 requestAnimationFrame(()=>document.fonts.ready.then(finish))
}
icons.settings='<circle cx="12" cy="12" r="3"/><path d="m9 4 1-2h4l1 2 2 1 2-.2 2 3.4-1.1 2v3.6l1.1 2-2 3.4-2-.2-2 1-1 2h-4l-1-2-2-1-2 .2-2-3.4 1.1-2v-3.6l-1.1-2 2-3.4 2 .2Z" transform="translate(1)"/>'
S.read4??=[];S.last4??={};S.dates4??=[]
B4.dates(S.dates4)
const quick=[['home','Сессия','clock'],['calendar','План','chart'],['exam','Экзамен','ticket'],['cards','Карточки','ref'],['archive','Диск ФАКИ','book']]
const sesTabs=[quick[0],['study','Темы','book'],...quick.slice(2)]
function sessionStrip(){return '<div class="quick4">'+quick.map(([u,t,i])=>link('session/'+u,t,i)).join('')+'</div>'}
function sessionLinks(){return (!english()&&page!=='session'?'<div class="links4">'+tabs.slice(1).map(([u,l,i])=>link((page==='analysis'||page==='physics'?page+'/':'')+u,l,i,'local')).join('')+'</div>':'')+'<div class="links4">'+[...quick.slice(1),['study','Все билеты','book'],['phys','Механика','orb']].map(([u,t,i])=>link('session/'+u,t,i,'local')).join('')+'</div>'}
window.sessionHead=(p,title)=>{
 document.title=title+' · Basis @@version@@'
 $('#hdr nav').innerHTML=sesTabs.map(([u,t,i])=>link('session/'+u,t,i,p===u?'active':'')).join('')
 $('#hdr .actions').innerHTML='<button data-act="search" aria-label="Поиск по всем предметам" class="find">'+I('search',18)+'<span>Поиск</span><kbd>/</kbd></button>'+ico('prefs','Настройки и прогресс','settings')
 $('#sessionTools').innerHTML=[['calendar','План и экзамены'],['guide','Как готовиться'],['phys','Физика по темам'],['sources','Литература'],['journal','Мои заметки']].map(([u,l])=>link('session/'+u,l,'',p===u?'here':'')).join('')+link('home','К курсам ↗','','backCourse')
}
function sessionPage(){
 header('Сессия')
 $('#footer').innerHTML='<span>Basis · Сессия</span><div>'+button('prefs','Настройки и прогресс','settings','clear')+'</div>'
 B4.enter(rt)
}
function enhanceShell(){
 if(page!=='session'){
  $('#footer>div')?.insertAdjacentHTML('beforeend',ico('prefs','Настройки и прогресс','settings'))
  if(['lectures','tasks','tickets','ref'].includes(page)){
   let u={lectures:'session/study/G1/notes',tickets:'session/exam/G',tasks:'session/study/G1/tasks',ref:'session/cards/G/defs'}[page]
   let l={lectures:'Экзаменационные темы',tickets:'Устный экзамен с таймером',tasks:'Архивные задачи и решения',ref:'Карточки определений'}[page]
   $('.pagetop')?.insertAdjacentHTML('afterend',link(u,l+' →','','courseExtra'))
  }
 }
 
 if(page==='q'&&Q[arg-1])$('.question h1')?.insertAdjacentHTML('afterend','<div class="subtools">'+link('session/study/G'+arg+'/proof','Доказательства','book','btn outline')+link('session/study/G'+arg+'/tasks','Архивные задачи','pen','btn outline')+'</div>')
 if(page==='task'&&P[arg-1])$('.connected')?.insertAdjacentHTML('afterbegin',link('session/study/G'+P[arg-1].g+'/tasks','Архивные задачи по теме','ref','local'))
 if(!english())$('#hdr .find')?.setAttribute('aria-label','Поиск по всем предметам')
}
function syncSummary(){const x=window.SYNC.status();return x.label+(x.last?' · Последняя успешная синхронизация: '+new Date(x.last).toLocaleString('ru-RU'):'')+(x.message?' · '+x.message:'')}
window.addEventListener('basis-sync-status',()=>{const target=$('#syncPrefsStatus');if(target)target.textContent=syncSummary()});
window.basisSyncRefresh=()=>{const y=scrollY,x=scrollX;if(document.querySelector('dialog[open]'))return;route();requestAnimationFrame(()=>scrollTo(x,y))};
function prefs(){
 modal('Настройки и прогресс','<div class="preferences">'+button('theme4',document.documentElement.dataset.theme==='dark'?'Светлая тема':'Тёмная тема','eye')+button('dates4','Даты экзаменов','clock')+'<h3>Резервная копия</h3><p>Отметки, заметки, закладки и настройки хранятся в этом браузере. Перед переносом на другое устройство или заменой HTML сохрани их в файл.</p>'+button('out4','Сохранить прогресс','done','solid')+button('in4','Загрузить прогресс','reset','outline')+'<h3>Синхронизация</h3><p>GitHub объединяет отметки по билетам и задачам, оценки за экзамены, даты, закладки и черновики в выбранном приватном репозитории.</p><p aria-live="polite" id="syncPrefsStatus">'+esc(syncSummary())+'</p>'+button('syncSettings','Настроить GitHub','settings','outline')+(window.SYNC.on()?button('syncRetry','Синхронизировать сейчас','reset','soft'):'')+'</div>')
}
function extraAction(act,key,b){
 switch(act){
 case 'prefs':prefs();break
 case 'theme4':$('#themeBtn').click();top5(rt[1]);prefs();break
 case 'syncSettings':pop.close();window.SYNC.open();break
 case 'syncRetry':window.SYNC.sync();break
 case 'out4':$('#backup').click();break
 case 'in4':pop.close();$('#import').click();break
 case 'dates4':window.basisDates();break
 case 'defaultDates':$$('#dates4 input').forEach((x,i)=>x.value=B4.exams[i].d);break
 case 'read4':toggle(S.read4,key);save();b.outerHTML=readButton(key);toast(S.read4.includes(key)?'Лекция прочитана':'Отметка снята');break
 case 'bookToc':modal('В этой лекции',$('.toc').innerHTML);break
 case 'pin':if(['physics','analysis'].includes(page)&&rt[1]==='saved'){toggle(S.pins,key);save();route();break}return false
 default:return false
 }
 return true
}
window.basisSnapshot=()=>{
 const data={};for(const k of ['pins','learn','done','know','repeat','seen','freq','pos','last','font','focus','spin','drawn','exclude','english','read4','last4','dates4','drafts5'])if(Object.hasOwn(S,k))data[k]=S[k];
 return {...data,theme4:document.documentElement.dataset.theme}
}
window.basisRestore=(x,opts={})=>{
 const ids=(a,min,max)=>[...new Set((Array.isArray(a)?a:[]).filter(v=>Number.isInteger(v)&&v>=min&&v<=max))]
 if(!Array.isArray(x.learn)||!Array.isArray(x.pins))throw Error('format')
 const allowed=new Set([...catalogue.filter(x=>x.current).map(x=>x.uid),...L.map(s=>'l'+s.n),...P.map(p=>'p'+p.n),...Q.map(q=>'q'+q.n),...dataRefs.map(d=>'b'+d.id),...B4.db.map(r=>'t'+r.id),...Object.entries(books).flatMap(([c,a])=>a.map(s=>c+'l'+s.n))])
 restore5(x);if(typeof x.spin==='boolean')S.spin=x.spin;else delete S.spin;S.pins=x.pins.filter(v=>allowed.has(v))
 S.learn=ids(x.learn,0,16);S.done=ids(x.done,1,30)
 for(let k of ['know','repeat','seen','exclude','drawn'])S[k]=ids(x[k],1,15)
 S.freq=[1,2,3].includes(x.freq)?x.freq:1
 S.last=S.learn.includes(x.last)||L.some(s=>s.n===x.last)?x.last:null
 S.font=Number.isInteger(x.font)?Math.min(24,Math.max(16,x.font)):18;S.focus=!!x.focus
 S.pos={}
 for(let s of L){let p=x.pos?.[s.n];if(p)S.pos[s.n]={id:/^[\w-]+$/.test(p.id)?p.id:'',pct:Math.max(0,Math.min(100,+p.pct||0)),y:Number(p.y)||0}}
 for(let k of ['pins','know','repeat','exclude','drawn'])E[k]=ids(x.english?.[k],1,12)
 E.last=enIds.includes(x.english?.last)?x.english.last:null
 S.read4=Array.isArray(x.read4)?x.read4.filter(s=>typeof s==='string'&&/^[MP]\d{1,2}$/.test(s)):[]
 S.last4={};for(let c of ['M','P'])if(books[c].some(s=>s.n===x.last4?.[c]))S.last4[c]=x.last4[c]
 S.dates4=(Array.isArray(x.dates4)?x.dates4:[]).slice(0,B4.exams.length).map(d=>/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(+asDate5(d))?d:'');B4.dates(S.dates4)
 const theme=x.theme4||(opts.merge?'light':'');if(['light','dark'].includes(theme)&&theme!==document.documentElement.dataset.theme)$('#themeBtn').click()
 save()
}
window.basisReload=()=>{history.replaceState(null,'','#home');route()}
function addEntry(u,l,d,text=''){globSearch.push({u,l,d,index:norm([l,d,text].join(' ')),top:norm(d)})}
for(let [c,a] of Object.entries(books))for(let s of a)addEntry(pathLecture(c,s.n),labelOf(c)+' · § '+s.n,s.title,s.text)
for(let r of B4.db){
 const pre=labelOf(r.subject)+' · Тема '+r.n
 addEntry('session/study/'+r.id+'/notes',pre,r.title,r.theory+' '+r.memory)
 for(let p of r.proof)addEntry('session/study/'+r.id+'/proof',pre+' · Доказательство',p.title,p.body)
 for(let k of ['qa','tasks'])for(let [j,[q,a]] of r[k].entries())addEntry('session/study/'+r.id+'/'+k+'/'+j,pre+(k==='qa'?' · Вопрос':' · Задача'),q,a)
}
for(let [i,c] of EN.entries())addEntry('english/'+c.n,'Английский · Билет '+c.n,c.topics.join(' · '),enIndex[i])
for(let [i,d] of B4.docs.entries())if(d.n)addEntry('session/archive/'+i,'Диск ФАКИ · Встроено',d.path,(d.toc||[]).flat().join(' '))
for(let [u,t] of Object.entries(B4.pages))addEntry('session/'+u,'Сессия',t)

// Диск ФАКИ, документ 180, страницы 1 и 2. Первое число отсылает к смежной теме конспекта.
// Перенесённые на следующий семестр пункты в списке сохранены.
const choiceSource=[
[11,'Законы Кеплера. Вывод законов Ньютона из законов Кеплера. Задача двух тел.'],
[18,'Изохронные колебания. Маятник Гюйгенса. Циклоида.'],
[21,'Маятник Капицы (маятник с осциллирующим подвесом).'],
[25,'Маятник Фуко. Определение угловой скорости вращения Земли.'],
[17,'Волчок Томсона.'],
[10,'Закон всемирного тяготения. Точки Лагранжа.'],
[13,'Прецессия орбиты Меркурия.'],
[10,'Предел Роша.'],
[13,'Гравитационные манёвры. Гомановская и биэллиптическая переходные орбиты.'],
[12,'Вектор Лапласа — Рунге — Ленца.'],
[29,'Реактивное релятивистское движение (уравнение Мещерского в СТО).'],
[22,'Автоколебательные системы.'],
[25,'Отклонение падающих тел (сила Кориолиса).'],
[22,'Антирезонанс.'],
[21,'Параметрические колебания. Качели.'],
[15,'Равновесие «неваляшки».'],
[19,'Обратный маятник.'],
[20,'Маятник Фроуда.'],
[27,'Цунами.'],
[10,'Приливы.'],
[26,'Жёсткость витой пружины.'],
[27,'Струна и смычок.'],
[7,'Брахистохрона (кривая скорейшего спуска).'],
[14,'Весы конструкций Роберваля и Беранже.'],
[26,'Механика мягких тел.'],
[16,'Тензор и эллипсоид инерции.'],
[16,'Метод пар моментов Хиршельфельдера для определения произведения главных моментов инерции молекул.'],
[27,'Фигуры Хладни.'],
[26,'Модуль Юнга, модуль сгиба. Прогиб балки. Прогиб листа бумаги. Анизотропия листа бумаги.'],
[27,'Физика звукоизоляции.'],
[27,'Левитация в стоячей звуковой волне (акустическая левитация).'],
[27,'Стоячие волны в струнах.'],
[27,'Интерференция звуковых волн.'],
[27,'Изгибные волны в стержнях.'],
[19,'Измерение ускорения свободного падения (маятники, падения, опыт Жолли). Оценка влияния силы сопротивления воздуха. Гравиметрия.'],
[18,'Колебания маятника на резинке.'],
[17,'Китайский волчок.'],
[26,'Полёт пружины.'],
[26,'Падение пружины слинки (Slinky).'],
[20,'Затухающие колебания на трифилярном подвесе.'],
[18,'Биения.'],
[19,'Маятник Горелика.'],
[27,'Измерение модуля Юнга стержней методом акустического резонанса.'],
[17,'Эффект Джанибекова.'],
[31,'Эффект Магнуса. Чашка Магнуса. Турбопарус (ротор Флеттнера).',true],
[27,'Труба Рубенса.',true],
[15,'Расчёт параметров движения массивного раскрученного верёвочного кольца.'],
[26,'Измерение упругих свойств линейки.'],
[17,'Гироскопический тренажёр (Powerball).'],
[15,'Осциллирующее движение шара по поверхности цилиндра.'],
[20,'Исследование вязкости с помощью колебаний.'],
[22,'Возбуждение осциллятора периодическими толчками.'],
[8,'Эффект домино.'],
[17,'Кельтский камень (кельтская лодочка).'],
[19,'Двухколенный маятник.'],
[31,'Неньютоновская жидкость.',true],
[27,'Поющие бокалы.'],
[22,'Исследование эффекта скрипящего мела.'],
[25,'Задача о шарике на вращающемся диске.'],
[14,'Падающий карандаш.'],
[17,'Остановка гироскопа.']
]
// Диск ФАКИ, документ 212, список с консультации 2023 года.
const consultSource=[
[1,'Линейно зависимые и независимые системы векторов. Связь с коллинеарностью и компланарностью. Критерий зависимости, случаи двух, трёх и четырёх векторов.'],
[3,'Скалярное произведение, свойства, проекция вектора на вектор, линейность, матрица Грама.'],
[4,'Смешанное произведение. Ориентированный объём параллелепипеда, линейность по третьему сомножителю, выражение в произвольном базисе и критерий компланарности.'],
[4,'Векторное произведение, ориентированная площадь, антисимметричность.'],
[4,'Взаимный базис и двойное векторное произведение. Свойства и формула, проверка в удобном ортонормированном базисе.'],
[2,'Замена базиса, общей и прямоугольной декартовых систем на плоскости. Координаты вектора, матрица перехода.'],
[6,'Уравнения прямой на плоскости. Параллельность, совпадение и перпендикулярность. Расстояние от точки до прямой. Вывод форм уравнения и вычисление через высоту параллелограмма.'],
[7,'Плоскость в пространстве. Параллельность, совпадение и перпендикулярность плоскостей. Расстояние от точки до плоскости.'],
[6,'Прямая в пространстве, направляющий вектор линии пересечения плоскостей, расстояние между скрещивающимися прямыми.'],
[5,'Алгебраические линии и поверхности, порядок и его инвариантность при замене общей декартовой системы координат.'],
[9,'Эллипс, гипербола, парабола в канонической системе координат. Фокусы и директрисы для одной кривой.'],
[9,'Касательные к эллипсу, гиперболе, параболе и полярные координаты. Доказательство для одной кривой.'],
[11,'Поверхность вращения и конус второго порядка. Определение и вывод уравнения поверхности вращения.'],
[11,'Эллипсоиды, гиперболоиды, параболоиды и их уравнения. Определение прямолинейной образующей и вывод уравнения.'],
[8,'Классификация линий второго порядка на плоскости. Схема, девять уравнений и вывод уравнения эллипса.'],
[13,'Ортогональные преобразования и их свойства. Геометрический смысл модуля и знака определителя аффинного преобразования. Определения и координатная формула.'],
[13,'Аффинные преобразования и их свойства.'],
[13,'Полярное разложение аффинного преобразования. Ортогональное преобразование и сжатие, существование главных направлений.'],
[15,'Детерминант матрицы. Разложение по строке и столбцу, индукция по первой строке, антисимметричность.'],
[15,'Линейность разложения по строке и столбцу. Детерминант транспонированной матрицы.'],
[15,'Элементарные преобразования матрицы, детерминант произведения.'],
[14,'Алгебраические операции с матрицами. Определение и свойства обратной матрицы.'],
[15,'Правило Крамера, формула для элементов обратной матрицы. Доказательство правила Крамера.']
]

// Интерактивные схемы. Время отсчитывается только при видимой лекции.
const demonstrations5=[
 ['Куда направлено ускорение','Скорость',1,5,3,'м/с','На окружности радиуса 2 м скорость касается траектории, а нормальное ускорение направлено к центру. Удвой скорость и сравни длины стрелок ускорения.'],
 ['Сложение сил','Угол между силами',0,180,60,'°','Две силы по 3 Н действуют на груз массой 2 кг. Диагональ параллелограмма задаёт направление ускорения. При 180° груз останется на месте.'],
 ['Работа на прямом пути','Угол силы',0,180,35,'°','Сила 5 Н действует на тело, которое перемещают вправо на 4 м. Работу этой силы определяет её проекция на направление движения. При 90° она равна нулю.'],
 ['Течение в сужении','Площадь горла',25,100,50,'%','Установившийся поток несжимаемой жидкости в горизонтальной трубе. У входа скорость 1 м/с. Чем меньше сечение, тем быстрее течение и ниже статическое давление.'],
 ['Удар двух тел','Масса мишени',1,5,3,'кг','Шар массой 2 кг налетает со скоростью 2 м/с на неподвижную мишень. Удар центральный и упругий. Когда налетающий шар отскакивает назад?'],
 ['Обмен энергией на склоне','Высота',1,4,3,'м','Тело массой 1 кг отпускают без начальной скорости. Трения нет. Нулевой уровень потенциальной энергии проходит через нижний конец склона.'],
 ['Плечо силы','Угол силы к рычагу',0,180,75,'°','Сила 4 Н поворачивает стержень длиной 2 м. Её направление вращается вместе со стержнем. Пунктир показывает линию действия, отрезок от оси до неё — плечо.'],
 ['Упругий и неупругий удар','Коэффициент восстановления',0,100,55,'%','Шар 2 кг налетает на покоящийся шар 2 кг со скоростью 2 м/с. При нулевом коэффициенте тела движутся вместе, при единичном обмениваются скоростями.'],
 ['Равные площади за равное время','Эксцентриситет',0,70,55,'%','Луч от фокуса до планеты заметает равные площади за равные интервалы. Два выделенных сектора соответствуют одной и той же доле периода.'],
 ['Движение по эллипсу','Эксцентриситет',0,75,45,'%','Большая полуось фиксирована. В перицентре планета движется быстрее всего. Сравни скорость с круговой на расстоянии большой полуоси.'],
 ['Первая и вторая космические','Скорость запуска',60,155,110,'%','Запуск по касательной с расстояния 2R. Скорость задана в процентах от местной круговой. Если траектория пересекает поверхность планеты, движение прекращается.'],
 ['Центральное поле','Эксцентриситет',0,72,58,'%','Ускорение всегда направлено к центру притяжения. При приближении к нему тело ускоряется. Сравни направления скорости и силы в вершинах эллипса.'],
 ['Световые часы','Скорость относительно лаборатории',0,95,75,'% c','Один и тот же световой импульс показан в двух системах. В лаборатории луч проходит более длинный путь между зеркалами, сохраняя скорость света.'],
 ['Световой конус','Координата события B',0,8,3,'св. с','Событие B происходит через 4 с после A. Расстояние по горизонтали измеряем в световых секундах. Успеет ли свет от A достичь места B?'],
 ['Доплеровский сдвиг','Скорость источника',0,80,50,'% c','Источник равномерно движется вправо. Каждая окружность отмечает фронт светового импульса в лабораторной системе. Справа фронты идут плотнее.'],
 ['Разгон постоянной силой','Сила в единицах mc/с',1,5,2,'','Тело стартует из покоя. За равные промежутки времени оно получает одинаковые приращения импульса. Скорость при этом приближается к c.'],
 ['Как масса влияет на вращение','Расстояние от оси',25,100,65,'см','Два точечных груза по 1 кг закреплены на невесомом стержне. Приложен постоянный момент 1 Н·м. Сравни угловые ускорения при разных радиусах.'],
 ['Качение без проскальзывания','Наклон плоскости',4,15,12,'°','Однородный диск катится из покоя. Сила трения покоя направлена вверх по склону и раскручивает диск. В точке контакта скорость равна нулю. Для наглядности стрелка трения увеличена в 4 раза.'],
 ['Прецессия гироскопа','Момент импульса',2,10,5,'кг·м²/с','В приближении быстрого вращения горизонтальная ось медленно поворачивается вокруг вертикали. Момент силы тяжести равен 2 Н·м. Увеличь собственный момент импульса и сравни периоды.'],
 ['Маятник и график смещения','Длина нити',30,180,95,'см','При малой амплитуде 8° угол меняется почти по косинусу. График показывает последние четыре секунды. Что произойдёт с периодом при увеличении длины в четыре раза?'],
 ['Одна траектория в двух системах','Угловая скорость',0,20,9,'× 0,1 рад/с','Шарик стартует из центра. В лаборатории он летит по прямой. Наблюдатель на вращающемся диске видит отклонение в сторону, противоположную вращению.'],
 ['Продольная волна в стержне','Модуль Юнга',20,200,80,'ГПа','Плотность равна 7800 кг/м³. Частицы колеблются вдоль стержня, а зона сжатия распространяется вправо. Амплитуда увеличена, время замедлено.']
]
let disposeModel5=()=>{}
function mountModel5(n){
 const config=demonstrations5[n-1],article=$('.reader .notebook')
 if(!article||!config)return
 const [title,what,min,max,initial,unit,note]=config
 const frame=document.createElement('section')
 frame.className='motion5 b-P'
 frame.setAttribute('aria-label',title)
 frame.innerHTML=`<div class="m5-head"><span>${I('orb',17)} Модель · § ${n}</span><button class="m5-reset" aria-label="Вернуть исходные значения">${I('reset',17)} Сброс</button></div><h2>${title}</h2>
 <svg class="m5-scene" role="img" aria-label="${title}" viewBox="0 0 560 238"></svg><div class="m5-meters"></div>
 <div class="m5-ctrl"><button class="btn solid m5-toggle"></button><div class="m5-param"><label for="m5-slider">${what}</label><output for="m5-slider"></output><input id="m5-slider" type="range" min="${min}" max="${max}" value="${initial}"></div></div>
 <p>${note}</p>`
 article.before(frame)
 const el=q=>frame.querySelector(q),range=el('input'),toggle=el('.m5-toggle'),scene=el('.m5-scene'),meters=el('.m5-meters')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let running=!reduced.matches,visible=false,at=0,stamp=0,handle=0
 function paint(){
  const v=+range.value
  el('output').textContent=v+(unit.startsWith('%')||unit==='°'?'':' ')+unit
  range.style.setProperty('--pc',100*(v-min)/(max-min)+'%')
  const [graphic,values]=scene5(n,at,v)
  scene.innerHTML=graphic
  const s=values.map(x=>'<span>'+x+'</span>').join('')
  if(meters.innerHTML!==s)meters.innerHTML=s
 }
 function loop(now){
  if(!frame.isConnected)return
  if(stamp===0||now-stamp>=1000/35){
   if(stamp)at+=Math.min(.08,(now-stamp)/1000)
   stamp=now;paint()
  }
  handle=requestAnimationFrame(loop)
 }
 function sync(){
  cancelAnimationFrame(handle);stamp=0
  toggle.innerHTML=I(running?'pauseGeo':'playGeo',17)+(running?'Пауза':'Пуск')
  toggle.setAttribute('aria-pressed',String(running))
  if(running&&visible&&!document.hidden)handle=requestAnimationFrame(loop)
 }
 const watch=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()})
 watch.observe(frame);document.addEventListener('visibilitychange',sync)
 disposeModel5=()=>{watch.disconnect();document.removeEventListener('visibilitychange',sync);cancelAnimationFrame(handle);disposeModel5=()=>{}}
 toggle.onclick=()=>{running=!running;sync()}
 el('.m5-reset').onclick=()=>{range.value=initial;at=0;paint();sync()}
 range.oninput=paint
 paint();sync()
}
function scene5(n,t,k){
 const {cos,sin,sqrt,PI:pi,abs,min,max,atan2}=Math,T=2*pi,g=9.81,u=k/100,a=k*pi/180
 const num=(x,p=2)=>Number(x.toFixed(p)).toLocaleString('ru-RU')
 const A='var(--course)',B='var(--success)',D='var(--tint)',F='var(--fg)',S='var(--sub)',G='var(--line)',W='var(--paper)'
 let s='',v=[]
 const dot=(x,y,r=4,c=A,edge='none',b=1)=>s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${b}"/>`
 const path=(d,c=G,b=2,fill='none',dash='')=>s+=`<path d="${d}" stroke="${c}" stroke-width="${b}" fill="${fill}" stroke-dasharray="${dash||'none'}" stroke-linejoin="round" stroke-linecap="round"/>`
 const line=(x,y,X,Y,c=G,b=2,dash)=>path(`M${x} ${y} L${X} ${Y}`,c,b,'none',dash)
 const label=(x,y,l,c=S,size=16,anchor='middle')=>s+=`<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${c}" text-anchor="${anchor}">${l}</text>`
 function vec(x,y,dx,dy,c=A,l=''){
  if(Math.hypot(dx,dy)<1)return
  const X=x+dx,Y=y+dy,h=atan2(dy,dx),r=min(10,Math.hypot(dx,dy)*.55)
  line(x,y,X,Y,c,3)
  path(`M${X-r*cos(h-.42)} ${Y-r*sin(h-.42)}L${X} ${Y}L${X-r*cos(h+.42)} ${Y-r*sin(h+.42)}`,c,3)
  if(l){
   const a=X+14*cos(h),b=Y+14*sin(h)+5
   label(a,b,l,c,17)
   if(l!=='c')s+=vectorMarks5(a,b,c,17,[({mg:.47,'ΣF':.35,'v₁':-.19,'v₂':-.19,'Δr':.37})[l]||0])
  }
 }
 function ball(x,y,r,c=A){
  dot(x,y,r,c);dot(x-.32*r,y-.34*r,.28*r,'#ffffff60')
 }
 function curve(f,N=60){return Array.from({length:N+1},(_,i)=>(i?'L':'M')+f(i/N).join(' ')).join(' ')}
 const bar=(x,y,w,z,c)=>{line(x,y,x+w,y,G,8);if(z>.001)line(x,y,x+w*z,y,c,8)}
 if(n===1){
  const h=t*k/2,x=280+72*cos(h),y=119+72*sin(h)
  dot(280,119,72,'none',S,1.6);dot(280,119,3,S)
  line(280,119,x,y,S,1.5,'4 5')
  vec(x,y,-sin(h)*k*12,cos(h)*k*12,D,'v');vec(x,y,-cos(h)*k*k*2.3,-sin(h)*k*k*2.3,B,'a')
  ball(x,y,8);label(48,31,'v',D,18);s+=vectorMarks5(48,31,D,18);label(43,206,'aₙ',B,18);s+=vectorMarks5(43,206,B,18,[-.19])
  v=['R = 2 м','aₙ = v²/R = '+num(k*k/2)+' м/с²']
 }else if(n===2){
  const p=85*cos(a/2),q=85*sin(a/2),x=133,y=114
  for(const r of [-1,1]){
   vec(x,y,p,q*r,A);line(x+p,y+q*r,x+2*p,y,G,2,'4 4')
  }
  vec(x,y,2*p,0,B,'ΣF');ball(x,y,7,F)
  line(342,187,514,187,S);label(428,63,'Движение',S)
  ball(357+140*cos(a/2)*((t%3)/3)**2,172,14,B)
  v=['ΣF = '+num(6*cos(a/2))+' Н','a = '+num(3*cos(a/2))+' м/с²']
 }else if(n===3){
  const f=(t%5)/5,x=110+340*f
  line(60,168,500,168,S);vec(110,200,340,0,B,'Δr')
  path(`M${x-22} 167v-40h44v40Z`,A,2,'var(--wash)')
  line(x,147,x+78*cos(a),147,B,3,'4 4');vec(x,147,78*cos(a),-78*sin(a),A,'F');dot(x,147,4,F)
  v=['Fₓ = '+num(5*cos(a))+' Н','A на 4 м = '+num(20*cos(a))+' Дж']
 }else if(n===4){
  const width=x=>1-(1-u)*Math.exp(-(((x-280)/87)**2))
  const area=[0];for(let j=1;j<=500;j++)area.push(area[j-1]+width(30+j))
  for(const m of [-1,1])path(curve(f=>[30+500*f,118+75*m*width(30+500*f)]),A,3)
  for(let j=0;j<14;j++){
   const d=((j/14+t*72/area[500])%1)*area[500],x=30+area.findIndex(i=>i>=d)
   for(let r=-2;r<=2;r++)dot(x,118+25*r*width(x),3,r===0?B:D)
  }
  vec(40,215,40,0,B,'v₁');vec(250,215,40/u,0,B,'v₂')
  v=['v₂ = '+num(1/u)+' м/с','S₁v₁ = S₂v₂']
 }else if(n===5||n===8){
  const b=n===5?k:2,e=n===5?1:u,va=2*(2-b*e)/(2+b),vb=4*(1+e)/(2+b),h=t%4-2
  line(28,155,532,155,S);const x=241+(h<0?2:va)*52*h,y=285+vb*52*max(0,h)
  ball(x,132,22);ball(y,132,22,B);label(x,138,'2',W);label(y,138,b,W)
  vec(x,85,(h<0?2:va)*30,0,A);vec(y,58,(h<0?0:vb)*30,0,B)
  label(268,198,h<0?'До удара':'После удара')
  v=['v₁′ = '+num(va)+' м/с','v₂′ = '+num(vb)+' м/с','Потери '+num(4-va*va-b*vb*vb/2)+' Дж']
 }else if(n===6){
  const f=((t%4)/4)**2,x=40+260*f,y=188-35*k*(1-f)
  path(`M40 188V${188-35*k}L300 188Z`,S,2,'var(--wash)');ball(x,y-15,13)
  label(423,55,'Потенциальная',A);bar(343,79,160,1-f,A);label(423,129,'Кинетическая',B);bar(343,153,160,f,B)
  v=['U = '+num(g*k*(1-f))+' Дж','K = '+num(g*k*f)+' Дж','E = '+num(g*k)+' Дж']
 }else if(n===7){
  const h=-.25-.35*t*t*sin(a),x=266+65*cos(h),y=119+65*sin(h),d=h-a,dx=cos(d),dy=sin(d),l=65*cos(a)
  line(x-145*dx,y-145*dy,x+145*dx,y+145*dy,S,1.5,'5 6')
  line(266,119,x-l*dx,y-l*dy,B,3);line(266,119,x,y,A,6)
  vec(x,y,33*dx,33*dy,D);dot(266,119,6,F);dot(x,y,5,A)
  v=['Плечо '+num(2*sin(a))+' м','Момент '+num(8*sin(a))+' Н·м']
 }
 else if([9,10,12].includes(n)){
  const e=u,b=92*sqrt(1-e*e),focus=270+92*e
  function planet(m){
   let E=m
   for(let i=0;i<8;i++)E-=(E-e*sin(E)-m)/(1-e*cos(E))
   return [270+92*cos(E),119-b*sin(E),1-e*cos(E),E]
  }
  if(n===9)for(const z of [0,pi]){
   const d=curve(f=>planet(z+(f-.5)*.72).slice(0,2))
   path('M'+focus+' 119L'+d.slice(1)+'Z',B,1.6,'var(--wash)')
  }
  path(curve(f=>[270+92*cos(f*T),119-b*sin(f*T)],120),S)
  const [x,y,r,E]=planet(.72*t)
  line(x,y,focus,119,B,1.5,'4 4')
  ball(focus,119,8,B)
  if(n!==9)vec(x,y,-24*sin(E)/r,-24*b/92*cos(E)/r,D)
  if(n===12)vec(x,y,(focus-x)*min(.8,.13/r**3),(119-y)*min(.8,.13/r**3),B)
  ball(x,y,6);label(54,38,'e = '+num(e),A);label(445,205,n===9?'ΔS₁ = ΔS₂':'Скорость',n===9?B:D)
  v=['r/a = '+num(r),'v/v₀ = '+num(sqrt(2/r-1))]
 }else if(n===11){
  const x=229,y=119,R=46,z=u*u-1
  let r=1,q=0,p=[x,y-R],points=[p],last=[p],h=0
  for(let j=0;j<640;j++){
   q=j*.01;r=u*u/(1+z*cos(q));if(r<.5||r>6)break
   p=[x+R*r*sin(q),y-R*r*cos(q)];points.push(p);h+=.01*r*r/u;last.push([h,...p])
  }
  const pos=last.slice(1).find(e=>e[0]>=t%min(h+1,13))||[0,...p]
  dot(x,y,R,'none',G);dot(x,y,R/2,B);path('M'+points.join('L'),A,2);ball(pos[1],pos[2],6,D)
  label(444,42,u>=sqrt(2)?'Уход':u===1?'Окружность':u*u<2/3?'Падение':'Эллипс',A)
  v=['v/v₁ = '+num(u),'v₂/v₁ = √2 ≈ 1,414']
 }else if(n===13){
  const gamma=1/sqrt(1-u*u),d=76*gamma*u,f=(t/(1.5*gamma))%2,h=abs(f-1)
  for(const [x,w] of [[103,0],[338-d/2,d]]){
   for(const y of [70,146])line(x+f*w/2-28,y,x+f*w/2+28,y,S,4)
   path(`M${x} 146L${x+w/2} 70L${x+w} 146`,A,2,'none','4 5')
   ball(x+f*w/2,70+h*76,6,B)
  }
  label(103,201,'В часах');label(360,201,'В лаборатории')
  v=['γ = '+num(gamma),'Δt = '+num(gamma)+' Δτ']
 }else if(n===14){
  line(163,204,163,14,S);line(50,204,510,204,S);label(143,25,'ct');label(515,225,'x')
  path('M7 48L163 204L345 22',B,2,'none','6 6')
  const x=163+k*40,y=44,r=t%5*40
  line(163,204,x,y,A);dot(163+r,204-r,6,B);dot(x,y,6);label(x+18,y,'B',A);label(149,224,'A')
  v=['s² = '+(16-k*k)+' (св. с)²',k===4?'Световой':k<4?'Времениподобный':'Пространственноподобный']
 }else if(n===15){
  const z=(t+3)%9
  for(let j=0;j<=z;j++)dot(116+41*j*u,120,(z-j)*41,'none',A,1.8)
  ball(116+41*z*u,120,8,B);vec(116+41*z*u,120,55*u,0,B)
  v=['Впереди ν/ν₀ = '+num(sqrt((1+u)/(1-u))),'Позади '+num(sqrt((1-u)/(1+u)))]
 }else if(n===16){
  const f=t%5,b=x=>k*x/sqrt(1+(k*x)**2)
  line(73,191,518,191,S);line(73,191,73,24,S);line(73,50,518,50,B,2,'6 6')
  label(52,55,'c',B);label(508,218,'t');label(54,26,'v')
  path(curve(z=>[73+435*z,191-141*b(5*z)]),A,3);ball(73+87*f,191-141*b(f),7)
  v=['p/mc = '+num(k*f),'v/c = '+num(b(f),3)]
 }else if(n===17){
  const h=(t%6)**2/(4*u*u),x=91*u*cos(h),y=91*u*sin(h)
  dot(280,119,91*u,'none',G);line(280-x,119-y,280+x,119+y,S,4)
  ball(280-x,119-y,12,A);ball(280+x,119+y,12,A);dot(280,119,6,B)
  v=['I = '+num(2*u*u,3)+' кг·м²','ε = '+num(1/(2*u*u))+' рад/с²']
 }else if(n===18){
  const R=27,l=300,acc=g*sin(a)/1.5,d=.5*acc*(t%Math.sqrt(2*l/acc/28))**2*28
  const travel=min(l,d),X=126,Y=148-150*sin(a),x=X+travel*cos(a)+R*sin(a),y=Y+travel*sin(a)-R*cos(a),spin=travel/R
  path(`M${X-62*cos(a)} ${Y-62*sin(a)}L${X+(l+55)*cos(a)} ${Y+(l+55)*sin(a)}`,S,3)
  dot(x,y,R,'var(--wash)',A,4)
  for(let j=0;j<6;j++)line(x,y,x+R*cos(spin+j*pi/3),y+R*sin(spin+j*pi/3),A,1.7)
  ball(x+R*cos(spin),y+R*sin(spin),5,B)
  const tx=x-R*sin(a),ty=y+R*cos(a)
  vec(x,y,0,52,D,'mg');vec(x,y,52*sin(a)*cos(a),-52*cos(a)**2,B,'N')
  vec(tx,ty,-69*sin(a)*cos(a),-69*sin(a)**2,A);label(tx-37,ty+16,'Fтр',A);s+=vectorMarks5(tx-37,ty+16,A,16,[-.57])
  dot(x,y,5,F);dot(tx,ty,3,F)
  v=['a = ⅔ g sin α = '+num(acc)+' м/с²','v = ωR']
 }else if(n===19){
  const h=(t+1)*2/k,x=268+121*cos(h),y=119+53*sin(h)
  path(curve(z=>[268+121*cos(z*T),119+53*sin(z*T)]),S,1.5,'none','4 5')
  line(268,40,268,200,G,2);vec(268,119,x-268,y-119,A)
  vec(x,y,-53*sin(h),23*cos(h),B);dot(268,119,5,F)
  label(114,38,'L',A,18);s+=vectorMarks5(114,38,A,18);label(423,205,'Момент',B)
  v=['Ω = '+num(2/k)+' рад/с','T = '+num(pi*k)+' с']
 }else if(n===20){
  const omega=sqrt(g/u),len=60+50*u,h=.13963*cos(t*omega),x=127+len*sin(h),y=35+len*cos(h)
  line(80,35,174,35,S,3);line(127,35,127,206,G,2,'6 6');line(127,35,x,y,A,3);ball(x,y,12)
  line(235,120,511,120,S);path(curve(z=>[238+265*z,120-61*cos((t-4+4*z)*omega)],130),B,2.5)
  label(245,43,'+8°');label(245,205,'−8°');dot(503,120-61*cos(t*omega),6,B)
  v=['T = 2π√(ℓ/g)','T ≈ '+num(T/omega)+' с']
 }else if(n===21){
  const f=(t+0.55)%4
  for(const [x,w] of [[151,0],[402,k/10]]){
   dot(x,108,82,'none',S,1.5)
   const p=j=>[x+20*j*cos(w*j),108+20*j*sin(w*j)]
   for(let m=0;m<4;m++){const h=m*pi/2+(w?0:-k*f/10);line(x,108,x+82*cos(h),108+82*sin(h),G)}
   path(curve(z=>p(z*f)),A,2.4);ball(...p(f),7,B);label(x,220,w?'На диске':'В лаборатории')
  }
  v=['Ω = '+num(k/10)+' рад/с','Поворот '+num(f*k/10)+' рад']
 }else{
  const c=sqrt(k*1e9/7800),dx=j=>7*sin(j*.36-t*c/1100)
  for(let j=0;j<=44;j++){
   const x=38+j*11+dx(j)
   for(let r=-2;r<=2;r++)dot(x,117+r*17,3.5,j===22?A:S)
  }
  vec(216,42,128,0,B,'c');label(280,202,'Колебания частицы',A)
  v=['c = √(E/ρ)',num(c,0)+' м/с']
 }
 return [s,v]
}

const edition5={
 "sources": {
  "m1": "https://old.mipt.ru/education/chair/mathematics/exams/exams/2023-24/%D0%A1%D0%B5%D0%BC%D0%9A%D0%A0_%D0%9E_23_%D0%92%D0%B2%D0%9C%D0%90.pdf",
  "m2": "https://old.mipt.ru/education/chair/mathematics/exams/exams/2023-24/%D0%A1%D0%B5%D0%BC%D0%9A%D0%A0_%D0%9E_23_%D0%92%D0%B2%D0%9C%D0%90%D0%BE%D1%82%D0%B2%D0%B5%D1%82%D1%8B.pdf",
  "m3": "https://old.mipt.ru/education/chair/mathematics/exams/exams/2022-23/%D0%A1%D0%B5%D0%BC%D0%9A%D0%A0_%D0%9E_22_%D0%92%D0%B2%D0%9C%D0%90.pdf",
  "m4": "https://old.mipt.ru/education/chair/mathematics/exams/exams/2023-24/%D0%92%D0%B2%D0%9C%D0%90_%D0%9E_23.pdf",
  "m5": "https://old.mipt.ru/education/chair/mathematics/exams/exams/2023-24/%D0%92%D0%B2%D0%9C%D0%90_%D0%9E_23%D0%BE%D1%82%D0%B2%D0%B5%D1%82%D1%8B.pdf",
  "m6": "https://old.mipt.ru/education/chair/mathematics/exams/exams/2022-23/%D0%92%D0%B2%D0%9C%D0%90_%D0%9E_22.pdf",
  "m7": "https://old.mipt.ru/education/chair/mathematics/exams/exams/2022-23/%D0%92%D0%B2%D0%9C%D0%90_%D0%9E_22%D0%BE%D1%82%D0%B2%D0%B5%D1%82%D1%8B.pdf",
  "m8": "https://old.mipt.ru/education/chair/mathematics/exams/exams/2021-22/%D0%92%D0%B2%D0%9C%D0%90_%D0%9E_21.pdf",
  "m9": "https://old.mipt.ru/education/chair/mathematics/exams/exams/2021-22/%D0%92%D0%B2%D0%9C%D0%90_%D0%9E_21%D0%BE%D1%82%D0%B2%D0%B5%D1%82%D1%8B.pdf",
  "m14.pdf": "https://new.mipt.ru/upload/mathematics/ekzameny/exams/2025-24/%D0%A1v_%D0%92%D0%B2%D0%9C%D0%90_%D0%BE24.pdf",
  "m15.pdf": "https://new.mipt.ru/upload/mathematics/ekzameny/exams/2025-24/%D0%A1o_%D0%92%D0%B2%D0%9C%D0%90_%D0%BE24.pdf",
  "m16.pdf": "https://new.mipt.ru/upload/mathematics/ekzameny/exams/2025-24/%D0%92%D0%B2%D0%9C%D0%90v_%D0%BE24.pdf",
  "p1.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/program_meh_2026.pdf",
  "p3.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/fall2025.pdf",
  "p4.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/fall2024.pdf",
  "p5.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/2023_PolusSem_usl.pdf",
  "p6.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/fall_kr_ans.pdf",
  "p7.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/fall2022_usl.pdf",
  "p8.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/kr2021.pdf",
  "p9.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/1sem2024-25.pdf",
  "p10.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/1sem2023-24.pdf",
  "p11.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/1sem2022-23.pdf",
  "p12.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/winter_exam_ans.pdf",
  "p13.pdf": "https://mipt.ru/upload/%D0%9A%D0%B0%D1%84%D0%B5%D0%B4%D1%80%D0%B0%20%D0%BE%D0%B1%D1%89%D0%B5%D0%B9%20%D1%84%D0%B8%D0%B7%D0%B8%D0%BA%D0%B8/1/exam/1sem2021-22.pdf",
  "math0.pdf": "https://new.mipt.ru/upload/mathematics/ekzameny/zima/%D0%90%D0%93_2026.pdf",
  "math5.pdf": "https://new.mipt.ru/upload/mathematics/ekzameny/zima/%D0%92%D0%B2%D0%9C%D0%90_2026.pdf"
 },
 "syllabus": {
  "G": "math0.pdf",
  "M": "math5.pdf",
  "P": "p1.pdf"
 },
 "papers": [
  [
   "M",
   "41v1",
   "10",
   "Высшая производная трёх множителей",
   "41 · № 1",
   "Экзамен 2025",
   "Для $n\\ge3$ вычисли производную порядка $n$ от $(2x^2+5x-1)\\sin x\\cos 2x$.",
   "Замени тригонометрические множители на $(\\sin 3x-\\sin x)/2$. В сумме Лейбница достаточно слагаемых с производными многочлена порядков 0, 1 и 2.",
   [
    [
     "m16.pdf",
     "Вариант 41 · № 1"
    ]
   ]
  ],
  [
   "M",
   "41v2",
   "11",
   "Логарифм под корнем около −1",
   "41 · № 2",
   "Экзамен 2025",
   "Разложи $(x^2+2x-3)\\ln\\sqrt{1-4x-2x^2}$ при $x\\to-1$ с остатком $o((x+1)^{2n+1})$.",
   "Пусть $t=x+1$. Получится $\\frac{t^2-4}2(\\ln3+\\ln(1-2t^2/3))$. Подставь ряд логарифма до степени $2n$ и снова отбрось более высокие степени.",
   [
    [
     "m16.pdf",
     "Вариант 41 · № 2"
    ]
   ]
  ],
  [
   "M",
   "41v3",
   "11",
   "Степенной предел с арксинусом",
   "41 · № 3",
   "Экзамен 2025",
   "Вычисли $\\lim_{x\\to0}\\left(\\frac{\\arcsin(x^4)}{x^4}\\right)^{1/\\ln(1+x^8)}$.",
   "В логарифме предела числитель эквивалентен $x^8/6$, знаменатель — $x^8$. Ответ $e^{1/6}$.",
   [
    [
     "m16.pdf",
     "Вариант 41 · № 3"
    ]
   ]
  ],
  [
   "M",
   "41v4",
   "11",
   "Разность степеней гиперболического косинуса",
   "41 · № 4",
   "Экзамен 2025",
   "Вычисли при $x\\to0$ предел отношения $\\frac{(\\cosh x)^{\\sin(\\sin(3x/4))}-(\\cosh x)^{\\sinh(\\sinh x)}}{\\arcsin(\\tan x)-\\sin(\\arctan x)}$.",
   "Представь степени через экспоненту. Числитель равен $-x^3/8+o(x^3)$, знаменатель равен $x^3+o(x^3)$. Ответ $-1/8$.",
   [
    [
     "m16.pdf",
     "Вариант 41 · № 4"
    ]
   ]
  ],
  [
   "M",
   "41v5",
   "12",
   "График с полюсом при x = 2",
   "41 · № 5",
   "Экзамен 2025",
   "Исследуй и изобрази $y=(x^2-x-1)/(x-2)$.",
   "Раздели многочлены. Получится $x+1+1/(x-2)$. Асимптоты задают $x=2$ и $y=x+1$. Экстремумы при $x=1,3$.",
   [
    [
     "m16.pdf",
     "Вариант 41 · № 5"
    ]
   ]
  ],
  [
   "M",
   "41v6",
   "12",
   "График с особенностью в нуле",
   "41 · № 6",
   "Экзамен 2025",
   "Построй график $y=(x-1)e^{-1/(2x)}$.",
   "При подходе к нулю слева функция уходит в $-\\infty$, справа стремится к нулю. Наклонная асимптота $y=x-3/2$. Для знака производной исследуй $(2x-1)(x+1)$.",
   [
    [
     "m16.pdf",
     "Вариант 41 · № 6"
    ],
    [
     "m6",
     "2023 · 21 · № 7"
    ],
    [
     "m7",
     "Ответы МФТИ · 2023"
    ]
   ]
  ],
  [
   "M",
   "41v7",
   "13,9",
   "Кривизна неявной кривой",
   "41 · № 7",
   "Экзамен 2025",
   "Кривая задана условием $x^3y-2xy^2+2y=1$. Какова её кривизна в точке $(1,1)$?",
   "В точке $F_y=-1$. Дважды продифференцируй тождество $F(x,y(x))=0$. Получатся $y'=1$, $y''=0$, поэтому кривизна нулевая.",
   [
    [
     "m16.pdf",
     "Вариант 41 · № 7"
    ]
   ]
  ],
  [
   "M",
   "41v8",
   "7",
   "Осцилляции у края интервала",
   "41 · № 8",
   "Экзамен 2025",
   "Проверь равномерную непрерывность $\\sqrt{x}+\\sin(1/x)$ на $(0,1)$.",
   "Сравни точки $1/(2\\pi n+\\pi/2)$ и $1/(2\\pi n+3\\pi/2)$. Расстояние стремится к нулю, разность значений — к двум. Равномерной непрерывности нет.",
   [
    [
     "m16.pdf",
     "Вариант 41 · № 8"
    ]
   ]
  ],
  [
   "M",
   "31v1",
   "10",
   "Многочлен и логарифм",
   "31 · № 1",
   "Экзамен 2024",
   "Получи формулу $y^{(n)}$ при $n\\ge3$ для $y=(x^2-x+1)\\ln(7-2x)$.",
   "Примени правило Лейбница и используй $(\\ln(7-2x))^{(k)}=-2^k(k-1)!/(7-2x)^k$ при $k\\ge1$.",
   [
    [
     "m4",
     "Вариант 31 · № 1"
    ],
    [
     "m5",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "31v2",
   "11",
   "Тейлор для экспоненты с квадратным показателем",
   "31 · № 2",
   "Экзамен 2024",
   "Разложи $(3x^2+6x+5)e^{2x^2+4x-1}$ при $x\\to-1$ до остатка $o((x+1)^{2n+1})$.",
   "Выдели полный квадрат. При $t=x+1$ разложи $(3t^2+2)e^{-3}e^{2t^2}$ до степени $2n$.",
   [
    [
     "m4",
     "Вариант 31 · № 2"
    ],
    [
     "m5",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "31v3",
   "11",
   "Предел с двумя разными квадратами синуса",
   "31 · № 3",
   "Экзамен 2024",
   "Вычисли $\\lim_{x\\to0}\\left(\\frac32\\frac{\\sin(x^2)-\\sin^2 x}{e^{x^2}-1-x^2}\\right)^{1/(\\cosh x-1)}$.",
   "В дроби раскрой числитель и знаменатель до шестой степени включительно, затем логарифмируй. Результат $e^{-29/15}$.",
   [
    [
     "m4",
     "Вариант 31 · № 3"
    ],
    [
     "m5",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "31v4",
   "11",
   "Дробь с экспонентой и кубическим корнем",
   "31 · № 4",
   "Экзамен 2024",
   "При $x\\to0$ найди предел $\\frac{\\exp(x/(1+x))-\\sqrt{1+2\\sinh x}}{2\\ln(\\sqrt[3]{1-3x}+x)+1-\\cos(2\\sin x)}$.",
   "Удержи члены до $x^3$ включительно. В знаменателе члены второго порядка сокращаются, кубический коэффициент равен $-10/3$.",
   [
    [
     "m4",
     "Вариант 31 · № 4"
    ],
    [
     "m5",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "31v5",
   "12",
   "Две обратные степени в графике",
   "31 · № 5",
   "Экзамен 2024",
   "Проведи исследование и построй $y=x+4+\\frac{13}{4x}+\\frac3{4x^2}$.",
   "Область определения не содержит нуля. Для экстремумов реши $4x^3-13x-6=0$. На бесконечности сравни функцию с $x+4$.",
   [
    [
     "m4",
     "Вариант 31 · № 5"
    ],
    [
     "m5",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "31v6",
   "12",
   "Корень из рациональной функции",
   "31 · № 6",
   "Экзамен 2024",
   "Построй $y=\\sqrt{x^3/(3x-2)}$.",
   "Сначала выдели $x\\le0$ и $x>2/3$. Для асимптот учитывай, что квадратный корень из квадрата даёт модуль.",
   [
    [
     "m4",
     "Вариант 31 · № 6"
    ],
    [
     "m5",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "31v7",
   "7",
   "Равномерная непрерывность на луче",
   "31 · № 7",
   "Экзамен 2024",
   "Реши, равномерно ли непрерывна $f(x)=\\sqrt{x}\\cos(3x)$ при $x\\ge0$.",
   "Возьми нули косинуса $x_n=(\\pi/2+2\\pi n)/3$ и сдвиг $1/\\sqrt{x_n}$. Изменение функции по модулю стремится к 3, равномерной непрерывности нет.",
   [
    [
     "m4",
     "Вариант 31 · № 7"
    ],
    [
     "m5",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "31v8",
   "11,12",
   "Оценка тангенса",
   "31 · № 8",
   "Экзамен 2024",
   "Обоснуй $\\tan x>x+x^3/3$ при $0<x<\\pi/2$.",
   "Сначала докажи $\\tan x>x$ по производной. Производная разности в исходной оценке равна $\\tan^2x-x^2>0$.",
   [
    [
     "m4",
     "Вариант 31 · № 8"
    ],
    [
     "m5",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "31v9",
   "13",
   "Максимум кривизны синуса гиперболического",
   "31 · № 9",
   "Экзамен 2024",
   "Где при $x>0$ график $y=\\sinh x$ имеет наибольшую кривизну? Сам максимум вычислять не требуется.",
   "Положи $u=\\sinh x$ и максимизируй $u/(2+u^2)^{3/2}$. Получишь $u=1$, то есть $x=\\ln(1+\\sqrt2)$.",
   [
    [
     "m4",
     "Вариант 31 · № 9"
    ],
    [
     "m5",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "21v1",
   "13",
   "Кривизна параметрической кривой",
   "21 · № 1",
   "Экзамен 2023",
   "Для $r(t)=(t\\cos t+\\sin t,\\cos t+2t,t)$ вычисли кривизну в нуле.",
   "Модуль скорости равен 3. Модуль векторного произведения первых двух производных равен $\\sqrt5$. Результат $\\sqrt5/27$.",
   [
    [
     "m6",
     "Вариант 21 · № 1"
    ],
    [
     "m7",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "21v2",
   "10",
   "Квадрат косинуса и полином",
   "21 · № 2",
   "Экзамен 2023",
   "Найди производную порядка $n\\ge3$ функции $(3x^2+4x-1)\\cos^2(4x-5)$.",
   "Понизь степень с помощью $\\cos(8x-10)$ и примени формулу Лейбница. Чисто полиномиальная часть исчезнет.",
   [
    [
     "m6",
     "Вариант 21 · № 2"
    ],
    [
     "m7",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "21v3",
   "11",
   "Ряд для арктангенса дроби",
   "21 · № 3",
   "Экзамен 2023",
   "Разложи $(x^2+5)\\arctan\\frac{2x-1}{x+2}$ в нуле с остатком $o(x^{2n+1})$.",
   "В окрестности нуля арктангенс дроби можно записать как $\\arctan x-\\arctan(1/2)$. Разложи первый член, затем умножь на многочлен.",
   [
    [
     "m6",
     "Вариант 21 · № 3"
    ],
    [
     "m7",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "21v4",
   "11",
   "Предел с тангенсом и гиперболическим тангенсом",
   "21 · № 4",
   "Экзамен 2023",
   "Найди $\\lim_{x\\to0}\\frac{x/(e^x-1)+\\sin(x/2-x^2/12)-1}{\\tan(\\arcsin(2x))-\\tanh(\\sin(2x))}$.",
   "Сравни кубические члены. Их коэффициенты равны $-1/48$ и $8$. Ответ $-1/384$.",
   [
    [
     "m6",
     "Вариант 21 · № 4"
    ],
    [
     "m7",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "21v5",
   "11",
   "Степенной предел с корнем",
   "21 · № 5",
   "Экзамен 2023",
   "При $x\\to0$ вычисли предел $\\left(\\cosh(\\sqrt{1-4x}-1)-12\\ln\\frac{\\tan x}{\\arcsin x}\\right)^{1/(\\arctan x-x)}$.",
   "В основании после единицы остаётся $4x^3+o(x^3)$. В знаменателе показателя главный член $-x^3/3$. Результат $e^{-12}$.",
   [
    [
     "m6",
     "Вариант 21 · № 5"
    ],
    [
     "m7",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "21v6",
   "12",
   "Двойной полюс рациональной функции",
   "21 · № 6",
   "Экзамен 2023",
   "Исследуй график $f(x)=(x^3+2x+4)/(x+1)^2$ и сделай чертёж.",
   "При $x=-1$ числитель равен единице. Найди наклонную асимптоту $y=x-2$ делением многочленов.",
   [
    [
     "m6",
     "Вариант 21 · № 6"
    ],
    [
     "m7",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "21v8",
   "7",
   "Быстрые колебания на положительной полуоси",
   "21 · № 8",
   "Экзамен 2023",
   "Проверь равномерную непрерывность $\\sin x/x+\\sin(x^3)$ на $(0,+\\infty)$.",
   "У первого слагаемого есть конечные пределы на обоих концах. Для второго возьми кубические корни из $2\\pi n$ и $2\\pi n+\\pi/2$. Их расстояние стремится к нулю. Сумма не обладает требуемым свойством.",
   [
    [
     "m6",
     "Вариант 21 · № 8"
    ],
    [
     "m7",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "11v1",
   "13",
   "Бинормаль к линии в пространстве",
   "11 · № 1",
   "Экзамен 2022",
   "Запиши канонические уравнения бинормали к $(e^t,1+t^3,t)$ при $t=1$.",
   "Возьми векторное произведение скорости и ускорения. Прямая идёт через $(e,2,1)$ в направлении $(-6,e,3e)$.",
   [
    [
     "m8",
     "Вариант 11 · № 1"
    ],
    [
     "m9",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "11v2",
   "12",
   "Прямая и гипербола",
   "11 · № 2",
   "Экзамен 2022",
   "Построй график $y=3x-2+27/(x+3)$.",
   "Асимптоты видны из записи. Из равенства $3-27/(x+3)^2=0$ получаются абсциссы $-6$ и $0$.",
   [
    [
     "m8",
     "Вариант 11 · № 2"
    ],
    [
     "m9",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "11v3",
   "10",
   "Высшие производные гиперболического синуса",
   "11 · № 3",
   "Экзамен 2022",
   "Для $y=(3x^2-x-7)\\sinh(3+4x)$ найди $y^{(n)}$ при $n\\ge3$.",
   "Представь гиперболический синус разностью двух экспонент. Примени правило Лейбница, следи за знаком $(-4)^k$.",
   [
    [
     "m8",
     "Вариант 11 · № 3"
    ],
    [
     "m9",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "11v4",
   "11",
   "Маклорен для корня четвёртой степени",
   "11 · № 4",
   "Экзамен 2022",
   "Запиши разложение $(2x-x^6)\\sqrt[4]{1-3x^5}$ в нуле до $o(x^{5n})$ в форме Пеано.",
   "Примени обобщённый бином к $-3x^5$. После умножения оставь степени $5k+1\\le5n$.",
   [
    [
     "m8",
     "Вариант 11 · № 4"
    ],
    [
     "m9",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "11v5",
   "11",
   "Предел с композицией обратных функций",
   "11 · № 5",
   "Экзамен 2022",
   "Вычисли $\\lim_{x\\to0}\\frac{\\arcsin(\\arctan x)-\\sinh x}{e^{\\sin x}-\\sqrt[4]{1+4x}-4\\ln(\\cosh x)}$.",
   "Дойди до третьего порядка. Коэффициенты при $x^3$ равны $-1/3$ и $-7/2$. Ответ $2/21$.",
   [
    [
     "m8",
     "Вариант 11 · № 5"
    ],
    [
     "m9",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "11v6",
   "11",
   "Предел с вычитанием двух бесконечно больших",
   "11 · № 6",
   "Экзамен 2022",
   "При $x\\to0$ найди предел $\\left(1+\\frac1{\\arctan(x^2)}-\\frac{x}{\\tanh(x^3-x^8)}\\right)^{x^2/\\ln^2(1-x^2)}$.",
   "После вычитания в скобках остаётся $1+x^2/3+o(x^2)$. Логарифм всего выражения стремится к $1/3$.",
   [
    [
     "m8",
     "Вариант 11 · № 6"
    ],
    [
     "m9",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "11v7",
   "12",
   "График на двух лучах",
   "11 · № 7",
   "Экзамен 2022",
   "Исследуй и построй $y=(2x+3)/\\sqrt{x^2-4}$.",
   "Работай отдельно на $x<-2$ и $x>2$. Горизонтальные асимптоты слева и справа различны, $y=-2$ и $y=2$ соответственно.",
   [
    [
     "m8",
     "Вариант 11 · № 7"
    ],
    [
     "m9",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c41v1",
   "9",
   "Логарифмическое дифференцирование",
   "41 · № 1",
   "Контрольная 2024",
   "Найди первую производную $y=\\left(\\frac{\\arctan(\\cos x)+\\pi/2-x}{\\cosh^5(\\sqrt[5]{x-5})-5^{\\log_6 x}}\\right)^{x^5}$. Упрощение не требуется.",
   "Обозначь основание через $u$. Где $u>0$, получишь $y'=y(5x^4\\ln u+x^5u'/u)$.",
   [
    [
     "m14.pdf",
     "Вариант 41 · № 1"
    ],
    [
     "m15.pdf",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c41v2",
   "9,10",
   "Две производные по параметру",
   "41 · № 2",
   "Контрольная 2024",
   "При $t>0$ заданы $x=\\ln(1+t^2)$ и $y=\\arctan t-t$. Вычисли первую и вторую производные по $x$.",
   "Оператор дифференцирования по $x$ равен $(1+t^2)/(2t)$, умноженному на производную по $t$. Ответы $-t/2$ и $-(1+t^2)/(4t)$.",
   [
    [
     "m14.pdf",
     "Вариант 41 · № 2"
    ],
    [
     "m15.pdf",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c41v3",
   "10",
   "Производная с удвоением аргумента",
   "41 · № 3",
   "Контрольная 2024",
   "Для $n\\ge3$ вычисли $n$-ю производную $(x^2+2x+5)\\cos^2(5x+5)$.",
   "Сначала представь квадрат через $\\cos(10x+10)$. В формуле Лейбница выживут три слагаемых.",
   [
    [
     "m14.pdf",
     "Вариант 41 · № 3"
    ],
    [
     "m15.pdf",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c41v4",
   "11",
   "Разложение около пятёрки",
   "41 · № 4",
   "Контрольная 2024",
   "Для $(x^2-10x+30)\\sqrt{10x-x^2}$ найди многочлен Тейлора около 5 с остатком $o((x-5)^{2n+1})$.",
   "Замена $t=x-5$ даёт $(t^2+5)\\sqrt{25-t^2}$. Примени бином к $1-t^2/25$.",
   [
    [
     "m14.pdf",
     "Вариант 41 · № 4"
    ],
    [
     "m15.pdf",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c41v5",
   "11",
   "Предел с логарифмом произведения",
   "41 · № 5",
   "Контрольная 2024",
   "Вычисли $\\lim_{x\\to0}\\frac{\\ln\\left(\\sqrt{1+4x^2}(1+2x-x^3)^{\\cosh x}\\right)-\\tanh(2x)}{\\sin(\\tanh x)-\\tan(\\sin x)}$.",
   "Разбей логарифм на сумму, показатель степени вынеси множителем. Раскрой числитель и знаменатель до кубических членов.",
   [
    [
     "m14.pdf",
     "Вариант 41 · № 5"
    ],
    [
     "m15.pdf",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c41v6",
   "11",
   "Степенной предел с котангенсом",
   "41 · № 6",
   "Контрольная 2024",
   "Найди при $x\\to0$ предел $\\left(1+\\left(\\frac1{\\tan x}-\\frac{5x/2}{\\cosh(2x)-\\cos x}\\right)^2\\right)^{12/(\\cosh(\\sinh x)-\\exp(-x^2))}$.",
   "Две дроби внутри квадрата начинаются с $1/x$. Найди разность до порядка $x$ и логарифмируй всё выражение.",
   [
    [
     "m14.pdf",
     "Вариант 41 · № 6"
    ],
    [
     "m15.pdf",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c31v1",
   "9",
   "Переменная степень с арккотангенсом",
   "31 · № 1",
   "Контрольная 2023",
   "Продифференцируй $y=\\left(\\frac{\\sin 5x}{\\sqrt{x}}\\right)^{\\frac{\\operatorname{arcctg}\\sqrt{x-1}+\\tanh^2(\\cosh x)}{2^{2^x}+\\log_3(x^3)}}$. Оставь результат без упрощения.",
   "Положи y = uᵛ. При положительном u примени $y'=y(v'\\ln u+vu'/u)$.",
   [
    [
     "m1",
     "Вариант 31 · № 1"
    ],
    [
     "m2",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c31v2",
   "9,10",
   "Параметр с корнем и логарифмом",
   "31 · № 2",
   "Контрольная 2023",
   "Для $x=\\ln(t+\\sqrt{t^2+2})$, $y=\\sqrt{t^2+2}$ получи обе производные $y'_x$ и $y''_{xx}$.",
   "Сначала найди $dx/dt=1/\\sqrt{t^2+2}$. Первая производная по x равна t, вторая равна $\\sqrt{t^2+2}$.",
   [
    [
     "m1",
     "Вариант 31 · № 2"
    ],
    [
     "m2",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c31v3",
   "10",
   "Высшая производная квадратного корня",
   "31 · № 3",
   "Контрольная 2023",
   "Найди $y^{(n)}$ для $n\\ge3$ и $y=\\sqrt{(2x^2+3)(6x^3-4x^2+9x-6)}$.",
   "Разложи кубический многочлен на $(3x-2)(2x^2+3)$. Получится произведение квадратичного многочлена на корень из линейного выражения.",
   [
    [
     "m1",
     "Вариант 31 · № 3"
    ],
    [
     "m2",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c31v4",
   "11",
   "Тейлор для тройного полюса",
   "31 · № 4",
   "Контрольная 2023",
   "Разложи $(x^3-3x)/(x^3-3x^2+3x-1)$ в окрестности $-1$ с остатком $o((x+1)^n)$.",
   "Знаменатель есть $(x-1)^3$. Введи $t=x+1$ и используй ряд для $(1-t/2)^{-3}$.",
   [
    [
     "m1",
     "Вариант 31 · № 4"
    ],
    [
     "m2",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c31v5",
   "11",
   "Предел с кубическим корнем в показателе",
   "31 · № 5",
   "Контрольная 2023",
   "Найди $\\lim_{x\\to0}\\left((1+\\ln(1-x))^{\\sqrt[3]{1+x}-1}+\\frac{2(1-\\cos x)}{3-x}\\right)^{1/(\\cosh(e^x-1)-\\cosh x)}$.",
   "Прологарифмируй предел. В основании квадратичные члены взаимно уничтожаются, поэтому сохрани кубические.",
   [
    [
     "m1",
     "Вариант 31 · № 5"
    ],
    [
     "m2",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c31v6",
   "11",
   "Правосторонний предел с двумя корнями",
   "31 · № 6",
   "Контрольная 2023",
   "Вычисли $\\lim_{x\\to0+}\\frac{\\sqrt{\\ln(1+x^2)}+\\sqrt[3]{6(\\arctan x-\\sin x)}}{\\cot x-1/\\sinh(\\arcsin x)}$.",
   "В первом корне используй $x>0$. У второго вынеси из-под кубического корня $-x^3$, затем раскрой оставшийся множитель.",
   [
    [
     "m1",
     "Вариант 31 · № 6"
    ],
    [
     "m2",
     "Ответы МФТИ"
    ]
   ]
  ],
  [
   "M",
   "c21v1",
   "9",
   "Степенная композиция",
   "21 · № 1",
   "Контрольная 2022",
   "Найди производную $\\left(\\frac{\\cosh(\\arcsin(\\cos x))}{\\cos x+\\tanh x}\\right)^{\\ln(\\cosh x)}$.",
   "Логарифмируй при положительном основании. При упрощении корня из квадрата синуса сохрани модуль.",
   [
    [
     "m3",
     "Вариант 21 · № 1"
    ]
   ]
  ],
  [
   "M",
   "c21v2",
   "9,10",
   "Параметрические производные с гиперболическими функциями",
   "21 · № 2",
   "Контрольная 2022",
   "Для $x=\\sinh t+t$, $y=(\\cosh t+1)^2$ вычисли две первые производные по x.",
   "После сокращения первая производная равна $2\\sinh t$. Для второй раздели её производную по t на $\\cosh t+1$.",
   [
    [
     "m3",
     "Вариант 21 · № 2"
    ]
   ]
  ],
  [
   "M",
   "c21v3",
   "10",
   "Четвёртый корень в знаменателе",
   "21 · № 3",
   "Контрольная 2022",
   "Получи производную порядка $n\\ge3$ от $(5x^2+3x+7)/\\sqrt[4]{2x+5}$.",
   "Возьми в качестве второго множителя $(2x+5)^{-1/4}$ и примени формулу Лейбница.",
   [
    [
     "m3",
     "Вариант 21 · № 3"
    ]
   ]
  ],
  [
   "M",
   "c21v4",
   "11",
   "Маклорен чётной рациональной функции",
   "21 · № 4",
   "Контрольная 2022",
   "Разложи в нуле $\\frac{5x^2-2}{(x^2+5)(x-2)(x+2)}$ до остатка $o(x^{2n+1})$.",
   "Подставь $t=x^2$. Представь дробь как $3/(t+5)+2/(t-4)$, затем выпиши два геометрических ряда.",
   [
    [
     "m3",
     "Вариант 21 · № 4"
    ]
   ]
  ],
  [
   "M",
   "c21v5",
   "11",
   "Частное с логарифмом и арксинусом",
   "21 · № 5",
   "Контрольная 2022",
   "Найди $\\lim_{x\\to0}\\frac{\\arcsin(x^2)(\\cosh x-1)+\\ln(1-5x^3)}{\\tan(\\sinh x)-\\arctan(\\tanh x)}$.",
   "В числителе ведущий член даёт логарифм. В знаменателе удержи обе композиции до третьей степени.",
   [
    [
     "m3",
     "Вариант 21 · № 5"
    ]
   ]
  ],
  [
   "M",
   "c21v6",
   "11",
   "Степенной предел с синусами квадрата",
   "21 · № 6",
   "Контрольная 2022",
   "Найди $\\lim_{x\\to0}\\left(\\frac{\\sin(x^2)}{\\sinh(x^2)}\\right)^{1/(\\ln(1+x^2+x^4)-\\tan(x^2))}$.",
   "Замени $x^2$ на t. Логарифм основания эквивалентен $-t^2/3$, знаменатель показателя эквивалентен $t^2/2$.",
   [
    [
     "m3",
     "Вариант 21 · № 6"
    ]
   ]
  ],
  [
   "P",
   "e20251A",
   "8,9",
   "Удар по паре шариков",
   "1А",
   "Экзамен 2025",
   "На гладком столе два шарика массы m связаны лёгким жёстким стержнем длины ℓ. Третий шарик такой же массы налетает поперёк стержня со скоростью v и прилипает к одному концу. Какая часть исходной энергии выделится в виде тепла?",
   "При ударе стержень передаёт только продольный импульс. Для поперечного движения столкнувшейся пары получи скорость v/2. В тепло уходит половина начальной энергии.",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 1А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20252A",
   "5,31",
   "Давление в полости кальмара",
   "2А",
   "Экзамен 2025",
   "Кальмар набирает воду массой в половину собственной и выбрасывает её с неизменной скоростью относительно себя. Он стартует из покоя и набирает 15 м/с. Оцени избыток давления внутри, если сопротивление мало.",
   "Формула Циолковского даёт u = 15/ln(1,5). Далее Δp ≈ ρu²/2. Для воды получается около 0,68 МПа.",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 2А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20253A",
   "15,18",
   "Обод внутри цилиндрического жёлоба",
   "3А",
   "Экзамен 2025",
   "Тонкий обод радиуса r катится без скольжения из стороны в сторону в поперечном сечении неподвижного жёлоба радиуса 3r. Найди период при малой амплитуде.",
   "Центр движется по дуге радиуса 2r. Вращательная и поступательная энергии равны. Период равен 4π√(r/g).",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 3А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20254A",
   "26,14",
   "Растяжение стержня в нижней точке",
   "4А",
   "Экзамен 2025",
   "Тонкий однородный стержень на идеальном концевом шарнире под своим весом удлинился на Δℓ. С какого угла к нижней вертикали его отпустить, чтобы внизу удлинение стало 2Δℓ? Деформации малы и квазистатичны, изгиб отсутствует.",
   "Из энергии найди ω внизу. Для сечения на расстоянии x от подвеса учти вес части за сечением и интеграл её центростремительного ускорения. Затем проинтегрируй деформацию по x.",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 4А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20255A",
   "28",
   "Два маяка и движущаяся ракета",
   "5А",
   "Экзамен 2025",
   "Ракета с собственной длиной ℓ₀ летит вдоль двух неподвижных маяков, разделённых расстоянием ℓ₀/2. Первый срабатывает у носа, второй у хвоста. В системе ракеты время между событиями вдвое больше лабораторного. События в обеих системах идут в указанном порядке. Найди скорость.",
   "В лаборатории длина ракеты ℓ₀/γ. Для времени используй Δt = (ℓ₀/2 + ℓ₀/γ)/v, затем преобразуй пару событий по Лоренцу.",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 5А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20256A",
   "16,9",
   "Наклонная ось квадратной пластины",
   "6А",
   "Экзамен 2025",
   "Через центр однородной квадратной пластинки со стороной a и массой m проходит ось под углом α к её плоскости, 0 < α < π/2. Вращение равномерное с угловой скоростью ω. Какой момент создают реакции подшипников?",
   "В главных осях моменты инерции равны ma²/12, ma²/12 и ma²/6. Модуль момента получи из векторного произведения ω и L.",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 6А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20251B",
   "8,9",
   "Шарик прилипает к концу стержня",
   "1Б",
   "Экзамен 2025",
   "Стержень массы m длиной ℓ неподвижен на гладком столе. Шарик массы m со скоростью v бьёт по концу под прямым углом к стержню и остаётся на нём. Сколько кинетической энергии останется?",
   "Общий центр масс смещён от середины на ℓ/4. Сохрани импульс и момент относительно общего центра. Сложи поступательную и вращательную части энергии.",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 1Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20252B",
   "5,31",
   "Водяная ракета в аудитории",
   "2Б",
   "Экзамен 2025",
   "Нужно поднять модель вертикально на 7 м. Вода и пустая модель весят одинаково, вода занимает малую долю резервуара и выбрасывается за короткое время при почти постоянном напоре. Какого минимального избыточного давления воздуха достаточно?",
   "Приравняй u ln 2 к √(2gh), затем используй u² = 2Δp/ρ. Получается около 143 кПа.",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 2Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20253B",
   "15,18",
   "Полый мяч на кривой поверхности",
   "3Б",
   "Экзамен 2025",
   "Тонкая сферическая оболочка радиуса r катится без скольжения в поперечном сечении цилиндрической выемки радиуса 1,5r. Каков период небольших отклонений от нижней точки?",
   "Возьми I = 2mr²/3 и радиус движения центра r/2. Получишь T = 2π√(5r/(6g)).",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 3Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20254B",
   "26,14",
   "Из сжатого состояния в растянутое",
   "4Б",
   "Экзамен 2025",
   "Однородный тонкий стержень стоит вертикально над концевым шарниром и под собственным весом укорочен на Δℓ₀. Его отпускают из почти верхнего положения без толчка. Найди удлинение при проходе через низ. Изгибом пренебреги, малые деформации считай квазистатическими.",
   "Изменение высоты центра масс равно длине стержня. Найди угловую скорость из энергии, затем проинтегрируй напряжение с учётом центростремительного ускорения всех элементов.",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 4Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20255B",
   "28",
   "Последовательное срабатывание детекторов",
   "5Б",
   "Экзамен 2025",
   "В лаборатории две частицы движутся вправо с одной скоростью на расстоянии 2ℓ друг от друга. Переднюю поглощает левый детектор, заднюю — правый, стоящий на ℓ правее. Время между поглощениями в общей системе частиц составляет 7/3 лабораторного. Найди скорость.",
   "В лаборатории Δt = 3ℓ/v, Δx = ℓ. Подставь эти данные в формулу преобразования времени и выбери корень с v < c.",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 5Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20256B",
   "16,9",
   "Реакции опор наклонного диска",
   "6Б",
   "Экзамен 2025",
   "Тонкий однородный диск с массой m и радиусом r вращается с угловой скоростью ω. Вал через центр составляет с плоскостью диска угол α. Подшипники разделены расстоянием b. Найди силы, создающие вращающуюся пару реакций.",
   "Вычти поперечный момент инерции из осевого. Модуль момента равен этой разности, умноженной на ω² sin α cos α. Для силы раздели его на b.",
   [
    [
     "p9.pdf",
     "Условия МФТИ · 6Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20241A",
   "31,24",
   "Истечение из вращающегося ведра",
   "1А",
   "Экзамен 2024",
   "У ведра радиус дна R. Оно с водой вращается вокруг вертикальной оси с угловой скоростью ω. Поверхность на оси находится на высоте H от дна. С какой радиальной скоростью вода выходит из маленького отверстия в стенке у дна?",
   "Подъём поверхности у края равен ω²R²/(2g). Выходную радиальную скорость найди по Торричелли с учётом этого подъёма.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 1А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20242A",
   "26,3",
   "Ускоренно поднимающийся стержень",
   "2А",
   "Экзамен 2024",
   "На оба торца вертикального цилиндрического стержня массы m действуют вверх равномерно распределённые силы по mg. Даны длина L, радиус r и модуль Юнга E. Найди изменение длины, запас упругой энергии и место нулевой деформации.",
   "Определи ускорение целого. В сопутствующей системе продольная сила линейно меняет знак на середине. Для удлинения интегрируй напряжение, для энергии — его квадрат.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 2А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20243A",
   "17",
   "Замедление велосипедного гироскопа",
   "3А",
   "Экзамен 2024",
   "Быстро вращающееся колесо массы m подвесили за конец горизонтальной оси. До центра масс расстояние x. Тормозящий момент во втулке постоянен и равен M. Сколько оборотов прецессии совершит ось до уменьшения собственной угловой скорости вдвое?",
   "Скорость прецессии приближённо равна mgx/L. Интегрируй с dL/dt = −M. Получится mgx ln 2/(2πM).",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 3А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20244A",
   "4,7",
   "Движутся крайние шарики",
   "4А",
   "Экзамен 2024",
   "На гладком столе три одинаковые точки A, B, C расположены на прямой и связаны двумя равными натянутыми лёгкими нерастяжимыми нитями AB и BC. Крайним одновременно придают одинаковые скорости v поперёк прямой в одну сторону. С какой относительной скоростью они встретятся?",
   "В момент встречи A и C скорости вдоль нитей у всех одинаковы. Вычти энергию движения центра масс. Остаток переходит в относительное движение крайних шариков.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 4А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20245A",
   "29",
   "Электрон на метровом участке",
   "5А",
   "Экзамен 2024",
   "Из покоя в однородном постоянном электрическом поле электрон за 5,8 нс проходит 1 м. Вычисли отношение его конечной кинетической энергии к энергии покоя.",
   "Используй p = Fτ и K = FL. Исключи F из связи полной энергии и импульса.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 5А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20246A",
   "19,14",
   "Подвешенная полусфера",
   "6А",
   "Экзамен 2024",
   "После разреза однородного шара массы M и радиуса R по диаметральной плоскости одну половину подвешивают за край среза. Найди малый период в плоскости, перпендикулярной срезу.",
   "Центр масс полушара лежит на расстоянии 3R/8 от среза. Вычисли расстояние до подвеса и момент относительно оси качания. Используй формулу физического маятника.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 6А",
     1
    ]
   ]
  ],
  [
   "P",
   "e20241B",
   "24,31",
   "Фонтан на краю ведра",
   "1Б",
   "Экзамен 2024",
   "У дна цилиндра радиуса R есть короткая трубка с выходом вверх. Вращение равномерное. Если на оси уровень воды H, а у края струя поднимается до 2H от дна, чему равна угловая скорость?",
   "В системе ведра полный напор у стенки равен H + ω²R²/(2g). Приравняй его к высоте фонтана.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 1Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20242B",
   "26",
   "Неравные нагрузки на торцы",
   "2Б",
   "Экзамен 2024",
   "Однородный стержень длиной L, радиусом r и массой m скользит без трения. На левый торец действует продольная сила F вправо, на правый — 2F вправо. Силы распределены равномерно. При модуле Юнга E найди удлинение, энергию деформации и сечение без напряжения.",
   "Полное ускорение равно 3F/m. Отсеки часть длины x слева и получи внутреннее усилие 3Fx/L − F. Для энергии интегрируй квадрат усилия.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 2Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20243B",
   "17",
   "Прецессия при разгоне двигателя",
   "3Б",
   "Экзамен 2024",
   "Гироскоп массы m подвешен за конец горизонтальной оси в x от центра масс. При быстром начальном вращении двигателя на ротор действует постоянный разгоняющий момент M. Во сколько раз вырастет скорость ротора за два оборота прецессии?",
   "Накопленный угол равен интегралу mgx/L по времени. Подставь dL = M dt и приравняй результат 4π.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 3Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20244B",
   "4,7",
   "Толчок центрального шарика",
   "4Б",
   "Экзамен 2024",
   "Три равные массы A, B, C на гладком столе составляют прямую цепочку с равными натянутыми нерастяжимыми невесомыми нитями. Средней массе B сообщают скорость v поперёк цепочки. Найди скорость A относительно C при их встрече.",
   "Перейди в систему центра масс. Ближе к встрече крайние массы сближаются симметрично. Свяжи их поперечные скорости с оставшейся энергией.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 4Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20245B",
   "29",
   "Средняя скорость при релятивистском разгоне",
   "5Б",
   "Экзамен 2024",
   "Электрон стартует из покоя в однородном постоянном электрическом поле. За 1 м кинетическая энергия возрастает до mc². Найди среднюю за этот путь скорость.",
   "Из E = 2mc² следует p = √3 mc. Отношение работы силы к импульсу даёт L/τ = c/√3.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 5Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20246B",
   "19,14",
   "Полуцилиндр на оси",
   "6Б",
   "Экзамен 2024",
   "Сплошной цилиндр массы M радиуса R разделили вдоль оси пополам. Половину закрепили на шарнире вдоль крайней образующей в плоскости разреза. Найди период малых отклонений поперёк этой плоскости.",
   "Найди центр масс полукруга. Он смещён от оси целого цилиндра на 4R/(3π). Перенеси момент инерции на образующую через ось центра масс.",
   [
    [
     "p10.pdf",
     "Условия МФТИ · 6Б",
     2
    ]
   ]
  ],
  [
   "P",
   "e20231A",
   "17",
   "Дрейф оси гирокомпаса",
   "1А",
   "Экзамен 2023",
   "Ротор в виде однородного цилиндра радиуса 10 см вращается с частотой 60 000 об/мин. Центр тяжести смещён от неподвижной точки примерно на 0,1 мкм. Оцени возможный поворот оси под действием тяжести за сутки.",
   "Оцени момент величиной mgδx и раздели на Iω. Переведи сутки в секунды, а обороты в минуту в радианы в секунду.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 1А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20232A",
   "24,25",
   "Невесомость на планете",
   "2А",
   "Экзамен 2023",
   "На экваторе тело весит на четверть меньше, чем у полюса. Аппарат едет по короткой плоской хорде экватора по ходу вращения планеты. Найди скорость относительно дороги, при которой пропадёт реакция опоры. Круговая скорость у поверхности 200 м/с.",
   "Из потери веса найди ΩR через первую космическую. В системе планеты учти центробежную силу и силу Кориолиса. Дорога локально прямая.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 2А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20233A",
   "15,14",
   "Катушка с тонкой втулкой",
   "3А",
   "Экзамен 2023",
   "Катушка массы m, радиуса R и момента инерции 0,4mR² катится по столу. Нить идёт вправо с нижней стороны втулки радиуса R/10, затем через идеальный блок к подвешенной массе m/2. Каково ускорение центра и какой нужен коэффициент трения для чистого качения?",
   "Свяжи ускорение груза с ускорением центра множителем 1 − r/R. Рассмотри поступательное движение катушки и моменты относительно её оси. Проверь ограничение на трение.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 3А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20234A",
   "29",
   "Рождение пары B-мезонов",
   "4А",
   "Экзамен 2023",
   "Встречные электрон и позитрон имеют энергии 7 и 4 ГэВ. Возможна ли аннигиляция в пару мезонов с энергией покоя по 5,37 ГэВ? Энергия покоя каждой исходной частицы 0,51 МэВ.",
   "Вычисли энергию в системе центра импульса. При сверхрелятивистском приближении она равна 2√(E₁E₂). Сравни с удвоенной энергией покоя мезона.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 4А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20235A",
   "31",
   "Вязкость нефти по показаниям Пито",
   "5А",
   "Экзамен 2023",
   "По прямой горизонтальной трубе ламинарно идёт 0,3 л/с нефти. Два приёмника полного давления отстоят вдоль потока на 1 м. Первый расположен на половине радиуса, второй на оси. Уровни в трубках одинаковы. Вычисли кинематическую вязкость.",
   "Архивная задача на вязкое течение. Совмести параболический профиль Пуазейля с равенством полных давлений. Радиус трубы исключается через расход.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 5А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20236A",
   "26,18",
   "Радиальные колебания тонкого цилиндра",
   "6А",
   "Экзамен 2023",
   "Тонкостенный цилиндр радиусом R₀ был равномерно сдавлен с боков. Давление мгновенно сняли. Какова угловая частота малых симметричных колебаний радиуса при скорости звука c в материале? Потерь нет, коэффициент Пуассона близок к нулю.",
   "Окружная деформация равна ΔR/R₀. Сравни упругую энергию оболочки и кинетическую энергию радиального движения.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 6А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20231B",
   "9,17",
   "Толчок космонавта и ось станции",
   "1Б",
   "Экзамен 2023",
   "В центре станции закреплён гироскоп с моментом инерции ротора 25 кг·м² при 5000 об/мин. Космонавт 65 кг отталкивается в 10 м от центра и приобретает 1 м/с относительно станции. Оцени наибольшее отклонение оси.",
   "Максимальный переданный момент импульса оцени как mRΔv. Сравни поперечное приращение с Iω.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 1Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20232B",
   "24,25",
   "Вес планетохода на экваторе",
   "2Б",
   "Экзамен 2023",
   "Вес неподвижного аппарата на экваторе составляет 8/9 полярного веса N₀. Он едет по короткой прямой хорде экватора против вращения. При какой скорости относительно дороги вес сравняется с N₀? Первая космическая скорость 240 м/с.",
   "Приравняй кориолисову поправку к центробежной. Скорость экваториальной точки планеты определи через долю потерянного веса.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 2Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20233B",
   "15,14",
   "Катушка с широкой втулкой",
   "3Б",
   "Экзамен 2023",
   "По столу катится катушка массы m и внешнего радиуса R с I = 0,5mR². Нить с нижней кромки втулки радиуса R/2 идёт вправо через неподвижный идеальный блок к грузу массы 0,9m. Найди ускорение груза и минимальный коэффициент трения для отсутствия скольжения.",
   "Скорость нити равна половине скорости оси катушки. Учти вращательную энергию, затем из уравнения сил найди трение покоя.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 3Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20234B",
   "29",
   "Максимальная масса продукта аннигиляции",
   "4Б",
   "Экзамен 2023",
   "Электрон с энергией 100 МэВ движется навстречу позитрону с энергией 4 ГэВ. Какую наибольшую энергию покоя может иметь каждая частица рождающейся пары частица–античастица? Для электрона и позитрона mc² = 0,51 МэВ.",
   "Переведи энергии в одинаковые единицы. Половина энергии в системе центра импульса даёт порог для одной частицы.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 4Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20235B",
   "31",
   "Расход по двум трубкам",
   "5Б",
   "Экзамен 2023",
   "Нефть движется ламинарно по горизонтальной трубе диаметром 0,5 м. На расстоянии D/4 от оси рядом стоят приёмники статического и полного давления. Перепад уровней 3 см. Найди расход в м³/с.",
   "Определи локальную скорость по перепаду уровней. Для ламинарной параболической эпюры на половине радиуса скорость составляет 3/4 максимальной.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 5Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20236B",
   "26,18",
   "Свободное сжатие кольца",
   "6Б",
   "Экзамен 2023",
   "Кольцо радиуса R₀ растянули равномерными радиальными силами в его плоскости и отпустили. Дана скорость звука c в материале. Найди период симметричного изменения радиуса для малых деформаций без потерь.",
   "При однородном изменении радиуса относительное удлинение равно ΔR/R₀. Приравняй коэффициенты энергий к коэффициентам гармонического осциллятора.",
   [
    [
     "p11.pdf",
     "Условия МФТИ · 6Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2023",
     4
    ]
   ]
  ],
  [
   "P",
   "e20221A",
   "25",
   "Разные наблюдатели у поворотного стола",
   "1А",
   "Экзамен 2022",
   "На гладком вращающемся диске без бортика лежит цветная метка, приклеенная к диску. Как выглядит её траектория для камеры на потолке и для камеры, прикреплённой к диску?",
   "Для первой камеры метка движется по окружности; для второй она покоится. В обеих системах описана одна и та же метка.",
   []
  ],
  [
   "P",
   "e20222A",
   "28,29",
   "Путь B⁺ до распада",
   "2А",
   "Экзамен 2022",
   "Для B⁺ энергия покоя 5,3 ГэВ, собственное время жизни 1,6·10⁻¹² с. Детектор различает события рождения и распада при расстоянии более 1 мм. Каков порог импульса в ГэВ/c по средней длине пробега?",
   "Запиши лабораторную длину как βγcτ₀ и вырази βγ через p/(mc).",
   [
    [
     "p13.pdf",
     "Условия МФТИ · 2А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2022",
     4
    ]
   ]
  ],
  [
   "P",
   "e20223A",
   "18,14",
   "Два шкива и пружина",
   "3А",
   "Экзамен 2022",
   "Два соосных шкива радиусов r и R соединены жёстко. Суммарная масса m, момент инерции I. Нити намотаны встречно. Нить на малом шкиве закреплена на потолке, на большом — связана с ним пружиной жёсткости k. Определи малый период вертикальных колебаний блока.",
   "При повороте на φ центр сдвигается на rφ, а пружина меняет длину на (R + r)φ. Для угловой координаты инерция равна I + mr².",
   [
    [
     "p13.pdf",
     "Условия МФТИ · 3А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2022",
     4
    ]
   ]
  ],
  [
   "P",
   "e20224A",
   "8,9",
   "Слипание двух полудисков",
   "4А",
   "Экзамен 2022",
   "Два равных однородных полудиска радиуса R на гладкой плоскости летят навстречу с одинаковыми по модулю скоростями. Прямые края обращены друг к другу и перпендикулярны движению. Поперечный сдвиг центров равен R. Какая доля энергии уйдёт в тепло при слипании?",
   "Сохрани момент относительно центра масс пары. Момент инерции удобно считать относительно центров исходных окружностей и учитывать поперечный сдвиг.",
   [
    [
     "p13.pdf",
     "Условия МФТИ · 4А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2022",
     4
    ]
   ]
  ],
  [
   "P",
   "e20225A",
   "31,4",
   "Сужающая насадка",
   "5А",
   "Экзамен 2022",
   "На горизонтальной трубе стоит коническая насадка. Входная площадь 10 см², выходная 5 см². Скорость выходящей воды 10 м/с. Найди избыток давления перед насадкой и силу на её креплении. Вязкостью пренебреги.",
   "Сначала используй сохранение расхода и уравнение Бернулли. Затем составь баланс продольного импульса жидкости, учитывая давление на входе.",
   [
    [
     "p13.pdf",
     "Условия МФТИ · 5А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2022",
     4
    ]
   ]
  ],
  [
   "P",
   "e20226A",
   "16,15",
   "Вращение двух сплошных шаров",
   "6А",
   "Экзамен 2022",
   "Два одинаковых однородных шара радиуса 1 см соединены в точке касания. Нижний катится без проскальзывания по горизонтали. Ось пары описывает конус вокруг вертикали через центр масс при cos θ = 1/5 и одновременно вращается вокруг себя. Определи установившуюся скорость прецессии Ω.",
   "Вырази собственное вращение через Ω из условия нулевой скорости контакта. Разложи момент импульса по главным осям и учти момент реакции опоры.",
   [
    [
     "p13.pdf",
     "Условия МФТИ · 6А",
     1
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2022",
     4
    ]
   ]
  ],
  [
   "P",
   "e20221B",
   "25",
   "Струя на вращающемся подносе",
   "1Б",
   "Экзамен 2022",
   "В опыте с вращающимся подносом струю фотографируют сверху. Что нужно отмечать на каждом кадре, чтобы сравнивать её форму при двух направлениях вращения?",
   "Отметь центр, текущее направление трубки и пересечение струи с одной и той же контрольной окружностью. Сравнивай знак угла при близких модулях угловой скорости.",
   []
  ],
  [
   "P",
   "e20222B",
   "28,29",
   "Пробег Bс⁻ в детекторе",
   "2Б",
   "Экзамен 2022",
   "Энергия покоя Bс⁻ составляет 6,3 ГэВ, собственное время жизни 4,6·10⁻¹³ с. Какой нужен импульс, чтобы средний путь до распада в лаборатории превышал 1 мм? Дай оценку в ГэВ/c.",
   "Свяжи расстояние с pτ₀/m. При переводе единиц удобно вычислить отношение L/(cτ₀).",
   [
    [
     "p13.pdf",
     "Условия МФТИ · 2Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2022",
     4
    ]
   ]
  ],
  [
   "P",
   "e20223B",
   "18,14",
   "Период по статическому растяжению",
   "3Б",
   "Экзамен 2022",
   "У двойного блока массы m радиусы r и 2r, момент инерции 3mr². Две нити намотаны навстречу. Малая закреплена сверху, большая подвешена к пружине, растянутой в равновесии на r/4. Найди период малых вертикальных колебаний.",
   "Вырази жёсткость через равновесие. Перемещение конца пружины по модулю втрое больше сдвига оси.",
   [
    [
     "p13.pdf",
     "Условия МФТИ · 3Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2022",
     4
    ]
   ]
  ],
  [
   "P",
   "e20224B",
   "8,9",
   "Неупругий удар кубиков",
   "4Б",
   "Экзамен 2022",
   "Два кубика с массами m и рёбрами a движутся навстречу на гладкой плоскости со скоростями v. Боковое смещение центров a/2, встречные грани параллельны и перпендикулярны скорости. После удара кубики сцепляются. Сколько выделилось тепла?",
   "Найди общий момент импульса относительно центра пары. Вычти из mv² кинетическую энергию вращения слипшихся кубиков.",
   [
    [
     "p13.pdf",
     "Условия МФТИ · 4Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2022",
     4
    ]
   ]
  ],
  [
   "P",
   "e20225B",
   "31,4",
   "Скорость струи и нагрузка на ствол",
   "5Б",
   "Экзамен 2022",
   "Диаметр горизонтального пожарного рукава 50 мм, диаметр выходного отверстия 13 мм. Манометр показывает избыток 4 атм. Найди скорость свободной струи и силу в креплении конического ствола для идеальной жидкости.",
   "Отношение скоростей обратно отношению площадей. После расчёта по Бернулли используй баланс потока импульса.",
   [
    [
     "p13.pdf",
     "Условия МФТИ · 5Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2022",
     4
    ]
   ]
  ],
  [
   "P",
   "e20226B",
   "16,15",
   "Две полые сферы в режиме прецессии",
   "6Б",
   "Экзамен 2022",
   "Тонкостенные одинаковые сферы радиуса 1 см спаяны в точке касания. Одна катится без скольжения по горизонтальной плоскости, вторая поднята. Ось центров под постоянным углом к вертикали прецессирует вокруг вертикали через центр масс. Найди наименьшую возможную Ω такого режима.",
   "Прими момент инерции оболочки 2mr²/3. Вырази Ω через наклон, используя условие качения и уравнение моментов, затем исследуй границу допустимых углов.",
   [
    [
     "p13.pdf",
     "Условия МФТИ · 6Б",
     2
    ],
    [
     "p12.pdf",
     "Ответы МФТИ · 2022",
     4
    ]
   ]
  ],
  [
   "P",
   "c20251A",
   "3",
   "Остановка иона",
   "1А",
   "Контрольная 2025",
   "Ядро углерода массы m влетает в среду со скоростью v₀. Тормозящая сила имеет модуль α/v². За какое время ядро остановится в этой модели?",
   "Раздели переменные в m dv/dt = −α/v². Получишь mv₀³/(3α).",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 1А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20252A",
   "9,14",
   "Прогулка по квадрату",
   "2А",
   "Контрольная 2025",
   "Квадратная однородная плита массы M свободно вращается на центральной вертикальной оси. Человек массы m с неподвижного старта обходит вписанную окружность по плите и останавливается. На какой угол повернётся плита?",
   "Сохрани нулевой момент импульса относительно оси. Полный угол обхода относительно плиты равен 2π.",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 2А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20253A",
   "5,11",
   "Вынужденная орбита на высоте R",
   "3А",
   "Контрольная 2025",
   "Аппарат летит по окружности радиуса 2R Земли со скоростью V₁, равной первой космической у поверхности. Скорость истечения относительно него V₁/2. Во сколько раз уменьшится масса за оборот?",
   "Тяга компенсирует разность между требуемым центростремительным ускорением и местной гравитацией. Проинтегрируй уравнение для ln m.",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 3А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20254A",
   "7,31",
   "Подъём плавающего шара",
   "4А",
   "Контрольная 2025",
   "Деревянная сфера диаметром 40 см погружена в воду наполовину. Найди наименьшую работу для полного извлечения из воды.",
   "При медленном подъёме вычитай из веса силу Архимеда для оставшегося под водой шарового сегмента.",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 4А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20255A",
   "8,14",
   "Два удара о стержень",
   "5А",
   "Контрольная 2025",
   "На гладком столе шайба упруго ударяет покоящийся однородный тонкий стержень поперёк в самый конец. Через пол-оборота второй конец догоняет точечную шайбу. Найди отношение массы стержня к массе шайбы.",
   "Условие повторной встречи связывает поступательные скорости шайбы и центра стержня. При первом ударе сохраняются энергия, импульс и момент.",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 5А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20256A",
   "1",
   "Винтовая траектория в трубе",
   "6А",
   "Контрольная 2025",
   "Точка на внутренней стенке вертикального гладкого цилиндра радиуса R стартует по горизонтали с v₀ = √(gR). Найди тангенциальное и нормальное ускорения и радиус кривизны, когда скорость достигнет 2v₀.",
   "Горизонтальная компонента скорости остаётся постоянной. Сложи вертикальное и радиальное ускорения векторно и спроецируй на скорость.",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 6А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20251B",
   "3",
   "Торможение нейтрона",
   "1Б",
   "Контрольная 2025",
   "В модели сопротивления F = α/v нейтрон массы m входит в вещество со скоростью v₀. Каково время до полной остановки?",
   "Умножь уравнение движения на v и проинтегрируй. Время равно mv₀²/(2α).",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 1Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20252B",
   "9,14",
   "Обход диска",
   "2Б",
   "Контрольная 2025",
   "Человек массы m с места проходит полный круг по краю первоначально неподвижного однородного диска массы M. Диск свободно вращается вокруг центральной вертикали. Найди его итоговый поворот.",
   "Запиши закон сохранения момента с абсолютной угловой скоростью человека. Диск вращается противоположно обходу.",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 2Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20253B",
   "5,11",
   "Круговая траектория при второй космической",
   "3Б",
   "Контрольная 2025",
   "Над поверхностью Земли аппарат идёт по окружности со скоростью V₂, равной второй космической. Двигатель непрерывно поддерживает орбиту при относительной скорости выброса V₂/2. Во сколько раз изменится масса за виток?",
   "Нужное центростремительное ускорение вдвое больше g. Направь дополнительную тягу к центру и найди время оборота.",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 3Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20254B",
   "7,31",
   "Вытащить бревно из воды",
   "4Б",
   "Контрольная 2025",
   "Однородный цилиндр длиной 1 м, диаметром 20 см плавает горизонтально в воде, погрузившись наполовину. Чему равна минимальная работа подъёма до полного выхода из воды?",
   "Вырази погружённый объём через площадь кругового сегмента или используй положение центра масс вытесненного полукруга.",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 4Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20255B",
   "8,14",
   "Второй удар о крест",
   "5Б",
   "Контрольная 2025",
   "На гладком столе крест из двух одинаковых однородных стержней с общим центром и углом 90° покоится. Точечная шайба упруго ударяет в конец одного стержня поперёк него. После четверти оборота конец второго вновь бьёт шайбу. Найди отношение массы шайбы к массе креста.",
   "Запиши импульс и вращательную энергию креста. Сравни координаты центра и шайбы в момент повторной встречи.",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 5Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20256B",
   "1",
   "Ускорение на цилиндре",
   "6Б",
   "Контрольная 2025",
   "По гладкой стенке вертикальной трубы радиуса R скользит точка со скоростью √(2gR) под углом 45° к вертикали. Определи модули нормального и касательного ускорений и радиус кривизны.",
   "Найди горизонтальную скорость и радиальное ускорение. Касательную составляющую даёт проекция силы тяжести.",
   [
    [
     "p3.pdf",
     "Условия МФТИ · 6Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20241A",
   "3",
   "Мяч с квадратичным сопротивлением",
   "1А",
   "Контрольная 2024",
   "Мяч отпустили из окна. При g = 9,8 м/с² и предельной скорости 9,8 м/с найди скорость спустя секунду. Сопротивление пропорционально v².",
   "Введи w = v/vₘ и раздели переменные. Решение имеет вид vₘ tanh(gt/vₘ).",
   [
    [
     "p4.pdf",
     "Условия МФТИ · 1А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20242A",
   "9,19",
   "Маятник с ударом в середину",
   "2А",
   "Контрольная 2024",
   "На метровом невесомом стержне, подвешенном за конец, грузы по 1 кг на расстояниях 0,5 и 1 м от оси. В верхнем застревает летящее горизонтально тело массы 1 г при 150 м/с. Найди угол подъёма.",
   "При ударе сохраняй момент импульса относительно шарнира. При подъёме используй сохранение механической энергии.",
   [
    [
     "p4.pdf",
     "Условия МФТИ · 2А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20243A",
   "8",
   "Угол разлёта при предельном рассеянии",
   "3А",
   "Контрольная 2024",
   "Тяжёлая частица упруго столкнулась с покоящейся лёгкой. В лабораторной системе тяжёлая отклонилась на максимальный угол αₘₐₓ. Какой угол образуют скорости после удара?",
   "Построй окружность скоростей и касательную из начала координат. Определи направление отдачи по хорде.",
   [
    [
     "p4.pdf",
     "Условия МФТИ · 3А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20244A",
   "11,13",
   "Наблюдатель в вагоне",
   "4А",
   "Контрольная 2024",
   "На столе вагона лежит шайба. Назови критерий инерциальности системы вагона и поясни, почему одной фотографии шайбы недостаточно.",
   "Свободное тело в ИСО движется равномерно и прямолинейно. Для проверки нужны наблюдения во времени и учёт трения и других воздействий.",
   []
  ],
  [
   "P",
   "c20245A",
   "5,4",
   "Ливень и частичный слив",
   "5А",
   "Контрольная 2024",
   "Тележка 300 г со скоростью 1 м/с попадает под вертикальный дождь. Площадь 0,1 м², плотность капель в воздухе 3 г/м³, скорость падения 10 м/с. Половина воды вытекает поперёк движения. Какой путь пройдёт тележка без трения до остановки?",
   "Входящий поток равен ρuS. В массу добавляется только половина, а горизонтальный импульс получает вся поступающая вода.",
   [
    [
     "p4.pdf",
     "Условия МФТИ · 5А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20246A",
   "1,3",
   "Длина плавного поворота",
   "6А",
   "Контрольная 2024",
   "Автомобиль едет со скоростью 108 км/ч по клотоиде от прямого участка. Кривизна растёт пропорционально длине пути. При коэффициенте сцепления 0,5 найди минимальную длину поворота на 30°.",
   "Угол поворота равен интегралу кривизны по длине. Ограничь максимальное нормальное ускорение на выходе.",
   [
    [
     "p4.pdf",
     "Условия МФТИ · 6А",
     1
    ]
   ]
  ],
  [
   "P",
   "c20241B",
   "3",
   "Три секунды свободного падения с сопротивлением",
   "1Б",
   "Контрольная 2024",
   "Прыжок начинается без скорости. В воздухе сопротивление квадратичное, предельная скорость 220 км/ч. Какова скорость через 3 с до открытия парашюта при g = 9,8 м/с²?",
   "Переведи предельную скорость в м/с и используй v = vₘ tanh(gt/vₘ).",
   [
    [
     "p4.pdf",
     "Условия МФТИ · 1Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20242B",
   "9,19",
   "Маятник с ударом по нижнему грузу",
   "2Б",
   "Контрольная 2024",
   "На лёгком метровом стержне с верхним шарниром закреплено по 1 кг в середине и внизу. В нижний груз горизонтально влетает и прилипает тело 1 г со скоростью 150 м/с. На какой угол отклонится система?",
   "Плечо импульса равно 1 м. Раздели расчёт на стадию удара и последующий подъём двух грузов.",
   [
    [
     "p4.pdf",
     "Условия МФТИ · 2Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20243B",
   "8",
   "Отдача под углом 45°",
   "3Б",
   "Контрольная 2024",
   "Частица m₁ упруго соударяется с покоящейся m₂. В лабораторной системе направление отдачи m₂ составляет 45° с исходной скоростью m₁. На какой угол отклонится m₁?",
   "Разложи импульс по двум осям и исключи модуль импульса отдачи через закон сохранения энергии.",
   [
    [
     "p4.pdf",
     "Условия МФТИ · 3Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20244B",
   "11,13",
   "Вращающаяся система и работа",
   "4Б",
   "Контрольная 2024",
   "Может ли сила Кориолиса сама по себе изменить кинетическую энергию точки относительно вращающегося диска?",
   "Нет. Её направление перпендикулярно относительной скорости, поэтому скалярное произведение силы на эту скорость равно нулю.",
   []
  ],
  [
   "P",
   "c20245B",
   "5,3",
   "Тележка под дождём с полным сливом",
   "5Б",
   "Контрольная 2024",
   "Тележка 150 г начинает движение со скоростью 1 м/с. Вся дождевая вода сливается поперёк. Коэффициент трения 0,01. Площадь 0,3 м², плотность капель 10 г/м³, вертикальная скорость 10 м/с. Когда тележка остановится?",
   "Вертикальная нагрузка включает удар капель. Вдоль рельсов учитывай трение и передачу горизонтального импульса воде.",
   [
    [
     "p4.pdf",
     "Условия МФТИ · 5Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20246B",
   "1,3",
   "Время поворота по клотоиде",
   "6Б",
   "Контрольная 2024",
   "Машина при 72 км/ч проходит поворот на 90° по кривой, где кривизна линейно растёт от нуля с пройденным путём. Коэффициент сцепления 0,5. Найди минимальное время поворота.",
   "Угловая скорость поворота траектории линейно возрастает. Её максимум ограничен условием vω ≤ μg.",
   [
    [
     "p4.pdf",
     "Условия МФТИ · 6Б",
     2
    ]
   ]
  ],
  [
   "P",
   "c20231A",
   "1,15",
   "Точка внутри катящегося диска",
   "1А",
   "Контрольная 2023",
   "Диск R катится без проскальзывания по прямой. Точка на расстоянии 3R/4 от оси проходит верхнее и нижнее положения. Найди оба радиуса кривизны.",
   "В крайних положениях скорость горизонтальна. Для радиуса кривизны используй квадрат скорости точки, делённый на её нормальное ускорение.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 1А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20232A",
   "5",
   "Максимум импульса ракеты",
   "2А",
   "Контрольная 2023",
   "Аппарат из покоя разгоняется прямолинейно в свободном пространстве. Начальная масса m₀, постоянный расход μ, скорость выброса относительно аппарата u. Какой путь пройден к максимуму импульса?",
   "Вырази импульс как mu ln(m₀/m), найди экстремум по m. Для пути интегрируй скорость с dt = −dm/μ.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 2А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20233A",
   "9,14",
   "Опрокидывание прямоугольной пластины",
   "3А",
   "Контрольная 2023",
   "Вертикальная пластина массы M толщиной d = 1 см и высотой 3d стоит на шарнире вдоль нижнего дальнего ребра. В центр горизонтально врезается пластилин массы M/10 и прилипает. При какой скорости пластина опрокинется? Трения нет, изменение инерции и центра масс мало.",
   "Сначала сохрани момент импульса относительно ребра. Найди барьер энергии для подъёма центра масс над шарниром.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 3А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20234A",
   "11,12",
   "Орбита касается Земли",
   "4А",
   "Контрольная 2023",
   "На круговой орбите R спутник получает добавочную скорость к центру Земли, равную по модулю круговой. При каком R новая орбита коснётся Земли радиуса Rз и через какое время? Сопротивления нет.",
   "Итоговая скорость равна местной второй космической. Найди параметр параболы из сохранённого момента импульса и вычисли время по секторной скорости.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 4А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20235A",
   "8",
   "Рассеяние кислорода на бериллии",
   "5А",
   "Контрольная 2023",
   "Ядро кислорода-16 с кинетической энергией 25 МэВ сталкивается с покоящимся бериллием-9. На возбуждение затрачено 6 МэВ. Каково наибольшее отклонение ядра кислорода?",
   "В системе центра масс уменьши доступную кинетическую энергию на 6 МэВ. Вернись в лабораторную систему и проведи касательную к окружности скоростей.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 5А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20236A",
   "8,14",
   "Удар по четверти окружности",
   "6А",
   "Контрольная 2023",
   "Однородная четверть тонкого обруча массой 2m покоится на гладком столе. В конец по радиусу от центра движется шарик m со скоростью v₀. Найди его скорость после упругого удара.",
   "Вычисли положение центра масс дуги и момент инерции относительно него. Учти и вращение, и перенос после удара.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 6А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20231B",
   "1,15",
   "Два конца скользящего стержня",
   "1Б",
   "Контрольная 2023",
   "На гладком столе концы стержня длиной L в один момент имеют противоположные поперечные скорости 3v и −v. Найди радиусы кривизны их траекторий.",
   "Скорость середины равна v, угловая скорость равна 4v/L. Центр масс движется равномерно, ускорения концов направлены к нему.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 1Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20232B",
   "5",
   "Максимум кинетической энергии ракеты",
   "2Б",
   "Контрольная 2023",
   "Ракета массы M₀ стартует из покоя в свободном пространстве при постоянном расходе μ и относительной скорости истечения u. Найди путь до максимума её кинетической энергии.",
   "Исследуй m ln²(M₀/m) и проинтегрируй скорость до найденного момента.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 2Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20233B",
   "9,14",
   "Опрокидывание круглой пластины",
   "3Б",
   "Контрольная 2023",
   "Цилиндрическая мишень массы M толщиной h = 1 см и диаметром 3h стоит вертикально на шарнире у нижнего края заднего основания. К центру прилипает пластилин M/10, двигавшийся горизонтально. Каков порог опрокидывания? Трения нет, сдвиг центра и добавку к инерции не учитывай.",
   "Перенеси поперечный момент инерции цилиндра к шарниру. После удара сравни энергию вращения с требуемым увеличением потенциальной энергии.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 3Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20234B",
   "11,12",
   "Параболический старт с полюса",
   "4Б",
   "Контрольная 2023",
   "С полюса Земли радиуса 6400 км спутник стартует со второй космической скоростью по касательной. Найди высоту и время первого пересечения плоскости экватора без сопротивления.",
   "В полярном уравнении параболы поставь угол π/2. Время вычисли по площади сектора и постоянной секторальной скорости.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 4Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20235B",
   "8",
   "Кислород и литий",
   "5Б",
   "Контрольная 2023",
   "Кислород-16 с энергией движения 23 МэВ сталкивается с неподвижным ядром лития-7. Возбуждение забирает 5 МэВ. Какова кинетическая энергия кислорода после рассеяния на предельный угол?",
   "В системе центра масс пересчитай радиус окружности скоростей после потерь. На предельном угле скорость направлена по касательной.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 5Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20236B",
   "8,14",
   "Удар по полукольцу",
   "6Б",
   "Контрольная 2023",
   "На гладком столе лежит однородная полукруглая проволока массы 4m. Шарик массы m со скоростью v₀ бьёт в её конец по радиусу к центру. Какова скорость шарика после упругого удара?",
   "Центр масс дуги отстоит от центра окружности на 2R/π. Вырази конечные поступательную и угловую скорости через импульс удара.",
   [
    [
     "p5.pdf",
     "Условия МФТИ · 6Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2023",
     1
    ]
   ]
  ],
  [
   "P",
   "c20221A",
   "1",
   "Кривизна фигуры Лиссажу",
   "1А",
   "Контрольная 2022",
   "На экране вертикальный эллипс с полуосями 1 и 4 см. Чему равны наименьший и наибольший радиусы кривизны траектории?",
   "Для эллипса с a ≤ b значения на вершинах равны a²/b и b²/a.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 1А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20222A",
   "7,26",
   "Разгрузка резинового шара",
   "2А",
   "Контрольная 2022",
   "Под массой 300 кг резиновый шар деформирован на 1 см. Реакция по модулю равна kξ в степени 3/2. Сколько работы нужно, чтобы медленно поднять центр на 1 см и снять деформацию?",
   "Определи k из равновесия. Из прироста гравитационной энергии вычти высвобождённую упругую.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 2А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20223A",
   "13",
   "Спутник с прежним периодом",
   "3А",
   "Контрольная 2022",
   "Период круговой орбиты 12 ч. Импульс двигателя добавляет 0,8 км/с. Под каким углом к скорости его направить для сохранения периода? У поверхности V₁ = 8 км/с и T₀ = 1,5 ч.",
   "Из третьего закона Кеплера найди начальную скорость. Равенство периодов требует равенства энергий и модулей скоростей в точке перехода.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 3А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20224A",
   "4,5",
   "Струя разгоняет тележку",
   "4А",
   "Контрольная 2022",
   "Горизонтальная струя плотности ρ, сечения S и скорости V бьёт по вертикальной стенке покоящейся тележки M. Вода теряет относительную горизонтальную скорость и стекает. Трения нет. Как меняется v(t)?",
   "За секунду до тележки доходит масса ρS(V − v). Умножь её на переданную воде разность скоростей.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 4А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20225A",
   "14,7",
   "Энергия падающего конуса",
   "5А",
   "Контрольная 2022",
   "Тонкая сосна моделируется прямым однородным конусом длиной 28 м и массой 1 т. Она падает из вертикали с опорой в центре основания. Без изгиба и сопротивления найди кинетическую энергию, когда продольная реакция исчезает.",
   "Центр масс на высоте H/4. Совмести закон энергии с проекцией уравнения движения центра масс на ось конуса.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 5А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20226A",
   "15",
   "Обруч с эксцентриситетом",
   "6А",
   "Контрольная 2022",
   "Тонкий обруч массой 1 кг радиуса 20 см имеет центр масс в R/2 от центра. Из неустойчивого равновесия он катится без скольжения. Найди максимальную скорость геометрического центра и в этот момент реакцию и трение.",
   "Вырази энергию через момент инерции относительно точки контакта. Учти центростремительное ускорение смещённого центра масс.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 6А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20221B",
   "1",
   "Верхняя точка эллипса",
   "1Б",
   "Контрольная 2022",
   "На осциллографе точка описывает эллипс с горизонтальной полуосью 1 см и вертикальной 3 см при 100 кГц. Каковы ускорение и радиус кривизны на вершине?",
   "Запиши координаты через синус и косинус с ω = 2πν. На вершине ускорение вертикально, скорость горизонтальна.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 1Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20222B",
   "7,26",
   "Нелинейная пружина",
   "2Б",
   "Контрольная 2022",
   "Масса 1 кг растягивает вертикальную пружину в покое на 10 см. Модуль силы равен kξ². Сколько внешней работы нужно, чтобы медленно удвоить удлинение?",
   "Проинтегрируй kξ² − mg от ξ₀ до 2ξ₀. Определи k из равновесия.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 2Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20223B",
   "13",
   "Круговая орбита с тем же периодом",
   "3Б",
   "Контрольная 2022",
   "С эллипса с большой полуосью a спутник переходит на окружность после добавления скорости u без изменения периода. Найди угол между u и исходной скоростью при известном GM.",
   "У окружности радиус равен a. В точке перехода модуль скорости не меняется. Построй равнобедренный треугольник скоростей.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 3Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20224B",
   "4,5",
   "Струя навстречу тележке",
   "4Б",
   "Контрольная 2022",
   "Тележке массы M на горизонтальных рельсах со скоростью v₀ навстречу бьёт вода плотности ρ, скорости V и сечения S. После неупругого удара поток стекает. Трения нет. Когда тележка развернётся?",
   "Пока тележка движется навстречу потоку, относительная скорость равна V + v. Интегрируй до v = 0.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 4Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20225B",
   "14,7",
   "Отрыв дерева от опоры",
   "5Б",
   "Контрольная 2022",
   "Тонкий однородный конус высоты 21 м свободно падает из вертикали, опираясь на центр основания. При нулевой продольной реакции он отрывается. Найди угловую скорость и скорость центра масс при отрыве. Изгиб и воздух не учитывай.",
   "Центр масс отстоит от основания на H/4. Найди инерцию тонкого конуса интегрированием по сечениям и используй сохранение энергии.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 5Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20226B",
   "15",
   "Шайба на обруче",
   "6Б",
   "Контрольная 2022",
   "К внутренней стороне однородного тонкого обруча радиуса 45 см и массы 100 г приклеена точечная шайба 100 г. Из верхнего неустойчивого положения начинается чистое качение. Определи максимальную скорость центра обруча, реакцию и трение в этот миг.",
   "Момент инерции системы складывается из вкладов обруча и шайбы. В нижней точке шайба мгновенно неподвижна.",
   [
    [
     "p7.pdf",
     "Условия МФТИ · 6Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2022",
     1
    ]
   ]
  ],
  [
   "P",
   "c20211A",
   "5,1",
   "Поворот за счёт выброса газа",
   "1А",
   "Контрольная 2021",
   "Ракета массы m₀ в пустоте имеет скорость v₀. Двигатель отбрасывает газ перпендикулярно пути со скоростью u относительно аппарата. Найди расход μ(t) для окружности радиуса R.",
   "Тяга нормальна к траектории, поэтому модуль скорости постоянен. Положи μu = mv₀²/R и μ = −dm/dt.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 1А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20212A",
   "9,7",
   "Шарик в полусфере",
   "2А",
   "Контрольная 2021",
   "На краю гладкой чаши в форме полусферы радиуса R шарик запускают горизонтально вдоль края при v₀ = √(2gR). Найди наибольшую глубину опускания от края.",
   "Сохрани вертикальный момент импульса и энергию. Радиус горизонтального сечения на глубине h равен √(R² − h²).",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 2А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20213A",
   "3",
   "Канат на двух опорах",
   "3А",
   "Контрольная 2021",
   "Канат делает 3,5 восьмёрки на столбах радиуса R с межосевым расстоянием 4R. При μ = 0,16 и нагрузке 1,1 кН найди удерживающую силу. Толщина и трение каната о себя малы.",
   "Найди угол контакта через общие внутренние касательные. Примени формулу Эйлера для гибкой нити к суммарному углу.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 3А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20214A",
   "3,7",
   "Воздушный шарик при подъёме",
   "4А",
   "Контрольная 2021",
   "Шарик с воздухом падает с предельной скоростью 1,2 м/с, оболочка составляет четверть полной массы. Его бросили вверх со скоростью 12 м/с. Найди максимальный подъём при квадратичном сопротивлении.",
   "Архимедова сила компенсирует вес наполнителя. Найди коэффициент сопротивления из предельной скорости. Замени dv/dt на v dv/dh.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 4А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20215A",
   "13,4",
   "Равные осколки кометы",
   "5А",
   "Контрольная 2021",
   "В перигелии в 2 а.е. от Солнца скорость кометы равна √3/2 орбитальной скорости Земли. Она делится на равные части, большие полуоси их орбит 3 и 9 а.е. Найди угол разлёта.",
   "Вычисли скорости по формуле энергии эллипса. Примени теорему косинусов к векторной сумме импульсов.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 5А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20216A",
   "1",
   "Минимальный радиус кривизны на клине",
   "6А",
   "Контрольная 2021",
   "Массивный клин с наклоном 30° движется против острия со скоростью 10 м/с. Шайба из покоя относительно него свободно съезжает без трения. Найди минимальный радиус кривизны её лабораторной траектории при g = 10 м/с².",
   "Ускорение постоянно вдоль склона. Минимальная скорость достигается при её перпендикулярности ускорению.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 6А",
     1
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20211B",
   "5,3",
   "Платформа с постоянным ускорением",
   "1Б",
   "Контрольная 2021",
   "Платформа начальной массы m₀ разгоняется по горизонтали с постоянным ускорением a. Трение скольжения задаётся коэффициентом k. Газ выбрасывается назад со скоростью u относительно платформы. Определи расход μ(t).",
   "Тяга должна равняться m(a + kg). Заменив расход на −dm/dt, реши уравнение для массы.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 1Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20212B",
   "9,7",
   "Движение в параболоиде",
   "2Б",
   "Контрольная 2021",
   "С верхнего края гладкой чаши высоты H в форме параболоида вращения шарик запускают по горизонтальной касательной со скоростью v₀. Найди минимальную высоту над дном и наибольшую скорость, при которой он останется внутри.",
   "Используй пропорциональность квадрата радиуса сечения высоте. Из энергии и вертикального момента получи уравнение для точки поворота.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 2Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20213B",
   "3",
   "Трение каната и столбов",
   "3Б",
   "Контрольная 2021",
   "На двух столбах радиуса R с расстоянием между осями 4R/√3 канат образует три восьмёрки. Сила уменьшается в 20 раз. Определи μ, пренебрегая толщиной и трением между участками каната.",
   "Через геометрию внутренних касательных найди общий угол контакта φ. В предельном случае μ = ln 20/φ.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 3Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20214B",
   "3",
   "Шарик с нейтральной плавучестью",
   "4Б",
   "Контрольная 2021",
   "У шарика с воздухом предельная скорость падения 1,6 м/с, оболочка составляет треть полной массы. После замены части воздуха гелием плавучесть нейтральна, размер прежний. Какой путь пройдёт шарик по горизонтали при падении скорости от 16 до 0,16 м/с? Сопротивление квадратичное.",
   "Определи сопротивление по первому опыту. В новом состоянии масса равна массе вытесненного воздуха. Переходи от времени к координате.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 4Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20215B",
   "13,4",
   "Комета с периодом 27 лет",
   "5Б",
   "Контрольная 2021",
   "В перигелии при r = 2 а.е. комета с периодом 27 лет распадается в своей орбитальной плоскости. Массы частей относятся как 5 к 1. Лёгкая часть переходит на круг, тяжёлая — на эллипс. Найди полуось эллипса и направления обоих движений.",
   "Проверь оба направления касательной для лёгкой части. Сохрани импульс и исключи вариант, при котором тяжёлая часть не остаётся на эллипсе.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 5Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ],
  [
   "P",
   "c20216B",
   "1",
   "Разворот шайбы на клине",
   "6Б",
   "Контрольная 2021",
   "Шайба начинает без трения скользить из покоя относительно клина 30°. Массивный клин движется горизонтально против острия при 10 м/с. Найди радиус кривизны пути шайбы в момент изменения знака её горизонтальной скорости. g = 10 м/с².",
   "Найди момент нулевой горизонтальной скорости. В этот момент горизонтальная компонента ускорения целиком нормальная.",
   [
    [
     "p8.pdf",
     "Условия МФТИ · 6Б",
     2
    ],
    [
     "p6.pdf",
     "Ответы МФТИ · 2021",
     2
    ]
   ]
  ]
 ]
}

// Учебные формулировки по пунктам программ МФТИ на осень 2026/27.
const syllabi5={
M:[
['Грани множества и мощность числовых множеств','Как устроены действительные числа? Докажи существование и единственность точных граней для непустого множества при соответствующем ограничении. Сопоставь мощности ℚ и ℝ. Покажи, как перечислить рациональные числа и почему диагональный аргумент исключает перечисление действительных.',[1]],
['Последовательности и число e','Сформулируй определение предела и теорему Кантора о вложенных отрезках. Покажи единственность предела, переход в неравенствах и правила арифметики. Выведи сходимость монотонной ограниченной последовательности и примени её к числу e. Сравни бесконечно малые и бесконечно большие последовательности и перечисли их свойства.',[2,3]],
['Частичные пределы и критерий Коши','Как выделяют подпоследовательность? Дай определение частичного предела. Докажи теорему Больцано — Вейерштрасса и докажи в обе стороны критерий Коши для последовательностей с конечным пределом.',[4]],
['Предел функции в точке','Переведи определение через окрестности на язык последовательностей и обратно. Разбери свойства пределов, критерий Коши для конечного предела и условия предельного перехода в композиции. Почему у монотонной функции существуют односторонние пределы?',[5]],
['Непрерывность в точке и разрывы','Определи непрерывность, в том числе справа и слева. Выведи свойства непрерывных функций и правило для композиции. Когда предел можно внести под знак функции? Различи виды разрывов и выясни, какие возможны при монотонности.',[6]],
['Что даёт непрерывность на отрезке','Докажи ограниченность и достижение минимума и максимума. Обоснуй принятие всех промежуточных значений. При каких условиях существует непрерывная обратная функция?',[7]],
['Элементарные функции и второй замечательный предел','Введи экспоненту, показательную и степенную функции, логарифм. Разбери их свойства. Объясни непрерывность элементарных функций и сформулируй второй замечательный предел.',[8],'Дымарский, Знаменская и Скубачевский допускают определения и свойства первых четырёх функций без доказательств. У Дымарского и Скубачевского также можно опустить доказательства непрерывности и второго замечательного предела.'],
['Первая производная и дифференциал','Свяжи производную, в том числе одностороннюю, с непрерывностью и дифференцируемостью в точке. Объясни геометрический смысл производной и дифференциала. Выведи правила для суммы, произведения, частного, композиции и обратной функции. Вспомни производные элементарных функций, замену переменной в дифференциале и параметрическое задание.',[9]],
['Высшие производные и второй дифференциал','Определи производную порядка n, докажи формулу Лейбница для произведения. Выпиши второй дифференциал и покажи на замене аргумента, почему его форма меняется.',[10]],
['Теоремы о среднем, Тейлор и правило Лопиталя','Начни с необходимого условия Ферма. Сравни гипотезы теорем Ролля, Лагранжа и Коши. Выведи разложения Тейлора с остатками Пеано и Лагранжа и приведи стандартные примеры. Разбери случаи 0/0 и ∞/∞ в правиле Лопиталя. Вспомни свойство промежуточных значений производной.',[11],'Следствия теоремы Лагранжа нужны у Дымарского и Знаменской, теорема Дарбу — у Дымарского и Редкозубовой. Дымарский требует доказательство для 0/0 лишь в конечной точке. Для ∞/∞ у Дымарского и Скубачевского доказательство можно опустить.'],
['Исследование функции по производным','Сформулируй необходимые и достаточные условия монотонности. Как распознать экстремум по первой, второй и старшим производным? Разбери выпуклость и перегиб, объясни поиск асимптот.',[12],'Знаменская включает необходимые и достаточные условия выпуклости и перегиба. Дымарский включает теорему о касательной к графику выпуклой функции.'],
['Равномерная непрерывность на отрезке','Чем отличается выбор δ при обычной и равномерной непрерывности? Докажи, что для функции, непрерывной на замкнутом ограниченном отрезке, δ можно выбрать сразу для всех его точек.',[7]],
['Кривые, длина дуги и кривизна','Сравни плоскую и пространственную кривые. Сформулируй аналог теоремы Лагранжа для векторной функции. Определи гладкость, касательную и допустимую перепараметризацию. Выведи формулу длины, продифференцируй переменную длину дуги и перейди к натуральному параметру. Вычисли кривизну разными способами и построй сопровождающий трёхгранник.',[13],'Формулы Френе включены у Знаменской и Редкозубовой.']
],
P:[
['Кинематика на плоской кривой','Разложи ускорение по касательной и нормали. Как из скорости и нормальной компоненты восстановить радиус кривизны?',[1]],
['Инерциальные системы и закон инерции','Сформулируй первый закон Ньютона. По каким признакам различают инерциальный и ускоренный отсчёт? Выпиши переход Галилея для координат и времени.',[2]],
['Начальные условия и задача двух тел','Чем задаётся классическое состояние частицы? Запиши второй закон Ньютона как дифференциальное уравнение, задай начальные данные. Сведи относительное движение двух тел к движению частицы с приведённой массой.',[3]],
['Система частиц и импульс','Используй третий закон Ньютона, чтобы получить баланс импульса. Определи центр масс и докажи теорему о его движении. Когда полный импульс постоянен?',[4]],
['Переменная масса и реактивная тяга','Выведи уравнение Мещерского из баланса импульса, выдели реактивную силу и получи формулу Циолковского. Уточни, в какой системе задана скорость истечения.',[5]],
['Кинетическая энергия в разных системах','Запиши энергию движения системы частиц при смене системы отсчёта. Выдели энергию центра масс и докажи теорему Кёнига.',[6]],
['Работа, мощность и энергия','Дай определения работы и мощности. Как распознать консервативную силу и получить её из потенциала? Различи условия сохранения механической энергии и общий закон сохранения энергии.',[7]],
['Удары и порог реакции','Построй диаграммы скоростей и импульсов для упругого и неупругого ударов. Найди предельный угол рассеяния на покоящейся мишени и объясни происхождение энергетического порога реакции.',[8]],
['Момент импульса и его сохранение','Для системы частиц задай момент импульса относительно точки, затем оси. Выведи уравнение моментов и укажи условия сохранения вектора и его проекции.',[9]],
['Центральное поле и законы Кеплера','Свяжи постоянство секторальной скорости с моментом импульса. Сформулируй законы Кеплера, определи тип орбиты по энергии. Когда движение ограничено? Получи обе космические скорости.',[11,10]],
['Параметры эллиптической орбиты','Как найти большую и малую полуоси и период обращения, зная энергию и момент импульса? Проверь ответ на круговой орбите.',[13,12]],
['Тело с закреплённой осью','Запиши динамику вращения и вычисли момент инерции для примера. Выведи теорему Гюйгенса — Штейнера и укажи требования к осям.',[14]],
['Плоское движение и качение','Найди мгновенную ось, выпиши условие отсутствия проскальзывания и рассчитай скатывание осесимметричного тела по уклону.',[15]],
['Тензор и эллипсоид инерции','Вырази момент импульса через угловую скорость. Как находят главные оси и строят эллипсоид инерции? Когда оба вектора параллельны?',[16]],
['Гироскоп и прецессия','Сравни свободное движение оси гироскопа и регулярную прецессию под внешним моментом. Получи приближённую угловую скорость и оговори применимость приближения.',[17]],
['Гармонический осциллятор','Приведи механические примеры свободных гармонических колебаний. Реши уравнение движения и нарисуй траектории на фазовой плоскости.',[18]],
['Физический маятник','Выведи уравнение движения и малый период. Определи приведённую длину и центр качания. Объясни, почему работает оборотный маятник Гюйгенса.',[19]],
['Вязкое трение и затухание','Реши уравнение осциллятора с линейным сопротивлением. Свяжи коэффициент затухания с логарифмическим декрементом и добротностью. Как меняется фазовый портрет?',[20]],
['Параметрическое возбуждение','Объясни раскачивание качелей с точки зрения изменения параметров осциллятора. Как выбрать фазу и частоту действий, чтобы энергия росла?',[21]],
['Внешняя гармоническая сила и резонанс','Найди установившийся отклик на синусоидальное воздействие. Изобрази зависимость амплитуды от частоты и объясни роль затухания при резонансе.',[22]],
['Переход в движущуюся систему','Выведи правила пересчёта скорости и ускорения при переносе и вращении системы. Какие силы инерции появятся в уравнении движения?',[23]],
['Переносная инерция и невесомость','Сопоставь случаи ускоренного поступательного движения и равномерного вращения. Найди центробежную силу, приведи примеры и запиши потенциалы сил инерции там, где они существуют. Как возникает невесомость?',[24]],
['Кориолисово ускорение на Земле','Определи направление силы Кориолиса. Объясни геофизические следствия, вращение плоскости колебаний маятника Фуко и отклонение свободно падающего тела от отвеса.',[25]],
['Деформации и упругая энергия','Различи упругое и пластическое поведение, нормальные и касательные напряжения. Примени закон Гука к одноосному и всестороннему сжатию и сдвигу. Введи модуль Юнга, коэффициент Пуассона и модуль сдвига. Найди энергию деформации на единицу объёма.',[26]],
['Волны в стержне','Выведи скорость продольного упругого возмущения. Свяжи длину волны, волновое число и фазовую скорость. Как из бегущих волн получить стоячую и какие нужны граничные условия?',[27]],
['Идеальная жидкость и истечение','Сформулируй предпосылки уравнения Бернулли для установившегося ламинарного потока. Выведи из него скорость истечения по Торричелли.',[31]],
['Кинематика СТО','От постулатов относительности перейди к преобразованиям Лоренца и докажи неизменность интервала. Разбери собственное время, замедление часов, сокращение длины и относительность одновременности. Выведи правило сложения скоростей.',[28]],
['Релятивистская динамика','Свяжи импульс с полной энергией и выдели энергию покоя и кинетическую часть. Используй инвариант при столкновении. Реши задачу о движении под постоянной силой.',[29]],
['Доплеровский сдвиг частоты','Выведи частоту, которую измерит движущийся наблюдатель. Сопоставь классический и релятивистский случаи, проверь предел малых скоростей.',[30]]
],G:[
['Векторы и базис','Перейди от направленных отрезков к векторам. Свяжи линейную зависимость с коллинеарностью и компланарностью. Построй базис и выполни линейные операции в координатах.'],
['Замена координат','Сравни произвольный декартов и ортонормированный реперы. Выведи матрицу перехода и её основное свойство, запиши смену координат вектора и точки. Рассмотри два прямоугольных репера на плоскости.'],
['Скалярное произведение','Выведи свойства произведения и формулу проекции. Найди угол и расстояние в произвольном и ортонормированном базисах.',null,'Матрица Грама требуется у всех, кроме Подлипского.'],
['Ориентация и произведения векторов','Как задаётся ориентация плоскости и пространства? Объясни координатный и геометрический смысл векторного и смешанного произведений. Дай критерии коллинеарности и компланарности. Докажи формулу двойного векторного произведения и построй взаимный базис.'],
['Порядок алгебраического уравнения','Определи алгебраические кривые и поверхности. Почему смена декартова репера сохраняет их порядок?'],
['Прямые','Запиши уравнения прямой в векторной и координатной формах для двух и трёх измерений. Получи критерии совпадения, параллельности и ортогональности. Вычисли расстояния от точки до прямой и между пространственными прямыми.',null,'Пучок прямых на плоскости включён у всех, кроме Степанова и Терёшина.'],
['Плоскости и прямые в пространстве','Запиши плоскость несколькими способами. Исследуй расположение плоскостей, прямой и плоскости. Представь прямую пересечением плоскостей. Выведи расстояние от точки до плоскости и между параллельными плоскостями.',null,'Общий перпендикуляр скрещивающихся прямых нужен у Бурмистрова и Степанова. Связка и пучок плоскостей — у Бурмистрова.'],
['Классификация кривых второго порядка','Приведи общее квадратное уравнение на плоскости к каноническому виду. Определи центр и различи центральные и нецентральные случаи.'],
['Конические сечения','Сравни геометрические свойства эллипса, параболы и гиперболы. Получи касательные к каждой кривой.',null,'Полярные уравнения этих кривых нужны у Бурмистрова и Терёшина.'],
['Диаметры и асимптотические направления','Для произвольной коники найди асимптотические направления и выведи уравнение диаметра по заданному направлению хорд.',null,'Весь пункт исключён у Бурмистрова, Степанова и Терёшина.'],
['Квадрики и поверхности вращения','Разбери построение поверхности вращения. Сравни сечения и прямолинейные образующие у эллипсоида, гиперболоидов, параболоидов и квадратичного конуса.',null,'Общие цилиндрические и конические поверхности требуются у всех, кроме Бурмистрова и Терёшина.'],
['Отображения плоскости','Определи преобразование, композицию и взаимную однозначность. Когда есть обратное отображение? Запиши линейное преобразование координатами.'],
['Аффинные и ортогональные преобразования','Объясни, как определитель кодирует изменение площади и ориентации. Дай аффинную классификацию коник. Перечисли свойства ортогонального оператора. Представь аффинное преобразование через ортогональное и два сжатия.',null,'Группу преобразований рассматривают все, кроме Бурмистрова. Инвариантные направления линейного оператора нужны у Терёшина.'],
['Матрицы','Выполни матричные операции, объясни элементарные преобразования и найди обратную матрицу.'],
['Определители','Сформулируй определение и свойства детерминанта, определи миноры и дополнения. Выведи формулу для произведения матриц, критерий обратимости и элементы обратной матрицы. Примени правило Крамера.']
]}
const major5=c=>c==='P'||c==='M'?'current':'tickets'
const official5=(url,title)=>`<a class="btn outline live-source" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(title)}${I('jumpGeo',15)}</a>`
const pdf5=(key,title,pg=1)=>official5(edition5.sources[key]+'#page='+pg,title)
const officialProgram5=(c,n=1)=>['M','G'].includes(c)?'<button type="button" class="btn outline" data-ticket-book="Programme-'+c+'" data-pdf-page="'+(currentTickets[c]?.[n]?.programPage||Number(currentTickets[c]?.[n]?.program?.split('#page=')[1])||1)+'">Программа МФТИ · PDF, без сети</button>':pdf5(edition5.syllabus[c],'Программа МФТИ · PDF',n>21?2:1)
const choice5=()=>official5('https://mipt.ru/institute-departments/kafedra-obshchey-fiziki/question','Правила МФТИ')
const diskLink5=(n,title)=>official5('https://disk.yandex.ru/d/SOFt0CVHCrcjhg/'+['1 Семестр',...A5.docs[n].path.split('/')].map(encodeURIComponent).join('/'),title)
const tab5=(c,k)=>k==='tickets'&&major5(c)==='current'?(c==='M'?'Билеты из архива':'Вопросы 2022/23'):k==='tickets'&&c==='G'?'Вопросы программы 2026/27':setTitle[k]
const note5=x=>x.note?'<p class="live-note">'+esc(x.note)+'</p>':''
function formatted5(text){
 return text.split('$').map((part,i)=>i%2?'<span class="paper-formula">'+math(part)+'</span>':esc(part)).join('')
}
function material26(c){
 if(c==='E')return ''
 const links=[officialProgram5(c)]
 if(c==='G')links.push('<button type="button" class="btn outline" data-ticket-book="G" data-pdf-page="1">Беклемишев · учебник PDF</button>')
 if(c==='M')links.push(diskLink5(342,'Конспект · январь 2026'),official5('https://mipt.ru/institute-departments/kafedra-vysshey-matematiki/ekzameny','Экзамены МФТИ'))
 if(c==='P')links.push(choice5(),official5('https://mipt.ru/institute-departments/kafedra-obshchey-fiziki/1-semestr/exams','Архив кафедры'))
 const half=c==='P'?fold5('Полусеместровые контрольные МФТИ · 2021–2025','<div class="b-docs">'+[3,4,5,7,8].map((v,i)=>pdf5('p'+v+'.pdf','Осень '+(2025-i))).join('')+pdf5('p6.pdf','Ответы · 2021–2023')+'</div>'):''
 return '<h3>МФТИ · 2026/27</h3><div class="b-docs">'+links.join('')+'</div>'+half
}
function add26(){
 for(const c of ['M','P','G']){
  syllabi5[c].forEach(([title,prompt,topics,note],i)=>{
   const n=i+1,q=c==='G'&&Q[i],d=currentTickets[c]?.[n],extra=!!d?.extra||(c==='G'&&n===10)
   if(c==='M'&&currentTickets.M?.[n]){const canonical=currentTickets.M[n];title=canonical.title;prompt=canonical.prompt;note=canonical.streamNote||''}
   reg(c,major5(c),n,d?.title||title,(c==='M'?'Пункт ':'Вопрос ')+n,(topics||[n]).map(t=>c+t),{current:true,extra,prompt:d?.prompt||prompt,note:extra?'Доп. для потока Д. А. Терёшина':note,search:[d?.prompt||prompt,note,q?.title,q?.question,extra?'дополнительно Терёшин':''].join(' '),...(['M','G'].includes(c)?{url:currentPath(c,n)}:{})})
  })
 }
 const verifiedM=JSON.parse(document.getElementById('basis-analysis-papers')?.textContent||'null')
 const papers=Array.isArray(verifiedM)&&verifiedM.length?[...verifiedM,...edition5.papers.filter(r=>r[0]!=='M')]:edition5.papers
 for(const [c,id,ids,title,label,group,statement0,hint0,sources,graph] of papers){
  const verified=c==='P'?physPapers41[id]:null,statement=verified?.statement||statement0,hint=verified?.hint||hint0
  if(c==='P'&&physPapers41[id]?.replace){
   const key='neutral-'+id
   reg(c,'tasks',key,title,'Тренировочная',ids.split(',').map(n=>c+n),{paper:true,paperKey:id,group:'Тренировочные · самостоятельные',statement,hint,sources:[],search:'Тренировочная '+statement})
   // Keep links to saved positions working, but do not assign their former grades/drafts to different questions.
   byId5[c+'-tasks-'+id]=byId5[c+'-tasks-'+key]
   continue
  }
  const duplicate=c==='M'&&id==='41v6'
  reg(c,'tasks',id,title,label,ids.split(',').map(n=>c+n),{paper:true,group:c==='P'&&/^e202[23]/.test(id)?'Экзаменационная контрольная '+id.slice(1,5):group,statement,hint,sources,graph,duplicate,second:duplicate?'Также встречается в варианте 21, № 7 за 2022/23 год.':'',search:group+' '+statement+(duplicate?' 2023 21 7':'')})
 }
}
function currentG5(i){
 const x=byId5['G-tickets-'+i]
 return '<section class="current-g"><strong>МФТИ · 2026/27</strong><p>'+esc(x.prompt)+'</p>'+note5(x)+officialProgram5('G',i)+'</section>'
}
function physicsVariants5(){
 return [['Письменные экзамены','exam',[2025,2024]],['Экзаменационные контрольные','exam',[2023,2022]],['Контрольные','test',[2025,2024,2023,2022,2021]]].map(([title,id,years])=>'<h3>'+title+'</h3><div class="v5-list">'+years.map(y=>'<div><b>'+y+'</b>'+['A','B'].map(a=>link('physics/tasks/'+id+y+a,'Вариант '+(a==='A'?'А':'Б'),'','b-text')).join('')+'</div>').join('')+'</div>').join('')
}
window.physicsVariants5=physicsVariants5
window.sources26=()=>'<h3>Программы ФАКТ · осень 2026/27</h3><p>В карточках даны учебные формулировки и подсказки Basis. Точные требования и условия открываются на сайтах кафедр. Пары для репетиции матанализа составляются случайно. Фотография 20 билетов хранится отдельно в архиве.</p><div class="b-docs">'+['M','P','G'].map(c=>pdf5(edition5.syllabus[c],course5[c].short)).join('')+'</div><p>21 декабря 2026 года сверены названия и пути 437 файлов первого семестра Диска ФАКИ. У 83 документов страницы включены в сайт, 354 открываются по ссылке. Содержимое проверялось выборочно.</p><div class="b-docs">'+official5('https://disk.yandex.ru/d/SOFt0CVHCrcjhg/1%20Семестр','Диск ФАКИ')+official5('https://mipt.ru/institute-departments/kafedra-vysshey-matematiki/ekzameny','Кафедра высшей математики')+official5('https://mipt.ru/institute-departments/kafedra-obshchey-fiziki/1-semestr/exams','Кафедра общей физики')+'</div>'
window.point26=id=>catalogue.filter(x=>x.current&&x.topics.includes(id)).map(x=>'<h3>Программа 2026/27 · '+link(x.url,x.label,'','b-text')+'</h3><p>'+esc(x.prompt)+'</p>'+note5(x)).join('')


// One catalogue built from the original records; syllabus numbering is independent of topic IDs.
const course5={
 M:{url:'analysis',title:'Математический анализ',short:'Матанализ',icon:'analysis',docs:[[125,'Фото 20 билетов'],[126,'Программа 2022/23'],[127,'Теоретический минимум'],[123,'Письменный экзамен'],[308,'Рукописные ответы'],[343,'Печатные ответы']]},
 P:{url:'physics',title:'Физика',short:'Физика',icon:'orb',docs:[[179,'Программа 2022/23'],[180,'Вопросы по выбору'],[362,'Рукописные ответы']]},
 G:{url:'geometry',title:'Аналитическая геометрия',short:'Геометрия',icon:'logo',docs:[[79,'Программа 2022/23'],[211,'Примеры задач'],[212,'Консультация'],[256,'Рукописные ответы'],[78,'Дополнительные вопросы']]},
 E:{url:'english',title:'Английский язык',short:'Английский',icon:'talk',docs:[]}
}
const courses5=Object.keys(course5),pickCourse=k=>courses5.find(c=>course5[c].url===k)
const topic5=id=>B4.db.find(r=>r.id===id)
@@reader@@
const byId5={},A5=B4.archive, catalogue=[]
const reg=(c,kind,id,title,label,topics=[],extra={})=>{
 const uid=c+'-'+kind+'-'+id
 const item={uid,c,kind,id,title,label,topics,...extra}
 item.url=extra.url||'work/'+uid
 item.search=norm([title,label,...(item.current?(currentTickets[c]?.[id]?.steps||[]):[]),...(c==="P"&&item.current?[tickets41[id].prompt,...tickets41[id].steps]:[]),extra.search,...topics.map(k=>topic5(k)?.title)].join(' '))
 byId5[uid]=item;catalogue.push(item)
}
const bank5=(c,kind)=>catalogue.filter(x=>x.c===c&&x.kind===kind)
// Browsing and search retain optional material; only compulsory practice uses this filter.
const required5=x=>!!x&&!x.extra&&!x.streamOptional&&!(x.c==='G'&&(x.current&&+x.id===10||x.kind==='tasks'&&x.topics?.length&&x.topics.every(t=>t==='G10')))
const requiredBank5=(c,kind)=>bank5(c,kind).filter(required5)
const optionalLine5=s=>/^\s*(?:доп\.|дополнительн(?:о|ый материал)\s*:)/iu.test(String(s||''))

const sets5={M:['current','tasks','tickets','program','topics','qa'],P:['current','tasks','tickets','choice','topics','qa'],G:['tickets','tasks','consult','topics','qa'],E:['tickets','questions']}
const setTitle={current:'Программа 2026/27',tickets:'Билеты',tasks:'Задачи',program:'План 2022/23',choice:'По выбору',topics:'Темы',qa:'Самопроверка',consult:'Консультация',questions:'Вопросы'}
const isTask=x=>x.kind==='tasks'
const shortName5=x=>x.c==='P'&&x.kind==='tickets'?'Вопрос '+x.id:x.label
const plain5=s=>s.replace(/<[^>]+>/g,' ').replaceAll('\\(','').replaceAll('\\)','').replace(/\\(\w+)/g,(_,n)=>({Delta:'Δ',alpha:'α',beta:'β',omega:'ω',pi:'π',mu:'μ',rho:'ρ',theta:'θ',varphi:'φ',cdot:'·',times:'×',leq:'≤',geq:'≥',dfrac:'',frac:'',text:'',mathrm:'',circ:'°',vec:''}[n]??n)).replace(/[{}_]/g,'').replace(/\s+/g,' ').trim()
const prog5=new Map()
for(const [id,entries] of Object.entries(A5.titles)){
 for(const [key,title] of entries){
  if(!prog5.has(key))prog5.set(key,{key,title,topics:[]})
  prog5.get(key).topics.push(id)
 }
}
for(const [key,title] of Object.entries(A5.extras))prog5.set(key,{key,title,topics:[],extra:true})
// Clarifications visible in the original photo that the compact index omitted.
const photo5={
 6:'Свойства бесконечно малых последовательностей. Арифметические операции со сходящимися последовательностями.',
 7:'Определение непрерывности функции в точке. Свойства функций, непрерывных в точке. Непрерывность сложной функции. Для всех, кроме потока А. Л. Лукашова, также переход к пределу под знаком непрерывной функции.',
 19:'Выпуклость и точки перегиба. Необходимые и достаточные условия выпуклости.',
 16:'Производная функции в точке. Односторонние производные. Дифференцируемость функции в точке. Связь понятий непрерывности и дифференцируемости. Геометрический смысл производной и дифференциала.'
}
for(const [i,[a,b,q1,q2]] of A5.pairs.entries())
 reg('M','tickets',i+1,q1,'Билет '+(i+1),['M'+a,'M'+b],{second:photo5[i+1]||q2,search:q2+" "+(photo5[i+1]||""),doc:125})
for(const {key,title,topics,extra} of [...prog5.values()].sort((a,b)=>+a.key.slice(1)-b.key.slice(1))){
 const c=key[0],n=+key.slice(1)
 if(c==='G')continue
 reg(c,c==='P'?'tickets':'program',n,title,(c==='M'?'Пункт ':'Вопрос ')+n,topics,{extra,doc:c==='P'?179:126,pg:c==='P'&&n>22||c==='M'&&n>=10?2:1})
}
add26()
for(const [i,[n,t,moved]] of choiceSource.entries())reg('P','choice',i+1,t,(i<30?'Теория '+(i+1):'Эксперимент '+(i-29)),['P'+n],{moved,doc:180,pg:i>=38?2:1,group:i<30?'Теория':'Эксперимент'})
const consultations=@@consult@@
for(const v of consultations)reg('G','consult',v.id,v.title,'Вопрос '+v.id,v.id===9?['G6','G7']:['G'+v.ticket],{doc:212,consult:v,search:v.answer})
const sectionMap=[1,2,2,2,2,3,3,3,4,5,5,5,5,8,8,9,9,10,10,11,11,11,12,12,12,13,14,6,7,7,0]
for(const p of Object.values(B4.phys.problems).sort((a,b)=>b.id.slice(0,4).localeCompare(a.id.slice(0,4))||a.id[6].localeCompare(b.id[6])||a.id.localeCompare(b.id))){
 const group=p.id.startsWith('2019')?'Экзаменационная контрольная 2019':'Контрольная '+p.id.slice(0,4)
 reg('P','tasks',p.id,plain5(p.cond),p.id.slice(0,4)+' · '+p.id[5]+(p.id[6]==='A'?'А':'Б'),sectionMap.flatMap((v,i)=>'S'+v===p.topic?['P'+(i+1)]:[]),{p,group,search:p.src+' '+B4.phys.sections.find(s=>s.id===p.topic).title})
}
for(const [i,g] of A5.geom.entries())reg('G','tasks','a'+(i+1),g.title,'Архив № '+(i+1),[g.topic],{g,second:g.q,search:g.q,group:'Архивные примеры · происхождение не подтверждено'})
for(const p of P)reg('G','tasks','b'+p.n,p.title,'Basis № '+p.n,['G'+p.g],{base:p,url:'task/'+p.n,search:p.prompt,group:'Тренировочные · с проверкой ответа'})
for(const [id,[doc,pg,num,title,ans]] of Object.entries(A5.practice))reg('P','tasks','s'+id,title,'Семинар '+num,[id],{doc,pg,ans,group:'Семинары'})
for(const r of B4.db){
 reg(r.subject,'topics',r.n,r.title,'Тема '+r.n,[r.id],{url:'session/study/'+r.id+'/notes',search:r.memory})
 for(const kind of ['tasks','qa']){
  const t=kind==='tasks'
  for(const [i,[text,ans]] of r[kind].entries()){
   const streamOptional=r.subject==='G'&&(r.n===10||optionalLine5(text)||(t&&((r.n===7&&i===2)||(r.n===11&&i===0))));
   reg(r.subject,kind,r.n+'-'+(i+1),(streamOptional&&!optionalLine5(text)?'Доп. ':'')+text,(t?'Задача ':'Вопрос ')+r.n+'.'+(i+1),[r.id],{ans,streamOptional,group:t?(['G','M'].includes(r.subject)?'Тренировочные · по темам':'По темам'):'Устные вопросы',review:(t?'t':'q')+i})
  }
 }
}
// Old thematic links and their grades keep their own IDs. Programme cards point to the actual answer.
for(const c of ['M','G','P'])for(const [id,d] of Object.entries(currentTickets[c])){
 const ticket=byId5[c+'-'+major5(c)+'-'+id]
 for(const [i,[q,a]] of d.qa.entries()){
  if(bank5(c,'qa').some(x=>norm(x.title)===norm(q)))continue
  reg(c,'qa','oral-'+id+'-'+i,q,'Вопрос '+id+' · '+(i+1),ticket.topics,{canonical:ticket,ans:a,group:'Самопроверка по программе',streamOptional:ticket.extra||optionalLine5(q),search:a})
 }
 for(const line of d.body.filter(l=>l.startsWith('?Тренировочная')&&l.includes('Кудрявцев'))){
  const [q,a]=line.slice(1).split('|')
  reg(c,'tasks','kud-'+id,d.title,'Практика '+id,ticket.topics,{canonical:ticket,statement:q,ans:a,group:'Кудрявцев · тренировочные',search:q})
 }
}
for(const c of EN){
 reg('E','tickets',c.n,c.topics.join(' · '),'Билет '+c.n,[],{url:'english/'+c.n,search:enIndex[c.n-1]})
 for(const [i,q] of c.questions.entries())reg('E','questions',c.n+'-'+i,q.title,'Билет '+c.n+' · Вопрос '+(i+1),[],{url:'english/'+c.n+'/'+(i+1),en:c.n,second:q.prompt,search:enQuestionText(q)})
}
const progress5=()=>B4.progress()
// The numbered routes are presentation; the durable key names the topic.
const ticketCodec=window.BasisSyncRecords;
window.basisTicketProgress={
 stable:ticketCodec.stable,
 get(c,n){
  const key=ticketCodec.stable(c,n);if(!key)return 0;
  const e=progress5().ext||{};
  if(ticketCodec.isGrade(e[key]))return e[key];
  const legacy=e['b5:'+c+'-'+major5(c)+'-'+n];
  if(ticketCodec.isGrade(legacy))return legacy;
  const t=c==='G'?S:c==='E'?E:null;return t?.know.includes(+n)?3:t?.repeat.includes(+n)?1:0;
 },
 set(c,n,g){
  const key=ticketCodec.stable(c,n);if(!key||!ticketCodec.isGrade(g))return false;
  const st=progress5();st.ext??={};st.ext[key]=g;delete st.ext['b5:'+c+'-'+major5(c)+'-'+n];
  const t=c==='G'?S:c==='E'?E:null;if(t){status(t.know,+n,g===3);status(t.repeat,+n,g===1||g===2);save()}
  B4.persist();window.dispatchEvent(new CustomEvent('basis-ticket-grade',{detail:{course:c,number:+n,grade:g}}));return true;
 }
};
function grade5(item){
 if(item.current||item.c==='E'&&item.kind==='tickets')return window.basisTicketProgress.get(item.c,item.id);
 const s=progress5(),{c,kind,id,uid,base,topics,review,p}=item
 if(kind==='topics')return s.progress[topics[0]]===3?3:s.progress[topics[0]]?2:0
 if(c==='E'||c==='G'&&kind==='tickets'){
  const t=c==='E'?E:S,n=item.en||id
  return t.know.includes(n)?3:t.repeat.includes(n)?1:0
 }
 if(base)return S.done.includes(base.n)?3:0
 if(p)return +s.ext?.['p:'+p.id]||0
 if(review&&s.review[topics[0]]?.[review])return 3
 return +s.ext?.['b5:'+uid]||0
}
const done5=x=>grade5(x)===3
const weak5=x=>[1,2].includes(grade5(x))&&x.kind!=='topics'&&!x.en
function rate5(x,g){
 if(x.current||x.c==='E'&&x.kind==='tickets')return window.basisTicketProgress.set(x.c,x.id,g);
 const s=progress5()
 if(x.review){
  const r=s.review[x.topics[0]]??={}
  r[x.review]=g===3
 }
 const k=x.p?'p:'+x.p.id:'b5:'+x.uid
 if(g&&!(x.review&&g===3))s.ext[k]=g
 else delete s.ext[k]
 B4.persist()
}
const mainCounts=c=>[bank5(c,major5(c)).filter(x=>!x.extra),bank5(c,c==='E'?'questions':'tasks')]
const primary5=c=>mainCounts(c)[0].concat(c==='E'?[]:mainCounts(c)[1])
const coursePath=(c,key=major5(c))=>course5[c].url+(key===major5(c)?'':'/'+key)
const progressBar5=(v,n)=>`<div class="b-track" role="progressbar" aria-label="Выполнено" aria-valuemin="0" aria-valuenow="${v}" aria-valuemax="${n}"><i style="width:${n?100*v/n:0}%"></i></div>`
for(const [i,d] of demonstrations5.entries())addEntry('physics/read/'+(i+1),'Модель · Физика § '+(i+1),d[0],d[5])
for(const x of catalogue)if(x.url.startsWith('work/'))addEntry(x.url,course5[x.c].short+' · '+x.label,x.title,[x.prompt,x.statement,x.second,x.label,x.group,x.current?currentTickets[x.c][x.id].body.join(' '):'',x.canonical?x.ans:'',x.consult?.answer].join(' '))
for(const c of ['M','G'])for(const [n,d] of Object.entries(currentTickets[c]))addEntry(currentPath(c,+n),course5[c].short+' · Вопрос '+n+(d.extra||c==='G'&&+n===10?' · Доп. для Терёшина':''),d.title,[d.prompt,...d.steps,...d.short,...d.body,...d.qa.flat()].join(' '))
for(const c of courses5)addEntry(course5[c].url,'Предмет',course5[c].title,'Билеты Задачи')
S.drafts5??={}
function restore5(x){
 S.drafts5={}
 for(const [id,s] of Object.entries(x.drafts5||{}))if(Object.hasOwn(byId5,id)&&typeof s==='string')S.drafts5[id]=s.slice(0,10000)
}

window.chooseTicket5=(sub,weak)=>{
 const pool=catalogue.filter(x=>required5(x)&&x.current&&x.c!=='E'&&(sub==='all'||x.c===sub)&&(!weak||!done5(x)))
 const x=pool[Math.floor(Math.random()*pool.length)]
 if(x?.c!=='M')return x
 const other=bank5('M','current').filter(y=>y!==x&&(!weak||!done5(y)))
 return {...x,partner:other[Math.floor(Math.random()*other.length)]}
}

Object.assign(icons,{
 arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 prev:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M7 14h1m4 0h1m3 0h1M7 17.5h1m4 0h1"/>',
 shelf:'<path d="M4 4v16M8 4v16m3-15 4-1 5 15-4 1z"/>',
 night:'<path d="M20.6 13.7a9 9 0 0 1-10.4-10.4 9 9 0 1 0 10.4 10.4Z"/>',
 day:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 edit:'<path d="M12 20H4v-8M5 15 17 3l4 4L9 19l-5 1zM15 5l4 4"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9.5 4 .8-2h3.4l.8 2 3 1.7 2.1-.3 1.7 3-1.4 1.7v3.8l1.4 1.7-1.7 3-2.1-.3-3 1.7-.8 2h-3.4l-.8-2-3-1.7-2.1.3-1.7-3 1.4-1.7v-3.8L2.7 8.4l1.7-3 2.1.3z"/>'
})
const emblem5=`<svg width="35" height="36" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true"><path d="M1 10 17 2q1-.5 2 0l16 8-17 8.5zM1 17.7l5-2.5 12 6 12-6 5 2.5-17 8.5zM1 25.4l5-2.5 12 6 12-6 5 2.5-17 8.5z"/></svg>`
// Orthographic projection of a torus. Sort faces by depth to obscure the rear of the mesh.
function torus5(){
 const tau=Math.PI*2,cos=Math.cos,sin=Math.sin
 function point(i,j){
  const a=tau*i/52,b=tau*j/22,r=78+34*cos(b)
  const x=r*cos(a),y=r*sin(a),z=34*sin(b)
  return [x,y*.57-z*.822,y*.822+z*.57]
 }
 const faces=[]
 for(let i=0;i<52;i++)for(let j=0;j<22;j++){
  const pts=[point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)]
  const shade=(sin((j+.5)*tau/22)+1)/2
  faces.push([pts.reduce((s,p)=>s+p[2],0),'<path fill="rgb('+Math.round(53+35*shade)+' '+Math.round(70+39*shade)+' 220)" d="M'+pts.map(p=>p.slice(0,2).map(k=>k.toFixed(1)).join(',')).join('L')+'Z"/>'])
 }
 return `<svg class="b-torus" viewBox="0 0 300 300" aria-hidden="true" fill="none" stroke="currentColor"><g transform="translate(161 156) rotate(-34)"><circle r="133" opacity=".32" stroke-dasharray="2 5"/><path d="M-164 0H166M0-147v295" stroke-dasharray="5 5" opacity=".55"/><ellipse rx="146" ry="81" opacity=".65"/><g class="b-spin"><circle cx="133" r="4.5" fill="white" stroke="none"/><circle cx="-133" r="3" fill="white"/></g><g stroke="#e5f0ff" stroke-width=".79" stroke-linejoin="round">${faces.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')}</g><path d="M-146 0a146 81 0 0 0 292 0" opacity=".86"/><circle cx="0" cy="81" r="4" fill="white"/></g><path d="M70 49h16m-8-8v16m148 187h12m-6-6v12" stroke-width="1.5"/></svg>`
}
const ring5=torus5()
function art5(c){
 const graphics={
 M:`<g transform="translate(5 4)"><path d="M15 71H161l-6-4m6 4-6 4M81 123V9l-4 6m4-6 4 6" stroke-width="1.5"/><g stroke-width="1" opacity=".4"><path d="M20 44h126M20 98h126M51 19v102M111 19v102M141 19v102" stroke-dasharray="3 4"/></g><path d="M19 71Q50-31 81 71t62 0Z" fill="currentColor" opacity=".11" stroke="none"/><path class="b-curve" d="M13 89C27 43 32 20 50 20S68 28 81 71s18 51 31 51 22-18 36-68" stroke-width="3.1"/><circle cx="50" cy="20" r="4" fill="currentColor"/><circle cx="112" cy="122" r="4" fill="currentColor"/><circle cx="81" cy="71" r="4" fill="var(--wash)"/></g>`,
 P:`<g transform="translate(92 71) rotate(-18)"><circle r="54" stroke-dasharray="3 5" opacity=".4"/><g class="b-atom"><ellipse rx="74" ry="24"/><ellipse rx="74" ry="24" transform="rotate(60)"/><ellipse rx="74" ry="24" transform="rotate(120)"/><circle r="10" fill="currentColor"/><circle cx="72" cy="-5" r="5" fill="currentColor"/><circle cx="-49" cy="-41" r="5" fill="currentColor"/><circle cx="-27" cy="64" r="5" fill="currentColor"/></g></g>`,
 G:`<g transform="translate(0 1)"><path d="M33 45 89 14l56 31v58l-56 30-56-30Z" fill="currentColor" fill-opacity=".05"/><path d="m33 45 56 31 56-31M89 76v57M33 45l112 58L89 14 33 103Z" fill="currentColor" fill-opacity=".075"/><path d="m33 103 56-32 56 32M89 14v57M33 103h112" stroke-dasharray="4 5" opacity=".7"/><path d="M33 103 89 76l56 27" stroke-width="1.3"/>${[[33,45],[89,14],[145,45],[33,103],[89,133],[145,103],[89,76]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="currentColor"/>`).join('')}</g>`,
 E:`<g transform="rotate(8 112 85)"><rect x="67" y="44" width="85" height="73" rx="19" fill="currentColor" fill-opacity=".12"/><path d="m115 117 16 15v-17" fill="var(--wash)"/><path d="M90 74h39M90 86h24" stroke-width="3"/></g><g transform="rotate(-9 62 60)"><path d="M41 19h48q17 0 17 17v40q0 17-17 17H62l-20 14V93q-19 0-19-17V36q0-17 18-17Z" fill="var(--wash)"/><text x="38" y="71" fill="currentColor" stroke="none" font-family="Georgia,serif" font-size="43" font-style="italic">Aa</text></g>`}
 return `<svg class="b-art" viewBox="0 0 180 145" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 25h9m-4.5-4.5v9m125 84h12m-6-6v12" opacity=".6" stroke-width="1.4"/>${graphics[c]}</svg>`
}

// One local-calendar model for the home page, session, dates, results and planner.
@@planner@@
const courseCards5=()=>courses5.map(c=>{
 const {url,short}=course5[c],[tickets,tasks]=mainCounts(c),all=primary5(c),n=all.filter(done5).length
 const first=tickets.length+' '+(c==='P'?'вопросов':c==='M'?'пунктов':plural(tickets.length,'билет','билета','билетов'))
 const second=tasks.length+' '+(c==='E'?'вопросов':plural(tasks.length,'задача','задачи','задач'))
 return `<article class="b-course b-${c}"><a class="b-course-top" href="#${url}" aria-label="${course5[c].title}">${art5(c)}<span class="b-go">${I('jumpGeo',19)}</span></a>
 <div class="b-course-body"><h3>${link(url,short)}</h3><div class="b-bits">${link(url,first)}<b>·</b>${link(coursePath(c,c==='E'?'questions':'tasks'),second)}</div>
 <div class="b-meter">${progressBar5(n,all.length)}<span title="Освоено ${n} из ${all.length}">${Math.round(100*n/all.length)}%</span></div></div></article>`
}).join('')
// Subject practice reads the same current ticket record as the full ticket reader.
// Keep flashcard checks distinct from full-ticket self assessment and formal exam marks.
let drillMemo5={}
const drillBank5=c=>{
 if(c==='E')return EN.map(e=>({id:e.n,prompt:e.questions.map(q=>q.prompt).join(' · '),title:e.topics.join(' · '),short:e.questions.flatMap(q=>q.answer),qa:e.questions.map(q=>[q.prompt,q.answer.join(' ')]),url:'english/'+e.n}))
 return Object.entries(currentTickets[c]||{}).flatMap(([id,x])=>{
  const item=byId5[c+'-'+major5(c)+'-'+id]
  if(!required5(item))return []
  const parts=(x.parts||[]).filter(v=>Array.isArray(v)&&!optionalLine5(v[0])),prompt=parts.length&&(x.parts||[]).some(v=>optionalLine5(v[0]))?parts.map(v=>v[0]).join(' '):x.prompt
  return [{...x,id:+id,prompt,parts,qa:(x.qa||[]).filter(row=>!optionalLine5(row[0])),short:(x.short||[]).filter(line=>!optionalLine5(line)),url:item.url}]
 })
}
function drillView5(kind,c,type){
 if(!course5[c])c=course5[progress5().subject]?progress5().subject:'M'
 const memo=drillMemo5[kind+c]??={weak:false,type:kind==='cards'?(type||'qa'):'oral',record:null},isCards=kind==='cards'
 if(isCards&&['qa','defs',...(c==='E'?[]:['tasks'])].includes(type)&&type!==memo.type){memo.type=type;memo.initial=false;memo.visited=new Set()}
 const bank=drillBank5(c),ext=progress5().ext||{},state=()=>memo.record
 const shownGrade=r=>window.basisTicketProgress?.get?.(c,r.id)??grade5(byId5[c+'-'+major5(c)+'-'+r.id])
 const asCard=(r,q,a,key)=>{const s=String(q);let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return {r,q,a,key:(window.basisTicketProgress?.stable?.(c,r.id)||String(r.id))+'-'+(h>>>0).toString(36)}}
 function pool(all=false){
  if(!isCards)return bank.map(r=>({r,key:r.id})).filter(o=>all||!memo.weak||shownGrade(o.r)!==3)
  const p=memo.type==='tasks'?(c==='E'?[]:requiredBank5(c,'tasks')).map(x=>({r:{id:x.id,url:x.url,title:x.title},q:x.statement||x.g?.q||x.base?.prompt||x.title,a:null,key:'task-'+x.uid})):
   bank.flatMap(r=>memo.type==='defs'?[asCard(r,r.prompt,null,r.id+'-summary')]:r.qa.map(([q,a],i)=>asCard(r,q,a,r.id+'-'+i)))
  return !all&&memo.weak?p.filter(o=>ext['card:'+c+'-'+o.key]!==true):p
 }
 function choose(){
  const p=pool(),others=p.filter(o=>o.key!==state()?.key)
  memo.visited??=new Set()
  let work=p.filter(o=>!memo.visited.has(o.key))
  if(!work.length){memo.visited.clear();work=others.length?others:p}
  memo.record=work[Math.floor(Math.random()*work.length)]||null;memo.revealed=false;if(state())memo.visited.add(state().key)
  if(c==='M'&&!isCards&&state()){
   const other=p.filter(o=>o.r.id!==state().r.id);memo.pair=other[Math.floor(Math.random()*other.length)]?.r
  }else memo.pair=null
  if(c==='G'&&!isCards&&state()){
   const tasks=requiredBank5('G','tasks').filter(x=>x.g),topic=byId5['G-'+major5('G')+'-'+state().r.id]?.topics||[]
   const candidates=tasks.filter(x=>x.topics.some(t=>topic.includes(t)));const list=candidates.length?candidates:tasks
   memo.problem=list[Math.floor(Math.random()*list.length)]||null
  }else memo.problem=null
  memo.remaining=600;memo.end=0;stopClock5()
 }
 if(!memo.initial){choose();memo.initial=true}
 const summary=r=>r.short.map(line=>{
  const v=String(line);if(v.startsWith('='))return '<div class="pt-eq"><div class="mathscroll">'+math(v.slice(1),true)+'</div></div>'
  const cut=v.indexOf('::');return cut<0?'<p>'+formatted5(v)+'</p>':'<p><strong>'+formatted5(v.slice(0,cut))+'</strong> · '+formatted5(v.slice(cut+2))+'</p>'
 }).join('')
 function draw(){
  const o=state(),r=o?.r,area=$('#main');$('#session').dataset.view=kind
  const total=pool(true),learned=total.filter(v=>isCards?ext['card:'+c+'-'+v.key]===true:shownGrade(v.r)===3).length
  const counter='<div class="drill-total"><span>'+(isCards?'Знаю карточек':'Освоено вопросов')+' · '+learned+' из '+total.length+'</span>'+progressBar5(learned,total.length)+'</div>'
  const label=isCards?'Карточки':'Экзамен',activeSubjects=courses5.filter(k=>k!=='E'||EN.length)
  const controls='<div class="bp-drillopts"><label>Предмет<select id="bp-drill-course">'+activeSubjects.map(s=>'<option value="'+s+'" '+(c===s?'selected':'')+'>'+course5[s].title+'</option>').join('')+'</select></label>'+
   (isCards?'<label>Набор<select id="bp-card-type">'+[['qa','Самопроверка'],['defs','Весь вопрос'],...(c==='E'?[]:[['tasks','Задачи']])].map(([v,l])=>'<option value="'+v+'" '+(v===memo.type?'selected':'')+'>'+l+'</option>').join('')+'</select></label>':'')+'<label class="bp-check"><input id="bp-weak" type="checkbox" '+(memo.weak?'checked':'')+'> '+(isCards?'Без отметки «Знаю»':'Только неосвоенные')+'</label></div>'
  const slot=(v,t)=>'<details class="bp-answer"><summary>'+esc(t)+'</summary>'+summary(v)+link(v.url,'Полный ответ и лекции','book','b-text')+'</details>'
  const toolbar=!isCards&&r?'<div class="bp-timer"><b id="bp-clock"></b><button type="button" id="bp-clock-toggle">'+(memo.end?'Пауза':'Старт')+'</button><button type="button" id="bp-clock-reset">Сброс</button></div>':''
  let body=''
  if(r){
   const q=isCards?o.q:r.prompt
   body='<div class="bp-kicker">'+course5[c].short+' · '+(memo.type==='tasks'?'Задача':'Вопрос '+r.id)+'</div><h2>'+formatted5(q)+'</h2>'+
   (!isCards&&memo.pair?'<div class="bp-kicker">Второй вопрос тренировочной пары · '+memo.pair.id+'</div><h2>'+formatted5(memo.pair.prompt)+'</h2>':'')+
   (isCards?(o.a||r.short?'<details class="bp-answer"><summary>Показать ответ</summary>'+(o.a?'<p>'+formatted5(o.a)+'</p>':summary(r))+'</details>':'')+link(r.url,memo.type==='tasks'?'Открыть задачу и решение':'Открыть билет','book','b-text')+
      '<div class="bp-rowactions"><button id="bp-forgot">Повторить</button><button id="bp-know">Знаю карточку</button></div><small class="b-fine">Отметка действует только для этой карточки.</small>':
      toolbar+(c==='P'?'<section class="bp-answer"><b>Вопрос по выбору</b><label class="bp-form">Моя тема<input id="bp-chosen" maxlength="512" value="'+esc(progress5().physChosen||'')+'" placeholder="Название своей темы"></label>'+link('physics/choice','Перейти к списку тем','book','b-text')+'</section>':memo.problem?'<section class="bp-answer"><b>Тренировочная задача к билету</b><p>'+formatted5(memo.problem.second||memo.problem.title)+'</p>'+link(memo.problem.url,'Открыть задачу и сверить решение','book','b-text')+'</section>':'')+slot(r,'Сверить ответ')+(memo.pair?slot(memo.pair,'Сверить второй вопрос'):'')+'<div class="bp-selfgrades">'+[r,...(memo.pair?[memo.pair]:[])].map(t=>'<div><b>Вопрос '+t.id+'</b>'+[[1,'Повторить'],[2,'С подсказкой'],[3,'Знаю']].map(([v,l])=>'<button type="button" class="'+(shownGrade(t)===v?'active':'')+'" data-ticket-grade="'+t.id+'-'+v+'" aria-pressed="'+(shownGrade(t)===v)+'">'+l+'</button>').join('')+'</div>').join('')+'</div><small class="b-fine">Самооценка билета, а не оценка преподавателя.</small>')
  }else body='<h2>Подходящих '+(isCards?'карточек':'вопросов')+' нет</h2><p>Попробуй другой набор или сними ограничение.</p>'
  area.innerHTML='<section class="b5 bp-session"><div class="bp-eyebrow">'+esc(course5[c].title.toUpperCase())+'</div><div class="b-heading"><h1>'+label+'</h1>'+link(course5[c].url,'К предмету','prev','btn outline')+'</div>'+controls+counter+'<article class="bp-drill b-panel">'+body+'<div class="bp-next"><button id="bp-next" class="btn solid">'+(isCards?'Следующая карточка':'Вытянуть билет')+'</button></div></article></section>'
  $('#bp-drill-course').onchange=e=>goto('session/'+kind+'/'+e.target.value)
  if($('#bp-card-type'))$('#bp-card-type').onchange=e=>goto('session/cards/'+c+'/'+e.target.value)
  $('#bp-weak').onchange=e=>{memo.weak=e.target.checked;memo.visited=new Set();choose();draw()}
  $('#bp-next').onclick=()=>{choose();draw()}
  if(r&&isCards){const mark=v=>{progress5().ext['card:'+c+'-'+o.key]=v;B4.persist();choose();draw()};$('#bp-know').onclick=()=>mark(true);$('#bp-forgot').onclick=()=>mark(false)}
  if(r&&!isCards){
   if($('#bp-chosen'))$('#bp-chosen').onchange=e=>{progress5().physChosen=e.target.value;B4.persist()}
   $$('#main [data-ticket-grade]').forEach(b=>b.onclick=()=>{const [id,v]=b.dataset.ticketGrade.split('-').map(Number);const item=bank.find(z=>z.id===id);const g=shownGrade(item)===v?0:v;if(window.basisTicketProgress?.set)window.basisTicketProgress.set(c,id,g);else rate5(byId5[c+'-'+major5(c)+'-'+id],g);draw()})
   const paint=()=>{if(memo.end)memo.remaining=Math.max(0,Math.ceil((memo.end-Date.now())/1000));if(!memo.remaining&&memo.end){memo.end=0;stopClock5();$('#bp-clock-toggle').textContent='Старт'}$('#bp-clock').textContent=pad(Math.floor(memo.remaining/60))+':'+pad(memo.remaining%60)}
   stopClock5();paint();if(memo.end)timeHandle5=setInterval(paint,300)
   $('#bp-clock-toggle').onclick=()=>{if(memo.end){paint();memo.end=0}else{if(!memo.remaining)memo.remaining=600;memo.end=Date.now()+memo.remaining*1000}draw()}
   $('#bp-clock-reset').onclick=()=>{memo.end=0;memo.remaining=600;draw()}
  }
 }
 draw()
}
window.basisDrillView=drillView5
const doc5=(id,title,pg=1)=>button('scan5:'+id+'-'+pg,esc(title),'book','outline')
const intro5={
 'M-current':'ФАКТ · Я. М. Дымарский · 13 вопросов программы',
 'P-current':'Общий поток · Механика · 29 вопросов программы',
 'M-tickets':'20 архивных билетов по два вопроса. Номера совпадают с фотографией из архива МФТИ.',
 'M-tasks':'31 экзаменационная задача, 18 заданий контрольных. Варианты 41 и 21 содержат одно общее задание.',
 'P-tickets':'Архив механики за 2022/23 год. В действующей программе 29 вопросов, нумерация изменилась.',
 'P-tasks':'Письменные экзамены 2024–2025, экзаменационные и семестровые контрольные. Адаптации отмечены отдельно.',
 'P-choice':'Кафедра разрешает выбрать свою тему. Для подготовки есть 61 пример из архива. В репетиции можно вписать собственный вопрос.',
 'M-program':'Программа 2022/23 с оговорками для разных потоков. Нумерация в конспекте отличается.',
 'G-consult':'Консультация 2023 года · 23 вопроса с разборами и ссылками на лекции.',
 'G-tickets':'Д. А. Терёшин · 14 обязательных вопросов. № 10 и отмеченные подпункты доступны дополнительно.',
 'G-tasks':'41 архивный пример без подтверждённой даты и варианта, 30 задач с проверкой ответа и 45 тренировочных задач по темам.',
 'E-tickets':'Speaking B2. В каждом билете три вопроса с опорными словами, примером ответа и переводом.',
 'E-questions':'Выбери вопрос для устной тренировки. Оценка сохраняется за билет целиком.'
}
let listState5={},filtered5=[],lastList5='',scrollBank5=0
function courseInfo5(c){
 const {url,docs}=course5[c]
 const list=c==='E'?[['english/list','Настройки билетов'],['english/saved','Закладки'],]:
 [[c==='G'?'lectures':url+'/lectures','Лекции · '+(c==='G'?L:books[c]).length],[c==='G'?'ref':url+'/ref','Справочник'],[c==='G'?'saved':url+'/saved','Закладки'],[url+'/visual','Интерактивная модель']]
 if(c==='M')list.push(['analysis/tickets','Архивные билеты'],['analysis/program','Программа 2022/23'])
 if(c==='P')list.push(['physics/tickets','Вопросы 2022/23'],['session/phys/VAR','Все варианты по годам'],['session/phys','14 разделов механики'])
 return material26(c)+`<div class="b-resources">${list.map(([u,l])=>link(u,l,'','b-text')).join('')}</div>${docs.length?'<h3>Документы из архива</h3><div class="b-docs">'+docs.map(([id,t])=>doc5(id,t)).join('')+'</div>':''}`
}
const chip5=x=>{const g=grade5(x);return g?`<span class="b-badge grade${g}">${g===3?I('check',14)+(isTask(x)?'Решено':'Знаю'):g===2?(x.kind==='topics'?'В работе':'С подсказкой'):'Повторить'}</span>`:''}
const line5=(x,review=false)=>`<a class="b-line b-${x.c}" href="#${x.url}" data-uid="${x.uid}"><div class="b-num">${review?course5[x.c].short+' · ':''}${esc(x.label)}${x.group?'<small>'+esc(x.group)+'</small>':''}</div><div class="b-texts"><strong>${x.canonical||x.consult?formatted5(x.title):esc(x.title)}</strong>${x.note?'<small class="term">Уточнение по лектору</small>':''}${x.second?'<span>'+esc(x.second)+'</span>':''}${x.moved?'<small>Перенесено на следующий семестр</small>':x.extra?'<small>Дополнительный пункт программы</small>':''}</div>${chip5(x)}${I('next',18)}</a>`
const select5=(key,label,options)=>`<label class="b-select"><select id="b-${key}" aria-label="${label}"><option value="">${label}</option>${options.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select>${I('down',16)}</label>`
function course5Page(c){
 const kind=sets5[c].includes(rt[1])?rt[1]:major5(c),all=bank5(c,kind)
 const subject=course5[c],url=subject.url,tab=coursePath(c,kind)
 const tabs=sets5[c].filter(k=>k===kind||!['M','P'].includes(c)||!['tickets','program'].includes(k))
 header(subject.title)
 const interval=['tickets','current'].includes(kind)&&/^[0-9]+-[0-9]+$/.test(rt[2])?rt[2].split('-').map(Number):null
 const variant=c==='P'&&kind==='tasks'&&/^(exam202[2-5]|test202[1-5])[AB]?$/.test(rt[2])?rt[2].match(/^(exam|test)(202[1-5])([AB]?)$/):null
 const part=variant&&(variant[3]||'A')
 const group=variant&&(variant[1]==='exam'?(+variant[2]<2024?'Экзаменационная контрольная ':'Экзамен '):'Контрольная ')+variant[2]
 const items=variant?all.filter(x=>x.paper&&x.group===group&&x.id.endsWith(part)):interval?all.filter(x=>x.id>=interval[0]&&x.id<=interval[1]):all
 const currentUrl=interval||variant?tab+'/'+rt[2]:tab
 let groups=[...new Set(all.map(x=>x.group).filter(Boolean))]
 if(groups.length<=1)groups=[]
 const topics=B4.db.filter(r=>r.subject===c&&all.some(x=>x.topics.includes(r.id))).map(r=>[r.id,r.n+'. '+r.title])
 const direct=kind===major5(c)&&c!=='E'?officialProgram5(c):c==='P'&&kind==='tasks'?button('variants5','Выбрать вариант','grid','outline'):c==='M'&&kind==='tasks'?doc5(123,'Методичка'):c==='M'&&kind==='tickets'?doc5(125,'Фото билетов'):c==='P'&&kind==='tickets'?doc5(179,'Программа'):c==='P'&&kind==='choice'?choice5():c==='G'&&kind==='consult'?doc5(212,'Оригинал'):''
 main.innerHTML=`<section class="b5 b-bank b-${c}"><div class="b-crumb">${link('home','План подготовки')+I('next',14)}Предметы</div>
 <div class="b-heading"><h1>${subject.title}</h1><div class="b-actions">${link('session/cards/'+c,'Карточки','layers','btn outline')+link('session/exam/'+c,'Экзамен','clock','btn outline')}${button('materials5:'+c,'Материалы','shelf','outline')}<button id="b-draw" class="btn solid">${I('dice')}${kind==='tasks'?'Дать задачу':kind==='tickets'?'Взять билет':kind==='topics'?'Взять тему':'Взять вопрос'}</button></div></div>
 <div class="b-tabs">${tabs.map(k=>link(coursePath(c,k),tab5(c,k)+' <span>'+bank5(c,k).length+'</span>','',kind===k?'is-current':'')).join('')}${c!=='E'?link(c==='G'?'lectures':url+'/lectures','Лекции <span>'+(c==='G'?L:books[c]).length+'</span>'):''}</div>
 <div class="b-context"><p>${variant?group+' · Вариант '+(part==='A'?'А':'Б')+' · '+link(tab,'Все задачи','','b-text')+'<br>':''}${interval?'По плану · № '+interval.join('–')+'　'+link(tab,'Показать все','','b-text')+'<br>':''}${intro5[c+'-'+kind]||(kind==='qa'?'Ответь вслух и сверься с конспектом.':'Открой тему, чтобы прочитать конспект, доказательства и посмотреть связанные билеты.')}</p>${direct}</div>
 <div class="b-filters"><label class="b-field">${I('search',18)}<input type="search" id="b-query" aria-label="Поиск по списку" placeholder="Поиск"></label>
 ${c==='G'&&kind==='tickets'?'<label class="b-select"><select id="b-scope" aria-label="Требования потока"><option value="">Обязательные · Терёшин</option><option value="extra">Дополнительные</option><option value="all">Вся программа</option></select></label>':''}
 ${groups.length?select5('group','Все разделы',groups.map(g=>[g,g])):''}
 ${topics.length&&kind!=='topics'?select5('topic','Все темы',topics):''}
 ${select5('grade','Все статусы',[['new','Не начато'],['weak','Повторить'],['done','Освоено']])}</div>
 <div class="b-stats"><span id="b-count" aria-live="polite"></span>${kind===major5(c)&&c!=='E'?'<div class="b-actions">'+(c==='P'?link('physics/lectures','22 модели','playGeo','b-text'):'')+'</div>':c==='E'?link('english/list','Настройки и перевод','translate','b-text'):''}</div><div id="b-list" class="b-panel"></div>
 </section>`
 const fields=$$('.b-filters input,.b-filters select')
 const stored=rt[2]?{}:listState5[tab]||{}
 for(const z of fields){z.value=stored[z.id]||'';if(z.selectedIndex===-1)z.selectedIndex=0}
 if(variant&&$('#b-group')){$('#b-group').value=group;$('#b-group').disabled=true}
 if(topics.some(([id])=>id===rt[2])&&$('#b-topic'))$('#b-topic').value=rt[2]
 function update(){
  listState5[currentUrl]=Object.fromEntries(fields.map(z=>[z.id,z.value]))
  const q=norm($('#b-query').value).split(/\s+/),g=$('#b-group')?.value,t=$('#b-topic')?.value,r=$('#b-grade').value
  const scope=$('#b-scope');filtered5=items.filter(x=>(!scope||scope.value==='all'||(scope.value==='extra')===!!x.extra)&&(!t||x.topics.includes(t))&&(!g||g===x.group||g==='Письменный экзамен · 2022/23'&&x.duplicate)&&(!r||(r==='new'?!grade5(x):r==='weak'?[1,2].includes(grade5(x)):done5(x)))&&q.every(w=>x.search.includes(w)))
  $('#b-count').textContent='Показано '+filtered5.length+' из '+all.length+' · Освоено '+all.filter(done5).length
  $('#b-draw').disabled=!filtered5.some(required5)
  $('#b-list').innerHTML=filtered5.map(x=>line5(x)).join('')||'<div class="b-empty">По этим условиям ничего нет. <button class="b-text" id="b-reset">Сбросить фильтры</button></div>'
  if($('#b-reset'))$('#b-reset').onclick=()=>{fields.forEach(z=>z.value='');update()}
 }
 const resume=lastList5===currentUrl&&scrollBank5>0
 lastList5=currentUrl
 if(resume)requestAnimationFrame(()=>scrollTo(0,scrollBank5))
 else scrollBank5=0
 fields.forEach(f=>f.oninput=()=>{scrollBank5=0;update()})
 $('#b-list').onclick=()=>{scrollBank5=scrollY}
 $('#b-draw').onclick=()=>{const mandatory=filtered5.filter(required5),available=mandatory.filter(x=>!done5(x));const pool=available.length?available:mandatory;if(pool.length)goto(pool[Math.floor(Math.random()*pool.length)].url)}
 update()
}
function review5(){
 header('Повторение')
 filtered5=catalogue.filter(weak5)
 lastList5='review'
 main.innerHTML=`<div class="b5 b-bank"><div class="b-crumb">${link('home','План подготовки')+I('next',15)}Повторение</div><div class="b-heading"><h1>На повторение</h1>${filtered5.length?link(filtered5[0].url,'Начать повторение','reset','btn solid'):''}</div><div class="b-panel">${filtered5.map(x=>line5(x,true)).join('')||'<div class="b-empty">Здесь появятся билеты и задачи с оценкой «Повторить» или «С подсказкой».<br>'+button('subjects5','Выбрать предмет','grid','solid')+'</div>'}</div></div>`
}
function related5(r){
 const c=r.subject
 const hits=catalogue.filter(x=>x.c===c&&(x.current||x.kind==='tickets')).filter(x=>x.topics.includes(r.id))
 const num=bank5(c,'tasks').filter(x=>x.topics.includes(r.id)).length
 return hits.map(x=>link(x.url,(x.current?'2026/27 · ':'Архив · ')+shortName5(x),'ticket','relLink')).join('')+(num?link(coursePath(c,'tasks')+'/'+r.id,'Задачи по теме · '+num,'pen','relLink'):'')+link(coursePath(c),'К программе','','relLink')
}
const originalRelated5=window.basisRelated
window.basisRelated=r=>related5(r)+originalRelated5(r)


// Numbered questions reuse the existing topic answers. Keep the original study and exam controllers.
const fold5=(title,body)=>`<details class="b-fold"><summary>${esc(title)}${I('down',17)}</summary><div>${body}</div></details>`
const html5=B4.paragraphs
function references5(id){
 const r=topic5(id),c=r.subject
 return `<div class="b-linksrow">${link('session/study/'+id+'/notes','Конспект · '+r.n,'book','b-text')}${link('session/study/'+id+'/proof','Доказательства','','b-text')}${link(pathLecture(c,relatedLex(r)),'Лекция § '+relatedLex(r)+(c==='P'?' · модель':''),'','b-text')}${link('session/study/'+id+'/memory/edit','Заметка','pen','b-text')}</div>`
}
function topicAnswer5(id){
 const r=topic5(id)
 return html5(r.theory)+r.proof.map(p=>fold5(p.title,html5(p.body))).join('')
}
const analysisPhotoMap=[[[[1,1]],[[10,0]]],[[[13,0]],[[6,0]]],[[[1,2,3]],[[10,5]]],[[[3,2]],[[8,2]]],[[[4,2]],[[11,0]]],[[[8,4]],[[2,7,4]]],[[[11,1]],[[5,0,1,2]]],[[[7,0]],[[2,5]]],[[[13,2]],[[10,4]]],[[[10,0],[11,1]],[[3,0,1]]],[[[6,1]],[[10,1]]],[[[6,2]],[[13,1]]],[[[4,4],[5,4]],[[8,3]]],[[[9,0,1,2]],[[10,5]]],[[[8,4]],[[13,2,3]]],[[[2,1]],[[8,0,1]]],[[[10,2]],[[2,6]]],[[[10,3]],[[2,0,2,3]]],[[[4,0]],[[11,2,3]]],[[[8,5]],[[12,0,1]]]]
function analysisArchiveAnswer(n,indices){
 const d=currentTickets.M[n]
 return indices.map(j=>{const val=d.short[j],pos=val.indexOf('::');return '<p><strong>'+rich(val.slice(0,pos))+'.</strong> '+rich(val.slice(pos+2))+'</p>'}).join('')+link(currentPath('M',n),'Полный разбор · вопрос '+n,'book','b-text')
}
function examBody5(x){
 if(x.canonical)return '<div class="b-prompt">'+formatted5(x.statement||x.title)+'</div>'
 if(x.consult)return '<div class="b-prompt">'+formatted5(x.title)+'</div>'
 if(x.c==='P'&&x.p&&physPapers41[x.paperKey||x.id]?.legacy)return physLegacyBody41(x)
 if(x.c==='P'&&x.paper&&physPapers41[x.paperKey||x.id])return physPaperBody41(x)
 const {c,kind,id,title,topics,t,ans,p,g}=x
 if(x.current)return `<p class="b-muted">МФТИ · программа 2026/27</p><h2>${esc(title)}</h2><p class="paper5">${esc(x.prompt)}</p>${note5(x)}`
 if(x.paper&&x.c==='M')return `<p class="b-muted">МФТИ · Введение в математический анализ · ${esc(x.group)}</p><h2>${esc(title)}</h2><div class="paper5">${formatted5(x.statement)}</div>${x.duplicate?'<p class="live-note">'+esc(x.second)+'</p>':''}`
 if(x.paper)return `<p class="b-muted">МФТИ · ${x.c==='P'?'Вариант '+x.label.slice(-1):'Вариант '+x.label.split(' ')[0]} · ${x.group.startsWith('Контрольная')?'осень ':'зима '}${x.group.slice(-4)}</p><h2>${esc(title)}</h2><div class="paper5">${formatted5(x.statement)}</div>${x.duplicate?'<p class="live-note">'+esc(x.second)+'</p>':''}`
 if(p)return `<p class="b-muted">${esc(p.src)} · ${esc(p.pts)}</p><div class="b-prompt">${p.cond}</div>`
 if(g)return `<h2>${esc(g.title)}</h2><div class="b-prompt">${esc(g.q)}</div><p class="b-muted">${esc(g.sourceType)} · Лист, № ${g.sourceN}, с. ${g.sourcePage}. Год и вариант не указаны; принадлежность к реальному экзамену не подтверждена. ${esc(g.sourceNote)}</p>`
 if(c==='M'&&kind==='tickets')return '<p class="b-muted">Архивные примеры с фотографии. Год и принадлежность к потоку не указаны; это не комплект на 2026/27.</p>'+[title,x.second].map((q,i)=>`<div class="b-part"><small>Вопрос ${i+1}</small><h2>${esc(q)}</h2>${i===1&&id===7?'<p>Обе формулировки есть на фотографии билетов.</p>':''}${fold5('Разбор по лекциям и Дымарскому',analysisPhotoMap[id-1][i].map(([n,...parts])=>analysisArchiveAnswer(n,parts)).join(''))}</div>`).join('')
 if(ans)return '<div class="b-prompt">'+html5(title)+'</div>'
 return `<div class="b-prompt">${esc(title)}</div>${x.moved?'<p>В архиве отмечено, что эксперимент перенесён на следующий семестр.</p>':''}`
}
function answer5(x){
 if(x.canonical)return fold5(x.statement?'Решение и ответ':'Показать ответ',formatted5(x.ans)+'<div class="b-docs">'+link(x.canonical.url,x.canonical.label+' · '+esc(x.canonical.title),'book','b-text')+'</div>')
 if(x.consult){
  const v=x.consult
  return fold5('Разбор по лекциям',formatted5(v.answer)+'<p class="b-muted">'+esc(v.source)+'</p><div class="pt-refs">'+v.refs.map(([l,id])=>link('lex/'+l+'/'+id,'Лекция '+l+' · фрагмент '+id,'book','pt-ref')).join('')+link(currentPath('G',v.ticket),'Вопрос программы № '+v.ticket,'ticket','pt-ref')+'</div>')
 }
 if(x.c==='P'&&x.kind==='tickets'&&!x.current)return physArchiveAnswer41(x)
 if(x.c==='P'&&x.p&&physPapers41[x.paperKey||x.id]?.legacy)return physLegacyAnswer41(x)
 if(x.c==='P'&&x.paper&&physPapers41[x.paperKey||x.id])return physPaperAnswer41(x)
 const {c,id,kind,topics,p,g,ans}=x
 if(x.paper&&x.c==='M')return fold5('Решение и ответ',formatted5(x.hint)+(x.graph?'<figure><img loading="lazy" style="display:block;width:100%;max-width:560px;height:auto;margin:auto" src="'+esc(x.graph)+'" alt="'+esc('График. '+x.title)+ '"><figcaption>Пунктиром показаны асимптоты, кружками — характерные точки.</figcaption></figure>':''))
 if(x.paper)return fold5('Подсказка Basis',formatted5(x.hint))+ (x.sources.some(z=>z[1].includes('Ответы'))?'<p class="b-muted">Ответы кафедры доступны по ссылке под заданием.</p>':'')
 if(p)return [['hint','Подсказка'],['plan','План решения'],['ans','Ответ'],['sol','Полное решение']].map(([k,t])=>p[k]?fold5(t,p[k]):'').join('')+(p.sol?'':'<p class="b-muted">В исходнике нет полного решения.</p>')+link('session/phys/'+p.topic,'Раздел механики · '+B4.phys.sections.find(s=>s.id===p.topic).title,'book','b-text')
 if(g)return fold5(id==='a37'?'Контрпример и разбор':'Решение и ответ',esc(g.sol)+(id==='a37'?B4.counterFig():''))
 if(ans)return fold5(isTask(x)?'Проверить решение':'Показать ответ',html5(ans))
 if(c==='M'&&kind==='program'){
  const n=id<=11?id:id===14?12:id===15?13:0
  return '<p class="b-muted">Архивная программа 2022/23 · требования этого года не переносятся на 2026/27.</p>'+(n?link(currentPath('M',n),'Общая тема в текущей программе · вопрос '+n,'book','b-text'):'<p>Этот архивный раздел отсутствует в актуальных 13 пунктах. Оригинальная формулировка приведена выше.</p>')
 }
 if(c==='M'&&kind==='tickets')return ''
 if(x.extra){
  const pages=c==='P'?(id===40?[506]:[512,516]):[90]
  return `<p class="b-muted">В архиве для этого пункта есть формулировка без отдельного конспекта.${c==='M'?' В учебнике можно повторить компактность отрезка.':''}</p><div class="b-docs">${pages.map(pg=>button('manual5:'+c+'-'+pg,(c==='P'?'Сивухин':'Дымарский')+' · с. '+pg,'book','outline')).join('')}</div>`
 }
 const adjacent=['choice','consult'].includes(kind)
 return (adjacent?'<p class="b-muted">В списке есть только формулировка. Ниже — смежный материал из конспекта.</p>':'')+topics.map(k=>fold5((adjacent?'Смежная тема':'Теория')+' · '+topic5(k).title,topicAnswer5(k))).join('')
}
function workSources5(x){
 const links=[]
 if(x.current)links.push(officialProgram5(x.c,x.id))
 if(x.paper)links.push(...x.sources.map(v=>pdf5(...v)))
 if(x.doc)links.push(doc5(x.doc,x.c==='M'&&x.kind==='tickets'?'Фото билетов':'Оригинал',x.pg))
 if(x.g){
  links.push(button('cond5:'+x.id.slice(1),'Скан условия','book','outline'),doc5(x.g.sourceDoc,'Страница сборника · '+x.g.sourcePage,x.g.sourcePage))
  x.g.photos.forEach((v,j)=>links.push(doc5(v,'Рукопись '+(j+1))))
 }
 if(x.c==='P'&&x.kind==='tickets')links.push(doc5(362,'Рукописные билеты'))
 if(x.c==='M'&&x.kind==='tickets')x.topics.forEach((k,i)=>{for(const [v,pg,title] of A5.refs[k].filter(([v])=>v===308||v===343))links.push(doc5(v,'Вопрос '+(i+1)+' · '+(v===308?'рукопись':'печатный разбор'),pg))})
 return links.length?'<div class="b-docs">'+links.join('')+'</div>':''
}
function gradeBar5(x){
 const current=grade5(x)
 return (isTask(x)?[[1,'Повторить'],[2,'С подсказкой'],[3,'Решил сам']]:[[1,'Повторить'],[3,'Знаю']]).map(([v,l])=>button('rate5:'+v,l,v===3?'check':v===1?'reset':'',v===current?'solid':'outline','aria-pressed="'+(v===current)+'"')).join('')
}
function work5(){
 const x=Object.hasOwn(byId5,rt[1])&&byId5[rt[1]]
 if(!x||!x.url.startsWith('work/'))return goto('home')
 const {uid,c,kind,topics}=x
 const subject=course5[c],tab=coursePath(c,kind)
 const same=filtered5.includes(x)&&(lastList5===tab||lastList5.startsWith(tab+'/')||lastList5==='review')
 const pool=same?filtered5:bank5(c,kind),i=pool.indexOf(x)
 const back=same?lastList5:tab
 const is41=c==='P'&&x.current
 const chosen=progress5().physChosen
 header(x.label+' · '+subject.short)
 main.innerHTML=`<div class="b5 b-work b-${c}"><div class="b-crumb">${link('home','План')+I('next',14)+link(subject.url,subject.short)+I('next',14)+link(back,back==='review'?'На повторение':tab5(c,kind))}</div>
 <div class="b-worktop"><h1>${esc(x.paper?(x.c==='P'&&physPapers41[x.paperKey||x.id]?.replace?'Практика Basis':x.group)+' · '+x.label:x.label)}</h1><div class="b-actions">${is41?pin(uid):''}${button('timer5','10:00','clock','outline','id="b-timer" aria-label="Запустить таймер на 10 минут"')}${ico('reset5','Сбросить таймер','reset')}</div></div>
 <article class="b-panel b-answer">
 ${is41?full41(x):examBody5(x)}${c==='P'&&(kind==='tickets'||x.current)?`<div class="b-second"><b>Вопрос по выбору</b><p>${esc(chosen||'Выбери вторую тему для устного ответа.')}</p>${link('physics/choice',chosen?'Сменить тему':'Выбрать вопрос','','b-text')}</div>`:''}
 ${kind==='choice'?button('choose5',chosen===x.title?'Снять выбор':'Выбрать для экзамена','check','soft','id="b-choose"'):''}
 <label class="b-draft">Мой ответ<textarea id="b-draft" rows="3" maxlength="10000" placeholder="Запиши ход решения или план устного ответа…">${esc(S.drafts5[uid])}</textarea></label>
 <div class="b-solution">${is41?'':answer5(x)}</div>
 <div class="b-rate"><strong>Самооценка</strong><div class="b-actions" id="b-gradebar">${gradeBar5(x)}</div></div></article>
 <div class="b-worknav">${i?link(pool[i-1].url,'Назад','prev','btn outline'):link(back,'К списку','prev','btn outline')}${pool[i+1]?link(pool[i+1].url,'Дальше'+I('next',18),'','btn solid'):link(back,'Завершить','check','btn solid')}</div>
 <section class="b-under">${(is41||c==='M'&&kind==='tickets'?'':topics.map(k=>`<h3>${esc(topic5(k).title)}</h3>${references5(k)}`).join(''))}${workSources5(x)}</section></div>`
 $('#b-draft').oninput=e=>{if(e.target.value)S.drafts5[uid]=e.target.value;else delete S.drafts5[uid];save();if(memoryOnly)toast('Недостаточно места для сохранения в браузере')}
 if(is41)bind41(x.id);else B4.renderFormulas()
}
let timeHandle5=null,timeLeft5=600
function stopClock5(){
 clearInterval(timeHandle5);timeHandle5=null;timeLeft5=600
}
function timer5(reset){
 const b=$('#b-timer'),paint=()=>{
  b.innerHTML=I(timeHandle5?'pauseGeo':'clock',18)+pad(Math.floor(timeLeft5/60))+':'+pad(timeLeft5%60)
  b.setAttribute('aria-label',(timeHandle5?'Приостановить':'Запустить')+' таймер')
 }
 if(reset){stopClock5();paint();return}
 if(timeHandle5){clearInterval(timeHandle5);timeHandle5=null;paint();return}
 if(!timeLeft5)timeLeft5=600
 const end=Date.now()+timeLeft5*1000
 timeHandle5=setInterval(()=>{
  timeLeft5=Math.max(0,Math.ceil((end-Date.now())/1000))
  if(!timeLeft5){clearInterval(timeHandle5);timeHandle5=null;toast('Время вышло. Проверь свой ответ.')}
  paint()
 },250);paint()
}

const navLink5=(route,name,ic,active)=>link(route,name,ic,active?'active':'')
function top5(p){
 const isSession=page==='session',home=page==='home',dark=document.documentElement.dataset.theme==='dark'
 const header5=$('#hdr')
 header5.innerHTML=`<a href="#home" class="brand" aria-label="Basis · На главную">${emblem5}Basis<span class="v041">@@version@@</span></a>
 <nav aria-label="Основное меню">${navLink5('home','Главная','home',home)}
 <button class="${!home&&!isSession&&page!=='review'?'active':''}" data-act="subjects5">${I('grid').replace('<svg ','<svg class="mob" ')}Предметы ${I('down',15)}</button>
 ${navLink5('session/calendar','Календарь','cal',isSession&&p==='calendar')}
 <button data-act="library5" class="${isSession&&['archive','sources','journal'].includes(p)?'active':''}">${I('shelf').replace('<svg ','<svg class="mob" ')}Библиотека</button>
 </nav><div class="actions">${page==='english'&&rt[1]&&!['tickets','questions'].includes(rt[1])?trHead():''}<button data-act="search5" class="find" aria-label="Поиск по всем предметам">${I('search',18)}<span>Поиск</span><kbd>/</kbd></button>
 ${ico('theme5',dark?'Светлая тема':'Тёмная тема',dark?'day':'night')}${ico('prefs','Настройки и прогресс','settings')}</div>`
 if(home||page==='work'||page==='review'||$('.b-bank')&&!isSession)$('#footer').innerHTML=`<span>Basis @@version@@ · 1 семестр</span><div>${link('session/journal','Мои заметки','','b-text')}${link('session/sources','Источники','','b-text')}${button('prefs','Настройки и прогресс','settings','clear')}</div>`
 $('#trBtn')?.setAttribute('aria-label','Перевод')
 const tool=$('#sessionTools')
 if(isSession){
  $('#session').dataset.view=p
  const session=['home','calendar','guide'].includes(p),code=rt[2]?.match(/^[MGPE]/)?.[0]||(p==='phys'?'P':progress5().subject)||'M'
  tool.innerHTML=session?[['home','Обзор'],['calendar','Календарь'],['guide','Как готовиться']].map(([k,t])=>link('session/'+k,t,'',p===k?'here':'')).join(''):(['cards','exam'].includes(p)?'':['study','phys'].includes(p)?link(course5[code]?.url||'home','К предмету','prev','b-text'):link('home','На главную','prev','b-text'))
 }
}
window.sessionHead=(p,t)=>{document.title=t+' · Basis @@version@@';top5(p)}
function openMenu5(){
 modal('Предметы',courses5.map(c=>{const d=course5[c];return `<a class="b-menu b-${c}" href="#${d.url}">${art5(c)}<strong>${d.title}</strong>${I('next',18)}</a>`}).join(''))
}
function library5(){
 const drafts=Object.keys(S.drafts5).filter(k=>byId5[k]&&S.drafts5[k]?.trim()).map(k=>byId5[k])
 modal('Библиотека',`<div class="b-library">${[['session/archive','Архив ФАКИ','shelf'],['session/sources','Учебники и источники','book'],['session/journal','Мои заметки','pen'],['saved','Закладки курсов','mark'],['english/saved','Закладки английского','talk'],['review','На повторение','reset'],['session/home','Сессия и синхронизация','chart']].map(([u,t,i])=>link(u,t,i,'local')).join('')}</div>${drafts.length?fold5('Мои ответы · '+drafts.length,drafts.map(x=>link(x.url,course5[x.c].short+' · '+esc(x.label+' · '+x.title),'','tocitem')).join('')):''}<h3>Материалы по предметам</h3><div class="b-docs">${courses5.map(c=>button('materials5:'+c,course5[c].short,course5[c].icon,'outline')).join('')}</div>`)
}
function finish5(){
 offerResult5()
 if(page!=='session')top5()
 if(page==="physics"&&rt[1]==="read"){
 mountModel5(+rt[2])
 const last=history.state?.fromTicket41
 if(last&&tickets41[last])$('.reading-layout')?.insertAdjacentHTML('beforebegin','<a class="btn outline" href="#work/P-current-'+last+'" data-ticket-back>'+I('prev',16)+'Вернуться к билету '+last+'</a>')
 }
 if(page==='session')return
 if(page==='work'&&$('.pt-note')){
 const id=+rt[1].split('-').pop()
 for(const elem of $$('.pt-note a[href^="#physics/read/"]'))elem.addEventListener('click',ev=>{
 if(ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey||ev.button)return
 ev.preventDefault(); history.replaceState({...history.state,basisPhysPosition:{hash:location.hash,y:scrollY}},'');history.pushState({fromTicket41:id},'',elem.hash);route()
 })
 }
 const focusTab=$('.b-tabs .is-current')
 if(focusTab)focusTab.parentElement.scrollLeft=Math.max(0,focusTab.offsetLeft-focusTab.parentElement.offsetLeft-10)
 if(['lectures','tasks','tickets','ref','saved','lex','draw','q','task'].includes(page)||['analysis','physics'].includes(page)&&!$('.b5')||page==='english'&&!$('.b5')){
  const c=pickCourse(page)||'G',base=course5[c].url
  main.insertAdjacentHTML('afterbegin',`<div class="b-backbar">${link(base,course5[c].short,'prev','b-text')}${link(coursePath(c),c==='M'||c==='P'?'Программа':'Билеты','','b-text')}${c!=='E'?link(coursePath(c,'tasks'),'Задачи','','b-text')+link(c==='G'?'lectures':base+'/lectures','Лекции','','b-text'):link('english/questions','Вопросы','','b-text')}${button('materials5:'+c,'Материалы','shelf','clear')}</div>`)
 }
 if(page==='q'&&Q[arg-1])$('.question h1')?.insertAdjacentHTML('afterend',currentG5(+arg)+fold5('Формулировка программы 2022/23',esc(prog5.get('G'+arg).title))+'<div class="subtools">'+link('session/study/G'+arg+'/proof','Доказательства','book','btn outline')+link('geometry/tasks/G'+arg,'Задачи по теме','pen','btn outline')+'</div>')
 if(page==='task'&&P[arg-1])$('.connected')?.insertAdjacentHTML('afterbegin',link('geometry/tasks/G'+P[arg-1].g,'Задачи по теме','ref','local'))
}
function action5(act,key,b){
 const x=byId5[rt[1]]
 switch(act){
 case 'variants5':modal('Варианты по механике',physicsVariants5());break
 case 'subjects5':case 'subjects':openMenu5();break
 case 'library5':library5();break
 case 'materials5':modal(course5[key].title,courseInfo5(key));break
 case 'guide5':goto('session/guide');break
 case 'extra5':extraForm5();break
 case 'drop5':dropExtra5(key);break
 case 'ready5':readiness5(key);break
 case 'jump5':case 'date5':selectPlanDate5(key);break
 case 'month5':selectPlanDate5(shiftMonth5(visibleDate5,+key));break
 case 'result5':resultForm5(key);break
 case 'snooze5':snooze5(key);break
 case 'search5':search();break
 case 'theme5':$('#themeBtn').click();top5(rt[1]);break
 case 'shift5':selectPlanDate5(shift5(visibleDate5,+key));break
 case 'now5':selectPlanDate5(today5());break
 case 'credit5':{
  const row=dayRows5[+key],value=!credit5(row,visibleDate5);for(const id of creditParts5(row))progress5().ext['day:'+visibleDate5+':'+id]=value;B4.persist()
  refreshPlan5()
  $('[data-act="credit5:'+key+'"]').focus({preventScroll:true})
  break
 }
 case 'rate5':{
  const rating=grade5(x)===+key?0:+key
  rate5(x,rating)
  $('#b-gradebar').innerHTML=gradeBar5(x);$('[data-act="rate5:'+key+'"]').focus({preventScroll:true})
  toast(rating===3?'Отмечено как освоенное':rating?'Добавлено на повторение':'Оценка снята');break
 }
 case 'timer5':case 'reset5':timer5(act==='reset5');break
 case 'choose5':{
  const s=progress5()
  s.physChosen=s.physChosen===x.title?'':x.title;B4.persist()
  b.innerHTML=I('check')+(s.physChosen?'Снять выбор':'Выбрать для экзамена');toast(s.physChosen?'Вопрос сохранён':'Выбор снят');break
 }
 case 'manual5':{const [c,p]=key.split('-');B4.showManual(c,+p);break}
 case 'cond5':{
  const tag=$('#imtask'+key)
  if(tag)modal('Оригинал условия','<img alt="Задача '+key+'" class="b-scan" src="data:image/png;base64,'+tag.textContent+'">','largepop')
  else toast('Страницы ещё загружаются');break
 }
 case 'scan5':{
  const [id,pg]=key.split('-').map(Number)
  if(!$('#im'+id+'-'+pg)){toast('Страницы ещё загружаются');break}
  if(pop.open)pop.close()
  B4.readPage(id,pg);break
 }
 default:return false
 }
 return true
}
function mainCourse5(){
 const c=pickCourse(page)
 if(rt[1]==='practice')return mock5(c,rt[2]);
 if(!rt[1]||sets5[c].includes(rt[1]))return course5Page(c)
 if(c==='G')return rt[1]==='visual'?home():course5Page(c)
 if(c==='E')return enPage()
 newCourse()
}

window.addEventListener('hashchange',route)
if(location.hash.startsWith('#session/')&&document.readyState==='loading')document.addEventListener('DOMContentLoaded',route,{once:true})
else route()

})()
