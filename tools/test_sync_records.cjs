// Pure-state checks: no real tokens, networking or local browser profiles.
const assert=require('node:assert/strict'), R=require('../src/sync-records.js');
const session={progress:{M1:2},notes:{G2:'fixture'},review:{P1:{q0:true}},defs:{P1:true},selected:'G2',physChosen:'fixture choice',ext:{
 'b5:P-current-23':1,'ticket:P:coriolis':3,'exam:result:P-written~1':{kind:'retake',next:'2027-01-30'},
 'exam:result:P-written~2':{kind:'grade',grade:7},'exam:date:P-written':'2027-01-09','day:2027-01-02:M-current-1':false,
 'day:2027-01-03:M-current-1':true,'carry:2027-01-02:2027-01-03:M-current-1':30
}};
const course={learn:[0,2],know:[3],pins:['l1'],english:{know:[2],pins:[7]},pos:{0:{id:'b2',pct:20,y:160}},drafts5:{'P-current-23':'fixture draft'},last:1,dates4:['2027-01-20'],theme4:'dark',token:'not-course-data'};
const x=R.flat(session,course),u=R.unflat(x);
assert.equal(u.ext['carry:2027-01-02:2027-01-03:M-current-1'],30);
assert.equal(R.stable('P',23),'ticket:P:coriolis');
assert.equal(R.stable('P',26),'ticket:P:bernoulli');
assert.equal(R.stable('G',3),'ticket:G:scalar');assert.equal(R.stable('M',3),'ticket:M:cauchy');
assert.equal(x['e/ticket:P:coriolis'],3);assert.equal(x['e/ticket:E:speaking-card-2'],3);
assert.equal(R.flat({ext:{'b5:M-current-2':2}})['e/ticket:M:limits-sequences'],2);
assert.equal(u.basis.english.know[0],2);assert.equal(u.basis.drafts5['P-current-23'],course.drafts5['P-current-23']);
assert.deepEqual(R.flat(u,u.basis),x);assert.equal(JSON.stringify(x).includes('not-course-data'),false);
const invalid=R.extSafe({'exam:date:test':'2027-02-31','exam:result:test~1':{kind:'grade',grade:12},'exam:result:test~2':{kind:'unknown'},'ticket:G:scalar':'1'});
assert.deepEqual(Object.keys(invalid),[]);
const bad=R.stamps(Object.fromEntries([['e/ticket:P:coriolis',2],['e/b5:P-current-23',3],['n/__proto__',5],['c/draft/__proto__',6]]));
assert.deepEqual(Object.entries(bad),[['e/ticket:P:coriolis',3]]);
assert(!R.hasStudy({},{}));assert(R.hasStudy(session,course));
const a={'a/pins/l1':true,'e/ticket:P:coriolis':3}, b={'a/pins/l2':true,'e/ticket:P:coriolis':2};
const at={'a/pins/l1':10,'e/ticket:P:coriolis':31}, bt={'a/pins/l2':50,'e/ticket:P:coriolis':20};
const merged=R.merge(a,at,b,bt),rev=R.merge(b,bt,a,at);
assert.deepEqual(merged.out,rev.out);assert.deepEqual(merged.os,rev.os);assert.equal(merged.out['e/ticket:P:coriolis'],3);
assert.deepEqual(R.merge({},{},a,at).out,Object.assign(Object.create(null),a));
const removed={...at};R.track(a,{},removed,15);assert.equal(removed['e/ticket:P:coriolis'],32);assert.equal(removed['a/pins/l1'],15);
assert.deepEqual(Object.keys(R.merge({},removed,a,at).out),[]);
const l={'n/M1':'x'},r={'n/M1':'y'},st={'n/M1':42};
assert.deepEqual(R.merge(l,st,r,st).out,R.merge(r,st,l,st).out);
assert.equal(R.validKey('e/exam:result:physics-oral~2'),true);
console.log('OK: 4 courses; immutable topic keys; v1 migration; attempts, drafts, dates, bookmarks; record validation; merge and deletion convergence.');
