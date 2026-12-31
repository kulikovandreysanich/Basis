const tickets41=__DATA041__

const physPapers41=__PHYSPAPERS__
function physFigure41(data,caption,alt){
 return '<figure class="pp-source"><img decoding="async" loading="lazy" src="data:image/webp;base64,'+data+'" alt="'+esc(alt)+'"><figcaption>'+esc(caption)+'</figcaption></figure>'
}
function physPaperBody41(x){
 const d=physPapers41[x.paperKey||x.id],title='<h2>'+esc(x.title)+'</h2>'
 if(d.replace)return '<p class="b-muted">Практика Basis · не задание кафедры</p>'+title+'<div class="paper5">'+formatted5(x.statement)+'</div><p class="live-note">Самостоятельная тренировочная замена. Архивный оригинал на этой позиции не перенесён.</p>'
 const head='<p class="b-muted">МФТИ · '+esc(d.kind)+' · '+esc(d.date)+' · № '+esc(d.label)+'</p>'+title
 if(d.adaptedOnly)return head+'<p class="b-muted">Тренировочная адаптация, не дословное условие.</p><div class="paper5">'+formatted5(x.statement)+'</div><p class="live-note">Физические объекты заменены; рисунок оригинала здесь не воспроизводится.</p>'+(d.url?official5(d.url,'МФТИ · исходный вариант, с. '+d.page):'')
 const fig=physFigure41(d.image,'Оригинальное условие и рисунок, если он есть · № '+d.label+' · PDF, с. '+d.page,'Скан условия № '+d.label+' от '+d.date+'. Текстовый пересказ приведён ниже.')
 return head+fig+fold5('Текстовый пересказ Basis',formatted5(x.statement))+'<div class="b-docs">'+official5(d.url,'Страница оригинала МФТИ · '+d.label)+'</div>'
}
function physPaperAnswer41(x){
 const d=physPapers41[x.paperKey||x.id],hint=fold5(d.replace?'Ответ на тренировочную задачу':'Подсказка Basis (не официальный ключ)',formatted5(x.hint))
 if(d.replace||d.adaptedOnly)return hint
 if(d.steps?.length)return hint+fold5('Решение Basis',d.steps.map(s=>'<p>'+formatted5(s)+'</p>').join(''))+(!d.answer?'<p class="b-muted">В доступных материалах нет отдельного ключа кафедры.</p>':'')
 if(!d.answer)return hint+'<p class="b-muted">Отдельный официальный ответ в доступном комплекте не найден.</p>'
 return hint+fold5('Ответ кафедры · № '+d.label,physFigure41(d.answer,'Сборник ответов кафедры · PDF, с. '+d.answerPage,'Скан официального ответа для № '+d.label)+(d.erratum?'<p class="live-note">'+esc(d.erratum)+'</p>':'')+official5(d.answerUrl,'Открыть страницу с ответами'))
}

const physArchMap41=[null,[[1,[]]],[[2,[]]],[[3,[0,1,2]]],[[4,[0,1]]],[[4,[2,3]]],[[3,[3]]],[[5,[]]],[[6,[]]],[[7,[]]],[[8,[0,1,2]]],[[8,[0,3]]],[[9,[]]],[],[[10,[0,1,3,4]]],[[10,[0,2]]],[[11,[]]],[[11,[1]]],[[12,[]]],[[14,[]]],[[13,[]]],[[15,[]]],[[16,[]]],[[17,[]]],[[18,[]]],[[19,[]]],[[20,[]]],[[21,[]],[22,[1]]],[[22,[0,2]]],[[23,[]]],[[24,[0,1,2,3,4,6]]],[[24,[1,5]]],[[25,[0]]],[[25,[1,2,3]]],[[27,[0,1,2,3,4,5]]],[[27,[6]]],[[28,[0,1,2,3]]],[[28,[5]]],[[29,[]]],[[26,[]]],[],[]],physArchSpecial41={"13":{"summary":"Закон всемирного тяготения для двух точечных масс: $\\vec F=-GMm\\,\\vec r/r^3$, где $\\vec r$ направлен от массы $M$ к $m$. Суммирование полей даёт поток через замкнутую поверхность с внешней нормалью: $\\oint\\vec g\\cdot d\\vec S=-4\\pi G M_{\\rm внутри}$. При сферической симметрии $g_r4\\pi r^2=-4\\pi GM(r)$. Снаружи $g_r=-GM/r^2$; внутри однородного шара $M(r)=4\\pi\\rho r^3/3$ и $g_r=-4\\pi G\\rho r/3$. Внутри пустой сферической оболочки поле равно нулю.","lecture":[11,0]},"40":{"summary":"Условия: несжимаемая ньютоновская жидкость; установившееся ламинарное течение в длинной горизонтальной круглой трубе радиуса $R$; прилипания на стенке. Обозначим длину участка $l$, перепад давления $\\Delta p=p_1-p_2>0$ и динамическую вязкость $\\eta$. Для внутреннего цилиндра радиуса $r$ перепад давлений даёт силу $\\pi r^2\\Delta p$, а вязкое сопротивление равно $2\\pi rl\\eta(-dv/dr)$. Баланс сил и условие $v(R)=0$ дают $v(r)=\\Delta p(R^2-r^2)/(4\\eta l)$. Интеграл по сечению даёт объёмный расход $Q=\\int_0^R v(r)2\\pi r\\,dr=\\pi R^4\\Delta p/(8\\eta l)$. Средняя скорость вдвое меньше осевой. Короткий входной участок и турбулентность эта формула не описывает.","pages":[506,507]},"41":{"summary":"При ламинарном течении соседние слои скользят упорядоченно; при турбулентном скорость пульсирует и возникает интенсивное поперечное перемешивание. Для скорости $U$, длины $L$, плотности $\\rho$ и вязкости $\\eta$ число Рейнольдса $\\mathrm{Re}=\\rho UL/\\eta=UL/\\nu$ — отношение характерных сил инерции к силам вязкости. Для трубы за $L$ берут диаметр, за $U$ — среднюю скорость. Переход определяется не только одним числом: важны возмущения на входе и стенки. Для геометрически подобных установок при одинаковых безразмерных начальных и граничных условиях равенство $\\mathrm{Re}$ даёт подобие течений, если существенны только инерция и вязкость. При заметной силе тяжести дополнительно согласуют число Фруда $\\mathrm{Fr}=U/\\sqrt{gL}$; при поверхностном натяжении потребуются дополнительные критерии.","pages":[512,513,514,517]}}
function physLegacyBody41(x){
 const d=physPapers41[x.paperKey||x.id],p=x.p
 if(!d)return ''
 const source=d.image?physFigure41(d.image,'Оригинальное условие · № '+d.label+' · с. '+d.page,'Архивное условие № '+d.label):doc5(d.photo,'Оригинальная фотография варианта · № '+d.label)
 return '<p class="b-muted">'+esc(d.kind+' · '+d.date+' · № '+d.label)+'</p>'+source+'<div class="b-docs">'+official5(d.url,'Открыть архивный бланк')+'</div>'+fold5('Текстовая версия Basis',p.cond)
}
function physLegacyAnswer41(x){
 const d=physPapers41[x.paperKey||x.id],p=x.p
 const original=d.answer?fold5('Ответ из первоисточника · № '+d.label,physFigure41(d.answer,'Официальный ключ · с. '+d.answerPage,'Ответ к задаче № '+d.label)+(d.erratum?'<p class="live-note">'+esc(d.erratum)+'</p>':'')+official5(d.answerUrl,'Документ с ответами')):'<p class="b-muted">В бланке нет отдельного ключа. Ниже — учебный разбор Basis, не официальный ответ.</p>'
 return original+[['hint','Подсказка'],['plan','План решения'],['ans','Ответ Basis'],['sol','Разбор Basis']].map(([k,title])=>p[k]?fold5(title,p[k]):'').join('')+(d.derivation?fold5('Пошаговый разбор Basis',d.derivation.map((v,i)=>'<p><b>'+String(i+1)+'.</b> '+formatted5(v)+'</p>').join('')):(p.sol?'':'<p class="b-muted">Полного решения нет.</p>'))+link('session/phys/'+p.topic,'Раздел механики по теме','book','b-text')
}
function physArchiveAnswer41(x){
 const i=+x.id,v=physArchSpecial41[i],refs=physArchMap41[i]||[]
 const fromCurrent=refs.map(([n,indices])=>{
  const t=tickets41[n],parts=indices.length?indices.map(j=>t.parts[j]):t.parts
  return parts.map(([q,a])=>'<p><b>'+esc(q)+'</b> '+formatted5(a)+'</p>').join('')+link('work/P-current-'+n,'Открыть полный вывод: программа 2026/27 · № '+n,'book','pt-ref')
 }).join('')
 const ext=v?'<p>'+formatted5(v.summary)+'</p><div class="pt-refs">'+(v.lecture?link('physics/read/'+v.lecture[0]+'/sec'+v.lecture[1],'Лекция 11 · Теорема Гаусса','book','pt-ref'):'')+(v.pages||[]).map(pg=>button('manual5:P-'+pg,'Сивухин · с. '+pg,'book','outline')).join('')+'</div>':''
 return '<section class="pt-note"><small>Архив · программа МФТИ 2022/23 · вопрос '+i+'</small><h3>Что написать по этому вопросу</h3>'+fromCurrent+ext+(i===3?'<p class="b-muted">В источнике № 3 содержит повтор строки. При ответе на сам вопрос достаточно состояния, второго закона и начальных условий.</p>':'')+'</section>'
}

function full41(x){
 const d=tickets41[x.id],id=x.id
 const inline=t=>t.split('$').map((v,i)=>i%2?'<span class="imath" title="Увеличить формулу">'+math(v.trim())+'</span>':esc(v)).join('').replace(/<\/span>([.,!?])/g,'</span>\u2060$1')
 const jump=(key,t)=>'<button type="button" data-hop="'+key+'">'+t+'</button>'
 const toc=d.steps.map((t,i)=>jump('p41-'+i,'<span>'+pad(i+1)+'</span>'+esc(t))).join('')
 const lecture=(i)=>{const v=d.refs[i];if(!v)return '';const [n,j,title]=v;return link('physics/read/'+n+'/sec'+j,'Лекция '+n+' · '+esc(title),'book','pt-ref')}
 const manual=(pg)=>button('manual5:P-'+pg,'Сивухин · с. '+pg,'book','outline')
 const reading=i=>d.readings?.[i]?official5(d.readings[i][0],d.readings[i][1]):''
 const sources=d.refs.map((_,i)=>lecture(i)).join('')+(d.bookPages||[]).map(manual).join('')+(d.readings||[]).map((_,i)=>reading(i)).join('')
 const parts=(d.parts||[]).map(([q,a],i)=>'<div class="pt-part"><strong>'+pad(i+1)+'. '+esc(q)+'</strong><p>'+inline(a)+'</p></div>').join('')
 const pdfLocal='<a class="pt-ref" download="program_meh_2026.pdf" href="data:application/pdf;base64,__PDF041__">Скачать программу МФТИ · PDF</a>'
 const leads={18:'В § 20 разбирается свободный осциллятор. Вывод с вязким трением дан здесь и в теме 20.',19:'В § 20 разобран маятник с постоянной длиной. Раскачивание разобрано здесь и в теме 21.',20:'Лекция § 20 рассматривает случай без затухания. Разбор с трением есть в теме 22.',25:'В лекции § 22 выведена скорость волны в стержне. Стоячие волны разобраны в теме 27.'}
 let ix=0
 let content=d.body.map(l=>{
 if(/^@\d+$/.test(l))return '<div class="pt-inref">'+lecture(+l.slice(1))+'</div>'
 if(/^%\d+$/.test(l))return '<div class="pt-inref">'+manual(+l.slice(1))+'</div>'
 if(/^≥\d+$/.test(l))return '<div class="pt-inref">'+reading(+l.slice(1))+'</div>'
 if(l[0]==='#')return '<h3 class="pt-h" id="p41-'+ix+'"><span>'+pad(++ix)+'</span>'+esc(l.slice(1))+'</h3>'
 if(l[0]==='!'||l[0]==='=')return '<div class="pt-eq '+(l[0]==='!'?'pt-key':'')+'"><div class="mathscroll" title="Увеличить формулу">'+math(l.slice(1),true)+'</div></div>'
 if(l[0]==='^'){
 const [drawing,cap]=illustration41(100+Number(id),0)
 return '<figure class="pt-static"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 212" role="img" aria-label="'+esc(cap)+'">'+drawing+'</svg><figcaption>'+esc(cap)+'</figcaption></figure>'
 }
 if(l[0]==='~')return '<figure class="pt-lab" id="p41-fig"></figure>'
 if(l[0]==='?'){const [q,a]=l.slice(1).split('|');return '<details class="pt-q"><summary><small>Доп · самопроверка</small>'+inline(q)+'</summary><p>'+inline(a)+'</p></details>'}
 return '<p>'+inline(l)+'</p>'}).join('')
 const exam=d.short.map(t=>{
  if(t.startsWith('='))return '<div class="pt-eq"><div class="mathscroll" title="Увеличить формулу">'+math(t.slice(1),true)+'</div></div>'
  const sep=t.indexOf('::')
  return sep<0?'<p>'+inline(t)+'</p>':'<p><strong>'+esc(t.slice(0,sep))+'.</strong> '+inline(t.slice(sep+2))+'</p>'
 }).join('')
 const related=x.topics.map(k=>link('session/study/'+k+'/notes','Тема '+k.slice(1)+' · '+esc(topic5(k).title),'','pt-ref')).join('')
 return '<div class="pt-note" id="pt-top"><div class="pt-topline">МФТИ · Механика · 2026/27 · Вопрос программы, тренировочный билет</div><h2>'+esc(x.title)+'</h2><div class="pt-question">'+esc(d.prompt)+'</div>'+(parts?'<details class="pt-q pt-parts"><summary>Подпункты программы и краткие ответы ('+d.parts.length+')</summary>'+parts+'</details>':'')+
 '<div class="pt-nav">'+jump('p41-plan','План')+jump('p41-fig','Схема')+jump('p41-links','Лекции')+jump('p41-end','На экзамене')+jump('b-draft','Мой ответ')+'</div>'+
 '<div class="pt-toc" id="p41-plan">'+toc+'</div><div class="pt-body">'+content+'</div>'+
 '<div id="p41-links"><h3>Лекции и конспект</h3><div class="pt-refs">'+sources+related+pdfLocal+'</div><p>'+esc(d.scope||leads[id]||'')+'</p></div>'+
 '<section id="p41-end"><small>Билет '+id+' · Письменный ответ</small><h3>На экзамене — что написать</h3>'+exam+'</section>'+
 '<div class="pt-end">'+jump('pt-top','↑ В начало билета')+jump('b-draft','Написать свой ответ ↓')+'</div></div>'
}
function bind41(id){
 const box=$('.pt-note'),here=location.hash
 // Store only this history entry's reading offset, never in the exported study record.
 box.addEventListener('click',e=>{if(e.target.closest('a[href^="#physics/read/"]')){try{history.replaceState({...history.state,basisPhysPosition:{hash:here,y:scrollY}},'')}catch{}}})
 const prev=history.state?.basisPhysPosition
 if(prev?.hash===here&&Number.isFinite(prev.y))requestAnimationFrame(()=>document.fonts.ready.then(()=>requestAnimationFrame(()=>{if(location.hash===here)scrollTo(0,prev.y)})))

 box.querySelectorAll('[data-hop]').forEach(b=>b.onclick=()=>{
  const target=document.getElementById(b.dataset.hop)
  if(target.id==='b-draft')target.focus({preventScroll:true})
  target.scrollIntoView({block:'start'})
 })
 const f=$('#p41-fig')
 const [title,label,min,max,init,step,unit,hint]=models41[id]
 f.innerHTML='<figcaption><small>Доп · Интерактивная схема</small><b>'+esc(title)+'</b></figcaption><div class="pt-graph"></div><div class="pt-adjust"><label for="pt-slider">'+esc(label)+'</label><output for="pt-slider"></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+init+'" id="pt-slider"><button type="button" title="Сбросить параметр" aria-label="Сбросить параметр">'+I('reset',18)+'</button></div><div class="pt-value" aria-live="polite"></div><div class="pt-tip">'+esc(hint)+'</div>'
 const input=f.querySelector('input'),draw=()=>{
  const x=+input.value
  f.querySelector('output').textContent=(id==10&&x===1.41?'√2':x.toLocaleString('ru'))+' '+unit
  const [art,caption]=illustration41(+id,x)
  f.querySelector('.pt-graph').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 212" role="img" aria-label="'+esc(title+'. '+caption)+'">'+art+'</svg>'
  f.querySelector('.pt-value').textContent=caption
 }
 input.oninput=draw
 f.querySelector('button').onclick=()=>{input.value=init;draw()}
 draw()
}
const models41=[null,
['Скорость и нормальное ускорение','Скорость',1,5,4,.1,'м/с','Радиус равен 2 м. Удвой скорость и сравни длины стрелок одного цвета. Для скорости и ускорения масштабы разные.'],
['Положение точки в двух системах','Скорость вагона',-2,4,1,.1,'м/с','Начала совпали при t = 0. Через 2 с точка, летящая вправо со скоростью 3 м/с относительно Земли, имеет одну координату в K и другую в K′.'],
['Две массы и общий центр','Масса второго тела',1,10,4,.5,'кг','Масса первого тела 2 кг, расстояние между центрами 6 м. Измени вторую массу и проследи за положением центра масс.'],
['Отталкивание из покоя','Время после толчка',0,3,1.5,.1,'с','Точечные массы 1 и 2 кг разлетаются из x = 0 без внешних горизонтальных сил. Стрелки скоростей разнесены по высоте для наглядности.'],
['Набор скорости при выбросе газа','Остаток массы',20,100,55,1,'%','Начальная скорость нулевая, скорость истечения 2 км/с. По горизонтали отложена доля уже выброшенной массы.'],
['Две части кинетической энергии','Скорость центра масс',-4,4,2,.1,'м/с','Два груза по 1 кг движутся относительно центра масс со скоростями +2 и −2 м/с. Сравни обе части энергии при смене знака скорости центра.'],
['Работа на прямом участке','Угол между силой и перемещением',0,180,55,1,'°','Сила 5 Н действует на пути 4 м. Её проекция вдоль пути меняет знак при переходе через 90°.'],
['Диаграмма скоростей первой частицы','Отношение масс m₂ / m₁',.2,2,.6,.05,'','Окружность даёт концы возможных скоростей первой частицы. При m₂ < m₁ проведена касательная из O. Точка B соответствует движению без отклонения.'],
['Плечо приложенной силы','Угол между радиусом и силой',0,180,60,1,'°','Стержень длиной 2 м закреплён в O. Сила 3 Н приложена справа. Зелёный отрезок перпендикулярен линии действия силы.'],
['От круга к траектории ухода','Скорость в перицентре',1,1.6,1.2,.01,'v₁','Старт поперёк радиуса R. Показан участок орбиты в поле точечного центра. На отметке √2 показана параболическая орбита. Следующее деление соответствует гиперболе.'],
['Эллипс при неизменной энергии','Эксцентриситет',0,.9,.6,.01,'','Большая полуось и период фиксированы. Метка F — притягивающий центр, C — геометрический центр эллипса.'],
['Перенос оси вдоль стержня','Расстояние от середины',0,1,.6,.05,'м','Однородный стержень длиной 2 м и массой 3 кг. Обе оси направлены перпендикулярно рисунку.'],
['Скорости точек катящегося колеса','Скорость центра',0,4,2.5,.1,'м/с','Колесо радиуса 0,5 м движется вправо. Показаны скорости относительно дороги. При нуле всё колесо покоится.'],
['Сечение эллипсоида и направления векторов','Угол вектора угловой скорости с осью 1',0,90,40,1,'°','В плоскости двух главных осей взяты I₁ = 1 и I₂ = 3 кг·м². Стрелки показывают только направления. На главной оси они совпадают.'],
['Регулярная прецессия вокруг вертикали','Собственный момент импульса',2,10,5,.1,'кг·м²/с','Вид сверху. Ось горизонтальна, mgl = 2 Н·м. Точки отмечают положения конца вектора L через 0,5 с. Сравни поворот за 2 с.'],
['Фаза и положение груза','Доля периода',0,1,.15,.01,'T','A = 1 м, ω₀ = 2 рад/с, начальная фаза равна нулю. Слева показана координата во времени, справа — состояние на фазовой плоскости.'],
['Сопряжённые точки подвеса','Расстояние OC',.25,1,.4,.01,'м','Зафиксировано Iс / m = 0,25 м². Сравни положения при OC = 0,25 м и при OC = 1 м. Для обоих подвесов период одинаков.'],
['От спирали к апериодическому возврату','Относительное затухание β / ω₀',0,1.5,.12,.01,'','Слева — смещение, справа — фазовая траектория. Начальные условия x = 1, v = 0 в безразмерных единицах. Обе кривые показаны до ω₀t = 18.'],
['Когда вставать и приседать','Фаза движения',0,360,70,1,'°','Начало цикла — левое крайнее положение. В модели мгновенных переключений стоим на пути от нижней точки к крайней и приседаем для обратного пути.'],
['Резонансная кривая смещения','Относительное затухание β / ω₀',.05,1,.2,.01,'','Амплитуда измерена в единицах статического отклонения F₀/k. Пунктир отмечает собственную частоту. Вертикальная шкала постоянна.'],
['Сложение относительной и переносной скоростей','Угловая скорость диска',-2,2,1.2,.1,'рад/с','Вид сверху. Центр неподвижен, точка на расстоянии 1 м от него движется вдоль радиуса со скоростью 1 м/с. Положительное вращение — против часовой стрелки.'],
['Что покажут весы в лифте','Ускорение вверх в долях g',-1,1,-.4,.05,'g','Масса груза 60 кг. Силы, действующие на один и тот же груз, показаны раздельно в едином масштабе, g = 9,81 м/с². Для свободного падения выбери −1.'],
['Маятник Фуко и падение тела','Географическая широта',-90,90,55,1,'°','Вид сверху. Слева показан поворот направления колебаний за 6 звёздных часов. Справа — снос с высоты 100 м без сопротивления воздуха. Восток направлен вправо.'],
['Изменение длины и поперечника','Продольная деформация',-1,1,-.7,.05,'%','Пунктиром показана исходная форма. Изменения размеров увеличены в 20 раз. Боковые грани свободны, коэффициент Пуассона равен 0,3.'],
['Стоячая волна между закреплёнными концами','Номер гармоники',1,6,3,1,'','Длина стержня 3 м. Вертикальная координата графика означает продольное смещение, а не изгиб. Показаны два противоположных экстремальных профиля.'],
['Скорость струи из малого отверстия','Высота воды над отверстием',0,2,1.2,.05,'м','Бак открыт, уровень изменяется медленно. На фиксированном расстоянии по вертикали более быстрая струя уходит дальше вправо.'],
['Часы и стержень в лаборатории','Скорость V / c',0,.98,.8,.01,'','Собственная длина стержня 1 м. Сравни его лабораторную длину и показание движущихся часов за 1 с лабораторного времени.'],
['Скорость при постоянной силе','Импульс Ft / (mc)',0,6,2,.05,'','Старт из покоя. Сравни, насколько меняется v/c при одинаковых приращениях импульса в начале и в конце графика.'],
['Частота при удалении и сближении','Скорость удаления V / c',-.8,.8,.4,.01,'','Приёмник неподвижен. Источник движется вдоль луча. По оси β отложены равные доли скорости соответствующей волны, V/c для света и V/cₛ для звука.']
]
// Offsets from the middle of a label, measured in em. A focus F and a force F
// have the same glyph, so only mark a symbol in its own physical context.
function vectorMarks5(x,y,color,size,offsets=[0]){
 return offsets.map(dx=>'<path class="vec-mark" transform="translate('+(x+dx*size)+' '+(y-.97*size)+') scale('+size+')" d="M-.31 0H.31M.14 -.14L.31 0 .14 .14" fill="none" stroke="'+color+'" stroke-width=".082" stroke-linecap="round" stroke-linejoin="round"/>').join('')
}
function illustration41(n,x){
 let s='',r=''
 const {sin,cos,abs,PI,sqrt,atan,exp,log,asin,acos,max,min}=Math,t=PI*x/180,P='var(--iris41)',G='var(--sea41)',O='var(--warm41)',D='var(--fg)',H='var(--sub)',B='var(--grid41)',W='var(--panel41)'
 const fmt=(v,k=2)=>Number(v.toFixed(k)).toLocaleString('ru'),deg=a=>fmt(a*180/PI,1)+'°'
 const line=(a,b,c,d,col=B,w=1.6,dash=false)=>s+='<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+col+'" stroke-width="'+w+'" '+(dash?'stroke-dasharray="5 5"':'')+'/>'
 const dot=(a,b,col=P,z=5)=>s+='<circle cx="'+a+'" cy="'+b+'" r="'+z+'" fill="'+col+'"/>'
 const el=(a,b,w,h=w,col=P,fill='none',dash=false)=>s+='<ellipse cx="'+a+'" cy="'+b+'" rx="'+w+'" ry="'+h+'" fill="'+fill+'" stroke="'+col+'" stroke-width="2" '+(dash?'stroke-dasharray="5 5"':'')+'/>'
 const box=(a,b,w,h,col=P)=>s+='<rect x="'+a+'" y="'+b+'" width="'+w+'" height="'+h+'" fill="'+col+'" rx="3"/>'
 const txt=(a,b,v,col=D,anchor='middle',sz=15)=>s+='<text x="'+a+'" y="'+b+'" fill="'+col+'" text-anchor="'+anchor+'" font-size="'+sz+'" font-weight="660">'+esc(String(v))+'</text>'
 const vtxt=(a,b,v,col,offsets)=>{
  txt(a,b,v,col)
  s+=vectorMarks5(a,b,col,15,offsets)
 }
 const curve=(fn,col=P,w=2.6,k=160,dash=false)=>{
  let pts=[]
  for(let i=0;i<=k;i++)pts.push(fn(i/k).map(v=>v.toFixed(2)).join(','))
  s+='<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+(dash?'stroke-dasharray="5 4"':'')+'/>'
 }
 const arr=(a,b,c,d,col=P,w=3)=>{
  let dx=c-a,dy=d-b,len=Math.hypot(dx,dy)
  if(len<.2)return
  const size=min(10,len*.72),u=dx/len*size,v=dy/len*size
  line(a,b,c-u*.75,d-v*.75,col,min(w,len*.32))
  s+='<path d="M'+c+' '+d+'L'+(c-u+v*.5)+' '+(d-v-u*.5)+'L'+(c-u-v*.5)+' '+(d-v+u*.5)+'Z" fill="'+col+'"/>'
 }
 const graph=(a,b,c,d,u,v)=>{arr(a,b,c,b,H,1.4);arr(a,b,a,d,H,1.4);txt(c-3,b+21,u,H,'end',14);txt(a+8,d+5,v,H,'start',14)}
 const dash=(a,b,c,d)=>line(a,b,c,d,H,1.35,true)
 const tick=(a,b,v)=>{line(a,b-5,a,b+5,H);txt(a,b+23,v,H)}
 const axis=(a,b,l)=>{line(a,b,a+l,b,H);for(let i=0;i<=l;i+=14)line(a+i,b,a+i-6,b+6,B,1.5)}
 switch(n){
 case 101:{
 curve(u=>[236+140*sin((u-.5)*2.2),180-140*cos((u-.5)*2.2)],B,2.5)
 let a=236,b=40
 dash(a,b+92,341,b+92);dash(341,b,341,b+92)
 arr(a,b,341,b,P);arr(a,b,a,132,G);arr(a,b,341,132,O)
 dot(a,b,D);dot(236,180,H,3);txt(218,184,'O')
 vtxt(289,27,'aτ',P,[-.22]);vtxt(213,95,'aₙ',G,[-.18]);vtxt(313,83,'a',O)
 r='Разгон на кривой. Касательная направлена вправо, нормаль — вниз к центру кривизны O. Обе составляющие отложены от одной точки.';break}
 case 105:{
 const rocket=(a,b,len)=>{
  box(a,b-16,len,32,'var(--inkwash41)');line(a,b-16,a+len,b-16,P);line(a,b+16,a+len,b+16,P)
  line(a+len,b-16,a+len+24,b,P);line(a+len,b+16,a+len+24,b,P);line(a,b-16,a,b+16,P)
 }
 txt(32,53,'До',H,'start');rocket(143,48,112);box(145,34,27,28,G);arr(298,48,369,48,P)
 vtxt(335,32,'v',P);txt(211,88,'m')
 txt(32,153,'После',H,'start');rocket(202,148,82);box(134,134,27,28,G)
 arr(123,148,96,148,G);arr(326,148,430,148,P);vtxt(379,129,'v + dv',P,[-1.24,1.25])
 txt(148,186,'−dm',G);txt(242,186,'m + dm');vtxt(110,123,'v + u',G,[-1,1])
 r='Одна и та же масса до и после выброса. Зелёным выделена порция газа. Здесь скорость истечения по модулю больше скорости ракеты, поэтому газ летит назад и в лаборатории.';break}
 case 108:{
 let ox=65,oy=109,c=258,b=336,a=219,h=109-39*sqrt(3)
 el(c,oy,78,78,B);el(c,oy,47,47,H,'none',true)
 arr(ox,oy,b,oy,H,2);dash(c,oy,a,h)
 arr(ox,oy,a,h,P);arr(a,h,b,oy,G)
 for(const [u,v,k] of [[ox,oy,'O'],[c,oy,'C'],[b,oy,'B'],[a,h,'A']]){dot(u,v,D,3.4);txt(u,v+(k==='A'?-12:23),k)}
 vtxt(123,60,'p₁′',P,[-.32]);vtxt(290,59,'p₂′',G,[-.32]);vtxt(122,131,'P',H)
 r='Диаграмма импульсов. Векторы от O к A и от A к B в сумме дают постоянный импульс от O к B. Внешняя окружность отвечает упругому удару, пунктирная — удару с потерей части энергии.';break}
 case 113:{
 let a=Math.PI/6,u=cos(a),v=sin(a),cx=224,cy=91,R=48,px=cx-R*v,py=cy+R*u
 line(px-176*u,py-176*v,px+130*u,py+130*v,H,2);dash(px+130*u,py+130*v,px-73,py+130*v);curve(q=>[px+130*u-48*cos(a*q),py+130*v-48*sin(a*q)],H,1.4,27)
 el(cx,cy,R,R,P);line(cx,cy,px,py,B,2.5)
 arr(cx,cy,cx,cy+91,O)
 arr(px,py,px+91*u*v,py-91*u*u,G)
 arr(px,py,px-91*v*u/3,py-91*v*v/3,P,3.5)
 dot(cx,cy,D,3.5);dot(px,py,D,3.5)
 txt(204,84,'C');vtxt(204,184,'mg',O,[.47]);vtxt(267,56,'N',G);vtxt(171,137,'f',P);txt(193,161,'P');txt(247,185,'θ')
 r='Силы на сплошном цилиндре при скатывании вправо. Реакция и трение приложены в точке контакта P, тяжесть — в центре масс C.';break}
 case 115:{
 for(let x0 of [118,355]){
  el(x0,58,67,19,B,'none',true)
  dash(x0-67,58,x0,166);line(x0,166,x0+67,58,P,3)
  dot(x0,166,D,4);txt(x0,195,x0===118?'Свободная':'Вынужденная')
  arr(x0,166,x0,18,x0===118?G:H,2.8)
  if(x0===118)vtxt(x0+16,27,'L',G);else txt(x0+16,27,'z',H)
  vtxt(x0+80,55,x0===118?'e':'L',P)
 }
 dot(355+33.5,112,O,4);arr(388.5,112,388.5,159,O,2.5);vtxt(418,156,'mg',O,[.47])
 r='Свободная прецессия оси симметрии вокруг постоянного момента импульса и медленная прецессия быстрого гироскопа вокруг вертикали z. Вид в перспективе.';break}
 case 116:{
 axis(28,147,186);line(35,62,35,148,H,3)
 curve(u=>[35+102*u,124+10*sin(2*PI*7*u)],P,2.4,190)
 box(137,103,46,43,'var(--inkwash41)');txt(160,130,'m',D);arr(137,109,81,109,G)
 txt(110,88,'−kx',G);dash(87,102,87,159);txt(87,179,'0',H);txt(163,179,'x',H)
 line(295,25,375,25,H,3);dash(335,25,335,165)
 line(335,25,397,131,P,2);dot(397,131,P,10);arr(397,131,397,190,O,3)
 arr(397,131,371.3,146,G,2.6);vtxt(421,184,'mg',O,[.47]);txt(356,72,'θ');txt(388,85,'l',P)
 curve(u=>[335+32*sin(u*.529),25+32*cos(u*.529)],H,1.4,36)
 r='Слева груз смещён от равновесия вправо, сила пружины направлена влево. Справа зелёным показана касательная составляющая тяжести, возвращающая маятник к вертикали.';break}
 case 123:{
 let a=PI*55/180,u=cos(a),v=sin(a),px=142+80*u,py=109-80*v
 el(142,109,80,80,B);dash(47,109,235,109);arr(142,194,142,13,H,1.7);line(142,109,px,py,H)
 arr(px,py,px,py-26,P);dot(px,py,O,4);vtxt(px+19,24,'Ω',P);curve(q=>[142+33*cos(a*q),109-33*sin(a*q)],H,1.3,24);txt(189,90,'λ',D)
 arr(300,168,441,168,H,2);arr(300,168,300,20,H,2);txt(441,193,'север',H,'end');txt(312,23,'вверх',H,'start')
 let x=300+123*u,y=168-123*v
 dash(x,y,x,168);dash(300,y,x,y);arr(300,168,x,y,P,3)
 vtxt(x+20,y,'Ω',P);txt(338,192,'Ω cos λ',G);txt(293,102,'Ω sin λ',G,'end',13)
 r='Меридиональное сечение Земли и местные оси в Северном полушарии. Справа вектор вращения разложен на вертикальную и северную составляющие.';break}
 case 124:{
 const a=132,b=76,c=164,d=151,z=54
 dash(a,b,a,d);dash(a+c,b,a+c,d);dash(a,b,a+c,b)
 line(a,d,a+c,d,H,3);line(a+z,b,a+c+z,b,P,4)
 line(a+z,b,a,d,G,2.5);line(a+c+z,b,a+c,d,G,2.5)
 arr(a+z+c/2,b,a+z+c/2+62,b,O)
 arr(a+c/2,d,a+c/2-62,d,O)
 vtxt(341,62,'F',O);vtxt(126,177,'−F',O,[.4]);txt(101,118,'h');txt(157,48,'Δx');txt(145,116,'γ',G)
 line(a,58,a+z,58,H,1.4)
 curve(u=>[a+29*sin(.624*u),d-29*cos(.624*u)],H,1.5,20)
 r='Геометрия простого сдвига. Верхняя грань сместилась на Δx. Угол γ между прежней и новой боковой стороной на рисунке увеличен.';break}
 case 126:{
 const y=u=>54+44*(1+cos(PI*u))/2
 for (let k of [-1,1])curve(u=>[61+365*u,110+k*y(u)*.61],H,2)
 box(102,53,15,114,'var(--inkwash41)');box(346,74,24,72,'var(--inkwash41)')
 line(102,52,102,168,G,2);line(117,54,117,166,G,1);line(370,75,370,145,P,2);line(346,74,346,146,P,1)
 arr(40,110,102,110,G);arr(417,110,370,110,P)
 arr(165,110,199,110,H);arr(261,110,309,110,H)
 txt(110,36,'S₁',G);txt(361,58,'S₂',P);txt(58,98,'p₁S₁',G);txt(410,98,'p₂S₂',P)
 vtxt(182,139,'v₁',H,[-.19]);vtxt(285,139,'v₂',H,[-.19])
 txt(240,193,'S₁v₁ dt = S₂v₂ dt')
 r='Силы давления на выделенную жидкость направлены внутрь с двух сторон. Закрашенные слои за одно и то же время проходят сечения 1 и 2. Их объёмы равны.';break}
 case 127:{
 graph(87,169,436,12,'x','ct')
 line(87,41,420,41,B,1);line(87,169,87,41,B);dash(87,169,215,41)
 dash(310,169,310,41);line(87,169,310,169,G,4);line(87,169,87,41,P,4)
 for(let [u,v,k] of [[87,169,'A'],[87,41,'B'],[310,169,'C']]){dot(u,v,D,4.5);txt(u+(k==='B'?-24:9),v+(k==='B'?-5:23),k)}
 txt(93,78,'Δx = 0',P,'start');txt(206,153,'Δt = 0',G)
 txt(238,32,'свет',H,'start');txt(386,93,'K',H)
 r='В системе K пара A, B отмечает два тика одних неподвижных часов. Пара A, C отмечает одновременные положения двух концов стержня. Эти условия относятся к разным парам событий.';break}
 case 129:{
 for(let j=0;j<=3;j++)el(177+12*j,106,92-23*j,92-23*j,j===0?B:P)
 dot(225,106,O,5);arr(225,106,318,106,O);vtxt(319,88,'v',O)
 line(129,106,220,106,B,1.3,true);txt(54,40,'сзади',H);txt(400,40,'впереди',H);dot(406,106,G,7);txt(404,136,'приёмник',G)
 r='Звуковые фронты в один момент времени. Источник движется вправо. Каждый следующий фронт испущен ближе к приёмнику, поэтому впереди расстояние между гребнями меньше.';break}

 case 1:{
 el(164,108,83,83,B);dot(164,108,H,3);txt(164,132,'O');dash(164,108,247,108)
 arr(247,108,247,108-18*x,G);arr(247,108,247-3.26*x*x,108,P);dot(247,108,D)
 vtxt(290,56,'v',G);vtxt(351,86,'aₙ',P,[-.18]);txt(348,105,'v² / R',P);txt(348,125,'к центру',H)
 r='v = '+fmt(x)+' м/с   ·   aₙ = '+fmt(x*x/2)+' м/с²';break}
 case 2:{
 const a=160+58*x
 for(const [y,m,label] of [[65,160,'K'],[148,a,'K′']]){
 arr(28,y,455,y,H,1.6);txt(29,y-20,label,D)
 tick(m,y,label==='K'?'O':'O′');dot(334,y,G,6)}
 dash(334,65,334,148);txt(334,40,'точка',G);arr(160,111,a,111,P)
 r='x = 6 м   ·   x′ = '+fmt(6-2*x)+' м   ·   v′ = '+fmt(3-x)+' м/с';break}
 case 3:{
 const c=72+336*x/(2+x)
 line(72,103,408,103,H,2);dot(72,103,P,15);dot(408,103,G,11*sqrt(x))
 txt(72,53,'2 кг',P);txt(408,53,fmt(x)+' кг',G);dash(c,65,c,156);dot(c,103,O);txt(c,180,'C',O)
 r='От первого тела до C — '+fmt(6*x/(2+x))+' м   ·   μ = '+fmt(2*x/(2+x))+' кг';break}
 case 4:{
 const a=240-50*x,b=240+25*x
 dash(240,42,240,156);dot(240,103,O,4);txt(240,181,'Центр масс',O)
 arr(a,78,a-60,78,P);arr(b,132,b+30,132,G);dot(a,78,P,8);dot(b,132,G,11)
 txt(a,53,'1 кг',P);txt(b+47,137,'2 кг',G,'start')
 r='x₁ = '+fmt(-2*x)+' м   ·   x₂ = '+fmt(x)+' м   ·   xс = 0   ·   P = 0';break}
 case 5:{
 graph(56,165,447,14,'','Δv, км/с');for(let i=0;i<4;i++){line(54,165-38*i,424,165-38*i,B,1);txt(38,170-38*i,i,H)}
 for(let i=0;i<=4;i++)tick(56+i*92,165,i*20+'%')
 curve(u=>[56+368*u,165+76*log(1-.8*u)])
 let v=2*log(100/x),a=56+4.6*(100-x)
 dash(a,165,a,165-38*v);dot(a,165-38*v,O);r='Выброшено '+(100-x)+' % массы   ·   Δv = '+fmt(v)+' км/с';break}
 case 6:{
 const z=x*x
 txt(45,42,'Энергия относительно C',G,'start');txt(434,42,'4 Дж',G,'end')
 txt(45,78,'Энергия переноса',P,'start');txt(434,78,fmt(z)+' Дж',P,'end')
 box(45,107,390,31,B);box(45,107,78,31,G);box(123,107,z*19.5,31,P)
 for(let i=0;i<=4;i++)tick(45+97.5*i,148,5*i)
 r='Полная кинетическая энергия — '+fmt(4+z)+' Дж';break}
 case 7:{
 let a=202+132*cos(t),b=155-132*sin(t)
 dash(a,b,a,155);arr(202,155,430,155,G);arr(202,155,a,b,P)
 arr(202,167,a,167,O);dot(202,155,D);vtxt(428,136,'Δr',G,[.37]);vtxt(61,46,'F',P);txt(59,197,'Fₓ',O)
 r='Fₓ = '+fmt(5*cos(t))+' Н   ·   A = '+fmt(20*cos(t))+' Дж';break}
 case 8:{
 let a=148/(1+x),b=a*x,c=103+a
 line(71,105,418,105,B);el(c,105,b,b,P);dot(103,105,D);dot(c,105,G,4);dot(c+b,105,P,4)
 txt(88,126,'O');txt(c,128,'C',G);txt(c+b+17,103,'B',P)
 if(x<1){let u=c-b*x,v=105-b*sqrt(1-x*x);dash(c,105,u,v);arr(103,105,u,v,O);dot(u,v,O,3)}
 else if(x===1)dash(103,20,103,176)
 else arr(103,105,c-b,105,O)
 txt(466,50,'Окружность',P,'end',14);txt(466,72,'скоростей',P,'end',14)
 txt(466,154,'OC = Vс',G,'end');r=x===1?'Предел угла — 90°. При нулевой скорости угол не определён.':'Максимальный угол — '+(x<1?deg(asin(x)):'180°');break}
 case 9:{
 let u=cos(t),v=sin(t),a=255-140*u*u,b=123+140*u*v
 line(115,123,255,123,H,6);dot(115,123,D,7);txt(97,138,'O')
 dash(255-max(80,140*u)*u,123+max(80,140*u)*v,255+max(103,-140*u)*u,123-max(103,-140*u)*v)
 line(115,123,a,b,G,3);arr(255,123,255+95*u,123-95*v,P);dot(255,123,D,4)
 txt(426,55,'F = 3 Н',P,'end');txt(426,162,'плечо d',G,'end')
 r='d = '+fmt(2*v)+' м   ·   M = '+fmt(6*v)+' Н·м';break}
 case 10:{
 if(x===1.41)x=Math.SQRT2;let e=x===Math.SQRT2?1:x*x-1
 const f=a=>{const d=52*(1+e)/(1+e*cos(a));return[278+d*cos(a),106-d*sin(a)]}
 const stop=e<1?PI:acos(-1/e)-.01
 let path=''
 for(let i=-320;i<=320;i++){
 const [u,v]=f(i/320*stop)
 if(u<0||u>480||v<0||v>212){path='';continue}
 if(path)line(path[0],path[1],u,v,P,2.7);path=[u,v]
 }
 dot(278,106,O,7);dot(330,106,G);line(284,106,325,106,H);txt(304,129,'R');arr(330,106,330,106-45*x,G);vtxt(352,65,'v',G)
 r=(x===1?'Круг':e<1?'Эллипс':e===1?'Парабола':'Гипербола')+'   ·   e = '+fmt(e,4)+'   ·   '+(e<1?'связанная орбита':'уход на бесконечность');break}
 case 11:{
 let b=93*sqrt(1-x*x),a=240-93*x
 el(240,106,93,b);line(147,106,333,106,H);line(240,106,240,106-b,G,2.5);dot(240,106,D,3);dot(a,106,O)
 txt(241,132,'C');txt(a-4,92,'F',O);txt(390,66,'b',G);txt(389,110,'2a',H)
 r='b/a = '+fmt(b/93)+'   ·   rₚ/a = '+fmt(1-x)+'   ·   rₐ/a = '+fmt(1+x);break}
 case 12:{
 let a=240+174*x
 box(66,94,348,22,B);dash(240,56,240,152)
 el(240,105,9,9,H,W);dot(240,105,H,3);el(a,105,9,9,P,W);dot(a,105,P,3)
 txt(240,176,'C');txt(a,44,'ось',P);line(240,70,a,70,P,2)
 r='Iс = 1 кг·м²   ·   md² = '+fmt(3*x*x)+' кг·м²   ·   I = '+fmt(1+3*x*x)+' кг·м²';break}
 case 13:{
 axis(48,178,390);el(163,103,75);line(163,28,163,178,B);arr(163,103,163+x*32,103,G);arr(163,28,163+x*64,28,G)
 for(const y of [28,103,178])dot(163,y,D,4)
 txt(72,34,'верх');txt(72,108,'C');txt(333,169,'контакт · 0',H)
 r='Верх — '+fmt(2*x)+' м/с   ·   центр — '+fmt(x)+' м/с   ·   |ω| = '+fmt(x/.5)+' рад/с';break}
 case 14:{
 const a=atan(3*Math.tan(t)),m=cos(t)**2+3*sin(t)**2
 el(196,112,137,137/sqrt(3),B);line(40,112,357,112,H);line(196,15,196,197,H);txt(372,116,'1');txt(175,26,'2')
 arr(196,112,196+137*cos(t)/sqrt(m),112-137*sin(t)/sqrt(m),P,4)
 arr(196,112,196+65*cos(a),112-65*sin(a),G)
 vtxt(416,62,'ω',P);vtxt(416,90,'L',G)
 r='Угол между векторами — '+deg(a-t)+'   ·   I вдоль оси вращения = '+fmt(m)+' кг·м²';break}
 case 15:{
 let a=4/x
 el(226,106,85,85,B);dash(226,106,311,106)
 for(let i=0;i<=4;i++)dot(226+85*cos(a*i/4),106-85*sin(a*i/4),G,3)
 curve(u=>[226+85*cos(a*u),106-85*sin(a*u)],G)
 arr(226,106,226+85*cos(a),106-85*sin(a),P)
 txt(338,111,'0 с',H);txt(227,131,'O');vtxt(82,53,'L',P);txt(82,76,'через 2 с',H);r='Ω = '+fmt(2/x)+' рад/с   ·   за 2 с ось повернулась на '+deg(a);break}
case 16:case 18:{
 let end=n===16?PI*2:18
 function state(a){
 if(n===16)return [cos(a),-sin(a)]
 let h=sqrt(abs(1-x*x)),z=exp(-a*x)
 if(x===1)return [(1+a)*z,-a*z]
 let sn=(x<1?sin(a*h):Math.sinh(a*h))/h
 return [z*((x<1?cos(a*h):Math.cosh(a*h))+x*sn),-z*sn]
 }
 graph(28,108,222,22,n===16?'t / T':'ω₀t','x');line(251,108,459,108,H,1);arr(354,184,354,14,H,1.4)
 txt(366,23,n===16?'v':'v / ω₀',H,'start',14);txt(451,131,'x',H)
 curve(u=>[28+171*u,108-62*state(end*u)[0]],P,2.4,360)
 const coords=u=>{let [q,v]=state(end*u);return[354+62*q,108-73*v]}
 curve(coords,G,2.5,480)
 if(n===16){
 let [q,v]=state(end*x)
 dash(28+171*x,108,28+171*x,108-62*q);dot(28+171*x,108-62*q,O);dot(...coords(x),O)
 txt(119,197,'Смещение',P);txt(355,205,'Фазовая плоскость',G)
 r='x = '+fmt(q)+' м   ·   v = '+fmt(2*v)+' м/с'}
 else{
 dot(...coords(0),O,4);dot(...coords(1),P,3)
 txt(117,197,'Смещение',P);txt(355,205,'Фазовая плоскость',G)
 r=x===0?'Потерь нет. Траектория замкнута.':x<1?'Затухающие колебания   ·   δ = '+fmt(2*PI*x/sqrt(1-x*x))+'   ·   Q = '+fmt(1/(2*x)):x===1?'Критическое затухание':'Апериодический режим без повторных оборотов'}
 break}
 case 17:{
 let b=.25/x,z=x+b,a=234-x*165,c=234+b*165
 line(a,113,c,113,B,10);line(a,60,c,60,H);line(a,55,a,69,H);line(c,55,c,69,H)
 txt((a+c)/2,43,'lпр = '+fmt(z)+' м')
 for(let [i,k,col] of [[a,'O',P],[234,'C',D],[c,'K',G]]){dot(i,113,col,7);txt(i,148,k,col)}
 txt((a+234)/2,98,'a',P);txt((c+234)/2,98,'b',G)
 r='CK = '+fmt(b)+' м   ·   T при подвесе за O или K = '+fmt(2*PI*sqrt(z/9.81))+' с';break}
 case 19:{
 let short=x>=90&&x<180||x>=270&&x<360,l=short?106:142,a=-.56*cos(t)
 const pos=(v,L)=>[235+L*sin(v),26+L*cos(v)]
 curve(u=>pos(.56*(2*u-1),142),B,1.5,90,true);curve(u=>pos(.56*(2*u-1),106),B,1.5,90,true)
 line(167,26,303,26,H,3);dash(235,26,235,181)
 let [X,Y]=pos(a,l);line(235,26,X,Y,H,3);dot(235,26,D);dot(X,Y,short?G:P,10)
 txt(236,205,'нижняя точка',H);txt(54,118,'край',H);txt(414,118,'край',H)
 r=(x===0||x===360?'Левый край. ':x===180?'Правый край. ':x===90||x===270?'Нижняя точка. ':'')+(short?'Встаём внизу, центр масс ближе к подвесу.':'Приседаем у края, центр масс дальше от подвеса.');break}
 case 20:{
 graph(43,164,448,14,'','A / Aст')
 for(let v of [0,5,10]){line(43,164-13*v,421,164-13*v,B,1);txt(28,168-13*v,v,H)}
 for(let i=0;i<=2;i++)tick(43+i*189,164,i)
 const A=u=>1/sqrt((1-u*u)**2+4*x*x*u*u)
 dash(232,34,232,164);curve(u=>[43+378*u,164-13*A(2*u)],P,2.8,400)
 const peak=sqrt(max(0,1-2*x*x));dot(43+189*peak,164-13*A(peak),O)
 txt(320,193,'Ω / ω₀',H)
 r=peak===0?'Отдельного максимума при положительной частоте нет.':'Ωрез / ω₀ = '+fmt(peak,3)+'   ·   Aмакс / Aст = '+fmt(A(peak)) ;break}
 case 21:{
 el(180,106,93,93,B);line(180,106,245,106,H);dot(180,106,H,4)
 let b=106-42*x
 dash(245,b,287,b);dash(287,b,287,106)
 arr(245,106,287,106,G,4);arr(245,106,245,b,O);arr(245,106,287,b,P,2.7);dot(245,106,D,4)
 txt(362,66,'относительная',G,'start',13);txt(362,102,'переносная',O,'start',13);txt(362,138,'полная',P,'start',13);txt(164,128,'O',H)
 r='vпер, y = '+fmt(x)+' м/с   ·   |v| = '+fmt(sqrt(1+x*x))+' м/с';break}
 case 22:{
 for(const [u,k] of [[132,0],[344,1]]){
 const g0=49
 box(u-48,99,96,56,B);axis(u-79,155,158);dot(u,127,D,3.8)
 if(!k){arr(u,127,u,127+g0,O,3.6);txt(u,31,'Тяжесть mg',O);txt(u,199,'588,6 Н',O)}
 else{arr(u,155,u,155-g0*(1+x),G,3.6);txt(u,31,'Реакция N',G);txt(u,199,fmt(588.6*(1+x),1)+' Н',G)}
 }
 r=x===-1?'Свободное падение. Вес равен нулю.':x===0?'Ускорение равно нулю. Вес равен mg.':x<0?'Кабина ускоряется вниз. Вес меньше mg.':'Кабина ускоряется вверх. Вес больше mg.';break}
 case 23:{
 let a=-PI/2*sin(t),e=7.292115e-5*9.81*cos(t)/3*(200/9.81)**1.5*1000
 el(110,103,75,75,B);dash(110,29,110,177);txt(110,21,'Север',H);txt(110,202,'За 6 ч',H)
 curve(u=>[110-49*sin(a*u),103-49*cos(a*u)],G,3)
 arr(110,103,110-72*sin(a),103-72*cos(a),P)
 line(110,103,110+72*sin(a),103+72*cos(a),P,2)
 dash(277,33,277,164);dot(277,33,D);axis(247,164,196)
 curve(u=>[277+6*e*u**3,33+131*u*u],G,2.5)
 dot(277+6*e,164,G);txt(346,192,'Восток →',G);txt(351,22,'Снос увеличен',H)
 r='Поворот '+deg(a)+'   ·   снос на восток '+fmt(e,1)+' мм';break}
 case 24:{
 let a=121*(1+x*.2),b=48*(1-x*.06)
 box(240-a,106-b,2*a,2*b,'var(--inkwash41)')
 for(let i=-1;i<=1;i+=2){
 line(240+i*a,106-b,240+i*a,106+b,P,2);line(240-a,106+i*b,240+a,106+i*b,P,2)
 dash(240+i*121,58,240+i*121,154);dash(119,106+i*48,361,106+i*48)
 let end=240+i*a
 if(x>0)arr(end,106,end+i*x*59,106,G)
 if(x<0)arr(end-i*x*59,106,end,106,O)
 }
 txt(240,30,x<0?'Сжатие':x>0?'Растяжение':'Без нагрузки')
 r='Поперечная деформация — '+fmt(-.3*x,3)+' %   ·   ΔV/V ≈ '+fmt(.4*x,3)+' %';break}
 case 25:{
 graph(36,107,460,14,'x','u');curve(u=>[36+400*u,107+62*sin(x*PI*u)],G,2,300,true)
 curve(u=>[36+400*u,107-62*sin(x*PI*u)],P,2.6,300)
 for(let i=0;i<=x;i++)dot(36+400*i/x,107,O,4)
 txt(36,197,'0',H);txt(436,197,'3 м',H);txt(234,197,'●  узлы',O)
 r='λ = '+fmt(6/x)+' м   ·   расстояние между узлами — '+fmt(3/x)+' м';break}
 case 26:{
 let a=144-x*61
 box(70,a,145,169-a,'var(--water41)');line(70,13,70,169,H,3);line(70,169,215,169,H,3);line(215,13,215,140,H,3);line(215,149,215,169,H,3)
 line(70,a,215,a,G,2);dash(40,144,215,144);line(49,a,49,144,P,2);txt(31,(144+a)/2+5,'h',P)
 if(x>0){curve(u=>[215+2*sqrt(61*x*48)*u,144+48*u*u],G,4);arr(215,144,215+82*sqrt(x),144,P);txt(241,125,'v',P)}
 axis(25,194,422);r='Скорость истечения — '+fmt(sqrt(2*9.81*x))+' м/с';break}
 case 27:{
 const l=sqrt(1-x*x)
 for(let [y,k,tit,col] of [[50,1,'Покой',H],[143,l,'Движение',P]]){
 txt(30,y-15,tit,col,'start');box(30,y,263*k,13,col);dash(293,y-12,293,y+24)
 el(390,y+2,36,36,col);line(390,y-33,390,y-26,H,2);dot(390,y+2,col,3)
 arr(390,y+2,390+28*sin(k*2*PI),y+2-28*cos(k*2*PI),col,2.5)}
 r='γ = '+fmt(1/l)+'   ·   L = '+fmt(l,3)+' м   ·   Δτ = '+fmt(l,3)+' с';break}
 case 28:{
 graph(41,165,459,14,'','v / c');dash(41,39,442,39);txt(22,44,'1',H)
 for(let i=0;i<=6;i++)tick(41+65*i,165,i)
 curve(u=>[41+390*u,165-126*(6*u)/sqrt(1+36*u*u)])
 let v=x/sqrt(1+x*x)
 dash(41+65*x,165,41+65*x,165-126*v);dot(41+65*x,165-126*v,O)
 txt(372,157,'Ft / (mc)',H)
 r='v / c = '+fmt(v,4)+'   ·   E / (mc²) = '+fmt(sqrt(1+x*x),3);break}
 case 29:{
 const a=u=>sqrt((1-u)/(1+u)),b=u=>1/(1+u)
 graph(40,162,452,14,'','ν / ν₀');dash(240,21,240,162);dash(40,134,440,134)
 for(let i of [-.8,0,.8])tick(240+i*250,162,fmt(i))
 for(let j of [1,3,5])txt(23,166-28*j,j,H);txt(330,192,'β',H);for(let [fn,col] of [[b,G],[a,P]]){
 curve(u=>[40+400*u,162-28*fn(1.6*u-.8)],col)
 dot(240+250*x,162-28*fn(x),col,4.2)}
 txt(374,50,'Свет',P);txt(374,75,'Звук',G)
 r='ν / ν₀ для света — '+fmt(a(x),3)+'   ·   для звука — '+fmt(b(x),3);break}
 }
 return [s,r]
}
