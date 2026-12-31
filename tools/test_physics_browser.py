import shutil,pathlib,re,time
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1];url=(root/'dist'/('Basis_'+(root/'VERSION').read_text().strip()+'.html')).as_uri();errs=[];measures=[];core=[]
with sync_playwright()as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--disable-dev-shm-usage'])
 for w in (390,1380):
  ctx=b.new_context(offline=True,viewport={'width':w,'height':850});ctx.add_init_script("localStorage.setItem('basis-theme',"+repr('dark' if w==390 else 'light')+")");p=ctx.new_page();p.set_default_timeout(6000);p.on('pageerror',lambda e:errs.append(str(e)));p.goto(url+'#work/P-current-28',timeout=120000)
  def visit(h):p.evaluate('s=>location.hash=s',h);p.wait_for_timeout(80)
  try:
   for k in ([*range(1,30)]if w==390 else [3,18,28]):
    visit('work/P-current-'+str(k));p.locator('.pt-q.pt-parts').wait_for();assert p.locator('#p41-end').inner_text().strip()
    assert p.locator('.pt-graph svg').count()==1
    assert not p.locator('.katex-error').count()
    if p.evaluate('document.documentElement.scrollWidth>innerWidth+2'):measures.append([w,k,'overflow'])
   visit('work/P-current-28');a=p.locator('.pt-body a[href^="#physics/read/"]').first;a.scroll_into_view_if_needed();off=p.evaluate('scrollY');dest=a.get_attribute('href');a.click();p.wait_for_timeout(350);loc=p.evaluate('location.hash');assert loc==dest,(loc,dest);p.go_back();p.wait_for_timeout(300);assert p.locator('.pt-note').count();returned=p.evaluate('scrollY');measures.append([w,'back',round(off),round(returned)])
   for id,selectors in [('e20251A','.pp-source img'),('e20231A','.b-fold img'),('c20242A','.live-note'),('c20244A','.live-note'),('neutral-c20244A','.live-note'),('2016-1A','.pp-source img'),('2018-4A','.pp-source img'),('2019-3A','.b-docs')]:
    visit('work/P-tasks-'+id);p.locator(selectors).first.wait_for(state='attached')
    if id=='2019-3A':assert 'Оригинальная фотография' in p.locator('.b-answer').inner_text()
    if '44A' in id:assert 'Практика Basis' in p.locator('.b-answer').inner_text()
   for i in ([*range(1,42)]if w==390 else [13,40]):
    visit('work/P-tickets-'+str(i));sel=p.locator('.b-solution .pt-note');sel.wait_for(state='attached');assert len(sel.inner_text())>170,i
   core.append((w,'ok'))
  finally:ctx.close()
 b.close()
print('results',core,'metrics',measures,'js',errs);assert not errs; assert all(abs(x[3]-x[2])<20 for x in measures if x[1]=='back');assert not any('overflow' in x for x in measures)
