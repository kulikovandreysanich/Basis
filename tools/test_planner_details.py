"""Calendar colours, visits, manual study, a timed written mock and durable marks."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[1]
v=(root/'VERSION').read_text().strip()
url=(root/'dist'/('Basis_'+v+'.html')).as_uri()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 for w in [360,1366]:
  c=b.new_context(viewport={'width':w,'height':900},has_touch=w<500,offline=True,timezone_id='Europe/Moscow')
  p=c.new_page()
  p.set_default_timeout(9000)
  errs=[]
  p.on("pageerror",lambda e:errs.append(str(e)))
  p.clock.set_fixed_time('2027-01-02T10:00:00+03:00')
  c.add_init_script("localStorage.setItem('basis-theme','"+('dark' if w<500 else 'light')+"')")
  p.goto(url+'#session/calendar/2027-01-02',timeout=100000)
  loc=p.locator
  expect(loc('.bp-day.selected')).to_have_attribute('aria-current','date')
  assert loc('.bp-day.event').count()==3
  assert len(set(loc('.bp-day .bp-dot').evaluate_all("a=>a.map(e=>getComputedStyle(e).backgroundColor)")))==3
  assert loc('.bp-key').count()==3
  for i in range(3):
   loc('.bp-key').nth(i).click()
   expect(loc('.bp-event a')).to_be_visible()
   assert loc('.bp-event a').inner_text() in loc('.bp-key').nth(i).inner_text()
  loc('.bp-day.selected').press('ArrowLeft')
  expect(loc('.bp-day.selected')).to_have_attribute('data-act','date5:2027-01-19')
  loc('[data-act="now5"]').click()
  loc('[data-act="ready5:M-w"]').click()
  expect(loc('dialog[open] .ready-line')).to_have_count(31)
  p.keyboard.press('Escape')
  loc('[data-act="ready5:G-o"]').click()
  expect(loc('dialog[open] .ready-line')).to_have_count(14)
  p.keyboard.press('Escape')
  count=loc('#b-plan .b-step').count()
  loc('[data-act=extra5]').click()
  loc('#extra-form select[name=course]').select_option('G')
  loc('#extra-form input').fill('27')
  loc('#extra-form button').click()
  expect(loc('#b-plan .b-step')).to_have_count(count+1)
  expect(loc('#b-plan .b-step').last).to_contain_text('27 мин')
  loc('#b-plan [role=checkbox]').first.click()
  loc('#b-plan .b-step a').first.click()
  expect(loc('[data-current-ticket="M1"]')).to_be_visible()
  loc('[data-act="pin:M-current-1"]').click()
  loc('#b-draft').fill('Синтетическая проверка.')
  loc('[data-current-grade="3"]').click()
  p.go_back()
  expect(loc('#b-plan [role=checkbox]').first).to_have_attribute('aria-checked','true')
  p.reload(timeout=100000)
  expect(loc('#b-plan [role=checkbox]').first).to_have_attribute('aria-checked','true')
  expect(loc('#b-plan .b-step').last).to_contain_text('27 мин')
  assert p.evaluate("basisTicketProgress.get('M',1)")==3
  loc('[data-act^="drop5:"]').click()
  expect(loc('#b-plan .b-step')).to_have_count(count)
  loc('[data-act="date5:2027-01-08"]').click()
  loc('.b-step a[href="#analysis/practice/2027-01-08"]').click()
  expect(loc('#mock-display')).to_have_text('60:00')
  assert all('Письменный экзамен' in s for s in loc('.mock-view .b-line').all_text_contents())
  loc('#mock-start').click()
  loc('.mock-view .b-line').first.click()
  expect(loc('.b-solution')).to_be_visible()
  p.go_back()
  expect(loc('#mock-start')).to_have_text('Пауза')
  loc('#mock-reset').click()
  expect(loc('#mock-start')).to_have_text('Начать')
  p.evaluate("location.hash='analysis/saved'")
  loc('a[href="#analysis/ticket/1"]').first.click()
  expect(loc('#b-draft')).to_have_value('Синтетическая проверка.')
  p.evaluate("location.hash='session/calendar/2027-01-09'")
  expect(loc('.bp-day.selected.event')).to_have_count(1)
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
  assert not errs,errs
  print('OK',w,'exam colours, keyboard, readiness, manual plan, grade, pin, draft, reload, mock timer',flush=True)
  c.close()
 b.close()
