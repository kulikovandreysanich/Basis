/* Checks verified calculus materials without rendering the entire 140 MB release or accessing the network. */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert').strict;
const root=path.resolve(__dirname,'..'),katex=require(path.join(root,'vendor/katex.js'));
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),js=f=>JSON.parse(read(f));
const M=Object.fromEntries(Array.from({length:13},(_,i)=>[i+1,js('content/analysis/tickets/'+String(i+1).padStart(2,'0')+'.json')]));
const P=js('content/analysis/papers.json'), db=js('content/shared/sessionData.json');assert.equal(P.length,49);
assert.equal(new Set(P.map(x=>x[1])).size,49);let graphs=0,f=0,official=0;const pinned=new Set(['m1','m2','m3','m4','m5','m6','m7','m8','m9','m14.pdf','m15.pdf','m16.pdf']);
for(const [course,id,topic,title,label,group,q,a,refs,im] of P){
 assert.equal(course,'M');assert.match(label,/^(?:11|21|31|41) · № [1-9]$/);assert.ok(id&&topic&&title);
 assert.match(group,id.startsWith('c')?/^Семестровая контрольная · 20\d\d\/\d\d$/:/^Письменный экзамен · 20\d\d\/\d\d$/);assert.equal(refs[0][2],1);
 for(const [key,text,page] of refs){assert.ok(pinned.has(key));assert.match(text,new RegExp('с\\. '+page+'$'));assert.ok([1,2].includes(page))}
 if(refs.length>1)official++;
 for(const txt of [q,a]){assert.ok(!/[\x00-\x1f]/.test(txt));const parts=txt.split('$');assert.equal(parts.length%2,1);for(let i=1;i<parts.length;i+=2){katex.renderToString(parts[i],{strict:'ignore',throwOnError:true});f++}}
 if(im){graphs++;assert.match(im,/^data:image\/svg\+xml;base64,/);const svg=Buffer.from(im.split(',')[1],'base64').toString();assert.match(svg,/<path /);assert.match(svg,/<title>/);assert.ok(!/<script|\bonload=/i.test(svg))}
}
assert.equal(official,34);assert.equal(graphs,7);
const win={};vm.runInNewContext(read('src/analysis-topics.js'),{window:win});win.basisHydrateAnalysisTopics(db,M);
for(const item of db.filter(z=>z.subject==='M')){assert.ok(item.theory.trim()&&item.proof.every(p=>p.body.trim()));assert.match(item.src,/Дымарский/);assert.ok(!item.src.includes('Гелбаум'))}
for(const i of [7,10,11,13])assert.match(M[i].streamNote,/потока Я\. М\. Дымарского/);
for(let i=1;i<=13;i++)assert.equal(M[i].steps.length,M[i].short.length);
assert.deepEqual(M[12].body.filter(s=>/^&II/.test(s)),['&II7','&II10','&II11']);
assert.ok(fs.readFileSync(path.join(root,'assets/manualM2.pdf')).subarray(0,5).equals(Buffer.from('%PDF-')));
console.log(JSON.stringify({written:P.length,exams:P.filter(x=>!x[1].startsWith('c')).length,controls:P.filter(x=>x[1].startsWith('c')).length,independent:49-official,official,graphs,katex:f,hydratedTopics:13,bookII:true}));
