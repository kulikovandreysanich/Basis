"""Disposable file:// browser profiles; all GitHub requests intercepted.
Run after build.py: python3 tools/test_sync_browser.py [path/to/Basis_X.Y.Z.html].
Uses generated fixtures only. No accounts, real credentials or live remote writes.
"""
import base64
import json
from pathlib import Path
import shutil
import sys

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
version = (ROOT / "VERSION").read_text().strip()
url = (Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / "dist" / f"Basis_{version}.html").as_uri()
errors = []
counts = {"writes": 0, "reads": 0, "blocked": 0, "conflicts": 0}
remote = {"body": None, "sha": None, "public": False, "conflict": False}
base = "https://api.github.com/repos/fixture/study"
tok = "isolated-" + "fixture"

def context(browser, path="physics", now=None):
    ctx = browser.new_context(timezone_id="Europe/Moscow", viewport={"width":1380,"height":900})
    online = [True]
    def http(route):
        req = route.request
        if req.url.startswith('file:') or req.url.startswith('data:'):
            return route.continue_()
        if not req.url.startswith(base):
            counts["blocked"] += 1
            return route.abort()
        if not online[0]: return route.abort("internetdisconnected")
        respond=lambda code, body: route.fulfill(status=code, content_type="application/json", body=json.dumps(body))
        if req.url==base: return respond(200, {"private":not remote["public"], "archived":False})
        if req.url==base+"/contents/basis-progress/progress.json":
            assert req.method=="GET"  # pre-upgrade file is strictly read-only
            old={"progress":{"G1":2},"review":{},"notes":{"G1":"historical fixture"},"_sync":{"app":"mipt-session-2026","version":1,"stamps":{}}}
            return respond(200,{"sha":"old","content":base64.b64encode(json.dumps(old).encode()).decode()})
        assert req.url==base+"/contents/basis-progress/progress.v2.json", req.url
        if req.method=="GET":
            counts["reads"]+=1
            if remote["body"] is None: return respond(404, {"message":"Not found"})
            return respond(200, {"sha": remote["sha"], "content": base64.b64encode(json.dumps(remote["body"]).encode()).decode()})
        assert req.method=="PUT" and not remote["public"]
        body=req.post_data_json
        if remote["conflict"]:
            remote["conflict"]=False;counts["conflicts"]+=1
            other=remote['body'];other['notes']['M1']='synthetic remote conflict';other['_sync']['stamps']['n/M1']=1800000000000
            remote["sha"]="conflict"
            return respond(409,{"message":"Conflict"})
        if body.get("sha")!=remote["sha"]:return respond(409,{"message":"Conflict"})
        remote["body"]=json.loads(base64.b64decode(body["content"]));counts["writes"]+=1
        remote["sha"]=str(counts["writes"]);return respond(200,{"content":{"sha":remote["sha"]}})
    ctx.route("**/*",http)
    page=ctx.new_page()
    page.on('pageerror',lambda e: errors.append(str(e)))
    if now is not None: page.clock.set_fixed_time(now)
    page.goto(url+"#"+path,timeout=90000,wait_until="load")
    page.wait_for_function("!!window.basisTicketProgress && !!window.SYNC")
    return ctx,page,online

def connect(page):
    page.evaluate("window.SYNC.open()")
    page.locator("#sdOwner").fill("fixture");page.locator("#sdRepo").fill("study")
    page.locator("#sdToken").fill(tok);page.locator("#sdGo").click()
    page.wait_for_function("SYNC.status().status==='ok'")
    page.locator("dialog.syncdlg .sd-x").click()

def sync(page):return page.evaluate("SYNC.sync()")
def check_grade(page,c,n,g):assert page.evaluate("([c,n])=>basisTicketProgress.get(c,n)",[c,n])==g
def set_grade(page,c,n,g):assert page.evaluate("([c,n,g])=>basisTicketProgress.set(c,n,g)",[c,n,g])
def snapshot(page):return page.evaluate("() => ({sess:window.studyBridge.progress(), b:window.basisSnapshot()})")

def planner_chain(browser):
    from re import fullmatch
    from playwright.sync_api import expect
    day = '2027-01-02'
    now = '2026-12-30T12:00:00+03:00'
    ca, a, _ = context(browser, 'home', now)
    cb, b, _ = context(browser, 'home', now)
    def choose_day(page):
        page.locator('#b-plan').wait_for()
        expect(page.locator('.bp-day.selected')).to_have_attribute('data-act', 'date5:2026-12-30')
        page.locator('[data-act="date5:'+day+'"]').click()
        expect(page.locator('.bp-day.selected')).to_have_attribute('data-act', 'date5:'+day)
    choose_day(a)
    row = a.locator('#b-plan .b-step').filter(has=a.locator('a[href^="#analysis/ticket/"]')).first
    dest=row.locator('a').get_attribute('href')
    match = fullmatch(r'#analysis/ticket/(\d+)', dest)
    assert match, dest
    n = int(match[1])
    check_grade(a,'M',n,0)
    expect(row.get_by_role('checkbox')).to_have_attribute('aria-checked','false')
    row.locator('a').click()
    ticket=a.locator('[data-current-ticket="M'+str(n)+'"]')
    ticket.wait_for()
    expect(a.locator('[data-current-grade="3"]')).to_have_attribute('aria-pressed','false')
    source=ticket.locator('.pt-body [data-ticket-reference]').first
    if not source.count(): source=ticket.locator('[data-ticket-reference]').first
    source.scroll_into_view_if_needed()
    # The user scrolled to this specific passage and follows its source, not a generic lecture list.
    reading_y = a.evaluate('scrollY')
    lecture = source.get_attribute('href')
    anchor=lecture.rsplit('/',1)[1]
    assert fullmatch(r'sec\d+', anchor), lecture
    source.click()
    a.wait_for_function('h=>location.hash===h',arg=lecture)
    a.locator('#'+anchor).wait_for()
    a.wait_for_function("""id=>{const r=document.getElementById(id)?.getBoundingClientRect();
       return r&&r.top<innerHeight&&r.bottom>0}""",arg=anchor)
    a.locator('[data-ticket-back]').click()
    ticket.wait_for()
    a.wait_for_function('h=>location.hash===h',arg=dest)
    a.wait_for_function('y=>Math.abs(scrollY-y)<80',arg=reading_y)
    a.locator('[data-current-grade="3"]').click()
    expect(a.locator('[data-current-grade="3"]')).to_have_attribute('aria-pressed','true')
    # Main navigation must remember the selected day, not revert to actual today.
    a.locator('#hdr nav a[href="#home"]').click()
    expect(a.locator('.bp-day.selected')).to_have_attribute('data-act','date5:'+day)
    expect(row.get_by_role('checkbox')).to_have_attribute('aria-checked','false')
    row.get_by_role('checkbox').click()
    expect(row.get_by_role('checkbox')).to_have_attribute('aria-checked','true')
    a.reload(timeout=90000)
    expect(a.locator('.bp-day.selected')).to_have_attribute('data-act','date5:'+day)
    expect(row.get_by_role('checkbox')).to_have_attribute('aria-checked','true')
    a.locator('[data-act="overview5"]').click()
    expect(a.locator('#bp-overview h2').first).to_be_in_viewport()
    a.locator('#hdr nav a[href="#home"]').click()
    expect(a.locator('.bp-day.selected')).to_have_attribute('data-act','date5:'+day)
    expect(row.get_by_role('checkbox')).to_have_attribute('aria-checked','true')
    connect(a)
    stable=a.evaluate('n=>basisTicketProgress.stable("M",n)',n)
    assert remote['body']['ext'][stable]==3
    assert remote['body']['ext']['day:'+day+':M-current-'+str(n)] is True
    connect(b)
    choose_day(b)
    second=b.locator('#b-plan .b-step').filter(has=b.locator('a[href="'+dest+'"]'))
    expect(second.get_by_role('checkbox')).to_have_attribute('aria-checked','true')
    second.locator('a').click()
    expect(b.locator('[data-current-grade="3"]')).to_have_attribute('aria-pressed','true')
    check_grade(b,'M',n,3)
    assert not errors,errors
    ca.close();cb.close()
    print("OK: Plan 02.01.2027 → M ticket "+str(n)+" → "+lecture+" → same reading scroll → Знаю → same day's plan → independent checkbox → reload → session overview → second device: checkbox and visible rating; both through mock GitHub.",flush=True)
    # Clear the simulated remote for the independent migration/concurrency tests below.
    remote.update(body=None,sha=None,public=False,conflict=False)

with sync_playwright() as playwright:
    browser=playwright.chromium.launch(executable_path=shutil.which("chromium"))
    planner_chain(browser)
    ca,a,oa=context(browser);cb,b,ob=context(browser)
    # Synthetic v0.4.2 state and a click on the subject's actual progress control.
    a.evaluate("""() => {
      const s=studyBridge.progress();s.ext['b5:P-current-23']=3;s.notes.M2='synthetic note';
      s.ext['exam:result:geometry~1']={kind:'retake',next:'2027-01-20'};
      s.ext['exam:result:geometry~2']={kind:'grade',grade:8};
      s.ext['exam:date:analysis']='2027-01-19';
      s.ext['card:ticket:M:bounds:1']=true;s.ext['day:2027-01-02:M-current-1']=true;
      studyBridge.persist();
      const z=basisSnapshot();z.pins=['l1'];z.know=[1];z.learn=[1];z.drafts5={'P-current-23':'synthetic draft'};basisRestore(z);
    }""")
    check_grade(a,'P',23,3)
    # Real reader UI, not only the state API: click a rating, navigate away, return.
    a.evaluate("location.hash='work/P-current-23'")
    repeat=a.locator('[data-act="rate5:1"]');repeat.click()
    assert repeat.get_attribute('aria-pressed')=='true';check_grade(a,'P',23,1)
    a.locator('[data-act="rate5:3"]').click();check_grade(a,'P',23,3)
    a.evaluate("location.hash='physics'")
    a.wait_for_function("location.hash==='#physics' && !!document.querySelector('#b-list')")
    connect(a)
    assert remote['body']['ext']['ticket:P:coriolis']==3 and 'b5:P-current-23' not in remote['body']['ext']
    assert remote['body']['_sync']['version']==2 and tok not in json.dumps(remote['body'])
    # Prove a fresh profile does not replace data on the server with empty arrays.
    connect(b);check_grade(b,'G',1,3);check_grade(b,'P',23,3)
    snap=snapshot(b);assert snap['sess']['ext']['exam:result:geometry~2']['grade']==8
    assert snap['sess']['ext']['exam:result:geometry~1']['next']=='2027-01-20'
    assert snap['sess']['notes']['G1']=='historical fixture' and snap['sess']['progress']['G1']==2
    assert snap['sess']['ext']['exam:date:analysis']=='2027-01-19'
    assert snap['sess']['ext']['card:ticket:M:bounds:1'] and snap['sess']['ext']['day:2027-01-02:M-current-1']
    assert snap['b']['drafts5']['P-current-23']=='synthetic draft' and snap['b']['pins']==['l1']
    # Explicit offline failure, durable save, changes from two devices, reload, reconcile.
    oa[0]=False;set_grade(a,'P',27,2)
    assert not sync(a);assert a.evaluate("SYNC.status().status")=="offline"
    a.reload(timeout=90000);a.wait_for_function('!!window.basisTicketProgress');check_grade(a,'P',27,2)
    set_grade(b,'G',2,3);assert sync(b);oa[0]=True;assert sync(a);assert sync(b)
    check_grade(a,'G',2,3);check_grade(b,'P',27,2)
    # A standalone backup transports v2 attempts, dates, marks, notes and drafts without configuration.
    with a.expect_download() as dl:
        a.evaluate("document.getElementById('backup').click()")
    backup=json.loads(Path(dl.value.path()).read_text())
    assert tok not in json.dumps(backup) and 'basis-github-sync' not in json.dumps(backup)
    cc,c,oc=context(browser)
    messages=[]
    def confirm(dialog):
        messages.append(dialog.message);dialog.accept()
    c.on('dialog',confirm)
    def import_file(data):
        c.locator('#importfile').set_input_files({'name':'synthetic.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
    import_file(backup);c.wait_for_function("window.studyBridge.progress().ext['exam:result:geometry~2']?.grade===8")
    check_grade(c,'P',23,3);assert snapshot(c)['b']['drafts5']['P-current-23']=='synthetic draft'
    import_file({'progress':{},'review':{},'notes':{},'basis':{'pins':[],'learn':[]}})
    c.wait_for_timeout(300);assert any('Пустая копия' in v for v in messages);check_grade(c,'P',23,3)
    cc.close()
    # Remove a bookmark intentionally, retain another device's independent new bookmark.
    a.evaluate("() => {const z=basisSnapshot();z.pins=[];basisRestore(z)}")
    b.evaluate("() => {const z=basisSnapshot();z.pins.push('l2');basisRestore(z)}")
    assert sync(a) and sync(b) and sync(a)
    assert snapshot(a)['b']['pins']==snapshot(b)['b']['pins']==['l2']
    # Conflict retry re-reads, merges, and uses the returned sha.
    remote['conflict']=True;set_grade(a,'E',2,3);assert sync(a);assert sync(b)
    assert snapshot(b)['sess']['notes']['M1']=='synthetic remote conflict' and counts['conflicts']==1
    # New private -> public visibility: deny all writes even after connection.
    writes=counts['writes'];remote['public']=True;set_grade(a,'M',1,3)
    assert not sync(a) and counts['writes']==writes and 'приватный' in a.evaluate('SYNC.status().message')
    remote['public']=False;assert sync(a)
    # A valid JSON file for some other app is not overwritten, even when updates are pending.
    before=remote["body"];remote["body"]={'unrelated':True};writes=counts['writes']
    assert not sync(a) and counts['writes']==writes;remote['body']=before
    # Pairing code contains only the store address. Inspect locally, never log the contents.
    a.evaluate('SYNC.open()');a.locator('#sdCopy').click()
    out=a.locator('#sdCodeOut').input_value();assert 't' not in json.loads(base64.b64decode(out.split(':',1)[1]))
    assert tok not in out and tok not in json.dumps(a.evaluate('SYNC.status()'))
    assert not errors,errors
    ca.close();cb.close();browser.close()
print("OK: file://, 3 further isolated browser profiles, reader click, v1 migration, backup round trip + empty restore guard, offline/reload/merge, 409 retry, public repo guard, unfamiliar file guard, no credential export. Simulated GitHub only.",counts)
