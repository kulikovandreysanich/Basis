// Preserve the old topic / review identities, but read theory from the current programme.
// A subset of one programme question can belong to a different archived topic number.
window.basisHydrateAnalysisTopics=function(db,docs){
 const map={1:[[1]],2:[[2,1]],3:[[2,0,2,3,4,5,6,7]],4:[[3]],5:[[4]],6:[[5]],7:[[6],[12]],8:[[7]],9:[[8]],10:[[9]],11:[[10]],12:[[11]],13:[[13]]}
 const tex=s=>s.replace(/\$([^$]+)\$/g,(_,m)=>'\\('+m+'\\)')
 for(const r of db.filter(r=>r.subject==='M')){
  const specs=map[r.n],proof=[],summary=[],sections=new Set()
  for(const [n,...subset] of specs){
   const d=docs[n],chosen=subset.length?subset:d.steps.map((_,i)=>i)
   let j=-1;const groups=d.steps.map(()=>({body:[],pg:null}))
   for(const str of d.body){
    if(str[0]==='#'){j++;continue}if(j<0)continue
    if(/^@\d+$/.test(str)){const l=d.refs[Number(str.slice(1))];if(l&&chosen.includes(j))sections.add('§ '+l[0]);continue}
    if(/^&II\d+$/.test(str))continue
    if(/^%\d+$/.test(str)){if(!groups[j].pg)groups[j].pg=str.slice(1);continue}
    if(/^[=!]/.test(str))groups[j].body.push('\\['+str.slice(1)+'\\]')
    else if(!/^[?^]/.test(str))groups[j].body.push(tex(str))
   }
   for(const j of chosen){
    const short=d.short[j];summary.push(tex(short.replace('::','. ')))
    const body=groups[j].body.join('\n')||summary.at(-1);
    proof.push({title:d.steps[j],body,dym:groups[j].pg||'0'})
   }
  }
  r.theory=summary.join('\n');r.memory=summary.map(s=>s.split('. ')[0]).join(' → ');r.proof=proof;
  r.src='Теория: оцифрованные лекции ('+[...sections].join(', ')+') и Я. М. Дымарский, «Лекции по математическому анализу», части I и II. Конкретные страницы приведены возле разборов. Тематические упражнения Basis — тренировочные; номер задачи из Кудрявцева или реального экзамена им не приписан.'
 }
}
