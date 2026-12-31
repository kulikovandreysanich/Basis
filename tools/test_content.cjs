/* Offline structural QA for every current oral answer, both branches of the reader and all B2 prompts.
   Doc/page provenance and semantic review are in audit/*.csv; this does not certify their meaning. */
const fs=require('fs'),path=require('path'),assert=require('assert').strict;
const root=path.resolve(__dirname,'..'),katex=require(path.join(root,'vendor/katex.js'));
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const fig=read('content/shared/data.json').figs, metrics={};
for(const [name,c,nSubjects] of [['geometry','G',15],['analysis','M',13],['physics','P',29]]){
 let eq=0,refs=0,qa=0,steps=0,sourceCalls=0;const files=fs.readdirSync(path.join(root,'content',name,'tickets')).filter(s=>s.endsWith('.json')).sort();
 assert.equal(files.length,nSubjects,name);
 for(const [i,f] of files.entries()){
  const id=c+(i+1),d=read('content/'+name+'/tickets/'+f);
  assert.equal(f,(i+1).toString().padStart(2,'0')+'.json');assert.ok(d.prompt.trim()&&(c==='P'||d.title.trim()),id);assert.deepEqual(d.steps,d.body.filter(s=>s.startsWith('#')).map(s=>s.slice(1)),id);assert.ok(d.short.length&&d.qa.length,id);qa+=d.qa.length;steps+=d.steps.length;
  function check(v,tag){
    if(Array.isArray(v)){for(const x of v)check(x,tag);return}
    if(v&&typeof v==='object'){for(const [k,x] of Object.entries(v))check(x,k);return}
    if(typeof v!=='string')return;
    assert.ok(!/[\x00-\x08\x0b-\x1f]/.test(v),id+' '+tag+': control char');assert.ok(!(v.split('$').length%2===0),id+' '+tag+': unbalanced $');
    const disp=(tag==='body'||tag==='short')&&/^[!=]/.test(v);
    for(const t of disp?[v.slice(1)]:v.split('$').filter((_,index)=>index%2)){
      try{katex.renderToString(t,{displayMode:disp,strict:'ignore',trust:false,throwOnError:true})}catch(err){throw new Error(id+' '+tag+' ['+t+']: '+err.message)}
      eq++;
    }
  }
  check(d,'');
  for(const [l,n,label] of d.refs){
   assert.ok(label&&Number.isInteger(n),id);
   const lecture=read('content/'+name+'/lectures/'+String(l).padStart(2,'0')+'.json');
   if(c==='G')assert.ok(lecture.items.some(x=>String(x.id)===String(n)),id+': invalid geometry item '+n);
   else assert.ok(lecture.html.includes('id="sec'+n+'"'),id+': no section '+n);
   refs++;
  }
  for(const s of d.body){
   if(/^@/.test(s)){assert.ok(/^@\d+$/.test(s)&&d.refs[Number(s.slice(1))],id+' dangling reference '+s);sourceCalls++}
   if(/^%/.test(s)){assert.ok(/^%[1-9]\d*$/.test(s),id+' invalid PDF reference '+s);sourceCalls++}
   if(c==='G'&&s.startsWith('^'))assert.ok(fig[s.slice(1)]?.svg,id+': missing figure '+s);
  }
 }
 metrics[c]={questions:nSubjects,subheadings:steps,qa,refs,sourceCalls,katex: eq};
}
const english=read('content/shared/speaking-data.json').cards;assert.equal(english.length,12);for(const c of english){assert.equal(c.questions.length,3);for(const q of c.questions)assert.ok(q.prompt&&q.answer.length>0&&q.short,JSON.stringify([c.n,q.title]))}
console.log(JSON.stringify({oral:metrics,english:{cards:12,questions:36},ok:true},null,2));
