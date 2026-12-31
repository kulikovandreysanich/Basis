"""Open the private, offline deliverable in a fresh profile. No live accounts or data."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright, expect
r=Path(__file__).resolve().parents[1]
v=(r/'VERSION').read_text().strip(); url=(r/'dist'/f'Basis_{v}.html').as_uri()
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 ctx=b.new_context(viewport={'width':390,'height':865},is_mobile=True,has_touch=True,offline=True)
 p=ctx.new_page();p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url+'#english/1',timeout=120000)
 for n in range(1,13):
  p.evaluate('n=>location.hash="english/"+n',n)
  expect(p.locator('.enCardTitle h1')).to_contain_text(str(n).zfill(2))
  assert p.locator('.question .enPrompt').count()==3
  for j in range(3):
   q=p.locator('.question').nth(j);q.locator('details.reveal summary').click(timeout=15000)
   assert len(q.locator('.en-exam-note p').inner_text())>35 and q.locator('.prose p').count()>0
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),n
 print("OK: 12 English cards / 36 individual reveal actions, full prompt and written summary.")
 p.evaluate('location.hash="geometry"');p.locator('#b-scope').wait_for();assert p.locator('#b-list a').count()==14
 p.locator('#b-scope').select_option('extra');expect(p.locator('#b-list a')).to_have_count(1)
 p.locator('#b-list a').click();p.locator('[data-current-ticket="G10"]').wait_for()
 p.evaluate('location.hash="q/10"');p.locator('[data-current-ticket="G10"]').wait_for()
 p.evaluate('location.hash="work/M-current-11"');p.locator('[data-current-ticket="M11"]').wait_for()
 # Exercise the local PDF dispatch and inspect the real generated Blob, not a live remote PDF viewer.
 for c,n,book in [('analysis',12,'M2'),('geometry',7,'G')]:
  p.evaluate('h=>location.hash=h',f'{c}/ticket/{n}')
  p.locator(f'[data-current-ticket="{("M" if c=="analysis" else "G")}{n}"]').wait_for()
  p.evaluate("window.open=(url)=>{window.__testedPdf=url;return null}")
  for key in [book,'Programme-'+('M' if c=='analysis' else 'G')]:
   p.locator(f'[data-ticket-book="{key}"]').first.click()
   header=p.evaluate("async()=>{const a=window.__testedPdf;return a?.startsWith('blob:')&&a.includes('#page=')&&new TextDecoder().decode((await (await fetch(a)).arrayBuffer()).slice(0,5))}")
   assert header=='%PDF-',(c,book,key,header)
 # Check both the default required-only search and the explicit extra-material switch.
 p.evaluate('location.hash="home"');p.locator('#b-plan').wait_for()
 p.locator('[data-act=search5]').first.click()
 p.locator('#query').fill('асимптотические направления')
 assert p.locator('#hits a[href="#geometry/ticket/10"]').count()==0
 p.locator('#include-extra').check();expect(p.locator('#hits a[href="#geometry/ticket/10"]')).to_have_count(1)
 assert not errors,errors
 print("OK: 14 required geometry questions, explicit supplemental view, legacy links, scoped global search, no JS errors.")
 ctx.close();b.close()
