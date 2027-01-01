// General English L3. Marked work stays local, separate from ticket grades and ISTOK.
const train6=(()=>{
'use strict'
const {course:{questions:bank,grammar,lessons},skills,video,writing}=JSON.parse($('#english-course').textContent)
const codes=Object.keys(bank),levels=['B1+','B2','B2 с усложнением']
const modules=['Personal Best','World Around Us','Social Issues']
const names={lesson:'Маргит и кампус',start:'Первая проба',speak:'Устная речь',dialog:'Диалог',video:'Видео',listening:'Аудирование',reading:'Чтение',lex:'Лексика',grammar:'Грамматика',write:'Письмо',map:'Карта семестра',progress:'Результаты'}
const ico6={speak:'mic6',video:'film6',listening:'ear6',reading:'book',write:'pen',lex:'layers',grammar:'edit',start:'grid',progress:'chart',map:'shelf',dialog:'talk'}
Object.assign(icons,{
 mic6:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/>',
 ear6:'<path d="M3 16v-5a9 9 0 0 1 18 0v5M6 12H3v6a2 2 0 0 0 2 2h2v-7zM18 12h3v6a2 2 0 0 1-2 2h-2v-7z"/>',
 film6:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/>'
})
const active=()=>english()&&['train','check'].includes(rt[1])
const ctl=()=>rt[1]==='check', mode=()=>ctl()?'check':'train'
const url=(path='',m=mode())=>'english/'+m+(path?'/'+path:'')
const go=(path,label,icon='',style='btn outline',m)=>link(url(path,m),label,icon,style)
const act=(id,label,icon='',style='btn solid')=>`<button type="button" data-lab="${id}" class="${style}">${icon?I(icon,18):''}${label}</button>`
const fine=s=>`<p class="el-fine">${s}</p>`
const bar=s=>`<div class="el-actions">${s}</div>`
const fold=(t,s,open=false)=>`<details class="el-fold" ${open?'open':''}><summary>${t}${I('down',16)}</summary><div>${s}</div></details>`
const option=(value,label,sel)=>`<option value="${esc(value)}" ${sel?'selected':''}>${esc(label)}</option>`
const bind=(id,fn)=>{const node=main.querySelector('[data-lab="'+id+'"]');if(node)node.onclick=fn;return node}
const getQ=id=>{const [t,n]=id.split('.');return EN[t-1].questions[n-1]}
const vcode=['12.1','1.2','11.2'], isVid=id=>/^v[123]$/.test(id)
const vdata=id=>video[+id.slice(1)-1]
const sample=id=>getQ(id).answer.map(t=>`<p lang="en">${esc(t)}</p>`).join('')
const sources=id=>bar(bank[id].links.map(([l,u])=>`<a href="${esc(u)}" class="b-text" target="_blank" rel="noopener noreferrer">${esc(l)} ${I('jumpGeo',13)}</a>`).join(''))
const tips=id=>`<p>${esc(bank[id].goal)}</p>`+bank[id].phrases.map(p=>fold(esc(p.en),esc(p.ru)+'<p lang="en">'+esc(p.example)+'</p>')).join('')
const strip=t=>String(t||'').trim().toLowerCase().normalize('NFKC').replace(/[‘’]/g,"'").replace(/[-‐‑–—]/g,'-').replace(/\s+/g,' ').replace(/[.!?,;:]+$/,'').trim()
const words=t=>t.match(/[A-Za-z]+(?:['’\-][A-Za-z]+)*/g)||[]
const correct=(q,v)=>q.accept.some(a=>strip(a)===strip(v))
const pct=x=>Math.round(100*x.score/x.max)
const clock=s=>pad(Math.floor(s/60))+':'+pad(s%60)
const date=t=>new Date(t).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
const safeId=k=>typeof k==='string'&&/^[a-z0-9.]{1,18}$/.test(k)
const own=(o,k)=>Object.hasOwn(o,k)
const empty=()=>({log:[],drafts:{},steps:{}})
const validPath=p=>typeof p==='string'&&own(paths,p)
const paths={}
function task(path,title,mins=10){
 const uid='E-lab-'+path.replaceAll('/','-')
 paths[path]={uid,c:'E',title,label:'Английский',mins,url:url(path,'train')}
 byId5[uid]=paths[path]
}
task('lesson','Маргит и кампус',12)
for(const key of ['reading','listening','start'])task(key,names[key],key==='start'?5:15)
for(let i=1;i<=3;i++){
 task('grammar/'+i,'Грамматика · '+modules[i-1])
 task('video/'+i,'Видео · '+video[i-1].title,5)
 task('speak/v'+i,'Обсудить · '+video[i-1].title,5)
 task('write/v'+i,'Резюме · '+video[i-1].title)
}
for(let i=1;i<=12;i++)task('speak/card'+i,'Проговорить билет '+i)
for(const id of codes){
 for(const k of ['speak','lex','write'])task(k+'/'+id,names[k]+' · '+id+' · '+bank[id].title)
 task('speak/new'+id,'Новая ситуация · '+id+' · '+bank[id].title)
}
for(const [key,w] of Object.entries(writing))task('write/'+key,w.title,w.minutes)
for(const k of Object.keys(names))if(k!=='dialog')addEntry(url(k,'train'),'Английский · Тренажёр',names[k],'General English L3 B2 '+(k==='speak'?'микрофон speaking диалог':k))
for(const id of codes)addEntry(url('lex/'+id,'train'),'Лексика · '+id,bank[id].title,bank[id].phrases.map(p=>p.en+' '+p.ru).join(' '))
function clean(data){
 const x=empty()
 if(!data||typeof data!=='object')return x
 for(const r of (Array.isArray(data.log)?data.log:[]).slice(-180)){
  if(!r||!validPath(r.path)||!Number.isFinite(r.at)||!['train','check'].includes(r.mode)||!(r.max>0&&r.max<=100&&r.score>=0&&r.score<=r.max)||!Number.isFinite(r.score)||!Number.isFinite(r.max))continue
  const y={path:r.path,mode:r.mode,at:r.at,score:r.score,max:r.max,skill:r.path.split('/')[0]}
  if(typeof r.text==='string'&&['write','lex'].includes(y.skill))y.text=r.text.slice(0,5000)
  if(typeof r.note==='string')y.note=r.note.slice(0,300)
  if(validPath(r.next))y.next=r.next
  if([0,.5,1].includes(r.dialog))y.dialog=r.dialog
  if(Array.isArray(r.details))y.details=r.details.slice(0,32).filter(a=>Array.isArray(a)&&a.length===4).map(a=>a.map(t=>String(t).slice(0,650)))
  if(Array.isArray(r.weak))y.weak=r.weak.filter(Number.isInteger).slice(0,12)
  if(Array.isArray(r.levels))y.levels=r.levels.filter(n=>[0,1,2].includes(n)).slice(0,4)
  x.log.push(y)
 }
 for(const [key,v] of Object.entries(data.drafts||{})){
  const [m,k,id]=key.split('/')
  if(!['train','check'].includes(m)||k!=='write'||!validPath(k+'/'+id)||typeof v?.text!=='string')continue
  x.drafts[m+'/'+k+'/'+id]={text:v.text.slice(0,5000),start:Number.isFinite(v.start)?v.start:0}
 }
 for(const [k,n] of Object.entries(data.steps||{}))if(/^(train|check)\/(1[012]|[1-9])\.[123]\/[012]$/.test(k)&&Number.isInteger(n)&&n>=0&&n<=4)x.steps[k]=n
 return x
}
const restore=data=>{S.lab6=clean(data)}
restore(S.lab6)
window.basisLabHas=x=>{const d=clean(x);return !!(d.log.length||Object.keys(d.drafts).length)}
const log=()=>S.lab6.log.filter(x=>x.mode===mode())
const last=k=>log().filter(r=>r.skill===k).at(-1)
let stored=true
const saveLab=()=>{
 try{localStorage.setItem(storeKey,JSON.stringify(S));stored=true;return true}catch{stored=false;toast('Нет места в браузере. Сейчас сохрани прогресс в JSON.');return false}
}
function record(path,score,max,extra={}){
 const result={at:Date.now(),mode:mode(),skill:path.split('/')[0],path,score,max,...extra}
 S.lab6.log.push(result);S.lab6.log=S.lab6.log.slice(-180);saveLab()
 return result
}
let disposers=[]
function leave(){for(const done of disposers.splice(0))done()}
function every(fn,delay=250){
 const timer=setInterval(fn,delay);disposers.push(()=>clearInterval(timer))
}
const modeName=()=>ctl()?'Контроль':'Практика'
function frame(title,body,subtitle='',home=false){
 leave()
 document.title=title+' · Английский язык · Basis @@version@@'
 top5()
 const tabs=`<div class="el-modes" aria-label="Режим">${['train','check'].map((m,i)=>`<a href="#${url(rt[2]==='progress'?'progress':'',m)}" ${mode()===m?'aria-current="page"':''}>${i?'Контроль':'Практика'}</a>`).join('')}</div>`
 main.innerHTML=`<section class="b5 b-E el" id="el">
 <div class="el-top"><div class="b-crumb">${link('english','Английский','prev','b-text')}${home?'':I('next',14)+go('','Тренажёр','','b-text')}</div>
 ${home||rt[2]==='progress'?tabs:`<span class="el-mode">${modeName()}${ctl()?' без подсказок':''}</span>`}</div>
 <div class="el-head"><h1>${esc(title)}</h1>${home?bar(go('map','Карта семестра','shelf','b-text')+go('progress','Результаты','chart','b-text')):''}</div>
 ${subtitle?fine(subtitle):''}${body}</section>`
 main.focus({preventScroll:true});window.scrollTo(0,0)
}
const context=id=>`<label class="el-field">Вопрос билета<select id="el-id">${codes.map(k=>option(k,k+' · '+bank[k].title,id===k)).join('')}</select></label>`
const selectPath=(prefix,el='#el-id')=>{if($(el))$(el).onchange=e=>goto(url(prefix+e.target.value))}
const stepKey=(id,n)=>mode()+'/'+id+'/'+n
function suggest(){
 const entries=log(),pick=entries.filter(x=>!entries.some(y=>y.at>x.at&&(y.path===x.path||y.path===x.next))&&pct(x)<75)
 if(!entries.length)return 'start'
 if(pick.length)return pick.at(-1).next||pick.at(-1).path
 const recent=entries.at(-1)
 if(recent.next&&recent.next!==recent.path)return recent.next
 const pending=['video/2','speak/v2','listening','reading','write/v2','grammar/1','lex/1.2']
 return pending.find(k=>!entries.some(x=>x.skill===k.split('/')[0]))||'speak/new'+(codes.find(id=>!entries.some(r=>r.path==='speak/new'+id))||'1.2')
}
function entry(){
 return `<div class="el-entry">${link('english/train','Тренажёр английского','mic6','btn solid')}${link('english/train/video/2','Видео','film6','b-text')}${link('english/train/listening','Аудирование','ear6','b-text')}${link('english/train/reading','Чтение','book','b-text')}${link('english/train/write/1.2','Письмо','pen','b-text')}${link('english/train/progress','Результаты','chart','b-text')}</div>`
}
function tools(n,i){
 const id=n+'.'+i
 return `<div class="el-qtools">${go('speak/'+id,'Ответить вслух','mic6','btn soft','train')}${go('lex/'+id,'Три выражения','layers','b-text','train')}${go('write/'+id,'Написать ответ','pen','b-text','train')}</div>`
}
function wave(){
 const bars=[8,13,21,12,30,52,72,37,22,38,30,19,13,25,18,9,31,60,72,41,89,104,74,28,37,19,14,32,57,30,15,29,20,10,12]
 return `<svg class="el-wave" viewBox="0 0 320 160" fill="none" aria-hidden="true"><rect x="11" y="20" width="258" height="105" rx="52" fill="var(--paper)" transform="rotate(-7 140 73)"/><path d="m55 109 -12 39 47-29" fill="var(--paper)"/><circle cx="276" cy="99" r="37" fill="var(--action)"/><path d="M276 117v9m-10 0h20m-24-27a14 14 0 0 0 28 0" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="270" y="79" width="12" height="27" rx="6" fill="#fff"/><g transform="rotate(-7 140 73)" stroke-linecap="round" stroke-width="3.5">${bars.map((v,i)=>`<path stroke="${i>15&&i<26?'var(--course)':'var(--tint)'}" d="M${36+i*5.95} ${73-v*.36}v${v*.72}"/>`).join('')}</g></svg>`
}
const routeText={speak:'36 вопросов, диалог и запись ответа',listening:'Четыре блока с двумя прослушиваниями',reading:'Заголовки, детали и резюме текста',write:'Билеты, письма и резюме видео',lex:'108 выражений в контексте',grammar:'Три модуля и разбор ошибок'}
function home(){
 const next=suggest(),first=next==='start',draftKey=Object.keys(S.lab6.drafts).find(k=>k.startsWith(mode()+'/'))
 const row=(k,path)=>`<a class="el-row" href="#${url(path)}">${I(ico6[k],23)}<span><b>${names[k]}</b><small>${routeText[k]}</small></span>${last(k)?'<strong>'+pct(last(k))+'%</strong>':''}${I('next',16)}</a>`
 const target=paths[next]
 const desc=first?'Проверь три темы семестра и прочитай короткую заметку. По ответам Basis предложит следующее задание.':log().some(r=>pct(r)<75&&[r.next,r.path].includes(next))?'Вернись к материалу, который вызвал трудности. Попробуй ответить без подсказки.':'Попробуй следующий формат и сравни результат с прошлыми попытками.'
 frame('Тренажёр английского',`
 <div class="el-hero"><div><span>General English L3　·　B1+ – B2</span><h2>${first?'С чего начать?':esc(target.title)}</h2><p>${desc}</p>${bar(go(next,(first?'Начать':'Продолжить')+' · '+target.mins+' мин','playGeo','btn solid')+(draftKey?go(draftKey.split('/').slice(1).join('/'),'Открыть черновик','pen','b-text'):first?go('lesson','Маргит · 12 мин','clock','b-text'):go('start','Пройти пробу','','b-text')))}</div>${wave()}</div>
 <div class="el-grid el-hub"><section><h2>Выбери навык</h2><div class="el-list">
 ${row('speak','speak/1.2')+row('listening','listening')+row('reading','reading')+row('write','write/1.2')+row('lex','lex/1.2')+row('grammar','grammar/1')}</div></section>
 <section><h2>Видео и обсуждение</h2>
 <a class="el-poster" href="#${url('video/2')}"><video muted playsinline preload="metadata" src="${media('v2')}#t=0.5" aria-hidden="true"></video><span>${I('playGeo',17)} 0:32</span></a>
 ${[2,1,3].map(n=>`<a class="el-episode" href="#${url('video/'+n)}">${I('film6',19)}<span lang="en">${esc(video[n-1].title)}</span>${I('next',16)}</a>`).join('')}</section></div>
 ${fold('Как выбирается сложность',`<p>Для письма ориентир — B2. Чтение, аудирование и устную речь проверяй отдельно. Проба помогает выбрать тему. Итоги показаны по навыкам без пересчёта в общий CEFR.</p><p>В чтении и аудировании после каждого блока от 85% верных ответов дают ступень вверх, 25% и ниже — вниз. Средний результат сохраняет сложность.</p>`)}
 ${bar(link('english/tickets','Все билеты','ticket','b-text')+go('map','Занятия и домашние задания','shelf','b-text')+go('lesson','Занятие о Маргите','clock','b-text'))}`,
 ctl()?'Подсказки скрыты. В отдельную историю контроля попадают только завершённые попытки. ИСТОК не подключён.':'Можно пользоваться подсказками. Практика хранится отдельно от контроля и не меняет рейтинг ИСТОК.',true)
}
function media(key){
 const source=document.getElementById('en-'+key)
 return source?'data:'+(key[0]==='v'?'video/webm':'audio/mpeg')+';base64,'+source.textContent:''
}
function courseMap(){
 frame('Карта семестра',modules.map((name,i)=>{
 const rows=lessons.filter(l=>l.module===i+1)
 return fold((i+1)+'. '+name,bar(go('grammar/'+(i+1),'Грамматика','edit')+go('video/'+(i+1),'Видеозадание','film6')+`<a class="b-text" target="_blank" rel="noopener noreferrer" href="https://lms.mipt.ru/mod/resource/view.php?id=${[254313,256770,258863][i]}">Словарь модуля ${I('jumpGeo',16)}</a>`)+rows.map(l=>`<a class="el-lesson" target="_blank" rel="noopener noreferrer" href="${esc(l.url)}"><b>${esc(l.label)} · ${esc(l.title)} ${I('jumpGeo',14)}</b><small>${esc(l.task)}</small></a>`).join(''),i===0)
 }).join('')+fold('Источники и критерии',`<p>Формулировки билетов и шкала Speaking взяты из курса. Примеры ответов, подсказки, тексты, ролики и ключи подготовлены для самостоятельной работы в Basis.</p>${bar([['Билеты',250104],['Оценивание',259436]].map(([t,n])=>`<a class="b-text" href="https://lms.mipt.ru/mod/resource/view.php?id=${n}" target="_blank" rel="noopener noreferrer">${t} ${I('jumpGeo',15)}</a>`).join(''))}`),'23 аудиторных занятия и 24 домашних задания. Для открытия источников в LMS может понадобиться вход.')
}
// Practice feedback and reviews reuse the normal calendar rows and its carry rules.
function plan(path,at){
 const target=paths[path],days=new Set(allAttempts5().map(x=>x.d)),ext=progress5().ext
 let d=shift5(dayKey5(new Date(at||Date.now())),1)
 if(d<today5())d=today5()
 while(rest5(d)||days.has(d))d=shift5(d,1)
 const key='extra:'+d+':'+target.uid
 const line=()=>link(dayRoute5(d),'В плане на '+fmtDay5(d),'cal','b-text')
 const node=$('#el-plan')
 if(!node)return
 node.innerHTML=ext[key]?line():act('plan','Повторить '+fmtDay5(d),'cal','btn outline')
 bind('plan',()=>{
  ext[key]=target.mins;B4.persist();node.innerHTML=line()
  toast('В план добавлено занятие на '+target.mins+' мин')
 })
}
function detailRows(rows){
 return (rows||[]).map(([q,given,answer,why])=>`<div class="el-check"><b>${esc(q)}</b><p>${esc(given)}${answer?`<span> · ${esc(answer)}</span>`:''}</p>${fine(esc(why))}</div>`).join('')
}
function finish(r,after='',more=''){
 const target=r.next||r.path
 frame(names[r.skill]+' · результат',`<div class="el-result"><div class="el-total"><strong>${r.score} / ${r.max}</strong>${r.levels?.length?'<span>'+r.levels.map(i=>levels[i]).join(' → ')+'</span>':''}</div>
 <div><h2>${esc(paths[r.path].title)}</h2><p>${esc(r.note||'Посмотри разбор и повтори сложные места.')}</p>
 ${bar((r.next&&r.next!==r.path?go(r.next,'Дальше · '+esc(names[r.next.split('/')[0]]),'arrow','btn solid'):'')+act('again','Ещё раз','reset','btn outline')+'<span id="el-plan"></span>')}</div></div>
 ${after}${more}${detailRows(r.details)}
 ${bar(go('','К тренажёру','prev')+go('progress','Все результаты','chart','btn soft'))}`,
 stored?((ctl()?'Сохранено в истории контроля.':'Сохранено в истории практики.')+' Только в этом браузере и при экспорте прогресса.'):'Не удалось записать результат в браузер. Сохрани прогресс в JSON до закрытия вкладки.')
 bind('again',render);plan(target,r.at)
}
const stepNames=['Впереди','Узнаю','Вспоминаю','В одной ситуации','Редкое повторение']
function vocabularyReport(){
 const touched=codes.filter(id=>bank[id].phrases.some((_,i)=>own(S.lab6.steps,stepKey(id,i))))
 const scores=touched.flatMap(id=>bank[id].phrases.map((_,i)=>S.lab6.steps[stepKey(id,i)]||0))
 if(!scores.length)return ''
 const totals=[1,2,3,4].map(i=>stepNames[i]+' · '+scores.filter(n=>n===i).length)
 return fold('Словарь · '+scores.length+' из 108',fine(totals.join('　'))+touched.map(id=>`<div class="el-check">${go('lex/'+id,esc(id+' · '+bank[id].title),'layers','b-text')}${bank[id].phrases.map((p,i)=>`<p>${esc(p.en)} <small> · ${stepNames[S.lab6.steps[stepKey(id,i)]||0]}</small></p>`).join('')}</div>`).join(''))
}
function progress(){
 const entries=log()
 const card=k=>{
  const runs=k==='dialog'?entries.filter(r=>r.dialog!=null).map(r=>({...r,score:r.dialog,max:1})):entries.filter(r=>r.skill===k)
  const recent=runs.at(-1)
  return `<div class="el-stat">${I(ico6[k],19)}<b>${names[k]}</b>${recent?`<span class="el-plot" aria-label="Последние результаты">${runs.slice(-8).map(r=>`<i title="${date(r.at)} · ${pct(r)}%" style="height:${Math.max(5,pct(r))}%"></i>`).join('')}</span><span>${recent.score} / ${recent.max}</span>`:'<small>Ещё не проверено</small>'}</div>`
 }
 const target=suggest(),d=Object.keys(S.lab6.drafts).filter(k=>k.startsWith(mode()+'/'))
 const report=entries.slice().reverse().map(r=>fold(esc(paths[r.path].title)+'　'+r.score+' / '+r.max,
  fine(date(r.at)+' · '+esc(r.note||''))+(r.text?`<p class="el-original" lang="en">${esc(r.text)}</p>`:'')+
  detailRows(r.details)+bar(go(r.path,'Повторить','reset')+(r.text&&r.skill==='write'?act('edit-'+r.at,'Доработать','pen','btn soft'):'')))).join('')
 frame('Результаты',`<div class="el-grid el-stats"><div class="el-list">${['reading','listening','speak','dialog','write','video','lex','grammar'].map(card).join('')}</div>
 <div class="el-aside"><h2>Следующее занятие</h2><p>${esc(paths[target].title)}</p>${bar(go(target,'Начать','playGeo','btn solid')+'<span id="el-plan"></span>')}
 ${fine('Столбики показывают до восьми последних попыток слева направо. Устная речь и письмо — самооценка. Диалог учтён и в сумме за речь, и отдельно.')}
 ${d.length?'<h3>Черновики</h3>'+d.map(k=>go(k.slice(mode().length+1),esc(paths[k.slice(mode().length+1)].title),'pen','b-text')).join('<br>'):''}</div></div>
 ${vocabularyReport()}<h2 class="el-section">История · ${entries.length}</h2>${report||fine('Здесь появятся результаты после сдачи задания.')}
 ${fine('Хранятся последние 180 попыток двух режимов. Сохрани прогресс в JSON для переноса. Записи микрофона в историю не попадают.') }`,
 'Отдельные результаты по навыкам. Проба подбирает задания и не определяет общий уровень CEFR.')
 plan(target)
 for(const r of entries)if(r.text&&r.skill==='write')bind('edit-'+r.at,()=>revise(r))
}
function ask(items,{submit='Проверить',above=[],before='',suffix=''}={}){
 return `<form id="el-form" novalidate>${before}${items.map((q,i)=>`<fieldset class="el-item">
 <legend>${i+1}. ${esc(q.q||q.prompt)}</legend>${above[i]||''}
 ${q.options?.length?`<div class="el-opts">${q.options.map((o,j)=>`<label><input required type="radio" name="q${i}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div>`:
 `<input type="text" aria-label="Ответ ${i+1}" name="q${i}" maxlength="180" placeholder="Введи ответ" autocomplete="off" autocapitalize="off" spellcheck="false" required>`}
 </fieldset>`).join('')}${suffix}
 <p class="el-alert" role="alert"></p><div class="el-actions"><button class="btn solid" type="submit">${I('check',18)}${submit}</button><span id="el-count"></span></div></form>`
}
function check(items,next,guard){
 const f=$('#el-form'),feedback=f.querySelector('.el-alert')
 const values=()=>{const data=new FormData(f);return items.map((q,i)=>String(data.get('q'+i)||'').trim())}
 const update=()=>{$('#el-count').textContent='Отмечено '+values().filter(Boolean).length+' из '+items.length;feedback.textContent=''}
 f.oninput=update;update()
 f.onsubmit=e=>{
  e.preventDefault()
  const v=values(),missing=v.indexOf('')
  if(missing>=0){
   feedback.textContent='Нет ответа на вопрос '+(missing+1)+'.'
   f.querySelector('[name=q'+missing+']').focus();return
  }
  if(guard){const message=guard();if(message){feedback.textContent=message;return}}
  const marks=items.map((q,i)=>correct(q,v[i]))
  const rows=items.map((q,i)=>[q.q||q.prompt,(marks[i]?'✓ ':'Твой ответ — ')+v[i],marks[i]?'':'Ответ — '+q.accept.join(' / '),q.why])
  next({score:marks.filter(Boolean).length,max:items.length,marks,rows})
 }
}
function lesson(){
 const q=[
  {q:'Local residents should benefit ___ tourism.',options:[],accept:['from'],why:'Benefit from связывает получателя пользы и её источник.'},
  {q:'There is a shortage ___ affordable housing.',options:[],accept:['of'],why:'A shortage of показывает, чего не хватает.'},
  {q:'With rents rising, some families are feeling the pinch. What has changed?',options:['They feel closer to their neighbours.','They are under financial pressure.','They have found better housing.'],accept:['They are under financial pressure.'],why:'Feel the pinch значит ощутить нехватку денег.'},
  {q:'Start with the building. The council turned the warehouse into a gallery. → The warehouse ___ into a gallery.',options:[],accept:['was turned','was turned by the council'],why:'В центре внимания теперь здание. В Past Simple нужны was и причастие turned. Можно добавить by the council в конце предложения.'}
 ]
 frame('Маргит и кампус',`<div class="el-grid"><aside class="el-aside"><h2>От туризма к жизни в кампусе</h2>
 <p>В приморском городке открылась галерея. Местные магазины получили новых покупателей, а арендаторы столкнулись с ростом цен.</p>
 ${fine('2 мин на предлоги и значение идиомы, ещё 3 мин на пассив. Затем устный ответ про кампус, возражение и разбор.')}
 ${ctl()?'':bar(link('english/1/2','Вспомнить билет 1.2','ticket','b-text')+go('video/2','Посмотреть сюжет','film6','b-text'))}</aside>${ask(q,{submit:'Проверить разминку'})}</div>`,'Занятие на 12 минут. Разминка и устная часть сохраняются отдельно.')
 check(q,({score,max,rows})=>finish(record('lesson',score,max,{details:rows,next:'speak/new1.2',note:'Осталось 7 минут. За 3 минуты обсуди последствия открытия кампуса, за 2 ответь на возражение. Ещё 2 минуты отведи на прослушивание и самооценку.'})))
}
function starter(){
 const text='A student group offered a free bike check on campus. A month later, twice as many students used the service. The team wanted to credit its new posters, but the bike shop across the road had closed the week before. Nobody asked the new visitors why they came.'
 const items=[grammar[0],grammar[12],grammar[28],{q:'Why is it hard to measure the impact of the posters?',options:['The posters went up after the survey.','Students had fewer places to get help.','The number of visits did not change.'],accept:['Students had fewer places to get help.'],why:'Мастерская через дорогу закрылась. Это ещё одно возможное объяснение роста посещаемости.'}]
 frame(names.start,`<div class="el-grid"><aside class="el-aside"><h2>Campus news</h2> <p lang="en">${text}</p>${fine('Текст нужен для четвёртого вопроса. Первые три проверяют языковые темы разных модулей.')}</aside>${ask(items,{submit:'Подобрать занятие'})}</div>`,
 'Четыре вопроса займут около пяти минут. Результат останется только в разделе «'+modeName()+'».')
 check(items,({score,max,marks,rows})=>{
  const miss=marks.indexOf(false)
  const next=miss<0?'video/2':miss===3?'reading':'grammar/'+(miss+1)
  const note=miss<0?'Начни с видео об аренде. Отдели мнение героя от того, что показывают числа.':miss===3?'В чтении потренируйся находить доказательства для каждого вывода.':'Начни с модуля '+(miss+1)+'. Повтори тему «'+items[miss].topic+'».'
  finish(record('start',score,max,{details:rows,note,next,weak:marks.flatMap((ok,i)=>ok?[]:[i])}))
 })
}
function grammarRound(n,chosen){
 const path='grammar/'+n,prev=log().filter(r=>r.path===path).at(-1)
 const begin=last('start')?.weak?.includes(n-1)?0:1
 const level=chosen??(prev?adjust(prev.levels[0],prev.score,prev.max):begin)
 const items=grammar.filter(q=>q.module===n&&q.level===level)
 const tabs=`<div class="el-links">${modules.map((t,i)=>go('grammar/'+(i+1),(i+1)+'. '+t,'',n===i+1?'btn soft':'btn outline')).join('')}</div>`
 frame('Грамматика',tabs+`<div class="el-grid"><aside class="el-aside"><h2>${modules[n-1]}</h2>
 ${fine('Четыре задания на выбор формы и преобразование фразы. Впиши только пропущенные слова.')}
 <label class="el-field">Сложность<select id="el-level">${levels.map((l,i)=>option(i,l,i===level)).join('')}</select></label>
 ${bar(go('map','К занятиям и словарям','shelf','b-text'))}</aside>${ask(items)}</div>`,
 'Оценка за блок появится после проверки. Следующая сложность зависит от результата.')
 $('#el-level').onchange=e=>grammarRound(n,+e.target.value)
 check(items,({score,max,rows,marks})=>{
  const nextLevel=adjust(level,score,max),first=marks.indexOf(false)
  finish(record(path,score,max,{details:rows,levels:[level],note:first<0?'Все формы верны. Попробуй использовать их в собственном ответе.':'Повтори тему «'+items[first].topic+'». Следующий блок — '+levels[nextLevel]+'.',next:level===2&&score===max?'speak/new'+['2.1','1.2','6.3'][n-1]:path}))
 })
}
function adjust(l,s,m){return Math.max(0,Math.min(2,l+(s*100>=85*m?1:s*100<=25*m?-1:0)))}
function listenAudio(index){
 const audio=$('#el-audio'),btn=$('[data-lab=play]'),note=$('#el-plays'),meter=$('#el-meter'),position=$('#el-position')
 let remaining=2,started=false,allowed=false,closed=false
 audio.src=media('a'+index)
 function sync(){
  if(closed)return
  btn.disabled=closed||(!remaining&&!started)
  btn.textContent=!audio.paused?'Пауза':started?'Продолжить':remaining===1?'Ещё раз':remaining?'Слушать':'Прослушано'
  note.textContent='Осталось запусков · '+remaining
  if(Number.isFinite(audio.duration)){
   meter.value=audio.currentTime/audio.duration
   position.textContent=clock(Math.floor(audio.currentTime))+' / '+clock(Math.ceil(audio.duration))
  }
 }
 audio.onplaying=()=>{
  if(closed){audio.pause();return}
  if(!started){started=true;remaining--}
  allowed=true;sync()
 }
 audio.onloadedmetadata=audio.ontimeupdate=audio.onpause=sync
 audio.onended=()=>{started=false;sync()}
 audio.onerror=()=>{note.textContent='Браузеру не удалось открыть MP3. Открой файл в другом браузере.';btn.disabled=true}
 btn.onclick=async()=>{
  if(!audio.paused){audio.pause();return}
  if(closed||!started&&!remaining)return
  btn.disabled=true
  try{await audio.play()}catch{btn.disabled=false;note.textContent='Звук недоступен. Проверь настройки воспроизведения.'}
 }
 disposers.push(()=>{closed=true;audio.pause();audio.onplaying=audio.onpause=audio.ontimeupdate=audio.onloadedmetadata=audio.onended=audio.onerror=null})
 sync()
 return ()=>allowed?'':'Сначала прослушай запись.'
}
function blocks(skill){
 const reading=skill==='reading',pool=skills[skill]
 frame(names[skill],`<div class="el-hero"><div><h2>Четыре блока · B1+ – B2</h2>
 <p>${reading?'Для начала подбери пять заголовков к пяти абзацам. Один заголовок лишний.':'Сначала послушай объявление и оцени шесть утверждений. На каждую запись есть два запуска. Пауза не расходует попытку.'}</p>
 ${bar(act('begin','Начать','playGeo'))}</div>${wave()}</div>${fine('От 85% верных ответов откроют более сложный блок, до 25% включительно — более простой. Разбор '+(ctl()?'доступен в конце.':'открывается после каждого блока.'))}`,
 'На всё задание понадобится около 15 минут. Сохранится только результат четырёх сданных блоков. При выходе незавершённая попытка сбросится.')
 const route=[],all=[]
 let total=0,possible=0
 bind('begin',()=>show(0,1))
 function show(i,l){
  const b=pool[i][i?l:0],counter='Блок '+(i+1)+' из 4'
  const paragraphs=b.text.map((t,j)=>`<p lang="en"><b>${j+1}.</b> ${esc(t)}</p>`)
  const panel=reading?`<div class="el-reading">${paragraphs.join('')}</div>`:`<audio id="el-audio" preload="metadata"></audio><div class="el-listen">${act('play','Слушать','playGeo')}<span id="el-plays"></span></div><progress value="0" max="1" id="el-meter"></progress><small id="el-position"></small>`
  const above=reading&&!i?paragraphs.map(p=>'<div class="el-inline-read">'+p+'</div>'):[]
  const stage=`<div class="el-stage"><span>${counter} · ${i?levels[l]:'B1+ / B2'}</span>${[0,1,2,3].map(n=>'<i class="'+(n<=i?'done':'')+'"></i>').join('')}</div>`
  frame(b.title,stage+`<div class="el-grid ${reading?'el-read':'el-listen-grid'} ${i?'':'el-initial'}"><aside class="el-aside"><p>${esc(b.instruction)}</p>${panel}</aside>${ask(b.items,{above,submit:i===3?'Сдать и сохранить результат':'Сдать блок'})}</div>`)
  const guard=reading?null:listenAudio(i?2+(i-1)*3+l:1)
  check(b.items,({score,max,rows})=>{
   total+=score;possible+=max;route.push(l)
   const more=adjust(l,score,max)
   all.push([counter+' · '+b.title,score+' / '+max,'',reading?'':b.text.join(' ')],...rows)
   if(i===3){
    const note=total>=.85*possible?'Попробуй ответить на уточняющий вопрос вслух.':'Найди в разборе фразу, которая меняет смысл ответа. Повтори её своими словами.'
    finish(record(skill,total,possible,{levels:route,details:all,note,next:total>=.85*possible?'speak/new1.2':skill}));return
   }
   if(ctl()){show(i+1,more);return}
   frame(counter+' · '+score+' / '+max,bar(act('continue','Дальше · '+levels[more],'arrow'))+(!reading?fold('Текст записи',esc(b.text.join(' '))):'')+detailRows(rows)+bar(act('bottom','Следующий блок','arrow')))
   for(const id of ['continue','bottom'])bind(id,()=>show(i+1,more))
  },guard)
 }
}
function player(n,caption=true){
 if(n===1)caption=false
 const v=video[n-1]
 return `<figure class="el-film"><video id="el-film" playsinline controls preload="metadata" aria-label="${esc(v.title)}" src="${media('v'+n)}"></video>${caption?`<figcaption>${act('cc','Субтитры','menu','b-text')}<span>English · 0:32</span></figcaption>`:''}</figure>`
}
function mountPlayer(n){
 const mediaEl=$('#el-film')
 let started=false
 mediaEl.onplaying=()=>{started=true}
 disposers.push(()=>mediaEl.pause())
 if(n!==1&&!ctl()&&window.VTTCue){
  const track=mediaEl.addTextTrack('captions','English','en')
  video[n-1].text.forEach((s,i)=>{
   const cue=new VTTCue(8*i+.15,8*(i+1)-.05,s);cue.size=94;track.addCue(cue)
  })
  track.mode='hidden'
  const cc=bind('cc',()=>{
   track.mode=track.mode==='showing'?'hidden':'showing'
   cc.setAttribute('aria-pressed',String(track.mode==='showing'))
   cc.textContent=track.mode==='showing'?'Скрыть субтитры':'Субтитры'
  })
  if(cc)cc.setAttribute('aria-pressed','false')
 }else main.querySelector('[data-lab=cc]')?.remove()
 return ()=>started?'':'Сначала включи видео.'
}
function watch(n){
 const v=video[n-1]
 const nav=`<div class="el-links">${video.map((s,j)=>go('video/'+(j+1),esc(s.title),'film6',j===n-1?'btn soft':'btn outline')).join('')}</div>`
 frame(v.title,nav+`<div class="el-grid el-watch"><aside class="el-aside"><p>${esc(v.look)+(n===1?' Ролик без звука. Читай английские титры.':'')}</p>${player(n,!ctl())}
 ${ctl()?'':fold('Текст видео',v.text.map((t,i)=>`<p><b>${clock(i*8)}</b> ${esc(t)}</p>`).join(''))}
 </aside>${ask(v.items,{submit:'Сдать ответы'})}</div>`,'Модуль '+n+' · '+modules[n-1]+'. После просмотра выбери ответы на четыре вопроса.')
 check(v.items,({score,max,rows})=>{
  const r=record('video/'+n,score,max,{details:rows,next:score===max?'speak/v'+n:'video/'+n,note:score===max?'Перескажи сюжет, затем ответь на возражение.':'Сверь услышанное с деталями в кадре и попробуй снова.'})
  finish(r,`<div class="el-grid el-follow"><div>${player(n,!ctl())}</div><div><h2>Обсуди сюжет</h2><p lang="en">${esc(v.transfer)}</p>${bar(go('speak/v'+n,'Ответить устно','mic6')+go('write/v'+n,'Резюме · 70–80 слов','pen')+link('english/'+vcode[n-1].replace('.','/'),'К билету '+vcode[n-1],'ticket','b-text'))}${fold('Текст видео',esc(v.text.join(' ')))}</div></div>`)
  mountPlayer(n)
 },mountPlayer(n))
}
function lexical(id,stage){
 const x=bank[id],path='lex/'+id,progress=x.phrases.map((p,i)=>S.lab6.steps[stepKey(id,i)]||0)
 const labels=['Узнать','Вспомнить','Применить']
 if(stage==null)stage=progress.some(n=>n===0)?0:progress.some(n=>n===1)?1:2
 const nav=`<div class="el-links">${labels.map((t,i)=>act('lex'+i,(i+1)+'. '+t,'',i===stage?'btn soft':'btn outline')).join('')}</div>`
 const setup=context(id)+nav,show=stage===2&&!progress.some(n=>n<3)?x.reply:x.transfer
 const aside=`<aside class="el-aside"><h2>${esc(x.title)}</h2>${fine(['Подбери значение каждого выражения.','Впиши недостающую часть выражения.','Придумай свой ответ. Используй хотя бы два выражения и укажи, какие удалось вспомнить.'][stage])}
 ${stage===2?`<p lang="en">${esc(show)}</p>`:''}
 ${ctl()?'':fine('Ступени учитываются отдельно для каждого выражения. После двух ситуаций фраза перейдёт в редкое повторение.')}</aside>`
 const items=x.phrases.map((p,i)=>stage===0?{q:p.en,options:x.phrases.map(y=>y.ru).sort((a,b)=>a.localeCompare(b,'ru')),accept:[p.ru],why:p.example}:{q:p.gap+' ('+p.ru+')',options:[],accept:p.accept,why:p.en+' — '+p.example})
 const prompt=`<div class="el-panel"><label class="el-field">Твой ответ<textarea lang="en" id="el-use" rows="6" maxlength="1000" placeholder="I would argue that…"></textarea></label>${act('use','Сверить выражения','eye')}<div id="el-applied"></div></div>`
 const hints=new Set()
 const above=stage&&!ctl()?x.phrases.map((p,i)=>`<div class="el-hint">${act('hint'+i,'Подсказка','hint','b-text')}<span></span></div>`):[]
 frame('Лексика',setup+`<div class="el-grid">${aside}${stage===2?prompt:ask(items,{above})}</div>`)
 selectPath('lex/')
 labels.forEach((t,i)=>bind('lex'+i,()=>lexical(id,i)))

 function complete(marks,rows,text){
  const score=marks.filter(Boolean).length,max=3
  const info=x.phrases.map((p,i)=>{
   const target=stage+1+(stage===2&&show===x.reply?1:0)
   const state=marks[i]&&!hints.has(i)?Math.max(progress[i],target):Math.min(progress[i],stage)
   S.lab6.steps[stepKey(id,i)]=state
   return `<p>${esc(p.en)} · <b>${stepNames[state]}</b>${hints.has(i)?' · с подсказкой':''}</p>`
  }).join('')
  const passed=score===max&&!hints.size
  const note=passed?(stage===0?'Теперь восстанови сочетания без вариантов.':stage===1?'Перенеси выражения в новую ситуацию.':show===x.transfer?'Ответь на встречную реплику без списка.':'Проговори позицию без записей.'):'Повтори то, что вызвало затруднения. Попробуй обойтись без подсказки.'
  const r=record(path,score,max,{details:rows,text,note:(stage===2?'Самопроверка. ':'')+note,next:passed&&stage===2&&show===x.reply?'speak/new'+id:path})
  finish(r,`<div class="el-panel">${info}${bar(act('next-lex',passed&&stage<2?labels[stage+1]:passed&&show===x.transfer?'Ответить на возражение':'Продолжить тренировку','arrow')+go('speak/new'+id,'Обсудить вслух','mic6'))}</div>`)
  bind('next-lex',()=>lexical(id,passed?Math.min(2,stage+1):stage))
 }
 if(stage===2){
  bind('use',()=>{
   const t=$('#el-use')
   if(words(t.value).length<3){toast('Составь свою фразу на английском.');t.focus();return}
   t.readOnly=true;main.querySelector('[data-lab=use]').hidden=true
   $('#el-applied').innerHTML=fine('Отметь выражения, которые употребил по смыслу. Можно менять форму слова.')+x.phrases.map((p,i)=>`<label class="el-box"><input type="checkbox" id="used${i}"><span>${esc(p.en)}<small>${esc(p.example)}</small></span></label>`).join('')+act('apply','Сохранить самооценку','check')
   bind('apply',()=>complete(x.phrases.map((_,i)=>$('#used'+i).checked),[[show,t.value,'','Самопроверка по примерам.']],t.value))
  })
 }else{
  x.phrases.forEach((p,i)=>{
   let step=0
   const hint=bind('hint'+i,()=>{
    hints.add(i)
    hint.nextElementSibling.textContent=[p.accept[0][0]+'…',p.en,p.example][step++]
    if(step===3)hint.disabled=true
   })
  })
  check(items,({marks,rows})=>complete(marks,rows))
 }
}
// Microphone use is optional. Audio lives only in object URLs for this screen.
function recorder(){
 const status=$('#el-status'),out=$('#el-takes'),msg=t=>{status.textContent=t}
 let current=null,closed=false,asking=false,started=0
 const stop=()=>{
  if(current?.state==='recording')current.stop()
  current?.stream.getTracks().forEach(t=>t.stop())
 }
 const urls=[]
 const btn=bind('record',async()=>{
  if(current){stop();return}
  if(asking)return
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){
   msg('Микрофон недоступен. Можно проговорить ответ без записи и заполнить лист оценки.');return
  }
  let stream
  try{
   asking=true;btn.disabled=true;msg('Разреши доступ к микрофону в браузере.')
   stream=await navigator.mediaDevices.getUserMedia({audio:true})
   if(closed){stream.getTracks().forEach(t=>t.stop());return}
   const parts=[],m=new MediaRecorder(stream)
   m.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
   m.onstop=()=>{
    stream.getTracks().forEach(t=>t.stop())
    current=null
    if(closed)return
    btn.innerHTML=I('mic6')+'Записать ещё';btn.classList.remove('el-live')
    if(!parts.length){msg('Запись пуста. Проверь вход микрофона.');return}
    const blob=new Blob(parts,{type:m.mimeType}),src=URL.createObjectURL(blob)
    urls.push(src)
    const ext=/mp4/.test(m.mimeType)?'m4a':/ogg/.test(m.mimeType)?'ogg':'webm'
    out.insertAdjacentHTML('beforeend',`<div class="el-take"><audio controls src="${src}"></audio><a class="b-text" href="${src}" download="Basis-speaking-${Date.now()}.${ext}">Скачать запись ${urls.length}</a></div>`)
    msg('Запись доступна до ухода с этой страницы. Скачай её до сохранения оценки.')
   }
   m.start();current=m;started=Date.now()
   btn.textContent='Остановить';btn.classList.add('el-live');msg('Идёт запись')
  }catch{
   stream?.getTracks().forEach(t=>t.stop())
   msg('Нет доступа к микрофону. Разреши его в браузере или ответь вслух без записи.')
  }finally{asking=false;btn.disabled=false}
 })
 every(()=>{if(current?.state==='recording'){
  const s=Math.floor((Date.now()-started)/1000)
  msg('Идёт запись · '+clock(s));if(s>=600)stop()
 }})
 disposers.push(()=>{closed=true;stop();urls.forEach(u=>URL.revokeObjectURL(u))})
 const hide=()=>{if(document.hidden)stop()}
 document.addEventListener('visibilitychange',hide)
 disposers.push(()=>document.removeEventListener('visibilitychange',hide))
 return ()=>!!current||asking
}
const rubrics=[
 ['Содержание','Ответ, развитие мысли, конкретный пример',[1,2,3],'Назови конкретную ситуацию и объясни, что она доказывает.'],
 ['Грамматика и лексика','Точность форм, сочетания, перефразирование',[1,3,5],'Выбери два выражения и скажи ту же мысль другими словами.'],
 ['Произношение','Понятность, ударение, интонация',[0,.5,1],'Прослушай первую фразу и повтори её с ударением на ключевом слове.'],
 ['Взаимодействие','Реакция на возражение и встречный вопрос',[0,.5,1],'Сначала назови аргумент собеседника, затем добавь оговорку и задай вопрос.']
]
function speak(code){
 const path='speak/'+code,full=code.startsWith('card'),movie=isVid(code),fresh=code.startsWith('new')
 const n=full?+code.slice(4):0,id=full?n+'.1':movie?vcode[+code.slice(1)-1]:code.replace(/^new/,'')
 const src=movie?vdata(code):bank[id],ids=full?[n+'.1',n+'.2',n+'.3']:[id]
 const title=full?'Билет '+n:movie?src.title:(fresh?'Новая ситуация · ':'Вопрос ')+id
 const questions=ids.map((k,i)=>{
  const q=getQ(k)
  return `<div class="el-prompt"><h3 lang="en">${full?(i+1)+'. ':''}${esc(fresh||movie?src.transfer:q.prompt)}</h3>
  ${!movie&&!fresh&&q.points.length?'<ul lang="en">'+q.points.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':''}
  ${ctl()?'':fold('Речевые опоры',tips(k)+sources(k))+(!movie&&!fresh?fold('Пример ответа',sample(k)):'')}</div>`
 }).join('')
 const choose=full?`<label class="el-field">Билет<select id="el-id">${EN.map(t=>option(t.n,t.n+' · '+t.topics.join(' / '),t.n===n)).join('')}</select></label>`:movie?go('video/'+code.slice(1),'К видео','film6','b-text'):context(id)
 const kind=full?go('speak/'+id,'Один вопрос','mic6'):go('speak/'+(fresh||movie?'':'new')+id,fresh||movie?'Вопрос из билета':'Новая ситуация','swapGeo')
 const side=`<aside class="el-aside"><h2>Репетиция</h2><div class="el-stopwatch"><output id="el-clock">00:00</output>${act('timer','Начать','playGeo','btn soft')}${act('reset','Сбросить','reset','btn clear')}</div>
 ${fine(full?'В объявлении упомянуты две минуты на карточку. Таймер общий, распределяй время между тремя вопросами сам.':'Сначала изложи позицию и приведи пример. Затем открой реплику и ответь на неё.')}
 ${!ctl()?'<label class="el-field">До пяти ключевых слов<input id="el-keys" type="text" maxlength="80" placeholder="cause, example, exception…"></label>':''}
 ${bar(act('record','Записать голос','mic6'))}<p id="el-status" class="el-fine" role="status">Микрофон по желанию. Аудио остаётся на устройстве. При смене вкладки запись остановится.</p><div id="el-takes"></div></aside>`
 frame(title,`<div class="el-picker">${choose}${bar(kind+act('random','Вытянуть билет','dice','btn outline'))}</div>
 <div class="el-grid el-speak"><div>${questions}<div class="el-reply">${act('reply','Реплика собеседника','talk','btn soft')}<div hidden id="el-reply">${!fresh&&!movie?`<p lang="en">${esc(src.transfer)}</p>`:''}<h3 lang="en">${esc(src.reply)}</h3>${fine('Признай часть аргумента, ответь и задай свой вопрос.')}</div></div>
 ${act('assess','Перейти к самооценке','check')}</div>${side}</div>
 <form hidden class="el-panel" id="el-evaluate"><h2>Самопроверка Speaking</h2>
 ${fine('Выбери балл по каждому критерию. Воспроизведи запись или попроси собеседника проверить интонацию. Basis не оценивает голос автоматически.')}
 ${rubrics.map(([k,h,s],i)=>`<fieldset class="el-rubric"><legend>${k} <small>${h}</small></legend>
 ${s.map(v=>`<label><input type="radio" required name="r${i}" value="${v}"><span>${String(v).replace('.',',')}</span></label>`).join('')}</fieldset>`).join('')}
 <div class="el-actions"><output id="el-mark">— / 10</output><button class="btn solid">Сохранить самооценку</button></div>${fine('После сохранения записи исчезнут. Нужные дубли скачай заранее.')}</form>`,
 full?'Проговори все три вопроса. Запусти таймер, когда будешь готов.':'Устный ответ и диалог · '+(movie?'После просмотра':'Билет '+id.split('.')[0]))
 selectPath(full?'speak/card':fresh?'speak/new':'speak/')
 bind('random',()=>goto(url('speak/card'+(1+Math.floor(Math.random()*12)))))
 const busy=recorder()
 let elapsed=0,start=0
 const tick=()=>{
  const s=Math.floor((elapsed+(start?Date.now()-start:0))/1000)
  $('#el-clock').textContent=clock(s)
  if(full&&s>=120)$('#el-clock').classList.add('el-limit')
 }
 const t=bind('timer',()=>{
  if(start){elapsed+=Date.now()-start;start=0;t.textContent='Продолжить'}
  else{start=Date.now();t.textContent='Пауза'}
  tick()
 })
 bind('reset',()=>{start=elapsed=0;t.textContent='Начать';$('#el-clock').classList.remove('el-limit');tick()})
 every(tick)
 const keys=$('#el-keys')
 if(keys)keys.oninput=()=>{if(keys.value.trim().split(/\s+/).length>5)keys.value=keys.value.trim().split(/\s+/).slice(0,5).join(' ')}
 const reply=bind('reply',()=>{$('#el-reply').hidden=false;reply.hidden=true})
 const form=$('#el-evaluate')
 bind('assess',()=>{
  if($('#el-reply').hidden){reply.click();toast('Ответь на встречную реплику и перейди к самооценке.');return}
  if(busy()){toast('Сначала останови запись.');return}
  if(start)t.click()
  form.hidden=false;form.scrollIntoView({block:'start'})
 })
 const grades=()=>rubrics.map((_,i)=>form.elements['r'+i].value)
 form.onchange=()=>{$('#el-mark').textContent=(grades().every(Boolean)?grades().reduce((a,v)=>a+Number(v),0):'—')+' / 10'}
 form.onsubmit=e=>{
  e.preventDefault()
  if(busy()){toast('Сначала останови запись.');return}
  const g=grades().map(Number),sum=g.reduce((a,v)=>a+v,0),fractions=g.map((v,i)=>v/rubrics[i][2][2])
  const low=fractions.indexOf(Math.min(...fractions))
  const next=sum===10?'speak/new'+(codes[(codes.indexOf(id)+1)%codes.length]):low===1?'lex/'+id:low===3?'speak/new'+id:path
  const details=rubrics.map(([k,h,s],i)=>[k,g[i]+' / '+s[2],'',h])
  details.push(['Реплика',src.reply,'',src.transfer])
  finish(record(path,sum,10,{dialog:g[3],note:'Самооценка. '+(sum===10?'Усложни задачу и защити противоположное мнение.':rubrics[low][3]),details,next}),bar(go('speak/new'+id,'Сменить ситуацию','talk')+go('write/'+id,'Записать аргумент','pen')))
 }
}
const summaryExamples=[
 'The speaker used to prepare a complete script for every talk out of fear of forgetting important details. During one presentation a gust of wind scattered the notes, so the speaker had to explain an experiment by drawing it on the board. The unexpected change encouraged questions from the audience. The speaker now takes a much simpler visual aid to each talk, a single small card with a sketch and three key words.',
 'After a gallery opened in a former ferry terminal, a coastal town attracted more tourists. The local bakery sold twice as much at weekends, while at least one household faced a rent increase. Some residents blamed the gallery for higher rents. However, a comparison with a neighbouring town challenges their explanation. Rents there rose at the same rate despite the fact that its ferry terminal had remained empty throughout the period.',
 'A campus canteen wanted to reduce the number of unsold sandwiches it threw away. Its first attempt to give them away left some students uneasy about joining a public queue. A new system allows anyone to reserve food online and pick it up from a locker after class. The speaker suggests measuring how many sandwiches people actually collect before the campus invests in additional lockers for the programme.'
]
function writingTask(id){
 if(own(writing,id))return writing[id]
 if(isVid(id))return {title:'Резюме · '+vdata(id).title,prompt:'Summarise the video for a classmate who missed it. Explain the situation, the change and the outcome. Do not add your opinion.',min:70,max:80,minutes:12,
 guide:['Перескажи основную мысль своими словами.','Свяжи два факта из видео.','Сохрани оговорки автора и убери личное мнение.'],example:summaryExamples[+id.slice(1)-1]}
 const q=getQ(id)
 return {title:'Билет '+id+' · '+bank[id].title,prompt:[q.prompt,...q.points].join('\n'),min:80,max:130,minutes:12,
 guide:[bank[id].goal,'Обоснуй позицию примером и сформулируй оговорку.','Выбери два выражения. Проверь время и управление.'],example:q.answer.join('\n\n')}
}
// Word-level differences, bounded by the editor's input limit.
function compare(a,b){
 const split=s=>s.trim().split(/\s+/).filter(Boolean),x=split(a),y=split(b)
 if(x.length*y.length>400000)return `<p>${esc(a)}</p><p>${esc(b)}</p>`
 const d=Array.from({length:x.length+1},()=>new Uint16Array(y.length+1))
 for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--)d[i][j]=x[i]===y[j]?1+d[i+1][j+1]:Math.max(d[i+1][j],d[i][j+1])
 let l=[],r=[],i=0,j=0
 while(i<x.length||j<y.length){
  if(i<x.length&&x[i]===y[j]){l.push(esc(x[i++]));r.push(esc(y[j++]))}
  else if(i<x.length&&(j===y.length||d[i+1][j]>=d[i][j+1]))l.push('<del>'+esc(x[i++])+'</del>')
  else r.push('<ins>'+esc(y[j++])+'</ins>')
 }
 return `<div class="el-grid el-diff"><div><b>Было</b><p lang="en">${l.join(' ')}</p></div><div><b>Стало</b><p lang="en">${r.join(' ')}</p></div></div>`
}
function revise(r){
 const key='train/'+r.path
 if(S.lab6.drafts[key]?.text&&!confirm('Открыть работу для правки поверх черновика этого задания?'))return
 S.lab6.drafts[key]={text:r.text,start:Date.now()};saveLab()
 goto(url(r.path,'train'))
}
const writeCriteria=[
 ['Содержание','Раскрыты все пункты, есть конкретные детали.','Подчеркни каждую часть задания и найди ответ на неё в тексте.'],
 ['Структура','Основная мысль ясна, примеры связаны с выводом.','Добавь предложение, которое объясняет связь примера с выводом.'],
 ['Лексика','Устойчивые сочетания и предлоги уместны.','Замени общее слово более точным сочетанием.'],
 ['Грамматика','Проверены времена, согласование и порядок слов.','Перечитай каждое предложение от подлежащего до сказуемого.'],
 ['Стиль','Тон и форма подходят адресату.','Проверь, подходит ли обращение читателю. Убери разговорные обороты из официального письма.']
]
function write(id){
 const target=writingTask(id),path='write/'+id,key=mode()+'/'+path
 const old=log().filter(r=>r.path===path&&r.text).at(-1)
 const movie=isVid(id),topic=own(bank,id)
 const menu=`<label class="el-field">Задание<select id="el-id">${[...Object.keys(writing),...video.map((v,i)=>'v'+(i+1)),...codes].map(k=>option(k,writingTask(k).title,k===id)).join('')}</select></label>`
 const range=target.min+'–'+target.max+' слов'
 const lead=(topic?'Учебный ориентир для ответа по билету':'Объём по формату курса')+' · '+range+' · '+target.minutes+' мин на тренировку'
 const draft=S.lab6.drafts[key]||{text:'',start:0}
 if(ctl()&&!draft.start){
  frame('Письмо',menu+`<div class="el-panel"><h2>${esc(target.title)}</h2><p>Условие откроется после старта. Таймер продолжит идти при выходе. Когда время закончится, текст останется доступен для чтения. В историю попадёт только работа, которую ты сам оценишь и сохранишь.</p>${act('begin','Начать · '+target.minutes+' мин','clock')}</div>`,lead)
  selectPath('write/')
  bind('begin',()=>{S.lab6.drafts[key]={text:'',start:Date.now()};saveLab();write(id)})
  return
 }
 const guides=target.guide.map(t=>'<li>'+esc(t)+'</li>').join('')
 const hints=ctl()?'':fold('План ответа','<ol>'+guides+'</ol>')+(topic?fold('Лексика',tips(id)):'')+fold('Пример Basis','<p class="el-original" lang="en">'+esc(target.example)+'</p>')
 frame('Письмо',menu+`<div class="el-grid el-write">
 <aside class="el-aside"><h2>${esc(target.title)}</h2>${movie?player(+id.slice(1),!ctl()):''}<p class="el-original" lang="en">${esc(target.prompt)}</p>${hints}</aside>
 <div class="el-panel"><div class="el-meta"><b id="el-words"></b><span id="el-time"></span></div>
 <textarea id="el-draft" lang="en" aria-label="Письменный ответ" rows="12" spellcheck="${!ctl()}" maxlength="5000" placeholder="Write your answer here…">${esc(draft.text)}</textarea>
 <div class="el-meta"><span id="el-saved" role="status"></span>${act('discard','Сбросить','reset','btn clear')}</div>
 ${bar(act('review-write','Проверить работу','check'))}</div></div>
 <div id="el-feedback" hidden class="el-panel"></div>`,lead)
 selectPath('write/')
 if(movie)mountPlayer(+id.slice(1))
 const input=$('#el-draft'),status=$('#el-saved'),panel=$('#el-feedback')
 const end=()=>draft.start+target.minutes*60000
 const expired=()=>ctl()&&draft.start>0&&Date.now()>=end()
 function update(){
  const n=words(input.value).length
  $('#el-words').textContent=n+' / '+range
  $('#el-words').classList.toggle('el-ok',n>=target.min&&n<=target.max)
  const s=Math.ceil((end()-Date.now())/1000)
  $('#el-time').textContent=expired()?'Время истекло':draft.start&&s<=0?'Ориентир пройден':clock(draft.start?s:target.minutes*60)
  if(expired())input.readOnly=true
 }
 function saveDraft(){
  if(expired()){input.value=draft.text;update();return}
  draft.text=input.value;draft.start||=Date.now();S.lab6.drafts[key]=draft
  status.textContent=saveLab()?'Черновик сохранён на устройстве':'Только в этой вкладке'
  panel.hidden=true;update()
 }
 input.oninput=saveDraft
 status.textContent=draft.start?'Черновик восстановлен':ctl()?'Черновик сохранится при вводе':'Таймер запустится при вводе'
 every(update,500);update()
 bind('discard',()=>{
  if(!confirm('Удалить черновик этого задания и сбросить таймер?'))return
  delete S.lab6.drafts[key];saveLab();write(id)
 })
 bind('review-write',()=>{
  const text=input.value.trim(),n=words(text).length
  if(!n){toast(expired()?'Время истекло. Сбрось пустой черновик.':'Напиши ответ по-английски.');input.focus();return}
  const hint=n<target.min?'До нижней границы ещё '+(target.min-n)+' слов.':n>target.max?'Сократи текст на '+(n-target.max)+' слов.':'Объём соблюдён.'
  const count=text.split(/\n\s*\n/).filter(Boolean).length
  const targetWords=topic?bank[id].phrases.filter(p=>strip(text).includes(p.en)).map(p=>p.en).join(', '):''
  const stats=n+' слов · '+count+' '+plural(count,'абзац','абзаца','абзацев')+'. '+hint
  panel.hidden=false
  panel.innerHTML=`<h2>Разбор работы</h2><p>${stats}${targetWords?' Найдены сочетания '+esc(targetWords)+'.':''}</p>
  ${fine('Объём и абзацы посчитаны автоматически. За каждый выполненный критерий поставь себе один балл. Это учебная шкала Basis.')}
  ${writeCriteria.map(([c,h],i)=>`<label class="el-box"><input type="checkbox" id="wr${i}"><span>${c}<small>${h}</small></span></label>`).join('')}
  ${bar(act('submit-write',ctl()?'Завершить контроль':'Сохранить самооценку','check')+(!expired()?act('return','К тексту','','btn outline'):''))}`
  if(ctl())input.readOnly=true
  bind('return',()=>{panel.hidden=true;input.readOnly=expired();input.focus()})
  bind('submit-write',()=>{
   const checked=writeCriteria.map((c,i)=>$('#wr'+i).checked),miss=checked.indexOf(false)
   const note=stats+' '+(miss<0?'Попробуй выразить основную мысль короче.':writeCriteria[miss][2])
   const details=writeCriteria.map(([c,h,t],i)=>[c,checked[i]?'Выполнено':'Доработать','',checked[i]?h:t])
   delete S.lab6.drafts[key]
   const r=record(path,checked.filter(Boolean).length,5,{text,details,note})
   finish(r,(old?fold('Сравнение с прошлой попыткой',compare(old.text,text),true):fold('Мой текст',`<p lang="en" class="el-original">${esc(text)}</p>`,true))+
    bar(act('revise','Доработать в практике','pen','btn soft')+(topic?go('speak/'+id,'Ответить вслух','mic6'):''))+
    fold('Пример Basis',`<p class="el-original" lang="en">${esc(target.example)}</p>`))
   bind('revise',()=>revise(r))
  })
  panel.scrollIntoView({block:'start'})
 })
}
function render(){
 const [,,k,id]=rt
 if(k==='lesson')return lesson()
 if(k==='start')return starter()
 if(k==='progress')return progress()
 if(k==='map')return courseMap()
 if(k==='reading'||k==='listening')return blocks(k)
 if(safeId(id)&&validPath(k+'/'+id)){
  if(k==='video')return watch(+id)
  if(k==='speak')return speak(id)
  if(k==='lex')return lexical(id)
  if(k==='grammar')return grammarRound(+id)
  if(k==='write')return write(id)
 }
 home()
}
return {entry,tools,render,active,leave,restore}
})()
