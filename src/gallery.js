// The speaking course has no illustrated lectures. Original sketches are labelled as prompts.
const speakingPrompts5=[
 [1,2,'Представь, что на набережной Маргита открылись новые кафе. Как переезд горожан меняет жизнь местных жителей?'],
 [2,1,'Закрытая дверь и ключ. Какие правила помогают родным уважать личное пространство друг друга?'],
 [3,2,'Прогулка по лесной тропе после трудного дня. Как природа помогает справиться со стрессом?'],
 [4,3,'В переписке ответ приходит сразу. Что собеседники могут упустить без интонации и жестов?'],
 [5,1,'На вершину ведёт длинный путь. Что для тебя значит достижение и как его оценить?'],
 [6,3,'Обугленный свиток можно исследовать, не разворачивая. Как поделить работу между учёными и ИИ?'],
 [7,3,'Через одного знакомого можно выйти на целую группу. Где студенту искать профессиональные связи?'],
 [8,3,'Светлые цветы отражают больше света, тёмные поглощают больше тепла. Как это влияет на климат в модели Daisyworld?'],
 [9,1,'Один заголовок и два источника. Что ты проверишь, прежде чем поделиться новостью?'],
 [10,2,'Печатная книга и ноутбук. Как различается подготовка к экзаменам у двух поколений?'],
 [11,1,'Во время ливня два соседа делятся одним зонтом. Почему в трудную минуту люди объединяются?'],
 [12,2,'Ручное ткачество требует времени и практики. Как передать такое мастерство следующему поколению?']
]
function speakingPicture5(n){
 const sun=(x,y,r=18)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--gold)" stroke="none"/>`
 const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
 const pine=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path fill="var(--leaf)" d="M0-82 17-48H9L25-18H-25L-9-48H-17Z"/><path d="M0-42V0"/></g>`
 const reader=`<g fill="var(--sheet)"><path d="M-39-26Q-20-30 0-20 18-30 39-26V24Q19 19 0 28-19 19-39 24Z"/><path d="M0-20V28M-29-13l18 2m-18 8 18 2m-18 8 15 2m25-20 18-2m-18 12 18-2M11 9l15-2"/></g>`
 const people=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle cy="-10" r="10" fill="var(--gold)"/><path d="M-18 19v-5a18 15 0 0 1 36 0v5z" fill="${r?'var(--leaf)':'var(--coral)'}"/></g>`
 const scenes=[
  ()=>sun(205,35,22)+`<path d="M18 103H260M51 53l21-25 21 25m-37 0v50m32 0v-50M104 103V48h46v55M99 48l28-21 28 21Z" fill="var(--sheet)"/><path d="M45 52h53l-6 13H50ZM99 57h56l-5 16h-46Z" fill="var(--coral)"/><path d="M61 103V81h18v22m35-24v24m24 0V79h-24m-42-41v4M172 96h60l-8 7h-44Z"/><path d="M201 91V52l27 39Z" fill="var(--leaf)"/><path d="M195 91V63l-18 28Z" fill="var(--gold)"/><path d="M31 115q13-7 26 0t26 0m12 10q13-7 26 0t26 0m24-10q13-7 26 0t26 0M156 18q7-2 11 5 3-7 11-7"/>`,
  ()=>`<path d="M24 121H252M54 121V19h78v102M63 121V28h60v93Z" fill="var(--sheet)"/><path d="M73 38h40v32H73zM73 83h40v26H73Z" fill="var(--soft)"/><circle cx="110" cy="76" r="3" fill="currentColor"/><g transform="rotate(-34 191 69)"><path d="M167 65h74v20h-12V74h-12v8h-13v-8h-37" fill="var(--gold)"/><circle cx="166" cy="69" r="22" fill="var(--gold)"/><circle cx="160" cy="69" r="8" fill="var(--sheet)"/></g>`,
  ()=>sun(169,37,24)+`<path d="M13 98 92 28l44 47 48-28 79 56Z" fill="var(--mist)"/><path d="m70 48 22-20 22 24-14-3-7 5-10-9Z" fill="var(--sheet)"/><path d="M16 122Q65 81 143 96t118 24M107 128q88-16 28-23-35-5 9-9" fill="var(--sheet)"/>`+pine(72,116,.84)+pine(42,119,.6)+pine(213,114,1.1)+pine(244,121,.65),
  ()=>`<rect x="100" y="13" width="75" height="117" rx="12" fill="var(--sheet)"/><path d="M126 23h23m-24 96h25"/><path d="M45 33h74q11 0 11 11v21q0 11-11 11H87L68 90V76H45q-10 0-10-10V43q0-10 10-10Z" fill="var(--leaf)"/><path d="M65 50h38M65 60h25M153 62h75q10 0 10 10v19q0 11-10 11h-9v12l-16-12h-50q-10 0-10-10V72q0-10 10-10Z" fill="var(--gold)"/><path d="M171 82h2m17 0h2m17 0h2" stroke-width="6"/>`,
  ()=>sun(84,42,23)+`<path d="m16 123 63-55 22 18 49-40 47 49 17-11 45 39Z" fill="var(--mist)"/><path d="m108 80 42-34 35 37-16-6-15 7-13-15-9 12-10-10Z" fill="var(--sheet)"/><path d="M150 46V10l37 9-37 11Z" fill="var(--coral)"/><path d="M109 123q60-7 41-16t4-14" stroke-dasharray="4 6"/>`,
  ()=>`<g transform="rotate(-14 134 72)"><path d="M81 35h117q20 0 20 20v34q0 21-20 21H81" fill="var(--gold)"/><ellipse cx="81" cy="72" rx="30" ry="37" fill="var(--sheet)"/><path d="M72 71c4-12 15-4 12 5s-20 4-19-8c1-23 34-23 36 1s-35 41-46 8M108 58h50m-47 15h37m-40 16h48" fill="none"/><path d="M175 26v95m13-95v95" stroke-dasharray="5 5" stroke="var(--coral)"/></g>`,
  ()=>`<path d="M47 75 97 32 138 81 191 31 231 81M47 75l38 40 53-34 53 32 40-32M97 32h94" stroke-dasharray="4 5"/>`+[[47,74],[96,34],[138,79],[190,34],[231,80],[87,111],[193,111]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) scale(${i===2?1.15:.73})">${people(0,0,i%2)}</g>`).join(''),
  ()=>sun(138,25,15)+[79,197].map((x,i)=>`<g transform="translate(${x} 79)"><path d="M0 10V41m0-5-15-8m15 5 12-6M-37 42H33"/><g fill="${i?'currentColor':'var(--sheet)'}">${repeat(8,j=>`<ellipse transform="rotate(${j*45})" cy="-15" rx="7" ry="13"/>`)}</g><circle r="9" fill="var(--gold)"/></g>`).join('')+`<path d="m116 29-25 21 2-9m-2 9h10m-34 0L44 22l1 10m-1-10 10 2m106 5 25 21-2-9m2 9h-10"/>`,
  ()=>`<path d="M95 39h111v85H95Z" fill="var(--mist)"/><path d="M53 18h120v88H53Z" fill="var(--sheet)"/><path d="M67 33h91M67 78h91M67 91h54M117 49h38m-38 12h27"/><rect x="67" y="45" width="38" height="22" fill="var(--coral)"/><circle cx="176" cy="68" r="33" fill="var(--sheet)"/><path d="M159 69l11 10 21-24" stroke="var(--leaf)" stroke-width="6"/><path d="M200 93l29 28" stroke-width="10"/>`,
  ()=>`<rect x="126" y="24" width="111" height="78" rx="6" fill="var(--mist)"/><path d="M111 102h141l-8 11H119Z" fill="var(--gold)"/><path d="M146 43h70m-70 13h54m-54 14h69m-69 13h37"/><g transform="translate(79 87) scale(1.27)">${reader}</g>`,
  ()=>`<path d="M138 16V9m0 43v58a9 9 0 0 0 18 0"/><path d="M59 60Q76-2 138 16q60-18 79 44-21-14-39 0-22-12-40 0-18-12-40 0-20-14-39 0Z" fill="var(--coral)"/><path d="M98 60q5-35 40-44 32 12 40 44M138 16v44M38 34l-5 9m17 31-5 9m18 11-5 9m170-79-5 9m20 26-5 9m-16 22-5 9" fill="none"/>`+people(106,97,true)+people(174,97,false),
  ()=>`<path d="M54 12v118M218 12v118M54 23h164M54 116h164" stroke-width="7"/>${repeat(15,i=>`<path d="M${66+i*10} 24v90" stroke-width="1.4"/>`)}${repeat(6,i=>`<path d="M65 ${109-i*8}q5-5 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0" stroke="${['var(--coral)','var(--leaf)','var(--gold)'][i%3]}" stroke-width="6"/>`)}<path d="M90 48q39-22 80 0-40 20-80 0Z" fill="var(--sheet)"/><path d="M117 48h25" stroke-width="5"/>`
 ]
 return `<svg xmlns="http://www.w3.org/2000/svg" class="speaking-picture" viewBox="0 0 276 142" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${scenes[n-1]()}</svg>`
}

// Use the embedded lecture asset directly. Parse lecture fragments in an inert template.
function lectureImage5(c,row){
 if(c==='G'){
  const fig=F[row.image]
  return `<img class="picture-geometry" alt="${esc(fig.title||row.title)}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(fig.svg)}">`
 }
 const lecture=books[c].find(item=>item.n===row.lecture)
 const fragment=document.createElement('template')
 fragment.innerHTML=lecture.html
 const img=fragment.content.querySelectorAll('img')[row.image]
 return `<img class="picture-book" alt="${esc(img.alt||row.title)}" src="${esc(img.getAttribute('src'))}">`
}
function pictureData5(c,index){
 if(c==='E'){
  const [ticket,question,caption]=speakingPrompts5[index]
  const title=EN[ticket-1].topics[question-1]
  return {title,caption,art:speakingPicture5(ticket),
   refs:link('english/'+ticket+'/'+question,'Билет '+ticket+' · вопрос '+question+I('next',15),'','picture-ticket')}
 }
 const row=window.basisLectureGallery[c][index],{title,caption,lecture,section,ticket,image}=row
 const target=c==='P'?'work/P-current-'+ticket:currentPath(c,ticket)
 const source=pathLecture(c,lecture)+'/'+(c==='G'?section:'sec'+section+'/fig'+image)
 const refs=link(target,'Билет '+ticket+I('next',15),'','picture-ticket')+
  link(source,'Лекция '+lecture,'book','picture-source')
 return {title,caption,art:lectureImage5(c,row),refs}
}
function pictureCard5(c){
 const count=c==='E'?speakingPrompts5.length:window.basisLectureGallery[c].length
 const index=drawPicture5(c,count),{title,caption,art,refs}=pictureData5(c,index)
 return `<aside id="course-picture" data-course="${c}" data-index="${index}" aria-label="${c==='E'?'По теме билета':'Рисунок из лекции'}">
 <button type="button" class="picture-frame" data-act="zoomPicture5" aria-label="Увеличить рисунок «${esc(title)}»">${art}<span>${I('open',16)}</span></button>
 <div class="picture-copy" aria-live="polite" aria-atomic="true"><h2${c==='E'?' lang="en"':''}>${esc(title)}</h2>
 <p>${esc(caption)}</p><div class="picture-refs">${refs}</div></div>
 <button type="button" class="picture-next" data-act="nextPicture5" title="Другой рисунок" aria-label="Другой рисунок">${I('reset',17)}<span>Другой рисунок</span></button>
 </aside>`
}
function nextPicture5(){
 const box=$('#course-picture')
 if(!box)return
 const c=box.dataset.course
 box.outerHTML=pictureCard5(c)
 $('#course-picture .picture-next').focus({preventScroll:true})
}
function zoomPicture5(){
 const box=$('#course-picture')
 if(!box)return
 const c=box.dataset.course,{title,caption,art,refs}=pictureData5(c,+box.dataset.index)
 modal(esc(title),`<div class="picture-zoom b-${c}"><div>${art}</div><p>${esc(caption)}</p><div class="picture-refs">${refs}</div></div>`,'largepop')
}
function focusLecturePicture5(){
 if(!['physics','analysis'].includes(page)||rt[1]!=='read'||!/^fig\d+$/.test(rt[4]))return
 const img=$$('.notebook img')[Number(rt[4].slice(3))]
 if(!img)return
 const locate=()=>{if(img.isConnected)img.scrollIntoView({block:'center'})}
 img.loading='eager'
 img.focus({preventScroll:true})
 locate()
 img.decode().then(locate,()=>{})
}
