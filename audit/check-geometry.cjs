/* Run: node audit/check-geometry.cjs (offline). */
'use strict';
const fs=require('fs'),p=require('path'),assert=require('node:assert/strict'),K=require('../vendor/katex.js');
const root=p.join(__dirname,'..');
const read=s=>fs.readFileSync(p.join(root,s),'utf8'),json=s=>JSON.parse(read(s)),P=(s)=>p.join(root,s);
const base='content/geometry/',lects=fs.readdirSync(P(base+'lectures')).map(f=>json(base+'lectures/'+f)),
  ids=new Map(lects.flatMap(l=>l.items.map(i=>[i.id,l.n]))), figs=json('content/shared/data.json').figs,
  tickets=fs.readdirSync(P(base+'tickets')).map(f=>json(base+'tickets/'+f)), arc=json(base+'archive-provenance.json');
assert.equal(tickets.length,15);assert.equal(lects.length,17);
let nFormula=0,nRefs=0,nFigures=0,total=0,mandatory=0,unique=new Set();
const math=s=>{const html=K.renderToString(s,{throwOnError:true,strict:'ignore',trust:false});assert(!html.includes('katex-error'));nFormula++};
function check(s){
 assert.equal(typeof s,'string');assert(!/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(s));
 if(s[0]==='='||s[0]==='!'){math(s.slice(1));return}
 const sp=s.split('$');assert.equal(sp.length%2,1,s);sp.forEach((f,i)=>{if(i%2)math(f)})
}
tickets.forEach((t,i)=>{
 const n=i+1, extra=t.optionalParts;assert.equal(t.extra,n===10);assert.equal(t.lecturer,'Д. А. Терёшин');
 assert.equal(t.programParts.length,t.parts.length);assert.deepEqual(t.body.filter(l=>l[0]==='#').map(l=>l.slice(1)),t.steps);assert(t.qa.length>=3&&t.short.length>0);
 t.programParts.forEach((q,j)=>{let op=extra.includes(j+1);total++;if(!op)mandatory++;
  assert.deepEqual(t.parts[j][0],(op?'Доп. ':'')+q);assert(t.parts[j][1].length>=32);t.parts[j].forEach(check)
 });check(t.prompt);
 t.refs.forEach(([l,id,label])=>{assert.equal(ids.get(id),l);assert.ok(label);nRefs++;unique.add(id)});
 t.body.forEach(l=>{
  if(/^@\d+$/.test(l))assert(t.refs[+l.slice(1)],n+': '+l);
  else if(/^%\d+$/.test(l)){assert(+l.slice(1)>0&&+l.slice(1)<=445)}
  else if(l.startsWith('^')){assert(figs[l.slice(1)],l);nFigures++}
  else check(l)
 });t.short.forEach(check);t.qa.forEach(pair=>pair.forEach(check))
});assert.equal(total,70);assert.equal(mandatory,65);assert.equal(arc.length,41);
const js=read('src/session.js'),raw=js.split('const ARCH=')[1].split('\n')[0].replace(/;\s*$/,''),native=JSON.parse(raw);
arc.forEach((a,i)=>{
 const n=i+1;assert.equal(a.sourceN,n);assert.equal(a.sourcePage,n<=18?1:n<=34?2:3);assert.equal(a.sourceDoc,211);
 assert.equal(a.year,null);assert.equal(a.variant,null);assert.equal(a.writtenExamVerified,false);
 assert(fs.existsSync(p.join(__dirname,'geometry-source-pages/archive-'+a.sourcePage+'.webp')));
 const source=native.geom[i];assert.equal(source.sourceNote,a.sourceNote);assert.equal(source.sourcePage,a.sourcePage);assert.equal(source.sourceType,a.sourceType)
});const order=read('assets/order.txt').split(/\r?\n/);assert.equal(order.filter(x=>x==='beklemishev.pdf').length,1);assert(order.includes('manualG.pdf'));
for (const f of ['assets/beklemishev.pdf',base+'program_ag_2026.pdf'])assert(fs.readFileSync(P(f)).subarray(0,5).equals(Buffer.from('%PDF-')));
console.log(JSON.stringify({questions:15,fullSubparts:total,mandatoryQuestions:14,mandatorySubparts:mandatory,formulas:nFormula,lectureReferences:nRefs,uniqueLectureAnchors:unique.size,figureInsertions:nFigures,archiveConditions:arc.length,confirmedPaperProblems:0}));
const consultation=json(base+'consult.json')
assert.equal(consultation.length,23)
let links=0,exercises=0
for (const [i,v] of consultation.entries()){
 assert.equal(v.id,i+1);assert(v.ticket>=1 && v.ticket<=15);check(v.title);check(v.answer)
 assert(v.answer.length>120)
 for(const [l,id] of v.refs){assert.equal(ids.get(id),l,'consult '+v.id+' '+id);links++}
}
for(const r of json('content/shared/sessionData.json').filter(t=>t.subject==='G')){
 for(const [title,answer] of r.tasks.concat(r.qa,r.examples)){
  for(const m of (title+' '+answer).matchAll(/\\\((.*?)\\\)/gs))math(m[1])
  assert(title && answer)
 }
 exercises+=r.tasks.length
}
assert.equal(exercises,45)
console.log(JSON.stringify({consultation:consultation.length,links,exercises}))
