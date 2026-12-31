"""Exercise the standalone planner in isolated, offline synthetic browser profiles."""
import argparse
import json
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
ver = (root / "VERSION").read_text().strip()
arg = argparse.ArgumentParser()
arg.add_argument("--html", type=Path, default=root / "dist" / f"Basis_{ver}.html")
arg.add_argument("--artifacts", type=Path)
opts = arg.parse_args()
url = opts.html.resolve().as_uri()
if opts.artifacts: opts.artifacts.mkdir(parents=True, exist_ok=True)
log, errors = [], []

def ok(group):
    log.append(group)
    print("OK", group, flush=True)

def go(p, path, selector=None):
    p.evaluate("h=>location.hash=h", path)
    target=path.replace('session/calendar/','home/')
    p.wait_for_function("h=>location.hash.slice(1)===h", arg=target)
    p.wait_for_timeout(120)
    if selector: p.locator(selector).first.wait_for()

def snap(p, name):
    if opts.artifacts:
        p.wait_for_function("!document.querySelector('#toast.show')")
        p.wait_for_timeout(220)
        p.screenshot(path=str(opts.artifacts / (name+".png")))

def open_page(b, width, dark, now):
    c = b.new_context(viewport={"width":width,"height":900}, has_touch=width<500,
                      timezone_id="Europe/Moscow", offline=True)
    c.add_init_script("try{localStorage.setItem('basis-theme',"+json.dumps("dark" if dark else "light")+")}catch{}")
    p = c.new_page()
    p.set_default_timeout(12000)
    p.on("pageerror",lambda e:errors.append(str(e)))
    p.clock.set_fixed_time(now)
    p.goto(url + "#home", timeout=120000)
    p.locator("#b-plan").wait_for()
    return c,p

def overview(p): p.locator('[data-act=overview5]').click()
def header(p): return p.locator("#b-plan .b-daytop h2").inner_text()
def rform(p,e):
    p.locator('[data-act="result5:'+e+'"]').last.click()
    p.locator("#bp-result-form").wait_for()
def save_result(p,out,nextdate=None):
    f=p.locator("#bp-result-form");f.locator('select').select_option(str(out))
    if nextdate is not None: f.locator('input[name="next"]').fill(nextdate)
    f.locator('[type="submit"]').click()
    f.wait_for(state="hidden")
def dates(p, values):
    p.locator('[data-act="dates4"]').first.click()
    f=p.locator('#dates4')
    for k,v in values.items(): f.locator('[name="'+k+'"]').fill(v)
    f.locator('[type=submit]').click();f.wait_for(state="hidden")

with sync_playwright() as engine:
    b = engine.chromium.launch(executable_path=shutil.which("chromium"))
    for width,dark in [(1380,False),(390,True)]:
        c,p=open_page(b,width,dark,'2026-12-30T12:00:00+03:00')
        assert '30 декабря' in header(p)
        assert p.locator('.bp-day.selected.today[aria-current=date]').count()==1
        nudge=p.locator('#bp-nudge')
        assert nudge.is_visible()
        nudge.get_by_text("Позже",exact=True).click()
        assert not nudge.count()
        for k in ['2026-12-30','2026-12-31','2027-01-01']:
            assert p.locator('#b-plan .bp-rest strong').inner_text()=='День отдыха'
            assert not p.locator('#b-plan [role=checkbox]').count()
            p.locator('[data-act="shift5:1"]').click();expect(p.locator('.bp-day.selected')).not_to_have_attribute('data-act','date5:'+k)
        assert p.locator('.bp-day.selected').get_attribute('data-act')=='date5:2027-01-02'
        assert 'Матанализ' in p.locator('#b-plan').inner_text() and 'Геометрия' in p.locator('#b-plan').inner_text()
        assert all('мин' in x for x in p.locator('#b-plan .b-step small').all_text_contents())
        cb=p.locator('#b-plan [role=checkbox]').first
        # A three-star ticket is not a completed session: only the day's own checkbox counts.
        p.evaluate("window.basisTicketProgress.set('M',1,3)")
        p.reload(timeout=120000);p.locator('#b-plan').wait_for()
        assert cb.get_attribute('aria-checked')=='false'
        snap(p,'plan-'+str(width)+'-'+('dark' if dark else 'light'))
        cb.click(); assert cb.get_attribute('aria-checked')=='true'
        dest=p.locator('#b-plan .b-step a').first
        dest.click();p.wait_for_timeout(140);assert not p.locator('#b-plan').count()
        p.go_back();p.locator('#b-plan').wait_for();assert cb.get_attribute('aria-checked')=='true'
        p.reload(timeout=120000); p.locator('#b-plan').wait_for();assert '2 января' in header(p) and cb.get_attribute('aria-checked')=='true'
        assert not p.locator('header nav a[href="#session/calendar"]').count()
        assert p.locator('#content .bp-day em').count() > 0
        go(p,'session/calendar/2027-01-02','#b-plan')
        assert '2 января' in header(p)
        assert p.locator('#content .bp-pair + #bp-overview + #bp-guide').count()==1
        assert p.locator('#bp-overview .b-course').count()==4
        assert p.locator('.b-agenda .b-date').count()==3 # December physics absent
        # Touch/mouse a whole date, switch years, clamp Jan 31 to Feb 28.
        cell=p.locator('[data-act="date5:2027-01-31"]')
        (cell.tap if width<500 else cell.click)()
        expect(cell).to_have_attribute('aria-pressed','true')
        p.locator('[data-act="month5:1"]').click()
        expect(p.locator('.bp-day.selected')).to_have_attribute('data-act','date5:2027-02-28')
        p.locator('[data-act="now5"]').click(); expect(p.locator('#b-plan .b-daytop h2')).to_contain_text('30 декабря')
        # Rest blocks remain even if a real exam is moved onto the day.
        dates(p,{'M-w':'2026-12-30','G-o':'2026-12-30'})
        assert p.locator('.bp-day.today.selected .bp-dot').count()==2
        assert 'День отдыха' in p.locator('#b-plan').inner_text() and not p.locator('#b-plan [role=checkbox]').count()
        assert p.locator('.b-agenda .b-date').count()==3
        snap(p,'planner-'+str(width)+'-'+('dark' if dark else 'light'))
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        ok(f"{width}px {'dark' if dark else 'light'}: rest, foundations, history, reload, day/month/today, two same-day exams")
        # Manual entry on the exam day; retake is distinct and does not create a date by itself.
        overview(p);rform(p,'M-w~1');save_result(p,8)
        assert p.locator('.bp-result').filter(has_text='8 / 10').count()==1
        rform(p,'M-w~1');save_result(p,9)
        rform(p,'G-o~1');save_result(p,'retake','')
        assert 'дата не указана' in p.locator('.bp-results').inner_text()
        assert p.locator('.b-agenda .b-date').count()==1
        rform(p,'G-o~1');save_result(p,'retake','2027-01-12')
        assert p.locator('.b-agenda .b-date').filter(has_text='пересдача').count()==1
        go(p,'session/calendar/2027-01-11','#b-plan');assert 'Геометрия' in p.locator('#b-plan').inner_text()
        assert not nudge.count()
        p.clock.set_fixed_time('2027-01-12T12:00:00+03:00')
        go(p,'home/2027-01-12','#b-plan');overview(p);rform(p,'G-o~2');save_result(p,7)
        assert 'попытка 2' in p.locator('.bp-results').inner_text()
        assert '7 / 10' in p.locator('.bp-results').inner_text() and '9 / 10' in p.locator('.bp-results').inner_text()
        p.clock.set_fixed_time('2027-01-25T12:00:00+03:00')
        go(p,'home/2027-01-02','#b-plan');assert not p.locator('.b-agenda').count()
        go(p,'session/calendar/2026-12-25','#b-plan');assert not p.locator('.b-agenda').count()
        assert not p.locator('.bp-day .bp-dot').count()
        ok(f"{width}px: grade/edit, undated retake, dated retake, second attempt, past schedules hidden against real today")
        for code in 'MGPE':
            go(p,'session/cards/'+code,'#bp-next')
            assert p.locator('#bp-drill-course').input_value()==code
            assert p.locator('.bp-answer summary').first.inner_text()=='Показать ответ'
            p.locator('.bp-answer summary').first.click();p.locator('#bp-know').click()
            go(p,'session/exam/'+code,'#bp-next')
            assert p.locator('#bp-drill-course').input_value()==code
            assert p.locator('#bp-clock').inner_text()=='10:00'
            p.locator('#bp-clock-toggle').click();assert p.locator('#bp-clock-toggle').inner_text()=='Пауза'
            p.locator('#bp-clock-reset').click()
            if code=='P': assert p.locator('#bp-chosen').is_visible()
            if code=='G': assert 'Тренировочная задача к билету' in p.locator('.bp-drill').inner_text()
            if code=='M': assert 'второй вопрос тренировочной пары' in p.locator('.bp-drill').inner_text().lower()
            g=p.locator('[data-ticket-grade$="-3"]').first;before=g.get_attribute('aria-pressed');g.click();assert g.get_attribute('aria-pressed')!=before
            p.locator('#bp-next').click()
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),code
        go(p,'session/cards/M/defs','#bp-next')
        assert p.locator('#bp-card-type').input_value()=='defs' and 'Подходящих карточек нет' not in p.locator('#main').inner_text()
        p.locator('#bp-card-type').select_option('tasks')
        p.wait_for_function("location.hash.endsWith('/tasks')")
        assert p.locator('.bp-drill').get_by_text('Открыть задачу и решение').count()==1
        assert p.evaluate("Object.keys(JSON.parse(localStorage.getItem('basis.session.v4')).ext).some(k=>k.startsWith('card:'))")
        ok(f"{width}px: four isolated subject banks, answers/cards, marks, timers, physics choice, geometry problem, practice pair")
        c.close()
    c,p=open_page(b,390,False,'2027-01-02T12:00:00+03:00')
    # Every current programme point has a concrete assignment before its oral, including the
    # secondary subject. On other subjects' exam days only warm-ups are assigned.
    from re import fullmatch
    found={'M':set(),'G':set()}
    wanted=p.locator('#basis-current-tickets').evaluate("e=>Object.fromEntries(Object.entries(JSON.parse(e.textContent)).map(([c,v])=>[c,Object.keys(v)]))")
    wanted['G'].remove('10')  # optional for Tereshin's stream only
    for day in range(2,20):
        go(p,'session/calendar/2027-01-'+str(day).zfill(2),'#b-plan')
        for href in p.locator('#b-plan a').evaluate_all('a=>a.map(x=>x.hash)'):
            m=fullmatch(r'#(geometry|analysis)/ticket/(\d+)',href)
            if m:
                subject='G' if m[1]=='geometry' else 'M'
                if subject=='G' or day<13: found[subject].add(m[2])
    assert all(found[c]==set(wanted[c]) for c in found),{c:sorted(set(wanted[c])-found[c]) for c in found}
    go(p,'session/exam/G','#bp-next')
    drawn=p.evaluate("""()=>{const orig=Math.random, ids=new Set();try{for(let i=0;i<104;i++){Math.random=()=>(i%13+.1)/13;document.querySelector('#bp-next').click();ids.add(document.querySelector('[data-ticket-grade]').dataset.ticketGrade.split('-')[0])}}finally{Math.random=orig}return [...ids]}""")
    assert '10' not in drawn and len(drawn)>=12,drawn
    go(p,'geometry/ticket/10')
    assert 'Асимптотические' in p.locator('#content').inner_text()  # optional reader retained
    p.clock.set_fixed_time('2027-01-07T12:00:00+03:00')
    go(p,'session/calendar/2027-01-07','#b-plan')
    p.locator('[data-act=moves5]').click()
    moves = p.locator('.bp-move-line')
    assert moves.count() > 3 and moves.evaluate_all('els=>new Set(els.map(el=>el.dataset.target)).size')>1
    p.keyboard.press('Escape')
    ok("all current calculus and geometry questions scheduled before their oral; missed work spread over study days")
    go(p,'session/calendar/2027-01-08','#b-plan')
    p.locator('#b-plan .b-step a').filter(has_text='Пробный письменный').click()
    p.wait_for_function("location.hash.includes('/practice/')")
    assert p.locator('.b-panel .b-line').count()==3
    assert 'не официальный вариант' in p.locator('#content').inner_text()
    go(p,'session/calendar/2027-01-02','#b-plan')
    dates(p,{'G-o':'2027-01-04'})
    assert p.locator('#b-plan .b-step a').first.inner_text().startswith('Проверить основы · Геометрия')
    ok("changed nearest exam replans priorities; timed mock opens three concrete materials")
    c.close();b.close()
assert not errors,errors
print("Planner suite passed; no JS exceptions.",flush=True)
if opts.artifacts: (opts.artifacts/'planner-tests.json').write_text(json.dumps({'scenarios':log,'errors':errors},ensure_ascii=False,indent=2)+'\n')
