// Basis progress file v2. Only study fields are allowed across the private-repository boundary.
(() => {
'use strict';
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k), map=()=>Object.create(null);
const obj=o=>o!==null && typeof o==='object' && !Array.isArray(o);
const safe=k=>typeof k==='string' && !['__proto__','constructor','prototype'].includes(k);
const finite=n=>typeof n==='number' && Number.isFinite(n);
const isGrade=n=>Number.isInteger(n) && n>=0 && n<=3;
const iso=d=>{if(typeof d!=='string'||!/^\d{4}-\d\d-\d\d$/.test(d))return false;const t=Date.parse(d+'T12:00:00Z');return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===d};
// Stable topic IDs. Array order is the checked 2026/27 syllabus. Reorder these
// names if a later programme changes numbering; never recycle a name for a different topic.
const old042={
 M:'bounds limits-sequences cauchy limit-function continuity compact-continuity elementary derivative higher-derivative mean-taylor graph uniform curve',
 G:'vectors coordinates scalar products polynomial-order lines planes conic-class conics diameters quadrics maps affine matrices determinants',
 P:'curve-kinematics inertia two-body momentum rocket kinetic-energy work-energy collisions angular-momentum kepler ellipse rigid-axis rolling inertia-tensor gyro oscillator pendulum damping parametric forced moving-frame transport coriolis elasticity rod-waves bernoulli relativity relativistic-momentum doppler',
 E:'speaking-card-1 speaking-card-2 speaking-card-3 speaking-card-4 speaking-card-5 speaking-card-6 speaking-card-7 speaking-card-8 speaking-card-9 speaking-card-10 speaking-card-11 speaking-card-12'
};
for(const c of Object.keys(old042))old042[c]=Object.freeze(old042[c].split(' '));
Object.freeze(old042);
// Only the presentation map below should change if numbers are reordered.
const edition={...old042};
Object.freeze(edition);
const stable=(c,n)=>safe(c)&&own(edition,c)&&Number.isInteger(+n)&&edition[c][+n-1] ? 'ticket:'+c+':'+edition[c][+n-1] : '';
// Freeze this map separately from the current display order: old numbered
// records must keep their original meaning after a subsequent syllabus change.
const legacyKey=(c,n)=>old042[c]?.[n-1] ? 'ticket:'+c+':'+old042[c][n-1] : '';
const canonical=k=>{
 let m=/^b5:([MP])-current-(\d+)$/.exec(k)||/^b5:([GE])-tickets-(\d+)$/.exec(k);
 return m ? legacyKey(m[1],+m[2])||k : k;
};
const extName=k=>safe(k)&&/^[A-Za-z0-9][A-Za-z0-9:_~.-]{0,179}$/.test(k);
function extValue(k,v){
 if(!extName(k))return undefined;
 if(k.startsWith('ticket:'))return isGrade(v)?v:undefined;
 if(k.startsWith('exam:result:')){
  if(!obj(v)||!['grade','retake'].includes(v.kind))return undefined;
  const a={kind:v.kind};
  if(v.kind==='grade'){if(!Number.isInteger(v.grade)||v.grade<1||v.grade>10)return undefined;a.grade=v.grade}
  if(v.next!==undefined && v.next!==''){if(!iso(v.next))return undefined;a.next=v.next}
  return a;
 }
 if(k.startsWith('exam:date:'))return v===''||iso(v)?v:undefined;
 if(k.startsWith('exam:'))return undefined;
 return typeof v==='boolean'||finite(v)?v:undefined;
}
const scalar=(o,k,v)=>{if(v!==undefined)o[k]=typeof v==='object'?JSON.stringify(v):v};
const serId=k=>typeof k==='string'&&/^[\w:~.-]{1,180}$/.test(k)&&safe(k);
const numId=n=>Number.isInteger(n)&&n>=0&&n<10000;
const texts=t=>typeof t==='string'&&t.length<=100000;
const extSafe=(e)=>{const out=map();for(const [k,v] of Object.entries(obj(e)?e:{})){const clean=extValue(k,v);if(clean!==undefined)out[k]=clean}return out};
const numbers=['learn','done','seen','drawn','exclude'], strings=['pins','read4'];
const cfields=['freq','font','focus','spin','last','theme4','en.last'];
function validScalar(k,v){
 if(k==='freq')return [1,2,3].includes(v);
 if(k==='font')return Number.isInteger(v)&&v>=16&&v<=24;
 if(['focus','spin'].includes(k))return typeof v==='boolean';
 if(k==='theme4')return ['light','dark'].includes(v);
 return numId(v);
}
function flat(st={},b={},validTopic=()=>true){
 const o=map(), ext=extSafe(st.ext), en=obj(b.english)?b.english:{};
 for(const [f,p,check] of [['progress','p',isGrade],['notes','n',texts],['defs','d',x=>typeof x==='boolean']])
  for(const [id,v] of Object.entries(obj(st[f])?st[f]:{}))if(/^[MGP]\d+$/.test(id)&&validTopic(id)&&check(v))o[p+'/'+id]=v;
 for(const [id,marks] of Object.entries(obj(st.review)?st.review:{}))if(/^[MGP]\d+$/.test(id)&&validTopic(id)&&obj(marks))
  for(const [k,v] of Object.entries(marks))if(/^[qt]\d+$/.test(k)&&typeof v==='boolean')o['r/'+id+'/'+k]=v;
 if(texts(st.physChosen) && st.physChosen)o['x/physChosen']=st.physChosen;
 if(typeof st.selected==='string'&&/^[MGP]\d+$/.test(st.selected)&&validTopic(st.selected))o['x/selected']=st.selected;
 // Legacy aliases are used only when a current canonical record is absent.
 for(const [k,v] of Object.entries(ext))if(k!==canonical(k)&&!own(ext,canonical(k)))scalar(o,'e/'+canonical(k),v);
 for(const [c,z] of [['G',b],['E',en]])for(const [f,g] of [['repeat',1],['know',3]])
  for(const n of Array.isArray(z[f])?z[f]:[]){const key=legacyKey(c,n);if(key&&!own(ext,key))o['e/'+key]=g}
 for(const [k,v] of Object.entries(ext))if(k===canonical(k))scalar(o,'e/'+k,v);
 // Each bookmark, mark, note and draft is its own cell. Concurrent edits to
 // different entries never compete for an entire array or state object.
 for(const [field,group,validator] of [
  ...numbers.map(k=>[k,b,numId]),...strings.map(k=>[k,b,serId]),
  ...['pins','drawn','exclude'].map(k=>['en.'+k,en,numId])
 ]){
  const f=field.replace(/^en\./,'');for(const v of Array.isArray(group[f])?group[f]:[])if(validator(v))o['a/'+field+'/'+v]=true
 }
 for(const k of cfields){const v=k==='en.last'?en.last:b[k];if(validScalar(k,v)&&v!==({freq:1,font:18,focus:false,theme4:'light'})[k])o['s/'+k]=v}
 for(const [k,v] of Object.entries(obj(b.pos)?b.pos:{}))if(/^\d{1,4}$/.test(k)&&obj(v)&&finite(v.y)&&finite(v.pct)&&typeof v.id==='string'&&/^[\w-]{0,100}$/.test(v.id))
  scalar(o,'c/pos/'+k,{id:v.id,pct:Math.min(100,Math.max(0,v.pct)),y:Math.max(0,v.y)});
 for(const [k,v] of Object.entries(obj(b.last4)?b.last4:{}))if(/^[MP]$/.test(k)&&numId(v))o['c/last4/'+k]=v;
 for(const [k,v] of Object.entries(obj(b.drafts5)?b.drafts5:{}))if(serId(k)&&texts(v)&&v)o['c/draft/'+k]=v.slice(0,10000);
 if(Array.isArray(b.dates4))b.dates4.forEach((v,i)=>{if(i<32&&iso(v))o['c/date/'+i]=v});
 return o;
}
function unflat(cells){
 const st={progress:{},review:{},notes:{},defs:{},ext:{}},b={pins:[],learn:[],done:[],know:[],repeat:[],seen:[],drawn:[],exclude:[],read4:[],pos:{},dates4:[],drafts5:{},last4:{},english:{pins:[],know:[],repeat:[],exclude:[],drawn:[]}};
 for(const [k,v] of Object.entries(cells)){
  const [h,i,j]=k.split('/');
  if(h==='p')st.progress[i]=v;else if(h==='n')st.notes[i]=v;else if(h==='d')st.defs[i]=v;
  else if(h==='r')(st.review[i]??={})[j]=v;
  else if(h==='e')st.ext[i]=i.startsWith('exam:result:')?JSON.parse(v):v;
  else if(h==='x')st[i]=v;
  else if(h==='s'){if(i==='en.last')b.english.last=v;else b[i]=v}
  else if(h==='a'){const en=i.startsWith('en.'),arr=(en?b.english:b)[en?i.slice(3):i];arr.push(strings.includes(i)?j:Number(j))}
  else if(h==='c'){
   if(i==='pos')b.pos[j]=JSON.parse(v);
   if(i==='draft')b.drafts5[j]=v;
   if(i==='last4')b.last4[j]=v;
   if(i==='date')b.dates4[+j]=v;
  }
 }
 for(const [c,z] of [['G',b],['E',b.english]])edition[c].forEach((_,i)=>{
  const n=i+1,g=st.ext[stable(c,n)];if(g===3)z.know.push(n);else if(g)z.repeat.push(n)
 });
 return {...st,basis:b};
}
function validKey(k,validTopic=()=>true){
 const [h,i,j,...tail]=k.split('/');if(!i||tail.length)return false;
 if(['p','n','d','r'].includes(h))return /^[MGP]\d+$/.test(i)&&validTopic(i)&&(h==='r'?/^[qt]\d+$/.test(j||''):!j);
 if(h==='e')return !j&&extName(i);
 if(h==='x')return !j&&['selected','physChosen'].includes(i);
 if(h==='s')return !j&&cfields.includes(i);
 if(h==='a')return strings.includes(i)?serId(j):[...numbers,'en.pins','en.drawn','en.exclude'].includes(i)&&/^\d{1,4}$/.test(j||'');
 return h==='c'&&((i==='draft'&&serId(j))||(i==='last4'&&/^[MP]$/.test(j||''))||(['pos','date'].includes(i)&&/^\d{1,4}$/.test(j||'')));
}
const canonicalCell=k=>k.startsWith('e/')?'e/'+canonical(k.slice(2)):k;
function stamps(src,validTopic){
 const o=map();
 for(const [k,t] of Object.entries(obj(src)?src:{}))if(validKey(k,validTopic)&&Number.isSafeInteger(t)&&t>0){const key=canonicalCell(k);o[key]=Math.max(o[key]||0,t)}
 return o;
}
function merge(lv,ls,rv,rs){
 const out=map(),os=map();let local=false,remote=false,visible=false;
 for(const k of new Set([...Object.keys(lv),...Object.keys(rv),...Object.keys(ls),...Object.keys(rs)])){
  const lh=own(lv,k),rh=own(rv,k),lt=ls[k]||(lh?1:0),rt=rs[k]||(rh?1:0);
  // Write times are monotonic per observed record. A deterministic tie breaker
  // handles simultaneous same-field writes without bouncing between devices.
  const useR=rt!==lt?rt>lt:lh!==rh?rh:rh&&JSON.stringify(rv[k])>JSON.stringify(lv[k]);
  const has=useR?rh:lh,v=useR?rv[k]:lv[k],t=Math.max(lt,rt);
  if(has)out[k]=v;if(t)os[k]=t;
  if(has!==lh||(has&&v!==lv[k])){local=true;if(k!=='x/selected')visible=true}
  if(has!==rh||(has&&v!==rv[k])||t!==rt)remote=true;
 }
 return {out,os,local,visible,remote};
}
function track(prev,next,ls,now){
 let changed=false;
 for(const k of new Set([...Object.keys(prev),...Object.keys(next)]))if(prev[k]!==next[k]){
  ls[k]=Math.max(now,(ls[k]||0)+1);changed=true
 }
 return changed;
}
const hasStudy=(st,b)=>Object.keys(flat(st||{},b||{})).some(k=>!k.startsWith('s/')&&!k.startsWith('x/selected'));
const api={stable,hasStudy,edition,legacyKey,canonical,flat,unflat,merge,track,stamps,validKey,extSafe,isGrade};
if(typeof window!=='undefined')window.BasisSyncRecords=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();
