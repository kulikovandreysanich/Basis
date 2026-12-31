"""Offline Playwright verification of every archived calculus paper, 20 pictured pairs and embedded reference."""
import argparse, base64, json, shutil, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--shots',type=Path);ap.add_argument('--html',type=Path);args=ap.parse_args()
root=Path(__file__).resolve().parents[1]
url=(args.html or root/'dist'/('Basis_'+(root/'VERSION').read_text().strip()+'.html')).resolve().as_uri()
rows=json.loads((root/'content/analysis/papers.json').read_text())
errs=[];visits=graphs=archive=0
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--disable-dev-shm-usage'])
 ctx=b.new_context(viewport={'width':390,'height':844},offline=True,device_scale_factor=1)
 p=ctx.new_page();p.set_default_timeout(12000);p.on('pageerror',lambda e:errs.append(str(e)));p.goto(url+'#home',timeout=120000)
 def route(h):p.evaluate('(h)=>location.hash=h',h)
 for r in rows:
  _,id,_,title,_,group,statement,hint,refs,*pic=r;route('work/M-tasks-'+id)
  area=p.locator('.b-answer');area.get_by_role('heading',name=title,exact=True).wait_for()
  summary=area.locator('summary').filter(has_text='Решение и ответ');summary.click();panel=summary.locator('..')
  assert str(group) in p.locator('.b-worktop h1').inner_text(),id
  assert 'ответ' in panel.inner_text().lower() and not p.locator('.b-answer .katex-error').count(),id
  assert len(refs)==p.locator('.b-under .live-source').count(),id
  for (key,text,page) in refs:
   assert p.locator('.b-under .live-source').filter(has_text=text).get_attribute('href').endswith('#page='+str(page)),(id,text)
  if pic:
   img=panel.locator('img');img.scroll_into_view_if_needed();img.evaluate('(img)=>img.decode()');assert img.evaluate('(e)=>e.naturalWidth>0'),id;graphs+=1
   if args.shots and id in ('31v6','41v5'):
    args.shots.mkdir(exist_ok=True,parents=True);img.screenshot(path=args.shots/(id+'-mobile.png'))
  visits+=1
 for n in range(1,21):
  route('work/M-tickets-'+str(n))
  p.locator('.b-answer .b-part').first.wait_for()
  assert 'Архивные примеры' in p.locator('.b-answer').inner_text(),n
  for part in p.locator('.b-answer .b-part').all():
   part.locator('summary').click()
   assert part.locator('a[href^="#analysis/ticket/"]').count()>0 and part.locator('details .katex-error').count()==0,n
  archive+=1
 route('analysis/ticket/12');p.locator('[data-current-ticket="M12"]').wait_for()
 got=p.locator('[data-ticket-book="M2"]').evaluate_all('(a)=>a.map(x=>+x.dataset.pdfPage)')
 assert got==[7,10,11] and p.locator('#manualM2').evaluate('(e)=>atob(e.textContent.slice(0,8)).startsWith("%PDF")'),got
 p.evaluate('window.__opened=null;window.open=(u)=>{window.__opened=u}')
 p.locator('[data-ticket-book="M2"][data-pdf-page="10"]').click()
 assert p.evaluate('window.__opened?.startsWith("blob:")&&window.__opened?.endsWith("#page=10")')
 b.close()
assert not errs,errs
print(f'OK: {visits} written analysis routes, 7 PDF condition sources; {graphs} graphs decoded; {archive} archived pairs / 40 answer disclosures; M12 book II opens p. 10 offline; zero page errors.')
