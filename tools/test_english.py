"""Exercise English L3 with an offline file, isolated storage and a simulated microphone."""
import argparse
import json
import re
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
v = (root / 'VERSION').read_text().strip()
arg = argparse.ArgumentParser()
arg.add_argument('--html',type=Path,default=root / 'dist' / f'Basis_{v}.html')
arg.add_argument('--skip-audio',action='store_true',help='For layout review before generating the offline recordings')
opts = arg.parse_args()
url = opts.html.resolve().as_uri()
data = root / 'content' / 'english'
read = lambda filename: json.loads((data / filename).read_text(encoding='utf-8'))
course, skills, videos, writing = map(read, ['course.json', 'skills.json', 'video.json', 'writing.json'])
cards = json.loads((data.parent/'shared'/'speaking-data.json').read_text(encoding='utf-8'))['cards']
assert len(cards)==12 and sum(len(q['points']) for c in cards for q in c['questions'])==98
assert set(course['questions'])=={f'{c["n"]}.{i+1}' for c in cards for i in range(3)}
assert len(course['lessons'])==47 and sum(l['label'].startswith('ДЗ') for l in course['lessons'])==24
assert len(course['grammar'])==36
for q in course['questions'].values():
    assert len(q['phrases'])==3 and q['goal'] and q['links'] and q['reply'] and q['transfer']
    for item in q['phrases']:
        assert item['example'] and item['accept'] and item['gap'].count('___')==1 and item['ru']
for item in writing.values():
    n=len(re.findall(r"[A-Za-z]+(?:['’\-][A-Za-z]+)*",item['example']))
    assert item['min']<=n<=item['max'], (item['title'],n)
for kind in ('reading','listening'):
    assert [len(v) for v in skills[kind]]==[1,3,3,3]
    for row in skills[kind]:
        for block in row:
            assert len(block['text'])>=1 and 4<=len(block['items'])<=6
assert len(videos)==3 and sum(len(v['items']) for v in videos)==12
for row in course['grammar']+[q for family in list(skills.values()) for stage in family for block in stage for q in block['items']]+[q for v in videos for q in v['items']]:
    assert row['accept'] and row['why'] and all(isinstance(a,str) and a.strip() for a in row['accept'])
    if row.get('options'):
        assert len(set(row['options']))==len(row['options']) and set(row['accept'])<=set(row['options']),row
print('OK course materials, all answers and ranges',flush=True)
errors=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
    ctx=browser.new_context(offline=True,viewport={'width':1280,'height':870},timezone_id='Europe/Moscow')
    p=ctx.new_page()
    p.set_default_timeout(6500)
    p.on('pageerror',lambda e:errors.append(e.stack))
    p.on('request',lambda req:errors.append(req.url[:100]) if req.url.startswith(('http:','https:')) else None)
    p.on('dialog',lambda dlg:dlg.accept())
    p.goto(url+'#english',wait_until='networkidle',timeout=120000)
    find=p.locator
    def press(k):
        find('[data-lab="'+k+'"]').first.click()
    def route(path):
        p.evaluate("""path=>{history.replaceState(null,'','#'+path);window.dispatchEvent(new HashChangeEvent('hashchange'))}""",path)
        assert not errors, errors[:3]
    def visit(path,m='train'):
        route('english/'+m+'/'+path)
        expect(find('#el')).to_be_visible()
    def history():
        return p.evaluate('basisSnapshot().lab6.log')
    def fill(items,good=True):
        p.evaluate("""({items,good})=>{
            const f=document.querySelector('#el-form')
            for (const [i,q] of items.entries()){
                let fields=[...f.querySelectorAll('[name=q'+i+']')]
                if(fields[0].type==='text')fields[0].value=good?q.accept[0].toUpperCase()+' .':'zzz'
                else fields.find(v=>q.accept.includes(v.value)===good).checked=true
            }
            f.dispatchEvent(new Event('input',{bubbles:true}));f.requestSubmit()
        }""",dict(items=items,good=good))
        assert not errors,errors
    def no_overflow():
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),p.url
    find('.el-entry a').first.click()
    expect(find('#el h1')).to_have_text('Тренажёр английского')
    assert not history()
    visit('start')
    find('#el-form button[type=submit]').click()
    expect(find('.el-alert')).to_contain_text('вопрос 1')
    assert not history()
    for q in find('.el-item').all():
        q.locator('input').first.check()
    find('#el-form button[type=submit]').click()
    assert history()[-1]['skill']=='start' and history()[-1]['next']=='grammar/1'
    press('plan')
    find('#el-plan a').click()
    expect(find('[data-row-id=E-lab-grammar-1]')).to_be_visible()
    find('[data-row-id=E-lab-grammar-1] a').click()
    expect(find('#el-level')).to_have_value('0')
    fill(course['grammar'][:4])
    assert history()[-1]['score']==4
    press('again')
    expect(find('#el-level')).to_have_value('1')
    visit('progress','check')
    assert 'История · 0' in find('#el').inner_text()
    print('OK placement, incomplete attempt, planner, difficulty, history filters',flush=True)
    visit('lesson')
    for i,answer in [(0,'from'),(1,'of'),(3,'was turned')]:
        find(f'input[name=q{i}]').fill(answer)
    find('input[name=q2]').nth(1).check()
    find('#el-form button[type=submit]').click()
    assert history()[-1]['next']=='speak/new1.2' and history()[-1]['score']==4
    find('.el-result a.btn.solid').click()
    expect(find('.el-prompt h3')).to_contain_text('campus')
    press('reply')
    expect(find('#el-reply')).to_contain_text('higher rents')
    visit('lex/1.2')
    terms=course['questions']['1.2']['phrases']
    fill([{'accept':[item['ru']]} for item in terms])
    press('next-lex')
    press('hint1')
    fill(terms)
    assert p.evaluate("basisSnapshot().lab6.steps['train/1.2/1']")==1
    visit('lex/1.2')
    fill(terms)
    press('next-lex')
    find('#el-use').fill("The campus may drive up rents, although many shops could benefit from the new students.")
    press('use')
    find('#used1').check()
    find('#used2').check()
    press('apply')
    assert history()[-1]['score']==2
    print('OK recognition, recall with optional hints and use in context',flush=True)
    visit('speak/1.2')
    press('record')
    expect(find('[data-lab=record]')).to_have_text('Остановить')
    p.wait_for_timeout(650)
    press('record')
    expect(find('#el-takes audio')).to_be_visible()
    assert p.evaluate("""async()=>{const a=document.querySelector('#el-takes audio');return (await(await fetch(a.src)).blob()).size>100}""")
    press('reply');press('assess')
    for i in range(4):
        find(f'[name=r{i}]').last.check()
    expect(find('#el-mark')).to_have_text('10 / 10')
    find('#el-evaluate button').click()
    assert history()[-1]['score']==10 and history()[-1]['dialog']==1
    assert 'blob:' not in p.evaluate("JSON.stringify(basisSnapshot().lab6)")
    visit('speak/card12','check')
    assert find('.el-prompt').count()==3 and not find('#el details').count()
    press('timer');press('reset')
    p.evaluate("Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:()=>Promise.reject(new Error('denied'))}})")
    press('record')
    expect(find('#el-status')).to_contain_text('без записи')
    route('english/2/1')
    find('#speaking-1 .el-qtools a').first.click()
    expect(find('#el-id')).to_have_value('2.1')
    print('OK local MediaRecorder playback data, no-mic route, shared timer, Speaking rubric',flush=True)
    visit('write/1.2')
    text='Local artists may benefit from the gallery, but higher rents can force shops to close.'
    find('#el-draft').fill(text)
    visit('write/letter')
    visit('write/1.2')
    expect(find('#el-draft')).to_have_value(text)
    assert 'Local artists' not in p.evaluate("JSON.stringify(BasisSyncRecords.flat({},basisSnapshot()))")
    press('review-write');find('#wr0').check();press('submit-write')
    press('revise')
    find('#el-draft').fill(text.replace('Local','Young')+' One café has already closed.')
    press('review-write');find('#wr0').check();press('submit-write')
    expect(find('.el-diff del').first).to_contain_text('Local')
    expect(find('.el-diff ins').first).to_contain_text('Young')
    visit('write/short','check')
    assert not find('#el-draft').count()
    press('begin')
    find('#el-draft').fill('The station is busy.')
    p.evaluate("""()=>{const f=Date.now;window.realNow=f;Date.now=()=>f()+600000}""")
    p.wait_for_function("document.querySelector('#el-draft').readOnly")
    assert not [x for x in history() if x['mode']=='check']
    p.evaluate("Date.now=window.realNow")
    print('OK autosave, word-level diff, timer expiry, privacy of writing samples',flush=True)
    for i,v in enumerate(videos,1):
        visit('video/'+str(i))
        p.evaluate("async()=>{const v=document.querySelector('#el-film');v.muted=true;await v.play()}")
        p.wait_for_function("document.querySelector('#el-film').currentTime>.1")
        assert p.evaluate("Math.abs(document.querySelector('#el-film').duration-32)<.2")
        if i!=1:
            press('cc')
            assert p.evaluate("document.querySelector('#el-film').textTracks[0].mode==='showing'")
        fill(v['items'])
        assert history()[-1]['score']==4
        visit('write/v'+str(i))
        assert '70–80' in find('#el').inner_text()
    print('OK three offline videos, timed captions, questions and summary links',flush=True)
    for skill in (['reading'] if opts.skip_audio else ['reading','listening']):
        visit(skill,'check')
        press('begin')
        before=len(history())
        for i,(level,good) in enumerate([(1,True),(2,False),(1,False),(0,True)]):
            if skill=='listening':
                press('play')
                p.wait_for_function("document.querySelector('#el-audio').currentTime>0")
                press('play');press('play')
                expect(find('#el-plays')).to_contain_text('1')
                p.evaluate("let a=document.querySelector('#el-audio');a.currentTime=a.duration-.15")
                p.wait_for_function("document.querySelector('#el-audio').ended")
                press('play')
                expect(find('#el-plays')).to_contain_text('0')
                p.evaluate("document.querySelector('#el-audio').currentTime=document.querySelector('#el-audio').duration-.15")
                p.wait_for_function("document.querySelector('#el-audio').ended")
                assert find('[data-lab=play]').is_disabled()
            assert not find('#hdr a[href="#lectures"]').count()
            assert len(history())==before
            block=skills[skill][i][level if i else 0]
            expect(find('#el h1')).to_have_text(block['title'])
            fill(block['items'],good)
        assert history()[-1]['levels']==[1,2,1,0]
        assert history()[-1]['mode']=='check'
        print('OK adaptive',skill,'B2 → stretch → B2 → B1+, results only on completion',flush=True)
    p.set_viewport_size({'width':360,'height':798})
    p.evaluate("document.documentElement.dataset.theme='dark'")
    for k in ['lesson','start','map','video/1','speak/card12','speak/new1.2','lex/9.1','listening','reading','grammar/2','write/notice','write/v3','progress','']:
        visit(k);no_overflow()
        if k in ('reading','listening'):
            press('begin');no_overflow()
    # Give any outstanding media events time to fire after leaving the player.
    p.wait_for_timeout(250)
    assert not errors, errors[:3]
    prev_count=len(history())
    with p.expect_download() as download:
        p.evaluate("document.querySelector('#backup').click()")
    raw=Path(download.value.path()).read_bytes()
    backup=json.loads(raw)
    assert len(backup['basis']['lab6']['log'])==prev_count and 'blob:' not in str(backup['basis']['lab6'])
    p.evaluate("""()=>{const b=basisSnapshot();delete b.lab6;basisRestore(b)}""")
    assert len(history())==prev_count
    find('#importfile').set_input_files(dict(name='test.json',mimeType='application/json',buffer=raw))
    p.wait_for_function("location.hash==='#home'")
    assert len(history())==prev_count
    assert not errors,errors
    print('OK 360px dark layout, old snapshot, local export and import, zero network requests',flush=True)
    ctx.close()
    browser.close()
