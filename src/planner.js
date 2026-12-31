const dayKey5=d=>String(d.getFullYear()).padStart(4,'0')+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())
const asDate5=k=>new Date(k+'T12:00:00')
const validDay5=k=>typeof k==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isFinite(+asDate5(k))&&dayKey5(asDate5(k))===k
const shift5=(k,n)=>{const d=asDate5(k);d.setDate(d.getDate()+n);return dayKey5(d)}
const shiftMonth5=(k,n)=>{const d=asDate5(k),want=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);const max=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(want,max));return dayKey5(d)}
const dist5=(a,b)=>Math.round((asDate5(b)-asDate5(a))/86400000)
const fmtDay5=(date,ops={day:'numeric',month:'long'})=>asDate5(date).toLocaleDateString('ru-RU',ops)
const today5=()=>dayKey5(new Date())
const fmtFull5=d=>fmtDay5(d,{day:'numeric',month:'long',year:'numeric'})
const written5=x=>x.part==='w'
const dayFormat5=x=>written5(x)?'Письменный':'Устный'
const daysLeft5=n=>n===0?'Сегодня':n===1?'Завтра':'Через '+n+' '+plural(n,'день','дня','дней')
const rest5=k=>k>='2026-12-30'&&k<='2027-01-01'
const semesterStart5='2027-01-02'
const baseExams5=()=>B4.exams.map((x,i)=>{const part=x.t.startsWith('Письменный')?'w':'o',id=x.s+'-'+part;
 const ext=progress5().ext||{},key='exam:date:'+id,custom=Object.hasOwn(ext,key)?ext[key]:S.dates4?.[i]
 return {...x,id,part,i,d:validDay5(custom)?custom:x.d,custom:validDay5(custom)&&custom!==x.d}})
const resultKey5=(id,a)=>'exam:result:'+id+'~'+a
const examTitle5=e=>course5[e.s].short+' · '+dayFormat5(e).toLowerCase()
function allAttempts5(){
 const a=[],ext=progress5().ext||{}
 for(const x of baseExams5()){
  let d=x.d
  for(let n=1;n<=100;n++){
   const r=ext[resultKey5(x.id,n)],result=r&&r.kind==='grade'&&Number.isInteger(r.grade)&&r.grade>=1&&r.grade<=10?r:r&&r.kind==='retake'?r:null
   a.push({...x,d,attempt:n,result})
   if(result?.kind!=='retake'||!validDay5(result.next)||!d||result.next<=d)break
   d=result.next
  }
 }
 return a.sort((a,b)=>a.d.localeCompare(b.d)||a.id.localeCompare(b.id)||a.attempt-b.attempt)
}
const exams5=()=>allAttempts5().filter(x=>!x.result)
const shownExams5=()=>exams5().filter(x=>x.d>=today5())
const soon5=k=>exams5().find(x=>x.d>=k)
// Mastering a ticket in a drawer is not completing a dated rehearsal or a homework assignment.
const creditParts5=row=>row.x&&row.pool?.length?row.pool.map(x=>x.uid):[row.id]
const credit5=(row,k)=>creditParts5(row).every(id=>progress5().ext?.['day:'+k+':'+id]===true)
let visibleDate5,dayRows5=[],asked5=false
const dayRoute5=(k,where=page==='session'&&rt[1]==='calendar'?'session/calendar':'home')=>where+'/'+k
function pickDay5(k){
 visibleDate5=validDay5(k)?k:validDay5(history.state?.planDate)?history.state.planDate:visibleDate5||today5()
 history.replaceState({...history.state,planDate:visibleDate5},'')
 return visibleDate5
}
function row5(x,title,mins,kind,extras={}){
 return {id:x.uid,url:x.url,x,title:title||x.title,mins,kind,...extras}
}
const school5=c=>c==='M'?'Матанализ':course5[c].short

// A mock uses only documented written papers. Old site IDs, adaptations and sheet duplicates stay searchable.
function writtenPool5(c){
 return requiredBank5(c,'tasks').filter(x=>{
  if(!x.paper)return false
  if(c==='M')return x.group.startsWith('Письменный экзамен')
  const p=physPapers41[x.id]
  return p&&p.kind==='Письменный экзамен'&&!p.replace&&!p.adaptedOnly&&p.url
 })
}
function mockPool5(c,k){
 const b=writtenPool5(c),out=[]
 for(let i=0;i<3&&i<b.length;i++){
  const start=(Math.abs(dist5(semesterStart5,k))+i*Math.floor(b.length/3))%b.length
  const options=b.slice(start).concat(b.slice(0,start)).filter(x=>!out.includes(x))
  out.push(options.find(x=>out.every(y=>x.topics[0]!==y.topics[0]))||options[0])
 }
 return out
}
function studyWindow5(e,k,all){
 // Oral preparation starts before the written test. Reserve examination days and mocks.
 const previous=all.find(x=>x.id===e.id&&x.attempt===e.attempt-1)
 const start=previous&&previous.d>=semesterStart5?shift5(previous.d,1):semesterStart5
 const busy=new Set(all.flatMap(x=>[x.d,...(written5(x)&&!written5(e)&&x.s===e.s?[shift5(x.d,-1)]:[])]).filter(d=>d>=start&&d<e.d))
 const span=Math.max(1,dist5(start,e.d)-busy.size)
 const index=dist5(start,k)-[...busy].filter(d=>d<k).length
 return {index,span,available:k>=start&&!busy.has(k)}
}
function planned5(k){
 if(k<semesterStart5)return []
 const all=allAttempts5(),events=all.filter(e=>!e.result&&e.d>=k),first=events[0],rows=[]
 if(!first)return rows
 const add=r=>{if(r&&!rows.some(x=>x.id===r.id))rows.push(r)}
 if(first.d===k){
  for(const e of events.filter(x=>x.d===k)){
   const b=written5(e)?writtenPool5(e.s):requiredBank5(e.s,major5(e.s)),x=b.find(weak5)||b.find(t=>!done5(t))||b[0]
   if(x)add(row5(x,'Разминка · '+x.label+' · '+school5(e.s),10,'Перед экзаменом'))
  }
  return rows
 }
 if(k===semesterStart5)for(const c of new Set(events.map(e=>e.s).filter(s=>s==='M'||s==='G'))){
  const x=requiredBank5(c,major5(c))[0]
  add(row5(x,'Проверить основы · '+school5(c),first.s===c?30:15,x.title))
 }
 for(const e of events){
  const {span,index,available}=studyWindow5(e,k,all)
  if(!available)continue
  const c=e.s,left=dist5(k,e.d),primary=e===first
  if(written5(e)){
   if(left===1){
    if(mockPool5(c,k).length)add({id:'mock-'+e.id+'-'+k,url:course5[c].url+'/practice/'+k,kind:'Три задачи на время',title:'Пробный письменный · '+school5(c),mins:60})
   }else if(primary||index%2===0){
    const pool=writtenPool5(c)
    for(let j=0;j<(primary&&index>0?2:1)&&pool.length;j++){
     const x=pool[(index+j*Math.ceil(pool.length/2))%pool.length]
     add(row5(x,x.title,primary?25:15,school5(c)+' · '+x.label))
    }
   }
   continue
  }
  const bank=requiredBank5(c,major5(c)),n=bank.length
  const lo=Math.min(n-1,Math.floor(index*n/span)),hi=Math.max(lo+1,Math.floor((index+1)*n/span))
  const group=bank.slice(lo,hi)
  for(const x of group){
   add(row5(x,x.label+' · '+x.title,primary?25:15,school5(c)+' · '+(primary?'Доказательство':'Повторение')))
  }
  if(c==='G'&&primary){
   const topics=group.flatMap(x=>x.topics)
   const tasks=requiredBank5(c,'tasks').filter(x=>x.base&&x.topics.some(t=>topics.includes(t)))
   const x=tasks[index%tasks.length]
   if(x)add(row5(x,x.title,20,'Геометрия · '+x.label))
  }
  if(left<=3)add({id:'oral-'+e.id+'-'+k,url:'session/exam/'+c,title:'Прогон без подсказок · '+school5(c),mins:20,kind:'Устный ответ'})
 }
 return rows
}
function daily5(k,cache=new Map()){
 const plan=d=>{if(!cache.has(d))cache.set(d,planned5(d));return cache.get(d)}
 const a=plan(k).slice()
 if(rest5(k))return []
 const ext=progress5().ext||{},extra='extra:'+k+':',prefix='day:'+k+':'
 const completed=Object.keys(ext).filter(p=>ext[p]===true&&p.startsWith('day:'))
 for(const [key,mins] of Object.entries(ext)){
  if(!key.startsWith(extra)||!Number.isInteger(mins)||mins<1||mins>300)continue
  const x=byId5[key.slice(extra.length)]
  if(x&&!a.some(v=>v.id===x.uid))a.push(row5(x,x.label+' · '+x.title,mins,school5(x.c)+' · Своё занятие',{custom:true}))
 }
 for(const key of completed.filter(q=>q.startsWith(prefix))){
  const id=key.slice(prefix.length),x=byId5[id],past=id.match(/^(mock|oral)-([MGP])-[wo]-/)
  if(a.some(v=>v.id===id))continue
  if(x)a.push(row5(x,x.label+' · '+x.title,20,'Выполнено по прежнему плану'))
  else if(past)a.push({id,url:past[1]==='mock'?course5[past[2]].url+'/practice/'+k:'session/exam/'+past[2],title:(past[1]==='mock'?'Пробный письменный':'Репетиция')+' · '+school5(past[2]),mins:past[1]==='mock'?60:20,kind:'Выполнено по прежнему плану'})
 }
 // Carry only one missed item into a study day. A completed carry-over remains visible on this date.
 const now=today5()
 if(k<now||now<=semesterStart5||!a.length||exams5().some(e=>e.d===k)||dist5(now,k)>20)return a
 const allowed=new Set(exams5().filter(e=>e.d>=k).map(e=>e.s)),debt=new Map()
 for(let delta=1;delta<=21;delta++){
  const prev=shift5(now,-delta);if(prev<semesterStart5)break
  for(const row of plan(prev)){
   if(!row.x||!allowed.has(row.x.c)||a.some(y=>y.id===row.id)||done5(row.x)||completed.some(p=>p.endsWith(':'+row.id)))continue
   if(!debt.has(row.id))debt.set(row.id,row)
  }
 }
 if(debt.size>dist5(now,k))a.push({...[...debt.values()][dist5(now,k)],mins:15,kind:'Возврат к пропущенному'})
 return a
}
const minutes5=mins=>mins<60?mins+' мин':Math.floor(mins/60)+' ч'+(mins%60?' '+mins%60+' мин':'')
const examColor5=e=>'exam-'+e.id
const eventText5=e=>examTitle5(e)+(e.attempt>1?' · пересдача '+(e.attempt-1):'')
function planBody5(){
 const k=visibleDate5,rows=dayRows5,left=rows.filter(row=>!credit5(row,k)),n=rows.length-left.length
 const when=dist5(today5(),k),day=({0:'Сегодня',1:'Завтра','-1':'Вчера'})[when]||fmtDay5(k,{weekday:'long'})
 const heading=day[0].toUpperCase()+day.slice(1)+', '+fmtDay5(k)
 const top=`<div class="bp-kicker">План дня${rows.length?' · '+minutes5(rows.reduce((s,x)=>s+x.mins,0)):''}</div>
 <div class="b-daytop"><h2>${esc(heading)}</h2><div>${ico('shift5:-1','Предыдущий день','prev')+ico('shift5:1','Следующий день','next')}</div></div>`
 const events=shownExams5().filter(e=>e.d===k).map(e=>`<div class="bp-event ${examColor5(e)}">${link(coursePath(e.s,written5(e)?'tasks':major5(e.s)),esc(eventText5(e))+I('next',16))}${e.d===today5()?button('result5:'+e.id+'~'+e.attempt,'Результат','','clear'):''}</div>`).join('')
 const more=rest5(k)?'':'<div class="bp-add">'+button('extra5','Добавить занятие','plus','clear')+'</div>'
 if(!rows.length)return top+events+`<div class="bp-rest"><div><strong>${rest5(k)?'День отдыха':'Занятий нет'}</strong>${rest5(k)?'<p>Возвращаемся к занятиям 2 января.</p>'+link(dayRoute5(semesterStart5),'К плану на 2 января '+I('arrow',16),'','btn outline'):''}</div>${ring5}</div>`+more
 return top+events+'<div class="b-steps">'+rows.map((row,i)=>{
  const ok=credit5(row,k)
  return `<div class="b-step ${ok?'checked':''}"><button data-act="credit5:${i}" role="checkbox" aria-checked="${ok}" aria-label="Выполнено · ${esc(row.title)}">${I('check',15)}</button>
  <a href="#${esc(row.url)}"><span>${esc(row.title)}</span><small>${esc(row.kind)} · ${row.mins} мин</small>${I('next',17)}</a>
  ${row.custom?ico('drop5:'+i,'Убрать из плана','close'):''}</div>`
 }).join('')+'</div><div class="b-start">'+(left.length?link(left[0].url,(n?'Продолжить':'Начать занятие')+I('arrow',18),'','btn solid'):button('shift5:1','Следующий день','next','solid'))+'<div class="b-score"><span aria-live="polite">'+(n===rows.length?'Всё готово':'Готово '+n+' из '+rows.length)+'</span>'+progressBar5(n,rows.length)+'</div></div>'+more
}


function monthPanel5(){
 const k=visibleDate5,today=today5(),events=shownExams5(),first=k.slice(0,8)+'01',start=shift5(first,-((asDate5(first).getDay()+6)%7)),end=shift5(shiftMonth5(first,1),-1),n=Math.ceil((dist5(start,end)+1)/7)*7
 const full=page==='session',cache=new Map()
 let grid='',total=0,checked=0
 for(let i=0;i<n;i++){
  const d=shift5(start,i),outside=d.slice(0,7)!==k.slice(0,7),ev=events.filter(e=>e.d===d)
  const rows=d===k?dayRows5:daily5(d,cache),complete=rows.filter(x=>credit5(x,d)).length
  const mins=rows.reduce((a,x)=>a+x.mins,0),done=mins>0&&complete===rows.length
  if(!outside){total+=rows.length;checked+=complete}
  const desc=[fmtFull5(d),...ev.map(eventText5),rest5(d)?'Отдых':mins?minutes5(mins)+' · готово '+complete+' из '+rows.length:''].filter(Boolean).join(' · ')
  const bands=ev.map(e=>`<i class="bp-dot ${examColor5(e)}" title="${esc(eventText5(e))}"></i>`).join('')
  const time=mins&&!outside&&!ev.length?(done?I('check',14):full?'<em>'+Math.floor(mins/60)+':'+pad(mins%60)+'</em>':'<i class="bp-load"></i>'):''
  grid+=`<button type="button" data-act="date5:${d}" title="${esc(desc)}" aria-label="${esc(desc)}" aria-pressed="${d===k}" ${d===today?'aria-current="date"':''} class="bp-day ${outside?'off':''} ${ev.length?'event '+examColor5(ev[0]):''} ${d===k?'selected':''} ${d===today?'today':''} ${done?'complete':''}"><span>${asDate5(d).getDate()}</span><small>${bands||time}</small></button>`
 }
 const legend=events.filter(e=>e.d>=start&&e.d<=shift5(start,n-1)).map(e=>`<button type="button" class="bp-key ${examColor5(e)}" data-act="jump5:${e.d}"><i></i>${fmtDay5(e.d,{day:'numeric',month:'short'})} ${esc(eventText5(e))}</button>`).join('')
 return `<section class="bp-month b-panel" aria-label="Календарь месяца">
 <div class="bp-monthbar"><h2>${fmtDay5(k,{month:'long',year:'numeric'}).replace(/\s*г\.$/,'')}</h2><div>${ico('month5:-1','Предыдущий месяц','prev')+ico('month5:1','Следующий месяц','next')}</div></div>
 <div class="bp-days" aria-label="Выбор даты">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>'<b class="bp-weekday">'+d+'</b>').join('')}${grid}</div>
 ${legend?'<div class="bp-legend">'+legend+'</div>':''}
 <div class="bp-calfoot">${button('now5','Сегодня','cal','clear')}<span>${full&&total?'Ч:мин · Выполнено '+checked+' из '+total:'Б03-603'}</span></div></section>`
}
function preparation5(e){
 return written5(e)?writtenPool5(e.s):requiredBank5(e.s,major5(e.s))
}
function schedule5(){
 const xs=shownExams5()
 if(!xs.length)return ''
 return `<section class="b-agenda"><div class="b-heading"><h2>Предстоящие экзамены</h2>${button('dates4','Изменить даты','edit','clear')}</div>
 <div class="exam-list">${xs.map(e=>{
  const tasks=preparation5(e),count=tasks.filter(done5).length
  return `<article class="exam-entry b-panel ${examColor5(e)}">
  <a class="b-date" href="#${dayRoute5(e.d,'session/calendar')}">
   <b>${fmtDay5(e.d)}</b><small>${daysLeft5(dist5(today5(),e.d))}</small>
   <strong>${course5[e.s].title}</strong><span>${dayFormat5(e)}${e.attempt>1?' · пересдача '+(e.attempt-1):''}</span>
  </a>
  <button type="button" class="bp-ready" data-act="ready5:${e.id}"><span>${written5(e)?'Решено':'Знаю'} ${count} из ${tasks.length}</span>${I('next',16)}${progressBar5(count,tasks.length)}</button></article>`
 }).join('')}</div><p class="b-fine">Даты экзаменов группы Б03-603${xs.some(x=>x.custom)?' · учтены твои изменения':''}</p></section>`
}
function readiness5(id){
 const e=shownExams5().find(x=>x.id===id)
 if(!e)return
 const pool=preparation5(e),done=pool.filter(done5),review=pool.filter(weak5)
 const topics=B4.db.filter(t=>t.subject===e.s),st=progress5()
 const summary=`<p>${fmtFull5(e.d)} · ${written5(e)?'Решено':'Знаю'} ${done.length} из ${pool.length} · Повторить ${review.length}</p>`
 const defs=`<p class="muted">Темы в конспекте · ${topics.filter(t=>st.progress[t.id]===3).length} из ${topics.length}. Определения · ${topics.filter(t=>st.defs?.[t.id]).length} из ${topics.length}.</p>`
 const links=pool.map(x=>`<a href="#${x.url}" class="ready-line grade-${grade5(x)}"><b>${esc(x.label)}</b><span>${esc(x.title)}</span>${chip5(x)||I('next',16)}</a>`).join('')
 modal(eventText5(e),summary+defs+'<div class="subtools">'+link('session/cards/'+e.s,'Карточки','layers','btn outline')+link(written5(e)?course5[e.s].url+'/practice/'+shift5(e.d,-1):'session/exam/'+e.s,written5(e)?'Пробный вариант':'Устный прогон','clock','btn solid')+'</div>'+links)
}
const plannerPair5=()=>'<div class="bp-pair">'+monthPanel5()+'<section id="b-plan" class="b-panel" aria-live="polite">'+planBody5()+'</section></div>'
function loadDay5(k){pickDay5(k);dayRows5=daily5(visibleDate5)}
function refreshPlan5(){
 $('.bp-month').outerHTML=monthPanel5()
 $('#b-plan').innerHTML=planBody5()
}
function selectPlanDate5(k){
 if(!validDay5(k))return
 const action=document.activeElement?.dataset.act
 const hash='#'+dayRoute5(k)
 if(location.hash!==hash)history.pushState({planDate:k},'',hash)
 rt=location.hash.slice(1).split('/')
 loadDay5(k);refreshPlan5()
 const focus=['month5:-1','month5:1','shift5:-1','shift5:1','now5'].includes(action)?$('[data-act="'+action+'"]'):$('.bp-day.selected')
 focus?.focus({preventScroll:true})
}
document.addEventListener('keydown',event=>{
 if(!event.target.closest?.('.bp-day')||event.ctrlKey||event.metaKey||event.altKey)return
 const by={ArrowUp:-7,ArrowDown:7,ArrowLeft:-1,ArrowRight:1}[event.key]
 if(by){event.preventDefault();selectPlanDate5(shift5(visibleDate5,by))}
})
function extraForm5(){
 if(rest5(visibleDate5))return
 modal('Занятие на '+fmtDay5(visibleDate5),`<form class="bp-form" id="extra-form">
 <label>Предмет<select name="course">${courses5.map(c=>'<option value="'+c+'">'+course5[c].title+'</option>').join('')}</select></label>
 <label>Раздел<select name="part"><option value="ticket">Билеты</option><option value="task">Задания</option></select></label>
 <label>Материал<select name="material" required></select></label>
 <label>Минуты<input name="minutes" type="number" min="1" max="300" value="20" required></label>
 <button class="btn solid">Добавить в план</button></form>`)
 const f=$('#extra-form'),{course,part,material,minutes}=f.elements
 const list=()=>{
  const c=course.value,items=bank5(c,part.value==='ticket'?major5(c):c==='E'?'questions':'tasks').filter(x=>!dayRows5.some(row=>row.id===x.uid))
  material.replaceChildren(...items.map(x=>new Option(x.label+' · '+x.title,x.uid)))
 }
 course.onchange=part.onchange=list;list()
 f.onsubmit=e=>{
  e.preventDefault();if(!byId5[material.value])return
  progress5().ext['extra:'+visibleDate5+':'+material.value]=Number(minutes.value)
  B4.persist();pop.close();loadDay5(visibleDate5);refreshPlan5()
 }
}
function dropExtra5(i){
 const row=dayRows5[i]
 if(!row?.custom)return
 delete progress5().ext['extra:'+visibleDate5+':'+row.id]
 B4.persist();loadDay5(visibleDate5);refreshPlan5()
 if(credit5(row,visibleDate5))toast('Выполненное занятие оставлено в истории')
}
function home5(){
 header('План подготовки');loadDay5(rt[1])
 main.innerHTML='<div class="b5 b-home"><div class="bp-eyebrow">ЗИМНЯЯ СЕССИЯ <b>·</b> 2026/27</div><div class="b-heading"><h1>План подготовки</h1>'+link('session/home','Обзор сессии','chart','btn outline')+'</div>'+plannerPair5()+
 '<section class="b-subjects"><div class="b-heading"><h2>Предметы</h2>'+link('review','На повторение · '+catalogue.filter(weak5).length,'reset','b-text')+'</div><div class="b-grid">'+courseCards5()+'</div></section>'+schedule5()+'</div>'
}
const resultLabel5=e=>e.result?.kind==='grade'?String(e.result.grade)+' / 10':e.result?.kind==='retake'?'Пересдача'+(validDay5(e.result.next)?' · '+fmtFull5(e.result.next):' · дата не указана'):'Не указан'
function results5(){
 const xs=allAttempts5().filter(e=>e.d<=today5()||e.result)
 return '<section class="bp-results"><div class="b-heading"><h2>Результаты</h2>'+button('dates4','Даты экзаменов','cal','clear')+'</div><div class="b-panel">'+(xs.length?xs.map(e=>'<div class="bp-result"><span class="bp-badge b-'+e.s+'">'+esc(course5[e.s].short)+'</span><div><b>'+esc(dayFormat5(e))+(e.attempt>1?' · попытка '+e.attempt:'')+'</b><small>'+fmtFull5(e.d)+'</small></div><strong>'+esc(resultLabel5(e))+'</strong>'+button('result5:'+e.id+'~'+e.attempt,e.result?'Изменить':'Указать','','outline')+'</div>').join(''):'<p>Оценку можно внести в день экзамена. Самооценки билетов сюда не попадают.</p>')+'</div></section>'
}
function sessionView5(mode){
 const target=$('#main');$('#session').dataset.view=mode
 if(mode==='calendar'){
  loadDay5(rt[2])
  target.innerHTML='<div class="b5 b-home bp-session"><div class="bp-eyebrow">СЕССИЯ <b>·</b> Б03-603</div><div class="b-heading"><h1>Календарь</h1>'+link('home','На главную','prev','btn outline')+'</div>'+plannerPair5()+schedule5()+'</div>'
 }else if(mode==='home'){
  target.innerHTML='<section class="b5 b-home bp-session"><div class="bp-eyebrow">ЗИМНЯЯ СЕССИЯ <b>·</b> Б03-603</div><div class="b-heading"><h1>Обзор</h1>'+link(dayRoute5(visibleDate5||today5(),'session/calendar'),'Календарь','cal','btn outline')+'</div>'+results5()+schedule5()+'<div class="b-heading"><h2>Предметы</h2></div><div class="b-grid">'+courseCards5()+'</div></section>'
 }else{
  target.innerHTML='<section class="b5 bp-session"><div class="bp-eyebrow">ПОДГОТОВКА <b>·</b> Б03-603</div><div class="b-heading"><h1>Как готовиться</h1></div><div class="bp-guide">'+[
   ['01','Сначала проверь основы','Со 2 января проверь по памяти основы матанализа и геометрии. Не считай тему выученной только потому, что она уже встречалась на коллоквиуме.',link(dayRoute5(semesterStart5,'session/calendar'),'План на 2 января','cal','b-text')],
   ['02','Меняй формат по экзамену','Перед письменным решай задачи, затем пройди тренировочный вариант. Перед устным сформулируй условия, докажи результат и проговори билет без подсказок.',link('analysis','К материалам','book','b-text')],
   ['03','Возвращайся к сложному','Отметка задания на день, самооценка билета и настоящая оценка за экзамен хранятся раздельно. Посмотри трудные вопросы, а после экзамена внеси результат в «Обзоре».',link('review','На повторение','reset','b-text')]
  ].map(([n,t,p,a])=>'<article class="b-panel"><small>'+n+'</small><h2>'+t+'</h2><p>'+p+'</p>'+a+'</article>').join('')+'</div></section>'
 }
}
window.basisSessionView=sessionView5
function showDates5(){
 const xs=baseExams5()
 modal('Даты экзаменов','<p class="muted">Даты экзаменов группы Б03-603. Ручное изменение сразу применяется к календарю и плану. Пересдачи можно назначить в «Результатах».</p><form id="dates4" class="bp-form">'+xs.map(e=>'<label>'+esc(e.full)+'<input name="'+e.id+'" type="date" required value="'+e.d+'"></label>').join('')+'<div class="subtools"><button class="btn solid" type="submit">Сохранить даты</button>'+button('defaultDates','Вернуть исходные даты','','outline')+'</div></form>')
 $('#dates4').onsubmit=ev=>{
  ev.preventDefault();const vals=xs.map(x=>$('#dates4').elements[x.id].value);if(!vals.every(validDay5))return
  for(const [i,x] of xs.entries()){
   const next=progress5().ext?.[resultKey5(x.id,1)]?.next
   if(validDay5(next)&&next<=vals[i])return toast('Пересдача должна быть позже первоначального экзамена')
  }
  xs.forEach((x,i)=>{progress5().ext['exam:date:'+x.id]=vals[i]});S.dates4=vals;B4.dates(vals);save();B4.persist();pop.close();route();toast('Даты сохранены')
 }
}
window.basisDates=showDates5
function resultForm5(key){
 const e=allAttempts5().find(x=>x.id+'~'+x.attempt===key);if(!e||!e.result&&e.d>today5())return
 const options=Array.from({length:10},(_,i)=>'<option value="'+(i+1)+'" '+(e.result?.grade===i+1?'selected':'')+'>'+(i+1)+'</option>').join('')
 modal('Результат экзамена','<p>'+esc(examTitle5(e))+' · '+fmtFull5(e.d)+(e.attempt>1?' · попытка '+e.attempt:'')+'</p><form class="bp-form" id="bp-result-form"><label>Итог<select name="outcome" required><option value="">Выбери результат</option>'+options+'<option value="retake" '+(e.result?.kind==='retake'?'selected':'')+'>Пересдача</option></select></label><label id="bp-next-date">Дата пересдачи, если известна<input name="next" type="date" min="'+shift5(e.d,1)+'" value="'+(validDay5(e.result?.next)?e.result.next:'')+'"></label><p class="muted">Настоящий результат экзамена не изменяет самооценки билетов.</p><div class="subtools"><button class="btn solid" type="submit">Сохранить</button>'+button('snooze5:'+key,'Позже','','outline')+'</div></form>')
 const f=$('#bp-result-form')
 const toggle=()=>{const on=f.elements.outcome.value==='retake';$('#bp-next-date').hidden=!on;f.elements.next.disabled=!on}
 f.elements.outcome.onchange=toggle;toggle()
 f.onsubmit=ev=>{
  ev.preventDefault();const outcome=f.elements.outcome.value,next=f.elements.next.value
  if(outcome==='retake'&&next&&(!validDay5(next)||next<=e.d))return toast('Укажи дату позже экзамена')
  if(outcome!=='retake'&&(!Number.isInteger(+outcome)||+outcome<1||+outcome>10))return
  const nextTry=allAttempts5().find(x=>x.id===e.id&&x.attempt===e.attempt+1)
  if(nextTry?.result&&(outcome!=='retake'||next!==nextTry.d))return toast('Для этой пересдачи уже внесён результат. Измени её отдельной записью.')
  progress5().ext[resultKey5(e.id,e.attempt)]=outcome==='retake'?{kind:'retake',next:next||''}:{kind:'grade',grade:+outcome}
  B4.persist();pop.close();route();toast('Результат сохранён')
 }
}
function snooze5(key){try{localStorage.setItem('basis.result-later.'+key,today5())}catch{}$('#bp-nudge')?.remove();if(pop.open)pop.close();toast('Можно вернуться к результату в обзоре')}
function offerResult5(){
 $('#bp-nudge')?.remove();if(asked5)return;asked5=true
 const pending=allAttempts5().filter(e=>!e.result&&e.d<today5()).filter(e=>{try{return localStorage.getItem('basis.result-later.'+e.id+'~'+e.attempt)!==today5()}catch{return true}})
 if(!pending.length)return
 const e=pending[0],key=e.id+'~'+e.attempt
 const shell=document.createElement('aside');shell.id='bp-nudge';shell.className='wrap';shell.setAttribute('aria-label','Результат прошедшего экзамена')
 shell.innerHTML='<div><b>Как прошёл экзамен?</b><span>'+esc(examTitle5(e))+' · '+fmtFull5(e.d)+'</span></div>'+button('result5:'+key,'Указать результат','','outline')+button('snooze5:'+key,'Позже','','clear')
 document.body.insertBefore(shell,main)
}

const mockSessions5=new Map()
function mock5(c,k){
 const pool=validDay5(k)?mockPool5(c,k):[]
 if(!pool.length)return goto(course5[c].url+'/tasks')
 header('Пробный письменный')
 main.innerHTML=`<article class="b5 bp-session mock-view"><div class="b-crumb">${link(dayRoute5(k,'session/calendar'),'План на '+fmtDay5(k),'prev','b-text')} / ${course5[c].title}</div>
 <h1>Пробный письменный</h1><p>Три задачи из письменных работ МФТИ. Это тренировочная подборка, не официальный вариант экзамена.</p>
 <div class="bp-timer"><strong id="mock-display"></strong><button class="btn solid" id="mock-start"></button><button class="btn outline" id="mock-reset">Сбросить</button></div>
 <div class="b-panel">${pool.map(x=>line5(x)).join('')}</div></article>`
 const key=c+k,clock=mockSessions5.get(key)||{left:3600,end:0}
 mockSessions5.set(key,clock)
 const paint=()=>{
  if(clock.end)clock.left=Math.max(0,Math.ceil((clock.end-Date.now())/1000))
  if(!clock.left&&clock.end){clock.end=0;stopClock5();toast('Час истёк. Сверь решения.')}
  $('#mock-display').textContent=pad(Math.floor(clock.left/60))+':'+pad(clock.left%60)
  $('#mock-start').textContent=clock.end?'Пауза':clock.left>0&&clock.left<3600?'Продолжить':'Начать'
 }
 const update=()=>{stopClock5();paint();if(clock.end)timeHandle5=setInterval(paint,300)}
 $('#mock-start').onclick=()=>{if(!clock.left)clock.left=3600;clock.end=clock.end?0:Date.now()+1000*clock.left;update()}
 $('#mock-reset').onclick=()=>{clock.end=0;clock.left=3600;update()}
 update()
}
