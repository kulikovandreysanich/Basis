// Shared first-semester oral programme reader, injected into app.js' closure.
// Preserve old #q/N, #work/M-current-N and draw routes and lecture anchors.
const currentTickets=JSON.parse(document.getElementById('basis-current-tickets').textContent)
const currentPath=(c,n)=>(c==='G'?'geometry':'analysis')+'/ticket/'+n
const ticketRefPath=(c,l,k)=>c==='G'?'lex/'+l+'/'+k:'analysis/read/'+l+'/sec'+k
function writtenTicket(c,n,d,compact=false){
 const root='study-'+c+n+'-'
 const inline=rich
 const ref=idx=>{
   const r=d.refs[Number(idx)];if(!r)return ''
   const [lecture,section,label]=r
   return '<a href="#'+ticketRefPath(c,lecture,section)+'" class="pt-ref tkt-source" data-ticket-reference><strong>Лекция '+lecture+'</strong> '+esc(label)+'</a>'
 }
 const textbook=(page)=>'<button class="pt-ref" type="button" data-ticket-book="'+c+'" data-pdf-page="'+Number(page)+'">'+(c==='M'?'Дымарский':'Беклемишев')+' · с. '+Number(page)+'</button>'
 const blockMath=(s,key=false)=>'<div class="pt-eq'+(key?' pt-key':'')+'"><div class="mathscroll">'+math(s,true)+'</div></div>'
 const heading=(i,label)=>'<h3 class="pt-h" tabindex="-1" id="'+root+'s'+i+'"><span>'+pad(i+1)+'</span>'+inline(label)+'</h3>'
 const jump=(key,title)=>'<button type="button" data-ticket-hop="'+root+key+'">'+title+'</button>'
 let i=0
 const line=s=>{
   if(s[0]==='#')return heading(i++,s.slice(1))
   if(s[0]==='='||s[0]==='!')return blockMath(s.slice(1),s[0]==='!')
   if(/^@\d+$/.test(s))return ref(s.slice(1))
   if(/^%\d+$/.test(s))return textbook(s.slice(1))
   const p2=/^&II(\d+)$/.exec(s);if(p2)return '<button class="pt-ref" type="button" data-ticket-book="M2" data-pdf-page="'+Number(p2[1])+'">Дымарский · ч. II · с. '+Number(p2[1])+'</button>' 
   if(s[0]==='^'&&F[s.slice(1)])return '<figure class="pt-static">'+diagram(s.slice(1))+'<figcaption>'+esc(F[s.slice(1)].title)+'</figcaption></figure>'
   if(s[0]==='?'){const [q,a]=s.slice(1).split('|');return '<details class="pt-q"><summary>'+inline(q)+'</summary><p>'+inline(a)+'</p></details>'}
   return '<p>'+inline(s)+'</p>'
 }
 const short=s=>{if(['!','='].includes(s[0]))return blockMath(s.slice(1)); const ix=s.indexOf('::');return ix<0?'<p>'+inline(s)+'</p>':'<p><strong>'+inline(s.slice(0,ix))+'.</strong> '+inline(s.slice(ix+2))+'</p>'}
 const section=(c==='M'?'Математический анализ':'Аналитическая геометрия')
 return '<div class="pt-note tkt-note" data-current-ticket="'+c+n+'"><div class="pt-topline">МФТИ · '+section+' · 2026/27</div>'+
 (compact?'':'<h2>'+inline(d.title)+'</h2>')+(d.extra?'<p class="pt-question"><strong>Дополнительно для потока Д. А. Терёшина.</strong> Не входит в обязательную подготовку.</p>':'')+'<div class="pt-question">'+inline(d.prompt)+'</div>'+
 '<div class="pt-nav" aria-label="Внутри вопроса">'+jump('outline','План')+jump('refs','Источники')+jump('written','На экзамене')+jump('qa','Самопроверка')+(compact?'':'<button type="button" data-ticket-hop="b-draft">Мой ответ</button>')+'</div>'+
 '<div id="'+root+'outline" class="pt-toc">'+d.steps.map((v,i)=>jump('s'+i,'<span>'+pad(i+1)+'</span>'+inline(v))).join('')+'</div>'+
 '<div class="pt-body">'+(d.parts||[]).map(([q,a])=>'<section class="tkt-part"><h3>'+inline(q)+'</h3><p>'+inline(a)+'</p></section>').join('')+d.body.map(line).join('')+'</div>'+
 officialProgram5(c,n)+'<section id="'+root+'refs"><h3>Где это в лекциях</h3><div class="pt-refs">'+d.refs.map((r,i)=>ref(i)).join('')+'</div></section>'+
 '<section class="pt-exam" tabindex="-1" id="'+root+'written"><small>Вопрос '+n+' · Письменный ответ</small><h3>На экзамене — что написать</h3>'+d.short.map(short).join('')+'</section>'+
 '<section id="'+root+'qa"><h3>Самопроверка</h3>'+d.qa.map(([q,a])=>'<details class="pt-q"><summary>'+inline(q)+'</summary><p>'+inline(a)+'</p></details>').join('')+'</section></div>'
}
function currentTicket(c,n){
 const d=currentTickets[c]?.[n];if(!d)return goto(c==='G'?'geometry':'analysis')
 const currentRoute=currentPath(c,n),course=c==='G'?'geometry':'analysis',label=course5[c].short
 header(label+' · Вопрос '+n)
 const old=history.state?.basisTicketSpot,uid=c+'-'+major5(c)+'-'+n
 const eligible=Object.keys(currentTickets[c]).map(Number).filter(i=>!currentTickets[c][i].extra&&!(c==='G'&&i===10))
 const before=eligible.filter(i=>i<n).at(-1),after=eligible.find(i=>i>n)
 main.innerHTML='<div class="b5 b-work b-'+c+'"><div class="b-crumb">'+link(course,label,'prev','b-text')+'</div><div class="b-worktop"><h1>Вопрос '+n+'</h1><div class="b-actions">'+pin(c==='G'?'q'+n:uid)+button('timer5','10:00','clock','outline','id="b-timer" aria-label="Запустить таймер на 10 минут"')+ico('reset5','Сбросить таймер','reset')+'</div></div><article class="b-panel b-answer">'+writtenTicket(c,n,d)+'<label class="b-draft">Мой ответ<textarea id="b-draft" rows="3" maxlength="10000" placeholder="Запиши доказательство или план ответа…">'+esc(S.drafts5[uid])+'</textarea></label><div class="b-rate"><strong>Самооценка ответа</strong><div class="b-actions" data-current-grades aria-label="Самооценка"></div></div></article><div class="b-worknav">'+(before?link(currentPath(c,before),'Предыдущий вопрос','prev','btn outline'):link(course,'К программе','prev','btn outline'))+(after?link(currentPath(c,after),'Следующий вопрос','next','btn solid'):link(course,'К программе','check','btn solid'))+'</div></div>'
 $('#b-draft').oninput=e=>{if(e.target.value)S.drafts5[uid]=e.target.value;else delete S.drafts5[uid];save();if(memoryOnly)toast('Недостаточно места для сохранения в браузере')}
 function grades(){
  const grade=window.basisTicketProgress?.get(c,n)||0
  const holder=main.querySelector('[data-current-grades]')
  if(!holder)return
  holder.innerHTML=[[1,'Повторить'],[2,'С подсказкой'],[3,'Знаю']].map(([v,l])=>'<button class="btn '+(grade===v?'solid':'outline')+'" type="button" data-current-grade="'+v+'" aria-pressed="'+(grade===v)+'">'+l+'</button>').join('')
  holder.onclick=e=>{const b=e.target.closest('[data-current-grade]');if(!b)return;const g=+b.dataset.currentGrade;window.basisTicketProgress?.set(c,n,grade===g?0:g);grades();holder.querySelector('[data-current-grade="'+g+'"]').focus({preventScroll:true})}
 }
 grades()
 if(old&&old.hash===location.hash&&Number.isFinite(old.y))requestAnimationFrame(()=>document.fonts.ready.then(()=>requestAnimationFrame(()=>{if(main.querySelector('[data-current-ticket="'+c+n+'"]'))window.scrollTo(0,old.y)})))
}
const programmeURLs={}
let geoBookURL=''
function openCurrentBook(c,page){
 if(c==='M'||c==='M2')return B4.showManual(c,page)
 if(c==='Programme-M'||c==='Programme-G'){
  const key=c.slice(-1),el=document.getElementById('programme-'+key)
  if(!el){toast('Программа ещё загружается.');return}
  programmeURLs[key]??=URL.createObjectURL(new Blob([Uint8Array.from(atob(el.textContent),v=>v.charCodeAt(0))],{type:'application/pdf'}))
  window.open(programmeURLs[key]+'#page='+page,'_blank','noopener');return
 }
 const node=document.getElementById('beklemishev')
 if(!node){toast('Книга ещё загружается. Попробуйте снова.');return}
 if(!geoBookURL){const bytes=Uint8Array.from(atob(node.textContent),v=>v.charCodeAt(0));geoBookURL=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}))}
 window.open(geoBookURL+'#page='+page,'_blank','noopener')
}
window.basisOpenGeometryBook=(page=1)=>openCurrentBook('G',page)
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 const a=e.target.closest?.('[data-ticket-reference],[data-ticket-book],[data-ticket-hop],[data-ticket-back]');if(!a)return
 if(a.hasAttribute('data-ticket-hop')){e.preventDefault();const el=document.getElementById(a.dataset.ticketHop);if(el?.id==='b-draft')el.focus({preventScroll:true});el?.scrollIntoView({block:'start'});return}
 if(a.hasAttribute('data-ticket-book')){e.preventDefault();openCurrentBook(a.dataset.ticketBook,Number(a.dataset.pdfPage));return}
 if(a.hasAttribute('data-ticket-back')&&(history.state?.basisTicketFrom||history.state?.fromTicket41)){e.preventDefault();history.back();return}
 if(!a.hasAttribute('data-ticket-reference'))return
 e.preventDefault();const hash=location.hash
 history.replaceState({...history.state,basisTicketSpot:{hash,y:scrollY}},'')
 history.pushState({basisTicketFrom:hash},'',a.hash);route()
})
function currentBack(){
 const from=history.state?.basisTicketFrom
 if(!from||!/^#(?:q\/\d+|(?:geometry|analysis)\/ticket\/\d+|work\/(?:M-current|G-tickets)-\d+|draw\/[\d/]+)$/.test(from))return
 if(!['lex','analysis'].includes(page)||main.querySelector('[data-ticket-back]'))return
 main.insertAdjacentHTML('afterbegin','<a class="btn outline tkt-back" data-ticket-back href="'+esc(from)+'">← Вернуться к вопросу</a>')
}

// The older session database groups topics differently (31 mechanics themes vs 29 current questions).
// Use the catalogue's source mapping, never the legacy topic number as an exam number.
window.basisCurrentForLegacy=(id)=>{
 const matches=catalogue.filter(x=>x.current&&x.topics.includes(id))
 if(!matches.length)return ''
 return '<section class="current-legacy"><h3>Вопросы действующей программы</h3><div class="pt-refs">'+matches.map(x=>link(x.url,esc(x.label)+' · '+esc(currentTickets[x.c]?.[x.id]?.title||x.title),'ticket','pt-ref')).join('')+'</div><p>По ссылкам — актуальный ответ, выжимка и проверенные источники. Сами темы архива и личные записи сохранены.</p></section>'
};
