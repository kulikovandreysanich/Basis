// A single deterministic plan backs all days and the selected day panel.
// Pending moves are derived, never persisted by simply opening the site.
function calendarPlan5(now=today5()){
 const ext=progress5().ext||{},all=allAttempts5()
 const exams=all.filter(e=>!e.result&&e.d>now),busy=new Set(all.map(e=>e.d))
 const extra=new Map(),checks=new Map(),resolved=new Map(),finished=new Map()
 const base=new Map(),sent=new Map(),moves=[],pending=[]
 const append=(map,key,val)=>{if(!map.has(key))map.set(key,[]);map.get(key).push(val)}
 for(const [key,value] of Object.entries(ext)){
  if(key.startsWith('day:')&&value===true){
   const day=key.slice(4,14),id=key.slice(15)
   if(!validDay5(day))continue
   append(checks,day,id)
  }else if(key.startsWith('extra:')&&Number.isInteger(value)&&value>=1&&value<=300){
   const day=key.slice(6,16),x=byId5[key.slice(17)]
   if(x&&validDay5(day))append(extra,day,row5(x,x.label+' · '+x.title,value,school5(x.c)+' · Своё занятие',{custom:true}))
  }else if(key.startsWith('carry:')&&Number.isInteger(value)&&value>=1&&value<=300){
   const origin=key.slice(6,16),day=key.slice(17,27),id=key.slice(28)
   if(validDay5(origin)&&validDay5(day)&&day>origin&&ext['day:'+day+':'+id]===true){
    resolved.set(origin+':'+id,day)
    const meta=finished.get(day+':'+id)||{origin,mins:value,origins:[]}
    meta.origins.push(origin)
    finished.set(day+':'+id,meta)
   }
  }
 }
 const rows=d=>{
  if(base.has(d))return base.get(d)
  const items=rest5(d)?[]:planned5(d,all)
  base.set(d,items)
  if(rest5(d))return items
  for(const row of extra.get(d)||[])if(!items.some(x=>x.id===row.id))items.push(row)
  for(const id of checks.get(d)||[]){
   const meta=finished.get(d+':'+id),found=items.find(y=>y.id===id)
   if(found){if(meta)Object.assign(found,meta);continue}
   const original=meta&&rows(meta.origin).find(r=>r.id===id)
   if(original){
    const {sentTo,...task}=original
    items.push({...task,...meta,custom:false})
    continue
   }
   const x=byId5[id],past=id.match(/^(mock|oral)-([MGP])-[wo]-/)
   if(x)items.push(row5(x,meta?x.title:x.label+' · '+x.title,meta?.mins||20,meta?school5(x.c):'Выполнено по прежнему плану',meta))
   else if(past)items.push({id,url:past[1]==='mock'?course5[past[2]].url+'/practice/'+(meta?.origin||d):'session/exam/'+past[2],title:(past[1]==='mock'?'Пробный письменный':'Репетиция')+' · '+school5(past[2]),mins:past[1]==='mock'?60:20,kind:'Выполнено по прежнему плану',...meta})
  }
  return items
 }
 function record(job,target,done,merged=false){
  for(const source of job.sources){
   source.row.sentTo=target
   append(sent,source.origin,{...source,target,done})
  }
  if(!done&&!merged)moves.push({...job,target})
 }
 // Each scheduled occurrence has its own date, even if a ticket is studied twice.
 // A ticket rating (including "Знаю") is deliberately not a daily check mark.
 function collect(origin,row){
  if(credit5(row,origin)||row.warmup)return
  const done=resolved.get(origin+':'+row.id)
  const due=row.custom?exams.find(e=>e.s===row.x.c)?.d:row.due
  const source={origin,row}
  if(done){record({sources:[source]},done,true);return}
  if(due&&due<=now)return
  pending.push({id:row.id,origin,row,mins:row.mins,due,sources:[source]})
 }
 const past=new Set([...extra.keys()].filter(d=>d<now))
 for(const k of resolved.keys())if(k.slice(0,10)<now)past.add(k.slice(0,10))
 if(exams.length)for(let d=semesterStart5;d<now;d=shift5(d,1))past.add(d)
 for(const d of [...past].sort())for(const row of rows(d))collect(d,row)
 if(pending.length){
  // Prioritise deadlines, then larger activities. Use the next seven available
  // study days. When fewer are left, share the work among all remaining slots.
  const queue=pending.sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999')||
   b.mins-a.mins||a.origin.localeCompare(b.origin)||a.id.localeCompare(b.id))
  const slots=[]
  for(let d=now;slots.length<7;d=shift5(d,1)){
   if(rest5(d)||busy.has(d))continue
   const items=rows(d)
   slots.push({d,items,load:items.reduce((s,r)=>s+r.mins,0),count:items.filter(r=>r.origin).length})
  }
  for(const job of queue){
   const options=slots.filter(s=>!job.due||s.d<job.due)
   if(!options.length)continue
   // Preserve separate practice sessions. Use the same slot only when the
   // material is already scheduled on every remaining day before the exam.
   const free=options.filter(s=>!s.items.some(r=>r.id===job.id))
   const best=(free.length?free:options).sort((a,b)=>a.count-b.count||
      (a.load+dist5(now,a.d)*5)-(b.load+dist5(now,b.d)*5)||a.d.localeCompare(b.d))[0]
   const placed=best.items.find(r=>r.id===job.id)
   if(placed){
    if(credit5(placed,best.d)){record(job,best.d,true);continue}
    placed.origin??=job.origin
    ;(placed.origins??=[]).push(job.origin)
    const duration=Math.max(placed.mins,job.mins)
    best.load+=duration-placed.mins;placed.mins=duration;job.mins=duration
    const earlier=moves.find(m=>m.id===job.id&&m.target===best.d)
    if(earlier){
     earlier.mins=duration;earlier.sources.push(...job.sources)
     record(job,best.d,false,true);continue
    }
   }else{
    best.items.push({...job.row,custom:false,origin:job.origin,origins:[job.origin],mins:job.mins})
    best.load+=job.mins
   }
   best.count++
   record(job,best.d,false)
  }
  moves.sort((a,b)=>a.target.localeCompare(b.target))
 }
 return {now,rows:d=>rows(d).filter(row=>!row.sentTo),sent,moves}
}

let calendar5
function setCredit5(row,k,value){
 const ext=progress5().ext
 for(const id of creditParts5(row))ext['day:'+k+':'+id]=value
 for(const origin of row.origins||[]){
  const key='carry:'+origin+':'+k+':'+row.id
  if(value)ext[key]=row.mins
  else delete ext[key]
 }
 B4.persist()
 const action=document.activeElement?.dataset.act
 loadDay5(k);refreshPlan5()
 const index=dayRows5.findIndex(r=>r.id===row.id)
 const next=index>=0?$('[data-act="credit5:'+index+'"]'):action&&$('[data-act="'+action+'"]')
 ;(next||$('.bp-day.selected'))?.focus({preventScroll:true})
}
function sentRows5(k){
 const items=calendar5.sent.get(k)
 if(!items?.length)return ''
 return `<section class="bp-sent-list"><h3>Переносы с этого дня</h3>${items.map(({row,target,done},i)=>
  `<div class="bp-sent" data-row-id="${esc(row.id)}">
  ${done?I('check',18):`<button type="button" role="checkbox" aria-checked="false" title="Отметить выполненным в исходный день" aria-label="Выполнено ${fmtDay5(k)} · ${esc(row.title)}" data-act="late5:${i}"></button>`}
  <a href="#${esc(row.url)}">${esc(row.title)}</a>
  <button type="button" data-act="moveday5:${target}">${done?'Готово ':'На '}${fmtDay5(target)} ${I('next',14)}</button>
  ${row.custom&&!done?ico('removeMoved5:'+i,'Убрать своё занятие из плана','close'):''}</div>`).join('')}</section>`
}
function showMoves5(){
 const lines=calendar5.moves.map(({origin,target,id,mins,row,sources})=>
  `<button type="button" class="bp-move-line" data-act="moveday5:${target}" data-origin="${origin}" data-target="${target}" data-row-id="${esc(id)}" data-minutes="${mins}">
  <span>${esc(row.title)}<small>${sources.map(x=>fmtDay5(x.origin)).join(', ')} · ${minutes5(mins)}</small></span>
  <strong>${fmtDay5(target)}</strong>${I('next',16)}</button>`).join('')
 modal('Переносы',`<p class="muted move-help">Занятия без галочки распределены по ближайшим учебным дням. Выбери занятие, чтобы открыть новую дату.</p>${lines}`)
}
function rollover5(){
 if(!calendar5||page!=='home'||calendar5.now===today5()||pop.open)return
 if(visibleDate5===calendar5.now){
  rt=dayRoute5(today5()).split('/')
  history.replaceState({...history.state,planDate:today5()},'','#'+rt.join('/'))
 }
 route()
}
function watchDay5(){
 const now=new Date(),next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1)
 setTimeout(()=>{rollover5();watchDay5()},Math.max(1000,next-now+250))
}
watchDay5()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)rollover5()})
window.addEventListener('focus',rollover5)
pop.addEventListener('close',rollover5)
